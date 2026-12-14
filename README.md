![Intellireading.com](https://go.hugobatista.com/ghraw/intellireading-www/main/public/img/intellireading.png)
# Vite + Vue website
[![Deploy to Clouflare](https://go.hugobatista.com/gh/intellireading-www/actions/workflows/deploy-to-cloudflare.yml/badge.svg)](https://go.hugobatista.com/gh/intellireading-www/actions/workflows/deploy-to-cloudflare.yml)
[![Deploy to ghcr.io](https://go.hugobatista.com/gh/intellireading-www/actions/workflows/build-and-publish-to-ghcr.yml/badge.svg)](https://go.hugobatista.com/gh/intellireading-www/actions/workflows/build-and-publish-to-ghcr.yml)

This repo holds the Vite + Vue website for [Intellireading.com](https://intellireading.com).
It is a Vite-built SPA that converts Epub files to a metaguided format locally in the browser using WebAssembly, so it can be used without sending files to a server or without an internet connection.
The legacy fallback to the [Intellireading Backend API](https://go.hugobatista.com/gh/intellireading-api_server) is disabled by default via `VITE_SERVER_FALLBACK_ENABLED`.

Example of a text converted to a metaguided text:
![Intellireading.com](https://go.hugobatista.com/ghraw/intellireading-www/main/public/img/sample.png) 


This website is part of the [Intellireading](https://intellireading.com/) project, which aims to help people with dyslexia, ADHD, or anyone who wants to improve their reading focus and speed. 

## [Other Intellireading Code Repositories](https://go.hugobatista.com/ghstars/lists/intellireading)
- [Intellireading website](https://go.hugobatista.com/gh/intellireading-www), which allows anyone to convert an Epub to the metaguided version.
- [API Server](https://go.hugobatista.com/gh/intellireading-api_server), legacy backend for the Intellireading website (discontinued; fallback disabled by default).
- [CLI Tool](https://go.hugobatista.com/gh/intellireading-cli). A standalone tool and library that can be used to metaguide epub files.
- [Calibre Plugins](https://go.hugobatista.com/gh/intellireading-calibre-plugins). A set of plugins that can be used to metaguide epub files using Calibre.

## Development

```sh
npm install
npm run dev
```

For a production-like container:

```sh
npm run build
docker compose up --build
```

### Environment variables

Vite uses `.env` files for configuration:

- `.env.example` for local defaults
- `.env.production` for production builds (checked in)

Required variables:

- `VITE_PYODIDE_CDN_URL` — CDN URL for Pyodide (local processing)

Optional legacy variables (server fallback disabled by default):

- `VITE_SERVER_FALLBACK_ENABLED` — set to `true` to re-enable the legacy server fallback
- `VITE_METAGUIDE_EPUB_URL` — backend endpoint, only used when `VITE_SERVER_FALLBACK_ENABLED=true`

## Deployment

- Cloudflare Pages publishes `dist/` after `npm run build`.
- GHCR Docker images are built from the `dist/` output.

## What is Epub Metaguiding?
**Metagu**iding **i**s **a** **techn**ique **th**at **ca**n **b**e **us**ed **t**o **impr**ove **yo**ur **read**ing **foc**us **an**d **spe**ed **(some**times **cal**led **Bio**nic **Readi**ng). **I**t **i**s **bas**ed **o**n **th**e **id**ea **th**at **yo**u **ca**n **us**e **a** **vis**ual **gui**de **t**o **he**lp **yo**ur **ey**es **foc**us **o**n **th**e **te**xt **yo**u **ar**e **read**ing. **I**n **th**is **cas**e, **th**e **vis**ual **gui**de **i**s **do**ne **b**y **bold**ing **a** **pa**rt **o**f **th**e **tex**t, **crea**ting **vis**ual **anch**ors **th**at **yo**ur **ey**es **ca**n **us**e **t**o **foc**us **o**n **th**e **tex**t. **Th**is **i**s **simi**lar **t**o **th**e **wa**y **a** **fin**ger **ca**n **b**e **us**ed **t**o **gui**de **yo**ur **ey**es **alo**ng **a** **li**ne **o**f **tex**t, **whi**ch **ha**s **be**en **sho**wn **t**o **impr**ove **read**ing **spe**ed **an**d **foc**us. ([**stu**dy: **"Do**es **finger-t**racking **poi**nt **t**o **chi**ld **read**ing **strate**gies"](https://ceur-ws.org/Vol-2769/paper_60.pdf))

**Howe**ver, **unl**ike **a** **fing**er, **th**e **vis**ual **gui**de **i**s **no**t **distra**cting, **an**d **i**t **ca**n **b**e **us**ed **t**o **gui**de **yo**ur **ey**es **alo**ng **mult**iple **lin**es **o**f **te**xt **a**t **onc**e. **Th**is **all**ows **yo**u **t**o **re**ad **fast**er, **an**d **wi**th **le**ss **effo**rt.

**Metagu**iding **i**s **partic**ulary **use**ful **fo**r **peo**ple **wi**th **dysl**exia **o**r **ADH**D, **bu**t **i**t **ca**n **b**e **us**ed **b**y **any**one **wh**o **wan**ts **t**o **impr**ove **the**ir **read**ing **foc**us **an**d **spe**ed. **Fo**r **mo**re **inform**ation, **vis**it **th**e [**Intelli**reading **webs**ite.](https://intellireading.com/)
