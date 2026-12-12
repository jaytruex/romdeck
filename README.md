# ROMDECK

**A no-server retro game console in your browser. Drag a ROM in, power on, play.**

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](https://www.gnu.org/licenses/gpl-3.0) · [Live demo](https://YOUR_USERNAME.github.io/romdeck/)

Every other browser emulator site wants something: ad farms want your ROM *and* your data, libraries want an account. ROMDECK wants nothing. The file goes disk → memory, no upload, no account, no tracking. It's a static site with no backend at all.

## Features

- Drag-and-drop cartridge slot, file type auto-selects the emulator core
- NES · SNES · Game Boy / Color · GBA · Genesis · N64
- CRT boot sequence: tube flash, POST screen, synthesized power sounds (no audio assets)
- CRT shader on the game output by default
- Save states, key rebinding, and gamepad support built in
- Keyboard legend adapts to whichever console you insert

## How it works

- The matching Libretro core loads as WebAssembly from [EmulatorJS](https://emulatorjs.org) when a cart is inserted
- Your ROM is read into a `blob:` URL and handed to the emulator in memory, so the site physically cannot upload it
- GitHub Actions builds on every push (strict TypeScript + Vite) and publishes to GitHub Pages

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
