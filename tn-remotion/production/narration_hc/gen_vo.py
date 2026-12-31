#!/usr/bin/env python3
"""Generate the Tennessee Bound voiceover with Kokoro (am_michael, speed 0.9),
tight gaps (no long/awkward pauses), and a sentences.json with exact timings.

Outputs (in production/narration_hc/):
  vo.wav         24kHz mono master voiceover
  sentences.json [{idx, section, text, start, end}]  (seconds, exact by construction)
"""
import os, re, json, sys
import numpy as np
import soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = os.path.join(HERE, "..", "..", "..", "production", "scripts", "tn-affordable-housing.md")
MODELS = "/home/user/models"
OUT_WAV = os.path.join(HERE, "vo.wav")
OUT_JSON = os.path.join(HERE, "sentences.json")

VOICE = "am_michael"
SPEED = 1.0
SR = 24000
GAP_SENT = 0.12      # seconds between sentences
GAP_PARA = 0.30      # seconds between paragraphs
GAP_SECTION = 0.45   # seconds between the 10 town sections
TRIM_DB = 0.012      # amplitude threshold (fraction of max) for silence trim

# espeak wiring
import espeakng_loader
from phonemizer.backend.espeak.wrapper import EspeakWrapper
EspeakWrapper.set_library(espeakng_loader.get_library_path())
EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
from kokoro_onnx import Kokoro


def parse_script(path):
    """Return list of (section_label, paragraph_text)."""
    lines = open(path, encoding="utf-8").read().splitlines()
    section = "intro"
    paras = []
    buf = []

    def flush():
        if buf:
            txt = " ".join(x.strip() for x in buf if x.strip())
            if txt:
                paras.append((section, txt))
        buf.clear()

    for ln in lines:
        s = ln.strip()
        if s.startswith("# "):            # doc title
            continue
        if s.lower().startswith("brand:"): # brand line
            continue
        if s.startswith("## "):            # section header -> NOT narrated
            flush()
            section = re.sub(r"^##\s*", "", s)
            continue
        if s == "":
            flush()
            continue
        buf.append(s)
    flush()
    return paras


def split_sentences(text):
    # Split on sentence-final punctuation followed by whitespace.
    parts = re.split(r"(?<=[.!?])\s+", text.strip())
    return [p.strip() for p in parts if p.strip()]


def trim_silence(a, sr, thresh=TRIM_DB, pad=0.02):
    if a.size == 0:
        return a
    amax = np.max(np.abs(a)) or 1.0
    mask = np.abs(a) > (thresh * amax)
    if not mask.any():
        return a
    i0 = max(0, np.argmax(mask) - int(pad * sr))
    i1 = min(len(a), len(a) - np.argmax(mask[::-1]) + int(pad * sr))
    return a[i0:i1]


def main():
    k = Kokoro(os.path.join(MODELS, "kokoro-v1.0.onnx"),
               os.path.join(MODELS, "voices-v1.0.bin"))
    paras = parse_script(SCRIPT)
    print(f"parsed {len(paras)} paragraphs", file=sys.stderr)

    audio = []
    sentences = []
    cur = 0.0
    prev_section = None
    idx = 0

    def add_gap(sec):
        nonlocal cur
        n = int(sec * SR)
        if n > 0:
            audio.append(np.zeros(n, dtype=np.float32))
            cur += n / SR

    for pi, (section, para) in enumerate(paras):
        if prev_section is not None:
            add_gap(GAP_SECTION if section != prev_section else GAP_PARA)
        prev_section = section
        for si, sent in enumerate(split_sentences(para)):
            if si > 0:
                add_gap(GAP_SENT)
            samples, sr = k.create(sent, voice=VOICE, speed=SPEED, lang="en-us")
            samples = np.asarray(samples, dtype=np.float32)
            samples = trim_silence(samples, sr)
            start = cur
            audio.append(samples)
            cur += len(samples) / SR
            sentences.append({
                "idx": idx, "section": section, "text": sent,
                "start": round(start, 3), "end": round(cur, 3),
            })
            idx += 1
        print(f"para {pi+1}/{len(paras)} [{section}] -> {cur:.1f}s", file=sys.stderr)

    master = np.concatenate(audio) if audio else np.zeros(1, dtype=np.float32)
    # gentle peak normalize
    peak = np.max(np.abs(master)) or 1.0
    master = (master / peak) * 0.97
    sf.write(OUT_WAV, master, SR)
    json.dump({"sr": SR, "duration": round(len(master)/SR, 3),
               "voice": VOICE, "speed": SPEED, "sentences": sentences},
              open(OUT_JSON, "w"), indent=1)
    wc = sum(len(s["text"].split()) for s in sentences)
    print(f"DONE wav={OUT_WAV} dur={len(master)/SR:.1f}s sentences={len(sentences)} "
          f"words={wc} wpm={wc/(len(master)/SR)*60:.0f}")


if __name__ == "__main__":
    main()
