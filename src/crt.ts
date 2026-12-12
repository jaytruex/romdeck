import type { CoreId } from "./cores";
import { cartClick, hum, powerChime } from "./sfx";

const $ = (id: string): HTMLElement => document.getElementById(id) as HTMLElement;
const wait = (ms: number): Promise<void> => new Promise(r => setTimeout(r, ms));

const BIOS_LINES = (core: string): string[] => [
  "ROMDECK BIOS v1.2",
  "MEMORY TEST ......... OK",
  `CORE ................. ${core}`,
  "CART PRESENT ........ YES",
  "SERVER .............. NONE, THAT'S THE POINT",
  "POWERING ON .........",
];

let skipped = false;
const hideSlot = (): void => { $("slot").style.display = "none"; };

/** CRT power-on: tube flash → BIOS POST → loader → announce */
export function powerOn(core: CoreId, loaderUrl: string): void {
  skipped = false;
  hideSlot();
  addEventListener("click", () => { skipped = true; }, { once: true });

  const flash = $("flash");
  flash.style.display = "block";
  flash.classList.add("ignite");
  cartClick();
  setTimeout(() => {
    flash.style.display = "none";
    void bootBios(core, loaderUrl);
  }, 450);
}

async function bootBios(core: CoreId, loaderUrl: string): Promise<void> {
  hideSlot();
  const bios = $("bios");
  const board = $("biosLines");
  bios.style.display = "flex";
  hum(); powerChime();
  board.innerHTML = "";

  for (const line of BIOS_LINES(core)) {
    const row = document.createElement("div");
    row.className = "biosLine";
    board.appendChild(row);
    const prev = board.children[board.children.length - 2] as HTMLElement | undefined;
    if (prev) prev.classList.remove("typing");
    row.classList.add("typing");

    for (const ch of line) {
      if (skipped) { row.textContent = line; break; }
      row.textContent += ch;
      await wait(14);
    }
    await wait(skipped ? 0 : 150);
  }

  await wait(skipped ? 100 : 350);
  $("bios").style.display = "none";
  hideSlot();

  const loader = document.createElement("script");
  loader.src = loaderUrl;
  document.body.appendChild(loader);

  document.dispatchEvent(new Event("deck:running"));
}