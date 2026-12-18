# BusKata: Which bus goes where?

**SDG 11: Sustainable Cities and Communities**

- Live site: https://kreestinashah12-crypto.github.io/BusKata/
- Repository: https://github.com/kreestinashah12-crypto/BusKata

## The problem
In Kathmandu, many people use buses, micros and tempos every day, but it is hard to know which vehicle goes where, what the fare is, and until what time it runs. Information is mostly passed by word of mouth. New riders, students and visitors end up asking strangers at the stand.

## Who it helps
New riders, college students and anyone who travels by public transport and wants to check a route and fare before leaving home.

## What the site does
- Loads 16 route records from `data.json` using `fetch()` and shows one card for each.
- Search with a **From** and a **To** box. Typing a stop shows suggestions, and the words can be typed in any order.
- Filter by vehicle type and sort by fare (cheapest first or most expensive first).
- Summary panel built with `reduce` (routes shown, average fare, cheapest fare, routes that run on Saturday). It updates with search and filter.
- Save favourite routes. They stay after refresh because they are kept in `localStorage`.
- "Report a new route" form with validation messages. Added routes are also kept in `localStorage`.
- A "View on map" link on each card and an embedded map of Kathmandu.
- Friendly messages when no route matches or when `data.json` cannot be loaded.

## My data
All 16 records (12 different routes, some with separate rows for bus, micro or sajha) were collected by me from friends who ride these routes and from my own trips. See `sources.md`. Where a fare or time was not confirmed, the field is empty and the site shows "not known" or "Runs all day, no fixed time". The last bus time on some routes is not fixed, so it is only approximate. The route name for the three "Gangapur to Ratna Park" rows still needs to be confirmed.

## Built with
Only HTML5, CSS3 and plain JavaScript (ES6+). No frameworks or libraries.

## Files
`index.html`, `style.css`, `script.js`, `data.json`, `sources.md`, `NETWORK.md`, `AI_LOG.md`, `lighthouse.png`, `images/`

## How to run locally
Open the folder in VS Code and use the Live Server extension. (`fetch()` does not work when you double click `index.html`.)