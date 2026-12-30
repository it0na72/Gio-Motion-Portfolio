#!/usr/bin/env python3
"""Builds lightweight grid loops + poster frames from the source videos.

For every project-XX.(mp4|m4v) in the media folder:
  media/posters/project-XX.jpg  - best readable frame, 900px wide
  media/loops/project-XX.mp4    - ~7s silent loop, max 720px tall, faststart
"""

import json
import os
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

MEDIA = Path("/home/ubuntu/portfolio/artifacts/gio-portfolio/public/media")
POSTERS = MEDIA / "posters"
LOOPS = MEDIA / "loops"
WORK = Path("/tmp/frames")

POSTERS.mkdir(exist_ok=True)
LOOPS.mkdir(exist_ok=True)
WORK.mkdir(exist_ok=True)

LOOP_SECONDS = 7

# hand-picked poster/loop timestamps for clips the scorer gets wrong
OVERRIDES = {"project-02": 14.0, "project-09": 28.0, "project-26": 32.0, "project-27": 1.0, "project-25": 10.0}


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


def duration(path):
    out = run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
               "-of", "csv=p=0", str(path)]).stdout.strip()
    try:
        return float(out)
    except ValueError:
        return 0.0


def score_frame(path):
    """Higher is better: legible, high-contrast, not blown out or crushed."""
    img = Image.open(path).convert("L")
    img.thumbnail((320, 320))
    arr = np.asarray(img, dtype=np.float32) / 255.0
    mean = float(arr.mean())
    std = float(arr.std())
    edges = np.asarray(img.filter(ImageFilter.FIND_EDGES), dtype=np.float32) / 255.0
    edge_density = float((edges > 0.16).mean())
    # exposure window: punish near-black and near-white
    exposure = 1.0 - min(1.0, abs(mean - 0.45) / 0.45)
    return std * 1.6 + edge_density * 3.4 + exposure * 0.55


def pick_frame(src, dur):
    """Samples the clip and returns (best_time, score)."""
    step = max(0.75, dur / 26)
    times = [round(t, 2) for t in np.arange(0.6, max(0.7, dur - 0.4), step)]
    best = (0.0, -1.0)
    for t in times:
        out = WORK / "sample.jpg"
        r = run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{t}",
                 "-i", str(src), "-frames:v", "1", "-vf", "scale=480:-2", str(out)])
        if r.returncode != 0 or not out.exists():
            continue
        s = score_frame(out)
        # small bonus for later frames: intros are often logos/black
        s += 0.04 * (t / max(dur, 1))
        if s > best[1]:
            best = (t, s)
    return best


def make_poster(src, t, dest):
    run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{t}", "-i", str(src),
         "-frames:v", "1", "-vf", "scale=900:-2", "-q:v", "3", str(dest)])
    return dest.exists()


def make_loop(src, t, dur, dest):
    start = max(0.0, min(t - 1.0, max(0.0, dur - LOOP_SECONDS)))
    length = min(LOOP_SECONDS, max(2.0, dur - start))
    run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{start}", "-t", f"{length}",
         "-i", str(src), "-an",
         "-vf", "scale='min(1280,iw)':-2:flags=lanczos,fps=25",
         "-c:v", "libx264", "-profile:v", "main", "-pix_fmt", "yuv420p",
         "-b:v", "520k", "-maxrate", "680k", "-bufsize", "1200k",
         "-preset", "slow", "-movflags", "+faststart", str(dest)])
    return dest.exists() and dest.stat().st_size > 0


def main():
    only = set(sys.argv[1:])
    sources = sorted(
        [p for p in MEDIA.glob("project-*.*") if p.suffix.lower() in (".mp4", ".m4v")]
    )
    if only:
        sources = [p for p in sources if p.stem in only]
    report = []
    for src in sources:
        slug = src.stem
        poster = POSTERS / f"{slug}.jpg"
        loop = LOOPS / f"{slug}.mp4"
        dur = duration(src)
        if dur <= 0:
            print(f"skip {slug}: no duration", flush=True)
            continue
        t, s = pick_frame(src, dur)
        if slug in OVERRIDES:
            t, s = OVERRIDES[slug], 0.0
        ok_p = make_poster(src, t, poster)
        ok_l = make_loop(src, t, dur, loop)
        size_kb = round(loop.stat().st_size / 1024) if loop.exists() else 0
        print(f"{slug}: {dur:6.1f}s frame@{t:5.1f} score={s:4.2f} "
              f"poster={'ok' if ok_p else 'FAIL'} loop={size_kb}KB", flush=True)
        report.append({
            "slug": slug,
            "duration": round(dur, 2),
            "poster_time": t,
            "score": round(s, 3),
            "loop_kb": size_kb,
        })
    (WORK / "report.json").write_text(json.dumps(report, indent=1))
    print(f"\ndone: {len(report)} clips", flush=True)


if __name__ == "__main__":
    sys.exit(main())
