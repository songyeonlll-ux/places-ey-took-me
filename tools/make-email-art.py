#!/usr/bin/env python3
"""Render email-hero.png and email-hero.gif from email-hero.svg.

    python3 tools/make-email-art.py

Needs Google Chrome and Pillow (pip3 install pillow).
Fonts load from Google Fonts, so run it online.

Outlook for Windows shows only the first frame of a GIF. The first frame is
the finished boarding pass, identical to the PNG, and the animation only adds
to it before fading back.
"""

import concurrent.futures
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SVG = ROOT / "email-hero.svg"
PNG = ROOT / "email-hero.png"
GIF = ROOT / "email-hero.gif"

W, H = 1200, 640
CHROME = os.environ.get("CHROME", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")

FPS = 20
OPEN_HOLD_MS = 1400
MOVE = 3.0
SETTLE = 3.6
STAMP_AT = 3.2
STAMP_HOLD_MS = 2200
FADE_AT = 3.65
FADE = 0.5
# Plays three times, then rests on the finished pass.
LOOPS = 2

OVERLAY = """
<g id="anim">
  <line id="trail" x1="112" y1="468" x2="112" y2="468" stroke="#1C1915" stroke-width="2.2" stroke-linecap="round"/>
  <g id="lit"></g>
  <g id="pulses"></g>
  <circle id="traveler" r="5.5" cy="468" cx="112" fill="#FFE600" stroke="#1C1915" stroke-width="1.6"/>
  <g id="stamp" opacity="0">
    <circle r="42" fill="none" stroke="#1C1915" stroke-opacity="0.6" stroke-width="2"/>
    <circle r="36" fill="none" stroke="#1C1915" stroke-opacity="0.38" stroke-width="1.2"/>
    <text class="mono" y="-3" text-anchor="middle" font-size="20" font-weight="500" letter-spacing="1.5" fill="#1C1915" fill-opacity="0.75">EY</text>
    <text class="mono" y="16" text-anchor="middle" font-size="10" letter-spacing="1" fill="#1C1915" fill-opacity="0.75">5+ YRS</text>
  </g>
</g>
"""

SCRIPT = """
<script>
const C = { move: %(move)s, stampAt: %(stamp_at)s, fadeAt: %(fade_at)s, fade: %(fade)s };
const STOPS = [112, 290, 500, 680, 820];
const X0 = 112, X1 = 820, Y = 468, PULSE = 0.6, STAMP_DUR = 0.35;
const NS = "http://www.w3.org/2000/svg";
const clamp = (v) => Math.max(0, Math.min(1, v));
const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const easeOut = (p) => 1 - Math.pow(1 - p, 3);
const headX = (t) => X0 + (X1 - X0) * ease(clamp(t / C.move));
function reachTime(x) {
  let lo = 0, hi = C.move;
  for (let i = 0; i < 40; i += 1) {
    const mid = (lo + hi) / 2;
    if (headX(mid) < x) lo = mid; else hi = mid;
  }
  return hi;
}
function el(name, attrs, parent) {
  const node = document.createElementNS(NS, name);
  for (const key in attrs) node.setAttribute(key, attrs[key]);
  parent.appendChild(node);
  return node;
}
function render(t) {
  const anim = document.getElementById("anim");
  if (t < 0) { anim.setAttribute("opacity", "0"); return; }
  const x = headX(t);
  document.getElementById("trail").setAttribute("x2", x.toFixed(2));
  const traveler = document.getElementById("traveler");
  traveler.setAttribute("cx", x.toFixed(2));
  traveler.setAttribute("opacity", t > 0 && t < C.move ? "1" : "0");
  const lit = document.getElementById("lit");
  const pulses = document.getElementById("pulses");
  STOPS.forEach((sx) => {
    const reached = reachTime(sx);
    if (t < reached) return;
    el("circle", { cx: sx, cy: Y, r: 6.5, fill: "#FBF8F2", stroke: "#1C1915", "stroke-width": 1.6 }, lit);
    el("circle", { cx: sx, cy: Y, r: 3.2, fill: "#FFE600" }, lit);
    const q = (t - reached) / PULSE;
    if (q >= 0 && q < 1) {
      el("circle", {
        cx: sx, cy: Y, r: (7 + 15 * easeOut(q)).toFixed(2), fill: "none",
        stroke: "#1C1915", "stroke-width": 1.2, "stroke-opacity": (0.55 * (1 - q)).toFixed(3)
      }, pulses);
    }
  });
  const s = clamp((t - C.stampAt) / STAMP_DUR);
  const stamp = document.getElementById("stamp");
  stamp.setAttribute("opacity", s.toFixed(3));
  const scale = 1.3 - 0.3 * easeOut(s);
  const angle = -22 + 14 * easeOut(s);
  stamp.setAttribute("transform", `translate(1046 516) rotate(${angle.toFixed(2)}) scale(${scale.toFixed(3)})`);
  anim.setAttribute("opacity", (1 - clamp((t - C.fadeAt) / C.fade)).toFixed(3));
}
render(parseFloat(new URLSearchParams(location.search).get("t") || "-1"));
</script>
"""


def build_page(tmp: Path) -> Path:
    svg = SVG.read_text(encoding="utf-8")
    svg = svg[svg.index("<svg"):]
    svg = svg.replace("</svg>", OVERLAY + "</svg>")
    script = SCRIPT % {"move": MOVE, "stamp_at": STAMP_AT, "fade_at": FADE_AT, "fade": FADE}
    page = tmp / "frame.html"
    page.write_text(
        "<!DOCTYPE html><html><head><meta charset='utf-8'><style>"
        f"html,body{{margin:0;background:#F3EEE4;width:{W}px;height:{H}px;overflow:hidden}}"
        "svg{display:block}</style></head><body>"
        f"{svg}{script}</body></html>",
        encoding="utf-8",
    )
    return page


def shoot(page: Path, t: float, out: Path, profile: Path) -> Path:
    command = [
        CHROME, "--headless", "--disable-gpu", "--no-sandbox", "--hide-scrollbars",
        "--force-device-scale-factor=1", f"--window-size={W},{H}",
        "--virtual-time-budget=5000", f"--user-data-dir={profile}",
        f"--screenshot={out}", f"{page.as_uri()}?t={t:.3f}",
    ]
    # Headless Chrome occasionally exits early when several run at once.
    for attempt in range(3):
        result = subprocess.run(command, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        if result.returncode == 0 and out.exists():
            return out
    raise RuntimeError(f"Chrome could not render the frame at t={t}")


def timeline():
    step = 1 / FPS
    frames = [(-1.0, OPEN_HOLD_MS)]
    count = int(round(SETTLE / step))
    for i in range(1, count + 1):
        t = round(i * step, 3)
        frames.append((t, STAMP_HOLD_MS if i == count else int(1000 / FPS)))
    count = int(round(FADE / step))
    for i in range(1, count + 1):
        frames.append((round(FADE_AT + i * step, 3), int(1000 / FPS)))
    return frames


def main():
    if not Path(CHROME).exists():
        sys.exit(f"Chrome not found at {CHROME}. Set CHROME=/path/to/chrome.")
    frames = timeline()
    tmp = Path(tempfile.mkdtemp(prefix="email-art-"))
    try:
        page = build_page(tmp)
        jobs = {}
        with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
            for index, (t, _) in enumerate(frames):
                profile = tmp / f"profile-{index % 6}-{index}"
                jobs[index] = pool.submit(shoot, page, t, tmp / f"f{index:03d}.png", profile)
        images = [Image.open(jobs[i].result()).convert("RGB") for i in range(len(frames))]
        for image in images:
            if image.size != (W, H):
                sys.exit(f"Frame came out {image.size}, expected {(W, H)}.")

        images[0].save(PNG, optimize=True)

        stamped = max(range(len(frames)), key=lambda i: frames[i][1] if frames[i][0] >= 0 else -1)
        sample = Image.new("RGB", (W, H * 3))
        for row, index in enumerate((0, len(frames) // 3, stamped)):
            sample.paste(images[index], (0, H * row))
        palette = sample.quantize(colors=256, method=Image.Quantize.MEDIANCUT)
        indexed = [image.quantize(palette=palette, dither=Image.Dither.NONE) for image in images]
        indexed[0].save(
            GIF,
            save_all=True,
            append_images=indexed[1:],
            duration=[ms for _, ms in frames],
            loop=LOOPS,
            disposal=1,
            optimize=False,
        )
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    print(f"{PNG.name}  {PNG.stat().st_size / 1024:.0f} KB")
    print(f"{GIF.name}  {GIF.stat().st_size / 1024:.0f} KB  {len(frames)} frames")


if __name__ == "__main__":
    main()
