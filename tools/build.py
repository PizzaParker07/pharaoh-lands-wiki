"""Build the wiki page from src/ into index.html.
Usage: python tools/build.py
"""
import os, re

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def read(name):
    return open(os.path.join(root, "src", name), encoding="utf-8").read()

style = read("style.css") + read("extra.css")
hero = read("hero.html")
tr = read("tr.html")
en = read("en.html")
script = read("script.js")

# the English copy gets its own ids so both languages can live on one page
en = re.sub(r'\bid="([^"]+)"', r'id="en-\1"', en)
en = re.sub(r'href="#([^"]+)"', r'href="#en-\1"', en)

def counts(html):
    tags = ("section", "h2", "h3", "tr", "td", "th", "li", "details", "img", "article", "dt", "dd", "p")
    return {t: len(re.findall(r"<%s[\s>]" % t, html)) for t in tags}
ct, ce = counts(tr), counts(en)
if ct != ce:
    print("WARNING: structure differs between tr.html and en.html:", {k: (ct[k], ce[k]) for k in ct if ct[k] != ce[k]})

body = (hero
        + '\n<div data-l="tr" lang="tr">\n' + tr + '\n</div>\n'
        + '\n<div data-l="en" lang="en">\n' + en + '\n</div>\n'
        + "\n<script>\n" + script + "</script>\n")

FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Pixelify+Sans:wght@400;500;600;700&display=swap">'
TITLE = "Pharaoh Lands Wiki"
DESC = "Kingdom Two Crowns: Pharaoh Lands – adalar, görevler, binekler, ilahi eşyalar, fiyatlar. Islands, quests, mounts, divine items and prices. TR / EN."
OG_IMG = "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4742120/550a07d8949512326b54b40ab5520fdb8a1d096e/header.jpg"
RESET = "html{-webkit-text-size-adjust:100%}body{margin:0}img{max-width:100%}[hidden]{display:none!important}\n"

page = f"""<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{TITLE}</title>
<meta name="description" content="{DESC}">
<meta property="og:type" content="website">
<meta property="og:title" content="{TITLE}">
<meta property="og:description" content="{DESC}">
<meta property="og:image" content="{OG_IMG}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#121027">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
{FONTS}
<style>
{RESET}{style}</style>
</head>
<body>
{body}</body>
</html>
"""
open(os.path.join(root, "index.html"), "w", encoding="utf-8", newline="\n").write(page)
print("index.html", len(page), "chars")
