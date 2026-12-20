//! In-place extraction: the archive gives its members up from its tail and shrinks as it goes.
//!
//! Every test here checks the two claims that make the feature worth having: the members come back
//! byte for byte, and what is left of the archive is still a real archive the engine can open.

use std::cell::Cell;
use std::fs;
use std::io::Cursor;
use std::path::Path;

use yafm_archive::{
    create, extract_in_place, open, CreateOptions, Error, Format, InPlaceOptions, Method,
    OpenOptions,
};

/// Writes one archive of `format` with a file, another file and an empty folder, in that order.
fn build(path: &Path, format: Format) -> Vec<(&'static str, Vec<u8>)> {
    let members = vec![
        ("first.txt", b"the first member of the archive\n".to_vec()),
        ("second.bin", (0..4096u32).map(|at| (at % 251) as u8).collect()),
        ("folder", Vec::new()),
    ];

    let mut writer = create(format, path, CreateOptions::default()).expect("a writer");

    for (name, bytes) in members.iter().take(2) {
        let mut source = Cursor::new(bytes.clone());
        writer
            .add_file(name, &mut source, bytes.len() as u64, Some(1_700_000_000_000))
            .unwrap_or_else(|error| panic!("adding {name}: {error}"));
    }

    writer.add_directory("folder").expect("a folder");
    writer.finish().expect("the end of the archive");

    members
}

/// The names an archive still holds, which is how a cancellation is checked.
fn names(path: &Path) -> Vec<String> {
    let archive = open(path, OpenOptions::default()).expect("the archive still opens");
    archive
        .entries()
        .iter()
        .map(|entry| entry.name.clone())
        .collect()
}

/// The bytes of one member of a still-readable archive.
fn contents(path: &Path, name: &str) -> Vec<u8> {
    let mut archive = open(path, OpenOptions::default()).expect("the archive still opens");
    let index = archive
        .entries()
        .iter()
        .position(|entry| entry.name == name)
        .unwrap_or_else(|| panic!("{name} is missing from {:?}", names(path)));

    let mut bytes = Vec::new();
    archive.extract(index, &mut bytes).expect("the member");
    bytes
}

#[test]
fn a_zip_gives_up_its_members_in_place() {
    let folder = tempfile::tempdir().expect("a folder");
    let archive = folder.path().join("members.zip");
    let out = folder.path().join("out");
    let members = build(&archive, Format::Zip);

    // What the progress callback said, in the order it said it.
    let mut reports: Vec<(u64, u64, String)> = Vec::new();

    let count = extract_in_place(
        &archive,
        &out,
        &InPlaceOptions::default(),
        &mut |done, total, name| reports.push((done, total, name.to_string())),
        &|| false,
    )
    .expect("the extraction");

    assert_eq!(members.len(), count);
    assert_eq!(
        members[0].1,
        fs::read(out.join("first.txt")).expect("a member")
    );
    assert_eq!(members[1].1, fs::read(out.join("second.bin")).expect("a member"));
    assert!(out.join("folder").is_dir(), "the folder member is made");

    // The members come out from the back, so the last one written is the first one reported.
    let total_bytes = (members[0].1.len() + members[1].1.len()) as u64;
    let reported: Vec<&str> = reports.iter().map(|(_, _, name)| name.as_str()).collect();
    assert_eq!(["folder/", "second.bin", "first.txt"], reported.as_slice());
    assert_eq!(
        vec![0, members[1].1.len() as u64, total_bytes],
        reports.iter().map(|(done, _, _)| *done).collect::<Vec<_>>()
    );
    assert!(reports.iter().all(|(_, total, _)| *total == total_bytes));

    // Nothing is left of the archive: the space it held is back on the disk.
    assert!(
        !archive.exists() || fs::metadata(&archive).expect("the file").len() == 0,
        "the archive should be gone"
    );
}

#[test]
fn a_large_member_reports_its_bytes_while_it_streams() {
    let folder = tempfile::tempdir().expect("a folder");
    let archive = folder.path().join("large.zip");
    let out = folder.path().join("out");
    let body: Vec<u8> = (0..3 * 1024 * 1024 + 123)
        .map(|at| (at % 251) as u8)
        .collect();
    let expected = body.len() as u64;

    let mut writer = create(Format::Zip, &archive, CreateOptions::default()).expect("a writer");
    writer
        .add_file("large.bin", &mut Cursor::new(&body), expected, None)
        .expect("a member");
    writer.finish().expect("the end of the archive");

    let mut reports: Vec<(u64, u64, String)> = Vec::new();
    extract_in_place(
        &archive,
        &out,
        &InPlaceOptions::default(),
        &mut |done, total, name| reports.push((done, total, name.to_string())),
        &|| false,
    )
    .expect("the extraction");

    assert_eq!(body, fs::read(out.join("large.bin")).expect("the member"));
    assert!(reports.len() > 2, "a streaming member reports between 1 MiB steps");
    assert!(reports.windows(2).all(|pair| pair[0].0 <= pair[1].0), "{reports:?}");
    assert!(reports.iter().all(|(_, total, _)| *total == expected));
    assert!(
        reports.iter().any(|(done, _, _)| *done > 0 && *done < expected),
        "the member reported bytes before it finished: {reports:?}"
    );
    assert_eq!(Some((expected, expected)), reports.last().map(|(done, total, _)| (*done, *total)));
}

#[test]
fn a_cancelled_zip_still_opens_with_what_is_left() {
    let folder = tempfile::tempdir().expect("a folder");
    let archive = folder.path().join("cancelled.zip");
    let out = folder.path().join("out");
    let members = build(&archive, Format::Zip);

    // Stop once the first member is out, which is the folder: the two files are still inside.
    let done = Cell::new(0usize);

    let result = extract_in_place(
        &archive,
        &out,
        &InPlaceOptions::default(),
        &mut |_, _, _| done.set(done.get() + 1),
        &|| done.get() >= 1,
    );

    assert!(matches!(result, Err(Error::Cancelled)), "{result:?}");
    assert!(out.join("folder").is_dir(), "the member that came out is on disk");
    assert!(!out.join("first.txt").exists(), "nothing past the cut was written");

    // The archive was cut down to the members that are still in it, and it still opens.
    assert_eq!(["first.txt", "second.bin"], names(&archive).as_slice());
    assert_eq!(members[0].1, contents(&archive, "first.txt"));
    assert_eq!(members[1].1, contents(&archive, "second.bin"));
    assert!(fs::metadata(&archive).expect("the file").len() > 0);
}

#[test]
fn a_tar_gives_up_its_members_in_place() {
    let folder = tempfile::tempdir().expect("a folder");
    let archive = folder.path().join("members.tar");
    let out = folder.path().join("out");
    let members = build(&archive, Format::Tar);

    let mut names_seen: Vec<String> = Vec::new();

    let count = extract_in_place(
        &archive,
        &out,
        &InPlaceOptions::default(),
        &mut |_, _, name| names_seen.push(name.to_string()),
        &|| false,
    )
    .expect("the extraction");

    assert_eq!(members.len(), count);
    assert_eq!(members[0].1, fs::read(out.join("first.txt")).expect("a member"));
    assert_eq!(members[1].1, fs::read(out.join("second.bin")).expect("a member"));
    assert!(out.join("folder").is_dir(), "the folder member is made");
    assert_eq!(["folder/", "second.bin", "first.txt"], names_seen.as_slice());

    assert!(
        !archive.exists() || fs::metadata(&archive).expect("the file").len() == 0,
        "the archive should be gone"
    );
}

#[test]
fn a_cancelled_tar_still_opens_with_what_is_left() {
    let folder = tempfile::tempdir().expect("a folder");
    let archive = folder.path().join("cancelled.tar");
    let out = folder.path().join("out");
    let members = build(&archive, Format::Tar);

    let done = Cell::new(0usize);

    let result = extract_in_place(
        &archive,
        &out,
        &InPlaceOptions::default(),
        &mut |_, _, _| done.set(done.get() + 1),
        &|| done.get() >= 1,
    );

    assert!(matches!(result, Err(Error::Cancelled)), "{result:?}");
    assert!(out.join("folder").is_dir(), "the member that came out is on disk");

    // The prefix ends at a member boundary and carries its own end blocks, so it lists again.
    assert_eq!(["first.txt", "second.bin"], names(&archive).as_slice());
    assert_eq!(members[0].1, contents(&archive, "first.txt"));
    assert_eq!(members[1].1, contents(&archive, "second.bin"));
}

#[test]
fn a_failure_after_a_cut_still_leaves_a_readable_archive() {
    let folder = tempfile::tempdir().expect("a folder");
    let archive = folder.path().join("members.zip");
    let out = folder.path().join("out");
    let members = build(&archive, Format::Zip);

    // The back-to-front drain takes the folder first, then second.bin, whose destination is occupied.
    fs::create_dir_all(&out).expect("the destination");
    fs::write(out.join("second.bin"), b"the user's file").expect("the occupied destination");

    let result = extract_in_place(
        &archive,
        &out,
        &InPlaceOptions::default(),
        &mut |_, _, _| {},
        &|| false,
    );

    assert!(matches!(result, Err(Error::Other(_))), "{result:?}");

    // The folder was already cut away, but the remaining prefix was closed again so it still opens.
    assert_eq!(["first.txt", "second.bin"], names(&archive).as_slice());
    assert_eq!(members[0].1, contents(&archive, "first.txt"));
    assert_eq!(members[1].1, contents(&archive, "second.bin"));
    assert_eq!(b"the user's file".to_vec(), fs::read(out.join("second.bin")).expect("the occupied file"));
}

#[test]
fn a_failed_member_leaves_the_archive_alone() {
    let folder = tempfile::tempdir().expect("a folder");
    let archive = folder.path().join("damaged.zip");
    let out = folder.path().join("out");

    // Stored, so the member's body in the file is the member itself and one byte of it can be
    // turned into a CRC failure.
    let stored = CreateOptions {
        method: Method::Store,
        ..CreateOptions::default()
    };

    let bodies = [
        ("first.txt", b"the first member of the archive\n".to_vec()),
        ("second.bin", (0..4096u32).map(|at| (at % 251) as u8).collect()),
    ];

    let mut writer = create(Format::Zip, &archive, stored).expect("a writer");
    for (name, bytes) in &bodies {
        let mut source = Cursor::new(bytes.clone());
        writer
            .add_file(name, &mut source, bytes.len() as u64, None)
            .expect("a member");
    }
    writer.finish().expect("the end of the archive");

    let before = fs::metadata(&archive).expect("the archive file").len();

    // One byte inside the last member's body, which is the member an in-place extraction takes first.
    let mut bytes = fs::read(&archive).expect("the archive bytes");
    let at = bytes
        .windows(bodies[1].1.len())
        .position(|window| window == bodies[1].1)
        .expect("the member's body in the file");
    bytes[at + 16] ^= 0xFF;
    fs::write(&archive, &bytes).expect("the damaged archive");

    let result = extract_in_place(
        &archive,
        &out,
        &InPlaceOptions::default(),
        &mut |_, _, _| {},
        &|| false,
    );

    assert!(matches!(result, Err(Error::Damaged(_))), "{result:?}");

    // The cut behind a member that failed is not made: the file is exactly as long as it was, and
    // the member behind it never left the archive.
    assert_eq!(before, fs::metadata(&archive).expect("the archive file").len());
    assert!(!out.join("first.txt").exists(), "nothing past the failure was written");
    assert!(!out.join("second.bin").exists(), "the half-written member is taken back");
    assert_eq!(
        ["first.txt", "second.bin"],
        names(&archive).as_slice(),
        "the archive still holds every member"
    );
}

#[test]
fn a_destination_that_is_in_the_way_stops_the_extraction() {
    let folder = tempfile::tempdir().expect("a folder");
    let archive = folder.path().join("in-the-way.zip");
    let out = folder.path().join("out");

    build(&archive, Format::Zip);
    let before = fs::read(&archive).expect("the archive bytes");

    // The first member an in-place extraction takes is the folder, and a file is in its place.
    fs::create_dir_all(&out).expect("the destination");
    fs::write(out.join("folder"), b"a file this must not overwrite").expect("the file in the way");

    let result = extract_in_place(
        &archive,
        &out,
        &InPlaceOptions::default(),
        &mut |_, _, _| {},
        &|| false,
    );

    assert!(matches!(result, Err(Error::Other(_))), "{result:?}");
    assert_eq!(
        b"a file this must not overwrite".to_vec(),
        fs::read(out.join("folder")).expect("the file in the way"),
        "the file in the way is untouched"
    );
    assert_eq!(before, fs::read(&archive).expect("the archive bytes"));
}

#[test]
fn a_seven_zip_cannot_be_emptied_in_place() {
    let folder = tempfile::tempdir().expect("a folder");
    let archive = folder.path().join("members.7z");

    let mut writer = create(Format::SevenZip, &archive, CreateOptions::default())
        .expect("a 7z writer");
    let mut source = Cursor::new(b"seven".to_vec());
    writer
        .add_file("seven.txt", &mut source, 5, None)
        .expect("a member");
    writer.finish().expect("the end of the archive");

    let result = extract_in_place(
        &archive,
        &folder.path().join("out"),
        &InPlaceOptions::default(),
        &mut |_, _, _| {},
        &|| false,
    );

    assert!(matches!(result, Err(Error::Unsupported(_))), "{result:?}");
    assert!(archive.is_file(), "an untouched archive is left alone");
}
