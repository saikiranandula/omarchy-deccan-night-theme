#!/usr/bin/env node
// Deccan Night wallpaper generator.
// Calls the Vercel AI Gateway image endpoint and writes JPGs into ../backgrounds.
//
// Usage:
//   node tools/generate.mjs <name|all>
//   node tools/generate.mjs deccan-night-charminar
//   node tools/generate.mjs all
//
// Environment:
//   AI_GATEWAY_API_KEY   Vercel AI Gateway key (or put it in a KEYFILE)
//   KEYFILE              path to a file holding the key
//                        (default: ~/.config/omarchy/.deccan-gateway.key)
//   MODEL                default: openai/gpt-image-2   (alt: bfl/flux-2-pro)
//   SIZE                 default: 1536x1024            (openai landscape)
//
// gpt-image-2 returns PNG bytes even when JPEG is requested, so this script
// converts each result to a real JPEG with ImageMagick when it is available.

import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = join(HERE, '..');
const OUT = join(REPO, 'backgrounds');
const HOME = process.env.HOME || '';
const KEYFILE = process.env.KEYFILE || join(HOME, '.config/omarchy/.deccan-gateway.key');

let apiKey = process.env.AI_GATEWAY_API_KEY;
if (!apiKey && existsSync(KEYFILE)) apiKey = readFileSync(KEYFILE, 'utf8').trim();
if (!apiKey) {
  console.error(`No API key found.\n  Set AI_GATEWAY_API_KEY, or write the key to:\n  ${KEYFILE}`);
  process.exit(1);
}

const MODEL = process.env.MODEL || 'openai/gpt-image-2';
const SIZE = process.env.SIZE || '1536x1024';
const BASE = 'https://ai-gateway.vercel.sh/v1';

let MAGICK = null;
try { MAGICK = execSync('command -v magick || command -v convert', { encoding: 'utf8' }).trim() || null; } catch {}

const STYLE =
  'Painterly cinematic digital illustration, anime-influenced night scene, ' +
  'atmospheric haze and soft bloom on warm lights, deep shadows, completely empty ' +
  'with no people and no cars, no text or watermark, deep indigo night sky, warm ' +
  'golden floodlights, pearl-cream highlights, calm and peaceful mood, ultra-wide ' +
  'desktop wallpaper, highly detailed.';

const SHOTS = {
  'deccan-night-charminar':
    'The Charminar monument in Hyderabad at night: a grand square Indo-Islamic monument ' +
    'with four tall minarets and four identical open archways, one on each of its four ' +
    'sides, standing completely free and alone in the middle of a wide open clean paved ' +
    'plaza. It is fully open and unobstructed on all four sides, a standalone freestanding ' +
    'structure with no walls, no fences and no buildings attached to it or crowding it. ' +
    'The monument is floodlit in warm golden light. A few traditional Mughal or Indo-Islamic ' +
    'style ornate lamp posts with warm glowing lanterns are spaced around the empty plaza ' +
    '(NOT Victorian, NOT European colonial, NOT British wrought-iron lamps). Faint stars in ' +
    'a deep indigo sky, a distant softly-lit domed mosque far on the horizon. The ground is ' +
    'dry clean flat stone paving, with no water, no puddles, no reflective wet surface, no ' +
    'garbage, no vendors, no stalls, no clutter, no people. ' + STYLE,
  'deccan-night-golkonda':
    'Golkonda Fort in Hyderabad at night: ancient ramparts and gateways climbing a ' +
    'rocky hill, amber floodlights raking across the stone walls, star-filled indigo ' +
    'sky, soft mist in the valley below. ' + STYLE,
  'deccan-night-qutub-tombs':
    'The Qutub Shahi Tombs in Hyderabad at night: domed sandstone mausoleums with ' +
    'arched galleries beneath a low glowing moon, a still reflecting pool, a faint ' +
    'jade-green garden tint, serene and silent. ' + STYLE,
  'deccan-night-skyline':
    'Modern Hyderabad skyline at night with a clean realistic cable-stayed bridge over ' +
    'a calm urban lake, inspired by the Durgam Cheruvu bridge: a single tall central ' +
    'pylon with a neat symmetric fan of steel cables in correct structural proportion, ' +
    'the bridge deck lit with warm lights, HITEC City glass office towers glowing on the ' +
    'far shore, mirror-still warm and cool reflections on the dark water, deep indigo ' +
    'starlit sky. Structurally accurate architecture, correct perspective, straight ' +
    'clean lines, absolutely no distorted or warped or melting structures. ' + STYLE,
  'deccan-night-irani-cafe':
    'A quiet vintage Irani cafe interior in Hyderabad at night, warm and cozy, empty ' +
    'with no people. On a marble-top table in the foreground stands a glass of authentic ' +
    'Irani chai: rich milky caramel-brown tea in a small clear glass tumbler resting on a ' +
    'saucer, with a delicate creamy tan froth on top. Beside it on a small plate sits one ' +
    'authentic Osmania biscuit: a thick round pale-golden crumbly shortbread-style biscuit ' +
    'with softly fluted scalloped edges and a plain lightly-cracked buttery top. It is ' +
    'NOT a thin flat Marie biscuit, has no printed pattern and no pin holes. Warm pendant ' +
    'lamp glow, old bentwood chairs, an ornate mirror on the wall, a window to the night. ' + STYLE,
  'deccan-night-chowmahalla':
    'Chowmahalla Palace courtyard in Hyderabad at night: an ornate arched facade and ' +
    'a central fountain lit in warm golden light, empty and regal, deep indigo sky. ' + STYLE,
  'deccan-night-biryani':
    'An authentic Hyderabadi feast still life at night on a dark polished wooden table, ' +
    'warm golden lamplight, cozy and inviting, empty with no people. A traditional copper ' +
    'handi and a plate of fragrant Hyderabadi dum biryani: long fluffy basmati rice with ' +
    'saffron and turmeric streaks, tender pieces of meat, fried onions and fresh mint. ' +
    'Beside it a platter of grilled seekh and boti kebabs with a wedge of lemon and rings ' +
    'of raw onion, and a small bowl of raita. Soft steam rising, rich warm tones, deep ' +
    'shadows, elegant and appetizing. ' + STYLE,
  'deccan-night-buddha':
    'The giant monolithic Buddha statue standing on Gibraltar Rock island in the middle ' +
    'of Hussain Sagar lake in Hyderabad at night: the stone Buddha softly floodlit in ' +
    'warm golden light, a glowing reflection on the calm dark water, distant city lights ' +
    'twinkling on the far shore, deep indigo starlit sky. ' + STYLE,
};

function toJpeg(file) {
  if (!MAGICK) return;
  try {
    execSync(`${MAGICK} ${JSON.stringify(file)} -quality 90 jpg:${JSON.stringify(file + '.tmp')}`);
    execSync(`mv ${JSON.stringify(file + '.tmp')} ${JSON.stringify(file)}`);
  } catch (e) {
    console.error(`    (could not convert to JPEG: ${e.message})`);
  }
}

async function generate(name) {
  const prompt = SHOTS[name];
  if (!prompt) { console.error(`Unknown shot: ${name}`); return false; }

  const body = { model: MODEL, prompt, n: 1 };
  if (MODEL.startsWith('openai/')) {
    body.size = SIZE;
    body.output_format = 'jpeg';
  } else if (MODEL.startsWith('bfl/')) {
    body.providerOptions = { blackForestLabs: { outputFormat: 'jpeg', aspectRatio: '16:9' } };
  }

  process.stdout.write(`  ${name} ... `);
  const res = await fetch(`${BASE}/images/generations`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    console.log('FAILED');
    console.error(`    ${res.status} ${res.statusText}\n    ${(await res.text()).slice(0, 500)}`);
    return false;
  }
  const json = await res.json();
  const b64 = json?.data?.[0]?.b64_json;
  if (!b64) { console.log('no image in response'); console.error(JSON.stringify(json).slice(0, 400)); return false; }
  const file = join(OUT, `${name}.jpg`);
  writeFileSync(file, Buffer.from(b64, 'base64'));
  toJpeg(file);
  console.log(`ok -> ${file}`);
  return true;
}

const arg = process.argv[2] || 'all';
const names = arg === 'all' ? Object.keys(SHOTS) : [arg];
console.log(`Model: ${MODEL}  Size/AR: ${MODEL.startsWith('openai/') ? SIZE : '16:9'}`);
let ok = 0;
for (const n of names) { if (await generate(n)) ok++; }
console.log(`Done: ${ok}/${names.length} generated.`);
process.exit(ok === names.length ? 0 : 1);
