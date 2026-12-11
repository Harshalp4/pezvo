"""Build the website walkthrough from simulator captures and labelled promotional reward edits."""
from pathlib import Path
import subprocess
import json
import tempfile

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public/app-preview'
# Source, duration, source start. Still frames give viewers time to read.
segments = [
    ('public/app-preview/simulator-home.png', 2, 0),
    ('scripts/app-booking-source.mp4', 4, 0.45),
    ('public/app-preview/simulator-detail.png', 3, 0),
    ('scripts/app-delivered-source.mp4', 4, 0.2),
    ('public/app-preview/simulator-home.png', 1, 0),
    ('public/app-preview/journey/scratch-25.png', 2, 0),
    ('scripts/app-rewards-source.mp4', 4, 6),
    ('scripts/app-rewards-source.mp4', 6.5, 20),
    ('public/app-preview/journey/spin-25.png', 4.5, 0),
]
with tempfile.TemporaryDirectory(prefix='pezvo-journey-') as tmp:
    paths = []
    for i, (source, duration, start) in enumerate(segments):
        path = Path(tmp) / f'{i:02}.mp4'
        cmd = ['ffmpeg', '-y', '-loglevel', 'error']
        if source.endswith('.png'):
            cmd += ['-loop', '1', '-framerate', '30']
        else:
            cmd += ['-ss', str(start)]
        cmd += ['-i', str(ROOT/source), '-t', str(duration), '-vf',
                'setpts=PTS-STARTPTS,scale=602:1310,setsar=1,fps=30,tpad=stop_mode=clone:stop_duration=4,format=yuv420p',
                '-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '21',
                '-video_track_timescale', '15360', str(path)]
        subprocess.run(cmd, check=True)
        subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(path)],check=True)
        paths.append(path)
    manifest = Path(tmp) / 'concat.txt'
    manifest.write_text(''.join(f"file '{p}'\n" for p in paths))
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',str(manifest),
                    '-c','copy','-movflags','+faststart',str(Path(tmp)/'assembled.mp4')],check=True)
    # Visible tap rings are baked into the video, so downloads show them too.
    taps = json.loads((ROOT/'src/lib/app-taps.json').read_text())
    # Draw the touch marker procedurally; no font renderer is required.
    marker = "nullsrc=s=120x120:r=30:d=31,format=rgba,geq=r=233:g=189:b=113:a='if(lt(hypot(X-60,Y-60),9),255,if(lt(abs(hypot(X-60,Y-60)-(18+32*mod(T,0.65)/0.65)),3),230,0))'"
    filters = ['[1:v]split=3[tap0][tap1][tap2]']
    previous = '0:v'
    for i, tap in enumerate(taps):
        cx, cy = round(tap['x']*602)-60, round(tap['y']*1310)-60
        filters.append(f"[{previous}][tap{i}]overlay=x={cx}:y={cy}:enable='between(t,{tap['start']},{tap['end']})'[v{i}]")
        previous = f'v{i}'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(Path(tmp)/'assembled.mp4'),
                    '-f','lavfi','-i',marker,'-filter_complex',';'.join(filters),'-map',f'[{previous}]',
                    '-t','31','-an','-c:v','libx264','-preset','medium','-crf','21',
                    '-pix_fmt','yuv420p','-movflags','+faststart',str(OUT/'pezvo-guided-app-tour.mp4')],check=True)
print(OUT/'pezvo-guided-app-tour.mp4')
