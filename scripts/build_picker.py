#!/usr/bin/env python3
"""Build one HTML file that runs offline and on GitHub Pages."""

import argparse
from base64 import b64encode
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "picker"
ASSETS = ROOT / "assets"
OUTPUT = ROOT / "docs" / "index.html"


def read(path):
    return path.read_text(encoding="utf-8")


def data_url(name, content_type):
    data = b64encode((ASSETS / name).read_bytes()).decode("ascii")
    return f"data:{content_type};base64,{data}"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="fail if the public HTML is stale")
    options = parser.parse_args()
    replacements = {
        "STYLES": read(SOURCE / "style.css").replace(
            "/* FONT */", data_url("Vazirmatn.woff2", "font/woff2")
        ),
        "FONT LICENSE": read(ASSETS / "Vazirmatn-OFL.txt"),
        "CATALOG": read(ROOT / "catalog.json").replace("<", "\\u003c"),
        "PERSIAN SAMPLES": read(SOURCE / "samples.json").replace("<", "\\u003c"),
        "SCRIPT": "\n".join(read(SOURCE / name) for name in ("recommend.mjs", "ui.js", "guide.js", "samples.js")),
    }
    html = read(SOURCE / "template.html").replace("<!-- HARDWARE GUIDE -->", read(SOURCE / "guide.html"))
    for key, value in replacements.items():
        html = html.replace(f"/* {key} */", value)
    if options.check:
        if not OUTPUT.exists() or read(OUTPUT) != html:
            parser.exit(1, "Picker is out of date. Run python3 scripts/build_picker.py.\n")
    else:
        OUTPUT.write_text(html, encoding="utf-8")


if __name__ == "__main__":
    main()
