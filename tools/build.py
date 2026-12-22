#!/usr/bin/env python3
"""Builds the Refora & Company pages from src/.

Edit the files in src/, then run from the repository root:  python3 tools/build.py
header.html and footer.html are shared by every page. The domain comes from CNAME.
"""
import pathlib
ROOT=pathlib.Path(__file__).resolve().parent.parent;S=ROOT/'src'
SITE='https://'+(ROOT/'CNAME').read_text().strip()
VERSION='1'  # raise this when site.css or site.js changes, so browsers fetch the new one
H,F=(S/'header.html').read_text(),(S/'footer.html').read_text()
# Old AccessAble addresses, so links people already have still work
MOVED={'about':'about-nora.html','consulting':'services.html','speaking':'services.html#speaking','past-events':'services.html#speaking',
 'work':'services.html','own-the-room':'index.html','ease':'index.html','substack':'https://substack.com/@accessableco',
 'told-ya':'https://open.spotify.com/show/6p7uLs3DhibtHHBk8X5RID'}
for p in sorted(S.glob('*.html')):
    if p.name in('header.html','footer.html'):continue
    m,b=p.read_text().split('---',1);d=dict(l.split(': ',1) for l in m.strip().splitlines())
    h=H if p.name=='index.html' else H.replace(f'href="{p.name}"',f'href="{p.name}" aria-current="page"')
    desc=d['description'].replace('&','&amp;')
    base='<base href="/">\n' if p.name=='404.html' else ''
    skip='404.html#main' if p.name=='404.html' else '#main'
    url=SITE+'/'+('' if p.name=='index.html' else p.name)
    (ROOT/p.name).write_text(f'''<!DOCTYPE html>
<html lang="en">
<head>
{base}<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{d['title']}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<meta property="og:title" content="{d['title']}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="{SITE}/share.jpg">
<meta property="og:url" content="{url}">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preload" as="image" href="{d['image']}">
<link rel="stylesheet" href="site.css?v={VERSION}">
</head>
<body>
<a class="skip" href="{skip}">Skip to content</a>
{h}
<main id="main">{b}</main>
{F}
<script src="site.js?v={VERSION}"></script>
</body>
</html>
''')
for old,new in MOVED.items():
    (ROOT/f'{old}.html').write_text(f'<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><title>Refora &amp; Company</title>\n<meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url={new}"></head>\n<body><p>This page has moved. <a href="{new}">Continue</a></p></body></html>\n')
