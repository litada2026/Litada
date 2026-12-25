/**
 * Generates the English voiceover of the intro video offline with Kokoro
 * (kokoro-onnx), one MP3 per scene, and records each clip's length for the
 * player. No account or API key needed. Kokoro and its voices are Apache-2.0.
 *
 * The text is the English captions in dictionaries/en.ts (video.captions):
 * after editing them, run this again so voice and captions match.
 *
 * Setup (once):
 *   python -m venv kokoro-venv && kokoro-venv/Scripts/pip install kokoro-onnx soundfile
 *   Download kokoro-v1.0.onnx and voices-v1.0.bin from
 *   https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
 *
 * Run:
 *   KOKORO_PYTHON=path/to/kokoro-venv/Scripts/python.exe KOKORO_DIR=folder/with/model \
 *     npx tsx --tsconfig tsconfig.json scripts/generate-voiceover-english.ts
 *
 * Optional: KOKORO_VOICE (default af_heart, a female US voice), KOKORO_SPEED (default 0.95).
 * Writes public/video/intro/en/scene-<id>.mp3 and data/intro-video-audio-en.json.
 * Needs ffmpeg and ffprobe on PATH. The Vietnamese voice is not touched.
 */
import { execFileSync } from 'node:child_process'
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { introScenes } from '../data/intro-video'
import en from '../dictionaries/en'

const root = process.cwd()
const python = process.env.KOKORO_PYTHON
const modelDir = process.env.KOKORO_DIR
const voice = process.env.KOKORO_VOICE ?? 'af_heart'
const speed = process.env.KOKORO_SPEED ?? '0.95'

if (!python || !modelDir) {
  console.error('Set KOKORO_PYTHON and KOKORO_DIR')
  process.exit(1)
}

const captions = en.video.captions
if (captions.length !== introScenes.length) {
  console.error(`dictionaries/en.ts has ${captions.length} captions for ${introScenes.length} scenes`)
  process.exit(1)
}

/**
 * What the voice reads: the caption, with names respelled so the English voice
 * says them the Vietnamese way. Captions on screen keep the real spelling.
 */
const spoken = (text: string) =>
  text.replace(/LITADA/g, 'Lee-tah-dah').replace(/Ho Chi Minh/g, 'Ho Chee Minh')

const durationMs = (file: string) =>
  Math.round(
    Number(
      execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', file])
        .toString()
        .trim()
    ) * 1000
  )

const outDir = join(root, 'public', 'video', 'intro', 'en')
mkdirSync(outDir, { recursive: true })
const tmp = join(tmpdir(), 'litada-kokoro')
mkdirSync(tmp, { recursive: true })

const durationsMs: number[] = []
introScenes.forEach((scene, i) => {
  const wav = join(tmp, `${scene.id}.wav`)
  execFileSync(
    python,
    [
      join(root, 'scripts', 'kokoro_tts.py'),
      join(modelDir, 'kokoro-v1.0.onnx'),
      join(modelDir, 'voices-v1.0.bin'),
      voice,
      speed,
      wav
    ],
    { input: spoken(captions[i].narration), stdio: ['pipe', 'ignore', 'inherit'] }
  )
  const mp3 = join(outDir, `scene-${scene.id}.mp3`)
  // Same treatment as the Vietnamese clips: even loudness, short fade-in, mono 96 kbps.
  execFileSync('ffmpeg', [
    '-y', '-v', 'error', '-i', wav,
    '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=in:d=0.03',
    '-ar', '24000', '-ac', '1', '-b:a', '96k', mp3
  ])
  const ms = durationMs(mp3)
  durationsMs.push(ms)
  console.log(`${scene.id}: ${(ms / 1000).toFixed(1)}s`)
})
rmSync(tmp, { recursive: true, force: true })

writeFileSync(
  join(root, 'data', 'intro-video-audio-en.json'),
  JSON.stringify({ voice: `kokoro:${voice}`, durationsMs }, null, 2) + '\n'
)
console.log(`Total ${(durationsMs.reduce((a, b) => a + b, 0) / 1000).toFixed(1)}s with kokoro:${voice}`)
