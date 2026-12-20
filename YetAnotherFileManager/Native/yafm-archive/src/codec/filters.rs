//! The filters 7z runs after its compressor: the x86 BCJ converter and the delta filter.
//!
//! They are not compressors — they rewrite the stream so the bytes after them compress better — but
//! a decoder has to undo them in the reverse order, so they sit beside the codecs.
//!
//! Both are streaming wrappers in the same shape as the codecs: they read from the stream the
//! compressor produced and hand back the rewritten bytes. Neither can decide on a byte it has not
//! seen yet, so each keeps a small tail in hand: the x86 converter carries the four bytes that may
//! still be the displacement of a call, and the delta filter carries one ring of earlier bytes.

use std::io::{self, Read};

use super::Reader;
use crate::error::Result;

/// How much one refill pulls from the stream underneath. The x86 converter can only rewrite up to
/// four bytes short of what it has, so a buffer this size keeps the carried tail at four bytes.
const CHUNK: usize = 64 * 1024;

/// What the x86 converter holds back: an opcode plus its four-byte displacement.
const WINDOW: usize = 5;

/// Undoes the x86 BCJ conversion.
pub fn bcj_x86(input: Reader) -> Result<Reader> {
    Ok(Box::new(BcjReader::new(input, false)))
}

/// The delta filter's ring length, in bytes: 1–255, and 0 for 256 so the coder's one-byte property
/// (`distance - 1`, which can be 255) survives the trip through `u8`.
fn ring(distance: u8) -> usize {
    if distance == 0 {
        256
    } else {
        usize::from(distance)
    }
}

/// Undoes the delta filter with `distance` (1–256).
pub fn delta(input: Reader, distance: u8) -> Result<Reader> {
    Ok(Box::new(DeltaReader {
        inner: input,
        distance: ring(distance),
        history: [0; 256],
        pos: 0,
    }))
}

// ---------------------------------------------------------------------------------------------
// x86 BCJ
// ---------------------------------------------------------------------------------------------

/// The x86 branch converter, as 7-Zip defines it for coder `0x03030103`.
///
/// A call or a jump stores its target as an absolute 32-bit address, which changes with every
/// rebuild while the instruction stream around it barely moves; the filter rewrites the target as
/// a distance from the instruction so the value repeats across builds. The awkward part is
/// `mov eax, imm32` byte sequences that happen to start with `0xE8`/`0xE9`: the reference
/// implementation tracks the distance to the previous candidate in a three-bit mask so it can
/// leave a fake displacement alone.
///
/// The port keeps the reference's state (`pos`, `prev_mask`) between calls and hands back only what
/// it fully decided, which is what lets it run over a stream it reads in pieces.
struct BcjState {
    encode: bool,
    /// Stream position of the first byte handed to [`BcjState::code`], so a call target can be
    /// measured from the start of the converted stream.
    pos: u32,
    prev_mask: u32,
}

impl BcjState {
    fn new(encode: bool) -> Self {
        Self {
            encode,
            pos: WINDOW as u32,
            prev_mask: 0,
        }
    }

    /// Rewrites `buf` in place and returns how many bytes it decided; the rest must be offered
    /// again with the following bytes appended.
    fn code(&mut self, buf: &mut [u8]) -> usize {
        if buf.len() < WINDOW {
            return 0;
        }

        let last = buf.len() - WINDOW;
        let mut prev_pos: isize = -1;
        let mut prev_mask = self.prev_mask;
        let mut i = 0;

        while i <= last {
            let opcode = buf[i];

            if opcode != 0xE8 && opcode != 0xE9 {
                i += 1;
                continue;
            }

            prev_pos = i as isize - prev_pos;
            if prev_pos & !3 != 0 {
                prev_mask = 0;
            } else {
                prev_mask = (prev_mask << (prev_pos - 1)) & 7;
                if prev_mask != 0 {
                    let probe = i + 4 - usize::from(MASK_TO_BIT_NUMBER[prev_mask as usize]);
                    let implausible = !MASK_TO_ALLOWED_STATUS[prev_mask as usize]
                        || is_ms_byte(buf[probe]);

                    if implausible {
                        prev_pos = i as isize;
                        prev_mask = (prev_mask << 1) | 1;
                        i += 1;
                        continue;
                    }
                }
            }

            prev_pos = i as isize;

            if !is_ms_byte(buf[i + 4]) {
                prev_mask = (prev_mask << 1) | 1;
                i += 1;
                continue;
            }

            let mut source = u32::from_le_bytes([buf[i + 1], buf[i + 2], buf[i + 3], buf[i + 4]]);
            let mut target;

            loop {
                let here = self.pos.wrapping_add(i as u32);
                target = if self.encode {
                    source.wrapping_add(here)
                } else {
                    source.wrapping_sub(here)
                };

                if prev_mask == 0 {
                    break;
                }

                let shift = u32::from(MASK_TO_BIT_NUMBER[prev_mask as usize]) * 8;
                if !is_ms_byte((target >> (24 - shift)) as u8) {
                    break;
                }

                source = target ^ (1u32.wrapping_shl(32 - shift).wrapping_sub(1));
            }

            buf[i + 1] = target as u8;
            buf[i + 2] = (target >> 8) as u8;
            buf[i + 3] = (target >> 16) as u8;
            buf[i + 4] = if target >> 24 & 1 == 1 { 0xFF } else { 0x00 };

            i += WINDOW;
        }

        prev_pos = i as isize - prev_pos;
        prev_mask = if prev_pos & !3 != 0 {
            0
        } else {
            (prev_mask << (prev_pos - 1)) & 7
        };

        self.prev_mask = prev_mask;
        self.pos = self.pos.wrapping_add(i as u32);
        i
    }
}

/// Whether a byte can be the top byte of a plausible address: the sign extension of a 24-bit one.
fn is_ms_byte(byte: u8) -> bool {
    byte == 0x00 || byte == 0xFF
}

const MASK_TO_ALLOWED_STATUS: [bool; 8] = [true, true, true, false, true, false, false, false];
const MASK_TO_BIT_NUMBER: [u8; 8] = [0, 1, 2, 2, 3, 3, 3, 3];

/// The converter as a reader: it converts everything it has, keeps the tail it could not decide on,
/// and passes that tail through unchanged once the stream ends.
struct BcjReader<R> {
    inner: R,
    state: BcjState,
    /// Bytes read from `inner`: the decoded prefix waiting to be handed out, then the small tail
    /// not converted yet.
    data: Vec<u8>,
    pos: usize,
    ready_end: usize,
    /// One reusable input buffer, instead of zeroing a fresh 64 KiB chunk on every refill.
    scratch: Vec<u8>,
    ended: bool,
}

impl<R: Read> BcjReader<R> {
    fn new(inner: R, encode: bool) -> Self {
        Self {
            inner,
            state: BcjState::new(encode),
            data: Vec::with_capacity(CHUNK + WINDOW),
            pos: 0,
            ready_end: 0,
            scratch: vec![0u8; CHUNK],
            ended: false,
        }
    }

    /// Pulls one chunk and converts what that makes decidable.
    fn refill(&mut self) -> io::Result<()> {
        // The caller consumed the decoded prefix, so only the undecided tail needs keeping.
        if self.ready_end > 0 {
            self.data.drain(..self.ready_end);
            self.pos = 0;
            self.ready_end = 0;
        }

        let read = self.inner.read(&mut self.scratch)?;

        if read == 0 {
            self.ended = true;
            self.ready_end = self.data.len();
            self.pos = 0;
            return Ok(());
        }

        self.data.extend_from_slice(&self.scratch[..read]);
        let done = self.state.code(&mut self.data);
        self.ready_end = done;
        self.pos = 0;
        Ok(())
    }
}

impl<R: Read> Read for BcjReader<R> {
    fn read(&mut self, out: &mut [u8]) -> io::Result<usize> {
        loop {
            if self.pos < self.ready_end {
                let ready = &self.data[self.pos..self.ready_end];
                let take = ready.len().min(out.len());
                out[..take].copy_from_slice(&ready[..take]);
                self.pos += take;
                return Ok(take);
            }

            if self.ended {
                return Ok(0);
            }

            self.refill()?;
        }
    }
}

// ---------------------------------------------------------------------------------------------
// Delta
// ---------------------------------------------------------------------------------------------

/// The delta filter as a reader: every byte is stored as its difference from the byte `distance`
/// positions back, so a byte just adds its predecessor's value back on.
struct DeltaReader<R> {
    inner: R,
    distance: usize,
    history: [u8; 256],
    /// Where the next byte goes in the ring, which keeps the ring at `distance` bytes.
    pos: usize,
}

impl<R: Read> Read for DeltaReader<R> {
    fn read(&mut self, out: &mut [u8]) -> io::Result<usize> {
        let read = self.inner.read(out)?;

        for byte in &mut out[..read] {
            let value = byte.wrapping_add(self.history[self.pos]);
            *byte = value;
            self.history[self.pos] = value;
            self.pos += 1;

            if self.pos == self.distance {
                self.pos = 0;
            }
        }

        Ok(read)
    }
}

#[cfg(test)]
mod tests {
    use std::io::{Cursor, Read};

    use super::*;

    fn stream(bytes: Vec<u8>, encode: bool) -> Vec<u8> {
        let mut reader = BcjReader::new(Cursor::new(bytes), encode);
        let mut out = Vec::new();
        reader.read_to_end(&mut out).expect("the converted stream");
        out
    }

    #[test]
    fn the_x86_converter_round_trips_across_buffer_edges() {
        // Call instructions whose targets are 32-bit absolute addresses, with enough filler to run
        // past one refill so the carried tail is exercised.
        let mut plain = Vec::new();
        for index in 0..20_000u32 {
            plain.push(0x90);
            if index % 7 == 0 {
                plain.push(0xE8);
                plain.extend_from_slice(&(0x1000 + index * 3).to_le_bytes());
            }
            if index % 11 == 0 {
                plain.push(0xE9);
                plain.extend_from_slice(&(0x2000 + index * 5).to_le_bytes());
            }
        }

        let converted = stream(plain.clone(), true);
        assert_ne!(converted, plain, "the converter has to change something");
        assert_eq!(stream(converted, false), plain);
    }

    #[test]
    fn the_x86_converter_reads_across_a_refill_the_way_one_pass_writes_it() {
        // The other direction of the same concern: convert the whole stream in one call, then decode
        // it through the reader, which converts it in pieces. Anything the reader loses at a piece
        // boundary shows up here, where a symmetric round trip would hide it.
        let mut plain = Vec::new();
        for index in 0..40_000u32 {
            plain.push(0xE8);
            plain.extend_from_slice(&(0x1000 + index * 4).to_le_bytes());
            plain.extend_from_slice(&[0x90, 0xB8, 0xE8, 0x11, 0x22, 0x33, 0x90, 0xE9]);
            plain.extend_from_slice(&(0x2000 + index * 8).to_le_bytes());
        }

        let mut encoded = plain.clone();
        BcjState::new(true).code(&mut encoded);
        assert_ne!(encoded, plain, "the converter has to change something");

        // The reader pulls 64 KiB at a time, so this stream crosses several of its boundaries.
        assert_eq!(stream(encoded, false), plain);
    }

    #[test]
    fn the_x86_converter_leaves_a_short_tail_alone() {
        let plain = vec![0xE8, 0x01, 0x02, 0x03];
        assert_eq!(stream(plain.clone(), true), plain);
    }

    #[test]
    fn the_delta_filter_undoes_what_it_did() {
        for distance in [1u8, 2, 4, 32, 255, 0] {
            let plain: Vec<u8> = (0..1000u32).map(|index| (index * 37 % 251) as u8).collect();

            let mut encoded = plain.clone();
            {
                let mut state = DeltaState {
                    distance: ring(distance),
                    history: [0; 256],
                    pos: 0,
                };
                state.encode(&mut encoded);
            }

            let mut reader = DeltaReader {
                inner: Cursor::new(encoded),
                distance: ring(distance),
                history: [0; 256],
                pos: 0,
            };
            let mut decoded = Vec::new();
            reader.read_to_end(&mut decoded).expect("the decoded stream");

            assert_eq!(decoded, plain, "delta distance {distance}");
        }
    }

    /// The encoder side of the delta filter, which the writer does not need but the test does.
    struct DeltaState {
        distance: usize,
        history: [u8; 256],
        pos: usize,
    }

    impl DeltaState {
        fn encode(&mut self, bytes: &mut [u8]) {
            for byte in bytes {
                let original = *byte;
                *byte = original.wrapping_sub(self.history[self.pos]);
                self.history[self.pos] = original;
                self.pos += 1;

                if self.pos == self.distance {
                    self.pos = 0;
                }
            }
        }
    }
}
