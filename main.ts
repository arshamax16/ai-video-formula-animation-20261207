// Milo Formula — Best AI Video Formula for Animation.
// Writes the complete repeatable formula to /output/entry.txt.
// Node 22 stdlib only. No network, no external assets, deterministic output.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "MILO FORMULA: LOCK CHARACTER, SOUND, QUALITY.",
  "CHARACTER: small orange tabby, big green eyes, blue knitted scarf. Seed 424242 + milo-ref.png in EVERY prompt. Frame 1 = character sheet; reject drifted scarf/eyes/fur.",
  "TEMPLATE: '[MILO] + [ACTION] + Pixar 3D, 9:16, 24fps, gentle motion. No: extra limbs, blur, text, watermark.'",
  "WORKFLOW: 1 lock sheet+seed+ref 2 still 3 video 5s clips 4 voice+SFX+music 5 check vs sheet, redo drift.",
  "TOOLS: image 30 steps CFG 7; video 24fps motion 0.4 denoise 0.35; voice clone Milo meow; DAW mix.",
  "SOUND: one voice/character: rain -18dB, piano 60bpm -24dB, meow -12dB; same bed every scene.",
  "QUALITY: 768x1360, 24fps, Pixar 3D style, motion 0.4, gold #FFD9A0/slate #3A5A7A.",
  "S1: Milo walks alone, gentle rain, lantern unlit, grey-blue. S2: lantern glows gold, rain turns to sparkles, glow 0-100%. S3: Milo shares light with friends under one umbrella.",
  "CARRY-OVER: end each clip on next clip's first frame; copy seed, ref, palette, bed; 3-lock checklist at export.",
].join("\n") + "\n";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
// Sweep the CONTENTS of /output only; never remove /output itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
