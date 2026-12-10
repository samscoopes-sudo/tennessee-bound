#!/usr/bin/env python3
"""Tennessee Bound — image fetcher. Run on YOUR computer:  python fetch_tn_images.py
Downloads Wikimedia Commons public-domain / CC images for each slot into ./tn-images/
Then upload the tn-images folder's .jpg files back into the chat. Stdlib only (no installs)."""
import json, os, re, html, time, urllib.parse, urllib.request

SLOTS = [
 {
  "slot": "cookeville_downtown",
  "search": "Cookeville Tennessee downtown"
 },
 {
  "slot": "cookeville_courthouse",
  "search": "Putnam County courthouse Cookeville Tennessee"
 },
 {
  "slot": "tennessee_countryside",
  "search": "Tennessee countryside rural"
 },
 {
  "slot": "tennessee_small_town",
  "search": "Tennessee small town main street"
 },
 {
  "slot": "tennessee_mountains_fall",
  "search": "Tennessee mountains autumn foliage"
 },
 {
  "slot": "tennessee_farm",
  "search": "Tennessee farm barn"
 },
 {
  "slot": "tennessee_capitol",
  "search": "Tennessee State Capitol Nashville"
 },
 {
  "slot": "memphis_skyline",
  "search": "Memphis Tennessee skyline"
 },
 {
  "slot": "memphis_downtown",
  "search": "Memphis Tennessee downtown street"
 },
 {
  "slot": "memphis_bridge",
  "search": "Memphis Hernando de Soto Bridge Mississippi"
 },
 {
  "slot": "memphis_neighborhood",
  "search": "Memphis Tennessee residential neighborhood"
 },
 {
  "slot": "beale_street",
  "search": "Beale Street Memphis Tennessee"
 },
 {
  "slot": "mississippi_river_memphis",
  "search": "Mississippi River Memphis Tennessee"
 },
 {
  "slot": "memphis_park",
  "search": "Memphis Tennessee park trees"
 },
 {
  "slot": "jellico_i75",
  "search": "Interstate 75 Tennessee Kentucky border"
 },
 {
  "slot": "campbell_county",
  "search": "Campbell County Tennessee"
 },
 {
  "slot": "rural_hospital_tn",
  "search": "rural hospital Tennessee building"
 },
 {
  "slot": "lafollette_tn",
  "search": "LaFollette Tennessee town"
 },
 {
  "slot": "cumberland_mountains",
  "search": "Cumberland Mountains Tennessee"
 },
 {
  "slot": "gatlinburg_parkway",
  "search": "Gatlinburg Tennessee Parkway"
 },
 {
  "slot": "gatlinburg_overlook",
  "search": "Gatlinburg Tennessee mountain overlook"
 },
 {
  "slot": "smoky_mountains",
  "search": "Great Smoky Mountains National Park"
 },
 {
  "slot": "gatlinburg_cabins",
  "search": "Gatlinburg Tennessee cabins forest"
 },
 {
  "slot": "pigeon_forge",
  "search": "Pigeon Forge Tennessee"
 },
 {
  "slot": "sevierville_tn",
  "search": "Sevierville Tennessee"
 },
 {
  "slot": "gatlinburg_crowd",
  "search": "Gatlinburg Tennessee crowd street"
 },
 {
  "slot": "smoky_mountains_road",
  "search": "Great Smoky Mountains road Tennessee"
 },
 {
  "slot": "clarksville_downtown",
  "search": "Clarksville Tennessee downtown"
 },
 {
  "slot": "clarksville_riverfront",
  "search": "Clarksville Tennessee Cumberland River"
 },
 {
  "slot": "fort_campbell",
  "search": "Fort Campbell Kentucky Tennessee gate"
 },
 {
  "slot": "clarksville_traffic",
  "search": "Clarksville Tennessee road traffic"
 },
 {
  "slot": "cumberland_river_flood",
  "search": "Cumberland River Tennessee flooding"
 },
 {
  "slot": "perry_county_tn",
  "search": "Perry County Tennessee"
 },
 {
  "slot": "tennessee_river_perry",
  "search": "Tennessee River Perry County"
 },
 {
  "slot": "linden_courthouse",
  "search": "Perry County courthouse Linden Tennessee"
 },
 {
  "slot": "tennessee_cheap_house",
  "search": "Tennessee rural house"
 },
 {
  "slot": "perry_county_road",
  "search": "Perry County Tennessee rural road"
 },
 {
  "slot": "nashville_skyline",
  "search": "Nashville Tennessee skyline"
 },
 {
  "slot": "nashville_broadway",
  "search": "Lower Broadway Nashville Tennessee"
 },
 {
  "slot": "nashville_homes",
  "search": "Nashville Tennessee houses neighborhood"
 },
 {
  "slot": "nashville_construction",
  "search": "Nashville Tennessee construction cranes"
 },
 {
  "slot": "nashville_east",
  "search": "East Nashville Tennessee homes"
 },
 {
  "slot": "nashville_street",
  "search": "Nashville Tennessee street scene"
 },
 {
  "slot": "nashville_park",
  "search": "Nashville Tennessee park riverfront"
 },
 {
  "slot": "nashville_bridge",
  "search": "Nashville Tennessee pedestrian bridge Cumberland"
 },
 {
  "slot": "nashville_capitol",
  "search": "Tennessee State Capitol building Nashville"
 },
 {
  "slot": "nashville_night",
  "search": "Nashville Tennessee skyline night"
 },
 {
  "slot": "unicoi_county",
  "search": "Unicoi County Tennessee mountains"
 },
 {
  "slot": "erwin_tn",
  "search": "Erwin Tennessee town"
 },
 {
  "slot": "nolichucky_river",
  "search": "Nolichucky River Tennessee"
 },
 {
  "slot": "east_tennessee_valley",
  "search": "East Tennessee mountain valley creek"
 },
 {
  "slot": "tennessee_mountain_creek",
  "search": "Tennessee mountain creek stream"
 },
 {
  "slot": "appalachian_tennessee",
  "search": "Appalachian Mountains Tennessee scenery"
 },
 {
  "slot": "unicoi_mountains_fog",
  "search": "Unicoi County Tennessee fog mountains"
 },
 {
  "slot": "erwin_railroad",
  "search": "Erwin Tennessee railroad depot"
 },
 {
  "slot": "cookeville_depot",
  "search": "Cookeville Depot Museum Tennessee"
 },
 {
  "slot": "tennessee_tech",
  "search": "Tennessee Tech University Cookeville"
 },
 {
  "slot": "cookeville_square",
  "search": "Cookeville Tennessee downtown square"
 },
 {
  "slot": "tennessee_grocery",
  "search": "Tennessee grocery store small town"
 },
 {
  "slot": "cookeville_neighborhood",
  "search": "Cookeville Tennessee residential neighborhood"
 },
 {
  "slot": "falling_water_falls",
  "search": "Falling Water Falls Putnam County Tennessee"
 },
 {
  "slot": "cumberland_plateau_cookeville",
  "search": "Upper Cumberland Tennessee landscape"
 },
 {
  "slot": "crossville_tn",
  "search": "Crossville Tennessee town"
 },
 {
  "slot": "cumberland_plateau",
  "search": "Cumberland Plateau Tennessee"
 },
 {
  "slot": "cumberland_mountain_state_park",
  "search": "Cumberland Mountain State Park Tennessee"
 },
 {
  "slot": "plateau_winter",
  "search": "Cumberland Plateau Tennessee winter fog"
 },
 {
  "slot": "knoxville_tn",
  "search": "Knoxville Tennessee skyline"
 },
 {
  "slot": "smoky_wildflowers",
  "search": "Great Smoky Mountains wildflowers"
 },
 {
  "slot": "crossville_golf",
  "search": "Crossville Tennessee golf course"
 },
 {
  "slot": "plateau_overlook",
  "search": "Cumberland Plateau overlook Tennessee"
 },
 {
  "slot": "morristown_tn",
  "search": "Morristown Tennessee downtown"
 },
 {
  "slot": "morristown_skymart",
  "search": "Morristown Tennessee overhead sidewalks"
 },
 {
  "slot": "cherokee_lake",
  "search": "Cherokee Lake Tennessee"
 },
 {
  "slot": "tennessee_factory",
  "search": "Tennessee closed factory industrial"
 },
 {
  "slot": "hamblen_county",
  "search": "Hamblen County Tennessee foothills"
 },
 {
  "slot": "east_tennessee_town",
  "search": "East Tennessee small town"
 },
 {
  "slot": "smoky_foothills",
  "search": "Great Smoky Mountains foothills Tennessee"
 },
 {
  "slot": "tennessee_community",
  "search": "Tennessee community gathering small town"
 },
 {
  "slot": "cherokee_lake_sunset",
  "search": "Cherokee Lake Tennessee sunset"
 },
 {
  "slot": "hamblen_countryside",
  "search": "Hamblen County Tennessee countryside"
 },
 {
  "slot": "tennessee_sunrise",
  "search": "Tennessee mountains sunrise"
 },
 {
  "slot": "tennessee_overlook",
  "search": "Tennessee scenic overlook mountains"
 },
 {
  "slot": "tennessee_porch",
  "search": "Tennessee farmhouse porch"
 },
 {
  "slot": "tennessee_happy_retirees",
  "search": "Tennessee senior couple outdoors"
 },
 {
  "slot": "tennessee_for_sale",
  "search": "Tennessee house for sale sign yard"
 },
 {
  "slot": "tennessee_mountains_wide",
  "search": "Tennessee Great Smoky Mountains panorama"
 },
 {
  "slot": "tennessee_road_trip",
  "search": "Tennessee highway scenic drive"
 },
 {
  "slot": "tennessee_welcome_sign",
  "search": "Welcome to Tennessee state sign"
 },
 {
  "slot": "tennessee_sunset_farm",
  "search": "Tennessee farm sunset field"
 },
 {
  "slot": "intro_suburb",
  "search": "Tennessee suburban neighborhood homes"
 },
 {
  "slot": "intro_road",
  "search": "Tennessee highway rural road"
 },
 {
  "slot": "memphis_street_night",
  "search": "Memphis Tennessee street night"
 },
 {
  "slot": "memphis_trees",
  "search": "Memphis Tennessee trees spring"
 },
 {
  "slot": "tn_spring_bloom",
  "search": "Tennessee spring trees blooming"
 },
 {
  "slot": "tn_ambulance",
  "search": "Tennessee ambulance rural road"
 },
 {
  "slot": "gatlinburg_traffic",
  "search": "Gatlinburg Tennessee traffic cars"
 },
 {
  "slot": "tn_construction",
  "search": "Tennessee housing construction site"
 },
 {
  "slot": "clarksville_historic",
  "search": "Clarksville Tennessee historic district"
 },
 {
  "slot": "tn_closed_store",
  "search": "Tennessee closed storefront small town"
 },
 {
  "slot": "nashville_condos",
  "search": "Nashville Tennessee condos apartments"
 },
 {
  "slot": "tn_suburb_street",
  "search": "Tennessee suburban street"
 },
 {
  "slot": "nashville_downtown2",
  "search": "downtown Nashville Tennessee buildings"
 },
 {
  "slot": "tn_flood_road",
  "search": "Tennessee flooded road water"
 },
 {
  "slot": "cookeville_street2",
  "search": "Cookeville Tennessee street"
 },
 {
  "slot": "tn_gas_station",
  "search": "Tennessee gas station small town"
 },
 {
  "slot": "tn_open_road",
  "search": "Tennessee open highway drive"
 },
 {
  "slot": "tn_library",
  "search": "Tennessee public library building"
 },
 {
  "slot": "broll_00",
  "search": "Tennessee landscape scenery"
 },
 {
  "slot": "broll_01",
  "search": "Tennessee rural road"
 },
 {
  "slot": "broll_02",
  "search": "Tennessee small town street"
 },
 {
  "slot": "broll_03",
  "search": "Tennessee mountains"
 },
 {
  "slot": "broll_04",
  "search": "Tennessee river water"
 },
 {
  "slot": "broll_05",
  "search": "Tennessee farm field"
 },
 {
  "slot": "broll_06",
  "search": "Tennessee forest trees"
 },
 {
  "slot": "broll_07",
  "search": "Tennessee autumn foliage"
 },
 {
  "slot": "broll_08",
  "search": "Tennessee barn countryside"
 },
 {
  "slot": "broll_09",
  "search": "Tennessee main street downtown"
 },
 {
  "slot": "broll_10",
  "search": "Tennessee historic building"
 },
 {
  "slot": "broll_11",
  "search": "Tennessee lake"
 },
 {
  "slot": "broll_12",
  "search": "Tennessee sunset sky"
 },
 {
  "slot": "broll_13",
  "search": "Tennessee rolling hills"
 },
 {
  "slot": "broll_14",
  "search": "Tennessee county courthouse"
 },
 {
  "slot": "broll_15",
  "search": "Tennessee highway interstate"
 },
 {
  "slot": "broll_16",
  "search": "Tennessee creek stream"
 },
 {
  "slot": "broll_17",
  "search": "Tennessee state park"
 },
 {
  "slot": "broll_18",
  "search": "Tennessee valley"
 },
 {
  "slot": "broll_19",
  "search": "Tennessee town square"
 },
 {
  "slot": "broll_20",
  "search": "Tennessee landscape scenery"
 },
 {
  "slot": "broll_21",
  "search": "Tennessee rural road"
 },
 {
  "slot": "broll_22",
  "search": "Tennessee small town street"
 },
 {
  "slot": "broll_23",
  "search": "Tennessee mountains"
 },
 {
  "slot": "broll_24",
  "search": "Tennessee river water"
 },
 {
  "slot": "broll_25",
  "search": "Tennessee farm field"
 },
 {
  "slot": "broll_26",
  "search": "Tennessee forest trees"
 },
 {
  "slot": "broll_27",
  "search": "Tennessee autumn foliage"
 },
 {
  "slot": "broll_28",
  "search": "Tennessee barn countryside"
 },
 {
  "slot": "broll_29",
  "search": "Tennessee main street downtown"
 },
 {
  "slot": "broll_30",
  "search": "Tennessee historic building"
 },
 {
  "slot": "broll_31",
  "search": "Tennessee lake"
 },
 {
  "slot": "broll_32",
  "search": "Tennessee sunset sky"
 },
 {
  "slot": "broll_33",
  "search": "Tennessee rolling hills"
 },
 {
  "slot": "broll_34",
  "search": "Tennessee county courthouse"
 },
 {
  "slot": "broll_35",
  "search": "Tennessee highway interstate"
 },
 {
  "slot": "broll_36",
  "search": "Tennessee creek stream"
 },
 {
  "slot": "broll_37",
  "search": "Tennessee state park"
 },
 {
  "slot": "broll_38",
  "search": "Tennessee valley"
 },
 {
  "slot": "broll_39",
  "search": "Tennessee town square"
 },
 {
  "slot": "broll_40",
  "search": "Tennessee landscape scenery"
 },
 {
  "slot": "broll_41",
  "search": "Tennessee rural road"
 },
 {
  "slot": "broll_42",
  "search": "Tennessee small town street"
 },
 {
  "slot": "broll_43",
  "search": "Tennessee mountains"
 },
 {
  "slot": "broll_44",
  "search": "Tennessee river water"
 },
 {
  "slot": "broll_45",
  "search": "Tennessee farm field"
 },
 {
  "slot": "broll_46",
  "search": "Tennessee forest trees"
 },
 {
  "slot": "broll_47",
  "search": "Tennessee autumn foliage"
 },
 {
  "slot": "broll_48",
  "search": "Tennessee barn countryside"
 },
 {
  "slot": "broll_49",
  "search": "Tennessee main street downtown"
 },
 {
  "slot": "broll_50",
  "search": "Tennessee historic building"
 },
 {
  "slot": "broll_51",
  "search": "Tennessee lake"
 },
 {
  "slot": "broll_52",
  "search": "Tennessee sunset sky"
 },
 {
  "slot": "broll_53",
  "search": "Tennessee rolling hills"
 },
 {
  "slot": "broll_54",
  "search": "Tennessee county courthouse"
 },
 {
  "slot": "broll_55",
  "search": "Tennessee highway interstate"
 },
 {
  "slot": "broll_56",
  "search": "Tennessee creek stream"
 },
 {
  "slot": "broll_57",
  "search": "Tennessee state park"
 },
 {
  "slot": "broll_58",
  "search": "Tennessee valley"
 },
 {
  "slot": "broll_59",
  "search": "Tennessee town square"
 },
 {
  "slot": "broll_60",
  "search": "Tennessee landscape scenery"
 },
 {
  "slot": "broll_61",
  "search": "Tennessee rural road"
 },
 {
  "slot": "broll_62",
  "search": "Tennessee small town street"
 },
 {
  "slot": "broll_63",
  "search": "Tennessee mountains"
 },
 {
  "slot": "broll_64",
  "search": "Tennessee river water"
 },
 {
  "slot": "broll_65",
  "search": "Tennessee farm field"
 },
 {
  "slot": "broll_66",
  "search": "Tennessee forest trees"
 },
 {
  "slot": "broll_67",
  "search": "Tennessee autumn foliage"
 },
 {
  "slot": "broll_68",
  "search": "Tennessee barn countryside"
 },
 {
  "slot": "broll_69",
  "search": "Tennessee main street downtown"
 },
 {
  "slot": "broll_70",
  "search": "Tennessee historic building"
 },
 {
  "slot": "broll_71",
  "search": "Tennessee lake"
 },
 {
  "slot": "broll_72",
  "search": "Tennessee sunset sky"
 }
]

API = "https://commons.wikimedia.org/w/api.php"
OK_LIC = ("public domain","cc0","cc by","cc-by","pdm","no restrictions","pd-")
UA = "TennesseeBoundImageFetcher/1.0 (personal project)"
os.makedirs("tn-images", exist_ok=True)

def fetch(url, binary=False):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    for a in range(5):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read()
        except Exception as e:
            time.sleep(2*(a+1))
    return None

def strip(s): return html.unescape(re.sub("<[^>]+>","", s or "")).strip()

used=set(); gaps=[]; credits=[]; got=0
for i,s in enumerate(SLOTS):
    slot, term = s["slot"], s["search"]
    fn = os.path.join("tn-images", slot+".jpg")
    if os.path.exists(fn) and os.path.getsize(fn)>5000:
        got+=1; continue
    params={"action":"query","format":"json","generator":"search","gsrsearch":term,
            "gsrnamespace":"6","gsrlimit":"20","prop":"imageinfo",
            "iiprop":"url|size|mime|extmetadata","iiurlwidth":"1600"}
    raw = fetch(API+"?"+urllib.parse.urlencode(params))
    chosen=None
    if raw:
        try: pages=(json.loads(raw).get("query") or {}).get("pages") or {}
        except Exception: pages={}
        for p in sorted(pages.values(), key=lambda p:p.get("index",999)):
            ii=(p.get("imageinfo") or [{}])[0]
            if ii.get("mime") not in ("image/jpeg","image/png"): continue
            if ii.get("width",0)<1000: continue
            title=p.get("title","")
            if title in used: continue
            em=ii.get("extmetadata") or {}
            lic=(em.get("LicenseShortName",{}).get("value","")+" "+em.get("UsageTerms",{}).get("value","")).lower()
            if not any(k in lic for k in OK_LIC): continue
            url=ii.get("thumburl") or ii.get("url")
            if not url: continue
            chosen={"title":title,"url":url,
                    "artist":strip(em.get("Artist",{}).get("value",""))or"Unknown",
                    "license":strip(em.get("LicenseShortName",{}).get("value",""))or"see page"}
            used.add(title); break
    if chosen:
        img=fetch(chosen["url"], binary=True)
        if img and len(img)>5000:
            open(fn,"wb").write(img); got+=1
            credits.append(f"{slot}\t{chosen['artist']} / {chosen['license']} — Wikimedia Commons")
            print(f"[{i+1}/{len(SLOTS)}] OK  {slot}")
        else:
            gaps.append(slot); print(f"[{i+1}/{len(SLOTS)}] download failed  {slot}")
    else:
        gaps.append(slot); print(f"[{i+1}/{len(SLOTS)}] NO MATCH  {slot}  (search: {term})")
    time.sleep(0.5)

open("credits.txt","w",encoding="utf-8").write("\n".join(credits))
open("gaps.txt","w",encoding="utf-8").write("\n".join(gaps))
print(f"\nDONE  downloaded={got}/{len(SLOTS)}  gaps={len(gaps)}")
if gaps: print("Gaps (I will cover these with motion graphics):", ", ".join(gaps))
print("Now upload the .jpg files inside the tn-images folder into the chat.")
