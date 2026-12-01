# Pharaoh Lands Wiki

Unofficial player wiki for **Kingdom Two Crowns: Pharaoh Lands** (game version 2.4.6), in Turkish and English on one page.
*Kingdom Two Crowns: Pharaoh Lands* için resmî olmayan, Türkçe ve İngilizce oyuncu wikisi.

- Islands and what is on each one · Adalar ve her adada ne olduğu
- God quests with spoiler-hidden solutions · Tanrı görevleri (çözümler kapalı kutularda)
- Divine items, mounts, banner system, hermits, statues and buffs, prices · İlahi eşyalar, binekler, sancak, hermitler, heykeller, fiyatlar

## Where the information comes from

- **Official**: Steam announcements and the game's own hint / achievement text.
- **Data**: read from the game's 2.4.6 data files and code. Not individually tested in play.
- **Guess**: an inference from the data; may be wrong.

Every claim on the page carries one of these labels. Corrections are welcome: open an issue.

## Building

The page is assembled from `src/` by a small script (Python 3, no dependencies):

```
python tools/build.py
```

This writes `index.html` (the published page). `src/tr.html` and `src/en.html` hold the two language versions and must keep the same HTML structure.

## Disclaimer

Fan-made. Not affiliated with or endorsed by Raw Fury or Aurora Punks. *Kingdom Two Crowns* and all game content belong to their owners. This repository contains no game assets; screenshots on the page are loaded from the Steam store.
