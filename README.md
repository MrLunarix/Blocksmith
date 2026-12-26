# Blocksmith

A free, source-available, ad-free, lightweight alternative to [Block Blast!](https://play.google.com/store/apps/details?id=com.block.juggle&pcampaignid=web_share) built with plain HTML, CSS, and JavaScript, packaged for Android with Capacitor.

Made for anyone who just wants a cleaner look, smoother performance, resizable boards, and a tiny ~5 MB app instead of a bloated game full of ads.

## What it has

- **Resizable grid (`4×4` to `16×16`)** — Not locked to `8×8`. Switch between quick, tight `4×4` rounds and massive `16×16` boards straight from Settings.
- **Classic & Zen modes** — Classic tracks your best score and best combo until you run out of moves. Zen replaces stuck pieces with ones that fit so you can keep playing without a game over.
- **Scaling combo grace window** — Starts at 1 move and grows logarithmically as your combo climbs (e.g. 5 moves at `16x–31x`), shown with a live progress bar and an urgency warning on the last move.
- **Smart piece generator & color variety** — Picks trays by simulating moves on the current board (favoring clean fits and line clears) and keeps each 3-piece tray in distinct colors.
- **Punchy clear effects & record animations** — Block-colored shard bursts, line sweep flashes, subtle screen shake on big combos, all-clear confetti, and `NEW BEST!` animations for both score and combo.
- **Custom controls & haptics** — Adjust haptics, touch offset, and separate X/Y drag speeds in Settings.
- **Auto-save & safe reset** — Classic and Zen boards, best score, best combo, and all settings save automatically on your device, with a 5-second confirmation prompt if you ever want to reset progress.
- **Easy translations** — All game text lives in `www/lang.js`.

## Download for Android

Grab the latest `Blocksmith.apk` from the [Releases](https://github.com/MrLunarix/Blocksmith/releases/latest) page.

## Playing in the browser

Play directly on [GitHub Pages](https://mrlunarix.github.io/Blocksmith/) — no download needed.

## Playing locally

Open `www/index.html` in any modern browser.

## License

Licensed under [PolyForm Noncommercial 1.0.0](LICENSE.md). You are free to use, modify, and share Blocksmith for noncommercial purposes as long as you keep the license and credit notice intact. Commercial rights remain reserved by **MrLunarix**.

## Credits

- Sound effects from [Kenney](https://kenney.nl/assets/category:Audio) (CC0).
