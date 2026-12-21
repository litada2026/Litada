/**
 * Synthesises the intro video's background music: a calm ambient loop
 * (pad chords, soft bass and a light arpeggio with echo and reverb).
 * Everything is generated here, so there are no licensing questions.
 *
 *   node scripts/generate-music.mjs
 *
 * Writes public/video/intro/music.mp3 (needs ffmpeg on PATH).
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const RATE = 44100;
const BPM = 80;
const BEAT = 60 / BPM;
const BAR = BEAT * 4; // one chord per bar

// D major colour: Dmaj9, Bm9, Gmaj7, A6sus, twice → 8 bars per loop
const midi = (n) => 440 * 2 ** ((n - 69) / 12);
const chords = [
  { root: 38, tones: [62, 66, 69, 73, 76] }, // Dmaj9
  { root: 35, tones: [59, 62, 66, 69, 73] }, // Bm9
  { root: 31, tones: [59, 62, 66, 67, 71] }, // Gmaj7
  { root: 33, tones: [57, 62, 64, 66, 69] }, // A6sus
];
const progression = [...chords, ...chords];
const LOOP = progression.length * BAR;

// Render three loops and keep the middle one, so reverb and echo tails wrap around.
const total = Math.ceil(LOOP * 3 * RATE);
const pad = new Float32Array(total);
const bass = new Float32Array(total);
const arp = new Float32Array(total);

const env = (t, len, attack, release) => {
  if (t < 0 || t > len + release) return 0;
  if (t < attack) return t / attack;
  if (t <= len) return 1;
  return 1 - (t - len) / release;
};

for (let loop = 0; loop < 3; loop++) {
  progression.forEach((chord, i) => {
    const start = (loop * progression.length + i) * BAR;
    const len = BAR;

    // Pad: soft additive tones, slow attack, long release overlapping the next chord
    for (const note of chord.tones) {
      const f = midi(note);
      const detune = 1.0035;
      const s0 = Math.floor(start * RATE);
      const n = Math.floor((len + 1.6) * RATE);
      for (let k = 0; k < n && s0 + k < total; k++) {
        const t = k / RATE;
        const e = env(t, len, 1.2, 1.6);
        const ph = 2 * Math.PI * f * (start + t);
        const v =
          Math.sin(ph) * 0.6 +
          Math.sin(ph * detune) * 0.4 +
          Math.sin(ph * 2) * 0.12 +
          Math.sin(ph * 3) * 0.04;
        const tremolo = 0.85 + 0.15 * Math.sin(2 * Math.PI * 0.25 * (start + t));
        pad[s0 + k] += v * e * tremolo * 0.045;
      }
    }

    // Bass: root note on beats 1 and 3
    for (const beat of [0, 2]) {
      const f = midi(chord.root);
      const s0 = Math.floor((start + beat * BEAT) * RATE);
      const n = Math.floor(BEAT * 2 * RATE);
      for (let k = 0; k < n && s0 + k < total; k++) {
        const t = k / RATE;
        const e = Math.min(t / 0.02, 1) * Math.exp(-t * 1.6);
        bass[s0 + k] += Math.sin(2 * Math.PI * f * t) * e * 0.16;
      }
    }

    // Arpeggio: eighth notes walking up and down the chord, an octave up
    const pattern = [0, 2, 1, 3, 2, 4, 3, 1];
    pattern.forEach((idx, step) => {
      const f = midi(chord.tones[idx] + 12);
      const s0 = Math.floor((start + (step * BEAT) / 2) * RATE);
      const n = Math.floor(1.2 * RATE);
      for (let k = 0; k < n && s0 + k < total; k++) {
        const t = k / RATE;
        const e = Math.min(t / 0.004, 1) * Math.exp(-t * 5);
        const ph = 2 * Math.PI * f * t;
        arp[s0 + k] += (Math.sin(ph) + 0.25 * Math.sin(ph * 2)) * e * 0.05;
      }
    });
  });
}

// Echo on the arpeggio: dotted-eighth delay with feedback
const delay = Math.floor(BEAT * 0.75 * RATE);
for (let k = delay; k < total; k++) arp[k] += arp[k - delay] * 0.38;

// Simple Schroeder reverb on the mix
const dry = new Float32Array(total);
for (let k = 0; k < total; k++) dry[k] = pad[k] + bass[k] + arp[k];

const comb = (input, ms, feedback) => {
  const d = Math.floor((ms / 1000) * RATE);
  const out = new Float32Array(input.length);
  for (let k = 0; k < input.length; k++) out[k] = input[k] + (k >= d ? out[k - d] * feedback : 0);
  return out;
};
const allpass = (input, ms, g) => {
  const d = Math.floor((ms / 1000) * RATE);
  const out = new Float32Array(input.length);
  for (let k = 0; k < input.length; k++) {
    const xd = k >= d ? input[k - d] : 0;
    const yd = k >= d ? out[k - d] : 0;
    out[k] = -g * input[k] + xd + g * yd;
  }
  return out;
};
const combs = [29.7, 37.1, 41.1, 43.7].map((ms) => comb(dry, ms, 0.82));
let wet = new Float32Array(total);
for (const c of combs) for (let k = 0; k < total; k++) wet[k] += c[k] / combs.length;
wet = allpass(allpass(wet, 5, 0.7), 1.7, 0.7);

// Take the middle loop, gently low-pass, and normalise
const from = Math.floor(LOOP * RATE);
const len = Math.floor(LOOP * RATE);
const mix = new Float32Array(len);
let lp = 0;
let peak = 0;
for (let k = 0; k < len; k++) {
  const v = dry[from + k] * 0.75 + wet[from + k] * 0.35;
  lp += (v - lp) * 0.35;
  mix[k] = lp;
  peak = Math.max(peak, Math.abs(lp));
}
const gain = 0.6 / peak;

// 16-bit mono WAV
const pcm = Buffer.alloc(len * 2);
for (let k = 0; k < len; k++) {
  pcm.writeInt16LE(Math.max(-1, Math.min(1, mix[k] * gain)) * 32767, k * 2);
}
const header = Buffer.alloc(44);
header.write("RIFF", 0);
header.writeUInt32LE(36 + pcm.length, 4);
header.write("WAVE", 8);
header.write("fmt ", 12);
header.writeUInt32LE(16, 16);
header.writeUInt16LE(1, 20);
header.writeUInt16LE(1, 22);
header.writeUInt32LE(RATE, 24);
header.writeUInt32LE(RATE * 2, 28);
header.writeUInt16LE(2, 32);
header.writeUInt16LE(16, 34);
header.write("data", 36);
header.writeUInt32LE(pcm.length, 40);

const wav = join(tmpdir(), `litada-music-${process.pid}.wav`);
writeFileSync(wav, Buffer.concat([header, pcm]));

const outDir = join(process.cwd(), "public", "video", "intro");
mkdirSync(outDir, { recursive: true });
const out = join(outDir, "music.mp3");
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", wav, "-b:a", "96k", out]);
rmSync(wav);
console.log(`music.mp3: ${LOOP.toFixed(1)}s loop → ${out}`);
