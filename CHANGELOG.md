# Changelog

## 1.3.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.2.1 - 2026-12-27

### Fixes
- With the classic header (`illustration: false`), a page scrolled to its end no longer moves up when the card is drawn again.

## 1.2.0 - 2026-12-22

### Features
- The illustrated header is redrawn: a modern house and its fir tree on a hill that runs under the whole banner, a large cloud with its padlock, the phone away, and the latency beside it.
- Cut off, a red cross takes the padlock's place in the cloud and the links break; connecting, everything turns amber. The flowing dots, the blinking box and the drifting cloud are kept.

## 1.1.7 - 2026-12-12

### Fixes
- **The cards no longer stay in English on the first opening of the app**: only English ships in the bundle, every other language is fetched when a card first needs it, and the cards are redrawn once it is in. That redraw only reached the cards attached to the page, while Home Assistant builds a view's cards before attaching them (one by one in the masonry view, a cached view keeps them detached): a card drawn in English meanwhile kept English until the page was reloaded. Every card and visual editor configured so far is now redrawn, attached or not; the visual editor sets its labels and lists again once the translations are in; the language picked in Home Assistant's profile is fetched at start-up even when the page does not show it yet; and a language file that fails to load (a cold start, a network hiccup) is fetched again a few times, with a growing delay.
- **Buttons follow the ha-* charter**: Sync voice assistants, Open remote URL and Cloud settings (card and detail popup) are an outline on a see-through face, radius 18 px, the same size as before; the main action shows by its accent outline and text. The tiles take the 10 px radius.

## 1.1.6 - 2026-12-10

### Fixes
- Status pill: placed again whenever the card's width changes, even by a fraction of a pixel. The width was rounded, so a card crossing a CSS breakpoint by a quarter of a pixel kept the old placement, the title cut beside the label.

## 1.1.5 - 2026-11-24

### Maintenance
- The card source is split into ES modules: `src/` (entry `src/index.js`), cut at its sections, with the translations in one file per language (`i18n/<lang>.js`). `scripts/bundle.mjs` concatenates them back, in their original order, into the same single file and per-language files as before; the tests evaluate that bundle.

## 1.1.4 - 2026-11-22

### Performance
- Card picker: the previews are back (`preview: true`), and light. Each card's preview is drawn only once it scrolls into view of Home Assistant's card picker, which otherwise builds the preview of every card at once: until then it holds Home Assistant's state (no render, no history request, no animation). On a dashboard or in the card editor the card is drawn as before.

## 1.1.3 - 2026-11-22

### Performance
- Card picker: the cards no longer ask Home Assistant for a live preview (`preview: false` in `window.customCards`). The picker drew every card at once (history requests, animations), which made the list slow to open; it now shows each card's description instead.

## 1.1.2 - 2026-11-20

### Fixes
- Backup sizes: base 1024 with IEC units (KiB, MiB, GiB) and 2/1/0 decimals, like the other ha-* cards (was KB/MB/GB).
- Leaving the page cancels a pending status pill fit (animation frame).

### Performance
- Visual editors: the form gets new data and a new schema only when the configuration or the language changes, no longer on every state change of Home Assistant.

### Maintenance
- Release: the HACS validation is a prerequisite of a release again (it was left out until the first release existed).
- Tests: the coverage report now measures the card source itself.
- README: the mini card's detail button is in the banner's top-right corner.

## 1.1.1 - 2026-11-18

### Fixes
- Illustrated header: `auto` now follows the Home Assistant theme alone — a light theme keeps the day picture after sunset, a dark theme still shows the night one.

## 1.1.0 - 2026-11-17

### Features
- **Illustrated header**, aligned with the other cards: a 90 px banner on the full card and now on the **mini card** too, the title and status on the sky at the left, the scene on the right standing on a 10 px network strip (cyan packets on a navy cable, red dashes on grey when cut off; day and night variants).
- New scene: a house linked to the cloud (padlock in the state colour) and to a phone away by an encrypted tunnel, with a latency pill. Connected: green, dots flowing; connecting: amber, slower flow; disconnected: the tunnel breaks with a red cross and the phone goes dark.
- The round header icon always shows the state colour (blue connected, amber connecting, red disconnected, grey signed out), day and night, on the full and mini cards; SVG ids unique per card instance.
- The banner switches to its night picture with the dark theme of Home Assistant too, even while the sun is up (`illustration_theme: auto`); `day` and `night` still force it.
- **Status pill on the title line** of every header (banner or classic, full and mini cards): right after the title, in the header icon's colour, only when the whole title and its whole label fit there, otherwise on its own line under the statistics (then kept to one line), and only its dot when even that does not fit in the banner or the card is 200 px wide or less (measured on the rendered card, so that it fits in every language); it replaces the status chip under the header and the status text of the mini banner. The mini card's expand button sits in the banner's top-right corner, 24 px, like the collapse button of the unfolded card.
- On a mini card wider than 300 px, the scene steps left of the corner expand / collapse button at full size (the hill running on under the button): the cloud no longer sits under it.

## 1.0.0 - 2026-11-16

### Features
- **Cloud Card** (`custom:cloud-card`): Home Assistant Cloud (Nabu Casa) and remote access at a glance, under an animated illustrated banner: a house linked to the cloud, linked to a phone, with dots flowing along the links, drifting clouds and packets running along the bottom strip. When the cloud connection drops, the check turns into a red cross and the flow stops. Night sky (stars, moon) after sunset or with the dark theme, or forced with `illustration_theme`; `illustration: false` gives a classic header. `prefers-reduced-motion` is honoured.
- Status chips: the cloud connection (connected, connecting, disconnected, subscription expired), the number of services to check, and the subscription's renewal date (administrators).
- Three indicators: the **latency** of the remote access, measured from the browser through the remote URL (Home Assistant exposes none; `latency: false` turns the measure off), the **availability of the remote access** over up to 30 days, computed from the recorder history of the cloud's Remote UI sensor (`uptime_days`), and the **days left on the remote certificate**, with a ring.
- Six service tiles, neutral while healthy and coloured only on an issue: Remote access, Cloud backup (last backup stored in the cloud and its size), Alexa and Google Assistant (linked, exposed entities), Webhooks (cloudhooks) and Cloud TTS (default voice); their order and selection with `services`. A tap opens the service's details in a popup at the top of the card, closed by a click elsewhere, Escape, or when the card leaves the page.
- Tinted buttons: **Sync voice assistants** (Alexa and Google Assistant, administrators) and **Open remote URL**; `hide_url` masks the remote URL in the card.
- **Cloud Mini Card** (`custom:cloud-mini-card`): the status, latency, certificate and what needs a look (remote access down for how long, services to check) on two lines, with a detail button that unfolds the full card and folds back on a click elsewhere.
- Users who are not administrators see what Home Assistant gives them (cloud status, Remote UI history, backup sensors); the administrator-only commands are not called for them.
- Visual editors for both cards, the mini card's with the full card's options; 22 languages, with only English in the bundle and each other language loaded on demand.
