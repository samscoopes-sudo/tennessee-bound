@echo off
REM Tennessee Bound B-roll - RESUMABLE + THROTTLED
REM Re-run as many times as needed; it skips files already >40KB and retries only failures.
setlocal enabledelayedexpansion
if not exist tnpix mkdir tnpix
set GOOD=0
set BAD=0

call :get smokies1 "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Smoky_Mountain_Vista_from_Andrews_Bald.JPG/1920px-Smoky_Mountain_Vista_from_Andrews_Bald.JPG"
call :get smokies2 "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/View_east_from_Clingman%27s_Dome_GSMNP_NC1.jpg/1920px-View_east_from_Clingman%27s_Dome_GSMNP_NC1.jpg"
call :get smokies3 "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Blue_Ridge_%28Great_Smoky_Mountains%2C_Tennessee%2C_USA%29_1.jpg/1920px-Blue_Ridge_%28Great_Smoky_Mountains%2C_Tennessee%2C_USA%29_1.jpg"
call :get fallcolor1 "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/On_a_fallen_tree_in_the_autumn_%28Unsplash%29.jpg/1920px-On_a_fallen_tree_in_the_autumn_%28Unsplash%29.jpg"
call :get fallcolor2 "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Fall_Colors_in_the_Appalachian_Mountains_%28MODIS%29.jpg/1920px-Fall_Colors_in_the_Appalachian_Mountains_%28MODIS%29.jpg"
call :get overlook1 "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Entrance_to_Point_Park%2C_Lookout_Mountain%2C_Chattanooga%2C_Tennessee_%2865882%29.jpg/1920px-Entrance_to_Point_Park%2C_Lookout_Mountain%2C_Chattanooga%2C_Tennessee_%2865882%29.jpg"
call :get sunrise1 "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Sunrise_as_seen_from_parking_area_at_Clingman%27s_Dome%2C_Great_Smoky_Mountains_National_Park_%2869941%29.jpg/1920px-Sunrise_as_seen_from_parking_area_at_Clingman%27s_Dome%2C_Great_Smoky_Mountains_National_Park_%2869941%29.jpg"
call :get lake1 "https://upload.wikimedia.org/wikipedia/commons/6/63/Norris-lake-marina-tn1.jpg"
call :get lake2 "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Centennial_Park%2C_Lake_Watauga_1.JPG/1920px-Centennial_Park%2C_Lake_Watauga_1.JPG"
call :get river1 "https://upload.wikimedia.org/wikipedia/commons/8/87/Cumberland_River_watershed.jpg"
call :get river2 "https://upload.wikimedia.org/wikipedia/commons/f/f5/East_Fork_of_the_Pigeon_River.png"
call :get bluff1 "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Fort_Nashborough_History_Center_2022.jpg/1920px-Fort_Nashborough_History_Center_2022.jpg"
call :get waterfall1 "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Fall_Creek_Falls_July_2021_-_4.png/1920px-Fall_Creek_Falls_July_2021_-_4.png"
call :get farm1 "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Prime_farmland_of_the_Loosahatchie_and_Wolf_Rivers_in_Tennessee_and_Mississippi_LOC_81692297.jpg/1920px-Prime_farmland_of_the_Loosahatchie_and_Wolf_Rivers_in_Tennessee_and_Mississippi_LOC_81692297.jpg"
call :get farm2 "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Cantilever_barn_%2872724%29.jpg/1920px-Cantilever_barn_%2872724%29.jpg"
call :get farm3 "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Farm-powells-crossroads-tn1.jpg/1920px-Farm-powells-crossroads-tn1.jpg"
call :get countryside1 "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/%22Sevier_County%2C_Tennessee._This_view_reveals_the_rolling_landscape._Many_farms_have_a_little_level_land_and_much_of..._-_NARA_-_532632.jpg/1920px-%22Sevier_County%2C_Tennessee._This_view_reveals_the_rolling_landscape._Many_farms_have_a_little_level_land_and_much_of..._-_NARA_-_532632.jpg"
call :get franklin1 "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/City_of_Franklin_2018.jpg/1920px-City_of_Franklin_2018.jpg"
call :get franklin2 "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Adams_Street_Historic_District_04.jpg/1920px-Adams_Street_Historic_District_04.jpg"
call :get downtown1 "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Main_Street%2C_Jonesborough%2C_TN.jpg/1920px-Main_Street%2C_Jonesborough%2C_TN.jpg"
call :get downtown2 "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Depot_Street_-_Greeneville.jpg/1920px-Depot_Street_-_Greeneville.jpg"
call :get downtown3 "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Wisconsin_State_Capitol%2C_Capitol_Square%2C_Madison%2C_WI_%2852734365438%29.jpg/1920px-Wisconsin_State_Capitol%2C_Capitol_Square%2C_Madison%2C_WI_%2852734365438%29.jpg"
call :get newport1 "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Newport_Tennessee_City_Hall.jpg/1920px-Newport_Tennessee_City_Hall.jpg"
call :get celina1 "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Celina-City-Hall-tn1.jpg/1920px-Celina-City-Hall-tn1.jpg"
call :get courthouse1 "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/TN-PE-County_Courthouse-IMG_1279.jpg/1920px-TN-PE-County_Courthouse-IMG_1279.jpg"
call :get house1 "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/The_Old_Mill_Farmhouse_Kitchen_-_January_2024_04.jpg/1920px-The_Old_Mill_Farmhouse_Kitchen_-_January_2024_04.jpg"
call :get house2 "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Tom-cassidy-house-tn1.jpg/1920px-Tom-cassidy-house-tn1.jpg"
call :get house3 "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/2872_Port_Charlotte_Drive.jpg/1920px-2872_Port_Charlotte_Drive.jpg"
call :get forsale1 "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Heart_%26_Home_Real_Estate_For_Sale_Sign.jpg/1920px-Heart_%26_Home_Real_Estate_For_Sale_Sign.jpg"
call :get residential1 "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/DFC_2169_Quiet_residential_street_in_a_small_town_lined_with_houses_potted_plants_and_overhead_utility_wires_on_a_cloudy_day.jpg/1920px-DFC_2169_Quiet_residential_street_in_a_small_town_lined_with_houses_potted_plants_and_overhead_utility_wires_on_a_cloudy_day.jpg"
call :get cabin1 "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Ephraim_%26_Minerva_Bales_Log_Cabin_-_GSMNP_-_April_18%2C_2014.jpg/1920px-Ephraim_%26_Minerva_Bales_Log_Cabin_-_GSMNP_-_April_18%2C_2014.jpg"
call :get road1 "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Cherohala-skyway-fall-tn2.jpg/1920px-Cherohala-skyway-fall-tn2.jpg"
call :get road2 "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/US_220_sb_approaching_Fairground_Road%2C_Mackeyville%2C_PA%2C_July_2023.jpg/1920px-US_220_sb_approaching_Fairground_Road%2C_Mackeyville%2C_PA%2C_July_2023.jpg"
call :get road3 "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/%22The_Pyles_homestead_on_the_Andersonville%2C_Tennessee%2C_road.%22_-_NARA_-_532653.jpg/1920px-%22The_Pyles_homestead_on_the_Andersonville%2C_Tennessee%2C_road.%22_-_NARA_-_532653.jpg"
call :get road4 "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Newfound_Gap_%2818886595%29.jpeg/1920px-Newfound_Gap_%2818886595%29.jpeg"
call :get road5 "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/London_Peak_%2834543685625%29.jpg/1920px-London_Peak_%2834543685625%29.jpg"
call :get senior1 "https://upload.wikimedia.org/wikipedia/commons/1/1b/Elderly_couple_%281527966%29.jpg"
call :get senior2 "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Retired_couple_walking_on_Onesmoor_Road_-_geograph.org.uk_-_6762827.jpg/1920px-Retired_couple_walking_on_Onesmoor_Road_-_geograph.org.uk_-_6762827.jpg"
call :get senior3 "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Tabu%2C_Myanmar%2C_Senior_woman_smoking%2C_Village_life.jpg/1920px-Tabu%2C_Myanmar%2C_Senior_woman_smoking%2C_Village_life.jpg"
call :get senior4 "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/India_-_Delhi_portrait_of_a_man_-_4780.jpg/1920px-India_-_Delhi_portrait_of_a_man_-_4780.jpg"
call :get senior5 "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Community_Center-Senior_Center%2C_Blooming_Prairie%2C_MN.jpg/1920px-Community_Center-Senior_Center%2C_Blooming_Prairie%2C_MN.jpg"
call :get senior6 "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/A_woman_supporting_herself_with_a_walking_frame.jpg/1920px-A_woman_supporting_herself_with_a_walking_frame.jpg"
call :get hospital1 "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/View_of_the_old_base_building_from_the_Maternity_Unit_in_the_Wagga_Wagga_Rural_Referral_Hospital_%281%29.jpg/1920px-View_of_the_old_base_building_from_the_Maternity_Unit_in_the_Wagga_Wagga_Rural_Referral_Hospital_%281%29.jpg"
call :get hospital2 "https://upload.wikimedia.org/wikipedia/commons/3/32/Cook_County_Hospital%2C_Chicago_postcard_%28Front%29.png"
call :get hospital3 "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Ellis_Island_hospital_window_mural_%2801897%29.jpg/1920px-Ellis_Island_hospital_window_mural_%2801897%29.jpg"
call :get hospital4 "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Entrance_to_VacaValley_Hospital_and_Emergency_Room.tif/lossy-page1-1920px-Entrance_to_VacaValley_Hospital_and_Emergency_Room.tif.jpg"
call :get hospital5 "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Corridor_on_the_second_level_-_N%C3%84L_hospital_1.jpg/1920px-Corridor_on_the_second_level_-_N%C3%84L_hospital_1.jpg"
call :get er1 "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Emergency_Department_Connolly_Hospital_Blanchardstown_%282022%29.jpg/1920px-Emergency_Department_Connolly_Hospital_Blanchardstown_%282022%29.jpg"
call :get ambulance1 "https://upload.wikimedia.org/wikipedia/commons/0/09/American_Ambulance_-2%C3%A9me_bataille_de_la_Marne_-_Saint_Gengoulph_poste_secours_-_%28photo_VestPocket_Kodak_Marius_Vasse_1891-1987%29_%285163911324%29.jpg"
call :get ambulance2 "https://upload.wikimedia.org/wikipedia/commons/b/b8/Cleveland_Ohio_Emergency_Medical_Service_International_ambulance_-_14178270376.jpg"
call :get ambulance3 "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/US_Navy_030724-M-7691C-006_Paramedics_from_Fairfax_County%2C_Va.%2C_Fire_and_Rescue_move_a_casualty_from_a_gurney_to_a_stretcher_for_transportation_to_a_local_hospital_during_Exercise_Gallant_Fox_outside_of_the_Pentagon.jpg/1920px-thumbnail.jpg"
call :get ambulance4 "https://upload.wikimedia.org/wikipedia/commons/9/9c/In_rural_Indonesia_USAID_convened_local_governments_and_businesses_to_develop_off-road_ambulances_that_get_women_to_the_hospital_in_time%2C_no_matter_how_tough_the_terrain_%283%29.jpg"
call :get doctor1 "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Doctor_Patient_%28NIH_BioArt_130%29.png/1920px-Doctor_Patient_%28NIH_BioArt_130%29.png"
call :get doctor2 "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Rural_dental_clinic_%286202557892%29.jpg/1920px-Rural_dental_clinic_%286202557892%29.jpg"
call :get doctor3 "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/The_Stethoscope%2C_Peru.jpg/1920px-The_Stethoscope%2C_Peru.jpg"
call :get doctor4 "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Chinese_drug_store_and_doctor%27s_office%2C_ca.1900_%28CHS-2529%29.jpg/1920px-Chinese_drug_store_and_doctor%27s_office%2C_ca.1900_%28CHS-2529%29.jpg"
call :get nurse1 "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Capt._Della_H._Raney%2C_Army_Nurse_Corps%2C_who_now_heads_the_nursing_staff_at_the_station_hospital_at_Camp_Beale%2C_CA_-_NARA_-_535942.jpg/1920px-Capt._Della_H._Raney%2C_Army_Nurse_Corps%2C_who_now_heads_the_nursing_staff_at_the_station_hospital_at_Camp_Beale%2C_CA_-_NARA_-_535942.jpg"
call :get moving1 "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Men_in_Jerusalem_moving_truck.jpg/1920px-Men_in_Jerusalem_moving_truck.jpg"
call :get money1 "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Hundred_dollar_bill_01.jpg/1920px-Hundred_dollar_bill_01.jpg"
call :get welcome1 "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Tennessee_Welcome_Sign_%28I-65_Southbound%29.jpg/1920px-Tennessee_Welcome_Sign_%28I-65_Southbound%29.jpg"
call :get seattle1 "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/SeattleI5Skyline.jpg/1920px-SeattleI5Skyline.jpg"
call :get realestate_web1 "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Baist%27s_real_estate_atlas_of_surveys_of_Denver%2C_Col._%28Index_Map%29_-_DPLA_-_0f43ff81694123bd6876fd1120930a49.jpg/1920px-Baist%27s_real_estate_atlas_of_surveys_of_Denver%2C_Col._%28Index_Map%29_-_DPLA_-_0f43ff81694123bd6876fd1120930a49.jpg"
call :get map_app1 "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Olkhon_Island%2C_GPS_navigation%2C_Smartphone%2C_Lake_Baikal%2C_Russia.jpg/1920px-Olkhon_Island%2C_GPS_navigation%2C_Smartphone%2C_Lake_Baikal%2C_Russia.jpg"
call :get snow_road1 "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Road_and_snowy_mountains%2C_Road_1%2C_eastern_Iceland%2C_July_2019.jpg/1920px-Road_and_snowy_mountains%2C_Road_1%2C_eastern_Iceland%2C_July_2019.jpg"
call :get fog1 "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Sk%C3%BAtu%C3%A1_valley_seen_from_Siglufj%C3%B6r%C3%B0ur_%282024%29.jpg/1920px-Sk%C3%BAtu%C3%A1_valley_seen_from_Siglufj%C3%B6r%C3%B0ur_%282024%29.jpg"
call :get plateau1 "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/US-41A-Cumberland-Plateau-tn1.jpg/1920px-US-41A-Cumberland-Plateau-tn1.jpg"
call :get forest1 "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Fallen_wood_on_a_hardwood_forest_floor_under_green_canopy%2C_Potawatomi_State_Park%2C_Wisconsin.jpg/1920px-Fallen_wood_on_a_hardwood_forest_floor_under_green_canopy%2C_Potawatomi_State_Park%2C_Wisconsin.jpg"
call :get porch1 "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Crossfold_-_ruined_farmhouse_with_porch_-_geograph.org.uk_-_3016688.jpg/1920px-Crossfold_-_ruined_farmhouse_with_porch_-_geograph.org.uk_-_3016688.jpg"
call :get churches1 "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Beth-Salem-Presbyterian-Church-tn1.jpg/1920px-Beth-Salem-Presbyterian-Church-tn1.jpg"
call :get town_aerial1 "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/VIEW_SOUTHEAST_TOWARD_DELTA_JUNCTION._THIS_SMALL_TOWN_LIES_AT_THE_MAIN_HIGHWAY_INTERSECTION_OF_THE_ALASKA_HIGHWAY..._-_NARA_-_550582.jpg/1920px-VIEW_SOUTHEAST_TOWARD_DELTA_JUNCTION._THIS_SMALL_TOWN_LIES_AT_THE_MAIN_HIGHWAY_INTERSECTION_OF_THE_ALASKA_HIGHWAY..._-_NARA_-_550582.jpg"
echo.
echo ================================
echo Good (>40KB): !GOOD!   Still-missing: !BAD!
echo If any missing, wait ~15 min and run this again.
echo ================================
pause
goto :eof

:get
set f=tnpix\%~1.jpg
if exist "%f%" (for %%A in ("%f%") do if %%~zA GTR 40000 (echo [skip] %~1 already ok& set /a GOOD+=1& goto :eof))
curl.exe -s -L -A "Mozilla/5.0" -o "%f%" %2
set SZ=0
if exist "%f%" (for %%A in ("%f%") do set SZ=%%~zA)
if !SZ! GTR 40000 (echo [ok]   %~1  !SZ! bytes& set /a GOOD+=1) else (echo [FAIL] %~1  !SZ! bytes& set /a BAD+=1& if exist "%f%" del "%f%")
timeout /t 7 /nobreak >nul
goto :eof