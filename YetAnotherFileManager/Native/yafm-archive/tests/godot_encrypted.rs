//! Hand-built Godot 4 encrypted PCK fixtures.
//!
//! The fixture builder follows Godot 4's `PCKPacker` and `FileAccessEncrypted` layout independently:
//! 32-byte AES-256 key, CFB128 encryption, and a per-blob header of plaintext MD5, length and IV.

use std::io::Write;
use std::path::PathBuf;

use aes::cipher::{BlockCipherEncrypt, KeyInit};
use tempfile::TempDir;
use yafm_archive::{detect, open, probe_encryption, Archive, Error, Format, Method, OpenOptions};

const KEY: [u8; 32] = *b"0123456789abcdef0123456789abcdef";
const KEY_HEX: &str = "3031323334353637383961626364656630313233343536373839616263646566";
const BLOB_HEADER: usize = 16 + 8 + 16;

fn write(name: &str, bytes: &[u8]) -> (TempDir, PathBuf) {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join(name);
    let mut file = std::fs::File::create(&path).expect("a fixture file");
    file.write_all(bytes).expect("the fixture bytes");
    (dir, path)
}

fn with_password(password: Option<&str>) -> OpenOptions {
    OpenOptions {
        password: password.map(str::to_string),
        ..Default::default()
    }
}

fn names(archive: &dyn Archive) -> Vec<String> {
    archive
        .entries()
        .iter()
        .map(|entry| entry.name.clone())
        .collect()
}

fn find(archive: &dyn Archive, name: &str) -> usize {
    archive
        .entries()
        .iter()
        .position(|entry| entry.name == name)
        .unwrap_or_else(|| panic!("no member named {name} in {:?}", names(archive)))
}

fn read_all(archive: &mut dyn Archive, index: usize) -> Vec<u8> {
    let mut bytes = Vec::new();
    archive.extract(index, &mut bytes).expect("a member");
    bytes
}

fn read_range(archive: &mut dyn Archive, index: usize, offset: u64, len: usize) -> Vec<u8> {
    let mut bytes = Vec::new();
    archive
        .extract_range(index, offset, len, &mut bytes)
        .expect("a range of a member");
    bytes
}

// ---------------------------------------------------------------- independent fixture crypto

fn md5(data: &[u8]) -> [u8; 16] {
    const S: [u32; 64] = [
        7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20,
        5, 9, 14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
        6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
    ];
    const K: [u32; 64] = [
        0xD76A_A478, 0xE8C7_B756, 0x2420_70DB, 0xC1BD_CEEE, 0xF57C_0FAF, 0x4787_C62A,
        0xA830_4613, 0xFD46_9501, 0x6980_98D8, 0x8B44_F7AF, 0xFFFF_5BB1, 0x895C_D7BE,
        0x6B90_1122, 0xFD98_7193, 0xA679_438E, 0x49B4_0821, 0xF61E_2562, 0xC040_B340,
        0x265E_5A51, 0xE9B6_C7AA, 0xD62F_105D, 0x0244_1453, 0xD8A1_E681, 0xE7D3_FBC8,
        0x21E1_CDE6, 0xC337_07D6, 0xF4D5_0D87, 0x455A_14ED, 0xA9E3_E905, 0xFCEF_A3F8,
        0x676F_02D9, 0x8D2A_4C8A, 0xFFFA_3942, 0x8771_F681, 0x6D9D_6122, 0xFDE5_380C,
        0xA4BE_EA44, 0x4BDE_CFA9, 0xF6BB_4B60, 0xBEBF_BC70, 0x289B_7EC6, 0xEAA1_27FA,
        0xD4EF_3085, 0x0488_1D05, 0xD9D4_D039, 0xE6DB_99E5, 0x1FA2_7CF8, 0xC4AC_5665,
        0xF429_2244, 0x432A_FF97, 0xAB94_23A7, 0xFC93_A039, 0x655B_59C3, 0x8F0C_CC92,
        0xFFEF_F47D, 0x8584_5DD1, 0x6FA8_7E4F, 0xFE2C_E6E0, 0xA301_4314, 0x4E08_11A1,
        0xF753_7E82, 0xBD3A_F235, 0x2AD7_D2BB, 0xEB86_D391,
    ];

    let mut state = [0x6745_2301u32, 0xEFCD_AB89, 0x98BA_DCFE, 0x1032_5476];
    let bit_len = (data.len() as u64).wrapping_mul(8);
    let mut message = data.to_vec();
    message.push(0x80);
    while message.len() % 64 != 56 {
        message.push(0);
    }
    message.extend_from_slice(&bit_len.to_le_bytes());

    for block in message.chunks_exact(64) {
        let mut words = [0u32; 16];
        for (index, chunk) in block.chunks_exact(4).enumerate() {
            words[index] = u32::from_le_bytes(chunk.try_into().expect("four bytes"));
        }
        let [mut a, mut b, mut c, mut d] = state;
        for i in 0..64 {
            let (f, g) = match i / 16 {
                0 => ((b & c) | (!b & d), i),
                1 => ((d & b) | (!d & c), (5 * i + 1) % 16),
                2 => (b ^ c ^ d, (3 * i + 5) % 16),
                _ => (c ^ (b | !d), (7 * i) % 16),
            };
            let value = f
                .wrapping_add(a)
                .wrapping_add(K[i])
                .wrapping_add(words[g]);
            a = d;
            d = c;
            c = b;
            b = b.wrapping_add(value.rotate_left(S[i]));
        }
        state[0] = state[0].wrapping_add(a);
        state[1] = state[1].wrapping_add(b);
        state[2] = state[2].wrapping_add(c);
        state[3] = state[3].wrapping_add(d);
    }

    let mut out = [0u8; 16];
    for (chunk, word) in out.chunks_exact_mut(4).zip(state) {
        chunk.copy_from_slice(&word.to_le_bytes());
    }
    out
}

fn cfb_encrypt(key: &[u8; 32], iv: &[u8; 16], plain: &[u8]) -> Vec<u8> {
    assert_eq!(plain.len() % 16, 0);
    let cipher = aes::Aes256::new_from_slice(key).expect("a 32-byte AES key");
    let mut state = *iv;
    let mut out = plain.to_vec();
    for chunk in out.chunks_exact_mut(16) {
        let mut block: [u8; 16] = chunk.try_into().expect("a 16-byte block");
        let mut keystream = state;
        let reference: &mut aes::Block = (&mut keystream).into();
        cipher.encrypt_block(reference);
        for (byte, mask) in block.iter_mut().zip(keystream.iter()) {
            *byte ^= *mask;
        }
        chunk.copy_from_slice(&block);
        state = block;
    }
    out
}

fn encrypted_blob(key: &[u8; 32], iv: &[u8; 16], plain: &[u8]) -> Vec<u8> {
    let mut out = Vec::new();
    out.extend_from_slice(&md5(plain));
    out.extend_from_slice(&(plain.len() as u64).to_le_bytes());
    out.extend_from_slice(iv);
    let mut padded = plain.to_vec();
    let rest = padded.len() % 16;
    if rest != 0 {
        padded.resize(padded.len() + 16 - rest, 0);
    }
    out.extend_from_slice(&cfb_encrypt(key, iv, &padded));
    out
}

struct Spec<'a> {
    path: &'a str,
    data: &'a [u8],
    encrypt: bool,
}

impl<'a> Spec<'a> {
    fn plain(path: &'a str, data: &'a [u8]) -> Self {
        Self {
            path,
            data,
            encrypt: false,
        }
    }

    fn encrypted(path: &'a str, data: &'a [u8]) -> Self {
        Self {
            path,
            data,
            encrypt: true,
        }
    }
}

fn padded_path(path: &str) -> usize {
    (path.len() + 3) & !3
}

fn build_pack(key: &[u8; 32], entries: &[Spec<'_>], encrypt_dir: bool, rel_filebase: bool) -> Vec<u8> {
    let mut blobs = Vec::new();
    for (index, entry) in entries.iter().enumerate() {
        if entry.encrypt {
            let mut iv = [0u8; 16];
            iv[0] = 0x40u8.wrapping_add(index as u8);
            iv[15] = 0x99;
            blobs.push(encrypted_blob(key, &iv, entry.data));
        } else {
            blobs.push(entry.data.to_vec());
        }
    }

    let dir_plain_len: usize = entries
        .iter()
        .map(|entry| 4 + padded_path(entry.path) + 8 + 8 + 16 + 4)
        .sum();
    let dir_blob_len = if encrypt_dir {
        BLOB_HEADER + (dir_plain_len + 15) / 16 * 16
    } else {
        dir_plain_len
    };
    let data_start = (100 + dir_blob_len + 15) & !15;

    let mut directory = Vec::new();
    let mut stored_offset = 0u64;
    for (index, entry) in entries.iter().enumerate() {
        let padded = padded_path(entry.path);
        directory.extend_from_slice(&(padded as u32).to_le_bytes());
        directory.extend_from_slice(entry.path.as_bytes());
        directory.extend(std::iter::repeat_n(0u8, padded - entry.path.len()));
        directory.extend_from_slice(&stored_offset.to_le_bytes());
        directory.extend_from_slice(&(entry.data.len() as u64).to_le_bytes());
        directory.extend_from_slice(&md5(entry.data));
        let flags = if entry.encrypt { 1u32 } else { 0u32 };
        directory.extend_from_slice(&flags.to_le_bytes());
        stored_offset += blobs[index].len() as u64;
    }
    assert_eq!(directory.len(), dir_plain_len);

    let dir_blob = if encrypt_dir {
        encrypted_blob(key, &[0xAAu8; 16], &directory)
    } else {
        directory
    };
    assert_eq!(dir_blob.len(), dir_blob_len);

    let mut out = Vec::new();
    out.extend_from_slice(b"GDPC");
    out.extend_from_slice(&2u32.to_le_bytes());
    out.extend_from_slice(&4u32.to_le_bytes());
    out.extend_from_slice(&3u32.to_le_bytes());
    out.extend_from_slice(&0u32.to_le_bytes());
    let mut pack_flags = 0u32;
    if encrypt_dir {
        pack_flags |= 1;
    }
    if rel_filebase {
        pack_flags |= 1 << 1;
    }
    out.extend_from_slice(&pack_flags.to_le_bytes());
    out.extend_from_slice(&(data_start as u64).to_le_bytes());
    out.extend_from_slice(&[0u8; 64]);
    out.extend_from_slice(&(entries.len() as u32).to_le_bytes());
    assert_eq!(out.len(), 100);
    out.extend_from_slice(&dir_blob);
    out.resize(data_start, 0);
    for blob in &blobs {
        out.extend_from_slice(blob);
    }
    out
}

fn godot_embed(prefix: &[u8], pack: &[u8]) -> Vec<u8> {
    let mut out = prefix.to_vec();
    out.extend_from_slice(pack);
    out.extend_from_slice(&(pack.len() as u64).to_le_bytes());
    out.extend_from_slice(b"GDPC");
    out
}

fn header_u64(pack: &[u8], offset: usize) -> u64 {
    u64::from_le_bytes(pack[offset..offset + 8].try_into().expect("eight bytes"))
}

fn expect_open_error(result: Result<Box<dyn Archive>, Error>, what: &str, check: fn(&Error) -> bool) {
    match result {
        Err(error) if check(&error) => {}
        Err(error) => panic!("{what}: unexpected error {error}"),
        Ok(_) => panic!("{what}: expected an error"),
    }
}

#[test]
fn fixture_md5_matches_known_vectors() {
    let empty: String = md5(b"").iter().map(|byte| format!("{byte:02x}")).collect();
    assert_eq!(empty, "d41d8cd98f00b204e9800998ecf8427e");
    let abc: String = md5(b"abc").iter().map(|byte| format!("{byte:02x}")).collect();
    assert_eq!(abc, "900150983cd24fb0d6963f7d28e17f72");
}

#[test]
fn godot_encrypted_directory_accepts_hex_and_raw_keys_and_embedded_packs() {
    let blob: Vec<u8> = (0..=64u8).collect();
    let pack = build_pack(
        &KEY,
        &[
            Spec::plain("res://project.godot", b"config_version=5\n"),
            Spec::encrypted("res://scripts/secret.gd", b"extends Node\n# secret\n"),
            Spec::encrypted("res://data/blob.bin", &blob),
        ],
        true,
        true,
    );
    let (_dir, path) = write("game.pck", &pack);
    assert_eq!(detect(&path).expect("a format"), Format::GodotPck);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("probe") == true);

    for password in [KEY_HEX, &KEY_HEX.to_uppercase(), "0123456789abcdef0123456789abcdef"] {
        let mut archive = open(&path, with_password(Some(password))).expect("an encrypted directory");
        assert_eq!(archive.format(), Format::GodotPck);
        assert_eq!(
            names(archive.as_ref()),
            vec![
                "project.godot".to_string(),
                "scripts/secret.gd".to_string(),
                "data/blob.bin".to_string(),
            ]
        );
        let project = find(archive.as_ref(), "project.godot");
        let secret = find(archive.as_ref(), "scripts/secret.gd");
        let data = find(archive.as_ref(), "data/blob.bin");
        assert!(!archive.entries()[project].encrypted);
        assert!(archive.entries()[secret].encrypted);
        assert!(archive.entries()[data].encrypted);
        assert_eq!(archive.entries()[data].size, blob.len() as u64);
        assert_eq!(archive.entries()[data].compressed, blob.len() as u64);
        assert_eq!(archive.entries()[data].method, Method::Store);

        assert_eq!(read_all(archive.as_mut(), project), b"config_version=5\n");
        assert_eq!(read_all(archive.as_mut(), secret), b"extends Node\n# secret\n");
        assert_eq!(read_all(archive.as_mut(), data), blob);
        assert_eq!(read_range(archive.as_mut(), data, 0, 5), &blob[..5]);
        assert_eq!(read_range(archive.as_mut(), data, 3, 30), &blob[3..33]);
        assert_eq!(read_range(archive.as_mut(), data, 15, 3), &blob[15..18]);
        assert_eq!(read_range(archive.as_mut(), data, 16, 1), &blob[16..17]);
        assert_eq!(read_range(archive.as_mut(), data, 17, 10), &blob[17..27]);
        assert_eq!(read_range(archive.as_mut(), data, blob.len() as u64 - 1, 5), &blob[blob.len() - 1..]);
        assert_eq!(read_range(archive.as_mut(), data, 0, 1000), blob);
        assert_eq!(read_range(archive.as_mut(), data, blob.len() as u64, 5), b"");
        assert_eq!(read_range(archive.as_mut(), data, 2, 0), b"");
    }

    let embedded = godot_embed(b"MZ\x90\x00fake executable bytes", &pack);
    let (_dir, path) = write("game.exe", &embedded);
    let mut archive = yafm_archive::container::godot::open(&path, with_password(Some(KEY_HEX)))
        .expect("an embedded encrypted pack");
    let data = find(archive.as_ref(), "data/blob.bin");
    assert_eq!(read_all(archive.as_mut(), data), blob);
    assert_eq!(read_range(archive.as_mut(), data, 10, 12), &blob[10..22]);
    let secret = find(archive.as_ref(), "scripts/secret.gd");
    assert_eq!(read_all(archive.as_mut(), secret), b"extends Node\n# secret\n");
}

#[test]
fn godot_encrypted_members_without_directory_encryption() {
    let exact16 = *b"0123456789ABCDEF";
    let exact32 = *b"0123456789abcdef0123456789ABCDEF";
    let pack = build_pack(
        &KEY,
        &[
            Spec::plain("readme.txt", b"plain text"),
            Spec::encrypted("secret.bin", b"the encrypted payload spans blocks"),
            Spec::encrypted("empty.bin", b""),
            Spec::encrypted("exact16.bin", &exact16),
            Spec::encrypted("exact32.bin", &exact32),
        ],
        false,
        false,
    );
    let (_dir, path) = write("members.pck", &pack);

    assert!(probe_encryption(&path, OpenOptions::default()).expect("probe") == true);
    let mut archive = open(&path, OpenOptions::default()).expect("encrypted members still list");
    assert_eq!(archive.entries().len(), 5);
    assert!(!archive.entries()[0].encrypted);
    assert!(archive.entries()[1].encrypted);
    assert_eq!(read_all(archive.as_mut(), 0), b"plain text");
    for index in 1..5 {
        let mut out = Vec::new();
        match archive.extract(index, &mut out) {
            Err(Error::PasswordRequired) => {}
            other => panic!("member {index}: expected PasswordRequired, got {other:?}"),
        }
        assert!(out.is_empty());
        match archive.extract_range(index, 0, 4, &mut Vec::new()) {
            Err(Error::PasswordRequired) => {}
            other => panic!("member {index}: expected PasswordRequired, got {other:?}"),
        }
    }

    for password in ["not-a-key", "", &"a".repeat(63), &"a".repeat(65), &"z".repeat(64)] {
        expect_open_error(
            open(&path, with_password(Some(password))),
            "malformed key on file-encrypted pack",
            |error| matches!(error, Error::WrongPassword),
        );
    }

    let wrong_hex = "00".repeat(32);
    let mut wrong = open(&path, with_password(Some(&wrong_hex))).expect("listing needs no verification");
    let secret = find(wrong.as_ref(), "secret.bin");
    let mut out = vec![0xEEu8; 3];
    out.clear();
    match wrong.extract(secret, &mut out) {
        Err(Error::WrongPassword) => {}
        other => panic!("wrong key extract: {other:?}"),
    }
    assert!(out.is_empty(), "a wrong key must not leak decrypted garbage");
    match wrong.extract_range(secret, 4, 10, &mut Vec::new()) {
        Err(Error::WrongPassword) => {}
        other => panic!("wrong key range: {other:?}"),
    }

    for password in [KEY_HEX, "0123456789abcdef0123456789abcdef"] {
        let mut archive = open(&path, with_password(Some(password))).expect("correct key");
        let secret = find(archive.as_ref(), "secret.bin");
        let expected = b"the encrypted payload spans blocks";
        assert_eq!(read_all(archive.as_mut(), secret), expected);
        assert_eq!(read_range(archive.as_mut(), secret, 4, 16), &expected[4..20]);
        assert_eq!(read_range(archive.as_mut(), secret, 31, 20), &expected[31..]);
        assert_eq!(read_range(archive.as_mut(), secret, 32, 20), &expected[32..]);
        assert_eq!(read_range(archive.as_mut(), secret, 34, 20), b"");
        let empty = find(archive.as_ref(), "empty.bin");
        assert_eq!(archive.entries()[empty].size, 0);
        assert_eq!(read_all(archive.as_mut(), empty), b"");
        assert_eq!(read_range(archive.as_mut(), empty, 0, 1), b"");
        assert_eq!(read_all(archive.as_mut(), 3), exact16);
        assert_eq!(read_range(archive.as_mut(), 3, 1, 15), exact16[1..]);
        assert_eq!(read_all(archive.as_mut(), 4), exact32);
        assert_eq!(read_range(archive.as_mut(), 4, 15, 4), exact32[15..19]);
    }
}

#[test]
fn godot_encrypted_directory_missing_wrong_and_malformed_keys() {
    let pack = build_pack(
        &KEY,
        &[Spec::encrypted("secret.bin", b"payload")],
        true,
        false,
    );
    let (_dir, path) = write("encdir.pck", &pack);

    expect_open_error(
        open(&path, OpenOptions::default()),
        "missing key",
        |error| matches!(error, Error::PasswordRequired),
    );
    for password in [
        "00".repeat(32).as_str(),
        "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz",
        "abc",
        "",
        "30313233343536373839616263646566",
    ] {
        expect_open_error(
            open(&path, with_password(Some(password))),
            "wrong or malformed key",
            |error| matches!(error, Error::WrongPassword),
        );
    }
    let mut archive = open(&path, with_password(Some(KEY_HEX))).expect("correct hex key");
    assert_eq!(read_all(archive.as_mut(), 0), b"payload");

    // Tampered ciphertext or MD5 mismatches look like a wrong key.
    let mut bad_md5 = pack.clone();
    bad_md5[100] ^= 0xFF;
    expect_open_error(
        open_bad(&bad_md5),
        "tampered directory md5",
        |error| matches!(error, Error::WrongPassword),
    );
    let mut bad_cipher = pack.clone();
    bad_cipher[100 + BLOB_HEADER + 1] ^= 0xFF;
    expect_open_error(
        open_bad(&bad_cipher),
        "tampered directory ciphertext",
        |error| matches!(error, Error::WrongPassword),
    );

    // A structural length overflow or truncation is Damaged.
    let mut bad_length = pack.clone();
    bad_length[100 + 16..100 + 24].copy_from_slice(&u64::MAX.to_le_bytes());
    expect_open_error(
        open_bad(&bad_length),
        "directory length overflow",
        |error| matches!(error, Error::Damaged(_)),
    );
    let truncated_header = &pack[..100 + 20];
    expect_open_error(
        open_bytes("truncated-header.pck", truncated_header, Some(KEY_HEX)),
        "truncated directory header",
        |error| matches!(error, Error::Damaged(_)),
    );
    let truncated_cipher = &pack[..100 + BLOB_HEADER + 8];
    expect_open_error(
        open_bytes("truncated-cipher.pck", truncated_cipher, Some(KEY_HEX)),
        "truncated directory ciphertext",
        |error| matches!(error, Error::Damaged(_)),
    );
}

fn open_bad(bytes: &[u8]) -> Result<Box<dyn Archive>, Error> {
    let (_dir, path) = write("bad.pck", bytes);
    open(&path, with_password(Some(KEY_HEX)))
}

fn open_bytes(
    name: &str,
    bytes: &[u8],
    password: Option<&str>,
) -> Result<Box<dyn Archive>, Error> {
    let (_dir, path) = write(name, bytes);
    open(&path, with_password(password))
}

#[test]
fn godot_encrypted_members_reject_damaged_and_truncated_blobs() {
    let pack = build_pack(&KEY, &[Spec::encrypted("secret.bin", b"0123456789")], false, false);
    let data_start = header_u64(&pack, 24) as usize;
    let (_dir, path) = write("members.pck", &pack);
    let mut archive = open(&path, with_password(Some(KEY_HEX))).expect("valid fixture");
    assert_eq!(read_all(archive.as_mut(), 0), b"0123456789");

    // Truncated 40-byte blob header; the directory size still fits inside the pack.
    let short_header = &pack[..data_start + 20];
    let (_dir, path) = write("short-header.pck", short_header);
    let mut archive = open(&path, with_password(Some(KEY_HEX))).expect("directory still validates");
    match archive.extract(0, &mut Vec::new()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("short blob header: {other:?}"),
    }
    match archive.extract_range(0, 0, 1, &mut Vec::new()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("short blob header range: {other:?}"),
    }

    // Header present, encrypted padded block missing.
    let short_cipher = &pack[..data_start + BLOB_HEADER];
    let (_dir, path) = write("short-cipher.pck", short_cipher);
    let mut archive = open(&path, with_password(Some(KEY_HEX))).expect("directory still validates");
    match archive.extract(0, &mut Vec::new()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("short blob ciphertext: {other:?}"),
    }

    // Directory plaintext size and blob header length disagree.
    let size_at = 100 + 4 + padded_path("secret.bin") + 8;
    let mut size_mismatch = pack.clone();
    size_mismatch[size_at..size_at + 8].copy_from_slice(&9u64.to_le_bytes());
    let (_dir, path) = write("size-mismatch.pck", &size_mismatch);
    let mut archive = open(&path, with_password(Some(KEY_HEX))).expect("directory still validates");
    match archive.extract(0, &mut Vec::new()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("size mismatch: {other:?}"),
    }

    // Bad MD5 or ciphertext yields WrongPassword and writes nothing.
    let mut bad_md5 = pack.clone();
    bad_md5[data_start] ^= 0x01;
    let (_dir, path) = write("bad-md5.pck", &bad_md5);
    let mut archive = open(&path, with_password(Some(KEY_HEX))).expect("directory validates");
    let mut out = Vec::new();
    match archive.extract(0, &mut out) {
        Err(Error::WrongPassword) => {}
        other => panic!("bad md5: {other:?}"),
    }
    assert!(out.is_empty());

    let mut bad_cipher = pack.clone();
    bad_cipher[data_start + BLOB_HEADER] ^= 0x01;
    let (_dir, path) = write("bad-cipher.pck", &bad_cipher);
    let mut archive = open(&path, with_password(Some(KEY_HEX))).expect("directory validates");
    let mut out = Vec::new();
    match archive.extract(0, &mut out) {
        Err(Error::WrongPassword) => {}
        other => panic!("bad ciphertext: {other:?}"),
    }
    assert!(out.is_empty());
    match archive.extract_range(0, 2, 3, &mut Vec::new()) {
        Err(Error::WrongPassword) => {}
        other => panic!("bad ciphertext range: {other:?}"),
    }
}

#[test]
fn godot_encrypted_large_member_ranges_across_chunks() {
    let data: Vec<u8> = (0..70_000usize).map(|index| (index % 251) as u8).collect();
    let pack = build_pack(&KEY, &[Spec::encrypted("big.bin", &data)], true, false);
    let (_dir, path) = write("large.pck", &pack);
    let mut archive = open(&path, with_password(Some(KEY_HEX))).expect("large encrypted pack");
    assert_eq!(read_all(archive.as_mut(), 0), data);
    assert_eq!(read_range(archive.as_mut(), 0, 65_530, 20), &data[65_530..65_550]);
    assert_eq!(read_range(archive.as_mut(), 0, 65_536, 16), &data[65_536..65_552]);
    assert_eq!(read_range(archive.as_mut(), 0, 69_990, 50), &data[69_990..]);
    assert_eq!(read_range(archive.as_mut(), 0, 0, 3), &data[..3]);

    // Range verification works on a fresh archive too (MD5 checked before any output).
    let mut fresh = open(&path, with_password(Some(KEY_HEX))).expect("fresh archive");
    assert_eq!(read_range(fresh.as_mut(), 0, 40_000, 17), &data[40_000..40_017]);
}

#[test]
fn godot_unencrypted_packs_ignore_password_and_keep_working() {
    let pack = build_pack(
        &KEY,
        &[Spec::plain("plain.txt", b"still plain")],
        false,
        false,
    );
    let (_dir, path) = write("plain.pck", &pack);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("probe") == false);
    for password in [None, Some("garbage"), Some(KEY_HEX)] {
        let mut archive = open(&path, with_password(password)).expect("a plain PCK");
        assert_eq!(names(archive.as_ref()), vec!["plain.txt".to_string()]);
        assert!(!archive.entries()[0].encrypted);
        assert_eq!(read_all(archive.as_mut(), 0), b"still plain");
        assert_eq!(read_range(archive.as_mut(), 0, 6, 5), b"plain");
    }
}
