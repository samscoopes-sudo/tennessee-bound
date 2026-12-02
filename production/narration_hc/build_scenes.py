import json, re
W = json.load(open("words.json"))
def norm(s): return re.sub(r"[^a-z0-9]", "", s.lower())
TOK = [norm(x["word"]) for x in W]
FPS = 30

def find(anchor, start):
    a = [norm(x) for x in anchor.split() if norm(x)]
    n = len(a)
    for i in range(start, len(TOK) - n + 1):
        if TOK[i:i+n] == a:
            return i
    return -1

def find_in(phrase, lo, hi):
    a = [norm(x) for x in phrase.split() if norm(x)]
    n = len(a)
    for i in range(lo, min(hi, len(TOK)) - n + 1):
        if TOK[i:i+n] == a:
            return W[i]["start"]
    return None

# Scene = (anchor_phrase, type, props). props may include "hi" (phrase spoken in-scene to time the highlight).
SC = [
 ("A few months ago", "US", {}),
 ("Tennessee came in dead last", "PHOTO", {"src":"smokies1","kick":"CNBC · AMERICA'S TOP STATES 2026","cap":"The worst state in America to live in.","hi":"worst state"}),
 ("That headline traveled fast", "HEADLINES", {}),
 ("Most of them missed the point", "KINETIC", {"eye":"EVERYONE HAD A TAKE","l1":"Angry. Smug.","l2":"Most missed the point entirely.","hi":"missed the point"}),
 ("Here's why I'm bringing it up", "ANALOGY", {}),
 ("Tennessee has ninety five counties", "TN95", {}),
 ("Some of them are among the safest", "PHOTO", {"src":"overlook1","kick":"AMONG THE SAFEST, HEALTHIEST PLACES","cap":"Some counties are the best in the Southeast.","hi":"safest"}),
 ("Others are in serious trouble", "PHOTO", {"src":"fog1","kick":"OTHERS ARE IN SERIOUS TROUBLE","cap":"The gap between best and worst is enormous.","hi":"enormous"}),
 ("because the county you pick determines", "KINETIC", {"l1":"The county you pick","l2":"determines the retirement you get.","hi":"determines the retirement","size":84}),
 ("Today we're going to talk", "ICON", {}),
 ("It's healthcare", "KINETIC", {"eye":"THE PIECE NOBODY TALKS ABOUT","l1":"It's healthcare.","hi":"healthcare","size":110,"center":True}),
 ("what happens when you retire", "PHOTO", {"src":"house2","kick":"PERFECT ON PAPER","cap":"Cheap land. Low taxes. Gorgeous views.","hi":"cheap"}),
 ("and then you have a medical emergency", "PHOTO", {"src":"road2","cap":"Then a medical emergency.","hi":"medical emergency"}),
 ("the nearest hospital is forty five minutes", "PHOTO", {"src":"hospital1","kick":"FORTY-FIVE MINUTES AWAY","cap":"A two-lane road through the mountains.","hi":"forty five minutes"}),
 ("That's not a hypothetical", "KINETIC", {"l1":"That's not hypothetical.","l2":"It's happening right now — in dozens of counties.","hi":"dozens"}),
 ("Let me tell you about a place", "LOC", {}),
 ("Beautiful area", "PHOTO", {"src":"celina1","kick":"CELINA · CLAY COUNTY","cap":"Cumberland Plateau country.","hi":""}),
 ("The kind of scenery that stops you", "PHOTO", {"src":"bluff1","cap":"River bluffs, hardwood forest, a quiet square.","hi":"town square"}),
 ("If you pulled up Celina on a real estate", "PHOTO", {"src":"house2","kick":"A FIXED-INCOME DREAM","cap":"Sort the listings by price — it looks perfect.","hi":"dream"}),
 ("The local chamber of commerce", "PHOTO", {"src":"downtown3","kick":"THE CHAMBER OF COMMERCE","cap":"A committee built just to recruit retirees.","hi":"retirees"}),
 ("They organized weekend getaways", "PHOTO", {"src":"senior5","cap":"Weekend getaways. “Imagine yourself here.”","hi":""}),
 ("And it was working", "PHOTO", {"src":"moving1","kick":"IT WAS WORKING","cap":"People were moving in.","hi":"moving in"}),
 ("Then the hospital closed", "STAMP", {}),
 ("Celina had a twenty five bed hospital", "PHOTO", {"src":"hospital3","kick":"CUMBERLAND RIVER HOSPITAL","cap":"Twenty-five beds. An emergency room.","hi":""}),
 ("It wasn't a trauma center", "KINETIC", {"l1":"Not a trauma center.","l2":"But it was there — it could stabilize you.","hi":"it was there"}),
 ("The hospital had been struggling", "KINETIC", {"eye":"YEARS OF LOSSES","l1":"The medical center that ran it","l2":"finally shut it down.","hi":"shut it down"}),
 ("the nearest hospital was now eighteen miles", "DRIVE", {}),
 ("a thirty minute drive at minimum", "PHOTO", {"src":"road4","kick":"THIRTY MINUTES — AT MINIMUM","cap":"Through mountain roads. If the weather's clear.","hi":"mountain roads"}),
 ("you're not in the back of an ambulance", "PHOTO", {"src":"ambulance4","cap":"…and you're not in the back of an ambulance.","hi":"ambulance"}),
 ("One of the women who'd moved", "PHOTO", {"src":"senior3","kick":"A RETIREE FROM SEATTLE","cap":"She relocated here — then recruited others.","hi":""}),
 ("a reporter asked her if she'd still recommend", "QUOTE", {}),
 ("That's a person who moved to Tennessee", "PHOTO", {"src":"porch1","cap":"She watched the one thing that made it work disappear.","hi":"disappear"}),
 ("And Celina is not unique", "TIMELINE", {}),
 ("That's the second highest number", "BARSVS", {}),
 ("As of the most recent data", "COUNT", {}),
 ("If you live in one of those counties", "AMBCLOCK", {}),
 ("another thirty to forty minutes", "PHOTO", {"src":"er1","kick":"NO ER · NO BEDS","cap":"A stroke. A heart attack. A fall that breaks a hip.","hi":""}),
 ("There was a case in Meigs", "TIMER", {}),
 ("That's not a one time failure", "PHOTO", {"src":"ambulance1","kick":"NINETY-SEVEN MINUTES","cap":"That's what happens when the infrastructure isn't there.","hi":"infrastructure"}),
 ("Now here's why this matters", "OVERLAP", {}),
 ("the counties that look cheapest", "PHOTO", {"src":"forsale1","kick":"CHEAPEST ON THE SEARCH","cap":"…are often where the hospital already closed.","hi":"already closed"}),
 ("The same economic forces", "KINETIC", {"l1":"The forces that make land cheap","l2":"are the forces that close the hospital.","hi":"close the hospital"}),
 ("Low reimbursement rates", "CAUSE", {}),
 ("inability to recruit doctors", "PHOTO", {"src":"doctor4","kick":"CAN'T RECRUIT · CAN'T STAY OPEN","cap":"Empty exam rooms, county after county.","hi":""}),
 ("The affordable county and the healthcare desert", "KINETIC", {"eye":"THE TRAP","l1":"The affordable county","l2":"and the healthcare desert","l3":"are the same place.","hi":"same place"}),
 ("A twenty twenty six report found", "RISK", {}),
 ("When you add those to the ones", "PHOTO", {"src":"hospital3","kick":"ALREADY IN THE PIPELINE","cap":"Much of rural Tennessee is losing its hospital.","hi":"losing"}),
 ("And it goes deeper than hospitals", "PHOTO", {"src":"doctor1","kick":"IT GOES DEEPER THAN HOSPITALS","cap":"Tennessee can't even recruit family doctors.","hi":"family doctors"}),
 ("The state is trying to offer two hundred thousand", "STAT", {"eye":"THE INCENTIVE ON THE TABLE","val":"$200,000","unit":"JUST TO GET ONE TO SET UP SHOP","sub":"If it takes that much, the shortage isn't theoretical."}),
 ("If the state has to put that kind of money", "PHOTO", {"src":"doctor3","cap":"One family doctor. In one rural county.","hi":""}),
 ("the shortage is not theoretical", "KINETIC", {"l1":"The shortage isn't theoretical.","l2":"It's happening in the counties you're looking at.","hi":"happening"}),
 ("Tennessee's overall state life expectancy", "RANK", {}),
 ("Williamson County which is south", "PHOTO", {"src":"franklin1","kick":"WILLIAMSON COUNTY · SOUTH OF NASHVILLE","cap":"Wealthy. Suburban. Excellent medical infrastructure.","hi":""}),
 ("has a life expectancy of about eighty one", "STAT", {"eye":"WILLIAMSON COUNTY","val":"81.5","unit":"YEARS · ABOVE THE U.S. AVERAGE","color":"#2F6B4F"}),
 ("Now go to Cocke County", "PHOTO", {"src":"newport1","kick":"COCKE COUNTY · HIGH 60s","cap":"Eastern mountains. Limited access to care.","hi":""}),
 ("That's a gap of more than twelve years", "HEAD2HEAD", {}),
 ("Twelve years", "KINETIC", {"l1":"Twelve years.","l2":"Not a rounding error. A different life.","hi":"different life","center":True}),
 ("And the driver of that gap is not genetics", "ACCESS", {}),
 ("Whether your county has enough primary care", "PHOTO", {"src":"doctor2","cap":"Enough primary-care doctors? A cardiologist within reach?","hi":""}),
 ("Whether the ambulance can get to you", "PHOTO", {"src":"ambulance2","kick":"EIGHT MINUTES — OR FORTY-FIVE","cap":"The biggest predictor is access to care.","hi":"access to care"}),
 ("If you're sixty two years old", "KINETIC", {"l1":"The county you choose","l2":"can decide how many of those years you get.","hi":"how many"}),
 ("That's not drama", "KINETIC", {"l1":"That's not drama.","l2":"That's arithmetic.","hi":"arithmetic","size":92,"center":True}),
 ("So what do you actually do", "KINETIC", {"eye":"EVALUATE ANY TENNESSEE COUNTY","l1":"The check most people","l2":"never do.","hi":"never do","size":84}),
 ("First check whether the county", "CHECK", {"n":1,"title":"Does the county have a hospital at all?","src":"hospital1","source":"TN Department of Health — published list"}),
 ("They look at the house", "PHOTO", {"src":"map_app1","cap":"Most people check the house and the taxes — not this.","hi":""}),
 ("They don't pull up a list of Tennessee hospitals", "PHOTO", {"src":"hospital1","cap":"They never cross-reference the hospital list.","hi":""}),
 ("Second if the county does have a hospital", "CHECK", {"n":2,"title":"Is that hospital on the at-risk list?","src":"hospital4","source":"Center for Healthcare Quality & Payment Reform"}),
 ("you need to treat that differently", "KINETIC", {"l1":"Treat it differently","l2":"than a stable, well-funded hospital.","hi":"differently"}),
 ("A hospital that might not exist", "PHOTO", {"src":"hospital3","cap":"A hospital that may not exist in three years isn't the same bet.","hi":"isn't the same"}),
 ("Third look at drive time", "CHECK", {"n":3,"title":"Check drive time — not distance.","src":"road2","source":"Any maps app · 25–30 min is the line"}),
 ("Pull up the nearest hospital on a map", "PHOTO", {"src":"map_app1","cap":"Check the real driving time — not the distance.","hi":""}),
 ("Snow ice fog a downed tree", "PHOTO", {"src":"snow_road1","kick":"SNOW · ICE · FOG · A DOWNED TREE","cap":"Not unusual in the eastern mountains.","hi":""}),
 ("Fourth check primary care access", "CHECK", {"n":4,"title":"Check primary-care access.","src":"doctor2","source":"County Health Rankings · Univ. of Wisconsin"}),
 ("Some rural Tennessee counties have one doctor", "RATIO", {}),
 ("If you're managing a chronic condition", "PHOTO", {"src":"senior6","cap":"Diabetes, heart disease — you need a doctor who isn't 40 minutes away.","hi":""}),
 ("Fifth and this is the one", "CHECK", {"n":5,"title":"Check the ambulance service.","src":"ambulance3","source":"TACIR ambulance report · 2026"}),
 ("but there's no statewide standard", "KINETIC", {"l1":"Every county must provide ambulances.","l2":"But there's no standard for response times.","hi":"no standard"}),
 ("The quality staffing and response times", "PHOTO", {"src":"ambulance4","cap":"Two trucks over a huge rural area is a different world.","hi":""}),
 ("Tennessee published a major report", "PHOTO", {"src":"courthouse1","cap":"The data is there if you want it — TACIR, 2026.","hi":""}),
 ("If you're watching this and you've already narrowed", "KINETIC", {"eye":"LESS THAN AN AFTERNOON","l1":"Narrowed it to two or three counties?","l2":"This whole check is one afternoon.","hi":"one afternoon","size":60}),
 ("This is exactly the kind of problem", "PRODUCT", {}),
 ("The others cover population trends", "KINETIC", {"eye":"A SIX-VARIABLE SCORECARD","l1":"Healthcare is one of six.","l2":"Population · Employers · Aging-in-place · Hazards · Taxes","hi":"one of six","size":48}),
 ("It has four fully worked county examples", "PHOTO", {"src":"realestate_web1","kick":"WORKED EXAMPLES + BLANK WORKSHEET","cap":"Four counties, scored start to finish.","hi":""}),
 ("including two counties that look great on paper", "PHOTO", {"src":"house3","cap":"Two that look great — until you dig in.","hi":"look great"}),
 ("The link is in the description", "KINETIC", {"eye":"LINK IN THE DESCRIPTION","l1":"tennesseebound.it.com","hi":"tennesseebound","size":80,"center":True,"qr":True}),
 ("Let me bring this back to the big picture", "PHOTO", {"src":"smokies2","kick":"TO BE FAIR TO TENNESSEE","cap":"Some of the best retirement counties in the South.","hi":"best"}),
 ("If you land in the right part", "PHOTO", {"src":"farm1","cap":"Stable care. Reasonable taxes. Real beauty.","hi":""}),
 ("your retirement dollars will go further", "PHOTO", {"src":"downtown1","kick":"YOUR DOLLARS GO FURTHER","cap":"Further than almost any state in the country.","hi":"almost any"}),
 ("That combination of no income tax", "PHOTO", {"src":"fallcolor1","cap":"No income tax. Four real seasons. Hard to beat.","hi":"hard to beat"}),
 ("But the key phrase is the right part", "SHIMMER", {}),
 ("Tennessee is not one place", "KINETIC", {"eye":"NINETY-FIVE PLACES","l1":"Not one place.","l2":"Ninety-five places.","hi":"Ninety five","size":78}),
 ("A county where the nearest hospital is eight minutes", "PHOTO", {"src":"cabin1","cap":"Eight-minute ER, a tax freeze, a fast ambulance.","hi":""}),
 ("from a county where the hospital closed four years ago", "PHOTO", {"src":"fog1","cap":"…or a closed hospital across a mountain pass.","hi":"mountain pass"}),
 ("Both of those counties exist", "SPLIT", {}),
 ("That CNBC ranking that called Tennessee", "RECAP", {}),
 ("Your decision isn't about Tennessee", "PHOTO", {"src":"welcome1","kick":"NOT ABOUT TENNESSEE","cap":"It's about which part.","hi":"which part"}),
 ("If this video showed you something", "CTA", {"kick":"LIKE","icon":"\U0001F44D","title":"Hit like — it takes one second."}),
 ("it pushes this into the feed", "PHOTO", {"src":"town_aerial1","cap":"It pushes this into the feed of others running their numbers.","hi":""}),
 ("a like from you is what gets it", "PHOTO", {"src":"countryside1","cap":"A like is what gets it in front of them.","hi":""}),
 ("Subscribe if you haven't yet", "CTA", {"kick":"SUBSCRIBE","icon":"\U0001F514","title":"Next: the full six-variable county scorecard — free, in ~90 minutes."}),
 ("That video is linked at the end", "PHOTO", {"src":"farm2","cap":"It just takes the willingness to do the homework.","hi":""}),
 ("And if you're already deep in the research", "CTA", {"kick":"THE TOWN LEDGER","icon":"\U0001F4D8","title":"Counties on your short list? See how they really score.","sub":"tennesseebound.it.com"}),
 ("the Town Ledger has the full framework", "PHOTO", {"src":"realestate_web1","cap":"The full framework, worked examples, a blank worksheet.","hi":""}),
 ("The headlines about Tennessee will keep coming", "KINETIC", {"l1":"Headlines are averages.","l2":"They don't describe any place you'd actually live.","hi":""}),
 ("The job of a headline is to get attention", "KINETIC", {"eye":"A HEADLINE'S JOB IS ATTENTION","l1":"Your job is to get","l2":"specific.","hi":"specific","size":92,"center":True}),
 ("You're doing it right now", "PHOTO", {"src":"fallcolor2","kick":"YOU'RE DOING IT RIGHT NOW","cap":"Keep going. We'll see you in the next one.","hi":"Keep going"}),
]

# resolve times
scenes = []
cur = 0
idxs = []
for anchor, typ, props in SC:
    i = find(anchor, cur)
    if i < 0:
        print("NOT FOUND:", anchor); raise SystemExit(1)
    idxs.append(i); cur = i + 1

TOTAL = round(W[-1]["end"] * FPS) + 18
for k, (anchor, typ, props) in enumerate(SC):
    startF = round(W[idxs[k]]["start"] * FPS)
    endF = round(W[idxs[k+1]]["start"] * FPS) if k+1 < len(SC) else TOTAL
    durF = endF - startF
    sc = {"i": k, "t": typ, "startF": startF, "durF": durF, "anchor": anchor}
    p = dict(props)
    hi = p.pop("hi", None)
    if hi:
        t = find_in(hi, idxs[k], idxs[k+1] if k+1 < len(SC) else len(TOK))
        p["hiAtF"] = max(6, round((t - W[idxs[k]]["start"]) * FPS)) if t else round(durF * 0.3)
        p["hi"] = hi
    sc.update(p)
    scenes.append(sc)

json.dump(scenes, open("scenes.json", "w"), indent=1)
# report
mn = min(s["durF"] for s in scenes); mx = max(s["durF"] for s in scenes)
tot = sum(s["durF"] for s in scenes)
print(f"{len(scenes)} scenes  total {tot}f = {tot/FPS/60:.2f}min  shortest {mn/FPS:.1f}s longest {mx/FPS:.1f}s avg {tot/len(scenes)/FPS:.1f}s")
long = [s for s in scenes if s["durF"] > 330]
print("scenes >11s:", [(s["t"], round(s["durF"]/FPS,1)) for s in long])
