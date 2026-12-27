/* ============================================================================
   CHIFCHAF Lazy Game Module — spoon (Phase 14 · v243)
   Loaded on demand via CHIF.loader.load('spoon')
   ============================================================================ */
export function initGame(H){
  const CHIF = window.CHIF;
  const {
    db, ref, get, set, update, remove, onValue, BUILD,
    app, esc, BG_GAMES, BG_GAME_LIST, CG_RANKS, CHIF_AVATARS, CHIF_CHAT_ROOT, CHIF_HM_FA,
    CHIF_HM_FR, ChifChat, UNO_AV_COLORS, admGetVisibleSectionItems, admRenderHubButtonsHtml, admRenderModal, bgChessRankRows, bgClearAnim,
    bgEnsureRanksSync, bgEsc, bgGameMeta, bgMain, bgRankKey, bgRankRows, bgRecordWin, bgSaveLocalRanks,
    bgStopAi, cahStopAll, catApplyHomeUi, catShowToast, cgBuildDeck, cgCardRank, cgCardSuit, cgFlushFlights,
    cgHideRemoteDragDom, cgQueueFlight, cgStop, cgSyncRemoteDragDom, chEloTitle, chifAcctAddCoins, chifAcctPersist, chifActivePlayersMap,
    chifApplyGameModeClasses, chifAvatarDataUrl, chifAwardMatchCoins, chifCoinSvg, chifCountLabel, chifFailoverCancel, chifFailoverRun, chifGetEcon,
    chifGetPackCost, chifGmFabHtml, chifGmRenderMenuModal, chifIsFamilySafe, chifIsPermErr, chifIsTvDevice, chifLaunchGameKey, chifMergeLocalClaims,
    chifNormId, chifNovaHubHeroHtml, chifPreferTranslated, chifPushPresenceNow, chifQrLobbyCardHtml, chifRewardFromB20, chifRewardFromIndexedScores, chifRewardFromMafia,
    chifRewardFromScoreMap, chifRewardFromScores, chifSaveLocalAcct, chifSaveLocalClaims, chifSetGameOrient, chifShowFamilyBlockedToast, chifSmartDirectJoin, chifStatsTrackRoom,
    chifTr, chifUidJitterMs, clearSession, doStopAll, ek2TriggerFx, ekShuf, ekStopAll, ekUid,
    fsButtonsHtml, fsEnter, fsExit, getProfile, indStopAll, jhStopAll, profileFieldHtml, qgAwardLocalQuickGame,
    queueDraw, renderToApp, rkAutoRecordNamedWinner, rkOpenModal, rkRowsFor, saveSession, stopPresence, trackPresence,
    trFinishPillHtml, trSeatOppositeOrder, trTeamNumOf, trTeamPillHtml, tvGroupSeats, tvLiveToggleBtnHtml, tvLobbyControlsHtml, tvPartyApplyClasses,
    tvPartyClearClasses, tvPartyCtrlBarHtml, tvPartyLobbyCardHtml, tvPartyLobbyRowHtml, tvPartySlotCardHtml, tvPartyTopbarHtml, tvResolveSides, uiOpenHub,
    unoNextActiveIdx
  } = H;

// =========================================================================
// SPOON ROULETTE — OFFLINE WETHERSPOONS DRINKS ROULETTE (UK MENU)
// Tiers: "under6" (<= £6, default), "under10" (<= £10), "over10" (> £10)
// =========================================================================
const SR_KEY="chif_spoon_roulette_v1";
const SR_SQUAD=["Sohrab","Amelia","Ethan","Hannah","Soham","Harry","Mya","Alex","Owain"];
const SR_CATS=[
  {id:"pint",ico:"🍺",lbl:"Pints & Cider"},
  {id:"cocktail",ico:"🍹",lbl:"Cocktails & Spritz"},
  {id:"spirit",ico:"🥃",lbl:"Spirits & Mixers"},
  {id:"shot",ico:"💣",lbl:"Shots & Bombs"},
  {id:"wine",ico:"🍷",lbl:"Wine & Fizz"},
  {id:"soft",ico:"🥤",lbl:"Soft & 0%"}
];
const SR_MENU=[
  // --- PINTS & CIDER (<= £6) ---
  {name:"Ruddles Best",serve:"Pint · Draught Ale",abv:"3.7%",price:1.99,cat:"pint",ico:"🍺",note:"Classic Spoons cheap pint — smooth copper bitter."},
  {name:"Greene King IPA",serve:"Pint · Draught Ale",abv:"3.6%",price:2.19,cat:"pint",ico:"🍺",note:"Light, hoppy English session ale."},
  {name:"Sharp's Doom Bar",serve:"Pint · Amber Ale",abv:"4.0%",price:2.69,cat:"pint",ico:"🍺",note:"Cornish amber ale — roasted malt & balanced bitterness."},
  {name:"Worthington's Creamflow",serve:"Pint · Smooth Bitter",abv:"3.6%",price:2.89,cat:"pint",ico:"🍺",note:"Creamy-head classic pub bitter."},
  {name:"Bud Light",serve:"Pint · Draught Lager",abv:"3.5%",price:3.19,cat:"pint",ico:"🍺",note:"Crisp, super light easy-drinking lager."},
  {name:"Stowford Press Cider",serve:"Pint · Draught Cider",abv:"4.5%",price:3.29,cat:"pint",ico:"🍏",note:"Medium-dry Herefordshire apple cider."},
  {name:"Carling",serve:"Pint · Draught Lager",abv:"4.0%",price:3.49,cat:"pint",ico:"🍺",note:"Ice-cold British pub staple."},
  {name:"Carlsberg Danish Pilsner",serve:"Pint · Draught Lager",abv:"3.8%",price:3.49,cat:"pint",ico:"🍺",note:"Crisp pilsner with a clean hop finish."},
  {name:"Coors",serve:"Pint · Draught Lager",abv:"4.0%",price:3.69,cat:"pint",ico:"🍺",note:"Rocky Mountain cold-filtered lager."},
  {name:"Thatchers Gold",serve:"Pint · Draught Cider",abv:"4.8%",price:3.69,cat:"pint",ico:"🍏",note:"Medium-dry Somerset apple cider."},
  {name:"Strongbow Dark Fruit",serve:"Pint · Draught Cider",abv:"4.0%",price:3.89,cat:"pint",ico:"🫐",note:"Blackcurrant & blackberry cider — pure pres energy."},
  {name:"Guinness",serve:"Pint · Irish Dry Stout",abv:"4.1%",price:3.99,cat:"pint",ico:"🖤",note:"Split the G or take a forfeit."},
  {name:"Corona Extra",serve:"330ml Bottle + Lime",abv:"4.5%",price:4.15,cat:"pint",ico:"🍋",note:"Mexican lager served with a fresh lime wedge."},
  {name:"Stella Artois",serve:"Pint · Belgian Lager",abv:"4.6%",price:4.29,cat:"pint",ico:"🍺",note:"Crisp floral pilsner with a sharp finish."},
  {name:"Birra Poretti",serve:"Pint · Italian Lager",abv:"4.8%",price:4.39,cat:"pint",ico:"🍺",note:"Full-flavoured Italian draught lager."},
  {name:"Desperados",serve:"330ml Bottle",abv:"5.9%",price:4.45,cat:"pint",ico:"🌵",note:"Tequila-flavoured lager — sneaky strength."},
  {name:"San Miguel",serve:"Pint · Spanish Lager",abv:"5.0%",price:4.49,cat:"pint",ico:"🍺",note:"Golden Spanish pilsner with toasted cereal notes."},
  {name:"Bulmers Original",serve:"500ml Bottle + Ice",abv:"4.5%",price:4.49,cat:"pint",ico:"🍏",note:"Classic orchard apple cider over ice."},
  {name:"Aspall Cyder",serve:"500ml Bottle",abv:"5.5%",price:4.59,cat:"pint",ico:"🍏",note:"Crisp, dry Suffolk cyder."},
  {name:"Kopparberg Strawberry & Lime",serve:"500ml Bottle + Ice",abv:"4.0%",price:4.65,cat:"pint",ico:"🍓",note:"Sweet Swedish fruit cider — basically dangerous squash."},
  {name:"Kopparberg Mixed Fruit",serve:"500ml Bottle + Ice",abv:"4.0%",price:4.65,cat:"pint",ico:"🍒",note:"Blackcurrant & raspberry Swedish cider."},
  {name:"BrewDog Punk IPA",serve:"Pint · Craft IPA",abv:"5.4%",price:4.69,cat:"pint",ico:"🍺",note:"Tropical grapefruit & hoppy pine punch."},
  {name:"Adnams Ghost Ship",serve:"Pint · Pale Ale",abv:"4.5%",price:4.49,cat:"pint",ico:"👻",note:"Citrusy Suffolk pale ale."},
  {name:"Leffe Blonde",serve:"Pint · Abbey Beer",abv:"6.0%",price:5.49,cat:"pint",ico:"🍺",note:"Rich 6% Belgian blonde — hits fast."},

  // --- PINTS & CIDER (£6.01 - £10) ---
  {name:"2× Pint Round of Carling",serve:"2 Pints · Double Up",abv:"4.0%",price:6.98,cat:"pint",ico:"🍻",note:"Double-fisting Carling — two pints on deck."},
  {name:"2× Pint Round of Guinness",serve:"2 Pints · Double Stout",abv:"4.1%",price:7.98,cat:"pint",ico:"🖤",note:"Back-to-back Guinness pints. Split the G twice."},
  {name:"2× Pint Round of Stella",serve:"2 Pints · Double Lager",abv:"4.6%",price:8.58,cat:"pint",ico:"🍻",note:"Two crisp pints of Stella Artois."},
  {name:"BrewDog Elvis Juice (660ml) + Chaser",serve:"660ml Bottle + Half",abv:"6.5%",price:8.95,cat:"pint",ico:"🍊",note:"Big 660ml grapefruit IPA bottle."},
  {name:"2× Kopparberg Bottles",serve:"2 × 500ml Over Ice",abv:"4.0%",price:9.30,cat:"pint",ico:"🍓",note:"Two full bottles of Strawberry & Lime or Mixed Fruit."},

  // --- PINTS & CIDER (> £10) ---
  {name:"3-Pint Craft IPA Flight",serve:"Punk IPA + Ghost Ship + Leffe",abv:"5.3%",price:14.65,cat:"pint",ico:"🍻",note:"Three pints lined up — true Spoons boss fight."},
  {name:"4-Pint Draught Round",serve:"4 Pints of House Lager",abv:"4.0%",price:13.95,cat:"pint",ico:"🍻",note:"Four pints to the table — share or survive."},

  // --- COCKTAILS & SPRITZ (<= £6) ---
  {name:"Strawberry Daiquiri",serve:"Classic Cocktail Glass",abv:"10%",price:5.99,cat:"cocktail",ico:"🍓",note:"White rum, pressed lime, strawberry liqueur & purée."},
  {name:"Espresso Martini",serve:"Classic Cocktail Glass",abv:"14%",price:5.99,cat:"cocktail",ico:"☕",note:"British vodka, Arabica coffee & coffee liqueur — wake-up call!"},
  {name:"Tommy's Margarita",serve:"Classic Cocktail Glass",abv:"12%",price:5.99,cat:"cocktail",ico:"🍋",note:"Blanco tequila, pressed lime juice & agave syrup."},
  {name:"Amaretto Sour",serve:"Classic Cocktail Glass",abv:"15%",price:5.99,cat:"cocktail",ico:"🥃",note:"Sweet almond amaretto shaken with sharp lemon."},
  {name:"Mango Picante",serve:"Classic Cocktail Glass",abv:"13%",price:5.99,cat:"cocktail",ico:"🌶️",note:"Sweet mango with a spicy chilli kick."},
  {name:"Paloma",serve:"Classic Cocktail Glass",abv:"12%",price:5.99,cat:"cocktail",ico:"🍊",note:"Tequila & zesty pink grapefruit fizz."},
  {name:"Aperol Spritz",serve:"Spritz Glass",abv:"11%",price:5.99,cat:"cocktail",ico:"🧡",note:"Aperol, Prosecco & soda with a slice of orange."},
  {name:"Limoncello Spritz",serve:"Spritz Glass",abv:"11%",price:5.99,cat:"cocktail",ico:"🍋",note:"Limoncello Di Capri, Prosecco & soda."},
  {name:"Pimm's Sundowner Spritz",serve:"Spritz Glass",abv:"10%",price:5.99,cat:"cocktail",ico:"🍓",note:"Pimm's Sundowner, Prosecco & lemonade."},
  {name:"English Garden Spritz",serve:"Spritz Glass",abv:"10%",price:5.99,cat:"cocktail",ico:"🌿",note:"Crisp elderflower, gin & sparkling fizz."},
  {name:"Blue Lagoon (Glass)",serve:"Tall Glass",abv:"11%",price:5.49,cat:"cocktail",ico:"🧊",note:"Neon blue vodka, Blue Curaçao & lemonade."},

  // --- COCKTAILS & SPRITZ (£6.01 - £10) ---
  {name:"Blue Lagoon Pitcher",serve:"2-Serve Spoons Pitcher",abv:"10%",price:8.99,cat:"cocktail",ico:"🧊",note:"Iconic radioactive blue Spoons pitcher — vodka, Blue Curaçao & lemonade."},
  {name:"Sex on the Beach Pitcher",serve:"2-Serve Spoons Pitcher",abv:"10%",price:8.99,cat:"cocktail",ico:"🍑",note:"Vodka, Archers peach schnapps, orange & cranberry."},
  {name:"Woo Woo Pitcher",serve:"2-Serve Spoons Pitcher",abv:"10%",price:8.99,cat:"cocktail",ico:"🍒",note:"Vodka, Archers peach schnapps & cranberry juice."},
  {name:"Purple Rain Pitcher",serve:"2-Serve Spoons Pitcher",abv:"10%",price:8.99,cat:"cocktail",ico:"🍇",note:"Vodka, Blue Curaçao, lemonade & grenadine — Spoons legend."},
  {name:"Candy Rosá Pitcher",serve:"2-Serve Spoons Pitcher",abv:"10%",price:8.99,cat:"cocktail",ico:"🩷",note:"Gordon's Pink Gin, Smirnoff Raspberry & Monster Ultra Rosá."},
  {name:"Hawaiian Pipeline Punch Pitcher",serve:"2-Serve Spoons Pitcher",abv:"10%",price:9.49,cat:"cocktail",ico:"🌺",note:"Captain Morgan Tiki, rum & Monster Pipeline Punch."},
  {name:"Mango Monster Mash Pitcher",serve:"2-Serve Spoons Pitcher",abv:"10%",price:9.49,cat:"cocktail",ico:"🥭",note:"Spiced rum, mango vodka & Monster Mango Loco."},
  {name:"Porn Star Martini Pitcher",serve:"2-Serve Spoons Pitcher",abv:"11%",price:9.75,cat:"cocktail",ico:"✨",note:"Passionfruit vodka, vanilla & sparkling fizz."},
  {name:"Long Island Iced Tea Pitcher",serve:"2-Serve Spoons Pitcher",abv:"12%",price:9.75,cat:"cocktail",ico:"⚡",note:"Vodka, rum, gin, tequila, triple sec & Pepsi. Good luck."},
  {name:"Classic Pimm's",serve:"Tall Glass + Fruit",abv:"9%",price:6.99,cat:"cocktail",ico:"🍓",note:"50ml Pimm's No.1 with lemonade & fresh fruit."},
  {name:"Bloody Mary",serve:"Tall Spiced Glass",abv:"10%",price:8.45,cat:"cocktail",ico:"🍅",note:"Grey Goose vodka, tomato juice & your choice of spices."},
  {name:"Peach Blush Spritz",serve:"Large Spritz Glass",abv:"10%",price:7.99,cat:"cocktail",ico:"🍑",note:"Rosé wine, Archers peach schnapps & lemonade."},
  {name:"Hugo Spritz",serve:"Large Spritz Glass",abv:"11%",price:8.95,cat:"cocktail",ico:"🌿",note:"Tanqueray gin, Prosecco, elderflower, lime & mint."},
  {name:"Buck's Fizz",serve:"200ml Prosecco + OJ",abv:"10%",price:8.95,cat:"cocktail",ico:"🥂",note:"200ml Teresa Rizzi Prosecco with a dash of orange juice."},

  // --- COCKTAILS & SPRITZ (> £10) ---
  {name:"2× Pitchers: Blue Lagoon & Purple Rain",serve:"2 Full Spoons Pitchers",abv:"10%",price:15.95,cat:"cocktail",ico:"🏆",note:"The ultimate Wetherspoons 2-pitcher deal. Dual-wielding required."},
  {name:"2× Pitchers: Woo Woo & Sex on the Beach",serve:"2 Full Spoons Pitchers",abv:"10%",price:15.95,cat:"cocktail",ico:"🏆",note:"Classic fruity Spoons 2-pitcher combo."},
  {name:"2× Pitchers: Porn Star & Long Island",serve:"2 Full Spoons Pitchers",abv:"11.5%",price:16.95,cat:"cocktail",ico:"💀",note:"Heavy-hitter 2-pitcher combo — absolute chaos."},
  {name:"Aperol Spritz Grande",serve:"Double Aperol + 200ml Prosecco",abv:"11%",price:13.50,cat:"cocktail",ico:"🧡",note:"100ml Aperol, full 200ml Prosecco bottle & soda."},
  {name:"Mango & Passionfruit Spritz Grande",serve:"Vodka + 200ml Prosecco",abv:"11%",price:12.95,cat:"cocktail",ico:"🥭",note:"Smirnoff Mango & Passionfruit topped with 200ml Prosecco."},
  {name:"Kir Royal",serve:"200ml Prosecco + Chambord",abv:"12%",price:11.50,cat:"cocktail",ico:"👑",note:"200ml Prosecco with Chambord black raspberry liqueur."},
  {name:"Tanqueray Spritz Grande",serve:"Double Tanqueray Spritz",abv:"12%",price:10.45,cat:"cocktail",ico:"🍸",note:"50ml Tanqueray, apple juice, elderflower tonic & cucumber."},

  // --- SPIRITS & MIXERS (<= £6) ---
  {name:"Smirnoff Vodka & Pepsi Max",serve:"25ml Single + Mixer",abv:"37.5%",price:3.49,cat:"spirit",ico:"🥃",note:"Reliable house vodka & mixer."},
  {name:"Archers & Lemonade",serve:"25ml Single + Mixer",abv:"18%",price:3.59,cat:"spirit",ico:"🍑",note:"Sweet peach schnapps & R White's lemonade."},
  {name:"Gordon's Gin & Tonic",serve:"25ml Single + Mixer",abv:"37.5%",price:3.69,cat:"spirit",ico:"🍸",note:"Classic London Dry G&T with ice & lemon."},
  {name:"Captain Morgan Spiced & Coke",serve:"25ml Single + Mixer",abv:"35%",price:3.79,cat:"spirit",ico:"🏴‍☠️",note:"Vanilla spiced rum & cola."},
  {name:"Malibu & Pineapple",serve:"25ml Single + Mixer",abv:"21%",price:3.79,cat:"spirit",ico:"🥥",note:"Coconut rum & pineapple juice holiday vibes."},
  {name:"Bacardi Blanca & Diet Pepsi",serve:"25ml Single + Mixer",abv:"37.5%",price:3.79,cat:"spirit",ico:"🥃",note:"Crisp white rum & cola with lime."},
  {name:"Gordon's Pink Gin & Lemonade",serve:"25ml Single + Mixer",abv:"37.5%",price:3.89,cat:"spirit",ico:"🩷",note:"Berry pink gin & cold lemonade."},
  {name:"Southern Comfort & Lemonade",serve:"25ml Single + Mixer",abv:"35%",price:3.89,cat:"spirit",ico:"🥃",note:"Spiced fruit whiskey liqueur & lemonade."},
  {name:"Disaronno & Pepsi Max",serve:"25ml Single + Mixer",abv:"28%",price:3.99,cat:"spirit",ico:"🍒",note:"Tastes like Dr Pepper with a kick."},
  {name:"Jack Daniel's & Coke",serve:"25ml Single + Mixer",abv:"40%",price:4.15,cat:"spirit",ico:"🎸",note:"Tennessee whiskey & cola on the rocks."},
  {name:"Au Vodka Blue Raspberry & Lemonade",serve:"25ml Single + Mixer",abv:"35.2%",price:4.35,cat:"spirit",ico:"💙",note:"Sweet electric-blue flavoured vodka."},
  {name:"Double Smirnoff Vodka & Mixer",serve:"50ml Double + Mixer",abv:"37.5%",price:4.99,cat:"spirit",ico:"🥃",note:"Spoons double-up value — straight to business."},
  {name:"Double Captain Morgan Spiced & Coke",serve:"50ml Double + Mixer",abv:"35%",price:5.29,cat:"spirit",ico:"🏴‍☠️",note:"50ml spiced rum & cola."},
  {name:"Double Gordon's Pink Gin & Lemonade",serve:"50ml Double + Mixer",abv:"37.5%",price:5.49,cat:"spirit",ico:"🩷",note:"50ml pink gin & lemonade."},
  {name:"Double Disaronno & Coke",serve:"50ml Double + Mixer",abv:"28%",price:5.49,cat:"spirit",ico:"🍒",note:"Double almond-cherry sweetness."},
  {name:"Double Jack Daniel's & Coke",serve:"50ml Double + Mixer",abv:"40%",price:5.79,cat:"spirit",ico:"🎸",note:"Proper double JD & Coke under £6."},

  // --- SPIRITS & MIXERS (£6.01 - £10) ---
  {name:"Double Kraken Rum & Ginger Beer",serve:"50ml Double + Can",abv:"40%",price:6.85,cat:"spirit",ico:"🐙",note:"Dark spiced Kraken with fiery Old Jamaica ginger beer."},
  {name:"Double Au Vodka & Monster",serve:"50ml Double + 500ml Can",abv:"35.2%",price:6.99,cat:"spirit",ico:"⚡",note:"Black Grape or Blue Raspberry Au + full Monster can."},
  {name:"Double Tanqueray & Elderflower Tonic",serve:"50ml Double + Mixer",abv:"43.1%",price:7.15,cat:"spirit",ico:"🍸",note:"Crisp premium gin with botanical tonic."},
  {name:"Double Hendrick's Gin & Tonic",serve:"50ml Double + Cucumber",abv:"41.4%",price:7.95,cat:"spirit",ico:"🥒",note:"Rose & cucumber Scottish gin."},
  {name:"Double Grey Goose & Energy",serve:"50ml Double + Mixer",abv:"40%",price:8.45,cat:"spirit",ico:"🦢",note:"Top-shelf French vodka double."},
  {name:"Double Glenmorangie Single Malt",serve:"50ml Neat / Ice",abv:"40%",price:9.20,cat:"spirit",ico:"🥃",note:"Smooth Highland single malt Scotch."},
  {name:"Double Laphroaig 10-yr Scotch",serve:"50ml Neat / Ice",abv:"40%",price:9.60,cat:"spirit",ico:"🔥",note:"Intensely peaty Islay malt — smoky dare!"},

  // --- SPIRITS & MIXERS (> £10) ---
  {name:"Double Grey Goose + Jägerbomb Chaser",serve:"50ml Double + Bomb",abv:"40%",price:11.95,cat:"spirit",ico:"💀",note:"Top-shelf double paired with an instant Jägerbomb."},
  {name:"2× Double Au Vodka & Mixer Round",serve:"2 × 50ml Doubles",abv:"35.2%",price:12.95,cat:"spirit",ico:"💙",note:"Two colourful Au Vodka doubles for the table."},
  {name:"Double Laphroaig + Pint of Guinness",serve:"50ml Peated Malt + Pint",abv:"40%",price:13.50,cat:"spirit",ico:"🔥",note:"Heavyweight Scotch & stout boilermaker."},

  // --- SHOTS & BOMBS (<= £6) ---
  {name:"Corky's Sour Mango / Passionfruit",serve:"25ml Shot",abv:"15%",price:2.29,cat:"shot",ico:"🥭",note:"Easy sweet starter shot."},
  {name:"Sourz Apple Shot",serve:"25ml Shot",abv:"15%",price:2.49,cat:"shot",ico:"🍏",note:"Neon green zingy apple shot."},
  {name:"Sourz Cherry Shot",serve:"25ml Shot",abv:"15%",price:2.49,cat:"shot",ico:"🍒",note:"Sweet-sour cherry shot."},
  {name:"Tequila Rose Shot",serve:"25ml Cream Shot",abv:"15%",price:2.99,cat:"shot",ico:"🍓",note:"Strawberry cream tequila — crowd favourite."},
  {name:"Sambuca Shot",serve:"25ml Shot",abv:"38%",price:2.99,cat:"shot",ico:"🔥",note:"Classic aniseed rocket fuel."},
  {name:"Black Sambuca Shot",serve:"25ml Shot",abv:"38%",price:3.15,cat:"shot",ico:"🖤",note:"Dark liquorice Sambuca — brace yourself."},
  {name:"Jose Cuervo Gold Tequila",serve:"25ml + Salt & Lime",abv:"38%",price:3.15,cat:"shot",ico:"🍋",note:"Lick, slam, bite the lime."},
  {name:"Fireball Cinnamon Shot",serve:"25ml Shot",abv:"33%",price:3.15,cat:"shot",ico:"🐉",note:"Fiery cinnamon whisky shot."},
  {name:"Baby Guinness",serve:"Tia Maria + Baileys",abv:"19%",price:3.29,cat:"shot",ico:"🖤",note:"Layered coffee liqueur & creamy Baileys topper."},
  {name:"Jägerbomb",serve:"Jägermeister + Energy",abv:"35%",price:3.49,cat:"shot",ico:"💣",note:"Drop the shot and down it — Wetherspoons essential."},
  {name:"Skittle Bomb",serve:"Cointreau + Energy",abv:"40%",price:3.49,cat:"shot",ico:"🌈",note:"Tastes weirdly just like Skittles."},
  {name:"Glitterberry Bomb",serve:"Glitterberry + Energy",abv:"20%",price:3.49,cat:"shot",ico:"✨",note:"Fruity berry bomb with energy kick."},
  {name:"2× Jägerbombs",serve:"Double Bomb Round",abv:"35%",price:5.99,cat:"shot",ico:"💣",note:"Two Jägerbombs back-to-back under £6!"},

  // --- SHOTS & BOMBS (£6.01 - £10) ---
  {name:"3× Tequila Rose Shots",serve:"3 × 25ml Flight",abv:"15%",price:7.99,cat:"shot",ico:"🍓",note:"Three strawberry cream shots — solo or share!"},
  {name:"3× Sambuca Shots",serve:"3 × 25ml Flight",abv:"38%",price:7.99,cat:"shot",ico:"🔥",note:"Three Sambucas. Someone's pulling a face."},
  {name:"4× Sourz Shots (Mixed)",serve:"4 × 25ml Flight",abv:"15%",price:7.99,cat:"shot",ico:"🍏",note:"Apple & Cherry rainbow shot rack."},
  {name:"3× Jägerbombs Deal",serve:"3 Bombs",abv:"35%",price:8.49,cat:"shot",ico:"💣",note:"Classic Spoons 3-bomb deal!"},
  {name:"3× Skittle Bombs Deal",serve:"3 Bombs",abv:"40%",price:8.49,cat:"shot",ico:"🌈",note:"Three Cointreau energy bombs."},
  {name:"3× Baby Guinness Shots",serve:"3 Layered Shots",abv:"19%",price:8.49,cat:"shot",ico:"🖤",note:"Three velvety Baby Guinness shots."},

  // --- SHOTS & BOMBS (> £10) ---
  {name:"4× Jägerbombs Tray",serve:"4 Bombs",abv:"35%",price:10.95,cat:"shot",ico:"💣",note:"Four bombs to the table — no backing out."},
  {name:"6× Mixed Shots Flight",serve:"Tequila, Sambuca & Sourz",abv:"28%",price:14.50,cat:"shot",ico:"🚨",note:"Six-shot roulette tray for maximum chaos."},
  {name:"6× Bombs Tray",serve:"3 Jäger + 3 Skittle Bombs",abv:"37%",price:15.95,cat:"shot",ico:"💥",note:"Six bombs lined up. Pure pregame mayhem."},

  // --- WINE & FIZZ (<= £6) ---
  {name:"Coldwater Creek Pinot Grigio (175ml)",serve:"175ml White Wine",abv:"12%",price:3.79,cat:"wine",ico:"🍷",note:"Crisp, fresh house white wine."},
  {name:"Coldwater Creek Chardonnay (175ml)",serve:"175ml White Wine",abv:"12.5%",price:3.79,cat:"wine",ico:"🍷",note:"Smooth, juicy house Chardonnay."},
  {name:"Coldwater Creek Merlot (175ml)",serve:"175ml Red Wine",abv:"13%",price:3.79,cat:"wine",ico:"🍷",note:"Soft plum & berry house red."},
  {name:"Coldwater Creek Rosé (175ml)",serve:"175ml White Zinfandel",abv:"11.5%",price:3.89,cat:"wine",ico:"🌸",note:"Light, fruity sweet rosé."},
  {name:"Coldwater Creek Pinot Grigio (250ml)",serve:"Large 250ml Glass",abv:"12%",price:4.99,cat:"wine",ico:"🍷",note:"Big 250ml pour of house white."},
  {name:"Coldwater Creek Rosé (250ml)",serve:"Large 250ml Glass",abv:"11.5%",price:4.99,cat:"wine",ico:"🌸",note:"Big 250ml pour of fruity rosé."},
  {name:"Bolla Pinot Grigio Blush (175ml)",serve:"175ml Italian Rosé",abv:"11%",price:5.19,cat:"wine",ico:"🌸",note:"Floral strawberry & citrus Italian blush."},
  {name:"Villa Maria Sauvignon Blanc (175ml)",serve:"175ml NZ White",abv:"12.5%",price:5.49,cat:"wine",ico:"🥂",note:"Zingy Marlborough passionfruit & lime."},
  {name:"Trivento Reserve Malbec (175ml)",serve:"175ml Argentine Red",abv:"13.5%",price:5.49,cat:"wine",ico:"🍷",note:"Bold Mendoza Malbec — plum & vanilla."},
  {name:"Teresa Rizzi Prosecco (200ml)",serve:"200ml Mini Bottle",abv:"11%",price:5.79,cat:"wine",ico:"🍾",note:"Personal mini-bottle of Italian Prosecco!"},

  // --- WINE & FIZZ (£6.01 - £10) ---
  {name:"Teresa Rizzi Sparkling Rosé (200ml)",serve:"200ml Mini Bottle",abv:"11.5%",price:6.49,cat:"wine",ico:"🍾",note:"Personal mini-bottle of pink Italian fizz."},
  {name:"Villa Maria Sauvignon Blanc (250ml)",serve:"Large 250ml Glass",abv:"12.5%",price:7.45,cat:"wine",ico:"🥂",note:"Large glass of vibrant NZ Sauvignon Blanc."},
  {name:"Trivento Reserve Malbec (250ml)",serve:"Large 250ml Glass",abv:"13.5%",price:7.45,cat:"wine",ico:"🍷",note:"Large glass of rich Argentine Malbec."},
  {name:"Grant Burge Barossa Ink Shiraz (250ml)",serve:"Large 250ml Glass",abv:"14.5%",price:7.65,cat:"wine",ico:"🍷",note:"Heavyweight 14.5% Australian Shiraz."},
  {name:"The Pale Rosé (250ml)",serve:"Large 250ml Provence",abv:"12.5%",price:8.45,cat:"wine",ico:"🌸",note:"Posh Provence rosé in a Spoons."},

  // --- WINE & FIZZ (> £10) ---
  {name:"Bottle of Coldwater Creek Pinot Grigio",serve:"Full 750ml Bottle",abv:"12%",price:13.49,cat:"wine",ico:"🍾",note:"Full bottle of house white to the table."},
  {name:"Bottle of Coldwater Creek Rosé",serve:"Full 750ml Bottle",abv:"11.5%",price:13.49,cat:"wine",ico:"🍾",note:"Full bottle of sweet house rosé."},
  {name:"Bottle of Teresa Rizzi Prosecco DOC",serve:"Full 750ml Bottle",abv:"11%",price:15.95,cat:"wine",ico:"🍾",note:"Pop a full bottle of Spoons Prosecco!"},
  {name:"Bottle of Villa Maria Sauvignon Blanc",serve:"Full 750ml Bottle",abv:"12.5%",price:19.95,cat:"wine",ico:"🍾",note:"Full bottle of NZ Sauvignon Blanc — fancy night."},
  {name:"Bottle of Trivento Reserve Malbec",serve:"Full 750ml Bottle",abv:"13.5%",price:19.95,cat:"wine",ico:"🍾",note:"Full bottle of rich Argentine Malbec."},
  {name:"Bottle of Broadwood's Folly",serve:"750ml English Sparkling",abv:"12%",price:26.95,cat:"wine",ico:"👑",note:"The fanciest fizz on the Spoons wine list!"},

  // --- SOFT & 0% (Optional toggle, <= £6) ---
  {name:"Lavazza Coffee / Tea (Free Refills!)",serve:"Mug · Unlimited Refills",abv:"0%",price:1.89,cat:"soft",ico:"☕",note:"Legendary Spoons £1.89 unlimited refill machine."},
  {name:"Pepsi Max (Pint)",serve:"Pint · Draught Soft",abv:"0%",price:2.49,cat:"soft",ico:"🥤",note:"Ice-cold pint of Pepsi Max."},
  {name:"Pepsi Max Cherry (Pint)",serve:"Pint · Draught Soft",abv:"0%",price:2.49,cat:"soft",ico:"🍒",note:"Cherry Pepsi Max pint over ice."},
  {name:"R White's Lemonade (Pint)",serve:"Pint · Draught Soft",abv:"0%",price:2.49,cat:"soft",ico:"🍋",note:"Crisp fizzy pub lemonade."},
  {name:"Raspberry Refresher Mocktail",serve:"Tall Glass · Mocktail",abv:"0%",price:2.85,cat:"soft",ico:"🍓",note:"Raspberry lemonade, orange & lime juice."},
  {name:"Monster Mango Loco",serve:"500ml Can",abv:"0%",price:2.99,cat:"soft",ico:"🥭",note:"Full 500ml energy boost — no sleep tonight."},
  {name:"Monster Pipeline Punch",serve:"500ml Can",abv:"0%",price:2.99,cat:"soft",ico:"🌺",note:"Passionfruit, orange & guava energy can."},
  {name:"Stella Artois Alcohol Free",serve:"330ml Bottle",abv:"0.0%",price:3.19,cat:"soft",ico:"🍺",note:"Crisp 0.0% lager."},
  {name:"Guinness 0.0",serve:"Draught / Can",abv:"0.0%",price:3.49,cat:"soft",ico:"🖤",note:"All the stout vibes, zero alcohol."},
  {name:"Kopparberg Strawberry & Lime 0.0%",serve:"500ml Bottle + Ice",abv:"0.0%",price:3.65,cat:"soft",ico:"🍓",note:"Sweet fruit cider, 0.0% ABV."}
];

const SR_BANTER=[
  "Order it on the Spoons app right now — no swapsies!",
  "Straight to the table. Carpenter's carpet approves.",
  "No complaining — the wheel has spoken.",
  "Go get it before the bar queue doubles.",
  "Spoons Roulette never misses. Cheers!",
  "Bonus rule: next person to complain buys a side of chips.",
  "Take a sip the second it hits the sticky table.",
  "If your Spoons is out of stock, hit Respin!"
];

const SR_WHEEL_COLORS=[
  "#b81d38","#1f2a5c","#166647","#b57814",
  "#8e1b4d","#263570","#1e544c","#9c4218",
  "#c92a2a","#2e2063","#176e53","#ad6b12"
];

let srScreen="",srErr="",srMenuOpen=false,srSpinning=false,srAutoAll=false;
let srAngle=0,srLastWedge=-1,srRaf=null;
let srWheelItems=[];
let srTurnIdx=0,srResults={},srLastResult=null,srLastBanter="";
let srCfg=(()=>{
  try{
    const raw=JSON.parse(localStorage.getItem(SR_KEY)||"null");
    if(raw&&typeof raw==="object"){
      const tier=["under6","under10","over10"].includes(raw.tier)?raw.tier:"under6";
      const cats=Array.isArray(raw.cats)&&raw.cats.length?raw.cats:["pint","cocktail","spirit","shot","wine"];
      const players=Array.isArray(raw.players)&&raw.players.length?raw.players.slice(0,16):["","",""];
      return {tier,cats,players,noDup:raw.noDup!==false};
    }
  }catch(_){}
  return {tier:"under6",cats:["pint","cocktail","spirit","shot","wine"],players:["","",""],noDup:true};
})();

function srSaveCfg(){try{localStorage.setItem(SR_KEY,JSON.stringify(srCfg))}catch(_){}}
function srTierMeta(t){
  if(t==="under6")return {lbl:"Up to £6",short:"≤ £6",sub:"Strictly £6 & under"};
  if(t==="under10")return {lbl:"Up to £10",short:"≤ £10",sub:"Incl. pitchers & doubles"};
  return {lbl:"Over £10",short:"£10+",sub:"Bottles, 2-pitchers & trays"};
}
function srPool(tier=srCfg.tier,cats=srCfg.cats){
  return SR_MENU.filter(d=>{
    if(!cats.includes(d.cat))return false;
    if(tier==="under6")return d.price<=6.00;
    if(tier==="under10")return d.price<=10.00;
    return d.price>10.00;
  });
}
function srActivePlayers(){
  return srCfg.players.map((p,i)=>(p||"").trim()||("Player "+(i+1))).filter((_,i)=>i<srCfg.players.length);
}
function srBuildWheelItems(){
  const pool=srPool();
  if(!pool.length)return [];
  const shuf=[...pool].sort(()=>Math.random()-.5);
  const out=[];
  for(let i=0;i<12;i++)out.push(shuf[i%shuf.length]);
  return out;
}
function srOpen(){
  srErr="";srMenuOpen=false;srSpinning=false;srAutoAll=false;
  if(srRaf){cancelAnimationFrame(srRaf);srRaf=null}
  if(!srCfg.players[0]&&H.savedProfile?.name)srCfg.players[0]=H.savedProfile.name;
  srScreen="setup";
  srRender();
}
function srExit(){
  srAutoAll=false;srSpinning=false;srMenuOpen=false;
  if(srRaf){cancelAnimationFrame(srRaf);srRaf=null}
  srScreen="";
  if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();
  else CHIF.nav.goHome();
}
function srStartWheel(){
  const names=srCfg.players.map(p=>(p||"").trim()).filter(Boolean);
  if(!names.length){srErr="Add at least 1 player name (or tap Load The Squad)!";srRender();return}
  const pool=srPool();
  if(!pool.length){srErr="No drinks match that budget + category combo. Enable another category (e.g. Cocktails, Pints, or Wine)!";srRender();return}
  srCfg.players=names;srSaveCfg();
  srErr="";srTurnIdx=0;srResults={};srLastResult=null;srLastBanter="";
  srSpinning=false;srAutoAll=false;srAngle=0;srLastWedge=-1;
  srWheelItems=srBuildWheelItems();
  srScreen="play";
  srRender();
}

function srWheelSvgHtml(items){
  const n=12,cx=150,cy=150,r=148;
  let paths="",labels="",pegs="";
  for(let i=0;i<n;i++){
    const a0=(i*360/n-90)*Math.PI/180,a1=((i+1)*360/n-90)*Math.PI/180;
    const x0=cx+r*Math.cos(a0),y0=cy+r*Math.sin(a0);
    const x1=cx+r*Math.cos(a1),y1=cy+r*Math.sin(a1);
    const col=SR_WHEEL_COLORS[i%SR_WHEEL_COLORS.length];
    paths+=`<path d="M${cx},${cy} L${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 0,1 ${x1.toFixed(1)},${y1.toFixed(1)} Z" fill="${col}" stroke="#ffd54a66" stroke-width="1.4"/>`;
    const midDeg=i*360/n+360/(2*n)-90;
    const midRad=midDeg*Math.PI/180;
    const item=items[i]||{ico:"🍺",name:"Spoons"};
    const shortName=item.name.replace(/Coldwater Creek |Teresa Rizzi |Double |Bottle of |Pitcher/g,"").trim().slice(0,11);
    const tx=cx+112*Math.cos(midRad),ty=cy+112*Math.sin(midRad);
    const lx=cx+76*Math.cos(midRad),ly=cy+76*Math.sin(midRad);
    labels+=`<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="18" transform="rotate(${(midDeg+90).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)})">${item.ico}</text>`;
    labels+=`<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="7.2" font-weight="900" fill="#fff7dc" transform="rotate(${(midDeg+90).toFixed(1)} ${lx.toFixed(1)} ${ly.toFixed(1)})">${esc(shortName)}</text>`;
    const px=cx+140*Math.cos(a0),py=cy+140*Math.sin(a0);
    pegs+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="3.2" fill="#ffe98a" stroke="#5c320d" stroke-width="1"/>`;
  }
  return `<svg viewBox="0 0 300 300" aria-hidden="true">${paths}${labels}${pegs}</svg>`;
}

function srPickDrinkFor(playerIdx){
  const pool=srPool();
  if(!pool.length)return null;
  let avail=pool;
  if(srCfg.noDup){
    const used=new Set(Object.entries(srResults).filter(([k])=>Number(k)!==playerIdx).map(([,v])=>v.name));
    const fresh=pool.filter(d=>!used.has(d.name));
    if(fresh.length)avail=fresh;
  }
  return avail[Math.floor(Math.random()*avail.length)];
}

function srDoSpin(playerIdx,chainAll=false){
  if(srSpinning)return;
  const pool=srPool();
  if(!pool.length){srErr="No drinks in this tier + category combo.";srRender();return}
  srTurnIdx=playerIdx;
  const chosen=srPickDrinkFor(playerIdx);
  if(!chosen)return;
  // Refresh 12 wheel wedges & place chosen drink at a random wedge so the wheel ALWAYS lands accurately on it!
  const targetWedge=Math.floor(Math.random()*12);
  const shuf=[...pool.filter(d=>d.name!==chosen.name)].sort(()=>Math.random()-.5);
  srWheelItems=[];
  for(let i=0;i<12;i++){
    if(i===targetWedge)srWheelItems.push(chosen);
    else srWheelItems.push(shuf[i%Math.max(1,shuf.length)]||chosen);
  }
  srSpinning=true;srAutoAll=chainAll;srErr="";
  srRender();

  const rotEl=app.querySelector("#sr-wheel-rot");
  const ptrEl=app.querySelector("#sr-pointer");
  if(!rotEl){srSpinning=false;return}

  const segDeg=360/12;
  // Wedge i sits from i*30 to (i+1)*30 clockwise from top; center is (i+0.5)*30.
  // To bring wedge center to top (0 deg), rotation mod 360 must equal (360 - (targetWedge + 0.5)*30)
  const jitter=(Math.random()-0.5)*segDeg*0.58;
  const desiredMod=(360-(targetWedge+0.5)*segDeg+jitter+360)%360;
  const startAngle=srAngle;
  const currentMod=((startAngle%360)+360)%360;
  const deltaToTarget=(desiredMod-currentMod+360)%360;
  const extraTurns=(chainAll?4:6)*360;
  const totalDelta=extraTurns+deltaToTarget;
  const duration=chainAll?2150:3250;
  const t0=performance.now();
  srLastWedge=Math.floor((((360-(startAngle%360))+360)%360)/segDeg)%12;

  function step(now){
    const elapsed=now-t0;
    const p=Math.min(1,elapsed/duration);
    // Smooth quintic ease-out
    const ease=1-Math.pow(1-p,4.4);
    const cur=startAngle+totalDelta*ease;
    srAngle=cur;
    rotEl.style.transform=`rotate(${cur.toFixed(2)}deg)`;
    const wIdx=Math.floor((((360-((cur%360)+360)%360)+360)%360)/segDeg)%12;
    if(wIdx!==srLastWedge){
      srLastWedge=wIdx;
      if(window.CHIF_SFX)window.CHIF_SFX.play("diceTick");
      if(ptrEl){
        ptrEl.classList.add("tick");
        setTimeout(()=>{if(ptrEl)ptrEl.classList.remove("tick")},65);
      }
    }
    if(p<1){
      srRaf=requestAnimationFrame(step);
    }else{
      srRaf=null;
      srSpinning=false;
      srResults[playerIdx]=chosen;
      srLastResult={playerIdx,playerName:srCfg.players[playerIdx],drink:chosen};
      srLastBanter=SR_BANTER[Math.floor(Math.random()*SR_BANTER.length)];
      if(window.CHIF_SFX){
        window.CHIF_SFX.play("chip");
        window.CHIF_SFX.play(chosen.price>10?"alarm":"reveal");
      }
      srRender();
      if(srAutoAll){
        const nextIdx=srCfg.players.findIndex((_,i)=>!srResults[i]);
        if(nextIdx!==-1){
          setTimeout(()=>{
            if(srScreen==="play"&&srAutoAll&&!srSpinning)srDoSpin(nextIdx,true);
          },950);
        }else{
          srAutoAll=false;
          if(window.CHIF_SFX)window.CHIF_SFX.play("win");
          srRender();
        }
      }
    }
  }
  srRaf=requestAnimationFrame(step);
}

function srMenuModalHtml(){
  const pool=srPool();
  const tm=srTierMeta(srCfg.tier);
  let body="";
  SR_CATS.forEach(c=>{
    const list=pool.filter(d=>d.cat===c.id);
    if(!list.length)return;
    body+=`<div style="margin:10px 0 4px;font-size:12px;font-weight:900;letter-spacing:1.2px;color:#ffe36a;text-transform:uppercase">${c.ico} ${c.lbl} (${list.length})</div>`;
    body+=list.map(d=>`<div class="sr-menu-row"><span style="font-size:20px;flex:none">${d.ico}</span><div style="min-width:0;flex:1"><b>${esc(d.name)}</b><small>${esc(d.serve)} · ${esc(d.abv)} ABV</small></div><span class="sr-menu-p">~£${d.price.toFixed(2)}</span></div>`).join("");
  });
  return '<div class="idg-modal" data-sr="close-menu"><div class="idg-modal-box" onclick="event.stopPropagation()">'
    +'<div class="row" style="margin:0 0 8px"><h2 style="font-size:21px">📋 Wetherspoons Menu</h2><span style="flex:1"></span><button type="button" class="ib" data-sr="close-menu" aria-label="Close">✕</button></div>'
    +'<p class="idg-small" style="margin:0 0 8px">Active tier: <strong style="color:#ffe36a">'+esc(tm.lbl)+'</strong> ('+pool.length+' drinks). Guide prices reflect typical UK Wetherspoons pubs and vary slightly by venue.</p>'
    +(body||'<p class="dim">No drinks match your current filters.</p>')
    +'<button type="button" class="btn" style="margin-top:12px" data-sr="close-menu">Done</button>'
    +'</div></div>';
}

function srRender(){
  if(!srScreen)return;
  const tm=srTierMeta(srCfg.tier);
  const pool=srPool();
  const artThumb=window.CHIF_ART&&window.CHIF_ART.isReady("spoon")
    ?('<div class="sr-hero-thumb">'+window.CHIF_ART.imgHtml("spoon","","Spoon Roulette")+'</div>')
    :'<div class="sr-hero-thumb" style="display:grid;place-items:center;font-size:36px">🍺</div>';

  if(srScreen==="setup"){
    const rows=srCfg.players.map((p,i)=>
      `<div class="row"><input data-sr-p="${i}" value="${esc(p)}" maxlength="20" placeholder="Player ${i+1}"><button type="button" class="ib" data-sr="del-p" data-v="${i}" ${srCfg.players.length<=1?"disabled":""}>✕</button></div>`
    ).join("");
    const tiers=[
      {id:"under6",lbl:"Up to £6",sub:"Strictly ≤ £6",cls:""},
      {id:"under10",lbl:"Up to £10",sub:"Pitchers & doubles",cls:""},
      {id:"over10",lbl:"Over £10",sub:"Bottles & trays",cls:"over"}
    ].map(t=>`<button type="button" class="sr-tier-btn ${t.cls} ${srCfg.tier===t.id?"on":""}" data-sr="tier" data-v="${t.id}"><b>${t.lbl}</b><small>${t.sub}</small></button>`).join("");
    const catChips=SR_CATS.map(c=>`<button type="button" class="sr-cat-chip ${srCfg.cats.includes(c.id)?"on":""}" data-sr="cat" data-v="${c.id}">${c.ico} ${c.lbl}</button>`).join("");

    renderToApp("sr:setup",
      '<div class="row b-page-head"><button type="button" class="ib" data-sr="exit" aria-label="Back">‹</button><h2>🍺 Spoon Roulette</h2><span style="flex:1"></span><button type="button" class="chip" data-sr="exit">⌂ Main menu</button></div>'
      +'<main class="b-flow">'
      +'<div class="sr-hero-banner">'+artThumb+'<div class="sr-hero-copy"><small>OFFLINE · WETHERSPOONS MENU</small><b>Spin Your Spoons Round</b><p>Pick your budget cap, add the group, and let the pub roulette wheel decide every drink.</p></div></div>'
      +(srErr?'<div class="idg-error">'+esc(srErr)+'</div>':'')
      +'<div class="sec"><h3><span>💷 Drink Budget Limit</span><span style="color:#ffe36a">'+esc(tm.short)+'</span></h3>'
      +'<div class="sr-tier-grid">'+tiers+'</div>'
      +'<div class="sr-pool-note"><span>Active wheel pool: <strong>'+pool.length+' Spoons drinks</strong></span><a data-a="noop" data-sr="open-menu" style="color:#ffe36a;font-weight:850;cursor:pointer">Browse menu →</a></div>'
      +'</div>'
      +'<div class="sec"><h3><span>🍻 Drink Categories</span><span style="font-size:12px">Tap to filter</span></h3>'
      +'<div class="sr-cat-chips">'+catChips+'</div>'
      +'</div>'
      +'<div class="sec"><h3><span>👥 Players ('+srCfg.players.length+')</span><span style="display:flex;gap:6px"><button type="button" class="chip" style="padding:4px 10px;font-size:12px" data-sr="squad">👥 Load The Squad</button><button type="button" class="chip" style="padding:4px 10px;font-size:12px" data-sr="clear-p">Clear</button></span></h3>'
      +rows
      +(srCfg.players.length<16?'<button type="button" class="btn ghost" style="margin:8px 0 0;min-height:46px;padding:10px;font-size:15px" data-sr="add-p">+ Add Player</button>':'')
      +'<label class="b-person" style="margin-top:10px;cursor:pointer"><input type="checkbox" data-sr="nodup" '+(srCfg.noDup?"checked":"")+'><span>No duplicate drinks in the same round</span></label>'
      +'</div>'
      +'<button type="button" class="btn" data-sr="start" '+(pool.length?"":"disabled")+'>🎰 Open Roulette Wheel</button>'
      +'<button type="button" class="btn ghost" data-sr="open-menu">📋 Browse Wetherspoons Menu ('+pool.length+')</button>'
      +'</main>'
      +'<p class="idg-small" style="text-align:center">Spoon Roulette · Offline · UK Wetherspoons Menu · '+BUILD+'</p>'
      +(srMenuOpen?srMenuModalHtml():"")
    );
    return;
  }

  if(srScreen==="play"){
    const players=srCfg.players;
    const spunCount=Object.keys(srResults).length;
    const allDone=spunCount>=players.length;
    const curName=players[srTurnIdx]||players[0]||"Player";
    const totalEst=Object.values(srResults).reduce((s,d)=>s+d.price,0);

    const pills=players.map((name,i)=>{
      const res=srResults[i];
      const cls=(i===srTurnIdx?"turn ":"")+(res?"done":"");
      return `<button type="button" class="sr-ppill ${cls}" data-sr="sel-p" data-v="${i}" ${srSpinning?"disabled":""}><span class="sr-ppill-dot">${res?res.ico:(i+1)}</span><div><b>${esc(name)}</b><small>${res?esc(res.name):"Waiting…"}</small></div></button>`;
    }).join("");

    let resultHtml="";
    if(srLastResult&&!srSpinning){
      const d=srLastResult.drink;
      const nextUnspun=players.findIndex((_,i)=>!srResults[i]);
      resultHtml='<div class="sr-result '+(d.price>10?"over10":"")+'">'
        +'<span class="sr-res-who">🎯 '+esc(srLastResult.playerName)+' GOT</span>'
        +'<div class="sr-res-ico">'+d.ico+'</div>'
        +'<h2>'+esc(d.name)+'</h2>'
        +'<p class="sr-res-desc">'+esc(d.serve)+' · '+esc(d.note)+'</p>'
        +'<div class="sr-res-pills"><span class="sr-res-pill price">~£'+d.price.toFixed(2)+'</span><span class="sr-res-pill abv">'+esc(d.abv)+' ABV</span><span class="sr-res-pill">'+esc(tm.lbl)+'</span></div>'
        +'<div class="sr-res-banter">💬 '+esc(srLastBanter)+'</div>'
        +'<div class="sr-spin-row2">'
        +'<button type="button" class="btn ghost" style="margin:0;min-height:46px;padding:11px;font-size:15px" data-sr="respin" data-v="'+srLastResult.playerIdx+'">🔄 Respin</button>'
        +(nextUnspun!==-1
          ?'<button type="button" class="btn" style="margin:0;min-height:46px;padding:11px;font-size:15px" data-sr="next-p" data-v="'+nextUnspun+'">Next: '+esc(players[nextUnspun])+' →</button>'
          :'<button type="button" class="btn" style="margin:0;min-height:46px;padding:11px;font-size:15px" data-sr="new-round">🔁 New Round</button>')
        +'</div></div>';
    }

    let slipHtml="";
    if(spunCount>0){
      const slipRows=players.map((name,i)=>{
        const d=srResults[i];
        if(!d)return "";
        return `<div class="sr-slip-row"><span class="sr-slip-ico">${d.ico}</span><div class="sr-slip-info"><b>${esc(name)} — ${esc(d.name)}</b><small>${esc(d.serve)} · ${esc(d.abv)} ABV</small></div><span class="sr-slip-price">~£${d.price.toFixed(2)}</span><button type="button" class="sr-slip-re" data-sr="respin" data-v="${i}" title="Respin ${esc(name)}" ${srSpinning?"disabled":""}>🔄</button></div>`;
      }).join("");
      slipHtml='<div class="sr-slip">'
        +'<div class="sr-slip-head"><b>🧾 Wetherspoons Round Slip ('+spunCount+'/'+players.length+')</b><span class="sr-slip-total">Est. £'+totalEst.toFixed(2)+'</span></div>'
        +slipRows
        +'<div class="sr-spin-row2" style="margin-top:10px">'
        +'<button type="button" class="btn ghost" style="margin:0;min-height:44px;padding:10px;font-size:14px" data-sr="copy-order">📋 Copy Order</button>'
        +'<button type="button" class="btn ghost" style="margin:0;min-height:44px;padding:10px;font-size:14px" data-sr="new-round" '+(srSpinning?"disabled":"")+'>🔁 Clear Round</button>'
        +'</div></div>';
    }

    const tierCycleBtns=[
      {id:"under6",lbl:"≤ £6"},
      {id:"under10",lbl:"≤ £10"},
      {id:"over10",lbl:"£10+"}
    ].map(t=>`<button type="button" class="chip ${srCfg.tier===t.id?"on":""}" style="padding:5px 10px;font-size:12px" data-sr="play-tier" data-v="${t.id}" ${srSpinning?"disabled":""}>${t.lbl}</button>`).join("");

    renderToApp("sr:play",
      '<div class="row b-page-head"><button type="button" class="ib" data-sr="back-setup" aria-label="Setup">‹</button><h2>🍺 Spoon Roulette</h2><span style="flex:1"></span><button type="button" class="chip" data-sr="open-menu">📋 Menu</button><button type="button" class="chip" data-sr="exit">⌂</button></div>'
      +'<main class="b-flow">'
      +(srErr?'<div class="idg-error">'+esc(srErr)+'</div>':'')
      +'<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap"><span style="font-size:12px;font-weight:850;color:var(--dim)">BUDGET CAP ('+pool.length+' drinks):</span><div style="display:flex;gap:5px">'+tierCycleBtns+'</div></div>'
      +'<div class="sr-player-strip">'+pills+'</div>'
      +'<section class="sr-arena">'
      +'<div class="sr-turn-tag">'+(srSpinning?('🎰 Spinning for '+esc(curName)+'…'):(allDone?'🍻 Everyone has a drink! Tap a player to respin.':'🎯 Spinning for: '+esc(curName)))+'</div>'
      +'<div class="sr-wheel-stage">'
      +'<div class="sr-pointer" id="sr-pointer"></div>'
      +'<div class="sr-wheel-outer"><div class="sr-wheel-rot" id="sr-wheel-rot" style="transform:rotate('+srAngle.toFixed(2)+'deg)">'+srWheelSvgHtml(srWheelItems)+'</div></div>'
      +'<button type="button" class="sr-wheel-hub" data-sr="spin" '+(srSpinning?"disabled":"")+'>'+(srSpinning?"•••":"SPIN!")+'</button>'
      +'</div>'
      +'<div class="sr-spin-btns">'
      +'<button type="button" class="btn" data-sr="spin" '+(srSpinning?"disabled":"")+'>'+(srSpinning?('🎰 Spinning for '+esc(curName)+'…'):(srResults[srTurnIdx]?('🔄 Respin for '+esc(curName)):('🎰 Spin for '+esc(curName))))+'</button>'
      +(!allDone&&players.length>1?'<button type="button" class="btn ghost" style="min-height:46px;padding:11px;font-size:15px" data-sr="spin-all" '+(srSpinning?"disabled":"")+'>⚡ Auto-Spin Whole Round ('+(players.length-spunCount)+' left)</button>':'')
      +'</div>'
      +'</section>'
      +resultHtml
      +slipHtml
      +'</main>'
      +'<p class="idg-small" style="text-align:center">Spoon Roulette · Offline · UK Wetherspoons guide prices vary by pub · '+BUILD+'</p>'
      +(srMenuOpen?srMenuModalHtml():"")
    );
  }
}

function srHomeCard(){
  if(!app.querySelector("h1")||app.querySelector("[data-srhome]"))return;
  const b=document.createElement("button");
  b.className="card game-tile spoon-tile";
  b.dataset.srhome="1";
  b.innerHTML='<span class="tile-icon">🍺</span><span class="tile-copy"><b>Spoon Roulette</b><small>Spin the Wetherspoons wheel — random pints, cocktails, pitchers &amp; bombs by budget.</small></span><span class="tile-tag">OFFLINE · £6 / £10 / £10+</span><span class="tile-arrow">↗</span>';
  const old=app.querySelector(".sr-placeholder"),grid=app.querySelector(".game-grid");
  old?old.replaceWith(b):grid?grid.appendChild(b):app.appendChild(b);
}
/* Phase 5: Classic Grid srHomeCard observer removed */

CHIF.input.onInput(["data-sr-p"],e=>{
  const inp=e.target.closest("[data-sr-p]");
  if(!inp)return;
  const idx=Number(inp.dataset.srP);
  if(Number.isInteger(idx)&&idx>=0&&idx<srCfg.players.length){
    srCfg.players[idx]=inp.value;srSaveCfg();
  }
},true);

CHIF.input.onChange("*",e=>{
  const chk=e.target.closest('[data-sr="nodup"]');
  if(!chk)return;
  srCfg.noDup=chk.checked;srSaveCfg();
},true);

CHIF.input.onClick(["data-sr", "data-srhome"],e=>{
  const home=e.target.closest("[data-srhome]");
  if(home){
    e.preventDefault();e.stopImmediatePropagation();
    srOpen();return;
  }
  const el=e.target.closest("[data-sr]");
  if(!el)return;
  const a=el.dataset.sr;
  if(a==="nodup")return;
  e.preventDefault();e.stopImmediatePropagation();
  const v=el.dataset.v;
  srErr="";
  if(a==="exit"){srExit();return}
  if(a==="back-setup"){srAutoAll=false;srSpinning=false;if(srRaf){cancelAnimationFrame(srRaf);srRaf=null}srScreen="setup";srRender();return}
  if(a==="open-menu"){srMenuOpen=true;if(window.CHIF_SFX)window.CHIF_SFX.play("modal");srRender();return}
  if(a==="close-menu"){srMenuOpen=false;srRender();return}
  if(a==="tier"){
    srCfg.tier=v;srSaveCfg();srRender();return;
  }
  if(a==="play-tier"){
    if(srSpinning)return;
    const prev=srCfg.tier;
    srCfg.tier=v;
    if(!srPool().length){
      srCfg.cats=["pint","cocktail","spirit","shot","wine"];
    }
    srSaveCfg();
    if(prev!==v)srWheelItems=srBuildWheelItems();
    srRender();return;
  }
  if(a==="cat"){
    const has=srCfg.cats.includes(v);
    if(has&&srCfg.cats.length<=1){srErr="Keep at least one drink category turned on.";srRender();return}
    srCfg.cats=has?srCfg.cats.filter(x=>x!==v):[...srCfg.cats,v];
    srSaveCfg();srRender();return;
  }
  if(a==="squad"){srCfg.players=[...SR_SQUAD];srSaveCfg();srRender();return}
  if(a==="clear-p"){srCfg.players=[H.savedProfile?.name||"","",""];srSaveCfg();srRender();return}
  if(a==="add-p"){if(srCfg.players.length<16){srCfg.players.push("");srSaveCfg();srRender()}return}
  if(a==="del-p"){const i=Number(v);if(srCfg.players.length>1){srCfg.players.splice(i,1);srSaveCfg();srRender()}return}
  if(a==="start"){srStartWheel();return}
  if(a==="sel-p"){if(!srSpinning){srTurnIdx=Number(v);srRender()}return}
  if(a==="next-p"){if(!srSpinning){srTurnIdx=Number(v);srDoSpin(srTurnIdx,false)}return}
  if(a==="spin"){srDoSpin(srTurnIdx,false);return}
  if(a==="respin"){srDoSpin(Number(v),false);return}
  if(a==="spin-all"){
    const first=srCfg.players.findIndex((_,i)=>!srResults[i]);
    if(first!==-1)srDoSpin(first,true);
    return;
  }
  if(a==="new-round"){
    if(srSpinning)return;
    srResults={};srLastResult=null;srTurnIdx=0;srWheelItems=srBuildWheelItems();
    srRender();return;
  }
  if(a==="copy-order"){
    const lines=srCfg.players.map((n,i)=>srResults[i]?`${n}: ${srResults[i].name} (${srResults[i].serve}, ~£${srResults[i].price.toFixed(2)})`:null).filter(Boolean);
    const total=Object.values(srResults).reduce((s,d)=>s+d.price,0);
    const txt="🍺 Wetherspoons Round (Spoon Roulette)\n"+lines.join("\n")+"\nEst. Total: £"+total.toFixed(2);
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(txt).then(()=>catShowToast("📋 Spoons order copied!")).catch(()=>catShowToast("Copy unavailable here"));
    }else{
      catShowToast("📋 Ready to read out!");
    }
    return;
  }
},true);


  return {
    id: "spoon",
    kind: "sr",
    title: "Spoon Roulette",
    open: srOpen,
    stopAll: () => {
      if(srRaf){ cancelAnimationFrame(srRaf); srRaf = null; }
      srAutoAll = false; srSpinning = false; srMenuOpen = false; srScreen = "";
    },
    render: srRender,
    getScreen: () => srScreen,
    getRoom: () => ""
  };

}
