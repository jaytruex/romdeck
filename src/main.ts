import "./style.css";
import { insertCart } from "./deck";
import { lastCore, renderLegend } from "./controls";

/* touch detection: pads only exist where touch exists */
if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.body.classList.add("desktop");
}

const keysBtn   = document.getElementById("keys") as HTMLElement;
const keysPanel = document.getElementById("keysPanel") as HTMLElement;

const openPanel = (): void => {
  if (lastCore) renderLegend();
  keysPanel.style.display = "flex";
  keysBtn.classList.add("active");
  document.body.dataset.keysOpen = "yes";
};

const closePanel = (): void => {
  keysPanel.style.display = "none";
  keysBtn.classList.remove("active");
  document.body.dataset.keysOpen = "no";
};

keysBtn.addEventListener("click", () =>
  keysPanel.style.display === "flex" ? closePanel() : openPanel());

/* deck announces power-on; legend slides in once, auto-hides unless pinned */
addEventListener("deck:running", () => {
  if (document.body.dataset.keysOpen === "yes") return;
  openPanel();
  setTimeout(() => {
    if (document.body.dataset.keysOpen !== "yes") closePanel();
  }, 8000);
});

/* eject = power cycle */
document.getElementById("eject")!
  .addEventListener("click", () => location.reload());

/* drag & drop anywhere */
addEventListener("dragover", (e) => e.preventDefault());
addEventListener("drop", (e) => {
  e.preventDefault();
  const file = e.dataTransfer?.files[0];
  if (file) insertCart(file);
});

/* click fallback */
const slot   = document.getElementById("slot")!;
const picker = document.getElementById("picker") as HTMLInputElement;

slot.addEventListener("click", () => picker.click());
picker.addEventListener("change", () => {
  const file = picker.files?.[0];
  if (file) insertCart(file);
});