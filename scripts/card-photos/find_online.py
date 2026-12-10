"""
Card photo candidates from the web, for projects whose own photos are too small or not the building.

Give it one or more pages per project (the developer's official site first; a listing portal only
when there is no official site). It reads each page, collects the large images (og:image, <img>,
srcset, lazy-load attributes, inline background-image), and runs them through the same quality
gate as find_candidates.py:

  * at least 720 x 400 px, landscape 1.2 to 2.2
  * no transparent pixels (cut-outs), not near-blank
  * file names that look like logos, floor plans, master plans, maps, icons or interiors are skipped

Output (in --out, default ./card-photo-online):
  candidates.json        slug -> passing images with page and size
  sheets/<slug>.jpg      numbered contact sheet for a person to pick from

A person picks from the sheets; the chosen image is then uploaded to our CDN
(merchandising_backend/scripts/upload-bunny.cjs) and listed in src/data/card-photos.js.
Nothing here uploads or changes the site.

Usage:
  python scripts/card-photos/find_online.py --pages pages.json [--out DIR]

pages.json:  { "slug": ["https://developer-site/project", "https://portal/listing"], ... }
"""
from __future__ import annotations

import argparse
import html
import json
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from find_candidates import check, sheet  # noqa: E402  same gate and sheet layout

UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) rw-card-photo-check/1.0'}
IMG_EXT = re.compile(r'\.(jpe?g|png|webp|avif)(\?|$)', re.I)
ATTRS = re.compile(r'''(?:src|data-src|data-lazy-src|data-original|data-bg|content|href)\s*=\s*["']([^"']+)["']''', re.I)
SRCSET = re.compile(r'''(?:srcset|data-srcset)\s*=\s*["']([^"']+)["']''', re.I)
BG = re.compile(r'''url\(\s*['"]?([^'")]+)['"]?\s*\)''', re.I)
MAX_PER_PAGE = 40


def fetch(url: str) -> str:
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r:
        return r.read().decode('utf-8', 'replace')


def image_urls(page_url: str, text: str) -> list[str]:
    found: list[str] = []
    og = re.search(r'''<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)''', text, re.I)
    if og:
        found.append(og.group(1))
    for m in ATTRS.finditer(text):
        found.append(m.group(1))
    for m in SRCSET.finditer(text):
        # largest entry of a srcset is listed last
        parts = [p.strip().split(' ')[0] for p in m.group(1).split(',') if p.strip()]
        if parts:
            found.append(parts[-1])
    for m in BG.finditer(text):
        found.append(m.group(1))
    out, seen = [], set()
    for u in found:
        u = html.unescape(u.strip())
        if not u or u.startswith('data:'):
            continue
        u = urllib.parse.urljoin(page_url, u)
        if not IMG_EXT.search(u) or u in seen:
            continue
        seen.add(u)
        out.append(u)
    return out[:MAX_PER_PAGE]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument('--pages', required=True)
    ap.add_argument('--out', default='card-photo-online')
    args = ap.parse_args()
    out = Path(args.out)
    (out / 'sheets').mkdir(parents=True, exist_ok=True)
    pages = json.loads(Path(args.pages).read_text(encoding='utf-8'))

    result = {}
    for slug, urls in pages.items():
        keep, items = [], []
        for page in urls:
            try:
                text = fetch(page)
            except Exception as e:  # noqa: BLE001
                print(f'{slug}: could not read {page} ({e.__class__.__name__})')
                continue
            for url in image_urls(page, text):
                im, why = check(url)
                if im is None:
                    continue
                idx = len(keep)
                keep.append({'n': idx, 'url': url, 'page': page, 'size': why})
                items.append((idx, im, f'{urllib.parse.urlparse(page).netloc} {why}'))
        result[slug] = keep
        if items:
            sheet(slug, items, out / 'sheets' / f'{slug}.jpg')
        print(f'{slug}: {len(keep)} usable')
    (out / 'candidates.json').write_text(json.dumps(result, indent=2), encoding='utf-8')
    return 0


if __name__ == '__main__':
    sys.exit(main())
