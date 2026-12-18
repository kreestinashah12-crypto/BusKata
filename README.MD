# BusKata: Kun bus kata janchha?

**SDG 11: Sustainable Cities and Communities**
Live site: https://kreestinashah12-crypto.github.io/BusKata/

## The problem
Many people in Kathmandu do not know which bus, micro or tempo goes where, how much the fare is, or until what time it runs. New riders, students and visitors have to keep asking strangers. (Write this in your own words.)

## Who it helps
New riders, college students and people who travel by public transport every day.

## What the site does
- Shows 16 bus, micro, sajha and tempo routes from a `data.json` file loaded with `fetch()`.
- Search by route name or stop (case insensitive, updates as you type).
- Filter by vehicle type, sort by fare (cheapest first or most expensive first).
- Summary panel (built with `reduce`) that updates with search and filter.
- Save favourite routes, kept in `localStorage` after refresh.
- "Report a new route" form with validation messages. New routes are also kept in `localStorage`.
- Friendly messages when no route matches or when `data.json` fails to load.

## Data
All data was collected by me from college friends who ride these routes and from my own trips. See `sources.md`. Where a fare or time was not confirmed, the field is empty (`null`) and the site shows "thaha chhaina".

## Files
`index.html`, `style.css`, `script.js`, `data.json`, `sources.md`, `NETWORK.md`, `AI_LOG.md`, `lighthouse.png`

## How to run locally
Open the folder in VS Code and use the Live Server extension (`fetch()` does not work when you double click `index.html`).

Built with only HTML5, CSS3 and plain JavaScript (no frameworks or libraries).