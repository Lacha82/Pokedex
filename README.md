# Pokedex

A Pokédex in the browser that looks like trading cards. It loads Pokémon from the [PokéAPI](https://pokeapi.co/), shows their stats in a chart and lets you search all 1025 Pokémon by name.
Built with plain HTML, CSS and JavaScript. Chart.js draws the stats chart.

**Live:** https://peterlachowski.developerakademie.net/12_POKEDEX/

![Small cards in the list view](assets/screenshot-cards.png)

![Big card with the stats chart](assets/screenshot-dialog.png)

## Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Troubleshooting](#troubleshooting)

## Features

- Loads 20 Pokémon at start. **Load more** adds 20 more.
- Loads the 20 Pokémon at the same time (`map` + `Promise.all`).
- Remembers loaded Pokémon (cache), so nothing is loaded twice.
- Loading screen with a spinner. The button is locked while loading.
- Cards with ID, name, HP, image, height, weight and types. The background colour matches the first type.
- Click a card to open it big in a dialog. The dialog shows a bar chart of the six base stats.
- Arrows in the dialog to go to the previous or next Pokémon. Click next to the card to close it.
- The search starts by itself from 3 letters and finds every Pokémon, including the ones not loaded yet.
- Shows "No match found." when nothing matches. **Clear search** goes back to all loaded Pokémon.
- Responsive down to 320px. The content is limited to 1440px.

## Prerequisites

- A current web browser (Chrome, Firefox, Edge or Safari)
- An internet connection (the data comes from the PokéAPI, Chart.js comes from a CDN)
- Optional: Visual Studio Code with the extension _Live Server_

## Installation

```bash
git clone https://github.com/Lacha82/Pokedex.git
cd Pokedex
```

## Configuration

No configuration needed. The PokéAPI needs no API key.

## Usage

1. Open `index.html` in your browser (double-click the file or use _Live Server_ in VS Code).
2. Wait until the spinner is gone. You see 20 cards.
3. Click **Load more** at the bottom to load 20 more.
4. Click a card to see it big. Use **‹** and **›** to browse, **✕** to close.
5. Type at least 3 letters into the search, e.g. `pika`. Click **Clear search** to see all loaded Pokémon again.

## Project Structure

```
Pokedex/
├── index.html        Page structure: header, list, buttons, dialog
├── imprint.html      Legal notice (Impressum)
├── style.css         Layout, cards, dialog, loading screen, mobile view
├── styles/
│   └── colors.css    One background colour per Pokémon type
├── script.js         Logic: load, cache, search, dialog, chart
├── templates.js      HTML templates for the cards and the dialog
├── img/
│   └── favicon.svg   Icon in the browser tab
└── assets/           Screenshots for this README
```

## Troubleshooting

**Problem:** No cards appear, only the spinner or an empty page.

**Solution:** Check your internet connection. The page needs the PokéAPI. Open the developer tools (F12) and check the console for errors.

**Problem:** The search does not find a Pokémon.

**Solution:** The PokéAPI is in English, so use the English name, e.g. `slowpoke` and not `Flegmon`. Type at least 3 letters. Only the 1025 main Pokémon are searchable, special forms (IDs from 10001) are left out.

**Problem:** The chart in the dialog stays empty.

**Solution:** Chart.js is loaded from the internet. Check the connection and reload the page.
