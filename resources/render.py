"""Render the static resource directory from catalog data."""
from pathlib import Path
from html import escape as e
from urllib.parse import urlparse
from collections import Counter
import re
import json

root = Path(__file__).resolve().parent
data = json.loads((root / 'catalog.json').read_text())
items = data['resources']
artwork_path = root / 'covers.json'
artwork = json.loads(artwork_path.read_text()) if artwork_path.exists() else {}
counts = Counter(r['format'] for r in items)
# One page, in this order.
sections = {
    'books': 'Books',
    'read': 'Readings',
    'watch': 'Film',
    'explore': 'Museum',
    'game': 'Games',
    'design': 'Design',
    'build': 'Tools',
}
shelves = {'books': 'cover-shelf', 'watch': 'cover-shelf watch-shelf', 'game': 'cover-shelf watch-shelf'}
total = len(items)
rows = {category: [] for category in sections}
for i, r in enumerate(items, 1):
    domain = urlparse(r['url']).netloc.removeprefix('www.')
    if r['format'] == 'books':
        subtitle = ' · '.join(str(r[k]) for k in ['author', 'year'] if r.get(k))
    elif r['format'] in ('watch', 'game'):
        subtitle = ' · '.join(str(r[k]) for k in ['director', 'creator', 'host', 'speaker', 'year'] if r.get(k))
    elif r.get('speaker'):
        subtitle = f"{r['speaker']} · {r['year']} · {r['collection']}"
    elif r.get('publication'):
        subtitle = f"{r['author']} · {r['year']} · {r['publication']}"
    elif r.get('director'):
        subtitle = f"{r['director']} · {r['year']} · {r['collection']}"
    else:
        subtitle = f"{r['topic']} · {domain}" if r.get('topic') else domain
    note = f'<span class="resource-note">{e(r["note"])}</span>' if r.get('note') and r['format'] not in ('books', 'watch', 'game') else ''
    if r.get('access_label'):
        note += f'<span class="resource-access" title="{e(r.get("access_note", ""), quote=True)}">{e(r["access_label"])}</span>'
    title = ' title="Details and viewing information"' if r['format'] == 'watch' else ''
    if r['format'] == 'game':
        title = ' title="Play game (opens in a new tab)"'
    language = f' lang="{e(r["title_language"], quote=True)}"' if r.get('title_language') else ''
    cover = ''
    if r['format'] in ('books', 'watch', 'game'):
        art = artwork.get(r['url'], {})
        image = f'<img src="{e(art["path"], quote=True)}" width="{art["width"]}" height="{art["height"]}" alt="" loading="lazy" decoding="async">' if art.get('path') else ''
        cover = f'<span class="resource-cover{" has-artwork" if image else ""}" aria-hidden="true"><span class="cover-placeholder"><span>{e(r["title"])}</span><span>{e(subtitle)}</span></span>{image}</span>'
    rows[r['format']].append(f'<li class="resource"><a class="resource-link" href="{e(r["url"], quote=True)}"{title} target="_blank" rel="noopener noreferrer" aria-labelledby="resource-title-{i}" aria-describedby="resource-detail-{i}">{cover}<span class="resource-name"><span class="resource-title" id="resource-title-{i}"{language} dir="auto">{e(r["title"])}</span><span id="resource-detail-{i}" class="resource-detail"><span class="resource-domain">{e(subtitle)}</span>{note}<span class="sr-only"> (opens in a new tab)</span></span></span></a></li>')
    if r.get('reading_links'):
        links = ' '.join(f'<a href="{e(link["url"], quote=True)}" target="_blank" rel="noopener noreferrer">{e(link["label"])}<span class="sr-only"> — {e(r["title"])} (opens in a new tab)</span></a>' for link in r['reading_links'])
        rows[r['format']][-1] = rows[r['format']][-1].removesuffix('</li>') + f'<div class="reading-links">{links}</div></li>'
p = root / 'index.html'
s = p.read_text()
directory = '\n'.join(
    f'<section id="{c}" class="index-section" aria-labelledby="{c}-title"><h2 id="{c}-title">{label}</h2><ul class="{shelves.get(c, "resource-list")}">' + '\n'.join(rows[c]) + '</ul></section>'
    for c, label in sections.items())
s = re.sub(r'(<div id="directory">).*?(</div><!-- /directory -->)', lambda m: m[1] + '\n' + directory + '\n' + m[2], s, flags=re.S)
s = re.sub(r'Explore \d+ tools, articles, books, films, (?:games, )?and references\.', f'Explore {total} tools, articles, books, films, games, and references.', s)
s = re.sub(r'resources\.(css|js)\?v=[^" ]+', r'resources.\1?v=system-3', s)
p.write_text(s)
print(f'Rendered {total} resources; {counts["read"]} readings; {counts["watch"]} watch entries.')
