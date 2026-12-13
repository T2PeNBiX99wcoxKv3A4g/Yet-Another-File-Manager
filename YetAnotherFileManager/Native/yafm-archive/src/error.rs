//! What can go wrong while reading or writing an archive.
//!
//! The variants are chosen so a caller can tell the difference between "the container is broken",
//! "the file needs a password", "the password is wrong" and "this engine does not know the format":
//! each of those needs a different message in the window.

/// The error every fallible call in this crate returns.
#[derive(Debug, thiserror::Error)]
pub enum Error {
    #[error("unsupported format: {0}")]
    Unsupported(String),
    #[error("the archive is damaged: {0}")]
    Damaged(String),
    #[error("the archive needs a password")]
    PasswordRequired,
    #[error("the password is wrong")]
    WrongPassword,
    #[error("i/o error: {0}")]
    Io(#[from] std::io::Error),
    #[error("invalid name: {0}")]
    InvalidName(String),
    #[error("cancelled")]
    Cancelled,
    #[error("{0}")]
    Other(String),
}

pub type Result<T> = std::result::Result<T, Error>;
