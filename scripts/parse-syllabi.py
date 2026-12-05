#!/usr/bin/env python3
"""Download official syllabus PDFs and write their paper headings.

Reads src/data/org-syllabi.json and, with --psc-limit, the newest Lok Sewa
courses in src/data/psc-courses.json. Preeti text is converted to Unicode.
Output is src/data/syllabus-extracts.json. PDFs are cached under /tmp.

Usage:
  python3 scripts/parse-syllabi.py
  python3 scripts/parse-syllabi.py --psc-limit 8
  python3 scripts/parse-syllabi.py --url https://psc.gov.np/site_uploads/course/example.pdf
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[1]
ORG_PATH = ROOT / "src" / "data" / "org-syllabi.json"
PSC_PATH = ROOT / "src" / "data" / "psc-courses.json"
OUT_PATH = ROOT / "src" / "data" / "syllabus-extracts.json"
CACHE = Path("/tmp/syllabi-cache")

ENGLISH_PAREN = re.compile(r"(\([^)]*[A-Za-z]{3,}[^)]*\))")
DEVANAGARI = re.compile(r"[\u0900-\u097F]")
HEADING = re.compile(
    r"(पत्र|खण्ड|एकाइ|परिच्छेद|पूर्णाङ्क|उतीर्ण|वस्तुगत|विषयगत|अन्तर्वार्ता|लिखित|"
    r"Paper|Written|Interview|Objective|Subjective|Section)",
    re.I,
)


def mapper():
    import importlib
    import subprocess

    try:
        importlib.import_module("npttf2utf")
    except ImportError:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-q", "npttf2utf"])
    import npttf2utf

    map_path = Path(npttf2utf.__file__).resolve().parent / "map.json"
    if not map_path.is_file():
        return None
    return npttf2utf.FontMapper(str(map_path))


def to_unicode(line: str, font_map) -> str:
    if font_map is None or DEVANAGARI.search(line):
        return line
    parts = ENGLISH_PAREN.split(line)
    out = []
    for part in parts:
        if part.startswith("(") and re.search(r"[A-Za-z]{3,}", part):
            out.append(part)
        else:
            try:
                out.append(font_map.map_to_unicode(part, from_font="Preeti"))
            except Exception:
                out.append(part)
    return "".join(out)


def looks_preeti(text: str) -> bool:
    letters = re.findall(r"[A-Za-z]", text)
    dev = DEVANAGARI.findall(text)
    return len(letters) > 40 and len(letters) > len(dev) * 3


def download(url: str) -> bytes:
    request = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (compatible; GovernmentVacancy/1.0)",
            "Accept": "application/pdf,*/*",
            "Referer": "https://psc.gov.np/",
        },
    )
    last = None
    for _ in range(1):
        try:
            with urllib.request.urlopen(request, timeout=12) as response:
                data = response.read()
            if data[:4] != b"%PDF":
                raise RuntimeError(f"not a pdf ({data[:12]!r})")
            return data
        except (urllib.error.URLError, TimeoutError, RuntimeError) as error:
            last = error
    raise RuntimeError(str(last))


def extract(data: bytes, font_map) -> dict:
    path = CACHE / "current.pdf"
    CACHE.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)
    reader = PdfReader(str(path))
    pages = []
    for page in reader.pages[:8]:
        pages.append(page.extract_text() or "")
    raw = "\n".join(pages)
    font = "preeti" if looks_preeti(raw) else "unicode"
    lines = []
    for raw_line in raw.splitlines():
        line = re.sub(r"\s+", " ", raw_line).strip()
        if len(line) < 3 or line.startswith("PSC/Page"):
            continue
        if font == "preeti":
            line = re.sub(r"\s+", " ", to_unicode(line, font_map)).strip()
        if line:
            lines.append(line)
    headings = []
    seen = set()
    for line in lines:
        if not HEADING.search(line):
            continue
        if line in seen:
            continue
        seen.add(line)
        headings.append(line[:220])
        if len(headings) >= 40:
            break
    return {"pages": len(reader.pages), "font": font, "headings": headings}


def targets(psc_limit: int) -> list[dict]:
    found = []
    seen = set()

    def add(url: str, label: str, source: str) -> None:
        if not url or url in seen or not url.lower().split("?")[0].endswith(".pdf"):
            return
        seen.add(url)
        found.append({"url": url, "label": label, "source": source})

    if ORG_PATH.is_file():
        org = json.loads(ORG_PATH.read_text())
        for key, row in org.items():
            for paper in row.get("papers") or []:
                add(paper.get("url", ""), f"{key}: {paper.get('label', 'syllabus')}", row.get("publisher", "province"))
    if psc_limit and PSC_PATH.is_file():
        courses = json.loads(PSC_PATH.read_text()).get("courses") or []
        courses = sorted(courses, key=lambda item: item.get("date") or "", reverse=True)
        kept = 0
        for course in courses:
            if kept >= psc_limit:
                break
            for paper in course.get("papers") or []:
                before = len(found)
                add(
                    paper.get("url", ""),
                    f"{course.get('post', '')} {course.get('level', '')} — {paper.get('label', '')}".strip(),
                    "Lok Sewa Aayog",
                )
                if len(found) > before:
                    kept += 1
                    if kept >= psc_limit:
                        break
    return found


def main() -> int:
    parser = argparse.ArgumentParser(description="Parse official syllabus PDFs into headings.")
    parser.add_argument("--psc-limit", type=int, default=8, help="Newest Lok Sewa courses to include. 0 skips them.")
    parser.add_argument("--url", action="append", default=[], help="Extra PDF URL.")
    args = parser.parse_args()

    font_map = mapper()
    rows = targets(args.psc_limit)
    for url in args.url:
        rows.append({"url": url, "label": url, "source": "cli"})

    files = []
    for row in rows:
        item = {"label": row["label"], "source": row["source"], "url": row["url"], "ok": False}
        try:
            digest = hashlib.sha256(row["url"].encode()).hexdigest()[:16]
            cache_file = CACHE / f"{digest}.pdf"
            data = cache_file.read_bytes() if cache_file.is_file() and cache_file.stat().st_size > 1000 else None
            if data is None or data[:4] != b"%PDF":
                data = download(row["url"])
                CACHE.mkdir(parents=True, exist_ok=True)
                cache_file.write_bytes(data)
            item.update(extract(data, font_map))
            item["ok"] = bool(item.get("headings"))
            if not item["ok"]:
                item["error"] = "no syllabus headings found"
        except Exception as error:
            item["error"] = str(error)
        files.append(item)
        state = "ok" if item["ok"] else item.get("error", "failed")
        print(f"{state}: {row['label'][:80]}", file=sys.stderr)

    payload = {
        "fetched": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "ok": sum(1 for item in files if item["ok"]),
        "failed": sum(1 for item in files if not item["ok"]),
        "files": files,
    }
    OUT_PATH.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n")
    print(f"wrote {OUT_PATH} ({payload['ok']} ok, {payload['failed']} failed)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
