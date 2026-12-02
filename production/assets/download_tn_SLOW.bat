@echo off
REM Tennessee Bound B-roll - THROTTLED (3s between to avoid Wikimedia rate limit)
setlocal
if not exist tnpix mkdir tnpix
set UA=Mozilla/5.0 (Windows NT 10.0; Win64; x64)

curl.exe -s -L -A "%UA%" -o "tnpix\smokies1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Smoky_Mountain_Vista_from_Andrews_Bald.JPG/1920px-Smoky_Mountain_Vista_from_Andrews_Bald.JPG"
echo smokies1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\smokies2.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/View_east_from_Clingman%27s_Dome_GSMNP_NC1.jpg/1920px-View_east_from_Clingman%27s_Dome_GSMNP_NC1.jpg"
echo smokies2.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\smokies3.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Blue_Ridge_%28Great_Smoky_Mountains%2C_Tennessee%2C_USA%29_1.jpg/1920px-Blue_Ridge_%28Great_Smoky_Mountains%2C_Tennessee%2C_USA%29_1.jpg"
echo smokies3.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\fallcolor1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/On_a_fallen_tree_in_the_autumn_%28Unsplash%29.jpg/1920px-On_a_fallen_tree_in_the_autumn_%28Unsplash%29.jpg"
echo fallcolor1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\fallcolor2.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Fall_Colors_in_the_Appalachian_Mountains_%28MODIS%29.jpg/1920px-Fall_Colors_in_the_Appalachian_Mountains_%28MODIS%29.jpg"
echo fallcolor2.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\overlook1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Entrance_to_Point_Park%2C_Lookout_Mountain%2C_Chattanooga%2C_Tennessee_%2865882%29.jpg/1920px-Entrance_to_Point_Park%2C_Lookout_Mountain%2C_Chattanooga%2C_Tennessee_%2865882%29.jpg"
echo overlook1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\sunrise1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Sunrise_as_seen_from_parking_area_at_Clingman%27s_Dome%2C_Great_Smoky_Mountains_National_Park_%2869941%29.jpg/1920px-Sunrise_as_seen_from_parking_area_at_Clingman%27s_Dome%2C_Great_Smoky_Mountains_National_Park_%2869941%29.jpg"
echo sunrise1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\lake1.jpg" "https://upload.wikimedia.org/wikipedia/commons/6/63/Norris-lake-marina-tn1.jpg"
echo lake1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\lake2.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Centennial_Park%2C_Lake_Watauga_1.JPG/1920px-Centennial_Park%2C_Lake_Watauga_1.JPG"
echo lake2.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\river1.jpg" "https://upload.wikimedia.org/wikipedia/commons/8/87/Cumberland_River_watershed.jpg"
echo river1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\river2.jpg" "https://upload.wikimedia.org/wikipedia/commons/f/f5/East_Fork_of_the_Pigeon_River.png"
echo river2.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\bluff1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Fort_Nashborough_History_Center_2022.jpg/1920px-Fort_Nashborough_History_Center_2022.jpg"
echo bluff1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\waterfall1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Fall_Creek_Falls_July_2021_-_4.png/1920px-Fall_Creek_Falls_July_2021_-_4.png"
echo waterfall1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\farm1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Prime_farmland_of_the_Loosahatchie_and_Wolf_Rivers_in_Tennessee_and_Mississippi_LOC_81692297.jpg/1920px-Prime_farmland_of_the_Loosahatchie_and_Wolf_Rivers_in_Tennessee_and_Mississippi_LOC_81692297.jpg"
echo farm1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\farm2.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Cantilever_barn_%2872724%29.jpg/1920px-Cantilever_barn_%2872724%29.jpg"
echo farm2.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\farm3.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Farm-powells-crossroads-tn1.jpg/1920px-Farm-powells-crossroads-tn1.jpg"
echo farm3.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\countryside1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/%22Sevier_County%2C_Tennessee._This_view_reveals_the_rolling_landscape._Many_farms_have_a_little_level_land_and_much_of..._-_NARA_-_532632.jpg/1920px-%22Sevier_County%2C_Tennessee._This_view_reveals_the_rolling_landscape._Many_farms_have_a_little_level_land_and_much_of..._-_NARA_-_532632.jpg"
echo countryside1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\franklin1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/City_of_Franklin_2018.jpg/1920px-City_of_Franklin_2018.jpg"
echo franklin1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\franklin2.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Adams_Street_Historic_District_04.jpg/1920px-Adams_Street_Historic_District_04.jpg"
echo franklin2.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\downtown1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Main_Street%2C_Jonesborough%2C_TN.jpg/1920px-Main_Street%2C_Jonesborough%2C_TN.jpg"
echo downtown1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\downtown2.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Depot_Street_-_Greeneville.jpg/1920px-Depot_Street_-_Greeneville.jpg"
echo downtown2.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\downtown3.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Wisconsin_State_Capitol%2C_Capitol_Square%2C_Madison%2C_WI_%2852734365438%29.jpg/1920px-Wisconsin_State_Capitol%2C_Capitol_Square%2C_Madison%2C_WI_%2852734365438%29.jpg"
echo downtown3.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\newport1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Newport_Tennessee_City_Hall.jpg/1920px-Newport_Tennessee_City_Hall.jpg"
echo newport1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\celina1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Celina-City-Hall-tn1.jpg/1920px-Celina-City-Hall-tn1.jpg"
echo celina1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\courthouse1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/TN-PE-County_Courthouse-IMG_1279.jpg/1920px-TN-PE-County_Courthouse-IMG_1279.jpg"
echo courthouse1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\house1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/The_Old_Mill_Farmhouse_Kitchen_-_January_2024_04.jpg/1920px-The_Old_Mill_Farmhouse_Kitchen_-_January_2024_04.jpg"
echo house1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\house2.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Tom-cassidy-house-tn1.jpg/1920px-Tom-cassidy-house-tn1.jpg"
echo house2.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\house3.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/2872_Port_Charlotte_Drive.jpg/1920px-2872_Port_Charlotte_Drive.jpg"
echo house3.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\forsale1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Heart_%26_Home_Real_Estate_For_Sale_Sign.jpg/1920px-Heart_%26_Home_Real_Estate_For_Sale_Sign.jpg"
echo forsale1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\residential1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/DFC_2169_Quiet_residential_street_in_a_small_town_lined_with_houses_potted_plants_and_overhead_utility_wires_on_a_cloudy_day.jpg/1920px-DFC_2169_Quiet_residential_street_in_a_small_town_lined_with_houses_potted_plants_and_overhead_utility_wires_on_a_cloudy_day.jpg"
echo residential1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\cabin1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Ephraim_%26_Minerva_Bales_Log_Cabin_-_GSMNP_-_April_18%2C_2014.jpg/1920px-Ephraim_%26_Minerva_Bales_Log_Cabin_-_GSMNP_-_April_18%2C_2014.jpg"
echo cabin1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\road1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Cherohala-skyway-fall-tn2.jpg/1920px-Cherohala-skyway-fall-tn2.jpg"
echo road1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\road2.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/US_220_sb_approaching_Fairground_Road%2C_Mackeyville%2C_PA%2C_July_2023.jpg/1920px-US_220_sb_approaching_Fairground_Road%2C_Mackeyville%2C_PA%2C_July_2023.jpg"
echo road2.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\road3.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/%22The_Pyles_homestead_on_the_Andersonville%2C_Tennessee%2C_road.%22_-_NARA_-_532653.jpg/1920px-%22The_Pyles_homestead_on_the_Andersonville%2C_Tennessee%2C_road.%22_-_NARA_-_532653.jpg"
echo road3.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\road4.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Newfound_Gap_%2818886595%29.jpeg/1920px-Newfound_Gap_%2818886595%29.jpeg"
echo road4.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\road5.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/London_Peak_%2834543685625%29.jpg/1920px-London_Peak_%2834543685625%29.jpg"
echo road5.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\senior1.jpg" "https://upload.wikimedia.org/wikipedia/commons/1/1b/Elderly_couple_%281527966%29.jpg"
echo senior1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\senior2.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Retired_couple_walking_on_Onesmoor_Road_-_geograph.org.uk_-_6762827.jpg/1920px-Retired_couple_walking_on_Onesmoor_Road_-_geograph.org.uk_-_6762827.jpg"
echo senior2.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\senior3.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Tabu%2C_Myanmar%2C_Senior_woman_smoking%2C_Village_life.jpg/1920px-Tabu%2C_Myanmar%2C_Senior_woman_smoking%2C_Village_life.jpg"
echo senior3.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\senior4.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/India_-_Delhi_portrait_of_a_man_-_4780.jpg/1920px-India_-_Delhi_portrait_of_a_man_-_4780.jpg"
echo senior4.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\senior5.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Community_Center-Senior_Center%2C_Blooming_Prairie%2C_MN.jpg/1920px-Community_Center-Senior_Center%2C_Blooming_Prairie%2C_MN.jpg"
echo senior5.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\senior6.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/A_woman_supporting_herself_with_a_walking_frame.jpg/1920px-A_woman_supporting_herself_with_a_walking_frame.jpg"
echo senior6.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\hospital1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/View_of_the_old_base_building_from_the_Maternity_Unit_in_the_Wagga_Wagga_Rural_Referral_Hospital_%281%29.jpg/1920px-View_of_the_old_base_building_from_the_Maternity_Unit_in_the_Wagga_Wagga_Rural_Referral_Hospital_%281%29.jpg"
echo hospital1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\hospital2.jpg" "https://upload.wikimedia.org/wikipedia/commons/3/32/Cook_County_Hospital%2C_Chicago_postcard_%28Front%29.png"
echo hospital2.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\hospital3.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Ellis_Island_hospital_window_mural_%2801897%29.jpg/1920px-Ellis_Island_hospital_window_mural_%2801897%29.jpg"
echo hospital3.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\hospital4.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Entrance_to_VacaValley_Hospital_and_Emergency_Room.tif/lossy-page1-1920px-Entrance_to_VacaValley_Hospital_and_Emergency_Room.tif.jpg"
echo hospital4.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\hospital5.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Corridor_on_the_second_level_-_N%C3%84L_hospital_1.jpg/1920px-Corridor_on_the_second_level_-_N%C3%84L_hospital_1.jpg"
echo hospital5.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\er1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Emergency_Department_Connolly_Hospital_Blanchardstown_%282022%29.jpg/1920px-Emergency_Department_Connolly_Hospital_Blanchardstown_%282022%29.jpg"
echo er1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\ambulance1.jpg" "https://upload.wikimedia.org/wikipedia/commons/0/09/American_Ambulance_-2%C3%A9me_bataille_de_la_Marne_-_Saint_Gengoulph_poste_secours_-_%28photo_VestPocket_Kodak_Marius_Vasse_1891-1987%29_%285163911324%29.jpg"
echo ambulance1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\ambulance2.jpg" "https://upload.wikimedia.org/wikipedia/commons/b/b8/Cleveland_Ohio_Emergency_Medical_Service_International_ambulance_-_14178270376.jpg"
echo ambulance2.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\ambulance3.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/US_Navy_030724-M-7691C-006_Paramedics_from_Fairfax_County%2C_Va.%2C_Fire_and_Rescue_move_a_casualty_from_a_gurney_to_a_stretcher_for_transportation_to_a_local_hospital_during_Exercise_Gallant_Fox_outside_of_the_Pentagon.jpg/1920px-thumbnail.jpg"
echo ambulance3.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\ambulance4.jpg" "https://upload.wikimedia.org/wikipedia/commons/9/9c/In_rural_Indonesia_USAID_convened_local_governments_and_businesses_to_develop_off-road_ambulances_that_get_women_to_the_hospital_in_time%2C_no_matter_how_tough_the_terrain_%283%29.jpg"
echo ambulance4.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\doctor1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Doctor_Patient_%28NIH_BioArt_130%29.png/1920px-Doctor_Patient_%28NIH_BioArt_130%29.png"
echo doctor1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\doctor2.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Rural_dental_clinic_%286202557892%29.jpg/1920px-Rural_dental_clinic_%286202557892%29.jpg"
echo doctor2.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\doctor3.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/The_Stethoscope%2C_Peru.jpg/1920px-The_Stethoscope%2C_Peru.jpg"
echo doctor3.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\doctor4.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Chinese_drug_store_and_doctor%27s_office%2C_ca.1900_%28CHS-2529%29.jpg/1920px-Chinese_drug_store_and_doctor%27s_office%2C_ca.1900_%28CHS-2529%29.jpg"
echo doctor4.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\nurse1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Capt._Della_H._Raney%2C_Army_Nurse_Corps%2C_who_now_heads_the_nursing_staff_at_the_station_hospital_at_Camp_Beale%2C_CA_-_NARA_-_535942.jpg/1920px-Capt._Della_H._Raney%2C_Army_Nurse_Corps%2C_who_now_heads_the_nursing_staff_at_the_station_hospital_at_Camp_Beale%2C_CA_-_NARA_-_535942.jpg"
echo nurse1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\moving1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Men_in_Jerusalem_moving_truck.jpg/1920px-Men_in_Jerusalem_moving_truck.jpg"
echo moving1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\money1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Hundred_dollar_bill_01.jpg/1920px-Hundred_dollar_bill_01.jpg"
echo money1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\welcome1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Tennessee_Welcome_Sign_%28I-65_Southbound%29.jpg/1920px-Tennessee_Welcome_Sign_%28I-65_Southbound%29.jpg"
echo welcome1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\seattle1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/SeattleI5Skyline.jpg/1920px-SeattleI5Skyline.jpg"
echo seattle1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\realestate_web1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Baist%27s_real_estate_atlas_of_surveys_of_Denver%2C_Col._%28Index_Map%29_-_DPLA_-_0f43ff81694123bd6876fd1120930a49.jpg/1920px-Baist%27s_real_estate_atlas_of_surveys_of_Denver%2C_Col._%28Index_Map%29_-_DPLA_-_0f43ff81694123bd6876fd1120930a49.jpg"
echo realestate_web1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\map_app1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Olkhon_Island%2C_GPS_navigation%2C_Smartphone%2C_Lake_Baikal%2C_Russia.jpg/1920px-Olkhon_Island%2C_GPS_navigation%2C_Smartphone%2C_Lake_Baikal%2C_Russia.jpg"
echo map_app1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\snow_road1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Road_and_snowy_mountains%2C_Road_1%2C_eastern_Iceland%2C_July_2019.jpg/1920px-Road_and_snowy_mountains%2C_Road_1%2C_eastern_Iceland%2C_July_2019.jpg"
echo snow_road1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\fog1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Sk%C3%BAtu%C3%A1_valley_seen_from_Siglufj%C3%B6r%C3%B0ur_%282024%29.jpg/1920px-Sk%C3%BAtu%C3%A1_valley_seen_from_Siglufj%C3%B6r%C3%B0ur_%282024%29.jpg"
echo fog1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\plateau1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/US-41A-Cumberland-Plateau-tn1.jpg/1920px-US-41A-Cumberland-Plateau-tn1.jpg"
echo plateau1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\forest1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Fallen_wood_on_a_hardwood_forest_floor_under_green_canopy%2C_Potawatomi_State_Park%2C_Wisconsin.jpg/1920px-Fallen_wood_on_a_hardwood_forest_floor_under_green_canopy%2C_Potawatomi_State_Park%2C_Wisconsin.jpg"
echo forest1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\porch1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Crossfold_-_ruined_farmhouse_with_porch_-_geograph.org.uk_-_3016688.jpg/1920px-Crossfold_-_ruined_farmhouse_with_porch_-_geograph.org.uk_-_3016688.jpg"
echo porch1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\churches1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Beth-Salem-Presbyterian-Church-tn1.jpg/1920px-Beth-Salem-Presbyterian-Church-tn1.jpg"
echo churches1.jpg done
timeout /t 3 /nobreak >nul
curl.exe -s -L -A "%UA%" -o "tnpix\town_aerial1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/VIEW_SOUTHEAST_TOWARD_DELTA_JUNCTION._THIS_SMALL_TOWN_LIES_AT_THE_MAIN_HIGHWAY_INTERSECTION_OF_THE_ALASKA_HIGHWAY..._-_NARA_-_550582.jpg/1920px-VIEW_SOUTHEAST_TOWARD_DELTA_JUNCTION._THIS_SMALL_TOWN_LIES_AT_THE_MAIN_HIGHWAY_INTERSECTION_OF_THE_ALASKA_HIGHWAY..._-_NARA_-_550582.jpg"
echo town_aerial1.jpg done
timeout /t 3 /nobreak >nul
echo.
echo ALL DONE - check tnpix folder. Each file should be 50KB+ (not 3KB).
pause