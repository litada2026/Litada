/**
 * Generates the intro video's Vietnamese voiceover with Azure AI Speech,
 * one MP3 per scene, and records each clip's length for the player.
 *
 * Put the key in .env.local (git ignores it), never in code:
 *   AZURE_SPEECH_KEY=...
 *   AZURE_SPEECH_REGION=southeastasia
 *   AZURE_SPEECH_VOICE=vi-VN-HoaiMyNeural   (optional; or vi-VN-NamMinhNeural)
 *
 * Run:
 *   npx tsx --tsconfig tsconfig.json scripts/generate-voiceover.ts
 *
 * Writes public/video/intro/scene-<id>.mp3 and data/intro-video-audio.json.
 * Needs ffprobe on PATH to measure each clip.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { introScenes } from "../data/intro-video";

const root = process.cwd();

function readEnvLocal() {
  const file = join(root, ".env.local");
  if (!existsSync(file)) return {};
  const env: Record<string, string> = {};
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return env;
}

const env = { ...readEnvLocal(), ...process.env };
const key = env.AZURE_SPEECH_KEY;
const region = env.AZURE_SPEECH_REGION;
const voice = env.AZURE_SPEECH_VOICE || "vi-VN-HoaiMyNeural";

if (!key || !region) {
  console.error("Missing AZURE_SPEECH_KEY or AZURE_SPEECH_REGION in .env.local");
  process.exit(1);
}

const escapeXml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function synthesize(text: string): Promise<Buffer> {
  const ssml =
    `<speak version="1.0" xml:lang="vi-VN">` +
    `<voice name="${voice}"><prosody rate="-4%">${escapeXml(text)}</prosody></voice>` +
    `</speak>`;
  const res = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: "POST",
    headers: {
      "Ocp-Apim-Subscription-Key": key!,
      "Content-Type": "application/ssml+xml",
      "X-Microsoft-OutputFormat": "audio-24khz-96kbitrate-mono-mp3",
      "User-Agent": "litada-site-voiceover",
    },
    body: ssml,
  });
  if (!res.ok) {
    throw new Error(`Azure Speech ${res.status}: ${await res.text()}`);
  }
  return Buffer.from(await res.arrayBuffer());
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

const durationsMs: number[] = [];
for (const scene of introScenes) {
  const audio = await synthesize(scene.spoken ?? scene.narration);
  const file = join(outDir, `scene-${scene.id}.mp3`);
  writeFileSync(file, audio);
  const ms = durationMs(file);
  durationsMs.push(ms);
  console.log(`${scene.id}: ${(ms / 1000).toFixed(1)}s`);
}

writeFileSync(
  join(root, "data", "intro-video-audio.json"),
  JSON.stringify({ voice, durationsMs }, null, 2) + "\n",
);
console.log(`Total ${(durationsMs.reduce((a, b) => a + b, 0) / 1000).toFixed(1)}s with ${voice}`);
