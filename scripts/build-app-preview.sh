#!/bin/sh
# Silent interface preview made from the actual development-app screenshots.
# This is an animated presentation, not a recording of a completed booking.
set -eu
ffmpeg -y -loop 1 -framerate 24 -i public/app-preview/home-light.png -loop 1 -framerate 24 -i public/app-preview/home-dark.png -filter_complex '[0:v]format=yuv420p,setsar=1[a];[1:v]format=yuv420p,setsar=1[b];[a][b]xfade=transition=fade:duration=1:offset=4[v]' -map '[v]' -t 9 -an -c:v libx264 -preset slow -crf 22 -movflags +faststart public/app-preview/pezvo-app-preview.mp4
