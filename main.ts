// Lock the Character, Lock the Look — make.fun entry (u-jackxyz72-lock-the-character-lock-the-look-5384e976).
// Writes the entry text (979 characters, cap 1000) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "LOCK-THE-LOOK FORMULA. 1) Character sheet first: front/side/back + 6 expressions, fixed anchors \u2014 face shape, hair silhouette, outfit, 4-color palette, proportions (e.g. 3-head chibi); save as ref images + one seed. 2) Every shot prompt: '[character anchors verbatim] + [action] + [camera: lens/angle/move] + [lighting] + [style tag]', negative: 'different face, outfit change, extra fingers, text, watermark'. 3) Continuity: same seed + ref image (or LoRA/adapter if supported) every generation; never redesign wardrobe/props/background mid-scene; match last frame as next shot's first frame. 4) Voice: one cloned voice profile, fixed pitch/speed; record dialogue first, animate to audio, lip-sync pass, ambience + music at -18 LUFS under dialogue. 5) QC: upscale 2x, frame-interpolate to 24fps, fix flicker/artifacts frame by frame, export 1080p H.264. 6) Troubleshoot: face drift\u2192raise ref weight; outfit morph\u2192add anchor words; lip-sync off\u2192re-time audio before regenerating.";

if ([...ENTRY].length > 1000) throw new Error("entry over 1000 characters");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), ENTRY, "utf8");
