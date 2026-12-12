import { detectCore } from "./cores";
import { setCore } from "./controls";
import { powerOn } from "./crt";
import { toast } from "./ui";

const LOADER_URL = "https://cdn.emulatorjs.org/stable/data/loader.js";
const DATA_PATH  = "https://cdn.emulatorjs.org/stable/data/";

type DeckState = "off" | "booting" | "running";
let state: DeckState = "off";

export function insertCart(file: File): void {
  if (state !== "off") {
    toast("deck is on — eject to load a new cart");
    return;
  }

  const ext  = (file.name.split(".").pop() ?? "").toLowerCase();
  const core = detectCore(file.name);
  if (!core) {
    toast("unknown cartridge: ." + ext);
    return;
  }
  state = "booting";
  setCore(core);

  /* EmulatorJS reads these off `window` when the loader runs.
     pathtodata is required: without it the loader looks for its own
     files next to your page instead of on the CDN.
     ROM = blob URL: disk → memory, no server ever in the path. */
  window.EJS_player          = "#game";
  window.EJS_pathtodata      = DATA_PATH;
  window.EJS_core            = core;
  window.EJS_gameUrl         = URL.createObjectURL(file);
  window.EJS_gameName        = file.name.replace(/\.[^.]+$/, "");
  window.EJS_startOnLoaded   = true;
  window.EJS_backgroundColor = "#000000";
  /* CRT shader on the game output. If the preset name no-ops, open
     Settings ▸ Shaders in the player and copy the exact label. */
  window.EJS_defaultOptions  = { shaders: "crt-easymode" };

  powerOn(core, LOADER_URL);
  state = "running";
}