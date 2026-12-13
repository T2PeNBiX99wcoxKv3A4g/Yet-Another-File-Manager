//! The two protections a ZIP can carry.
//!
//! ZipCrypto is a 12-byte header whose keys roll with every byte, so it is both an encryption and a
//! check: the last header byte is compared against a CRC-derived value, which is why a wrong password
//! is detected before the member is decompressed. AES (WinZip's scheme) is AES-CTR with an HMAC-SHA1
//! over the ciphertext and a PBKDF2 key, and the header carries the strength, the salt and the
//! password verifier.

use crate::error::{Error, Result};

/// The three rolling keys of ZipCrypto.
#[derive(Clone, Copy)]
pub struct ZipCrypto {
    pub key0: u32,
    pub key1: u32,
    pub key2: u32,
}

impl ZipCrypto {
    pub fn new(password: &[u8]) -> Self {
        let mut keys = Self { key0: 0x12345678, key1: 0x23456789, key2: 0x34567890 };

        for byte in password {
            keys.update(*byte);
        }

        keys
    }

    /// Rolls the keys with one plaintext byte and returns the cipher byte for it.
    pub fn encrypt(&mut self, byte: u8) -> u8 {
        let cipher = byte ^ self.stream_byte();
        self.update(byte);
        cipher
    }

    /// Rolls the keys with one cipher byte and returns the plaintext byte for it.
    pub fn decrypt(&mut self, byte: u8) -> u8 {
        let plain = byte ^ self.stream_byte();
        self.update(plain);
        plain
    }

    fn stream_byte(&self) -> u8 {
        let temp = (self.key2 | 2) as u16;
        (temp.wrapping_mul(temp ^ 1) >> 8) as u8
    }

    fn update(&mut self, byte: u8) {
        self.key0 = crc32(self.key0, byte);
        self.key1 = self.key1.wrapping_add(self.key0 & 0xFF).wrapping_mul(134775813).wrapping_add(1);
        self.key2 = crc32(self.key2, (self.key1 >> 24) as u8);
    }
}

fn crc32(crc: u32, byte: u8) -> u32 {
    (crc >> 8) ^ CRC_TABLE[((crc ^ u32::from(byte)) & 0xFF) as usize]
}

const CRC_TABLE: [u32; 256] = build_crc_table();

const fn build_crc_table() -> [u32; 256] {
    let mut table = [0u32; 256];
    let mut index = 0;

    while index < 256 {
        let mut value = index as u32;

        let mut bit = 0;
        while bit < 8 {
            value = if value & 1 == 1 { 0xEDB88320 ^ (value >> 1) } else { value >> 1 };
            bit += 1;
        }

        table[index] = value;
        index += 1;
    }

    table
}

/// The encryption header of a WinZip AES member: strength, salt, password verifier.
#[derive(Clone, Debug)]
pub struct AesHeader {
    pub strength: u8,
    pub salt: Vec<u8>,
    pub verifier: [u8; 2],
}

/// The AE-1/AE-2 key schedule: PBKDF2-HMAC-SHA1 over the salt, twice the key length plus two bytes.
pub fn aes_keys(password: &[u8], salt: &[u8], rounds: u32, strength: u8) -> Result<Vec<u8>> {
    let key_len = match strength {
        1 => 16,
        2 => 24,
        3 => 32,
        other => return Err(Error::Damaged(format!("unknown AES strength {other}"))),
    };

    let mut derived = vec![0u8; key_len * 2 + 2];
    pbkdf2::pbkdf2_hmac::<sha1::Sha1>(password, salt, rounds, &mut derived);
    Ok(derived)
}
