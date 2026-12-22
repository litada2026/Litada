/**
 * Generates the intro video's Vietnamese voiceover offline with VieNeu-TTS
 * (https://github.com/pnnbao97/VieNeu-TTS), one MP3 per scene, and records
 * each clip's length for the player. No account or API key needed.
 *
 * Voice: preset "Thùy Dung" (female, Southern accent). VieNeu-TTS v3 Turbo and
 * its preset voices are Apache-2.0; the model card states the preset voices
 * may be used in commercial content and that their speakers consented.
 *
 * Needs a Python with: pip install vieneu "tokenizers<1.0"
 *
 * Run:
 *   VIENEU_PYTHON=path/to/venv/Scripts/python.exe \
 *     npx tsx --tsconfig tsconfig.json scripts/generate-voiceover-vieneu.ts
 *
 * Optional: VIENEU_VOICE (default "Thùy Dung").
 * Writes public/video/intro/scene-<id>.mp3 and data/intro-video-audio.json.
 * Needs ffmpeg and ffprobe on PATH.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { introScenes } from "../data/intro-video";

const root = process.cwd();
const python = process.env.VIENEU_PYTHON;
const voiceName = process.env.VIENEU_VOICE ?? "Thùy Dung";

if (!python) {
  console.error("Set VIENEU_PYTHON to a Python that has vieneu installed");
  process.exit(1);
}

const durationMs = (file: string) =>
  Math.round(
    Number(
      execFileSync("ffprobe", [
        "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file,
      ]).toString().trim(),
    ) * 1000,
  );

const outDir = join(root, "public", "video", "intro");
mkdirSync(outDir, { recursive: true });
const tmp = join(tmpdir(), "litada-vieneu");
mkdirSync(tmp, { recursive: true });

// One Python run for every scene, so the model loads once.
execFileSync(python, ["-I", join(root, "scripts", "vieneu_tts.py")], {
  input: JSON.stringify({
    voice: voiceName,
    out_dir: tmp,
    items: introScenes.map((scene) => ({ id: scene.id, text: scene.spoken ?? scene.narration })),
  }),
  stdio: ["pipe", "inherit", "inherit"],
});

const durationsMs: number[] = [];
for (const scene of introScenes) {
  const mp3 = join(outDir, `scene-${scene.id}.mp3`);
  // Even loudness across clips, a short fade-in, mono 96 kbps.
  execFileSync("ffmpeg", [
    "-y", "-v", "error", "-i", join(tmp, `${scene.id}.wav`),
    "-af", "loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=in:d=0.03",
    "-ar", "24000", "-ac", "1", "-b:a", "96k", mp3,
  ]);
  const ms = durationMs(mp3);
  durationsMs.push(ms);
  console.log(`${scene.id}: ${(ms / 1000).toFixed(1)}s`);
}
rmSync(tmp, { recursive: true, force: true });

const voice = `vieneu:${voiceName}`;
writeFileSync(
  join(root, "data", "intro-video-audio.json"),
  JSON.stringify({ voice, durationsMs }, null, 2) + "\n",
);
console.log(`Total ${(durationsMs.reduce((a, b) => a + b, 0) / 1000).toFixed(1)}s with ${voice}`);
