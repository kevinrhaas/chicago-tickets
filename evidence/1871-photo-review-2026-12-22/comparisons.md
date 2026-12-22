# 1871 picture comparisons · 22 December 2026

On [dev at b68fbe2409](https://github.com/kevinrhaas/chicago/commit/b68fbe2409), 66 of 110 saved views still match. Recheck the 44 below across 42 subjects. A changed model or scene invalidates the earlier comparison. Only a fresh comparison can establish a visual discrepancy.

From chicago/4d, run `node tools/image_gate.mjs --check` and select subject IDs ending in `_1871`. This includes older cameras with no scene field and excludes other years citing an 1871 publication. [All 110 records](views.csv) include the camera and match paths. This is a record check. It does not rerender the views.

Start with the four group changes. Render all members from the same camera before judging an individual building. Then work through the changed models. Use `node tools/photo_match.mjs <camera_path>` and inspect the paired image. Record discrepancies, their evidence and tolerance in the corresponding match file. Keep October 8 separate from post-fire evidence. Do not count a refreshed file as a match without inspection.

| Subject | Saved camera | Reason to repeat |
|---|---|---|
| Fassetts Art Gallery | [newberry_1421](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/fassetts_art_gallery_1871/newberry_1421.json) | group or placement |
| Matteson House | [jevne_almini_p72](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/matteson_house_1871/jevne_almini_p72.json) | group or placement |
| Randolph Front West Of Woods Museum | [jevne_almini_p72](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/randolph_front_west_of_woods_museum_1871/jevne_almini_p72.json) | group or placement |
| Trinity West Neighbour | [andreas_p670](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/trinity_west_neighbour_1871/andreas_p670.json) | group or placement |
| Academy Of Design | [andreas_p558](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/academy_of_design_1871/andreas_p558.json) | model |
| Adams House | [andreas_p504](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/adams_house_1871/andreas_p504.json) | model |
| Bigelow House | [newberry_clark_nl111hmx](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/bigelow_house_1871/newberry_clark_nl111hmx.json) | model |
| Briggs House | [kurz_1866](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/briggs_house_1871/kurz_1866.json) | model |
| Chicago Pumping Station | [loc_1s12375](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/chicago_pumping_station_1871/loc_1s12375.json) | model |
| Chicago Water Tower | [loc_1s12375](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/chicago_water_tower_1871/loc_1s12375.json) | model |
| Church Of The Messiah Wabash | [carbutt_179](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/church_of_the_messiah_wabash_1871/carbutt_179.json) | model |
| City Armory | [jevne_almini_p172](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/city_armory_1871/jevne_almini_p172.json) | model |
| Drake Block | [andreas_p574](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/drake_block_1871/andreas_p574.json) | model |
| Eighth Presbyterian Church | [jevne_almini_p184](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/eighth_presbyterian_church_1871/jevne_almini_p184.json) | model |
| First Baptist Church | [jevne_almini_p200](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/first_baptist_church_1871/jevne_almini_p200.json) | model |
| First Presbyterian Church | [andreas_p416](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/first_presbyterian_church_1871/andreas_p416.json) | model |
| First Presbyterian Church | [newberry_95](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/first_presbyterian_church_1871/newberry_95.json) | model |
| Grand Pacific Hotel | [newberry_clark_nl1z9o8](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/grand_pacific_hotel_1871/newberry_clark_nl1z9o8.json) | model |
| Holy Family Church | [loc_jevne_almini](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/holy_family_church_1871/loc_jevne_almini.json) | model |
| Holy Name Cathedral | [clark_prefire](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/holy_name_cathedral_1871/clark_prefire.json) | model |
| Honore Block | [andreas_p564](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/honore_block_1871/andreas_p564.json) | model |
| House Beside First Presbyterian | [newberry_95](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/house_beside_first_presbyterian_1871/newberry_95.json) | model |
| Ic Round House | [jevne_almini_p144](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/ic_round_house_1871/jevne_almini_p144.json) | model |
| Marine Bank Building | [jevne_almini_p204](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/marine_bank_building_1871/jevne_almini_p204.json) | model |
| Mercy Hospital | [andreas_p537](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/mercy_hospital_1871/andreas_p537.json) | model |
| Ogden House | [loc_3b04902](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/ogden_house_1871/loc_3b04902.json) | model |
| Palmer House | [andreas_p509](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/palmer_house_1871/andreas_p509.json) | model |
| Park Row | [carbutt_133](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/park_row_1871/carbutt_133.json) | model |
| Plymouth Congregational Church | [jevne_almini_p120](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/plymouth_congregational_church_1871/jevne_almini_p120.json) | model |
| Post Office Custom House | [andreas_p385](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/post_office_custom_house_1871/andreas_p385.json) | model |
| Post Office Custom House | [loc_1s12362](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/post_office_custom_house_1871/loc_1s12362.json) | model |
| Randolph Fronts East Of Woods Museum | [jevne_almini_p72](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/randolph_fronts_east_of_woods_museum_1871/jevne_almini_p72.json) | model |
| Second Baptist Church | [jevne_almini_p108](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/second_baptist_church_1871/jevne_almini_p108.json) | model |
| Second Presbyterian Church | [newberry_clark_prefire](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/second_presbyterian_church_1871/newberry_clark_prefire.json) | model |
| Sherman House | [loc_1s12371](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/sherman_house_1871/loc_1s12371.json) | model |
| Soldiers Home | [jevne_almini_p124](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/soldiers_home_1871/jevne_almini_p124.json) | model |
| St James Episcopal Church | [greene_stereo](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/st_james_episcopal_church_1871/greene_stereo.json) | model |
| Third Presbyterian Church | [jevne_almini_p152](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/third_presbyterian_church_1871/jevne_almini_p152.json) | model |
| Trinity Episcopal Church | [jevne_almini_p60](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/trinity_episcopal_church_1871/jevne_almini_p60.json) | model |
| Union Park Congregational Church | [clark_1661](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/union_park_congregational_church_1871/clark_1661.json) | model |
| Unity Church Unitarian | [clark_ruins](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/unity_church_unitarian_1871/clark_ruins.json) | model |
| University Of Chicago | [uchicago_apf2_05358](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/university_of_chicago_1871/uchicago_apf2_05358.json) | model |
| Wabash Avenue Methodist Church | [jevne_almini_p28](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/wabash_avenue_methodist_church_1871/jevne_almini_p28.json) | model |
| Woods Museum | [jevne_almini_p72](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/data/reference_views/woods_museum_1871/jevne_almini_p72.json) | model |
