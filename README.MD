# Clean Kathmandu – SDG 11 Project

## Project Overview
Clean Kathmandu is a practical web application focused on solving everyday household waste management problems in Kathmandu Valley (Kathmandu, Lalitpur, and Bhaktapur). It combines an interactive **Waste Sorting Helper**, an **Area Pickup Day Tracker** grounded in direct field observations from Ratopul, and a searchable **Directory of 15 real waste management organizations**.

## Sustainable Development Goal
**SDG 11: Sustainable Cities and Communities** (Target 11.6 — Municipal Waste Management).

## Real Problems Addressed
- **Sorting confusion:** Residents often don't know how to separate wet/organic waste, recyclables, e-waste, and hazardous items—or who actually accepts each type.
- **Multi-day pickup gaps:** Field observations in Ratopul show a Monday & Thursday collection schedule (a 3-day gap) with limited public dustbins, making indoor storage and next-pickup awareness essential.
- **Finding local services:** Connects everyday items directly to verified Kathmandu, Lalitpur, and Bhaktapur organizations.

## Technologies Used
- HTML5 (Semantic & Accessible Markup)
- CSS3 (Modern Grid, Flexbox, Custom Properties, Light/Dark Theme, Responsive Layout)
- Vanilla JavaScript (ES6+, Fetch API, `reduce()`, Event Delegation, LocalStorage)
- JSON (`data.json`)

## Main Features
- **Interactive Waste Helper ("What do I do with this?"):** Search any household item or pick a category (Kitchen & Food, Plastic, Paper, Glass & Metal, E-Waste, Batteries & Bulbs, Sanitary/Residual) to get sorting instructions, 3-day gap storage tips, and matching local organizations.
- **Area Pickup Schedule & Countdown:** Displays the verified Ratopul Monday/Thursday schedule with a live next-pickup countdown, 7-day calendar strip, gap indicator, and direct field observations. Residents in other areas can save their own neighborhood's pickup days in `localStorage`.
- **Verified Organization Directory:** Dynamic loading of 15 real Kathmandu Valley organizations from `data.json`, with accepted waste-type tags, live keyword search, waste-type/category/district filtering, sorting, and persistent favourites.
- **Valley Insights (`reduce()`):** Interactive bar charts grouped by Category, District, or Waste Type Handled.
- **Community Contributions:** Add new local waste management organizations saved in `localStorage`.

## Project Files
- `index.html` — Main semantic page structure
- `style.css` — Clean, responsive light/dark design system
- `script.js` — Waste Helper, Pickup Schedule tracker, data fetching, filtering, sorting, and LocalStorage state
- `data.json` — 15 real Kathmandu Valley waste management organizations with accepted waste types
- `sources.md` — Directory sources and direct observation notes
- `NETWORK.md` — Browser Network tab testing notes
- `README.MD` — Project overview
- `PROJECT.MD` — Project scope & SDG alignment

## Project Area
Kathmandu Valley (Kathmandu, Lalitpur, and Bhaktapur), Nepal — with direct field observations from Ratopul, Kathmandu.