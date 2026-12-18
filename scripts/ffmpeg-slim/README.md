# Slim FFmpeg runtime for Windows

`YetAnotherFileManager/Native/ffmpeg/win-x64` carries the LGPL FFmpeg runtime DLLs the Rust video
engine imports on Windows:

- `avcodec-63.dll`
- `avformat-63.dll`
- `avutil-61.dll`
- `swscale-10.dll`
- `swresample-7.dll`

The full `FFmpeg.LGPL` NuGet package supplies the matching headers and import libraries for the Rust
build (`FFMPEG_DIR`), but its five runtime DLLs are about 119 MiB together. These slim DLLs are
built from the same FFmpeg revision (`56e11dfd4ee14ee9984f8bce58006dc173835445`) with only the
components the engine needs, which keeps the Windows installer small while preserving the same ABI.
Together they are about 9.1 MiB, and they depend only on Windows system DLLs and each other (the
static libwinpthread is linked into the DLLs that need it).

## Included components

- **Decoders**: H.264, HEVC, VP8, VP9, AV1, MPEG-1/2/4, MS-MPEG4, WMV1/2/3/VC-1, FLV/H.263,
  VP3/VP6/VP7/Theora, MJPEG, ProRes, DV, RealVideo, raw video, common lossless codecs, AAC, MP1/2/3,
  AC-3/E-AC-3/DCA/TrueHD, Vorbis, Opus, FLAC, ALAC, WavPack, WMA, and PCM/ADPCM families.
- **Demuxers**: MP4/MOV/M4A/3GP, Matroska/WebM, AVI, ASF/WMV, FLV/F4V, MPEG-PS/TS, raw MPEG video,
  Ogg, WAV/W64, MP3, FLAC, AAC, AC-3/E-AC-3/DTS, AIFF, AMR, RealMedia, MXF, NUT, DV and CAF.
- **Encoders and muxer**: `libvpx` (VP8) and `libopus` for progressive WebM streaming through the
  `webm` muxer.
- **Hardware decode**: D3D11VA hwaccels for H.264, HEVC, VP9, AV1, MPEG-2, VC-1 and WMV3 with
  software fallback.
- **DLL version resources**: the build uses FFmpeg's own Windows resource scripts with file-version
  revision 1 (`windows/*.rc`), because the full `FFmpeg.LGPL` DLLs are revision 0. Windows
  Installer compares file versions while planning a major upgrade before removing the old product;
  an unversioned or equal-version DLL would be skipped and then deleted with the old product. The
  revision bump makes upgrades replace the DLLs correctly while keeping their FFmpeg metadata.

- **Excluded**: avfilter, avdevice, encoders other than the two above, GPL/nonfree codecs and
  network protocols.

## Rebuilding

Run from Git Bash on Windows with MinGW-w64 GCC (`gcc`, `ar`, `ranlib`, `windres`, `strip`), NASM,
CMake, Ninja, `perl`, `diff` and `curl` on `PATH`. For example, with Scoop's MinGW toolchain:

```bash
PATH="/c/ProgramData/scoop/apps/mingw/current/bin:/g/path/to/nasm:$PATH" \
    ./scripts/ffmpeg-slim/build.sh
```

The script downloads the pinned upstream archives into the ignored `.temp/ffmpeg-slim` folder,
builds libvpx 1.15.2 and opus 1.5.2 as static libraries, configures FFmpeg with the component list
above, and copies the five stripped DLLs into `YetAnotherFileManager/Native/ffmpeg/win-x64`.
Unmodified upstream sources and intermediate files stay under `.temp/ffmpeg-slim` and are not
committed.

## License

- FFmpeg is licensed under the LGPL, version 2.1 or later (see `licenses/FFmpeg-COPYING.LGPLv2.1`
  and `licenses/FFmpeg-COPYING.LGPLv3`). The build does not enable GPL or nonfree components.
- libvpx is licensed under the BSD license (see `licenses/libvpx-LICENSE` and
  `licenses/libvpx-PATENTS`).
- Opus is licensed under the BSD license (see `licenses/opus-COPYING`).

Corresponding source is available from the pinned upstream archives fetched by `build.sh`:

- FFmpeg commit `56e11dfd4ee14ee9984f8bce58006dc173835445`:
  <https://github.com/FFmpeg/FFmpeg/archive/56e11dfd4ee14ee9984f8bce58006dc173835445.tar.gz>
- libvpx 1.15.2: <https://github.com/webmproject/libvpx/archive/refs/tags/v1.15.2.tar.gz>
- opus 1.5.2: <https://downloads.xiph.org/releases/opus/opus-1.5.2.tar.gz>
