#!/usr/bin/env python3
"""Word-level timestamps for vo.wav via faster-whisper -> words.json.
Optional refinement on top of the exact sentence timings in sentences.json."""
import os, json, sys
HERE = os.path.dirname(os.path.abspath(__file__))
from faster_whisper import WhisperModel

import numpy as np, soundfile as sf
# Decode audio ourselves (avoid PyAV version mismatch in faster-whisper).
a, sr = sf.read(os.path.join(HERE, "vo.wav"), dtype="float32")
if a.ndim > 1:
    a = a.mean(axis=1)
if sr != 16000:
    n = int(round(len(a) * 16000 / sr))
    a = np.interp(np.linspace(0, len(a), n, endpoint=False), np.arange(len(a)), a).astype("float32")

model = WhisperModel("base.en", device="cpu", compute_type="int8")
segments, info = model.transcribe(
    a, word_timestamps=True, vad_filter=False, beam_size=1,
)
words = []
for seg in segments:
    for w in (seg.words or []):
        words.append({"w": w.word.strip(), "start": round(w.start, 3), "end": round(w.end, 3)})
json.dump({"words": words}, open(os.path.join(HERE, "words.json"), "w"), indent=0)
print("DONE words=", len(words))
