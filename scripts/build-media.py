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

# Explicit loop windows, picked by Gio: slug -> (start, end, speed) in source
# seconds. The output length is (end - start) / speed. Anything not listed
# keeps the automatic frame picker and a plain 7s window.
LOOP_WINDOWS = {
    # Spotify: the listening party only gets going after the first second
    "project-01": (1.0, 8.0, 1.0),
    # intro quote, the piece opens with kinetic type instead of photos
    "project-03": (0.0, 7.0, 1.0),
    # the manga lessons all open on the topic with motion, so start at 0
    "project-05": (0.0, 11.0, 1.0),
    # shadow style intro, kinetic type from the first frame
    "project-06": (0.0, 7.0, 1.0),
    "project-08": (0.0, 14.0, 2.0),
    "project-22": (0.0, 2.0, 1.0),
    "project-23": (0.0, 7.0, 1.0),
    "project-26": (0.0, 3.0, 1.0),
    "project-27": (0.0, 14.0, 2.0),
    "project-07": (0.0, 7.0, 1.0),
    "project-17": (0.0, 14.0, 2.0),
    "project-09": (11.0, 21.0, 1.0),
    "project-11": (6.0, 16.0, 1.0),
    "project-12": (10.0, 60.0, 2.5),
    "project-13": (8.0, 20.0, 1.0),
    "project-16": (6.0, 13.0, 1.0),
    "project-19": (0.0, 7.0, 1.0),
    "project-20": (14.0, 20.0, 1.0),
    "project-21": (0.0, 7.0, 1.0),
    "project-25": (0.0, 7.0, 1.0),
    "project-24": (4.0, 11.0, 1.0),
}

# hand-picked poster timestamps for clips the scorer gets wrong
OVERRIDES = {"project-02": 14.0}

# poster frame for projects with an explicit window, when start + 1.5 is wrong
POSTER_TIMES = {"project-05": 6.0, "project-09": 11.0, "project-19": 3.6, "project-27": 5.0}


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


def make_loop(src, start, end, speed, dest):
    length = max(1.0, end - start)
    filters = ["scale='min(1280,iw)':-2:flags=lanczos"]
    if speed != 1.0:
        filters.append(f"setpts=PTS/{speed}")
    filters.append("fps=25")
    # longer loops get a lower bitrate so a single tile stays under ~1.2 MB
    out_seconds = length / speed
    bitrate = "480k" if out_seconds > 12 else "520k"
    run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{start}", "-t", f"{length}",
         "-i", str(src), "-an",
         "-vf", ",".join(filters),
         "-c:v", "libx264", "-profile:v", "main", "-pix_fmt", "yuv420p",
         "-b:v", bitrate, "-maxrate", "680k", "-bufsize", "1200k",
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
        window = LOOP_WINDOWS.get(slug)
        if window:
            start, end, speed = window
            end = min(end, max(start + 1.0, dur - 0.05))
            t = POSTER_TIMES.get(slug, start + 1.5)
            s = 0.0
        else:
            t, s = pick_frame(src, dur)
            if slug in OVERRIDES:
                t, s = OVERRIDES[slug], 0.0
            start = max(0.0, min(t - 1.0, max(0.0, dur - LOOP_SECONDS)))
            end = min(dur, start + LOOP_SECONDS)
            speed = 1.0
        ok_p = make_poster(src, t, poster)
        ok_l = make_loop(src, start, end, speed, loop)
        size_kb = round(loop.stat().st_size / 1024) if loop.exists() else 0
        print(f"{slug}: {dur:6.1f}s loop={start:5.1f}-{end:5.1f}@{speed}x "
              f"frame@{t:5.1f} poster={'ok' if ok_p else 'FAIL'} loop={size_kb}KB", flush=True)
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
