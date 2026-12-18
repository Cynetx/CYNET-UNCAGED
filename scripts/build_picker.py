#!/usr/bin/env python3
"""Build one HTML file that runs offline and on GitHub Pages."""

import argparse
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "picker"
OUTPUT = ROOT / "docs" / "index.html"


def read(path):
    return path.read_text(encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="fail if the public HTML is stale")
    options = parser.parse_args()
    replacements = {
        "STYLES": read(SOURCE / "style.css"),
        "CATALOG": read(ROOT / "catalog.json").replace("<", "\\u003c"),
        "SCRIPT": read(SOURCE / "recommend.mjs") + "\n" + read(SOURCE / "ui.js"),
    }
    html = read(SOURCE / "template.html")
    for key, value in replacements.items():
        html = html.replace(f"/* {key} */", value)
    if options.check:
        if not OUTPUT.exists() or read(OUTPUT) != html:
            parser.exit(1, "Picker is out of date. Run python3 scripts/build_picker.py.\n")
    else:
        OUTPUT.write_text(html, encoding="utf-8")


if __name__ == "__main__":
    main()
