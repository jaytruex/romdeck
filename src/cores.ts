export type CoreId = "nes" | "snes" | "gb" | "gba" | "segaMD" | "n64";

const CARTRIDGES: Record<string, CoreId> = {
  nes: "nes",  fds: "nes",  unf: "nes",
  smc: "snes", sfc: "snes",
  gb: "gb",    gbc: "gb",   gba: "gba",
  gen: "segaMD", md: "segaMD", smd: "segaMD",
  z64: "n64",  n64: "n64",  v64: "n64",
};

export function detectCore(filename: string): CoreId | undefined {
  const ext = (filename.split(".").pop() ?? "").toLowerCase();
  return CARTRIDGES[ext];
}