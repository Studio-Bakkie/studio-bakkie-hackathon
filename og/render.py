"""Rendert de link-previews (1200x630) uit og/og.html met headless Chrome.

Draai vanuit de repo-root terwijl de lokale server draait (poort 8768):
    python3 og/render.py
"""
import shutil, subprocess, sys
from pathlib import Path

CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8768"
ROOT = Path(__file__).resolve().parent.parent
PAGES = {"hackathon": ["thumb.png"], "research": ["research/thumb.png"], "styleguide": ["styleguide/thumb.png"]}

for page, copies in PAGES.items():
    out = ROOT / "og" / f"{page}.png"
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
                    "--window-size=1200,630", "--virtual-time-budget=4000", f"--screenshot={out}",
                    f"{BASE}/og/og.html?p={page}"], check=True, capture_output=True)
    for c in copies:
        shutil.copyfile(out, ROOT / c)
    print(f"og/{page}.png ({out.stat().st_size // 1024} KB) -> {', '.join(copies)}")
