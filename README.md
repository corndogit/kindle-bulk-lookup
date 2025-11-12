# Kindle Bulk Lookup

A very simple webpage for looking up lots of words in Yomitan dictionaries via the Yomitan API.

This page can parse a highlights file created when highlighting words on the Kindle eReader, extracting lines containing
highlighted words or phrases and rendering them on the page. The aim is to make it easier to look up words and make Anki cards more easily with Yomitan.

Connectivity to a locally hosted Yomitan API server is possible, and planned future functionality such as showing definitions and frequency is being planned.

![screenshot](/.github/assets/screenshot.png)

## Getting Started

- `npm run dev` - Starts a dev server at http://localhost:5173/

- `npm run build` - Builds for production, emitting to `dist/`

- `npm run preview` - Starts a server at http://localhost:4173/ to test production build locally
