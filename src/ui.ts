const $ = (id: string): HTMLElement => document.getElementById(id) as HTMLElement;

export function toast(msg: string): void {
  const el = $("toast");
  el.textContent = msg;
  el.style.display = "block";
  setTimeout(() => { el.style.display = "none"; }, 2600);
}