/**
 * Generates the intro video's Vietnamese voiceover offline with Piper
 * (https://github.com/rhasspy/piper), one MP3 per scene, and records each
 * clip's length for the player. No account or API key needed.
 *
 * Voice: vi_VN-vais1000-medium, trained on the VAIS-1000 corpus,
 * licensed CC BY 4.0 (credit given on the page under the video).
 *
 * Needs Piper 1.5 or newer (pip install piper-tts); the 2023 standalone
 * piper.exe cannot read this voice.
 *
 * Run:
 *   PIPER_EXE=path/to/venv/Scripts/piper.exe PIPER_MODEL=path/to/vi_VN-vais1000-medium.onnx \
 *     npx tsx --tsconfig tsconfig.json scripts/generate-voiceover-piper.ts
 *
 * Writes public/video/intro/scene-<id>.mp3 and data/intro-video-audio.json.
 * Needs ffmpeg and ffprobe on PATH.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { introScenes } from "../data/intro-video";

const root = process.cwd();
const piper = process.env.PIPER_EXE;
const model = process.env.PIPER_MODEL;
/** Above 1 is slower; Piper's default pace is a little quick for narration. */
const lengthScale = process.env.PIPER_LENGTH_SCALE ?? "1.18";

if (!piper || !model) {
  console.error("Set PIPER_EXE and PIPER_MODEL");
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
const tmp = join(tmpdir(), "litada-piper");
mkdirSync(tmp, { recursive: true });

const durationsMs: number[] = [];
for (const scene of introScenes) {
  const wav = join(tmp, `${scene.id}.wav`);
  execFileSync(
    piper,
    ["-m", model, "-f", wav, "--length-scale", lengthScale, "--sentence-silence", "0.35"],
    {
      input: scene.spoken ?? scene.narration,
      stdio: ["pipe", "ignore", "inherit"],
      env: { ...process.env, PYTHONIOENCODING: "utf-8", PYTHONUTF8: "1" },
    },
  );
  const mp3 = join(outDir, `scene-${scene.id}.mp3`);
  // Even loudness across clips, a short fade-in, mono 96 kbps.
  execFileSync("ffmpeg", [
    "-y", "-v", "error", "-i", wav,
    "-af", "loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=in:d=0.03",
    "-ar", "24000", "-ac", "1", "-b:a", "96k", mp3,
  ]);
  const ms = durationMs(mp3);
  durationsMs.push(ms);
  console.log(`${scene.id}: ${(ms / 1000).toFixed(1)}s`);
}
rmSync(tmp, { recursive: true, force: true });

const voice = "piper:vi_VN-vais1000-medium";
writeFileSync(
  join(root, "data", "intro-video-audio.json"),
  JSON.stringify({ voice, durationsMs }, null, 2) + "\n",
);
console.log(`Total ${(durationsMs.reduce((a, b) => a + b, 0) / 1000).toFixed(1)}s with ${voice}`);
