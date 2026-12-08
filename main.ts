import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const DEFAULT_OUTPUT = "/output/entry.txt";

export const ENTRY_TEXT = [
  "Name: Carbon Ledger",
  "Hook: Pull off a 20-second vault heist where every tool you drop stays on the floor for tomorrow's guards to study.",
  "Core loop: Grab three gadgets, dodge sweeping flashlights, crack one lock, and ditch heavy gear to beat dawn.",
  "Why replay: Every item left behind becomes evidence that shifts next run's patrols, cameras, and lock codes, so you are forever outsmarting your own past thefts."
].join("\n");

function validate(text: string): void {
  const lines = text.split("\n").filter((l) => l.trim().length > 0);
  const words = text.trim().split(/\s+/).length;
  if (lines.length !== 4 || text.length > 800 || words > 120) {
    throw new Error(`Invalid pitch: lines=${lines.length} chars=${text.length} words=${words}`);
  }
}

function main(): void {
  const outPath = resolve(process.env.OUTPUT_PATH ?? DEFAULT_OUTPUT);
  validate(ENTRY_TEXT);
  const outDir = dirname(outPath);
  mkdirSync(outDir, { recursive: true, mode: 0o755 });
  try { chmodSync(outDir, 0o755); } catch {}
  writeFileSync(outPath, ENTRY_TEXT, { encoding: "utf8", mode: 0o644 });
  try { chmodSync(outPath, 0o644); } catch {}
}

main();
