"""Synthesizes several texts with one VieNeu-TTS preset voice.

Reads JSON from stdin: {"voice": "...", "out_dir": "...", "items": [{"id": "...", "text": "..."}]}
and writes <out_dir>/<id>.wav for each item. Called by generate-voiceover-vieneu.ts.

Needs: pip install vieneu "tokenizers<1.0"  (tokenizers 1.0 dropped Tokenizer.encode,
which vieneu 3.9 still calls).
"""

import json
import os
import sys

sys.stdout.reconfigure(encoding="utf-8")
sys.stdin.reconfigure(encoding="utf-8")

from vieneu import Vieneu  # noqa: E402

job = json.load(sys.stdin)
tts = Vieneu()
for item in job["items"]:
    audio = tts.infer(item["text"], voice=job["voice"])
    tts.save(audio, os.path.join(job["out_dir"], f"{item['id']}.wav"))
    print(f"synthesized {item['id']}", flush=True)
