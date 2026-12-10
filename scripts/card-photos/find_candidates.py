"""
Card photo candidates for project cards (area pages, listings).

For every live project it collects the photos the project already has (gallery exterior
cells, About images), downloads each one and keeps only those that pass a quality gate:

  * at least 720 px wide and 400 px tall (sharp on a ~270 px card at 2x)
  * landscape, 1.2 to 2.2 wide-to-tall, so a 16:10 card crop does not cut the building
  * no transparent pixels (that is a hero cut-out, never a card photo)
  * not a near-blank image (very low detail)
  * not mostly white (floor plans, master plans, brochure pages)

Hero cut-outs, logos, floor plans, master plans, maps and amenity icons are never considered.

Output (in --out, default ./card-photo-review):
  candidates.json          slug -> list of passing photos with size and source field
  sheets/<slug>.jpg        numbered contact sheet per project, for a person to pick from
  rejected.json            why each other photo was dropped

The pick itself is made by a person looking at the sheets and written to
src/data/card-photos.js. Nothing here changes the database or the site.

Usage:
  python scripts/card-photos/find_candidates.py [--only slug,slug] [--out DIR]
"""
from __future__ import annotations

import argparse
import io
import json
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

from PIL import Image, ImageDraw, ImageStat

API = 'https://api.rajivwilliams.com'
CDN = 'https://dprstorage.b-cdn.net'
UA = {'User-Agent': 'rw-card-photo-check/1.0'}

MIN_W, MIN_H = 720, 400
MIN_RATIO, MAX_RATIO = 1.2, 2.2
SKIP_NAME = re.compile(r'logo|floor|fp\d|layout|master|map|amenit|icon|bank|bg\d|kitchen|bed|bath|gym|toilet|living|dining|interior', re.I)


def get_json(path: str):
    with urllib.request.urlopen(urllib.request.Request(API + path, headers=UA), timeout=30) as r:
        return json.load(r)


def full_url(src: str) -> str:
    if src.startswith('http'):
        return src
    return CDN + ('' if src.startswith('/') else '/') + src


def candidates_for(doc: dict) -> list[tuple[str, str]]:
    """(source field, url) for exterior gallery cells first, then About images."""
    out: list[tuple[str, str]] = []
    gallery = doc.get('gallerysection') or {}
    labels = gallery.get('exteriorLabels') or []
    for i, (cell, items) in enumerate(sorted((gallery.get('exterior') or {}).items())):
        for src in items or []:
            if src:
                label = labels[i] if i < len(labels) else ''
                out.append((f'gallery.exterior.{cell}' + (f' ({label})' if label else ''), src))
    for i, img in enumerate((doc.get('aboutsection') or {}).get('images') or []):
        src = img.get('img') if isinstance(img, dict) else img
        if src:
            out.append((f'about.images[{i}]', src))
    seen, unique = set(), []
    for field, src in out:
        url = full_url(src)
        if url not in seen:
            seen.add(url)
            unique.append((field, url))
    return unique


def check(url: str) -> tuple[Image.Image | None, str]:
    name = urllib.parse.unquote(url.rsplit('/', 1)[-1])
    if SKIP_NAME.search(name):
        return None, f'file name looks like a non-building image ({name})'
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r:
            data = r.read()
        im = Image.open(io.BytesIO(data))
        im.load()
    except Exception as e:  # noqa: BLE001
        return None, f'could not load ({e.__class__.__name__})'
    w, h = im.size
    if w < MIN_W or h < MIN_H:
        return None, f'too small ({w}x{h})'
    ratio = w / h
    if not MIN_RATIO <= ratio <= MAX_RATIO:
        return None, f'wrong shape for a card ({w}x{h}, ratio {ratio:.2f})'
    if im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info):
        alpha = im.convert('RGBA').getchannel('A')
        if alpha.getextrema()[0] < 250:
            return None, 'has transparent pixels (cut-out)'
    rgb = im.convert('RGB')
    if max(ImageStat.Stat(rgb.resize((64, 40))).stddev) < 18:
        return None, 'almost blank'
    small = rgb.resize((96, 60)).convert('L')
    white = sum(1 for v in small.getdata() if v > 235) / (96 * 60)
    if white > 0.45:
        return None, f'mostly white page ({white:.0%}), likely a plan or brochure sheet'
    return rgb, f'{w}x{h}'


def sheet(slug: str, items: list[tuple[int, Image.Image, str]], path: Path) -> None:
    tw, th, pad = 420, 262, 10
    cols = min(3, len(items))
    rows = (len(items) + cols - 1) // cols
    out = Image.new('RGB', (cols * (tw + pad) + pad, rows * (th + 34 + pad) + pad + 30), (24, 24, 24))
    d = ImageDraw.Draw(out)
    d.text((pad, 8), slug, fill=(220, 190, 120))
    for n, (idx, im, info) in enumerate(items):
        x = pad + (n % cols) * (tw + pad)
        y = 30 + pad + (n // cols) * (th + 34 + pad)
        thumb = im.copy()
        thumb.thumbnail((tw, th))
        out.paste(thumb, (x, y))
        d.text((x, y + th + 4), f'#{idx}  {info}', fill=(235, 235, 235))
    out.save(path, quality=85)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument('--only', default='')
    ap.add_argument('--out', default='card-photo-review')
    args = ap.parse_args()
    out = Path(args.out)
    (out / 'sheets').mkdir(parents=True, exist_ok=True)

    rows = get_json('/projects?page=1&limit=200')
    rows = rows.get('projects', rows) if isinstance(rows, dict) else rows
    only = {s.strip() for s in args.only.split(',') if s.strip()}
    found, rejected = {}, {}
    for row in rows:
        slug = row.get('slug')
        if not slug or (only and slug not in only):
            continue
        doc = get_json('/projects/' + urllib.parse.quote(slug))
        doc = doc.get('project', doc)
        keep, items = [], []
        for field, url in candidates_for(doc):
            im, why = check(url)
            if im is None:
                rejected.setdefault(slug, []).append({'url': url, 'field': field, 'why': why})
                continue
            idx = len(keep)
            keep.append({'n': idx, 'url': url, 'field': field, 'size': why})
            items.append((idx, im, f'{field} {why}'))
        found[slug] = keep
        if items:
            sheet(slug, items, out / 'sheets' / f'{slug}.jpg')
        print(f'{slug}: {len(keep)} usable')

    (out / 'candidates.json').write_text(json.dumps(found, indent=2), encoding='utf-8')
    (out / 'rejected.json').write_text(json.dumps(rejected, indent=2), encoding='utf-8')
    none = [s for s, v in found.items() if not v]
    print(f'\n{len(found) - len(none)} projects have usable photos; {len(none)} have none: {", ".join(none)}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
