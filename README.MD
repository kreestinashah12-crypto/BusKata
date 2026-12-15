# Clean Kathmandu – SDG 11 Project

## Project Overview
Clean Kathmandu is a web-based directory and awareness project focused on waste management in Kathmandu Valley (Kathmandu, Lalitpur, and Bhaktapur), with direct field observations from the Ratopul area.

## Sustainable Development Goal
**SDG 11: Sustainable Cities and Communities** (Target 11.6 — Municipal Waste Management).

## Project Objectives
- Showcase 15 real waste management organizations operating across Kathmandu Valley.
- Highlight local waste management challenges and observed collection schedules in Ratopul.
- Provide fast search, category and district filtering, sorting, and bookmarking.
- Allow visitors to contribute additional local waste management listings saved in LocalStorage.

## Technologies Used
- HTML5 (Semantic & Accessible Markup)
- CSS3 (Modern Grid, Flexbox, Custom Properties, Responsive Layout)
- Vanilla JavaScript (ES6+, Fetch API, `reduce()`, Event Delegation, LocalStorage)
- JSON (`data.json`)

## Main Features
- Dynamic loading of 15 real waste management organizations from `data.json`.
- Live keyword search across organization names, locations, districts, services, and descriptions.
- Interactive category summary pills computed with `reduce()`.
- Filter by category, district (Kathmandu, Lalitpur, Bhaktapur), or saved favourites.
- Sort by default order, name (A–Z / Z–A), or district.
- Persistent favourites and user-submitted organization listings using `localStorage`.

## Project Files
- `index.html` — Main semantic page structure
- `style.css` — Clean, responsive design system
- `script.js` — Data fetching, filtering, sorting, and LocalStorage state
- `data.json` — 15 real Kathmandu Valley waste management organizations
- `sources.md` — Directory sources and direct observation notes
- `NETWORK.md` — Browser Network tab testing notes
- `README.MD` — Project overview

## Project Area
Kathmandu Valley (Kathmandu, Lalitpur, and Bhaktapur), Nepal — with local focus on Ratopul, Kathmandu.
