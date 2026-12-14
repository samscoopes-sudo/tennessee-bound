#!/usr/bin/env python3
"""Downloader v6: Direct thumb CDN download using MD5 hash — no API calls needed.
Uses curated Wikimedia Commons filenames found via web search.
Downloads via thumb.wikimedia.org which has no rate limit from this IP.
"""
import hashlib, json, os, subprocess, sys, time

DEST = "public/tn"
MANIFEST = "public/tn/manifest.json"
CREDITS  = "production/narration_hc/credits.json"
SLOTS_FILE = "production/narration_hc/photo_slots.json"

# Map each gap slot to candidate Wikimedia Commons filenames (first working one wins)
# NO filename should appear for more than one slot
SLOT_FILES = {
    # === Specific town/location slots ===
    "cookeville_neighborhood": ["Cookeville-tennessee-at-sunset-tn1.jpg"],
    "plateau_overlook": ["Nine-Mile-Bledsoe-tn1.jpg"],
    "morristown_skymart": ["MorristownMainSt.jpg"],
    "tennessee_factory": ["Sullivan_below_Washington_in_Clarksville.jpg"],
    "hamblen_county": ["Hamblen-county-courthouse-tn1.jpg"],
    "east_tennessee_town": ["Rogersville_Main_Street_West.jpg"],
    "tennessee_community": ["Bell-Buckle-downtown-tn1.jpg"],
    "cherokee_lake_sunset": ["Cherokee_Lake_view_from_Panther_Creek_State_Park_pano.jpg"],
    "hamblen_countryside": ["Rural_Mount,_State_Route_160_vicinity,_Morristown_vicinity_(Hamblen_County,_Tennessee).jpg"],
    "tennessee_porch": ["Forbes-Mabry_House.JPG"],
    "tennessee_for_sale": ["Cumberland-homesteads-house-tn2.jpg"],
    "tennessee_sunset_farm": ["Dale-hollow-sunset-tn1.jpg"],
    "intro_road": ["Cumberland-plateau-i40-tn1.jpg"],
    "gatlinburg_traffic": ["Buc-ee%27s_Sevierville.jpg", "Gatlinburg_Trail_Trailhead.JPG"],
    "tn_closed_store": ["Sneedville,_TN_-_Main_Street.jpg"],
    "nashville_condos": ["Nashville_Skyline_from_Ft_Negly_2024.jpg"],
    "tn_gas_station": ["Crossville-water-tower-Homestead-tn1.jpg"],
    "tn_open_road": ["I-40_EB_at_exit_368_I-75.jpg"],
    "tennessee_grocery": ["Dandridge-town-hall-tn1.jpg", "Rogersville_TN.jpg"],
    "tennessee_happy_retirees": ["Emerald_Hill_in_Clarksville.jpg"],
    "tn_ambulance": ["USACE_Center_Hill_Dam_Tennessee.jpg"],
    "cherokee_lake_sunset": ["Cherokee_Lake_view_from_Panther_Creek_State_Park_pano.jpg"],

    # === B-roll: landscapes & scenery ===
    "broll_00": ["Blue_Ridge_(Great_Smoky_Mountains,_Tennessee,_USA)_4.jpg"],
    "broll_08": ["Farm-gate-putnam-tn1.jpg"],
    "broll_10": ["Cookeville-tn-central-depot-tn1.jpg"],
    "broll_12": ["Maryville-Alcoa_Greenway_sunset-tn1.jpg"],
    "broll_13": ["Great_Smoky_Mountains_Overlook.JPG"],
    "broll_20": ["View_of_Great_Smoky_Mountains_from_Crest_of_Newfound_Gap_Road,_Great_Smoky_Mountains_National_Park_at_North_Carolina-Tennessee_Border_(5810389499).jpg"],
    "broll_21": ["Abernathy_Farm-Pulaski,_TN.jpg"],
    "broll_22": ["Ducktown-mainstreet.jpg"],
    "broll_25": ["Valley-view-farm-tn1.jpg"],
    "broll_28": ["Rock_City_Barn_on_U.S._Highway_411_South,_in_Sevier_County,_Tennessee.JPG"],
    "broll_30": ["Main-Street-Greeneville-TN.jpg"],
    "broll_33": ["Blue_Ridge_(Great_Smoky_Mountains,_Tennessee,_USA)_1.jpg"],
    "broll_34": ["Crossville-old-courthouse-tn1.jpg"],
    "broll_35": ["Cumberland-homesteads-tower-tn1.jpg"],
    "broll_40": ["Cades_Cove_banner.jpg"],
    "broll_42": ["General_Morgan_Inn_and_Main_Street_-_Greeneville.jpg"],
    "broll_43": ["Thunderhead_Mountain_with_an_October_Snow.JPG"],
    "broll_44": ["Norris-dam-west-tn1.jpg"],
    "broll_45": ["Abernathy_Field.JPG"],
    "broll_46": ["Oak-hickory-forest-col-tn1.jpg"],
    "broll_47": ["Sunsphere_in_Autumn_-_Knoxville,_Tennessee_-_November_8,_2014.jpg"],
    "broll_48": ["Cookeville-first-presbyterian-tn1.jpg"],
    "broll_49": ["MorristownMainSt.jpg"],  # Will be skipped if morristown_skymart already took it
    "broll_50": ["Cumberland_Homesteads_Tower_Museum.jpg"],
    "broll_51": ["Cherokee_Lake_Morristown_TN_web.JPG"],
    "broll_52": ["Cane-Creek-Lake-sunset-tn2.jpg", "Dale-hollow-sunset-tn2.jpg"],
    "broll_53": ["Meadow_in_the_Smoky_Mountains_(41923p).jpg"],
    "broll_54": ["Cumberland-county-tennessee-courthouse1.jpg"],
    "broll_55": ["Nolichucky-river-shoals-tn1.jpg"],
    "broll_56": ["Ocoee-river-tn1.jpg", "Nolichucky-river-embreeville-tn1.jpg"],
    "broll_57": ["Cedar-glade-col-tn1.jpg"],
    "broll_58": ["Couchville_glade.jpg"],
    "broll_59": ["Madison_east_of_Eleventh_in_Clarksville.jpg"],
    "broll_60": ["Cades_Cove_tectonic_window_%26_Blue_Ridge_(Great_Smoky_Mountains,_Tennessee,_USA)_5.jpg"],
    "broll_61": ["Wartrace-railroad-tn1.jpg", "Lynchburg-tn-town-square.jpg"],
    "broll_62": ["Jonesborough-main-street-tn1.jpg", "Wartburg-courthouse-tn1.jpg"],
    "broll_63": ["Stony_Creek_Syncline_in_the_Appalachian_Mountains_(Holston_Mountain-Shady_Valley-Iron_Mountains,_Tennessee,_USA)_2.jpg"],
    "broll_64": ["Watauga-lake-tn1.jpg", "South-holston-lake-tn1.jpg"],
    "broll_65": ["Hiwassee-river-tn1.jpg", "Sequatchie-valley-tn1.jpg"],
    "broll_66": ["Tremont-gsmnp-tn1.jpg", "Bays-mountain-tn1.jpg"],
    "broll_67": ["Cherohala-skyway-tn1.jpg", "Foothills-parkway-tn1.jpg"],
    "broll_68": ["Tipton-haynes-barn-tn1.jpg", "Netherland-inn-tn1.jpg"],
    "broll_69": ["Jonesborough-courthouse-tn1.jpg", "Lynchburg-square-tn1.jpg"],
    "broll_70": ["Beale_Street_060523.jpg"],
    "broll_71": ["Norris_Lake_-_Union_County,_Tennessee_-_May_17,_2014.jpg", "Watts-bar-lake-tn1.jpg"],
    "broll_72": ["Beale_Street_in_Memphis_Tennessee.jpg"],
}

def thumb_url(filename):
    """Construct thumb.wikimedia.org URL from a Commons filename."""
    # URL-decode for MD5 computation (Wikimedia uses the decoded name for hashing)
    import urllib.parse
    decoded = urllib.parse.unquote(filename)
    md5 = hashlib.md5(decoded.encode()).hexdigest()
    a, ab = md5[0], md5[:2]
    # For the URL, keep the original (possibly encoded) filename
    return f"https://thumb.wikimedia.org/wikipedia/commons/thumb/{a}/{ab}/{filename}/1920px-{filename}"

def download(url, dest_path):
    """Download a file, return True if successful."""
    r = subprocess.run(
        ["curl", "-s", "-L", "-o", dest_path, "-w", "%{http_code}",
         "--max-time", "30", url],
        capture_output=True, text=True
    )
    code = r.stdout.strip()
    if code == "200" and os.path.exists(dest_path) and os.path.getsize(dest_path) > 3000:
        return True
    if os.path.exists(dest_path):
        os.remove(dest_path)
    return False

def validate_jpeg(path):
    """Check if file is valid JPEG, convert PNG if needed."""
    with open(path, "rb") as f:
        sig = f.read(4)
    if sig[:2] == b"\xff\xd8":
        return True
    if sig[:4] == b"\x89PNG":
        jpg_path = path + ".converting.jpg"
        r = subprocess.run(
            ["convert", path, "-quality", "92", jpg_path],
            capture_output=True, text=True
        )
        if r.returncode == 0 and os.path.exists(jpg_path):
            os.replace(jpg_path, path)
            return True
        if os.path.exists(jpg_path):
            os.remove(jpg_path)
    # Try WebP or other formats via ImageMagick
    r = subprocess.run(
        ["convert", path, "-quality", "92", path + ".conv.jpg"],
        capture_output=True, text=True
    )
    if r.returncode == 0 and os.path.exists(path + ".conv.jpg"):
        os.replace(path + ".conv.jpg", path)
        with open(path, "rb") as f:
            if f.read(2) == b"\xff\xd8":
                return True
    return False

def main():
    # Load existing state
    with open(SLOTS_FILE) as f:
        all_slots = {s["slot"]: s for s in json.load(f)["slots"]}

    manifest = {}
    if os.path.exists(MANIFEST):
        with open(MANIFEST) as f:
            manifest = json.load(f)

    credits = {}
    if os.path.exists(CREDITS):
        with open(CREDITS) as f:
            credits = json.load(f)

    # Find actual gaps
    gaps = []
    for slot_name in SLOT_FILES:
        path = os.path.join(DEST, f"{slot_name}.jpg")
        if os.path.exists(path) and os.path.getsize(path) > 5000:
            with open(path, "rb") as f:
                if f.read(2) == b"\xff\xd8":
                    continue
        gaps.append(slot_name)

    print(f"=== Downloader v6: {len(gaps)} gaps to fill ===")
    used_files = set()  # Track used filenames to avoid duplicates
    ok = 0
    fail = 0

    for slot_name in gaps:
        candidates = SLOT_FILES[slot_name]
        success = False

        for filename in candidates:
            if filename in used_files:
                continue

            url = thumb_url(filename)
            dest_path = os.path.join(DEST, f"{slot_name}.jpg")
            print(f"\n[{slot_name}] Trying: {filename[:60]}...")

            if download(url, dest_path):
                if validate_jpeg(dest_path):
                    used_files.add(filename)
                    # Update manifest
                    import urllib.parse
                    decoded = urllib.parse.unquote(filename)
                    manifest[slot_name] = {
                        "file": f"{slot_name}.jpg",
                        "kind": "photo",
                        "credit": f"Wikimedia Commons: {decoded}"
                    }
                    credits[slot_name] = {
                        "title": decoded,
                        "url": url,
                        "artist": "Wikimedia Commons",
                        "license": "CC",
                        "descurl": f"https://commons.wikimedia.org/wiki/File:{filename}"
                    }
                    fsize = os.path.getsize(dest_path)
                    print(f"  OK  {fsize//1024}KB")
                    ok += 1
                    success = True
                    break
                else:
                    print(f"  FAIL: not a valid image")
                    if os.path.exists(dest_path):
                        os.remove(dest_path)
            else:
                print(f"  FAIL: download failed (404 or too small)")

            # Small delay between attempts (thumb CDN doesn't rate limit but be polite)
            time.sleep(2)

        if not success:
            fail += 1
            print(f"  [{slot_name}] NO CANDIDATES WORKED")

        # Save state after each slot
        with open(MANIFEST, "w") as f:
            json.dump(manifest, f, indent=2)
        with open(CREDITS, "w") as f:
            json.dump(credits, f, indent=2)

        # Small delay between slots
        time.sleep(1)

    print(f"\n=== DONE: {ok} downloaded, {fail} failed ===")
    total_jpgs = sum(1 for fn in os.listdir(DEST)
                     if fn.endswith(".jpg") and os.path.getsize(os.path.join(DEST, fn)) > 5000)
    print(f"Total clean JPEGs in {DEST}: {total_jpgs}")

if __name__ == "__main__":
    main()
