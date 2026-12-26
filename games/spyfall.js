/* ============================================================================
   CHIFCHAF Lazy Game Module — spyfall (Phase 11 · v238)
   Loaded on demand via CHIF.loader.load('spyfall')
   ============================================================================ */
export function initGame(H){
  const CHIF = window.CHIF;
  const {
    db, ref, get, set, update, remove, onValue, BUILD, app, esc,
    CHIF_AVATARS, admGetVisibleSectionItems, admRenderHubButtonsHtml, admRenderModal,
    bgClearAnim, bgEsc, bgRecordWin, bgStopAi, cahStopAll, catShowToast, cgStop,
    chifAcctAddCoins, chifAcctPersist, chifActivePlayersMap, chifApplyGameModeClasses,
    chifAvatarDataUrl, chifAwardMatchCoins, chifCoinSvg, chifFailoverRun, chifGetEcon,
    chifGetPackCost, chifGmFabHtml, chifGmRenderMenuModal, chifIsFamilySafe,
    chifIsPermErr, chifIsTvDevice, chifMergeLocalClaims, chifNormId, chifQrLobbyCardHtml,
    chifRewardFromScoreMap, chifRewardFromScores, chifSaveLocalAcct, chifSaveLocalClaims,
    chifSetGameOrient, chifShowFamilyBlockedToast, chifSmartDirectJoin, chifStatsTrackRoom,
    chifUidJitterMs, clearSession, doStopAll, ekShuf, ekStopAll, ekUid, fsButtonsHtml,
    fsExit, getProfile, indStopAll, jhStopAll, profileFieldHtml, queueDraw, renderToApp,
    rkAutoRecordNamedWinner, rkOpenModal, rkRowsFor, saveSession, stopPresence, trackPresence,
    tvGroupSeats, tvLiveToggleBtnHtml, tvLobbyControlsHtml, tvPartyApplyClasses,
    tvPartyClearClasses, tvPartyCtrlBarHtml, tvPartyLobbyCardHtml, tvPartyLobbyRowHtml,
    tvPartySlotCardHtml, tvPartyTopbarHtml, tvResolveSides
  } = H;

// ============================================================================
// SPYFALL COLLECTION — CLASSIC · SPYFALL 2 · TIME TRAVEL · DC · MULTIVERSE MIX
// 90 Official Locations · 3–12 Players · 1 or 2 Spies · Curated & Full Mix
// ============================================================================
var SF_CLASSIC_LOCATIONS=[
  {id:"airplane",pack:"classic",ico:"✈️",cat:"Travel",core:true,name:"Airplane",roles:["First Class Passenger","Air Marshal","Mechanic","Coach Passenger","Flight Attendant","Co-Pilot","Pilot","Stowaway","Business Traveler","Air Traffic Liaison"]},
  {id:"bank",pack:"classic",ico:"🏦",cat:"Public",core:true,name:"Bank",roles:["Armored Car Driver","Bank Manager","Consultant","Customer","Robber","Security Guard","Teller","Loan Officer","Vault Inspector","Accountant"]},
  {id:"beach",pack:"classic",ico:"🏖️",cat:"Leisure",core:true,name:"Beach",roles:["Beach Waitress","Kite Surfer","Lifeguard","Thief","Beach Goer","Beach Photographer","Ice Cream Truck Driver","Surfer","Volleyball Player","Sunbather"]},
  {id:"theater",pack:"classic",ico:"🎭",cat:"Leisure",core:true,name:"Broadway Theater",roles:["Coat Check Lady","Prompter","Cashier","Visitor","Director","Actor","Crewman","Stage Manager","Playwright","Usher"]},
  {id:"casino",pack:"classic",ico:"🎰",cat:"Leisure",core:true,name:"Casino",roles:["Bartender","Head of Security","Bouncer","Manager","Hustler","Dealer","Gambler","VIP High Roller","Pit Boss","Card Counter"]},
  {id:"cathedral",pack:"classic",ico:"⛪",cat:"Public",core:true,name:"Cathedral",roles:["Priest","Beggar","Sinner","Parishioner","Tourist","Sponsor","Choir Singer","Bell Ringer","Organist","Historian"]},
  {id:"circus",pack:"classic",ico:"🎪",cat:"Leisure",core:true,name:"Circus Tent",roles:["Acrobat","Animal Trainer","Magician","Visitor","Fire Eater","Clown","Juggler","Ringmaster","Trapeze Artist","Strongman"]},
  {id:"corpparty",pack:"classic",ico:"🥂",cat:"Work",core:true,name:"Corporate Party",roles:["Entertainer","Manager","Unwelcomed Guest","Owner","Secretary","Accountant","Delivery Boy","Intern","HR Director","Caterer"]},
  {id:"crusader",pack:"classic",ico:"⚔️",cat:"Exotic",core:true,name:"Crusader Army",roles:["Monk","Imprisoned Arab","Servant","Bishop","Squire","Archer","Knight","Blacksmith","Scout","Standard Bearer"]},
  {id:"dayspa",pack:"classic",ico:"🧖",cat:"Leisure",core:true,name:"Day Spa",roles:["Customer","Stylist","Masseuse","Manicurist","Makeup Artist","Dermatologist","Beautician","Receptionist","Sauna Attendant","Aromatherapist"]},
  {id:"embassy",pack:"classic",ico:"🏛️",cat:"Secure",core:true,name:"Embassy",roles:["Security Guard","Secretary","Ambassador","Government Official","Tourist","Refugee","Diplomat","Translator","Attaché","Courier"]},
  {id:"hospital",pack:"classic",ico:"🏥",cat:"Public",core:true,name:"Hospital",roles:["Nurse","Doctor","Anesthesiologist","Intern","Patient","Therapist","Surgeon","Head Physician","Paramedic","Receptionist"]},
  {id:"hotel",pack:"classic",ico:"🏨",cat:"Leisure",core:true,name:"Hotel",roles:["Doorman","Security Guard","Manager","Housekeeper","Customer","Bartender","Bellboy","Concierge","Chef","Valet"]},
  {id:"milbase",pack:"classic",ico:"🎖️",cat:"Secure",core:true,name:"Military Base",roles:["Deserter","Colonel","Medic","Soldier","Sniper","Officer","Tank Engineer","Sentry","Drill Sergeant","Radar Tech"]},
  {id:"moviestudio",pack:"classic",ico:"🎬",cat:"Work",core:true,name:"Movie Studio",roles:["Stuntman","Sound Engineer","Cameraman","Director","Costume Artist","Actor","Producer","Extra","Makeup Artist","Screenwriter"]},
  {id:"oceanliner",pack:"classic",ico:"🚢",cat:"Travel",core:true,name:"Ocean Liner",roles:["Rich Passenger","Cook","Captain","Bartender","Musician","Waiter","Mechanic","Radio Operator","Cruise Director","Deckhand"]},
  {id:"train",pack:"classic",ico:"🚂",cat:"Travel",core:true,name:"Passenger Train",roles:["Mechanic","Border Patrol","Train Attendant","Passenger","Restaurant Chef","Engineer","Stoker","Ticket Inspector","Baggage Handler","Sleeper Car Guest"]},
  {id:"pirateship",pack:"classic",ico:"🏴‍☠️",cat:"Exotic",core:true,name:"Pirate Ship",roles:["Cook","Sailor","Slave","Cannoneer","Bound Prisoner","Cabin Boy","Brave Captain","Quartermaster","Lookout","Navigator"]},
  {id:"polar",pack:"classic",ico:"🧊",cat:"Exotic",core:true,name:"Polar Station",roles:["Medic","Geologist","Expedition Leader","Biologist","Radioman","Hydrologist","Meteorologist","Glaciologist","Mechanic","Snowcat Driver"]},
  {id:"police",pack:"classic",ico:"🚔",cat:"Secure",core:true,name:"Police Station",roles:["Detective","Lawyer","Journalist","Criminalist","Archivist","Patrol Officer","Criminal","Lieutenant","Forensics Tech","Dispatcher"]},
  {id:"restaurant",pack:"classic",ico:"🍽️",cat:"Public",core:true,name:"Restaurant",roles:["Musician","Customer","Bouncer","Hostess","Head Chef","Food Critic","Waiter","Sommelier","Dishwasher","Busboy"]},
  {id:"school",pack:"classic",ico:"🏫",cat:"Public",core:true,name:"School",roles:["Gym Teacher","Student","Principal","Security Guard","Janitor","Lunch Lady","Maintenance Man","Math Teacher","Librarian","Substitute Teacher"]},
  {id:"service",pack:"classic",ico:"⛽",cat:"Work",core:true,name:"Service Station",roles:["Manager","Tire Specialist","Biker","Car Owner","Car Wash Operator","Electrician","Auto Mechanic","Tow Truck Driver","Cashier","Inspector"]},
  {id:"space",pack:"classic",ico:"🚀",cat:"Exotic",core:true,name:"Space Station",roles:["Engineer","Alien","Space Tourist","Pilot","Commander","Scientist","Doctor","Mission Specialist","Botanist","Flight Controller"]},
  {id:"submarine",pack:"classic",ico:"🤿",cat:"Secure",core:true,name:"Submarine",roles:["Cook","Commander","Sonar Technician","Electronics Technician","Sailor","Radioman","Navigator","Torpedo Officer","Chief Engineer","Medic"]},
  {id:"supermarket",pack:"classic",ico:"🛒",cat:"Public",core:true,name:"Supermarket",roles:["Customer","Cashier","Butcher","Janitor","Security Guard","Food Sample Demonstrator","Shelf Stocker","Delivery Driver","Baker","Store Manager"]},
  {id:"university",pack:"classic",ico:"🎓",cat:"Public",core:true,name:"University",roles:["Graduate Student","Professor","Dean","Psychologist","Maintenance Man","Student","Advisor","Campus Security","Lab Assistant","Coach"]},
  {id:"amusement",pack:"classic",ico:"🎢",cat:"Leisure",core:false,name:"Amusement Park",roles:["Ride Operator","Clown","Mechanic","Tourist","Food Vendor","Kid","Security Guard","Photographer","Mascot","Ticket Booth Clerk"]},
  {id:"nightclub",pack:"classic",ico:"🪩",cat:"Leisure",core:false,name:"Night Club",roles:["DJ","Bouncer","Bartender","Dancer","Regular","Model","VIP Guest","Coat Check","Promoter","Photographer"]},
  {id:"zoo",pack:"classic",ico:"🦁",cat:"Leisure",core:false,name:"Zoo",roles:["Zookeeper","Veterinarian","Tour Guide","Visitor","General Manager","Janitor","Food Vendor","Wildlife Photographer","Botanist","Kid"]}
];

var SF_SPYFALL2_LOCATIONS=[
  {id:"sf2_artmuseum",pack:"spyfall2",ico:"🖼️",cat:"Culture",name:"Art Museum",roles:["Art Collector","Art Critic","Art Teacher","Artist","Photographer","Security Guard","Ticket Seller","Tourist","Curator","Painter"]},
  {id:"sf2_candy",pack:"spyfall2",ico:"🍬",cat:"Work",name:"Candy Factory",roles:["Candy Inspector","Candy Maker","Mechanical Engineer","Taster","Packaging Worker","Pastry Chef","Receptionist","Tour Visitor","Supply Manager","Tasting Tour Guide"]},
  {id:"sf2_catshow",pack:"spyfall2",ico:"🐈",cat:"Leisure",name:"Cat Show",roles:["Animal Trainer","Cat Breeder","Cat Groomer","Cat Owner","Crazy Cat Lady","Judge","Security Guard","Veterinarian","Visitor","Announcer"]},
  {id:"sf2_cemetery",pack:"spyfall2",ico:"🪦",cat:"Public",name:"Cemetery",roles:["Ghost / Dead Person","Flower Seller","Grave Digger","Grave Robber","Mourner","Priest","Relative","Security Guard","Gothic Teen","Groundskeeper"]},
  {id:"sf2_coalmine",pack:"spyfall2",ico:"⛏️",cat:"Work",name:"Coal Mine",roles:["Blaster","Coal Miner","Coordinator","Dump Truck Operator","Safety Inspector","Safety Engineer","Solid Waste Engineer","Worker","Geologist","Foreman"]},
  {id:"sf2_construction",pack:"spyfall2",ico:"🏗️",cat:"Work",name:"Construction Site",roles:["Architect","Contractor","Crane Driver","Electrician","Civil Engineer","Free-Roaming Toddler","Safety Officer","Surveyor","Trespasser","Construction Worker"]},
  {id:"sf2_gamingcon",pack:"spyfall2",ico:"🎮",cat:"Leisure",name:"Gaming Convention",roles:["Blogger","Collector","Cosplayer","Exhibitor","Famous Streamer","Gamer","Kid","Board Game Geek","Security Guard","Shopkeeper"]},
  {id:"sf2_gasstation",pack:"spyfall2",ico:"⛽",cat:"Travel",name:"Gas Station",roles:["Car Enthusiast","Car Wash Operator","Cashier","Climate Activist","Customer","Manager","Service Attendant","Truck Driver","Mechanic","Road Tripper"]},
  {id:"sf2_harbor",pack:"spyfall2",ico:"⚓",cat:"Travel",name:"Harbor Docks",roles:["Cargo Inspector","Chief Officer","Exporter","Fisherman","Loader","Pirate","Sailor","Salty Old Captain","Smuggler","Dockworker"]},
  {id:"sf2_jail",pack:"spyfall2",ico:"⛓️",cat:"Secure",name:"Jail",roles:["Dirty Cop","Prison Guard","Innocent Man","Janitor","Lawyer","Maniac","Prisoner","Visiting Mother","Warden","Parole Officer"]},
  {id:"sf2_jazzclub",pack:"spyfall2",ico:"🎷",cat:"Leisure",name:"Jazz Club",roles:["Bartender","Bouncer","Dancer","Drummer","Fan","Jazz Fanatic","Pianist","Saxophonist","Singer","VIP Guest"]},
  {id:"sf2_library",pack:"spyfall2",ico:"📚",cat:"Culture",name:"Library",roles:["Author","Book Fanatic","Head Librarian","Journalist","Know-It-All","Librarian","Loudmouth","Nerd","Old Man","Student"]},
  {id:"sf2_retirement",pack:"spyfall2",ico:"🏡",cat:"Public",name:"Retirement Home",roles:["Blind Person","Cook","Cribbage Player","Nurse","Old Person","Psychologist","Relative","Activities Director","Janitor","Volunteer"]},
  {id:"sf2_rockconcert",pack:"spyfall2",ico:"🎸",cat:"Leisure",name:"Rock Concert",roles:["Bassist","Dancer","Drummer","Fan","Guitarist","Roadie","Security Guard","Singer","Sound Tech","Stage Diver"]},
  {id:"sf2_bus",pack:"spyfall2",ico:"🚌",cat:"Travel",name:"Sightseeing Bus",roles:["Bus Driver","Elderly Tourist","Lost Local","Lone Traveler","Photographer","Pickpocket","Tour Guide","Exhausted Parent","Kid","Souvenir Seller"]},
  {id:"sf2_stadium",pack:"spyfall2",ico:"🏟️",cat:"Leisure",name:"Stadium",roles:["Athlete","Commentator","Food Vendor","Medic","Referee","Security Guard","Spectator","Sprinter","Team Mascot","Coach"]},
  {id:"sf2_subway",pack:"spyfall2",ico:"🚇",cat:"Travel",name:"Subway",roles:["Blind Passenger","Businessman","Cleaning Woman","Pickpocket","Pregnant Woman","Subway Operator","Ticket Inspector","Tourist","Busker","Commuter"]},
  {id:"sf2_un",pack:"spyfall2",ico:"🇺🇳",cat:"Secure",name:"The U.N.",roles:["Diplomat","Interpreter","Journalist","Lobbyist","Secretary-General","Security Guard","Sleepy Delegate","Speaker","Tourist","Peacekeeper"]},
  {id:"sf2_vineyard",pack:"spyfall2",ico:"🍷",cat:"Leisure",name:"Vineyard",roles:["Bartender","Butler","Gourmet","Master Winemaker","Rich Lord","Sommelier","Tour Guide","Vineyard Manager","Grape Picker","Photographer"]},
  {id:"sf2_wedding",pack:"spyfall2",ico:"💒",cat:"Public",name:"Wedding",roles:["Best Man","Bride","Crasher","Flower Girl","Groom","Officiant","Father of the Bride","Wedding Photographer","Relative","DJ"]}
];

var SF_TIMETRAVEL_LOCATIONS=[
  {id:"tt_dinos",pack:"timetravel",ico:"🦖",era:"66M BCE",cat:"Prehistoric",name:"Age of Dinosaurs",roles:["Paleontologist","Time Tourist","T-Rex Spotter","Photographer","Expedition Guide","Big-Game Hunter","Biologist","Lost Caveman","Survivalist","Geologist"]},
  {id:"tt_egypt",pack:"timetravel",ico:"🐪",era:"2500 BCE",cat:"Ancient",name:"Ancient Egypt",roles:["Pharaoh","Pyramid Builder","High Priest","Scribe","Mummy Embalmer","Chariot Driver","Slave","Vizier","Tomb Raider","Royal Architect"]},
  {id:"tt_greece",pack:"timetravel",ico:"🏺",era:"450 BCE",cat:"Ancient",name:"Ancient Greece",roles:["Philosopher","Spartan Warrior","Olympian","Oracle of Delphi","Sculptor","Playwright","Senator","Merchant","Trireme Sailor","Poet"]},
  {id:"tt_rome",pack:"timetravel",ico:"🏛️",era:"100 CE",cat:"Ancient",name:"Ancient Rome",roles:["Emperor","Gladiator","Senator","Centurion","Charioteer","Lion Tamer","Roman Citizen","Playwright","Praetorian Guard","Blacksmith"]},
  {id:"tt_vikings",pack:"timetravel",ico:"🛶",era:"900 CE",cat:"Medieval",name:"Viking Raid",roles:["Jarl","Berserker","Shieldmaiden","Navigator","Blacksmith","Skald Poet","Captive Monk","Raider","Shipbuilder","Lookout"]},
  {id:"tt_castle",pack:"timetravel",ico:"🏰",era:"1200 CE",cat:"Medieval",name:"Medieval Castle",roles:["King","Knight","Court Jester","Blacksmith","Alchemist","Longbow Archer","Princess","Castle Guard","Peasant","Squire"]},
  {id:"tt_renaissance",pack:"timetravel",ico:"🎨",era:"1500 CE",cat:"Renaissance",name:"Renaissance Studio",roles:["Master Painter","Apprentice","Sculptor","Wealthy Patron","Portrait Model","Inventor","Art Critic","Poet","Alchemist","Messenger"]},
  {id:"tt_piratecove",pack:"timetravel",ico:"🏴‍☠️",era:"1700 CE",cat:"Golden Age",name:"Pirate Cove",roles:["Pirate Captain","First Mate","Cartographer","Stowaway","Tavern Keeper","Royal Navy Spy","Treasure Hunter","Cannoneer","Fiddler","Shipwright"]},
  {id:"tt_frenchrev",pack:"timetravel",ico:"🥖",era:"1789",cat:"Revolution",name:"French Revolution",roles:["Revolutionary","Aristocrat","Guillotine Guard","Baker","Soldier","Royalist Spy","Pamphlet Printer","General","Philosopher","Tailor"]},
  {id:"tt_wildwest",pack:"timetravel",ico:"🤠",era:"1875",cat:"Frontier",name:"Wild West Saloon",roles:["Sheriff","Outlaw","Bartender","Saloon Singer","Card Sharp","Gold Prospector","Bounty Hunter","Pianist","Rancher","Undertaker"]},
  {id:"tt_victorian",pack:"timetravel",ico:"🎩",era:"1890",cat:"Industrial",name:"Victorian London",roles:["Detective","Chimney Sweep","Gentleman","Newspaper Boy","Bobby Constable","Factory Owner","Inventor","Cab Driver","Pickpocket","Duchess"]},
  {id:"tt_titanic",pack:"timetravel",ico:"🚢",era:"1912",cat:"Edwardian",name:"Titanic Voyage",roles:["Captain","First-Class Socialite","Crow’s Nest Lookout","Violinist","Coal Stoker","Marconi Operator","Steward","Stowaway","Shipbuilder","Head Chef"]},
  {id:"tt_speakeasy",pack:"timetravel",ico:"🥂",era:"1925",cat:"Prohibition",name:"Roaring 20s Speakeasy",roles:["Flapper","Bootlegger","Jazz Singer","Mob Boss","Undercover Fed","Bartender","Doorman","Pianist","High Roller","Reporter"]},
  {id:"tt_ww2",pack:"timetravel",ico:"📻",era:"1944",cat:"Wartime",name:"WWII Command Bunker",roles:["General","Codebreaker","Radio Operator","Field Medic","Double Agent","Fighter Pilot","Mechanic","Infantry Soldier","War Correspondent","Quartermaster"]},
  {id:"tt_diner50s",pack:"timetravel",ico:"🍔",era:"1955",cat:"Mid-Century",name:"1950s Diner",roles:["Roller Waitress","Greaser","Jukebox Fan","Short-Order Cook","Milkshake Kid","Rock & Roll Star","Town Sheriff","Movie Star","Mechanic","Diner Owner"]},
  {id:"tt_woodstock",pack:"timetravel",ico:"☮️",era:"1969",cat:"Counterculture",name:"Woodstock Festival",roles:["Rock Guitarist","Hippie","Sound Engineer","Photographer","Concertgoer","Festival Organizer","Folk Singer","Roadie","Peace Security","Food Vendor"]},
  {id:"tt_moon",pack:"timetravel",ico:"🌕",era:"1969",cat:"Space Age",name:"Apollo Moon Landing",roles:["Mission Commander","Lunar Pilot","Flight Director","Camera Operator","NASA Scientist","Rocket Engineer","TV News Anchor","Suit Technician","Astronaut","Alien Observer"]},
  {id:"tt_arcade80s",pack:"timetravel",ico:"🕹️",era:"1985",cat:"Retro",name:"1980s Arcade",roles:["High-Score Champ","Arcade Manager","Token Clerk","Skater","Cabinet Tech","Breakdancer","Rival Gamer","Boombox DJ","Kid","Pizza Delivery"]},
  {id:"tt_cyberpunk",pack:"timetravel",ico:"🤖",era:"2099 CE",cat:"Future",name:"Cyberpunk Megacity",roles:["Netrunner Hacker","Cyborg","Bounty Hunter","Mega-Corp CEO","Rogue Android","Street Samurai","Neon Noodle Vendor","Drone Pilot","Blade Detective","Rebel"]},
  {id:"tt_galactic",pack:"timetravel",ico:"🌌",era:"3000 CE",cat:"Far Future",name:"Galactic Empire",roles:["Starship Captain","Space Diplomat","Hologram Guide","Smuggler","Droid Mechanic","Galactic Emperor","Bounty Hunter","Hyper-Navigator","Alien Envoy","Rebel Pilot"]}
];

var SF_DC_LOCATIONS=[
  {id:"dc_batcave",pack:"dc",ico:"🦇",cat:"Gotham",name:"Batcave",roles:["Batman","Alfred Pennyworth","Robin","Nightwing","Batgirl","Red Hood","Ace the Bat-Hound","Oracle","Lucius Fox","Spoiler"]},
  {id:"dc_arkham",pack:"dc",ico:"🏚️",cat:"Gotham",name:"Arkham Asylum",roles:["Batman","Dr. Hugo Strange","Scarecrow","Two-Face","Penguin","Riddler","Killer Croc","Poison Ivy","Dr. Jeremiah Arkham","Asylum Guard"]},
  {id:"dc_dailyplanet",pack:"dc",ico:"📰",cat:"Metropolis",name:"Daily Planet",roles:["Clark Kent","Lois Lane","Jimmy Olsen","Perry White","Cat Grant","Ron Troupe","Steve Lombard","Supergirl","Lex Luthor","Copy Intern"]},
  {id:"dc_fortress",pack:"dc",ico:"❄️",cat:"Arctic",name:"Fortress of Solitude",roles:["Superman","Supergirl","Krypto","Jor-El Hologram","Kelex Robot","Lois Lane","Brainiac","Superboy","Martian Manhunter","Steel"]},
  {id:"dc_themyscira",pack:"dc",ico:"🛡️",cat:"Mystic",name:"Themyscira",roles:["Wonder Woman","Queen Hippolyta","Steve Trevor","Donna Troy","Nubia","Antiope","Cheetah","Ares","Amazon Guard","Oracle"]},
  {id:"dc_halljustice",pack:"dc",ico:"⚖️",cat:"HQ",name:"Hall of Justice",roles:["Superman","Batman","Wonder Woman","The Flash","Green Lantern","Aquaman","Cyborg","Martian Manhunter","Green Arrow","Hawkgirl"]},
  {id:"dc_watchtower",pack:"dc",ico:"🛰️",cat:"Orbit",name:"JL Watchtower",roles:["Batman","Superman","Wonder Woman","Cyborg","Martian Manhunter","Green Lantern","The Flash","Shazam","Zatanna","Mister Terrific"]},
  {id:"dc_atlantis",pack:"dc",ico:"🔱",cat:"Ocean",name:"Atlantis",roles:["Aquaman","Mera","Ocean Master","Black Manta","Vulko","King Atlan","Tempest","Atlantean Guard","Dolphin","Trench Scout"]},
  {id:"dc_starlabs",pack:"dc",ico:"⚡",cat:"Central City",name:"S.T.A.R. Labs",roles:["The Flash","Cyborg","Dr. Silas Stone","Caitlin Snow","Cisco Ramon","Harrison Wells","Firestorm","The Atom","Vibe","Lab Tech"]},
  {id:"dc_oa",pack:"dc",ico:"💍",cat:"Cosmic",name:"Planet Oa",roles:["Hal Jordan","John Stewart","Guy Gardner","Kyle Rayner","Kilowog","Jessica Cruz","Guardian of the Universe","Sinestro","Saint Walker","Salaak"]},
  {id:"dc_waynemanor",pack:"dc",ico:"🏰",cat:"Gotham",name:"Wayne Manor",roles:["Bruce Wayne","Alfred Pennyworth","Dick Grayson","Damian Wayne","Selina Kyle","Barbara Gordon","Tim Drake","Gala Guest","Butler","Society Reporter"]},
  {id:"dc_gcpd",pack:"dc",ico:"🚨",cat:"Gotham",name:"GCPD Headquarters",roles:["Commissioner Gordon","Harvey Bullock","Renee Montoya","Batman","Batgirl","Crispus Allen","Forensics Tech","Patrol Officer","Defense Lawyer","Key Witness"]},
  {id:"dc_lexcorp",pack:"dc",ico:"🏢",cat:"Metropolis",name:"LexCorp Tower",roles:["Lex Luthor","Mercy Graves","Superman","Lois Lane","Otis","Lead Scientist","Bodyguard","Board Member","Metallo","Corporate Exec"]},
  {id:"dc_bellereve",pack:"dc",ico:"💣",cat:"Secure",name:"Belle Reve Prison",roles:["Amanda Waller","Deadshot","Captain Boomerang","King Shark","Rick Flag","Enchantress","Katana","Peacemaker","Killer Frost","Prison Guard"]},
  {id:"dc_titanstower",pack:"dc",ico:"🗼",cat:"Jump City",name:"Titans Tower",roles:["Nightwing","Starfire","Raven","Beast Boy","Cyborg","Donna Troy","Kid Flash","Superboy","Blue Beetle","Terra"]},
  {id:"dc_flashmuseum",pack:"dc",ico:"⚡",cat:"Central City",name:"Flash Museum",roles:["The Flash","Iris West","Kid Flash","Captain Cold","Heat Wave","Mirror Master","Gorilla Grodd","Tour Guide","Security Guard","Superfan"]},
  {id:"dc_iceberg",pack:"dc",ico:"🐧",cat:"Gotham",name:"Iceberg Lounge",roles:["Penguin","Catwoman","Two-Face","Riddler","Batman","Black Mask","Bartender","Bouncer","Mob VIP","Jazz Singer"]},
  {id:"dc_apokolips",pack:"dc",ico:"🔥",cat:"Cosmic",name:"Apokolips",roles:["Darkseid","Steppenwolf","Granny Goodness","Desaad","Kalibak","Mister Miracle","Big Barda","Orion","Parademon","Female Fury"]},
  {id:"dc_smallville",pack:"dc",ico:"🌾",cat:"Kansas",name:"Smallville Farm",roles:["Clark Kent","Martha Kent","Jonathan Kent","Lana Lang","Pete Ross","Lois Lane","Superboy","Krypto","Lex Luthor","Neighbor"]},
  {id:"dc_hallofdoom",pack:"dc",ico:"💀",cat:"Swamp",name:"Hall of Doom",roles:["Lex Luthor","Sinestro","Black Manta","Cheetah","Gorilla Grodd","Brainiac","Captain Cold","Riddler","Bizarro","Solomon Grundy"]}
];

var SF_PACKS=[
  {
    id:"classic",name:"Spyfall Classic",shortName:"Classic",tag:"CL",ico:"🕵️‍♂️",badge:"30 PLACES",
    ac:"#4ade80",bg:"#133834",gl:"rgba(74,222,128,.28)",theme:"th-classic",
    desc:"All 27 original locations + 3 bonus places (Amusement Park, Night Club, Zoo).",
    available:true,spyLabel:"Spy",spy2Label:"Spy",localLabel:"Agent",roleNoun:"Role",
    locations:SF_CLASSIC_LOCATIONS
  },
  {
    id:"spyfall2",name:"Spyfall 2",shortName:"Spyfall 2",tag:"SF2",ico:"🌆",badge:"20 PLACES · 12P",
    ac:"#38bdf8",bg:"#0c3452",gl:"rgba(56,189,248,.3)",theme:"th-sf2",
    desc:"All 20 Spyfall 2 venues (Coal Mine, Cat Show, Jail, The U.N., Wedding…) built for up to 12P & 2 Spies!",
    available:true,spyLabel:"Spy",spy2Label:"Spy",localLabel:"Agent",roleNoun:"Role",
    locations:SF_SPYFALL2_LOCATIONS
  },
  {
    id:"timetravel",name:"Time Travel",shortName:"Time Travel",tag:"TT",ico:"⏳",badge:"20 ERAS",
    ac:"#fbbf24",bg:"#45260b",gl:"rgba(251,191,36,.3)",theme:"th-timetravel",
    desc:"20 historical eras from Dinosaurs & Ancient Egypt to Titanic, 1980s Arcade & 3000 CE!",
    available:true,spyLabel:"Time Spy",spy2Label:"Time Spy",localLabel:"Time Traveler",roleNoun:"Role",
    locations:SF_TIMETRAVEL_LOCATIONS
  },
  {
    id:"dc",name:"DC Spyfall",shortName:"DC Spyfall",tag:"DC",ico:"🦇",badge:"20 DC PLACES",
    ac:"#c084fc",bg:"#3b135c",gl:"rgba(192,132,252,.32)",theme:"th-dc",
    desc:"20 iconic DC locations (Batcave, Arkham, Watchtower…) — The Joker & Harley Quinn vs DC Heroes!",
    available:true,spyLabel:"The Joker",spy2Label:"Harley Quinn",localLabel:"DC Hero",roleNoun:"Hero Identity",
    locations:SF_DC_LOCATIONS
  }
];
var SF_PACKS_MAP=Object.fromEntries(SF_PACKS.map(p=>[p.id,p]));
var SF_ALL_BUILTIN_LOCS=[...SF_CLASSIC_LOCATIONS,...SF_SPYFALL2_LOCATIONS,...SF_TIMETRAVEL_LOCATIONS,...SF_DC_LOCATIONS];

var SF_PROMPTS_BY_PACK={
  classic:[
    "What are you wearing here today?",
    "How did you get here?",
    "Is it noisy or quiet right now?",
    "Would you bring a 6-year-old child here?",
    "How much money do people spend here?",
    "What does it smell like right now?",
    "Are you here for work or for fun?",
    "Could you get kicked out of here easily?"
  ],
  spyfall2:[
    "Do you need a ticket or badge to get inside?",
    "Are there animals or heavy machinery nearby?",
    "Would people dress formally or casually here?",
    "What’s the loudest sound you can hear?",
    "Is this somewhere you’d visit on a weekend?",
    "Are people sitting down or standing up right now?"
  ],
  timetravel:[
    "Does electricity or Wi-Fi exist where we are?",
    "What kind of transportation brought you here?",
    "Could you buy a smartphone in this era?",
    "What are people wearing in this time period?",
    "Are we indoors, outdoors, or at sea?",
    "Would modern slang confuse everyone around you?"
  ],
  dc:[
    "Would Batman or Superman show up here?",
    "Do you need superpowers to survive here?",
    "Is this place actually on planet Earth?",
    "Are we more likely to meet heroes or villains here?",
    "Is this a secret hideout or open to the public?",
    "What kind of security system guards this place?"
  ],
  mix:[
    "Is there electricity or advanced tech where we are?",
    "Would a regular civilian feel safe walking in here?",
    "Are we indoors, outdoors, or off-world?",
    "What are you wearing right now?",
    "Could you take a selfie and post it online from here?",
    "Are there dangerous people or creatures nearby?",
    "Did you travel here by car, ship, foot, or something wilder?",
    "Would a kid enjoy visiting this place?"
  ]
};

var sfScreen="",sfErr="",sfHowOpen=false,sfTacOpen=false,sfCustomOpen=false;
var sfTab="locs";
var sfPackIds=["classic"];
var sfOrig27Only=false;
var sfMixBoardSize=24;
var sfDuration=480,sfRounds=5,sfShowRoles=true,sfSpyCount=1,sfSpyCoop=false;
var sfCustomLocs=[];
var sfDraftLocName="",sfDraftLocRoles="";
var sfLocMarks={},sfPlayerNotes={},sfHoldPeek=false;
var sfFilterPack="all",sfSearchTxt="";

var sfOffNames=["Agent 1","Agent 2","Agent 3","Agent 4"];
var sfOff=null,sfOffClockIv=null,sfOffGuessPick="",sfOffAccTarget="",sfOffFinalPick="";

var sfRoom="",sfHost=false,sfOnMeta={},sfOnPlayers={},sfOnState={},sfOnRole=null,sfUn=[],sfRoundUn=[];
var sfOnJoinCode="",sfOnBusy=false,sfOnClockIv=null;
var sfOnVotes={},sfOnReadyMap={},sfOnMyVote="",sfOnGuessPick="",sfOnFinalPick="",sfOnRoundSub=0;
var sfHostSecret=null,sfOnAutoLock="";

function sfR(p){return ref(db,"rooms/"+sfRoom+"/"+p)}
function sfNormPacks(pids){
  const arr=Array.isArray(pids)?pids.filter(id=>SF_PACKS_MAP[id]):[];
  return arr.length?Array.from(new Set(arr)):["classic"];
}
function sfIsMixed(pids){return sfNormPacks(pids).length>1}
function sfDescribeMode(pids,orig27){
  const arr=sfNormPacks(pids);
  if(arr.length===1){
    if(arr[0]==="classic"&&orig27)return "Classic (Original 27)";
    return SF_PACKS_MAP[arr[0]].name;
  }
  if(arr.length===SF_PACKS.length)return "🌀 All 4 Editions Mix";
  return "🌀 Mix: "+arr.map(id=>SF_PACKS_MAP[id].shortName).join(" + ");
}
function sfArenaTheme(pids){
  const arr=sfNormPacks(pids);
  return arr.length>1?"th-mix":(SF_PACKS_MAP[arr[0]]?.theme||"th-classic");
}
function sfGetFullPool(pids,customs,orig27){
  const arr=sfNormPacks(pids);
  const out=[];
  arr.forEach(pid=>{
    let locs=SF_PACKS_MAP[pid]?.locations||[];
    if(pid==="classic"&&orig27)locs=locs.filter(l=>l.core);
    out.push(...locs);
  });
  const ex=(Array.isArray(customs)?customs:[]).filter(c=>c&&c.name).map(c=>({...c,pack:"custom"}));
  return [...out,...ex];
}
function sfLookupLoc(locId,customs){
  const ex=(Array.isArray(customs)?customs:[]).find(c=>c&&c.id===locId);
  if(ex)return {...ex,pack:"custom"};
  return SF_ALL_BUILTIN_LOCS.find(l=>l.id===locId)||SF_CLASSIC_LOCATIONS[0];
}
function sfShuf(arr){return CHIF.utils.shuffle(arr);}
function sfFmtClock(ms){
  const s=Math.max(0,Math.ceil(ms/1000));
  return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
}
function sfBuildRoundBoard(pids,customs,orig27,boardSize,secretLoc,usedIds){
  const full=sfGetFullPool(pids,customs,orig27);
  const usedSet=new Set(Array.isArray(usedIds)?usedIds:[]);
  const want=(+boardSize||0);
  if(!sfIsMixed(pids)||want<=0||full.length<=want){
    return full.map(l=>l.id);
  }
  const activePacks=sfNormPacks(pids);
  const chosen=[secretLoc];
  const chosenIds=new Set([secretLoc.id]);
  const perPack=Math.floor(want/activePacks.length);
  activePacks.forEach(pid=>{
    const fromPack=sfShuf(full.filter(l=>l.pack===pid&&!chosenIds.has(l.id)));
    const fresh=fromPack.filter(l=>!usedSet.has(l.id));
    const rest=fromPack.filter(l=>usedSet.has(l.id));
    const ordered=[...fresh,...rest];
    const alreadyInPack=chosen.filter(l=>l.pack===pid).length;
    const need=Math.max(0,perPack-alreadyInPack);
    ordered.slice(0,need).forEach(l=>{chosen.push(l);chosenIds.add(l.id)});
  });
  if(chosen.length<want){
    const rem=sfShuf(full.filter(l=>!chosenIds.has(l.id)));
    const fresh=rem.filter(l=>!usedSet.has(l.id));
    const rest=rem.filter(l=>usedSet.has(l.id));
    [...fresh,...rest].slice(0,want-chosen.length).forEach(l=>{chosen.push(l);chosenIds.add(l.id)});
  }
  return chosen.sort((a,b)=>a.name.localeCompare(b.name)).map(l=>l.id);
}
function sfGetBoardLocs(boardIds,pids,customs,orig27){
  if(Array.isArray(boardIds)&&boardIds.length){
    return boardIds.map(id=>sfLookupLoc(id,customs));
  }
  return sfGetFullPool(pids,customs,orig27);
}
function sfSpyTitleFor(pids,spyIndex){
  const arr=sfNormPacks(pids);
  if(arr.length>1)return {title:"MULTIVERSE SPY",ico:"🌀",stamp:"TOP SECRET · MULTIVERSE SPY",isJoker:false};
  const pk=SF_PACKS_MAP[arr[0]]||SF_PACKS[0];
  if(pk.id==="dc"){
    return spyIndex===1
      ?{title:"HARLEY QUINN",ico:"♦️",stamp:"GOTHAM ROGUE · PARTNER",isJoker:true}
      :{title:"THE JOKER",ico:"🃏",stamp:"AGENT OF CHAOS · SPY",isJoker:true};
  }
  if(pk.id==="timetravel")return {title:"TIME SPY",ico:"⏳",stamp:"CHRONO-AGENT · SPY",isJoker:false};
  return {title:"THE SPY",ico:"🕵️",stamp:"TOP SECRET · SPY",isJoker:false};
}

function sfHomeCard(){
  if(!app.querySelector(".home-hero")||app.querySelector("[data-sfhome]"))return;
  const grid=app.querySelector(".game-grid");if(!grid)return;
  const b=document.createElement("button");
  b.type="button";
  b.className="card game-tile sf-tile";
  b.dataset.sfhome="1";
  b.innerHTML='<span class="tile-icon">🕵️‍♂️</span><span class="tile-copy"><b>Spyfall</b><small>Classic, Spyfall 2, Time Travel &amp; DC Spyfall — 90 official locations, 2-Spy mode &amp; seamless Multiverse Mix!</small></span><span class="tile-tag">4 EDITIONS · 90 LOCATIONS · MIX</span><span class="tile-arrow">↗</span>';
  grid.prepend(b);
}
/* Phase 5: Classic Grid sfHomeCard observer removed */

function sfStopClocks(){
  if(sfOffClockIv){clearInterval(sfOffClockIv);sfOffClockIv=null}
  if(sfOnClockIv){clearInterval(sfOnClockIv);sfOnClockIv=null}
}
function sfClearRoundSubs(){
  sfRoundUn.forEach(f=>{try{f&&f()}catch(_){}});
  sfRoundUn=[];
}
function sfStopOnline(){
  sfStopClocks();
  sfClearRoundSubs();
  try{tvPartyClearClasses()}catch(_){}
  sfUn.forEach(f=>{try{f&&f()}catch(_){}});
  sfUn=[];
  sfRoom="";sfHost=false;sfOnMeta={};sfOnPlayers={};sfOnState={};sfOnRole=null;
  sfOnVotes={};sfOnReadyMap={};sfOnMyVote="";sfOnGuessPick="";sfOnFinalPick="";
  sfOnRoundSub=0;sfHostSecret=null;sfOnAutoLock="";
}
function sfOpenGame(){
  sfStopOnline();
  sfOff=null;sfErr="";sfHowOpen=false;sfTacOpen=false;sfCustomOpen=false;
  sfLocMarks={};sfPlayerNotes={};sfHoldPeek=false;sfTab="locs";
  sfFilterPack="all";sfSearchTxt="";
  sfScreen="hub";
  window.CHIF_SFX?.play("modal");
  sfRender();
}
function sfClose(){
  sfStopOnline();
  sfOff=null;sfScreen="";sfErr="";sfHowOpen=false;sfTacOpen=false;
  clearSession();stopPresence();
  CHIF.nav.goHome();
}

function sfMount(body,extraModal=""){
  const isTvNow=Boolean(sfRoom&&(sfScreen==="on-lobby"||sfScreen==="on-play")&&sfIsTvScreen());
  const isCtrlNow=Boolean(sfRoom&&sfScreen==="on-play"&&sfIsTvOnlyCtrl());
  tvPartyApplyClasses(isTvNow,isCtrlNow);
  const key="sf:"+sfScreen+(sfRoom?(":"+(sfOnState.phase||"")+":"+(sfOnState.round||0)):(sfOff?(":"+sfOff.phase+":"+sfOff.round):""));
  renderToApp(key,
    '<div class="row b-page-head">'
      +'<button class="ib" data-sf="back" aria-label="Back">‹</button>'
      +'<h2>🕵️‍♂️ Spyfall</h2>'
      +'<button class="chip" data-sf="how-open">📖 Rules</button>'
      +'<button class="chip" data-sf="home">⌂ Menu</button>'
    +'</div>'
    +'<main class="b-flow">'+body+'</main>'
    +(sfHowOpen?sfHowModalHtml():"")
    +(sfCustomOpen?sfCustomModalHtml():"")
    +(sfTacOpen?sfTacModalHtml():"")
    +extraModal
    +(sfErr?'<div class="idg-error">'+bgEsc(sfErr)+'</div>':'')
    +'<p class="idg-small" style="text-align:center;margin-top:12px">CHIFCHAF <b style="color:#4ade80">v238</b> · '+BUILD+'</p>'
  );
}

function sfHowModalHtml(){
  if(typeof H.chifLang!=="undefined"&&H.chifLang==="fa"){
    return '<div class="idg-modal" data-sf="how-close" data-i18n-skip="1"><div class="idg-modal-box">'
      +'<div class="row"><h2>🕵️‍♂️ راهنمای بازی جاسوس‌یابی</h2><span style="flex:1"></span><button type="button" class="chip" data-sf="how-close">بستن</button></div>'
      +'<div class="dx-rules-grid">'
      +'<div class="dx-rule-step"><div class="dx-rule-num">۱</div><div><b>مکان مخفی و نقش‌ها</b><div class="idg-small">همه شهروندها یک مکان مخفی مشترک دارند و هرکس نقش مخصوص خودش را می‌گیرد. فقط <b>جاسوس</b> مکان را نمی‌داند و باید با دقت به سؤال‌ها گوش دهد، بلوف بزند و مکان را حدس بزند!</div></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">۲</div><div><b>۴ نسخه کامل (۹۰ مکان متنوع)</b><div class="idg-small">🕵️ <b>کلاسیک</b> (۳۰ مکان) · 🌆 <b>جاسوس‌یابی ۲</b> (۲۰ مکان، تا ۱۲ نفر و ۲ جاسوس) · ⏳ <b>سفر در زمان</b> (۲۰ دوره تاریخی) · 🦇 <b>دنیای دی‌سی</b> (۲۰ مکان معروف با جوکر و قهرمان‌ها).</div></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">۳</div><div><b>قوانین حالت ترکیبی (چند نسخه با هم)</b><div class="idg-small">• <b>جدول متعادل (۲۴ یا ۳۰ مکان):</b> چند نسخه را با هم قاطی کن تا هر دور یک جدول منصفانه ساخته شود.<br>• <b>همه مکان‌ها (۵۰ تا ۹۰):</b> کل مکان‌ها با هم روی صفحه می‌آیند و می‌توانی با دکمه فیلتر هر نسخه را یکجا خط بزنی!<br>• <b>سؤال هوشمندانه بپرس:</b> به جای اینکه بپرسی «کارتش مال دی‌سی هست؟»، بپرس «اینجا برق و اینترنت هست؟» یا «هوا گرمه؟»</div></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">۴</div><div><b>۳ راه پایان هر دور</b><div class="idg-small">• <b>معرفی مظنون (۱ بار برای هر نفر):</b> زمان متوقف می‌شود و همه رأی می‌دهند.<br>• <b>حدسِ جاسوس:</b> جاسوس می‌تواند از <b>🔐 کیف ابزار</b> خودش را لو بدهد و مکان را حدس بزند.<br>• <b>پایان زمان:</b> اگر وقت تمام شد، رأی‌گیری نهایی انجام می‌شود.</div></div></div>'
      +'</div>'
      +'<div class="dx-score-table">'
      +'<b style="color:#fde047">امتیازدهی رسمی بازی:</b>'
      +'<div>• <b>جاسوس مکان را درست حدس بزند:</b> <b style="color:#ef4444">+۴ امتیاز</b> (+۵ در حالت ترکیبی کامل)</div>'
      +'<div>• <b>شهروند بی‌گناه اشتباهی حذف شود:</b> جاسوس <b style="color:#ef4444">+۴ امتیاز</b> می‌گیرد</div>'
      +'<div>• <b>وقت تمام شود و کسی حذف نشود:</b> جاسوس <b style="color:#f59e0b">+۲ امتیاز</b> می‌گیرد</div>'
      +'<div>• <b>جاسوس لو برود یا اشتباه حدس بزند:</b> هر شهروند <b style="color:#4ade80">+۱ امتیاز</b> (+۱ امتیاز ویژه برای اولین کسی که جاسوس را معرفی کرد!)</div>'
      +'</div>'
      +'<button type="button" class="sf-btn-gold" style="margin-top:12px" data-sf="how-close">متوجه شدم، بزن بریم!</button>'
      +'</div></div>';
  }
  return '<div class="idg-modal" data-sf="how-close"><div class="idg-modal-box">'
    +'<div class="row"><h2>🕵️‍♂️ Spyfall Field Manual</h2><span style="flex:1"></span><button type="button" class="chip" data-sf="how-close">Close</button></div>'
    +'<div class="dx-rules-grid">'
      +'<div class="dx-rule-step"><div class="dx-rule-num">1</div><div><b>Secret Location &amp; Roles</b><div class="idg-small">All Locals share 1 secret location &amp; receive unique cover roles (or DC Hero identities!). The Spy gets NO location and must listen, bluff &amp; deduce where everyone is.</div></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">2</div><div><b>4 Official Editions Included (90 Places)</b><div class="idg-small"><b>🕵️ Classic (30)</b> · <b>🌆 Spyfall 2 (20, up to 12P &amp; 2 Spies)</b> · <b>⏳ Time Travel (20 Historical Eras w/ Year Stamps)</b> · <b>🦇 DC Spyfall (20 DC Locations — The Joker &amp; Harley Quinn vs DC Heroes!)</b>.</div></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">3</div><div><b>🌀 Multiverse Mix Mode Rules</b><div class="idg-small">'
        +'• <b>Balanced Curated Board (24 or 30):</b> Mix any 2–4 editions seamlessly! Every round builds an evenly proportioned Reference Board across your chosen editions so the Spy always faces a fair, sharp deduction.<br>'
        +'• <b>Full Hardcore Pool (50–90):</b> Play with every location at once — use Edition Filter Pills &amp; 1-tap <b>✕ Cross Edition</b> to eliminate whole universes!<br>'
        +'• <b>Anti-Tell Neutral Spy:</b> In Mixed Mode, the Spy is always labeled <b>🌀 Multiverse Spy</b> so they never get a free clue about which edition was drawn.<br>'
        +'• <b>No Meta-Questions:</b> Don’t ask <i>“Is this a DC card?”</i> — ask in-universe questions like <i>“Do superheroes live here?”</i> or <i>“Is there Wi-Fi?”</i>!'
      +'</div></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">4</div><div><b>3 Ways a Round Ends</b><div class="idg-small"><b>• Accuse (1× per player):</b> Pauses the clock for a unanimous trial (Spies can’t guess during a trial).<br><b>• Spy Guess:</b> Open <b>🔐 Field Kit</b> to reveal &amp; guess the location.<br><b>• Time Up:</b> Final vote to expose a Spy.</div></div></div>'
    +'</div>'
    +'<div class="dx-score-table">'
      +'<b style="color:#fde047">Official Scoring (All Editions + Mix):</b>'
      +'<div>• <b>Spy guesses the right location:</b> <b style="color:#ef4444">+4 pts</b> (<b>+5 pts</b> in Full Hardcore 40+ Mix!)</div>'
      +'<div>• <b>Innocent player convicted:</b> Every Spy <b style="color:#ef4444">+4 pts</b></div>'
      +'<div>• <b>Time up &amp; vote ties / no conviction:</b> Every Spy <b style="color:#f59e0b">+2 pts</b></div>'
      +'<div>• <b>Spy caught or guesses wrong:</b> Every Local <b style="color:#4ade80">+1 pt</b> (+1 bonus to first accuser of a Spy!)</div>'
      +'<div>• <b>2-Spy Official Rule (Spyfall 2):</b> Spies don’t know each other unless <b>🤝 Partner Intel</b> is turned ON (auto-ON for pure DC Joker &amp; Harley!).</div>'
    +'</div>'
    +'<button type="button" class="sf-btn-gold" style="margin-top:12px" data-sf="how-close">Understood, Agent</button>'
  +'</div></div>';
}

function sfCustomModalHtml(){
  return '<div class="idg-modal" data-sf="custom-close"><div class="idg-modal-box">'
    +'<div class="row"><h2>✍️ Custom Locations</h2><span style="flex:1"></span><button type="button" class="chip" data-sf="custom-close">Done</button></div>'
    +'<p class="idg-small" style="margin:6px 0 10px">Add your own inside-joke venues &amp; comma-separated roles — they mix seamlessly into any edition!</p>'
    +'<input id="sf-cloc-name" value="'+bgEsc(sfDraftLocName)+'" placeholder="Location name (e.g. Wetherspoons)" maxlength="30" style="width:100%;margin-bottom:7px">'
    +'<input id="sf-cloc-roles" value="'+bgEsc(sfDraftLocRoles)+'" placeholder="Roles comma-separated (e.g. Bartender, Regular, Bouncer, Chef…)" maxlength="220" style="width:100%;margin-bottom:8px">'
    +'<button type="button" class="sf-btn-gold" data-sf="custom-add">+ Add Custom Location</button>'
    +'<div style="max-height:210px;overflow-y:auto;margin-top:10px">'
      +(sfCustomLocs.length?sfCustomLocs.map((c,i)=>'<div class="sc-custom-item"><span>'+c.ico+' <b>'+bgEsc(c.name)+'</b><div class="sc-custom-by">'+bgEsc(c.roles.slice(0,5).join(" · "))+'</div></span><button type="button" class="chip" style="padding:4px 9px;font-size:12px" data-sf="custom-del" data-i="'+i+'">✕</button></div>').join(""):
      '<p class="idg-small" style="text-align:center">No custom locations added yet.</p>')
    +'</div>'
  +'</div></div>';
}

function sfTacModalHtml(){
  const isOnline=(sfScreen==="on-play");
  const isSpy=isOnline?Boolean(sfOnRole?.isSpy):false;
  const pids=isOnline?sfNormPacks(sfOnState.packIds||[sfOnState.packId||"classic"]):(sfOff?sfNormPacks(sfOff.packIds):sfPackIds);
  const pKey=pids.length>1?"mix":pids[0];
  const prompts=sfShuf(SF_PROMPTS_BY_PACK[pKey]||SF_PROMPTS_BY_PACK.classic).slice(0,5);
  const spyInfo=sfSpyTitleFor(pids,sfOnRole?.spyIdx||0);
  const boardLen=isOnline?(sfOnState.boardIds?.length||sfGetFullPool(pids,sfOnState.customLocs,sfOnState.orig27Only).length):0;
  const guessPts=(sfIsMixed(pids)&&boardLen>=40)?5:4;
  return '<div class="idg-modal" data-sf="tac-close"><div class="idg-modal-box">'
    +'<div class="row"><h2>🔐 Field Kit</h2><span style="flex:1"></span><button type="button" class="chip" data-sf="tac-close">Close</button></div>'
    +(isOnline&&isSpy&&sfOnState.phase==="playing"?(
      '<div style="padding:12px;border-radius:16px;background:linear-gradient(145deg,#5c1020,#1c0a12);border:2px solid #ef4444;margin:8px 0 12px;text-align:center">'
        +'<div class="sf-stamp-red" style="margin-bottom:6px">'+spyInfo.ico+' '+spyInfo.title+' OPERATION</div>'
        +'<div style="font-size:15px;font-weight:900;color:#fff;margin-bottom:4px">Think you know the location?</div>'
        +'<p class="idg-small" style="margin:0 0 10px">Stop the clock, reveal yourself &amp; pick the location to win <b>+'+guessPts+' points</b> immediately! (Wrong guess = Locals win.)</p>'
        +'<button type="button" class="sf-btn-red" data-sf="on-spy-reveal">🚨 Reveal &amp; Guess Location</button>'
      +'</div>'
    ):'')
    +'<div class="sec" style="margin:6px 0"><h3><span>💡 Smart Question Ideas</span><span>'+bgEsc(sfDescribeMode(pids))+'</span></h3>'
      +prompts.map(q=>'<div style="padding:7px 9px;border-radius:10px;background:#141b30;border:1px solid #2b3859;margin:5px 0;font-size:13px;color:#e2e8f0">“'+bgEsc(q)+'”</div>').join("")
    +'</div>'
    +'<div class="idg-small" style="margin-top:8px;text-align:center">Everyone sees this exact same <b>Field Kit</b> button so nobody can tell who the Spy is!</div>'
  +'</div></div>';
}

function sfPackShelfHtml(selectedIds,canChange,actToggle,actPreset,actMixSize,mixSize,orig27,actOrig27){
  const sel=sfNormPacks(selectedIds);
  const all4=(sel.length===SF_PACKS.length);
  const isMix=(sel.length>1);
  const fullCnt=sfGetFullPool(sel,sfCustomLocs,orig27).length;
  return (canChange?(
    '<div class="sf-preset-bar">'
      +'<button type="button" class="sf-preset-btn mix-all '+(all4?'on':'')+'" data-sf="'+actPreset+'" data-v="all4">🌀 Mix All 4 (90)</button>'
      +'<button type="button" class="sf-preset-btn '+(sel.length===1&&sel[0]==="classic"&&!orig27?'on':'')+'" data-sf="'+actPreset+'" data-v="classic">🕵️ Classic</button>'
      +'<button type="button" class="sf-preset-btn '+(sel.length===1&&sel[0]==="spyfall2"?'on':'')+'" data-sf="'+actPreset+'" data-v="spyfall2">🌆 SF2</button>'
      +'<button type="button" class="sf-preset-btn '+(sel.length===1&&sel[0]==="timetravel"?'on':'')+'" data-sf="'+actPreset+'" data-v="timetravel">⏳ Time</button>'
      +'<button type="button" class="sf-preset-btn '+(sel.length===1&&sel[0]==="dc"?'on':'')+'" data-sf="'+actPreset+'" data-v="dc">🦇 DC</button>'
    +'</div>'
  ):'')
  +'<div class="sf-pack-shelf">'
    +SF_PACKS.map(p=>{
      const on=sel.includes(p.id);
      const dis=!canChange;
      return '<button type="button" class="sf-pack-card '+(on?'on':'')+'" style="--pk-ac:'+p.ac+';--pk-bg:'+p.bg+';--pk-gl:'+p.gl+'" '+(dis?'disabled':'data-sf="'+actToggle+'" data-v="'+p.id+'"')+'>'
        +'<div class="sf-pack-top"><span class="sf-pack-ico">'+p.ico+'</span><span class="sf-pack-pill">'+(on?'✓ ACTIVE':p.badge)+'</span></div>'
        +'<b>'+bgEsc(p.name)+'</b>'
        +'<small>'+bgEsc(p.desc)+'</small>'
      +'</button>';
    }).join("")
  +'</div>'
  +(canChange&&sel.length===1&&sel[0]==="classic"?(
    '<div class="chips" style="margin-top:8px"><button type="button" class="chip '+(orig27?'on':'')+'" style="padding:5px 11px;font-size:12px" data-sf="'+actOrig27+'">📁 Strict Original 27 Deck: '+(orig27?'ON (27)':'OFF (30)')+'</button></div>'
  ):'')
  +(isMix?(
    '<div class="sf-mix-banner">'
      +'<div class="sf-mix-banner-top"><b>🌀 Multiverse Mix Active ('+sel.length+' Editions)</b><span>'+fullCnt+' Total Places</span></div>'
      +'<small style="font-size:11.5px;color:#e2e8f0;line-height:1.3">Choose how many locations appear on the Reference Grid each round (evenly balanced across all selected editions):</small>'
      +(canChange?(
        '<div class="chips">'
          +'<button type="button" class="chip '+(+mixSize===24?'on':'')+'" style="padding:5px 10px;font-size:12px" data-sf="'+actMixSize+'" data-v="24">🎯 Curated 24 (Best)</button>'
          +'<button type="button" class="chip '+(+mixSize===30?'on':'')+'" style="padding:5px 10px;font-size:12px" data-sf="'+actMixSize+'" data-v="30">📦 Curated 30</button>'
          +'<button type="button" class="chip '+(+mixSize===0?'on':'')+'" style="padding:5px 10px;font-size:12px" data-sf="'+actMixSize+'" data-v="0">🌍 Full Pool ('+fullCnt+')</button>'
        +'</div>'
      ):'<small style="font-size:11.5px;color:#fde047;font-weight:800">Round Board: '+(+mixSize?('Curated '+mixSize+' balanced locations'):('Full Hardcore ('+fullCnt+' locations)'))+'</small>')
    +'</div>'
  ):'');
}

function sfLocGridHtml(boardLocs,mode,usedIds,selGuessId,isMixed){
  const usedSet=new Set(Array.isArray(usedIds)?usedIds:[]);
  const packsPresent=Array.from(new Set(boardLocs.map(l=>l.pack||"classic")));
  const showFilters=(isMixed||packsPresent.length>1);
  const showSearch=(boardLocs.length>30);
  const q=sfSearchTxt.trim().toLowerCase();
  const filtered=boardLocs.filter(l=>{
    if(showFilters&&sfFilterPack!=="all"&&(l.pack||"classic")!==sfFilterPack)return false;
    if(q&&!l.name.toLowerCase().includes(q)&&!(l.era||"").toLowerCase().includes(q))return false;
    return true;
  });

  let bar="";
  if(showFilters){
    bar+='<div class="sf-filter-row">'
      +'<button type="button" class="sf-fchip '+(sfFilterPack==="all"?'on':'')+'" data-sf="filter-p" data-v="all">All ('+boardLocs.length+')</button>'
      +packsPresent.map(pid=>{
        const pk=SF_PACKS_MAP[pid]||{ico:"📍",shortName:"Custom",tag:"CU"};
        const cnt=boardLocs.filter(l=>(l.pack||"classic")===pid).length;
        return '<button type="button" class="sf-fchip '+(sfFilterPack===pid?'on':'')+'" data-sf="filter-p" data-v="'+pid+'">'+pk.ico+' '+pk.shortName+' ('+cnt+')</button>';
      }).join("")
    +'</div>';
  }
  if(showSearch||(showFilters&&mode==="deduce"&&sfFilterPack!=="all")){
    bar+='<div class="sf-search-row">'
      +(showSearch?'<input id="sf-loc-search" class="sf-search-inp" value="'+bgEsc(sfSearchTxt)+'" placeholder="🔎 Quick search location…">':'<span style="flex:1"></span>')
      +(showFilters&&mode==="deduce"&&sfFilterPack!=="all"?'<button type="button" class="chip" style="padding:5px 9px;font-size:11px;border-color:#ef444488;color:#fca5a5" data-sf="cross-pack" data-v="'+sfFilterPack+'">✕ Cross Out Edition</button>':'')
    +'</div>';
  }

  return bar+'<div id="sf-loc-grid" class="sf-loc-grid" data-sf-gmode="'+mode+'" data-sf-gsel="'+bgEsc(selGuessId||"")+'">'
    +filtered.map(loc=>{
      const pkId=loc.pack||"classic";
      const pk=SF_PACKS_MAP[pkId]||{tag:"CU"};
      const isUsed=usedSet.has(loc.id);
      const edTag=(showFilters?'<span class="sf-ed-tag p-'+pkId+'">'+pk.tag+'</span>':'');
      const eraHtml=loc.era?('<span class="sf-loc-era">'+bgEsc(loc.era)+'</span>'):'';
      if(mode==="guess"){
        const isSel=(selGuessId===loc.id);
        return '<button type="button" class="sf-loc-btn pick-guess '+(isSel?'sel-guess':'')+(isUsed?' used-loc':'')+'" data-sf="pick-guess" data-v="'+bgEsc(loc.id)+'">'
          +'<div class="sf-loc-top"><span class="sf-loc-btn-ico">'+loc.ico+'</span>'+edTag+'</div>'
          +'<span class="sf-loc-btn-name">'+bgEsc(loc.name)+'</span>'+eraHtml
        +'</button>';
      }
      const mk=sfLocMarks[loc.id]||0;
      const cls=mk===1?'crossed':(mk===2?'pinned':'');
      return '<button type="button" class="sf-loc-btn '+cls+(isUsed?' used-loc':'')+'" data-sf="mark-loc" data-v="'+bgEsc(loc.id)+'">'
        +'<div class="sf-loc-top"><span class="sf-loc-btn-ico">'+loc.ico+'</span>'+edTag+'</div>'
        +'<span class="sf-loc-btn-name">'+bgEsc(loc.name)+'</span>'+eraHtml
      +'</button>';
    }).join("")
  +'</div>';
}

function sfTvUid(){return String(sfOnMeta?.tvUid||"")}
function sfIsTvScreen(){return Boolean(sfRoom&&sfTvUid()&&H.uid===sfTvUid())}
function sfIsTvOnlyCtrl(){return Boolean(sfRoom&&sfTvUid()&&H.uid!==sfTvUid()&&(sfOnMeta?.tvFocus||"tv-only")==="tv-only")}
function sfOnIds(){
  const raw=Array.isArray(sfOnState.order)&&sfOnState.order.length&&sfOnState.phase&&sfOnState.phase!=="waiting"?sfOnState.order:Object.keys(sfOnPlayers||{});
  return raw.filter(id=>sfOnPlayers&&sfOnPlayers[id]&&id!==sfTvUid());
}
function sfOnName(id){return sfOnPlayers?.[id]?.name||"Agent"}
function sfOnPhoto(id){return sfOnPlayers?.[id]?.photo||""}

async function sfOnCreate(){
  const p=await getProfile();
  let code=CHIF.utils.roomCode();
  while((await get(ref(db,"rooms/"+code+"/meta"))).exists()){
    code=CHIF.utils.roomCode();
  }
  const pids=sfNormPacks(sfPackIds);
  const autoCoop=(pids.length===1&&pids[0]==="dc")?true:sfSpyCoop;
  const autoTv=typeof chifIsTvDevice==="function"&&chifIsTvDevice();
  const meta={hostUid:H.uid,gameType:"spyfall",packId:pids[0],packIds:pids,orig27Only:sfOrig27Only,mixBoardSize:sfMixBoardSize,duration:sfDuration,rounds:sfRounds,showRoles:sfShowRoles,spyCount:sfSpyCount,spyCoop:autoCoop,tvUid:autoTv?H.uid:"",tvFocus:"tv-only",createdAt:Date.now()};
  await set(ref(db,"rooms/"+code+"/meta"),meta);
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),{name:p.name,photo:p.photo,joined:Date.now(),...(H.chifAcctId?{acctId:H.chifAcctId}:{})});
  await set(ref(db,"rooms/"+code+"/scState"),{
    phase:"waiting",round:0,maxRounds:sfRounds,packId:pids[0],packIds:pids,orig27Only:sfOrig27Only,
    mixBoardSize:sfMixBoardSize,duration:sfDuration,showRoles:sfShowRoles,spyCount:sfSpyCount,
    spyCoop:autoCoop,customLocs:[...sfCustomLocs],scores:{},stats:{},usedLocs:[],actionSeq:1
  });
  sfRoom=code;sfHost=true;
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("spyfall",code,true,p);
  await sfOnSync(code,true);
}

async function sfOnJoin(codeRaw){
  const code=String(codeRaw||sfOnJoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  if(code.length!==7)throw Error("Enter a 7-character room code.");
  const mSnap=await get(ref(db,"rooms/"+code+"/meta"));
  if(!mSnap.exists()||mSnap.val()?.gameType!=="spyfall")throw Error("Spyfall room not found.");
  const m=mSnap.val()||{};
  const p=await getProfile();
  const isH=(m.hostUid===H.uid);
  const stSnap=await get(ref(db,"rooms/"+code+"/scState"));
  const st=stSnap.val()||{};
  if(st.phase==="closed")throw Error("This Spyfall room has closed.");
  const pls=(await get(ref(db,"rooms/"+code+"/players"))).val()||{};
  if(st.phase&&st.phase!=="waiting"&&!isH&&!pls[H.uid])throw Error("That Spyfall game has already started.");
  const _sfTv=String(m.tvUid||"");
  if(Object.keys(pls).filter(k=>k!==_sfTv).length>=12&&!pls[H.uid])throw Error("This Spyfall room is full (max 12 players).");
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),{name:p.name,photo:p.photo,joined:Date.now(),...(H.chifAcctId?{acctId:H.chifAcctId}:{})});
  sfRoom=code;sfHost=isH;
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("spyfall",code,isH,p);
  await sfOnSync(code,isH);
}

async function sfSendAction(payload){
  if(!sfRoom||!H.uid)return;
  await set(sfR("bgAction"),{...payload,from:H.uid,ts:Date.now(),nonce:Math.random().toString(36).slice(2,8)});
}

function sfSyncOnClock(){
  if(sfOnClockIv){clearInterval(sfOnClockIv);sfOnClockIv=null}
  if(!sfRoom||sfScreen!=="on-play"||sfOnState.phase!=="playing"||!sfOnState.endsAt)return;
  const tick=()=>{
    const rem=Math.max(0,(+sfOnState.endsAt||0)-Date.now());
    const el=document.getElementById("sf-clock-txt");
    if(el){
      el.textContent=sfFmtClock(rem);
      const pill=el.closest(".sf-clock-pill");
      if(pill){
        pill.classList.toggle("warn",rem<=90000&&rem>30000);
        pill.classList.toggle("crit",rem<=30000);
      }
    }
    if(rem<=0){
      clearInterval(sfOnClockIv);sfOnClockIv=null;
      window.CHIF_SFX?.play("alarm");
      if(sfRoom&&sfOnState.phase==="playing")chifFailoverRun("sf_tup:"+sfRoom,sfIsTvScreen(),sfHost,()=>sfHostTimeUp());
    }
  };
  tick();
  sfOnClockIv=setInterval(tick,250);
}

async function sfOnSync(code,isHost){
  sfStopOnline();
  sfRoom=code;sfHost=isHost;sfScreen="on-lobby";sfErr="";
  sfUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()){sfOpenGame();return}
    sfOnMeta=s.val()||{};
    sfHost=(sfOnMeta.hostUid===H.uid);
    queueDraw("sf",sfRender);
  }));
  sfUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    sfOnPlayers=chifActivePlayersMap(s.val());
    queueDraw("sf",sfRender);
  }));
  sfUn.push(onValue(ref(db,"rooms/"+code+"/scState"),s=>{
    if(!s.exists())return;
    const prevPhase=sfOnState.phase||"";
    const prevRound=+sfOnState.round||0;
    const st=s.val()||{};
    sfOnState=st;
    if(st.phase==="closed"){
      sfStopOnline();clearSession();stopPresence();
      sfScreen="hub";sfErr="The host closed the Spyfall room.";sfRender();return;
    }
    if(st.phase==="waiting"){
      sfStopClocks();sfClearRoundSubs();sfOnRoundSub="";sfOnRole=null;sfHostSecret=null;
      sfScreen="on-lobby";
    }else{
      sfScreen="on-play";
      const r=+st.round||1;
      const rKey=String(st.dealId||0)+":"+r;
      if(rKey!==String(sfOnRoundSub)){
        sfClearRoundSubs();
        sfOnRoundSub=rKey;
        if(!sfHostSecret||+sfHostSecret.round!==r||+sfHostSecret.dealId!==(+st.dealId||0))sfHostSecret=null;
        sfOnRole=null;sfOnVotes={};sfOnReadyMap={};sfOnMyVote="";sfOnGuessPick="";sfOnFinalPick="";
        sfLocMarks={};sfPlayerNotes={};sfHoldPeek=false;sfTacOpen=false;sfFilterPack="all";sfSearchTxt="";
        sfRoundUn.push(onValue(ref(db,"rooms/"+code+"/impRoles/"+r+"/"+H.uid),rs=>{
          sfOnRole=rs.val()||null;
          queueDraw("sf",sfRender);
        }));
        sfRoundUn.push(onValue(ref(db,"rooms/"+code+"/wyrVotes/rdy_"+r),rs=>{
          sfOnReadyMap=rs.val()||{};
          if(sfOnState.phase==="briefing"&&sfRoom){
            chifFailoverRun("sf_rdy:"+code,sfIsTvScreen(),sfHost,async()=>{
              const pubRdy={};Object.keys(sfOnReadyMap).forEach(k=>{pubRdy[k]=true});
              update(sfR("scState"),{readyMap:pubRdy}).catch(()=>{});
              await sfHostCheckReady();
            });
          }
          queueDraw("sf",sfRender);
        }));
        sfRoundUn.push(onValue(ref(db,"rooms/"+code+"/wyrVotes/fin_"+r),rs=>{
          sfOnVotes=rs.val()||{};
          if(sfOnVotes[H.uid]?.targetUid)sfOnFinalPick=sfOnVotes[H.uid].targetUid;
          if(sfOnState.phase==="final-vote"&&sfRoom){
            chifFailoverRun("sf_fin:"+code,sfIsTvScreen(),sfHost,async()=>{
              const pubV={};Object.keys(sfOnVotes).forEach(k=>{if(sfOnVotes[k]?.targetUid)pubV[k]=true});
              update(sfR("scState"),{votedMap:pubV}).catch(()=>{});
              await sfHostCheckFinalVotes();
            });
          }
          queueDraw("sf",sfRender);
        }));
      }
      if(st.phase==="accuse"&&st.accuse?.voteKey){
        const vk=st.accuse.voteKey;
        if(sfRoundUn.accKey!==vk){
          if(sfRoundUn.accUnsub){try{sfRoundUn.accUnsub()}catch(_){}}
          sfRoundUn.accKey=vk;
          sfOnMyVote="";
          sfRoundUn.accUnsub=onValue(ref(db,"rooms/"+code+"/wyrVotes/"+vk),vs=>{
            sfOnVotes=vs.val()||{};
            if(sfOnVotes[H.uid]?.vote)sfOnMyVote=sfOnVotes[H.uid].vote;
            if(sfOnState.phase==="accuse"&&sfRoom){
              chifFailoverRun("sf_acc:"+code,sfIsTvScreen(),sfHost,async()=>{
                const pubV={};Object.keys(sfOnVotes).forEach(k=>{if(sfOnVotes[k]?.vote)pubV[k]=true});
                update(sfR("scState"),{accVotedMap:pubV}).catch(()=>{});
                await sfHostCheckAccuseVotes();
              });
            }
            queueDraw("sf",sfRender);
          });
        }
      }
      if(prevPhase!==st.phase||prevRound!==r){
        if(st.phase==="playing"){window.CHIF_SFX?.play("dxChime");sfSyncOnClock()}
        else{sfStopClocks()}
        if(st.phase==="accuse"||st.phase==="spy-guess"||st.phase==="final-vote")window.CHIF_SFX?.play("alarm");
        if(st.phase==="reveal")window.CHIF_SFX?.play("dramaticReveal");
        if(st.phase==="finished"&&typeof chifRewardFromScores==="function"){
          const rows=sfOnIds().map(id=>({id,pts:+(st.scores?.[id]||0)})).sort((a,b)=>b.pts-a.pts);
          chifRewardFromScores("spyfall",code+":fin",rows,r=>r.id,r=>r.pts);
        }
      }else if(st.phase==="playing"){
        sfSyncOnClock();
      }
    }
    queueDraw("sf",sfRender);
  }));
  sfUn.push(onValue(ref(db,"rooms/"+code+"/bgAction"),s=>{
    if(!s.exists()||!sfRoom)return;
    const act=s.val();
    if(act&&act.ts)chifFailoverRun("sf_act:"+code,act.from===H.uid||sfIsTvScreen(),sfHost,()=>sfHostHandleAction(act));
  }));
  sfRender();
}

async function sfHostStartMatch(){
  if(!sfHost||!sfRoom)return;
  const ids=sfOnIds();
  if(ids.length<3)throw Error("Need at least 3 players to start Spyfall!");
  const order=sfShuf(ids);
  const scores={},stats={};
  order.forEach(id=>{scores[id]=0;stats[id]={spyWins:0,caughtSpies:0,firstAccuse:0}});
  await sfHostDealRound(1,{order,scores,stats,usedLocs:[],firstAskerUid:order[0]});
}

async function sfHostDealRound(roundNum,carry){
  const st=sfOnState||{};
  const order=carry?.order||sfOnIds();
  const pids=sfNormPacks(st.packIds||[st.packId||sfOnMeta.packId||"classic"]);
  const orig27=Boolean(st.orig27Only);
  const pool=sfGetFullPool(pids,st.customLocs||sfCustomLocs,orig27);
  let usedLocs=Array.isArray(carry?.usedLocs)?[...carry.usedLocs]:(Array.isArray(st.usedLocs)?[...st.usedLocs]:[]);
  let avail=pool.filter(l=>!usedLocs.includes(l.id));
  if(!avail.length){usedLocs=[];avail=[...pool]}
  const loc=avail[Math.random()*avail.length|0];
  const boardSize=st.mixBoardSize!==undefined?(+st.mixBoardSize):24;
  const boardIds=sfBuildRoundBoard(pids,st.customLocs||sfCustomLocs,orig27,boardSize,loc,usedLocs);

  const wantSpies=Math.min((+st.spyCount||1),order.length>=5?2:1);
  const spyUids=sfShuf(order).slice(0,wantSpies);
  const spyCoop=Boolean(st.spyCoop);
  const rolesPool=sfShuf(loc.roles);
  const rolesObj={},rolesMap={};
  let ri=0;
  order.forEach(id=>{
    const sIdx=spyUids.indexOf(id);
    if(sIdx!==-1){
      const spInfo=sfSpyTitleFor(pids,sIdx);
      const partnerUid=(wantSpies===2&&spyCoop)?spyUids.find(x=>x!==id):"";
      rolesObj[id]={isSpy:true,spyIdx:sIdx,spyCount:wantSpies,partnerName:partnerUid?sfOnName(partnerUid):""};
      rolesMap[id]=spInfo.ico+" "+spInfo.title;
    }else{
      const roleName=rolesPool[ri%rolesPool.length];
      ri++;
      rolesObj[id]={isSpy:false,locId:loc.id,locName:loc.name,locIco:loc.ico,locCat:loc.cat,locEra:loc.era||"",locPack:loc.pack||"classic",role:roleName};
      rolesMap[id]=roleName;
    }
  });
  const dealId=Date.now();
  sfHostSecret={round:roundNum,dealId,locId:loc.id,locName:loc.name,locIco:loc.ico,locCat:loc.cat,locEra:loc.era||"",locPack:loc.pack||"classic",spyUids,rolesMap,firstSpyAccuser:"",boardLen:boardIds.length};
  const durMs=(+st.duration||+sfOnMeta.duration||480)*1000;
  const firstAsker=carry?.firstAskerUid||order[Math.random()*order.length|0];
  await Promise.all([
    set(sfR("impRoles/"+roundNum),rolesObj),
    set(sfR("impSecret/"+roundNum),sfHostSecret),
    remove(sfR("wyrVotes/rdy_"+roundNum)),
    remove(sfR("wyrVotes/fin_"+roundNum)),
    remove(sfR("bgAction"))
  ]);
  await update(sfR("scState"),{
    phase:"briefing",
    round:roundNum,
    dealId,
    order,
    boardIds,
    firstAskerUid:firstAsker,
    remainingMs:durMs,
    endsAt:0,
    accuse:null,
    accusedUsed:{},
    spyGuessUid:"",
    spyGuessedLoc:"",
    reveal:null,
    lastNotice:"",
    readyMap:{},
    votedMap:{},
    accVotedMap:{},
    scores:carry?.scores||st.scores||{},
    stats:carry?.stats||st.stats||{},
    usedLocs,
    actionSeq:(+st.actionSeq||1)+1
  });
}

async function sfHostEnsureSecret(){
  const curR=+sfOnState.round||1;
  const curD=+sfOnState.dealId||0;
  if(sfHostSecret&&sfHostSecret.locId&&+sfHostSecret.round===curR&&(!curD||+sfHostSecret.dealId===curD))return sfHostSecret;
  const s=await get(sfR("impSecret/"+curR));
  sfHostSecret=s.exists()?s.val():null;
  return sfHostSecret;
}
async function sfHostCheckReady(){
  if(!sfRoom||sfOnState.phase!=="briefing")return;
  const ids=sfOnIds();
  if(!ids.length)return;
  if(ids.every(id=>sfOnReadyMap&&sfOnReadyMap[id]))await sfHostBeginClock();
}
async function sfHostBeginClock(){
  if(!sfRoom||sfOnState.phase!=="briefing")return;
  const key="clk:"+sfOnState.round;
  if(sfOnAutoLock===key)return;
  sfOnAutoLock=key;
  try{
    const rem=+sfOnState.remainingMs||((+sfOnState.duration||480)*1000);
    await update(sfR("scState"),{phase:"playing",endsAt:Date.now()+rem,remainingMs:rem,actionSeq:(+sfOnState.actionSeq||1)+1});
  }finally{if(sfOnAutoLock===key)sfOnAutoLock=""}
}
async function sfHostTimeUp(){
  if(!sfRoom||sfOnState.phase!=="playing")return;
  const key="tup:"+sfOnState.round;
  if(sfOnAutoLock===key)return;
  sfOnAutoLock=key;
  try{
    await update(sfR("scState"),{phase:"final-vote",endsAt:0,remainingMs:0,votedMap:{},actionSeq:(+sfOnState.actionSeq||1)+1});
  }finally{if(sfOnAutoLock===key)sfOnAutoLock=""}
}

async function sfHostHandleAction(act){
  if(!sfRoom)return;
  await remove(sfR("bgAction")).catch(()=>{});
  const st=sfOnState||{};
  const sec=await sfHostEnsureSecret();
  if(act.type==="accuse"&&st.phase==="playing"){
    const accuser=act.from,target=act.targetUid;
    if(!target||target===accuser)return;
    if(st.accusedUsed&&st.accusedUsed[accuser])return;
    const rem=Math.max(1000,(+st.endsAt||Date.now())-Date.now());
    const vk="acc_"+(st.round||1)+"_"+Date.now();
    if(sec&&!sec.firstSpyAccuser&&Array.isArray(sec.spyUids)&&sec.spyUids.includes(target)){
      sec.firstSpyAccuser=accuser;
      await update(sfR("impSecret/"+(st.round||1)),{firstSpyAccuser:accuser}).catch(()=>{});
    }
    const used={...(st.accusedUsed||{}),[accuser]:true};
    await set(sfR("wyrVotes/"+vk+"/"+accuser),{vote:"guilty",ts:Date.now()});
    await update(sfR("scState"),{
      phase:"accuse",
      remainingMs:rem,
      endsAt:0,
      accusedUsed:used,
      accVotedMap:{[accuser]:true},
      accuse:{accuserUid:accuser,targetUid:target,voteKey:vk,startedAt:Date.now()},
      actionSeq:(+st.actionSeq||1)+1
    });
    return;
  }
  if(act.type==="spy-reveal"&&st.phase==="playing"){
    if(!sec||!Array.isArray(sec.spyUids)||!sec.spyUids.includes(act.from))return;
    const rem=Math.max(0,(+st.endsAt||Date.now())-Date.now());
    await update(sfR("scState"),{
      phase:"spy-guess",
      remainingMs:rem,
      endsAt:0,
      spyGuessUid:act.from,
      actionSeq:(+st.actionSeq||1)+1
    });
    return;
  }
  if(act.type==="spy-guess-loc"&&st.phase==="spy-guess"){
    if(act.from!==st.spyGuessUid)return;
    const guessedId=String(act.locId||"");
    if(!guessedId||!sec)return;
    const right=(guessedId===sec.locId);
    const gObj=sfLookupLoc(guessedId,st.customLocs);
    await sfHostFinishRound({
      winner:right?"spy":"locals",
      reason:right?"spy-guessed":"spy-wrong",
      spyGuessUid:act.from,
      guessedLocName:gObj?gObj.name:guessedId,
      convictedUid:""
    });
    return;
  }
}

async function sfHostCheckAccuseVotes(){
  if(!sfRoom||sfOnState.phase!=="accuse"||!sfOnState.accuse)return;
  const acc=sfOnState.accuse;
  const voters=sfOnIds().filter(id=>id!==acc.targetUid);
  if(!voters.length)return;
  if(!voters.every(id=>sfOnVotes&&sfOnVotes[id]?.vote))return;
  const key="accres:"+acc.voteKey;
  if(sfOnAutoLock===key)return;
  sfOnAutoLock=key;
  try{
    const unanimous=voters.every(id=>sfOnVotes[id]?.vote==="guilty");
    const sec=await sfHostEnsureSecret();
    if(unanimous){
      const isSpy=Boolean(sec&&Array.isArray(sec.spyUids)&&sec.spyUids.includes(acc.targetUid));
      await sfHostFinishRound({
        winner:isSpy?"locals":"spy",
        reason:isSpy?"accuse-caught":"accuse-innocent",
        convictedUid:acc.targetUid,
        accuserUid:acc.accuserUid
      });
    }else{
      const rem=Math.max(5000,+sfOnState.remainingMs||60000);
      await update(sfR("scState"),{
        phase:"playing",
        endsAt:Date.now()+rem,
        remainingMs:rem,
        accuse:null,
        lastNotice:"⚖️ Vote was NOT unanimous — "+sfOnName(acc.targetUid)+" is cleared! Clock resumes.",
        actionSeq:(+sfOnState.actionSeq||1)+1
      });
    }
  }finally{if(sfOnAutoLock===key)sfOnAutoLock=""}
}

async function sfHostCheckFinalVotes(force=false){
  if(!sfRoom||sfOnState.phase!=="final-vote")return;
  const ids=sfOnIds();
  if(!ids.length)return;
  const votedCnt=ids.filter(id=>sfOnVotes&&sfOnVotes[id]?.targetUid).length;
  if(!force&&votedCnt<ids.length)return;
  const key="finres:"+sfOnState.round;
  if(sfOnAutoLock===key)return;
  sfOnAutoLock=key;
  try{
    const tallies={};
    ids.forEach(id=>tallies[id]=0);
    Object.values(sfOnVotes||{}).forEach(v=>{if(v?.targetUid&&v.targetUid in tallies)tallies[v.targetUid]++});
    const ranked=Object.entries(tallies).sort((a,b)=>b[1]-a[1]);
    const topV=ranked[0]?ranked[0][1]:0;
    const topIds=ranked.filter(x=>x[1]===topV&&topV>0).map(x=>x[0]);
    const sec=await sfHostEnsureSecret();
    if(topIds.length===1){
      const conv=topIds[0];
      const isSpy=Boolean(sec&&Array.isArray(sec.spyUids)&&sec.spyUids.includes(conv));
      await sfHostFinishRound({
        winner:isSpy?"locals":"spy",
        reason:isSpy?"timeup-caught":"timeup-innocent",
        convictedUid:conv,
        tallies
      });
    }else{
      await sfHostFinishRound({winner:"spy",reason:"timeup-tie",convictedUid:"",tallies});
    }
  }finally{if(sfOnAutoLock===key)sfOnAutoLock=""}
}

async function sfHostFinishRound(outcome){
  const st=sfOnState||{};
  const sec=await sfHostEnsureSecret();
  if(!sec)return;
  const ids=sfOnIds();
  const pids=sfNormPacks(st.packIds||[st.packId||"classic"]);
  const scores={...(st.scores||{})};
  const stats={...(st.stats||{})};
  const roundPts={};
  ids.forEach(id=>{
    if(!(id in scores))scores[id]=0;
    if(!stats[id])stats[id]={spyWins:0,caughtSpies:0,firstAccuse:0};
    roundPts[id]=0;
  });
  const spyList=Array.isArray(sec.spyUids)?sec.spyUids:[];
  const spySet=new Set(spyList);
  const hardcoreBonus=(sfIsMixed(pids)&&(sec.boardLen||0)>=40)?1:0;

  if(outcome.winner==="spy"){
    if(outcome.reason==="spy-guessed"){
      const pts=4+hardcoreBonus;
      const winners=(st.spyCoop||spyList.length===1)?spyList:[outcome.spyGuessUid||spyList[0]];
      winners.forEach(sid=>{
        scores[sid]=(+scores[sid]||0)+pts;
        roundPts[sid]=pts;
        if(stats[sid])stats[sid].spyWins=(+stats[sid].spyWins||0)+1;
      });
    }else{
      const pts=(outcome.reason==="timeup-tie")?2:4;
      spyList.forEach(sid=>{
        scores[sid]=(+scores[sid]||0)+pts;
        roundPts[sid]=pts;
        if(stats[sid])stats[sid].spyWins=(+stats[sid].spyWins||0)+1;
      });
    }
  }else{
    const bonusUid=sec.firstSpyAccuser||outcome.accuserUid||"";
    ids.forEach(id=>{
      if(spySet.has(id))return;
      let pts=1;
      if(bonusUid&&id===bonusUid){pts=2;if(stats[id])stats[id].firstAccuse=(+stats[id].firstAccuse||0)+1}
      scores[id]=(+scores[id]||0)+pts;
      roundPts[id]=pts;
      if(stats[id])stats[id].caughtSpies=(+stats[id].caughtSpies||0)+1;
    });
  }
  const usedLocs=Array.isArray(st.usedLocs)?[...st.usedLocs]:[];
  if(!usedLocs.includes(sec.locId))usedLocs.push(sec.locId);
  await update(sfR("scState"),{
    phase:"reveal",
    endsAt:0,
    accuse:null,
    scores,
    stats,
    usedLocs,
    reveal:{
      ...outcome,
      locId:sec.locId,
      locName:sec.locName,
      locIco:sec.locIco,
      locCat:sec.locCat,
      locEra:sec.locEra||"",
      locPack:sec.locPack||"classic",
      hardcoreBonus,
      spyUids:spyList,
      rolesMap:sec.rolesMap||{},
      firstSpyAccuser:sec.firstSpyAccuser||outcome.accuserUid||"",
      roundPts
    },
    actionSeq:(+st.actionSeq||1)+1
  });
}

async function sfHostNextOrFinish(){
  if(!sfRoom)return;
  const st=sfOnState||{};
  const curR=+st.round||1;
  const maxR=+st.maxRounds||0;
  if(maxR>0&&curR>=maxR){
    await update(sfR("scState"),{phase:"finished",actionSeq:(+st.actionSeq||1)+1});
    return;
  }
  const prevSpy=st.reveal?.spyUids?.[0]||sfOnIds()[0];
  await sfHostDealRound(curR+1,{order:sfOnIds(),scores:st.scores||{},stats:st.stats||{},usedLocs:st.usedLocs||[],firstAskerUid:prevSpy});
}

function sfStartOffline(){
  const clean=sfOffNames.map((n,i)=>String(n||"").trim()||("Agent "+(i+1))).slice(0,12);
  if(clean.length<3){sfErr="Add at least 3 players to start Spyfall!";sfRender();return}
  const pids=sfNormPacks(sfPackIds);
  const autoCoop=(pids.length===1&&pids[0]==="dc")?true:sfSpyCoop;
  const scores={},stats={};
  clean.forEach(n=>{scores[n]=0;stats[n]={spyWins:0,caughtSpies:0,firstAccuse:0}});
  sfOff={
    players:clean,packIds:pids,orig27Only:sfOrig27Only,mixBoardSize:sfMixBoardSize,
    duration:sfDuration,maxRounds:sfRounds,showRoles:sfShowRoles,spyCount:sfSpyCount,spyCoop:autoCoop,
    customLocs:[...sfCustomLocs],scores,stats,usedLocs:[],round:0,phase:"deal",
    firstAsker:clean[Math.random()*clean.length|0]
  };
  sfOffDealRound(1);
  sfScreen="off-play";
  sfRender();
}

function sfOffDealRound(rNum){
  const g=sfOff;if(!g)return;
  const pool=sfGetFullPool(g.packIds,g.customLocs,g.orig27Only);
  let avail=pool.filter(l=>!g.usedLocs.includes(l.id));
  if(!avail.length){g.usedLocs=[];avail=[...pool]}
  const loc=avail[Math.random()*avail.length|0];
  g.boardIds=sfBuildRoundBoard(g.packIds,g.customLocs,g.orig27Only,g.mixBoardSize,loc,g.usedLocs);
  const wantSpies=Math.min(g.spyCount,g.players.length>=5?2:1);
  const spies=sfShuf(g.players).slice(0,wantSpies);
  const rolesPool=sfShuf(loc.roles);
  const roles={};
  let ri=0;
  g.players.forEach(nm=>{
    const sIdx=spies.indexOf(nm);
    if(sIdx!==-1){
      const partner=(wantSpies===2&&g.spyCoop)?spies.find(x=>x!==nm):"";
      roles[nm]={isSpy:true,spyIdx:sIdx,partnerName:partner};
    }else{
      roles[nm]={isSpy:false,role:rolesPool[ri%rolesPool.length]};ri++;
    }
  });
  g.round=rNum;g.loc=loc;g.spies=spies;g.roles=roles;
  g.dealIdx=0;g.revealed=false;g.phase="deal";
  g.remainingMs=g.duration*1000;g.paused=false;g.endsAt=0;g.reveal=null;
  sfLocMarks={};sfPlayerNotes={};sfOffGuessPick="";sfOffAccTarget="";sfOffFinalPick="";
  sfFilterPack="all";sfSearchTxt="";
  sfStopClocks();
}

function sfSyncOffClock(){
  if(sfOffClockIv){clearInterval(sfOffClockIv);sfOffClockIv=null}
  if(!sfOff||sfScreen!=="off-play"||sfOff.phase!=="playing"||sfOff.paused)return;
  const tick=()=>{
    const rem=Math.max(0,(sfOff.endsAt||0)-Date.now());
    sfOff.remainingMs=rem;
    const el=document.getElementById("sf-clock-txt");
    if(el){
      el.textContent=sfFmtClock(rem);
      const pill=el.closest(".sf-clock-pill");
      if(pill){
        pill.classList.toggle("warn",rem<=90000&&rem>30000);
        pill.classList.toggle("crit",rem<=30000);
      }
    }
    if(rem<=0){
      clearInterval(sfOffClockIv);sfOffClockIv=null;
      window.CHIF_SFX?.play("alarm");
      sfOff.phase="final-vote";
      sfRender();
    }
  };
  tick();
  sfOffClockIv=setInterval(tick,250);
}

function sfOffFinishRound(outcome){
  const g=sfOff;if(!g)return;
  sfStopClocks();
  const roundPts={};
  g.players.forEach(p=>roundPts[p]=0);
  const hardcoreBonus=(sfIsMixed(g.packIds)&&(g.boardIds?.length||0)>=40)?1:0;
  if(outcome.winner==="spy"){
    const pts=(outcome.reason==="timeup-tie")?2:(4+(outcome.reason==="spy-guessed"?hardcoreBonus:0));
    g.spies.forEach(s=>{
      g.scores[s]=(g.scores[s]||0)+pts;
      roundPts[s]=pts;
      if(g.stats[s])g.stats[s].spyWins++;
    });
  }else{
    g.players.forEach(p=>{
      if(g.spies.includes(p))return;
      g.scores[p]=(g.scores[p]||0)+1;
      roundPts[p]=1;
      if(g.stats[p])g.stats[p].caughtSpies++;
    });
  }
  if(!g.usedLocs.includes(g.loc.id))g.usedLocs.push(g.loc.id);
  g.reveal={...outcome,roundPts,hardcoreBonus};
  g.phase="reveal";
  window.CHIF_SFX?.play("dramaticReveal");
  sfRender();
}

function sfRender(){
  if(!sfScreen)return;
  const art=window.CHIF_ART;
  const thumbHtml=art&&art.isReady("spyfall")?art.imgHtml("spyfall","","Spyfall"):'<div style="display:grid;place-items:center;height:100%;font-size:36px">🕵️‍♂️</div>';

  if(sfScreen==="hub"){
    const totalCnt=sfGetFullPool(sfPackIds,sfCustomLocs,sfOrig27Only).length;
    sfMount(
      '<div class="sf-hero">'
        +'<div class="sf-hero-thumb">'+thumbHtml+'</div>'
        +'<div class="sf-hero-copy"><small>ALL 4 EDITIONS + MULTIVERSE MIX</small><b>SPYFALL</b><p>Classic (30) · Spyfall 2 (20) · Time Travel (20) · DC Spyfall (20) — play pure or mix seamlessly for 3–12 agents!</p></div>'
      +'</div>'
      +'<div class="sc-mode-cards">'
        +'<button type="button" class="sc-mode-card m-on" style="background:linear-gradient(135deg,#0f766e,#0b192c);border-color:#fde04788" data-sf="on-create-form">'
          +'<div class="sc-mode-ico">🌐</div>'
          +'<div><b>Host Online Room</b><small>3–12 players on their own phones · Private dossiers, edition themes, curated Mix boards &amp; live trials!</small></div>'
        +'</button>'
        +'<button type="button" class="sc-mode-card m-on" style="background:linear-gradient(135deg,#1d4ed8,#17193a);border-color:#7dd3fc77" data-sf="on-join-form">'
          +'<div class="sc-mode-ico">🔗</div>'
          +'<div><b>Join Online Room</b><small>Enter a 7-character Spyfall room code and receive your classified dossier.</small></div>'
        +'</button>'
        +'<button type="button" class="sc-mode-card m-off" style="background:linear-gradient(135deg,#92400e,#24120c);border-color:#fbbf2477" data-sf="off-setup">'
          +'<div class="sc-mode-ico">📱</div>'
          +'<div><b>Offline Pass &amp; Play</b><small>3–12 players on 1 phone · Secret role pass, shared reference grid &amp; live 8-minute interrogation timer!</small></div>'
        +'</button>'
      +'</div>'
      +'<div class="sec"><h3><span>📦 Select Edition(s) — Tap Multiple to Mix!</span><span>'+totalCnt+' places</span></h3>'
        +sfPackShelfHtml(sfPackIds,true,"tog-pack","preset-pack","mix-size",sfMixBoardSize,sfOrig27Only,"tog-27")
        +'<button type="button" class="sf-btn-dark" style="margin-top:9px" data-sf="custom-open">✍️ Custom Locations ('+sfCustomLocs.length+')</button>'
      +'</div>'
    );
    return;
  }

  if(sfScreen==="on-create"||sfScreen==="on-join"){
    const isC=(sfScreen==="on-create");
    const totalCnt=sfGetFullPool(sfPackIds,sfCustomLocs,sfOrig27Only).length;
    sfMount(
      '<div class="idg-entry-hero"><span>'+(isC?'HOST SPYFALL ONLINE':'JOIN SPYFALL ROOM')+'</span><b>'+(isC?'Open Classified Room':'Enter Room Code')+'</b><p>'+(isC?'3–12 players · Mix any combination of the 4 official Spyfall editions seamlessly!':'Join with your 7-character room code.')+'</p></div>'
      +profileFieldHtml()
      +(isC?(
        '<div class="sec"><h3><span>Editions (Tap to Toggle / Mix)</span><span>'+totalCnt+' places</span></h3>'
          +sfPackShelfHtml(sfPackIds,true,"tog-pack","preset-pack","mix-size",sfMixBoardSize,sfOrig27Only,"tog-27")
        +'</div>'
        +'<div class="sec"><h3><span>Round Timer</span><span>Official: 8 min</span></h3>'
          +'<div class="chips">'+[300,360,480,600,720].map(s=>'<button type="button" class="chip '+(sfDuration===s?'on':'')+'" data-sf="dur" data-v="'+s+'">'+(s/60)+' min</button>').join("")+'</div>'
          +'<h3 style="margin-top:12px"><span>Match Length</span></h3>'
          +'<div class="chips">'+[1,3,5,7,0].map(r=>'<button type="button" class="chip '+(sfRounds===r?'on':'')+'" data-sf="rounds" data-v="'+r+'">'+(r?r+' Rounds':'Unlimited')+'</button>').join("")+'</div>'
          +'<h3 style="margin-top:12px"><span>Roles &amp; Spies</span></h3>'
          +'<div class="chips">'
            +'<button type="button" class="chip '+(sfShowRoles?'on':'')+'" data-sf="tog-roles">🎭 Cover Roles: '+(sfShowRoles?'ON':'OFF')+'</button>'
            +'<button type="button" class="chip '+(sfSpyCount===1?'on':'')+'" data-sf="spies" data-v="1">🕵️ 1 Spy</button>'
            +'<button type="button" class="chip '+(sfSpyCount===2?'on':'')+'" data-sf="spies" data-v="2">🕵️🕵️ 2 Spies (5+P)</button>'
            +(sfSpyCount===2?'<button type="button" class="chip '+(sfSpyCoop?'on':'')+'" data-sf="tog-coop">🤝 Spies Know Each Other: '+(sfSpyCoop?'ON':'OFF')+'</button>':'')
          +'</div>'
        +'</div>'
        +'<button type="button" class="sf-btn-gold" data-sf="on-create-go" '+(sfOnBusy?'disabled':'')+'>'+(sfOnBusy?'Creating Room…':'🕵️‍♂️ Create Spyfall Room')+'</button>'
      ):(
        '<div class="sec idg-code-entry"><h3>Room Code</h3><input id="sf-join-code" maxlength="7" value="'+bgEsc(sfOnJoinCode)+'" placeholder="7-CHAR CODE" autocomplete="off"></div>'
        +'<button type="button" class="sf-btn-gold" data-sf="on-join-go" '+(sfOnBusy?'disabled':'')+'>'+(sfOnBusy?'Joining…':'🔗 Join Spyfall Room')+'</button>'
      ))
    );
    return;
  }

  if(sfScreen==="on-lobby"){
    const ids=sfOnIds();
    const st=sfOnState||{};
    const pids=sfNormPacks(st.packIds||[st.packId||"classic"]);
    const dur=+(st.duration||sfOnMeta.duration||480);
    const maxR=+(st.maxRounds??sfOnMeta.rounds??5);
    const showR=st.showRoles!==false;
    const spies=+(st.spyCount||1);
    const coop=Boolean(st.spyCoop);
    const mixSz=st.mixBoardSize!==undefined?(+st.mixBoardSize):24;
    const orig27=Boolean(st.orig27Only);
    sfMount(
      '<div class="'+(sfIsTvScreen()?'tv-big-code-hero':'idg-intro')+'"><p>SPYFALL ROOM CODE</p><div class="idg-code">'+sfRoom+'</div><p style="text-align:center">Share this code (or tap <b>👥 Friends</b> to jump in). 3–12 agents.</p></div>'
      +tvPartyLobbyCardHtml({prefix:"sf",isHost:sfHost,meta:sfOnMeta,playersMap:sfOnPlayers,nameFn:sfOnName,activeIds:ids})
      +'<div class="sec"><h3><span>Agents in Lobby</span><span>'+ids.length+' / 12</span></h3>'
        +tvPartyLobbyRowHtml("sf",sfTvUid(),sfOnPlayers,sfOnName,sfHost)
        +ids.map(id=>{const tvBtn=sfHost&&!sfTvUid()?'<button type="button" class="tv-assign-btn" data-sf="tv-set" data-v="'+bgEsc(id)+'">📺 TV</button>':'';return '<div class="idg-player"><img class="idg-avatar" src="'+bgEsc(sfOnPhoto(id))+'" alt=""><b style="flex:1;min-width:0">'+bgEsc(sfOnName(id))+(id===H.uid?' (You)':'')+'</b>'+(id===sfOnMeta.hostUid?'<span class="chip on" style="padding:3px 9px;font-size:11px">Host</span>':'')+tvBtn+'</div>'}).join("")
      +'</div>'
      +(sfHost?(
        '<div class="sec"><h3><span>Editions &amp; Mix (Host)</span><span>'+bgEsc(sfDescribeMode(pids,orig27))+'</span></h3>'
          +sfPackShelfHtml(pids,true,"lobby-tog-pack","lobby-preset","lobby-mix-size",mixSz,orig27,"lobby-tog-27")
          +'<div class="chips" style="margin-top:10px">'+[300,360,480,600,720].map(s=>'<button type="button" class="chip '+(dur===s?'on':'')+'" data-sf="lobby-dur" data-v="'+s+'">⏱️ '+(s/60)+'m</button>').join("")+'</div>'
          +'<div class="chips" style="margin-top:8px">'+[1,3,5,7,0].map(r=>'<button type="button" class="chip '+(maxR===r?'on':'')+'" data-sf="lobby-rounds" data-v="'+r+'">'+(r?r+' Rds':'∞ Rds')+'</button>').join("")+'</div>'
          +'<div class="chips" style="margin-top:8px">'
            +'<button type="button" class="chip '+(showR?'on':'')+'" data-sf="lobby-roles">🎭 Roles: '+(showR?'ON':'OFF')+'</button>'
            +'<button type="button" class="chip '+(spies===1?'on':'')+'" data-sf="lobby-spies" data-v="1">1 Spy</button>'
            +'<button type="button" class="chip '+(spies===2?'on':'')+'" data-sf="lobby-spies" data-v="2">2 Spies (5+P)</button>'
            +(spies===2?'<button type="button" class="chip '+(coop?'on':'')+'" data-sf="lobby-coop">🤝 Partners: '+(coop?'ON':'OFF')+'</button>':'')
            +'<button type="button" class="chip" data-sf="custom-open">✍️ Custom ('+(st.customLocs?.length||sfCustomLocs.length)+')</button>'
          +'</div>'
        +'</div>'
        +'<button type="button" class="sf-btn-gold" data-sf="on-start" '+(ids.length<3?'disabled':'')+'>'+(ids.length<3?'Need at least 3 Agents ('+ids.length+'/3)':'🚀 Deal Dossiers & Start Mission')+'</button>'
      ):(
        '<div class="sec"><h3>Mission Settings</h3><p class="idg-small" style="margin:0"><b>'+bgEsc(sfDescribeMode(pids,orig27))+'</b> · ⏱️ '+(dur/60)+' min · '+(maxR?maxR+' Rounds':'Unlimited')+' · '+(showR?'Cover Roles ON':'Roles OFF')+' · '+spies+' '+(spies===1?'Spy':'Spies')+(spies===2?(coop?' (Partners)':' (Solo)'):'')+'</p><p class="idg-small" style="margin:6px 0 0">Waiting for host to deal dossiers…</p></div>'
      ))
      +'<button type="button" class="btn ghost" data-sf="back">Leave Room</button>'
    );
    return;
  }

  if(sfScreen==="on-play"){
    const st=sfOnState||{};
    const ids=sfOnIds();
    const r=+st.round||1;
    const maxR=+st.maxRounds||0;
    const pids=sfNormPacks(st.packIds||[st.packId||"classic"]);
    const isMix=sfIsMixed(pids);
    const arenaTh=sfArenaTheme(pids);
    const boardLocs=sfGetBoardLocs(st.boardIds,pids,st.customLocs,st.orig27Only);
    const isSpy=Boolean(sfOnRole?.isSpy);
    const spInfo=sfSpyTitleFor(pids,sfOnRole?.spyIdx||0);
    const showR=st.showRoles!==false;
    const remMs=st.phase==="playing"?Math.max(0,(+st.endsAt||Date.now())-Date.now()):(+st.remainingMs||0);
    const hud='<div class="sf-hud">'
      +'<span class="sf-round-tag">R'+r+(maxR?'/'+maxR:'')+' · '+bgEsc(isMix?'🌀 MIX':(SF_PACKS_MAP[pids[0]]?.ico+' '+SF_PACKS_MAP[pids[0]]?.shortName))+'</span>'
      +'<span class="sf-clock-pill '+(st.phase!=="playing"?'paused':(remMs<=30000?'crit':(remMs<=90000?'warn':'')))+'">⏱️ <span id="sf-clock-txt">'+sfFmtClock(remMs)+'</span></span>'
    +'</div>';

    const locPk=SF_PACKS_MAP[sfOnRole?.locPack||"classic"]||SF_PACKS[0];
    const dossierInner=!sfOnRole
      ? '<p class="dim">Decrypting your classified dossier…</p>'
      : (isSpy
          ? '<span class="sf-stamp-red">'+spInfo.stamp+'</span><div class="sf-loc-big" style="color:'+(spInfo.isJoker?'#e9d5ff':'#fca5a5')+'">'+spInfo.ico+' YOU ARE '+spInfo.title+'</div><div class="sf-role-pill" style="background:rgba(239,68,68,.2);border-color:#ef4444;color:#fecaca">📍 Location: UNKNOWN</div>'
            +(sfOnRole.partnerName?'<div class="sf-partner-pill">🤝 Secret Partner: '+bgEsc(sfOnRole.partnerName)+'</div>':'')
            +'<p class="idg-small" style="margin:4px 0 0;color:#fecdd3">'+(isMix?'Deduce which universe &amp; location everyone is in — bluff cleanly!':'Listen closely, bluff your answers, and pinpoint the location!')+'</p>'
          : '<span class="sf-stamp-green">'+locPk.ico+' '+locPk.localLabel.toUpperCase()+'</span>'
            +(sfOnRole.locEra?'<span class="sf-era-pill">⏳ ERA: '+bgEsc(sfOnRole.locEra)+'</span>':'')
            +'<div class="sf-loc-big">'+sfOnRole.locIco+' '+bgEsc(sfOnRole.locName)+'</div>'
            +(showR?'<div class="sf-role-pill">🎭 '+locPk.roleNoun+': '+bgEsc(sfOnRole.role)+'</div>':'')
            +'<p class="idg-small" style="margin:4px 0 0;color:#bbf7d0">Ask clever questions to expose the Spy without giving away the location!</p>');

    const dossierCard=(compact)=>'<div class="sf-dossier '+(compact?'compact ':'')+(sfHoldPeek?'holding ':'')+(isSpy?(spInfo.isJoker?'is-joker':'is-spy'):'is-local')+'" data-sfhold="1" role="button" tabindex="0">'
      +'<div class="sf-d-cov"><div style="font-size:'+(compact?26:38)+'px;line-height:1">📁</div><b style="font-size:'+(compact?14.5:17)+'px;color:#fde047">PRESS &amp; HOLD TO PEEK DOSSIER</b><small style="font-size:11.5px;color:#94a3b8">Release to hide from nearby eyes</small></div>'
      +'<div class="sf-d-rev">'+dossierInner+'</div>'
    +'</div>';

    if(sfIsTvScreen()&&st.phase!=="finished"){
      const clockPill='<span class="sf-clock-pill '+(st.phase!=="playing"?'paused':(remMs<=30000?'crit':(remMs<=90000?'warn':'')))+'">⏱️ <span id="sf-clock-txt">'+sfFmtClock(remMs)+'</span></span>';
      const topbar=tvPartyTopbarHtml({
        ico:"🕵️‍♂️",title:"SPYFALL · Round "+r+(maxR?"/"+maxR:""),
        sub:isMix?"Multiverse Mix":(SF_PACKS_MAP[pids[0]]?.name||"Classic"),
        pillsHtml:clockPill+'<span class="tvp-pill gold">ROOM '+bgEsc(sfRoom)+'</span>',
        prefix:"sf",meta:sfOnMeta,isHost:sfHost
      });
      if(st.phase==="briefing"){
        const pubRdy=st.readyMap||{};
        const rdyCnt=ids.filter(id=>pubRdy[id]).length;
        const slots='<div class="tvp-slots-grid">'+ids.map(id=>tvPartySlotCardHtml({
          name:sfOnName(id),photo:sfOnPhoto(id),locked:Boolean(pubRdy[id]),short:true,
          backCls:"bk-sf",backIco:"📁",backBrand:"CLASSIFIED",lockLbl:"READY",
          emptyIco:"👀",emptyLbl:"Peeking Dossier…"
        })).join("")+'</div>';
        sfMount('<div class="tvp-stage th-sf">'+topbar
          +'<div class="tvp-hero-banner"><small>CLASSIFIED BRIEFING · '+rdyCnt+'/'+ids.length+' READY</small><h2>📁 Check Your Secret Dossier on Your Phone!</h2><p>Hold the folder on your phone to memorize your Location &amp; Role — do not let anyone see!</p></div>'
          +slots+(sfHost?'<button type="button" class="sf-btn-gold" style="max-width:360px;margin:0 auto" data-sf="on-force-start">⚡ Start Mission Clock Now</button>':'')+'</div>');
        return;
      }
      if(st.phase==="playing"){
        const askerId=st.firstAskerUid||ids[0];
        const agentRail='<div class="tvp-tv-score-rail">'+ids.map(id=>'<span class="tvp-tv-spod'+(id===askerId?' hot':'')+'">'+bgEsc(sfOnName(id))+(st.accusedUsed?.[id]?' (Accused)':'')+' <span class="tvp-tv-spod-pts">'+(+(st.scores?.[id]||0))+'</span></span>').join("")+'</div>';
        sfMount('<div class="tvp-stage th-sf">'+topbar
          +'<div class="sf-asker-bar" style="justify-content:center"><div class="sf-asker-av">'+(sfOnPhoto(askerId)?'<img src="'+bgEsc(sfOnPhoto(askerId))+'" alt="">':bgEsc(sfOnName(askerId)[0]))+'</div><div class="sf-asker-copy"><small>🎤 STARTING INTERROGATOR</small><b>'+bgEsc(sfOnName(askerId))+' asks the first question!</b></div></div>'
          +(st.lastNotice?'<div class="adm-status warn" style="margin:0">'+bgEsc(st.lastNotice)+'</div>':'')
          +agentRail
          +'<div style="text-align:center;font-size:12px;font-weight:950;letter-spacing:1.6px;color:#86efac;text-transform:uppercase">🗺️ POSSIBLE LOCATIONS BOARD ('+boardLocs.length+')</div>'
          +sfLocGridHtml(boardLocs,"view",st.usedLocs,"",isMix)
          +(sfHost?'<button type="button" class="sf-btn-dark" style="max-width:380px;margin:0 auto" data-sf="on-force-timeup">⏰ End Clock &amp; Final Vote</button>':'')
          +'</div>');
        sfSyncOnClock();
        return;
      }
      if(st.phase==="accuse"&&st.accuse){
        const acc=st.accuse,voters=ids.filter(id=>id!==acc.targetUid),pubAV=st.accVotedMap||{};
        const slots='<div class="tvp-slots-grid">'+voters.map(id=>tvPartySlotCardHtml({
          name:sfOnName(id),photo:sfOnPhoto(id),locked:Boolean(pubAV[id]),short:true,
          backCls:"bk-sf",backIco:"⚖️",backBrand:"VERDICT",lockLbl:"VOTED",
          emptyIco:"⏳",emptyLbl:"Deciding…"
        })).join("")+'</div>';
        sfMount('<div class="tvp-stage th-sf">'+topbar
          +'<div class="tvp-hero-banner" style="border-color:#f59e0b"><small>CLOCK PAUSED · UNANIMOUS TRIAL</small><h2>⚖️ '+bgEsc(sfOnName(acc.accuserUid))+' accuses '+bgEsc(sfOnName(acc.targetUid))+'!</h2><p>Vote GUILTY or NOT GUILTY on your phones now!</p></div>'
          +slots+'</div>');
        return;
      }
      if(st.phase==="spy-guess"){
        sfMount('<div class="tvp-stage th-sf">'+topbar
          +'<div class="tvp-hero-banner" style="border-color:#ef4444"><small>🚨 SPY REVEALED!</small><h2>'+spInfo.ico+' '+bgEsc(sfOnName(st.spyGuessUid))+' IS THE SPY!</h2><p>Hold your breath — they are locking in their final location guess on their phone…</p></div>'
          +sfLocGridHtml(boardLocs,"view",st.usedLocs,"",isMix)+'</div>');
        return;
      }
      if(st.phase==="final-vote"){
        const pubFV=st.votedMap||{};
        const slots='<div class="tvp-slots-grid">'+ids.map(id=>tvPartySlotCardHtml({
          name:sfOnName(id),photo:sfOnPhoto(id),locked:Boolean(pubFV[id]),short:true,
          backCls:"bk-sf",backIco:"🎯",backBrand:"FINAL VOTE",lockLbl:"LOCKED IN",
          emptyIco:"🕵️",emptyLbl:"Pointing…"
        })).join("")+'</div>';
        sfMount('<div class="tvp-stage th-sf">'+topbar
          +'<div class="tvp-hero-banner" style="border-color:#f59e0b"><small>⏰ TIME’S UP · FINAL VERDICT</small><h2>Point at the Spy on Your Phone!</h2><p>Ties let the Spy escape!</p></div>'
          +slots+(sfHost?'<button type="button" class="sf-btn-gold" style="max-width:360px;margin:0 auto" data-sf="on-force-final">⚡ Reveal Verdict Now</button>':'')+'</div>');
        return;
      }
      if(st.phase==="reveal"&&st.reveal){
        const rev=st.reveal,spyWin=(rev.winner==="spy");
        const rows=ids.map(id=>({id,pts:+(st.scores?.[id]||0),delta:+(rev.roundPts?.[id]||0)})).sort((a,b)=>b.pts-a.pts);
        sfMount('<div class="tvp-stage th-sf">'+topbar
          +'<div class="sf-debrief '+(spyWin?'spy-win':'')+'"><span class="'+(spyWin?'sf-stamp-red':'sf-stamp-green')+'">'+(spyWin?'SPY VICTORY':'LOCALS VICTORY')+'</span>'
          +'<h2 style="font-size:clamp(28px,4vw,42px)">'+rev.locIco+' '+bgEsc(rev.locName)+'</h2></div>'
          +'<div class="tvp-slots-grid">'+rows.map(row=>{
            const wasSpy=(rev.spyUids||[]).includes(row.id);
            return '<div class="tvp-slot tvp-flip-in '+(wasSpy?'special':'locked')+'" style="'+(wasSpy?'border-color:#ef4444;background:rgba(127,29,29,.42)':'')+'">'
              +'<div class="tvp-slot-who"><span class="tvp-slot-av">'+(sfOnPhoto(row.id)?'<img src="'+bgEsc(sfOnPhoto(row.id))+'" alt="">':bgEsc(sfOnName(row.id)[0]))+'</span><span class="tvp-slot-name">'+bgEsc(sfOnName(row.id))+'</span></div>'
              +'<b style="font-size:15px;color:'+(wasSpy?'#fca5a5':'#86efac')+'">'+bgEsc(rev.rolesMap?.[row.id]||(wasSpy?"🕵️ SPY":"Local"))+'</b>'
              +'<span class="tvp-tv-spod-pts">'+row.pts+' pts'+(row.delta?' (+'+row.delta+')':'')+'</span>'
            +'</div>';
          }).join("")+'</div>'
          +(sfHost?'<button type="button" class="sf-btn-gold" style="max-width:380px;margin:0 auto" data-sf="on-next">'+(maxR&&r>=maxR?'🏆 Show Final Podium':'➡️ Next Round')+'</button>':'')
          +'</div>');
        return;
      }
    }

    if(st.phase==="briefing"){
      const pubRdy=st.readyMap||sfOnReadyMap||{};
      const rdyCnt=ids.filter(id=>pubRdy[id]).length;
      const iReady=Boolean(pubRdy[H.uid]||(sfOnReadyMap&&sfOnReadyMap[H.uid]));
      sfMount(
        '<div class="sf-arena '+arenaTh+'">'+hud
          +'<div style="text-align:center"><small style="font-size:10.5px;font-weight:950;letter-spacing:1.8px;color:#4ade80">PHASE 1 · CLASSIFIED BRIEFING</small><h2 style="font-size:22px;margin:3px 0 4px">Inspect Your Dossier</h2><p class="idg-small" style="margin:0">Hold the folder below to secretly memorize your location &amp; role.</p></div>'
          +dossierCard(false)
          +(iReady
            ?'<div class="cah-wait-box" style="border-color:#4ade8066"><b>✓ Ready! Waiting for other agents ('+rdyCnt+'/'+ids.length+')</b></div>'
            :'<button type="button" class="sf-btn-gold" data-sf="on-ready">✓ I Memorized My Dossier — Ready!</button>')
          +'<div class="sec" style="margin:0;padding:10px"><h3><span>Readiness</span><span>'+rdyCnt+' / '+ids.length+'</span></h3>'
            +ids.map(id=>'<div class="idg-player" style="padding:7px 9px"><img class="idg-avatar" style="width:34px;height:34px" src="'+bgEsc(sfOnPhoto(id))+'" alt=""><b>'+bgEsc(sfOnName(id))+'</b><span style="margin-left:auto;font-size:12px;font-weight:900;color:'+(pubRdy[id]?'#4ade80':'#94a3b8')+'">'+(pubRdy[id]?'✓ Ready':'Peeking…')+'</span></div>').join("")
          +'</div>'
          +(sfHost?'<button type="button" class="sf-btn-dark" data-sf="on-force-start">⚡ Start Clock Now</button>':'')
        +'</div>'
      );
      return;
    }

    if(st.phase==="playing"){
      const myAccUsed=Boolean(st.accusedUsed&&st.accusedUsed[H.uid]);
      const crossedCnt=boardLocs.filter(l=>sfLocMarks[l.id]===1).length;
      const leftCnt=boardLocs.length-crossedCnt;
      const askerId=st.firstAskerUid||ids[0];
      sfMount(
        '<div class="sf-arena '+arenaTh+'">'+hud
          +'<div class="sf-asker-bar"><div class="sf-asker-av">'+(sfOnPhoto(askerId)?'<img src="'+bgEsc(sfOnPhoto(askerId))+'" alt="">':bgEsc(sfOnName(askerId)[0]))+'</div><div class="sf-asker-copy"><small>🎤 STARTING INTERROGATOR</small><b>'+bgEsc(sfOnName(askerId))+' asks the first question!</b></div></div>'
          +(st.lastNotice?'<div class="adm-status warn" style="margin:0;padding:7px 10px;font-size:12.5px">'+bgEsc(st.lastNotice)+'</div>':'')
          +dossierCard(true)
          +'<button type="button" class="sf-tac-btn" data-sf="tac-open">🔐 Open Field Kit (Prompts &amp; Tools)</button>'
          +'<div class="sf-tabs">'
            +'<button type="button" class="sf-tab '+(sfTab==="locs"?'on':'')+'" data-sf="tab" data-v="locs">🗺️ Board ('+leftCnt+'/'+boardLocs.length+')</button>'
            +'<button type="button" class="sf-tab '+(sfTab==="players"?'on':'')+'" data-sf="tab" data-v="players">👥 Suspects ('+ids.length+')</button>'
          +'</div>'
          +(sfTab==="locs"?(
            '<div><div style="display:flex;align-items:center;justify-content:space-between;margin:0 2px 6px"><span class="idg-small">Tap: Cross Out → ⭐ Pin → Clear</span><button type="button" class="chip" style="padding:3px 9px;font-size:11px" data-sf="clear-marks">↺ Reset</button></div>'
            +sfLocGridHtml(boardLocs,"deduce",st.usedLocs,"",isMix)+'</div>'
          ):(
            '<div><p class="idg-small" style="margin:0 0 6px">'+(myAccUsed?'You already used your 1× Accusation this round.':'You have <b>1 Accusation</b> left this round — pauses the clock for a unanimous vote!')+'</p>'
            +ids.map(id=>{
              const note=sfPlayerNotes[id]||0;
              const nCls=note===1?'n-clear':(note===2?'n-sus':(note===3?'n-spy':''));
              const nTxt=note===1?'✓ Clear':(note===2?'? Sus':(note===3?'🕵️ Spy!':'Note'));
              const pts=+(st.scores?.[id]||0);
              return '<div class="sf-prow">'
                +'<div class="sf-pav">'+(sfOnPhoto(id)?'<img src="'+bgEsc(sfOnPhoto(id))+'" alt="">':bgEsc(sfOnName(id)[0]))+'</div>'
                +'<div class="sf-pmeta"><b>'+bgEsc(sfOnName(id))+(id===H.uid?' (You)':'')+'</b><small>⭐ '+pts+' pts'+(st.accusedUsed?.[id]?' · Accuse used':'')+'</small></div>'
                +(id!==H.uid?'<button type="button" class="sf-note-btn '+nCls+'" data-sf="note-p" data-v="'+id+'">'+nTxt+'</button><button type="button" class="sf-acc-btn" data-sf="on-accuse" data-v="'+id+'" '+(myAccUsed?'disabled':'')+'>✋ Accuse</button>':'<span class="chip" style="padding:4px 9px;font-size:11px">You</span>')
              +'</div>';
            }).join("")+'</div>'
          ))
          +(sfHost?'<button type="button" class="sf-btn-dark" data-sf="on-force-timeup">⏰ End Clock &amp; Go to Final Vote</button>':'')
        +'</div>'
      );
      sfSyncOnClock();
      return;
    }

    if(st.phase==="accuse"&&st.accuse){
      const acc=st.accuse;
      const voters=ids.filter(id=>id!==acc.targetUid);
      const pubAV=st.accVotedMap||{};
      const vCnt=voters.filter(id=>pubAV[id]||(sfOnVotes&&sfOnVotes[id]?.vote)).length;
      const isTarget=(H.uid===acc.targetUid);
      const myV=sfOnVotes?.[H.uid]?.vote||sfOnMyVote||"";
      sfMount(
        '<div class="sf-arena is-accuse">'+hud
          +'<div class="sf-trial-box">'
            +'<span class="sf-stamp-red">CLOCK PAUSED · UNANIMOUS TRIAL</span>'
            +'<h3>⚖️ '+bgEsc(sfOnName(acc.accuserUid))+' accuses '+bgEsc(sfOnName(acc.targetUid))+'!</h3>'
            +'<div style="margin:8px auto;width:72px;height:72px;border-radius:18px;overflow:hidden;border:3px solid #f59e0b;background:#1e293b">'
              +(sfOnPhoto(acc.targetUid)?'<img src="'+bgEsc(sfOnPhoto(acc.targetUid))+'" style="width:100%;height:100%;object-fit:cover" alt="">':'<div style="display:grid;place-items:center;height:100%;font-size:28px;font-weight:1000">'+bgEsc(sfOnName(acc.targetUid)[0])+'</div>')
            +'</div>'
            +'<p class="idg-small" style="margin:4px 0 0;color:#fde68a">All '+voters.length+' other players must vote <b>GUILTY</b> to convict. Spies cannot guess during a trial!</p>'
            +(isTarget?(
              '<div class="cah-wait-box" style="margin-top:10px;border-color:#f59e0b88"><b>🤐 You are on trial!</b><div class="idg-small" style="margin-top:4px">Keep your poker face — '+vCnt+'/'+voters.length+' votes locked in.</div></div>'
            ):(
              '<div class="sf-vote-2col">'
                +'<button type="button" class="sf-vbtn guilty '+(myV==="guilty"?'sel':'')+'" data-sf="on-acc-vote" data-v="guilty">👍 GUILTY (SPY)</button>'
                +'<button type="button" class="sf-vbtn innocent '+(myV==="innocent"?'sel':'')+'" data-sf="on-acc-vote" data-v="innocent">👎 NOT GUILTY</button>'
              +'</div>'
              +'<p class="idg-small" style="margin:8px 0 0">'+(myV?'✓ You voted <b>'+myV.toUpperCase()+'</b> — ':'')+'Votes in: <b>'+vCnt+' / '+voters.length+'</b></p>'
            ))
          +'</div>'
          +dossierCard(true)
        +'</div>'
      );
      return;
    }

    if(st.phase==="spy-guess"){
      const isGuessing=(H.uid===st.spyGuessUid);
      const pts=(isMix&&boardLocs.length>=40)?5:4;
      sfMount(
        '<div class="sf-arena is-spyguess">'+hud
          +'<div class="sf-trial-box" style="border-color:#ef4444;background:linear-gradient(155deg,#4f0f1d,#140a16)">'
            +'<span class="sf-stamp-red">SPY REVEALED!</span>'
            +'<h3>'+spInfo.ico+' '+bgEsc(sfOnName(st.spyGuessUid))+' REVEALED AS SPY!</h3>'
            +'<p class="idg-small" style="margin:0;color:#fecdd3">'+(isGuessing?'Pick the secret location below to win <b>+'+pts+' points</b>!':'Hold your breath — '+bgEsc(sfOnName(st.spyGuessUid))+' is selecting their location guess…')+'</p>'
          +'</div>'
          +(isGuessing?(
            '<div>'+sfLocGridHtml(boardLocs,"guess",st.usedLocs,sfOnGuessPick,isMix)
            +'<button type="button" class="sf-btn-red" style="margin-top:10px" data-sf="on-spy-guess-go" '+(!sfOnGuessPick?'disabled':'')+'>🎯 Lock In Location Guess</button></div>'
          ):(
            '<div class="cah-wait-box" style="border-color:#ef444488"><div style="font-size:34px;margin-bottom:4px">🎯</div><b>Waiting for '+bgEsc(sfOnName(st.spyGuessUid))+' to guess…</b></div>'
          ))
        +'</div>'
      );
      return;
    }

    if(st.phase==="final-vote"){
      const pubFV=st.votedMap||{};
      const vCnt=ids.filter(id=>pubFV[id]||(sfOnVotes&&sfOnVotes[id]?.targetUid)).length;
      const myPick=sfOnVotes?.[H.uid]?.targetUid||sfOnFinalPick||"";
      sfMount(
        '<div class="sf-arena is-accuse">'+hud
          +'<div class="sf-trial-box">'
            +'<span class="sf-stamp-red">TIME’S UP · FINAL VERDICT</span>'
            +'<h3>⏰ Point at the Spy!</h3>'
            +'<p class="idg-small" style="margin:0;color:#fde68a">Discuss briefly, then lock in who you believe is the Spy. Ties let Spies escape (+2 pts)!</p>'
          +'</div>'
          +'<div>'
            +ids.map(id=>{
              const self=(id===H.uid);
              const on=(myPick===id);
              return '<button type="button" class="nhie-pick '+(on?'on':'')+'" data-sf="on-final-pick" data-v="'+id+'" '+(self?'disabled':'')+'>'
                +'<img class="idg-avatar" style="width:42px;height:42px" src="'+bgEsc(sfOnPhoto(id))+'" alt="">'
                +'<b>'+bgEsc(sfOnName(id))+(self?' (You)':'')+'</b>'
                +'<span class="nhie-pick-tag">'+(on?'🎯 Selected':(self?'Can’t pick self':'Vote'))+'</span>'
              +'</button>';
            }).join("")
          +'</div>'
          +'<p class="idg-small" style="text-align:center;margin:0">Votes locked in: <b>'+vCnt+' / '+ids.length+'</b></p>'
          +(sfHost?'<button type="button" class="sf-btn-gold" data-sf="on-force-final">⚡ Reveal Verdict Now</button>':'')
        +'</div>'
      );
      return;
    }

    if(st.phase==="reveal"&&st.reveal){
      const rev=st.reveal;
      const spyWin=(rev.winner==="spy");
      const spyNames=(rev.spyUids||[]).map(id=>sfOnName(id)).join(" & ");
      const guessPts=4+(+rev.hardcoreBonus||0);
      const revPk=SF_PACKS_MAP[rev.locPack||"classic"];
      const reasonTxt=rev.reason==="spy-guessed"?("🕵️ "+sfOnName(rev.spyGuessUid||rev.spyUids?.[0])+" nailed "+rev.locName+"! (+"+guessPts+" pts"+(rev.hardcoreBonus?" Multiverse Bonus!":"")+")")
        :rev.reason==="spy-wrong"?("💥 "+sfOnName(rev.spyGuessUid||rev.spyUids?.[0])+" guessed “"+rev.guessedLocName+"” — WRONG! Locals win!")
        :rev.reason==="accuse-caught"?("🎯 Unanimous conviction! "+sfOnName(rev.convictedUid)+" was a Spy!")
        :rev.reason==="accuse-innocent"?("😱 Unanimous blunder! "+sfOnName(rev.convictedUid)+" was INNOCENT — Spy scores +4 pts!")
        :rev.reason==="timeup-caught"?("⏰ Time’s up — group caught "+sfOnName(rev.convictedUid)+" (Spy)!")
        :rev.reason==="timeup-innocent"?("⏰ Time’s up — group convicted innocent "+sfOnName(rev.convictedUid)+"! Spy scores +4 pts!")
        :"⏰ Vote tied! "+spyNames+" slipped away into the shadows (+2 pts)!";
      const rows=ids.map(id=>({id,pts:+(st.scores?.[id]||0),delta:+(rev.roundPts?.[id]||0)})).sort((a,b)=>b.pts-a.pts);
      sfMount(
        '<div class="sf-arena '+arenaTh+'">'+hud
          +'<div class="sf-debrief '+(spyWin?'spy-win':'')+'">'
            +'<span class="'+(spyWin?'sf-stamp-red':'sf-stamp-green')+'">'+(spyWin?'SPY VICTORY':'LOCALS VICTORY')+'</span>'
            +(revPk&&isMix?'<div style="margin-top:5px"><span class="sf-ed-tag p-'+rev.locPack+'" style="font-size:10px;padding:2px 8px">'+revPk.ico+' '+revPk.name+'</span></div>':'')
            +(rev.locEra?'<div style="margin-top:4px"><span class="sf-era-pill">⏳ '+bgEsc(rev.locEra)+'</span></div>':'')
            +'<h2>'+rev.locIco+' '+bgEsc(rev.locName)+'</h2>'
            +'<p>'+bgEsc(reasonTxt)+'</p>'
          +'</div>'
          +'<div class="sec" style="margin:0"><h3><span>📋 Declassified Roles</span><span>Round '+r+'</span></h3>'
            +rows.map(row=>{
              const wasSpy=(rev.spyUids||[]).includes(row.id);
              const roleStr=rev.rolesMap?.[row.id]||(wasSpy?"🕵️ SPY":"Local");
              return '<div class="sf-prow" style="'+(wasSpy?'border-color:#ef4444;background:#260d16':'')+'">'
                +'<div class="sf-pav">'+(sfOnPhoto(row.id)?'<img src="'+bgEsc(sfOnPhoto(row.id))+'" alt="">':bgEsc(sfOnName(row.id)[0]))+'</div>'
                +'<div class="sf-pmeta"><b>'+bgEsc(sfOnName(row.id))+'</b><small style="color:'+(wasSpy?'#fca5a5':'#86efac')+'">'+bgEsc(roleStr)+(rev.firstSpyAccuser===row.id&&!spyWin?' · 🔎 +1 First Accuser':'')+'</small></div>'
                +'<div style="text-align:right"><b style="color:#fde047;font-size:15px">'+row.pts+' pts</b>'+(row.delta?'<div style="font-size:11px;font-weight:950;color:#4ade80">+'+row.delta+'</div>':'')+'</div>'
              +'</div>';
            }).join("")
          +'</div>'
          +(sfHost
            ?'<button type="button" class="sf-btn-gold" data-sf="on-next">'+(maxR&&r>=maxR?'🏆 Show Final Podium':'➡️ Next Round (Round '+(r+1)+')')+'</button>'
            :'<p class="idg-small" style="text-align:center">Waiting for host to start the next mission…</p>')
        +'</div>'
      );
      return;
    }

    if(st.phase==="finished"){
      const rows=ids.map(id=>({id,pts:+(st.scores?.[id]||0),st:st.stats?.[id]||{}})).sort((a,b)=>b.pts-a.pts);
      const top=rows[0]?.pts||0;
      const winners=rows.filter(x=>x.pts===top);
      sfMount(
        '<div class="b-winner"><div>🏆</div><p>'+(winners.length>1?'JOINT CHAMPIONS':'SPYFALL CHAMPION')+'</p><h1>'+bgEsc(winners.map(w=>sfOnName(w.id)).join(" & "))+'</h1><p class="b-winner-caption">'+top+' points across '+(+st.round||1)+' missions!</p></div>'
        +'<div class="sec"><h3><span>Final Standings</span><span>'+(+st.round||1)+' Rounds</span></h3>'
          +rows.map((row,i)=>'<div class="idg-score-row"><b>'+(i+1)+'.</b><img class="idg-avatar" style="width:38px;height:38px" src="'+bgEsc(sfOnPhoto(row.id))+'" alt=""><div><b>'+bgEsc(sfOnName(row.id))+'</b><div class="idg-small">🕵️ '+(row.st.spyWins||0)+' spy wins · 🔎 '+(row.st.caughtSpies||0)+' catches</div></div><span class="idg-score-num">'+row.pts+'</span></div>').join("")
        +'</div>'
        +(sfHost?'<button type="button" class="sf-btn-gold" data-sf="on-rematch">🔄 Play New Match</button><button type="button" class="sf-btn-dark" data-sf="on-lobby">Back to Lobby</button>':'')
      );
      return;
    }
  }

  if(sfScreen==="off-setup"){
    const totalCnt=sfGetFullPool(sfPackIds,sfCustomLocs,sfOrig27Only).length;
    sfMount(
      '<div class="sf-hero"><div class="sf-hero-thumb">'+thumbHtml+'</div><div class="sf-hero-copy"><small>PASS &amp; PLAY · 3–12 AGENTS</small><b>SPYFALL</b><p>Pick any edition or mix all 4 seamlessly — pass the phone to peek at roles, then interrogate around the table!</p></div></div>'
      +'<div class="sec"><h3><span>Agents ('+sfOffNames.length+'/12)</span><button type="button" class="chip" style="padding:4px 10px;font-size:12px" data-sf="off-addp" '+(sfOffNames.length>=12?'disabled':'')+'>+ Add Agent</button></h3>'
        +sfOffNames.map((nm,i)=>'<div class="row"><input data-sf-pname="'+i+'" value="'+bgEsc(nm)+'" placeholder="Agent '+(i+1)+'" maxlength="20">'+(sfOffNames.length>3?'<button type="button" class="ib" data-sf="off-delp" data-i="'+i+'">✕</button>':'')+'</div>').join("")
      +'</div>'
      +'<div class="sec"><h3><span>Editions (Tap Multiple to Mix!)</span><span>'+totalCnt+' places</span></h3>'
        +sfPackShelfHtml(sfPackIds,true,"tog-pack","preset-pack","mix-size",sfMixBoardSize,sfOrig27Only,"tog-27")
      +'</div>'
      +'<div class="sec"><h3><span>Mission Options</span></h3>'
        +'<div class="chips">'+[300,360,480,600,720].map(s=>'<button type="button" class="chip '+(sfDuration===s?'on':'')+'" data-sf="dur" data-v="'+s+'">⏱️ '+(s/60)+'m</button>').join("")+'</div>'
        +'<div class="chips" style="margin-top:8px">'+[1,3,5,7,0].map(r=>'<button type="button" class="chip '+(sfRounds===r?'on':'')+'" data-sf="rounds" data-v="'+r+'">'+(r?r+' Rds':'∞ Rds')+'</button>').join("")+'</div>'
        +'<div class="chips" style="margin-top:8px">'
          +'<button type="button" class="chip '+(sfShowRoles?'on':'')+'" data-sf="tog-roles">🎭 Roles: '+(sfShowRoles?'ON':'OFF')+'</button>'
          +'<button type="button" class="chip '+(sfSpyCount===1?'on':'')+'" data-sf="spies" data-v="1">1 Spy</button>'
          +'<button type="button" class="chip '+(sfSpyCount===2?'on':'')+'" data-sf="spies" data-v="2">2 Spies (5+P)</button>'
          +(sfSpyCount===2?'<button type="button" class="chip '+(sfSpyCoop?'on':'')+'" data-sf="tog-coop">🤝 Partners: '+(sfSpyCoop?'ON':'OFF')+'</button>':'')
          +'<button type="button" class="chip" data-sf="custom-open">✍️ Custom ('+sfCustomLocs.length+')</button>'
        +'</div>'
      +'</div>'
      +'<button type="button" class="sf-btn-gold" data-sf="off-start">🚀 Start Offline Spyfall</button>'
    );
    return;
  }

  if(sfScreen==="off-play"&&sfOff){
    const g=sfOff;
    const isMix=sfIsMixed(g.packIds);
    const arenaTh=sfArenaTheme(g.packIds);
    const boardLocs=sfGetBoardLocs(g.boardIds,g.packIds,g.customLocs,g.orig27Only);
    const hud='<div class="sf-hud">'
      +'<span class="sf-round-tag">R'+g.round+(g.maxRounds?'/'+g.maxRounds:'')+' · '+bgEsc(isMix?'🌀 MIX':(SF_PACKS_MAP[g.packIds[0]]?.ico+' '+SF_PACKS_MAP[g.packIds[0]]?.shortName))+'</span>'
      +'<span class="sf-clock-pill '+(g.phase!=="playing"||g.paused?'paused':(g.remainingMs<=30000?'crit':(g.remainingMs<=90000?'warn':'')))+'">⏱️ <span id="sf-clock-txt">'+sfFmtClock(g.remainingMs)+'</span></span>'
    +'</div>';

    if(g.phase==="deal"){
      const nm=g.players[g.dealIdx];
      const info=g.roles[nm]||{};
      const spInfo=sfSpyTitleFor(g.packIds,info.spyIdx||0);
      const locPk=SF_PACKS_MAP[g.loc.pack||"classic"]||SF_PACKS[0];
      sfMount(
        '<div class="sf-arena '+arenaTh+'">'+hud
          +'<div style="text-align:center"><small style="font-size:11px;font-weight:950;letter-spacing:1.8px;color:#fde047">SECRET DEAL · '+(g.dealIdx+1)+' OF '+g.players.length+'</small><h2 style="font-size:28px;margin:4px 0">Pass to '+bgEsc(nm)+'</h2></div>'
          +(g.revealed?(
            '<div class="sf-dossier holding '+(info.isSpy?(spInfo.isJoker?'is-joker':'is-spy'):'is-local')+'" style="cursor:default">'
              +'<div class="sf-d-rev" style="display:flex">'
                +(info.isSpy
                  ?'<span class="sf-stamp-red">'+spInfo.stamp+'</span><div class="sf-loc-big" style="color:'+(spInfo.isJoker?'#e9d5ff':'#fca5a5')+'">'+spInfo.ico+' YOU ARE '+spInfo.title+'</div><div class="sf-role-pill" style="background:rgba(239,68,68,.2);border-color:#ef4444;color:#fecaca">📍 Location: UNKNOWN</div>'
                    +(info.partnerName?'<div class="sf-partner-pill">🤝 Secret Partner: '+bgEsc(info.partnerName)+'</div>':'')
                    +'<p class="idg-small" style="margin:4px 0 0;color:#fecdd3">Blend in and deduce the secret location!</p>'
                  :'<span class="sf-stamp-green">'+locPk.ico+' '+locPk.localLabel.toUpperCase()+'</span>'
                    +(g.loc.era?'<span class="sf-era-pill">⏳ ERA: '+bgEsc(g.loc.era)+'</span>':'')
                    +'<div class="sf-loc-big">'+g.loc.ico+' '+bgEsc(g.loc.name)+'</div>'
                    +(g.showRoles?'<div class="sf-role-pill">🎭 '+locPk.roleNoun+': '+bgEsc(info.role)+'</div>':'')
                    +'<p class="idg-small" style="margin:4px 0 0;color:#bbf7d0">Ask subtle questions to spot the Spy!</p>')
              +'</div>'
            +'</div>'
            +'<button type="button" class="sf-btn-gold" data-sf="off-next-deal">'+(g.dealIdx+1<g.players.length?'🔒 Hide &amp; Pass to '+bgEsc(g.players[g.dealIdx+1]):'🔒 Hide &amp; Start Clock!')+'</button>'
          ):(
            '<div class="sf-dossier" data-sf="off-peek">'
              +'<div class="sf-d-cov"><div style="font-size:44px">📁</div><b style="color:#fde047;font-size:18px">I’m '+bgEsc(nm)+' — Tap to View Dossier</b><small style="color:#94a3b8">Make sure nobody else is looking!</small></div>'
            +'</div>'
          ))
        +'</div>'
      );
      return;
    }

    if(g.phase==="playing"){
      sfMount(
        '<div class="sf-arena '+arenaTh+'">'+hud
          +'<div class="sf-asker-bar"><div class="sf-asker-av">'+bgEsc(g.firstAsker[0].toUpperCase())+'</div><div class="sf-asker-copy"><small>🎤 INTERROGATION LIVE</small><b>'+bgEsc(g.firstAsker)+' asks first!</b></div><button type="button" class="chip" style="padding:5px 10px;font-size:12px" data-sf="off-pause">'+(g.paused?'▶ Resume':'⏸ Pause')+'</button></div>'
          +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'
            +'<button type="button" class="sf-btn-gold" style="font-size:14px;padding:11px 8px" data-sf="off-open-acc">✋ Accuse Suspect</button>'
            +'<button type="button" class="sf-btn-red" style="font-size:14px;padding:11px 8px" data-sf="off-open-guess">🕵️ Spy Guess</button>'
          +'</div>'
          +'<div style="display:flex;align-items:center;justify-content:space-between;margin:2px 2px 0"><span class="idg-small">🗺️ Board ('+boardLocs.length+' places · Tap to cross off)</span><button type="button" class="chip" style="padding:3px 9px;font-size:11px" data-sf="clear-marks">↺ Reset</button></div>'
          +sfLocGridHtml(boardLocs,"deduce",g.usedLocs,"",isMix)
          +'<button type="button" class="sf-tac-btn" data-sf="tac-open">💡 Question Prompts &amp; Tips</button>'
          +'<button type="button" class="sf-btn-dark" data-sf="off-go-final">⏰ End Clock &amp; Final Vote</button>'
        +'</div>'
      );
      sfSyncOffClock();
      return;
    }

    if(g.phase==="accuse"){
      sfMount(
        '<div class="sf-arena is-accuse">'+hud
          +'<div class="sf-trial-box">'
            +'<span class="sf-stamp-red">CLOCK PAUSED · UNANIMOUS ACCUSATION</span>'
            +'<h3>✋ Who is being accused?</h3>'
            +'<p class="idg-small" style="margin:0 0 10px;color:#fde68a">Pick the suspect, then everyone else votes thumbs-up/down out loud. Only convict if 100% unanimous!</p>'
            +'<div class="chips" style="justify-content:center">'
              +g.players.map(nm=>'<button type="button" class="chip '+(sfOffAccTarget===nm?'on':'')+'" data-sf="off-acc-pick" data-v="'+bgEsc(nm)+'">'+bgEsc(nm)+'</button>').join("")
            +'</div>'
            +(sfOffAccTarget?(
              '<div class="sf-vote-2col" style="margin-top:14px">'
                +'<button type="button" class="sf-vbtn guilty" data-sf="off-acc-convict">⚖️ Unanimous Guilty</button>'
                +'<button type="button" class="sf-vbtn innocent" data-sf="off-acc-fail">👎 Not Unanimous</button>'
              +'</div>'
            ):'')
          +'</div>'
          +'<button type="button" class="sf-btn-dark" data-sf="off-resume">← Back to Clock</button>'
        +'</div>'
      );
      return;
    }

    if(g.phase==="spy-guess"){
      const pts=(isMix&&boardLocs.length>=40)?5:4;
      sfMount(
        '<div class="sf-arena is-spyguess">'+hud
          +'<div class="sf-trial-box" style="border-color:#ef4444;background:linear-gradient(155deg,#4f0f1d,#140a16)">'
            +'<span class="sf-stamp-red">SPY REVEALED!</span>'
            +'<h3>🕵️ Spy: Pick the Secret Location!</h3>'
            +'<p class="idg-small" style="margin:0;color:#fecdd3">Right guess = Spy wins (+'+pts+' pts). Wrong guess = Locals win (+1 pt each)!</p>'
          +'</div>'
          +sfLocGridHtml(boardLocs,"guess",g.usedLocs,sfOffGuessPick,isMix)
          +'<button type="button" class="sf-btn-red" data-sf="off-guess-go" '+(!sfOffGuessPick?'disabled':'')+'>🎯 Lock In Guess</button>'
          +'<button type="button" class="sf-btn-dark" data-sf="off-resume">Cancel &amp; Resume</button>'
        +'</div>'
      );
      return;
    }

    if(g.phase==="final-vote"){
      sfMount(
        '<div class="sf-arena is-accuse">'+hud
          +'<div class="sf-trial-box">'
            +'<span class="sf-stamp-red">TIME’S UP · FINAL VOTE</span>'
            +'<h3>⏰ Point on 3! Who got convicted?</h3>'
            +'<p class="idg-small" style="margin:0 0 10px;color:#fde68a">Tap the player with the most votes (or tap Tie if nobody got a clear majority).</p>'
            +'<div class="chips" style="justify-content:center">'
              +g.players.map(nm=>'<button type="button" class="chip '+(sfOffFinalPick===nm?'on':'')+'" data-sf="off-fin-pick" data-v="'+bgEsc(nm)+'">'+bgEsc(nm)+'</button>').join("")
            +'</div>'
          +'</div>'
          +'<button type="button" class="sf-btn-gold" data-sf="off-fin-convict" '+(!sfOffFinalPick?'disabled':'')+'>⚖️ Convict '+bgEsc(sfOffFinalPick||'Selected Player')+'</button>'
          +'<button type="button" class="sf-btn-dark" data-sf="off-fin-tie">🤝 Tie / No Conviction (Spies Escape +2 pts)</button>'
        +'</div>'
      );
      return;
    }

    if(g.phase==="reveal"&&g.reveal){
      const rev=g.reveal;
      const spyWin=(rev.winner==="spy");
      const revPk=SF_PACKS_MAP[g.loc.pack||"classic"];
      const rows=g.players.map(nm=>({nm,pts:g.scores[nm]||0,delta:rev.roundPts[nm]||0})).sort((a,b)=>b.pts-a.pts);
      sfMount(
        '<div class="sf-arena '+arenaTh+'">'+hud
          +'<div class="sf-debrief '+(spyWin?'spy-win':'')+'">'
            +'<span class="'+(spyWin?'sf-stamp-red':'sf-stamp-green')+'">'+(spyWin?'SPY VICTORY':'LOCALS VICTORY')+'</span>'
            +(revPk&&isMix?'<div style="margin-top:5px"><span class="sf-ed-tag p-'+g.loc.pack+'" style="font-size:10px;padding:2px 8px">'+revPk.ico+' '+revPk.name+'</span></div>':'')
            +(g.loc.era?'<div style="margin-top:4px"><span class="sf-era-pill">⏳ '+bgEsc(g.loc.era)+'</span></div>':'')
            +'<h2>'+g.loc.ico+' '+bgEsc(g.loc.name)+'</h2>'
            +'<p>'+bgEsc(rev.summary||"")+'</p>'
          +'</div>'
          +'<div class="sec" style="margin:0"><h3><span>📋 Declassified Roles</span><span>Round '+g.round+'</span></h3>'
            +rows.map(row=>{
              const sIdx=g.spies.indexOf(row.nm);
              const wasSpy=(sIdx!==-1);
              const spI=wasSpy?sfSpyTitleFor(g.packIds,sIdx):null;
              const roleStr=wasSpy?(spI.ico+" "+spI.title):(g.roles[row.nm]?.role||"Local");
              return '<div class="sf-prow" style="'+(wasSpy?'border-color:#ef4444;background:#260d16':'')+'">'
                +'<div class="sf-pav">'+bgEsc(row.nm[0].toUpperCase())+'</div>'
                +'<div class="sf-pmeta"><b>'+bgEsc(row.nm)+'</b><small style="color:'+(wasSpy?'#fca5a5':'#86efac')+'">'+bgEsc(roleStr)+'</small></div>'
                +'<div style="text-align:right"><b style="color:#fde047;font-size:15px">'+row.pts+' pts</b>'+(row.delta?'<div style="font-size:11px;font-weight:950;color:#4ade80">+'+row.delta+'</div>':'')+'</div>'
              +'</div>';
            }).join("")
          +'</div>'
          +'<button type="button" class="sf-btn-gold" data-sf="off-next">'+(g.maxRounds&&g.round>=g.maxRounds?'🏆 Final Podium':'➡️ Next Mission (Round '+(g.round+1)+')')+'</button>'
        +'</div>'
      );
      return;
    }

    if(g.phase==="finished"){
      const rows=g.players.map(nm=>({nm,pts:g.scores[nm]||0,st:g.stats[nm]||{}})).sort((a,b)=>b.pts-a.pts);
      const top=rows[0]?.pts||0;
      const winners=rows.filter(x=>x.pts===top).map(x=>x.nm);
      sfMount(
        '<div class="b-winner"><div>🏆</div><p>'+(winners.length>1?'JOINT CHAMPIONS':'SPYFALL CHAMPION')+'</p><h1>'+bgEsc(winners.join(" & "))+'</h1><p class="b-winner-caption">'+top+' points across '+g.round+' rounds!</p></div>'
        +'<div class="sec"><h3>Final Standings</h3>'
          +rows.map((r,i)=>'<div class="idg-score-row"><b>'+(i+1)+'.</b><b>'+bgEsc(r.nm)+'</b><span class="idg-score-num">'+r.pts+'</span></div>').join("")
        +'</div>'
        +'<button type="button" class="sf-btn-gold" data-sf="off-start">🔄 Play Again</button>'
        +'<button type="button" class="sf-btn-dark" data-sf="off-setup">Change Players / Editions</button>'
      );
      return;
    }
  }
}

function sfStartHold(e){
  const el=e.target.closest("[data-sfhold]");
  if(!el)return;
  e.preventDefault();
  if(sfHoldPeek)return;
  sfHoldPeek=true;
  window.CHIF_SFX?.play("cardFlip");
  el.classList.add("holding");
}
function sfEndHold(){
  if(!sfHoldPeek)return;
  sfHoldPeek=false;
  const el=app.querySelector("[data-sfhold]");
  if(el)el.classList.remove("holding");
}
document.addEventListener("pointerdown",sfStartHold,true);
document.addEventListener("pointerup",sfEndHold,true);
document.addEventListener("pointercancel",sfEndHold,true);
document.addEventListener("touchend",sfEndHold,true);
document.addEventListener("touchcancel",sfEndHold,true);
window.addEventListener("blur",sfEndHold);

CHIF.input.onInput(["#sf-cloc-name", "#sf-cloc-roles", "#sf-join-code", "#sf-loc-search", "data-sf-gmode", "data-sf-gsel", "data-sf-pname"],e=>{
  const t=e.target;
  if(t.id==="sf-join-code"){sfOnJoinCode=t.value.toUpperCase();return}
  if(t.id==="sf-cloc-name"){sfDraftLocName=t.value;return}
  if(t.id==="sf-cloc-roles"){sfDraftLocRoles=t.value;return}
  if(t.id==="sf-loc-search"){
    e.stopImmediatePropagation();
    sfSearchTxt=t.value;
    const gridEl=document.getElementById("sf-loc-grid");
    if(gridEl){
      const tmp=document.createElement("div");
      const activePools=(sfScreen==="off-play"&&sfOff)?sfOff.packs:(sfOnState?.packs||["classic"]);
      const usedIds=(sfScreen==="off-play"&&sfOff)?sfOff.usedLocIds:(sfOnState?.usedLocIds||[]);
      tmp.innerHTML=sfLocGridHtml(sfGetPool(activePools),gridEl.dataset.sfGmode||"deduce",gridEl.dataset.sfGsel||"",usedIds);
      const nextGrid=tmp.querySelector("#sf-loc-grid");
      if(nextGrid)gridEl.innerHTML=nextGrid.innerHTML;
    }
    return;
  }
  if(t.dataset?.sfPname!==undefined){sfOffNames[+t.dataset.sfPname]=t.value;return}
},true);

function sfTogglePackList(cur,pid){
  const arr=sfNormPacks(cur);
  if(arr.includes(pid)){
    if(arr.length===1)return arr;
    return arr.filter(x=>x!==pid);
  }
  return [...arr,pid];
}

CHIF.input.onClick(["data-sf", "data-sfhome"],async e=>{
  const hBtn=e.target.closest("[data-sfhome]");
  if(hBtn){e.preventDefault();e.stopImmediatePropagation();sfOpenGame();return}
  const b=e.target.closest("[data-sf]");
  if(!b)return;
  const a=b.dataset.sf;
  if((a==="how-close"||a==="custom-close"||a==="tac-close")&&b.classList.contains("idg-modal")&&e.target!==b)return;
  e.preventDefault();e.stopImmediatePropagation();
  sfErr="";
  try{
    if(a==="home"){
      if(sfRoom){
        if(!(await CHIF.ui.confirm(sfHost?"Leave and close this Spyfall room for everyone?":"Leave this Spyfall room?")))return;
        if(sfHost)await update(sfR("scState"),{phase:"closed"}).catch(()=>{});
        await remove(ref(db,"rooms/"+sfRoom+"/players/"+H.uid)).catch(()=>{});
      }
      sfClose();return;
    }
    if(a==="back"){
      if(sfRoom){
        if(!(await CHIF.ui.confirm(sfHost?"Leave and close this Spyfall room for everyone?":"Leave this Spyfall room?")))return;
        if(sfHost)await update(sfR("scState"),{phase:"closed"}).catch(()=>{});
        await remove(ref(db,"rooms/"+sfRoom+"/players/"+H.uid)).catch(()=>{});
        sfStopOnline();clearSession();stopPresence();sfScreen="hub";sfRender();return;
      }
      if(sfScreen==="off-play"){if(!(await CHIF.ui.confirm("End this offline Spyfall match?")))return;sfStopClocks();sfOff=null;sfScreen="off-setup";sfRender();return}
      if(sfScreen==="hub"){sfClose();return}
      sfScreen="hub";sfRender();return;
    }
    if(a==="how-open"){sfHowOpen=true;sfRender();return}
    if(a==="how-close"){sfHowOpen=false;sfRender();return}
    if(a==="tac-open"){sfTacOpen=true;sfRender();return}
    if(a==="tac-close"){sfTacOpen=false;sfRender();return}
    if(a==="custom-open"){sfCustomOpen=true;sfRender();return}
    if(a==="custom-close"){sfCustomOpen=false;sfRender();return}
    if(a==="custom-add"){
      const nm=String(document.getElementById("sf-cloc-name")?.value||sfDraftLocName||"").trim();
      const rawR=String(document.getElementById("sf-cloc-roles")?.value||sfDraftLocRoles||"").split(",").map(x=>x.trim()).filter(Boolean);
      if(nm.length<2){sfErr="Enter a location name!";sfRender();return}
      const roles=rawR.length>=2?rawR:["Regular","Staff","Manager","Guest","VIP","Security","Newcomer","Inspector","Boss","Visitor"];
      sfCustomLocs.push({id:"cust_"+Date.now(),pack:"custom",ico:"📍",cat:"Custom",core:false,name:nm,roles});
      sfDraftLocName="";sfDraftLocRoles="";
      if(sfRoom&&sfHost)await update(sfR("scState"),{customLocs:[...sfCustomLocs]}).catch(()=>{});
      sfRender();return;
    }
    if(a==="custom-del"){
      sfCustomLocs.splice(+b.dataset.i,1);
      if(sfRoom&&sfHost)await update(sfR("scState"),{customLocs:[...sfCustomLocs]}).catch(()=>{});
      sfRender();return;
    }

    if(a==="tog-pack"){
      sfPackIds=sfTogglePackList(sfPackIds,b.dataset.v);
      if(sfPackIds.length===1&&sfPackIds[0]==="dc")sfSpyCoop=true;
      window.CHIF_SFX?.play("soft");sfRender();return;
    }
    if(a==="preset-pack"){
      const v=b.dataset.v;
      sfPackIds=(v==="all4")?SF_PACKS.map(p=>p.id):[v];
      sfOrig27Only=false;
      if(v==="dc")sfSpyCoop=true;
      else if(v==="spyfall2")sfSpyCoop=false;
      window.CHIF_SFX?.play("soft");sfRender();return;
    }
    if(a==="mix-size"){sfMixBoardSize=+b.dataset.v||0;sfRender();return}
    if(a==="tog-27"){sfOrig27Only=!sfOrig27Only;sfRender();return}
    if(a==="dur"){sfDuration=+b.dataset.v||480;sfRender();return}
    if(a==="rounds"){sfRounds=+b.dataset.v||0;sfRender();return}
    if(a==="tog-roles"){sfShowRoles=!sfShowRoles;sfRender();return}
    if(a==="spies"){sfSpyCount=+b.dataset.v===2?2:1;sfRender();return}
    if(a==="tog-coop"){sfSpyCoop=!sfSpyCoop;sfRender();return}

    if(a==="tab"){sfTab=b.dataset.v==="players"?"players":"locs";sfRender();return}
    if(a==="filter-p"){sfFilterPack=b.dataset.v||"all";sfRender();return}
    if(a==="cross-pack"){
      const targetP=b.dataset.v;
      const curBoard=sfRoom?sfGetBoardLocs(sfOnState.boardIds,sfOnState.packIds||[sfOnState.packId],sfOnState.customLocs,sfOnState.orig27Only)
        :(sfOff?sfGetBoardLocs(sfOff.boardIds,sfOff.packIds,sfOff.customLocs,sfOff.orig27Only):[]);
      curBoard.filter(l=>(l.pack||"classic")===targetP).forEach(l=>{sfLocMarks[l.id]=1});
      window.CHIF_SFX?.play("soft");sfRender();return;
    }
    if(a==="mark-loc"){
      const id=b.dataset.v;
      sfLocMarks[id]=((sfLocMarks[id]||0)+1)%3;
      window.CHIF_SFX?.play("soft");sfRender();return;
    }
    if(a==="clear-marks"){sfLocMarks={};sfRender();return}
    if(a==="note-p"){
      const id=b.dataset.v;
      sfPlayerNotes[id]=((sfPlayerNotes[id]||0)+1)%4;
      window.CHIF_SFX?.play("soft");sfRender();return;
    }
    if(a==="pick-guess"){
      if(sfRoom)sfOnGuessPick=b.dataset.v;
      else sfOffGuessPick=b.dataset.v;
      window.CHIF_SFX?.play("soft");sfRender();return;
    }

    if(a==="on-create-form"){sfScreen="on-create";sfRender();return}
    if(a==="on-join-form"){sfScreen="on-join";sfRender();return}
    if(a==="on-create-go"){sfOnBusy=true;sfRender();try{await sfOnCreate()}finally{sfOnBusy=false}return}
    if(a==="on-join-go"){sfOnBusy=true;sfRender();try{await sfOnJoin(document.getElementById("sf-join-code")?.value||sfOnJoinCode)}finally{sfOnBusy=false}return}
    if(a==="tv-set"&&sfHost&&sfRoom){const v=String(b.dataset.v||"");await update(ref(db,"rooms/"+sfRoom+"/meta"),{tvUid:v,tvFocus:sfOnMeta.tvFocus||"tv-only"});if(typeof catShowToast==="function")catShowToast(v?("📺 TV Screen: "+sfOnName(v)):"📺 TV Screen turned off");return}
    if(a==="tv-focus"&&(sfHost||sfIsTvScreen())&&sfRoom){await update(ref(db,"rooms/"+sfRoom+"/meta"),{tvFocus:b.dataset.v==="both"?"both":"tv-only"});return}
    if(a==="lobby-tog-pack"&&sfHost&&sfRoom){
      const nxt=sfTogglePackList(sfOnState.packIds||[sfOnState.packId||"classic"],b.dataset.v);
      const patch={packId:nxt[0],packIds:nxt};
      if(nxt.length===1&&nxt[0]==="dc")patch.spyCoop=true;
      await update(ref(db,"rooms/"+sfRoom+"/meta"),patch);
      await update(sfR("scState"),patch);return;
    }
    if(a==="lobby-preset"&&sfHost&&sfRoom){
      const v=b.dataset.v;
      const nxt=(v==="all4")?SF_PACKS.map(p=>p.id):[v];
      const patch={packId:nxt[0],packIds:nxt,orig27Only:false};
      if(v==="dc")patch.spyCoop=true;
      else if(v==="spyfall2")patch.spyCoop=false;
      await update(ref(db,"rooms/"+sfRoom+"/meta"),patch);
      await update(sfR("scState"),patch);return;
    }
    if(a==="lobby-mix-size"&&sfHost&&sfRoom){
      const sz=+b.dataset.v||0;
      await update(ref(db,"rooms/"+sfRoom+"/meta"),{mixBoardSize:sz});
      await update(sfR("scState"),{mixBoardSize:sz});return;
    }
    if(a==="lobby-tog-27"&&sfHost&&sfRoom){
      const nxt=!sfOnState.orig27Only;
      await update(ref(db,"rooms/"+sfRoom+"/meta"),{orig27Only:nxt});
      await update(sfR("scState"),{orig27Only:nxt});return;
    }
    if(a==="lobby-dur"&&sfHost&&sfRoom){const d=+b.dataset.v||480;await update(ref(db,"rooms/"+sfRoom+"/meta"),{duration:d});await update(sfR("scState"),{duration:d});return}
    if(a==="lobby-rounds"&&sfHost&&sfRoom){const r=+b.dataset.v||0;await update(ref(db,"rooms/"+sfRoom+"/meta"),{rounds:r});await update(sfR("scState"),{maxRounds:r});return}
    if(a==="lobby-roles"&&sfHost&&sfRoom){const nxt=sfOnState.showRoles===false;await update(ref(db,"rooms/"+sfRoom+"/meta"),{showRoles:nxt});await update(sfR("scState"),{showRoles:nxt});return}
    if(a==="lobby-spies"&&sfHost&&sfRoom){const sp=+b.dataset.v===2?2:1;await update(ref(db,"rooms/"+sfRoom+"/meta"),{spyCount:sp});await update(sfR("scState"),{spyCount:sp});return}
    if(a==="lobby-coop"&&sfHost&&sfRoom){const nxt=!sfOnState.spyCoop;await update(ref(db,"rooms/"+sfRoom+"/meta"),{spyCoop:nxt});await update(sfR("scState"),{spyCoop:nxt});return}
    if(a==="on-start"||a==="on-rematch"){await sfHostStartMatch();return}
    if(a==="on-lobby"&&sfHost){await update(sfR("scState"),{phase:"waiting",round:0});return}

    if(a==="on-ready"&&sfRoom){
      await set(sfR("wyrVotes/rdy_"+(sfOnState.round||1)+"/"+H.uid),{ready:true,ts:Date.now()});
      window.CHIF_SFX?.play("lockIn");return;
    }
    if(a==="on-force-start"&&sfHost){await sfHostBeginClock();return}
    if(a==="on-accuse"&&sfRoom){
      const tid=b.dataset.v;
      if(!(await CHIF.ui.confirm("Stop the clock and accuse "+sfOnName(tid)+" of being a Spy?\n\nYou only get 1 accusation per round!")))return;
      await sfSendAction({type:"accuse",targetUid:tid});return;
    }
    if(a==="on-acc-vote"&&sfRoom&&sfOnState.accuse?.voteKey){
      sfOnMyVote=b.dataset.v;
      await set(sfR("wyrVotes/"+sfOnState.accuse.voteKey+"/"+H.uid),{vote:sfOnMyVote,ts:Date.now()});
      window.CHIF_SFX?.play("lockIn");sfRender();return;
    }
    if(a==="on-spy-reveal"&&sfRoom){
      if(!(await CHIF.ui.confirm("Reveal yourself as a Spy and stop the clock to guess the location?")))return;
      sfTacOpen=false;
      await sfSendAction({type:"spy-reveal"});return;
    }
    if(a==="on-spy-guess-go"&&sfRoom&&sfOnGuessPick){
      await sfSendAction({type:"spy-guess-loc",locId:sfOnGuessPick});return;
    }
    if(a==="on-force-timeup"&&sfHost){await sfHostTimeUp();return}
    if(a==="on-final-pick"&&sfRoom){
      sfOnFinalPick=b.dataset.v;
      await set(sfR("wyrVotes/fin_"+(sfOnState.round||1)+"/"+H.uid),{targetUid:sfOnFinalPick,ts:Date.now()});
      window.CHIF_SFX?.play("lockIn");sfRender();return;
    }
    if(a==="on-force-final"&&sfHost){await sfHostCheckFinalVotes(true);return}
    if(a==="on-next"&&sfHost){await sfHostNextOrFinish();return}

    if(a==="off-setup"){sfScreen="off-setup";sfRender();return}
    if(a==="off-addp"){if(sfOffNames.length<12){sfOffNames.push("Agent "+(sfOffNames.length+1));sfRender()}return}
    if(a==="off-delp"){if(sfOffNames.length>3){sfOffNames.splice(+b.dataset.i,1);sfRender()}return}
    if(a==="off-start"){sfStartOffline();return}
    if(a==="off-peek"&&sfOff){sfOff.revealed=true;window.CHIF_SFX?.play("cardFlip");sfRender();return}
    if(a==="off-next-deal"&&sfOff){
      sfOff.revealed=false;sfOff.dealIdx++;
      if(sfOff.dealIdx>=sfOff.players.length){
        sfOff.phase="playing";sfOff.paused=false;sfOff.endsAt=Date.now()+sfOff.remainingMs;
        window.CHIF_SFX?.play("dxChime");
      }
      sfRender();return;
    }
    if(a==="off-pause"&&sfOff){
      sfOff.paused=!sfOff.paused;
      if(sfOff.paused){sfStopClocks()}else{sfOff.endsAt=Date.now()+sfOff.remainingMs;sfSyncOffClock()}
      sfRender();return;
    }
    if(a==="off-open-acc"&&sfOff){sfStopClocks();sfOffAccTarget="";sfOff.phase="accuse";window.CHIF_SFX?.play("alarm");sfRender();return}
    if(a==="off-acc-pick"&&sfOff){sfOffAccTarget=b.dataset.v;sfRender();return}
    if(a==="off-acc-convict"&&sfOff&&sfOffAccTarget){
      const isSpy=sfOff.spies.includes(sfOffAccTarget);
      sfOffFinishRound({
        winner:isSpy?"locals":"spy",
        reason:isSpy?"accuse-caught":"accuse-innocent",
        summary:isSpy?("🎯 Unanimous conviction! "+sfOffAccTarget+" was a Spy!"):("😱 Innocent "+sfOffAccTarget+" was convicted! Spy ("+sfOff.spies.join(" & ")+") wins +4 pts!")
      });return;
    }
    if(a==="off-acc-fail"&&sfOff){
      sfOff.phase="playing";sfOff.paused=false;sfOff.endsAt=Date.now()+sfOff.remainingMs;sfRender();return;
    }
    if(a==="off-open-guess"&&sfOff){sfStopClocks();sfOffGuessPick="";sfOff.phase="spy-guess";window.CHIF_SFX?.play("alarm");sfRender();return}
    if(a==="off-guess-go"&&sfOff&&sfOffGuessPick){
      const right=(sfOffGuessPick===sfOff.loc.id);
      const gObj=sfLookupLoc(sfOffGuessPick,sfOff.customLocs);
      const pts=4+((sfIsMixed(sfOff.packIds)&&(sfOff.boardIds?.length||0)>=40)?1:0);
      sfOffFinishRound({
        winner:right?"spy":"locals",
        reason:right?"spy-guessed":"spy-wrong",
        summary:right?("🕵️ "+sfOff.spies.join(" & ")+" nailed "+sfOff.loc.name+"! (+"+pts+" pts)"):("💥 "+sfOff.spies.join(" & ")+" guessed “"+(gObj?gObj.name:sfOffGuessPick)+"” — WRONG! Locals win!")
      });return;
    }
    if(a==="off-resume"&&sfOff){
      sfOff.phase="playing";sfOff.paused=false;sfOff.endsAt=Date.now()+sfOff.remainingMs;sfRender();return;
    }
    if(a==="off-go-final"&&sfOff){sfStopClocks();sfOffFinalPick="";sfOff.phase="final-vote";window.CHIF_SFX?.play("alarm");sfRender();return}
    if(a==="off-fin-pick"&&sfOff){sfOffFinalPick=b.dataset.v;sfRender();return}
    if(a==="off-fin-convict"&&sfOff&&sfOffFinalPick){
      const isSpy=sfOff.spies.includes(sfOffFinalPick);
      sfOffFinishRound({
        winner:isSpy?"locals":"spy",
        reason:isSpy?"timeup-caught":"timeup-innocent",
        summary:isSpy?("⏰ Time’s up — group caught "+sfOffFinalPick+" (Spy)!"):("⏰ Time’s up — group convicted innocent "+sfOffFinalPick+"! Spy ("+sfOff.spies.join(" & ")+") wins +4 pts!")
      });return;
    }
    if(a==="off-fin-tie"&&sfOff){
      sfOffFinishRound({
        winner:"spy",
        reason:"timeup-tie",
        summary:"⏰ Vote tied — "+sfOff.spies.join(" & ")+" escaped into the night! (+2 pts)"
      });return;
    }
    if(a==="off-next"&&sfOff){
      if(sfOff.maxRounds&&sfOff.round>=sfOff.maxRounds){sfOff.phase="finished";sfRender();return}
      sfOff.firstAsker=sfOff.spies[0]||sfOff.players[0];
      sfOffDealRound(sfOff.round+1);sfRender();return;
    }
  }catch(err){
    sfErr=err?.message||String(err);
    sfRender();
  }
},true);


  return {
    id: "spyfall",
    kind: "sf",
    title: "Spyfall",
    open: sfOpenGame,
    onSync: async (code, isHost) => { sfRoom = code; sfHost = isHost; return sfOnSync(code, isHost); },
    stopAll: () => { sfStopClocks(); sfStopOnline(); sfOff = null; sfScreen = ""; sfErr = ""; },
    render: sfRender,
    getScreen: () => sfScreen,
    getRoom: () => sfRoom,
    isHost: () => sfHost,
    extractTournamentResult: (ctx, h) => {
      if(sfRoom && sfOnState?.phase === "finished"){
        const sp = Object.keys(sfOnPlayers || {}).map(id => ({ name: sfOnPlayers[id]?.name || "Player", score: +(sfOnState.scores?.[id] || 0) })).sort((a, b) => b.score - a.score);
        return h.scoreRes("sf:" + sfRoom + ":" + (sfOnState.round || 1), sp);
      }
      return null;
    }
  };

}
