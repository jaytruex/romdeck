import type { CoreId } from "./cores";

export let lastCore: CoreId | null = null;

export function setCore(core: CoreId | undefined): void {
  lastCore = core ?? null;
}

/** libretro button ids → friendly names for the legend */
const BTN_NAMES: Record<number, string> = {
  4: "D-pad ↑", 5: "D-pad ↓", 6: "D-pad ←", 7: "D-pad →",
  0: "B", 1: "Y", 2: "Select", 3: "Start", 8: "A", 9: "X", 10: "L", 11: "R",
};

/** one line of context per platform */
const PLATFORM_NOTES: Record<CoreId, string> = {
  nes:    "2-button layout — that's all of it",
  snes:   "adds L/R shoulders + X/Y face buttons",
  gb:     "8-way pad, A/B, start/select",
  gba:    "adds L/R shoulders",
  segaMD: "A/B/C + start (X/Y/Z on 6-button pads)",
  n64:    "analog stick, C-buttons, Z-trigger — stick keys in the gear menu",
};

type Bind = { value?: string; value2?: string };
type EmuWindow = Window & { EJS_emulator?: { controls?: Record<string, Bind> } };

/** Pull the real bindings out of the running emulator, whatever core it is. */
export function renderLegend(): void {
  const board = document.getElementById("keysRows") as HTMLElement;
  const emu = (window as EmuWindow).EJS_emulator;

  const keysOf = (b: Bind | undefined): string =>
    [b?.value, b?.value2].filter(Boolean).join(" / ");

  const rows: string[] = [];

  if (emu?.controls && typeof emu.controls === "object") {
    for (const [id, name] of Object.entries(BTN_NAMES)) {
      const bind = emu.controls[id];
      if (!bind) continue;
      const key = keysOf(bind);
      if (!key) continue;
      rows.push(`<dt>${name}</dt><dd><kbd>${esc(key)}</kbd></dd>`);
    }
    rows.push(
      `<dt class="note">rebind: gear ▸ control settings</dt>` +
      `<dd class="note">${esc(platformNote(lastCore))}</dd>`,
    );
  }

  if (!rows.length) {
    rows.push(
      `<dt>D-pad</dt><dd><kbd>↑</kbd><kbd>↓</kbd><kbd>←</kbd><kbd>→</kbd></dd>`,
      `<dt>A / B</dt><dd><kbd>X</kbd> / <kbd>Z</kbd></dd>`,
      `<dt>Start / Select</dt><dd><kbd>Enter</kbd> / <kbd>Shift</kbd></dd>`,
      `<dt class="note">live bindings pending</dt>` +
      `<dd class="note">close and reopen the panel for the exact map</dd>`,
    );
  }
  board.innerHTML = rows.join("");
}

const esc = (s: string): string =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const platformNote = (core: CoreId | null): string =>
  core ? PLATFORM_NOTES[core] : "insert a cart in the deck";