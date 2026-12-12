╔══════════════════════════════════════════════╗
║  R O M D E C K                                ║
║  a no-server retro console in your browser    ║
╚══════════════════════════════════════════════╝

**drag a rom in · power on · play**

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](https://www.gnu.org/licenses/gpl-3.0)
**[▶ Live demo](https://YOUR_USERNAME.github.io/romdeck/)**

<!-- record the GIF per spec below, then uncomment: -->
<!-- ![romdeck in action](docs/demo.gif) -->

## Why
Every browser emulator site wants something: the ad farms want your ROM and
your data; the libraries want an account. ROMDECK wants nothing. It's a
cartridge slot — your file goes disk → memory, **no upload ever happens**
because there is no backend to receive one. No account, no tracking, static
site. A browser tab pretending to be hardware.

## How it works
- **cores stream in as WebAssembly** — the right Libretro core loads from CDN
  at power-on ([EmulatorJS](https://emulatorjs.org)), CRT shader applied by default
- **ROMs never leave the machine** — file is read into a `blob:` URL and
  handed to the emulator in memory
- **static by design** — no backend, no accounts, no telemetry
- **saves are yours** — in-browser local storage, exportable via the player UI

**Carts:** NES · SNES · Game Boy / Color · GBA · Genesis · N64

## Engineering notes
- the EmulatorJS loader resolves sibling files relative to the page unless
  `EJS_pathtodata` is set — without it every resource 404s against your host
- an injected player measured its canvas while its container was
  `display:none`, producing a silently zero-size screen: fixed by keeping
  the stage laid out at all times and layering chrome *above* it instead of
  toggling it
- all hardware sounds (cartridge clack, spin-up hum, power chime) are
  synthesized live with Web Audio — no audio assets in the repo

## Roadmap
- [x] cartridge slot, core detection, CRT power-on, shader, synth SFX
- [ ] **Shelf** — curated homebrew catalog (dev-owned games, PR submissions)
- [ ] **Skins** — JSON-driven theming of shell + emulator (community moddable)
- [ ] **PWA** — installable, offline once cores are cached

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173