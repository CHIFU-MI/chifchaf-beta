/* ============================================================================
   CHIFCHAF Lazy Game Module — dixit (Phase 11 · v241)
   Loaded on demand via CHIF.loader.load('dixit')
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
// BOARD GAMES: DIXIT — SURREAL STORYBOOK ART GAME (SOLO AI · PASS-PLAY · ONLINE)
// 54 Custom Layered SVG Dreamscape Cards + Meadow Rabbit Track + Official Rules
// Uses deployed Firebase_database_rules_v15.json nodes (meta, players, bgState,
// cgDeck, cgHands/$uid, wyrVotes/$round/$uid) — 100% private, zero rule uploads!
// ============================================================================
const DX_COLORS=["#ffd54a","#ff5c76","#5cd1ff","#55f7a0","#d084ff","#ff9b3d","#f472b6","#2dd4bf"];
const DX_RABBITS=["🐇","🦊","🦉","🦋","🐢","🦄","🐱","🐝"];
const DX_AI_NAMES=["Luna 🤖","Orion 🤖","Pip 🤖"];

// 54 Unique Dreamscape Cards:
// [id, bg1, bg2, accent, sceneType, tags, aiClues]
const DX_CARDS=[
  [1,"#0e1842","#2d1c63","#72efdd","skyWhale",["ocean","sky","dream","giant","freedom"],["Swimming through starlight","Gentle giant of the clouds","Above the sleeping sea"]],
  [2,"#211442","#6a236b","#ffd166","meltingClock",["time","stairs","dream","sky"],["Running out of hours","Steps into yesterday","Time slips away"]],
  [3,"#0b1b3a","#1f487e","#ffe066","moonBoat",["ocean","night","journey","moon","paper"],["Sailing across a lullaby","Paper dreams at midnight","Adrift on silver tides"]],
  [4,"#1c1130","#3d2352","#fbbf24","keyholeMeadow",["door","secret","sun","hope","magic"],["A secret world inside","Unlock the morning","Peeking through fate"]],
  [5,"#1a1438","#4a2545","#ff9f43","lanternFox",["animal","forest","light","night","warm"],["Guardian of quiet embers","Waiting under warm lights","Solitude in the woods"]],
  [6,"#0d2638","#1f5e78","#7dd3fc","stormBottle",["ocean","glass","storm","ship","trap"],["Tempest in miniature","Captured adventure","Message from a hurricane"]],
  [7,"#1d1538","#3e2a6d","#f9c74f","owlBooks",["animal","magic","books","night","wisdom"],["Keeper of midnight stories","Wings of knowledge","Library in the sky"]],
  [8,"#2b122c","#6e1e3e","#ffb703","catLionMirror",["animal","mirror","identity","brave","magic"],["Who you really are inside","Heart of a giant","Reflections don't lie"]],
  [9,"#12163b","#3f2073","#ff5c76","saturnBalloon",["sky","space","journey","red","freedom"],["Drifting beyond the rings","Up where gravity forgets","One-way ticket to wonder"]],
  [10,"#241b35","#523a63","#ffe36a","openCage",["bird","freedom","gold","paper","hope"],["Finally set free","Paper wings take flight","The door was never locked"]],
  [11,"#1f172b","#5c374c","#f4a261","hourglassCity",["time","city","sand","glass","fate"],["Empires turn to dust","Every second builds a skyline","Trapped between moments"]],
  [12,"#2b1424","#78243a","#ffbe0b","origamiDragon",["dragon","paper","brave","magic","story"],["Folded fury","A duel of imagination","Sharp edges, soft heart"]],
  [13,"#151438","#421e66","#c77dff","galaxyTeacup",["space","cozy","magic","drink","dream"],["A warm sip of the cosmos","Storm in a teacup","Spilling stardust"]],
  [14,"#0e1c3f","#2c3673","#ffe57f","moonSwing",["moon","childhood","sky","dream","peace"],["Reaching for the stars","Suspended in midnight","Never grow up"]],
  [15,"#1c2e4a","#4f6d7a","#ff6b6b","balloonHouse",["home","sky","journey","freedom","childhood"],["Moving day in the clouds","Home is wherever the wind blows","Floating away"]],
  [16,"#1b1229","#4a1942","#ffd166","puppetFree",["theatre","freedom","choice","magic"],["Cutting the ties","No longer controlled","First step on my own"]],
  [17,"#0f2036","#294c60","#a8dadc","lakePiano",["music","water","peace","night","dream"],["Melody across still water","Playing to the reflection","Midnight nocturne"]],
  [18,"#151b38","#2e3b6e","#ffe066","starUmbrella",["rain","stars","home","shelter","magic"],["Shelter from falling wishes","Under a protective sky","A quiet sanctuary"]],
  [19,"#071b30","#104c6e","#5eead4","subJelly",["ocean","deep","glow","journey","explore"],["Glowing ghosts of the deep","Into the unknown abyss","Submerged in neon"]],
  [20,"#2e101c","#801b2e","#ffb703","bookPhoenix",["fire","books","rebirth","magic","bird"],["Stories never truly die","Rising from the pages","Spark of a new chapter"]],
  [21,"#0b1029","#1f2859","#ff5c8a","astroRose",["space","flower","care","lonely","hope"],["Tending something fragile","Life on a barren rock","The little gardener"]],
  [22,"#0e2a38","#1f6670","#fde047","turtleLight",["ocean","animal","light","home","slow"],["Carrying the beacon home","Slow and steady guide","A living island"]],
  [23,"#141530","#302454","#ff9f43","starCampfire",["fire","stars","night","cozy","story"],["Sparks that became legends","Telling tales to the dark","Warmth beneath infinity"]],
  [24,"#1c173d","#572b66","#ffd54a","moonBike",["moon","journey","night","freedom","childhood"],["Pedalling past curfew","Shortcut across the sky","Midnight getaway"]],
  [25,"#0b2b3d","#1e6478","#f472b6","coralHelmet",["ocean","flower","time","nature","relic"],["Nature reclaims the deep","Blooming beneath the waves","Forgotten explorer"]],
  [26,"#152540","#2b5876","#e2e8f0","chessFalls",["chess","water","strategy","edge","dream"],["One wrong move off the edge","Strategy at the brink","Checkmate in the mist"]],
  [27,"#121d38","#2b446e","#bae6fd","snowClock",["winter","time","city","cold","night"],["Frozen at midnight","Waiting in the snowfall","When the chimes stop"]],
  [28,"#1c1642","#522b7a","#fbbf24","cloudTrain",["train","sky","journey","dream","magic"],["Last express to dreamland","All aboard the mist","No tracks needed"]],
  [29,"#10193d","#2f2a6e","#ffd166","starGondola",["water","night","romance","stars","journey"],["Drifting through constellations","Two worlds mirrored","Venice of the sky"]],
  [30,"#24163b","#692c54","#ffbe55","violinBridge",["music","bridge","journey","art","magic"],["Music connects us","Crossing on a single note","Strings over the canyon"]],
  [31,"#161b30","#353d5c","#ffd54a","wolfCrown",["animal","king","night","wild","quiet"],["Heavy lies the crown","Wild royalty at rest","Silent ruler of the pack"]],
  [32,"#092338","#15526e","#67e8f9","sunkenLib",["ocean","books","secret","time","deep"],["Forgotten wisdom below","Reading under pressure","Atlantis archives"]],
  [33,"#111233","#2c2463","#fde047","skyKey",["key","stars","night","magic","door"],["Opening the dark","The secret behind the curtain","Unlocking destiny"]],
  [34,"#241c38","#573b66","#fbcfe8","shellStairs",["ocean","stairs","spiral","dream","magic"],["Spiralling inward","Echoes of the tide","Endless winding path"]],
  [35,"#3b1c24","#9e472d","#ffe066","desertDoor",["door","desert","sun","mystery","journey"],["Nowhere to everywhere","Threshold in the sand","Step through the mirage"]],
  [36,"#121638","#2b346b","#38bdf8","prismPeaks",["mountain","rainbow","light","crystal","magic"],["Splitting moonlight into colour","Peak of clarity","Hidden spectrum"]],
  [37,"#2d1022","#781736","#ff4d6d","poppyQueen",["chess","flower","red","power","dream"],["Sovereign of the scarlet field","Beauty and strategy","Standing alone in bloom"]],
  [38,"#1b2345","#445282","#fcd34d","cloudMill",["sky","clockwork","wind","dream","magic"],["Turning the weather","Gears in the breeze","Harvesting clouds"]],
  [39,"#0e1b2e","#1e3a57","#ff4d6d","snowPhone",["winter","forest","red","secret","light"],["A call from somewhere far","Ringing in the silence","Red glow in the snow"]],
  [40,"#102b24","#1e5c45","#a7f3d0","mazeGarden",["nature","maze","identity","mystery","green"],["Finding yourself inside","Every path is unique","Lost in green swirls"]],
  [41,"#101538","#2e2a6e","#7dd3fc","paperComet",["paper","space","stars","childhood","wish"],["Simple wish, cosmic flight","Shooting star made by hand","Aim for the impossible"]],
  [42,"#21122e","#5c1e42","#fbbf24","lanternDragon",["dragon","light","fire","guard","magic"],["Protecting the last spark","Curled around warmth","Ancient keeper of flame"]],
  [43,"#12183b","#3b2663","#f9a8d4","moonBridge",["moon","love","distance","bridge","night"],["Almost within reach","Across the divide","Two halves of one sky"]],
  [44,"#2e1f1c","#7c4a2d","#ffd166","citySundial",["time","city","sun","shadow","gold"],["Shadows measure our days","Golden hour monument","Built on passing time"]],
  [45,"#211442","#5b2a86","#f472b6","skyCarousel",["childhood","sky","music","joy","dream"],["Round and round in the clouds","Spinning nostalgia","Carnival of dreams"]],
  [46,"#0d102b","#272159","#c4b5fd","starCloak",["night","magic","mystery","stars","identity"],["Wearing the universe","Hidden in plain sight","Midnight traveller"]],
  [47,"#0c223d","#1e527a","#fde68a","seaMirror",["ocean","mirror","door","dream","water"],["Portal on the horizon","Look closer at the waves","Between tide and sky"]],
  [48,"#182924","#335c47","#fb7185","vineCello",["music","nature","flower","art","life"],["Songs that bloom","Roots of a melody","Living harmony"]],
  [49,"#12263a","#1d4d5f","#fb923c","koiBridge",["water","animal","peace","bridge","glow"],["Ripples of good fortune","Crossing over calm","Lanterns beneath the surface"]],
  [50,"#141e3d","#2e4578","#e0f2fe","snowCastle",["winter","castle","glass","magic","dream"],["A kingdom in your palm","Shake to make it snow","Tiny fairytale fortress"]],
  [51,"#33152e","#9e334a","#ffd166","craneSunset",["bird","paper","sun","hope","freedom"],["A thousand folded wishes","Chasing the last light","Graceful departure"]],
  [52,"#11223b","#274e6e","#fbbf24","compassIsland",["journey","sky","gold","explore","magic"],["True north floats above","Charting uncharted skies","Follow the needle"]],
  [53,"#1a2b24","#3b593c","#ffe066","bookTree",["books","nature","tree","story","life"],["Growing from a single page","Branches of imagination","Roots in old tales"]],
  [54,"#121d42","#29487d","#38bdf8","rainbowLight",["light","ocean","rainbow","hope","journey"],["Guiding ships in colour","Beacon of every hue","Where the storm clears"]],
  // --- FUN & SURREAL EXPANSION (+56 CARDS: IDs 55-110) ---
  [55,"#0f2b46","#1f6f8b","#ffd166","duckKing",["animal","crown","water","funny","boss"],["Lord of the puddle","Small beak, big ego","Royal quackery"],"fun"],
  [56,"#0b132b","#1c2541","#e0fbfc","raccoonMoon",["night","animal","thief","moon","funny"],["Heist of the century","Midnight trash bandit","Stealing the spotlight"],"fun"],
  [57,"#1b1236","#4c1d95","#4ade80","frogWizard",["magic","animal","mushroom","funny"],["Croak of ancient power","Swamp sorcerer","Tiny mage, huge ego"],"fun"],
  [58,"#090d24","#1e1b4b","#38bdf8","catEarth",["cat","space","chaos","funny"],["Gravity was a mistake","Just one tiny nudge","Pure feline chaos"],"fun"],
  [59,"#1e293b","#475569","#facc15","coolPigeon",["bird","city","cool","funny","ride"],["Rolling through the park","Main character energy","Too cool for breadcrumbs"],"fun"],
  [60,"#3b1c4a","#9d174d","#fde047","skelBike",["skeleton","flower","happy","funny","ride"],["Living my best afterlife","Bone to be wild","Pedaling into spring"],"fun"],
  [61,"#0c4a6e","#0284c7","#fde047","surfDuck",["ocean","wave","funny","giant","chaos"],["Riding out the storm","Bath time escalated","Unbothered in a tsunami"],"fun"],
  [62,"#1e1b4b","#5b21b6","#fb7185","octoJuggle",["ocean","time","busy","funny","animal"],["Multitasking meltdown","Eight arms aren't enough","Too many responsibilities"],"fun"],
  [63,"#0f172a","#312e81","#22d3ee","cyberSnail",["city","neon","slow","future","animal"],["Slowest metropolis on Earth","Neon rush hour","Home in the fast lane"],"fun"],
  [64,"#09090b","#3b0764","#f59e0b","hamsterVoid",["space","loop","funny","animal","work"],["Endless Monday grind","Powering the universe","Running nowhere fast"],"fun"],
  [65,"#111827","#3730a3","#fde047","ufoToaster",["space","kitchen","funny","alien"],["Breakfast has lifted off","Out of this world toast","Morning abduction"],"fun"],
  [66,"#2e1065","#701a75","#fb7185","ghostMirror",["ghost","mirror","funny","glam","night"],["Getting ready to haunt","Still looking fabulous","Boo-tiful reflection"],"fun"],
  [67,"#0a1128","#1e3a8a","#fb923c","fishAstro",["space","ocean","funny","animal","dream"],["Out of his depth","Exploring dry space","Three-second orbit"],"fun"],
  [68,"#3f2e18","#854d0e","#ef4444","cactusHug",["desert","love","danger","funny","heart"],["Love hurts sometimes","Handle with care","A risky romance"],"fun"],
  [69,"#7c2d12","#ea580c","#7dd3fc","desertPenguin",["ice","desert","funny","animal","lost"],["Wrong turn at the equator","Holding onto winter","Slightly overdressed"],"fun"],
  [70,"#1c1917","#7f1d1d","#fbbf24","marshmallowDragon",["dragon","fire","cozy","funny","food"],["Overqualified chef","Gentle giant at camp","Extra crispy snack"],"fun"],
  [71,"#1e1b4b","#6d28d9","#f472b6","djScarecrow",["music","farm","night","funny","party"],["Drop the harvest beat","Rave in the cornfield","Spooky vibes only"],"fun"],
  [72,"#172554","#3b82f6","#a5f3fc","diamondCloud",["rain","rich","sad","magic","sky"],["Expensive tears","Crying in luxury","Silver lining upgraded"],"fun"],
  [73,"#450a0a","#991b1b","#facc15","royalBanana",["trap","funny","royal","chaos","fail"],["Pride before the fall","A slippery coronation","Watch the first step"],"fun"],
  [74,"#431407","#b45309","#fde047","pizzaKnight",["knight","food","funny","battle"],["Fighting my cravings","The cheesy crusade","Tilting at pepperoni"],"fun"],
  [75,"#2b0b18","#7f1d1d","#f87171","ninjaSquirrel",["animal","stealth","night","funny","action"],["Shadow of the oak tree","Acorn assassin","Silent roof jumper"],"fun"],
  [76,"#042f2e","#0f766e","#38bdf8","phoneMermaid",["ocean","tech","funny","night","glow"],["Left on read underwater","Deep sea scrolling","Shell signal is weak"],"fun"],
  [77,"#271022","#6b1d3a","#fde68a","skelDate",["skeleton","love","food","funny","night"],["Dead romantic evening","Love beyond the grave","Candlelit pasta date"],"fun"],
  [78,"#450a0a","#ea580c","#fde047","fineDog",["fire","dog","calm","funny","chaos"],["Everything is totally fine","Ignoring the obvious","Coffee through the crisis"],"fun"],
  [79,"#1e293b","#475569","#ef4444","giantStamp",["work","funny","pressure","boss","panic"],["Denied from above","Bureaucracy strikes","Sweating the verdict"],"fun"],
  [80,"#1e1b4b","#4c1d95","#f472b6","brainFly",["mind","freedom","funny","dream","magic"],["Head completely empty","Thoughts left the chat","Freeing my mind"],"fun"],
  [81,"#111827","#312e81","#fde047","reaperPuppy",["death","dog","cute","funny","heart"],["Even shadows need a friend","Soft spot for a good boy","Unexpected adoption"],"fun"],
  [82,"#422006","#a16207","#38bdf8","desertVending",["desert","neon","funny","lost","mystery"],["Oasis of snacks","Wrong century, right soda","Mirage in aisle four"],"fun"],
  [83,"#0f172a","#334155","#fb923c","kingCone",["crown","funny","city","mountain","boss"],["Ruler of roadworks","Supreme traffic monarch","None shall pass"],"fun"],
  [84,"#0c4a6e","#0369a1","#f472b6","tightropeFlamingo",["animal","danger","balance","funny","ocean"],["Living on one leg","Don't look down now","Grace under pressure"],"fun"],
  [85,"#271710","#7c2d12","#fb923c","coffeeVolcano",["coffee","morning","chaos","funny","fire"],["Before my first sip","Monday morning eruption","Caffeinated catastrophe"],"fun"],
  [86,"#172554","#1d4ed8","#fde047","boxPirateCat",["cat","ocean","dream","funny","childhood"],["Captain of cardboard","Imagination sets sail","Expensive toy ignored"],"fun"],
  [87,"#3b1d52","#9333ea","#fde047","teddyArmy",["toy","funny","epic","sunset","chaos"],["Rise of the plush empire","Toybox revolution","Tiny general at dusk"],"fun"],
  [88,"#052e16","#15803d","#86efac","alienCow",["space","alien","animal","funny","night"],["Beam me up, moo","Not again tonight","Midnight pasture express"],"fun"],
  [89,"#18181b","#3f3f46","#facc15","pawnShadow",["chess","power","dream","ambition","gold"],["Small piece, massive shadow","Dreaming of the back rank","Underestimated underdog"],"fun"],
  [90,"#09090b","#1e1b4b","#fde047","bedEyes",["night","spooky","funny","childhood","dark"],["Don't dangle your foot","Monster rent is due","Something blinked under there"],"fun"],
  [91,"#0284c7","#38bdf8","#fda4af","meltIcecream",["summer","food","sad","funny","bird"],["Tragedy on the boardwalk","Seconds from disaster","Seagull heist incoming"],"fun"],
  [92,"#0c0a24","#312e81","#fb7185","slothRocket",["space","slow","funny","animal","speed"],["Fastest nap in orbit","Zero rush to Mars","Hanging on for liftoff"],"fun"],
  [93,"#09090b","#581c87","#22d3ee","coffinRave",["skeleton","party","music","neon","funny"],["Wake the dead tonight","Graveyard bass drop","Afterlife VIP lounge"],"fun"],
  [94,"#1e3a5f","#38bdf8","#fde047","eyeBalloon",["sky","surreal","watch","funny","dream"],["Always watching from above","Sightseeing literally","Floating perspective"],"fun"],
  [95,"#042f2e","#0e7490","#facc15","subSandwich",["ocean","food","funny","journey","weird"],["Deep sea lunch break","Extra mayo at 20,000 leagues","Submerged snack"],"fun"],
  [96,"#1e1b4b","#6b21a8","#4ade80","clumsyWizard",["magic","fail","funny","chaos","fire"],["Skipped potion class","Instructions unclear","Boom goes the spellbook"],"fun"],
  [97,"#29150e","#92400e","#fde047","antTrophy",["small","strong","win","funny","animal"],["Heavy is the glory","Tiny legend, huge win","Carrying the whole team"],"fun"],
  [98,"#17153b","#433d8b","#e879f9","mirrorMaze",["mirror","identity","mystery","surreal"],["Which one is the real me","Lost in reflections","Party of five mes"],"fun"],
  [99,"#0f172a","#1e40af","#93c5fd","clipIsland",["sky","fragile","work","surreal","funny"],["Held together by hope","One bend from collapse","Minimalist engineering"],"fun"],
  [100,"#0f172a","#1e293b","#4ade80","rainRobot",["robot","flower","heart","rain","gentle"],["Metal heart, soft touch","Watering hope in the storm","Quiet kindness"],"fun"],
  [101,"#0b1120","#312e81","#fb923c","skyZipper",["sky","sunrise","magic","surreal","change"],["Unzipping a brand new day","Behind the curtain of night","Peeking at tomorrow"],"fun"],
  [102,"#082f49","#155e75","#facc15","octoDrums",["music","ocean","funny","animal","party"],["Underwater drum solo","Eight sticks, pure rhythm","Rocking the reef"],"fun"],
  [103,"#1e1b4b","#701a75","#34d399","discoChameleon",["party","neon","animal","funny","chaos"],["Blending in failed","Too many vibes at once","Camouflage overload"],"fun"],
  [104,"#0f172a","#1e293b","#fde047","cheeseMoon",["space","food","animal","funny","win"],["The rumors were true","King of the cheddar galaxy","One giant nibble"],"fun"],
  [105,"#2b1224","#6b1d3a","#fbbf24","clockHeart",["heart","time","cage","love","magic"],["Winding up my feelings","Ticking inside the ribs","Fragile rhythm"],"fun"],
  [106,"#0b132b","#2a1f5d","#fde047","skyPuzzle",["sky","hands","magic","dream","missing"],["The final missing piece","Putting the night together","Almost complete"],"fun"],
  [107,"#0369a1","#0284c7","#fde047","chillBear",["ice","summer","animal","funny","chill"],["Global warming vacation","Chilling on the last cube","Tropical tundra vibes"],"fun"],
  [108,"#1f2937","#4b5563","#ef4444","elevDragon",["dragon","knight","awkward","funny","city"],["Awkward small talk","Holding the door for your rival","Floor seven silence"],"fun"],
  [109,"#0f172a","#334155","#38bdf8","stormPlane",["paper","storm","brave","sky","hope"],["Folded courage","Cutting clean through thunder","Small wings, big storm"],"fun"],
  [110,"#1e1b4b","#4c1d95","#fde047","olympusThrone",["gold","mountain","funny","royal","weird"],["The ultimate royal seat","Throne at the summit","Peak porcelain glory"],"fun"],

  // --- 🔥 18+ & UNHINGED CHAOS EXPANSION (+36 CARDS: IDs 111-146) ---
  [111,"#1c0a14","#5c1129","#fde047","kebabAltar",["night","food","drunk","funny","chaos"],["3 AM spiritual awakening","Worshipping garlic sauce","Salvation after midnight"],"chaos"],
  [112,"#2e1065","#be185d","#fde047","walkShame",["morning","party","awkward","funny","shoes"],["Sunrise of poor choices","Missing a shoe, keeping dignity","Dawn patrol tiptoe"],"chaos"],
  [113,"#450a0a","#991b1b","#f472b6","redFlags",["love","toxic","blind","funny","chaos"],["Rose-tinted denial","Looking like a carnival to me","Ignoring every single warning"],"chaos"],
  [114,"#1c0912","#7f1d1d","#fb923c","drunkText",["phone","night","regret","chaos","fire"],["Do not press send","3 AM volcano of regret","Future me will hate this"],"chaos"],
  [115,"#0f172a","#312e81","#e2e8f0","ghostGrave",["ghost","phone","love","funny","cold"],["Vanished without a reply","Rest in peace, text thread","Delivered three weeks ago"],"chaos"],
  [116,"#052e16","#14532d","#fde047","stripSkel",["casino","skeleton","awkward","funny","adult"],["Lost down to the bones","Worst bluff at the table","Nothing left to wager"],"chaos"],
  [117,"#1a0514","#6b0f2b","#ef4444","exSummon",["love","devil","phone","chaos","toxic"],["Summoning bad decisions","Lighting candles for chaos","Texting the forbidden contact"],"chaos"],
  [118,"#3b1d06","#9a3412","#fde047","hangoverSun",["morning","pain","drunk","funny","chaos"],["Turn down the sunrise","Never drinking again (lie)","Regret in high definition"],"chaos"],
  [119,"#09090b","#1e1b4b","#22c55e","alleyDeal",["night","shady","city","funny","mystery"],["Totally legitimate business","No questions asked tonight","Suspicious briefcase vibes"],"chaos"],
  [120,"#082f49","#0369a1","#fde047","taxYacht",["rich","ocean","escape","funny","shady"],["Sailing to offshore paradise","Outrunning the paperwork","Definitely a business expense"],"chaos"],
  [121,"#3b0764","#9d174d","#f9a8d4","mileHigh",["sky","love","party","adult","chaos"],["Turbulence at 30,000 feet","Popping corks above the clouds","Fasten your seatbelt tightly"],"chaos"],
  [122,"#1e1b4b","#4c1d95","#facc15","pyramidScheme",["money","scam","funny","chaos","boss"],["Be your own boss today","Just recruit three friends","Golden triangle of lies"],"chaos"],
  [123,"#450a0a","#b91c1c","#fbbf24","midlifeCar",["car","fire","funny","chaos","ego"],["Buying back my twenties","Convertible off the cliff","Loud exhaust, louder crisis"],"chaos"],
  [124,"#09090b","#1e293b","#fde047","spotlightCaught",["caught","night","panic","funny","chaos"],["It is not what it looks like","Freeze in the spotlight","Caught red-handed at 2 AM"],"chaos"],
  [125,"#18181b","#7f1d1d","#38bdf8","groupChatBurn",["phone","fire","drama","chaos","funny"],["Screenshotted and forwarded","Burning bridges in HD","The chat just went silent"],"chaos"],
  [126,"#141124","#3b2147","#4ade80","gasLamp",["fire","devil","toxic","dark","funny"],["You're just overreacting","Glowing green manipulation","Dimming the truth slowly"],"chaos"],
  [127,"#1e1b4b","#065f46","#fde047","moneyFountain",["money","party","rich","adult","luxury"],["Champagne and crisp bills","Living rent-free in luxury","Popping bottles on someone else"],"chaos"],
  [128,"#271710","#572617","#ef4444","conspiracyBoard",["crazy","mystery","funny","chaos","red"],["Connecting the unhinged dots","Birds aren't real anyway","3 AM rabbit hole mastery"],"chaos"],
  [129,"#09090b","#3b0764","#e879f9","blackoutFilm",["drunk","night","mystery","chaos","party"],["Missing four hours of footage","What happened after shot six","Piecing together last night"],"chaos"],
  [130,"#2e1026","#7c1d43","#fbbf24","badTattoo",["regret","funny","permanent","chaos"],["Seemed legendary at 2 AM","Permanent questionable art","No ragrets on the bicep"],"chaos"],
  [131,"#020617","#1e1b4b","#38bdf8","doomScroll",["phone","night","trap","dark","funny"],["Just one more video at 4 AM","Swallowed by the algorithm","Glowing abyss of bedtime"],"chaos"],
  [132,"#2b0d18","#6e142e","#f87171","bearTrapHeart",["love","trap","danger","dark","adult"],["Looks cozy until it snaps","Sweet bait, sharp jaws","Romance with steel teeth"],"chaos"],
  [133,"#1e1b4b","#881337","#fb7185","reboundWall",["love","fail","funny","chaos","heart"],["Bouncing right into another wall","Fastest bad idea after heartbreak","Zero lessons learned"],"chaos"],
  [134,"#0f172a","#1e3a8a","#fbbf24","liarPodium",["politics","lies","funny","chaos","moon"],["Trust my campaign promise","Stretching the truth to orbit","Long-distance honesty"],"chaos"],
  [135,"#052e16","#14532d","#4ade80","cultPunch",["drink","weird","dark","chaos","funny"],["Everyone try the green punch","Suspiciously friendly retreat","Matching robes mandatory"],"chaos"],
  [136,"#2e0927","#831843","#f472b6","ringLightPedestal",["glam","money","adult","funny","neon"],["Paying rent with a ring light","Velvet VIP subscription","Peak side-hustle lighting"],"chaos"],
  [137,"#0f172a","#4c1d95","#facc15","rugPull",["money","fail","chaos","funny","scam"],["To the moon—oops, floor","Disappearing carpet trick","Trust the hype coin"],"chaos"],
  [138,"#1e293b","#7f1d1d","#fbbf24","splitHouse",["home","drama","dark","funny","chaos"],["Fifty-fifty down the hallway","Keeping the left half of the sofa","Clean break with a chainsaw"],"chaos"],
  [139,"#064e3b","#1e293b","#fb923c","dumpsterFire",["fire","chaos","funny","city","water"],["Floating gloriously in flames","Peak week energy","Warm glow of pure disaster"],"chaos"],
  [140,"#1e1b4b","#5b21b6","#f472b6","catfishMirror",["mirror","funny","love","deception","chaos"],["Profile picture vs real life","Heavy filter magic","Unexpected first date reveal"],"chaos"],
  [141,"#09090b","#2e1065","#ef4444","sleepDemon",["night","dark","funny","bed","spooky"],["3 AM bedroom roommate","Polite nightmare with tea","Can't move, might as well chat"],"chaos"],
  [142,"#1c1917","#44403c","#fde047","emptyWallet",["money","sad","funny","chaos"],["Moths living rent-free inside","Waiting for payday to breathe","Card declined energy"],"chaos"],
  [143,"#1e293b","#3b0764","#94a3b8","situationshipFog",["love","awkward","fog","modern","chaos"],["More than friends, less than honest","One foot on the escape hatch","Undefined blurry vibes"],"chaos"],
  [144,"#2b0d24","#7c1d43","#38bdf8","hangxietyCoaster",["drunk","panic","morning","chaos","ride"],["Did I say that out loud","Sunday morning spiral","Zero brakes on the regret ride"],"chaos"],
  [145,"#18181b","#7f1d1d","#ef4444","redButton",["danger","chaos","funny","temptation"],["Whatever you do, don't press it","Intrusive thoughts winning","One tap from total chaos"],"chaos"],
  [146,"#0f172a","#3730a3","#fde047","forkMicrowave",["chaos","fire","cat","funny","danger"],["Chaotic evil kitchen science","Watching sparks fly calmly","Do not try this at home"],"chaos"]
];

function dxCardMeta(id){return DX_CARDS.find(c=>c[0]===+id)||DX_CARDS[0]}

// Layered Artistic Storybook SVG Generator (Zero text on card face!)
function dxCardSvg(cardId){
  const [id,c1,c2,ac,scene]=dxCardMeta(cardId);
  const g="dxg"+id;
  // Deterministic soft starfield scatter per card
  const s1=(id*37)%160+20,s2=(id*61)%150+25,s3=(id*89)%160+20,s4=(id*23)%140+30;
  let art="";
  switch(scene){
    case"skyWhale":
      art=`<circle cx="150" cy="72" r="28" fill="#fff3c4" opacity=".9"/>
        <path d="M16 142 C34 94 114 88 148 122 C160 134 152 158 122 162 L52 162 C26 162 12 154 16 142Z" fill="${ac}"/>
        <path d="M144 124 L182 96 L172 130 L185 150 L146 142Z" fill="#48bfe3"/>
        <path d="M36 144 Q82 152 134 146" stroke="#0e1842" stroke-width="2.5" fill="none" opacity=".35"/>
        <circle cx="48" cy="128" r="4" fill="#0e1842"/>
        <path d="M0 226 Q50 206 100 226 T200 226 L200 290 L0 290Z" fill="#141133"/>
        <rect x="92" y="182" width="16" height="44" fill="#ffe8d6"/><polygon points="88,182 112,182 100,168" fill="#ef476f"/>
        <circle cx="100" cy="176" r="6" fill="#ffd166"/><path d="M106 176 L190 156 L190 194 Z" fill="#ffd166" opacity=".25"/>`;
      break;
    case"meltingClock":
      art=`<path d="M18 274 L68 274 L68 242 L110 242 L110 208 L152 208 L152 174 L196 174 L196 290 L18 290Z" fill="#3a2066"/>
        <ellipse cx="102" cy="126" rx="52" ry="38" fill="${ac}" stroke="#fff3c4" stroke-width="4"/>
        <path d="M56 138 Q62 192 94 202 Q128 210 138 152 Z" fill="${ac}"/>
        <ellipse cx="102" cy="126" rx="41" ry="29" fill="#fff8e7"/>
        <line x1="102" y1="126" x2="102" y2="105" stroke="#2b1647" stroke-width="4" stroke-linecap="round"/>
        <line x1="102" y1="126" x2="124" y2="132" stroke="#c92a2a" stroke-width="3" stroke-linecap="round"/>
        <circle cx="102" cy="126" r="4" fill="#2b1647"/>
        <ellipse cx="52" cy="82" rx="40" ry="14" fill="#fff" opacity=".2"/>`;
      break;
    case"moonBoat":
      art=`<circle cx="100" cy="144" r="68" fill="${ac}"/>
        <circle cx="122" cy="122" r="58" fill="${c2}"/>
        <path d="M46 184 L152 184 L132 214 L66 214 Z" fill="#fff7e6"/>
        <polygon points="100,118 100,182 140,182" fill="#ffd166"/>
        <polygon points="96,130 96,182 64,182" fill="#f8f9fa"/>
        <path d="M0 228 Q48 214 100 228 T200 228 L200 290 L0 290Z" fill="#09152e" opacity=".88"/>
        <path d="M24 246 Q100 236 176 246" stroke="${ac}" stroke-width="2.5" fill="none" opacity=".55"/>`;
      break;
    case"keyholeMeadow":
      art=`<rect x="28" y="34" width="144" height="222" rx="14" fill="#140c24" stroke="${ac}" stroke-width="3"/>
        <defs><clipPath id="kh${id}"><circle cx="100" cy="112" r="34"/><polygon points="82,134 118,134 134,230 66,230"/></clipPath></defs>
        <g clip-path="url(#kh${id})">
          <rect x="55" y="70" width="90" height="165" fill="#60a5fa"/>
          <circle cx="100" cy="112" r="20" fill="#fef08a"/>
          <path d="M55 178 Q100 154 145 178 L145 235 L55 235Z" fill="#22c55e"/>
          <path d="M86 235 Q100 190 112 174" stroke="#fde047" stroke-width="6" fill="none"/>
        </g>
        <circle cx="100" cy="112" r="34" fill="none" stroke="${ac}" stroke-width="4"/>
        <path d="M82 140 L66 230 L134 230 L118 140" fill="none" stroke="${ac}" stroke-width="4"/>`;
      break;
    case"lanternFox":
      art=`<path d="M138 265 Q134 170 158 92 Q122 110 88 94" stroke="#2b192e" stroke-width="11" fill="none" stroke-linecap="round"/>
        <circle cx="96" cy="108" r="14" fill="${ac}" opacity=".95"/><circle cx="96" cy="108" r="24" fill="${ac}" opacity=".25"/>
        <circle cx="152" cy="118" r="11" fill="#ffe066"/><circle cx="152" cy="118" r="20" fill="#ffe066" opacity=".22"/>
        <path d="M0 242 Q100 226 200 242 L200 290 L0 290Z" fill="#1e112b"/>
        <!-- Seated Fox -->
        <path d="M54 244 Q42 206 66 184 Q88 206 84 244 Z" fill="#f97316"/>
        <polygon points="54,186 48,162 66,178" fill="#f97316"/><polygon points="78,186 84,162 68,178" fill="#f97316"/>
        <path d="M80 240 Q116 242 114 218 Q98 214 84 232Z" fill="#fb923c"/><circle cx="110" cy="221" r="6" fill="#fff7ed"/>`;
      break;
    case"stormBottle":
      art=`<rect x="82" y="42" width="36" height="36" rx="5" fill="#d97706"/>
        <path d="M78 76 L122 76 L122 104 Q166 124 166 172 L166 232 Q166 254 142 254 L58 254 Q34 254 34 232 L34 172 Q34 124 78 104 Z" fill="rgba(186,230,253,.16)" stroke="${ac}" stroke-width="4"/>
        <path d="M38 192 Q70 174 102 190 T162 188 L162 246 Q162 250 142 250 L58 250 Q38 250 38 246Z" fill="#0284c7" opacity=".82"/>
        <path d="M74 188 L126 188 L116 204 L82 204Z" fill="#78350f"/>
        <polygon points="100,138 100,186 126,180" fill="#fff7ed"/><polygon points="96,148 96,186 76,182" fill="#e2e8f0"/>
        <path d="M132 124 L118 146 L130 146 L116 170" stroke="#fde047" stroke-width="3.5" fill="none"/>`;
      break;
    case"owlBooks":
      art=`<rect x="44" y="218" width="114" height="22" rx="4" fill="#c92a2a" stroke="#ffe066" stroke-width="2"/>
        <rect x="54" y="196" width="96" height="22" rx="4" fill="#1d4ed8" stroke="#bae6fd" stroke-width="2"/>
        <rect x="38" y="174" width="120" height="22" rx="4" fill="#15803d" stroke="#bbf7d0" stroke-width="2"/>
        <ellipse cx="100" cy="126" rx="34" ry="48" fill="#d4a373"/>
        <ellipse cx="100" cy="136" rx="22" ry="32" fill="#faedcd"/>
        <circle cx="86" cy="108" r="13" fill="#fff"/><circle cx="114" cy="108" r="13" fill="#fff"/>
        <circle cx="86" cy="108" r="7" fill="#1a1230"/><circle cx="114" cy="108" r="7" fill="#1a1230"/>
        <polygon points="94,116 106,116 100,127" fill="${ac}"/>
        <circle cx="100" cy="54" r="18" fill="#fff3c4" opacity=".85"/>`;
      break;
    case"catLionMirror":
      art=`<ellipse cx="122" cy="134" rx="56" ry="82" fill="#451a03" stroke="${ac}" stroke-width="7"/>
        <ellipse cx="122" cy="134" rx="48" ry="74" fill="#311b47"/>
        <!-- Lion inside mirror -->
        <circle cx="122" cy="124" r="34" fill="#d97706"/>
        <circle cx="122" cy="124" r="22" fill="#fbbf24"/>
        <circle cx="114" cy="118" r="3" fill="#1f1224"/><circle cx="130" cy="118" r="3" fill="#1f1224"/>
        <polygon points="118,126 126,126 122,132" fill="#7c2d12"/>
        <!-- Tiny Black Cat facing mirror -->
        <ellipse cx="52" cy="222" rx="18" ry="26" fill="#0f0b1f"/>
        <circle cx="52" cy="190" r="14" fill="#0f0b1f"/>
        <polygon points="40,184 42,168 50,180" fill="#0f0b1f"/><polygon points="64,184 62,168 54,180" fill="#0f0b1f"/>
        <path d="M40 242 Q20 226 26 202" stroke="#0f0b1f" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      break;
    case"saturnBalloon":
      art=`<circle cx="142" cy="106" r="34" fill="#f4a261"/>
        <ellipse cx="142" cy="106" rx="64" ry="14" fill="none" stroke="#ffe066" stroke-width="6" transform="rotate(-18 142 106)"/>
        <path d="M72 90 C40 90 30 124 44 154 C54 174 62 184 64 192 L80 192 C82 184 90 174 100 154 C114 124 104 90 72 90Z" fill="${ac}"/>
        <path d="M72 90 C58 90 54 124 62 192 L82 192 C90 124 86 90 72 90Z" fill="#ffd166" opacity=".88"/>
        <line x1="65" y1="192" x2="65" y2="210" stroke="#fff" stroke-width="2"/><line x1="79" y1="192" x2="79" y2="210" stroke="#fff" stroke-width="2"/>
        <rect x="61" y="210" width="22" height="16" rx="3" fill="#92400e"/>`;
      break;
    case"openCage":
      art=`<path d="M56 112 C56 64 144 64 144 112 L144 234 L56 234 Z" fill="none" stroke="${ac}" stroke-width="4.5"/>
        <line x1="78" y1="76" x2="78" y2="234" stroke="${ac}" stroke-width="2.5"/><line x1="100" y1="70" x2="100" y2="234" stroke="${ac}" stroke-width="2.5"/><line x1="122" y1="76" x2="122" y2="234" stroke="${ac}" stroke-width="2.5"/>
        <rect x="92" y="156" width="38" height="44" fill="#241b35" stroke="${ac}" stroke-width="3" transform="skewY(-14)"/>
        <!-- Paper Birds flying out -->
        <path d="M126 146 L146 132 L138 150 L154 144 Z" fill="#fff8e7"/>
        <path d="M142 104 L168 88 L156 108 L174 102 Z" fill="#ffd166"/>
        <path d="M116 62 L140 44 L130 66 L148 58 Z" fill="#93c5fd"/>`;
      break;
    case"hourglassCity":
      art=`<rect x="44" y="42" width="112" height="12" rx="5" fill="${ac}"/><rect x="44" y="240" width="112" height="12" rx="5" fill="${ac}"/>
        <path d="M54 54 L146 54 L106 146 L146 240 L54 240 L94 146 Z" fill="rgba(255,248,230,.12)" stroke="#fde68a" stroke-width="3.5"/>
        <path d="M68 238 L132 238 L100 184 Z" fill="#f59e0b"/>
        <rect x="82" y="198" width="10" height="38" fill="#1e1b4b"/><rect x="96" y="182" width="12" height="54" fill="#312e81"/><rect x="112" y="206" width="10" height="30" fill="#1e1b4b"/>
        <line x1="100" y1="146" x2="100" y2="186" stroke="#fde047" stroke-width="3" stroke-dasharray="4 4"/>
        <path d="M68 62 L132 62 L100 124 Z" fill="#fbbf24" opacity=".6"/>`;
      break;
    case"origamiDragon":
      art=`<polygon points="34,110 82,64 114,98 76,128" fill="${ac}"/>
        <polygon points="82,64 148,54 128,118 114,98" fill="#fb8500"/>
        <polygon points="114,98 174,104 146,144 106,132" fill="#e63946"/>
        <polygon points="106,132 146,144 132,208 86,184" fill="#ffb703"/>
        <polygon points="86,184 132,208 168,242 104,234" fill="#fb8500"/>
        <circle cx="58" cy="100" r="4" fill="#1a0b14"/>
        <!-- Tiny silhouetted knight -->
        <rect x="42" y="218" width="14" height="28" rx="3" fill="#e2e8f0"/><circle cx="49" cy="210" r="7" fill="#e2e8f0"/>
        <line x1="56" y1="226" x2="78" y2="204" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
      break;
    case"galaxyTeacup":
      art=`<ellipse cx="100" cy="222" rx="68" ry="14" fill="#e2e8f0"/>
        <path d="M46 142 L154 142 L140 218 Q100 232 60 218 Z" fill="#fff8f0" stroke="${ac}" stroke-width="3"/>
        <path d="M150 156 Q178 156 176 182 Q174 202 144 198" fill="none" stroke="#fff8f0" stroke-width="8"/>
        <ellipse cx="100" cy="142" rx="54" ry="14" fill="#1e1b4b"/>
        <!-- Swirl galaxy rising out -->
        <path d="M72 138 Q56 90 104 72 Q152 54 122 114 Q96 142 136 122" fill="none" stroke="${ac}" stroke-width="7" stroke-linecap="round" opacity=".82"/>
        <circle cx="96" cy="86" r="10" fill="#fde047"/><circle cx="128" cy="96" r="5" fill="#7dd3fc"/><circle cx="72" cy="104" r="4" fill="#f472b6"/>`;
      break;
    case"moonSwing":
      art=`<circle cx="102" cy="92" r="52" fill="${ac}"/><circle cx="124" cy="78" r="44" fill="${c1}"/>
        <line x1="80" y1="138" x2="80" y2="226" stroke="#fde68a" stroke-width="2.5"/>
        <line x1="114" y1="136" x2="114" y2="226" stroke="#fde68a" stroke-width="2.5"/>
        <rect x="70" y="224" width="54" height="8" rx="4" fill="#d97706"/>
        <circle cx="97" cy="186" r="10" fill="#121836"/>
        <path d="M88 198 L106 198 L112 224 L82 224 Z" fill="#ef476f"/>`;
      break;
    case"balloonHouse":
      art=`<line x1="100" y1="168" x2="72" y2="96" stroke="#fff" stroke-width="1.5"/>
        <line x1="100" y1="168" x2="100" y2="74" stroke="#fff" stroke-width="1.5"/>
        <line x1="100" y1="168" x2="128" y2="96" stroke="#fff" stroke-width="1.5"/>
        <circle cx="70" cy="86" r="24" fill="${ac}"/><circle cx="100" cy="64" r="26" fill="#ffd166"/><circle cx="130" cy="88" r="23" fill="#4cc9f0"/>
        <circle cx="84" cy="104" r="18" fill="#a855f7"/><circle cx="116" cy="104" r="18" fill="#22c55e"/>
        <rect x="66" y="176" width="68" height="54" rx="4" fill="#f59e0b"/>
        <polygon points="58,178 100,144 142,178" fill="#b91c1c"/>
        <rect x="88" y="196" width="22" height="34" fill="#451a03"/><rect x="72" y="188" width="12" height="12" fill="#fef08a"/>`;
      break;
    case"puppetFree":
      art=`<line x1="48" y1="54" x2="152" y2="54" stroke="${ac}" stroke-width="7" stroke-linecap="round"/>
        <line x1="72" y1="54" x2="72" y2="112" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="4 4"/>
        <line x1="128" y1="54" x2="128" y2="118" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="4 4"/>
        <circle cx="100" cy="144" r="16" fill="#fde68a"/>
        <rect x="88" y="164" width="24" height="44" rx="8" fill="#e11d48"/>
        <line x1="88" y1="172" x2="62" y2="196" stroke="#fde68a" stroke-width="7" stroke-linecap="round"/>
        <line x1="112" y1="172" x2="142" y2="144" stroke="#fde68a" stroke-width="7" stroke-linecap="round"/>
        <path d="M138 134 L154 122 M140 122 L154 136" stroke="#7dd3fc" stroke-width="3.5"/>
        <line x1="94" y1="208" x2="84" y2="250" stroke="#fde68a" stroke-width="7" stroke-linecap="round"/>
        <line x1="106" y1="208" x2="116" y2="250" stroke="#fde68a" stroke-width="7" stroke-linecap="round"/>`;
      break;
    case"lakePiano":
      art=`<circle cx="100" cy="76" r="28" fill="#fef9c3" opacity=".88"/>
        <rect x="0" y="196" width="200" height="94" fill="#0b2338" opacity=".8"/>
        <path d="M44 170 L156 170 L156 196 L44 196 Z" fill="#0f172a"/>
        <path d="M48 170 L140 112 L152 126 L76 170 Z" fill="#1e293b" stroke="${ac}" stroke-width="2"/>
        <rect x="52" y="176" width="96" height="10" fill="#fff"/>
        <path d="M44 218 Q100 206 156 218 M28 242 Q100 232 172 242" stroke="${ac}" stroke-width="2.5" fill="none" opacity=".5"/>`;
      break;
    case"starUmbrella":
      art=`<path d="M24 148 C34 72 166 72 176 148 Q152 134 126 148 Q100 134 74 148 Q48 134 24 148 Z" fill="#ef4444" stroke="${ac}" stroke-width="3"/>
        <line x1="100" y1="138" x2="100" y2="246" stroke="#fde68a" stroke-width="5"/>
        <path d="M100 246 Q100 264 116 260" stroke="#fde68a" stroke-width="5" fill="none" stroke-linecap="round"/>
        <!-- Tiny village tucked underneath -->
        <rect x="56" y="216" width="24" height="30" fill="#312e81"/><polygon points="52,216 68,200 84,216" fill="#f59e0b"/>
        <rect x="118" y="210" width="28" height="36" fill="#1e3a8a"/><polygon points="114,210 132,192 150,210" fill="#fb7185"/>
        <g stroke="${ac}" stroke-width="2.5" stroke-linecap="round"><line x1="42" y1="40" x2="54" y2="66"/><line x1="104" y1="28" x2="112" y2="56"/><line x1="158" y1="42" x2="148" y2="68"/></g>`;
      break;
    case"subJelly":
      art=`<ellipse cx="96" cy="186" rx="52" ry="26" fill="#f59e0b" stroke="#fef08a" stroke-width="3"/>
        <rect x="86" y="144" width="24" height="22" rx="5" fill="#d97706"/>
        <circle cx="76" cy="186" r="9" fill="#bae6fd"/><circle cx="100" cy="186" r="9" fill="#bae6fd"/><circle cx="124" cy="186" r="9" fill="#bae6fd"/>
        <!-- Glowing Jellyfish -->
        <path d="M40 96 C40 62 92 62 92 96 Z" fill="${ac}" opacity=".85"/>
        <path d="M48 96 Q44 122 52 138 M66 96 Q68 126 62 144 M82 96 Q86 120 78 136" stroke="${ac}" stroke-width="3" fill="none"/>
        <path d="M126 112 C126 86 168 86 168 112 Z" fill="#f472b6" opacity=".82"/>
        <path d="M134 112 Q130 136 138 148 M150 112 Q154 136 148 152" stroke="#f472b6" stroke-width="2.5" fill="none"/>`;
      break;
    case"bookPhoenix":
      art=`<path d="M24 222 Q64 202 100 226 Q136 202 176 222 L168 252 Q132 234 100 256 Q68 234 32 252 Z" fill="#fff8e7" stroke="${ac}" stroke-width="3"/>
        <path d="M100 212 C62 178 24 130 42 74 C64 104 82 118 96 142 C88 100 100 54 100 44 C100 54 112 100 104 142 C118 118 136 104 158 74 C176 130 138 178 100 212 Z" fill="#f97316"/>
        <path d="M100 198 C80 166 64 134 74 96 C88 118 96 132 100 150 C104 132 112 118 126 96 C136 134 120 166 100 198 Z" fill="#fde047"/>`;
      break;
    case"astroRose":
      art=`<path d="M0 236 Q100 198 200 236 L200 290 L0 290Z" fill="#334155"/>
        <!-- Tiny Astronaut -->
        <circle cx="72" cy="156" r="20" fill="#f8fafc"/><rect x="60" y="148" width="24" height="14" rx="7" fill="#1e293b"/>
        <rect x="58" y="176" width="28" height="36" rx="10" fill="#e2e8f0"/>
        <!-- Glowing Rose under dome -->
        <path d="M138 224 L138 172" stroke="#22c55e" stroke-width="4"/>
        <circle cx="138" cy="166" r="14" fill="${ac}"/><circle cx="138" cy="166" r="24" fill="${ac}" opacity=".22"/>
        <path d="M114 226 L114 164 C114 136 162 136 162 164 L162 226 Z" fill="rgba(255,255,255,.12)" stroke="#bae6fd" stroke-width="2.5"/>`;
      break;
    case"turtleLight":
      art=`<path d="M0 214 Q50 202 100 214 T200 214 L200 290 L0 290Z" fill="#075985"/>
        <path d="M38 214 C44 150 156 150 162 214 Z" fill="#15803d" stroke="#86efac" stroke-width="3"/>
        <circle cx="174" cy="206" r="14" fill="#22c55e"/><circle cx="179" cy="203" r="2.5" fill="#052e16"/>
        <rect x="90" y="96" width="20" height="62" fill="#fff7ed"/><rect x="90" y="114" width="20" height="12" fill="#ef4444"/><rect x="90" y="138" width="20" height="12" fill="#ef4444"/>
        <polygon points="84,96 116,96 100,76" fill="#ef4444"/>
        <circle cx="100" cy="88" r="8" fill="${ac}"/><polygon points="106,88 196,62 196,112" fill="${ac}" opacity=".3"/>`;
      break;
    case"starCampfire":
      art=`<path d="M0 242 L200 242 L200 290 L0 290Z" fill="#141026"/>
        <path d="M68 242 L132 232 M68 232 L132 242" stroke="#78350f" stroke-width="9" stroke-linecap="round"/>
        <path d="M100 170 C74 202 74 234 100 238 C126 234 126 202 100 170 Z" fill="${ac}"/>
        <path d="M100 192 C86 212 88 232 100 236 C112 232 114 212 100 192 Z" fill="#fde047"/>
        <!-- Constellation sparks -->
        <g stroke="#fde68a" stroke-width="1.5" opacity=".75"><line x1="60" y1="88" x2="96" y2="62"/><line x1="96" y1="62" x2="142" y2="82"/><line x1="142" y1="82" x2="122" y2="128"/><line x1="60" y1="88" x2="122" y2="128"/></g>
        <g fill="#fff8d6"><circle cx="60" cy="88" r="4"/><circle cx="96" cy="62" r="5"/><circle cx="142" cy="82" r="4.5"/><circle cx="122" cy="128" r="3.5"/></g>`;
      break;
    case"moonBike":
      art=`<circle cx="100" cy="128" r="64" fill="${ac}"/>
        <g stroke="#1b1236" stroke-width="4" fill="none">
          <circle cx="68" cy="150" r="20"/><circle cx="132" cy="150" r="20"/>
          <path d="M68 150 L94 120 L124 120 L132 150 M94 120 L102 150 L68 150 M120 108 L130 108"/>
        </g>
        <path d="M0 244 L36 192 L62 244 L94 198 L130 244 L164 188 L200 244 L200 290 L0 290Z" fill="#120c29"/>`;
      break;
    case"coralHelmet":
      art=`<circle cx="100" cy="176" r="54" fill="#b45309" stroke="#fde68a" stroke-width="4"/>
        <circle cx="100" cy="176" r="28" fill="#0f2940" stroke="#fcd34d" stroke-width="4"/>
        <line x1="74" y1="176" x2="126" y2="176" stroke="#fcd34d" stroke-width="3"/><line x1="100" y1="150" x2="100" y2="202" stroke="#fcd34d" stroke-width="3"/>
        <!-- Blooming coral & flowers -->
        <path d="M84 126 Q72 86 52 72 M100 122 Q100 74 106 54 M118 128 Q138 92 156 80" stroke="#22c55e" stroke-width="5" fill="none" stroke-linecap="round"/>
        <circle cx="52" cy="72" r="14" fill="${ac}"/><circle cx="106" cy="54" r="16" fill="#fb7185"/><circle cx="156" cy="80" r="13" fill="#fde047"/>`;
      break;
    case"chessFalls":
      art=`<polygon points="24,136 100,96 176,136 100,176" fill="#f8fafc"/>
        <polygon points="62,116 100,96 138,116 100,136" fill="#1e293b"/>
        <polygon points="62,156 100,136 138,156 100,176" fill="#1e293b"/>
        <rect x="78" y="168" width="44" height="122" fill="#38bdf8" opacity=".68"/>
        <path d="M84 176 L84 282 M100 176 L100 282 M116 176 L116 282" stroke="#e0f2fe" stroke-width="3" stroke-dasharray="10 8"/>
        <!-- King piece near edge -->
        <rect x="92" y="92" width="16" height="32" rx="4" fill="#ffd166"/><circle cx="100" cy="86" r="9" fill="#ffd166"/>
        <path d="M100 66 L100 78 M94 72 L106 72" stroke="#ffd166" stroke-width="3.5"/>`;
      break;
    case"snowClock":
      art=`<rect x="64" y="92" width="72" height="198" fill="#1e293b" stroke="${ac}" stroke-width="2.5"/>
        <polygon points="56,92 100,32 144,92" fill="#334155"/>
        <circle cx="100" cy="144" r="28" fill="#fff8e7" stroke="#fbbf24" stroke-width="4"/>
        <line x1="100" y1="144" x2="100" y2="122" stroke="#0f172a" stroke-width="3.5"/>
        <line x1="100" y1="144" x2="116" y2="144" stroke="#0f172a" stroke-width="3"/>
        <g fill="#fff" opacity=".88"><circle cx="32" cy="70" r="3"/><circle cx="48" cy="156" r="3.5"/><circle cx="164" cy="96" r="3"/><circle cx="172" cy="196" r="4"/><circle cx="38" cy="228" r="3"/></g>`;
      break;
    case"cloudTrain":
      art=`<ellipse cx="46" cy="212" rx="52" ry="22" fill="#fff" opacity=".82"/>
        <ellipse cx="108" cy="218" rx="64" ry="24" fill="#fff" opacity=".88"/>
        <ellipse cx="166" cy="210" rx="46" ry="20" fill="#fff" opacity=".82"/>
        <rect x="44" y="156" width="98" height="40" rx="8" fill="#1e1b4b" stroke="${ac}" stroke-width="3"/>
        <rect x="116" y="128" width="20" height="28" fill="${ac}"/>
        <circle cx="64" cy="198" r="10" fill="${ac}"/><circle cx="96" cy="198" r="10" fill="${ac}"/><circle cx="128" cy="198" r="10" fill="${ac}"/>
        <circle cx="134" cy="108" r="12" fill="#fff" opacity=".75"/><circle cx="152" cy="88" r="17" fill="#fff" opacity=".55"/><circle cx="174" cy="64" r="20" fill="#fff" opacity=".35"/>`;
      break;
    case"starGondola":
      art=`<path d="M0 176 L200 176 L200 290 L0 290Z" fill="#09112b"/>
        <path d="M26 172 Q100 206 174 166 Q148 188 100 190 Q52 190 26 172 Z" fill="#18181b" stroke="${ac}" stroke-width="2.5"/>
        <circle cx="150" cy="150" r="8" fill="#18181b"/><rect x="145" y="158" width="10" height="20" fill="#18181b"/>
        <line x1="146" y1="166" x2="120" y2="210" stroke="${ac}" stroke-width="3"/>
        <circle cx="52" cy="152" r="8" fill="${ac}"/><circle cx="52" cy="224" r="8" fill="${ac}" opacity=".4"/>
        <circle cx="98" cy="76" r="22" fill="#fff3c4"/><circle cx="98" cy="242" r="22" fill="#fff3c4" opacity=".28"/>`;
      break;
    case"violinBridge":
      art=`<path d="M0 160 L56 174 L48 290 L0 290Z" fill="#1e1133"/><path d="M200 160 L144 174 L152 290 L200 290Z" fill="#1e1133"/>
        <path d="M36 174 Q100 144 164 174 L164 190 Q100 164 36 190 Z" fill="${ac}"/>
        <line x1="40" y1="176" x2="160" y2="176" stroke="#fff8e7" stroke-width="2"/>
        <line x1="40" y1="181" x2="160" y2="181" stroke="#fff8e7" stroke-width="1.5"/>
        <circle cx="100" cy="128" r="10" fill="#fff"/><path d="M95 138 L105 138 L108 162 L92 162Z" fill="#fff"/>`;
      break;
    case"wolfCrown":
      art=`<circle cx="100" cy="96" r="44" fill="#fff8dc" opacity=".82"/>
        <path d="M36 254 C46 192 84 174 114 176 C148 178 168 206 168 254 Z" fill="#475569"/>
        <polygon points="60,188 52,158 76,178" fill="#64748b"/><polygon points="88,182 96,154 106,178" fill="#64748b"/>
        <!-- Golden Crown resting on head -->
        <polygon points="62,164 68,138 82,154 94,134 104,164" fill="${ac}" stroke="#fff3c4" stroke-width="2"/>
        <circle cx="72" cy="202" r="3" fill="#0f172a"/>`;
      break;
    case"sunkenLib":
      art=`<rect x="26" y="64" width="148" height="194" rx="8" fill="#092033" stroke="${ac}" stroke-width="2.5"/>
        <line x1="26" y1="126" x2="174" y2="126" stroke="${ac}" stroke-width="4"/><line x1="26" y1="188" x2="174" y2="188" stroke="${ac}" stroke-width="4"/>
        <g fill="#f59e0b"><rect x="38" y="80" width="14" height="44"/><rect x="56" y="90" width="12" height="34" fill="#ef4444"/><rect x="74" y="76" width="16" height="48" fill="#8b5cf6"/><rect x="130" y="142" width="14" height="44" fill="#22c55e"/><rect x="148" y="136" width="14" height="50"/></g>
        <!-- Glowing fish swimming past -->
        <path d="M74 158 Q96 144 116 158 Q96 172 74 158 L62 148 L62 168 Z" fill="#fde047"/>
        <circle cx="106" cy="156" r="2.5" fill="#092033"/>`;
      break;
    case"skyKey":
      art=`<path d="M100 32 L100 258" stroke="#fde047" stroke-width="2" opacity=".3"/>
        <circle cx="100" cy="96" r="34" fill="none" stroke="${ac}" stroke-width="11"/>
        <circle cx="100" cy="96" r="14" fill="none" stroke="#fff8d6" stroke-width="3"/>
        <rect x="94" y="128" width="12" height="106" rx="5" fill="${ac}"/>
        <rect x="104" y="196" width="24" height="10" rx="3" fill="${ac}"/><rect x="104" y="216" width="18" height="10" rx="3" fill="${ac}"/>
        <path d="M40 70 l6 12 12 6-12 6-6 12-6-12-12-6 12-6z" fill="#fff8d6"/>`;
      break;
    case"shellStairs":
      art=`<circle cx="100" cy="150" r="72" fill="${ac}" opacity=".85"/>
        <path d="M100 150 m-56 0 a56 56 0 1 1 112 0 a44 44 0 1 1 -88 0 a30 30 0 1 1 60 0 a16 16 0 1 1 -32 0" fill="none" stroke="#3b1d5a" stroke-width="7" stroke-linecap="round"/>
        <g stroke="#fff8f0" stroke-width="3"><line x1="100" y1="150" x2="100" y2="82"/><line x1="100" y1="150" x2="152" y2="150"/><line x1="100" y1="150" x2="54" y2="178"/></g>
        <circle cx="100" cy="150" r="9" fill="#fde047"/>`;
      break;
    case"desertDoor":
      art=`<circle cx="152" cy="76" r="28" fill="${ac}"/>
        <path d="M0 212 Q60 186 120 210 T200 202 L200 290 L0 290Z" fill="#d97706"/>
        <path d="M0 236 Q78 216 200 244 L200 290 L0 290Z" fill="#b45309"/>
        <rect x="74" y="106" width="52" height="114" rx="4" fill="#38bdf8" stroke="#fff8e7" stroke-width="5"/>
        <path d="M76 196 Q100 184 124 196 L124 218 L76 218 Z" fill="#1d4ed8"/>
        <polygon points="74,220 126,220 166,262 106,262" fill="#451a03" opacity=".45"/>`;
      break;
    case"prismPeaks":
      art=`<polygon points="100,56 36,196 164,196" fill="rgba(224,242,254,.22)" stroke="#fff" stroke-width="4"/>
        <line x1="0" y1="138" x2="66" y2="128" stroke="#fff" stroke-width="5"/>
        <polygon points="128,120 200,88 200,104" fill="#ef4444"/><polygon points="131,126 200,108 200,124" fill="#fbbf24"/>
        <polygon points="134,132 200,128 200,144" fill="#22c55e"/><polygon points="137,138 200,148 200,164" fill="#38bdf8"/>
        <polygon points="0,256 64,196 124,256 164,204 200,256 200,290 0,290" fill="#0f172a"/>`;
      break;
    case"poppyQueen":
      art=`<g fill="#ef4444"><circle cx="42" cy="226" r="18"/><circle cx="78" cy="236" r="20"/><circle cx="132" cy="232" r="19"/><circle cx="164" cy="222" r="17"/></g>
        <g fill="#1f1224"><circle cx="42" cy="226" r="5"/><circle cx="78" cy="236" r="6"/><circle cx="132" cy="232" r="5"/><circle cx="164" cy="222" r="5"/></g>
        <!-- Ivory Chess Queen -->
        <path d="M74 224 L126 224 L116 146 L84 146 Z" fill="#fff8e7"/>
        <ellipse cx="100" cy="146" rx="22" ry="7" fill="#fde68a"/>
        <polygon points="78,140 72,102 88,124 100,94 112,124 128,102 122,140" fill="#fff8e7" stroke="#f59e0b" stroke-width="2"/>
        <circle cx="100" cy="88" r="6" fill="#ffd166"/>`;
      break;
    case"cloudMill":
      art=`<ellipse cx="100" cy="234" rx="82" ry="26" fill="#fff" opacity=".86"/>
        <polygon points="74,232 88,128 112,128 126,232" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>
        <circle cx="100" cy="126" r="18" fill="${ac}"/>
        <g stroke="#fff8e7" stroke-width="6" stroke-linecap="round">
          <line x1="100" y1="126" x2="42" y2="74"/><line x1="100" y1="126" x2="158" y2="178"/>
          <line x1="100" y1="126" x2="152" y2="68"/><line x1="100" y1="126" x2="48" y2="184"/>
        </g>
        <circle cx="100" cy="126" r="8" fill="#1e293b"/>`;
      break;
    case"snowPhone":
      art=`<polygon points="28,246 48,144 68,246" fill="#0f293a"/><polygon points="134,246 156,134 178,246" fill="#0f293a"/>
        <rect x="74" y="108" width="52" height="138" rx="6" fill="${ac}" stroke="#fecdd3" stroke-width="2.5"/>
        <rect x="82" y="122" width="36" height="68" rx="3" fill="#fef08a"/>
        <circle cx="100" cy="156" r="52" fill="#fef08a" opacity=".18"/>
        <path d="M0 244 L200 244 L200 290 L0 290Z" fill="#e0f2fe"/>`;
      break;
    case"mazeGarden":
      art=`<rect x="26" y="48" width="148" height="194" rx="74" fill="none" stroke="${ac}" stroke-width="9"/>
        <rect x="46" y="70" width="108" height="150" rx="54" fill="none" stroke="#34d399" stroke-width="8" stroke-dasharray="190 28"/>
        <rect x="66" y="92" width="68" height="106" rx="34" fill="none" stroke="${ac}" stroke-width="8" stroke-dasharray="140 24"/>
        <rect x="86" y="114" width="28" height="62" rx="14" fill="none" stroke="#fde047" stroke-width="6"/>
        <circle cx="100" cy="145" r="7" fill="#fff"/>`;
      break;
    case"paperComet":
      art=`<path d="M18 242 Q76 196 122 140" stroke="${ac}" stroke-width="14" fill="none" opacity=".32" stroke-linecap="round"/>
        <path d="M24 236 Q78 192 126 138" stroke="#fff8d6" stroke-width="4" fill="none" stroke-dasharray="8 8"/>
        <polygon points="94,132 172,72 138,162 122,142" fill="#fff"/>
        <polygon points="122,142 172,72 138,162" fill="#cbd5e1"/>
        <circle cx="172" cy="72" r="14" fill="#fde047" opacity=".4"/>`;
      break;
    case"lanternDragon":
      art=`<circle cx="100" cy="166" r="24" fill="${ac}"/><circle cx="100" cy="166" r="44" fill="${ac}" opacity=".22"/>
        <path d="M100 94 C156 94 166 172 136 218 C108 256 44 236 44 176 C44 128 74 114 96 122" fill="none" stroke="#10b981" stroke-width="18" stroke-linecap="round"/>
        <polygon points="92,108 118,120 96,134" fill="#34d399"/>
        <circle cx="104" cy="118" r="3" fill="#fef08a"/>`;
      break;
    case"moonBridge":
      art=`<circle cx="100" cy="96" r="42" fill="#fff3c4"/>
        <path d="M0 198 Q50 162 88 182" stroke="#1e1b4b" stroke-width="12" fill="none"/>
        <path d="M200 198 Q150 162 112 182" stroke="#1e1b4b" stroke-width="12" fill="none"/>
        <circle cx="76" cy="156" r="8" fill="${ac}"/><line x1="76" y1="164" x2="94" y2="162" stroke="${ac}" stroke-width="4"/>
        <circle cx="124" cy="156" r="8" fill="#7dd3fc"/><line x1="124" y1="164" x2="106" y2="162" stroke="#7dd3fc" stroke-width="4"/>
        <circle cx="100" cy="162" r="5" fill="#fde047"/>`;
      break;
    case"citySundial":
      art=`<circle cx="144" cy="72" r="30" fill="${ac}"/>
        <ellipse cx="100" cy="212" rx="76" ry="32" fill="#f59e0b" stroke="#fff3c4" stroke-width="4"/>
        <polygon points="100,212 100,118 144,212" fill="#451a03"/>
        <path d="M36 212 L48 182 L60 212 L72 174 L84 212" fill="#1e1b4b" opacity=".55"/>`;
      break;
    case"skyCarousel":
      art=`<polygon points="34,126 100,66 166,126" fill="${ac}" stroke="#ffe066" stroke-width="3"/>
        <rect x="44" y="210" width="112" height="16" rx="6" fill="#ffd166"/>
        <line x1="66" y1="126" x2="66" y2="210" stroke="#fde68a" stroke-width="3"/><line x1="100" y1="126" x2="100" y2="210" stroke="#fde68a" stroke-width="4"/><line x1="134" y1="126" x2="134" y2="210" stroke="#fde68a" stroke-width="3"/>
        <circle cx="66" cy="172" r="12" fill="#fff"/><circle cx="134" cy="160" r="12" fill="#7dd3fc"/>
        <ellipse cx="100" cy="242" rx="76" ry="20" fill="#fff" opacity=".32"/>`;
      break;
    case"starCloak":
      art=`<path d="M100 62 C68 62 42 150 28 256 L172 256 C158 150 132 62 100 62 Z" fill="#09071a" stroke="${ac}" stroke-width="3"/>
        <circle cx="100" cy="90" r="16" fill="#1e1b4b" stroke="${ac}" stroke-width="2"/>
        <g fill="#fde047"><circle cx="84" cy="146" r="3"/><circle cx="118" cy="166" r="4"/><circle cx="72" cy="204" r="3.5"/><circle cx="128" cy="222" r="3"/><circle cx="98" cy="192" r="2.5"/></g>
        <path d="M84 146 L118 166 L98 192 L72 204" stroke="#c4b5fd" stroke-width="1.5" fill="none" opacity=".6"/>`;
      break;
    case"seaMirror":
      art=`<rect x="0" y="196" width="200" height="94" fill="#0c4a6e"/>
        <rect x="60" y="72" width="80" height="136" rx="40" fill="#312e81" stroke="${ac}" stroke-width="6"/>
        <circle cx="100" cy="122" r="22" fill="#ff9f43"/>
        <path d="M64 168 Q100 154 136 168 L136 202 L64 202 Z" fill="#ec4899" opacity=".7"/>
        <path d="M40 226 Q100 218 160 226 M58 248 Q100 242 142 248" stroke="${ac}" stroke-width="2.5" fill="none" opacity=".6"/>`;
      break;
    case"vineCello":
      art=`<path d="M100 72 C76 72 68 106 80 132 C58 148 56 206 100 212 C144 206 142 148 120 132 C132 106 124 72 100 72 Z" fill="#b45309" stroke="#fde68a" stroke-width="3"/>
        <rect x="96" y="34" width="8" height="176" fill="#451a03"/>
        <path d="M54 200 Q92 158 144 126 Q116 96 64 78" fill="none" stroke="#4ade80" stroke-width="5" stroke-linecap="round"/>
        <circle cx="64" cy="78" r="10" fill="${ac}"/><circle cx="144" cy="126" r="12" fill="#fde047"/><circle cx="72" cy="176" r="9" fill="${ac}"/>`;
      break;
    case"koiBridge":
      art=`<path d="M10 156 Q100 94 190 156" fill="none" stroke="#ef4444" stroke-width="12" stroke-linecap="round"/>
        <path d="M22 144 Q100 84 178 144" fill="none" stroke="#fde68a" stroke-width="4"/>
        <ellipse cx="68" cy="216" rx="26" ry="12" fill="${ac}" transform="rotate(-14 68 216)"/>
        <ellipse cx="136" cy="232" rx="24" ry="11" fill="#fff7ed" transform="rotate(18 136 232)"/>
        <circle cx="136" cy="232" r="5" fill="#ef4444"/>`;
      break;
    case"snowCastle":
      art=`<circle cx="100" cy="140" r="68" fill="rgba(224,242,254,.16)" stroke="${ac}" stroke-width="4"/>
        <rect x="54" y="206" width="92" height="28" rx="8" fill="#78350f" stroke="#fbbf24" stroke-width="2.5"/>
        <rect x="74" y="148" width="52" height="52" fill="#cbd5e1"/><polygon points="70,148 84,116 98,148" fill="#3b82f6"/>
        <polygon points="102,148 116,116 130,148" fill="#3b82f6"/><polygon points="88,148 100,104 112,148" fill="#ec4899"/>
        <g fill="#fff"><circle cx="64" cy="108" r="3"/><circle cx="134" cy="112" r="3"/><circle cx="96" cy="88" r="2.5"/></g>`;
      break;
    case"craneSunset":
      art=`<circle cx="100" cy="186" r="54" fill="${ac}"/>
        <path d="M0 218 L200 218 L200 290 L0 290Z" fill="#2b0d24"/>
        <polygon points="44,126 78,108 66,136 92,132" fill="#fff8f0"/>
        <polygon points="104,92 146,72 132,106 160,100" fill="#fff8f0"/>
        <polygon points="64,166 96,154 88,176 110,172" fill="#ffe4e6"/>`;
      break;
    case"compassIsland":
      art=`<polygon points="48,172 152,172 118,246 82,246" fill="#52525b"/>
        <ellipse cx="100" cy="172" rx="54" ry="16" fill="#22c55e"/>
        <circle cx="100" cy="104" r="42" fill="none" stroke="${ac}" stroke-width="4"/>
        <polygon points="100,56 112,104 100,152 88,104" fill="#ef4444"/>
        <polygon points="54,104 100,92 146,104 100,116" fill="#fff8e7"/>`;
      break;
    case"bookTree":
      art=`<path d="M22 224 Q64 204 100 228 Q136 204 178 224 L170 252 Q132 234 100 256 Q68 234 30 252 Z" fill="#fff8e7" stroke="${ac}" stroke-width="3"/>
        <path d="M100 224 L100 132 M100 166 L68 134 M100 154 L132 126" stroke="#78350f" stroke-width="10" stroke-linecap="round"/>
        <circle cx="100" cy="106" r="40" fill="#22c55e"/><circle cx="68" cy="126" r="28" fill="#16a34a"/><circle cx="132" cy="124" r="28" fill="#4ade80"/>
        <circle cx="88" cy="96" r="5" fill="${ac}"/><circle cx="122" cy="118" r="5" fill="#fb7185"/><circle cx="64" cy="128" r="4.5" fill="${ac}"/>`;
      break;
    default: // rainbowLight
      art=`<rect x="86" y="138" width="28" height="106" fill="#fff8f0"/>
        <polygon points="78,138 122,138 100,108" fill="#ef4444"/>
        <circle cx="100" cy="126" r="10" fill="#fde047"/>
        <path d="M110 120 L200 72 L200 92 L110 124 Z" fill="#ef4444" opacity=".82"/>
        <path d="M110 124 L200 92 L200 112 L110 128 Z" fill="#fbbf24" opacity=".82"/>
        <path d="M110 128 L200 112 L200 132 L110 132 Z" fill="#22c55e" opacity=".82"/>
        <path d="M110 132 L200 132 L200 152 L110 136 Z" fill="#38bdf8" opacity=".82"/>
        <path d="M0 242 Q50 228 100 242 T200 242 L200 290 L0 290Z" fill="#0f172a"/>`;
      break;
    // --- FUN & SURREAL EXPANSION (55-110) ---
    case"duckKing":
      art=`<ellipse cx="100" cy="238" rx="84" ry="24" fill="#38bdf8" opacity=".45"/><ellipse cx="100" cy="240" rx="64" ry="15" fill="#7dd3fc" opacity=".38"/>
        <ellipse cx="102" cy="192" rx="52" ry="34" fill="#fde047"/><circle cx="74" cy="144" r="28" fill="#fde047"/>
        <path d="M46 144 Q24 146 28 156 Q44 162 56 154 Z" fill="#f97316"/>
        <circle cx="66" cy="138" r="4.5" fill="#0f172a"/><circle cx="67.5" cy="136.5" r="1.5" fill="#fff"/>
        <path d="M56 118 L60 94 L72 108 L80 90 L88 108 L96 96 L96 118 Z" fill="#f59e0b" stroke="#fff7cc" stroke-width="2"/>
        <path d="M88 186 Q128 176 146 196 Q122 212 90 202 Z" fill="#eab308"/>`;
      break;
    case"raccoonMoon":
      art=`<path d="M0 245 Q60 225 120 245 T200 238 L200 290 L0 290 Z" fill="#090d1a"/>
        <circle cx="136" cy="116" r="42" fill="#fef08a" opacity=".95"/><circle cx="122" cy="104" r="7" fill="#eab308" opacity=".35"/><circle cx="148" cy="128" r="10" fill="#eab308" opacity=".3"/>
        <path d="M88 144 Q124 88 174 114 Q182 162 126 174 Z" fill="#475569" opacity=".68" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4 3"/>
        <ellipse cx="66" cy="216" rx="28" ry="34" fill="#64748b"/><circle cx="66" cy="168" r="22" fill="#94a3b8"/>
        <polygon points="48,154 54,136 62,150" fill="#475569"/><polygon points="70,150 78,136 84,154" fill="#475569"/>
        <rect x="48" y="160" width="36" height="12" rx="6" fill="#0f172a"/><circle cx="58" cy="166" r="3" fill="#fde047"/><circle cx="74" cy="166" r="3" fill="#fde047"/>
        <path d="M38 228 Q16 206 28 186" stroke="#334155" stroke-width="12" stroke-linecap="round" fill="none"/>`;
      break;
    case"frogWizard":
      art=`<ellipse cx="100" cy="242" rx="76" ry="34" fill="#ef4444"/><circle cx="64" cy="232" r="9" fill="#fff5f5"/><circle cx="132" cy="228" r="11" fill="#fff5f5"/><circle cx="100" cy="248" r="7" fill="#fff5f5"/>
        <ellipse cx="100" cy="196" rx="34" ry="26" fill="#22c55e"/><circle cx="84" cy="168" r="11" fill="#4ade80"/><circle cx="116" cy="168" r="11" fill="#4ade80"/>
        <circle cx="84" cy="168" r="4.5" fill="#0f172a"/><circle cx="116" cy="168" r="4.5" fill="#0f172a"/>
        <path d="M84 196 Q100 206 116 196" stroke="#052e16" stroke-width="3" fill="none"/>
        <polygon points="64,162 136,162 104,92" fill="#4c1d95" stroke="#fde047" stroke-width="2.5"/>
        <line x1="132" y1="196" x2="162" y2="112" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>
        <circle cx="162" cy="108" r="16" fill="#38bdf8" opacity=".4"/><circle cx="162" cy="108" r="8" fill="#fde047"/>
        <path d="M162 108 Q106 42 36 88" stroke="#f472b6" stroke-width="5" fill="none" opacity=".8"/><path d="M162 108 Q106 54 36 98" stroke="#38bdf8" stroke-width="4" fill="none" opacity=".8"/>`;
      break;
    case"catEarth":
      art=`<rect x="0" y="218" width="128" height="72" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
        <path d="M48 218 L48 156 Q48 128 74 128 Q100 128 100 156 L100 218 Z" fill="#0f172a"/>
        <polygon points="50,136 56,106 70,130" fill="#0f172a"/><polygon points="78,130 92,106 98,136" fill="#0f172a"/>
        <circle cx="65" cy="148" r="4.5" fill="#fde047"/><circle cx="85" cy="148" r="4.5" fill="#fde047"/>
        <path d="M96 178 Q126 174 132 184" stroke="#0f172a" stroke-width="14" stroke-linecap="round" fill="none"/>
        <circle cx="152" cy="196" r="34" fill="#2563eb"/><path d="M134 182 Q150 174 164 190 Q152 212 136 204 Z" fill="#22c55e"/><path d="M162 204 Q176 196 180 210 Q168 220 158 214 Z" fill="#22c55e"/>
        <path d="M148 238 Q162 258 176 268" stroke="#fde047" stroke-width="2.5" stroke-dasharray="4 4" fill="none"/>`;
      break;
    case"coolPigeon":
      art=`<rect x="0" y="236" width="200" height="54" fill="#1e293b"/>
        <path d="M52 172 L152 172 L140 220 L66 220 Z" fill="none" stroke="#cbd5e1" stroke-width="4"/>
        <line x1="68" y1="196" x2="146" y2="196" stroke="#cbd5e1" stroke-width="2.5"/><line x1="94" y1="172" x2="94" y2="220" stroke="#cbd5e1" stroke-width="2.5"/><line x1="120" y1="172" x2="120" y2="220" stroke="#cbd5e1" stroke-width="2.5"/>
        <line x1="52" y1="172" x2="40" y2="148" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>
        <circle cx="76" cy="232" r="11" fill="#0f172a" stroke="#facc15" stroke-width="3"/><circle cx="134" cy="232" r="11" fill="#0f172a" stroke="#facc15" stroke-width="3"/>
        <ellipse cx="108" cy="154" rx="28" ry="22" fill="#94a3b8"/><circle cx="118" cy="122" r="18" fill="#cbd5e1"/>
        <polygon points="134,120 150,126 134,132" fill="#f59e0b"/>
        <rect x="108" y="114" width="24" height="9" rx="2" fill="#09090b" stroke="#facc15" stroke-width="1.5"/>`;
      break;
    case"skelBike":
      art=`<circle cx="56" cy="214" r="34" fill="none" stroke="#f472b6" stroke-width="5"/><circle cx="148" cy="214" r="34" fill="none" stroke="#f472b6" stroke-width="5"/>
        <path d="M56 214 L96 174 L148 214 M96 174 L84 150 M134 156 L148 214" stroke="#fde047" stroke-width="4.5" fill="none" stroke-linecap="round"/>
        <rect x="136" y="138" width="28" height="22" rx="4" fill="#d97706"/><circle cx="144" cy="134" r="7" fill="#fb7185"/><circle cx="156" cy="132" r="7" fill="#38bdf8"/><circle cx="150" cy="126" r="6" fill="#fde047"/>
        <circle cx="94" cy="108" r="19" fill="#f8fafc"/><circle cx="88" cy="106" r="4" fill="#0f172a"/><circle cx="101" cy="106" r="4" fill="#0f172a"/>
        <path d="M94 128 L94 166 M80 142 L130 154 M94 166 L76 196 M94 166 L112 200" stroke="#f8fafc" stroke-width="5" stroke-linecap="round" fill="none"/>`;
      break;
    case"surfDuck":
      art=`<path d="M0 198 Q52 84 156 116 Q116 146 136 186 Q168 176 200 202 L200 290 L0 290 Z" fill="#0284c7"/>
        <path d="M18 190 Q66 112 146 128" stroke="#e0f2fe" stroke-width="7" fill="none" stroke-linecap="round"/>
        <ellipse cx="106" cy="176" rx="48" ry="11" transform="rotate(-14 106 176)" fill="#f43f5e" stroke="#fff" stroke-width="2.5"/>
        <ellipse cx="102" cy="152" rx="28" ry="20" fill="#fde047"/><circle cx="116" cy="126" r="16" fill="#fde047"/>
        <polygon points="130,124 146,128 130,134" fill="#f97316"/><circle cx="120" cy="122" r="3" fill="#0f172a"/>`;
      break;
    case"octoJuggle":
      art=`<circle cx="100" cy="184" r="34" fill="#ec4899"/><circle cx="88" cy="180" r="5" fill="#fff"/><circle cx="112" cy="180" r="5" fill="#fff"/><circle cx="88" cy="180" r="2.5" fill="#0f172a"/><circle cx="112" cy="180" r="2.5" fill="#0f172a"/>
        <path d="M70 206 Q36 188 42 140 M78 214 Q52 246 34 232 M90 218 Q84 260 66 268 M110 218 Q118 260 136 268 M122 214 Q148 246 168 232 M130 206 Q164 188 158 140" stroke="#db2777" stroke-width="9" stroke-linecap="round" fill="none"/>
        <circle cx="42" cy="112" r="15" fill="#fde047" stroke="#fff" stroke-width="2"/><line x1="42" y1="112" x2="42" y2="103" stroke="#0f172a" stroke-width="2.5"/>
        <circle cx="100" cy="72" r="17" fill="#38bdf8" stroke="#fff" stroke-width="2"/><line x1="100" y1="72" x2="109" y2="72" stroke="#0f172a" stroke-width="2.5"/>
        <circle cx="158" cy="112" r="15" fill="#4ade80" stroke="#fff" stroke-width="2"/><path d="M44 96 Q100 32 156 96" stroke="#fde047" stroke-width="2" stroke-dasharray="5 5" fill="none"/>`;
      break;
    case"cyberSnail":
      art=`<path d="M22 238 Q100 222 184 236 L176 254 L26 254 Z" fill="#a855f7"/>
        <circle cx="164" cy="212" r="10" fill="#c084fc"/><line x1="160" y1="204" x2="154" y2="180" stroke="#c084fc" stroke-width="3"/><line x1="170" y1="204" x2="178" y2="180" stroke="#c084fc" stroke-width="3"/>
        <circle cx="154" cy="178" r="4" fill="#fde047"/><circle cx="178" cy="178" r="4" fill="#fde047"/>
        <circle cx="94" cy="174" r="56" fill="#0f172a" stroke="#22d3ee" stroke-width="4"/>
        <rect x="64" y="138" width="16" height="58" fill="#1e293b" stroke="#f472b6" stroke-width="1.5"/>
        <rect x="86" y="122" width="20" height="74" fill="#1e293b" stroke="#22d3ee" stroke-width="1.5"/>
        <rect x="110" y="146" width="18" height="50" fill="#1e293b" stroke="#fde047" stroke-width="1.5"/>
        <rect x="92" y="132" width="8" height="6" fill="#fde047"/><rect x="92" y="146" width="8" height="6" fill="#22d3ee"/><rect x="68" y="150" width="8" height="6" fill="#f472b6"/>`;
      break;
    case"hamsterVoid":
      art=`<circle cx="100" cy="150" r="76" fill="none" stroke="#f59e0b" stroke-width="8" stroke-dasharray="16 8"/>
        <circle cx="100" cy="150" r="60" fill="#020617" stroke="#c084fc" stroke-width="3"/>
        <circle cx="100" cy="150" r="34" fill="#000" stroke="#fb923c" stroke-width="3"/>
        <ellipse cx="100" cy="196" rx="22" ry="15" fill="#fbbf24"/><circle cx="116" cy="192" r="10" fill="#fde68a"/>
        <circle cx="120" cy="190" r="2.2" fill="#0f172a"/><circle cx="112" cy="183" r="4" fill="#f59e0b"/>
        <line x1="60" y1="226" x2="140" y2="226" stroke="#94a3b8" stroke-width="5"/><line x1="76" y1="226" x2="100" y2="150" stroke="#94a3b8" stroke-width="3" opacity=".4"/>`;
      break;
    case"ufoToaster":
      art=`<rect x="48" y="176" width="104" height="72" rx="16" fill="#cbd5e1" stroke="#fff" stroke-width="3"/>
        <rect x="152" y="198" width="12" height="10" rx="4" fill="#ef4444"/>
        <ellipse cx="100" cy="112" rx="46" ry="15" fill="#94a3b8" stroke="#fde047" stroke-width="2.5"/>
        <path d="M74 112 Q100 76 126 112 Z" fill="#38bdf8" opacity=".82"/>
        <polygon points="74,126 126,126 140,176 60,176" fill="#fde047" opacity=".28"/>
        <rect x="82" y="140" width="36" height="32" rx="8" fill="#d97706" stroke="#fde68a" stroke-width="2"/>`;
      break;
    case"ghostMirror":
      art=`<ellipse cx="100" cy="148" rx="64" ry="88" fill="#312e81" stroke="#fde047" stroke-width="6"/>
        <ellipse cx="100" cy="148" rx="54" ry="78" fill="#1e1b4b"/>
        <path d="M68 188 L68 134 Q68 98 100 98 Q132 98 132 134 L132 188 L120 178 L108 190 L94 178 L80 190 Z" fill="#f8fafc" opacity=".92"/>
        <circle cx="88" cy="132" r="5" fill="#0f172a"/><circle cx="112" cy="132" r="5" fill="#0f172a"/>
        <path d="M90 152 Q100 160 110 152 Q100 144 90 152 Z" fill="#f43f5e"/>
        <rect x="122" y="146" width="10" height="24" rx="2" fill="#facc15"/><polygon points="122,146 132,146 127,134" fill="#f43f5e"/>`;
      break;
    case"fishAstro":
      art=`<circle cx="100" cy="148" r="68" fill="#e2e8f0" stroke="#94a3b8" stroke-width="4"/>
        <circle cx="100" cy="148" r="54" fill="#0284c7" opacity=".88"/>
        <path d="M52 162 Q100 146 148 162 A54 54 0 0 1 52 162 Z" fill="#38bdf8" opacity=".4"/>
        <ellipse cx="96" cy="152" rx="26" ry="15" fill="#fb923c"/><polygon points="118,152 138,136 136,168" fill="#f97316"/>
        <circle cx="80" cy="148" r="4" fill="#0f172a"/><circle cx="64" cy="126" r="5" fill="#fff" opacity=".6"/><circle cx="72" cy="112" r="3" fill="#fff" opacity=".6"/>
        <rect x="54" y="210" width="92" height="22" rx="8" fill="#475569"/>`;
      break;
    case"cactusHug":
      art=`<path d="M0 242 L200 242 L200 290 L0 290 Z" fill="#b45309"/>
        <rect x="82" y="132" width="36" height="114" rx="18" fill="#16a34a" stroke="#14532d" stroke-width="2.5"/>
        <path d="M82 184 L56 184 Q48 184 48 172 L48 148" stroke="#16a34a" stroke-width="18" stroke-linecap="round" fill="none"/>
        <path d="M118 184 L144 184 Q152 184 152 172 L152 148" stroke="#16a34a" stroke-width="18" stroke-linecap="round" fill="none"/>
        <path d="M100 132 C100 100 62 96 66 124 C70 142 100 156 100 156 C100 156 130 142 134 124 C138 96 100 100 100 132 Z" fill="#ef4444" stroke="#fecaca" stroke-width="2"/>
        <circle cx="92" cy="168" r="3" fill="#052e16"/><circle cx="108" cy="168" r="3" fill="#052e16"/>`;
      break;
    case"desertPenguin":
      art=`<circle cx="152" cy="64" r="32" fill="#fde047"/>
        <path d="M0 228 Q60 208 130 228 T200 222 L200 290 L0 290 Z" fill="#f59e0b"/>
        <polygon points="56,238 144,238 132,216 68,216" fill="#bae6fd" stroke="#e0f2fe" stroke-width="2"/>
        <ellipse cx="100" cy="186" rx="22" ry="32" fill="#0f172a"/><ellipse cx="100" cy="192" rx="14" ry="22" fill="#f8fafc"/>
        <polygon points="100,168 112,172 100,176" fill="#fb923c"/>
        <line x1="122" y1="186" x2="122" y2="124" stroke="#fff" stroke-width="3"/>
        <path d="M88 128 Q122 96 156 128 Z" fill="#ec4899" stroke="#fff" stroke-width="2"/>`;
      break;
    case"marshmallowDragon":
      art=`<path d="M18 238 C24 148 94 120 118 164 L118 242 Z" fill="#dc2626"/>
        <polygon points="36,158 10,118 66,136" fill="#991b1b"/><circle cx="88" cy="158" r="5" fill="#fde047"/>
        <path d="M116 174 Q142 162 152 178 Q138 190 116 184 Z" fill="#fb923c"/>
        <line x1="100" y1="214" x2="162" y2="176" stroke="#a16207" stroke-width="4" stroke-linecap="round"/>
        <rect x="152" y="164" width="18" height="20" rx="5" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
        <path d="M0 242 L200 242 L200 290 L0 290 Z" fill="#1c1917"/>`;
      break;
    case"djScarecrow":
      art=`<rect x="28" y="196" width="144" height="44" rx="10" fill="#1e293b" stroke="#f472b6" stroke-width="3"/>
        <circle cx="68" cy="218" r="16" fill="#09090b" stroke="#38bdf8" stroke-width="2.5"/><circle cx="132" cy="218" r="16" fill="#09090b" stroke="#fde047" stroke-width="2.5"/>
        <rect x="86" y="142" width="28" height="54" fill="#d97706"/><circle cx="100" cy="116" r="22" fill="#fde68a"/>
        <polygon points="64,104 136,104 100,66" fill="#78350f" stroke="#facc15" stroke-width="2"/>
        <path d="M74 114 Q74 88 100 88 Q126 88 126 114" fill="none" stroke="#38bdf8" stroke-width="6"/>
        <circle cx="74" cy="116" r="8" fill="#f472b6"/><circle cx="126" cy="116" r="8" fill="#f472b6"/>`;
      break;
    case"diamondCloud":
      art=`<path d="M44 128 Q32 92 66 86 Q84 56 122 76 Q160 72 164 108 Q174 134 142 138 L58 138 Q36 138 44 128 Z" fill="#e2e8f0"/>
        <polygon points="66,154 76,170 66,186 56,170" fill="#38bdf8" stroke="#fff" stroke-width="1.5"/>
        <polygon points="102,168 114,186 102,204 90,186" fill="#7dd3fc" stroke="#fff" stroke-width="1.5"/>
        <polygon points="138,150 148,166 138,182 128,166" fill="#a5f3fc" stroke="#fff" stroke-width="1.5"/>
        <path d="M62 238 Q100 202 138 238 Z" fill="#ec4899" stroke="#fff" stroke-width="2"/>
        <line x1="100" y1="238" x2="100" y2="274" stroke="#fde047" stroke-width="4"/>`;
      break;
    case"royalBanana":
      art=`<polygon points="24,290 66,112 134,112 176,290" fill="#dc2626"/>
        <line x1="40" y1="290" x2="74" y2="112" stroke="#fde047" stroke-width="4"/><line x1="160" y1="290" x2="126" y2="112" stroke="#fde047" stroke-width="4"/>
        <rect x="64" y="138" width="72" height="12" fill="#991b1b"/><rect x="52" y="176" width="96" height="14" fill="#991b1b"/><rect x="38" y="218" width="124" height="16" fill="#991b1b"/>
        <path d="M98 164 Q74 188 58 194 Q84 198 100 182 Q116 198 144 192 Q122 184 104 164 Z" fill="#fde047" stroke="#854d0e" stroke-width="2.5"/>
        <rect x="96" y="152" width="8" height="14" rx="2" fill="#713f12"/>`;
      break;
    case"pizzaKnight":
      art=`<circle cx="136" cy="116" r="56" fill="#f59e0b" stroke="#b45309" stroke-width="6"/>
        <line x1="136" y1="60" x2="136" y2="172" stroke="#b45309" stroke-width="3"/><line x1="80" y1="116" x2="192" y2="116" stroke="#b45309" stroke-width="3"/>
        <circle cx="116" cy="96" r="8" fill="#dc2626"/><circle cx="154" cy="98" r="8" fill="#dc2626"/><circle cx="122" cy="138" r="8" fill="#dc2626"/><circle cx="156" cy="136" r="8" fill="#dc2626"/>
        <rect x="122" y="168" width="28" height="86" fill="#78350f"/>
        <ellipse cx="48" cy="222" rx="24" ry="18" fill="#e2e8f0"/><circle cx="48" cy="190" r="14" fill="#94a3b8"/>
        <line x1="58" y1="196" x2="128" y2="136" stroke="#fde047" stroke-width="5" stroke-linecap="round"/>`;
      break;
    case"ninjaSquirrel":
      art=`<circle cx="146" cy="78" r="34" fill="#f87171" opacity=".88"/>
        <path d="M0 232 L68 202 L120 232 M94 232 L152 198 L200 226 L200 290 L0 290 Z" fill="#0f172a"/>
        <path d="M54 176 Q16 146 38 112 Q64 116 68 158 Z" fill="#78350f"/>
        <ellipse cx="94" cy="166" rx="26" ry="18" fill="#111827"/><circle cx="116" cy="148" r="15" fill="#111827"/>
        <rect x="104" y="142" width="24" height="7" fill="#ef4444"/><path d="M104 145 L72 134 L76 148 Z" fill="#ef4444"/>
        <circle cx="120" cy="146" r="2.5" fill="#fde047"/>`;
      break;
    case"phoneMermaid":
      art=`<path d="M58 232 Q94 198 134 216 Q164 230 176 266 L146 254 L132 276 Q104 244 64 252 Z" fill="#14b8a6"/>
        <ellipse cx="80" cy="194" rx="18" ry="28" fill="#fda4af"/><circle cx="80" cy="148" r="18" fill="#fda4af"/>
        <path d="M62 146 Q78 112 104 144 Q108 176 92 184" fill="#ec4899"/>
        <rect x="116" y="138" width="26" height="44" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
        <polygon points="116,144 68,118 68,182 116,176" fill="#38bdf8" opacity=".24"/>`;
      break;
    case"skelDate":
      art=`<rect x="34" y="192" width="132" height="14" rx="5" fill="#dc2626"/>
        <ellipse cx="100" cy="186" rx="34" ry="12" fill="#fffbeb"/><path d="M74 186 Q100 166 126 186" stroke="#f59e0b" stroke-width="4" fill="none"/>
        <rect x="96" y="142" width="8" height="32" fill="#fff"/><ellipse cx="100" cy="134" rx="6" ry="10" fill="#fde047"/>
        <circle cx="52" cy="136" r="18" fill="#f8fafc"/><circle cx="46" cy="134" r="3.5" fill="#0f172a"/><circle cx="58" cy="134" r="3.5" fill="#0f172a"/>
        <circle cx="148" cy="136" r="18" fill="#f8fafc"/><circle cx="142" cy="134" r="3.5" fill="#0f172a"/><circle cx="154" cy="134" r="3.5" fill="#0f172a"/>
        <path d="M52 154 L52 192 M148 154 L148 192" stroke="#f8fafc" stroke-width="6"/>`;
      break;
    case"fineDog":
      art=`<path d="M0 198 Q26 124 52 178 Q82 96 112 172 Q146 102 176 174 Q190 138 200 186 L200 290 L0 290 Z" fill="#f97316"/>
        <path d="M12 216 Q46 154 78 202 Q112 138 144 202 Q176 154 196 218 L200 290 L0 290 Z" fill="#fde047" opacity=".82"/>
        <rect x="36" y="210" width="128" height="12" fill="#78350f"/>
        <ellipse cx="94" cy="186" rx="28" ry="26" fill="#d97706"/><circle cx="94" cy="154" r="24" fill="#f59e0b"/>
        <ellipse cx="70" cy="154" rx="8" ry="16" fill="#92400e"/><ellipse cx="118" cy="154" rx="8" ry="16" fill="#92400e"/>
        <circle cx="86" cy="150" r="5" fill="#fff"/><circle cx="102" cy="150" r="5" fill="#fff"/><circle cx="86" cy="150" r="2.2" fill="#0f172a"/><circle cx="102" cy="150" r="2.2" fill="#0f172a"/>
        <rect x="128" y="186" width="20" height="24" rx="4" fill="#fff"/><path d="M74 132 L114 132 L106 116 L82 116 Z" fill="#451a03"/>`;
      break;
    case"giantStamp":
      art=`<rect x="38" y="138" width="124" height="28" rx="6" fill="#dc2626" stroke="#fecaca" stroke-width="3"/>
        <path d="M84 138 L84 88 Q84 62 100 62 Q116 62 116 88 L116 138 Z" fill="#78350f" stroke="#fde68a" stroke-width="2"/>
        <line x1="20" y1="248" x2="180" y2="248" stroke="#cbd5e1" stroke-width="4"/>
        <circle cx="100" cy="204" r="14" fill="#fde68a"/><line x1="100" y1="218" x2="100" y2="244" stroke="#fff" stroke-width="4"/>
        <line x1="78" y1="224" x2="100" y2="230" stroke="#fff" stroke-width="4"/><line x1="122" y1="224" x2="100" y2="230" stroke="#fff" stroke-width="4"/>
        <circle cx="122" cy="196" r="4" fill="#38bdf8"/><circle cx="76" cy="194" r="3.5" fill="#38bdf8"/>`;
      break;
    case"brainFly":
      art=`<path d="M58 240 Q58 188 100 188 Q142 188 142 240 Z" fill="#e2e8f0"/>
        <circle cx="84" cy="218" r="9" fill="#0f172a"/><circle cx="116" cy="218" r="9" fill="#0f172a"/>
        <path d="M100 112 C62 66 24 88 46 128 C64 148 92 134 100 118 Z" fill="#f472b6" opacity=".88"/>
        <path d="M100 112 C138 66 176 88 154 128 C136 148 108 134 100 118 Z" fill="#c084fc" opacity=".88"/>
        <ellipse cx="100" cy="114" rx="26" ry="20" fill="#fbcfe8" stroke="#be185d" stroke-width="2.5"/>
        <path d="M84 110 Q94 102 100 114 Q106 102 116 110" stroke="#be185d" stroke-width="2.5" fill="none"/>`;
      break;
    case"reaperPuppy":
      art=`<path d="M46 254 L66 104 Q100 72 134 104 L154 254 Z" fill="#09090b" stroke="#475569" stroke-width="2"/>
        <circle cx="90" cy="116" r="3.5" fill="#fde047"/><circle cx="110" cy="116" r="3.5" fill="#fde047"/>
        <line x1="154" y1="74" x2="154" y2="254" stroke="#94a3b8" stroke-width="4"/><path d="M154 74 Q112 66 102 96 Q132 88 154 90 Z" fill="#cbd5e1"/>
        <ellipse cx="100" cy="186" rx="22" ry="18" fill="#fbbf24"/><circle cx="100" cy="166" r="16" fill="#fde047"/>
        <ellipse cx="84" cy="168" rx="6" ry="11" fill="#d97706"/><ellipse cx="116" cy="168" rx="6" ry="11" fill="#d97706"/>
        <circle cx="94" cy="164" r="2.5" fill="#0f172a"/><circle cx="106" cy="164" r="2.5" fill="#0f172a"/>`;
      break;
    case"desertVending":
      art=`<polygon points="0,242 54,158 108,242" fill="#d97706"/><polygon points="102,242 154,174 200,242" fill="#b45309"/>
        <rect x="0" y="240" width="200" height="50" fill="#92400e"/>
        <rect x="66" y="108" width="68" height="134" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
        <rect x="74" y="118" width="38" height="78" rx="4" fill="#bae6fd"/>
        <rect x="78" y="126" width="10" height="14" fill="#ef4444"/><rect x="92" y="126" width="10" height="14" fill="#22c55e"/><rect x="78" y="150" width="10" height="14" fill="#facc15"/><rect x="92" y="150" width="10" height="14" fill="#a855f7"/>
        <rect x="74" y="206" width="52" height="22" rx="4" fill="#1e293b"/>`;
      break;
    case"kingCone":
      art=`<polygon points="0,290 100,152 200,290" fill="#1e293b"/><polygon points="74,188 100,152 126,188" fill="#f8fafc"/>
        <path d="M84 134 L46 218 L154 218 L116 134 Z" fill="#dc2626" opacity=".88"/>
        <polygon points="72,188 128,188 108,108 92,108" fill="#fb923c" stroke="#fff" stroke-width="2"/>
        <polygon points="84,140 116,140 112,124 88,124" fill="#fff"/><polygon points="77,172 123,172 120,158 80,158" fill="#fff"/>
        <path d="M84 108 L88 86 L100 98 L112 86 L116 108 Z" fill="#fde047"/>`;
      break;
    case"tightropeFlamingo":
      art=`<path d="M0 236 Q50 222 100 236 T200 236 L200 290 L0 290 Z" fill="#0369a1"/>
        <polygon points="48,236 62,212 72,236" fill="#334155"/><polygon points="128,236 142,210 154,236" fill="#334155"/>
        <line x1="0" y1="186" x2="200" y2="186" stroke="#fde047" stroke-width="3"/>
        <line x1="100" y1="186" x2="100" y2="146" stroke="#f472b6" stroke-width="4"/>
        <ellipse cx="100" cy="134" rx="24" ry="16" fill="#ec4899"/>
        <path d="M116 126 Q134 94 114 82" stroke="#ec4899" stroke-width="9" stroke-linecap="round" fill="none"/>
        <polygon points="110,82 96,90 110,94" fill="#0f172a"/>`;
      break;
    case"coffeeVolcano":
      art=`<path d="M38 112 Q64 44 100 72 Q136 38 164 112 Z" fill="#f97316" opacity=".88"/>
        <path d="M62 118 Q100 58 138 118 Z" fill="#fde047"/>
        <rect x="46" y="132" width="96" height="106" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>
        <path d="M142 152 Q174 152 174 184 Q174 214 142 214" fill="none" stroke="#f8fafc" stroke-width="12"/>
        <path d="M52 132 Q74 166 86 132 Q104 176 120 132 Q134 158 138 132 Z" fill="#78350f"/>`;
      break;
    case"boxPirateCat":
      art=`<path d="M0 232 Q50 218 100 232 T200 232 L200 290 L0 290 Z" fill="#1d4ed8"/>
        <rect x="48" y="176" width="104" height="64" rx="4" fill="#b45309" stroke="#fde68a" stroke-width="2.5"/>
        <line x1="100" y1="176" x2="100" y2="86" stroke="#78350f" stroke-width="5"/>
        <polygon points="100,90 156,112 100,136" fill="#0f172a"/><circle cx="118" cy="112" r="7" fill="#fff"/>
        <circle cx="80" cy="160" r="18" fill="#fb923c"/><polygon points="64,150 68,132 78,146" fill="#fb923c"/><polygon points="82,146 92,132 96,150" fill="#fb923c"/>
        <circle cx="74" cy="158" r="3" fill="#0f172a"/><rect x="82" y="154" width="10" height="8" rx="3" fill="#0f172a"/>`;
      break;
    case"teddyArmy":
      art=`<circle cx="100" cy="128" r="56" fill="#fb923c" opacity=".88"/>
        <path d="M0 226 L200 226 L200 290 L0 290 Z" fill="#1e1b4b"/>
        <circle cx="100" cy="160" r="24" fill="#92400e"/><circle cx="78" cy="142" r="9" fill="#92400e"/><circle cx="122" cy="142" r="9" fill="#92400e"/>
        <ellipse cx="100" cy="204" rx="28" ry="26" fill="#78350f"/>
        <circle cx="42" cy="236" r="14" fill="#fde047"/><circle cx="72" cy="242" r="13" fill="#fde047"/><circle cx="128" cy="242" r="13" fill="#fde047"/><circle cx="158" cy="236" r="14" fill="#fde047"/>`;
      break;
    case"alienCow":
      art=`<ellipse cx="100" cy="76" rx="54" ry="16" fill="#94a3b8" stroke="#4ade80" stroke-width="3"/>
        <path d="M72 76 Q100 42 128 76 Z" fill="#86efac" opacity=".85"/>
        <polygon points="74,90 126,90 162,254 38,254" fill="#4ade80" opacity=".26"/>
        <g transform="rotate(-14 100 176)">
          <ellipse cx="100" cy="176" rx="32" ry="20" fill="#fff"/><circle cx="92" cy="172" r="8" fill="#0f172a"/><circle cx="112" cy="180" r="7" fill="#0f172a"/>
          <circle cx="68" cy="168" r="12" fill="#fff"/><ellipse cx="60" cy="172" rx="7" ry="5" fill="#f9a8d4"/>
        </g>
        <path d="M0 248 Q100 236 200 248 L200 290 L0 290 Z" fill="#052e16"/>`;
      break;
    case"pawnShadow":
      art=`<path d="M0 226 L200 226 L200 290 L0 290 Z" fill="#27272a"/>
        <path d="M100 228 L128 72 L150 96 L168 62 L182 104 L196 228 Z" fill="#09090b" opacity=".78"/>
        <circle cx="72" cy="172" r="16" fill="#f8fafc"/><path d="M56 226 L64 186 L80 186 L88 226 Z" fill="#e2e8f0"/>
        <path d="M58 158 L62 142 L72 152 L82 142 L86 158 Z" fill="#facc15"/>`;
      break;
    case"bedEyes":
      art=`<rect x="0" y="96" width="200" height="58" fill="#312e81"/><rect x="0" y="154" width="200" height="16" fill="#4f46e5"/>
        <rect x="0" y="170" width="200" height="120" fill="#020617"/>
        <circle cx="74" cy="218" r="22" fill="#fff"/><circle cx="126" cy="218" r="22" fill="#fff"/>
        <circle cx="80" cy="222" r="10" fill="#0f172a"/><circle cx="120" cy="214" r="10" fill="#0f172a"/>
        <circle cx="83" cy="218" r="3" fill="#fff"/><circle cx="123" cy="210" r="3" fill="#fff"/>`;
      break;
    case"meltIcecream":
      art=`<rect x="0" y="232" width="200" height="58" fill="#fde68a"/>
        <ellipse cx="100" cy="238" rx="64" ry="14" fill="#fb7185"/>
        <circle cx="100" cy="210" r="28" fill="#f472b6"/><polygon points="94,198 148,144 122,208" fill="#d97706"/>
        <path d="M36 92 Q50 82 64 92 Q78 82 92 92" stroke="#fff" stroke-width="4" fill="none"/>
        <path d="M126 76 Q140 66 154 76 Q168 66 182 76" stroke="#fff" stroke-width="4" fill="none"/>`;
      break;
    case"slothRocket":
      art=`<path d="M80 202 L120 202 L100 264 Z" fill="#f97316"/><path d="M88 202 L112 202 L100 244 Z" fill="#fde047"/>
        <path d="M76 202 L76 112 Q100 62 124 112 L124 202 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="100" cy="132" r="14" fill="#38bdf8" stroke="#475569" stroke-width="3"/>
        <ellipse cx="136" cy="166" rx="18" ry="26" fill="#92400e"/><circle cx="136" cy="138" r="14" fill="#d6b892"/>
        <circle cx="131" cy="138" r="3" fill="#0f172a"/><circle cx="141" cy="138" r="3" fill="#0f172a"/>`;
      break;
    case"coffinRave":
      art=`<line x1="20" y1="20" x2="180" y2="260" stroke="#22d3ee" stroke-width="3" opacity=".55"/>
        <line x1="180" y1="20" x2="20" y2="260" stroke="#ec4899" stroke-width="3" opacity=".55"/>
        <polygon points="74,78 126,78 144,132 122,256 78,256 56,132" fill="#1e1b4b" stroke="#fde047" stroke-width="4"/>
        <circle cx="100" cy="126" r="20" fill="#f8fafc"/><circle cx="93" cy="124" r="4" fill="#ec4899"/><circle cx="107" cy="124" r="4" fill="#22d3ee"/>
        <rect x="68" y="176" width="64" height="22" rx="4" fill="#09090b" stroke="#22d3ee" stroke-width="2"/>`;
      break;
    case"eyeBalloon":
      art=`<polygon points="0,290 66,196 134,290" fill="#1e293b"/><polygon points="88,290 150,184 200,290" fill="#334155"/>
        <circle cx="100" cy="118" r="54" fill="#fff" stroke="#cbd5e1" stroke-width="3"/>
        <circle cx="100" cy="118" r="28" fill="#0284c7"/><circle cx="100" cy="118" r="13" fill="#09090b"/><circle cx="108" cy="108" r="5" fill="#fff"/>
        <line x1="82" y1="170" x2="88" y2="204" stroke="#fde047" stroke-width="2"/><line x1="118" y1="170" x2="112" y2="204" stroke="#fde047" stroke-width="2"/>
        <rect x="84" y="204" width="32" height="22" rx="4" fill="#b45309"/>`;
      break;
    case"subSandwich":
      art=`<rect x="34" y="142" width="132" height="54" rx="27" fill="#f59e0b" stroke="#b45309" stroke-width="3"/>
        <path d="M36 168 Q62 156 88 168 T140 168 T166 168" stroke="#22c55e" stroke-width="8" fill="none"/>
        <line x1="42" y1="174" x2="158" y2="174" stroke="#ef4444" stroke-width="6"/>
        <path d="M100 142 L100 96 L124 96" stroke="#fde047" stroke-width="7" fill="none" stroke-linecap="round"/>
        <circle cx="72" cy="166" r="8" fill="#38bdf8" stroke="#fff" stroke-width="2"/><circle cx="128" cy="166" r="8" fill="#38bdf8" stroke="#fff" stroke-width="2"/>`;
      break;
    case"clumsyWizard":
      art=`<circle cx="136" cy="116" r="46" fill="#4ade80" opacity=".35"/><circle cx="136" cy="116" r="28" fill="#22c55e" opacity=".7"/>
        <path d="M116 218 L156 218 L146 172 L126 172 Z" fill="#38bdf8" stroke="#fff" stroke-width="2"/>
        <rect x="36" y="168" width="42" height="74" rx="10" fill="#4c1d95"/><circle cx="57" cy="144" r="18" fill="#fde68a"/>
        <polygon points="34,132 82,132 58,88" fill="#6d28d9" stroke="#fde047" stroke-width="2"/>
        <rect x="66" y="158" width="36" height="44" rx="3" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`;
      break;
    case"antTrophy":
      art=`<path d="M62 72 L138 72 L126 146 Q100 164 74 146 Z" fill="#facc15" stroke="#fff7cc" stroke-width="3"/>
        <rect x="92" y="154" width="16" height="24" fill="#eab308"/><rect x="74" y="176" width="52" height="14" rx="4" fill="#ca8a04"/>
        <circle cx="100" cy="212" r="9" fill="#0f172a"/><circle cx="100" cy="228" r="11" fill="#0f172a"/><circle cx="100" cy="246" r="13" fill="#0f172a"/>
        <path d="M100 222 L76 190 M100 222 L124 190" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>`;
      break;
    case"mirrorMaze":
      art=`<rect x="16" y="64" width="42" height="176" rx="6" fill="#312e81" stroke="#e879f9" stroke-width="3"/>
        <rect x="79" y="54" width="42" height="196" rx="6" fill="#4c1d95" stroke="#fde047" stroke-width="3"/>
        <rect x="142" y="64" width="42" height="176" rx="6" fill="#312e81" stroke="#38bdf8" stroke-width="3"/>
        <circle cx="37" cy="128" r="10" fill="#f8fafc"/><path d="M25 196 L37 142 L49 196 Z" fill="#f8fafc"/>
        <circle cx="100" cy="124" r="11" fill="#fde047"/><path d="M87 196 L100 138 L113 196 Z" fill="#fde047"/>
        <circle cx="163" cy="128" r="10" fill="#7dd3fc"/><path d="M151 196 L163 142 L175 196 Z" fill="#7dd3fc"/>`;
      break;
    case"clipIsland":
      art=`<path d="M90 128 L90 54 A12 12 0 0 1 114 54 L114 118 A7 7 0 0 1 100 118 L100 66" fill="none" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round"/>
        <path d="M44 156 Q100 134 156 156 L124 226 Q100 242 76 226 Z" fill="#78350f"/>
        <path d="M40 156 Q100 132 160 156 Z" fill="#22c55e"/>
        <rect x="84" y="114" width="32" height="28" fill="#fef3c7"/><polygon points="78,114 122,114 100,92" fill="#ef4444"/>`;
      break;
    case"rainRobot":
      art=`<line x1="34" y1="42" x2="26" y2="82" stroke="#7dd3fc" stroke-width="2" opacity=".5"/><line x1="164" y1="54" x2="156" y2="94" stroke="#7dd3fc" stroke-width="2" opacity=".5"/>
        <rect x="52" y="102" width="54" height="44" rx="10" fill="#64748b" stroke="#cbd5e1" stroke-width="2"/>
        <circle cx="68" cy="124" r="6" fill="#38bdf8"/><circle cx="90" cy="124" r="6" fill="#38bdf8"/>
        <rect x="58" y="150" width="42" height="58" rx="8" fill="#475569"/>
        <line x1="146" y1="242" x2="146" y2="196" stroke="#22c55e" stroke-width="5"/><circle cx="146" cy="188" r="12" fill="#f43f5e"/><circle cx="146" cy="188" r="5" fill="#fde047"/>
        <rect x="114" y="158" width="24" height="18" rx="4" fill="#38bdf8"/>`;
      break;
    case"skyZipper":
      art=`<polygon points="100,148 34,290 166,290" fill="#fb923c"/><circle cx="100" cy="242" r="38" fill="#fde047"/>
        <line x1="100" y1="14" x2="100" y2="148" stroke="#cbd5e1" stroke-width="7" stroke-dasharray="5 5"/>
        <line x1="100" y1="148" x2="34" y2="290" stroke="#e2e8f0" stroke-width="5" stroke-dasharray="5 5"/>
        <line x1="100" y1="148" x2="166" y2="290" stroke="#e2e8f0" stroke-width="5" stroke-dasharray="5 5"/>
        <rect x="88" y="136" width="24" height="32" rx="6" fill="#facc15" stroke="#fff" stroke-width="2"/>`;
      break;
    case"octoDrums":
      art=`<circle cx="100" cy="116" r="32" fill="#f97316"/><circle cx="88" cy="112" r="4.5" fill="#fff"/><circle cx="112" cy="112" r="4.5" fill="#fff"/>
        <circle cx="100" cy="212" r="38" fill="#ef4444" stroke="#fff" stroke-width="4"/><circle cx="100" cy="212" r="24" fill="#fffbeb"/>
        <ellipse cx="48" cy="166" rx="22" ry="7" fill="#fde047"/><ellipse cx="152" cy="166" rx="22" ry="7" fill="#fde047"/>
        <line x1="72" y1="134" x2="48" y2="160" stroke="#fb923c" stroke-width="7" stroke-linecap="round"/><line x1="128" y1="134" x2="152" y2="160" stroke="#fb923c" stroke-width="7" stroke-linecap="round"/>`;
      break;
    case"discoChameleon":
      art=`<rect x="20" y="210" width="40" height="34" fill="#ec4899"/><rect x="60" y="210" width="40" height="34" fill="#38bdf8"/><rect x="100" y="210" width="40" height="34" fill="#fde047"/><rect x="140" y="210" width="40" height="34" fill="#22c55e"/>
        <circle cx="100" cy="64" r="28" fill="#cbd5e1" stroke="#fff" stroke-width="2"/>
        <path d="M56 196 Q98 124 148 176 Q130 202 68 202 Z" fill="#22c55e" stroke="#fde047" stroke-width="3"/>
        <circle cx="130" cy="168" r="9" fill="#fde047"/><circle cx="132" cy="168" r="4" fill="#0f172a"/>`;
      break;
    case"cheeseMoon":
      art=`<circle cx="100" cy="176" r="76" fill="#facc15" stroke="#eab308" stroke-width="4"/>
        <circle cx="68" cy="158" r="14" fill="#ca8a04"/><circle cx="132" cy="178" r="18" fill="#ca8a04"/><circle cx="94" cy="212" r="12" fill="#ca8a04"/>
        <ellipse cx="100" cy="92" rx="18" ry="12" fill="#94a3b8"/><circle cx="88" cy="78" r="9" fill="#cbd5e1"/><circle cx="112" cy="78" r="9" fill="#cbd5e1"/>
        <line x1="126" y1="98" x2="126" y2="54" stroke="#fff" stroke-width="3"/><polygon points="126,54 156,64 126,74" fill="#ef4444"/>`;
      break;
    case"clockHeart":
      art=`<path d="M48 232 L48 112 Q100 58 152 112 L152 232 Z" fill="none" stroke="#fde047" stroke-width="4"/>
        <line x1="76" y1="88" x2="76" y2="232" stroke="#fde047" stroke-width="2"/><line x1="124" y1="88" x2="124" y2="232" stroke="#fde047" stroke-width="2"/>
        <path d="M100 186 C64 160 60 124 84 120 C94 118 100 130 100 130 C100 130 106 118 116 120 C140 124 136 160 100 186 Z" fill="#ef4444" stroke="#fde047" stroke-width="2.5"/>
        <circle cx="100" cy="150" r="12" fill="#fbbf24" stroke="#78350f" stroke-width="2"/>`;
      break;
    case"skyPuzzle":
      art=`<rect x="64" y="64" width="72" height="72" rx="8" fill="#09090b" stroke="#fde047" stroke-width="2.5" stroke-dasharray="6 4"/>
        <g transform="translate(8 14) rotate(-8 100 156)">
          <rect x="68" y="112" width="66" height="66" rx="8" fill="#38bdf8" stroke="#fde047" stroke-width="3"/>
          <circle cx="101" cy="112" r="12" fill="#38bdf8"/><circle cx="101" cy="144" r="14" fill="#fde047"/>
        </g>
        <path d="M62 290 L82 198 L118 198 L138 290 Z" fill="#f5d0a9"/>`;
      break;
    case"chillBear":
      art=`<path d="M0 222 L200 222 L200 290 L0 290 Z" fill="#0284c7"/>
        <polygon points="34,236 166,236 150,204 50,204" fill="#e0f2fe"/>
        <ellipse cx="92" cy="186" rx="34" ry="26" fill="#fff"/><circle cx="76" cy="156" r="18" fill="#fff"/>
        <rect x="64" y="150" width="24" height="8" rx="3" fill="#09090b"/>
        <path d="M138 206 Q146 146 162 114" stroke="#78350f" stroke-width="7" fill="none"/>
        <path d="M162 114 Q128 106 118 124 M162 114 Q186 98 192 120 M162 114 Q158 84 140 94" stroke="#22c55e" stroke-width="9" stroke-linecap="round" fill="none"/>`;
      break;
    case"elevDragon":
      art=`<rect x="24" y="54" width="152" height="204" rx="8" fill="#1e293b" stroke="#94a3b8" stroke-width="4"/>
        <rect x="78" y="34" width="44" height="16" rx="4" fill="#09090b" stroke="#ef4444" stroke-width="2"/><circle cx="100" cy="42" r="4" fill="#ef4444"/>
        <ellipse cx="66" cy="188" rx="22" ry="38" fill="#94a3b8"/><circle cx="66" cy="136" r="16" fill="#cbd5e1"/><rect x="56" y="132" width="20" height="5" fill="#0f172a"/>
        <ellipse cx="134" cy="184" rx="28" ry="42" fill="#dc2626"/><circle cx="130" cy="132" r="18" fill="#dc2626"/><circle cx="124" cy="128" r="4" fill="#fde047"/>`;
      break;
    case"stormPlane":
      art=`<path d="M22 104 Q56 64 104 82 Q156 58 182 106 Q192 134 152 138 L44 138 Q12 136 22 104 Z" fill="#1e293b"/>
        <polygon points="104,134 86,184 106,184 92,232 134,170 112,170 124,134" fill="#fde047"/>
        <polygon points="24,196 176,122 112,198 100,178" fill="#fff" stroke="#38bdf8" stroke-width="2.5"/>`;
      break;
    case"olympusThrone":
      art=`<polygon points="10,290 100,148 190,290" fill="#312e81"/>
        <ellipse cx="100" cy="154" rx="74" ry="18" fill="#e2e8f0" opacity=".45"/>
        <rect x="78" y="88" width="44" height="56" rx="6" fill="#facc15" stroke="#fff7cc" stroke-width="3"/>
        <ellipse cx="100" cy="156" rx="34" ry="14" fill="#fde047" stroke="#fff7cc" stroke-width="2.5"/>
        <path d="M74 158 L84 196 L116 196 L126 158 Z" fill="#eab308"/>`;
      break;

    // --- 🔥 18+ & UNHINGED CHAOS EXPANSION (111-146) ---
    case"kebabAltar":
      art=`<polygon points="48,256 152,256 138,214 62,214" fill="#3f3f46" stroke="#fde047" stroke-width="3"/>
        <circle cx="100" cy="134" r="62" fill="#fde047" opacity=".24"/>
        <g transform="rotate(-18 100 138)">
          <rect x="76" y="78" width="48" height="112" rx="20" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
          <path d="M78 104 Q100 92 122 104 Q100 116 78 104 Z" fill="#22c55e"/>
          <path d="M80 122 Q100 112 120 122" stroke="#ef4444" stroke-width="7" fill="none"/>
          <path d="M84 142 Q100 134 116 142" stroke="#fff" stroke-width="6" fill="none"/>
        </g>`;
      break;
    case"walkShame":
      art=`<circle cx="100" cy="172" r="54" fill="#fb923c" opacity=".88"/><rect x="0" y="172" width="200" height="118" fill="#1e1b4b"/>
        <ellipse cx="100" cy="64" rx="28" ry="8" fill="none" stroke="#fde047" stroke-width="4" transform="rotate(-16 100 64)"/>
        <path d="M36 226 L76 226 L88 188 L74 188 L64 212 L36 218 Z" fill="#ec4899"/><line x1="82" y1="226" x2="82" y2="196" stroke="#ec4899" stroke-width="4"/>
        <rect x="114" y="206" width="54" height="22" rx="10" fill="#fff" stroke="#38bdf8" stroke-width="3"/>`;
      break;
    case"redFlags":
      art=`<line x1="48" y1="244" x2="48" y2="82" stroke="#e2e8f0" stroke-width="4"/><polygon points="48,84 112,102 48,120" fill="#ef4444"/>
        <line x1="100" y1="244" x2="100" y2="62" stroke="#e2e8f0" stroke-width="4"/><polygon points="100,64 166,84 100,104" fill="#dc2626"/>
        <line x1="150" y1="244" x2="150" y2="108" stroke="#e2e8f0" stroke-width="4"/><polygon points="150,110 192,124 150,140" fill="#ef4444"/>
        <circle cx="68" cy="202" r="30" fill="#f472b6" opacity=".62" stroke="#fde047" stroke-width="4"/>
        <circle cx="132" cy="202" r="30" fill="#f472b6" opacity=".62" stroke="#fde047" stroke-width="4"/>
        <line x1="98" y1="202" x2="102" y2="202" stroke="#fde047" stroke-width="4"/>`;
      break;
    case"drunkText":
      art=`<polygon points="10,290 78,176 122,176 190,290" fill="#450a0a"/>
        <path d="M74 176 Q100 124 126 176 Z" fill="#f97316"/>
        <rect x="64" y="54" width="72" height="118" rx="12" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
        <rect x="74" y="72" width="52" height="20" rx="6" fill="#38bdf8"/><rect x="84" y="100" width="42" height="20" rx="6" fill="#ef4444"/>
        <circle cx="100" cy="144" r="14" fill="#22c55e"/><polygon points="94,138 110,144 94,150" fill="#fff"/>`;
      break;
    case"ghostGrave":
      art=`<rect x="44" y="216" width="112" height="44" rx="6" fill="#020617" stroke="#475569" stroke-width="3"/>
        <rect x="86" y="198" width="28" height="42" rx="5" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5" transform="rotate(24 100 218)"/>
        <path d="M62 162 L62 104 Q62 66 100 66 Q138 66 138 104 L138 162 L122 150 L108 166 L92 150 L78 166 Z" fill="#f8fafc"/>
        <rect x="76" y="96" width="20" height="12" rx="3" fill="#09090b"/><rect x="104" y="96" width="20" height="12" rx="3" fill="#09090b"/>
        <line x1="96" y1="101" x2="104" y2="101" stroke="#09090b" stroke-width="3"/>`;
      break;
    case"stripSkel":
      art=`<ellipse cx="100" cy="236" rx="88" ry="38" fill="#15803d" stroke="#78350f" stroke-width="6"/>
        <circle cx="100" cy="108" r="24" fill="#f8fafc"/><circle cx="92" cy="106" r="5" fill="#0f172a"/><circle cx="108" cy="106" r="5" fill="#0f172a"/>
        <ellipse cx="80" cy="116" rx="6" ry="3.5" fill="#f472b6" opacity=".8"/><ellipse cx="120" cy="116" rx="6" ry="3.5" fill="#f472b6" opacity=".8"/>
        <polygon points="86,136 100,144 86,152" fill="#ef4444"/><polygon points="114,136 100,144 114,152" fill="#ef4444"/>
        <rect x="76" y="168" width="22" height="32" rx="4" fill="#fff" stroke="#ef4444" stroke-width="2" transform="rotate(-12 86 184)"/>
        <rect x="104" y="168" width="22" height="32" rx="4" fill="#fff" stroke="#0f172a" stroke-width="2" transform="rotate(12 114 184)"/>`;
      break;
    case"exSummon":
      art=`<ellipse cx="100" cy="222" rx="76" ry="26" fill="none" stroke="#ef4444" stroke-width="3"/>
        <polygon points="100,198 148,236 52,236" fill="none" stroke="#ef4444" stroke-width="2"/>
        <circle cx="40" cy="214" r="6" fill="#fde047"/><circle cx="160" cy="214" r="6" fill="#fde047"/><circle cx="100" cy="248" r="6" fill="#fde047"/>
        <circle cx="100" cy="126" r="34" fill="#dc2626"/>
        <polygon points="72,102 60,68 90,94" fill="#dc2626"/><polygon points="128,102 140,68 110,94" fill="#dc2626"/>
        <circle cx="88" cy="122" r="5" fill="#fde047"/><circle cx="112" cy="122" r="5" fill="#fde047"/>
        <path d="M86 142 Q100 152 114 142" stroke="#fde047" stroke-width="3" fill="none"/>`;
      break;
    case"hangoverSun":
      art=`<circle cx="100" cy="76" r="44" fill="#fde047"/>
        <polygon points="100,118 40,224 160,224" fill="#fde047" opacity=".26"/>
        <circle cx="100" cy="196" r="34" fill="#bbf7d0"/>
        <circle cx="88" cy="192" r="10" fill="#fff" stroke="#ef4444" stroke-width="2.5"/><circle cx="112" cy="192" r="10" fill="#fff" stroke="#ef4444" stroke-width="2.5"/>
        <circle cx="88" cy="192" r="3" fill="#0f172a"/><circle cx="112" cy="192" r="3" fill="#0f172a"/>
        <rect x="136" y="182" width="22" height="48" rx="6" fill="#38bdf8" stroke="#fff" stroke-width="2"/>`;
      break;
    case"alleyDeal":
      art=`<rect x="0" y="0" width="44" height="290" fill="#18181b"/><rect x="156" y="0" width="44" height="290" fill="#18181b"/>
        <circle cx="100" cy="74" r="32" fill="#22c55e" opacity=".22"/>
        <path d="M36 254 L46 142 Q60 128 74 142 L82 254 Z" fill="#09090b"/><circle cx="60" cy="116" r="14" fill="#09090b"/>
        <path d="M118 254 L126 142 Q140 128 154 142 L164 254 Z" fill="#09090b"/><circle cx="140" cy="116" r="14" fill="#09090b"/>
        <rect x="78" y="176" width="44" height="32" rx="5" fill="#22c55e" stroke="#fde047" stroke-width="2.5"/>
        <circle cx="100" cy="192" r="9" fill="#fde047"/>`;
      break;
    case"taxYacht":
      art=`<path d="M0 218 Q50 204 100 218 T200 218 L200 290 L0 290 Z" fill="#0284c7"/>
        <polygon points="36,196 154,196 138,224 46,224" fill="#fff" stroke="#fde047" stroke-width="3"/>
        <rect x="64" y="168" width="54" height="28" rx="4" fill="#f8fafc"/>
        <circle cx="152" cy="108" r="28" fill="none" stroke="#ef4444" stroke-width="6"/>
        <line x1="172" y1="128" x2="192" y2="152" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/>`;
      break;
    case"mileHigh":
      art=`<path d="M100 204 C44 166 28 112 64 94 C86 84 100 108 100 108 C100 108 114 84 136 94 C172 112 156 166 100 204 Z" fill="#ec4899" opacity=".32"/>
        <g transform="rotate(-14 100 148)">
          <ellipse cx="100" cy="148" rx="52" ry="14" fill="#f8fafc"/>
          <polygon points="90,148 116,104 128,148" fill="#e2e8f0"/><polygon points="90,148 116,192 128,148" fill="#cbd5e1"/>
        </g>
        <circle cx="52" cy="86" r="8" fill="#fde047"/><circle cx="148" cy="82" r="6" fill="#f9a8d4"/><circle cx="144" cy="212" r="9" fill="#fde047"/>`;
      break;
    case"pyramidScheme":
      art=`<polygon points="100,48 176,246 24,246" fill="#4c1d95" stroke="#fde047" stroke-width="3"/>
        <polygon points="100,48 124,112 76,112" fill="#facc15"/>
        <line x1="58" y1="162" x2="142" y2="162" stroke="#fde047" stroke-width="2" stroke-dasharray="4 4"/>
        <line x1="40" y1="208" x2="160" y2="208" stroke="#ef4444" stroke-width="2.5"/>
        <circle cx="100" cy="88" r="9" fill="#1e1b4b"/>
        <circle cx="70" cy="230" r="7" fill="#ef4444"/><circle cx="100" cy="230" r="7" fill="#ef4444"/><circle cx="130" cy="230" r="7" fill="#ef4444"/>`;
      break;
    case"midlifeCar":
      art=`<polygon points="0,290 0,204 88,204 54,290" fill="#1c1917"/>
        <g transform="rotate(-24 114 152)">
          <rect x="52" y="138" width="112" height="32" rx="10" fill="#dc2626" stroke="#fde047" stroke-width="2.5"/>
          <polygon points="82,138 112,118 140,138" fill="#38bdf8"/>
          <circle cx="76" cy="172" r="14" fill="#09090b" stroke="#cbd5e1" stroke-width="3"/><circle cx="140" cy="172" r="14" fill="#09090b" stroke="#cbd5e1" stroke-width="3"/>
        </g>
        <path d="M36 168 Q18 156 26 142 Q44 152 46 168 Z" fill="#f97316"/>`;
      break;
    case"spotlightCaught":
      art=`<polygon points="100,16 32,268 168,268" fill="#fde047" opacity=".32"/>
        <ellipse cx="100" cy="256" rx="68" ry="16" fill="#fde047" opacity=".48"/>
        <circle cx="100" cy="156" r="20" fill="#09090b"/><circle cx="93" cy="154" r="4" fill="#fff"/><circle cx="107" cy="154" r="4" fill="#fff"/>
        <path d="M74 252 L84 180 L116 180 L126 252 Z" fill="#09090b"/>
        <line x1="84" y1="194" x2="54" y2="144" stroke="#09090b" stroke-width="8" stroke-linecap="round"/><line x1="116" y1="194" x2="146" y2="144" stroke="#09090b" stroke-width="8" stroke-linecap="round"/>`;
      break;
    case"groupChatBurn":
      art=`<path d="M12 222 Q100 176 188 222 L188 238 Q100 194 12 238 Z" fill="#78350f"/>
        <path d="M52 204 Q76 138 100 182 Q126 126 154 204 Z" fill="#ef4444"/>
        <circle cx="100" cy="96" r="42" fill="#38bdf8" opacity=".28"/><circle cx="100" cy="96" r="22" fill="#fff"/>
        <line x1="100" y1="40" x2="100" y2="152" stroke="#fde047" stroke-width="4"/><line x1="44" y1="96" x2="156" y2="96" stroke="#fde047" stroke-width="4"/>`;
      break;
    case"gasLamp":
      art=`<rect x="86" y="196" width="28" height="62" rx="6" fill="#475569"/>
        <path d="M70 196 L130 196 L122 118 L78 118 Z" fill="#0f172a" stroke="#4ade80" stroke-width="3"/>
        <path d="M100 182 Q82 152 100 128 Q118 152 100 182 Z" fill="#4ade80"/>
        <path d="M62 104 Q100 44 138 104" fill="none" stroke="#4ade80" stroke-width="4" opacity=".45"/>
        <polygon points="84,82 76,58 96,76" fill="#22c55e" opacity=".75"/><polygon points="116,82 124,58 104,76" fill="#22c55e" opacity=".75"/>`;
      break;
    case"moneyFountain":
      art=`<polygon points="56,246 144,246 130,206 70,206" fill="#fde047" opacity=".85"/>
        <polygon points="68,186 132,186 122,150 78,150" fill="#fde047" opacity=".88"/>
        <polygon points="82,130 118,130 110,96 90,96" fill="#fde047"/>
        <rect x="28" y="94" width="28" height="16" rx="2" fill="#22c55e" transform="rotate(-22 42 102)"/>
        <rect x="142" y="106" width="28" height="16" rx="2" fill="#22c55e" transform="rotate(20 156 114)"/>
        <rect x="34" y="166" width="28" height="16" rx="2" fill="#4ade80" transform="rotate(14 48 174)"/>
        <rect x="146" y="176" width="28" height="16" rx="2" fill="#4ade80" transform="rotate(-18 160 184)"/>`;
      break;
    case"conspiracyBoard":
      art=`<rect x="20" y="42" width="160" height="206" rx="8" fill="#78350f" stroke="#d97706" stroke-width="5"/>
        <rect x="36" y="64" width="38" height="32" fill="#fef3c7"/><rect x="122" y="68" width="40" height="34" fill="#fef3c7"/>
        <rect x="44" y="176" width="44" height="36" fill="#fef3c7"/><rect x="116" y="168" width="42" height="38" fill="#fef3c7"/>
        <line x1="55" y1="80" x2="142" y2="85" stroke="#ef4444" stroke-width="2.5"/>
        <line x1="55" y1="80" x2="136" y2="186" stroke="#ef4444" stroke-width="2.5"/>
        <line x1="142" y1="85" x2="66" y2="194" stroke="#ef4444" stroke-width="2.5"/>
        <line x1="66" y1="194" x2="136" y2="186" stroke="#ef4444" stroke-width="2.5"/>
        <circle cx="55" cy="80" r="5" fill="#fde047"/><circle cx="142" cy="85" r="5" fill="#fde047"/><circle cx="66" cy="194" r="5" fill="#fde047"/><circle cx="136" cy="186" r="5" fill="#fde047"/>`;
      break;
    case"blackoutFilm":
      art=`<rect x="22" y="54" width="156" height="44" rx="4" fill="#09090b" stroke="#e879f9" stroke-width="2.5" transform="rotate(-8 100 76)"/>
        <rect x="22" y="128" width="156" height="44" rx="4" fill="#09090b" stroke="#38bdf8" stroke-width="2.5" transform="rotate(6 100 150)"/>
        <polygon points="74,196 126,196 100,236" fill="#f472b6" stroke="#fff" stroke-width="2.5"/>
        <line x1="100" y1="236" x2="100" y2="266" stroke="#fff" stroke-width="4"/><line x1="78" y1="266" x2="122" y2="266" stroke="#fff" stroke-width="4"/>`;
      break;
    case"badTattoo":
      art=`<path d="M36 254 C32 162 56 96 106 104 C156 112 164 176 154 254 Z" fill="#f5c6a5" stroke="#b45309" stroke-width="3"/>
        <circle cx="100" cy="166" r="32" fill="#f59e0b" stroke="#0f172a" stroke-width="3" stroke-dasharray="8 3"/>
        <circle cx="88" cy="156" r="6" fill="#fff"/><circle cx="114" cy="164" r="4" fill="#fff"/>
        <circle cx="88" cy="156" r="2.5" fill="#0f172a"/><circle cx="114" cy="164" r="2" fill="#0f172a"/>
        <path d="M84 182 Q100 174 118 186" stroke="#0f172a" stroke-width="3.5" fill="none"/>`;
      break;
    case"doomScroll":
      art=`<circle cx="100" cy="148" r="82" fill="none" stroke="#38bdf8" stroke-width="3" opacity=".35"/>
        <circle cx="100" cy="148" r="58" fill="none" stroke="#38bdf8" stroke-width="3" opacity=".55"/>
        <circle cx="100" cy="148" r="34" fill="none" stroke="#38bdf8" stroke-width="3" opacity=".8"/>
        <rect x="78" y="114" width="44" height="70" rx="8" fill="#0ea5e9" stroke="#fff" stroke-width="3"/>
        <circle cx="100" cy="76" r="10" fill="#e2e8f0"/><path d="M90 88 L100 112 L110 88" stroke="#e2e8f0" stroke-width="4" fill="none"/>`;
      break;
    case"bearTrapHeart":
      art=`<ellipse cx="100" cy="196" rx="68" ry="28" fill="#475569" stroke="#cbd5e1" stroke-width="4"/>
        <polygon points="44,186 56,162 68,186 80,162 92,186 104,162 116,186 128,162 140,186 152,162 160,186" fill="#cbd5e1"/>
        <path d="M100 178 C66 154 64 118 86 114 C96 112 100 124 100 124 C100 124 104 112 114 114 C136 118 134 154 100 178 Z" fill="#ef4444" stroke="#fecaca" stroke-width="2.5"/>`;
      break;
    case"reboundWall":
      art=`<rect x="138" y="54" width="48" height="202" fill="#991b1b" stroke="#fecaca" stroke-width="2"/>
        <line x1="138" y1="94" x2="186" y2="94" stroke="#450a0a" stroke-width="3"/><line x1="138" y1="134" x2="186" y2="134" stroke="#450a0a" stroke-width="3"/><line x1="138" y1="174" x2="186" y2="174" stroke="#450a0a" stroke-width="3"/>
        <ellipse cx="68" cy="226" rx="44" ry="12" fill="#38bdf8" stroke="#fff" stroke-width="3"/>
        <path d="M68 214 Q86 108 134 134" stroke="#fde047" stroke-width="3" stroke-dasharray="5 5" fill="none"/>
        <path d="M118 148 C96 132 94 108 110 106 C116 105 118 112 118 112 C118 112 120 105 126 106 C142 108 140 132 118 148 Z" fill="#fb7185"/>`;
      break;
    case"liarPodium":
      art=`<circle cx="164" cy="78" r="24" fill="#fef08a"/>
        <rect x="34" y="182" width="64" height="84" rx="6" fill="#78350f" stroke="#fde047" stroke-width="2.5"/>
        <circle cx="66" cy="144" r="20" fill="#fde68a"/><polygon points="50,182 82,182 66,162" fill="#dc2626"/>
        <line x1="80" y1="146" x2="186" y2="68" stroke="#d97706" stroke-width="8" stroke-linecap="round"/>`;
      break;
    case"cultPunch":
      art=`<path d="M52 178 Q100 242 148 178 Z" fill="#e2e8f0" stroke="#fff" stroke-width="2.5"/>
        <ellipse cx="100" cy="178" rx="48" ry="12" fill="#4ade80"/><circle cx="100" cy="142" r="34" fill="#4ade80" opacity=".25"/>
        <path d="M22 260 L38 148 L56 260 Z" fill="#1e1b4b"/><circle cx="39" cy="134" r="12" fill="#1e1b4b"/>
        <path d="M144 260 L162 148 L178 260 Z" fill="#1e1b4b"/><circle cx="161" cy="134" r="12" fill="#1e1b4b"/>`;
      break;
    case"ringLightPedestal":
      art=`<circle cx="100" cy="112" r="54" fill="none" stroke="#fff" stroke-width="11"/><circle cx="100" cy="112" r="54" fill="none" stroke="#f472b6" stroke-width="18" opacity=".32"/>
        <rect x="54" y="206" width="92" height="54" rx="6" fill="#831843" stroke="#fde047" stroke-width="3"/>
        <path d="M88 122 L88 186 L124 196 L128 182 L106 174 L106 122 Z" fill="#facc15" stroke="#fff" stroke-width="2"/>`;
      break;
    case"rugPull":
      art=`<g transform="rotate(18 100 212)">
          <rect x="28" y="198" width="144" height="24" rx="4" fill="#dc2626" stroke="#fde047" stroke-width="3"/>
        </g>
        <circle cx="96" cy="108" r="18" fill="#fde68a"/><path d="M82 128 L110 128 L104 176 L88 176 Z" fill="#38bdf8"/>
        <line x1="78" y1="138" x2="54" y2="112" stroke="#fde68a" stroke-width="6" stroke-linecap="round"/><line x1="114" y1="138" x2="140" y2="112" stroke="#fde68a" stroke-width="6" stroke-linecap="round"/>`;
      break;
    case"splitHouse":
      art=`<g transform="translate(-14 0) rotate(-6 68 180)">
          <rect x="38" y="152" width="54" height="84" fill="#fef3c7"/><polygon points="28,152 92,152 92,98" fill="#dc2626"/>
          <rect x="52" y="172" width="20" height="20" fill="#38bdf8"/>
        </g>
        <g transform="translate(14 0) rotate(6 132 180)">
          <rect x="108" y="152" width="54" height="84" fill="#fef3c7"/><polygon points="108,152 172,152 108,98" fill="#dc2626"/>
          <rect x="128" y="172" width="20" height="20" fill="#38bdf8"/>
        </g>
        <line x1="100" y1="64" x2="100" y2="254" stroke="#fde047" stroke-width="3" stroke-dasharray="6 6"/>`;
      break;
    case"dumpsterFire":
      art=`<path d="M0 226 Q50 212 100 226 T200 226 L200 290 L0 290 Z" fill="#0284c7"/>
        <path d="M52 152 Q74 74 100 122 Q128 62 152 152 Z" fill="#f97316"/><path d="M72 152 Q100 94 128 152 Z" fill="#fde047"/>
        <polygon points="44,148 156,148 144,226 56,226" fill="#15803d" stroke="#86efac" stroke-width="3"/>`;
      break;
    case"catfishMirror":
      art=`<rect x="28" y="48" width="144" height="196" rx="18" fill="#1e1b4b" stroke="#fde047" stroke-width="5"/>
        <ellipse cx="100" cy="166" rx="46" ry="34" fill="#f9a8d4"/><ellipse cx="100" cy="176" rx="14" ry="18" fill="#f472b6"/>
        <circle cx="80" cy="156" r="5" fill="#0f172a"/><circle cx="120" cy="156" r="5" fill="#0f172a"/>
        <path d="M84 196 Q100 186 116 196" stroke="#831843" stroke-width="3" fill="none"/>
        <path d="M78 82 L84 62 L100 76 L116 62 L122 82 Z" fill="#fde047"/>`;
      break;
    case"sleepDemon":
      art=`<rect x="24" y="196" width="152" height="62" rx="10" fill="#4c1d95"/><rect x="32" y="178" width="44" height="22" rx="8" fill="#e2e8f0"/>
        <path d="M104 202 L116 96 Q138 78 158 96 L168 202 Z" fill="#09090b"/>
        <polygon points="118,90 108,58 130,84" fill="#09090b"/><polygon points="154,90 164,58 142,84" fill="#09090b"/>
        <circle cx="128" cy="108" r="4.5" fill="#ef4444"/><circle cx="146" cy="108" r="4.5" fill="#ef4444"/>
        <rect x="86" y="148" width="18" height="20" rx="4" fill="#fde047"/>`;
      break;
    case"emptyWallet":
      art=`<polygon points="34,198 100,148 166,198 100,248" fill="#78350f" stroke="#d97706" stroke-width="3"/>
        <polygon points="34,198 100,174 166,198 100,224" fill="#451a03"/>
        <path d="M100 124 C74 102 58 118 76 138 C86 148 100 134 100 124 Z" fill="#e2e8f0"/>
        <path d="M100 124 C126 102 142 118 124 138 C114 148 100 134 100 124 Z" fill="#e2e8f0"/>
        <ellipse cx="100" cy="126" rx="4" ry="12" fill="#475569"/>`;
      break;
    case"situationshipFog":
      art=`<line x1="100" y1="36" x2="100" y2="254" stroke="#fde047" stroke-width="3" stroke-dasharray="6 6"/>
        <circle cx="64" cy="136" r="18" fill="#38bdf8"/><path d="M46 218 L54 158 L74 158 L82 218 Z" fill="#38bdf8"/>
        <circle cx="136" cy="136" r="18" fill="#f472b6"/><path d="M118 218 L126 158 L146 158 L154 218 Z" fill="#f472b6"/>
        <ellipse cx="100" cy="222" rx="76" ry="22" fill="#cbd5e1" opacity=".42"/>
        <rect x="136" y="218" width="42" height="28" rx="4" fill="#09090b" stroke="#22c55e" stroke-width="2"/>`;
      break;
    case"hangxietyCoaster":
      art=`<path d="M10 126 Q54 44 96 152 T190 198" fill="none" stroke="#fde047" stroke-width="6"/>
        <ellipse cx="100" cy="242" rx="84" ry="24" fill="#38bdf8" opacity=".42"/><ellipse cx="100" cy="242" rx="54" ry="14" fill="#0284c7" opacity=".7"/>
        <rect x="64" y="96" width="38" height="22" rx="6" fill="#ef4444" transform="rotate(36 83 107)"/>`;
      break;
    case"redButton":
      art=`<polygon points="44,244 156,244 142,196 58,196" fill="#3f3f46" stroke="#fde047" stroke-width="3"/>
        <ellipse cx="100" cy="196" rx="46" ry="14" fill="#18181b"/>
        <ellipse cx="100" cy="176" rx="38" ry="24" fill="#ef4444" stroke="#fecaca" stroke-width="3"/>
        <ellipse cx="90" cy="166" rx="14" ry="7" fill="#fff" opacity=".35"/>
        <path d="M126 56 L108 148" stroke="#f5d0a9" stroke-width="18" stroke-linecap="round"/>`;
      break;
    case"forkMicrowave":
      art=`<rect x="24" y="106" width="152" height="106" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="3"/>
        <rect x="36" y="120" width="96" height="78" rx="6" fill="#0f172a"/>
        <polygon points="84,126 68,162 88,162 76,192 108,150 88,150" fill="#fde047"/>
        <line x1="84" y1="142" x2="84" y2="188" stroke="#cbd5e1" stroke-width="4"/>
        <circle cx="152" cy="138" r="8" fill="#ef4444"/><circle cx="152" cy="164" r="8" fill="#22c55e"/>`;
      break;
  }

  return '<svg viewBox="0 0 200 290" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
    +'<defs><linearGradient id="'+g+'" x1="0" y1="0" x2="0" y2="1">'
    +'<stop offset="0%" stop-color="'+c1+'"/><stop offset="100%" stop-color="'+c2+'"/>'
    +'</linearGradient></defs>'
    +'<rect width="200" height="290" fill="url(#'+g+')"/>'
    +'<g fill="#fff8dc" opacity=".75"><circle cx="'+s1+'" cy="36" r="1.8"/><circle cx="'+s2+'" cy="66" r="1.4"/><circle cx="'+s3+'" cy="48" r="2.1"/><circle cx="'+s4+'" cy="94" r="1.5"/></g>'
    +art
    // Vintage storybook gold inner filigree border
    +'<rect x="8" y="8" width="184" height="274" rx="10" fill="none" stroke="#fde68a" stroke-opacity=".55" stroke-width="2"/>'
    +'<path d="M14 26 L14 14 L26 14 M174 14 L186 14 L186 26 M14 264 L14 276 L26 276 M174 276 L186 276 L186 264" fill="none" stroke="#ffe473" stroke-width="2.5" stroke-linecap="round"/>'
    +'</svg>';
}

let dxScreen="",dxErr="",dxRulesOpen=false,dxZoom=null,dxGalleryOpen=false,dxGalleryTab="fun";
let dxOff=null,dxSetupMode="ai",dxTargetScore=30,dxDeckMode="standard",dxPassNames=["Player 1","Player 2","Player 3","Player 4"];
function dxEffectiveDeckMode(raw){
  const safe=(typeof chifIsFamilySafe==="function"&&chifIsFamilySafe());
  if(safe)return "standard";
  return ["standard","mix18","chaos18"].includes(raw)?raw:"standard";
}
function dxBuildDeckIds(mode){
  const m=dxEffectiveDeckMode(mode);
  const std=DX_CARDS.filter(c=>c[7]!=="chaos").map(c=>c[0]);
  const chaos=DX_CARDS.filter(c=>c[7]==="chaos").map(c=>c[0]);
  if(m==="mix18")return dxShuffle([...std,...chaos]);
  if(m==="chaos18"){
    const funTop=dxShuffle(DX_CARDS.filter(c=>c[7]==="fun").map(c=>c[0])).slice(0,36);
    return dxShuffle([...chaos,...funTop]);
  }
  return dxShuffle(std);
}
function dxDeckLabel(mode){
  const m=dxEffectiveDeckMode(mode);
  if(m==="mix18")return "🔥 Standard + 18+ Chaos (146 Cards)";
  if(m==="chaos18")return "💀 18+ Unhinged Heavy (72 Cards)";
  return "🌙 Dreamscapes + Fun Pack (110 Cards)";
}
function dxGalleryModalHtml(){
  const safe=(typeof chifIsFamilySafe==="function"&&chifIsFamilySafe());
  const tab=(safe&&dxGalleryTab==="chaos")?"fun":dxGalleryTab;
  const list=DX_CARDS.filter(c=>tab==="classic"?!c[7]:(tab==="fun"?c[7]==="fun":c[7]==="chaos"));
  return '<div class="idg-modal" data-dx="gal-close"><div class="idg-modal-box" style="max-width:600px">'
    +'<div class="row"><h2>🎨 Dixit Card Gallery</h2><span style="flex:1"></span><button type="button" class="chip" data-dx="gal-close">Close</button></div>'
    +'<div class="chips" style="margin:8px 0 12px">'
      +'<button type="button" class="chip '+(tab==="fun"?'on':'')+'" data-dx="gal-tab" data-v="fun">✨ New Fun Pack (56)</button>'
      +(safe?'':('<button type="button" class="chip '+(tab==="chaos"?'on':'')+'" data-dx="gal-tab" data-v="chaos">🔥 18+ Unhinged (36)</button>'))
      +'<button type="button" class="chip '+(tab==="classic"?'on':'')+'" data-dx="gal-tab" data-v="classic">🌙 Classic (54)</button>'
    +'</div>'
    +'<div class="dx-cards-grid">'+list.map(c=>'<div class="dx-card-wrap"><button type="button" class="dx-card-btn" data-dx="zoom-only" data-v="'+c[0]+'">'+dxCardSvg(c[0])+'</button></div>').join("")+'</div>'
  +'</div></div>';
}
let dxRoom="",dxHost=false,dxSyncErr=false,dxJoinCode="",dxBusy=false;
let dxMeta={},dxOnPlayers={},dxOnState={},dxOnMyHand=[],dxOnMyVote={},dxUn=[];
let dxSelCard=0,dxClueDraft="",dxVoteSlot=-1,dxHostBusy=false;

function dxR(p){return ref(db,"rooms/"+dxRoom+"/"+p)}
function dxTvUid(){return String(dxMeta?.tvUid||"")}
function dxIsTvScreen(){return Boolean(dxRoom&&dxTvUid()&&H.uid===dxTvUid())}
function dxIsTvOnlyCtrl(){return Boolean(dxRoom&&dxTvUid()&&H.uid!==dxTvUid()&&(dxMeta?.tvFocus||"tv-only")==="tv-only")}
function dxOnIds(){return Object.keys(dxOnPlayers||{}).filter(id=>id!==dxTvUid()).sort()}
function dxOnName(id){return dxOnPlayers[id]?.name||"Dreamer"}
function dxShuffle(arr){return CHIF.utils.shuffle(arr);}
function dxDrawCards(deck,discard,count){
  const hand=[];
  while(hand.length<count){
    if(!deck.length&&discard.length){
      deck.push(...dxShuffle(discard.splice(0)));
    }
    if(!deck.length)break;
    hand.push(deck.pop());
  }
  return hand;
}
function dxStopOnline(){dxUn.forEach(u=>{try{u()}catch(_){}});dxUn=[]}
function dxStopAll(){
  dxStopOnline();try{tvPartyClearClasses()}catch(_){}
  dxRoom="";dxHost=false;dxSyncErr=false;dxMeta={};dxOnPlayers={};dxOnState={};
  dxOnMyHand=[];dxOnMyVote={};dxOff=null;dxSelCard=0;dxClueDraft="";dxVoteSlot=-1;
  dxZoom=null;dxRulesOpen=false;dxGalleryOpen=false;dxErr="";dxScreen="";
}
function dxOpenGame(){
  H.clearBgState();
  dxStopAll();
  dxScreen="start";dxRender();
}
function dxReturnBgHub(){
  dxStopAll();CHIF.nav.goHome();
}

// Official Dixit Scoring Engine (works identically for Offline AI, Pass & Play, and Online!)
function dxScoreRound(playerIds,storytellerId,gallery,votesByPlayer){
  // gallery: [{slot, cardId, owner}]
  // votesByPlayer: {voterId: slot}
  const stEntry=gallery.find(g=>g.owner===storytellerId);
  const stSlot=stEntry?stEntry.slot:-1;
  const guessers=playerIds.filter(id=>id!==storytellerId);
  const rightVoters=guessers.filter(id=>votesByPlayer[id]===stSlot);
  const deltas={};
  playerIds.forEach(id=>deltas[id]=0);
  let outcome="sweet";
  if(rightVoters.length===0){
    outcome="none";
    guessers.forEach(id=>deltas[id]+=2);
  }else if(rightVoters.length===guessers.length){
    outcome="all";
    guessers.forEach(id=>deltas[id]+=2);
  }else{
    outcome="sweet";
    deltas[storytellerId]+=3;
    rightVoters.forEach(id=>deltas[id]+=3);
  }
  // +1 decoy bonus for every rival who voted for a non-storyteller's card
  const decoyHits={};
  guessers.forEach(voterId=>{
    const chosenSlot=votesByPlayer[voterId];
    const card=gallery.find(g=>g.slot===chosenSlot);
    if(card&&card.owner!==storytellerId&&card.owner!==voterId){
      deltas[card.owner]=(deltas[card.owner]||0)+1;
      decoyHits[card.owner]=(decoyHits[card.owner]||0)+1;
    }
  });
  return {deltas,outcome,stSlot,rightCount:rightVoters.length,guesserCount:guessers.length,decoyHits};
}

// ---------- SHARED UI PIECES: MEADOW TRACK, RULES MODAL, CARD ZOOM ----------
function dxTrackHtml(playersList,scores,deltas,target,stId){
  return '<div class="dx-track-box">'
    +'<div class="dx-track-head"><span>🐇 Meadow Score Track</span><span>Goal: '+target+' pts</span></div>'
    +'<div class="dx-track-rows">'
    +playersList.map((p,idx)=>{
      const pts=+scores[p.id]||0;
      const pct=Math.min(100,Math.round((pts/target)*100));
      const col=DX_COLORS[idx%DX_COLORS.length];
      const d=deltas&&deltas[p.id]?+deltas[p.id]:0;
      const av=p.photo?'<img src="'+bgEsc(p.photo)+'" alt="">':DX_RABBITS[idx%DX_RABBITS.length];
      return '<div class="dx-trow">'
        +'<div class="dx-tname"><span class="dx-tdot" style="background:'+col+'">'+av+'</span><span>'+(p.id===stId?'📖 ':'')+bgEsc(p.name)+'</span></div>'
        +'<div class="dx-tbar-wrap"><div class="dx-tbar-fill" style="width:'+pct+'%;background:'+col+'"></div>'
        +'<div class="dx-trabbit" style="left:'+Math.max(5,Math.min(96,pct))+'%;background:'+col+'">'+DX_RABBITS[idx%DX_RABBITS.length]+'</div></div>'
        +'<div class="dx-tpts">'+pts+(d?'<span class="dx-delta">+'+d+'</span>':'')+'</div>'
        +'</div>';
    }).join("")
    +'</div></div>';
}

function dxRulesModalHtml(){
  if(typeof H.chifLang!=="undefined"&&H.chifLang==="fa"){
    return '<div class="idg-modal" data-dx="rules-close" data-i18n-skip="1"><div class="idg-modal-box">'
      +'<div class="row"><h2>🌙 آموزش بازی دیکسیت (قصه‌گو)</h2><button type="button" class="chip" data-dx="rules-close">بستن</button></div>'
      +'<p class="idg-small" style="line-height:1.6;margin:8px 0">دیکسیت یک بازی قصه‌گویی با کارت‌های نقاشی و رویایی است. باید سرنخی بدهی که نه خیلی تابلو باشد و نه خیلی غیرممکن!</p>'
      +'<div class="dx-rules-grid">'
      +'<div class="dx-rule-step"><span class="dx-rule-num">۱</span><div><b>قصه‌گو یک سرنخ می‌دهد</b><div class="idg-small">در هر دور یک نفر قصه‌گو است؛ یک کارت از دستش انتخاب می‌کند و یک کلمه، جمله یا داستان کوتاه درباره آن می‌گوید.</div></div></div>'
      +'<div class="dx-rule-step"><span class="dx-rule-num">۲</span><div><b>بقیه کارت فریبنده می‌گذارند</b><div class="idg-small">بقیه بازیکنان مخفیانه کارتی از دست خودشان انتخاب می‌کنند که به سرنخ قصه‌گو بخورد تا بقیه را گمراه کنند!</div></div></div>'
      +'<div class="dx-rule-step"><span class="dx-rule-num">۳</span><div><b>نمایش گالری و رأی‌گیری مخفی</b><div class="idg-small">همه کارت‌ها قاطی و رو می‌شوند. همه (بجز قصه‌گو) رأی می‌دهند کدام کارت مال قصه‌گو بوده.</div></div></div>'
      +'<div class="dx-rule-step"><span class="dx-rule-num">۴</span><div><b>حرکت در مسیر امتیاز</b><div class="idg-small">امتیازها حساب می‌شود، همه دوباره کارت می‌کشند و نوبت قصه‌گویی به نفر بعدی می‌رسد.</div></div></div>'
      +'</div>'
      +'<div class="dx-score-table">'
      +'<b style="color:#ffe473">🏆 قوانین امتیازدهی طلایی:</b>'
      +'<div>✅ <b>تعدادی درست حدس بزنند (نه همه و نه هیچ‌کس):</b> قصه‌گو <b>+۳</b> · حدس‌زننده‌های درست <b>+۳</b></div>'
      +'<div>😬 <b>همه یا هیچ‌کس درست حدس نزند:</b> قصه‌گو <b>۰</b> · بقیه بازیکنان <b>+۲</b></div>'
      +'<div>🎭 <b>امتیاز فریب:</b> هر کسی به کارت فریبنده تو رأی بدهد <b>+۱ امتیاز</b> می‌گیری!</div>'
      +'</div></div></div>';
  }
  return '<div class="idg-modal" data-dx="rules-close"><div class="idg-modal-box">'
    +'<div class="row"><h2>🌙 How to Play Dixit</h2><button type="button" class="chip" data-dx="rules-close">Close</button></div>'
    +'<p class="idg-small" style="line-height:1.5;margin:8px 0">Dixit is a magical storytelling game of illustrated dreamscape cards. Your goal is to give a clue that is <b>clever — not too obvious, and not too impossible!</b></p>'
    +'<div class="dx-rules-grid">'
    +'<div class="dx-rule-step"><span class="dx-rule-num">1</span><div><b>Storyteller gives a Clue</b><div class="idg-small">Each round one player is the Storyteller. Pick 1 card from your 6-card hand and give a word, phrase, lyric, movie title, or mood that matches it.</div></div></div>'
    +'<div class="dx-rule-step"><span class="dx-rule-num">2</span><div><b>Everyone submits a Decoy</b><div class="idg-small">Every other player secretly chooses 1 card from their own hand that <i>also</i> fits the Storyteller’s clue to trick the table.</div></div></div>'
    +'<div class="dx-rule-step"><span class="dx-rule-num">3</span><div><b>Shuffle &amp; Secret Vote</b><div class="idg-small">All chosen cards are shuffled face-up in the Gallery. Everyone except the Storyteller votes for which card they think is the Storyteller’s! (You can’t vote for your own.)</div></div></div>'
    +'<div class="dx-rule-step"><span class="dx-rule-num">4</span><div><b>Hop along the Meadow Track</b><div class="idg-small">Points are scored, everyone draws back to 6 cards, and the Storyteller role passes to the next player! First to the Goal wins.</div></div></div>'
    +'</div>'
    +'<div class="dx-score-table">'
    +'<b style="color:#ffe473">🏆 The Sweet-Spot Scoring Rules</b>'
    +'<div>✅ <b>Some guess right (not all, not zero):</b> Storyteller <b>+3</b> · Correct guessers <b>+3</b></div>'
    +'<div>😬 <b>Everyone OR Nobody guesses right:</b> Storyteller <b>0</b> · Everyone else <b>+2</b></div>'
    +'<div>🎭 <b>Decoy Bonus:</b> Non-storytellers earn <b>+1 pt</b> for every rival who votes for their card!</div>'
    +'</div>'
    +'</div></div>';
}

function dxZoomModalHtml(){
  if(!dxZoom)return "";
  return '<div class="dx-zoom-modal" data-dx="zoom-close">'
    +'<div class="dx-zoom-card">'+dxCardSvg(dxZoom.cardId)+'</div>'
    +(dxZoom.label?'<div style="color:#ffe473;font-weight:900;font-size:15px">'+bgEsc(dxZoom.label)+'</div>':'')
    +'<div class="row" style="justify-content:center;gap:10px">'
    +(dxZoom.pickAct?'<button type="button" class="btn" style="width:auto;min-width:160px;margin:0;padding:12px 18px" data-dx="'+dxZoom.pickAct+'" data-v="'+dxZoom.pickVal+'">'+bgEsc(dxZoom.pickLbl||"Choose This Card")+'</button>':'')
    +'<button type="button" class="chip" style="padding:10px 18px" data-dx="zoom-close">Close</button>'
    +'</div></div>';
}

function dxMount(body){
  const inOnline=Boolean(dxRoom&&(dxScreen==="on-lobby"||dxScreen==="on-game"));
  const isTvNow=Boolean(inOnline&&dxIsTvScreen());
  const isCtrlNow=Boolean(dxRoom&&dxScreen==="on-game"&&dxIsTvOnlyCtrl());
  tvPartyApplyClasses(isTvNow,isCtrlNow);
  const key="dx:"+dxScreen+(inOnline?(":"+(dxOnState.phase||"")+":"+(dxOnState.round||0)):(dxOff?(":"+dxOff.phase+":"+dxOff.round+":"+dxOff.stepIdx):""));
  renderToApp(key,
    '<div class="row b-page-head"><button type="button" class="ib" data-dx="back" aria-label="Back">‹</button><h2 style="white-space:nowrap">🌙 Dixit</h2><span style="flex:1"></span>'
    +'<button type="button" class="chip" data-dx="rules-open" style="padding:7px 11px;font-size:13px;white-space:nowrap;flex:none">? Rules</button>'
    +'<button type="button" class="chip" data-dx="home" style="white-space:nowrap;flex:none">Home</button></div>'
    +'<div class="b-flow">'
    +(dxErr?'<div class="idg-error">'+bgEsc(dxErr)+'</div>':'')
    +body
    +'</div>'
    +(dxRulesOpen?dxRulesModalHtml():"")
    +(dxGalleryOpen?dxGalleryModalHtml():"")
    +(dxZoom?dxZoomModalHtml():"")
    +'<p class="idg-small" style="text-align:center;margin-top:14px">Board Games · Dixit · '+BUILD+'</p>'
  );
}

// ---------- OFFLINE DIXIT (SOLO VS 3 SMART AI DREAMERS + 3–8P PASS & PLAY) ----------
function dxStartOffline(){
  const deck=dxBuildDeckIds(dxDeckMode);
  const discard=[];
  const players=dxSetupMode==="ai"
    ? [{id:"p0",name:(H.savedProfile?.name||"You"),isAi:false,photo:H.savedProfile?.photo||""},
       ...DX_AI_NAMES.map((n,i)=>({id:"p"+(i+1),name:n,isAi:true,photo:""}))]
    : dxPassNames.map((n,i)=>({id:"p"+i,name:String(n||"").trim()||("Player "+(i+1)),isAi:false,photo:""}));
  const hands={},scores={};
  players.forEach(p=>{hands[p.id]=dxDrawCards(deck,discard,6);scores[p.id]=0});
  dxOff={
    mode:dxSetupMode,target:dxTargetScore,players,hands,scores,deck,discard,
    round:1,stIdx:0,phase:"",stepIdx:0,clue:"",picks:{},gallery:[],votes:{},
    lastResult:null,winnerId:"",winRecorded:false
  };
  dxSelCard=0;dxClueDraft="";dxVoteSlot=-1;
  dxScreen="off-game";
  dxOffStartRound();
}

function dxAiPickBestCard(hand,clueText,stCardId){
  const words=String(clueText||"").toLowerCase().split(/[^a-z]+/).filter(w=>w.length>2);
  const stTags=stCardId?new Set(dxCardMeta(stCardId)[5]):new Set();
  let best=hand[0],bestScore=-1;
  hand.forEach(cid=>{
    const m=dxCardMeta(cid);
    let sc=Math.random()*1.4;
    m[5].forEach(t=>{if(stTags.has(t))sc+=2.2;if(words.some(w=>t.includes(w)||w.includes(t)))sc+=2.5});
    m[6].forEach(cl=>{const l=cl.toLowerCase();words.forEach(w=>{if(l.includes(w))sc+=1.8})});
    if(sc>bestScore){bestScore=sc;best=cid}
  });
  return best;
}

function dxOffStartRound(){
  const g=dxOff;if(!g)return;
  g.clue="";g.picks={};g.gallery=[];g.votes={};g.lastResult=null;g.stepIdx=0;
  dxSelCard=0;dxClueDraft="";dxVoteSlot=-1;
  const st=g.players[g.stIdx];
  if(st.isAi){
    // AI Storyteller picks a card and announces one of its poetic clues!
    const hand=g.hands[st.id];
    const cid=hand[Math.random()*hand.length|0];
    const clues=dxCardMeta(cid)[6];
    g.clue=clues[Math.random()*clues.length|0];
    g.picks[st.id]=cid;
    g.hands[st.id]=hand.filter(x=>x!==cid);
    // Other AIs pick thematic decoys
    g.players.forEach(p=>{
      if(p.id!==st.id&&p.isAi){
        const dc=dxAiPickBestCard(g.hands[p.id],g.clue,cid);
        g.picks[p.id]=dc;
        g.hands[p.id]=g.hands[p.id].filter(x=>x!==dc);
      }
    });
    g.phase="submit";g.stepIdx=0; // Human player (p0) submits decoy
    if(window.CHIF_SFX)window.CHIF_SFX.play("dxChime");
  }else{
    g.phase=g.mode==="pass"?"shield-clue":"clue";
  }
  dxRender();
}

function dxOffBuildGalleryAndVote(){
  const g=dxOff;if(!g)return;
  const st=g.players[g.stIdx];
  const entries=Object.entries(g.picks).map(([owner,cardId])=>({owner,cardId}));
  g.gallery=dxShuffle(entries).map((e,idx)=>({slot:idx,cardId:e.cardId,owner:e.owner}));
  g.votes={};
  // AI dreamers cast smart votes (never on their own card)
  const stCardId=g.picks[st.id];
  g.players.forEach(p=>{
    if(p.id===st.id||!p.isAi)return;
    const legal=g.gallery.filter(x=>x.owner!==p.id);
    // Score each gallery card by thematic fit + slight mystery jitter
    const scored=legal.map(x=>{
      const m=dxCardMeta(x.cardId);
      let s=Math.random()*2.8+(x.owner===st.id?1.85:0);
      const stTags=new Set(dxCardMeta(stCardId)[5]);
      m[5].forEach(t=>{if(stTags.has(t))s+=1.1});
      const cl=g.clue.toLowerCase();
      m[5].forEach(t=>{if(cl.includes(t))s+=1.4});
      return {slot:x.slot,s};
    }).sort((a,b)=>b.s-a.s);
    g.votes[p.id]=scored[0].slot;
  });
  if(g.mode==="ai"){
    if(st.id==="p0"){
      // Human was storyteller — all AIs already voted, reveal immediately!
      dxOffRevealRound();return;
    }
    g.phase="vote";g.stepIdx=0;dxVoteSlot=-1;
  }else{
    const firstGuesser=g.players.findIndex(p=>p.id!==st.id);
    g.stepIdx=firstGuesser;g.phase="shield-vote";dxVoteSlot=-1;
  }
  if(window.CHIF_SFX)window.CHIF_SFX.play("cardDeal");
  dxRender();
}

function dxOffRevealRound(){
  const g=dxOff;if(!g)return;
  const st=g.players[g.stIdx];
  const ids=g.players.map(p=>p.id);
  const res=dxScoreRound(ids,st.id,g.gallery,g.votes);
  g.lastResult=res;
  ids.forEach(id=>{g.scores[id]=(g.scores[id]||0)+(res.deltas[id]||0)});
  // Discard played cards & refill hands
  g.gallery.forEach(e=>g.discard.push(e.cardId));
  g.players.forEach(p=>{
    const need=6-g.hands[p.id].length;
    if(need>0)g.hands[p.id].push(...dxDrawCards(g.deck,g.discard,need));
  });
  // Check victory
  const reached=g.players.filter(p=>g.scores[p.id]>=g.target).sort((a,b)=>g.scores[b.id]-g.scores[a.id]);
  if(reached.length){
    g.winnerId=reached[0].id;g.phase="over";
    if(!g.winRecorded){
      g.winRecorded=true;
      if(!reached[0].isAi)bgRecordWin(reached[0].name,"dixit",reached[0].photo||"");
    }
    if(window.CHIF_SFX)window.CHIF_SFX.play(reached[0].isAi?"lose":"win");
  }else{
    g.phase="reveal";
    if(window.CHIF_SFX)window.CHIF_SFX.play("dxReveal");
  }
  dxRender();
}

// ---------- ONLINE DIXIT (3–8 PLAYERS · PRIVATE HANDS & SECRET VOTES) ----------
async function dxOnCreate(){
  if(dxBusy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  dxBusy=true;dxRender();
  try{
    const p=await getProfile();
    let code=CHIF.utils.roomCode();
    while((await get(ref(db,"rooms/"+code+"/meta"))).exists())code=CHIF.utils.roomCode();
    const autoTv=typeof chifIsTvDevice==="function"&&chifIsTvDevice();
    const meta={hostUid:H.uid,gameType:"dixit",targetScore:dxTargetScore||30,deckMode:dxEffectiveDeckMode(dxDeckMode),tvUid:autoTv?H.uid:"",tvFocus:"tv-only"};
    await set(ref(db,"rooms/"+code+"/meta"),meta);
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    await set(ref(db,"rooms/"+code+"/bgState"),{hostUid:H.uid,game:"dixit",phase:"waiting",round:0});
    dxHost=true;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("dixit",code,true,p);
    await dxOnSync(code,true);
  }finally{dxBusy=false;if(dxScreen==="on-create")dxRender();}
}
async function dxOnJoin(){
  if(dxBusy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  dxBusy=true;dxRender();
  try{
    const p=await getProfile();
    const code=(document.getElementById("dx-code")?.value||dxJoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
    if(code.length!==7)throw Error("Enter the 7-character room code.");
    const m=await get(ref(db,"rooms/"+code+"/meta"));
    if(!m.exists()||m.val()?.gameType!=="dixit")throw Error("That Dixit room was not found.");
    dxRoom=code;
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    let st,plSnap;
    try{[st,plSnap]=await Promise.all([get(ref(db,"rooms/"+code+"/bgState")),get(ref(db,"rooms/"+code+"/players"))])}
    catch(e){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));dxRoom="";throw e}
    if(st.val()?.phase==="closed"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));dxRoom="";throw Error("That room has closed.")}
    if(st.val()?.phase!=="waiting"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));dxRoom="";throw Error("That Dixit match has already started.")}
    const _dxTv=String(m.val()?.tvUid||"");
    if(Object.keys(plSnap.val()||{}).filter(k=>k!==_dxTv).length>8){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));dxRoom="";throw Error("This Dixit room is full (max 8 players).")}
    dxHost=false;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("dixit",code,false,p);
    await dxOnSync(code,false);
  }finally{dxBusy=false;if(dxScreen==="on-join")dxRender();}
}
async function dxOnLeave(){
  const wasHost=dxHost,rCode=dxRoom;
  clearSession();stopPresence();dxStopAll();
  if(rCode){
    try{
      if(wasHost)await update(ref(db,"rooms/"+rCode+"/bgState"),{phase:"closed"});
      await remove(ref(db,"rooms/"+rCode+"/players/"+H.uid));
    }catch(_){}
  }
  dxReturnBgHub();
}

async function dxOnSync(code,isHost){
  dxStopOnline();
  dxRoom=code;dxHost=isHost;dxSyncErr=false;dxErr="";dxOnMyHand=[];dxOnMyVote={};
  dxSelCard=0;dxClueDraft="";dxVoteSlot=-1;dxZoom=null;
  dxScreen="on-lobby";

  dxUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="dixit"){dxReturnBgHub();return}
    dxMeta=s.val()||{};
    if(dxScreen==="on-lobby"||dxScreen==="on-game")queueDraw("bg",dxRender);
  },e=>{dxErr="Room sync error: "+e.message;dxSyncErr=true;queueDraw("bg",dxRender)}));

  dxUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    dxOnPlayers=chifActivePlayersMap(s.val());
    if(dxScreen==="on-lobby"||dxScreen==="on-game")queueDraw("bg",dxRender);
  }));

  dxUn.push(onValue(ref(db,"rooms/"+code+"/cgHands/"+H.uid),s=>{
    dxOnMyHand=Array.isArray(s.val())?s.val():[];
    if(dxScreen==="on-game")queueDraw("bg",dxRender);
  }));

  let myVoteUnsub=null,watchedRnd=0;
  dxUn.push(onValue(ref(db,"rooms/"+code+"/bgState"),s=>{
    const prev=dxOnState||{};
    const st=s.val()||{};
    dxOnState=st;
    if(st.phase==="closed"){
      clearSession();stopPresence();dxStopAll();
      dxScreen="on-start";dxErr="The host closed the Dixit room.";dxRender();return;
    }
    if(st.phase==="waiting"){dxScreen="on-lobby";queueDraw("bg",dxRender);return}
    dxScreen="on-game";
    const rnd=+st.round||1;
    if(rnd!==watchedRnd){
      watchedRnd=rnd;dxSelCard=0;dxClueDraft="";dxVoteSlot=-1;dxOnMyVote={};
      if(myVoteUnsub){try{myVoteUnsub()}catch(_){}}
      myVoteUnsub=onValue(ref(db,"rooms/"+code+"/wyrVotes/"+rnd+"/"+H.uid),vs=>{
        dxOnMyVote=vs.val()||{};
        if(dxScreen==="on-game")queueDraw("bg",dxRender);
      });
      dxUn.push(myVoteUnsub);
    }
    if(st.phase!==prev.phase){
      if(st.phase==="submit")window.CHIF_SFX?.play("dxChime");
      else if(st.phase==="vote")window.CHIF_SFX?.play("cardDeal");
      else if(st.phase==="reveal")window.CHIF_SFX?.play("dxReveal");
      else if(st.phase==="finished"){window.CHIF_SFX?.play(st.winnerUid===H.uid?"win":"lose");if(typeof chifRewardFromScoreMap==="function")chifRewardFromScoreMap("dx_"+code+"_"+(st.round||1),st.scores||{},st.order||Object.keys(dxOnPlayers||{}),"Dixit");}
    }
    queueDraw("bg",dxRender);
  }));

  dxUn.push(onValue(ref(db,"rooms/"+code+"/wyrVotes"),s=>{
    const allV=s.val()||{};
    if(!dxRoom)return;
    chifFailoverRun("dx:"+code,dxIsTvScreen(),dxHost,()=>dxHostAdvanceIfReady(allV));
  }));
  dxRender();
}

async function dxHostStartMatch(){
  if(!dxHost||!dxRoom)return;
  const ids=dxOnIds();
  if(ids.length<3)throw Error("Dixit Online needs at least 3 players!");
  if(ids.length>8)throw Error("Max 8 players in a Dixit room.");
  const deck=dxBuildDeckIds(dxMeta.deckMode||dxDeckMode);
  const discard=[];
  const scores={};
  const handWrites=[];
  ids.forEach(id=>{
    scores[id]=0;
    const h=dxDrawCards(deck,discard,6);
    handWrites.push(set(dxR("cgHands/"+id),h));
  });
  await Promise.all([
    set(dxR("cgDeck"),{deck,discard}),
    remove(dxR("wyrVotes")),
    ...handWrites
  ]);
  const stUid=ids[0];
  await set(dxR("bgState"),{
    hostUid:H.uid,game:"dixit",phase:"clue",round:1,target:+dxMeta.targetScore||30,
    order:ids,stIdx:0,stUid,clue:"",submittedUids:[],votedUids:[],
    gallery:[],reveal:null,scores,winnerUid:"",dealId:Date.now()
  });
}

async function dxHostNextRound(){
  if(!dxRoom)return;
  const st=dxOnState||{};
  const order=Array.isArray(st.order)?st.order:dxOnIds();
  const nextRound=(+st.round||1)+1;
  const nextStIdx=((+st.stIdx||0)+1)%order.length;
  await update(dxR("bgState"),{
    phase:"clue",round:nextRound,stIdx:nextStIdx,stUid:order[nextStIdx],
    clue:"",submittedUids:[],votedUids:[],gallery:[],reveal:null
  });
}

async function dxOnSubmitClue(cardId,clueRaw){
  if(!dxRoom||dxOnState.phase!=="clue"||dxOnState.stUid!==H.uid)return;
  const clue=String(clueRaw||"").trim().slice(0,80);
  if(!clue)throw Error("Enter a clue (word, phrase, lyric, or mood)!");
  if(!dxOnMyHand.includes(+cardId))throw Error("Pick one card from your hand.");
  const rnd=+dxOnState.round||1;
  await set(dxR("wyrVotes/"+rnd+"/"+H.uid),{pickCardId:+cardId,clue,ts:Date.now()});
  dxSelCard=0;dxClueDraft="";
}

async function dxOnSubmitDecoy(cardId){
  if(!dxRoom||dxOnState.phase!=="submit"||dxOnState.stUid===H.uid)return;
  if(!dxOnMyHand.includes(+cardId))throw Error("Pick one card from your hand.");
  const rnd=+dxOnState.round||1;
  await set(dxR("wyrVotes/"+rnd+"/"+H.uid),{pickCardId:+cardId,ts:Date.now()});
  dxSelCard=0;
  if(window.CHIF_SFX)window.CHIF_SFX.play("lockIn");
}

async function dxOnCastVote(slot){
  if(!dxRoom||dxOnState.phase!=="vote"||dxOnState.stUid===H.uid)return;
  const rnd=+dxOnState.round||1;
  const cur=dxOnMyVote||{};
  const chosen=(dxOnState.gallery||[]).find(g=>g.slot===+slot);
  if(!chosen)return;
  if(chosen.cardId===+cur.pickCardId)throw Error("You cannot vote for your own decoy card!");
  await update(dxR("wyrVotes/"+rnd+"/"+H.uid),{voteSlot:+slot,voteTs:Date.now()});
  dxVoteSlot=-1;
  if(window.CHIF_SFX)window.CHIF_SFX.play("lockIn");
}

async function dxHostAdvanceIfReady(allVotes){
  if(!dxRoom||dxHostBusy)return;
  const st=(await get(dxR("bgState")).catch(()=>null))?.val()||dxOnState||{};
  const rnd=+st.round||1;
  const rVotes=allVotes?.[rnd]||{};
  const order=Array.isArray(st.order)?st.order:[];
  if(!order.length)return;
  const stUid=st.stUid;
  const guessers=order.filter(id=>id!==stUid);

  dxHostBusy=true;
  try{
    if(st.phase==="clue"){
      const sv=rVotes[stUid];
      if(!sv||!sv.pickCardId||!sv.clue)return;
      await update(dxR("bgState"),{
        phase:"submit",clue:sv.clue,submittedUids:[stUid]
      });
      return;
    }

    if(st.phase==="submit"){
      const subUids=order.filter(id=>Boolean(rVotes[id]?.pickCardId));
      const prevSub=Array.isArray(st.submittedUids)?st.submittedUids:[];
      if(subUids.length!==prevSub.length&&subUids.length<order.length){
        await update(dxR("bgState"),{submittedUids:subUids});
        return;
      }
      if(subUids.length<order.length)return;
      // All cards submitted! Build shuffled public gallery (cardId + slot ONLY — NO owners leaked!)
      const rawEntries=order.map(id=>({owner:id,cardId:+rVotes[id].pickCardId}));
      const shuffled=dxShuffle(rawEntries);
      const pubGallery=shuffled.map((e,idx)=>({slot:idx,cardId:e.cardId}));
      const secretOwners=shuffled.map(e=>e.owner);
      // Remove played cards from each player's hand & save secret owners in cgDeck
      const dkSnap=await get(dxR("cgDeck"));
      const dk=dkSnap.val()||{deck:[],discard:[]};
      await set(dxR("cgDeck"),{...dk,roundOwners:{...(dk.roundOwners||{}),[rnd]:secretOwners}});
      await Promise.all(order.map(async id=>{
        const hs=await get(dxR("cgHands/"+id));
        const h=Array.isArray(hs.val())?hs.val():[];
        const used=+rVotes[id].pickCardId;
        await set(dxR("cgHands/"+id),h.filter(x=>x!==used));
      }));
      await update(dxR("bgState"),{
        phase:"vote",submittedUids:subUids,gallery:pubGallery,votedUids:[]
      });
      return;
    }

    if(st.phase==="vote"){
      const votedUids=guessers.filter(id=>rVotes[id]?.voteSlot!=null);
      const prevVoted=Array.isArray(st.votedUids)?st.votedUids:[];
      if(votedUids.length!==prevVoted.length&&votedUids.length<guessers.length){
        await update(dxR("bgState"),{votedUids});
        return;
      }
      if(votedUids.length<guessers.length)return;
      // All votes in! Score round, refill hands, reveal owners & votes!
      const dkSnap=await get(dxR("cgDeck"));
      const dk=dkSnap.val()||{deck:[],discard:[],roundOwners:{}};
      const deck=Array.isArray(dk.deck)?[...dk.deck]:[];
      const discard=Array.isArray(dk.discard)?[...dk.discard]:[];
      const owners=dk.roundOwners?.[rnd]||[];
      const fullGallery=(st.gallery||[]).map((g,i)=>({slot:g.slot,cardId:g.cardId,owner:owners[i]||""}));
      const votesByPlayer={};
      guessers.forEach(id=>{votesByPlayer[id]=+rVotes[id].voteSlot});
      const res=dxScoreRound(order,stUid,fullGallery,votesByPlayer);
      const scores={...(st.scores||{})};
      order.forEach(id=>{scores[id]=(+scores[id]||0)+(res.deltas[id]||0)});
      fullGallery.forEach(e=>discard.push(e.cardId));
      // Refill every player's hand back to 6 cards
      await Promise.all(order.map(async id=>{
        const hs=await get(dxR("cgHands/"+id));
        const h=Array.isArray(hs.val())?hs.val():[];
        const need=Math.max(0,6-h.length);
        const nextH=need?[...h,...dxDrawCards(deck,discard,need)]:h;
        await set(dxR("cgHands/"+id),nextH);
      }));
      await set(dxR("cgDeck"),{deck,discard,roundOwners:dk.roundOwners||{}});
      const target=+st.target||30;
      const winners=order.filter(id=>scores[id]>=target).sort((a,b)=>scores[b]-scores[a]);
      const winUid=winners[0]||"";
      if(winUid){
        bgRecordWin(dxOnName(winUid),"dixit",dxOnPlayers[winUid]?.photo||"");
      }
      await update(dxR("bgState"),{
        phase:winUid?"finished":"reveal",
        votedUids,scores,winnerUid:winUid,
        reveal:{gallery:fullGallery,votes:votesByPlayer,...res}
      });
    }
  }finally{dxHostBusy=false}
}

// ---------- DIXIT RENDERER ----------
function dxHandGridHtml(cards,selId,pickAct){
  return '<div class="dx-cards-grid">'+cards.map(cid=>{
    const isSel=+selId===+cid;
    return '<div class="dx-card-wrap">'
      +'<button type="button" class="dx-card-btn'+(isSel?' sel':'')+'" data-dx="'+pickAct+'" data-v="'+cid+'">'+dxCardSvg(cid)+'</button>'
      +'<button type="button" class="dx-zoom-btn" data-dx="zoom" data-v="'+cid+'" data-act="'+pickAct+'" title="Inspect artwork">🔍</button>'
      +'</div>';
  }).join("")+'</div>';
}

function dxRender(){
  if(!dxScreen)return;

  if(dxScreen==="start"){
    const artThumb=window.CHIF_ART&&window.CHIF_ART.isReady("dixit")
      ?('<div class="dx-hero-thumb">'+window.CHIF_ART.imgHtml("dixit","","Dixit")+'</div>')
      :'<div class="dx-hero-thumb" style="display:grid;place-items:center;font-size:36px">🌙</div>';
    dxMount(
      '<div class="dx-hero">'+artThumb+'<div class="dx-hero-copy"><small>STORYTELLING ART GAME · '+(chifIsFamilySafe()?'110':'146')+' ILLUSTRATED CARDS</small><b>Dixit</b><p>Massive 146-card illustrated gallery — 54 classic dreamscapes, 56 weird &amp; funny cards, plus an optional 🔥 18+ Unhinged Chaos Deck!</p></div></div>'
      +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 10px">'
        +'<button type="button" class="btn ghost" style="margin:0;padding:11px 8px;font-size:13.5px;border:1.5px solid #ffd54a66;color:#ffe473" data-dx="rules-open">📖 Quick Rules</button>'
        +'<button type="button" class="btn ghost" style="margin:0;padding:11px 8px;font-size:13.5px;border:1.5px solid #c084fc66;color:#e9d5ff" data-dx="gal-open">🎨 Browse Cards ('+(chifIsFamilySafe()?'110':'146')+')</button>'
      +'</div>'
      +'<div class="sc-mode-cards">'
      +'<button type="button" class="dx-mode-card m-ai" data-dx="go-ai"><div class="sc-mode-ico">🤖</div><div><b>Solo vs AI Dreamers (Offline)</b><small>Play immediately against 3 creative AI Storytellers — best way to learn Dixit or play solo!</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'<button type="button" class="dx-mode-card m-pass" data-dx="go-pass"><div class="sc-mode-ico">📱</div><div><b>Pass &amp; Play (Offline · 3–8P)</b><small>Share one phone around the table with private handoff shields between each player.</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'<button type="button" class="dx-mode-card m-on" data-dx="go-on"><div class="sc-mode-ico">🌐</div><div><b>Online Multiplayer (3–8 Phones)</b><small>Host a 7-char room! Private 6-card hands on each phone, shuffled velvet gallery &amp; secret voting.</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'</div>'
    );
    return;
  }

  if(dxScreen==="off-setup"){
    const isPass=dxSetupMode==="pass";
    dxMount(
      '<div class="idg-intro"><b>'+(isPass?'📱 Dixit Pass &amp; Play':'🤖 Dixit Solo vs AI Dreamers')+'</b><p>'+(isPass?'3–8 players on one device with private screen shields. Wins count on the Board Games Rank Board!':'Play with 3 AI Dreamers (Luna, Orion &amp; Pip) who craft clues, submit decoys &amp; vote.')+'</p></div>'
      +(isPass?(
        '<div class="sec"><h3><span>Players ('+dxPassNames.length+'/8)</span></h3>'
        +dxPassNames.map((n,i)=>'<div class="row"><input data-dx-pl="'+i+'" value="'+bgEsc(n)+'" placeholder="Player '+(i+1)+'" maxlength="16"><button type="button" class="ib" data-dx="del-pl" data-i="'+i+'" '+(dxPassNames.length<=3?'disabled':'')+'>✕</button></div>').join("")
        +(dxPassNames.length<8?'<button type="button" class="btn ghost" style="margin:6px 0 0;padding:10px" data-dx="add-pl">+ Add Player</button>':'')
        +'</div>'
      ):'')
      +'<div class="sec"><h3>Winning Score Goal</h3><div class="chips">'
      +[18,30,40].map(t=>'<button type="button" class="chip '+(dxTargetScore===t?'on':'')+'" data-dx="set-target" data-v="'+t+'">'+(t===18?'⚡ Quick (18)':t===30?'🌙 Classic (30)':'👑 Epic (40)')+'</button>').join("")
      +'</div></div>'
      +'<div class="sec"><h3><span>🎴 Card Deck Mix</span><span>'+dxBuildDeckIds(dxDeckMode).length+' cards</span></h3><div class="chips">'
      +'<button type="button" class="chip '+(dxEffectiveDeckMode(dxDeckMode)==="standard"?'on':'')+'" data-dx="set-deck" data-v="standard">🌙 Standard + Fun (110)</button>'
      +(chifIsFamilySafe()?'':(
        '<button type="button" class="chip '+(dxEffectiveDeckMode(dxDeckMode)==="mix18"?'on':'')+'" data-dx="set-deck" data-v="mix18">🔥 + 18+ Unhinged Mix (146)</button>'
        +'<button type="button" class="chip '+(dxEffectiveDeckMode(dxDeckMode)==="chaos18"?'on':'')+'" data-dx="set-deck" data-v="chaos18">💀 18+ Chaos Heavy (72)</button>'
      ))
      +'</div><p class="idg-small" style="margin:7px 0 0">'+(dxEffectiveDeckMode(dxDeckMode)==="standard"?'54 original dreamscapes + 56 hilarious weird &amp; surreal cards.':(dxEffectiveDeckMode(dxDeckMode)==="mix18"?'Shuffles all 110 standard cards + 36 wild 18+ dark-humor &amp; unhinged party cards together!':'High-frequency chaos! All 36 18+ Unhinged cards mixed with 36 of the funniest surreal cards.'))+'</p></div>'
      +'<button type="button" class="btn" data-dx="off-start">🌙 Deal 6 Cards &amp; Start</button>'
    );
    return;
  }

  if(dxScreen==="off-game"&&dxOff){
    const g=dxOff;
    const st=g.players[g.stIdx];
    const track=dxTrackHtml(g.players,g.scores,g.phase==="reveal"||g.phase==="over"?g.lastResult?.deltas:null,g.target,st.id);

    if(g.phase==="shield-clue"){
      dxMount('<div class="dx-stage">'+track
        +'<div class="dx-shield"><div class="dx-shield-av" style="background:'+DX_COLORS[g.stIdx%DX_COLORS.length]+'">'+DX_RABBITS[g.stIdx%DX_RABBITS.length]+'</div>'
        +'<div class="sc-round-kicker" style="color:#ffe473">ROUND '+g.round+' · STORYTELLER</div>'
        +'<h2 style="font-family:Georgia,serif;font-size:26px">Pass to '+bgEsc(st.name)+'</h2>'
        +'<p class="idg-small">Make sure nobody else is peeking at your 6 dreamscape cards!</p>'
        +'<button type="button" class="btn" style="max-width:260px" data-dx="off-open-clue">📖 View Hand &amp; Give Clue</button>'
        +'</div></div>');
      return;
    }

    if(g.phase==="clue"){
      dxMount('<div class="dx-stage">'+track
        +'<div class="dx-clue-banner"><small>ROUND '+g.round+' · '+bgEsc(st.name).toUpperCase()+' IS STORYTELLER</small><div style="font-size:14px;color:#f5eeff;font-weight:750">Tap 1 card below &amp; write a clever clue — not too obvious, not too vague!</div></div>'
        +dxHandGridHtml(g.hands[st.id],dxSelCard,"off-sel")
        +'<div class="dx-clue-box">'
        +'<input id="dx-clue-inp" maxlength="80" autocomplete="off" value="'+bgEsc(dxClueDraft)+'" placeholder="Your clue (word, phrase, lyric, movie…)">'
        +'<button type="button" class="btn" style="margin:0" data-dx="off-lock-clue" '+(dxSelCard?'':'disabled')+'>'+(dxSelCard?'🔒 Lock Card &amp; Announce Clue':'Tap a Card Above First')+'</button>'
        +'</div></div>');
      return;
    }

    if(g.phase==="shield-submit"){
      const p=g.players[g.stepIdx];
      dxMount('<div class="dx-stage">'+track
        +'<div class="dx-clue-banner"><small>STORYTELLER '+bgEsc(st.name).toUpperCase()+'’S CLUE</small><div class="dx-clue-quote">“'+bgEsc(g.clue)+'”</div></div>'
        +'<div class="dx-shield"><div class="dx-shield-av" style="background:'+DX_COLORS[g.stepIdx%DX_COLORS.length]+'">'+DX_RABBITS[g.stepIdx%DX_RABBITS.length]+'</div>'
        +'<div class="sc-round-kicker" style="color:#ffe473">SUBMIT A DECOY · PASS PHONE</div>'
        +'<h2 style="font-family:Georgia,serif;font-size:26px">Pass to '+bgEsc(p.name)+'</h2>'
        +'<p class="idg-small">Pick 1 card from your hand that also matches the clue to trick the table!</p>'
        +'<button type="button" class="btn" style="max-width:260px" data-dx="off-open-sub">🎭 View My Cards</button>'
        +'</div></div>');
      return;
    }

    if(g.phase==="submit"){
      const p=g.players[g.stepIdx];
      dxMount('<div class="dx-stage">'+track
        +'<div class="dx-clue-banner"><small>STORYTELLER '+bgEsc(st.name).toUpperCase()+'’S CLUE</small><div class="dx-clue-quote">“'+bgEsc(g.clue)+'”</div></div>'
        +'<div style="text-align:center;font-size:13px;font-weight:800;color:#e5dfff">🎭 <b>'+bgEsc(p.name)+'</b>: Pick 1 decoy card from your hand that fits this clue!</div>'
        +dxHandGridHtml(g.hands[p.id],dxSelCard,"off-sel")
        +'<button type="button" class="btn" style="margin:2px 0 0" data-dx="off-lock-sub" '+(dxSelCard?'':'disabled')+'>'+(dxSelCard?'🎭 Submit Decoy Card':'Tap a Card Above')+'</button>'
        +'</div>');
      return;
    }

    if(g.phase==="shield-vote"){
      const p=g.players[g.stepIdx];
      dxMount('<div class="dx-stage">'+track
        +'<div class="dx-clue-banner"><small>SECRET VOTE · CLUE BY '+bgEsc(st.name).toUpperCase()+'</small><div class="dx-clue-quote">“'+bgEsc(g.clue)+'”</div></div>'
        +'<div class="dx-shield"><div class="dx-shield-av" style="background:'+DX_COLORS[g.stepIdx%DX_COLORS.length]+'">'+DX_RABBITS[g.stepIdx%DX_RABBITS.length]+'</div>'
        +'<div class="sc-round-kicker" style="color:#ffe473">TIME TO VOTE · PASS PHONE</div>'
        +'<h2 style="font-family:Georgia,serif;font-size:26px">Pass to '+bgEsc(p.name)+'</h2>'
        +'<p class="idg-small">Guess which card in the Gallery belongs to '+bgEsc(st.name)+'!</p>'
        +'<button type="button" class="btn" style="max-width:260px" data-dx="off-open-vote">🗳 Open Gallery &amp; Vote</button>'
        +'</div></div>');
      return;
    }

    if(g.phase==="vote"){
      const p=g.players[g.stepIdx];
      const galHtml='<div class="dx-gallery-grid">'+g.gallery.map(item=>{
        const isOwn=item.owner===p.id;
        const isSel=dxVoteSlot===item.slot;
        return '<div class="dx-card-wrap">'
          +'<button type="button" class="dx-card-btn'+(isOwn?' is-own':isSel?' sel':'')+'" '+(isOwn?'disabled':'data-dx="off-sel-vote" data-v="'+item.slot+'"')+'>'
          +'<span class="dx-slot-num">'+(item.slot+1)+'</span>'+dxCardSvg(item.cardId)
          +(isOwn?'<span class="dx-own-badge">Your Decoy</span>':'')+'</button>'
          +'<button type="button" class="dx-zoom-btn" data-dx="zoom" data-v="'+item.cardId+'" '+(isOwn?'':'data-act="off-sel-vote" data-pv="'+item.slot+'"')+' title="Inspect">🔍</button>'
          +'</div>';
      }).join("")+'</div>';
      dxMount('<div class="dx-stage">'+track
        +'<div class="dx-clue-banner"><small>WHICH CARD IS '+bgEsc(st.name).toUpperCase()+'’S?</small><div class="dx-clue-quote">“'+bgEsc(g.clue)+'”</div></div>'
        +'<div style="text-align:center;font-size:13px;font-weight:800;color:#e5dfff">🗳 <b>'+bgEsc(p.name)+'</b>: Tap the card you think is the Storyteller’s (🔍 to zoom)</div>'
        +galHtml
        +'<button type="button" class="btn" style="margin:2px 0 0" data-dx="off-lock-vote" '+(dxVoteSlot>=0?'':'disabled')+'>'+(dxVoteSlot>=0?'🗳 Lock Vote for Card #'+(dxVoteSlot+1):'Select a Card Above')+'</button>'
        +'</div>');
      return;
    }

    if(g.phase==="reveal"||g.phase==="over"){
      const r=g.lastResult;
      const pById={};g.players.forEach(p=>pById[p.id]=p);
      const outcomeTxt=r.outcome==="sweet"
        ?("✨ Sweet Spot! "+r.rightCount+"/"+r.guesserCount+" guessed right — "+st.name+" & correct guessers earn +3 pts!")
        :(r.outcome==="all"
          ?("😅 Too Obvious! Everyone guessed "+st.name+"’s card — "+st.name+" gets 0, everyone else +2 pts!")
          :("🤯 Too Cryptic! Nobody guessed "+st.name+"’s card — "+st.name+" gets 0, everyone else +2 pts!"));
      const revGrid='<div class="dx-gallery-grid">'+g.gallery.map(item=>{
        const isSt=item.owner===st.id;
        const voters=Object.entries(g.votes).filter(([,sl])=>sl===item.slot).map(([vid])=>vid);
        return '<div class="dx-card-wrap">'
          +'<button type="button" class="dx-card-btn'+(isSt?' is-st':'')+'" data-dx="zoom" data-v="'+item.cardId+'">'
          +'<span class="dx-slot-num">'+(item.slot+1)+'</span>'+dxCardSvg(item.cardId)
          +(isSt?'<span class="dx-st-crown">👑 Storyteller</span>':'')+'</button>'
          +'<div class="dx-card-foot"><div class="dx-card-owner"><span>'+bgEsc(pById[item.owner]?.name||"")+'</span>'
          +(!isSt&&voters.length?'<span style="color:#4ade80">+'+voters.length+' decoy</span>':'')+'</div>'
          +'<div class="dx-vote-chips">'+(voters.length?voters.map(vid=>'<span class="dx-vchip'+(isSt?' right':'')+'">🗳 '+bgEsc(pById[vid]?.name||"")+'</span>').join(""):'<span style="opacity:.6;font-size:10.5px">No votes</span>')+'</div>'
          +'</div></div>';
      }).join("")+'</div>';
      const winCard=g.phase==="over"?('<div class="b-winner" style="margin:0"><div>🏆</div><p>DIXIT CHAMPION</p><h1>'+bgEsc(pById[g.winnerId]?.name||"Winner")+'</h1><p class="b-winner-caption">Reached '+g.scores[g.winnerId]+' points on the Meadow Track!</p></div>'):'';
      dxMount('<div class="dx-stage">'+winCard+track
        +'<div class="dx-clue-banner"><small>ROUND '+g.round+' REVEAL · '+bgEsc(st.name).toUpperCase()+'</small><div class="dx-clue-quote">“'+bgEsc(g.clue)+'”</div></div>'
        +'<div class="dx-outcome-pill'+(r.outcome==="sweet"?'':' miss')+'">'+bgEsc(outcomeTxt)+'</div>'
        +revGrid
        +(g.phase==="over"
          ?'<div class="row"><button type="button" class="btn" data-dx="off-start">🌙 Play Again</button><button type="button" class="btn ghost" data-dx="back-start">Modes</button></div>'
          :'<button type="button" class="btn" data-dx="off-next-round">🐇 Next Round (New Storyteller) →</button>')
        +'</div>');
      return;
    }
  }

  // ---------- ONLINE DIXIT SCREENS ----------
  if(dxScreen==="on-start"){
    dxMount(
      '<div class="idg-intro"><b>🌐 Dixit Online (3–8 Phones)</b><p>Host a live storytelling table with a 7-character code. Everyone sees only their own 6 dreamscape cards, submits decoys secretly &amp; votes on the shuffled gallery!</p></div>'
      +'<button type="button" class="btn" data-dx="on-hostform">Host Dixit Room</button>'
      +'<button type="button" class="btn ghost" data-dx="on-joinform">Join Room with Code</button>'
    );
    return;
  }

  if(dxScreen==="on-create"||dxScreen==="on-join"){
    const isCreate=dxScreen==="on-create";
    dxMount(
      '<div class="idg-entry-hero"><span>'+(isCreate?'HOST DIXIT':'JOIN DIXIT')+'</span><b>'+(isCreate?'Open a storytelling circle':'Enter the room code')+'</b><p>'+(isCreate?'Create a live room for 3–8 players and share the 7-character code.':'Enter the 7-character room code shown on the host’s screen.')+'</p></div>'
      +profileFieldHtml()
      +(isCreate?'':'<div class="sec idg-code-entry"><h3>Room code</h3><input id="dx-code" maxlength="7" autocomplete="off" autocapitalize="characters" value="'+bgEsc(dxJoinCode)+'" placeholder="7-character code"></div>')
      +'<button type="button" class="btn" data-dx="'+(isCreate?'on-make':'on-join')+'" '+(dxBusy?'disabled':'')+'>'+(dxBusy?(isCreate?'Creating room…':'Joining room…'):(isCreate?'Create Dixit Room':'Join Room'))+'</button>'
    );
    return;
  }

  if(dxScreen==="on-lobby"&&dxRoom){
    const ids=dxOnIds();
    const tvUid=dxTvUid(),tvOn=Boolean(tvUid&&dxOnPlayers[tvUid]),isMeTv=tvOn&&tvUid===H.uid;
    const target=+dxMeta.targetScore||30;
    const tvCard=tvPartyLobbyCardHtml({prefix:"dx",isHost:dxHost,meta:dxMeta,playersMap:dxOnPlayers,nameFn:dxOnName,activeIds:ids});
    const tvRow=tvPartyLobbyRowHtml("dx",tvUid,dxOnPlayers,dxOnName,dxHost);
    const plHtml=tvRow+ids.map((id,i)=>{
      const pl=dxOnPlayers[id]||{};
      const av=pl.photo?'<img class="idg-avatar" style="width:40px;height:40px;border-radius:10px" src="'+bgEsc(pl.photo)+'" alt="">':'<div class="idg-avatar" style="width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:'+DX_COLORS[i%DX_COLORS.length]+';color:#16112e;font-weight:950">'+DX_RABBITS[i%DX_RABBITS.length]+'</div>';
      const tvBtn=dxHost&&!tvOn?'<button type="button" class="tv-assign-btn" data-dx="tv-set" data-v="'+bgEsc(id)+'">📺 TV</button>':'';
      return '<div class="idg-player">'+av+'<b style="flex:1;min-width:0">'+bgEsc(pl.name||"Dreamer")+(id===dxMeta.hostUid?' 👑':'')+(id===H.uid?' (You)':'')+'</b>'+tvBtn+'</div>';
    }).join("");
    const dMode=dxEffectiveDeckMode(dxMeta.deckMode||"standard");
    const setHtml=dxHost?(
      '<div class="sec"><h3>Winning Score Goal</h3><div class="chips">'
      +[18,30,40].map(t=>'<button type="button" class="chip '+(target===t?'on':'')+'" data-dx="on-set-target" data-v="'+t+'">'+(t===18?'⚡ Quick (18)':t===30?'🌙 Classic (30)':'👑 Epic (40)')+'</button>').join("")
      +'</div></div>'
      +'<div class="sec"><h3><span>🎴 Card Deck Mix</span><span>'+dxBuildDeckIds(dMode).length+' cards</span></h3><div class="chips">'
      +'<button type="button" class="chip '+(dMode==="standard"?'on':'')+'" data-dx="on-set-deck" data-v="standard">🌙 Standard + Fun (110)</button>'
      +(chifIsFamilySafe()?'':(
        '<button type="button" class="chip '+(dMode==="mix18"?'on':'')+'" data-dx="on-set-deck" data-v="mix18">🔥 + 18+ Unhinged (146)</button>'
        +'<button type="button" class="chip '+(dMode==="chaos18"?'on':'')+'" data-dx="on-set-deck" data-v="chaos18">💀 18+ Chaos Heavy (72)</button>'
      ))
      +'</div></div>'
    ):('<div class="sec"><h3>Match Rules</h3><p class="idg-small" style="margin:0">🌙 First to <b>'+target+' pts</b> wins · Deck: <b>'+dxDeckLabel(dMode)+'</b></p></div>');
    dxMount(
      '<div class="'+(isMeTv?'tv-big-code-hero':'idg-intro')+'"><p style="margin:0;text-align:center">ROOM CODE</p><div class="idg-code">'+bgEsc(dxRoom)+'</div><p style="text-align:center">Dixit Online · Share with 3–8 friends to join</p></div>'
      +tvCard
      +'<div class="sec"><h3>Dreamers · '+ids.length+'/8</h3>'+plHtml+'</div>'
      +setHtml
      +(dxHost
        ?'<button type="button" class="btn" data-dx="on-start" '+(ids.length<3?'disabled':'')+'>'+(ids.length<3?'Need 3+ Players ('+ids.length+'/3)':'🌙 Start Dixit Match')+'</button>'
        :'<div class="cg-wait-box">Waiting for '+bgEsc(dxOnName(dxMeta.hostUid))+' to deal the dreamscape cards…</div>')
      +'<button type="button" class="btn ghost" data-dx="on-leave">'+(dxHost?'Close Room':'Leave Room')+'</button>'
    );
    return;
  }

  if(dxScreen==="on-game"&&dxRoom){
    const st=dxOnState||{};
    const order=Array.isArray(st.order)?st.order:dxOnIds();
    const pList=order.map(id=>({id,name:dxOnName(id),photo:dxOnPlayers[id]?.photo||""}));
    const isSt=st.stUid===H.uid;
    const rev=st.reveal||null;
    const isTv=dxIsTvScreen();
    const isCtrl=dxIsTvOnlyCtrl();
    const track=dxTrackHtml(pList,st.scores||{},(st.phase==="reveal"||st.phase==="finished")?rev?.deltas:null,+st.target||30,st.stUid);

    if(isTv){
      const stName=dxOnName(st.stUid);
      const topbar=tvPartyTopbarHtml({
        ico:"🌙",title:"Dixit · Round "+(st.round||1),sub:"Goal: "+(+st.target||30)+" pts · Storyteller: "+stName,
        pillsHtml:'<span class="tvp-pill gold">ROOM '+bgEsc(dxRoom)+'</span>',
        prefix:"dx",meta:dxMeta,isHost:dxHost
      });
      if(st.phase==="clue"){
        const slots='<div class="tvp-slots-grid">'+order.map(id=>tvPartySlotCardHtml({
          name:dxOnName(id)+(id===st.stUid?" 👑":""),photo:dxOnPlayers[id]?.photo||"",
          locked:false,special:id===st.stUid,
          emptyIco:id===st.stUid?"📖":"🌙",
          emptyLbl:id===st.stUid?"Crafting Clue…":"Waiting for Clue"
        })).join("")+'</div>';
        dxMount('<div class="tvp-stage th-dx">'+topbar+track
          +'<div class="tvp-hero-banner"><small>ROUND '+(st.round||1)+' · STORYTELLER THINKING</small><h2>📖 '+bgEsc(stName)+' is picking a card &amp; writing a clue…</h2><p>Dreamers: check your 6 private art cards on your phone!</p></div>'
          +slots+'</div>');
        return;
      }
      if(st.phase==="submit"){
        const subUids=Array.isArray(st.submittedUids)?st.submittedUids:[];
        const slots='<div class="tvp-slots-grid">'+order.map(id=>{
          const locked=subUids.includes(id)||id===st.stUid;
          return tvPartySlotCardHtml({
            name:dxOnName(id)+(id===st.stUid?" 👑":""),photo:dxOnPlayers[id]?.photo||"",
            locked,special:id===st.stUid,
            backCls:"bk-dx",backIco:"🌙",backBrand:"DIXIT",
            lockLbl:id===st.stUid?"STORYTELLER":"LOCKED IN",
            emptyIco:"🎭",emptyLbl:"Picking Decoy…"
          });
        }).join("")+'</div>';
        dxMount('<div class="tvp-stage th-dx">'+topbar+track
          +'<div class="tvp-hero-banner"><small>STORYTELLER '+bgEsc(stName).toUpperCase()+'’S CLUE · '+subUids.length+'/'+order.length+' CARDS ON TABLE</small><h2 style="font-family:Georgia,serif;font-style:italic">“'+bgEsc(st.clue)+'”</h2><p>Lock in a decoy card on your phone — watch each face-down card land on the table!</p></div>'
          +slots+'</div>');
        return;
      }
      if(st.phase==="vote"){
        const votedUids=Array.isArray(st.votedUids)?st.votedUids:[];
        const guessers=order.filter(id=>id!==st.stUid);
        const galHtml='<div class="dx-gallery-grid">'+(st.gallery||[]).map(item=>'<div class="dx-card-wrap tvp-flip-in">'
          +'<div class="dx-card-btn" style="cursor:default"><span class="dx-slot-num" style="min-width:32px;height:32px;font-size:15px">'+(item.slot+1)+'</span>'+dxCardSvg(item.cardId)+'</div>'
          +'</div>').join("")+'</div>';
        const vRail='<div class="tvp-tv-score-rail">'+guessers.map(id=>'<span class="tvp-tv-spod'+(votedUids.includes(id)?' done':'')+'">'+(votedUids.includes(id)?'🔒 ':'⏳ ')+bgEsc(dxOnName(id))+'</span>').join("")+'</div>';
        dxMount('<div class="tvp-stage th-dx">'+topbar+track
          +'<div class="tvp-hero-banner"><small>SHUFFLED GALLERY · VOTE ON YOUR PHONE ('+votedUids.length+'/'+guessers.length+' VOTED)</small><h2 style="font-family:Georgia,serif;font-style:italic">“'+bgEsc(st.clue)+'”</h2><p>Which numbered card belongs to <b>'+bgEsc(stName)+'</b>?</p></div>'
          +galHtml+vRail+'</div>');
        return;
      }
      if((st.phase==="reveal"||st.phase==="finished")&&rev){
        const outcomeTxt=rev.outcome==="sweet"
          ?("✨ Sweet Spot! "+rev.rightCount+"/"+rev.guesserCount+" guessed right — "+stName+" & correct guessers earn +3 pts!")
          :(rev.outcome==="all"
            ?("😅 Too Obvious! Everyone guessed "+stName+"’s card — "+stName+" gets 0, everyone else +2 pts!")
            :("🤯 Too Cryptic! Nobody guessed "+stName+"’s card — "+stName+" gets 0, everyone else +2 pts!"));
        const revGrid='<div class="dx-gallery-grid">'+(rev.gallery||[]).map(item=>{
          const isStCard=item.owner===st.stUid;
          const voters=Object.entries(rev.votes||{}).filter(([,sl])=>+sl===item.slot).map(([vid])=>vid);
          return '<div class="dx-card-wrap tvp-flip-in">'
            +'<div class="dx-card-btn'+(isStCard?' is-st':'')+'" style="cursor:default"><span class="dx-slot-num" style="min-width:30px;height:30px;font-size:14px">'+(item.slot+1)+'</span>'+dxCardSvg(item.cardId)+(isStCard?'<span class="dx-st-crown">👑 Storyteller</span>':'')+'</div>'
            +'<div class="dx-card-foot"><div class="dx-card-owner"><span>'+bgEsc(dxOnName(item.owner))+'</span>'+(!isStCard&&voters.length?'<span style="color:#4ade80">+'+voters.length+' decoy</span>':'')+'</div>'
            +'<div class="dx-vote-chips">'+(voters.length?voters.map(vid=>'<span class="dx-vchip'+(isStCard?' right':'')+'">🗳 '+bgEsc(dxOnName(vid))+'</span>').join(""):'<span style="opacity:.6;font-size:10.5px">No votes</span>')+'</div>'
            +'</div></div>';
        }).join("")+'</div>';
        const winCard=st.phase==="finished"?('<div class="b-winner" style="margin:0"><div>🏆</div><p>DIXIT CHAMPION</p><h1>'+bgEsc(dxOnName(st.winnerUid))+'</h1><p class="b-winner-caption">Reached '+(st.scores?.[st.winnerUid]||0)+' points on the Meadow Track!</p></div>'):'';
        dxMount('<div class="tvp-stage th-dx">'+topbar+winCard+track
          +'<div class="tvp-hero-banner"><small>ROUND '+st.round+' REVEAL · '+bgEsc(stName).toUpperCase()+'</small><h2 style="font-family:Georgia,serif;font-style:italic">“'+bgEsc(st.clue)+'”</h2><p>'+bgEsc(outcomeTxt)+'</p></div>'
          +revGrid
          +(st.phase==="finished"
            ?(dxHost?'<div class="row" style="max-width:460px;margin:0 auto;width:100%"><button type="button" class="btn" data-dx="on-start">🌙 Play Again</button><button type="button" class="btn ghost" data-dx="on-tolobby">Lobby</button></div>':'')
            :'<button type="button" class="btn" style="max-width:420px;margin:0 auto" data-dx="on-next-round">🐇 Next Round (New Storyteller) →</button>')
          +'</div>');
        return;
      }
    }

    if(isCtrl){
      const ctrlBar=tvPartyCtrlBarHtml("🌙","Dixit · R"+(st.round||1),(st.scores?.[H.uid]||0)+" pts");
      if(st.phase==="clue"){
        if(isSt){
          dxMount('<div class="dx-stage">'+ctrlBar
            +'<div class="dx-clue-banner"><small>YOU ARE THE STORYTELLER</small><div style="font-size:13.5px;color:#f5eeff;font-weight:750">Tap 1 secret card &amp; send your clue to the TV!</div></div>'
            +dxHandGridHtml(dxOnMyHand,dxSelCard,"on-sel")
            +'<div class="dx-clue-box"><input id="dx-on-clue" maxlength="80" autocomplete="off" value="'+bgEsc(dxClueDraft)+'" placeholder="Your clue (word, phrase, lyric, movie…)"><button type="button" class="btn" style="margin:0" data-dx="on-lock-clue" '+(dxSelCard?'':'disabled')+'>'+(dxSelCard?'🔒 Place Card Face-Down on TV &amp; Send Clue':'Tap a Card Above First')+'</button></div></div>');
        }else{
          dxMount('<div class="dx-stage">'+ctrlBar
            +'<div class="tvp-ctrl-locked"><span>📖</span><b>'+bgEsc(dxOnName(st.stUid))+' is crafting a clue…</b><p>Browse your 6 private cards below while watching the TV.</p></div>'
            +dxHandGridHtml(dxOnMyHand,0,"zoom-only")+'</div>');
        }
        return;
      }
      if(st.phase==="submit"){
        const subUids=Array.isArray(st.submittedUids)?st.submittedUids:[];
        const myDone=Boolean(dxOnMyVote?.pickCardId)||isSt;
        dxMount('<div class="dx-stage">'+ctrlBar
          +'<div class="dx-clue-banner"><small>CLUE ON TV</small><div class="dx-clue-quote">“'+bgEsc(st.clue)+'”</div></div>'
          +(myDone
            ?'<div class="tvp-ctrl-locked"><span>🃏</span><b>'+(isSt?'Your Storyteller Card is on the TV!':'Decoy Placed Face-Down on TV!')+'</b><p>Look up at the TV as everyone locks in ('+subUids.length+'/'+order.length+').</p></div>'
            :dxHandGridHtml(dxOnMyHand,dxSelCard,"on-sel")+'<button type="button" class="btn" style="margin:2px 0 0" data-dx="on-lock-sub" '+(dxSelCard?'':'disabled')+'>'+(dxSelCard?'🔒 Place Decoy Face-Down on TV':'Tap a Card Above')+'</button>')
          +'</div>');
        return;
      }
      if(st.phase==="vote"){
        const myVoted=dxOnMyVote?.voteSlot!=null;
        const myCardId=+dxOnMyVote?.pickCardId||0;
        const galHtml='<div class="dx-gallery-grid">'+(st.gallery||[]).map(item=>{
          const isOwn=item.cardId===myCardId;
          const isSel=myVoted?(+dxOnMyVote.voteSlot===item.slot):(dxVoteSlot===item.slot);
          const canTap=!isSt&&!myVoted&&!isOwn;
          return '<div class="dx-card-wrap">'
            +'<button type="button" class="dx-card-btn'+(isOwn?' is-own':isSel?' sel':'')+'" '+(canTap?'data-dx="on-sel-vote" data-v="'+item.slot+'"':'disabled')+'>'
            +'<span class="dx-slot-num">'+(item.slot+1)+'</span>'+dxCardSvg(item.cardId)
            +(isOwn?'<span class="dx-own-badge">'+(isSt?'Your Card':'Your Decoy')+'</span>':'')+'</button>'
            +'<button type="button" class="dx-zoom-btn" data-dx="zoom" data-v="'+item.cardId+'" '+(canTap?'data-act="on-sel-vote" data-pv="'+item.slot+'"':'')+' title="Inspect">🔍</button>'
            +'</div>';
        }).join("")+'</div>';
        dxMount('<div class="dx-stage">'+ctrlBar
          +'<div class="dx-clue-banner"><small>SHUFFLED GALLERY · MATCHING TV</small><div class="dx-clue-quote">“'+bgEsc(st.clue)+'”</div></div>'
          +'<div style="text-align:center;font-size:13px;font-weight:800;color:#e5dfff">'+(isSt?'👑 You’re the Storyteller! Keep a poker face while everyone votes…':(myVoted?'🗳️ Voted for Card #'+(+dxOnMyVote.voteSlot+1)+'! Watch the TV for the reveal…':'🗳️ Tap the card you think belongs to '+bgEsc(dxOnName(st.stUid))+' (🔍 to zoom)!'))+'</div>'
          +galHtml
          +(!isSt&&!myVoted?'<button type="button" class="btn" style="margin:2px 0 0" data-dx="on-lock-vote" '+(dxVoteSlot>=0?'':'disabled')+'>'+(dxVoteSlot>=0?'🗳️ Lock Vote for Card #'+(dxVoteSlot+1):'Tap a Card Above to Vote')+'</button>':'')
          +'</div>');
        return;
      }
      if((st.phase==="reveal"||st.phase==="finished")&&rev){
        const myDelta=+(rev.deltas?.[H.uid]||0);
        const stName=dxOnName(st.stUid);
        const revGrid='<div class="dx-gallery-grid">'+(rev.gallery||[]).map(item=>{
          const isStCard=item.owner===st.stUid;
          const voters=Object.entries(rev.votes||{}).filter(([,sl])=>+sl===item.slot).map(([vid])=>vid);
          return '<div class="dx-card-wrap">'
            +'<button type="button" class="dx-card-btn'+(isStCard?' is-st':'')+'" data-dx="zoom" data-v="'+item.cardId+'">'
            +'<span class="dx-slot-num">'+(item.slot+1)+'</span>'+dxCardSvg(item.cardId)
            +(isStCard?'<span class="dx-st-crown">👑 Storyteller</span>':'')+'</button>'
            +'<div class="dx-card-foot"><div class="dx-card-owner"><span>'+bgEsc(dxOnName(item.owner))+'</span>'
            +(!isStCard&&voters.length?'<span style="color:#4ade80">+'+voters.length+' decoy</span>':'')+'</div>'
            +'<div class="dx-vote-chips">'+(voters.length?voters.map(vid=>'<span class="dx-vchip'+(isStCard?' right':'')+'">🗳 '+bgEsc(dxOnName(vid))+'</span>').join(""):'<span style="opacity:.6;font-size:10.5px">No votes</span>')+'</div>'
            +'</div></div>';
        }).join("")+'</div>';
        dxMount('<div class="dx-stage">'+ctrlBar
          +'<div class="dx-clue-banner"><small>ROUND '+st.round+' REVEAL · '+bgEsc(stName).toUpperCase()+'</small><div class="dx-clue-quote">“'+bgEsc(st.clue)+'”</div><div style="font-size:12.5px;font-weight:850;color:#fde047;margin-top:4px">'+(st.phase==="finished"?('🏆 '+bgEsc(dxOnName(st.winnerUid))+' Wins! ('+(st.scores?.[st.winnerUid]||0)+' pts)'):(myDelta>0?('✨ You earned +'+myDelta+' pts · Total: '+(st.scores?.[H.uid]||0)+' pts'):('Total score: '+(st.scores?.[H.uid]||0)+' pts')))+'</div></div>'
          +revGrid
          +(st.phase==="finished"
            ?(dxHost?'<div class="row"><button type="button" class="btn" data-dx="on-start">🌙 Play Again</button><button type="button" class="btn ghost" data-dx="on-tolobby">Lobby</button></div>':'')
            :((dxHost||isSt)?'<button type="button" class="btn" data-dx="on-next-round">🐇 Next Round →</button>':''))
          +'</div>');
        return;
      }
    }

    if(st.phase==="clue"){
      if(isSt){
        dxMount('<div class="dx-stage">'+track
          +'<div class="dx-clue-banner"><small>ROUND '+st.round+' · YOU ARE THE STORYTELLER!</small><div style="font-size:14px;color:#f5eeff;font-weight:750">Tap 1 card from your hand &amp; type a clever clue!</div></div>'
          +dxHandGridHtml(dxOnMyHand,dxSelCard,"on-sel")
          +'<div class="dx-clue-box">'
          +'<input id="dx-on-clue" maxlength="80" autocomplete="off" value="'+bgEsc(dxClueDraft)+'" placeholder="Your clue (word, phrase, lyric, movie…)">'
          +'<button type="button" class="btn" style="margin:0" data-dx="on-lock-clue" '+(dxSelCard?'':'disabled')+'>'+(dxSelCard?'🔒 Lock Card &amp; Send Clue':'Tap a Card Above First')+'</button>'
          +'</div></div>');
      }else{
        dxMount('<div class="dx-stage">'+track
          +'<div class="dx-shield"><div style="font-size:48px">📖</div>'
          +'<div class="sc-round-kicker" style="color:#ffe473">ROUND '+st.round+' · STORYTELLER THINKING</div>'
          +'<h2 style="font-family:Georgia,serif;font-size:24px">'+bgEsc(dxOnName(st.stUid))+' is crafting a clue…</h2>'
          +'<p class="idg-small">Browse your 6 dreamscape cards below while you wait!</p></div>'
          +dxHandGridHtml(dxOnMyHand,0,"zoom-only")
          +'</div>');
      }
      return;
    }

    if(st.phase==="submit"){
      const subUids=Array.isArray(st.submittedUids)?st.submittedUids:[];
      const myDone=Boolean(dxOnMyVote?.pickCardId)||isSt;
      const waitStrip='<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">'+order.map(id=>{
        const ok=subUids.includes(id);
        return '<span class="dx-vchip'+(ok?' right':'')+'">'+(ok?'✓ ':'⏳ ')+bgEsc(dxOnName(id))+'</span>';
      }).join("")+'</div>';
      dxMount('<div class="dx-stage">'+track
        +'<div class="dx-clue-banner"><small>STORYTELLER '+bgEsc(dxOnName(st.stUid)).toUpperCase()+'’S CLUE</small><div class="dx-clue-quote">“'+bgEsc(st.clue)+'”</div></div>'
        +(myDone
          ?'<div class="dx-shield"><div style="font-size:44px">🎭</div><b>'+(isSt?'Your clue is live!':'Decoy card submitted!')+'</b><p class="idg-small">Waiting for everyone else to submit their decoy card…</p>'+waitStrip+'</div>'
          :'<div style="text-align:center;font-size:13px;font-weight:800;color:#e5dfff">🎭 Pick 1 card from your hand that fits this clue to fool everyone!</div>'
           +dxHandGridHtml(dxOnMyHand,dxSelCard,"on-sel")
           +'<button type="button" class="btn" style="margin:2px 0 0" data-dx="on-lock-sub" '+(dxSelCard?'':'disabled')+'>'+(dxSelCard?'🎭 Lock Decoy Card':'Tap a Card Above')+'</button>'
           +waitStrip)
        +'</div>');
      return;
    }

    if(st.phase==="vote"){
      const votedUids=Array.isArray(st.votedUids)?st.votedUids:[];
      const guessers=order.filter(id=>id!==st.stUid);
      const myVoted=dxOnMyVote?.voteSlot!=null;
      const myCardId=+dxOnMyVote?.pickCardId||0;
      const waitStrip='<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">'+guessers.map(id=>{
        const ok=votedUids.includes(id);
        return '<span class="dx-vchip'+(ok?' right':'')+'">'+(ok?'✓ ':'⏳ ')+bgEsc(dxOnName(id))+'</span>';
      }).join("")+'</div>';
      const galHtml='<div class="dx-gallery-grid">'+(st.gallery||[]).map(item=>{
        const isOwn=item.cardId===myCardId;
        const isSel=myVoted?(+dxOnMyVote.voteSlot===item.slot):(dxVoteSlot===item.slot);
        const canTap=!isSt&&!myVoted&&!isOwn;
        return '<div class="dx-card-wrap">'
          +'<button type="button" class="dx-card-btn'+(isOwn?' is-own':isSel?' sel':'')+'" '+(canTap?'data-dx="on-sel-vote" data-v="'+item.slot+'"':'disabled')+'>'
          +'<span class="dx-slot-num">'+(item.slot+1)+'</span>'+dxCardSvg(item.cardId)
          +(isOwn?'<span class="dx-own-badge">'+(isSt?'Your Card':'Your Decoy')+'</span>':'')+'</button>'
          +'<button type="button" class="dx-zoom-btn" data-dx="zoom" data-v="'+item.cardId+'" '+(canTap?'data-act="on-sel-vote" data-pv="'+item.slot+'"':'')+' title="Inspect">🔍</button>'
          +'</div>';
      }).join("")+'</div>';
      dxMount('<div class="dx-stage">'+track
        +'<div class="dx-clue-banner"><small>SHUFFLED GALLERY · '+bgEsc(dxOnName(st.stUid)).toUpperCase()+'</small><div class="dx-clue-quote">“'+bgEsc(st.clue)+'”</div></div>'
        +'<div style="text-align:center;font-size:13px;font-weight:800;color:#e5dfff">'+(isSt?'📖 Sit tight! Everyone is trying to spot your card…':(myVoted?'✅ Vote locked! Waiting for the rest of the table…':'🗳 Tap the card you think belongs to '+bgEsc(dxOnName(st.stUid))+'!'))+'</div>'
        +galHtml
        +(!isSt&&!myVoted?'<button type="button" class="btn" style="margin:2px 0 0" data-dx="on-lock-vote" '+(dxVoteSlot>=0?'':'disabled')+'>'+(dxVoteSlot>=0?'🗳 Lock Vote for Card #'+(dxVoteSlot+1):'Select a Card Above')+'</button>':'')
        +waitStrip
        +'</div>');
      return;
    }

    if((st.phase==="reveal"||st.phase==="finished")&&rev){
      const stName=dxOnName(st.stUid);
      const outcomeTxt=rev.outcome==="sweet"
        ?("✨ Sweet Spot! "+rev.rightCount+"/"+rev.guesserCount+" guessed right — "+stName+" & correct guessers earn +3 pts!")
        :(rev.outcome==="all"
          ?("😅 Too Obvious! Everyone guessed "+stName+"’s card — "+stName+" gets 0, everyone else +2 pts!")
          :("🤯 Too Cryptic! Nobody guessed "+stName+"’s card — "+stName+" gets 0, everyone else +2 pts!"));
      const revGrid='<div class="dx-gallery-grid">'+(rev.gallery||[]).map(item=>{
        const isStCard=item.owner===st.stUid;
        const voters=Object.entries(rev.votes||{}).filter(([,sl])=>+sl===item.slot).map(([vid])=>vid);
        return '<div class="dx-card-wrap">'
          +'<button type="button" class="dx-card-btn'+(isStCard?' is-st':'')+'" data-dx="zoom" data-v="'+item.cardId+'">'
          +'<span class="dx-slot-num">'+(item.slot+1)+'</span>'+dxCardSvg(item.cardId)
          +(isStCard?'<span class="dx-st-crown">👑 Storyteller</span>':'')+'</button>'
          +'<div class="dx-card-foot"><div class="dx-card-owner"><span>'+bgEsc(dxOnName(item.owner))+'</span>'
          +(!isStCard&&voters.length?'<span style="color:#4ade80">+'+voters.length+' decoy</span>':'')+'</div>'
          +'<div class="dx-vote-chips">'+(voters.length?voters.map(vid=>'<span class="dx-vchip'+(isStCard?' right':'')+'">🗳 '+bgEsc(dxOnName(vid))+'</span>').join(""):'<span style="opacity:.6;font-size:10.5px">No votes</span>')+'</div>'
          +'</div></div>';
      }).join("")+'</div>';
      const winCard=st.phase==="finished"?('<div class="b-winner" style="margin:0"><div>🏆</div><p>DIXIT CHAMPION</p><h1>'+bgEsc(dxOnName(st.winnerUid))+'</h1><p class="b-winner-caption">Reached '+(st.scores?.[st.winnerUid]||0)+' points on the Meadow Track!</p></div>'):'';
      dxMount('<div class="dx-stage">'+winCard+track
        +'<div class="dx-clue-banner"><small>ROUND '+st.round+' REVEAL · '+bgEsc(stName).toUpperCase()+'</small><div class="dx-clue-quote">“'+bgEsc(st.clue)+'”</div></div>'
        +'<div class="dx-outcome-pill'+(rev.outcome==="sweet"?'':' miss')+'">'+bgEsc(outcomeTxt)+'</div>'
        +revGrid
        +(st.phase==="finished"
          ?(dxHost?'<div class="row"><button type="button" class="btn" data-dx="on-start">🌙 Play Again</button><button type="button" class="btn ghost" data-dx="on-tolobby">Lobby</button></div>':'<div class="cg-wait-box">Waiting for host to start a new match…</div>')
          :((dxHost||isSt||dxIsTvScreen())?'<button type="button" class="btn" data-dx="on-next-round">🐇 Next Round (New Storyteller) →</button>':'<div class="cg-wait-box">Waiting for Storyteller or Host to start the next round…</div>'))
        +'</div>');
      return;
    }
  }
}

// ---------- DIXIT EVENT HANDLERS (CLICKS & INPUTS) ----------
CHIF.input.onInput(["#dx-clue-inp", "#dx-code", "#dx-on-clue", "data-dx-pl"],e=>{
  const t=e.target;if(!t)return;
  if(t.id==="dx-code"){dxJoinCode=t.value.toUpperCase();return}
  if(t.id==="dx-clue-inp"||t.id==="dx-on-clue"){dxClueDraft=t.value;return}
  if(t.dataset&&t.dataset.dxPl!=null){dxPassNames[+t.dataset.dxPl]=t.value;return}
},true);

CHIF.input.onClick(["data-dx"],async e=>{
  const btn=e.target.closest("[data-dx]");
  if(!btn)return;
  const a=btn.dataset.dx;
  if((a==="rules-close"||a==="zoom-close"||a==="gal-close")&&btn.classList.contains("idg-modal")&&e.target!==btn)return;
  if(a==="zoom-close"&&btn.classList.contains("dx-zoom-modal")&&e.target!==btn)return;
  e.preventDefault();e.stopImmediatePropagation();
  dxErr="";
  try{
    if(a==="rules-open"){dxRulesOpen=true;window.CHIF_SFX?.play("modal");dxRender();return}
    if(a==="rules-close"){dxRulesOpen=false;dxRender();return}
    if(a==="gal-open"){dxGalleryOpen=true;window.CHIF_SFX?.play("modal");dxRender();return}
    if(a==="gal-close"){dxGalleryOpen=false;dxRender();return}
    if(a==="gal-tab"){dxGalleryTab=btn.dataset.v||"fun";window.CHIF_SFX?.play("soft");dxRender();return}
    if(a==="zoom"||a==="zoom-only"){
      const cid=+btn.dataset.v||1;
      const act=btn.dataset.act||"";
      const pv=btn.dataset.pv!=null?btn.dataset.pv:cid;
      dxZoom={cardId:cid,pickAct:act?(act==="off-sel-vote"||act==="on-sel-vote"?act:act):"",pickVal:pv,pickLbl:(act==="off-sel-vote"||act==="on-sel-vote")?"Select Card #"+(+pv+1):"Select This Card"};
      dxRender();return;
    }
    if(a==="zoom-close"){dxZoom=null;dxRender();return}
    if(a==="home"){
      if(dxRoom&&!(await CHIF.ui.confirm(dxHost?"Close this Dixit room for everyone?":"Leave this Dixit room?")))return;
      if(dxRoom){await dxOnLeave();return}
      dxStopAll();
      if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();else location.reload();
      return;
    }
    if(a==="back"){
      if(dxScreen==="start"){dxReturnBgHub();return}
      if(dxScreen==="off-setup"||dxScreen==="on-start"){dxScreen="start";dxRender();return}
      if(dxScreen==="on-create"||dxScreen==="on-join"){dxScreen="on-start";dxRender();return}
      if(dxScreen==="off-game"){
        if(dxOff&&dxOff.phase!=="over"&&!(await CHIF.ui.confirm("Leave this Dixit match and go back to setup?")))return;
        dxOff=null;dxScreen="off-setup";dxRender();return;
      }
      if(dxRoom){
        if(!(await CHIF.ui.confirm(dxHost?"Close this Dixit room for everyone?":"Leave this Dixit room?")))return;
        await dxOnLeave();return;
      }
      dxReturnBgHub();return;
    }
    if(a==="back-start"){dxOff=null;dxScreen="start";dxRender();return}
    if(a==="go-ai"){dxSetupMode="ai";dxScreen="off-setup";dxRender();return}
    if(a==="go-pass"){dxSetupMode="pass";dxScreen="off-setup";dxRender();return}
    if(a==="go-on"){dxScreen="on-start";dxRender();return}
    if(a==="set-target"){dxTargetScore=[18,30,40].includes(+btn.dataset.v)?+btn.dataset.v:30;dxRender();return}
    if(a==="set-deck"){dxDeckMode=dxEffectiveDeckMode(btn.dataset.v);window.CHIF_SFX?.play("soft");dxRender();return}
    if(a==="add-pl"){if(dxPassNames.length<8){dxPassNames.push("Player "+(dxPassNames.length+1));dxRender()}return}
    if(a==="del-pl"){const i=+btn.dataset.i;if(dxPassNames.length>3&&i>=0){dxPassNames.splice(i,1);dxRender()}return}
    if(a==="off-start"){dxStartOffline();return}

    // Offline game actions
    if(a==="off-open-clue"&&dxOff){dxOff.phase="clue";dxSelCard=0;dxClueDraft="";dxRender();return}
    if(a==="off-sel"){dxSelCard=+btn.dataset.v||0;dxZoom=null;window.CHIF_SFX?.play("soft");dxRender();return}
    if(a==="off-lock-clue"&&dxOff){
      const clue=(document.getElementById("dx-clue-inp")?.value||dxClueDraft||"").trim().slice(0,80);
      if(!clue){dxErr="Write a clue (a word, phrase, lyric, or mood) before locking!";dxRender();return}
      if(!dxSelCard){dxErr="Tap one of your 6 cards first.";dxRender();return}
      const st=dxOff.players[dxOff.stIdx];
      dxOff.clue=clue;dxOff.picks[st.id]=dxSelCard;
      dxOff.hands[st.id]=dxOff.hands[st.id].filter(x=>x!==dxSelCard);
      dxSelCard=0;dxClueDraft="";
      window.CHIF_SFX?.play("dxChime");
      if(dxOff.mode==="ai"){
        dxOff.players.forEach(p=>{
          if(p.id!==st.id&&p.isAi){
            const dc=dxAiPickBestCard(dxOff.hands[p.id],dxOff.clue,dxOff.picks[st.id]);
            dxOff.picks[p.id]=dc;dxOff.hands[p.id]=dxOff.hands[p.id].filter(x=>x!==dc);
          }
        });
        dxOffBuildGalleryAndVote();return;
      }
      const nextSub=dxOff.players.findIndex(p=>p.id!==st.id);
      dxOff.stepIdx=nextSub;dxOff.phase="shield-submit";dxRender();return;
    }
    if(a==="off-open-sub"&&dxOff){dxOff.phase="submit";dxSelCard=0;dxRender();return}
    if(a==="off-lock-sub"&&dxOff){
      if(!dxSelCard)return;
      const p=dxOff.players[dxOff.stepIdx];
      dxOff.picks[p.id]=dxSelCard;
      dxOff.hands[p.id]=dxOff.hands[p.id].filter(x=>x!==dxSelCard);
      dxSelCard=0;window.CHIF_SFX?.play("lockIn");
      if(dxOff.mode==="ai"){dxOffBuildGalleryAndVote();return}
      const nextSub=dxOff.players.findIndex(x=>!dxOff.picks[x.id]);
      if(nextSub>=0){dxOff.stepIdx=nextSub;dxOff.phase="shield-submit";dxRender();return}
      dxOffBuildGalleryAndVote();return;
    }
    if(a==="off-open-vote"&&dxOff){dxOff.phase="vote";dxVoteSlot=-1;dxRender();return}
    if(a==="off-sel-vote"){dxVoteSlot=+btn.dataset.v;dxZoom=null;window.CHIF_SFX?.play("soft");dxRender();return}
    if(a==="off-lock-vote"&&dxOff){
      if(dxVoteSlot<0)return;
      const p=dxOff.players[dxOff.stepIdx];
      dxOff.votes[p.id]=dxVoteSlot;dxVoteSlot=-1;
      window.CHIF_SFX?.play("lockIn");
      if(dxOff.mode==="ai"){dxOffRevealRound();return}
      const st=dxOff.players[dxOff.stIdx];
      const nextV=dxOff.players.findIndex(x=>x.id!==st.id&&dxOff.votes[x.id]==null);
      if(nextV>=0){dxOff.stepIdx=nextV;dxOff.phase="shield-vote";dxRender();return}
      dxOffRevealRound();return;
    }
    if(a==="off-next-round"&&dxOff){
      dxOff.round++;dxOff.stIdx=(dxOff.stIdx+1)%dxOff.players.length;
      dxOffStartRound();return;
    }

    // Online game actions
    if(a==="on-hostform"){H.resetInlineProfile();dxScreen="on-create";dxRender();return}
    if(a==="on-joinform"){H.resetInlineProfile();dxJoinCode="";dxScreen="on-join";dxRender();return}
    if(a==="on-make"){await dxOnCreate();return}
    if(a==="on-join"){await dxOnJoin();return}
    if(a==="on-leave"){await dxOnLeave();return}
    if(a==="tv-set"&&dxHost&&dxRoom){const v=String(btn.dataset.v||"");await update(dxR("meta"),{tvUid:v,tvFocus:dxMeta.tvFocus||"tv-only"});if(typeof catShowToast==="function")catShowToast(v?("📺 TV Screen: "+dxOnName(v)):"📺 TV Screen turned off");return}
    if(a==="tv-focus"&&(dxHost||dxIsTvScreen())&&dxRoom){await update(dxR("meta"),{tvFocus:btn.dataset.v==="both"?"both":"tv-only"});return}
    if(a==="on-set-target"){if(dxHost&&dxRoom)await update(dxR("meta"),{targetScore:[18,30,40].includes(+btn.dataset.v)?+btn.dataset.v:30});return}
    if(a==="on-set-deck"){if(dxHost&&dxRoom)await update(dxR("meta"),{deckMode:dxEffectiveDeckMode(btn.dataset.v)});return}
    if(a==="on-start"){await dxHostStartMatch();return}
    if(a==="on-next-round"){await dxHostNextRound();return}
    if(a==="on-tolobby"){if(dxHost&&dxRoom)await update(dxR("bgState"),{phase:"waiting"});return}
    if(a==="on-sel"){dxSelCard=+btn.dataset.v||0;dxZoom=null;window.CHIF_SFX?.play("soft");dxRender();return}
    if(a==="on-lock-clue"){
      const el=document.getElementById("dx-on-clue");
      await dxOnSubmitClue(dxSelCard,el?el.value:dxClueDraft);return;
    }
    if(a==="on-lock-sub"){await dxOnSubmitDecoy(dxSelCard);return}
    if(a==="on-sel-vote"){dxVoteSlot=+btn.dataset.v;dxZoom=null;window.CHIF_SFX?.play("soft");dxRender();return}
    if(a==="on-lock-vote"){await dxOnCastVote(dxVoteSlot);return}
  }catch(err){
    dxErr=err?.message||String(err);
    dxRender();
  }
},true);




  return {
    id: "dixit",
    kind: "dx",
    title: "Dixit",
    open: dxOpenGame,
    onSync: async (code, isHost) => { dxRoom = code; dxHost = isHost; return dxOnSync(code, isHost); },
    stopAll: dxStopAll,
    render: dxRender,
    getScreen: () => dxScreen,
    getRoom: () => dxRoom,
    isHost: () => dxHost,
    setError: (msg) => { dxErr = msg; dxRender(); },
    retrySync: () => { if(dxRoom && dxSyncErr){ dxSyncErr = false; dxOnSync(dxRoom, dxHost); return true; } return false; },
    cardSvg: dxCardSvg,
    startTournamentOffline: (ps) => { dxCfg.mode = "pass"; dxCfg.players = ps.slice(0, 8); dxStartOffline(); },
    extractTournamentResult: (ctx, h) => {
      if(dxRoom && dxOnState?.phase === "finished"){
        const sig = "dx:" + dxRoom + ":" + (dxOnState.round || 1);
        const sp = Object.keys(dxOnPlayers || {}).map(id => ({ name: dxOnPlayers[id]?.name || "Player", score: +(dxOnState.scores?.[id] || 0) })).sort((a, b) => b.score - a.score);
        return h.scoreRes(sig, sp);
      }
      if(dxOff?.phase === "finished"){
        const sig = "dxoff:" + (dxOff.round || 1);
        const sp = (dxOff.players || []).map(p => ({ name: p.name, score: +(dxOff.scores?.[p.id] || 0) })).sort((a, b) => b.score - a.score);
        return h.scoreRes(sig, sp);
      }
      return null;
    }
  };

}
