#!/usr/bin/env python3
"""Check the README table and exact GGUF metadata on Hugging Face."""

import argparse
import json
from pathlib import Path
import sys
from urllib.error import URLError
from urllib.parse import quote
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parents[1]
HUB = "https://huggingface.co"
START = "<!-- catalog:start -->"
END = "<!-- catalog:end -->"


def get_file(repo, filename, revision=None):
    path = f"/api/models/{quote(repo, safe='/')}"
    if revision:
        path += f"/revision/{quote(revision, safe='')}"
    request = Request(
        f"{HUB}{path}?blobs=true",
        headers={"User-Agent": "CYNET-UNCAGED catalog", "Cache-Control": "no-cache"},
    )
    with urlopen(request, timeout=20) as response:
        data = json.load(response)
    for entry in data["siblings"]:
        if entry["rfilename"] == filename:
            return entry["size"], entry["lfs"]["sha256"]
    raise ValueError(f"file not found at {revision or 'default branch'}: {filename}")


def render_table(catalog):
    lines = [
        f'آخرین بررسی متادیتای فایل‌ها در Hugging Face **{catalog["verified_on"]}**.',
        "",
        "| رده | مدل و ناشر | حجم فایل Q4_K_M | سخت‌افزار پیشنهادی | فایل دقیق |",
        "| :--- | :--- | ---: | :--- | :--- |",
    ]
    for model in catalog["models"]:
        repo_url = f'{HUB}/{quote(model["repo"], safe="/")}'
        file_path = f'{model["revision"]}/{quote(model["file"], safe="")}'
        size = model["bytes"]
        lines.append(
            f'| {model["tier"]} | [{model["name"]} · {model["publisher"]}]({repo_url}) | '
            f'{size / 10**9:.2f} GB / {size / 2**30:.2f} GiB | {model["hardware"]} | '
            f'[فایل]({repo_url}/blob/{file_path}) · [دانلود]({repo_url}/resolve/{file_path}?download=true) |'
        )
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write-readme", action="store_true", help="refresh the README table from catalog.json")
    args = parser.parse_args()

    catalog = json.loads((ROOT / "catalog.json").read_text(encoding="utf-8"))
    readme_path = ROOT / "README.md"
    readme = readme_path.read_text(encoding="utf-8")
    before, current = readme.split(START, 1)
    _, after = current.split(END, 1)
    expected = f"{before}{START}\n{render_table(catalog)}\n{END}{after}"

    failures = []
    for model in catalog["models"]:
        repo = model["repo"]
        filename = model["file"]
        expected_metadata = model["bytes"], model["sha256"]
        try:
            pinned = get_file(repo, filename, model["revision"])
            if pinned != expected_metadata:
                raise ValueError(f"pinned file size or SHA-256 differs: {pinned}")
            latest = get_file(repo, filename)
            if latest != expected_metadata:
                raise ValueError(f"upstream file changed: {latest}. Review the new revision before updating.")
        except (URLError, TimeoutError, ValueError, KeyError) as error:
            failures.append(f"{repo}: {error}")
        else:
            print(f'OK {repo}: {filename} ({model["bytes"]} bytes)')

    if readme != expected:
        if args.write_readme and not failures:
            readme_path.write_text(expected, encoding="utf-8")
        elif not args.write_readme:
            failures.append("README table differs from catalog.json. Run with --write-readme.")
    for failure in failures:
        print(failure, file=sys.stderr)
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
