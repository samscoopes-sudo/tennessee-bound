import json, re

words = json.load(open("words.json"))
def norm(s): return re.sub(r"[^a-z0-9]", "", s.lower())
W = [(norm(x["word"]), x["start"], x["end"]) for x in words]
toks = [t[0] for t in W]

def find(anchor, start_idx=0):
    a = [norm(x) for x in anchor.split() if norm(x)]
    n = len(a)
    for i in range(start_idx, len(toks) - n + 1):
        if toks[i:i+n] == a:
            return i
    raise SystemExit(f"NOT FOUND: {anchor!r} from {start_idx}")

# (beat id, engine, anchor phrase that STARTS the beat)
BEATS = [
    ("b01_cnbc50",        "MapUSA",       "A few months ago"),
    ("b02_headlines",     "Beat2",        "That headline traveled fast"),
    ("b03_analogy",       "Beat3",        "Here's why I'm bringing"),
    ("b04_95counties",    "MapTN",        "Tennessee has ninety five counties"),
    ("b05_nottaxes",      "IconRow",      "Today we're going to talk"),
    ("b06_celina",        "Locator",      "Let me tell you about a place"),
    ("b07_chamber",       "Scenery",      "The local chamber of commerce"),
    ("b08_closed",        "Stamp",        "Then the hospital closed"),
    ("b09_drivetime",     "DriveTime",    "Celina had a twenty five bed"),
    ("b10_seattlequote",  "Quote",        "One of the women who'd moved"),
    ("b11_17closures",    "Timeline",     "And Celina is not unique"),
    ("b12_txvstn",        "BarsVs",       "That's the second highest number"),
    ("b13_21counties",    "MapCount",     "As of the most recent data"),
    ("b14_emergency",     "AmbClock",     "If you live in one of those counties"),
    ("b15_meigs",         "Timer",        "There was a case in Meigs"),
    ("b16_overlap",       "Overlap",      "Now here's why this matters"),
    ("b17_causechain",    "CauseChain",   "Low reimbursement rates"),
    ("b18_risk",          "RiskBars",     "A twenty twenty six report found"),
    ("b19_200k",          "StatSlam",     "And it goes deeper than hospitals"),
    ("b20_lifeexp",       "RankBar",      "Tennessee's overall state life expectancy"),
    ("b21_vs",            "HeadToHead",   "Williamson County, which is south"),
    ("b22_access",        "AccessInfo",   "And the driver of that gap"),
    ("b23_checklist",     "Checklist",    "So what do you actually do"),
    ("b24_ledger",        "ProductCard",  "This is exactly the kind of problem"),
    ("b25_fair",          "SceneryWarm",  "Let me bring this back to the big"),
    ("b26_95places",      "Shimmer",      "But the key phrase is the right part"),
    ("b27_twocounty",     "SplitScreen",  "Both of those counties exist"),
    ("b28_averaged",      "Recap",        "That CNBC ranking that called"),
    ("b29_cta",           "CTA",          "If this video showed you"),
]

FPS = 30
idx = []
cur = 0
for bid, eng, anc in BEATS:
    i = find(anc, cur)
    idx.append(i); cur = i + 1

out = []
for k, (bid, eng, anc) in enumerate(BEATS):
    i = idx[k]
    start = W[i][1]
    end = W[idx[k+1]][1] if k+1 < len(BEATS) else W[-1][2] + 0.6
    out.append({
        "id": bid, "engine": eng,
        "start": round(start, 2), "end": round(end, 2),
        "dur": round(end - start, 2),
        "startF": round(start * FPS), "durF": max(1, round((end - start) * FPS)),
        "anchor": anc,
    })

json.dump(out, open("beats.json", "w"), indent=1)
print(f"{'id':16} {'eng':12} {'start':>7} {'dur':>6} {'frames':>7}")
for b in out:
    print(f"{b['id']:16} {b['engine']:12} {b['start']:7.1f} {b['dur']:6.1f} {b['durF']:7}")
print(f"\nTOTAL {out[-1]['end']:.1f}s = {out[-1]['end']/60:.2f} min  ({sum(b['durF'] for b in out)} frames)")
