#!/usr/bin/env bash
# Builds the minimal LGPL FFmpeg shared libraries bundled on Windows:
# avcodec-63.dll, avformat-63.dll, avutil-61.dll, swscale-10.dll and swresample-7.dll.
#
# The build uses the same FFmpeg revision as the FFmpeg.LGPL NuGet package whose headers and import
# libraries the Rust video engine links against. Run it from Git Bash with a MinGW-w64 GCC
# toolchain, NASM, CMake and Ninja on PATH, for example:
#
#   PATH="/c/ProgramData/scoop/apps/mingw/current/bin:$PATH" ./scripts/ffmpeg-slim/build.sh
#
# Build products stay under .temp/ffmpeg-slim (ignored by Git); the resulting DLLs are copied into
# YetAnotherFileManager/Native/ffmpeg/win-x64, which is committed to the repository.
set -euo pipefail

script_dir=$(cd "$(dirname "$0")" && pwd)
repo_root=$(cd "$script_dir/../.." && pwd)
work=${FFMPEG_SLIM_WORK:-"$repo_root/.temp/ffmpeg-slim"}
jobs=${JOBS:-$(nproc 2>/dev/null || echo 4)}
output_dir="$repo_root/YetAnotherFileManager/Native/ffmpeg/win-x64"

ffmpeg_commit=56e11dfd4ee14ee9984f8bce58006dc173835445
ffmpeg_dir="FFmpeg-$ffmpeg_commit"
libvpx_dir="libvpx-1.15.2"
opus_dir="opus-1.5.2"

die() {
    echo "ffmpeg-slim: $*" >&2
    exit 1
}

# Convert an MSYS path such as /g/repo to the Windows form G:/repo expected by native MinGW tools.
winpath() {
    local path=$1
    if [[ "$path" =~ ^/([a-zA-Z])/(.*)$ ]]; then
        printf '%s:/%s' "${BASH_REMATCH[1]^^}" "${BASH_REMATCH[2]}"
    elif [[ "$path" =~ ^/([a-zA-Z])$ ]]; then
        printf '%s:/' "${BASH_REMATCH[1]^^}"
    else
        printf '%s' "$path"
    fi
}

# Resolve a command to its executable path (adding .exe when MSYS omits it) in Windows form.
tool_win() {
    local name=$1 path
    path=$(command -v "$name") || die "missing required tool: $name"
    if [ ! -f "$path" ] && [ -f "$path.exe" ]; then
        path="$path.exe"
    fi
    winpath "$path"
}

for tool in gcc ar ranlib strip nm windres dlltool make nasm cmake ninja curl tar diff perl sha256sum; do
    command -v "$tool" >/dev/null 2>&1 || die "missing required tool: $tool"
done

mkdir -p "$work/src" "$work/downloads" "$work/tools" "$work/build" "$work/prefix" "$work/out"
prefix_win=$(winpath "$work/prefix")
out_win=$(winpath "$work/out")

# Cross-prefixed tool names are expected by FFmpeg's MinGW configuration. Some MinGW distributions
# put the unprefixed tools first; wrappers keep the configure step independent of that detail.
for tool in gcc g++ ar ranlib nm strip windres dlltool ld objdump objcopy; do
    wrapper="$work/tools/x86_64-w64-mingw32-$tool"
    printf '#!/bin/sh\nexec %s "$@"\n' "$tool" > "$wrapper"
    chmod +x "$wrapper"
done
export PATH="$work/tools:$script_dir:$PATH"
chmod +x "$script_dir/pkg-config"
export FFMPEG_SLIM_PREFIX="$prefix_win"

fetch_and_extract() {
    local archive="$work/downloads/$1" url=$2 expected=$3 directory=$4
    if [ ! -f "$archive" ] || ! printf '%s  %s\n' "$expected" "$archive" | sha256sum -c - >/dev/null 2>&1; then
        curl -fL --retry 3 -o "$archive.part" "$url"
        mv "$archive.part" "$archive"
        printf '%s  %s\n' "$expected" "$archive" | sha256sum -c -
    fi
    if [ ! -d "$work/src/$directory" ]; then
        tar -xzf "$archive" -C "$work/src"
    fi
}

fetch_and_extract ffmpeg.tar.gz \
    "https://github.com/FFmpeg/FFmpeg/archive/$ffmpeg_commit.tar.gz" \
    "0955B3A656F5BCE2AC09737C28B29460DFCDC05F98075A26D1255FA5AEC384AB" "$ffmpeg_dir"
fetch_and_extract libvpx.tar.gz \
    "https://github.com/webmproject/libvpx/archive/refs/tags/v1.15.2.tar.gz" \
    "26FCD3DB88045DEE380E581862A6EF106F49B74B6396EE95C2993A260B4636AA" "$libvpx_dir"
fetch_and_extract opus-1.5.2.tar.gz \
    "https://downloads.xiph.org/releases/opus/opus-1.5.2.tar.gz" \
    "65C1D2F78B9F2FB20082C38CBE47C951AD5839345876E46941612EE87F9A7CE1" "$opus_dir"

echo "=== libvpx $libvpx_dir"
libvpx_path="$work/src/$libvpx_dir"
(
    cd "$libvpx_path"
    ./configure \
        --target=x86_64-win64-gcc \
        --prefix="$prefix_win" \
        --disable-shared --enable-static \
        --disable-vp8-decoder --disable-vp9 \
        --disable-postproc \
        --disable-examples --disable-tools --disable-docs --disable-unit-tests \
        --disable-install-bins --disable-install-docs \
        --disable-webm-io --disable-libyuv --disable-dependency-tracking \
        --as=nasm > "$work/libvpx-configure.log" 2>&1
    # The generated make include stores the MSYS source path; native MinGW make needs the Windows form.
    posix_source=$(pwd)
    windows_source=$(pwd -W)
    sed -i "s|$posix_source|$windows_source|g" libs-x86_64-win64-gcc.mk
    make -j"$jobs" > "$work/libvpx-make.log" 2>&1
    make install > "$work/libvpx-install.log" 2>&1
)

echo "=== opus $opus_dir"
(
    cmake -S "$(winpath "$work/src/$opus_dir")" -B "$(winpath "$work/build/opus")" -G Ninja \
        -DCMAKE_BUILD_TYPE=Release \
        -DCMAKE_C_COMPILER="$(tool_win gcc)" \
        -DCMAKE_AR="$(tool_win ar)" \
        -DCMAKE_RANLIB="$(tool_win ranlib)" \
        -DOPUS_BUILD_SHARED_LIBRARY=OFF \
        -DOPUS_BUILD_TESTING=OFF \
        -DOPUS_BUILD_PROGRAMS=OFF \
        -DOPUS_INSTALL_PKG_CONFIG_MODULE=OFF \
        -DOPUS_INSTALL_CMAKE_CONFIG_MODULE=OFF \
        -DCMAKE_INSTALL_PREFIX="$prefix_win" > "$work/opus-configure.log" 2>&1
    cmake --build "$(winpath "$work/build/opus")" --parallel "$jobs" > "$work/opus-make.log" 2>&1
    cmake --install "$(winpath "$work/build/opus")" > "$work/opus-install.log" 2>&1
)

echo "=== FFmpeg $ffmpeg_commit"
ffmpeg_path="$work/src/$ffmpeg_dir"
# FFmpeg's Windows resource files carry the DLL VERSIONINFO used by Windows Installer to decide
# whether an upgrade must replace an existing file. Revision 1 marks these slim builds as newer
# than the full-build DLLs (revision 0) so major upgrades replace those files instead of skipping
# them and leaving the old product's removal to delete them.
res_dir="$script_dir/windows"
cp "$res_dir/avcodecres.rc" "$ffmpeg_path/libavcodec/avcodecres.rc"
cp "$res_dir/avformatres.rc" "$ffmpeg_path/libavformat/avformatres.rc"
cp "$res_dir/avutilres.rc" "$ffmpeg_path/libavutil/avutilres.rc"
cp "$res_dir/swscaleres.rc" "$ffmpeg_path/libswscale/swscaleres.rc"
cp "$res_dir/swresampleres.rc" "$ffmpeg_path/libswresample/swresampleres.rc"
decoders=(
    h264 hevc vp8 vp9 av1
    mpeg1video mpeg2video mpegvideo mpeg4
    msmpeg4v1 msmpeg4v2 msmpeg4v3 wmv1 wmv2 wmv3 vc1
    flv h263 h263p h263i
    vp3 vp6 vp6a vp6f vp7 theora
    mjpeg prores dvvideo
    rv10 rv20 rv30 rv40 rv60
    rawvideo msvideo1 cinepak ffv1 huffyuv ffvhuff svq1 svq3
    aac aac_fixed aac_latm
    mp1 mp1float mp2 mp2float mp3 mp3float mp3on4
    ac3 ac3_fixed eac3 dca truehd mlp
    vorbis opus flac alac wavpack
    wmav1 wmav2 wmapro wmalossless wmavoice
    cook ra_144 ra_288 sipr atrac3 atrac3p amrnb amrwb
    pcm_u8 pcm_s8 pcm_s16le pcm_s16be pcm_u16le pcm_u16be
    pcm_s24le pcm_s24be pcm_u24le pcm_u24be
    pcm_s32le pcm_s32be pcm_u32le pcm_u32be
    pcm_f32le pcm_f32be pcm_f64le pcm_f64be
    pcm_alaw pcm_mulaw pcm_dvd pcm_bluray
    adpcm_ima_qt adpcm_ima_wav adpcm_ms adpcm_yamaha
    dvaudio
)
demuxers=(
    mov matroska avi asf flv live_flv
    mpegps mpegts mpegtsraw mpegvideo
    ogg wav w64 mp3 flac aac ac3 eac3 dts dtshd aiff amr
    rm mxf nut dv caf
)
parsers=(
    h264 hevc vp8 vp9 av1
    mpegvideo mpeg4video vc1 rv34 h263 vp3
    aac aac_latm ac3 dca mpegaudio
    opus vorbis flac mjpeg cook sipr
)
encoders=(libvpx_vp8 libopus)
muxers=(webm)
protocols=(file)
bsfs=(extract_extradata h264_mp4toannexb hevc_mp4toannexb aac_adtstoasc vp9_superframe vp9_superframe_split)
hwaccels=(
    h264_d3d11va h264_d3d11va2
    hevc_d3d11va hevc_d3d11va2
    vp9_d3d11va vp9_d3d11va2
    av1_d3d11va av1_d3d11va2
    mpeg2_d3d11va mpeg2_d3d11va2
    vc1_d3d11va vc1_d3d11va2
    wmv3_d3d11va wmv3_d3d11va2
)
args=(
    --prefix="$out_win"
    --arch=x86_64 --target-os=mingw32
    --enable-cross-compile --cross-prefix=x86_64-w64-mingw32-
    --disable-everything
    --enable-shared --disable-static
    --disable-programs --disable-doc --disable-debug
    # --enable-small disables windres, which would drop the DLL VERSIONINFO and break MSI upgrades.
    --optflags=-Os
    --disable-avdevice --disable-avfilter
    --disable-autodetect --disable-network
    --disable-iconv --disable-zlib --disable-bzlib --disable-lzma
    --enable-d3d11va
    --enable-libvpx --enable-libopus
    --pkg-config="$script_dir/pkg-config"
    --extra-cflags="-I$prefix_win/include"
    --extra-ldflags="-static-libgcc -L$prefix_win/lib"
    --extra-libs="-Wl,-Bstatic -lwinpthread -Wl,-Bdynamic"
)
for name in "${decoders[@]}"; do args+=(--enable-decoder="$name"); done
for name in "${demuxers[@]}"; do args+=(--enable-demuxer="$name"); done
for name in "${parsers[@]}"; do args+=(--enable-parser="$name"); done
for name in "${encoders[@]}"; do args+=(--enable-encoder="$name"); done
for name in "${muxers[@]}"; do args+=(--enable-muxer="$name"); done
for name in "${protocols[@]}"; do args+=(--enable-protocol="$name"); done
for name in "${bsfs[@]}"; do args+=(--enable-bsf="$name"); done
for name in "${hwaccels[@]}"; do args+=(--enable-hwaccel="$name"); done

(
    cd "$ffmpeg_path"
    ./configure "${args[@]}" > "$work/ffmpeg-configure.log" 2>&1
    make -j"$jobs" > "$work/ffmpeg-make.log" 2>&1
)

mkdir -p "$output_dir"
for dll in avcodec-63.dll avformat-63.dll avutil-61.dll swscale-10.dll swresample-7.dll; do
    case "$dll" in
        avcodec-*) built="$ffmpeg_path/libavcodec/$dll" ;;
        avformat-*) built="$ffmpeg_path/libavformat/$dll" ;;
        avutil-*) built="$ffmpeg_path/libavutil/$dll" ;;
        swscale-*) built="$ffmpeg_path/libswscale/$dll" ;;
        swresample-*) built="$ffmpeg_path/libswresample/$dll" ;;
    esac
    [ -f "$built" ] || die "FFmpeg did not produce $built"
    cp "$built" "$output_dir/$dll"
    strip --strip-unneeded "$output_dir/$dll"
done
echo "Updated slim FFmpeg DLLs in $output_dir"
ls -lh "$output_dir"
