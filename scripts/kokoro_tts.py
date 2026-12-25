"""
Reads one line of English text on stdin and writes it as a WAV file with
Kokoro (https://github.com/thewh1teagle/kokoro-onnx). Called once per scene by
scripts/generate-voiceover-english.ts.

Usage: python kokoro_tts.py <model.onnx> <voices.bin> <voice> <speed> <out.wav>
"""
import sys

import soundfile as sf
from kokoro_onnx import Kokoro


def main() -> None:
    model, voices, voice, speed, out = sys.argv[1:6]
    text = sys.stdin.read().strip()
    kokoro = Kokoro(model, voices)
    samples, sample_rate = kokoro.create(text, voice=voice, speed=float(speed), lang="en-us")
    sf.write(out, samples, sample_rate)


if __name__ == "__main__":
    main()
