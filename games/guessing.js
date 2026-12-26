/* ============================================================================
   CHIFCHAF Lazy Game Module — guessing (Phase 13 · v239)
   Loaded on demand via CHIF.loader.load('guessing')
   ============================================================================ */
export function initGame(H){
  const CHIF = window.CHIF;
  const {
    db, ref, get, set, update, remove, onValue, BUILD,
    app, esc, CHIF_AVATARS, CHIF_CHAT_ROOT, ChifChat, UNO_AV_COLORS, admGetVisibleSectionItems, admRenderHubButtonsHtml,
    admRenderModal, bgClearAnim, bgEsc, bgMain, bgRankRows, bgRecordWin, bgStopAi, cahStopAll,
    catApplyHomeUi, catShowToast, cgFlushFlights, cgHideRemoteDragDom, cgQueueFlight, cgStop, cgSyncRemoteDragDom, chifAcctAddCoins,
    chifAcctPersist, chifActivePlayersMap, chifApplyGameModeClasses, chifAvatarDataUrl, chifAwardMatchCoins, chifCoinSvg, chifFailoverCancel, chifFailoverRun,
    chifGetEcon, chifGetPackCost, chifGmFabHtml, chifGmRenderMenuModal, chifIsFamilySafe, chifIsPermErr, chifIsTvDevice, chifLaunchGameKey,
    chifMergeLocalClaims, chifNormId, chifNovaHubHeroHtml, chifPreferTranslated, chifPushPresenceNow, chifQrLobbyCardHtml, chifRewardFromMafia, chifRewardFromScoreMap,
    chifRewardFromScores, chifSaveLocalAcct, chifSaveLocalClaims, chifSetGameOrient, chifShowFamilyBlockedToast, chifSmartDirectJoin, chifStatsTrackRoom, chifUidJitterMs,
    clearSession, doStopAll, ek2TriggerFx, ekShuf, ekStopAll, ekUid, fsButtonsHtml, fsEnter,
    fsExit, getProfile, indStopAll, jhStopAll, profileFieldHtml, qgAwardLocalQuickGame, queueDraw, renderToApp,
    rkAutoRecordNamedWinner, rkOpenModal, rkRowsFor, saveSession, stopPresence, trackPresence, tvGroupSeats, tvLiveToggleBtnHtml,
    tvLobbyControlsHtml, tvPartyApplyClasses, tvPartyClearClasses, tvPartyCtrlBarHtml, tvPartyLobbyCardHtml, tvPartyLobbyRowHtml, tvPartySlotCardHtml, tvPartyTopbarHtml,
    tvResolveSides
  } = H;

// ============================================================================
// v140: WORLD GUESSING GAMES HUB (196 FLAGS · 196 COUNTRIES · 55 LANGUAGES · 144 PLACES)
// Solo (Blitz & 3-Heart Endless), Pass & Play Party, and Live Online Rooms!
// ============================================================================
const GG_COUNTRIES=[["gb","United Kingdom","بریتانیا","London","EU",54.0,-2.0,1,"Island nation of Big Ben, double-decker buses, and tea"],["fr","France","فرانسه","Paris","EU",46.2,2.2,1,"Home to the Eiffel Tower, the Louvre, and croissants"],["de","Germany","آلمان","Berlin","EU",51.2,10.4,1,"Famous for the Autobahn, Oktoberfest, and Black Forest"],["it","Italy","ایتالیا","Rome","EU",42.8,12.8,1,"Boot-shaped peninsula of pizza, Venice canals, and the Colosseum"],["es","Spain","اسپانیا","Madrid","EU",40.4,-3.7,1,"Land of flamenco, paella, and Gaudi's Barcelona"],["pt","Portugal","پرتغال","Lisbon","EU",39.4,-8.2,1,"Atlantic coast nation famous for pastel de nata and tile art"],["nl","Netherlands","هلند","Amsterdam","EU",52.1,5.3,1,"Flat country of windmills, tulips, bicycles, and canals"],["be","Belgium","بلژیک","Brussels","EU",50.5,4.5,1,"Known for waffles, pralines, comic books, and EU headquarters"],["ch","Switzerland","سوئیس","Bern","EU",46.8,8.2,1,"Alpine nation of precision watches, banking, and Toblerone"],["at","Austria","اتریش","Vienna","EU",47.5,14.5,1,"Classical music hub of Mozart, ski slopes, and strudel"],["se","Sweden","سوئد","Stockholm","EU",60.1,18.6,1,"Nordic homeland of IKEA, ABBA, and the Nobel Prizes"],["no","Norway","نروژ","Oslo","EU",60.5,8.5,1,"Land of dramatic deep fjords, Vikings, and midnight sun"],["dk","Denmark","دانمارک","Copenhagen","EU",56.3,9.5,1,"Birthplace of LEGO, Hans Christian Andersen, and hygge"],["fi","Finland","فنلاند","Helsinki","EU",61.9,25.7,1,"Land of a thousand lakes, saunas, and Santa Claus Village"],["is","Iceland","ایسلند","Reykjavik","EU",64.9,-19.0,1,"Volcanic island of geysers, glaciers, and Blue Lagoon"],["ie","Ireland","ایرلند","Dublin","EU",53.4,-8.2,1,"The Emerald Isle of shamrocks, Cliffs of Moher, and pubs"],["gr","Greece","یونان","Athens","EU",39.1,21.8,1,"Cradle of the Olympics, Acropolis, and white-and-blue islands"],["pl","Poland","لهستان","Warsaw","EU",51.9,19.1,1,"Central European nation of pierogi, Krakow, and Baltic amber"],["cz","Czechia","چک","Prague","EU",49.8,15.5,2,"Bohemian country of medieval bridges, castles, and pilsner"],["hu","Hungary","مجارستان","Budapest","EU",47.2,19.5,2,"Danube nation of thermal baths, paprika, and Rubik's Cube"],["ro","Romania","رومانی","Bucharest","EU",45.9,25.0,2,"Carpathian nation home to Transylvania and Bran Castle"],["bg","Bulgaria","بلغارستان","Sofia","EU",42.7,25.5,2,"Balkan land of the Valley of Roses and Black Sea resorts"],["hr","Croatia","کرواسی","Zagreb","EU",45.1,15.2,1,"Adriatic coastline of Dubrovnik walls and over 1,000 islands"],["rs","Serbia","صربستان","Belgrade","EU",44.0,21.0,2,"Balkan crossroads where the Sava meets the Danube"],["ua","Ukraine","اوکراین","Kyiv","EU",48.4,31.2,1,"Vast breadbasket of golden sunflower fields and gilded domes"],["ru","Russia","روسیه","Moscow","EU",61.5,105.3,1,"World's largest country spanning 11 time zones and Siberia"],["tr","Turkey","ترکیه","Ankara","EU",39.0,35.2,1,"Bridges Europe and Asia; famed for Istanbul, baklava, and Cappadocia"],["sk","Slovakia","اسلواکی","Bratislava","EU",48.7,19.7,2,"Mountainous country with the High Tatras and over 100 castles"],["si","Slovenia","اسلوونی","Ljubljana","EU",46.1,15.0,2,"Alpine gem famous for emerald Lake Bled and dragon bridges"],["ba","Bosnia and Herzegovina","بوسنی و هرزگوین","Sarajevo","EU",43.9,17.7,2,"Home to Mostar's Ottoman stone bridge and Dinaric Alps"],["al","Albania","آلبانی","Tirana","EU",41.2,20.2,2,"Balkan nation with a red double-headed eagle flag and Riviera"],["mk","North Macedonia","مقدونیه شمالی","Skopje","EU",41.6,21.7,3,"Landlocked Balkan country home to ancient Lake Ohrid"],["me","Montenegro","مونته‌نگرو","Podgorica","EU",42.7,19.4,3,"Named 'Black Mountain', famed for the fjord-like Bay of Kotor"],["ee","Estonia","استونی","Tallinn","EU",58.6,25.0,2,"Digital-first Baltic nation with a fairytale medieval old town"],["lv","Latvia","لتونی","Riga","EU",56.9,24.6,2,"Baltic nation known for Art Nouveau architecture and pine coasts"],["lt","Lithuania","لیتوانی","Vilnius","EU",55.2,23.9,2,"Southernmost Baltic state famous for basketball and Hill of Crosses"],["by","Belarus","بلاروس","Minsk","EU",53.7,27.9,2,"Eastern European land of vast ancient forests and European bison"],["md","Moldova","مولداوی","Chisinau","EU",47.4,28.4,3,"Wine-producing country between Romania and Ukraine"],["lu","Luxembourg","لوکزامبورگ","Luxembourg City","EU",49.8,6.1,2,"Wealthy grand duchy with free nationwide public transport"],["mt","Malta","مالت","Valletta","EU",35.9,14.4,2,"Sunny Mediterranean archipelago of golden limestone fortresses"],["cy","Cyprus","قبرس","Nicosia","EU",35.1,33.4,2,"Eastern Mediterranean island whose flag displays its own map"],["mc","Monaco","موناکو","Monaco","EU",43.7,7.4,2,"Glamorous Riviera microstate of F1 street racing and Monte Carlo"],["ad","Andorra","آندورا","Andorra la Vella","EU",42.5,1.5,3,"Tiny ski-resort principality tucked high in the Pyrenees"],["li","Liechtenstein","لیختن‌اشتاین","Vaduz","EU",47.2,9.5,3,"Doubly landlocked Alpine microstate between Switzerland and Austria"],["sm","San Marino","سان مارینو","San Marino","EU",43.9,12.5,3,"Mountaintop republic completely surrounded by Italy"],["va","Vatican City","واتیکان","Vatican City","EU",41.9,12.5,2,"World's smallest sovereign state, home to St. Peter's Basilica"],["ir","Iran","ایران","Tehran","AS",32.4,53.7,1,"Land of Persepolis, saffron, Persian carpets, and turquoise domes"],["jp","Japan","ژاپن","Tokyo","AS",36.2,138.3,1,"Land of the Rising Sun, cherry blossoms, bullet trains, and sushi"],["kr","South Korea","کره جنوبی","Seoul","AS",35.9,127.8,1,"Tech powerhouse of K-pop, kimchi, and Gyeongbokgung Palace"],["kp","North Korea","کره شمالی","Pyongyang","AS",40.3,127.5,2,"Northern half of the Korean Peninsula bordering China"],["cn","China","چین","Beijing","AS",35.9,104.2,1,"Home to the Great Wall, giant pandas, and the Forbidden City"],["in","India","هند","New Delhi","AS",20.6,78.9,1,"Land of the Taj Mahal, Bollywood, spices, and cricket"],["pk","Pakistan","پاکستان","Islamabad","AS",30.4,69.3,1,"Home to K2, the second-highest mountain on Earth"],["af","Afghanistan","افغانستان","Kabul","AS",33.9,67.7,2,"Mountainous crossroads of the Hindu Kush and lapis lazuli"],["sa","Saudi Arabia","عربستان سعودی","Riyadh","AS",23.9,45.1,1,"Largest Arabian Peninsula country with vast desert dunes"],["ae","United Arab Emirates","امارات متحده عربی","Abu Dhabi","AS",23.4,53.8,1,"Home to Dubai's Burj Khalifa and futuristic skylines"],["qa","Qatar","قطر","Doha","AS",25.3,51.2,1,"Gulf peninsula with a maroon serrated flag; hosted World Cup 2022"],["kw","Kuwait","کویت","Kuwait City","AS",29.3,47.5,2,"Oil-rich Gulf state famous for its iconic water towers"],["bh","Bahrain","بحرین","Manama","AS",26.1,50.5,2,"Island kingdom in the Persian Gulf hosting an F1 night race"],["om","Oman","عمان","Muscat","AS",21.5,55.9,2,"Arabian coastal sultanate of forts, wadis, and frankincense"],["ye","Yemen","یمن","Sana'a","AS",15.6,48.5,2,"Southern Arabian country home to Socotra's dragon blood trees"],["iq","Iraq","عراق","Baghdad","AS",33.2,43.7,1,"Land of ancient Mesopotamia between the Tigris and Euphrates"],["sy","Syria","سوریه","Damascus","AS",34.8,38.9,2,"Home to Damascus, one of the oldest continuously inhabited cities"],["lb","Lebanon","لبنان","Beirut","AS",33.9,35.9,1,"Mediterranean country featuring a green cedar tree on its flag"],["jo","Jordan","اردن","Amman","AS",30.6,36.2,1,"Home to the rose-red rock city of Petra and Wadi Rum"],["il","Israel","اسرائیل","Jerusalem","AS",31.0,34.8,1,"Mediterranean country on the shores of the Dead Sea"],["ps","Palestine","فلسطین","Ramallah","AS",31.9,35.2,2,"Historic Levant land of olive groves and ancient Bethlehem"],["th","Thailand","تایلند","Bangkok","AS",15.9,100.9,1,"Land of golden temples, tuk-tuks, pad thai, and tropical islands"],["vn","Vietnam","ویتنام","Hanoi","AS",14.1,108.3,1,"Home to limestone Ha Long Bay, pho, and lantern-lit Hoi An"],["id","Indonesia","اندونزی","Jakarta","AS",-0.8,113.9,1,"World's largest archipelago of 17,000+ islands including Bali"],["my","Malaysia","مالزی","Kuala Lumpur","AS",4.2,101.9,1,"Famous for the Petronas Twin Towers and Borneo rainforests"],["sg","Singapore","سنگاپور","Singapore","AS",1.35,103.8,1,"Futuristic island city-state of Marina Bay and Supertree Grove"],["ph","Philippines","فیلیپین","Manila","AS",12.9,121.8,1,"7,600+ Pacific islands famous for Palawan lagoons and jeepneys"],["kh","Cambodia","کامبوج","Phnom Penh","AS",12.6,104.9,2,"Home to Angkor Wat, whose temple appears on its national flag"],["la","Laos","لائوس","Vientiane","AS",19.9,102.5,3,"Only landlocked country in Southeast Asia, along the Mekong"],["mm","Myanmar","میانمار","Naypyidaw","AS",21.9,95.9,2,"Land of thousands of ancient golden pagodas in Bagan"],["bd","Bangladesh","بنگلادش","Dhaka","AS",23.7,90.4,2,"Lush river delta home to the Sundarbans mangrove forest"],["lk","Sri Lanka","سری‌لانکا","Colombo","AS",7.9,80.8,2,"Teardrop island famous for Ceylon tea and a golden lion flag"],["np","Nepal","نپال","Kathmandu","AS",28.4,84.1,1,"Himalayan nation of Mount Everest with the only non-rectangular flag"],["bt","Bhutan","بوتان","Thimphu","AS",27.5,90.4,2,"Thunder Dragon kingdom that measures Gross National Happiness"],["mv","Maldives","مالدیو","Male","AS",3.2,73.2,2,"Indian Ocean paradise of turquoise coral atolls and water villas"],["mn","Mongolia","مغولستان","Ulaanbaatar","AS",46.9,103.8,2,"Land of endless steppe, nomadic yurts, and the Gobi Desert"],["kz","Kazakhstan","قزاقستان","Astana","AS",48.0,66.9,2,"World's largest landlocked country; home to Baikonur Cosmodrome"],["uz","Uzbekistan","ازبکستان","Tashkent","AS",41.4,64.6,2,"Silk Road heartland of Samarkand's turquoise tilework"],["tm","Turkmenistan","ترکمنستان","Ashgabat","AS",38.9,59.6,3,"Central Asian desert nation with the fiery Darvaza gas crater"],["kg","Kyrgyzstan","قرقیزستان","Bishkek","AS",41.2,74.8,3,"High-altitude Tian Shan mountains and yurt-top sun flag"],["tj","Tajikistan","تاجیکستان","Dushanbe","AS",38.9,71.3,3,"Persian-speaking Pamir Mountain nation in Central Asia"],["az","Azerbaijan","آذربایجان","Baku","AS",40.1,47.6,2,"Land of Fire on the Caspian Sea with futuristic Flame Towers"],["am","Armenia","ارمنستان","Yerevan","AS",40.1,45.0,2,"Ancient Caucasus highland nation facing snow-capped Mount Ararat"],["ge","Georgia","گرجستان","Tbilisi","AS",42.3,43.4,2,"Caucasus birthplace of wine with a five-cross white and red flag"],["bn","Brunei","برونئی","Bandar Seri Begawan","AS",4.5,114.7,3,"Tiny oil-rich sultanate on the island of Borneo"],["tl","Timor-Leste","تیمور شرقی","Dili","AS",-8.9,125.7,3,"Young Southeast Asian island nation sharing Timor with Indonesia"],["tw","Taiwan","تایوان","Taipei","AS",23.7,121.0,1,"Island famed for Taipei 101, night markets, and bubble tea"],["us","United States","آمریکا","Washington, D.C.","AM",39.8,-98.6,1,"Home to the Statue of Liberty, Grand Canyon, and Hollywood"],["ca","Canada","کانادا","Ottawa","AM",56.1,-106.3,1,"Maple-leaf nation of Niagara Falls, moose, and ice hockey"],["mx","Mexico","مکزیک","Mexico City","AM",23.6,-102.6,1,"Land of tacos, Mayan pyramids at Chichen Itza, and mariachi"],["br","Brazil","برزیل","Brasilia","AM",-14.2,-51.9,1,"Home to the Amazon rainforest, Rio Carnival, and samba football"],["ar","Argentina","آرژانتین","Buenos Aires","AM",-38.4,-63.6,1,"Land of tango, Patagonia glaciers, and World Cup legends"],["co","Colombia","کلمبیا","Bogota","AM",4.6,-74.3,1,"Famous for Andean coffee, emeralds, and colourful Cartagena"],["pe","Peru","پرو","Lima","AM",-9.2,-75.0,1,"Incan homeland of Machu Picchu, llamas, and ceviche"],["cl","Chile","شیلی","Santiago","AM",-35.7,-71.5,1,"Long ribbon-shaped nation stretching from Atacama Desert to Andes"],["ec","Ecuador","اکوادور","Quito","AM",-1.8,-78.2,2,"Named after the Equator; home to the Galápagos Islands"],["ve","Venezuela","ونزوئلا","Caracas","AM",6.4,-66.6,2,"Home to Angel Falls, the world's tallest uninterrupted waterfall"],["bo","Bolivia","بولیوی","Sucre","AM",-16.3,-63.6,2,"High-altitude Andean nation of mirror-like Salar de Uyuni"],["py","Paraguay","پاراگوئه","Asuncion","AM",-23.4,-58.4,3,"Landlocked South American country whose flag has two different sides"],["uy","Uruguay","اروگوئه","Montevideo","AM",-32.5,-55.8,2,"Coastal South American nation that won the very first World Cup"],["gy","Guyana","گویان","Georgetown","AM",4.9,-58.9,3,"Only English-speaking country on the South American mainland"],["sr","Suriname","سورینام","Paramaribo","AM",3.9,-56.0,3,"Lush rainforest nation on South America's northeast coast"],["cu","Cuba","کوبا","Havana","AM",21.5,-77.8,1,"Caribbean island of vintage 1950s cars, salsa, and cigars"],["jm","Jamaica","جامائیکا","Kingston","AM",18.1,-77.3,1,"Reggae music homeland of Bob Marley and world-record sprinters"],["do","Dominican Republic","جمهوری دومینیکن","Santo Domingo","AM",18.7,-70.2,2,"Caribbean resort nation sharing the island of Hispaniola"],["ht","Haiti","هائیتی","Port-au-Prince","AM",19.0,-72.3,2,"First independent nation in the Caribbean, on western Hispaniola"],["bs","Bahamas","باهاما","Nassau","AM",25.0,-77.4,2,"700 coral islands famous for swimming pigs and turquoise water"],["bb","Barbados","باربادوس","Bridgetown","AM",13.2,-59.5,2,"Eastern Caribbean island with a broken black trident on its flag"],["tt","Trinidad and Tobago","ترینیداد و توباگو","Port of Spain","AM",10.7,-61.2,2,"Twin-island Caribbean birthplace of steelpan music"],["cr","Costa Rica","کاستاریکا","San Jose","AM",9.7,-83.8,2,"Eco-tourism paradise of cloud forests, sloths, and volcanoes"],["pa","Panama","پاناما","Panama City","AM",8.5,-80.8,2,"Isthmus famous for its ship canal linking Atlantic and Pacific"],["gt","Guatemala","گواتمالا","Guatemala City","AM",15.8,-90.2,2,"Heart of Mayan civilization with Tikal temples and volcanoes"],["hn","Honduras","هندوراس","Tegucigalpa","AM",15.2,-86.2,3,"Central American nation with five blue stars on its flag"],["sv","El Salvador","السالوادور","San Salvador","AM",13.8,-88.9,3,"Smallest Central American country, known as the Land of Volcanoes"],["ni","Nicaragua","نیکاراگوئه","Managua","AM",12.9,-85.2,3,"Central American land of giant lakes and volcanic islands"],["bz","Belize","بلیز","Belmopan","AM",17.2,-88.5,3,"Home to the Great Blue Hole off its Caribbean barrier reef"],["ag","Antigua and Barbuda","آنتیگوا و باربودا","St. John's","AM",17.1,-61.8,3,"Caribbean island boasting 365 beaches — one for every day"],["dm","Dominica","دومینیکا","Roseau","AM",15.4,-61.4,3,"Nature Island whose flag features a rare purple parrot"],["gd","Grenada","گرنادا","St. George's","AM",12.1,-61.7,3,"Known as the Spice Isle with a nutmeg emblem on its flag"],["kn","Saint Kitts and Nevis","سنت کیتس و نویس","Basseterre","AM",17.3,-62.7,3,"Smallest sovereign nation in the Western Hemisphere"],["lc","Saint Lucia","سنت لوسیا","Castries","AM",13.9,-61.0,2,"Caribbean gem famous for the twin volcanic Pitons on its flag"],["vc","Saint Vincent and the Grenadines","سنت وینسنت و گرنادین‌ها","Kingstown","AM",13.2,-61.2,3,"Island chain featuring three green diamonds on its flag"],["eg","Egypt","مصر","Cairo","AF",26.8,30.8,1,"Land of the Great Pyramids, the Sphinx, and the Nile River"],["ma","Morocco","مراکش","Rabat","AF",31.8,-7.1,1,"North African jewel of Marrakech souks, blue Chefchaouen, and tagine"],["za","South Africa","آفریقای جنوبی","Pretoria","AF",-30.6,22.9,1,"Rainbow Nation of Table Mountain, Kruger safaris, and 3 capitals"],["ng","Nigeria","نیجریه","Abuja","AF",9.1,8.7,1,"Africa's most populous nation, hub of Afrobeats and Nollywood"],["ke","Kenya","کنیا","Nairobi","AF",-0.02,37.9,1,"East African safari capital of the Masai Mara and marathon champions"],["gh","Ghana","غنا","Accra","AF",7.9,-1.0,1,"West African cocoa powerhouse with a black star on its flag"],["et","Ethiopia","اتیوپی","Addis Ababa","AF",9.1,40.5,1,"Birthplace of coffee with its own 13-month calendar"],["tz","Tanzania","تانزانیا","Dodoma","AF",-6.4,34.9,2,"Home to Mount Kilimanjaro, the Serengeti, and Zanzibar"],["dz","Algeria","الجزایر","Algiers","AF",28.0,1.7,1,"Africa's largest country by area, stretching deep into the Sahara"],["tn","Tunisia","تونس","Tunis","AF",33.9,9.5,1,"Mediterranean country of ancient Carthage and Star Wars desert sets"],["ly","Libya","لیبی","Tripoli","AF",26.3,17.2,2,"Saharan Mediterranean country home to Roman ruins of Leptis Magna"],["sd","Sudan","سودان","Khartoum","AF",12.9,30.2,2,"Where the White and Blue Nile rivers meet, home to Meroe pyramids"],["ss","South Sudan","سودان جنوبی","Juba","AF",6.9,31.3,3,"World's youngest internationally recognized country (2011)"],["sn","Senegal","سنگال","Dakar","AF",14.5,-14.5,2,"West African coast home to pink Lake Retba and Teranga Lions"],["cm","Cameroon","کامرون","Yaounde","AF",7.4,12.4,2,"Often called 'Africa in miniature' for its diverse landscapes"],["ci","Ivory Coast","ساحل عاج","Yamoussoukro","AF",7.5,-5.5,2,"World's largest producer of cocoa beans"],["ug","Uganda","اوگاندا","Kampala","AF",1.4,32.3,2,"Pearl of Africa on Lake Victoria with a crested crane on its flag"],["rw","Rwanda","رواندا","Kigali","AF",-1.9,29.9,2,"Land of a Thousand Hills, famed for mountain gorillas"],["zw","Zimbabwe","زیمبابوه","Harare","AF",-19.0,29.2,2,"Home to the thunderous Victoria Falls and Great Zimbabwe ruins"],["zm","Zambia","زامبیا","Lusaka","AF",-13.1,27.8,3,"Southern African nation sharing Victoria Falls and copper mines"],["na","Namibia","نامیبیا","Windhoek","AF",-22.9,18.5,2,"Famous for towering red sand dunes of Sossusvlei and Skeleton Coast"],["bw","Botswana","بوتسوانا","Gaborone","AF",-22.3,24.7,2,"Home to the lush Okavango Delta and Kalahari Desert"],["mg","Madagascar","ماداگاسکار","Antananarivo","AF",-18.8,46.9,1,"Giant island of ring-tailed lemurs and baobab avenues"],["mu","Mauritius","موریس","Port Louis","AF",-20.3,57.5,2,"Indian Ocean island paradise once home to the dodo bird"],["sc","Seychelles","سیشل","Victoria","AF",-4.7,55.5,2,"Archipelago with a vibrant rainbow-ray flag and giant tortoises"],["ao","Angola","آنگولا","Luanda","AF",-11.2,17.9,2,"Southern African Atlantic nation with a machete & gear emblem"],["mz","Mozambique","موزامبیک","Maputo","AF",-18.7,35.5,2,"Long Indian Ocean coastline with a unique book & hoe flag"],["cd","DR Congo","کنگو دموکراتیک","Kinshasa","AF",-4.0,21.8,2,"Vast rainforest heart of Africa along the mighty Congo River"],["cg","Republic of the Congo","جمهوری کنگو","Brazzaville","AF",-0.2,15.8,3,"Central African nation separated from Kinshasa by one river"],["ml","Mali","مالی","Bamako","AF",17.6,-4.0,3,"Saharan nation of legendary ancient library city Timbuktu"],["ne","Niger","نیجر","Niamey","AF",17.6,8.1,3,"Sahel nation named after West Africa's principal river"],["td","Chad","چاد","N'Djamena","AF",15.5,18.7,3,"Central African desert country with a flag nearly identical to Romania's"],["bf","Burkina Faso","بورکینافاسو","Ouagadougou","AF",12.2,-1.6,3,"West African nation whose name means 'Land of Honest People'"],["bj","Benin","بنین","Porto-Novo","AF",9.3,2.3,3,"West African nation on the Gulf of Guinea, historic Dahomey"],["tg","Togo","توگو","Lome","AF",8.6,0.8,3,"Narrow West African country tucked between Ghana and Benin"],["gn","Guinea","گینه","Conakry","AF",9.9,-9.7,3,"West African coastal country rich in bauxite and highlands"],["gw","Guinea-Bissau","گینه بیسائو","Bissau","AF",11.8,-15.2,3,"Small Atlantic nation famed for the Bijagos islands"],["sl","Sierra Leone","سیرالئون","Freetown","AF",8.5,-11.8,3,"West African coast named 'Lion Mountains' by explorers"],["lr","Liberia","لیبریا","Monrovia","AF",6.4,-9.4,2,"Africa's oldest republic, featuring a lone white star on its flag"],["gm","Gambia","گامبیا","Banjul","AF",13.4,-15.3,3,"Smallest country on mainland Africa, following a winding river"],["mr","Mauritania","موریتانی","Nouakchott","AF",21.0,-10.9,3,"Saharan Atlantic nation home to the giant Eye of the Sahara"],["cv","Cape Verde","کیپ ورد","Praia","AF",16.5,-23.0,3,"Volcanic Atlantic island archipelago off West Africa"],["ga","Gabon","گابن","Libreville","AF",-0.8,11.6,3,"Equatorial Atlantic nation covered almost entirely by rainforest"],["gq","Equatorial Guinea","گینه استوایی","Malabo","AF",1.6,10.3,3,"Only Spanish-speaking sovereign state in Africa"],["cf","Central African Republic","آفریقای مرکزی","Bangui","AF",6.6,20.9,3,"Heart-of-Africa nation with a five-colour flag"],["so","Somalia","سومالی","Mogadishu","AF",5.1,46.2,2,"Horn of Africa nation with the longest mainland coastline in Africa"],["dj","Djibouti","جیبوتی","Djibouti","AF",11.8,42.6,3,"Red Sea gateway nation home to salty Lake Assal"],["er","Eritrea","اریتره","Asmara","AF",15.2,39.8,3,"Red Sea nation famous for modernist architecture in Asmara"],["mw","Malawi","مالاوی","Lilongwe","AF",-13.2,34.3,3,"The Warm Heart of Africa, bordering the giant Lake Malawi"],["bi","Burundi","بوروندی","Gitega","AF",-3.4,29.9,3,"Great Lakes nation with three stars inside a white circle"],["ls","Lesotho","لسوتو","Maseru","AF",-29.6,28.2,3,"Mountain kingdom completely surrounded by South Africa"],["sz","Eswatini","اسواتینی","Mbabane","AF",-26.5,31.5,3,"Tiny southern African kingdom featuring a shield & spears flag"],["km","Comoros","کومور","Moroni","AF",-11.6,43.3,3,"Perfume volcanic islands between Madagascar and Mozambique"],["st","Sao Tome and Principe","سائوتومه و پرنسیپ","Sao Tome","AF",0.2,6.6,3,"Twin equatorial Atlantic islands famed for artisan chocolate"],["au","Australia","استرالیا","Canberra","OC",-25.3,133.8,1,"Island continent of kangaroos, Sydney Opera House, and Great Barrier Reef"],["nz","New Zealand","نیوزیلند","Wellington","OC",-40.9,174.9,1,"Land of kiwis, Hobbiton hills, Maori haka, and dramatic fjords"],["fj","Fiji","فیجی","Suva","OC",-17.7,178.0,2,"South Pacific paradise of 330+ islands and rugby sevens"],["pg","Papua New Guinea","پاپوآ گینه نو","Port Moresby","OC",-6.3,143.9,2,"World's most linguistically diverse country with 800+ languages"],["ws","Samoa","ساموآ","Apia","OC",-13.8,-172.1,3,"Polynesian island nation of lush rainforests and coral reefs"],["to","Tonga","تونگا","Nuku'alofa","OC",-21.2,-175.2,3,"Known as the Friendly Islands — the only Pacific monarchy"],["vu","Vanuatu","وانواتو","Port Vila","OC",-15.4,166.9,3,"South Pacific archipelago famous for active volcanoes and diving"],["sb","Solomon Islands","جزایر سلیمان","Honiara","OC",-9.6,160.2,3,"Melanesian archipelago of nearly 1,000 tropical islands"],["ki","Kiribati","کیریباتی","Tarawa","OC",1.9,-157.4,3,"Pacific atoll nation stretching across all four hemispheres"],["fm","Micronesia","میکرونزی","Palikir","OC",7.4,150.5,3,"600+ western Pacific islands with four white stars on blue"],["mh","Marshall Islands","جزایر مارشال","Majuro","OC",7.1,171.2,3,"Pacific coral atoll chain with a blazing 24-point star flag"],["pw","Palau","پالائو","Ngerulmud","OC",7.5,134.6,3,"Home to Jellyfish Lake and a golden full-moon on blue flag"],["nr","Nauru","نائورو","Yaren","OC",-0.5,166.9,3,"World's smallest island nation in Micronesia"],["tv","Tuvalu","تووالو","Funafuti","OC",-7.1,177.6,3,"Polynesian coral reef nation famous for the .tv web domain"]];
const GG_LANGUAGES=[{"id":"fa","name":"Persian (Farsi)","fa":"فارسی","bcp":"fa-IR","tts":"fa","fam":"Indo-Iranian","reg":"Iran · Afghanistan · Tajikistan","flag":"🇮🇷","diff":1,"p":[["سلام، حال شما چطور است؟ خیلی خوشحالم که شما را می‌بینم.","Salām, hāl-e shomā chetor ast?","Hello, how are you? Very happy to see you."],["امشب بیایید با دوستان چای و شیرینی بخوریم.","Emshab biyāyid bā dustān chāy o shirini bokhorim.","Let's have tea and sweets with friends tonight."],["این شهر خیلی زیبا و پر از خاطره‌های خوب است.","In shahr kheyli zibā va por az khātereh-hāye khub ast.","This city is very beautiful and full of good memories."]]},{"id":"fr","name":"French","fa":"فرانسوی","bcp":"fr-FR","tts":"fr","fam":"Romance","reg":"France · Belgium · Switzerland · Canada","flag":"🇫🇷","diff":1,"p":[["Bonjour, comment allez-vous aujourd'hui ?","Bon-zhoor, ko-mahn ta-lay voo?","Hello, how are you today?"],["J'aimerais un café et un croissant, s'il vous plaît.","Zhem-ray uhn ka-fay ay uhn krwa-sahn.","I would like a coffee and a croissant, please."],["Quelle belle soirée pour se promener près de la rivière.","Kel bel swa-ray poor suh pro-muh-nay.","What a lovely evening for a walk by the river."]]},{"id":"es","name":"Spanish","fa":"اسپانیایی","bcp":"es-ES","tts":"es","fam":"Romance","reg":"Spain · Latin America","flag":"🇪🇸","diff":1,"p":[["¡Hola! ¿Cómo estás? Hace un día maravilloso.","Oh-la! Ko-mo es-tas?","Hello! How are you? It's a wonderful day."],["¿Dónde está la estación de tren más cercana?","Don-day es-ta la es-ta-syon de tren?","Where is the nearest train station?"],["Me encanta escuchar música mientras cocino la cena.","Me en-kan-ta es-koo-char moo-si-ka.","I love listening to music while cooking dinner."]]},{"id":"de","name":"German","fa":"آلمانی","bcp":"de-DE","tts":"de","fam":"Germanic","reg":"Germany · Austria · Switzerland","flag":"🇩🇪","diff":1,"p":[["Guten Tag! Wie geht es Ihnen heute?","Goo-ten tahk! Vee gayt es ee-nen hoy-tuh?","Good day! How are you today?"],["Entschuldigung, können Sie mir bitte helfen?","Ent-shool-di-goong, ker-nen zee meer hel-fen?","Excuse me, could you please help me?"],["Ich möchte heute Abend mit Freunden ins Kino gehen.","Ikh merkh-tuh hoy-tuh ah-bent ins kee-no gay-en.","I want to go to the cinema with friends tonight."]]},{"id":"it","name":"Italian","fa":"ایتالیایی","bcp":"it-IT","tts":"it","fam":"Romance","reg":"Italy · Switzerland","flag":"🇮🇹","diff":1,"p":[["Ciao! Come stai? Che piacere vederti!","Chow! Ko-meh stai? Keh pya-cheh-reh!","Hi! How are you? What a pleasure to see you!"],["Vorrei ordinare una pizza margherita e dell'acqua.","Vor-ray or-di-na-reh oo-na peet-sa.","I would like to order a margherita pizza and water."],["La musica e il cibo qui sono davvero fantastici.","La moo-zi-ka eh eel chee-bo kwee so-no fan-tas-tee-chee.","The music and food here are truly fantastic."]]},{"id":"pt","name":"Portuguese","fa":"پرتغالی","bcp":"pt-BR","tts":"pt","fam":"Romance","reg":"Brazil · Portugal · Angola","flag":"🇵🇹","diff":1,"p":[["Olá, tudo bem com você? Que dia lindo!","Oh-lah, too-doo beng kong vo-say?","Hello, is everything good with you? What a lovely day!"],["Muito obrigado pela sua ajuda, até amanhã.","Mween-too ob-ree-gah-doo peh-la a-zhoo-da.","Thank you very much for your help, see you tomorrow."],["Vamos tomar um café depois do trabalho?","Va-moos to-mar oong ka-feh?","Shall we grab a coffee after work?"]]},{"id":"ja","name":"Japanese","fa":"ژاپنی","bcp":"ja-JP","tts":"ja","fam":"Japonic","reg":"Japan","flag":"🇯🇵","diff":1,"p":[["こんにちは、お元気ですか？今日はいい天気ですね。","Kon-ni-chi-wa, o-gen-ki desu ka?","Hello, how are you? The weather is nice today."],["すみません、一番近い駅はどこですか？","Su-mi-ma-sen, ichi-ban chikai eki wa doko desu ka?","Excuse me, where is the nearest station?"],["今夜みんなで美味しいラーメンを食べに行きましょう。","Kon-ya min-na de oi-shii rā-men o ta-be ni iki-mashō.","Let's all go eat delicious ramen tonight."]]},{"id":"ko","name":"Korean","fa":"کره‌ای","bcp":"ko-KR","tts":"ko","fam":"Koreanic","reg":"South Korea · North Korea","flag":"🇰🇷","diff":1,"p":[["안녕하세요, 만나서 정말 반갑습니다!","An-nyeong-ha-se-yo, man-na-seo ban-gap-seum-ni-da!","Hello, really nice to meet you!"],["오늘 날씨가 아주 좋네요. 산책할까요?","O-neul nal-ssi-ga a-ju jon-ne-yo.","The weather is great today. Shall we take a walk?"],["이 음식은 정말 맛있어요. 감사합니다!","I eum-si-geun jeong-mal ma-si-sseo-yo.","This food is really delicious. Thank you!"]]},{"id":"zh","name":"Mandarin Chinese","fa":"چینی ماندارین","bcp":"zh-CN","tts":"zh-CN","fam":"Sino-Tibetan","reg":"China · Taiwan · Singapore","flag":"🇨🇳","diff":1,"p":[["你好，很高兴认识你！你今天怎么样？","Nǐ hǎo, hěn gāoxìng rènshi nǐ!","Hello, very glad to meet you! How are you today?"],["请问最近的地铁站在哪里？","Qǐngwèn zuìjìn de dìtiězhàn zài nǎlǐ?","Excuse me, where is the nearest subway station?"],["今晚我们一起去吃晚饭吧。","Jīnwǎn wǒmen yīqǐ qù chī wǎnfàn ba.","Let's go have dinner together tonight."]]},{"id":"ar","name":"Arabic","fa":"عربی","bcp":"ar-SA","tts":"ar","fam":"Semitic","reg":"Middle East · North Africa","flag":"🇸🇦","diff":1,"p":[["مرحباً، كيف حالك اليوم؟ أتمنى لك يوماً سعيداً.","Marhaban, kayfa hāluka al-yawm?","Hello, how are you today? Wishing you a happy day."],["شكراً جزيلاً على مساعدتك الكريمة.","Shukran jazīlan alā musā'adatika.","Thank you very much for your kind help."],["هل يمكنني الحصول على كوب من القهوة من فضلك؟","Hal yumkinunī al-husūl alā kūb qahwa?","Could I have a cup of coffee, please?"]]},{"id":"ru","name":"Russian","fa":"روسی","bcp":"ru-RU","tts":"ru","fam":"Slavic","reg":"Russia · Eastern Europe · Central Asia","flag":"🇷🇺","diff":1,"p":[["Привет! Как у тебя дела сегодня?","Pri-vyet! Kak oo te-bya de-la se-vod-nya?","Hi! How are you doing today?"],["Большое спасибо за помощь, до встречи!","Bol-sho-ye spa-si-ba za po-moshch!","Thank you very much for the help, see you soon!"],["Какая красивая погода для прогулки по городу.","Ka-ka-ya kra-si-va-ya po-go-da.","What beautiful weather for a walk around the city."]]},{"id":"tr","name":"Turkish","fa":"ترکی استانبولی","bcp":"tr-TR","tts":"tr","fam":"Turkic","reg":"Turkey · Cyprus","flag":"🇹🇷","diff":1,"p":[["Merhaba, nasılsınız? Bugün hava çok güzel.","Mer-ha-ba, na-sil-si-niz?","Hello, how are you? The weather is lovely today."],["Çok teşekkür ederim, ellerinize sağlık!","Chok te-shek-kür e-de-rim!","Thank you very much, bless your hands!"],["Akşam arkadaşlarla çay içmeye gidelim mi?","Ak-sham ar-ka-dash-lar-la chay ich-me-ye gi-de-lim mi?","Shall we go drink tea with friends this evening?"]]},{"id":"hi","name":"Hindi","fa":"هندی","bcp":"hi-IN","tts":"hi","fam":"Indo-Aryan","reg":"India","flag":"🇮🇳","diff":1,"p":[["नमस्ते, आप कैसे हैं? आपसे मिलकर बहुत खुशी हुई।","Na-mas-te, aap kai-se hain?","Hello, how are you? Very happy to meet you."],["कृपया मुझे बताइए कि बाज़ार कहाँ है?","Kri-pa-ya ba-ta-i-ye ba-zaar ka-haan hai?","Please tell me where the market is?"],["आज का खाना सच में बहुत स्वादिष्ट है।","Aaj ka khaa-na ba-hut swaa-disht hai.","Today's food is truly delicious."]]},{"id":"nl","name":"Dutch","fa":"هلندی","bcp":"nl-NL","tts":"nl","fam":"Germanic","reg":"Netherlands · Belgium","flag":"🇳🇱","diff":1,"p":[["Goedemorgen! Hoe gaat het met jou vandaag?","Khoo-duh-mor-khen! Hoo khaat het met yow?","Good morning! How are you today?"],["Mag ik alsjeblieft een kopje koffie bestellen?","Makh ik al-shyuh-bleeft uhn kop-yuh kof-ee?","May I please order a cup of coffee?"],["Wat een gezellige avond hier aan de gracht.","Vat uhn khuh-zel-ikh-uh ah-vont.","What a cosy evening here by the canal."]]},{"id":"sv","name":"Swedish","fa":"سوئدی","bcp":"sv-SE","tts":"sv","fam":"North Germanic","reg":"Sweden · Finland","flag":"🇸🇪","diff":1,"p":[["Hej! Hur mår du idag? Trevligt att träffas!","Hey! Hoor mor doo ee-dahg?","Hi! How are you today? Nice to meet you!"],["Tack så mycket för hjälpen, vi ses snart!","Tak so mik-ket fer yel-pen!","Thank you so much for the help, see you soon!"],["Ska vi ta en fika med kanelbullar?","Ska vee ta en fee-ka med ka-nel-bool-lar?","Shall we have a coffee break with cinnamon buns?"]]},{"id":"pl","name":"Polish","fa":"لهستانی","bcp":"pl-PL","tts":"pl","fam":"Slavic","reg":"Poland","flag":"🇵🇱","diff":1,"p":[["Cześć! Jak się masz dzisiaj? Miło cię widzieć.","Cheshch! Yak sheh mash jee-shai?","Hi! How are you today? Nice to see you."],["Przepraszam, gdzie jest najbliższy dworzec?","Pshe-pra-sham, gjeh yest dvo-zhets?","Excuse me, where is the nearest station?"],["Bardzo dziękuję za wspaniałą kolację!","Bar-dzo jen-koo-yeh za ko-lat-syeh!","Thank you very much for the wonderful dinner!"]]},{"id":"el","name":"Greek","fa":"یونانی","bcp":"el-GR","tts":"el","fam":"Hellenic","reg":"Greece · Cyprus","flag":"🇬🇷","diff":1,"p":[["Γεια σου! Τι κάνεις σήμερα; Χαίρομαι που σε βλέπω.","Yah-soo! Tee kah-nees see-me-ra?","Hello! How are you today? Glad to see you."],["Ευχαριστώ πολύ για τη βοήθεια σου.","Ef-kha-ri-sto po-lee ya tee vo-ee-thee-a.","Thank you very much for your help."],["Η θάλασσα είναι υπέροχη αυτό το καλοκαίρι.","Ee thah-la-sa ee-neh ee-pe-ro-khee.","The sea is wonderful this summer."]]},{"id":"th","name":"Thai","fa":"تایلندی","bcp":"th-TH","tts":"th","fam":"Kra-Dai","reg":"Thailand","flag":"🇹🇭","diff":1,"p":[["สวัสดีครับ สบายดีไหมครับวันนี้","Sa-wat-dee khrap, sa-bai dee mai?","Hello, how are you doing today?"],["ขอบคุณมากครับ อาหารนี้อร่อยมาก","Khop khun mak khrap, a-han nee a-roi mak.","Thank you very much, this food is very delicious."],["ขอโทษครับ สถานีรถไฟอยู่ที่ไหนครับ","Kho thot khrap, sa-tha-nee rot-fai yoo tee nai?","Excuse me, where is the train station?"]]},{"id":"vi","name":"Vietnamese","fa":"ویتنامی","bcp":"vi-VN","tts":"vi","fam":"Austroasiatic","reg":"Vietnam","flag":"🇻🇳","diff":2,"p":[["Xin chào, bạn có khỏe không? Rất vui được gặp bạn.","Sin chow, ban ko kweh kong?","Hello, how are you? Very nice to meet you."],["Cảm ơn bạn rất nhiều vì đã giúp đỡ tôi.","Kam uhn ban zat nyew.","Thank you very much for helping me."],["Cho tôi một ly cà phê sữa đá nhé.","Cho toy mot lee ka-feh sua da.","Please give me one iced milk coffee."]]},{"id":"he","name":"Hebrew","fa":"عبری","bcp":"he-IL","tts":"iw","fam":"Semitic","reg":"Israel","flag":"🇮🇱","diff":2,"p":[["שלום, מה שלומך היום? נעים מאוד להכיר.","Sha-lom, ma shlom-kha ha-yom?","Hello, how are you today? Very nice to meet you."],["תודה רבה על העזרה שלך, יום נפלא!","To-da ra-ba al ha-ez-ra shel-kha.","Thank you very much for your help, wonderful day!"],["אפשר לקבל כוס מים קרים בבקשה?","Ef-shar le-ka-bel kos ma-yim be-va-ka-sha?","Can I have a glass of cold water, please?"]]},{"id":"no","name":"Norwegian","fa":"نروژی","bcp":"nb-NO","tts":"no","fam":"North Germanic","reg":"Norway","flag":"🇳🇴","diff":2,"p":[["Hei! Hvordan går det med deg i dag?","Hey! Voor-dan gor deh med dai?","Hi! How is it going with you today?"],["Tusen takk for hjelpen, ha en fin dag!","Too-sen tak for yel-pen!","A thousand thanks for the help, have a nice day!"],["Fjellene og fjordene her er helt fantastiske.","Fyel-le-ne og fyor-de-ne er fan-tas-tis-ke.","The mountains and fjords here are completely fantastic."]]},{"id":"da","name":"Danish","fa":"دانمارکی","bcp":"da-DK","tts":"da","fam":"North Germanic","reg":"Denmark","flag":"🇩🇰","diff":2,"p":[["Hej! Hvordan har du det i dag?","Hai! Vor-dan har doo deh ee da?","Hi! How are you doing today?"],["Mange tak for din hjælp, vi ses i morgen.","Mang-uh tak for deen yelp.","Many thanks for your help, see you tomorrow."],["Det er virkelig hyggeligt at sidde her sammen.","Deh er vir-ke-lee hoo-ge-leet.","It is really cosy sitting here together."]]},{"id":"fi","name":"Finnish","fa":"فنلاندی","bcp":"fi-FI","tts":"fi","fam":"Uralic","reg":"Finland","flag":"🇫🇮","diff":2,"p":[["Hei! Mitä sinulle kuuluu tänään?","Hey! Mi-tæ si-nul-le koo-loo tæ-næn?","Hi! How are you doing today?"],["Kiitos paljon avustasi, nähdään pian!","Kee-tos pal-yon a-vus-ta-si!","Thank you very much for your help, see you soon!"],["Tänään illalla menemme saunaan järven rannalle.","Tæ-næn il-lal-la me-nem-me sau-naan.","Tonight we are going to the sauna by the lake."]]},{"id":"hu","name":"Hungarian","fa":"مجاری","bcp":"hu-HU","tts":"hu","fam":"Uralic","reg":"Hungary","flag":"🇭🇺","diff":2,"p":[["Szia! Hogy vagy ma? Nagyon örülök, hogy látlak.","See-ya! Hodj vadj ma?","Hi! How are you today? Very glad to see you."],["Köszönöm szépen a segítséget, szép napot!","Koe-soe-noem say-pen!","Thank you kindly for the help, have a nice day!"],["Budapest fényei este gyönyörűek a Duna felett.","Bu-da-pesht fay-nye-ee.","The lights of Budapest are gorgeous over the Danube."]]},{"id":"cs","name":"Czech","fa":"چکی","bcp":"cs-CZ","tts":"cs","fam":"Slavic","reg":"Czechia","flag":"🇨🇿","diff":2,"p":[["Ahoj! Jak se dnes máš? Rád tě vidím.","A-hoy! Yak se dnes mash?","Hi! How are you today? Glad to see you."],["Mockrát děkuji za pomoc, měj se hezky!","Mots-krat dye-koo-yi za po-mots.","Thank you very much for the help, take care!"],["Procházka starým městem večer je kouzelná.","Pro-khaaz-ka sta-reem mye-stem.","A walk through the old town at night is magical."]]},{"id":"ro","name":"Romanian","fa":"رومانیایی","bcp":"ro-RO","tts":"ro","fam":"Romance","reg":"Romania · Moldova","flag":"🇷🇴","diff":2,"p":[["Bună ziua! Ce mai faci astăzi?","Boo-nuh zee-wa! Cheh mai fach?","Good day! How are you doing today?"],["Mulțumesc frumos pentru ajutorul tău.","Mool-tsoo-mesk froo-mos.","Thank you nicely for your help."],["Munții Carpați sunt spectaculoși în toamnă.","Moon-tsee Kar-pats soont spek-ta-koo-losh.","The Carpathian Mountains are spectacular in autumn."]]},{"id":"uk","name":"Ukrainian","fa":"اوکراینی","bcp":"uk-UA","tts":"uk","fam":"Slavic","reg":"Ukraine","flag":"🇺🇦","diff":2,"p":[["Привіт! Як твої справи сьогодні?","Pry-vit! Yak tvo-yi spra-vy?","Hi! How are things going today?"],["Щиро дякую за допомогу, гарного дня!","Shchy-ro dya-ku-yu za do-po-mo-hu.","Sincerely thank you for your help, have a great day!"],["Яка чудова музика звучить на вулиці.","Ya-ka chu-do-va mu-zy-ka.","What wonderful music is playing on the street."]]},{"id":"id","name":"Indonesian","fa":"اندونزیایی","bcp":"id-ID","tts":"id","fam":"Austronesian","reg":"Indonesia","flag":"🇮🇩","diff":2,"p":[["Halo, apa kabar? Senang sekali bertemu denganmu!","Ha-lo, a-pa ka-bar?","Hello, how are you? Very happy to meet you!"],["Terima kasih banyak atas bantuannya hari ini.","Te-ree-ma ka-sih ban-yak.","Thank you very much for your help today."],["Makanan di pasar malam ini benar-benar enak.","Ma-ka-nan dee pa-sar ma-lam e-nak.","The food at this night market is really tasty."]]},{"id":"ms","name":"Malay","fa":"مالایی","bcp":"ms-MY","tts":"ms","fam":"Austronesian","reg":"Malaysia · Brunei · Singapore","flag":"🇲🇾","diff":3,"p":[["Selamat pagi! Apa khabar anda hari ini?","Se-la-mat pa-gi! A-pa kha-bar?","Good morning! How are you today?"],["Terima kasih banyak kerana sudi menolong saya.","Te-ree-ma ka-sih ban-yak.","Thank you very much for kindly helping me."],["Jom kita minum teh tarik di kedai kopi.","Jom ki-ta mi-num teh ta-rik.","Let's go drink teh tarik at the coffee shop."]]},{"id":"tl","name":"Filipino (Tagalog)","fa":"فیلیپینی (تاگالوگ)","bcp":"fil-PH","tts":"tl","fam":"Austronesian","reg":"Philippines","flag":"🇵🇭","diff":2,"p":[["Kumusta ka? Masaya akong makita ka ngayon!","Koo-moos-ta ka? Ma-sa-ya a-kong ma-kee-ta ka!","How are you? I am happy to see you today!"],["Maraming salamat sa iyong tulong, kaibigan.","Ma-ra-ming sa-la-mat sa too-long.","Thank you very much for your help, friend."],["Napakaganda ng paglubog ng araw sa dalampasigan.","Na-pa-ka-gan-da ng a-raw.","The sunset on the beach is so beautiful."]]},{"id":"sw","name":"Swahili","fa":"سواحیلی","bcp":"sw-KE","tts":"sw","fam":"Niger-Congo","reg":"Kenya · Tanzania · Uganda","flag":"🇰🇪","diff":2,"p":[["Habari yako? Ninafurahi sana kukuona leo!","Ha-ba-ri ya-ko? Ni-na-fu-ra-hi sa-na!","How are you? I am very happy to see you today!"],["Asante sana kwa msaada wako, karibu tena.","A-san-te sa-na kwa m-sa-a-da.","Thank you very much for your help, welcome again."],["Hakuna matata, tutafika kwa wakati.","Ha-ku-na ma-ta-ta, tu-ta-fi-ka.","No worries, we will arrive on time."]]},{"id":"bn","name":"Bengali","fa":"بنگالی","bcp":"bn-BD","tts":"bn","fam":"Indo-Aryan","reg":"Bangladesh · India","flag":"🇧🇩","diff":2,"p":[["নমস্কার, আপনি কেমন আছেন আজকে?","No-mosh-kar, ap-ni ke-mon a-chhen?","Hello, how are you doing today?"],["আপনার সাহায্যের জন্য অনেক ধন্যবাদ।","Ap-nar sa-ha-jyer jon-yo dhon-yo-bad.","Thank you very much for your help."],["আজকের আবহাওয়াটা সত্যিই খুব সুন্দর।","Aj-ker a-bo-ha-wa khub shun-dor.","Today's weather is truly very lovely."]]},{"id":"ur","name":"Urdu","fa":"اردو","bcp":"ur-PK","tts":"ur","fam":"Indo-Aryan","reg":"Pakistan · India","flag":"🇵🇰","diff":2,"p":[["السلام علیکم، آپ کیسے ہیں؟ آپ سے مل کر خوشی ہوئی۔","As-sa-laam-u-a-lai-kum, aap kai-se hain?","Peace be upon you, how are you? Pleased to meet you."],["آپ کی مدد کا بہت بہت شکریہ۔","Aap ki ma-dad ka bo-hat shuk-ri-ya.","Thank you very much for your help."],["آج شام کو چائے پینے چلتے ہیں۔","Aaj shaam ko cha-ye pee-ne chal-te hain.","Let's go drink tea this evening."]]},{"id":"ta","name":"Tamil","fa":"تامیلی","bcp":"ta-IN","tts":"ta","fam":"Dravidian","reg":"India · Sri Lanka · Singapore","flag":"🇮🇳","diff":3,"p":[["வணக்கம், நீங்கள் எப்படி இருக்கிறீர்கள்?","Va-nak-kam, neen-gal ep-pa-di i-ruk-ki-reer-gal?","Hello, how are you?"],["உங்கள் உதவிக்கு மிக்க நன்றி.","Un-gal u-da-vik-ku mik-ka nan-dri.","Thank you very much for your help."],["இன்று வானிலை மிகவும் அருமையாக உள்ளது.","In-dru vaa-ni-lai a-ru-mai-yaa-ga ul-la-du.","The weather today is truly wonderful."]]},{"id":"hr","name":"Croatian","fa":"کرواتی","bcp":"hr-HR","tts":"hr","fam":"Slavic","reg":"Croatia","flag":"🇭🇷","diff":3,"p":[["Bok! Kako si danas? Drago mi je što te vidim.","Bok! Ka-ko si da-nas?","Hi! How are you today? Nice to see you."],["Puno hvala na pomoći, vidimo se uskoro!","Poo-no hva-la na po-mo-chi!","Many thanks for the help, see you soon!"],["Jadransko more je kristalno čisto i toplo.","Ya-dran-sko mo-re ye chis-to.","The Adriatic Sea is crystal clear and warm."]]},{"id":"sr","name":"Serbian","fa":"صربی","bcp":"sr-RS","tts":"sr","fam":"Slavic","reg":"Serbia · Bosnia","flag":"🇷🇸","diff":3,"p":[["Здраво! Како си данас? Шта има ново?","Zdra-vo! Ka-ko si da-nas?","Hello! How are you today? What's new?"],["Хвала ти пуно на помоћи, пријатељу.","Hva-la ti pu-no na po-mo-chi.","Thank you very much for the help, friend."],["Вечерас идемо на добру вечеру у граду.","Ve-che-ras i-de-mo na ve-che-ru.","Tonight we are going for a great dinner downtown."]]},{"id":"sk","name":"Slovak","fa":"اسلواکی","bcp":"sk-SK","tts":"sk","fam":"Slavic","reg":"Slovakia","flag":"🇸🇰","diff":3,"p":[["Ahoj! Ako sa máš dnes? Teší ma, že ťa vidím.","A-hoy! A-ko sa mash dnes?","Hi! How are you today? Glad to see you."],["Veľmi pekne ďakujem za tvoju pomoc.","Vel-mi pek-ne dya-koo-yem.","Thank you very much for your help."],["Hory na Slovensku sú nádherné v zime aj v lete.","Ho-ry na Slo-ven-sku soo naad-her-ne.","The mountains in Slovakia are gorgeous winter and summer."]]},{"id":"bg","name":"Bulgarian","fa":"بلغاری","bcp":"bg-BG","tts":"bg","fam":"Slavic","reg":"Bulgaria","flag":"🇧🇬","diff":3,"p":[["Здравей! Как си днес? Радвам се да те видя.","Zdra-vey! Kak si dnes?","Hello! How are you today? Glad to see you."],["Благодаря ти много за помощта!","Bla-go-da-rya ti mno-go!","Thank you very much for the help!"],["Морето и планините тук са прекрасни.","Mo-re-to i pla-ni-ni-te sa pre-kras-ni.","The sea and mountains here are wonderful."]]},{"id":"ca","name":"Catalan","fa":"کاتالان","bcp":"ca-ES","tts":"ca","fam":"Romance","reg":"Catalonia (Spain) · Andorra","flag":"🇦🇩","diff":3,"p":[["Bon dia! Com estàs avui? Quin plaer veure't!","Bon dee-a! Kom es-tas a-vwee?","Good morning! How are you today? What a pleasure!"],["Moltes gràcies per la teva ajuda, fins aviat.","Mol-tes gra-sy-es per la te-va a-zhoo-da.","Many thanks for your help, see you soon."],["Passejar per Barcelona al capvespre és màgic.","Pa-se-zhar per Bar-se-lo-na.","Strolling through Barcelona at dusk is magical."]]},{"id":"is","name":"Icelandic","fa":"ایسلندی","bcp":"is-IS","tts":"is","fam":"North Germanic","reg":"Iceland","flag":"🇮🇸","diff":3,"p":[["Halló! Hvað segir þú gott í dag?","Hal-loh! Kvad sey-ir thoo got?","Hello! What good news do you have today?"],["Takk kærlega fyrir hjálpina, sjáumst bráðum.","Tak kair-le-ga fi-rir hyowl-pi-na.","Thank you kindly for the help, see you soon."],["Norðurljósin dansa á himninum í kvöld.","Nor-dur-lyoh-sin dan-sa.","The northern lights are dancing in the sky tonight."]]},{"id":"ka","name":"Georgian","fa":"گرجی","bcp":"ka-GE","tts":"ka","fam":"Kartvelian","reg":"Georgia","flag":"🇬🇪","diff":3,"p":[["გამარჯობა! როგორ ხარ დღეს?","Ga-mar-jo-ba! Ro-gor khar dghes?","Hello! How are you today?"],["დიდი მადლობა დახმარებისთვის, მეგობარო.","Di-di mad-lo-ba dakh-ma-re-bis-tvis.","Thank you very much for your help, friend."],["ქართული სუფრა და სიმღერა ძალიან თბილია.","Kar-tu-li sup-ra da sim-ghe-ra.","Georgian feasts and singing are very warm."]]},{"id":"hy","name":"Armenian","fa":"ارمنی","bcp":"hy-AM","tts":"hy","fam":"Indo-European","reg":"Armenia","flag":"🇦🇲","diff":3,"p":[["Բարև ձեզ, ինչպե՞ս եք այսօր։","Ba-rev dzez, inch-pes ek ay-sor?","Hello, how are you today?"],["Շատ շնորհակալություն ձեր օգնության համար։","Shat shnor-ha-ka-lu-tyun.","Thank you very much for your help."],["Երևանի երեկոները շատ գեղեցիկ են։","Ye-re-va-ni ye-re-ko-ne-re ge-ghe-tsik en.","Evenings in Yerevan are very beautiful."]]},{"id":"sq","name":"Albanian","fa":"آلبانیایی","bcp":"sq-AL","tts":"sq","fam":"Indo-European","reg":"Albania · Kosovo","flag":"🇦🇱","diff":3,"p":[["Përshëndetje! Si jeni sot? Gëzohem që ju takoj.","Per-shen-det-ye! Si ye-ni sot?","Hello! How are you today? Glad to meet you."],["Faleminderit shumë për ndihmën tuaj.","Fa-le-min-de-rit shoom.","Thank you very much for your help."],["Kafja e mëngjesit me miqtë është më e mira.","Kaf-ya e men-gye-sit.","Morning coffee with friends is the best."]]},{"id":"et","name":"Estonian","fa":"استونیایی","bcp":"et-EE","tts":"et","fam":"Uralic","reg":"Estonia","flag":"🇪🇪","diff":3,"p":[["Tere! Kuidas sul täna läheb?","Te-re! Kui-das sul tæ-na læ-heb?","Hello! How is it going for you today?"],["Suur aitäh abi eest, kohtumiseni!","Soor ai-tæh a-bi eest!","Big thanks for the help, see you again!"],["Vanalinn on õhtul väga rahulik ja ilus.","Va-na-linn on oh-tul i-lus.","The old town is very peaceful and pretty at night."]]},{"id":"lv","name":"Latvian","fa":"لتونیایی","bcp":"lv-LV","tts":"lv","fam":"Baltic","reg":"Latvia","flag":"🇱🇻","diff":3,"p":[["Sveiki! Kā tev šodien klājas?","Svei-ki! Kaa tev sho-dien klaa-yas?","Hello! How are you doing today?"],["Liels paldies par tavu palīdzību!","Liels pal-dies par pa-lee-dzee-bu!","A big thank you for your help!"],["Jūras krasts saulrietā izskatās brīnišķīgi.","Yoo-ras krasts saul-rie-taa.","The seashore looks wonderful at sunset."]]},{"id":"lt","name":"Lithuanian","fa":"لیتوانیایی","bcp":"lt-LT","tts":"lt","fam":"Baltic","reg":"Lithuania","flag":"🇱🇹","diff":3,"p":[["Labas! Kaip tau sekasi šiandien?","La-bas! Kaip tau se-ka-si shyan-dyen?","Hi! How is it going for you today?"],["Labai ačiū už pagalbą, iki pasimatymo!","La-bai a-choo uzh pa-gal-baa!","Thank you very much for the help, see you soon!"],["Mėgstu krepšinį ir pasivaikščiojimus miške.","Meg-stu krep-shi-nee.","I love basketball and walks in the forest."]]},{"id":"sl","name":"Slovenian","fa":"اسلوونیایی","bcp":"sl-SI","tts":"sl","fam":"Slavic","reg":"Slovenia","flag":"🇸🇮","diff":3,"p":[["Živjo! Kako si danes? Lepo te je videti.","Zhi-vyo! Ka-ko si da-nes?","Hi! How are you today? Nice to see you."],["Najlepša hvala za tvojo pomoč!","Nai-lep-sha hva-la za po-moch!","Thank you so much for your help!"],["Blejsko jezero je res čaroben kraj.","Blei-sko ye-ze-ro ye cha-ro-ben.","Lake Bled is truly a magical place."]]},{"id":"af","name":"Afrikaans","fa":"آفریکانس","bcp":"af-ZA","tts":"af","fam":"Germanic","reg":"South Africa · Namibia","flag":"🇿🇦","diff":2,"p":[["Hallo! Hoe gaan dit met jou vandag?","Ha-lo! Hoo khaan dit met yoh fan-dakh?","Hello! How is it going with you today?"],["Baie dankie vir jou hulp, sien jou later!","Bai-yuh dang-kee fer yoh hulp.","Thank you very much for your help, see you later!"],["Die uitsig vanaf Tafelberg is ongelooflik.","Dee oyt-sikh fan-af Ta-fel-berkh.","The view from Table Mountain is unbelievable."]]},{"id":"cy","name":"Welsh","fa":"ولزی","bcp":"cy-GB","tts":"cy","fam":"Celtic","reg":"Wales (UK)","flag":"🏴󠁧󠁢󠁷󠁬󠁳󠁿","diff":2,"p":[["Shwmae! Sut wyt ti heddiw? Bore da!","Shoo-my! Sit oyt tee heth-yoo?","Hello! How are you today? Good morning!"],["Diolch yn fawr iawn am dy help.","Dee-olkh un vowr yown.","Thank you very much for your help."],["Mae'r mynyddoedd a'r cestyll yma yn hyfryd.","Myr mun-uth-oyth un huv-rid.","The mountains and castles here are lovely."]]},{"id":"ga","name":"Irish (Gaeilge)","fa":"ایرلندی","bcp":"ga-IE","tts":"ga","fam":"Celtic","reg":"Ireland","flag":"🇮🇪","diff":2,"p":[["Dia duit! Conas atá tú inniu?","Jee-a ditch! Kun-us a-taw too in-yoo?","Hello! How are you today?"],["Go raibh míle maith agat as do chabhair.","Gu rev mee-leh mah a-gut.","A thousand thanks for your help."],["Tá ceol álainn le cloisteáil anocht.","Taw kyohl aw-lin a-nokht.","There is lovely music to hear tonight."]]},{"id":"az","name":"Azerbaijani","fa":"آذربایجانی","bcp":"az-AZ","tts":"az","fam":"Turkic","reg":"Azerbaijan","flag":"🇦🇿","diff":2,"p":[["Salam, necəsiniz? Sizi görməyə çox şadam!","Sa-lam, ne-je-si-niz?","Hello, how are you? Very glad to see you!"],["Köməyiniz üçün çox sağ olun.","Koe-me-yi-niz ue-chuen chokh sagh o-lun.","Thank you very much for your help."],["Bakı axşamları Xəzər sahilində çox gözəldir.","Ba-ki akh-sham-la-ri chokh goe-zel-dir.","Baku evenings along the Caspian are very beautiful."]]},{"id":"ne","name":"Nepali","fa":"نپالی","bcp":"ne-NP","tts":"ne","fam":"Indo-Aryan","reg":"Nepal","flag":"🇳🇵","diff":3,"p":[["नमस्ते, तपाईंलाई कस्तो छ आज?","Na-mas-te, ta-pain-lai kas-to chha?","Hello, how are you today?"],["तपाईंको सहयोगको लागि धेरै धन्यवाद।","Ta-pain-ko sa-ha-yog-ko laa-gi dhan-ya-bad.","Thank you very much for your help."],["हिमालको दृश्य बिहान निकै सुन्दर देखिन्छ।","Hi-mal-ko drish-ya ni-kai sun-dar.","The mountain view looks very beautiful in the morning."]]},{"id":"km","name":"Khmer (Cambodian)","fa":"خمری (کامبوجی)","bcp":"km-KH","tts":"km","fam":"Austroasiatic","reg":"Cambodia","flag":"🇰🇭","diff":3,"p":[["សួស្តី! តើអ្នកសុខសប្បាយជាទេថ្ងៃនេះ?","Suo-sdei! Tae neak sok sab-bay te?","Hello! Are you doing well today?"],["អរគុណច្រើនសម្រាប់ការជួយរបស់អ្នក។","Or-kun chraen sam-rab kar chuoy.","Thank you very much for your help."],["ម្ហូបនៅទីនេះឆ្ងាញ់ណាស់។","M-hob nov ti nih chhnganh nas.","The food here is very delicious."]]},{"id":"mn","name":"Mongolian","fa":"مغولی","bcp":"mn-MN","tts":"mn","fam":"Mongolic","reg":"Mongolia","flag":"🇲🇳","diff":3,"p":[["Сайн байна уу? Та өнөөдөр хэр байна даа?","Sain bai-noo? Ta oe-noe-doer kher baina?","Hello! How are you doing today?"],["Тусалсанд маш их баярлалаа!","Tu-sal-sand mash ikh ba-yar-la-laa!","Thank you very much for helping!"],["Тал нутгийн тэнгэр цэлмэг бөгөөд уудам юм.","Tal nut-giin ten-ger tsel-meg.","The steppe sky is clear and vast."]]},{"id":"mt","name":"Maltese","fa":"مالتی","bcp":"mt-MT","tts":"mt","fam":"Semitic","reg":"Malta","flag":"🇲🇹","diff":3,"p":[["Bonġu! Kif int illum? Nispera li int tajjeb.","Bon-joo! Keef int il-loom?","Good morning! How are you today?"],["Grazzi ħafna tal-għajnuna tiegħek.","Grat-see haf-na tal ai-noo-na.","Thank you very much for your help."],["Il-baħar madwar il-gżira huwa kaħlani sabiħ.","Il ba-har mad-war il gzee-ra.","The sea around the island is a lovely blue."]]}];
const GG_PLACES=[{"id":"eiffel","title":"Eiffel Tower","city":"Paris","country":"France","iso":"fr","cat":"landmark","wiki":"Eiffel_Tower","diff":1,"hint":"Iron lattice tower built for the 1889 World's Fair","fact":"330m tall icon standing on the Champ de Mars."},{"id":"colosseum","title":"Colosseum","city":"Rome","country":"Italy","iso":"it","cat":"landmark","wiki":"Colosseum","diff":1,"hint":"Ancient Roman oval amphitheatre","fact":"Built in 80 AD and could seat over 50,000 spectators."},{"id":"bigben","title":"Big Ben & Parliament","city":"London","country":"United Kingdom","iso":"gb","cat":"landmark","wiki":"Big_Ben","diff":1,"hint":"Gothic clock tower overlooking the Thames","fact":"Officially named Elizabeth Tower; chimes every quarter hour."},{"id":"tajmahal","title":"Taj Mahal","city":"Agra","country":"India","iso":"in","cat":"landmark","wiki":"Taj_Mahal","diff":1,"hint":"Ivory-white marble mausoleum","fact":"Commissioned in 1632 along the Yamuna River."},{"id":"statuelib","title":"Statue of Liberty","city":"New York","country":"United States","iso":"us","cat":"landmark","wiki":"Statue_of_Liberty","diff":1,"hint":"Copper torch-bearing monument in a harbour","fact":"Gifted by France and dedicated in 1886."},{"id":"giza","title":"Great Pyramid of Giza","city":"Giza","country":"Egypt","iso":"eg","cat":"landmark","wiki":"Great_Pyramid_of_Giza","diff":1,"hint":"Oldest of the Seven Wonders of the Ancient World","fact":"Built over 4,500 years ago on the edge of Cairo."},{"id":"sydneyop","title":"Sydney Opera House","city":"Sydney","country":"Australia","iso":"au","cat":"landmark","wiki":"Sydney_Opera_House","diff":1,"hint":"White sail-shaped performing arts roofs","fact":"Designed by Danish architect Jørn Utzon and opened in 1973."},{"id":"burjkhalifa","title":"Burj Khalifa","city":"Dubai","country":"United Arab Emirates","iso":"ae","cat":"landmark","wiki":"Burj_Khalifa","diff":1,"hint":"World's tallest skyscraper at 828 metres","fact":"Features 163 floors in downtown Dubai."},{"id":"greatwall","title":"Great Wall of China","city":"Beijing","country":"China","iso":"cn","cat":"landmark","wiki":"Great_Wall_of_China","diff":1,"hint":"Ancient stone fortification snaking over mountain ridges","fact":"Total length across dynasties exceeds 21,000 km."},{"id":"sagrada","title":"Sagrada Família","city":"Barcelona","country":"Spain","iso":"es","cat":"landmark","wiki":"Sagrada_Família","diff":1,"hint":"Antoni Gaudí's towering modernist basilica","fact":"Under construction since 1882 with soaring organic spires."},{"id":"christrio","title":"Christ the Redeemer","city":"Rio de Janeiro","country":"Brazil","iso":"br","cat":"landmark","wiki":"Christ_the_Redeemer_(statue)","diff":1,"hint":"Art Deco statue atop Corcovado mountain","fact":"Stands 30m tall overlooking Guanabara Bay."},{"id":"machupicchu","title":"Machu Picchu","city":"Cusco","country":"Peru","iso":"pe","cat":"landmark","wiki":"Machu_Picchu","diff":1,"hint":"15th-century Incan citadel high in the Andes","fact":"Perched 2,430m above sea level in misty cloud forest."},{"id":"petra","title":"Al-Khazneh (Petra)","city":"Ma'an","country":"Jordan","iso":"jo","cat":"landmark","wiki":"Al-Khazneh","diff":1,"hint":"Rose-red facade carved straight into sandstone cliffs","fact":"Built by the Nabataeans over 2,000 years ago."},{"id":"acropolis","title":"Parthenon (Acropolis)","city":"Athens","country":"Greece","iso":"gr","cat":"landmark","wiki":"Parthenon","diff":1,"hint":"Marble temple dedicated to Athena on a rocky hilltop","fact":"Completed in 438 BC as the symbol of ancient Greece."},{"id":"goldengate","title":"Golden Gate Bridge","city":"San Francisco","country":"United States","iso":"us","cat":"landmark","wiki":"Golden_Gate_Bridge","diff":1,"hint":"International Orange suspension bridge over foggy straits","fact":"Spans 2.7 km connecting San Francisco to Marin County."},{"id":"azadi","title":"Azadi Tower","city":"Tehran","country":"Iran","iso":"ir","cat":"landmark","wiki":"Azadi_Tower","diff":1,"hint":"White marble arch monument blending Sassanian & Islamic style","fact":"Completed in 1971 using 8,000 cut blocks of Isfahan marble."},{"id":"persepolis","title":"Persepolis","city":"Shiraz","country":"Iran","iso":"ir","cat":"landmark","wiki":"Persepolis","diff":1,"hint":"Ceremonial capital of the Achaemenid Persian Empire","fact":"Founded by Darius the Great around 518 BC."},{"id":"siosepol","title":"Si-o-se-pol Bridge","city":"Isfahan","country":"Iran","iso":"ir","cat":"landmark","wiki":"Si-o-se-pol","diff":2,"hint":"Famous 33-arch Safavid stone bridge glowing at night","fact":"Built in 1602 spanning nearly 300m over the Zayanderud."},{"id":"naqsh","title":"Naqsh-e Jahan Square","city":"Isfahan","country":"Iran","iso":"ir","cat":"landmark","wiki":"Naqsh-e_Jahan_Square","diff":2,"hint":"Vast turquoise-tiled royal square with Shah Mosque","fact":"One of the largest historic public squares on Earth."},{"id":"brandenburg","title":"Brandenburg Gate","city":"Berlin","country":"Germany","iso":"de","cat":"landmark","wiki":"Brandenburg_Gate","diff":1,"hint":"18th-century neoclassical monument topped by a chariot","fact":"Became the symbol of German reunification in 1989."},{"id":"neuschwanstein","title":"Neuschwanstein Castle","city":"Schwangau","country":"Germany","iso":"de","cat":"landmark","wiki":"Neuschwanstein_Castle","diff":1,"hint":"Fairytale white hilltop palace in the Bavarian Alps","fact":"Inspired Sleeping Beauty's castle at Disneyland."},{"id":"hagiasophia","title":"Hagia Sophia","city":"Istanbul","country":"Turkey","iso":"tr","cat":"landmark","wiki":"Hagia_Sophia","diff":1,"hint":"Monumental domed architectural marvel with 4 minarets","fact":"Originally built in 537 AD overlooking the Bosphorus."},{"id":"pisa","title":"Leaning Tower of Pisa","city":"Pisa","country":"Italy","iso":"it","cat":"landmark","wiki":"Leaning_Tower_of_Pisa","diff":1,"hint":"Famous tilted white marble bell tower","fact":"Began tilting during construction in the 12th century."},{"id":"trevi","title":"Trevi Fountain","city":"Rome","country":"Italy","iso":"it","cat":"landmark","wiki":"Trevi_Fountain","diff":1,"hint":"Baroque travertine fountain where visitors toss coins","fact":"Over €1 million in coins is swept up for charity each year."},{"id":"alhambra","title":"Alhambra Palace","city":"Granada","country":"Spain","iso":"es","cat":"landmark","wiki":"Alhambra","diff":2,"hint":"Moorish hilltop fortress & courtyard gardens","fact":"Masterpiece of Nasrid stucco geometry backed by Sierra Nevada."},{"id":"stonehenge","title":"Stonehenge","city":"Salisbury","country":"United Kingdom","iso":"gb","cat":"landmark","wiki":"Stonehenge","diff":1,"hint":"Prehistoric ring of giant standing sarsen stones","fact":"Aligned with the sunrise of the summer solstice."},{"id":"towerbridge","title":"Tower Bridge","city":"London","country":"United Kingdom","iso":"gb","cat":"landmark","wiki":"Tower_Bridge","diff":1,"hint":"Twin-tower bascule suspension bridge with blue trim","fact":"Lifts its roadway over 800 times a year for ships."},{"id":"angkorwat","title":"Angkor Wat","city":"Siem Reap","country":"Cambodia","iso":"kh","cat":"landmark","wiki":"Angkor_Wat","diff":1,"hint":"Five lotus-bud temple towers reflected in a moat","fact":"The world's largest religious monument complex."},{"id":"chichenitza","title":"Chichen Itza (El Castillo)","city":"Yucatán","country":"Mexico","iso":"mx","cat":"landmark","wiki":"El_Castillo,_Chichen_Itza","diff":1,"hint":"Stepped Mayan stone pyramid","fact":"During equinoxes, shadows form a descending serpent on its steps."},{"id":"petronas","title":"Petronas Twin Towers","city":"Kuala Lumpur","country":"Malaysia","iso":"my","cat":"landmark","wiki":"Petronas_Towers","diff":1,"hint":"88-floor twin skyscrapers linked by a high skybridge","fact":"Tallest twin towers in the world at 451.9m."},{"id":"marinabay","title":"Marina Bay Sands","city":"Singapore","country":"Singapore","iso":"sg","cat":"landmark","wiki":"Marina_Bay_Sands","diff":1,"hint":"Three hotel towers topped by a giant ship-like sky park","fact":"Features the world's largest rooftop infinity pool."},{"id":"stbasil","title":"Saint Basil's Cathedral","city":"Moscow","country":"Russia","iso":"ru","cat":"landmark","wiki":"Saint_Basil's_Cathedral","diff":1,"hint":"Colourful swirled onion-domed cathedral on Red Square","fact":"Built in 1561 with nine distinct chapels."},{"id":"cntower","title":"CN Tower","city":"Toronto","country":"Canada","iso":"ca","cat":"landmark","wiki":"CN_Tower","diff":1,"hint":"553m concrete needle tower beside Lake Ontario","fact":"Held the record for world's tallest freestanding structure for 32 years."},{"id":"fushimi","title":"Fushimi Inari Shrine","city":"Kyoto","country":"Japan","iso":"jp","cat":"landmark","wiki":"Fushimi_Inari-taisha","diff":1,"hint":"Thousands of vermilion red torii gates winding up a mountain","fact":"Dedicated to Inari, the Shinto god of rice and prosperity."},{"id":"gyeongbok","title":"Gyeongbokgung Palace","city":"Seoul","country":"South Korea","iso":"kr","cat":"landmark","wiki":"Gyeongbokgung","diff":2,"hint":"Grand Joseon dynasty royal palace framed by mountains","fact":"Originally built in 1395 in northern Seoul."},{"id":"taipei101","title":"Taipei 101","city":"Taipei","country":"Taiwan","iso":"tw","cat":"landmark","wiki":"Taipei_101","diff":2,"hint":"Bamboo-segment shaped supertall skyscraper","fact":"Houses a giant 660-tonne gold tuned mass damper against typhoons."},{"id":"atomium","title":"Atomium","city":"Brussels","country":"Belgium","iso":"be","cat":"landmark","wiki":"Atomium","diff":2,"hint":"Nine giant gleaming stainless steel spheres connected by tubes","fact":"Built for Expo 58, magnifying an iron crystal 165 billion times."},{"id":"charlesbridge","title":"Charles Bridge","city":"Prague","country":"Czechia","iso":"cz","cat":"landmark","wiki":"Charles_Bridge","diff":2,"hint":"Medieval Gothic stone bridge lined with 30 Baroque statues","fact":"Crosses the Vltava River connecting Old Town to Prague Castle."},{"id":"budaparl","title":"Hungarian Parliament","city":"Budapest","country":"Hungary","iso":"hu","cat":"landmark","wiki":"Hungarian_Parliament_Building","diff":2,"hint":"Gothic Revival riverfront palace glowing golden on the Danube","fact":"Third largest parliament building in the world with 691 rooms."},{"id":"sheikhzayed","title":"Sheikh Zayed Grand Mosque","city":"Abu Dhabi","country":"United Arab Emirates","iso":"ae","cat":"landmark","wiki":"Sheikh_Zayed_Grand_Mosque","diff":2,"hint":"Gleaming white marble mosque with 82 domes & reflecting pools","fact":"Holds the world's largest hand-knotted Iranian carpet."},{"id":"registan","title":"Registan Square","city":"Samarkand","country":"Uzbekistan","iso":"uz","cat":"landmark","wiki":"Registan","diff":2,"hint":"Three monumental turquoise-tiled Silk Road madrasas","fact":"The crowning architectural jewel of the Timurid Renaissance."},{"id":"flametowers","title":"Flame Towers","city":"Baku","country":"Azerbaijan","iso":"az","cat":"landmark","wiki":"Flame_Towers","diff":2,"hint":"Trio of curved flame-shaped LED skyscrapers","fact":"Overlooks the Caspian Sea, illuminating the night sky like fire."},{"id":"bran","title":"Bran Castle","city":"Brașov","country":"Romania","iso":"ro","cat":"landmark","wiki":"Bran_Castle","diff":2,"hint":"Cliffside Transylvanian fortress linked to Dracula legend","fact":"Built in 1388 on the border of Transylvania and Wallachia."},{"id":"montstmichel","title":"Mont-Saint-Michel","city":"Normandy","country":"France","iso":"fr","cat":"landmark","wiki":"Mont-Saint-Michel","diff":1,"hint":"Tidal island abbey rising dramatically out of sea flats","fact":"Accessible only by causeway when fierce Atlantic tides surge in."},{"id":"chillon","title":"Château de Chillon","city":"Montreux","country":"Switzerland","iso":"ch","cat":"landmark","wiki":"Chillon_Castle","diff":2,"hint":"Medieval island castle perched on Lake Geneva","fact":"Backed by the snow-capped Swiss Alps."},{"id":"belem","title":"Belém Tower","city":"Lisbon","country":"Portugal","iso":"pt","cat":"landmark","wiki":"Belém_Tower","diff":2,"hint":"16th-century limestone fortress guarding the Tagus River","fact":"Ceremonial gateway for Age of Discovery voyages."},{"id":"merlion","title":"Merlion Park","city":"Singapore","country":"Singapore","iso":"sg","cat":"landmark","wiki":"Merlion","diff":2,"hint":"Mythical lion-headed fish spouting water into a bay","fact":"Official mascot symbol of Singapore."},{"id":"moai","title":"Moai of Easter Island","city":"Rapa Nui","country":"Chile","iso":"cl","cat":"landmark","wiki":"Moai","diff":1,"hint":"Giant monolithic human head statues on volcanic hills","fact":"Nearly 1,000 statues carved by the Rapa Nui people."},{"id":"blue_mosque","title":"Blue Mosque","city":"Istanbul","country":"Turkey","iso":"tr","cat":"landmark","wiki":"Blue_Mosque,_Istanbul","diff":2,"hint":"Six-minaret Ottoman mosque lined with blue İznik tiles","fact":"Officially the Sultan Ahmed Mosque, built in 1616."},{"id":"hawa_mahal","title":"Hawa Mahal","city":"Jaipur","country":"India","iso":"in","cat":"landmark","wiki":"Hawa_Mahal","diff":2,"hint":"Pink sandstone 'Palace of Winds' with 953 honeycomb windows","fact":"Built in 1799 in Rajasthan's Pink City."},{"id":"potala","title":"Potala Palace","city":"Lhasa","country":"China","iso":"cn","cat":"landmark","wiki":"Potala_Palace","diff":2,"hint":"Red-and-white fortress palace soaring 3,700m above sea level","fact":"Contains over 1,000 rooms perched on Marpo Ri hill."},{"id":"hassanii","title":"Hassan II Mosque","city":"Casablanca","country":"Morocco","iso":"ma","cat":"landmark","wiki":"Hassan_II_Mosque","diff":2,"hint":"Oceanfront mosque with a 210-metre laser-topped minaret","fact":"Built partially over the Atlantic Ocean waves."},{"id":"wat_arun","title":"Wat Arun (Temple of Dawn)","city":"Bangkok","country":"Thailand","iso":"th","cat":"landmark","wiki":"Wat_Arun","diff":2,"hint":"Porcelain-encrusted Khmer-style spire on the Chao Phraya River","fact":"Glitters brightly at sunrise and golden hour."},{"id":"hallgrim","title":"Hallgrímskirkja","city":"Reykjavik","country":"Iceland","iso":"is","cat":"landmark","wiki":"Hallgrímskirkja","diff":2,"hint":"Stepped concrete church inspired by volcanic basalt columns","fact":"Tallest church in Iceland with panoramic harbour views."},{"id":"edinburgh","title":"Edinburgh Castle","city":"Edinburgh","country":"United Kingdom","iso":"gb","cat":"landmark","wiki":"Edinburgh_Castle","diff":2,"hint":"Historic stone fortress perched on an extinct volcano crag","fact":"Fires the One O'Clock Gun over the Scottish capital daily."},{"id":"shwedagon","title":"Shwedagon Pagoda","city":"Yangon","country":"Myanmar","iso":"mm","cat":"landmark","wiki":"Shwedagon_Pagoda","diff":3,"hint":"99-metre stupa gilded in real gold plates and diamonds","fact":"Most sacred Buddhist pagoda in Myanmar."},{"id":"venice","title":"Grand Canal & Gondolas","city":"Venice","country":"Italy","iso":"it","cat":"city","wiki":"Grand_Canal_(Venice)","diff":1,"hint":"Waterway boulevard lined with Renaissance palazzos","fact":"Built on more than 100 small islands connected by 400+ bridges."},{"id":"santorini","title":"Oia Blue Domes","city":"Santorini","country":"Greece","iso":"gr","cat":"city","wiki":"Oia,_Greece","diff":1,"hint":"Whitewashed cliffside village with bright cobalt domes","fact":"Perched above a flooded volcanic caldera in the Aegean Sea."},{"id":"shibuya","title":"Shibuya Crossing","city":"Tokyo","country":"Japan","iso":"jp","cat":"city","wiki":"Shibuya_Crossing","diff":1,"hint":"World's busiest neon-lit pedestrian scramble intersection","fact":"Up to 3,000 people cross at a single green light."},{"id":"timessq","title":"Times Square","city":"New York","country":"United States","iso":"us","cat":"city","wiki":"Times_Square","diff":1,"hint":"Dazzling canyon of giant Broadway billboards and yellow cabs","fact":"Nicknamed 'The Crossroads of the World' in Midtown Manhattan."},{"id":"nyhavn","title":"Nyhavn Harbour","city":"Copenhagen","country":"Denmark","iso":"dk","cat":"city","wiki":"Nyhavn","diff":1,"hint":"17th-century canal lined with brightly painted townhouses & boats","fact":"Hans Christian Andersen lived in three different houses here."},{"id":"amsterdam","title":"Amsterdam Canal Ring","city":"Amsterdam","country":"Netherlands","iso":"nl","cat":"city","wiki":"Canals_of_Amsterdam","diff":1,"hint":"Narrow gabled brick houses, humpback bridges, and bicycles","fact":"Over 100 km of canals and 1,500 bridges."},{"id":"chefchaouen","title":"Chefchaouen Blue Medina","city":"Chefchaouen","country":"Morocco","iso":"ma","cat":"city","wiki":"Chefchaouen","diff":1,"hint":"Hillside old town washed entirely in powder-blue alleys","fact":"Tucked inside Morocco's Rif Mountains."},{"id":"dubrovnik","title":"Dubrovnik Old Town","city":"Dubrovnik","country":"Croatia","iso":"hr","cat":"city","wiki":"Dubrovnik","diff":1,"hint":"Orange-roofed walled medieval city jutting into the Adriatic","fact":"Famous filming location for King's Landing."},{"id":"hallstatt","title":"Hallstatt Lakeside Village","city":"Hallstatt","country":"Austria","iso":"at","cat":"city","wiki":"Hallstatt","diff":1,"hint":"Alpine timber village reflected in a mirror mountain lake","fact":"Home to one of the world's oldest salt mines."},{"id":"cinqueterre","title":"Manarola (Cinque Terre)","city":"La Spezia","country":"Italy","iso":"it","cat":"city","wiki":"Manarola","diff":1,"hint":"Pastel rainbow houses stacked vertically on coastal cliffs","fact":"One of five car-free Ligurian fishing villages."},{"id":"hongkong","title":"Victoria Harbour Skyline","city":"Hong Kong","country":"China","iso":"cn","cat":"city","wiki":"Victoria_Harbour","diff":1,"hint":"Dense neon skyscraper wall backed by steep green peaks","fact":"More skyscrapers than any other city on Earth."},{"id":"lasvegas","title":"The Las Vegas Strip","city":"Las Vegas","country":"United States","iso":"us","cat":"city","wiki":"Las_Vegas_Strip","diff":1,"hint":"Desert neon boulevard with resort fountains and casinos","fact":"One of the brightest spots visible from outer space."},{"id":"havana","title":"Old Havana & Vintage Cars","city":"Havana","country":"Cuba","iso":"cu","cat":"city","wiki":"Old_Havana","diff":1,"hint":"Pastel colonial facades and gleaming 1950s classic cruisers","fact":"UNESCO heritage neighbourhood founded in 1519."},{"id":"dubaimarina","title":"Palm Jumeirah","city":"Dubai","country":"United Arab Emirates","iso":"ae","cat":"city","wiki":"Palm_Jumeirah","diff":1,"hint":"Man-made archipelago shaped like a giant palm tree","fact":"Visible from orbit with 16 frond islands."},{"id":"capetown","title":"Bo-Kaap & Table Mountain","city":"Cape Town","country":"South Africa","iso":"za","cat":"city","wiki":"Bo-Kaap","diff":2,"hint":"Vibrant neon-painted terraced houses beneath a flat peak","fact":"Historic Cape Malay neighbourhood on Signal Hill."},{"id":"gamlastan","title":"Gamla Stan (Old Town)","city":"Stockholm","country":"Sweden","iso":"se","cat":"city","wiki":"Gamla_stan","diff":2,"hint":"Ochre & terracotta Nordic gables along cobbled alleys","fact":"Medieval island heart of Sweden's capital."},{"id":"hoian","title":"Hoi An Lantern Town","city":"Hoi An","country":"Vietnam","iso":"vn","cat":"city","wiki":"Hội_An","diff":2,"hint":"Mustard-yellow historic merchant streets glowing with silk lanterns","fact":"Former 16th-century trading port in central Vietnam."},{"id":"cartagena","title":"Cartagena Walled City","city":"Cartagena","country":"Colombia","iso":"co","cat":"city","wiki":"Cartagena,_Colombia","diff":2,"hint":"Bougainvillea-draped Caribbean colonial balconies","fact":"UNESCO fortress port on Colombia's northern coast."},{"id":"positano","title":"Positano (Amalfi Coast)","city":"Positano","country":"Italy","iso":"it","cat":"city","wiki":"Positano","diff":1,"hint":"Cascading pastel cliffside resort above pebbly blue coves","fact":"Jewel of southern Italy's dramatic Amalfi coastline."},{"id":"mykonos","title":"Mykonos Windmills","city":"Mykonos","country":"Greece","iso":"gr","cat":"city","wiki":"Mykonos","diff":1,"hint":"Row of white thatched-roof windmills overlooking Little Venice","fact":"Built by Venetians in the 16th century to mill wheat."},{"id":"tallinn","title":"Tallinn Old Town","city":"Tallinn","country":"Estonia","iso":"ee","cat":"city","wiki":"Tallinn","diff":2,"hint":"Red-coned medieval turrets and intact Hanseatic walls","fact":"One of Europe's best-preserved medieval walled cities."},{"id":"zurich","title":"Lucerne Chapel Bridge","city":"Lucerne","country":"Switzerland","iso":"ch","cat":"city","wiki":"Kapellbrücke","diff":2,"hint":"Covered wooden flower-lined bridge & stone water tower","fact":"Europe's oldest wooden covered bridge, dating to 1333."},{"id":"bruges","title":"Bruges Canals & Belfry","city":"Bruges","country":"Belgium","iso":"be","cat":"city","wiki":"Bruges","diff":2,"hint":"Fairy-tale Flemish brick alleys, swans, and medieval belfry","fact":"Nicknamed the 'Venice of the North'."},{"id":"lisbon_tram","title":"Lisbon Tram 28","city":"Lisbon","country":"Portugal","iso":"pt","cat":"city","wiki":"Trams_in_Lisbon","diff":1,"hint":"Iconic bright yellow vintage tram climbing steep tiled streets","fact":"Weaves through Alfama's narrow historic lanes."},{"id":"buenosaires","title":"La Boca (Caminito)","city":"Buenos Aires","country":"Argentina","iso":"ar","cat":"city","wiki":"La_Boca","diff":2,"hint":"Patchwork corrugated houses painted in bold primary colours","fact":"Cradle of tango and Boca Juniors football club."},{"id":"zanzibar","title":"Stone Town","city":"Zanzibar","country":"Tanzania","iso":"tz","cat":"city","wiki":"Stone_Town","diff":3,"hint":"Coral-stone Swahili alleys and intricately carved wooden doors","fact":"Historic spice-island capital off East Africa."},{"id":"kotor","title":"Bay of Kotor Old Town","city":"Kotor","country":"Montenegro","iso":"me","cat":"city","wiki":"Kotor","diff":2,"hint":"Walled Adriatic town wedged between sheer cliffs and fjord-like bay","fact":"Fortress walls climb 1,350 steps up the mountainside."},{"id":"mostar","title":"Stari Most (Old Bridge)","city":"Mostar","country":"Bosnia and Herzegovina","iso":"ba","cat":"city","wiki":"Stari_Most","diff":2,"hint":"Steep curved Ottoman stone arch over emerald river water","fact":"Local divers leap 24 metres from its peak every summer."},{"id":"doha","title":"Doha West Bay Skyline","city":"Doha","country":"Qatar","iso":"qa","cat":"city","wiki":"Doha","diff":2,"hint":"Futuristic glass towers reflected behind wooden dhow boats","fact":"Capital skyline curving around a 7km waterfront Corniche."},{"id":"seoul_bukchon","title":"Bukchon Hanok Village","city":"Seoul","country":"South Korea","iso":"kr","cat":"city","wiki":"Bukchon_Hanok_Village","diff":2,"hint":"Traditional tiled-roof Korean courtyard homes framing modern towers","fact":"600-year-old historic neighbourhood in central Seoul."},{"id":"kyoto_gion","title":"Gion Wooden Streets","city":"Kyoto","country":"Japan","iso":"jp","cat":"city","wiki":"Gion","diff":2,"hint":"Lantern-lit wooden machiya teahouses and stone lanes","fact":"Japan's most famous traditional geisha district."},{"id":"colmar","title":"Colmar (Little Venice)","city":"Colmar","country":"France","iso":"fr","cat":"city","wiki":"Colmar","diff":2,"hint":"Half-timbered Alsatian storybook houses lining a flower canal","fact":"Inspired the animated village in Howl's Moving Castle."},{"id":"alberobello","title":"Trulli of Alberobello","city":"Alberobello","country":"Italy","iso":"it","cat":"city","wiki":"Alberobello","diff":2,"hint":"Whitewashed dry-stone huts with conical grey roofs","fact":"Found in southern Italy's Puglia region."},{"id":"bergen","title":"Bryggen Wharf","city":"Bergen","country":"Norway","iso":"no","cat":"city","wiki":"Bryggen","diff":2,"hint":"Row of colourful wooden Hanseatic harbour merchant houses","fact":"Gateway to Norway's western fjords."},{"id":"porto","title":"Dom Luís I Bridge & Ribeira","city":"Porto","country":"Portugal","iso":"pt","cat":"city","wiki":"Dom_Luís_I_Bridge","diff":2,"hint":"Double-deck iron arch bridge over tiled riverside wine cellars","fact":"Designed by a pupil of Gustave Eiffel across the Douro."},{"id":"quebec","title":"Château Frontenac","city":"Quebec City","country":"Canada","iso":"ca","cat":"city","wiki":"Château_Frontenac","diff":2,"hint":"Turreted copper-roofed castle hotel overlooking the St. Lawrence","fact":"Often called the most photographed hotel in the world."},{"id":"yazd","title":"Yazd Windcatchers (Badgirs)","city":"Yazd","country":"Iran","iso":"ir","cat":"city","wiki":"Yazd","diff":2,"hint":"Mud-brick desert rooftops studded with ancient cooling towers","fact":"One of the oldest desert cities on Earth, cooled naturally."},{"id":"kuala_batu","title":"Batu Caves Rainbow Steps","city":"Kuala Lumpur","country":"Malaysia","iso":"my","cat":"city","wiki":"Batu_Caves","diff":2,"hint":"272 rainbow-painted steps beneath a towering golden statue","fact":"Limestone cavern shrine just north of Malaysia's capital."},{"id":"sintra","title":"Pena Palace","city":"Sintra","country":"Portugal","iso":"pt","cat":"city","wiki":"Pena_Palace","diff":2,"hint":"Vivid yellow-and-red Romanticist hilltop palace in the mist","fact":"Stands above pine forests west of Lisbon."},{"id":"guanajuato","title":"Guanajuato Colourful Hills","city":"Guanajuato","country":"Mexico","iso":"mx","cat":"city","wiki":"Guanajuato","diff":3,"hint":"Steep silver-mining valley packed with bright rainbow homes","fact":"Famous for underground tunnels and alley serenades."},{"id":"mtfuji","title":"Mount Fuji","city":"Honshu","country":"Japan","iso":"jp","cat":"nature","wiki":"Mount_Fuji","diff":1,"hint":"Near-perfect snow-capped volcanic cone","fact":"Japan's highest peak at 3,776m, often framed by cherry blossoms."},{"id":"cappadocia","title":"Cappadocia Hot Air Balloons","city":"Göreme","country":"Turkey","iso":"tr","cat":"nature","wiki":"Cappadocia","diff":1,"hint":"Hundreds of sunrise balloons floating over fairy-chimney rocks","fact":"Ancient underground cities lie beneath its volcanic valleys."},{"id":"halong","title":"Hạ Long Bay","city":"Quảng Ninh","country":"Vietnam","iso":"vn","cat":"nature","wiki":"Hạ_Long_Bay","diff":1,"hint":"Emerald waters studded with 1,600+ jungle limestone karsts","fact":"Name translates to 'Descending Dragon Bay'."},{"id":"matterhorn","title":"The Matterhorn","city":"Zermatt","country":"Switzerland","iso":"ch","cat":"nature","wiki":"Matterhorn","diff":1,"hint":"Razor-sharp pyramidal Alpine peak featured on chocolate bars","fact":"Rises 4,478m on the Swiss-Italian border."},{"id":"grandcanyon","title":"Grand Canyon","city":"Arizona","country":"United States","iso":"us","cat":"nature","wiki":"Grand_Canyon","diff":1,"hint":"Mile-deep layered red-rock gorge carved by the Colorado River","fact":"Exposes nearly two billion years of Earth's geology."},{"id":"niagara","title":"Niagara Falls","city":"Ontario","country":"Canada","iso":"ca","cat":"nature","wiki":"Niagara_Falls","diff":1,"hint":"Massive horseshoe waterfall thundering with mist","fact":"Straddles the border of Canada and the United States."},{"id":"banff","title":"Moraine Lake (Banff)","city":"Banff","country":"Canada","iso":"ca","cat":"nature","wiki":"Moraine_Lake","diff":1,"hint":"Glacier-fed electric turquoise lake framed by ten jagged peaks","fact":"Iconic sight in the Canadian Rocky Mountains."},{"id":"uluru","title":"Uluru (Ayers Rock)","city":"Northern Territory","country":"Australia","iso":"au","cat":"nature","wiki":"Uluru","diff":1,"hint":"Giant glowing red sandstone monolith in the Outback","fact":"Sacred site of the Anangu Aboriginal people."},{"id":"uyuni","title":"Salar de Uyuni","city":"Potosí","country":"Bolivia","iso":"bo","cat":"nature","wiki":"Salar_de_Uyuni","diff":1,"hint":"World's largest salt flat turning into a giant sky mirror","fact":"Spans over 10,000 square kilometres in the Andes."},{"id":"iguazu","title":"Iguazu Falls","city":"Misiones","country":"Argentina","iso":"ar","cat":"nature","wiki":"Iguazu_Falls","diff":2,"hint":"275 subtropical jungle cascades roaring in a giant crescent","fact":"World's largest waterfall system, shared with Brazil."},{"id":"kilimanjaro","title":"Mount Kilimanjaro","city":"Moshi","country":"Tanzania","iso":"tz","cat":"nature","wiki":"Mount_Kilimanjaro","diff":1,"hint":"Snow-crowned volcano rising solo above African savannah","fact":"Africa's highest peak at 5,895m."},{"id":"pamukkale","title":"Pamukkale Travertines","city":"Denizli","country":"Turkey","iso":"tr","cat":"nature","wiki":"Pamukkale","diff":1,"hint":"Bright white calcium terrace pools filled with blue thermal water","fact":"Name means 'Cotton Castle' in Turkish."},{"id":"bled","title":"Lake Bled Island","city":"Bled","country":"Slovenia","iso":"si","cat":"nature","wiki":"Lake_Bled","diff":1,"hint":"Tiny church island in the middle of an emerald Alpine lake","fact":"Visitors ring the church's wishing bell by wooden pletna boat."},{"id":"milford","title":"Milford Sound","city":"Fiordland","country":"New Zealand","iso":"nz","cat":"nature","wiki":"Milford_Sound","diff":2,"hint":"Sheer rainforest fjord cliffs plunging into dark waters","fact":"Carved by Ice Age glaciers on the South Island."},{"id":"cliffmoher","title":"Cliffs of Moher","city":"Clare","country":"Ireland","iso":"ie","cat":"nature","wiki":"Cliffs_of_Moher","diff":1,"hint":"Dramatic 214m sheer green-topped sea cliffs facing the Atlantic","fact":"Stretch 14 km along Ireland's Wild Atlantic Way."},{"id":"giants","title":"Giant's Causeway","city":"Antrim","country":"United Kingdom","iso":"gb","cat":"nature","wiki":"Giant's_Causeway","diff":2,"hint":"40,000 interlocking hexagonal volcanic basalt columns","fact":"Natural coastal wonder in Northern Ireland."},{"id":"bluelagoon","title":"Blue Lagoon Geothermal Spa","city":"Grindavík","country":"Iceland","iso":"is","cat":"nature","wiki":"Blue_Lagoon_(geothermal_spa)","diff":1,"hint":"Steaming milky-blue mineral waters surrounded by black lava","fact":"Silica-rich waters stay around 39°C year-round."},{"id":"sossusvlei","title":"Deadvlei Red Dunes","city":"Namib","country":"Namibia","iso":"na","cat":"nature","wiki":"Deadvlei","diff":2,"hint":"900-year-old blackened camelthorn trees on white clay under orange dunes","fact":"Surrounded by some of the tallest sand dunes on Earth."},{"id":"baobab","title":"Avenue of the Baobabs","city":"Morondava","country":"Madagascar","iso":"mg","cat":"nature","wiki":"Avenue_of_the_Baobabs","diff":2,"hint":"Dirt road lined with towering 800-year-old swollen-trunk trees","fact":"Endemic Grandidier's baobabs reach 30 metres high."},{"id":"zhangjiajie","title":"Zhangjiajie Pillar Forest","city":"Hunan","country":"China","iso":"cn","cat":"nature","wiki":"Zhangjiajie_National_Forest_Park","diff":2,"hint":"Misty floating quartz-sandstone spires that inspired Avatar","fact":"Over 3,000 narrow needle peaks soar from the valley floor."},{"id":"trolltunga","title":"Trolltunga Cliff","city":"Vestland","country":"Norway","iso":"no","cat":"nature","wiki":"Trolltunga","diff":2,"hint":"Narrow horizontal rock tongue jutting 700m above a fjord lake","fact":"Name translates literally to 'Troll's Tongue'."},{"id":"damavand","title":"Mount Damavand","city":"Mazandaran","country":"Iran","iso":"ir","cat":"nature","wiki":"Mount_Damavand","diff":2,"hint":"Highest volcano in Asia rising 5,610m above the Alborz range","fact":"Revered symbol in Persian mythology and poetry."},{"id":"wadirum","title":"Wadi Rum Red Desert","city":"Aqaba","country":"Jordan","iso":"jo","cat":"nature","wiki":"Wadi_Rum","diff":2,"hint":"Martian red sandstone valleys and natural rock arches","fact":"Filming location for Dune, The Martian, and Lawrence of Arabia."},{"id":"tablemtn","title":"Table Mountain","city":"Cape Town","country":"South Africa","iso":"za","cat":"nature","wiki":"Table_Mountain","diff":1,"hint":"Iconic flat-topped plateau draped in a 'tablecloth' of cloud","fact":"One of the New 7 Wonders of Nature."},{"id":"plitvice","title":"Plitvice Lakes","city":"Lika","country":"Croatia","iso":"hr","cat":"nature","wiki":"Plitvice_Lakes_National_Park","diff":2,"hint":"16 terraced turquoise lakes linked by wooden boardwalks & falls","fact":"Croatia's oldest and largest national park."},{"id":"torres","title":"Torres del Paine","city":"Patagonia","country":"Chile","iso":"cl","cat":"nature","wiki":"Torres_del_Paine_National_Park","diff":2,"hint":"Three soaring granite horn towers above glacial lakes","fact":"Iconic trekking paradise near the tip of South America."},{"id":"victoriafalls","title":"Victoria Falls","city":"Livingstone","country":"Zimbabwe","iso":"zw","cat":"nature","wiki":"Victoria_Falls","diff":2,"hint":"1.7-kilometre-wide curtain of falling Zambezi River mist","fact":"Locally named Mosi-oa-Tunya — 'The Smoke That Thunders'."},{"id":"socotra","title":"Dragon Blood Trees of Socotra","city":"Socotra","country":"Yemen","iso":"ye","cat":"nature","wiki":"Dracaena_cinnabari","diff":3,"hint":"Alien umbrella-shaped trees found nowhere else on Earth","fact":"Over a third of Socotra's plant life is endemic."},{"id":"redbus","title":"Red Double-Decker Bus","city":"London","country":"United Kingdom","iso":"gb","cat":"culture","wiki":"AEC_Routemaster","diff":1,"hint":"Iconic crimson two-storey city transit icon","fact":"Symbol of British streets since the 1950s."},{"id":"tuktuk","title":"Auto Rickshaw (Tuk-Tuk)","city":"Bangkok","country":"Thailand","iso":"th","cat":"culture","wiki":"Auto_rickshaw","diff":1,"hint":"Zippy open-air three-wheeled neon street taxi","fact":"Signature way to weave through Southeast Asian traffic."},{"id":"shinkansen","title":"Shinkansen Bullet Train","city":"Tokyo","country":"Japan","iso":"jp","cat":"culture","wiki":"Shinkansen","diff":1,"hint":"Sleek aerodynamic high-speed rail network","fact":"Averages under 1 minute delay per year since 1964."},{"id":"windmill","title":"Kinderdijk Windmills","city":"Rotterdam","country":"Netherlands","iso":"nl","cat":"culture","wiki":"Kinderdijk","diff":1,"hint":"19 historic brick and thatch water-pumping windmills","fact":"Kept low-lying polders dry since 1740."},{"id":"persianrug","title":"Hand-Woven Persian Carpet","city":"Tabriz","country":"Iran","iso":"ir","cat":"culture","wiki":"Persian_carpet","diff":1,"hint":"Intricate floral medallion silk & wool tapestry art","fact":"Over 2,500 years of master weaving heritage."},{"id":"matryoshka","title":"Matryoshka Nesting Dolls","city":"Moscow","country":"Russia","iso":"ru","cat":"culture","wiki":"Matryoshka_doll","diff":1,"hint":"Hand-painted wooden dolls tucked one inside another","fact":"First carved in 1890, symbolizing family and warmth."},{"id":"sushi","title":"Nigiri & Maki Sushi","city":"Tokyo","country":"Japan","iso":"jp","cat":"culture","wiki":"Sushi","diff":1,"hint":"Vinegared rice paired with fresh sashimi & nori","fact":"Evolved from ancient fermented fish preservation."},{"id":"paella","title":"Valencian Paella","city":"Valencia","country":"Spain","iso":"es","cat":"culture","wiki":"Paella","diff":1,"hint":"Saffron-infused rice dish cooked in a wide shallow pan","fact":"Named after the traditional flat two-handled pan."},{"id":"croissant","title":"Flaky Butter Croissant","city":"Paris","country":"France","iso":"fr","cat":"culture","wiki":"Croissant","diff":1,"hint":"Crescent-shaped laminated golden bakery pastry","fact":"Staple of every French boulangerie morning."},{"id":"tacos","title":"Al Pastor Street Tacos","city":"Mexico City","country":"Mexico","iso":"mx","cat":"culture","wiki":"Taco","diff":1,"hint":"Warm corn tortillas topped with spiced meat, lime & cilantro","fact":"UNESCO-recognized pillar of Mexican street cuisine."},{"id":"ghormeh","title":"Ghormeh Sabzi","city":"Tehran","country":"Iran","iso":"ir","cat":"culture","wiki":"Ghormeh_sabzi","diff":1,"hint":"Fragrant herb stew with kidney beans and dried Persian limes","fact":"Widely beloved as Iran's unofficial national dish."},{"id":"kimchi","title":"Traditional Kimchi","city":"Seoul","country":"South Korea","iso":"kr","cat":"culture","wiki":"Kimchi","diff":1,"hint":"Spiced fermented napa cabbage staple served with every meal","fact":"Over 180 regional varieties exist across Korea."},{"id":"baklava","title":"Pistachio Baklava","city":"Gaziantep","country":"Turkey","iso":"tr","cat":"culture","wiki":"Baklava","diff":1,"hint":"Crispy layered filo pastry drenched in syrup & green pistachios","fact":"Gaziantep's baklava holds protected heritage status."},{"id":"poutine","title":"Classic Poutine","city":"Montreal","country":"Canada","iso":"ca","cat":"culture","wiki":"Poutine","diff":2,"hint":"Crispy fries topped with squeaky cheese curds and warm gravy","fact":"Originated in rural Quebec in the 1950s."},{"id":"pho","title":"Phở Noodle Soup","city":"Hanoi","country":"Vietnam","iso":"vn","cat":"culture","wiki":"Pho","diff":1,"hint":"Aromatic star-anise broth with flat rice noodles and fresh herbs","fact":"Simmered for hours and eaten morning, noon, and night."},{"id":"kilt","title":"Scottish Tartan & Bagpipes","city":"Edinburgh","country":"United Kingdom","iso":"gb","cat":"culture","wiki":"Great_Highland_bagpipe","diff":1,"hint":"Checkered wool cloth and iconic Highland wind instrument","fact":"Each Highland clan historically wears distinct tartan patterns."},{"id":"panda","title":"Giant Panda","city":"Chengdu","country":"China","iso":"cn","cat":"culture","wiki":"Giant_panda","diff":1,"hint":"Black-and-white bamboo-munching national treasure","fact":"Native to the misty mountain bamboo forests of Sichuan."},{"id":"kangaroo","title":"Red Kangaroo","city":"Outback","country":"Australia","iso":"au","cat":"culture","wiki":"Kangaroo","diff":1,"hint":"Bounding marsupial featured on the national coat of arms","fact":"Can leap up to 9 metres in a single bound."},{"id":"gondola","title":"Venetian Gondola","city":"Venice","country":"Italy","iso":"it","cat":"culture","wiki":"Gondola","diff":1,"hint":"Sleek black flat-bottomed rowing boat with steel prow","fact":"Always painted black by historic Venetian law since the 1600s."},{"id":"cuckoo","title":"Black Forest Cuckoo Clock","city":"Freiburg","country":"Germany","iso":"de","cat":"culture","wiki":"Cuckoo_clock","diff":2,"hint":"Carved wooden chalet timepiece with a chiming mechanical bird","fact":"Handcrafted in southwestern Germany since the 1730s."}];

const GG_COUNTRY_BY_ISO=Object.fromEntries(GG_COUNTRIES.map(c=>[c[0],c]));
const GG_COUNTRY_BY_EN=Object.fromEntries(GG_COUNTRIES.map(c=>[c[1],c]));
const GG_LANG_BY_ID=Object.fromEntries(GG_LANGUAGES.map(l=>[l.id,l]));
const GG_PLACE_BY_ID=Object.fromEntries(GG_PLACES.map(p=>[p.id,p]));

const GG_MODES_META={
  guessflag:{id:"guessflag",ico:"🇨🇭",art:"guessflag",title:"Guess the Flag",fa:"حدس پرچم",sub:"196 national flags · Filter by continent · 4 Choices or Type-It"},
  guesscountry:{id:"guesscountry",ico:"🗺️",art:"guesscountry",title:"Guess the Country",fa:"حدس کشور",sub:"196 nations · World Map Pin, Capitals & Geo Dossier clues"},
  guesslang:{id:"guesslang",ico:"🗣️",art:"guesslang",title:"Guess the Language",fa:"حدس زبان",sub:"55 world languages & 165 real spoken audio phrases"},
  guessplace:{id:"guessplace",ico:"📸",art:"guessplace",title:"Guess the Place",fa:"حدس شهر و کشور",sub:"144 real photographs of landmarks, cities, nature & cultural icons"},
  mix:{id:"mix",ico:"🌈",art:"guessing",title:"World Mix (All 4)",fa:"ترکیب هر ۴ بازی",sub:"Flags, Countries, Spoken Languages & Famous Places shuffled!"}
};

const GG_CONT_NAMES={
  ALL:{en:"All 196 World",fa:"همه ۱۹۶ کشور"},
  EU:{en:"Europe",fa:"اروپا"},
  AS:{en:"Asia & Middle East",fa:"آسیا و خاورمیانه"},
  AM:{en:"Americas",fa:"قاره آمریکا"},
  AF:{en:"Africa",fa:"آفریقا"},
  OC:{en:"Oceania",fa:"اقیانوسیه"},
  POP:{en:"Popular 70",fa:"۷۰ کشور معروف"},
  HARD:{en:"Hard Mode",fa:"سطح سخت"}
};

const GG_BEST_KEY="chif_gg_best_v1";
var ggBest=(()=>{try{return JSON.parse(localStorage.getItem(GG_BEST_KEY)||"{}")||{}}catch(_){return {}}})();
function ggSaveBest(mode,score,streak){
  const cur=ggBest[mode]||{score:0,streak:0,played:0};
  cur.played=(cur.played||0)+1;
  if(score>(cur.score||0))cur.score=score;
  if(streak>(cur.streak||0))cur.streak=streak;
  ggBest[mode]=cur;
  try{localStorage.setItem(GG_BEST_KEY,JSON.stringify(ggBest))}catch(_){}
}

var ggScreen="",ggErr="",ggBusy=false,ggRulesOpen=false;
var ggActiveMode="guessflag";
var ggPlayStyle="solo";
var ggCfg={
  region:"ALL",
  countryStyle:"dossier",
  answerInput:"choice",
  langTier:"all",
  placeCat:"all",
  placeTarget:"country",
  placeZoom:false,
  rounds:10,
  secPerQ:15,
  players:["",""]
};
var ggGame=null;
var ggTimerInt=null;
var ggTypeTxt="";
var ggAudioObj=null,ggAudioPlaying=false,ggAudioRate=1,ggAudioErr="",ggAudioGuard=null;
var ggImgCache={};
var ggImgInFlight={};

// Online Multiplayer State
var ggRoom="",ggHost=false,ggOnMeta={},ggOnState={},ggOnPlayers={},ggOnVotes={},ggOnMyVote=null;
var ggOnUn=[],ggOnRoundUn=[],ggOnRoundKey="",ggOnJoinCode="",ggOnHubJoin="",ggOnAutoLock="";
var ggOnClockInt=null;

function ggIsFa(){return typeof H.chifLang!=="undefined"&&H.chifLang==="fa"}
function ggCountryLabel(c){return ggIsFa()?(c[2]||c[1]):c[1]}
function ggLangLabel(l){return ggIsFa()?(l.fa||l.name):l.name}
function ggIsoEmoji(iso){
  const s=String(iso||"").toUpperCase();
  if(s.length!==2)return "🏳️";
  return String.fromCodePoint(127397+s.charCodeAt(0),127397+s.charCodeAt(1));
}
function ggFlagUrl(iso){return "https://flagcdn.com/w320/"+String(iso||"").toLowerCase()+".png"}
function ggShuf(arr){return CHIF.utils.shuffle(arr);}
function ggNormStr(s){
  return String(s||"").toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .replace(/آ/g,"ا").replace(/أ|إ/g,"ا").replace(/ك/g,"ک").replace(/ي|ى/g,"ی")
    .replace(/[^a-z0-9\u0600-\u06FF]/g,"");
}

// ============================================================================
// REAL PHOTOGRAPH ENGINE (WIKIPEDIA REST API + BACKGROUND PREFETCH + FALLBACK)
// ============================================================================
function ggFetchPlaceImg(wikiSlug,onReady){
  if(!wikiSlug)return;
  const cached=ggImgCache[wikiSlug];
  if(cached&&cached.status!=="loading"){if(onReady)onReady(cached);return}
  if(ggImgInFlight[wikiSlug])return;
  ggImgCache[wikiSlug]={status:"loading",url:""};
  ggImgInFlight[wikiSlug]=true;
  const apiUrl="https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(wikiSlug);
  fetch(apiUrl,{mode:"cors"}).then(r=>r.ok?r.json():null).then(data=>{
    let src=data?.thumbnail?.source||data?.originalimage?.source||"";
    if(src&&/\/\d+px-/.test(src))src=src.replace(/\/\d+px-/,"/640px-");
    if(src){
      const img=new Image();
      img.onload=()=>{
        ggImgCache[wikiSlug]={status:"ok",url:src};
        delete ggImgInFlight[wikiSlug];
        if(onReady)onReady(ggImgCache[wikiSlug]);
        if(ggScreen==="play"||ggScreen==="on-play")queueDraw("gg",ggRender);
      };
      img.onerror=()=>{
        const orig=data?.thumbnail?.source||"";
        if(orig&&orig!==src){
          ggImgCache[wikiSlug]={status:"ok",url:orig};
        }else{
          ggImgCache[wikiSlug]={status:"fail",url:""};
        }
        delete ggImgInFlight[wikiSlug];
        if(ggScreen==="play"||ggScreen==="on-play")queueDraw("gg",ggRender);
      };
      img.src=src;
    }else{
      ggImgCache[wikiSlug]={status:"fail",url:""};
      delete ggImgInFlight[wikiSlug];
      if(ggScreen==="play"||ggScreen==="on-play")queueDraw("gg",ggRender);
    }
  }).catch(()=>{
    ggImgCache[wikiSlug]={status:"fail",url:""};
    delete ggImgInFlight[wikiSlug];
    if(ggScreen==="play"||ggScreen==="on-play")queueDraw("gg",ggRender);
  });
}

function ggPrefetchDeckPhotos(deck,fromIdx){
  if(!Array.isArray(deck))return;
  for(let i=Math.max(0,fromIdx);i<Math.min(deck.length,fromIdx+4);i++){
    const q=deck[i];
    if(q&&q.kind==="guessplace"){
      const pl=GG_PLACE_BY_ID[q.pid];
      if(pl)ggFetchPlaceImg(pl.wiki);
    }
  }
}

// ============================================================================
// REAL SPOKEN LANGUAGE AUDIO ENGINE (WEB SPEECH SYNTHESIS + LIVE TTS FALLBACK)
// ============================================================================
function ggStopAudio(){
  ggAudioPlaying=false;
  if(ggAudioGuard){clearTimeout(ggAudioGuard);ggAudioGuard=null}
  try{if(window.speechSynthesis)window.speechSynthesis.cancel()}catch(_){}
  if(ggAudioObj){
    try{ggAudioObj.pause();ggAudioObj.src=""}catch(_){}
    ggAudioObj=null;
  }
}

function ggFindBestVoice(bcp){
  try{
    if(!window.speechSynthesis)return null;
    const voices=window.speechSynthesis.getVoices()||[];
    if(!voices.length)return null;
    const want=String(bcp||"").toLowerCase();
    const base=want.split("-")[0];
    let v=voices.find(x=>String(x.lang||"").toLowerCase()===want);
    if(v)return v;
    v=voices.find(x=>String(x.lang||"").toLowerCase().startsWith(base+"-")||String(x.lang||"").toLowerCase()===base);
    return v||null;
  }catch(_){return null}
}
try{if(window.speechSynthesis&&window.speechSynthesis.onvoiceschanged!==undefined)window.speechSynthesis.getVoices()}catch(_){}

function ggPlayTtsAudioFallback(ttsCode,text,rate){
  const urls=[
    "https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl="+encodeURIComponent(ttsCode)+"&dt=t&q="+encodeURIComponent(text),
    "https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl="+encodeURIComponent(ttsCode)+"&q="+encodeURIComponent(text)
  ];
  let idx=0;
  const tryNext=()=>{
    if(idx>=urls.length){
      ggAudioPlaying=false;
      if(ggAudioGuard){clearTimeout(ggAudioGuard);ggAudioGuard=null}
      ggAudioErr=ggIsFa()?"پخش صدا روی این مرورگر محدود بود — از دکمه «دیدن متن زبان» استفاده کن!":"Audio voice blocked on this browser — tap Peek Script Hint below!";
      if(ggScreen==="play"||ggScreen==="on-play")ggRender();
      return;
    }
    const a=new Audio();
    a.crossOrigin="anonymous";
    a.playbackRate=rate||1;
    a.src=urls[idx++];
    ggAudioObj=a;
    let settled=false;
    const done=()=>{
      if(settled)return;settled=true;
      ggAudioPlaying=false;
      if(ggAudioGuard){clearTimeout(ggAudioGuard);ggAudioGuard=null}
      if(ggScreen==="play"||ggScreen==="on-play")ggRender();
    };
    a.onended=done;
    a.onerror=()=>{if(!settled){settled=true;tryNext()}};
    const p=a.play();
    if(p&&typeof p.catch==="function")p.catch(()=>{if(!settled){settled=true;tryNext()}});
  };
  tryNext();
}

function ggSpeakLang(langObj,phraseIdx,rate){
  if(!langObj)return;
  ggStopAudio();
  ggAudioErr="";
  ggAudioRate=rate||1;
  const ph=langObj.p[phraseIdx%langObj.p.length]||langObj.p[0];
  const txt=ph[0];
  ggAudioPlaying=true;
  ggAudioGuard=setTimeout(()=>{
    if(ggAudioPlaying){ggAudioPlaying=false;if(ggScreen==="play"||ggScreen==="on-play")ggRender()}
  },9500);
  if(ggScreen==="play"||ggScreen==="on-play")ggRender();

  const voice=ggFindBestVoice(langObj.bcp);
  if(voice&&typeof SpeechSynthesisUtterance!=="undefined"){
    try{
      const u=new SpeechSynthesisUtterance(txt);
      u.voice=voice;
      u.lang=voice.lang||langObj.bcp;
      u.rate=ggAudioRate;
      u.onend=()=>{
        ggAudioPlaying=false;
        if(ggAudioGuard){clearTimeout(ggAudioGuard);ggAudioGuard=null}
        if(ggScreen==="play"||ggScreen==="on-play")ggRender();
      };
      u.onerror=()=>{ggPlayTtsAudioFallback(langObj.tts,txt,ggAudioRate)};
      window.speechSynthesis.speak(u);
      return;
    }catch(_){}
  }
  ggPlayTtsAudioFallback(langObj.tts,txt,ggAudioRate);
}

// ============================================================================
// INTERACTIVE STYLIZED WORLD MAP SVG (ACCURATE EQUIRECTANGULAR LAT/LON PIN)
// ============================================================================
function ggWorldMapSvg(lat,lon,revealName){
  const px=Math.max(8,Math.min(352,180+(+lon||0)));
  const py=Math.max(8,Math.min(172,90-(+lat||0)));
  const latStr=(Math.abs(+lat||0).toFixed(1))+"°"+((+lat||0)>=0?"N":"S");
  const lonStr=(Math.abs(+lon||0).toFixed(1))+"°"+((+lon||0)>=0?"E":"W");
  return '<div class="gg-map-card">'
    +'<span class="gg-map-badge">📍 '+latStr+' · '+lonStr+'</span>'
    +'<svg class="gg-map-svg" viewBox="0 0 360 180" xmlns="http://www.w3.org/2000/svg">'
      +'<defs>'
        +'<linearGradient id="ggSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0d325c"/><stop offset="100%" stop-color="#071830"/></linearGradient>'
        +'<linearGradient id="ggLand" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#226658"/><stop offset="100%" stop-color="#144542"/></linearGradient>'
      +'</defs>'
      +'<rect width="360" height="180" fill="url(#ggSea)"/>'
      +'<g stroke="#38bdf8" stroke-opacity=".14" stroke-width=".5">'
        +'<line x1="0" y1="90" x2="360" y2="90" stroke-dasharray="3 3" stroke-opacity=".28"/>'
        +'<line x1="180" y1="0" x2="180" y2="180" stroke-dasharray="3 3" stroke-opacity=".22"/>'
        +'<line x1="0" y1="45" x2="360" y2="45"/><line x1="0" y1="135" x2="360" y2="135"/>'
        +'<line x1="90" y1="0" x2="90" y2="180"/><line x1="270" y1="0" x2="270" y2="180"/>'
      +'</g>'
      +'<g fill="url(#ggLand)" stroke="#5eead4" stroke-opacity=".35" stroke-width=".75" stroke-linejoin="round">'
        +'<path d="M18,22 L62,18 L112,24 L126,38 L106,54 L94,68 L84,76 L76,82 L68,72 L56,64 L44,52 L28,44 L14,34 Z"/>'
        +'<path d="M128,10 L156,12 L152,28 L134,30 Z"/>'
        +'<path d="M98,84 L124,88 L142,104 L132,126 L118,148 L108,156 L102,138 L96,112 Z"/>'
        +'<path d="M168,26 L192,18 L216,22 L222,42 L206,52 L192,48 L182,52 L169,48 L172,38 Z"/>'
        +'<path d="M170,32 L177,32 L178,40 L171,40 Z"/>'
        +'<path d="M166,58 L194,54 L216,66 L228,82 L222,104 L208,128 L196,130 L188,108 L176,94 L162,82 Z"/>'
        +'<path d="M226,108 L231,108 L229,122 L224,121 Z"/>'
        +'<path d="M216,20 L264,16 L318,24 L334,40 L316,54 L302,68 L286,84 L274,72 L262,84 L246,72 L232,74 L218,64 L214,48 Z"/>'
        +'<path d="M316,48 L324,52 L320,62 L314,58 Z"/>'
        +'<path d="M282,88 L302,88 L314,96 L292,98 Z"/>'
        +'<path d="M294,108 L330,108 L338,126 L326,138 L300,134 L290,122 Z"/>'
        +'<path d="M346,130 L352,134 L348,144 L343,140 Z"/>'
      +'</g>'
      +'<circle class="gg-pin-pulse" cx="'+px+'" cy="'+py+'" r="8" fill="none" stroke="#ff5c76" stroke-width="1.8"/>'
      +'<circle cx="'+px+'" cy="'+py+'" r="4.6" fill="#ef4444" stroke="#ffffff" stroke-width="1.6"/>'
      +'<circle cx="'+px+'" cy="'+py+'" r="1.6" fill="#fde047"/>'
      +(revealName?'<g><rect x="'+Math.max(6,Math.min(246,px-52))+'" y="'+Math.max(6,py-22)+'" width="104" height="15" rx="7" fill="#0c0a24ee" stroke="#fde047" stroke-width="1"/><text x="'+Math.max(58,Math.min(298,px))+'" y="'+Math.max(16,py-12)+'" text-anchor="middle" fill="#fde047" font-size="8.5" font-weight="900">'+bgEsc(revealName.slice(0,18))+'</text></g>':'')
    +'</svg>'
  +'</div>';
}

// ============================================================================
// QUESTION DECK BUILDER (FLAGS · COUNTRIES · LANGUAGES · PLACES · WORLD MIX)
// ============================================================================
function ggFilterCountries(region){
  if(region==="POP")return GG_COUNTRIES.filter(c=>c[7]===1);
  if(region==="HARD")return GG_COUNTRIES.filter(c=>c[7]>=2);
  if(["EU","AS","AM","AF","OC"].includes(region))return GG_COUNTRIES.filter(c=>c[4]===region);
  return GG_COUNTRIES;
}

function ggPickDistractors(correctItem,pool,keyFn,count,preferFn){
  const corrKey=keyFn(correctItem);
  let cands=pool.filter(x=>keyFn(x)!==corrKey);
  if(preferFn){
    const pref=ggShuf(cands.filter(preferFn));
    const rest=ggShuf(cands.filter(x=>!preferFn(x)));
    cands=[...pref.slice(0,2),...rest];
  }else{
    cands=ggShuf(cands);
  }
  const seen=new Set([corrKey]);
  const out=[];
  for(const item of cands){
    const k=keyFn(item);
    if(!seen.has(k)){seen.add(k);out.push(item)}
    if(out.length>=count)break;
  }
  return out;
}

function ggBuildQuestionFor(mode,cfg,usedSet){
  const actualMode=(mode==="mix")?(["guessflag","guesscountry","guesslang","guessplace"][Math.random()*4|0]):mode;

  if(actualMode==="guessflag"||actualMode==="guesscountry"){
    const pool=ggFilterCountries(cfg.region||"ALL");
    const avail=pool.filter(c=>!usedSet.has(actualMode+":"+c[0]));
    const pickPool=avail.length?avail:pool;
    const ans=pickPool[Math.random()*pickPool.length|0];
    usedSet.add(actualMode+":"+ans[0]);
    const dists=ggPickDistractors(ans,pool.length>=6?pool:GG_COUNTRIES,c=>c[0],3,c=>c[4]===ans[4]);
    const opts=ggShuf([ans[0],...dists.map(d=>d[0])]);
    return {
      kind:actualMode,
      iso:ans[0],
      opts,
      cStyle:cfg.countryStyle||"dossier"
    };
  }

  if(actualMode==="guesslang"){
    const pool=(cfg.langTier==="pop")?GG_LANGUAGES.filter(l=>l.diff===1):((cfg.langTier==="expert")?GG_LANGUAGES.filter(l=>l.diff>=2):GG_LANGUAGES);
    const avail=pool.filter(l=>!usedSet.has("lang:"+l.id));
    const pickPool=avail.length?avail:pool;
    const ans=pickPool[Math.random()*pickPool.length|0];
    usedSet.add("lang:"+ans.id);
    const dists=ggPickDistractors(ans,pool.length>=6?pool:GG_LANGUAGES,l=>l.id,3,l=>l.fam===ans.fam);
    const opts=ggShuf([ans.id,...dists.map(d=>d.id)]);
    return {
      kind:"guesslang",
      lid:ans.id,
      pIdx:Math.random()*ans.p.length|0,
      opts
    };
  }

  const cat=cfg.placeCat||"all";
  const pool=(cat==="all")?GG_PLACES:GG_PLACES.filter(p=>p.cat===cat);
  const avail=pool.filter(p=>!usedSet.has("place:"+p.id));
  const pickPool=avail.length?avail:pool;
  const ans=pickPool[Math.random()*pickPool.length|0];
  usedSet.add("place:"+ans.id);
  const target=cfg.placeTarget||"country";
  const cObj=GG_COUNTRY_BY_ISO[ans.iso]||GG_COUNTRIES[0];
  const cDists=ggPickDistractors(cObj,GG_COUNTRIES,c=>c[0],3,c=>c[4]===cObj[4]);
  const countryOpts=ggShuf([ans.iso,...cDists.map(d=>d[0])]);
  const allCities=Array.from(new Set(GG_PLACES.map(p=>p.city)));
  const sameRegCities=GG_PLACES.filter(p=>p.city!==ans.city&&(GG_COUNTRY_BY_ISO[p.iso]?.[4]===cObj[4])).map(p=>p.city);
  const cityPool=ggShuf([...new Set(sameRegCities)]).slice(0,2);
  const moreCities=ggShuf(allCities.filter(ct=>ct!==ans.city&&!cityPool.includes(ct)));
  const cityOpts=ggShuf([ans.city,...cityPool,...moreCities].slice(0,4));
  return {
    kind:"guessplace",
    pid:ans.id,
    target,
    countryOpts,
    cityOpts,
    zoom:Boolean(cfg.placeZoom)
  };
}

function ggBuildDeck(mode,cfg,count){
  const used=new Set();
  const out=[];
  const total=Math.max(1,count||10);
  const mixSeq=["guessflag","guesscountry","guesslang","guessplace"];
  for(let i=0;i<total;i++){
    const m=(mode==="mix")?mixSeq[i%4]:mode;
    out.push(ggBuildQuestionFor(m,cfg,used));
  }
  return out;
}

// ============================================================================
// NAVIGATION, TIMERS & SOLO / ENDLESS / PASS & PLAY ENGINE
// ============================================================================
function ggStopTimer(){
  if(ggTimerInt){clearInterval(ggTimerInt);ggTimerInt=null}
  if(ggOnClockInt){clearInterval(ggOnClockInt);ggOnClockInt=null}
}

function ggClearOnRoundSubs(){
  ggOnRoundUn.forEach(u=>{try{if(typeof u==="function")u()}catch(_){}});
  ggOnRoundUn=[];ggOnRoundKey="";
}

function ggStopOnline(){
  ggStopTimer();ggStopAudio();ggClearOnRoundSubs();
  ggOnUn.forEach(u=>{try{if(typeof u==="function")u()}catch(_){}});
  ggOnUn=[];
  ggRoom="";ggHost=false;ggOnMeta={};ggOnState={};ggOnPlayers={};ggOnVotes={};ggOnMyVote=null;ggOnAutoLock="";
}

function ggOpenHub(){
  ggHome();return;
  ggStopTimer();ggStopAudio();ggStopOnline();
  ggScreen="hub";ggErr="";ggRulesOpen=false;ggGame=null;
  window.CHIF_SFX?.play("tap");
  ggRender();
}

function ggOpenMode(modeKey){
  ggStopTimer();ggStopAudio();ggStopOnline();
  ggActiveMode=GG_MODES_META[modeKey]?modeKey:"guessflag";
  ggScreen="setup";ggErr="";ggRulesOpen=false;ggGame=null;
  if(!ggCfg.players[0]&&H.savedProfile?.name)ggCfg.players[0]=H.savedProfile.name;
  window.CHIF_SFX?.play("tap");
  ggRender();
}

function ggHome(){
  clearSession();ggStopOnline();ggStopTimer();ggStopAudio();
  ggScreen="";ggGame=null;ggErr="";ggRulesOpen=false;
  if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();
  else CHIF.nav.goHome();
}

function ggStartOffline(){
  ggStopTimer();ggStopAudio();ggErr="";ggTypeTxt="";
  let players=[];
  if(ggPlayStyle==="local"){
    const names=ggCfg.players.map((n,i)=>String(n||"").trim()||("Player "+(i+1))).filter(Boolean);
    if(names.length<2){ggErr=ggIsFa()?"حداقل ۲ بازیکن وارد کن!":"Add at least 2 players for Pass & Play!";ggRender();return}
    players=names.map((name,i)=>({id:"p"+i,name,score:0,correct:0,streak:0,bestStreak:0}));
  }else{
    const nm=(H.savedProfile?.name||"You");
    players=[{id:"p0",name:nm,score:0,correct:0,streak:0,bestStreak:0}];
  }
  const totalQ=(ggPlayStyle==="endless")?30:(ggPlayStyle==="local"?(ggCfg.rounds*players.length):ggCfg.rounds);
  const deck=ggBuildDeck(ggActiveMode,ggCfg,totalQ);
  ggGame={
    mode:ggActiveMode,
    style:ggPlayStyle,
    cfg:{...ggCfg},
    players,
    turnIdx:0,
    qIdx:0,
    deck,
    hearts:3,
    phase:"ask",
    startedAt:Date.now(),
    picked:"",
    pickedOk:false,
    earnedPts:0,
    hintUsed:false,
    scriptPeek:false,
    phraseOffset:0,
    bonusPicked:"",
    bonusOk:false,
    bonusPts:0
  };
  ggScreen="play";
  ggPrefetchDeckPhotos(deck,0);
  ggStartQuestionClock();
  window.CHIF_SFX?.play("start");
  ggRender();
  const firstQ=deck[0];
  if(firstQ&&firstQ.kind==="guesslang"){
    const lObj=GG_LANG_BY_ID[firstQ.lid];
    if(lObj)setTimeout(()=>ggSpeakLang(lObj,firstQ.pIdx,1),240);
  }
}

function ggStartQuestionClock(){
  ggStopTimer();
  if(!ggGame||ggGame.phase!=="ask")return;
  ggGame.startedAt=Date.now();
  const limit=+ggGame.cfg.secPerQ||0;
  if(limit<=0)return;
  ggTimerInt=setInterval(()=>{
    if(!ggGame||ggGame.phase!=="ask"){ggStopTimer();return}
    const elapsed=(Date.now()-ggGame.startedAt)/1000;
    const rem=Math.max(0,limit-elapsed);
    const bar=document.getElementById("gg-tfill");
    const lbl=document.getElementById("gg-tlbl");
    if(bar){
      const pct=Math.max(0,Math.min(100,(rem/limit)*100));
      bar.style.width=pct+"%";
      bar.className="gg-timer-fill"+(rem<=4?" crit":(rem<=8?" warn":""));
    }
    if(lbl)lbl.textContent="⏱️ "+Math.ceil(rem)+"s";
    if(rem<=0){
      ggStopTimer();
      ggSubmitOfflineAnswer("__TIMEOUT__");
    }
  },140);
}

function ggCorrectKeyFor(q){
  if(!q)return "";
  if(q.kind==="guessflag"||q.kind==="guesscountry")return q.iso;
  if(q.kind==="guesslang")return q.lid;
  if(q.kind==="guessplace"){
    const pl=GG_PLACE_BY_ID[q.pid];
    return (q.target==="city")?(pl?.city||""):(pl?.iso||"");
  }
  return "";
}

function ggSubmitOfflineAnswer(choice){
  if(!ggGame||ggGame.phase!=="ask")return;
  ggStopTimer();ggStopAudio();
  const q=ggGame.deck[ggGame.qIdx];
  const p=ggGame.players[ggGame.turnIdx];
  const corr=ggCorrectKeyFor(q);
  const ok=(choice===corr);
  const elapsedMs=Date.now()-(ggGame.startedAt||Date.now());
  const limitMs=(+ggGame.cfg.secPerQ||20)*1000;
  const speedRatio=Math.max(0,Math.min(1,1-(elapsedMs/Math.max(8000,limitMs))));
  let pts=0;
  if(ok){
    const base=100+Math.round(speedRatio*80);
    p.streak=(p.streak||0)+1;
    if(p.streak>(p.bestStreak||0))p.bestStreak=p.streak;
    p.correct=(p.correct||0)+1;
    const streakBonus=Math.min(100,(p.streak-1)*20);
    const penalty=(ggGame.hintUsed||ggGame.scriptPeek)?0.75:1;
    pts=Math.round((base+streakBonus)*penalty);
    p.score+=pts;
    window.CHIF_SFX?.play("win");
  }else{
    p.streak=0;
    if(ggGame.style==="endless")ggGame.hearts=Math.max(0,ggGame.hearts-1);
    window.CHIF_SFX?.play("wrong");
  }
  ggGame.picked=choice;
  ggGame.pickedOk=ok;
  ggGame.earnedPts=pts;
  if(ok&&q.kind==="guessplace"&&q.target==="both"){
    ggGame.phase="bonus-city";
  }else{
    ggGame.phase="reveal";
  }
  ggRender();
}

function ggSubmitBonusCity(cityName){
  if(!ggGame||ggGame.phase!=="bonus-city")return;
  const q=ggGame.deck[ggGame.qIdx];
  const pl=GG_PLACE_BY_ID[q.pid];
  const p=ggGame.players[ggGame.turnIdx];
  const ok=(cityName===pl?.city);
  ggGame.bonusPicked=cityName;
  ggGame.bonusOk=ok;
  ggGame.bonusPts=ok?75:0;
  if(ok){p.score+=75;window.CHIF_SFX?.play("coin")}
  else window.CHIF_SFX?.play("tap");
  ggGame.phase="reveal";
  ggRender();
}

function ggNextOfflineRound(){
  if(!ggGame)return;
  ggStopAudio();ggTypeTxt="";
  if(ggGame.style==="endless"&&ggGame.hearts<=0){
    ggFinishOffline();return;
  }
  if(ggGame.style!=="endless"&&ggGame.qIdx+1>=ggGame.deck.length){
    ggFinishOffline();return;
  }
  ggGame.qIdx++;
  if(ggGame.style==="endless"&&ggGame.qIdx>=ggGame.deck.length-3){
    const more=ggBuildDeck(ggGame.mode,ggGame.cfg,15);
    ggGame.deck.push(...more);
  }
  if(ggGame.style==="local"){
    ggGame.turnIdx=(ggGame.turnIdx+1)%ggGame.players.length;
  }
  ggGame.phase="ask";
  ggGame.picked="";ggGame.pickedOk=false;ggGame.earnedPts=0;
  ggGame.hintUsed=false;ggGame.scriptPeek=false;ggGame.phraseOffset=0;
  ggGame.bonusPicked="";ggGame.bonusOk=false;ggGame.bonusPts=0;
  ggPrefetchDeckPhotos(ggGame.deck,ggGame.qIdx);
  ggStartQuestionClock();
  ggRender();
  const nextQ=ggGame.deck[ggGame.qIdx];
  if(nextQ&&nextQ.kind==="guesslang"){
    const lObj=GG_LANG_BY_ID[nextQ.lid];
    if(lObj)setTimeout(()=>ggSpeakLang(lObj,nextQ.pIdx,1),220);
  }
}

function ggFinishOffline(){
  ggStopTimer();ggStopAudio();
  if(!ggGame)return;
  ggGame.phase="finished";
  const top=[...ggGame.players].sort((a,b)=>b.score-a.score)[0];
  if(ggGame.style!=="local"&&top){
    ggSaveBest(ggGame.mode,top.score,top.bestStreak||0);
  }else if(ggGame.style==="local"&&top&&top.score>0){
    if(typeof bgRecordWin==="function")bgRecordWin(top.name,ggGame.mode,"");
  }
  window.CHIF_SFX?.play("fanfare");
  ggRender();
}

// ============================================================================
// ONLINE MULTIPLAYER ENGINE (2-12 PLAYERS · LIVE SYNC · ZERO NEW FIREBASE RULES)
// ============================================================================
function ggR(p){return ref(db,"rooms/"+ggRoom+"/"+p)}
function ggOnIds(){
  const raw=Array.isArray(ggOnState.order)&&ggOnState.order.length?ggOnState.order:Object.keys(ggOnPlayers||{});
  return raw.filter(id=>ggOnPlayers&&ggOnPlayers[id]);
}
function ggOnName(id){return ggOnPlayers?.[id]?.name||"Player"}
function ggOnPhoto(id){return ggOnPlayers?.[id]?.photo||""}

async function ggOnCreate(){
  const p=await getProfile();
  let code=CHIF.utils.roomCode();
  while((await get(ref(db,"rooms/"+code+"/meta"))).exists()){
    code=CHIF.utils.roomCode();
  }
  await set(ref(db,"rooms/"+code+"/meta"),{
    hostUid:H.uid,gameType:"guessing",mode:ggActiveMode,createdAt:Date.now()
  });
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),{
    name:p.name,photo:p.photo,joined:Date.now(),...(H.chifAcctId?{acctId:H.chifAcctId}:{})
  });
  await set(ref(db,"rooms/"+code+"/scState"),{
    phase:"waiting",mode:ggActiveMode,
    cfg:{
      region:ggCfg.region||"ALL",
      countryStyle:ggCfg.countryStyle||"dossier",
      langTier:ggCfg.langTier||"all",
      placeCat:ggCfg.placeCat||"all",
      placeTarget:ggCfg.placeTarget==="both"?"country":(ggCfg.placeTarget||"country"),
      placeZoom:Boolean(ggCfg.placeZoom),
      rounds:+ggCfg.rounds||10,
      secPerQ:+ggCfg.secPerQ||15
    },
    round:0,scores:{},streaks:{},actionSeq:1
  });
  ggRoom=code;ggHost=true;
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("guessing",code,true,p);
  await ggOnSync(code,true);
}

async function ggOnJoin(rawCode){
  const code=String(rawCode||"").trim().toUpperCase().replace(/[^A-Z0-9]/g,"");
  if(code.length!==7)throw Error("Enter the 7-character room code.");
  const mSnap=await get(ref(db,"rooms/"+code+"/meta"));
  if(!mSnap.exists()||mSnap.val()?.gameType!=="guessing")throw Error("World Guessing room not found.");
  const stSnap=await get(ref(db,"rooms/"+code+"/scState"));
  const st=stSnap.exists()?stSnap.val():{};
  if(st.phase==="closed")throw Error("That room has closed.");
  const isHost=(mSnap.val().hostUid===H.uid);
  const plsSnap=await get(ref(db,"rooms/"+code+"/players"));
  const pls=plsSnap.exists()?plsSnap.val():{};
  if(st.phase&&st.phase!=="waiting"&&!isHost&&!pls[H.uid])throw Error("Match already started!");
  if(Object.keys(pls).length>=12&&!pls[H.uid])throw Error("Room is full (max 12 players).");
  const p=await getProfile();
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),{
    name:p.name,photo:p.photo,joined:Date.now(),...(H.chifAcctId?{acctId:H.chifAcctId}:{})
  });
  ggRoom=code;ggHost=isHost;
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("guessing",code,isHost,p);
  await ggOnSync(code,isHost);
}

async function ggOnSync(code,isHost){
  ggStopOnline();
  ggRoom=code;ggHost=isHost;ggErr="";
  ggScreen="on-lobby";
  ggOnUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists())return;
    ggOnMeta=s.val()||{};
    ggHost=(ggOnMeta.hostUid===H.uid);
    queueDraw("gg",ggRender);
  }));
  ggOnUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    ggOnPlayers=s.exists()?chifActivePlayersMap(s.val()):{};
    queueDraw("gg",ggRender);
  }));
  ggOnUn.push(onValue(ref(db,"rooms/"+code+"/scState"),s=>{
    if(!s.exists())return;
    const prevPhase=ggOnState.phase,prevR=+ggOnState.round||0;
    ggOnState=s.val()||{};
    if(ggOnState.phase==="closed"){
      clearSession();ggStopOnline();ggErr="Host closed the room.";ggScreen="hub";ggRender();return;
    }
    if(ggOnState.phase==="waiting"||!ggOnState.phase){
      ggScreen="on-lobby";ggClearOnRoundSubs();ggStopTimer();
    }else{
      ggScreen="on-play";
      const r=+ggOnState.round||1;
      const rk="gg_"+r;
      if(rk!==ggOnRoundKey){
        ggClearOnRoundSubs();ggOnRoundKey=rk;ggOnVotes={};ggOnMyVote=null;
        ggGame={scriptPeek:false,phraseOffset:0};
        ggOnRoundUn.push(onValue(ggR("wyrVotes/"+rk),vs=>{
          ggOnVotes=vs.exists()?vs.val():{};
          ggOnMyVote=ggOnVotes[H.uid]||null;
          const ids=ggOnIds();
          if(ggOnState.phase==="ask"&&ids.length&&ids.every(id=>ggOnVotes[id])){
            chifFailoverRun("gg:"+code,ggHost,false,()=>ggHostRevealRound());
          }
          queueDraw("gg",ggRender);
        }));
      }
      if(Array.isArray(ggOnState.deck))ggPrefetchDeckPhotos(ggOnState.deck,r-1);
      if(ggOnState.phase==="ask"&&(prevPhase!=="ask"||prevR!==r)){
        ggSyncOnlineClock();
        const curQ=ggOnState.deck?.[r-1];
        if(curQ&&curQ.kind==="guesslang"){
          const lObj=GG_LANG_BY_ID[curQ.lid];
          if(lObj)setTimeout(()=>ggSpeakLang(lObj,curQ.pIdx,1),240);
        }
      }else if(ggOnState.phase!=="ask"){
        ggStopTimer();
      }
      if(ggOnState.phase==="reveal"&&prevPhase==="ask"){
        const myRes=ggOnState.lastReveal?.byUid?.[H.uid];
        window.CHIF_SFX?.play(myRes?.ok?"win":"wrong");
      }
      if(ggOnState.phase==="finished"&&prevPhase!=="finished"){
        window.CHIF_SFX?.play("fanfare");
        if(typeof chifRewardFromScores==="function"){
          const rows=ggOnIds().map(id=>({id,pts:+(ggOnState.scores?.[id]||0)})).sort((a,b)=>b.pts-a.pts);
          chifRewardFromScores(ggOnState.mode||"guessing",code+":fin",rows,r=>r.id,r=>r.pts);
        }
      }
    }
    queueDraw("gg",ggRender);
  }));
  ggRender();
}

function ggSyncOnlineClock(){
  if(ggOnClockInt){clearInterval(ggOnClockInt);ggOnClockInt=null}
  const endsAt=+ggOnState.endsAt||0;
  const durSec=+(ggOnState.cfg?.secPerQ)||15;
  if(!endsAt||durSec<=0)return;
  ggOnClockInt=setInterval(()=>{
    if(ggOnState.phase!=="ask"){clearInterval(ggOnClockInt);ggOnClockInt=null;return}
    const rem=Math.max(0,(endsAt-Date.now())/1000);
    const bar=document.getElementById("gg-tfill");
    const lbl=document.getElementById("gg-tlbl");
    if(bar){
      const pct=Math.max(0,Math.min(100,(rem/durSec)*100));
      bar.style.width=pct+"%";
      bar.className="gg-timer-fill"+(rem<=4?" crit":(rem<=8?" warn":""));
    }
    if(lbl)lbl.textContent="⏱️ "+Math.ceil(rem)+"s";
    if(rem<=0&&ggHost){
      clearInterval(ggOnClockInt);ggOnClockInt=null;
      ggHostRevealRound();
    }
  },160);
}

async function ggHostStartOnline(){
  if(!ggHost||!ggRoom)return;
  const ids=Object.keys(ggOnPlayers||{});
  if(ids.length<1)return;
  const mode=ggOnState.mode||"guessflag";
  const cfg=ggOnState.cfg||{rounds:10,secPerQ:15,region:"ALL",countryStyle:"dossier",langTier:"all",placeCat:"all",placeTarget:"country",placeZoom:false};
  const deck=ggBuildDeck(mode,cfg,+cfg.rounds||10);
  const scores={},streaks={};
  ids.forEach(id=>{scores[id]=0;streaks[id]=0});
  const durMs=(+cfg.secPerQ||15)*1000;
  await remove(ggR("wyrVotes")).catch(()=>{});
  await update(ggR("scState"),{
    phase:"ask",round:1,order:ids,deck,scores,streaks,
    startedAt:Date.now(),endsAt:durMs>0?(Date.now()+durMs):0,
    lastReveal:null,actionSeq:(+ggOnState.actionSeq||1)+1
  });
}

async function ggOnlineSubmit(choice){
  if(!ggRoom||ggOnState.phase!=="ask")return;
  const r=+ggOnState.round||1;
  const rk="gg_"+r;
  if((ggHost&&ggOnVotes[H.uid])||(!ggHost&&ggOnMyVote))return;
  const ms=Math.max(0,Date.now()-(+ggOnState.startedAt||Date.now()));
  const payload={choice,ms,ts:Date.now()};
  if(!ggHost)ggOnMyVote=payload;
  window.CHIF_SFX?.play("tap");
  await set(ggR("wyrVotes/"+rk+"/"+H.uid),payload);
  ggRender();
}

async function ggHostRevealRound(){
  if(!ggRoom||ggOnState.phase!=="ask")return;
  const r=+ggOnState.round||1;
  const lockKey="rev:"+r;
  if(ggOnAutoLock===lockKey)return;
  ggOnAutoLock=lockKey;
  try{
    const q=ggOnState.deck?.[r-1];
    const corr=ggCorrectKeyFor(q);
    const ids=ggOnIds();
    const durMs=Math.max(8000,((+ggOnState.cfg?.secPerQ)||15)*1000);
    const scores={...(ggOnState.scores||{})};
    const streaks={...(ggOnState.streaks||{})};
    const byUid={};
    let fastestUid="",fastestMs=Infinity;
    ids.forEach(id=>{
      const v=ggOnVotes[id];
      const ok=Boolean(v&&v.choice===corr);
      let pts=0;
      if(ok){
        const spd=Math.max(0,Math.min(1,1-((+v.ms||durMs)/durMs)));
        streaks[id]=(+streaks[id]||0)+1;
        pts=100+Math.round(spd*80)+Math.min(80,(streaks[id]-1)*20);
        scores[id]=(+scores[id]||0)+pts;
        if((+v.ms||99999)<fastestMs){fastestMs=+v.ms||0;fastestUid=id}
      }else{
        streaks[id]=0;
      }
      byUid[id]={choice:v?.choice||"",ok,pts,ms:+v?.ms||0};
    });
    await update(ggR("scState"),{
      phase:"reveal",endsAt:0,scores,streaks,
      lastReveal:{corr,byUid,fastestUid,fastestMs:isFinite(fastestMs)?fastestMs:0},
      actionSeq:(+ggOnState.actionSeq||1)+1
    });
  }finally{if(ggOnAutoLock===lockKey)ggOnAutoLock=""}
}

async function ggHostNextOnline(){
  if(!ggHost||!ggRoom)return;
  const r=+ggOnState.round||1;
  const total=(ggOnState.deck||[]).length;
  if(r>=total){
    await update(ggR("scState"),{phase:"finished",endsAt:0,actionSeq:(+ggOnState.actionSeq||1)+1});
    return;
  }
  const durMs=(+ggOnState.cfg?.secPerQ||15)*1000;
  await update(ggR("scState"),{
    phase:"ask",round:r+1,startedAt:Date.now(),endsAt:durMs>0?(Date.now()+durMs):0,
    lastReveal:null,actionSeq:(+ggOnState.actionSeq||1)+1
  });
}

// ============================================================================
// RULES MODAL (NATIVE ENGLISH & NATIVE PERSIAN)
// ============================================================================
function ggRulesModalHtml(){
  if(ggIsFa()){
    return '<div class="idg-modal" data-gg="rules-close" data-i18n-skip="1"><div class="idg-modal-box">'
      +'<div class="row"><h2>🌍 راهنمای بازی‌های حدس و جغرافیا</h2><span style="flex:1"></span><button type="button" class="chip" data-gg="rules-close">بستن</button></div>'
      +'<div class="dx-rules-grid">'
      +'<div class="dx-rule-step"><div class="dx-rule-num">🏳️</div><div><b>حدس پرچم (۱۹۶ کشور)</b><div class="idg-small">همه پرچم‌های کشورهای جهان! می‌توانی بر اساس قاره فیلتر کنی و با ۴ گزینه یا تایپ نام کشور بازی کنی.</div></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">🗺️</div><div><b>حدس کشور (نقشه جهان + سرنخ)</b><div class="idg-small">نقطه چشمک‌زن روی نقشه جهان، پایتخت و سرنخ‌های معروف هر کشور را ببین و حدس بزن کدام کشور است!</div></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">🗣️</div><div><b>حدس زبان (۵۵ زبان · ۱۶۵ جمله صوتی)</b><div class="idg-small">روی دکمه پخش صدا بزن و به جملات واقعی گوش بده! می‌توانی سرعت را آهسته کنی یا جمله دوم و سوم همان زبان را بشنوی.</div></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">📸</div><div><b>حدس شهر و کشور از روی عکس (۱۴۴ مکان معروف)</b><div class="idg-small">عکس واقعی بناهای تاریخی، خیابان‌ها، طبیعت و غذاهای معروف دنیا را ببین و کشور یا شهر (یا هر دو!) را حدس بزن. حالت زوم‌اوت هم دارد!</div></div></div>'
      +'</div>'
      +'<button type="button" class="gg-btn-sky" style="margin-top:10px" data-gg="rules-close">متوجه شدم، بزن بریم!</button>'
      +'</div></div>';
  }
  return '<div class="idg-modal" data-gg="rules-close"><div class="idg-modal-box">'
    +'<div class="row"><h2>🌍 World Guessing Guide</h2><span style="flex:1"></span><button type="button" class="chip" data-gg="rules-close">Close</button></div>'
    +'<div class="dx-rules-grid">'
    +'<div class="dx-rule-step"><div class="dx-rule-num">🏳️</div><div><b>Guess the Flag (196 Nations)</b><div class="idg-small">Every national flag on Earth! Filter by continent, play 4-Choice or Type-It autocomplete, Solo Blitz, 3-Heart Endless, Pass &amp; Play, or live Online!</div></div></div>'
    +'<div class="dx-rule-step"><div class="dx-rule-num">🗺️</div><div><b>Guess the Country (Map Pin + Clues)</b><div class="idg-small">Read the pulsing pin on the World Map, capital city, and cultural dossier clues to pinpoint all 196 countries.</div></div></div>'
    +'<div class="dx-rule-step"><div class="dx-rule-num">🗣️</div><div><b>Guess the Language (55 Voices · 165 Phrases)</b><div class="idg-small">Listen to real spoken phrases in 55 world languages! Switch between 3 phrases per language, slow down to 0.75×, or peek the native script for a small bonus trade-off.</div></div></div>'
    +'<div class="dx-rule-step"><div class="dx-rule-num">📸</div><div><b>Guess the Place (144 Real Photos)</b><div class="idg-small">Real photography of famous landmarks, city streets, natural wonders &amp; cultural icons. Guess the Country, City, or Both (+75 bonus!), with optional 10s Zoom-Out Reveal!</div></div></div>'
    +'</div>'
    +'<button type="button" class="gg-btn-sky" style="margin-top:10px" data-gg="rules-close">Got It — Let’s Play!</button>'
    +'</div></div>';
}

// ============================================================================
// SHARED QUESTION CARD RENDERER
// ============================================================================
function ggOptionLabel(q,optVal){
  if(q.kind==="guessflag"||q.kind==="guesscountry"){
    const c=GG_COUNTRY_BY_ISO[optVal];
    return c?ggCountryLabel(c):optVal;
  }
  if(q.kind==="guesslang"){
    const l=GG_LANG_BY_ID[optVal];
    return l?ggLangLabel(l):optVal;
  }
  if(q.kind==="guessplace"){
    if(q.target==="city")return optVal;
    const c=GG_COUNTRY_BY_ISO[optVal];
    return c?(ggIsoEmoji(c[0])+" "+ggCountryLabel(c)):optVal;
  }
  return optVal;
}

function ggRenderQuestionBody(q,ctx){
  const {phase,hintUsed,scriptPeek,phraseOffset}=ctx;
  const fa=ggIsFa();

  if(q.kind==="guessflag"){
    const c=GG_COUNTRY_BY_ISO[q.iso]||GG_COUNTRIES[0];
    return '<div style="text-align:center"><small class="gg-pill" style="margin-bottom:8px">🏳️ '+(fa?'این پرچم متعلق به کدام کشور است؟':'Which country does this flag belong to?')+'</small></div>'
      +'<div class="gg-flag-frame">'
        +'<img class="gg-flag-img" src="'+ggFlagUrl(c[0])+'" alt="Flag" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'block\'">'
        +'<span class="gg-flag-emoji-fb" style="display:none">'+ggIsoEmoji(c[0])+'</span>'
      +'</div>'
      +(hintUsed&&phase==="ask"?'<div class="gg-dossier-clue" style="font-size:13px">💡 '+(fa?'قاره: ':'Continent: ')+bgEsc((GG_CONT_NAMES[c[4]]||{en:c[4],fa:c[4]})[fa?"fa":"en"])+' · '+(fa?'پایتخت: ':'Capital: ')+'<b>'+bgEsc(c[3])+'</b></div>':'');
  }

  if(q.kind==="guesscountry"){
    const c=GG_COUNTRY_BY_ISO[q.iso]||GG_COUNTRIES[0];
    const st=q.cStyle||"dossier";
    const contName=(GG_CONT_NAMES[c[4]]||{en:c[4],fa:c[4]})[fa?"fa":"en"];
    const revLbl=(phase==="reveal")?ggCountryLabel(c):"";
    let htmlOut='<div style="text-align:center"><small class="gg-pill" style="margin-bottom:6px">🗺️ '+(fa?'این کشور کدام است؟':'Identify this country')+'</small></div>';
    if(st==="dossier"||st==="mappin"||phase==="reveal"){
      htmlOut+=ggWorldMapSvg(c[5],c[6],revLbl);
    }
    if(st==="capital"){
      htmlOut+='<div class="gg-dossier">'
        +'<div style="text-align:center;padding:8px 4px">'
          +'<small style="display:block;font-size:10.5px;font-weight:950;letter-spacing:1.4px;color:#93c5fd">'+(fa?'پایتخت این کشور':'CAPITAL CITY')+'</small>'
          +'<b style="display:block;font-size:28px;color:#fde047;margin:4px 0">'+bgEsc(c[3])+'</b>'
          +'<span class="gg-pill">'+bgEsc(contName)+'</span>'
        +'</div>'
        +(hintUsed?'<div class="gg-dossier-clue">💡 '+bgEsc(c[8])+'</div>':'')
      +'</div>';
    }else if(st==="dossier"||hintUsed||phase==="reveal"){
      htmlOut+='<div class="gg-dossier">'
        +'<div class="gg-dossier-row"><small>'+(fa?'قاره':'Continent')+'</small><b>'+bgEsc(contName)+'</b></div>'
        +'<div class="gg-dossier-row"><small>'+(fa?'پایتخت':'Capital')+'</small><b>'+bgEsc(c[3])+'</b></div>'
        +'<div class="gg-dossier-clue">🧭 '+bgEsc(c[8])+'</div>'
      +'</div>';
    }
    return htmlOut;
  }

  if(q.kind==="guesslang"){
    const l=GG_LANG_BY_ID[q.lid]||GG_LANGUAGES[0];
    const activePIdx=((q.pIdx||0)+(phraseOffset||0))%l.p.length;
    const ph=l.p[activePIdx]||l.p[0];
    const bars=Array.from({length:11},(_,i)=>'<i style="--i:'+i+'"></i>').join("");
    return '<div class="gg-audio-card">'
      +'<span class="gg-pill" style="border-color:#e879f988;color:#f5d0fe">🎧 '+(fa?'به جمله گوش بده و زبانش را حدس بزن!':'Listen carefully &amp; identify the language!')+'</span>'
      +'<div class="gg-wave'+(ggAudioPlaying?' playing':'')+'">'+bars+'</div>'
      +'<button type="button" class="gg-play-orb'+(ggAudioPlaying?' playing':'')+'" data-gg="speak" data-lid="'+bgEsc(l.id)+'" data-pi="'+activePIdx+'" data-rate="1">'
        +(ggAudioPlaying?(fa?'🔊 در حال پخش صدا...':'🔊 Speaking…'):(fa?'▶️ پخش صدای جمله':'▶️ Play Spoken Phrase'))
      +'</button>'
      +'<div class="gg-audio-ctrls">'
        +'<button type="button" class="chip" style="padding:5px 10px;font-size:12px" data-gg="speak" data-lid="'+bgEsc(l.id)+'" data-pi="'+activePIdx+'" data-rate="0.75">🐢 '+(fa?'آهسته 0.75×':'Slow 0.75×')+'</button>'
        +'<button type="button" class="chip" style="padding:5px 10px;font-size:12px" data-gg="next-phrase">🔀 '+(fa?'جمله بعدی':'Switch Phrase')+' ('+(activePIdx+1)+'/'+l.p.length+')</button>'
        +(phase==="ask"&&!scriptPeek?'<button type="button" class="chip" style="padding:5px 10px;font-size:12px;border-color:#fde04788;color:#fde047" data-gg="peek-script">👀 '+(fa?'دیدن متن (راهنما)':'Peek Script Hint')+'</button>':'')
      +'</div>'
      +(ggAudioErr?'<small style="color:#fda4af;font-size:12px;font-weight:800">'+bgEsc(ggAudioErr)+'</small>':'')
      +(scriptPeek||phase==="reveal"?(
        '<div class="gg-script-box">'
          +'<div class="gg-script-native" dir="auto">“'+bgEsc(ph[0])+'”</div>'
          +(phase==="reveal"?'<div class="gg-script-phon">'+bgEsc(ph[1])+'</div><div class="gg-script-en">💬 '+bgEsc(ph[2])+'</div>':'<small style="color:#c4b5fd">'+(fa?'نوشتار اصلی این جمله (بدون ترجمه)':'Native script preview')+'</small>')
        +'</div>'
      ):'')
    +'</div>';
  }

  if(q.kind==="guessplace"){
    const pl=GG_PLACE_BY_ID[q.pid]||GG_PLACES[0];
    const cache=ggImgCache[pl.wiki];
    if(!cache)ggFetchPlaceImg(pl.wiki);
    const catLabels={landmark:fa?"🏛️ بنای تاریخی":"🏛️ Landmark",city:fa?"🏙️ شهر و خیابان":"🏙️ City & Area",nature:fa?"🏔️ طبیعت شگفت‌انگیز":"🏔️ Natural Wonder",culture:fa?"🍜 فرهنگ و نماد":"🍜 Food & Icon"};
    const promptTxt=q.target==="city"
      ?(fa?"این مکان معروف در کدام شهر است؟":"Which CITY is this famous place in?")
      :(q.target==="both"
        ?(fa?"این عکس مربوط به کدام کشور است؟ (+امتیاز ویژه شهر!)":"Which COUNTRY is this? (+Bonus City!)")
        :(fa?"این مکان معروف در کدام کشور است؟":"Which COUNTRY is this famous place in?"));
    let imgHtml="";
    if(cache&&cache.status==="ok"&&cache.url){
      const zCls=q.zoom?(phase==="ask"?" zoom-run":" zoom-done"):"";
      imgHtml='<img class="gg-photo-img'+zCls+'" src="'+bgEsc(cache.url)+'" alt="Famous place">';
    }else if(cache&&cache.status==="fail"){
      imgHtml='<div class="gg-postcard-fb"><div style="font-size:44px">🗺️📸</div><b style="font-size:17px;color:#fde047">'+bgEsc(pl.hint)+'</b><small style="color:#cbd5e1">'+(fa?'تصویر آفلاین — از روی سرنخ حدس بزن!':'Offline postcard clue')+'</small></div>';
    }else{
      imgHtml='<div class="gg-photo-shimmer"><span style="font-size:32px">📸</span><span>'+(fa?'در حال بارگذاری عکس واقعی...':'Loading real photograph…')+'</span></div>';
    }
    return '<div style="text-align:center"><small class="gg-pill" style="margin-bottom:7px">📸 '+promptTxt+'</small></div>'
      +'<div class="gg-photo-frame">'
        +'<span class="gg-photo-tag">'+(catLabels[pl.cat]||"📸 Place")+'</span>'
        +(q.zoom&&phase==="ask"?'<span class="gg-photo-zoom-tag">🔍 ZOOM-OUT</span>':'')
        +imgHtml
      +'</div>'
      +(hintUsed&&phase==="ask"?'<div class="gg-dossier-clue" style="font-size:13px">💡 '+bgEsc(pl.hint)+'</div>':'');
  }
  return "";
}

function ggRevealInfoHtml(q){
  const fa=ggIsFa();
  if(q.kind==="guessflag"||q.kind==="guesscountry"){
    const c=GG_COUNTRY_BY_ISO[q.iso]||GG_COUNTRIES[0];
    return '<b>'+ggIsoEmoji(c[0])+' '+bgEsc(ggCountryLabel(c))+(fa?' ('+bgEsc(c[1])+')':'')+'</b>'
      +'<small>🏛️ '+(fa?'پایتخت: ':'Capital: ')+bgEsc(c[3])+' · '+bgEsc(c[8])+'</small>';
  }
  if(q.kind==="guesslang"){
    const l=GG_LANG_BY_ID[q.lid]||GG_LANGUAGES[0];
    return '<b>'+l.flag+' '+bgEsc(ggLangLabel(l))+(fa?' ('+bgEsc(l.name)+')':'')+'</b>'
      +'<small>🗣️ '+bgEsc(l.fam)+' · 🌍 '+bgEsc(l.reg)+'</small>';
  }
  if(q.kind==="guessplace"){
    const pl=GG_PLACE_BY_ID[q.pid]||GG_PLACES[0];
    const c=GG_COUNTRY_BY_ISO[pl.iso];
    return '<b>'+ggIsoEmoji(pl.iso)+' '+bgEsc(pl.title)+' — '+bgEsc(pl.city)+', '+bgEsc(c?ggCountryLabel(c):pl.country)+'</b>'
      +'<small>✨ '+bgEsc(pl.fact)+'</small>';
  }
  return "";
}

// ============================================================================
// MAIN MOUNT & SCREEN RENDERER
// ============================================================================
function ggMount(body,titleTxt,icoTxt){
  const fa=ggIsFa();
  const key="gg:"+ggScreen+(ggActiveMode?(":"+ggActiveMode):"")+(ggGame?(":"+ggGame.phase+":"+ggGame.qIdx):"")+(ggRoom?(":"+(ggOnState.phase||"")+":"+(ggOnState.round||0)):"");
  const hdrTitle=titleTxt||(fa?"بازی‌های حدس و جغرافیا":"World Guessing");
  renderToApp(key,
    '<div class="row b-page-head">'
      +'<button type="button" class="ib" data-gg="back" aria-label="Back">‹</button>'
      +'<h2 style="white-space:nowrap">'+(icoTxt||"🌍")+' '+bgEsc(hdrTitle)+'</h2>'
      +'<span style="flex:1"></span>'
      +'<button type="button" class="chip" data-gg="rules-open" style="padding:7px 11px;font-size:13px;white-space:nowrap;flex:none">? '+(fa?'راهنما':'Guide')+'</button>'
      +'<button type="button" class="chip" data-gg="home" style="white-space:nowrap;flex:none">'+(fa?'خانه':'Home')+'</button>'
    +'</div>'
    +'<div class="b-flow">'
      +(ggErr?'<div class="idg-error">'+bgEsc(ggErr)+'</div>':'')
      +body
    +'</div>'
    +(ggRulesOpen?ggRulesModalHtml():"")
    +'<p class="idg-small" style="text-align:center;margin-top:14px">CHIFCHAF · World Guessing · '+BUILD+'</p>'
  );
}

function ggRender(){
  if(!ggScreen)return;
  const fa=ggIsFa();
  const art=window.CHIF_ART;

  if(ggScreen==="hub"){
    const bFlag=ggBest.guessflag?.score||0;
    const bCntry=ggBest.guesscountry?.score||0;
    const bLang=ggBest.guesslang?.score||0;
    const bPlace=ggBest.guessplace?.score||0;
    const gItems=admGetVisibleSectionItems("guessing");

    ggMount(
      chifNovaHubHeroHtml({
        artKey:"guessing",fallbackIco:"🌍",
        kicker:(fa?'۱۹۶ کشور · ۵۵ زبان صوتی · ۱۴۴ عکس واقعی':'196 FLAGS · 55 VOICES · 144 REAL PHOTOS'),
        title:(fa?'دنیای بازی‌های حدس و جغرافیا':'World Guessing'),
        sub:(fa?'پرچم‌ها، نقشه جهان، جملات صوتی زبان‌ها و عکس مکان‌های معروف دنیا — تک‌نفره، دورهمی یا آنلاین!':'Flags, Countries, Spoken Languages &amp; Famous Places — Solo, Pass &amp; Play, or Online.'),
        accent:"#2dd4bf",count:gItems.length
      })
      +'<div class="gg-stats-strip nvh-stats-4">'
        +'<div class="gg-stat-box"><span>🏳️</span><b>'+bFlag+'</b><small>'+(fa?'رکورد پرچم':'Best Flags')+'</small></div>'
        +'<div class="gg-stat-box"><span>🗺️</span><b>'+bCntry+'</b><small>'+(fa?'رکورد کشور':'Best Country')+'</small></div>'
        +'<div class="gg-stat-box"><span>🗣️</span><b>'+bLang+'</b><small>'+(fa?'رکورد زبان':'Best Lang')+'</small></div>'
        +'<div class="gg-stat-box"><span>📸</span><b>'+bPlace+'</b><small>'+(fa?'رکورد مکان':'Best Places')+'</small></div>'
      +'</div>'
      +'<div class="nvh-join-bar">'
        +'<input id="gg-hub-join" maxlength="7" value="'+bgEsc(ggOnHubJoin)+'" placeholder="'+(fa?'کد ۷ حرفی اتاق آنلاین':'7-CHAR ONLINE ROOM CODE')+'">'
        +'<button type="button" class="nvh-join-btn" data-gg="hub-join" '+(ggBusy?'disabled':'')+'>🌐 '+(fa?'ورود':'Join')+'</button>'
      +'</div>'
      +'<div class="nvh-grid">'+admRenderHubButtonsHtml("guessing","hub")+'</div>'
      +'<button type="button" class="nvh-feature-card" data-gg="open-mix">'
        +'<span class="nvh-feat-ico">🌈</span>'
        +'<div class="nvh-feat-copy"><span class="nvh-kicker" style="color:#fde047">'+(fa?'حالت ویژه · همه بازی‌ها':'FEATURED MIX · ALL 4 MODES')+'</span><b>'+(fa?'ترکیب هر ۴ بازی با هم! (میکس جهانی)':'World Mix — All 4 Guessing Games')+'</b><small>'+(fa?'هر دور به‌نوبت پرچم، کشور، زبان صوتی و عکس مکان‌های معروف!':'Alternates Flags, Map Pins, Spoken Languages &amp; Landmark Photos every round!')+'</small></div>'
        +'<span class="nvh-feat-go">↗</span>'
      +'</button>'
    );
    return;
  }
  if(ggScreen==="setup"){
    const meta=GG_MODES_META[ggActiveMode]||GG_MODES_META.guessflag;
    const modeThumb=art&&art.isReady(meta.art)
      ?'<div class="gg-hero-thumb">'+art.imgHtml(meta.art,"",meta.title)+'</div>'
      :'<div class="gg-hero-thumb" style="display:grid;place-items:center;font-size:38px">'+meta.ico+'</div>';

    let modeOptsHtml="";
    if(ggActiveMode==="guessflag"||ggActiveMode==="guesscountry"||ggActiveMode==="mix"){
      modeOptsHtml+='<div class="sec"><h3><span>🌍 '+(fa?'محدوده جغرافیایی':'World Region')+'</span><span>196 '+(fa?'کشور':'Nations')+'</span></h3><div class="chips">'
        +["ALL","POP","EU","AS","AM","AF","OC","HARD"].map(r=>'<button type="button" class="chip '+(ggCfg.region===r?'on':'')+'" style="font-size:12.5px;padding:6px 11px" data-gg="set-region" data-v="'+r+'">'+bgEsc(GG_CONT_NAMES[r][fa?"fa":"en"])+'</button>').join("")
      +'</div></div>';
    }
    if(ggActiveMode==="guesscountry"){
      modeOptsHtml+='<div class="sec"><h3><span>🧭 '+(fa?'سبک نمایش کشور':'Country Clue Style')+'</span></h3><div class="chips">'
        +[["dossier",fa?"🗺️ نقشه + سرنخ کامل":"🗺️ Map Pin + Full Clues"],["mappin",fa?"📍 فقط پین روی نقشه":"📍 Map Pin Only"],["capital",fa?"🏛️ از روی پایتخت":"🏛️ Capital City"]].map(([k,l])=>'<button type="button" class="chip '+(ggCfg.countryStyle===k?'on':'')+'" data-gg="set-cstyle" data-v="'+k+'">'+l+'</button>').join("")
      +'</div></div>';
    }
    if((ggActiveMode==="guessflag"||ggActiveMode==="guesscountry")&&ggPlayStyle!=="online"){
      modeOptsHtml+='<div class="sec"><h3><span>⌨️ '+(fa?'نحوه پاسخ دادن':'Answer Style')+'</span></h3><div class="chips">'
        +'<button type="button" class="chip '+(ggCfg.answerInput==="choice"?'on':'')+'" data-gg="set-ansin" data-v="choice">🎯 '+(fa?'۴ گزینه‌ای':'4 Choices')+'</button>'
        +'<button type="button" class="chip '+(ggCfg.answerInput==="type"?'on':'')+'" data-gg="set-ansin" data-v="type">⌨️ '+(fa?'تایپ نام کشور (حرفه‌ای)':'Type-It Challenge')+'</button>'
      +'</div></div>';
    }
    if(ggActiveMode==="guesslang"||ggActiveMode==="mix"){
      modeOptsHtml+='<div class="sec"><h3><span>🗣️ '+(fa?'مجموعه زبان‌های صوتی':'Spoken Languages Pool')+'</span><span>55 '+(fa?'زبان':'Voices')+'</span></h3><div class="chips">'
        +[["all",fa?"🌍 همه ۵۵ زبان":"🌍 All 55 Languages"],["pop",fa?"⭐ ۱۸ زبان معروف":"⭐ 18 Popular"],["expert",fa?"🔥 ۳۷ زبان سخت":"🔥 37 Expert"]].map(([k,l])=>'<button type="button" class="chip '+(ggCfg.langTier===k?'on':'')+'" data-gg="set-ltier" data-v="'+k+'">'+l+'</button>').join("")
      +'</div></div>';
    }
    if(ggActiveMode==="guessplace"||ggActiveMode==="mix"){
      modeOptsHtml+='<div class="sec"><h3><span>📸 '+(fa?'حدس کشور یا شهر؟':'Guess Target')+'</span><span>144 '+(fa?'عکس':'Photos')+'</span></h3><div class="chips">'
        +[["country",fa?"🌍 حدس کشور":"🌍 Guess Country"],["city",fa?"🏙️ حدس شهر":"🏙️ Guess City"],...(ggPlayStyle!=="online"?[["both",fa?"⚡ کشور + امتیاز ویژه شهر!":"⚡ Country + Bonus City!"]]:[])].map(([k,l])=>'<button type="button" class="chip '+(ggCfg.placeTarget===k?'on':'')+'" data-gg="set-ptgt" data-v="'+k+'">'+l+'</button>').join("")
      +'</div>'
      +'<div class="chips" style="margin-top:8px">'
        +[["all",fa?"✨ همه ۱۴۴ مکان":"✨ All 144"],["landmark",fa?"🏛️ بناهای تاریخی":"🏛️ Landmarks"],["city",fa?"🏙️ شهرها و خیابان‌ها":"🏙️ Cities & Streets"],["nature",fa?"🏔️ طبیعت":"🏔️ Nature"],["culture",fa?"🍜 غذا و نمادها":"🍜 Food & Icons"]].map(([k,l])=>'<button type="button" class="chip '+(ggCfg.placeCat===k?'on':'')+'" style="font-size:12px;padding:6px 10px" data-gg="set-pcat" data-v="'+k+'">'+l+'</button>').join("")
      +'</div>'
      +'<div class="chips" style="margin-top:8px">'
        +'<button type="button" class="chip '+(ggCfg.placeZoom?'on':'')+'" data-gg="tog-pzoom">🔍 '+(fa?'حالت زوم‌اوت تدریجی: ':'Zoom-Out Photo Reveal: ')+(ggCfg.placeZoom?(fa?'روشن':'ON'):(fa?'خاموش':'OFF'))+'</button>'
      +'</div></div>';
    }

    const passPlayersHtml=ggPlayStyle==="local"?(
      '<div class="sec"><h3><span>👥 '+(fa?'بازیکنان روی یک گوشی':'Pass &amp; Play Players')+'</span><span>'+ggCfg.players.length+'</span></h3>'
        +ggCfg.players.map((n,i)=>'<div class="row"><input data-gg-pname="'+i+'" value="'+bgEsc(n)+'" placeholder="'+(fa?'نام بازیکن '+(i+1):'Player '+(i+1))+'"><button type="button" class="ib" data-gg="del-p" data-v="'+i+'" '+(ggCfg.players.length<=2?'disabled':'')+'>✕</button></div>').join("")
        +(ggCfg.players.length<8?'<button type="button" class="chip" style="margin-top:6px" data-gg="add-p">+ '+(fa?'افزودن بازیکن':'Add Player')+'</button>':'')
      +'</div>'
    ):"";

    const roundsTimerHtml='<div class="sec"><h3><span>⏱️ '+(fa?'تعداد دور و تایمر':'Rounds &amp; Speed Timer')+'</span></h3>'
      +(ggPlayStyle!=="endless"?('<div class="chips" style="margin-bottom:8px">'+[5,10,15,20].map(n=>'<button type="button" class="chip '+(ggCfg.rounds===n?'on':'')+'" data-gg="set-rounds" data-v="'+n+'">'+n+' '+(fa?'سؤال':'Rounds')+'</button>').join("")+'</div>'):'')
      +'<div class="chips">'+[[12,"⚡ 12s"],[20,"⏱️ 20s"],[0,fa?"∞ بدون تایمر":"∞ No Timer"]].map(([s,l])=>'<button type="button" class="chip '+(ggCfg.secPerQ===s?'on':'')+'" data-gg="set-sec" data-v="'+s+'">'+l+'</button>').join("")+'</div>'
    +'</div>';

    ggMount(
      '<div class="gg-hero">'+modeThumb
        +'<div class="gg-hero-copy">'
          +'<small>'+(fa?'آماده چالش؟':'GAME SETUP')+'</small>'
          +'<b>'+bgEsc(fa?meta.fa:meta.title)+'</b>'
          +'<p>'+bgEsc(meta.sub)+'</p>'
        +'</div>'
      +'</div>'
      +'<div class="sec"><h3><span>🎮 '+(fa?'حالت بازی':'Play Mode')+'</span></h3><div class="chips">'
        +[["solo",fa?"🎯 تک‌نفره":"🎯 Solo Blitz"],["endless",fa?"❤️ بی‌نهایت (۳ جان)":"❤️ 3-Heart Endless"],["local",fa?"📱 دورهمی (۱ گوشی)":"📱 Pass & Play"],["online",fa?"🌐 آنلاین (اتاق چندنفره)":"🌐 Online Room"]].map(([k,l])=>'<button type="button" class="chip '+(ggPlayStyle===k?'on':'')+'" data-gg="set-style" data-v="'+k+'">'+l+'</button>').join("")
      +'</div></div>'
      +modeOptsHtml
      +roundsTimerHtml
      +passPlayersHtml
      +(ggPlayStyle==="online"
        ?('<button type="button" class="gg-btn-sky" data-gg="on-create-go" '+(ggBusy?'disabled':'')+'>'+(ggBusy?(fa?'در حال ساخت اتاق...':'Creating Room…'):('🌐 '+(fa?'ساخت اتاق آنلاین و دریافت کد':'Host Live Online Room')))+'</button>'
          +'<div class="sec idg-code-entry"><h3>'+(fa?'یا ورود به اتاق دوستان با کد':'Or Join a Friend’s Room')+'</h3><div class="row"><input id="gg-join-code" maxlength="7" value="'+bgEsc(ggOnJoinCode)+'" placeholder="7-CHAR CODE"><button type="button" class="chip on" style="padding:12px 16px" data-gg="on-join-go" '+(ggBusy?'disabled':'')+'>'+(fa?'ورود':'Join')+'</button></div></div>')
        :'<button type="button" class="gg-btn-sky" data-gg="start-off">🚀 '+(fa?'شروع بازی!':'Start Guessing!')+'</button>')
    ,fa?meta.fa:meta.title,meta.ico);
    return;
  }

  if(ggScreen==="play"&&ggGame){
    const G=ggGame;
    const meta=GG_MODES_META[G.mode]||GG_MODES_META.guessflag;
    if(G.phase==="finished"){
      const sorted=[...G.players].sort((a,b)=>b.score-a.score);
      const top=sorted[0];
      const totalAnswered=G.style==="endless"?(G.qIdx+1):G.deck.length;
      const pct=Math.round(((top.correct||0)/Math.max(1,G.style==="local"?Math.ceil(totalAnswered/G.players.length):totalAnswered))*100);
      ggMount(
        '<div class="gg-stage" style="text-align:center">'
          +'<div style="font-size:62px;line-height:1">🏆</div>'
          +'<small style="font-size:11px;font-weight:950;letter-spacing:2px;color:#fde047">'+(fa?'پایان مسابقه!':'MATCH COMPLETE')+'</small>'
          +'<h2 style="font-size:30px;color:#fff;margin:2px 0">'+(G.style==="local"?(bgEsc(top.name)+' '+(fa?'برنده شد!':'WINS!')):(top.score+' '+(fa?'امتیاز!':'PTS!')))+'</h2>'
          +'<div class="row" style="justify-content:center;gap:8px;flex-wrap:wrap">'
            +'<span class="gg-pill gold">✅ '+top.correct+' '+(fa?'پاسخ درست':'Correct')+' ('+pct+'%)</span>'
            +'<span class="gg-pill fire">🔥 '+(fa?'بهترین زنجیره: ':'Best Streak: ')+(top.bestStreak||0)+'</span>'
          +'</div>'
          +(G.players.length>1?(
            '<div class="sec" style="text-align:left;margin:6px 0"><h3>'+(fa?'جدول امتیازات نهایی':'Final Standings')+'</h3>'
            +sorted.map((pl,idx)=>'<div class="idg-score-row"><b>'+(idx===0?'🥇':(idx===1?'🥈':(idx===2?'🥉':'#'+(idx+1))))+' '+bgEsc(pl.name)+'</b><small style="color:#c9bef4;margin-left:6px">✅ '+pl.correct+'</small><span class="idg-score-num">'+pl.score+'</span></div>').join("")
            +'</div>'
          ):'')
          +'<button type="button" class="gg-btn-sky" data-gg="start-off">🔄 '+(fa?'بازی مجدد':'Play Again')+'</button>'
          +'<button type="button" class="btn ghost" style="margin:0" data-gg="to-setup">⚙️ '+(fa?'تغییر تنظیمات':'Change Settings')+'</button>'
          +'<button type="button" class="btn ghost" style="margin:0" data-gg="to-hub">🌍 '+(fa?'بازگشت به منوی بازی‌های حدس':'Back to World Guessing Hub')+'</button>'
        +'</div>'
      ,fa?meta.fa:meta.title,meta.ico);
      return;
    }

    const q=G.deck[G.qIdx];
    const curP=G.players[G.turnIdx];
    const corr=ggCorrectKeyFor(q);
    const limit=+G.cfg.secPerQ||0;
    const remSec=limit>0?Math.max(0,limit-(Date.now()-G.startedAt)/1000):0;

    let answerAreaHtml="";
    if(G.phase==="bonus-city"){
      answerAreaHtml='<div class="gg-bonus-box">'
        +'<div style="text-align:center"><b style="color:#fde047;font-size:17px">🎉 '+(fa?'کشور رو درست گفتی! حالا شهرش رو بگو (+۷۵ امتیاز ویژه!):':'Country Nailed! Now Bonus City (+75 pts!):')+'</b></div>'
        +'<div class="gg-opts">'
          +q.cityOpts.map((ct,i)=>'<button type="button" class="gg-opt" data-gg="bonus-city" data-v="'+bgEsc(ct)+'"><span class="gg-opt-key">'+String.fromCharCode(65+i)+'</span><span>'+bgEsc(ct)+'</span></button>').join("")
        +'</div>'
      +'</div>';
    }else if(G.phase==="ask"&&G.cfg.answerInput==="type"&&(q.kind==="guessflag"||q.kind==="guesscountry")){
      const typed=ggNormStr(ggTypeTxt);
      const matches=typed.length>=1?GG_COUNTRIES.filter(c=>ggNormStr(c[1]).includes(typed)||ggNormStr(c[2]).includes(typed)).slice(0,6):[];
      answerAreaHtml='<div class="gg-type-wrap">'
        +'<input id="gg-type-inp" value="'+bgEsc(ggTypeTxt)+'" placeholder="'+(fa?'اسم کشور را تایپ کن (فارسی یا انگلیسی)...':'Type the country name…')+'" autocomplete="off">'
        +(matches.length?'<div class="gg-sugg-list">'+matches.map(c=>'<button type="button" class="gg-sugg" data-gg="pick-opt" data-v="'+bgEsc(c[0])+'">'+bgEsc(ggCountryLabel(c))+'</button>').join("")+'</div>':'<small class="idg-small" style="text-align:center">'+(fa?'اول نام کشور را بنویس و روی پیشنهاد بزن':'Start typing and tap a matching country')+'</small>')
      +'</div>';
    }else{
      const opts=(q.kind==="guessplace")?(q.target==="city"?q.cityOpts:q.countryOpts):q.opts;
      answerAreaHtml='<div class="gg-opts">'
        +opts.map((val,i)=>{
          let cls="";
          if(G.phase==="reveal"){
            if(val===corr)cls=" right";
            else if(val===G.picked)cls=" wrong";
            else cls=" dim";
          }
          return '<button type="button" class="gg-opt'+cls+'" data-gg="pick-opt" data-v="'+bgEsc(val)+'" '+(G.phase!=="ask"?'disabled':'')+'>'
            +'<span class="gg-opt-key">'+String.fromCharCode(65+i)+'</span>'
            +'<span>'+bgEsc(ggOptionLabel(q,val))+'</span>'
          +'</button>';
        }).join("")
      +'</div>';
    }

    const canHint=(G.phase==="ask"&&!G.hintUsed&&q.kind!=="guesslang");

    ggMount(
      '<div class="gg-stage">'
        +'<div class="gg-hud">'
          +'<span class="gg-pill">'+(G.style==="endless"?('#'+(G.qIdx+1)):((G.qIdx+1)+' / '+G.deck.length))+'</span>'
          +(G.style==="local"?'<span class="gg-pill gold">👤 '+bgEsc(curP.name)+'</span>':'')
          +'<span class="gg-pill gold">⭐ '+curP.score+'</span>'
          +(curP.streak>=2?'<span class="gg-pill fire">🔥 '+curP.streak+'×</span>':'')
          +(G.style==="endless"?'<span class="gg-pill hearts">'+'❤️'.repeat(G.hearts)+'🖤'.repeat(3-G.hearts)+'</span>':'')
          +(limit>0&&G.phase==="ask"?'<span class="gg-pill" id="gg-tlbl">⏱️ '+Math.ceil(remSec)+'s</span>':'')
        +'</div>'
        +(limit>0&&G.phase==="ask"?'<div class="gg-timer-track"><div id="gg-tfill" class="gg-timer-fill" style="width:'+Math.max(0,Math.min(100,(remSec/limit)*100))+'%"></div></div>':'')
        +ggRenderQuestionBody(q,{phase:G.phase,hintUsed:G.hintUsed,scriptPeek:G.scriptPeek,phraseOffset:G.phraseOffset})
        +answerAreaHtml
        +(canHint?'<div style="text-align:center"><button type="button" class="chip" style="padding:6px 13px;font-size:12.5px;border-color:#fde04788;color:#fde047" data-gg="use-hint">💡 '+(fa?'نمایش راهنما (-۲۵٪ امتیاز)':'Show Hint (-25% pts)')+'</button></div>':'')
        +(G.phase==="reveal"?(
          '<div class="gg-reveal'+(G.pickedOk?'':' bad')+'">'
            +'<div style="font-size:13px;font-weight:1000">'
              +(G.pickedOk
                ?('✅ '+(fa?'آفرین! +'+G.earnedPts+' امتیاز':'Correct! +'+G.earnedPts+' pts')+(G.bonusPts?(' · 🏙️ +'+G.bonusPts+' '+(fa?'امتیاز شهر!':'City Bonus!')):(G.bonusPicked&&!G.bonusOk?(' · '+(fa?'شهرش '+GG_PLACE_BY_ID[q.pid]?.city+' بود':'City was '+GG_PLACE_BY_ID[q.pid]?.city)):'')))
                :(G.picked==="__TIMEOUT__"?('⏰ '+(fa?'وقت تمام شد!':'Time’s Up!')):('❌ '+(fa?'اشتباه بود!':'Not quite!'))))
            +'</div>'
            +ggRevealInfoHtml(q)
          +'</div>'
          +'<button type="button" class="gg-btn-sky" data-gg="next-q">'+(G.style==="endless"&&G.hearts<=0?(fa?'دیدن نتیجه نهایی ←':'See Final Score →'):((G.style!=="endless"&&G.qIdx+1>=G.deck.length)?(fa?'نتیجه نهایی 🏆':'Final Results 🏆'):(fa?'سؤال بعدی ←':'Next Question →')))+'</button>'
        ):'')
      +'</div>'
    ,fa?meta.fa:meta.title,meta.ico);
    return;
  }

  if(ggScreen==="on-lobby"&&ggRoom){
    const ids=ggOnIds();
    const mode=ggOnState.mode||"guessflag";
    const meta=GG_MODES_META[mode]||GG_MODES_META.guessflag;
    const cfg=ggOnState.cfg||{rounds:10,secPerQ:15};

    ggMount(
      '<div class="idg-intro" style="text-align:center"><p>'+(fa?'کد اتاق بازی‌های حدس آنلاین':'WORLD GUESSING ROOM CODE')+'</p><div class="idg-code">'+ggRoom+'</div><p>'+(fa?'کد را به دوستانت بده (در دکمه ورود سریع هم کار می‌کند!)':'Share with 2–12 friends (works in Universal Quick Join too!)')+'</p></div>'
      +'<div class="sec"><h3><span>'+(fa?'بازیکنان در لابی':'Players in Lobby')+'</span><span>'+ids.length+' / 12</span></h3>'
        +ids.map(id=>'<div class="idg-player"><img class="idg-avatar" src="'+bgEsc(ggOnPhoto(id))+'" alt=""><b>'+bgEsc(ggOnName(id))+(id===H.uid?(fa?' (شما)':' (You)'):'')+'</b>'+(id===ggOnMeta.hostUid?'<span class="pill" style="margin-left:auto">👑</span>':'')+'</div>').join("")
      +'</div>'
      +(ggHost?(
        '<div class="sec"><h3><span>🎮 '+(fa?'انتخاب نوع بازی (میزبان)':'Choose Quiz Mode (Host)')+'</span></h3><div class="chips">'
          +["guessflag","guesscountry","guesslang","guessplace","mix"].map(m=>{
            const mm=GG_MODES_META[m];
            return '<button type="button" class="chip '+(mode===m?'on':'')+'" style="font-size:12.5px;padding:6px 10px" data-gg="on-set-mode" data-v="'+m+'">'+mm.ico+' '+bgEsc(fa?mm.fa:mm.title)+'</button>';
          }).join("")
        +'</div>'
        +'<div class="chips" style="margin-top:8px">'
          +[5,10,15,20].map(n=>'<button type="button" class="chip '+((+cfg.rounds||10)===n?'on':'')+'" style="font-size:12px;padding:5px 10px" data-gg="on-set-rounds" data-v="'+n+'">'+n+' '+(fa?'دور':'Rounds')+'</button>').join("")
          +[12,15,20].map(s=>'<button type="button" class="chip '+((+cfg.secPerQ||15)===s?'on':'')+'" style="font-size:12px;padding:5px 10px" data-gg="on-set-sec" data-v="'+s+'">⏱️ '+s+'s</button>').join("")
        +'</div></div>'
        +'<button type="button" class="gg-btn-sky" data-gg="on-start">🚀 '+(fa?'شروع مسابقه آنلاین!':'Start Live Showdown!')+'</button>'
      ):('<div class="sec"><h3>'+(fa?'تنظیمات اتاق':'Room Settings')+'</h3><p class="idg-small" style="margin:0">'+meta.ico+' <b>'+bgEsc(fa?meta.fa:meta.title)+'</b> · '+(+cfg.rounds||10)+' '+(fa?'دور':'Rounds')+' · ⏱️ '+(+cfg.secPerQ||15)+'s</p></div>'
        +'<div class="cah-wait-box">'+(fa?'منتظر شروع مسابقه توسط میزبان...':'Waiting for host to start the showdown…')+'</div>'))
      +'<button type="button" class="btn ghost" data-gg="on-leave">'+(ggHost?(fa?'بستن اتاق':'Close Room'):(fa?'خروج از اتاق':'Leave Room'))+'</button>'
    ,fa?meta.fa:meta.title,meta.ico);
    return;
  }

  if(ggScreen==="on-play"&&ggRoom){
    const st=ggOnState||{};
    const ids=ggOnIds();
    const meta=GG_MODES_META[st.mode||"guessflag"]||GG_MODES_META.guessflag;
    const sorted=ids.map(id=>({id,name:ggOnName(id),photo:ggOnPhoto(id),pts:+(st.scores?.[id]||0),str:+(st.streaks?.[id]||0)})).sort((a,b)=>b.pts-a.pts);

    if(st.phase==="finished"){
      const champ=sorted[0];
      ggMount(
        '<div class="gg-stage" style="text-align:center">'
          +'<div style="font-size:62px">🏆</div>'
          +'<small style="font-size:11px;font-weight:950;letter-spacing:2px;color:#fde047">'+(fa?'قهرمان مسابقه آنلاین':'ONLINE SHOWDOWN CHAMPION')+'</small>'
          +'<h2 style="font-size:30px;color:#fff;margin:2px 0">'+bgEsc(champ?.name||"Winner")+' '+(fa?'برنده شد!':'WINS!')+'</h2>'
          +'<div class="sec" style="text-align:left;margin:6px 0"><h3>'+(fa?'رده‌بندی نهایی':'Final Standings')+'</h3>'
            +sorted.map((pl,i)=>'<div class="idg-score-row"><img class="idg-avatar" style="width:36px;height:36px" src="'+bgEsc(pl.photo)+'" alt=""><b>'+(i===0?'🥇':(i===1?'🥈':(i===2?'🥉':'#'+(i+1))))+' '+bgEsc(pl.name)+'</b><span class="idg-score-num">'+pl.pts+'</span></div>').join("")
          +'</div>'
          +(ggHost?'<button type="button" class="gg-btn-sky" data-gg="on-rematch">🔄 '+(fa?'بازگشت همه به لابی':'Return Everyone to Lobby')+'</button>':'<div class="cah-wait-box">'+(fa?'منتظر میزبان برای دست بعدی...':'Waiting for host to start a rematch…')+'</div>')
          +'<button type="button" class="btn ghost" style="margin:0" data-gg="on-leave">'+(fa?'خروج از اتاق':'Leave Room')+'</button>'
        +'</div>'
      ,fa?meta.fa:meta.title,meta.ico);
      return;
    }

    const r=+st.round||1;
    const total=(st.deck||[]).length||10;
    const q=st.deck?.[r-1];
    if(!q){ggMount('<div class="cah-wait-box">'+(fa?'در حال بارگذاری...':'Loading round…')+'</div>');return}
    const corr=ggCorrectKeyFor(q);
    const myV=ggHost?(ggOnVotes[H.uid]||null):ggOnMyVote;
    const rev=st.lastReveal||null;
    const myRev=rev?.byUid?.[H.uid]||null;
    const opts=(q.kind==="guessplace")?(q.target==="city"?q.cityOpts:q.countryOpts):q.opts;
    const durSec=+(st.cfg?.secPerQ)||15;
    const remSec=st.endsAt?Math.max(0,(+st.endsAt-Date.now())/1000):0;
    const votedCnt=ggHost?Object.keys(ggOnVotes||{}).length:0;

    ggMount(
      '<div class="gg-stage">'
        +'<div class="gg-hud">'
          +'<span class="gg-pill">'+(fa?'دور ':'Round ')+r+' / '+total+'</span>'
          +'<span class="gg-pill gold">⭐ '+(+(st.scores?.[H.uid]||0))+'</span>'
          +((+(st.streaks?.[H.uid]||0))>=2?'<span class="gg-pill fire">🔥 '+st.streaks[H.uid]+'×</span>':'')
          +(st.phase==="ask"&&st.endsAt?'<span class="gg-pill" id="gg-tlbl">⏱️ '+Math.ceil(remSec)+'s</span>':'')
        +'</div>'
        +(st.phase==="ask"&&st.endsAt?'<div class="gg-timer-track"><div id="gg-tfill" class="gg-timer-fill" style="width:'+Math.max(0,Math.min(100,(remSec/durSec)*100))+'%"></div></div>':'')
        +ggRenderQuestionBody(q,{phase:st.phase,hintUsed:false,scriptPeek:Boolean(ggGame?.scriptPeek),phraseOffset:ggGame?.phraseOffset||0})
        +'<div class="gg-opts">'
          +opts.map((val,i)=>{
            let cls="";
            if(st.phase==="ask"&&myV&&myV.choice===val)cls=" sel";
            if(st.phase==="reveal"){
              if(val===corr)cls=" right";
              else if(myRev&&myRev.choice===val)cls=" wrong";
              else cls=" dim";
            }
            return '<button type="button" class="gg-opt'+cls+'" data-gg="on-pick" data-v="'+bgEsc(val)+'" '+(st.phase!=="ask"||Boolean(myV)?'disabled':'')+'>'
              +'<span class="gg-opt-key">'+String.fromCharCode(65+i)+'</span>'
              +'<span>'+bgEsc(ggOptionLabel(q,val))+'</span>'
            +'</button>';
          }).join("")
        +'</div>'
        +(st.phase==="ask"&&myV?'<div class="cah-wait-box" style="padding:10px">✓ '+(fa?'جواب شما ثبت شد! منتظر بقیه بازیکنان...':'Locked in! Waiting for other players…')+(ggHost?(' ('+votedCnt+'/'+ids.length+')'):'')+'</div>':'')
        +(st.phase==="ask"&&ggHost?'<button type="button" class="btn ghost" style="margin:0;padding:10px;font-size:14px" data-gg="on-force-rev">⚡ '+(fa?'نمایش فوری جواب':'Reveal Now')+' ('+votedCnt+'/'+ids.length+')</button>':'')
        +(st.phase==="reveal"&&rev?(
          '<div class="gg-reveal'+(myRev?.ok?'':' bad')+'">'
            +'<div style="font-size:13px;font-weight:1000">'+(myRev?.ok?('✅ '+(fa?'آفرین! +'+myRev.pts+' امتیاز':'Correct! +'+myRev.pts+' pts')):('❌ '+(fa?'این دور امتیاز نگرفتی':'Missed this round')))+(rev.fastestUid?(' · ⚡ '+(fa?'سریع‌ترین: ':'Fastest: ')+bgEsc(ggOnName(rev.fastestUid))+' ('+(rev.fastestMs/1000).toFixed(1)+'s)'):'')+'</div>'
            +ggRevealInfoHtml(q)
          +'</div>'
          +'<div class="sec" style="margin:0;padding:10px"><h3>'+(fa?'جدول زنده امتیازات':'Live Scoreboard')+'</h3>'
            +sorted.slice(0,6).map((pl,i)=>{
              const rv=rev.byUid?.[pl.id];
              return '<div class="idg-score-row" style="padding:7px 9px;margin:4px 0"><img class="idg-avatar" style="width:30px;height:30px" src="'+bgEsc(pl.photo)+'" alt=""><b>'+(i+1)+'. '+bgEsc(pl.name)+'</b><small style="margin-left:6px;color:'+(rv?.ok?'#4ade80':'#fda4af')+'">'+(rv?.ok?('+'+rv.pts):'✗')+'</small><span class="idg-score-num" style="font-size:18px">'+pl.pts+'</span></div>';
            }).join("")
          +'</div>'
          +(ggHost?'<button type="button" class="gg-btn-sky" data-gg="on-next">'+(r>=total?(fa?'نتیجه نهایی 🏆':'Final Podium 🏆'):(fa?'دور بعدی ←':'Next Round →'))+'</button>':'<div class="cah-wait-box" style="padding:10px">'+(fa?'منتظر میزبان برای دور بعدی...':'Waiting for host for next round…')+'</div>')
        ):'')
      +'</div>'
    ,fa?meta.fa:meta.title,meta.ico);
  }
}

// ============================================================================
// MAIN MENU CARD INJECTION, KEYBOARD SHORTCUTS & EVENT DELEGATION
// ============================================================================
function ggHomeCard(){
  if(!app.querySelector("h1")||app.querySelector("[data-gghome]"))return;
  const b=document.createElement("button");
  b.type="button";
  b.className="card game-tile gg-tile";
  b.dataset.gghome="1";
  b.innerHTML='<span class="tile-icon">🌍</span><span class="tile-copy"><b>World Guessing</b><small>Guess the Flag (196), Country Map Pin, Spoken Language Audio (55) &amp; Famous Places Photos (144)!</small></span><span class="tile-tag">4 GAMES · SOLO · ONLINE</span><span class="tile-arrow" aria-hidden="true">↗</span>';
  const grid=app.querySelector(".game-grid");
  if(grid)grid.appendChild(b);
  else app.appendChild(b);
}
/* Phase 5: Classic Grid ggHomeCard observer removed */

document.addEventListener("keydown",e=>{
  if(ggScreen!=="play"&&ggScreen!=="on-play")return;
  if(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
  if(e.key==="Enter"||e.key===" "){
    const nxt=app.querySelector('[data-gg="next-q"],[data-gg="on-next"]');
    if(nxt){e.preventDefault();nxt.click();return}
  }
  if(e.key==="r"||e.key==="R"){
    const spk=app.querySelector('[data-gg="speak"]');
    if(spk){e.preventDefault();spk.click();return}
  }
  const mapIdx={"1":0,"2":1,"3":2,"4":3,"a":0,"b":1,"c":2,"d":3,"A":0,"B":1,"C":2,"D":3};
  if(mapIdx[e.key]!==undefined){
    const btns=app.querySelectorAll('.gg-opt:not(:disabled)');
    const btn=btns[mapIdx[e.key]];
    if(btn){e.preventDefault();btn.click()}
  }
});

CHIF.input.onInput(["#gg-hub-join", "#gg-join-code", "#gg-type-inp", "data-gg-pname"],e=>{
  if(e.target.id==="gg-hub-join"){ggOnHubJoin=e.target.value.toUpperCase();return}
  if(e.target.id==="gg-join-code"){ggOnJoinCode=e.target.value.toUpperCase();return}
  if(e.target.id==="gg-type-inp"){ggTypeTxt=e.target.value;ggRender();const inp=document.getElementById("gg-type-inp");if(inp){inp.focus();inp.setSelectionRange(ggTypeTxt.length,ggTypeTxt.length)}return}
  if(e.target.dataset&&e.target.dataset.ggPname!==undefined){
    ggCfg.players[+e.target.dataset.ggPname]=e.target.value;
  }
},false);

CHIF.input.onClick(["data-gg", "data-gghome"],async e=>{
  const homeBtn=e.target.closest("[data-gghome]");
  if(homeBtn){
    e.preventDefault();e.stopImmediatePropagation();
    chifLaunchGameKey("guessing");
    return;
  }
  const b=e.target.closest("[data-gg]");
  if(!b)return;
  const a=b.dataset.gg;
  if((a==="rules-close")&&b.classList.contains("idg-modal")&&e.target!==b)return;
  e.preventDefault();e.stopImmediatePropagation();

  if(a==="home"){ggHome();return}
  if(a==="rules-open"){ggRulesOpen=true;window.CHIF_SFX?.play("modal");ggRender();return}
  if(a==="rules-close"){ggRulesOpen=false;ggRender();return}
  if(a==="back"){
    if(ggScreen==="play"){ggStopTimer();ggStopAudio();ggScreen="setup";ggGame=null;ggRender();return}
    if(ggScreen==="on-lobby"||ggScreen==="on-play"){
      if(ggHost&&ggRoom)await update(ggR("scState"),{phase:"closed"}).catch(()=>{});
      clearSession();ggStopOnline();ggScreen="setup";ggRender();return;
    }
    ggHome();return;
  }
  if(a==="open-mix"){ggOpenMode("mix");return}
  if(a==="to-hub"){ggHome();return}
  if(a==="to-setup"){ggStopTimer();ggStopAudio();ggScreen="setup";ggGame=null;ggRender();return}
  if(a==="set-style"){ggPlayStyle=b.dataset.v||"solo";ggRender();return}
  if(a==="set-region"){ggCfg.region=b.dataset.v||"ALL";ggRender();return}
  if(a==="set-cstyle"){ggCfg.countryStyle=b.dataset.v||"dossier";ggRender();return}
  if(a==="set-ansin"){ggCfg.answerInput=b.dataset.v||"choice";ggRender();return}
  if(a==="set-ltier"){ggCfg.langTier=b.dataset.v||"all";ggRender();return}
  if(a==="set-ptgt"){ggCfg.placeTarget=b.dataset.v||"country";ggRender();return}
  if(a==="set-pcat"){ggCfg.placeCat=b.dataset.v||"all";ggRender();return}
  if(a==="tog-pzoom"){ggCfg.placeZoom=!ggCfg.placeZoom;ggRender();return}
  if(a==="set-rounds"){ggCfg.rounds=+b.dataset.v||10;ggRender();return}
  if(a==="set-sec"){ggCfg.secPerQ=+b.dataset.v||0;ggRender();return}
  if(a==="add-p"){if(ggCfg.players.length<8)ggCfg.players.push("");ggRender();return}
  if(a==="del-p"){if(ggCfg.players.length>2)ggCfg.players.splice(+b.dataset.v,1);ggRender();return}
  if(a==="start-off"){ggStartOffline();return}
  if(a==="pick-opt"){ggSubmitOfflineAnswer(b.dataset.v);return}
  if(a==="bonus-city"){ggSubmitBonusCity(b.dataset.v);return}
  if(a==="next-q"){ggNextOfflineRound();return}
  if(a==="use-hint"){if(ggGame&&ggGame.phase==="ask"){ggGame.hintUsed=true;window.CHIF_SFX?.play("tap");ggRender()}return}
  if(a==="peek-script"){
    if(ggScreen==="play"&&ggGame){ggGame.scriptPeek=true;ggRender()}
    else if(ggScreen==="on-play"){if(!ggGame)ggGame={scriptPeek:true,phraseOffset:0};else ggGame.scriptPeek=true;ggRender()}
    return;
  }
  if(a==="next-phrase"){
    if(ggScreen==="play"&&ggGame){
      ggGame.phraseOffset=(ggGame.phraseOffset||0)+1;
      const q=ggGame.deck[ggGame.qIdx];
      const lObj=GG_LANG_BY_ID[q?.lid];
      if(lObj)ggSpeakLang(lObj,(q.pIdx||0)+ggGame.phraseOffset,1);
    }else if(ggScreen==="on-play"){
      if(!ggGame)ggGame={scriptPeek:false,phraseOffset:1};
      else ggGame.phraseOffset=(ggGame.phraseOffset||0)+1;
      const q=ggOnState.deck?.[(+ggOnState.round||1)-1];
      const lObj=GG_LANG_BY_ID[q?.lid];
      if(lObj)ggSpeakLang(lObj,(q.pIdx||0)+ggGame.phraseOffset,1);
    }
    return;
  }
  if(a==="speak"){
    const lObj=GG_LANG_BY_ID[b.dataset.lid];
    if(lObj)ggSpeakLang(lObj,+b.dataset.pi||0,+b.dataset.rate||1);
    return;
  }
  if(a==="hub-join"||a==="on-join-go"){
    const code=(a==="hub-join")?ggOnHubJoin:ggOnJoinCode;
    ggBusy=true;ggErr="";ggRender();
    try{await ggOnJoin(code)}catch(err){ggErr=err.message||"Could not join room."}
    ggBusy=false;ggRender();return;
  }
  if(a==="on-create-go"){
    ggBusy=true;ggErr="";ggRender();
    try{await ggOnCreate()}catch(err){ggErr=err.message||"Could not create room."}
    ggBusy=false;ggRender();return;
  }
  if(a==="on-set-mode"&&ggHost){
    await update(ggR("scState"),{mode:b.dataset.v||"guessflag"});
    await update(ggR("meta"),{mode:b.dataset.v||"guessflag"});
    return;
  }
  if(a==="on-set-rounds"&&ggHost){
    await update(ggR("scState/cfg"),{rounds:+b.dataset.v||10});return;
  }
  if(a==="on-set-sec"&&ggHost){
    await update(ggR("scState/cfg"),{secPerQ:+b.dataset.v||15});return;
  }
  if(a==="on-start"&&ggHost){await ggHostStartOnline();return}
  if(a==="on-pick"){await ggOnlineSubmit(b.dataset.v);return}
  if(a==="on-force-rev"&&ggHost){await ggHostRevealRound();return}
  if(a==="on-next"&&ggHost){await ggHostNextOnline();return}
  if(a==="on-rematch"&&ggHost){
    await update(ggR("scState"),{phase:"waiting",round:0,lastReveal:null,actionSeq:(+ggOnState.actionSeq||1)+1});
    return;
  }
  if(a==="on-leave"){
    if(ggHost&&ggRoom)await update(ggR("scState"),{phase:"closed"}).catch(()=>{});
    clearSession();ggStopOnline();ggOpenHub();return;
  }
},false);



  return {
    id: "guessing",
    kind: "gg",
    title: "World Guessing",
    open: (mode) => {
      if(mode && mode !== "hub") ggOpenMode(mode);
      else ggOpenHub();
    },
    openMode: ggOpenMode,
    openHub: ggOpenHub,
    onSync: async (code, isHost) => { ggRoom = code; ggHost = isHost; return ggOnSync(code, isHost); },
    stopAll: () => { ggStopTimer(); ggStopAudio(); ggStopOnline(); ggGame = null; ggScreen = ""; ggErr = ""; },
    render: ggRender,
    getScreen: () => ggScreen,
    getRoom: () => ggRoom,
    isHost: () => ggHost,
    extractTournamentResult: (ctx, h) => {
      if(ggRoom && ggOnState?.phase === "finished"){
        const sig = "gg:" + ggRoom + ":" + (ggOnState.round || 1);
        const sp = Object.keys(ggOnPlayers || {}).map(id => ({ name: ggOnPlayers[id]?.name || "Player", score: +(ggOnState.scores?.[id] || 0) })).sort((a, b) => b.score - a.score);
        return h.scoreRes(sig, sp);
      }
      return null;
    }
  };

}
