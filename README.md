# Thursday 3 December 2026 in one image

[![make.fun](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/muhamadfajar160299-ctrl/makefun-entry-news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/muhamadfajar160299-ctrl/makefun-entry-news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203)

Entry for [Sum up 3 December's world news in one image](https://make.fun/bounty/news-image-20261203) — a dense front-page image of Thursday 3 December 2026: Russian strikes kill 25 across Ukraine, the court upholds a 5-year term for Kim Keon Hee, and November is the first month above 2°C, plus 11 more stories, a map, a stats row and a DATE CHECK box.

## The image

`entry.png` (1024×1024) is a flat-vector newspaper front page drawn with PIL: masthead, UTC strip, 3 hero stories, 11 cards, TONIGHT box, stats row, a 13-pin world map, an 18-item ALSO list and a DATE CHECK that keeps 1–2 December events out of the day's news. Every story carries its source and a certainty tag (OFFICIAL / CONFIRMED / REPORTED / CLAIM / FORECAST).

## How it is made

`main.ts` (Node 22, standard library only) checks `entry.png` is a whole PNG inside the 1 MiB and 1024×1024 limits, copies it to the output folder as `entry.png`, verifies the copy byte for byte, and writes a small `dossier.json` note about it. The program runs with no network and writes the same bytes on every run.
