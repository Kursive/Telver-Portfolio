#!/usr/bin/env bash
# Builds web-optimised videos and posters for the site from the untouched
# originals in media-src/video/. Output goes to public/videos and
# public/images/posters. Requires ffmpeg (libx264, libvpx-vp9, libwebp).
#
# The source clips are ~5 s long and their first and last frames differ, so a
# plain loop would show a visible jump. Every output is therefore built as a
# "ping-pong": forward, then the same frames in reverse. The loop is seamless
# and no frames are invented.
#
# The studio hero (variant 2 of the site) is a ~12 s story shot: he sits, stands up,
# walks to the camera and ends on a close-up. It cannot be ping-ponged (he would
# walk backwards) and a cross-dissolve shows a ghosted double face, so the loop
# dips through black instead: fade in at the start, fade out at the end. The scene
# is almost black anyway, so the loop point reads as a cinematic beat.
#
#   npm run media:video            everything
#   bash scripts/optimize-video.sh studio     only the studio hero
#   bash scripts/optimize-video.sh classic    only the original hero + vertical video
set -euo pipefail
cd "$(dirname "$0")/.."

H=media-src/video/portrait-landscape-16-9.mp4   # 2560x1440, 16:9
V=media-src/video/portrait-vertical-9-16.mp4    # 1728x2176 (actually 4:5), has a 40px dark bar on top
S=media-src/video/studio-hero-4k.mp4           # 3840x2160, 24 fps, ~12.6 s (v3, the improved version; the 1080p copy is only a compressed duplicate)
OUT=public/videos
POSTERS=public/images/posters
ONLY="${1:-all}"
want() { [ "$ONLY" = all ] || [ "$ONLY" = "$1" ]; }
mkdir -p "$OUT" "$POSTERS"

frames() { ffprobe -v error -count_frames -select_streams v:0 \
  -show_entries stream=nb_read_frames -of csv=p=0 "$1"; }

# pingpong <src> <pre-filter> <basename> <mp4-crf> <webm-crf|0>
pingpong() {
  local src="$1" pre="$2" name="$3" crf_mp4="$4" crf_webm="$5"
  local n; n=$(frames "$src")
  local fc="[0:v]${pre}format=yuv420p,split[a][b];[b]reverse,trim=start_frame=1:end_frame=$((n-1)),setpts=PTS-STARTPTS[r];[a][r]concat=n=2:v=1:a=0[v]"
  echo ">> $name.mp4"
  ffmpeg -v error -y -i "$src" -filter_complex "$fc" -map "[v]" -r 24 \
    -c:v libx264 -preset slow -crf "$crf_mp4" -profile:v high -pix_fmt yuv420p \
    -movflags +faststart -an "$OUT/$name.mp4"
  if [ "$crf_webm" != "0" ]; then
    echo ">> $name.webm"
    ffmpeg -v error -y -i "$src" -filter_complex "$fc" -map "[v]" -r 24 \
      -c:v libvpx-vp9 -b:v 0 -crf "$crf_webm" -row-mt 1 -deadline good -cpu-used 3 \
      -pix_fmt yuv420p -an "$OUT/$name.webm"
  fi
}

# poster <src> <filter> <out.webp>   (first frame, so the video starts exactly on it)
poster() {
  ffmpeg -v error -y -i "$1" -vf "$2" -frames:v 1 -c:v libwebp -quality 80 "$3"
}

if want classic; then
# --- Hero (16:9) -------------------------------------------------------------
pingpong "$H" "scale=1920:1080:flags=lanczos,"       hero-1920 25 34
pingpong "$H" ""                                      hero-2560 27 0
# Portrait crop of the same footage for phones: keeps the face + torso large
pingpong "$H" "crop=960:1440:850:0,"                  hero-mobile 25 34

poster "$H" "scale=1920:1080:flags=lanczos"           "$POSTERS/hero-1920.webp"
poster "$H" "crop=960:1440:850:0"                     "$POSTERS/hero-mobile.webp"

# --- Secondary vertical video -------------------------------------------------
pingpong "$V" "crop=1728:2134:0:42,scale=1080:-2:flags=lanczos," about-vertical 26 35
poster "$V" "crop=1728:2134:0:42,scale=1080:-2:flags=lanczos" "$POSTERS/about-vertical.webp"
fi

if want studio; then
# fadeloop <src> <pre-filter> <basename> <mp4-crf> <webm-crf|0>
# Whole clip once, black → picture at the start and picture → black at the end.
FADE=0.9
fadeloop() {
  local src="$1" pre="$2" name="$3" crf_mp4="$4" crf_webm="$5"
  local dur; dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$src")
  local st; st=$(awk -v d="$dur" -v f="$FADE" 'BEGIN{printf "%.3f", d-f}')
  local vf="${pre}fade=t=in:st=0:d=$FADE,fade=t=out:st=$st:d=$FADE,format=yuv420p"
  echo ">> $name.mp4"
  ffmpeg -v error -y -i "$src" -vf "$vf" -r 24 \
    -c:v libx264 -preset slow -crf "$crf_mp4" -profile:v high -pix_fmt yuv420p \
    -x264-params aq-mode=3:deblock=-1,-1 -movflags +faststart -an "$OUT/$name.mp4"
  if [ "$crf_webm" != "0" ]; then
    echo ">> $name.webm"
    ffmpeg -v error -y -i "$src" -vf "$vf" -r 24 \
      -c:v libvpx-vp9 -b:v 0 -crf "$crf_webm" -row-mt 1 -deadline good -cpu-used 3 \
      -pix_fmt yuv420p -an "$OUT/$name.webm"
  fi
}

# poster: the first fully visible frame (right after the fade-in), so the video lands on it
fadeposter() {
  ffmpeg -v error -y -ss "$FADE" -i "$1" -vf "$2" -frames:v 1 -c:v libwebp -quality 82 "$3"
}

# --- Studio hero (the main Hero) -----------------------------------------------
# Desktop: 1920x1080 (and 2560x1440 for very wide screens), downscaled from the 4K master.
# Phones: 2:3 portrait crop around the figure (centre x≈2036 of 3840), 960x1440.
SC="scale=1920:1080:flags=lanczos"
fadeloop "$S" "$SC,"                                  hero-studio-1920 25 32
fadeloop "$S" "scale=2560:1440:flags=lanczos,"        hero-studio-2560 26 0
fadeloop "$S" "crop=1440:2160:1316:0,scale=960:1440:flags=lanczos," hero-studio-mobile 24 32
fadeposter "$S" "$SC"                                 "$POSTERS/hero-studio-1920.webp"
fadeposter "$S" "crop=1440:2160:1316:0,scale=960:1440:flags=lanczos" "$POSTERS/hero-studio-mobile.webp"
fi

echo "done:"; ls -la "$OUT" "$POSTERS"
