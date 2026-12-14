// Lock the character, lock the look: a consistency formula entry.
// Writes the formula to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR locally, /output when graded).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const parts = [
  'LOCK-THE-LOOK FORMULA. 1) Character sheet first: front/side/back + 6',
  'expressions, fixed anchors — face shape, hair silhouette, outfit, 4-color',
  'palette, proportions (e.g. 3-head chibi); save as ref images + one seed.',
  "2) Every shot prompt: '[character anchors verbatim] + [action] + [camera:",
  "lens/angle/move] + [lighting] + [style tag]', negative: 'different face,",
  "outfit change, extra fingers, text, watermark'. 3) Continuity: same seed +",
  'ref image (or LoRA/adapter if supported) every generation; never redesign',
  'wardrobe/props/background mid-scene; match last frame as next shot\'s first',
  'frame. 4) Voice: one cloned voice profile, fixed pitch/speed; record',
  'dialogue first, animate to audio, lip-sync pass, ambience + music at -18',
  'LUFS under dialogue. 5) QC: upscale 2x, frame-interpolate to 24fps, fix',
  'flicker/artifacts frame by frame, export 1080p H.264. 6) Troubleshoot:',
  'face drift→raise ref weight; outfit morph→add anchor words; lip-sync',
  'off→re-time audio before regenerating.',
];
const entry = parts.join(' ').trim();

if ([...entry].length > 1000) {
  throw new Error('entry exceeds the 1000 character cap');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
