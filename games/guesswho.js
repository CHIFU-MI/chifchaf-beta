/* ============================================================================
   CHIFCHAF Lazy Game Module — guesswho (Phase 11 · v241)
   Loaded on demand via CHIF.loader.load('guesswho')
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
// v134: GUESS WHO? — 3D HINGED TABLETOP BOARD GAME & MULTI-THEME ENGINE
// Classic Faces (24) · Minecraft Blocks (64 Stack!) · Pokémon Kanto (All 151!) · CHIFCHAF Crew (24)
// ============================================================================
var gwScreen="",gwRoom="",gwHost=false,gwSyncErr=false,gwErr="",gwBusy=false;
var gwOnMeta={},gwOnPlayers={},gwOnState={},gwOnMarks={},gwMySecret="";
var gwUns=[],gwPrivUnsub=null,gwPrivRound=0,gwActBusy=false;
var gwSetup={themeId:"classic",boardSize:24,subPool:"all",pickMode:"auto",wrongRule:"sudden",bestOf:3,aiDiff:"normal",playStyle:"typed",turnFlow:"turn"};
var gwMyDown={},gwFlipHistory=[],gwGuessMode=false,gwGuessConfirmId="";
var gwPickSelId="",gwInspectId="",gwLogOpen=false,gwRulesOpen=false,gwHideMyMyst=false;
var gwAskDraft="",gwAutoScrollKey="",gwRewardPaidKey="";
var gwAi=null,gwAiTimer=null;
const _gwArtCache={};

const GW_CLASSIC_CHARS=[
  {id:"alex",name:"Alex",gender:"m",skin:"#8d5524",hairCol:"#171717",hair:"afro",eyes:"#3b2414",beard:"none",stache:"thick",glasses:"none",hat:"none",earrings:false,rosy:false,freckles:false,smile:"grin",shirt:"#16a34a",bg:"#fef3c7"},
  {id:"anita",name:"Anita",gender:"f",skin:"#fde2c4",hairCol:"#facc15",hair:"pigtails",eyes:"#2563eb",beard:"none",stache:"none",glasses:"none",hat:"ribbons",earrings:false,rosy:true,freckles:false,smile:"smile",shirt:"#ec4899",bg:"#fce7f3"},
  {id:"bernard",name:"Bernard",gender:"m",skin:"#f3c69f",hairCol:"#6b3f1d",hair:"short",eyes:"#451a03",beard:"none",stache:"none",glasses:"none",hat:"beanie",earrings:false,rosy:false,freckles:false,smile:"smirk",shirt:"#4d7c0f",bg:"#ecfccb"},
  {id:"bill",name:"Bill",gender:"m",skin:"#f7c9a6",hairCol:"#ea580c",hair:"bald",eyes:"#451a03",beard:"full",stache:"none",glasses:"none",hat:"none",earrings:false,rosy:true,freckles:false,smile:"smile",shirt:"#dc2626",bg:"#fee2e2"},
  {id:"charles",name:"Charles",gender:"m",skin:"#f5cca8",hairCol:"#eab308",hair:"parted",eyes:"#2563eb",beard:"none",stache:"thick",glasses:"none",hat:"none",earrings:false,rosy:false,freckles:false,smile:"grin",shirt:"#2563eb",bg:"#dbeafe"},
  {id:"claire",name:"Claire",gender:"f",skin:"#fde0c5",hairCol:"#dc2626",hair:"bob",eyes:"#15803d",beard:"none",stache:"none",glasses:"round",hat:"sunhat",earrings:true,rosy:false,freckles:false,smile:"lips",shirt:"#7c3aed",bg:"#f3e8ff"},
  {id:"david",name:"David",gender:"m",skin:"#f6cda9",hairCol:"#facc15",hair:"short",eyes:"#2563eb",beard:"goatee",stache:"none",glasses:"none",hat:"none",earrings:false,rosy:false,freckles:false,smile:"smile",shirt:"#0d9488",bg:"#ccfbf1"},
  {id:"eric",name:"Eric",gender:"m",skin:"#f1c29b",hairCol:"#eab308",hair:"short",eyes:"#451a03",beard:"none",stache:"none",glasses:"none",hat:"cap",earrings:false,rosy:false,freckles:false,smile:"grin",shirt:"#1e3a8a",bg:"#fef9c3"},
  {id:"frans",name:"Frans",gender:"m",skin:"#fde3c8",hairCol:"#ea580c",hair:"spiky",eyes:"#16a34a",beard:"none",stache:"none",glasses:"none",hat:"none",earrings:false,rosy:false,freckles:true,smile:"grin",shirt:"#f97316",bg:"#ffedd5"},
  {id:"george",name:"George",gender:"m",skin:"#ecc09c",hairCol:"#e2e8f0",hair:"short",eyes:"#475569",beard:"none",stache:"none",glasses:"none",hat:"fedora",earrings:false,rosy:false,freckles:false,smile:"stern",shirt:"#475569",bg:"#e2e8f0"},
  {id:"herman",name:"Herman",gender:"m",skin:"#f4c69e",hairCol:"#ea580c",hair:"bald",eyes:"#16a34a",beard:"none",stache:"none",glasses:"none",hat:"none",earrings:false,rosy:false,freckles:true,smile:"smirk",shirt:"#15803d",bg:"#dcfce7"},
  {id:"joe",name:"Joe",gender:"m",skin:"#f7d0ae",hairCol:"#facc15",hair:"curly",eyes:"#2563eb",beard:"none",stache:"none",glasses:"square",hat:"none",earrings:false,rosy:false,freckles:false,smile:"grin",shirt:"#0284c7",bg:"#e0f2fe"},
  {id:"maria",name:"Maria",gender:"f",skin:"#d89b6e",hairCol:"#5c3317",hair:"long",eyes:"#451a03",beard:"none",stache:"none",glasses:"none",hat:"beret",earrings:true,rosy:true,freckles:false,smile:"smile",shirt:"#15803d",bg:"#dcfce7"},
  {id:"max",name:"Max",gender:"m",skin:"#7c4722",hairCol:"#111827",hair:"afro",eyes:"#29170b",beard:"none",stache:"thick",glasses:"none",hat:"none",earrings:false,rosy:false,freckles:false,smile:"grin",shirt:"#6d28d9",bg:"#ede9fe"},
  {id:"maya",name:"Maya",gender:"f",skin:"#8d5524",hairCol:"#111827",hair:"braids",eyes:"#3b2414",beard:"none",stache:"none",glasses:"round",hat:"none",earrings:true,rosy:false,freckles:false,smile:"grin",shirt:"#eab308",bg:"#fef9c3"},
  {id:"nina",name:"Nina",gender:"f",skin:"#fde3c8",hairCol:"#ea580c",hair:"long",eyes:"#16a34a",beard:"none",stache:"none",glasses:"none",hat:"headband",earrings:false,rosy:false,freckles:true,smile:"smile",shirt:"#0891b2",bg:"#cffafe"},
  {id:"paul",name:"Paul",gender:"m",skin:"#f3c7a2",hairCol:"#f1f5f9",hair:"parted",eyes:"#2563eb",beard:"none",stache:"none",glasses:"round",hat:"none",earrings:false,rosy:false,freckles:false,smile:"smile",shirt:"#9f1239",bg:"#ffe4e6"},
  {id:"peter",name:"Peter",gender:"m",skin:"#f6cea9",hairCol:"#f8fafc",hair:"curly",eyes:"#2563eb",beard:"none",stache:"none",glasses:"none",hat:"none",earrings:false,rosy:false,freckles:false,smile:"grin",shirt:"#1d4ed8",bg:"#dbeafe"},
  {id:"priya",name:"Priya",gender:"f",skin:"#b8794c",hairCol:"#111827",hair:"long",eyes:"#29170b",beard:"none",stache:"none",glasses:"none",hat:"none",earrings:true,rosy:true,freckles:false,smile:"lips",shirt:"#db2777",bg:"#fce7f3"},
  {id:"richard",name:"Richard",gender:"m",skin:"#e8b891",hairCol:"#6b3f1d",hair:"bald",eyes:"#451a03",beard:"full",stache:"thick",glasses:"none",hat:"none",earrings:false,rosy:false,freckles:false,smile:"smile",shirt:"#334155",bg:"#f1f5f9"},
  {id:"sam",name:"Sam",gender:"m",skin:"#f5cba7",hairCol:"#f1f5f9",hair:"bald",eyes:"#475569",beard:"none",stache:"none",glasses:"round",hat:"none",earrings:false,rosy:false,freckles:false,smile:"smile",shirt:"#1e293b",bg:"#e0e7ff"},
  {id:"sofia",name:"Sofia",gender:"f",skin:"#e5b28a",hairCol:"#5c3317",hair:"bob",eyes:"#451a03",beard:"none",stache:"none",glasses:"square",hat:"none",earrings:true,rosy:true,freckles:true,smile:"lips",shirt:"#f43f5e",bg:"#ffe4e6"},
  {id:"susan",name:"Susan",gender:"f",skin:"#fbdcc0",hairCol:"#f1f5f9",hair:"long",eyes:"#2563eb",beard:"none",stache:"none",glasses:"none",hat:"none",earrings:true,rosy:true,freckles:false,smile:"lips",shirt:"#7e22ce",bg:"#f3e8ff"},
  {id:"tom",name:"Tom",gender:"m",skin:"#f2c6a0",hairCol:"#171717",hair:"bald",eyes:"#2563eb",beard:"none",stache:"none",glasses:"square",hat:"none",earrings:false,rosy:false,freckles:false,smile:"smirk",shirt:"#059669",bg:"#d1fae5"}
];

function gwRenderClassicFaceSvg(c){
  let backHair="";
  if(c.hair==="long")backHair='<path d="M22 66 Q18 118 28 134 L92 134 Q102 118 98 66 Q94 24 60 22 Q26 24 22 66 Z" fill="'+c.hairCol+'" stroke="#18181b" stroke-width="3"/>';
  else if(c.hair==="bob")backHair='<path d="M24 64 Q22 104 34 108 L86 108 Q98 104 96 64 Q92 24 60 22 Q28 24 24 64 Z" fill="'+c.hairCol+'" stroke="#18181b" stroke-width="3"/>';
  else if(c.hair==="pigtails")backHair='<circle cx="20" cy="76" r="15" fill="'+c.hairCol+'" stroke="#18181b" stroke-width="3"/><circle cx="100" cy="76" r="15" fill="'+c.hairCol+'" stroke="#18181b" stroke-width="3"/><path d="M24 58 Q28 22 60 22 Q92 22 96 58 Z" fill="'+c.hairCol+'" stroke="#18181b" stroke-width="3"/>';
  else if(c.hair==="braids")backHair='<g fill="'+c.hairCol+'" stroke="#18181b" stroke-width="2.6"><circle cx="24" cy="84" r="9"/><circle cx="23" cy="98" r="8"/><circle cx="24" cy="112" r="7"/><circle cx="96" cy="84" r="9"/><circle cx="97" cy="98" r="8"/><circle cx="96" cy="112" r="7"/></g><path d="M24 60 Q28 22 60 22 Q92 22 96 60 Z" fill="'+c.hairCol+'" stroke="#18181b" stroke-width="3"/>';
  else if(c.hair==="afro")backHair='<circle cx="60" cy="54" r="42" fill="'+c.hairCol+'" stroke="#18181b" stroke-width="3.2"/><circle cx="30" cy="48" r="18" fill="'+c.hairCol+'"/><circle cx="90" cy="48" r="18" fill="'+c.hairCol+'"/><circle cx="42" cy="28" r="18" fill="'+c.hairCol+'"/><circle cx="78" cy="28" r="18" fill="'+c.hairCol+'"/>';

  const body='<path d="M16 146 Q22 110 60 110 Q98 110 104 146 Z" fill="'+c.shirt+'" stroke="#18181b" stroke-width="3"/>'
    +'<rect x="49" y="96" width="22" height="20" rx="8" fill="'+c.skin+'" stroke="#18181b" stroke-width="2.6"/>'
    +(c.id==="sam"?'<polygon points="48,116 60,122 48,128" fill="#dc2626" stroke="#18181b" stroke-width="1.8"/><polygon points="72,116 60,122 72,128" fill="#dc2626" stroke="#18181b" stroke-width="1.8"/><circle cx="60" cy="122" r="3.5" fill="#facc15"/>':'');

  const ears='<circle cx="29" cy="70" r="8" fill="'+c.skin+'" stroke="#18181b" stroke-width="2.6"/>'
    +'<circle cx="91" cy="70" r="8" fill="'+c.skin+'" stroke="#18181b" stroke-width="2.6"/>'
    +(c.earrings?'<circle cx="28" cy="80" r="4.8" fill="none" stroke="#facc15" stroke-width="2.8"/><circle cx="92" cy="80" r="4.8" fill="none" stroke="#facc15" stroke-width="2.8"/>':'');

  const head='<rect x="30" y="34" width="60" height="72" rx="28" fill="'+c.skin+'" stroke="#18181b" stroke-width="3"/>';
  const rosy=c.rosy?'<ellipse cx="40" cy="78" rx="7" ry="4.5" fill="#fb7185" opacity=".48"/><ellipse cx="80" cy="78" rx="7" ry="4.5" fill="#fb7185" opacity=".48"/>':'';
  const freck=c.freckles?'<g fill="#9a3412" opacity=".72"><circle cx="38" cy="76" r="1.4"/><circle cx="43" cy="79" r="1.4"/><circle cx="46" cy="75" r="1.3"/><circle cx="74" cy="75" r="1.3"/><circle cx="77" cy="79" r="1.4"/><circle cx="82" cy="76" r="1.4"/></g>':'';

  const eyes='<ellipse cx="47" cy="66" rx="5.5" ry="6" fill="#fff" stroke="#18181b" stroke-width="1.8"/>'
    +'<circle cx="47" cy="66" r="3.4" fill="'+c.eyes+'"/><circle cx="47" cy="66" r="1.6" fill="#09090b"/><circle cx="45.6" cy="64.5" r="1.2" fill="#fff"/>'
    +'<ellipse cx="73" cy="66" rx="5.5" ry="6" fill="#fff" stroke="#18181b" stroke-width="1.8"/>'
    +'<circle cx="73" cy="66" r="3.4" fill="'+c.eyes+'"/><circle cx="73" cy="66" r="1.6" fill="#09090b"/><circle cx="71.6" cy="64.5" r="1.2" fill="#fff"/>'
    +'<path d="M40 56 Q47 52 54 56" fill="none" stroke="'+(c.hairCol==="#f8fafc"||c.hairCol==="#f1f5f9"?"#94a3b8":c.hairCol)+'" stroke-width="3" stroke-linecap="round"/>'
    +'<path d="M66 56 Q73 52 80 56" fill="none" stroke="'+(c.hairCol==="#f8fafc"||c.hairCol==="#f1f5f9"?"#94a3b8":c.hairCol)+'" stroke-width="3" stroke-linecap="round"/>';

  const nose='<path d="M60 66 L57 77 Q60 80 64 77" fill="none" stroke="#18181b" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round"/>';

  let beard="";
  if(c.beard==="full")beard='<path d="M31 76 Q32 109 60 110 Q88 109 89 76 Q78 86 60 86 Q42 86 31 76 Z" fill="'+c.hairCol+'" stroke="#18181b" stroke-width="2.4"/>';
  else if(c.beard==="goatee")beard='<path d="M48 92 Q60 112 72 92 Q60 96 48 92 Z" fill="'+c.hairCol+'" stroke="#18181b" stroke-width="2"/>';

  let mouth="";
  if(c.smile==="grin")mouth='<path d="M46 86 Q60 98 74 86 Z" fill="#fff" stroke="#18181b" stroke-width="2.4"/>';
  else if(c.smile==="lips")mouth='<path d="M49 87 Q55 83 60 86 Q65 83 71 87 Q60 95 49 87 Z" fill="#e11d48" stroke="#881337" stroke-width="1.6"/>';
  else if(c.smile==="stern")mouth='<path d="M49 90 Q60 86 71 90" fill="none" stroke="#18181b" stroke-width="3" stroke-linecap="round"/>';
  else if(c.smile==="smirk")mouth='<path d="M49 88 Q62 93 73 84" fill="none" stroke="#18181b" stroke-width="2.8" stroke-linecap="round"/>';
  else mouth='<path d="M48 86 Q60 95 72 86" fill="none" stroke="#18181b" stroke-width="2.8" stroke-linecap="round"/>';

  const stache=c.stache==="thick"?'<path d="M43 85 Q52 76 60 82 Q68 76 77 85 Q68 89 60 85 Q52 89 43 85 Z" fill="'+c.hairCol+'" stroke="#18181b" stroke-width="2"/>':'';

  let frontHair="";
  if(c.hair==="bald"){
    frontHair='<path d="M27 56 Q27 44 33 44 Q33 58 31 64 Z" fill="'+c.hairCol+'" stroke="#18181b" stroke-width="2"/><path d="M93 56 Q93 44 87 44 Q87 58 89 64 Z" fill="'+c.hairCol+'" stroke="#18181b" stroke-width="2"/><ellipse cx="48" cy="43" rx="7" ry="3.5" fill="#fff" opacity=".35"/>';
  }else if(c.hair==="short"){
    frontHair='<path d="M28 58 Q28 28 60 28 Q92 28 92 58 Q76 44 60 46 Q44 44 28 58 Z" fill="'+c.hairCol+'" stroke="#18181b" stroke-width="2.8"/>';
  }else if(c.hair==="parted"){
    frontHair='<path d="M28 58 Q28 26 62 26 Q92 26 92 58 Q78 44 50 42 Q38 44 28 58 Z" fill="'+c.hairCol+'" stroke="#18181b" stroke-width="2.8"/>';
  }else if(c.hair==="spiky"){
    frontHair='<path d="M28 56 L32 32 L44 40 L54 22 L64 38 L76 24 L82 40 L92 34 L92 56 Q72 44 60 46 Q46 44 28 56 Z" fill="'+c.hairCol+'" stroke="#18181b" stroke-width="2.6" stroke-linejoin="round"/>';
  }else if(c.hair==="curly"){
    frontHair='<g fill="'+c.hairCol+'" stroke="#18181b" stroke-width="2.5"><circle cx="36" cy="42" r="11"/><circle cx="50" cy="35" r="12"/><circle cx="68" cy="35" r="12"/><circle cx="84" cy="42" r="11"/></g>';
  }else if(c.hair==="long"||c.hair==="bob"||c.hair==="pigtails"||c.hair==="braids"){
    frontHair='<path d="M29 58 Q36 36 60 38 Q84 36 91 58 Q78 46 60 48 Q42 46 29 58 Z" fill="'+c.hairCol+'" stroke="#18181b" stroke-width="2.6"/>';
  }

  let glasses="";
  if(c.glasses==="round"){
    glasses='<circle cx="47" cy="66" r="10.5" fill="rgba(224,242,254,.35)" stroke="#18181b" stroke-width="2.8"/><circle cx="73" cy="66" r="10.5" fill="rgba(224,242,254,.35)" stroke="#18181b" stroke-width="2.8"/><line x1="57.5" y1="66" x2="62.5" y2="66" stroke="#18181b" stroke-width="2.8"/>';
  }else if(c.glasses==="square"){
    glasses='<rect x="35" y="57" width="23" height="17" rx="4" fill="rgba(224,242,254,.35)" stroke="#18181b" stroke-width="2.8"/><rect x="62" y="57" width="23" height="17" rx="4" fill="rgba(224,242,254,.35)" stroke="#18181b" stroke-width="2.8"/><line x1="58" y1="65" x2="62" y2="65" stroke="#18181b" stroke-width="2.8"/>';
  }

  let hat="";
  if(c.hat==="beanie")hat='<path d="M26 52 Q28 16 60 16 Q92 16 94 52 Z" fill="#92400e" stroke="#18181b" stroke-width="3"/><rect x="24" y="44" width="72" height="12" rx="6" fill="#b45309" stroke="#18181b" stroke-width="2.6"/><circle cx="60" cy="14" r="7" fill="#d97706" stroke="#18181b" stroke-width="2.4"/>';
  else if(c.hat==="cap")hat='<path d="M27 50 Q28 20 60 20 Q92 20 93 50 Z" fill="#facc15" stroke="#18181b" stroke-width="3"/><path d="M24 49 Q62 39 104 49 Q84 56 24 49 Z" fill="#eab308" stroke="#18181b" stroke-width="2.8"/>';
  else if(c.hat==="fedora")hat='<ellipse cx="60" cy="46" rx="46" ry="9" fill="#64748b" stroke="#18181b" stroke-width="3"/><path d="M32 45 L38 18 Q60 24 82 18 L88 45 Z" fill="#94a3b8" stroke="#18181b" stroke-width="3"/><path d="M34 38 Q60 42 86 38 L87 44 Q60 48 33 44 Z" fill="#1e293b"/>';
  else if(c.hat==="sunhat")hat='<ellipse cx="60" cy="44" rx="50" ry="12" fill="#a855f7" stroke="#18181b" stroke-width="3"/><path d="M32 42 Q38 14 60 14 Q82 14 88 42 Z" fill="#9333ea" stroke="#18181b" stroke-width="3"/><circle cx="80" cy="34" r="6" fill="#fde047" stroke="#18181b" stroke-width="2"/>';
  else if(c.hat==="beret")hat='<path d="M22 46 Q24 18 66 20 Q98 22 92 46 Q60 38 22 46 Z" fill="#16a34a" stroke="#18181b" stroke-width="3"/><line x1="60" y1="20" x2="62" y2="12" stroke="#18181b" stroke-width="3.5" stroke-linecap="round"/>';
  else if(c.hat==="headband")hat='<path d="M28 52 Q60 28 92 52" fill="none" stroke="#ef4444" stroke-width="7.5" stroke-linecap="round"/>';
  else if(c.hat==="ribbons")hat='<circle cx="28" cy="64" r="6" fill="#ef4444" stroke="#18181b" stroke-width="2"/><circle cx="92" cy="64" r="6" fill="#ef4444" stroke="#18181b" stroke-width="2"/>';

  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 144" width="120" height="144">'
    +'<rect width="120" height="144" fill="'+c.bg+'"/>'
    +'<circle cx="60" cy="70" r="52" fill="#ffffff" opacity=".45"/>'
    +backHair+body+ears+head+rosy+freck+eyes+nose+beard+mouth+stache+frontHair+glasses+hat
    +'</svg>';
}

// ---- 64 MINECRAFT BLOCKS (A FULL MINECRAFT STACK!) ----
const GW_MC_BLOCKS=[{"id":"mc_grass","name":"Grass Block","top":"#56b847","left":"#8b5a2b","right":"#6e4520","trim":"#469e38","dim":"over","ore":false,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":false,"red":false,"blue":false,"yellow":false,"green":true,"pat":"grass"},{"id":"mc_dirt","name":"Dirt","top":"#966840","left":"#7d5330","right":"#613f23","speck":"#4f331c","dim":"over","ore":false,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":false,"red":false,"blue":false,"yellow":false,"green":false,"pat":"cobble"},{"id":"mc_sand","name":"Sand","top":"#efe0a8","left":"#dfd094","right":"#c7b678","speck":"#b3a164","dim":"over","ore":false,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":false,"red":false,"blue":false,"yellow":true,"green":false,"pat":"cobble"},{"id":"mc_redsand","name":"Red Sand","top":"#d97736","left":"#c26326","right":"#9e4d1b","speck":"#7c3a12","dim":"over","ore":false,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":false,"red":true,"blue":false,"yellow":false,"green":false,"pat":"cobble"},{"id":"mc_gravel","name":"Gravel","top":"#949494","left":"#7a7a7a","right":"#5e5e5e","speck":"#454545","dim":"over","ore":false,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":true,"red":false,"blue":false,"yellow":false,"green":false,"pat":"cobble"},{"id":"mc_moss","name":"Moss Block","top":"#65a30d","left":"#4d7c0f","right":"#3f6212","speck":"#84cc16","dim":"over","ore":false,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":false,"red":false,"blue":false,"yellow":false,"green":true,"pat":"ore"},{"id":"mc_oaklog","name":"Oak Log","top":"#c29d62","left":"#6e512e","right":"#543c20","dim":"over","ore":false,"light":false,"crafted":false,"redstone":false,"wood":true,"stone":false,"red":false,"blue":false,"yellow":false,"green":false,"pat":"rings"},{"id":"mc_birchlog","name":"Birch Log","top":"#dfd2ad","left":"#f1f5f9","right":"#cbd5e1","dim":"over","ore":false,"light":false,"crafted":false,"redstone":false,"wood":true,"stone":false,"red":false,"blue":false,"yellow":false,"green":false,"pat":"birch"},{"id":"mc_sprucelog","name":"Spruce Log","top":"#85623d","left":"#422c18","right":"#2e1d0f","dim":"over","ore":false,"light":false,"crafted":false,"redstone":false,"wood":true,"stone":false,"red":false,"blue":false,"yellow":false,"green":false,"pat":"rings"},{"id":"mc_cherrylog","name":"Cherry Log","top":"#f5b8c8","left":"#4a2634","right":"#331823","dim":"over","ore":false,"light":false,"crafted":false,"redstone":false,"wood":true,"stone":false,"red":true,"blue":false,"yellow":false,"green":false,"pat":"rings"},{"id":"mc_planks","name":"Oak Planks","top":"#c9a063","left":"#b58b4e","right":"#96703c","dim":"over","ore":false,"light":false,"crafted":true,"redstone":false,"wood":true,"stone":false,"red":false,"blue":false,"yellow":true,"green":false,"pat":"planks"},{"id":"mc_cherryplanks","name":"Cherry Planks","top":"#f9c2d1","left":"#eb9eb4","right":"#d47d97","dim":"over","ore":false,"light":false,"crafted":true,"redstone":false,"wood":true,"stone":false,"red":true,"blue":false,"yellow":false,"green":false,"pat":"planks"},{"id":"mc_bamboo","name":"Bamboo Block","top":"#b5c94d","left":"#9ab839","right":"#7d9927","dim":"over","ore":false,"light":false,"crafted":true,"redstone":false,"wood":true,"stone":false,"red":false,"blue":false,"yellow":true,"green":true,"pat":"stripes"},{"id":"mc_cactus","name":"Cactus","top":"#4d8f34","left":"#3b7a24","right":"#2a5e18","dim":"over","ore":false,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":false,"red":false,"blue":false,"yellow":false,"green":true,"pat":"cactus"},{"id":"mc_coalore","name":"Coal Ore","top":"#94a3b8","left":"#64748b","right":"#475569","speck":"#18181b","dim":"over","ore":true,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":true,"red":false,"blue":false,"yellow":false,"green":false,"pat":"ore"},{"id":"mc_ironore","name":"Iron Ore","top":"#94a3b8","left":"#64748b","right":"#475569","speck":"#e2c2a2","dim":"over","ore":true,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":true,"red":false,"blue":false,"yellow":false,"green":false,"pat":"ore"},{"id":"mc_copperore","name":"Copper Ore","top":"#94a3b8","left":"#64748b","right":"#475569","speck":"#ea7b46","trim":"#34d399","dim":"over","ore":true,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":true,"red":true,"blue":false,"yellow":false,"green":true,"pat":"ore"},{"id":"mc_goldore","name":"Gold Ore","top":"#94a3b8","left":"#64748b","right":"#475569","speck":"#facc15","dim":"over","ore":true,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":true,"red":false,"blue":false,"yellow":true,"green":false,"pat":"ore"},{"id":"mc_lapisore","name":"Lapis Ore","top":"#94a3b8","left":"#64748b","right":"#475569","speck":"#1d4ed8","dim":"over","ore":true,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":true,"red":false,"blue":true,"yellow":false,"green":false,"pat":"ore"},{"id":"mc_redore","name":"Redstone Ore","top":"#94a3b8","left":"#64748b","right":"#475569","speck":"#ef4444","dim":"over","ore":true,"light":true,"crafted":false,"redstone":true,"wood":false,"stone":true,"red":true,"blue":false,"yellow":false,"green":false,"pat":"ore"},{"id":"mc_emore","name":"Emerald Ore","top":"#94a3b8","left":"#64748b","right":"#475569","speck":"#22c55e","dim":"over","ore":true,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":true,"red":false,"blue":false,"yellow":false,"green":true,"pat":"ore"},{"id":"mc_diaore","name":"Diamond Ore","top":"#94a3b8","left":"#64748b","right":"#475569","speck":"#38bdf8","dim":"over","ore":true,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":true,"red":false,"blue":true,"yellow":false,"green":false,"pat":"ore"},{"id":"mc_diablk","name":"Diamond Block","top":"#67e8f9","left":"#22d3ee","right":"#0891b2","dim":"over","ore":false,"light":false,"crafted":true,"redstone":false,"wood":false,"stone":false,"red":false,"blue":true,"yellow":false,"green":false,"pat":"metal"},{"id":"mc_goldblk","name":"Gold Block","top":"#fef08a","left":"#facc15","right":"#ca8a04","dim":"over","ore":false,"light":false,"crafted":true,"redstone":false,"wood":false,"stone":false,"red":false,"blue":false,"yellow":true,"green":false,"pat":"metal"},{"id":"mc_emblk","name":"Emerald Block","top":"#4ade80","left":"#22c55e","right":"#15803d","dim":"over","ore":false,"light":false,"crafted":true,"redstone":false,"wood":false,"stone":false,"red":false,"blue":false,"yellow":false,"green":true,"pat":"metal"},{"id":"mc_amethyst","name":"Amethyst Block","top":"#c084fc","left":"#9333ea","right":"#6b21a8","speck":"#f3e8ff","dim":"over","ore":false,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":true,"red":false,"blue":false,"yellow":false,"green":false,"pat":"amethyst"},{"id":"mc_cobble","name":"Cobblestone","top":"#94a3b8","left":"#64748b","right":"#475569","dim":"over","ore":false,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":true,"red":false,"blue":false,"yellow":false,"green":false,"pat":"cobble"},{"id":"mc_stonebrk","name":"Stone Bricks","top":"#9ca3af","left":"#71717a","right":"#52525b","dim":"over","ore":false,"light":false,"crafted":true,"redstone":false,"wood":false,"stone":true,"red":false,"blue":false,"yellow":false,"green":false,"pat":"bricks"},{"id":"mc_bricks","name":"Bricks","top":"#b94e38","left":"#9e3d2a","right":"#7c2d1e","dim":"over","ore":false,"light":false,"crafted":true,"redstone":false,"wood":false,"stone":true,"red":true,"blue":false,"yellow":false,"green":false,"pat":"bricks"},{"id":"mc_deepslate","name":"Deepslate","top":"#52525b","left":"#3f3f46","right":"#27272a","speck":"#71717a","dim":"over","ore":false,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":true,"red":false,"blue":false,"yellow":false,"green":false,"pat":"cobble"},{"id":"mc_bedrock","name":"Bedrock","top":"#4b5563","left":"#374151","right":"#1f2937","speck":"#111827","dim":"over","ore":false,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":true,"red":false,"blue":false,"yellow":false,"green":false,"pat":"bedrock"},{"id":"mc_spawner","name":"Mob Spawner","top":"#1e3a5f","left":"#172554","right":"#0f172a","dim":"over","ore":false,"light":true,"crafted":false,"redstone":false,"wood":false,"stone":false,"red":false,"blue":true,"yellow":true,"green":false,"pat":"spawner"},{"id":"mc_glass","name":"Glass","top":"#e0f2fe","left":"#bae6fd","right":"#7dd3fc","dim":"over","ore":false,"light":false,"crafted":true,"redstone":false,"wood":false,"stone":false,"red":false,"blue":true,"yellow":false,"green":false,"pat":"glass"},{"id":"mc_craft","name":"Crafting Table","top":"#c89553","left":"#a46e38","right":"#825327","dim":"over","ore":false,"light":false,"crafted":true,"redstone":false,"wood":true,"stone":false,"red":false,"blue":false,"yellow":false,"green":false,"pat":"craft"},{"id":"mc_furnace","name":"Furnace","top":"#94a3b8","left":"#64748b","right":"#475569","dim":"over","ore":false,"light":true,"crafted":true,"redstone":false,"wood":false,"stone":true,"red":false,"blue":false,"yellow":false,"green":false,"pat":"furnace"},{"id":"mc_chest","name":"Chest","top":"#c89242","left":"#ad782d","right":"#8c5f1f","dim":"over","ore":false,"light":false,"crafted":true,"redstone":false,"wood":true,"stone":false,"red":false,"blue":false,"yellow":true,"green":false,"pat":"chest"},{"id":"mc_enderchest","name":"Ender Chest","top":"#134e4a","left":"#0f3838","right":"#0a2426","dim":"end","ore":false,"light":true,"crafted":true,"redstone":false,"wood":false,"stone":true,"red":false,"blue":true,"yellow":false,"green":true,"pat":"enderchest"},{"id":"mc_enchant","name":"Enchanting Table","top":"#dc2626","left":"#271440","right":"#180b29","dim":"over","ore":false,"light":true,"crafted":true,"redstone":false,"wood":false,"stone":true,"red":true,"blue":true,"yellow":false,"green":false,"pat":"enchant"},{"id":"mc_books","name":"Bookshelf","top":"#c9a063","left":"#8c6334","right":"#6b4923","dim":"over","ore":false,"light":false,"crafted":true,"redstone":false,"wood":true,"stone":false,"red":true,"blue":true,"yellow":false,"green":false,"pat":"books"},{"id":"mc_jukebox","name":"Jukebox","top":"#7c4727","left":"#66371c","right":"#4d2813","dim":"over","ore":false,"light":false,"crafted":true,"redstone":true,"wood":true,"stone":false,"red":false,"blue":false,"yellow":false,"green":false,"pat":"jukebox"},{"id":"mc_anvil","name":"Anvil","top":"#52525b","left":"#3f3f46","right":"#27272a","dim":"over","ore":false,"light":false,"crafted":true,"redstone":false,"wood":false,"stone":false,"red":false,"blue":false,"yellow":false,"green":false,"pat":"anvil"},{"id":"mc_beacon","name":"Beacon","top":"#cffafe","left":"#67e8f9","right":"#22d3ee","dim":"over","ore":false,"light":true,"crafted":true,"redstone":false,"wood":false,"stone":false,"red":false,"blue":true,"yellow":false,"green":false,"pat":"beacon"},{"id":"mc_tnt","name":"TNT","top":"#dc2626","left":"#dc2626","right":"#b91c1c","dim":"over","ore":false,"light":false,"crafted":true,"redstone":true,"wood":false,"stone":false,"red":true,"blue":false,"yellow":false,"green":false,"pat":"tnt"},{"id":"mc_piston","name":"Piston","top":"#c9a063","left":"#64748b","right":"#475569","dim":"over","ore":false,"light":false,"crafted":true,"redstone":true,"wood":true,"stone":true,"red":false,"blue":false,"yellow":false,"green":false,"pat":"piston"},{"id":"mc_observer","name":"Observer","top":"#64748b","left":"#475569","right":"#334155","dim":"over","ore":false,"light":false,"crafted":true,"redstone":true,"wood":false,"stone":true,"red":true,"blue":false,"yellow":false,"green":false,"pat":"observer"},{"id":"mc_redlamp","name":"Redstone Lamp","top":"#fde047","left":"#f59e0b","right":"#b45309","dim":"over","ore":false,"light":true,"crafted":true,"redstone":true,"wood":false,"stone":false,"red":false,"blue":false,"yellow":true,"green":false,"pat":"lamp"},{"id":"mc_obsidian","name":"Obsidian","top":"#3b1d5e","left":"#1e1033","right":"#120921","speck":"#7e22ce","dim":"nether","ore":false,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":true,"red":false,"blue":false,"yellow":false,"green":false,"pat":"ore"},{"id":"mc_cryobs","name":"Crying Obsidian","top":"#3b1d5e","left":"#1e1033","right":"#120921","speck":"#d946ef","dim":"nether","ore":false,"light":true,"crafted":false,"redstone":false,"wood":false,"stone":true,"red":false,"blue":false,"yellow":false,"green":false,"pat":"ore"},{"id":"mc_nether","name":"Netherrack","top":"#991b1b","left":"#7f1d1d","right":"#5c1313","speck":"#ef4444","dim":"nether","ore":false,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":true,"red":true,"blue":false,"yellow":false,"green":false,"pat":"cobble"},{"id":"mc_soulsand","name":"Soul Sand","top":"#664b3b","left":"#523b2e","right":"#3d2b21","dim":"nether","ore":false,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":false,"red":false,"blue":false,"yellow":false,"green":false,"pat":"soul"},{"id":"mc_glow","name":"Glowstone","top":"#fef08a","left":"#eab308","right":"#ca8a04","dim":"nether","ore":false,"light":true,"crafted":false,"redstone":false,"wood":false,"stone":true,"red":false,"blue":false,"yellow":true,"green":false,"pat":"glow"},{"id":"mc_magma","name":"Magma Block","top":"#ea580c","left":"#7c2d12","right":"#431407","speck":"#fde047","dim":"nether","ore":false,"light":true,"crafted":false,"redstone":false,"wood":false,"stone":true,"red":true,"blue":false,"yellow":true,"green":false,"pat":"ore"},{"id":"mc_debris","name":"Ancient Debris","top":"#735343","left":"#593f32","right":"#422d23","dim":"nether","ore":true,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":true,"red":false,"blue":false,"yellow":false,"green":false,"pat":"rings"},{"id":"mc_endstone","name":"End Stone","top":"#fef9c3","left":"#e7dfa2","right":"#cbc07d","speck":"#a39452","dim":"end","ore":false,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":true,"red":false,"blue":false,"yellow":true,"green":false,"pat":"cobble"},{"id":"mc_purpur","name":"Purpur Block","top":"#c084fc","left":"#a855f7","right":"#7e22ce","dim":"end","ore":false,"light":false,"crafted":true,"redstone":false,"wood":false,"stone":true,"red":false,"blue":false,"yellow":false,"green":false,"pat":"bricks"},{"id":"mc_jack","name":"Jack o'Lantern","top":"#ea580c","left":"#f97316","right":"#c2410c","dim":"over","ore":false,"light":true,"crafted":true,"redstone":false,"wood":false,"stone":false,"red":false,"blue":false,"yellow":true,"green":false,"pat":"jack"},{"id":"mc_melon","name":"Melon","top":"#84cc16","left":"#4d7c0f","right":"#3f6212","dim":"over","ore":false,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":false,"red":false,"blue":false,"yellow":false,"green":true,"pat":"stripes"},{"id":"mc_hay","name":"Hay Bale","top":"#facc15","left":"#eab308","right":"#ca8a04","dim":"over","ore":false,"light":false,"crafted":true,"redstone":false,"wood":false,"stone":false,"red":true,"blue":false,"yellow":true,"green":false,"pat":"hay"},{"id":"mc_cake","name":"Cake","top":"#ffffff","left":"#d99e5b","right":"#b57d3e","dim":"over","ore":false,"light":false,"crafted":true,"redstone":false,"wood":false,"stone":false,"red":true,"blue":false,"yellow":false,"green":false,"pat":"cake"},{"id":"mc_slime","name":"Slime Block","top":"#86efac","left":"#4ade80","right":"#22c55e","dim":"over","ore":false,"light":false,"crafted":true,"redstone":true,"wood":false,"stone":false,"red":false,"blue":false,"yellow":false,"green":true,"pat":"slime"},{"id":"mc_honey","name":"Honey Block","top":"#fde047","left":"#f59e0b","right":"#d97706","dim":"over","ore":false,"light":false,"crafted":true,"redstone":true,"wood":false,"stone":false,"red":false,"blue":false,"yellow":true,"green":false,"pat":"slime"},{"id":"mc_sponge","name":"Sponge","top":"#fde047","left":"#eab308","right":"#ca8a04","speck":"#a16207","dim":"over","ore":false,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":false,"red":false,"blue":false,"yellow":true,"green":false,"pat":"ore"},{"id":"mc_ice","name":"Ice Block","top":"#bae6fd","left":"#7dd3fc","right":"#38bdf8","dim":"over","ore":false,"light":false,"crafted":false,"redstone":false,"wood":false,"stone":false,"red":false,"blue":true,"yellow":false,"green":false,"pat":"ice"},{"id":"mc_sealantern","name":"Sea Lantern","top":"#e0f2fe","left":"#99f6e4","right":"#5eead4","dim":"over","ore":false,"light":true,"crafted":true,"redstone":false,"wood":false,"stone":false,"red":false,"blue":true,"yellow":false,"green":true,"pat":"sealantern"}];

function gwRenderMcBlockSvg(b){
  const bg=b.dim==="nether"?"#2b0d14":(b.dim==="end"?"#1b1233":"#0f2338");
  let deco="";
  if(b.pat==="grass"){
    deco='<polygon points="18,46 60,68 60,82 18,60" fill="'+b.trim+'"/><polygon points="102,46 60,68 60,82 102,60" fill="#37852b"/>';
  }else if(b.pat==="ore"&&b.speck){
    const s2=b.trim||b.speck;
    deco='<g fill="'+b.speck+'"><rect x="26" y="64" width="10" height="8" rx="1"/><rect x="42" y="84" width="9" height="8" rx="1"/><rect x="70" y="68" width="10" height="8" rx="1"/><rect x="52" y="34" width="11" height="8" rx="1"/></g>'
      +'<g fill="'+s2+'"><rect x="30" y="96" width="8" height="7" rx="1"/><rect x="84" y="88" width="9" height="8" rx="1"/><rect x="68" y="42" width="9" height="7" rx="1"/></g>';
  }else if(b.pat==="tnt"){
    deco='<polygon points="18,66 60,88 60,104 18,82" fill="#f8fafc"/><polygon points="102,66 60,88 60,104 102,82" fill="#e2e8f0"/>'
      +'<text x="39" y="86" text-anchor="middle" font-family="Impact,Arial Black" font-size="13" fill="#111" transform="skewY(26) translate(0 -16)">TNT</text>'
      +'<text x="81" y="86" text-anchor="middle" font-family="Impact,Arial Black" font-size="13" fill="#111" transform="skewY(-26) translate(0 40)">TNT</text>';
  }else if(b.pat==="craft"){
    deco='<g stroke="#451a03" stroke-width="2" opacity=".75"><line x1="34" y1="36" x2="76" y2="58"/><line x1="48" y1="28" x2="90" y2="50"/><line x1="86" y1="36" x2="44" y2="58"/><line x1="72" y1="28" x2="30" y2="50"/></g>';
  }else if(b.pat==="furnace"){
    deco='<polygon points="26,64 52,78 52,92 26,78" fill="#18181b"/><polygon points="28,94 50,106 50,115 28,103" fill="#f97316"/>';
  }else if(b.pat==="books"){
    deco='<g stroke="#1c1917" stroke-width="1.2"><polygon points="22,56 56,74 56,88 22,70" fill="#dc2626"/><polygon points="22,82 56,100 56,112 22,94" fill="#2563eb"/><polygon points="64,74 98,56 98,70 64,88" fill="#16a34a"/><polygon points="64,100 98,82 98,94 64,112" fill="#eab308"/></g>';
  }else if(b.pat==="jack"){
    deco='<polygon points="26,66 36,72 31,78" fill="#fef08a"/><polygon points="44,76 54,82 49,88" fill="#fef08a"/><polygon points="26,86 54,101 49,109 30,98" fill="#fef08a"/>';
  }else if(b.pat==="hay"){
    deco='<polygon points="18,68 60,90 60,98 18,76" fill="#dc2626"/><polygon points="102,68 60,90 60,98 102,76" fill="#b91c1c"/>';
  }else if(b.pat==="planks"){
    deco='<g stroke="#6b4423" stroke-width="2" opacity=".55"><line x1="18" y1="68" x2="60" y2="90"/><line x1="18" y1="90" x2="60" y2="112"/><line x1="102" y1="68" x2="60" y2="90"/><line x1="102" y1="90" x2="60" y2="112"/></g>';
  }else if(b.pat==="rings"){
    deco='<ellipse cx="60" cy="46" rx="22" ry="11" fill="none" stroke="#3b2614" stroke-width="3"/><ellipse cx="60" cy="46" rx="10" ry="5" fill="none" stroke="#3b2614" stroke-width="2.5"/>';
  }else if(b.pat==="birch"){
    deco='<ellipse cx="60" cy="46" rx="18" ry="9" fill="none" stroke="#a69474" stroke-width="2.6"/><g fill="#1f2937"><rect x="24" y="62" width="14" height="4" rx="1"/><rect x="40" y="84" width="12" height="4" rx="1"/><rect x="28" y="96" width="10" height="4" rx="1"/><rect x="72" y="68" width="15" height="4" rx="1"/><rect x="68" y="92" width="12" height="4" rx="1"/></g>';
  }else if(b.pat==="metal"||b.pat==="ice"){
    deco='<polygon points="26,56 44,66 26,82" fill="#ffffff" opacity=".42"/><polygon points="68,78 92,66 86,84" fill="#ffffff" opacity=".32"/>';
  }else if(b.pat==="glass"){
    deco='<polygon points="60,30 94,46 60,62 26,46" fill="#ffffff" opacity=".32"/><line x1="28" y1="64" x2="46" y2="82" stroke="#fff" stroke-width="3" opacity=".8"/><line x1="72" y1="84" x2="90" y2="66" stroke="#fff" stroke-width="3" opacity=".8"/>';
  }else if(b.pat==="bricks"){
    deco='<g stroke="#e2e8f0" stroke-opacity=".52" stroke-width="2"><line x1="18" y1="66" x2="60" y2="88"/><line x1="18" y1="84" x2="60" y2="106"/><line x1="102" y1="66" x2="60" y2="88"/><line x1="102" y1="84" x2="60" y2="106"/><line x1="39" y1="57" x2="39" y2="77"/><line x1="81" y1="57" x2="81" y2="77"/></g>';
  }else if(b.pat==="bedrock"){
    deco='<g fill="#111827"><rect x="24" y="58" width="16" height="12"/><rect x="44" y="80" width="12" height="14"/><rect x="68" y="66" width="18" height="12"/><rect x="76" y="88" width="14" height="12"/><rect x="48" y="34" width="16" height="10"/></g>';
  }else if(b.pat==="spawner"){
    deco='<g stroke="#60a5fa" stroke-width="2.4" opacity=".85"><line x1="32" y1="53" x2="32" y2="105"/><line x1="46" y1="61" x2="46" y2="113"/><line x1="74" y1="61" x2="74" y2="113"/><line x1="88" y1="53" x2="88" y2="105"/><line x1="18" y1="74" x2="60" y2="96"/><line x1="102" y1="74" x2="60" y2="96"/></g><circle cx="60" cy="76" r="11" fill="#f97316" opacity=".85"/>';
  }else if(b.pat==="chest"){
    deco='<line x1="18" y1="64" x2="60" y2="86" stroke="#1c1917" stroke-width="3"/><line x1="102" y1="64" x2="60" y2="86" stroke="#1c1917" stroke-width="3"/><rect x="33" y="68" width="9" height="13" rx="1.5" fill="#e2e8f0" stroke="#1c1917" stroke-width="1.6"/>';
  }else if(b.pat==="enderchest"){
    deco='<line x1="18" y1="64" x2="60" y2="86" stroke="#020617" stroke-width="3"/><line x1="102" y1="64" x2="60" y2="86" stroke="#020617" stroke-width="3"/><rect x="33" y="68" width="9" height="13" rx="1.5" fill="#fde047" stroke="#020617" stroke-width="1.6"/><circle cx="78" cy="84" r="5" fill="#34d399"/>';
  }else if(b.pat==="enchant"){
    deco='<polygon points="36,42 60,54 84,42 60,30" fill="#dc2626" stroke="#fde047" stroke-width="2"/><polygon points="48,30 60,36 72,30 60,24" fill="#fef08a" stroke="#7c2d12" stroke-width="1.6"/><circle cx="30" cy="64" r="4" fill="#38bdf8"/><circle cx="90" cy="64" r="4" fill="#38bdf8"/>';
  }else if(b.pat==="jukebox"){
    deco='<line x1="48" y1="40" x2="72" y2="52" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round"/><circle cx="60" cy="46" r="3" fill="#38bdf8"/>';
  }else if(b.pat==="anvil"){
    deco='<polygon points="28,44 60,58 92,44 60,30" fill="#71717a" stroke="#18181b" stroke-width="2.2"/><polygon points="36,80 60,92 84,80 60,114" fill="#18181b" opacity=".55"/>';
  }else if(b.pat==="beacon"){
    deco='<polygon points="60,42 84,56 60,70 36,56" fill="#ffffff"/><polygon points="36,56 60,70 60,98 36,84" fill="#a5f3fc"/><polygon points="84,56 60,70 60,98 84,84" fill="#67e8f9"/><polygon points="24,94 60,114 96,94 60,120" fill="#3b1d5e"/>';
  }else if(b.pat==="piston"){
    deco='<polygon points="18,56 60,78 60,84 18,62" fill="#92400e"/><polygon points="102,56 60,78 60,84 102,62" fill="#78350f"/><polygon points="18,46 60,68 60,58 18,36" fill="#c9a063"/>';
  }else if(b.pat==="observer"){
    deco='<polygon points="26,64 52,78 52,96 26,82" fill="#1e293b"/><circle cx="34" cy="74" r="3.5" fill="#e2e8f0"/><circle cx="46" cy="80" r="3.5" fill="#e2e8f0"/><circle cx="82" cy="84" r="6" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>';
  }else if(b.pat==="lamp"){
    deco='<g stroke="#78350f" stroke-width="2.6"><line x1="18" y1="68" x2="60" y2="90"/><line x1="102" y1="68" x2="60" y2="90"/><line x1="39" y1="57" x2="39" y2="109"/><line x1="81" y1="57" x2="81" y2="109"/></g>';
  }else if(b.pat==="soul"){
    deco='<g fill="#1c120d" opacity=".75"><circle cx="34" cy="74" r="4"/><circle cx="48" cy="82" r="4"/><ellipse cx="41" cy="96" rx="6" ry="4"/><circle cx="76" cy="78" r="4"/><circle cx="88" cy="72" r="4"/><ellipse cx="82" cy="94" rx="6" ry="4"/></g>';
  }else if(b.pat==="cake"){
    deco='<polygon points="18,46 60,68 60,82 18,60" fill="#ffffff"/><polygon points="102,46 60,68 60,82 102,60" fill="#f1f5f9"/><g fill="#dc2626"><circle cx="48" cy="42" r="4"/><circle cx="64" cy="36" r="4"/><circle cx="72" cy="48" r="4"/><circle cx="56" cy="52" r="4"/></g>';
  }else if(b.pat==="cactus"){
    deco='<g stroke="#14532d" stroke-width="3"><line x1="32" y1="54" x2="32" y2="106"/><line x1="46" y1="62" x2="46" y2="114"/><line x1="74" y1="62" x2="74" y2="114"/><line x1="88" y1="54" x2="88" y2="106"/></g><g fill="#052e16"><circle cx="24" cy="64" r="2"/><circle cx="54" cy="84" r="2"/><circle cx="68" cy="76" r="2"/><circle cx="96" cy="90" r="2"/></g>';
  }else if(b.pat==="slime"){
    deco='<polygon points="34,64 56,76 56,104 34,92" fill="#ffffff" opacity=".28"/><polygon points="64,76 86,64 86,92 64,104" fill="#000000" opacity=".14"/>';
  }else if(b.pat==="amethyst"){
    deco='<polygon points="60,34 86,46 60,58 34,46" fill="#e9d5ff" opacity=".55"/><polygon points="28,62 50,74 42,96 24,84" fill="#d8b4fe" opacity=".45"/><polygon points="74,74 94,62 96,86 78,96" fill="#f3e8ff" opacity=".35"/>';
  }else if(b.pat==="sealantern"){
    deco='<polygon points="60,34 86,46 60,58 34,46" fill="#ffffff" opacity=".82"/><polygon points="28,60 52,72 52,102 28,90" fill="#ffffff" opacity=".62"/><polygon points="92,60 68,72 68,102 92,90" fill="#ccfbf1" opacity=".62"/>';
  }else if(b.pat==="cobble"||b.pat==="glow"){
    deco='<g fill="'+(b.speck||"#000")+'" opacity="'+(b.speck?".48":".18")+'"><rect x="24" y="60" width="14" height="10"/><rect x="40" y="82" width="14" height="12"/><rect x="70" y="66" width="16" height="10"/><rect x="80" y="88" width="14" height="10"/></g>';
  }else if(b.pat==="stripes"){
    deco='<g stroke="#14532d" stroke-width="4" opacity=".6"><line x1="30" y1="54" x2="30" y2="108"/><line x1="46" y1="62" x2="46" y2="116"/><line x1="74" y1="62" x2="74" y2="116"/><line x1="90" y1="54" x2="90" y2="108"/></g>';
  }
  const glowRing=b.light?'<circle cx="60" cy="74" r="46" fill="#fef08a" opacity=".2"/>':'';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 144" width="120" height="144">'
    +'<rect width="120" height="144" fill="'+bg+'"/>'
    +glowRing
    +'<polygon points="60,24 102,46 60,68 18,46" fill="'+b.top+'" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round"/>'
    +'<polygon points="18,46 60,68 60,120 18,98" fill="'+b.left+'" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round"/>'
    +'<polygon points="102,46 60,68 60,120 102,98" fill="'+b.right+'" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round"/>'
    +deco
    +'</svg>';
}

// ---- ALL 151 KANTO POKEMON (#001 BULBASAUR -> #151 MEW) ----
const GW_PK_TYPE_PAL={
  Grass:["#22c55e","#14532d"],Fire:["#f97316","#7c2d12"],Water:["#38bdf8","#1e3a8a"],
  Electric:["#facc15","#854d0e"],Poison:["#a855f7","#3b0764"],Flying:["#93c5fd","#1e3a8a"],
  Bug:["#84cc16","#365314"],Normal:["#cbd5e1","#334155"],Ground:["#d97706","#451a03"],
  Rock:["#a8a29e","#292524"],Psychic:["#ec4899","#500724"],Fighting:["#ef4444","#7f1d1d"],
  Ghost:["#7c3aed","#1e1033"],Ice:["#67e8f9","#164e63"],Dragon:["#6366f1","#1e1b4b"],
  Fairy:["#f9a8d4","#831843"],Steel:["#94a3b8","#1e293b"]
};
const GW_KANTO_RAW=[[1,"Bulbasaur","Grass/Poison",1,"green","SC"],[2,"Ivysaur","Grass/Poison",2,"green","S"],[3,"Venusaur","Grass/Poison",3,"green","SC"],[4,"Charmander","Fire",1,"orange","SC"],[5,"Charmeleon","Fire",2,"red","S"],[6,"Charizard","Fire/Flying",3,"orange","SWC"],[7,"Squirtle","Water",1,"blue","SC"],[8,"Wartortle","Water",2,"blue","S"],[9,"Blastoise","Water",3,"blue","SC"],[10,"Caterpie","Bug",1,"green",""],[11,"Metapod","Bug",2,"green",""],[12,"Butterfree","Bug/Flying",3,"purple","WC"],[13,"Weedle","Bug/Poison",1,"brown",""],[14,"Kakuna","Bug/Poison",2,"yellow",""],[15,"Beedrill","Bug/Poison",3,"yellow","W"],[16,"Pidgey","Normal/Flying",1,"brown","W"],[17,"Pidgeotto","Normal/Flying",2,"brown","W"],[18,"Pidgeot","Normal/Flying",3,"brown","WC"],[19,"Rattata","Normal",1,"purple",""],[20,"Raticate","Normal",3,"brown",""],[21,"Spearow","Normal/Flying",1,"brown","W"],[22,"Fearow","Normal/Flying",3,"brown","W"],[23,"Ekans","Poison",1,"purple",""],[24,"Arbok","Poison",3,"purple",""],[25,"Pikachu","Electric",1,"yellow","SC"],[26,"Raichu","Electric",3,"orange","C"],[27,"Sandshrew","Ground",1,"yellow",""],[28,"Sandslash","Ground",3,"yellow",""],[29,"Nidoran\u2640","Poison",1,"blue",""],[30,"Nidorina","Poison",2,"blue",""],[31,"Nidoqueen","Poison/Ground",3,"blue",""],[32,"Nidoran\u2642","Poison",1,"purple",""],[33,"Nidorino","Poison",2,"purple",""],[34,"Nidoking","Poison/Ground",3,"purple","C"],[35,"Clefairy","Fairy",1,"pink","C"],[36,"Clefable","Fairy",3,"pink",""],[37,"Vulpix","Fire",1,"orange","C"],[38,"Ninetales","Fire",3,"yellow","C"],[39,"Jigglypuff","Normal/Fairy",1,"pink","C"],[40,"Wigglytuff","Normal/Fairy",3,"pink",""],[41,"Zubat","Poison/Flying",1,"blue","W"],[42,"Golbat","Poison/Flying",3,"blue","W"],[43,"Oddish","Grass/Poison",1,"blue",""],[44,"Gloom","Grass/Poison",2,"blue",""],[45,"Vileplume","Grass/Poison",3,"red",""],[46,"Paras","Bug/Grass",1,"orange",""],[47,"Parasect","Bug/Grass",3,"red",""],[48,"Venonat","Bug/Poison",1,"purple",""],[49,"Venomoth","Bug/Poison",3,"purple","W"],[50,"Diglett","Ground",1,"brown","C"],[51,"Dugtrio","Ground",3,"brown",""],[52,"Meowth","Normal",1,"yellow","C"],[53,"Persian","Normal",3,"yellow",""],[54,"Psyduck","Water",1,"yellow","C"],[55,"Golduck","Water",3,"blue",""],[56,"Mankey","Fighting",1,"brown",""],[57,"Primeape","Fighting",3,"brown",""],[58,"Growlithe","Fire",1,"orange","C"],[59,"Arcanine","Fire",3,"orange","C"],[60,"Poliwag","Water",1,"blue",""],[61,"Poliwhirl","Water",2,"blue",""],[62,"Poliwrath","Water/Fighting",3,"blue",""],[63,"Abra","Psychic",1,"yellow",""],[64,"Kadabra","Psychic",2,"yellow",""],[65,"Alakazam","Psychic",3,"yellow","C"],[66,"Machop","Fighting",1,"grey",""],[67,"Machoke","Fighting",2,"grey",""],[68,"Machamp","Fighting",3,"grey","C"],[69,"Bellsprout","Grass/Poison",1,"yellow",""],[70,"Weepinbell","Grass/Poison",2,"yellow",""],[71,"Victreebel","Grass/Poison",3,"green",""],[72,"Tentacool","Water/Poison",1,"blue",""],[73,"Tentacruel","Water/Poison",3,"blue",""],[74,"Geodude","Rock/Ground",1,"grey",""],[75,"Graveler","Rock/Ground",2,"grey",""],[76,"Golem","Rock/Ground",3,"brown",""],[77,"Ponyta","Fire",1,"white",""],[78,"Rapidash","Fire",3,"white",""],[79,"Slowpoke","Water/Psychic",1,"pink","C"],[80,"Slowbro","Water/Psychic",3,"pink",""],[81,"Magnemite","Electric/Steel",1,"grey",""],[82,"Magneton","Electric/Steel",3,"grey",""],[83,"Farfetch'd","Normal/Flying",0,"brown","W"],[84,"Doduo","Normal/Flying",1,"brown",""],[85,"Dodrio","Normal/Flying",3,"brown",""],[86,"Seel","Water",1,"white",""],[87,"Dewgong","Water/Ice",3,"white",""],[88,"Grimer","Poison",1,"purple",""],[89,"Muk","Poison",3,"purple",""],[90,"Shellder","Water",1,"purple",""],[91,"Cloyster","Water/Ice",3,"purple",""],[92,"Gastly","Ghost/Poison",1,"purple",""],[93,"Haunter","Ghost/Poison",2,"purple","C"],[94,"Gengar","Ghost/Poison",3,"purple","C"],[95,"Onix","Rock/Ground",0,"grey","C"],[96,"Drowzee","Psychic",1,"yellow",""],[97,"Hypno","Psychic",3,"yellow",""],[98,"Krabby","Water",1,"red",""],[99,"Kingler","Water",3,"red",""],[100,"Voltorb","Electric",1,"red",""],[101,"Electrode","Electric",3,"red",""],[102,"Exeggcute","Grass/Psychic",1,"pink",""],[103,"Exeggutor","Grass/Psychic",3,"yellow",""],[104,"Cubone","Ground",1,"brown","C"],[105,"Marowak","Ground",3,"brown",""],[106,"Hitmonlee","Fighting",0,"brown",""],[107,"Hitmonchan","Fighting",0,"brown",""],[108,"Lickitung","Normal",0,"pink",""],[109,"Koffing","Poison",1,"purple",""],[110,"Weezing","Poison",3,"purple",""],[111,"Rhyhorn","Ground/Rock",1,"grey",""],[112,"Rhydon","Ground/Rock",3,"grey",""],[113,"Chansey","Normal",0,"pink","C"],[114,"Tangela","Grass",0,"blue",""],[115,"Kangaskhan","Normal",0,"brown",""],[116,"Horsea","Water",1,"blue",""],[117,"Seadra","Water",3,"blue",""],[118,"Goldeen","Water",1,"white",""],[119,"Seaking","Water",3,"red",""],[120,"Staryu","Water",1,"brown",""],[121,"Starmie","Water/Psychic",3,"purple",""],[122,"Mr. Mime","Psychic/Fairy",0,"pink","C"],[123,"Scyther","Bug/Flying",0,"green","WC"],[124,"Jynx","Ice/Psychic",0,"red",""],[125,"Electabuzz","Electric",0,"yellow",""],[126,"Magmar","Fire",0,"red",""],[127,"Pinsir","Bug",0,"brown",""],[128,"Tauros","Normal",0,"brown",""],[129,"Magikarp","Water",1,"orange","C"],[130,"Gyarados","Water/Flying",3,"blue","C"],[131,"Lapras","Water/Ice",0,"blue","C"],[132,"Ditto","Normal",0,"purple","C"],[133,"Eevee","Normal",1,"brown","C"],[134,"Vaporeon","Water",3,"blue","C"],[135,"Jolteon","Electric",3,"yellow","C"],[136,"Flareon","Fire",3,"orange","C"],[137,"Porygon","Normal",0,"pink",""],[138,"Omanyte","Rock/Water",1,"blue","F"],[139,"Omastar","Rock/Water",3,"blue","F"],[140,"Kabuto","Rock/Water",1,"brown","F"],[141,"Kabutops","Rock/Water",3,"brown","F"],[142,"Aerodactyl","Rock/Flying",0,"grey","WF"],[143,"Snorlax","Normal",0,"blue","C"],[144,"Articuno","Ice/Flying",0,"blue","LWC"],[145,"Zapdos","Electric/Flying",0,"yellow","LWC"],[146,"Moltres","Fire/Flying",0,"orange","LWC"],[147,"Dratini","Dragon",1,"blue",""],[148,"Dragonair","Dragon",2,"blue",""],[149,"Dragonite","Dragon/Flying",3,"orange","WC"],[150,"Mewtwo","Psychic",0,"purple","LC"],[151,"Mew","Psychic",0,"pink","LC"]];
const GW_KANTO_LIST=GW_KANTO_RAW.map(r=>{
  const ts=r[2].split("/");
  const fl=r[5]||"";
  return {
    id:"pk_"+r[0],
    dex:r[0],
    name:r[1],
    types:ts,
    t1:ts[0],
    t2:ts[1]||"",
    evo:r[3],
    col:r[4],
    starter:fl.includes("S"),
    legend:fl.includes("L"),
    wings:fl.includes("W"),
    fossil:fl.includes("F"),
    iconic:fl.includes("C")
  };
});

function gwPokeFallbackSvg(p){
  const pal=GW_PK_TYPE_PAL[p.t1]||["#6366f1","#1e1b4b"];
  const num="#"+String(p.dex).padStart(3,"0");
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">'
    +'<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="'+pal[0]+'"/><stop offset="100%" stop-color="'+pal[1]+'"/></linearGradient></defs>'
    +'<rect width="120" height="120" rx="16" fill="url(#g)"/>'
    +'<circle cx="60" cy="54" r="32" fill="#fff" fill-opacity=".9" stroke="#111" stroke-width="4"/>'
    +'<path d="M28 54 A32 32 0 0 1 92 54 Z" fill="#ef4444" stroke="#111" stroke-width="4"/>'
    +'<line x1="28" y1="54" x2="92" y2="54" stroke="#111" stroke-width="5"/>'
    +'<circle cx="60" cy="54" r="10" fill="#fff" stroke="#111" stroke-width="4"/>'
    +'<text x="60" y="106" text-anchor="middle" font-family="Arial Black" font-size="15" fill="#fde047">'+num+'</text>'
    +'</svg>';
  return "data:image/svg+xml;base64,"+btoa(unescape(encodeURIComponent(svg)));
}

// Expandable Multi-Theme Registry
const GW_THEMES={
  classic:{
    id:"classic",name:"Classic Faces",emoji:"🧑",badge:"24 FACES",
    subtitle:"24 classic illustrated characters with balanced traits",
    itemNoun:"character",
    getItems(){return GW_CLASSIC_CHARS},
    renderUrl(item){
      const k="classic:"+item.id;
      if(_gwArtCache[k])return _gwArtCache[k];
      const u="data:image/svg+xml;base64,"+btoa(unescape(encodeURIComponent(gwRenderClassicFaceSvg(item))));
      _gwArtCache[k]=u;return u;
    },
    describeTraits(c){
      const t=[];
      t.push(c.gender==="f"?"Female":"Male");
      if(c.hair==="bald")t.push("Bald / Balding");
      else t.push({afro:"Afro Hair",pigtails:"Pigtails",short:"Short Hair",parted:"Parted Hair",bob:"Bob Hair",spiky:"Spiky Hair",curly:"Curly Hair",long:"Long Hair",braids:"Braided Hair"}[c.hair]||"Hair");
      if(c.glasses!=="none")t.push(c.glasses==="round"?"Round Glasses":"Square Glasses");
      if(c.hat!=="none")t.push("Headwear / Hat");
      if(c.beard!=="none")t.push(c.beard==="full"?"Full Beard":"Goatee");
      if(c.stache!=="none")t.push("Moustache");
      if(c.earrings)t.push("Earrings");
      if(c.rosy)t.push("Rosy Cheeks");
      if(c.freckles)t.push("Freckles");
      if(c.smile==="grin")t.push("Big Toothy Grin");
      return t;
    },
    quickQs:[
      {id:"glasses",label:"👓 Wearing glasses?",test:c=>c.glasses!=="none"},
      {id:"hat",label:"🎩 Wearing a hat / headwear?",test:c=>c.hat!=="none"},
      {id:"facial",label:"🧔 Has facial hair?",test:c=>c.beard!=="none"||c.stache!=="none"},
      {id:"bald",label:"🥚 Bald / balding?",test:c=>c.hair==="bald"},
      {id:"female",label:"👩 Female character?",test:c=>c.gender==="f"},
      {id:"earrings",label:"💎 Wearing earrings?",test:c=>!!c.earrings},
      {id:"blonde",label:"💛 Blonde hair?",test:c=>c.hairCol==="#facc15"||c.hairCol==="#eab308"},
      {id:"ginger",label:"🧡 Ginger / red hair?",test:c=>c.hairCol==="#ea580c"||c.hairCol==="#dc2626"},
      {id:"whitehair",label:"🤍 White / grey hair?",test:c=>c.hairCol==="#f1f5f9"||c.hairCol==="#f8fafc"||c.hairCol==="#e2e8f0"},
      {id:"rosy",label:"🌸 Rosy cheeks?",test:c=>!!c.rosy},
      {id:"freckles",label:"✨ Has freckles?",test:c=>!!c.freckles},
      {id:"grin",label:"😁 Showing teeth / big grin?",test:c=>c.smile==="grin"}
    ]
  },
  minecraft:{
    id:"minecraft",name:"Minecraft Blocks",emoji:"⛏️",badge:"64 BLOCKS!",
    subtitle:"Full stack of 64 isometric 3D blocks — fresh random board each round!",
    itemNoun:"block",
    subPools:[
      {id:"all",label:"🎲 All 64 Blocks"},
      {id:"over",label:"🌳 Overworld Only"},
      {id:"ores_util",label:"💎 Ores, Redstone & Utility"}
    ],
    getItems(subPool="all"){
      if(subPool==="over")return GW_MC_BLOCKS.filter(b=>b.dim==="over");
      if(subPool==="ores_util")return GW_MC_BLOCKS.filter(b=>b.ore||b.redstone||b.crafted);
      return GW_MC_BLOCKS;
    },
    renderUrl(item){
      const k="mc:"+item.id;
      if(_gwArtCache[k])return _gwArtCache[k];
      const u="data:image/svg+xml;base64,"+btoa(unescape(encodeURIComponent(gwRenderMcBlockSvg(item))));
      _gwArtCache[k]=u;return u;
    },
    describeTraits(b){
      const t=[];
      t.push(b.dim==="nether"?"Nether":(b.dim==="end"?"The End":"Overworld"));
      if(b.ore)t.push("Ore Block");
      if(b.light)t.push("Emits Light");
      if(b.crafted)t.push("Crafted Block");
      if(b.redstone)t.push("Redstone / Interactive");
      if(b.wood)t.push("Wooden");
      if(b.stone)t.push("Stone / Rock");
      if(b.red)t.push("Has Red");
      if(b.blue)t.push("Has Blue/Cyan");
      if(b.yellow)t.push("Has Yellow/Gold");
      if(b.green)t.push("Has Green");
      return t;
    },
    quickQs:[
      {id:"ore",label:"💎 Is it an Ore?",test:b=>!!b.ore},
      {id:"light",label:"💡 Does it emit light?",test:b=>!!b.light},
      {id:"crafted",label:"🔨 Crafted by a player?",test:b=>!!b.crafted},
      {id:"redstone",label:"⚡ Redstone / mechanical?",test:b=>!!b.redstone},
      {id:"netherend",label:"🔥 From the Nether or End?",test:b=>b.dim!=="over"},
      {id:"stone",label:"🪨 Stone / rock-based?",test:b=>!!b.stone},
      {id:"wood",label:"🪵 Made of wood?",test:b=>!!b.wood},
      {id:"green",label:"🟢 Has green on it?",test:b=>!!b.green},
      {id:"red",label:"🔴 Has red/pink on it?",test:b=>!!b.red},
      {id:"blue",label:"🔵 Has blue/cyan?",test:b=>!!b.blue},
      {id:"yellow",label:"🟡 Has yellow/gold?",test:b=>!!b.yellow}
    ]
  },
  pokemon:{
    id:"pokemon",name:"Pokémon · Kanto",emoji:"⚡",badge:"ALL 151!",
    subtitle:"All 151 Kanto Pokémon (#001–#151) with official artwork & traits!",
    itemNoun:"Pokémon",
    isPoke:true,
    subPools:[
      {id:"all",label:"🎲 All 151 Kanto"},
      {id:"iconic",label:"⭐ 45 Fan Faves"},
      {id:"p1",label:"#001–#075"},
      {id:"p2",label:"#076–#151"}
    ],
    getItems(subPool="all"){
      if(subPool==="iconic")return GW_KANTO_LIST.filter(p=>p.iconic);
      if(subPool==="p1")return GW_KANTO_LIST.filter(p=>p.dex<=75);
      if(subPool==="p2")return GW_KANTO_LIST.filter(p=>p.dex>=76);
      return GW_KANTO_LIST;
    },
    renderUrl(item){
      return "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/"+item.dex+".png";
    },
    fallbackUrl(item){
      const k="pkfb:"+item.dex;
      if(_gwArtCache[k])return _gwArtCache[k];
      const u=gwPokeFallbackSvg(item);
      _gwArtCache[k]=u;return u;
    },
    cardStyle(item){
      const pal=GW_PK_TYPE_PAL[item.t1]||["#6366f1","#1e1b4b"];
      return "--pk-c1:"+pal[0]+";--pk-c2:"+pal[1];
    },
    describeTraits(p){
      const t=["#"+String(p.dex).padStart(3,"0"),p.types.join(" / ")];
      if(p.types.length>1)t.push("Dual-Type");
      else t.push("Single-Type");
      if(p.evo===0)t.push("Doesn't Evolve");
      else if(p.evo===1)t.push("Base Stage (Can Evolve)");
      else if(p.evo===2)t.push("Middle Evolution");
      else t.push("Final Evolution");
      if(p.starter)t.push("Starter Family");
      if(p.legend)t.push("Legendary / Mythical");
      if(p.wings)t.push("Has Wings");
      if(p.fossil)t.push("Fossil Pokémon");
      t.push("Colour: "+p.col.charAt(0).toUpperCase()+p.col.slice(1));
      return t;
    },
    quickQs:[
      {id:"water",label:"💧 Water type?",test:p=>p.types.includes("Water")},
      {id:"fire",label:"🔥 Fire type?",test:p=>p.types.includes("Fire")},
      {id:"grass",label:"🌿 Grass type?",test:p=>p.types.includes("Grass")},
      {id:"electric",label:"⚡ Electric type?",test:p=>p.types.includes("Electric")},
      {id:"poison",label:"☠️ Poison type?",test:p=>p.types.includes("Poison")},
      {id:"flying",label:"🕊️ Flying type?",test:p=>p.types.includes("Flying")},
      {id:"psychic",label:"🔮 Psychic or Ghost?",test:p=>p.types.includes("Psychic")||p.types.includes("Ghost")},
      {id:"rockground",label:"🪨 Rock or Ground?",test:p=>p.types.includes("Rock")||p.types.includes("Ground")},
      {id:"normal",label:"⚪ Normal or Fighting?",test:p=>p.types.includes("Normal")||p.types.includes("Fighting")},
      {id:"dual",label:"🔀 Has 2 types (Dual-Type)?",test:p=>p.types.length>1},
      {id:"canevo",label:"🌱 Can it still evolve?",test:p=>p.evo===1||p.evo===2},
      {id:"final",label:"🏆 Fully evolved (Final stage)?",test:p=>p.evo===3},
      {id:"wings",label:"🪽 Has wings?",test:p=>!!p.wings},
      {id:"blue",label:"🔵 Mainly Blue?",test:p=>p.col==="blue"},
      {id:"redorg",label:"🔴 Red or Orange?",test:p=>p.col==="red"||p.col==="orange"},
      {id:"yellow",label:"🟡 Mainly Yellow?",test:p=>p.col==="yellow"},
      {id:"purppink",label:"🟣 Purple or Pink?",test:p=>p.col==="purple"||p.col==="pink"},
      {id:"green",label:"🟢 Mainly Green?",test:p=>p.col==="green"}
    ]
  },
  chifcrew:{
    id:"chifcrew",name:"CHIFCHAF Crew",emoji:"🎨",badge:"24 MASCOTS",
    subtitle:"24 quirky CHIFCHAF characters (auto-filtered in Child Mode!)",
    itemNoun:"character",
    getItems(){
      const safeOnly=(typeof chifIsFamilySafe==="function"&&chifIsFamilySafe());
      const pool=safeOnly?CHIF_AVATARS.filter(a=>a.safe):CHIF_AVATARS.filter(a=>a.cat!=="adult");
      return pool.slice(0,24);
    },
    renderUrl(item){return chifAvatarDataUrl(item.id)},
    describeTraits(a){
      const t=[];
      t.push(a.cat==="normal"?"Normal":(a.cat==="funny"?"Funny":"Unhinged"));
      if(a.ears)t.push("Animal Ears / Horns");
      if(a.hat)t.push("Hat / Headgear");
      if(a.face==="shades"||a.face==="nerd"||a.face==="visor")t.push("Glasses / Visor");
      if(a.tag)t.push("Has Label Tag");
      return t;
    },
    quickQs:[
      {id:"ears",label:"🐾 Has ears or horns?",test:a=>!!a.ears},
      {id:"hat",label:"🎩 Wearing a hat / prop?",test:a=>!!a.hat},
      {id:"glasses",label:"🕶️ Wearing shades / visor / glasses?",test:a=>["shades","nerd","visor","bandit"].includes(a.face)},
      {id:"tag",label:"🏷️ Has a bottom text tag?",test:a=>!!a.tag},
      {id:"funny",label:"😂 Is a Funny/Meme character?",test:a=>a.cat==="funny"},
      {id:"normal",label:"😎 Is a Normal/Chill character?",test:a=>a.cat==="normal"}
    ]
  }
};
const GW_THEME_LIST=["classic","minecraft","pokemon","chifcrew"];

function gwThemeMeta(id){return GW_THEMES[id]||GW_THEMES.classic}
function gwFindItem(themeId,itemId){
  const items=gwThemeMeta(themeId).getItems("all");
  return items.find(x=>x.id===itemId)||items[0];
}
function gwDraftBoardIds(themeId,boardSize,subPool="all"){
  const th=gwThemeMeta(themeId);
  let pool=th.getItems(subPool);
  if(!pool||!pool.length)pool=th.getItems("all");
  const target=Math.min(pool.length,boardSize===36?36:24);
  return gwShuffle(pool.map(x=>x.id)).slice(0,target);
}
function gwShuffle(arr){return CHIF.utils.shuffle(arr);}
function gwSeededShuffle(arr,seedStr){return CHIF.utils.seededShuffle(arr,seedStr);}

function gwStopAll(){
  gwUns.forEach(f=>{try{f()}catch(_){}});gwUns=[];
  if(gwPrivUnsub){try{gwPrivUnsub()}catch(_){};gwPrivUnsub=null}
  gwPrivRound=0;
  if(gwAiTimer){clearTimeout(gwAiTimer);gwAiTimer=null}
  gwAi=null;gwRoom="";gwHost=false;gwSyncErr=false;gwErr="";gwBusy=false;
  gwOnMeta={};gwOnPlayers={};gwOnState={};gwOnMarks={};gwMySecret="";
  gwMyDown={};gwFlipHistory=[];gwGuessMode=false;gwGuessConfirmId="";
  gwPickSelId="";gwInspectId="";gwLogOpen=false;gwRulesOpen=false;gwHideMyMyst=false;
  gwAskDraft="";gwAutoScrollKey="";gwRewardPaidKey="";
  gwScreen="";
}
function gwOpenGame(){
  H.clearOtherScreens();
  gwStopAll();
  gwScreen="home";
  gwRender();
}

function gwCurBoardTotal(){
  if(gwScreen==="ai-play"&&gwAi?.myOrder?.length)return gwAi.myOrder.length;
  if(gwScreen==="on-play"&&Array.isArray(gwOnState?.boardIds)&&gwOnState.boardIds.length)return gwOnState.boardIds.length;
  return 24;
}

function gwToggleMyTileInPlace(itemId,syncFn){
  const total=gwCurBoardTotal();
  const wasDown=!!gwMyDown[itemId];
  if(wasDown)delete gwMyDown[itemId];
  else gwMyDown[itemId]=true;
  gwFlipHistory.push({id:itemId,prev:wasDown});
  if(gwFlipHistory.length>60)gwFlipHistory.shift();
  window.CHIF_SFX?.play(wasDown?"cardFlip":"soft");
  const well=document.querySelector('.gw-well[data-gw-id="'+itemId+'"]');
  if(well)well.classList.toggle("down",!wasDown);
  const upCnt=total-Object.keys(gwMyDown).length;
  const elMyCnt=document.getElementById("gw-my-up-cnt");
  if(elMyCnt)elMyCnt.textContent=upCnt+" / "+total;
  const elMyPill=document.getElementById("gw-hud-my-cnt");
  if(elMyPill)elMyPill.textContent=upCnt+" up";
  if(typeof syncFn==="function")syncFn(upCnt);
}

function gwUpdateOppBackBoardInPlace(oppDownIdxMap,oppUpCount,total){
  const wells=document.querySelectorAll(".gw-opp-well[data-gw-opp-i]");
  if(!wells.length)return false;
  const tot=total||wells.length;
  wells.forEach(w=>{
    const idx=w.dataset.gwOppI;
    w.classList.toggle("down",Boolean(oppDownIdxMap&&oppDownIdxMap[idx]));
  });
  const elCnt=document.getElementById("gw-opp-up-cnt");
  if(elCnt)elCnt.textContent=oppUpCount+" / "+tot+" UP";
  const elHud=document.getElementById("gw-hud-opp-cnt");
  if(elHud)elHud.textContent=oppUpCount+" up";
  return true;
}

function gwPushMyMarksOnline(){
  if(!gwRoom||!H.uid)return;
  const st=gwOnState||{};
  const boardIds=Array.isArray(st.boardIds)&&st.boardIds.length?st.boardIds:gwDraftBoardIds(st.themeId||gwSetup.themeId,24,"all");
  const myOrder=gwSeededShuffle(boardIds,gwRoom+":r"+(st.round||1)+":"+H.uid);
  const downByIdx={};
  myOrder.forEach((cid,i)=>{if(gwMyDown[cid])downByIdx[String(i)]=true});
  const upCount=myOrder.length-Object.keys(downByIdx).length;
  set(ref(db,"rooms/"+gwRoom+"/bingoMarks/"+H.uid),{
    round:st.round||1,
    down:downByIdx,
    upCount,
    ts:Date.now()
  }).catch(()=>{});
}

function gwStartAiMatch(){
  if(gwAiTimer){clearTimeout(gwAiTimer);gwAiTimer=null}
  const th=gwThemeMeta(gwSetup.themeId);
  const ids=gwDraftBoardIds(th.id,gwSetup.boardSize||24,gwSetup.subPool||"all");
  const myOrder=gwShuffle(ids);
  const aiOrder=gwShuffle(ids);
  const mySecret=ids[Math.random()*ids.length|0];
  let aiSecret=ids[Math.random()*ids.length|0];
  if(aiSecret===mySecret&&ids.length>1)aiSecret=ids[(ids.indexOf(mySecret)+1)%ids.length];
  gwMyDown={};gwFlipHistory=[];gwGuessMode=false;gwGuessConfirmId="";
  gwPickSelId="";gwInspectId="";gwLogOpen=false;gwAskDraft="";gwHideMyMyst=false;
  gwAi={
    themeId:th.id,
    boardSize:ids.length,
    subPool:gwSetup.subPool||"all",
    round:1,
    bestOf:gwSetup.bestOf||3,
    wrongRule:gwSetup.wrongRule||"sudden",
    diff:gwSetup.aiDiff||"normal",
    phase:gwSetup.pickMode==="pick"?"pick":"play",
    myColor:"red",
    aiColor:"blue",
    myScore:0,
    aiScore:0,
    myOrder,
    aiOrder,
    mySecret:gwSetup.pickMode==="pick"?"":mySecret,
    aiSecret,
    aiRemaining:[...ids],
    aiDownIdx:{},
    aiAskedQs:[],
    turn:"me",
    pendingQ:null,
    lastAns:null,
    log:[],
    roundWinner:"",
    matchWinner:"",
    lastGuess:null
  };
  gwAutoScrollKey="";
  gwScreen="ai-play";
  window.CHIF_SFX?.play("start");
  gwRender();
}

function gwAiNextRound(){
  if(!gwAi)return;
  const g=gwAi;
  const ids=gwDraftBoardIds(g.themeId,g.boardSize||24,g.subPool||"all");
  const mySecret=ids[Math.random()*ids.length|0];
  let aiSecret=ids[Math.random()*ids.length|0];
  if(aiSecret===mySecret&&ids.length>1)aiSecret=ids[(ids.indexOf(mySecret)+1)%ids.length];
  gwMyDown={};gwFlipHistory=[];gwGuessMode=false;gwGuessConfirmId="";
  gwPickSelId="";gwInspectId="";gwLogOpen=false;gwAskDraft="";
  g.round++;
  g.phase=gwSetup.pickMode==="pick"?"pick":"play";
  g.myOrder=gwShuffle(ids);
  g.aiOrder=gwShuffle(ids);
  g.mySecret=gwSetup.pickMode==="pick"?"":mySecret;
  g.aiSecret=aiSecret;
  g.aiRemaining=[...ids];
  g.aiDownIdx={};
  g.aiAskedQs=[];
  g.turn=(g.round%2===1)?"me":"ai";
  g.pendingQ=null;g.lastAns=null;g.log=[];g.roundWinner="";g.lastGuess=null;
  gwAutoScrollKey="";
  gwRender();
  if(g.phase==="play"&&g.turn==="ai")gwScheduleAiTurn();
}

function gwScheduleAiTurn(){
  if(gwAiTimer){clearTimeout(gwAiTimer);gwAiTimer=null}
  gwAiTimer=setTimeout(()=>{
    gwAiTimer=null;
    if(!gwAi||gwScreen!=="ai-play"||gwAi.phase!=="play"||gwAi.turn!=="ai")return;
    const g=gwAi;
    const th=gwThemeMeta(g.themeId);
    const rem=g.aiRemaining;
    if(rem.length<=1||(rem.length===2&&Math.random()<(g.diff==="hard"?0.65:0.35))){
      const pickId=rem[Math.random()*rem.length|0];
      const ok=(pickId===g.mySecret);
      g.lastGuess={by:"ai",targetId:pickId,correct:ok,actualId:g.mySecret};
      if(ok){
        g.aiScore++;g.roundWinner="ai";
        const need=Math.ceil(g.bestOf/2);
        if(g.aiScore>=need){g.matchWinner="ai";g.phase="finished"}else g.phase="round_over";
        window.CHIF_SFX?.play("alarm");
      }else if(g.wrongRule==="sudden"){
        g.myScore++;g.roundWinner="me";
        const need=Math.ceil(g.bestOf/2);
        if(g.myScore>=need){g.matchWinner="me";g.phase="finished"}else g.phase="round_over";
        window.CHIF_SFX?.play("win");
      }else{
        g.aiRemaining=rem.filter(id=>id!==pickId);
        const idx=g.aiOrder.indexOf(pickId);
        if(idx>=0)g.aiDownIdx[String(idx)]=true;
        g.log.unshift({by:"ai",text:"Guessed "+gwFindItem(g.themeId,pickId).name+"!",ans:"WRONG"});
        g.turn="me";
        window.CHIF_SFX?.play("soft");
      }
      gwRender();return;
    }
    const remItems=rem.map(id=>gwFindItem(g.themeId,id));
    const unused=th.quickQs.filter(q=>!g.aiAskedQs.includes(q.id));
    let chosen=null;
    if(unused.length){
      const scored=unused.map(q=>{
        const yesCnt=remItems.filter(it=>q.test(it)).length;
        const noCnt=remItems.length-yesCnt;
        if(yesCnt===0||noCnt===0)return {q,score:999};
        return {q,score:Math.abs(yesCnt-noCnt)};
      }).filter(x=>x.score<999).sort((a,b)=>a.score-b.score);
      if(scored.length){
        const pickPool=g.diff==="easy"?scored:scored.slice(0,g.diff==="hard"?1:3);
        chosen=pickPool[Math.random()*pickPool.length|0].q;
      }
    }
    if(!chosen){
      const pickId=rem[Math.random()*rem.length|0];
      const ok=(pickId===g.mySecret);
      g.lastGuess={by:"ai",targetId:pickId,correct:ok,actualId:g.mySecret};
      if(ok){g.aiScore++;g.roundWinner="ai"}else{g.myScore++;g.roundWinner="me"}
      const need=Math.ceil(g.bestOf/2);
      g.phase=(g.myScore>=need||g.aiScore>=need)?"finished":"round_over";
      if(g.phase==="finished")g.matchWinner=g.myScore>=need?"me":"ai";
      window.CHIF_SFX?.play(g.roundWinner==="me"?"win":"alarm");
      gwRender();return;
    }
    g.aiAskedQs.push(chosen.id);
    g.pendingQ={by:"ai",qId:chosen.id,text:chosen.label};
    window.CHIF_SFX?.play("modal");
    gwRender();
  },1150);
}

function gwAiAnswerPlayerQ(qId,text){
  const g=gwAi;if(!g||g.phase!=="play"||g.turn!=="me")return;
  const th=gwThemeMeta(g.themeId);
  const aiItem=gwFindItem(g.themeId,g.aiSecret);
  let ans=null;
  const qObj=th.quickQs.find(q=>q.id===qId);
  if(qObj){
    ans=qObj.test(aiItem)?"YES":"NO";
  }else{
    const low=String(text||"").toLowerCase();
    const hit=th.quickQs.find(q=>low.includes(q.id)
      ||(q.id==="glasses"&&low.includes("glass"))
      ||(q.id==="hat"&&(low.includes("hat")||low.includes("cap")||low.includes("beanie")))
      ||(q.id==="facial"&&(low.includes("beard")||low.includes("moust")||low.includes("musta")))
      ||(q.id==="female"&&(low.includes("woman")||low.includes("girl")||low.includes("female")))
      ||(q.id==="bald"&&low.includes("bald"))
      ||(q.id==="earrings"&&low.includes("earring"))
      ||(q.id==="blonde"&&low.includes("blond"))
      ||(q.id==="ginger"&&(low.includes("ginger")||low.includes("red hair")))
      ||(q.id==="whitehair"&&(low.includes("white")||low.includes("grey")||low.includes("gray")))
      ||(q.id==="ore"&&low.includes("ore"))
      ||(q.id==="light"&&(low.includes("light")||low.includes("glow")))
      ||(q.id==="wood"&&low.includes("wood"))
      ||(q.id==="redstone"&&low.includes("redstone"))
      ||(q.id==="netherend"&&(low.includes("nether")||low.includes("end")))
      ||(q.id==="canevo"&&(low.includes("evolv")&&!low.includes("final")&&!low.includes("fully")))
      ||(q.id==="final"&&(low.includes("final")||low.includes("fully")))
      ||(q.id==="wings"&&(low.includes("wing")||low.includes("fly")))
      ||(q.id==="dual"&&(low.includes("dual")||low.includes("two type")||low.includes("2 type")))
      ||(q.id==="rockground"&&(low.includes("rock")||low.includes("ground")))
      ||(q.id==="purppink"&&(low.includes("purple")||low.includes("pink")))
      ||(q.id==="redorg"&&(low.includes("red")||low.includes("orange")))
    );
    if(hit)ans=hit.test(aiItem)?"YES":"NO";
    else ans=(aiItem.name.toLowerCase().includes(low.replace(/[^a-z]/g,""))&&low.length>2)?"YES":"NO";
  }
  g.lastAns={by:"ai",text,ans};
  g.log.unshift({by:"me",text,ans});
  g.turn="ai";
  window.CHIF_SFX?.play(ans==="YES"?"coin":"soft");
  gwRender();
  gwScheduleAiTurn();
}

function gwAiHandleMyAnswer(ans){
  const g=gwAi;if(!g||!g.pendingQ||g.pendingQ.by!=="ai")return;
  const th=gwThemeMeta(g.themeId);
  const qObj=th.quickQs.find(q=>q.id===g.pendingQ.qId);
  const wantYes=(ans==="YES");
  if(qObj){
    const nextRem=[];
    g.aiRemaining.forEach(id=>{
      const it=gwFindItem(g.themeId,id);
      const keep=(qObj.test(it)===wantYes);
      if(keep)nextRem.push(id);
      else{
        const idx=g.aiOrder.indexOf(id);
        if(idx>=0)g.aiDownIdx[String(idx)]=true;
      }
    });
    if(nextRem.length)g.aiRemaining=nextRem;
  }
  g.log.unshift({by:"ai",text:g.pendingQ.text,ans});
  g.lastAns={by:"me",text:g.pendingQ.text,ans};
  g.pendingQ=null;
  g.turn="me";
  window.CHIF_SFX?.play("cardFlip");
  gwRender();
}

async function gwGenRoomCode(){return CHIF.net.allocateRoomCode(8);}

async function gwOnCreateRoom(){
  if(gwBusy)return;
  if(!H.uid){gwErr="Firebase is still signing in — wait a second and tap again.";gwRender();return}
  gwBusy=true;gwErr="";gwRender();
  try{
    const p=await getProfile();
    const code=await gwGenRoomCode();
    const cfg={
      themeId:gwSetup.themeId||"classic",
      boardSize:gwSetup.boardSize===36?36:24,
      subPool:gwSetup.subPool||"all",
      pickMode:gwSetup.pickMode||"auto",
      wrongRule:gwSetup.wrongRule||"sudden",
      bestOf:gwSetup.bestOf||3,
      playStyle:gwSetup.playStyle==="inperson"?"inperson":"typed",
      turnFlow:gwSetup.turnFlow==="free"?"free":"turn"
    };
    await set(ref(db,"rooms/"+code+"/meta"),{
      gameType:"guesswho",hostUid:H.uid,createdAt:Date.now(),...cfg
    });
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    await set(ref(db,"rooms/"+code+"/bgState"),{
      phase:"waiting",round:0,themeId:cfg.themeId,cfg,order:[H.uid],
      seats:{[H.uid]:{color:"red",score:0,picked:false}},
      turnUid:H.uid,boardIds:[],pendingQ:null,log:[],lastGuess:null,
      roundWinnerUid:"",matchWinnerUid:"",revealedSecrets:null,evSeq:1
    });
    gwBusy=false;gwRoom=code;gwHost=true;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("guesswho",code,true,p);
    await gwOnSync(code,true);
  }catch(e){gwBusy=false;gwErr=e?.message||String(e);gwRender()}
  finally{gwBusy=false}
}

async function gwOnJoinRoom(rawCode){
  if(gwBusy)return;
  const code=String(rawCode||"").trim().toUpperCase().replace(/[^A-Z0-9]/g,"");
  if(code.length<4){gwErr="Enter a valid room code.";gwRender();return}
  gwBusy=true;gwErr="";gwRender();
  try{
    const p=await getProfile();
    const mSnap=await get(ref(db,"rooms/"+code+"/meta"));
    if(!mSnap.exists())throw Error("Room "+code+" not found.");
    const m=mSnap.val()||{};
    if(m.gameType!=="guesswho")throw Error("That code is for another game — use Quick Join!");
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    const [stSnap,pSnap]=await Promise.all([get(ref(db,"rooms/"+code+"/bgState")),get(ref(db,"rooms/"+code+"/players"))]);
    const st=stSnap.val()||{};
    const pls=pSnap.val()||{};
    const isHost=(m.hostUid===H.uid);
    if(st.phase==="closed"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid)).catch(()=>{});throw Error("That Guess Who? room closed.")}
    if(st.phase!=="waiting"&&!isHost&&!(st.order||[]).includes(H.uid)){await remove(ref(db,"rooms/"+code+"/players/"+H.uid)).catch(()=>{});throw Error("That match already started.")}
    if(Object.keys(pls).length>2&&!(st.order||[]).includes(H.uid)){await remove(ref(db,"rooms/"+code+"/players/"+H.uid)).catch(()=>{});throw Error("This Guess Who? room is full (2 players).")}
    gwRoom=code;gwHost=isHost;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("guesswho",code,isHost,p);
    await gwOnSync(code,isHost);
  }catch(e){gwBusy=false;gwErr=e?.message||String(e);gwRender()}
  finally{gwBusy=false}
}

function gwSubscribeMyPrivate(code,roundNum){
  if(!code||!roundNum||!H.uid)return;
  if(gwPrivRound===roundNum&&gwPrivUnsub)return;
  if(gwPrivUnsub){try{gwPrivUnsub()}catch(_){};gwPrivUnsub=null}
  gwPrivRound=roundNum;
  gwPrivUnsub=onValue(ref(db,"rooms/"+code+"/rounds/"+roundNum+"/private/"+H.uid),snap=>{
    const v=snap.val()||{};
    if(v.secretId&&v.secretId!==gwMySecret){
      gwMySecret=v.secretId;
      gwRender();
    }
  });
}

async function gwOnSync(code,isHost){
  gwUns.forEach(f=>{try{f()}catch(_){}});gwUns=[];
  if(gwPrivUnsub){try{gwPrivUnsub()}catch(_){};gwPrivUnsub=null}
  gwPrivRound=0;
  gwRoom=code;gwHost=isHost;gwSyncErr=false;gwErr="";
  gwScreen="on-lobby";
  gwUns.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()){gwRoomClosed();return}
    gwOnMeta=s.val()||{};
    gwRender();
  },()=>{gwSyncErr=true}));
  gwUns.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    gwOnPlayers=chifActivePlayersMap(s.val());
    if(gwHost&&gwOnState?.phase==="waiting")gwHostEnsureSeats();
    gwRender();
  },()=>{gwSyncErr=true}));
  gwUns.push(onValue(ref(db,"rooms/"+code+"/bgState"),s=>{
    if(!s.exists()){gwRoomClosed();return}
    const prev=gwOnState||{};
    const next=s.val()||{};
    if(next.phase==="closed"){gwRoomClosed();return}
    const roundChanged=(next.round&&next.round!==prev.round);
    gwOnState=next;
    if(roundChanged){
      gwMyDown={};gwFlipHistory=[];gwGuessMode=false;gwGuessConfirmId="";
      gwPickSelId="";gwMySecret="";gwAutoScrollKey="";gwRewardPaidKey="";
      gwPushMyMarksOnline();
    }
    if(next.round)gwSubscribeMyPrivate(code,next.round);
    if(next.phase==="waiting")gwScreen="on-lobby";
    else gwScreen="on-play";
    if(next.phase==="finished"&&next.matchWinnerUid){
      const mk="gw:"+code+":m"+(next.evSeq||next.round||1);
      if(gwRewardPaidKey!==mk){
        gwRewardPaidKey=mk;
        const winUid=next.matchWinnerUid;
        const order=Array.isArray(next.order)?next.order:Object.keys(gwOnPlayers);
        const scores={};
        order.forEach(id=>scores[id]=+(next.seats?.[id]?.score||0));
        if(typeof chifRewardFromScoreMap==="function"){
          chifRewardFromScoreMap("gw:"+code+":r"+(next.round||1),scores,order,"Guess Who?");
        }
        if(gwHost&&typeof bgRecordWin==="function"){
          const wp=gwOnPlayers[winUid];
          if(wp?.name)bgRecordWin(wp.name,"guesswho",wp.photo||"");
        }
      }
    }
    gwRender();
  },()=>{gwSyncErr=true}));
  gwUns.push(onValue(ref(db,"rooms/"+code+"/bingoMarks"),s=>{
    gwOnMarks=s.val()||{};
    const boardIds=Array.isArray(gwOnState?.boardIds)?gwOnState.boardIds:[];
    const total=boardIds.length||24;
    const myMark=gwOnMarks[H.uid];
    if(myMark&&myMark.round===gwOnState?.round&&!Object.keys(gwMyDown).length&&myMark.down&&boardIds.length){
      const myOrder=gwSeededShuffle(boardIds,code+":r"+(gwOnState.round||1)+":"+H.uid);
      Object.keys(myMark.down).forEach(i=>{if(myMark.down[i]&&myOrder[+i])gwMyDown[myOrder[+i]]=true});
    }
    const oppUid=(gwOnState?.order||[]).find(id=>id!==H.uid)||"";
    if(oppUid&&gwScreen==="on-play"){
      const om=gwOnMarks[oppUid];
      const downMap=(om&&om.round===gwOnState?.round&&om.down)?om.down:{};
      const upCnt=(om&&om.round===gwOnState?.round&&typeof om.upCount==="number")?om.upCount:total;
      if(!gwUpdateOppBackBoardInPlace(downMap,upCnt,total))gwRender();
    }
  }));
  gwUns.push(onValue(ref(db,"rooms/"+code+"/bgAction"),s=>{
    const act=s.val();
    if(!act||!act.type||gwActBusy||!gwRoom)return;
    chifFailoverRun("gw:"+code,act.byUid===H.uid,gwHost,async()=>{
      if(gwActBusy||!gwRoom)return;
      gwActBusy=true;
      try{
        await remove(ref(db,"rooms/"+code+"/bgAction")).catch(()=>{});
        await gwHostProcessAction(act);
      }finally{gwActBusy=false}
    });
  }));
  gwRender();
}

function gwRoomClosed(){
  clearSession();stopPresence();
  gwStopAll();
  gwScreen="home";gwErr="The Guess Who? room was closed.";
  gwRender();
}

async function gwHostEnsureSeats(){
  if(!gwHost||!gwRoom)return;
  const pids=Object.keys(gwOnPlayers||{}).slice(0,2);
  const st=gwOnState||{};
  if(st.phase!=="waiting")return;
  const seats={};
  pids.forEach((id,i)=>{
    seats[id]={color:i===0?"red":"blue",score:+(st.seats?.[id]?.score||0),picked:false};
  });
  await update(ref(db,"rooms/"+gwRoom+"/bgState"),{order:pids,seats}).catch(()=>{});
}

async function gwHostStartRound(resetScores=false){
  if(!gwHost||!gwRoom)return;
  const pids=Object.keys(gwOnPlayers||{}).slice(0,2);
  if(pids.length<2){gwErr="Need 2 players in the room to start!";gwRender();return}
  const st=gwOnState||{};
  const cfg=st.cfg||{themeId:gwOnMeta.themeId||"classic",boardSize:24,subPool:"all",pickMode:"auto",wrongRule:"sudden",bestOf:3};
  const themeId=cfg.themeId||gwOnMeta.themeId||"classic";
  const boardIds=gwDraftBoardIds(themeId,cfg.boardSize||24,cfg.subPool||"all");
  const nextRound=(+st.round||0)+1;
  const seats={};
  pids.forEach((id,i)=>{
    seats[id]={
      color:i===0?"red":"blue",
      score:resetScores?0:+(st.seats?.[id]?.score||0),
      picked:false
    };
  });
  await Promise.all(pids.map(id=>set(ref(db,"rooms/"+gwRoom+"/bingoMarks/"+id),{round:nextRound,down:{},upCount:boardIds.length,ts:Date.now()})));
  let phase="play";
  if(cfg.pickMode==="pick"){
    phase="pick";
    await Promise.all(pids.map(id=>remove(ref(db,"rooms/"+gwRoom+"/rounds/"+nextRound+"/private/"+id)).catch(()=>{})));
  }else{
    const s0=boardIds[Math.random()*boardIds.length|0];
    let s1=boardIds[Math.random()*boardIds.length|0];
    if(s1===s0&&boardIds.length>1)s1=boardIds[(boardIds.indexOf(s0)+1)%boardIds.length];
    await set(ref(db,"rooms/"+gwRoom+"/rounds/"+nextRound+"/private/"+pids[0]),{secretId:s0});
    await set(ref(db,"rooms/"+gwRoom+"/rounds/"+nextRound+"/private/"+pids[1]),{secretId:s1});
  }
  const starter=pids[(nextRound-1)%pids.length];
  await set(ref(db,"rooms/"+gwRoom+"/bgState"),{
    phase,round:nextRound,themeId,cfg,order:pids,seats,turnUid:starter,
    boardIds,pendingQ:null,lastAns:null,log:[],lastGuess:null,
    roundWinnerUid:"",matchWinnerUid:"",revealedSecrets:null,evSeq:(+st.evSeq||0)+1
  });
  window.CHIF_SFX?.play("start");
}

async function gwSendAction(payload){
  if(!gwRoom||!H.uid)return;
  const act={...payload,byUid:H.uid,ts:Date.now()};
  if(gwHost){await gwHostProcessAction(act);return}
  await set(ref(db,"rooms/"+gwRoom+"/bgAction"),act);
}

async function gwHostProcessAction(act){
  if(!gwRoom)return;
  const st=gwOnState||{};
  const order=Array.isArray(st.order)?st.order:[];
  const oppOf=id=>order.find(x=>x!==id)||"";

  if(act.type==="picked"&&st.phase==="pick"){
    const seats=JSON.parse(JSON.stringify(st.seats||{}));
    if(seats[act.byUid])seats[act.byUid].picked=true;
    const allPicked=order.length>=2&&order.every(id=>seats[id]?.picked);
    await update(ref(db,"rooms/"+gwRoom+"/bgState"),{
      seats,
      phase:allPicked?"play":"pick",
      evSeq:(+st.evSeq||0)+1
    });
    return;
  }

  if(act.type==="ask"&&st.phase==="play"&&st.turnUid===act.byUid&&!st.pendingQ){
    const txt=String(act.text||"").trim().slice(0,90);
    if(!txt)return;
    await update(ref(db,"rooms/"+gwRoom+"/bgState"),{
      pendingQ:{byUid:act.byUid,text:txt,ts:Date.now()},
      evSeq:(+st.evSeq||0)+1
    });
    return;
  }

  if(act.type==="answer"&&st.phase==="play"&&st.pendingQ&&st.pendingQ.byUid!==act.byUid){
    const ans=act.ans==="YES"?"YES":"NO";
    const log=[{byUid:st.pendingQ.byUid,text:st.pendingQ.text,ans,ts:Date.now()},...(Array.isArray(st.log)?st.log:[])].slice(0,30);
    await update(ref(db,"rooms/"+gwRoom+"/bgState"),{
      pendingQ:null,
      lastAns:{byUid:act.byUid,text:st.pendingQ.text,ans,ts:Date.now()},
      log,
      turnUid:act.byUid,
      evSeq:(+st.evSeq||0)+1
    });
    return;
  }

  if(act.type==="voice-pass"&&st.phase==="play"&&st.turnUid===act.byUid&&!st.pendingQ){
    const nxt=oppOf(act.byUid);
    if(!nxt)return;
    const log=[{byUid:act.byUid,text:"Asked out loud",ans:"PASS",ts:Date.now()},...(Array.isArray(st.log)?st.log:[])].slice(0,30);
    await update(ref(db,"rooms/"+gwRoom+"/bgState"),{
      lastAns:{byUid:act.byUid,text:"Turn passed (voice play)",ans:"PASS",ts:Date.now()},
      log,
      turnUid:nxt,
      evSeq:(+st.evSeq||0)+1
    });
    return;
  }

  const gwIsFreeMode=(st.cfg?.playStyle==="inperson"&&st.cfg?.turnFlow==="free");
  if(act.type==="guess"&&st.phase==="play"&&(gwIsFreeMode||st.turnUid===act.byUid)&&!st.pendingQ){
    const targetUid=oppOf(act.byUid);
    if(!targetUid)return;
    const [oppSecSnap,mySecSnap]=await Promise.all([
      get(ref(db,"rooms/"+gwRoom+"/rounds/"+st.round+"/private/"+targetUid)),
      get(ref(db,"rooms/"+gwRoom+"/rounds/"+st.round+"/private/"+act.byUid))
    ]);
    const actualId=oppSecSnap.val()?.secretId||"";
    const myActualId=mySecSnap.val()?.secretId||"";
    const correct=(Boolean(actualId)&&act.targetId===actualId);
    const wrongRule=st.cfg?.wrongRule||"sudden";
    const need=Math.ceil((+(st.cfg?.bestOf||3))/2);
    const seats=JSON.parse(JSON.stringify(st.seats||{}));

    if(correct||wrongRule==="sudden"){
      const winUid=correct?act.byUid:targetUid;
      if(seats[winUid])seats[winUid].score=(+seats[winUid].score||0)+1;
      const isMatchOver=(+(seats[winUid]?.score||0)>=need);
      await update(ref(db,"rooms/"+gwRoom+"/bgState"),{
        seats,
        phase:isMatchOver?"finished":"round_over",
        roundWinnerUid:winUid,
        matchWinnerUid:isMatchOver?winUid:"",
        lastGuess:{byUid:act.byUid,targetId:act.targetId,correct,actualId,ts:Date.now()},
        revealedSecrets:{[act.byUid]:myActualId,[targetUid]:actualId},
        evSeq:(+st.evSeq||0)+1
      });
    }else{
      const nm=gwFindItem(st.themeId,act.targetId).name;
      const log=[{byUid:act.byUid,text:"Guessed "+nm+"!",ans:"WRONG",ts:Date.now()},...(Array.isArray(st.log)?st.log:[])].slice(0,30);
      await update(ref(db,"rooms/"+gwRoom+"/bgState"),{
        log,
        lastAns:{byUid:act.byUid,text:"Wrong guess: "+nm+"! Turn passes.",ans:"WRONG",ts:Date.now()},
        lastGuess:{byUid:act.byUid,targetId:act.targetId,correct:false,actualId:"",ts:Date.now()},
        turnUid:targetUid,
        evSeq:(+st.evSeq||0)+1
      });
    }
  }
}

function gwImgTag(th,item,cls=""){
  const src=th.renderUrl(item);
  const fb=th.fallbackUrl?(' onerror="this.onerror=null;this.src=\''+th.fallbackUrl(item)+'\'"'):'';
  const st=th.cardStyle?(' style="'+th.cardStyle(item)+'"'):'';
  return '<img src="'+src+'" alt="'+esc(item.name)+'" loading="lazy"'+(cls?' class="'+cls+'"':'')+st+fb+'>';
}

function gwRender3dTabletop(opts){
  const {
    themeId,round,bestOf,phase,myColor,oppColor,myName,oppName,oppPhoto,
    myScore,oppScore,myOrder,mySecret,oppDownIdx,oppUpCount,
    isMyTurn,pendingQ,iNeedToAnswer,lastAns,log,lastGuess,
    roundWinner,matchWinner,revealedSecrets,isOnline,isHost,myPicked,
    playStyle="typed",turnFlow="turn"
  }=opts;
  const th=gwThemeMeta(themeId);
  const total=myOrder.length||24;
  const myUpCnt=total-Object.keys(gwMyDown).length;
  const myMystItem=mySecret?gwFindItem(themeId,mySecret):null;
  const isInPerson=(isOnline&&playStyle==="inperson");
  const isFreePlay=(isInPerson&&turnFlow==="free");
  const isStrictLock=(isInPerson&&turnFlow==="turn"&&phase==="play"&&!isMyTurn);

  let badgeCls="gw-turn-badge",badgeTxt="⏳ Waiting for "+esc(oppName)+"…";
  if(phase==="pick"){
    badgeCls="gw-turn-badge "+(myPicked?"":"mine");
    badgeTxt=myPicked?("✓ Locked! Waiting for "+esc(oppName)+"…"):"🖐️ Pick Your Secret "+th.itemNoun+"!";
  }else if(phase==="round_over"||phase==="finished"){
    const iWon=(roundWinner==="me");
    badgeCls="gw-turn-badge "+(iWon?"mine":"guess");
    badgeTxt=iWon?"🏆 You Won the Round!":"😬 "+esc(oppName)+" Won the Round!";
  }else if(gwGuessMode){
    badgeCls="gw-turn-badge guess";
    badgeTxt="🎯 GUESS MODE — Tap Their Mystery "+th.itemNoun+"!";
  }else if(isFreePlay){
    badgeCls="gw-turn-badge mine";
    badgeTxt="🔓 FREE PLAY — Talk & Flip Anytime!";
  }else if(iNeedToAnswer){
    badgeCls="gw-turn-badge ans";
    badgeTxt="💬 Answer "+esc(oppName)+"’s Question!";
  }else if(isStrictLock){
    badgeCls="gw-turn-badge";
    badgeTxt="🔒 "+esc(oppName)+"’s Turn — Board Locked";
  }else if(isMyTurn){
    badgeCls="gw-turn-badge mine";
    badgeTxt=isInPerson?"🗣️ YOUR TURN — Ask Out Loud & Flip!":"✨ YOUR TURN — Ask or Guess!";
  }

  const stickyHud='<div class="gw-sticky-hud">'
    +'<div class="gw-hud-row">'
      +'<span class="'+badgeCls+'">'+badgeTxt+'</span>'
      +'<span class="pill" style="margin:0;padding:3px 9px;font-size:11px;font-weight:900">R'+round+(bestOf>1?(' · '+myScore+'–'+oppScore+' (Bo'+bestOf+')'):'')+'</span>'
    +'</div>'
    +'<div class="gw-hud-row">'
      +'<div class="gw-counts-row">'
        +'<span class="gw-cnt-pill '+myColor+'">You: <b id="gw-hud-my-cnt">'+myUpCnt+' up</b></span>'
        +'<span class="gw-cnt-pill '+oppColor+'">'+esc(oppName)+': <b id="gw-hud-opp-cnt">'+oppUpCount+' up</b></span>'
      +'</div>'
      +'<div class="gw-jump-row">'
        +'<button type="button" class="gw-jump-btn" data-gw="jump-opp">👀 Opponent</button>'
        +'<button type="button" class="gw-jump-btn" data-gw="jump-my">🎯 My Board</button>'
      +'</div>'
    +'</div>'
  +'</div>';

  let oppCells="";
  for(let i=0;i<total;i++){
    const isDown=Boolean(oppDownIdx&&oppDownIdx[String(i)]);
    oppCells+='<div class="gw-opp-well'+(isDown?' down':'')+'" data-gw-opp-i="'+i+'"><div class="gw-opp-tile">?</div></div>';
  }
  const oppBoardHtml='<div id="gw-opp-anchor" class="gw-opp-zone">'
    +'<div class="gw-opp-hdr">'
      +'<div class="gw-opp-who">'
        +'<div class="gw-opp-av">'+(oppPhoto?'<img src="'+esc(oppPhoto)+'" alt="">':'🤖')+'</div>'
        +'<div><b>'+esc(oppName)+'’s Board</b><small>Live 3D Rear View · Scroll down for yours</small></div>'
      +'</div>'
      +'<span id="gw-opp-up-cnt" class="gw-cnt-pill '+oppColor+'">'+oppUpCount+' / '+total+' UP</span>'
    +'</div>'
    +'<div class="gw-opp-3d-wrap">'
      +'<div class="gw-opp-tray c-'+oppColor+'">'
        +'<div class="gw-opp-grid">'+oppCells+'</div>'
        +'<div class="gw-opp-myst-row"><span class="gw-opp-myst-slot">🕵️ Mystery Card: '+(revealedSecrets?.opp?esc(gwFindItem(themeId,revealedSecrets.opp).name):'HIDDEN ?')+'</span></div>'
      +'</div>'
    +'</div>'
  +'</div>';

  let dockHtml="";
  if(phase==="pick"){
    const selIt=gwPickSelId?gwFindItem(themeId,gwPickSelId):null;
    dockHtml='<div class="gw-action-dock">'
      +'<div class="gw-qa-banner"><small>SECRET MYSTERY PICK</small><b>'+(myPicked?('✓ You picked '+(myMystItem?esc(myMystItem.name):'your card')+'! Waiting for '+esc(oppName)+'…'):(selIt?('Selected: '+esc(selIt.name)+' — Tap Confirm below!'):('Tap any '+th.itemNoun+' on your board below to be your secret card!')))+'</b></div>'
      +(!myPicked?'<button type="button" class="btn" style="margin:0" data-gw="confirm-pick" '+(gwPickSelId?'':'disabled')+'>🔒 Lock In My Secret '+(selIt?esc(selIt.name):'Card')+'</button>':'')
    +'</div>';
  }else if(phase==="round_over"||phase==="finished"){
    const iWon=(roundWinner==="me");
    const mWin=(matchWinner==="me");
    const oppSecItem=revealedSecrets?.opp?gwFindItem(themeId,revealedSecrets.opp):null;
    const mySecItem=revealedSecrets?.me?gwFindItem(themeId,revealedSecrets.me):myMystItem;
    const guessInfo=lastGuess?(lastGuess.correct
      ?((lastGuess.by==="me"?"You":esc(oppName))+" nailed it by guessing "+esc(gwFindItem(themeId,lastGuess.targetId).name)+"!")
      :((lastGuess.by==="me"?"You":esc(oppName))+" guessed "+esc(gwFindItem(themeId,lastGuess.targetId).name)+" — WRONG! Sudden death!")):"";
    dockHtml='<div class="gw-action-dock" style="border-color:#fde047">'
      +'<div class="gw-qa-banner '+(iWon?'answer-yes':'answer-no')+'">'
        +'<small>'+(phase==="finished"?'MATCH COMPLETE':'ROUND '+round+' COMPLETE')+'</small>'
        +'<b>'+(phase==="finished"?(mWin?'👑 YOU WON THE MATCH!':'🏆 '+esc(oppName)+' WON THE MATCH!'):(iWon?'🎉 YOU WON ROUND '+round+'!':'💥 '+esc(oppName)+' WON ROUND '+round+'!'))+'</b>'
        +(guessInfo?'<div style="font-size:12.5px;margin-top:4px;opacity:.92">'+guessInfo+'</div>':'')
      +'</div>'
      +'<div class="gw-reveal-duel">'
        +'<div class="gw-rev-slot c-'+oppColor+'"><small>'+esc(oppName)+'’s Secret</small>'+(oppSecItem?(gwImgTag(th,oppSecItem,th.isPoke?'is-poke':'')+'<b>'+esc(oppSecItem.name)+'</b>'):'')+'</div>'
        +'<div class="gw-rev-slot c-'+myColor+'"><small>Your Secret</small>'+(mySecItem?(gwImgTag(th,mySecItem,th.isPoke?'is-poke':'')+'<b>'+esc(mySecItem.name)+'</b>'):'')+'</div>'
      +'</div>'
      +(!isOnline||isHost
        ?('<button type="button" class="btn" style="margin:0" data-gw="'+(phase==="finished"?'new-match':'next-round')+'">'+(phase==="finished"?'🔄 Play Rematch (Fresh Draft)':'➡️ Next Round (Fresh Draft · '+myScore+'–'+oppScore+')')+'</button>'
          +(isOnline?'<button type="button" class="btn ghost" style="margin:0" data-gw="back-lobby">⚙️ Change Theme / Settings in Lobby</button>':''))
        :'<div class="cg-wait-box">Waiting for Host to start the next round…</div>')
    +'</div>';
  }else if(iNeedToAnswer&&pendingQ){
    dockHtml='<div class="gw-action-dock" style="border-color:#38bdf8">'
      +'<div class="gw-qa-banner"><small>'+esc(oppName)+' ASKS YOU</small><b>“'+esc(pendingQ.text)+'”</b>'
      +(myMystItem?'<div style="font-size:11.5px;margin-top:4px;color:#bae6fd">Check your secret card: <b style="display:inline;font-size:12.5px;color:#fde047">'+esc(myMystItem.name)+'</b></div>':'')
      +'<div class="gw-yesno-row"><button type="button" class="gw-yes-btn" data-gw="ans-yes">✅ YES</button><button type="button" class="gw-no-btn" data-gw="ans-no">❌ NO</button></div>'
      +'</div>'
    +'</div>';
  }else if(pendingQ){
    dockHtml='<div class="gw-action-dock">'
      +'<div class="gw-qa-banner"><small>WAITING FOR ANSWER</small><b>You asked: “'+esc(pendingQ.text)+'”</b></div>'
    +'</div>';
  }else{
    const lastBanner=lastAns?('<div class="gw-qa-banner '+(lastAns.ans==="YES"?'answer-yes':(lastAns.ans==="NO"||lastAns.ans==="WRONG"?'answer-no':''))+'" style="padding:8px 10px">'
      +'<small>LATEST UPDATE</small><b style="font-size:14px">'+(lastAns.ans==="PASS"?esc(lastAns.text):(esc(lastAns.text)+' → '+(lastAns.ans==="YES"?'✅ YES':(lastAns.ans==="NO"?'❌ NO':'💥 WRONG'))))+'</b></div>'):'';
    if(isFreePlay){
      dockHtml='<div class="gw-action-dock">'
        +(gwGuessMode
          ?'<div class="gw-qa-banner" style="background:linear-gradient(135deg,#991b1b,#7c2d12);border-color:#fde047"><small>🎯 FINAL GUESS MODE</small><b>Tap the '+th.itemNoun+' on your board that you think is '+esc(oppName)+'’s secret!</b></div>'
          :'<div class="gw-qa-banner" style="background:linear-gradient(135deg,#065f46,#1e3a8a);border-color:#4ade80"><small>🗣️ IN-PERSON · 🔓 FREE PLAY</small><b style="font-size:14.5px">Talk out loud &amp; flip tiles anytime — hit Guess Who! whenever you’re ready!</b></div>')
        +'<button type="button" class="gw-guess-btn'+(gwGuessMode?' active':'')+'" style="width:100%" data-gw="toggle-guess">'+(gwGuessMode?'✕ Cancel Guess':'🎯 Guess Who! (Make Final Guess)')+'</button>'
      +'</div>';
    }else if(isInPerson){
      if(isMyTurn){
        dockHtml='<div class="gw-action-dock">'
          +(gwGuessMode
            ?'<div class="gw-qa-banner" style="background:linear-gradient(135deg,#991b1b,#7c2d12);border-color:#fde047"><small>🎯 FINAL GUESS MODE</small><b>Tap the '+th.itemNoun+' on your board that you think is '+esc(oppName)+'’s secret!</b></div>'
            :'<div class="gw-qa-banner"><small>🗣️ IN-PERSON · 🔒 TURN-BY-TURN</small><b style="font-size:15px">Ask '+esc(oppName)+' a question out loud, flip your tiles, then tap Next Turn!</b></div>')
          +'<div class="gw-turn-acts">'
            +'<button type="button" class="gw-pass-btn" style="background:linear-gradient(135deg,#16a34a,#065f46);border-color:#86efac;color:#ecfdf5" data-gw="voice-pass">✅ Next Turn ➡️</button>'
            +'<button type="button" class="gw-guess-btn'+(gwGuessMode?' active':'')+'" data-gw="toggle-guess">'+(gwGuessMode?'✕ Cancel Guess':'🎯 Guess Who!')+'</button>'
          +'</div>'
        +'</div>';
      }else{
        dockHtml='<div class="gw-action-dock" style="border-color:#f59e0b88">'
          +'<div class="cg-wait-box" style="margin:0;padding:11px;border-color:#f59e0b66">🔒 <b>'+esc(oppName)+'’s Turn</b> to ask out loud &amp; flip tiles.<br><small>Your board unlocks as soon as '+esc(oppName)+' taps <b>Next Turn</b>!</small></div>'
        +'</div>';
      }
    }else if(isMyTurn){
      dockHtml='<div class="gw-action-dock">'
        +lastBanner
        +(gwGuessMode
          ?'<div class="gw-qa-banner" style="background:linear-gradient(135deg,#991b1b,#7c2d12);border-color:#fde047"><small>🎯 FINAL GUESS MODE</small><b>Tap the '+th.itemNoun+' on your board that you think is '+esc(oppName)+'’s secret!</b></div>'
          :('<div class="gw-ask-row"><input id="gw-ask-inp" maxlength="90" value="'+esc(gwAskDraft)+'" placeholder="Ask a Yes/No question…"><button type="button" class="gw-ask-send" data-gw="ask-send">Ask</button></div>'
            +'<div class="gw-qchips">'+th.quickQs.map(q=>'<button type="button" class="gw-qchip" data-gw="qchip" data-qid="'+q.id+'">'+esc(q.label)+'</button>').join("")+'</div>'))
        +'<div class="gw-turn-acts">'
          +(isOnline?'<button type="button" class="gw-pass-btn" data-gw="voice-pass">🗣️ Asked Out Loud → Done</button>':'<button type="button" class="gw-pass-btn" data-gw="open-log">📜 Q&amp;A Log ('+log.length+')</button>')
          +'<button type="button" class="gw-guess-btn'+(gwGuessMode?' active':'')+'" data-gw="toggle-guess">'+(gwGuessMode?'✕ Cancel Guess':'🎯 Guess Who!')+'</button>'
        +'</div>'
      +'</div>';
    }else{
      dockHtml='<div class="gw-action-dock">'
        +lastBanner
        +'<div class="cg-wait-box" style="margin:0;padding:10px">⏳ <b>'+esc(oppName)+'</b> is thinking… You can still flip your tiles up or down anytime!</div>'
      +'</div>';
    }
  }

  const myTilesHtml=myOrder.map(cid=>{
    const item=gwFindItem(themeId,cid);
    const isDown=phase!=="pick"&&Boolean(gwMyDown[cid]);
    const isPicked=(phase==="pick"&&gwPickSelId===cid);
    const artStyle=th.cardStyle?(' style="'+th.cardStyle(item)+'"'):'';
    return '<div class="gw-well'+(isDown?' down':'')+(isPicked?' is-picked':'')+'" data-gw-id="'+cid+'">'
      +'<div class="gw-well-ghost"><span>'+esc(item.name)+'</span><small>Tap to raise</small></div>'
      +(isPicked?'<span class="gw-pick-check">✓ MINE</span>':'')
      +'<button type="button" class="gw-tile-zoom" data-gw="inspect" data-v="'+cid+'" aria-label="Zoom '+esc(item.name)+'">🔍</button>'
      +'<button type="button" class="gw-card-3d" data-gw="tile" data-v="'+cid+'" aria-label="'+esc(item.name)+'">'
        +'<div class="gw-card-face">'
          +'<div class="gw-card-art'+(th.isPoke?' is-poke':'')+'"'+artStyle+'>'
            +(th.isPoke?'<span class="gw-dex-tag">#'+String(item.dex).padStart(3,"0")+'</span>':'')
            +gwImgTag(th,item)
          +'</div>'
          +'<div class="gw-card-name">'+esc(item.name)+'</div>'
        +'</div>'
        +'<div class="gw-card-back">?</div>'
      +'</button>'
    +'</div>';
  }).join("");

  const mystStyle=(myMystItem&&th.cardStyle)?(' style="'+th.cardStyle(myMystItem)+'"'):'';
  const mystShelfHtml=myMystItem?(
    '<div class="gw-myst-shelf">'
      +'<div class="gw-myst-card'+(gwHideMyMyst?' hidden-peek':'')+(th.isPoke?' is-poke':'')+'"'+mystStyle+' data-gw="inspect" data-v="'+myMystItem.id+'">'
        +gwImgTag(th,myMystItem)
      +'</div>'
      +'<div class="gw-myst-info">'
        +'<small>YOUR SECRET MYSTERY '+th.itemNoun.toUpperCase()+'</small>'
        +'<b>'+(gwHideMyMyst?'••••••':esc(myMystItem.name))+'</b>'
        +'<span>'+esc(oppName)+' is trying to guess this card! Tap portrait to inspect traits.</span>'
      +'</div>'
      +'<div class="gw-myst-btns">'
        +'<button type="button" data-gw="toggle-hide">'+(gwHideMyMyst?'👁️ Show':'🙈 Hide')+'</button>'
        +'<button type="button" data-gw="inspect" data-v="'+myMystItem.id+'">🔍 Traits</button>'
      +'</div>'
    +'</div>'
  ):'';

  const myBoardHtml='<div id="gw-my-anchor" class="gw-my-3d-wrap">'
    +'<div class="gw-my-tray c-'+myColor+(gwGuessMode?' guess-mode':'')+(phase==="pick"?' pick-mode':'')+(isStrictLock?' is-locked':'')+'">'
      +'<div class="gw-tray-head">'
        +'<span class="gw-tray-title">'+(myColor==="red"?'🔴':'🔵')+' YOUR 3D BOARD · '+esc(th.name)+'</span>'
        +'<span id="gw-my-up-cnt" class="gw-tray-tip">'+myUpCnt+' / '+total+'</span>'
      +'</div>'
      +(isStrictLock?'<div class="gw-lock-strip">🔒 Board Locked — Wait for '+esc(oppName)+' to press Next Turn!</div>':'')
      +'<div class="gw-my-grid">'+myTilesHtml+'</div>'
      +mystShelfHtml
      +'<div class="gw-util-bar">'
        +'<button type="button" data-gw="undo-flip" '+(isStrictLock?'disabled':'')+'>↩️ Undo Flip</button>'
        +'<button type="button" data-gw="reset-up" '+(isStrictLock?'disabled':'')+'>🔄 All Up</button>'
        +(!isInPerson?'<button type="button" data-gw="open-log">📜 Q&amp;A Log ('+log.length+')</button>':'')
      +'</div>'
    +'</div>'
  +'</div>';

  let modalHtml="";
  if(gwInspectId){
    const it=gwFindItem(themeId,gwInspectId);
    const traits=th.describeTraits?th.describeTraits(it):[];
    const ist=th.cardStyle?(' style="'+th.cardStyle(it)+'"'):'';
    modalHtml='<div class="idg-modal" data-gw="close-modal"><div class="idg-modal-box" style="max-width:360px;text-align:center">'
      +'<div class="row"><h2>'+esc(it.name)+'</h2><span style="flex:1"></span><button type="button" class="chip" data-gw="close-modal">Close</button></div>'
      +'<div class="gw-insp-card'+(th.isPoke?' is-poke':'')+'"'+ist+'>'+gwImgTag(th,it)+'</div>'
      +(traits.length?'<div class="gw-trait-tags">'+traits.map(t=>'<span class="gw-trait-tag">'+esc(t)+'</span>').join("")+'</div>':'')
      +'<button type="button" class="btn ghost" style="margin:6px 0 0" data-gw="close-modal">Done</button>'
    +'</div></div>';
  }else if(gwGuessConfirmId){
    const it=gwFindItem(themeId,gwGuessConfirmId);
    const ist=th.cardStyle?(' style="width:170px;'+th.cardStyle(it)+'"'):' style="width:170px"';
    modalHtml='<div class="idg-modal" data-gw="close-modal"><div class="idg-modal-box" style="max-width:360px;text-align:center">'
      +'<small style="color:#fde047;font-weight:950;letter-spacing:1.5px">FINAL GUESS CONFIRMATION</small>'
      +'<h2 style="margin:4px 0 8px">Is '+esc(oppName)+'’s secret '+esc(it.name)+'?</h2>'
      +'<div class="gw-insp-card'+(th.isPoke?' is-poke':'')+'"'+ist+'>'+gwImgTag(th,it)+'</div>'
      +'<p class="idg-small">'+(opts.wrongRule==="sudden"?'⚠️ Sudden Death rules: If you are wrong, '+esc(oppName)+' wins the round immediately!':'If you are wrong, this card flips down and your turn ends.')+'</p>'
      +'<button type="button" class="btn" style="margin:6px 0" data-gw="commit-guess" data-v="'+it.id+'">🎯 Yes — Lock In '+esc(it.name)+'!</button>'
      +'<button type="button" class="btn ghost" style="margin:0" data-gw="close-modal">Cancel</button>'
    +'</div></div>';
  }else if(gwLogOpen){
    modalHtml='<div class="idg-modal" data-gw="close-modal"><div class="idg-modal-box">'
      +'<div class="row"><h2>📜 Q&amp;A Notebook</h2><span style="flex:1"></span><button type="button" class="chip" data-gw="close-modal">Close</button></div>'
      +(log.length
        ?log.map(e=>'<div class="idg-player" style="justify-content:space-between"><div><small style="color:#fde047;font-weight:900">'+(e.whoLabel||"")+'</small><b style="display:block;font-size:14px">'+esc(e.text)+'</b></div><span class="pill" style="margin:0;font-weight:950;background:'+(e.ans==="YES"?'#14532d':(e.ans==="NO"||e.ans==="WRONG"?'#7f1d1d':'#312e81'))+'">'+esc(e.ans)+'</span></div>').join("")
        :'<p class="idg-small">No questions logged yet. Ask a Yes/No question to build your deduction trail!</p>')
    +'</div></div>';
  }

  return stickyHud+'<div class="gw-table-scene">'+oppBoardHtml+dockHtml+myBoardHtml+'</div>'+modalHtml;
}

function gwMount(title,body,rightHtml=""){
  const sk="gw:"+gwScreen+(gwRoom?(":"+(gwOnState?.phase||"waiting")+":"+(gwOnState?.round||0)):"");
  renderToApp(sk,
    '<div class="row b-page-head"><button class="ib" data-gw="back" aria-label="Back">‹</button><h2>'+title+'</h2><span style="flex:1"></span>'+rightHtml+'</div>'
    +'<div class="b-flow">'+(gwErr?'<div class="idg-error">'+esc(gwErr)+'</div>':'')+body+'</div>'
    +(gwRulesOpen?gwRulesModalHtml():'')
  );
}

function gwRulesModalHtml(){
  if(typeof H.chifLang!=="undefined"&&H.chifLang==="fa"){
    return '<div class="idg-modal" data-gw="rules-close" data-i18n-skip="1"><div class="idg-modal-box">'
      +'<div class="row"><h2>🕵️ آموزش بازی حدس بزن کیه؟</h2><span style="flex:1"></span><button type="button" class="chip" data-gw="rules-close">بستن</button></div>'
      +'<div class="dx-rules-grid">'
      +'<div class="dx-rule-step"><span class="dx-rule-num">۱</span><div><b>کارت مخفی و بسته‌های متنوع</b><div class="idg-small">هر بازیکن یک کارت مخفی دارد. می‌توانی با چهره‌های کلاسیک، ۶۴ بلوک ماینکرفت، ۱۵۱ پوکمون یا شخصیت‌های چیف‌چف بازی کنی!</div></div></div>'
      +'<div class="dx-rule-step"><span class="dx-rule-num">۲</span><div><b>سؤال بله/خیر بپرس و کارت‌ها رو بخوابون</b><div class="idg-small">در نوبتت یک سؤال بله یا خیر بپرس (تایپی یا حضوری) و هر کارتی که به جواب نمی‌خورد را لمس کن تا بخوابد!</div></div></div>'
      +'<div class="dx-rule-step"><span class="dx-rule-num">۳</span><div><b>صفحه حریف را چک کن</b><div class="idg-small">بالای صفحه می‌توانی ببینی حریفت چند تا کارت دیگر باقی گذاشته!</div></div></div>'
      +'<div class="dx-rule-step"><span class="dx-rule-num">۴</span><div><b>حدس نهایی!</b><div class="idg-small">وقتی مطمئن شدی، دکمه <b>🎯 حدس بزن کیه!</b> را بزن و کارت مخفی حریف را انتخاب کن تا برنده شوی!</div></div></div>'
      +'</div></div></div>';
  }
  return '<div class="idg-modal" data-gw="rules-close"><div class="idg-modal-box">'
    +'<div class="row"><h2>🕵️ How to Play Guess Who?</h2><span style="flex:1"></span><button type="button" class="chip" data-gw="rules-close">Close</button></div>'
    +'<div class="dx-rules-grid">'
      +'<div class="dx-rule-step"><span class="dx-rule-num">1</span><div><b>Secret Mystery Cards &amp; Big Theme Pools</b><div class="idg-small">Big packs like <b>Minecraft Blocks (64)</b> and <b>Pokémon Kanto (151)</b> deal a fresh synchronized 24-card (or 36-card XL!) board every round. Both players see the same set in different shuffled positions!</div></div></div>'
      +'<div class="dx-rule-step"><span class="dx-rule-num">2</span><div><b>Ask Yes/No Questions &amp; Flip in 3D</b><div class="idg-small">Ask in-app (tap a theme trait or type your own) OR talk out loud in person and tap <b>Asked Out Loud → Done</b>. Tap tiles anytime to hinge them down in 3D!</div></div></div>'
      +'<div class="dx-rule-step"><span class="dx-rule-num">3</span><div><b>Scroll Up to Peek at Opponent’s Board</b><div class="idg-small">Your opponent’s compact 3D rear-view board sits right above yours — watch their tiles flip down live so you always know how close they are!</div></div></div>'
      +'<div class="dx-rule-step"><span class="dx-rule-num">4</span><div><b>Make the Final Guess!</b><div class="idg-small">When you’re sure, hit <b>🎯 Guess Who!</b> and tap their card. Nail it to win the round and earn Chifchaf Coins &amp; Board Game Ranks!</div></div></div>'
    +'</div>'
  +'</div></div>';
}

function gwThemeExtraOptionsHtml(themeId,boardSize,subPool,isLobby){
  const th=gwThemeMeta(themeId);
  const fullCnt=th.getItems("all").length;
  if(fullCnt<=24)return "";
  const actSize=isLobby?"lobby-bsize":"set-bsize";
  const actPool=isLobby?"lobby-subpool":"set-subpool";
  let subHtml="";
  if(Array.isArray(th.subPools)&&th.subPools.length){
    subHtml='<div class="chips" style="margin-top:8px">'+th.subPools.map(sp=>'<button type="button" class="chip'+(subPool===sp.id?' on':'')+'" data-gw="'+actPool+'" data-v="'+sp.id+'">'+esc(sp.label)+'</button>').join("")+'</div>';
  }
  return '<div class="sec"><h3><span>Board Size &amp; Pool</span><span>'+fullCnt+' Total in Pack</span></h3>'
    +'<div class="chips">'
      +'<button type="button" class="chip'+(boardSize!==36?' on':'')+'" data-gw="'+actSize+'" data-v="24">🎯 24 Cards (Classic Board)</button>'
      +'<button type="button" class="chip'+(boardSize===36?' on':'')+'" data-gw="'+actSize+'" data-v="36">🔥 36 Cards (XL Board)</button>'
    +'</div>'
    +subHtml
  +'</div>';
}

function gwRender(){
  if(!gwScreen)return;
  const rulesBtn='<button type="button" class="chip" data-gw="rules-open">❓ Rules</button>';
  const artSrc=window.CHIF_ART?.srcFor?.("guesswho")||"";

  if(gwScreen==="home"){
    const themeCards=GW_THEME_LIST.map(tid=>{
      const t=GW_THEMES[tid];
      return '<button type="button" class="gw-theme-card'+(gwSetup.themeId===tid?' on':'')+'" data-gw="set-theme" data-v="'+tid+'">'
        +'<span class="gw-theme-ico">'+t.emoji+'</span>'
        +'<b>'+esc(t.name)+'</b>'
        +'<span class="gw-theme-pill">'+esc(t.badge)+'</span>'
        +'<small>'+esc(t.subtitle)+'</small>'
      +'</button>';
    }).join("");

    gwMount("🕵️ Guess Who?",
      '<div class="gw-hero">'
        +(artSrc?'<div class="gw-hero-thumb"><img src="'+artSrc+'" alt="Guess Who"></div>':'')
        +'<div class="gw-hero-copy"><small>3D HINGED TABLETOP CLASSIC</small><b>GUESS WHO?</b><p>Real 3D Red &amp; Blue boards! Play Classic Faces, 64 Minecraft Blocks, All 151 Kanto Pokémon, or CHIFCHAF Crew.</p></div>'
      +'</div>'
      +'<div class="sec"><h3><span>Choose Theme Pack</span><span>4 Packs · 263 Cards!</span></h3><div class="gw-theme-grid">'+themeCards+'</div></div>'
      +gwThemeExtraOptionsHtml(gwSetup.themeId,gwSetup.boardSize,gwSetup.subPool,false)
      +'<div class="cg-mode-grid">'
        +'<button type="button" class="bg-mode-btn m-gw" data-gw="go-online"><span class="cg-m-ico">🌐</span><div><b>Online 1v1 (2 Phones)</b><small>Real-time synced 3D boards, private secret cards, in-app Q&amp;A or voice play!</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
        +'<button type="button" class="bg-mode-btn" style="background:linear-gradient(145deg,#4f46e5,#1e1b4b)" data-gw="go-ai"><span class="cg-m-ico">🤖</span><div><b>Solo vs Smart AI</b><small>Watch the AI flip down its 3D opponent board as it narrows down your secret!</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'</div>',
      rulesBtn
    );
    return;
  }

  if(gwScreen==="ai-setup"){
    const s=gwSetup;
    gwMount("🤖 Guess Who? · vs AI",
      '<div class="sec"><h3>Theme Pack</h3><div class="chips">'+GW_THEME_LIST.map(tid=>'<button type="button" class="chip'+(s.themeId===tid?' on':'')+'" data-gw="set-theme" data-v="'+tid+'">'+GW_THEMES[tid].emoji+' '+esc(GW_THEMES[tid].name)+'</button>').join("")+'</div></div>'
      +gwThemeExtraOptionsHtml(s.themeId,s.boardSize,s.subPool,false)
      +'<div class="sec"><h3>AI Difficulty</h3><div class="chips">'
        +[["easy","Chill"],["normal","Normal"],["hard","Clever"]].map(([k,l])=>'<button type="button" class="chip'+(s.aiDiff===k?' on':'')+'" data-gw="set-aidiff" data-v="'+k+'">'+l+'</button>').join("")
      +'</div></div>'
      +'<div class="sec"><h3>Series &amp; Rules</h3><div class="chips">'
        +[1,3,5].map(n=>'<button type="button" class="chip'+(s.bestOf===n?' on':'')+'" data-gw="set-bo" data-v="'+n+'">'+(n===1?'Single Match':'Best of '+n)+'</button>').join("")
      +'</div><div class="chips" style="margin-top:8px">'
        +'<button type="button" class="chip'+(s.pickMode==="auto"?' on':'')+'" data-gw="set-pick" data-v="auto">🎲 Auto Secret Card</button>'
        +'<button type="button" class="chip'+(s.pickMode==="pick"?' on':'')+'" data-gw="set-pick" data-v="pick">🖐️ Pick My Secret</button>'
      +'</div><div class="chips" style="margin-top:8px">'
        +'<button type="button" class="chip'+(s.wrongRule==="sudden"?' on':'')+'" data-gw="set-wrong" data-v="sudden">⚡ Wrong Guess = Instant Loss</button>'
        +'<button type="button" class="chip'+(s.wrongRule==="penalty"?' on':'')+'" data-gw="set-wrong" data-v="penalty">🛡️ Forgiving (Flip &amp; Pass)</button>'
      +'</div></div>'
      +'<button type="button" class="btn" data-gw="ai-start">🕵️ Start 3D Match vs AI</button>',
      rulesBtn
    );
    return;
  }

  if(gwScreen==="on-start"){
    gwMount("🌐 Guess Who? · Online",
      '<div class="idg-entry-hero"><span>ONLINE 1V1 · TWO PHONES</span><b>Play Across the Table or Anywhere</b><p>Each phone gets its own 3D Red or Blue board and private secret card — scroll up anytime to peek at your opponent’s tiles!</p></div>'
      +'<button type="button" class="btn" data-gw="on-hostform">Create a Room</button>'
      +'<button type="button" class="btn ghost" data-gw="on-joinform">Join with Room Code</button>',
      rulesBtn
    );
    return;
  }

  if(gwScreen==="on-hostform"||gwScreen==="on-joinform"){
    const isC=(gwScreen==="on-hostform");
    gwMount(isC?"Create Guess Who? Room":"Join Guess Who? Room",
      profileFieldHtml()
      +(isC
        ?('<div class="sec"><h3>Theme Pack</h3><div class="chips">'+GW_THEME_LIST.map(tid=>'<button type="button" class="chip'+(gwSetup.themeId===tid?' on':'')+'" data-gw="set-theme" data-v="'+tid+'">'+GW_THEMES[tid].emoji+' '+esc(GW_THEMES[tid].name)+'</button>').join("")+'</div></div>'
          +gwThemeExtraOptionsHtml(gwSetup.themeId,gwSetup.boardSize,gwSetup.subPool,false)
          +'<div class="sec"><h3>Online Play Style</h3><div class="chips">'
            +'<button type="button" class="chip'+(gwSetup.playStyle!=="inperson"?' on':'')+'" data-gw="set-pstyle" data-v="typed">💬 Typed Q&amp;A</button>'
            +'<button type="button" class="chip'+(gwSetup.playStyle==="inperson"?' on':'')+'" data-gw="set-pstyle" data-v="inperson">🗣️ In-Person (Talk)</button>'
          +'</div>'
          +(gwSetup.playStyle==="inperson"
            ?'<div class="chips" style="margin-top:8px"><button type="button" class="chip'+(gwSetup.turnFlow!=="free"?' on':'')+'" data-gw="set-tflow" data-v="turn">🔒 Turn-by-Turn (Press Next)</button><button type="button" class="chip'+(gwSetup.turnFlow==="free"?' on':'')+'" data-gw="set-tflow" data-v="free">🔓 Free Play (Flip Anytime)</button></div>'
            :'')
          +'</div>')
        :'<div class="sec idg-code-entry"><label class="idg-field">Room Code<input id="gw-code" maxlength="8" autocomplete="off" placeholder="e.g. AB12CD"></label></div>')
      +'<button type="button" class="btn" data-gw="'+(isC?'on-make':'on-join')+'" '+(gwBusy?'disabled':'')+'>'+(gwBusy?'Connecting…':(isC?'Create Room':'Join Room'))+'</button>',
      rulesBtn
    );
    return;
  }

  if(gwScreen==="on-lobby"){
    const st=gwOnState||{};
    const cfg=st.cfg||{themeId:gwOnMeta.themeId||"classic",boardSize:24,subPool:"all",pickMode:"auto",wrongRule:"sudden",bestOf:3};
    const pids=Object.keys(gwOnPlayers||{});
    const psHtml=pids.map((id,i)=>{
      const p=gwOnPlayers[id]||{};
      const col=i===0?"🔴 Red Board":"🔵 Blue Board";
      return '<div class="idg-player"><img class="idg-avatar" src="'+esc(p.photo||"")+'" alt=""><div><b>'+esc(p.name||"Player")+(id===H.uid?' (You)':'')+'</b><div class="idg-small">'+col+'</div></div></div>';
    }).join("");
    const pStyle=cfg.playStyle==="inperson"?"inperson":"typed";
    const tFlow=cfg.turnFlow==="free"?"free":"turn";
    const hostCfg=gwHost?(
      '<div class="sec"><h3>Theme Pack</h3><div class="chips">'+GW_THEME_LIST.map(tid=>'<button type="button" class="chip'+(cfg.themeId===tid?' on':'')+'" data-gw="lobby-theme" data-v="'+tid+'">'+GW_THEMES[tid].emoji+' '+esc(GW_THEMES[tid].name)+'</button>').join("")+'</div></div>'
      +gwThemeExtraOptionsHtml(cfg.themeId,cfg.boardSize||24,cfg.subPool||"all",true)
      +'<div class="sec"><h3>Online Play Style</h3>'
        +'<div class="chips">'
          +'<button type="button" class="chip'+(pStyle==="typed"?' on':'')+'" data-gw="lobby-pstyle" data-v="typed">💬 Typed Q&amp;A</button>'
          +'<button type="button" class="chip'+(pStyle==="inperson"?' on':'')+'" data-gw="lobby-pstyle" data-v="inperson">🗣️ In-Person (Talk)</button>'
        +'</div>'
        +(pStyle==="inperson"
          ?('<div class="chips" style="margin-top:8px">'
            +'<button type="button" class="chip'+(tFlow==="turn"?' on':'')+'" data-gw="lobby-tflow" data-v="turn">🔒 Turn-by-Turn (Press Next)</button>'
            +'<button type="button" class="chip'+(tFlow==="free"?' on':'')+'" data-gw="lobby-tflow" data-v="free">🔓 Free Play (Flip Anytime)</button>'
          +'</div><p class="idg-small" style="margin:7px 0 0">'+(tFlow==="turn"?'Strict turns: only the active player can flip tiles down until they press Next Turn.':'Free play: both players can flip tiles down &amp; guess anytime while talking!')+'</p>')
          :'<p class="idg-small" style="margin:7px 0 0">Type questions or tap Quick Traits — opponent taps Yes/No in-app.</p>')
      +'</div>'
      +'<div class="sec"><h3>Match Rules</h3>'
        +'<div class="chips">'+[1,3,5].map(n=>'<button type="button" class="chip'+(cfg.bestOf===n?' on':'')+'" data-gw="lobby-bo" data-v="'+n+'">'+(n===1?'Single Match':'Best of '+n)+'</button>').join("")+'</div>'
        +'<div class="chips" style="margin-top:8px">'
          +'<button type="button" class="chip'+(cfg.pickMode==="auto"?' on':'')+'" data-gw="lobby-pick" data-v="auto">🎲 Auto Secret Cards</button>'
          +'<button type="button" class="chip'+(cfg.pickMode==="pick"?' on':'')+'" data-gw="lobby-pick" data-v="pick">🖐️ Pick Your Own</button>'
        +'</div>'
        +'<div class="chips" style="margin-top:8px">'
          +'<button type="button" class="chip'+(cfg.wrongRule==="sudden"?' on':'')+'" data-gw="lobby-wrong" data-v="sudden">⚡ Wrong Guess = Instant Loss</button>'
          +'<button type="button" class="chip'+(cfg.wrongRule==="penalty"?' on':'')+'" data-gw="lobby-wrong" data-v="penalty">🛡️ Forgiving (Flip &amp; Pass)</button>'
        +'</div>'
      +'</div>'
      +'<button type="button" class="btn" data-gw="on-start-match" '+(pids.length<2?'disabled':'')+'>'+(pids.length<2?'Waiting for Opponent (1/2)…':'🚀 Start 3D Guess Who!')+'</button>'
    ):'<div class="cg-wait-box">⏳ Waiting for Host to choose theme &amp; start…<br><small>Theme: '+esc(gwThemeMeta(cfg.themeId).name)+' · '+(cfg.boardSize===36?'36 XL':'24 Classic')+' · '+(pStyle==="inperson"?(tFlow==="free"?'🗣️ In-Person (Free Play)':'🗣️ In-Person (Turn-by-Turn)'):'💬 Typed Q&amp;A')+'</small></div>';

    gwMount("🕵️ Guess Who? · Lobby",
      '<div class="cb-lobby-head"><small style="color:#fde047;font-weight:950;letter-spacing:1.6px">SHARE ROOM CODE</small><div class="idg-code">'+esc(gwRoom)+'</div><p class="idg-small" style="margin:0">2 Players · Your opponent can also join via 🔗 Quick Join!</p></div>'
      +'<div class="sec"><h3><span>Players</span><span>'+pids.length+' / 2</span></h3>'+psHtml+'</div>'
      +hostCfg
      +'<button type="button" class="btn ghost" data-gw="on-leave">Leave Room</button>',
      rulesBtn
    );
    return;
  }

  if(gwScreen==="ai-play"&&gwAi){
    const g=gwAi;
    const total=g.myOrder.length||24;
    const oppUp=total-Object.keys(g.aiDownIdx||{}).length;
    const body=gwRender3dTabletop({
      themeId:g.themeId,round:g.round,bestOf:g.bestOf,wrongRule:g.wrongRule,
      phase:g.phase,myColor:g.myColor,oppColor:g.aiColor,
      myName:H.savedProfile?.name||"You",oppName:"CHIF AI",oppPhoto:"",
      myScore:g.myScore,oppScore:g.aiScore,myOrder:g.myOrder,mySecret:g.mySecret,
      oppDownIdx:g.aiDownIdx,oppUpCount:oppUp,
      isMyTurn:g.turn==="me",
      pendingQ:g.pendingQ,
      iNeedToAnswer:Boolean(g.pendingQ&&g.pendingQ.by==="ai"),
      lastAns:g.lastAns,
      log:g.log.map(e=>({...e,whoLabel:e.by==="me"?"You asked":"CHIF AI asked"})),
      lastGuess:g.lastGuess,
      roundWinner:g.roundWinner,
      matchWinner:g.matchWinner,
      revealedSecrets:(g.phase==="round_over"||g.phase==="finished")?{me:g.mySecret,opp:g.aiSecret}:null,
      isOnline:false,isHost:true,myPicked:Boolean(g.mySecret),oppPicked:true
    });
    gwMount("🕵️ Guess Who? · vs AI",body,rulesBtn);
    gwMaybeAutoScroll("ai:"+g.round+":"+g.phase);
    return;
  }

  if(gwScreen==="on-play"){
    const st=gwOnState||{};
    const order=Array.isArray(st.order)?st.order:Object.keys(gwOnPlayers);
    const oppUid=order.find(id=>id!==H.uid)||"";
    const mySeat=st.seats?.[H.uid]||{color:"red",score:0,picked:false};
    const oppSeat=st.seats?.[oppUid]||{color:mySeat.color==="red"?"blue":"red",score:0,picked:false};
    const oppP=gwOnPlayers[oppUid]||{name:"Opponent",photo:""};
    const boardIds=Array.isArray(st.boardIds)&&st.boardIds.length?st.boardIds:gwDraftBoardIds(st.themeId||"classic",24,"all");
    const total=boardIds.length;
    const myOrder=gwSeededShuffle(boardIds,gwRoom+":r"+(st.round||1)+":"+H.uid);
    const oppMark=gwOnMarks[oppUid];
    const oppDownIdx=(oppMark&&oppMark.round===st.round&&oppMark.down)?oppMark.down:{};
    const oppUp=(oppMark&&oppMark.round===st.round&&typeof oppMark.upCount==="number")?oppMark.upCount:total;
    const revSec=st.revealedSecrets?{me:st.revealedSecrets[H.uid]||gwMySecret,opp:st.revealedSecrets[oppUid]||""}:null;

    const body=gwRender3dTabletop({
      themeId:st.themeId||"classic",round:st.round||1,bestOf:st.cfg?.bestOf||3,wrongRule:st.cfg?.wrongRule||"sudden",
      phase:st.phase||"play",myColor:mySeat.color||"red",oppColor:oppSeat.color||"blue",
      myName:gwOnPlayers[H.uid]?.name||H.savedProfile?.name||"You",
      oppName:oppP.name||"Opponent",oppPhoto:oppP.photo||"",
      myScore:+mySeat.score||0,oppScore:+oppSeat.score||0,
      myOrder,mySecret:gwMySecret,oppDownIdx,oppUpCount:oppUp,
      isMyTurn:st.turnUid===H.uid,
      pendingQ:st.pendingQ||null,
      iNeedToAnswer:Boolean(st.pendingQ&&st.pendingQ.byUid!==H.uid),
      lastAns:st.lastAns||null,
      log:(Array.isArray(st.log)?st.log:[]).map(e=>({...e,whoLabel:(e.byUid===H.uid?"You":(oppP.name||"Opponent"))+" asked"})),
      lastGuess:st.lastGuess?{...st.lastGuess,by:st.lastGuess.byUid===H.uid?"me":"opp"}:null,
      roundWinner:st.roundWinnerUid?(st.roundWinnerUid===H.uid?"me":"opp"):"",
      matchWinner:st.matchWinnerUid?(st.matchWinnerUid===H.uid?"me":"opp"):"",
      revealedSecrets:revSec,
      isOnline:true,isHost:gwHost,
      myPicked:Boolean(mySeat.picked),oppPicked:Boolean(oppSeat.picked),
      playStyle:st.cfg?.playStyle||"typed",
      turnFlow:st.cfg?.turnFlow||"turn"
    });
    gwMount("🕵️ Guess Who? · "+esc(gwRoom),body,rulesBtn);
    gwMaybeAutoScroll("on:"+gwRoom+":"+st.round+":"+st.phase);
  }
}

function gwMaybeAutoScroll(key){
  if(gwAutoScrollKey===key)return;
  if(!key.endsWith(":play"))return;
  gwAutoScrollKey=key;
  requestAnimationFrame(()=>{
    const el=document.getElementById("gw-my-anchor");
    if(el){
      const y=el.getBoundingClientRect().top+window.scrollY-135;
      window.scrollTo({top:Math.max(0,y),behavior:"smooth"});
    }
  });
}

CHIF.input.onInput(["#gw-ask-inp"],e=>{
  if(e.target.id==="gw-ask-inp")gwAskDraft=e.target.value;
},true);

document.addEventListener("keydown",e=>{
  if(e.target.id==="gw-ask-inp"&&e.key==="Enter"){
    e.preventDefault();
    document.querySelector("[data-gw='ask-send']")?.click();
  }
},true);

CHIF.input.onClick(["data-gw"],async e=>{
  const b=e.target.closest("[data-gw]");
  if(!b)return;
  const a=b.dataset.gw;
  if((a==="close-modal"||a==="rules-close")&&b.classList.contains("idg-modal")&&e.target!==b)return;
  e.preventDefault();e.stopImmediatePropagation();
  gwErr="";

  try{
    if(a==="rules-open"){gwRulesOpen=true;window.CHIF_SFX?.play("modal");gwRender();return}
    if(a==="rules-close"){gwRulesOpen=false;gwRender();return}
    if(a==="close-modal"){gwInspectId="";gwGuessConfirmId="";gwLogOpen=false;gwRender();return}

    if(a==="back"){
      if(gwRoom){
        if(!(await CHIF.ui.confirm(gwHost?"Leave and close this Guess Who? room for both players?":"Leave this Guess Who? room?")))return;
        const c=gwRoom,h=gwHost;
        clearSession();stopPresence();gwStopAll();
        if(h)await update(ref(db,"rooms/"+c+"/bgState"),{phase:"closed"}).catch(()=>{});
        else await remove(ref(db,"rooms/"+c+"/players/"+H.uid)).catch(()=>{});
        CHIF.nav.goHome();return;
      }
      if(gwScreen==="ai-play"||gwScreen==="ai-setup"||gwScreen==="on-start"){gwScreen="home";gwAi=null;gwRender();return}
      if(gwScreen==="on-hostform"||gwScreen==="on-joinform"){gwScreen="on-start";gwRender();return}
      gwStopAll();CHIF.nav.goHome();return;
    }

    if(a==="set-theme"){gwSetup.themeId=b.dataset.v||"classic";gwSetup.subPool="all";window.CHIF_SFX?.play("soft");gwRender();return}
    if(a==="set-bsize"){gwSetup.boardSize=+b.dataset.v===36?36:24;window.CHIF_SFX?.play("soft");gwRender();return}
    if(a==="set-subpool"){gwSetup.subPool=b.dataset.v||"all";window.CHIF_SFX?.play("soft");gwRender();return}
    if(a==="set-pstyle"){gwSetup.playStyle=b.dataset.v==="inperson"?"inperson":"typed";window.CHIF_SFX?.play("soft");gwRender();return}
    if(a==="set-tflow"){gwSetup.turnFlow=b.dataset.v==="free"?"free":"turn";window.CHIF_SFX?.play("soft");gwRender();return}
    if(a==="set-aidiff"){gwSetup.aiDiff=b.dataset.v||"normal";gwRender();return}
    if(a==="set-bo"){gwSetup.bestOf=+b.dataset.v||3;gwRender();return}
    if(a==="set-pick"){gwSetup.pickMode=b.dataset.v||"auto";gwRender();return}
    if(a==="set-wrong"){gwSetup.wrongRule=b.dataset.v||"sudden";gwRender();return}
    if(a==="go-online"){gwScreen="on-start";gwRender();return}
    if(a==="go-ai"){gwScreen="ai-setup";gwRender();return}
    if(a==="ai-start"){gwStartAiMatch();return}
    if(a==="on-hostform"){gwScreen="on-hostform";gwRender();return}
    if(a==="on-joinform"){gwScreen="on-joinform";gwRender();return}
    if(a==="on-make"){await gwOnCreateRoom();return}
    if(a==="on-join"){await gwOnJoinRoom(document.getElementById("gw-code")?.value||"");return}
    if(a==="on-leave"){
      const c=gwRoom,h=gwHost;
      clearSession();stopPresence();gwStopAll();
      if(h)await update(ref(db,"rooms/"+c+"/bgState"),{phase:"closed"}).catch(()=>{});
      else await remove(ref(db,"rooms/"+c+"/players/"+H.uid)).catch(()=>{});
      gwScreen="home";gwRender();return;
    }

    if(a==="lobby-theme"&&gwHost&&gwRoom){
      const cfg={...(gwOnState.cfg||{}),themeId:b.dataset.v||"classic",subPool:"all"};
      await update(ref(db,"rooms/"+gwRoom+"/meta"),{themeId:cfg.themeId});
      await update(ref(db,"rooms/"+gwRoom+"/bgState"),{themeId:cfg.themeId,cfg});
      return;
    }
    if(a==="lobby-bsize"&&gwHost&&gwRoom){
      const cfg={...(gwOnState.cfg||{}),boardSize:+b.dataset.v===36?36:24};
      await update(ref(db,"rooms/"+gwRoom+"/bgState"),{cfg});return;
    }
    if(a==="lobby-subpool"&&gwHost&&gwRoom){
      const cfg={...(gwOnState.cfg||{}),subPool:b.dataset.v||"all"};
      await update(ref(db,"rooms/"+gwRoom+"/bgState"),{cfg});return;
    }
    if(a==="lobby-pstyle"&&gwHost&&gwRoom){
      const cfg={...(gwOnState.cfg||{}),playStyle:b.dataset.v==="inperson"?"inperson":"typed"};
      await update(ref(db,"rooms/"+gwRoom+"/bgState"),{cfg});return;
    }
    if(a==="lobby-tflow"&&gwHost&&gwRoom){
      const cfg={...(gwOnState.cfg||{}),turnFlow:b.dataset.v==="free"?"free":"turn"};
      await update(ref(db,"rooms/"+gwRoom+"/bgState"),{cfg});return;
    }
    if(a==="lobby-bo"&&gwHost&&gwRoom){
      const cfg={...(gwOnState.cfg||{}),bestOf:+b.dataset.v||3};
      await update(ref(db,"rooms/"+gwRoom+"/bgState"),{cfg});return;
    }
    if(a==="lobby-pick"&&gwHost&&gwRoom){
      const cfg={...(gwOnState.cfg||{}),pickMode:b.dataset.v||"auto"};
      await update(ref(db,"rooms/"+gwRoom+"/bgState"),{cfg});return;
    }
    if(a==="lobby-wrong"&&gwHost&&gwRoom){
      const cfg={...(gwOnState.cfg||{}),wrongRule:b.dataset.v||"sudden"};
      await update(ref(db,"rooms/"+gwRoom+"/bgState"),{cfg});return;
    }
    if(a==="on-start-match"&&gwHost&&gwRoom){await gwHostStartRound(true);return}
    if(a==="next-round"){
      if(gwScreen==="ai-play")gwAiNextRound();
      else if(gwHost&&gwRoom)await gwHostStartRound(false);
      return;
    }
    if(a==="new-match"){
      if(gwScreen==="ai-play")gwStartAiMatch();
      else if(gwHost&&gwRoom)await gwHostStartRound(true);
      return;
    }
    if(a==="back-lobby"&&gwHost&&gwRoom){
      await update(ref(db,"rooms/"+gwRoom+"/bgState"),{phase:"waiting",pendingQ:null,lastAns:null,lastGuess:null,revealedSecrets:null});
      return;
    }

    if(a==="jump-opp"){
      const el=document.getElementById("gw-opp-anchor");
      if(el)el.scrollIntoView({behavior:"smooth",block:"start"});
      return;
    }
    if(a==="jump-my"){
      const el=document.getElementById("gw-my-anchor");
      if(el){
        const y=el.getBoundingClientRect().top+window.scrollY-120;
        window.scrollTo({top:Math.max(0,y),behavior:"smooth"});
      }
      return;
    }

    if(a==="tile"){
      const cid=b.dataset.v;if(!cid)return;
      const isOnline=(gwScreen==="on-play");
      const phase=isOnline?gwOnState?.phase:gwAi?.phase;
      if(phase==="pick"){
        const alreadyPicked=isOnline?Boolean(gwOnState?.seats?.[H.uid]?.picked):Boolean(gwAi?.mySecret);
        if(alreadyPicked)return;
        gwPickSelId=cid;window.CHIF_SFX?.play("soft");gwRender();return;
      }
      if(isOnline&&phase==="play"&&gwOnState?.cfg?.playStyle==="inperson"&&gwOnState?.cfg?.turnFlow!=="free"&&gwOnState?.turnUid!==H.uid){
        window.CHIF_SFX?.play("alarm");return;
      }
      if(gwGuessMode&&phase==="play"){
        if(gwMyDown[cid])return;
        gwGuessConfirmId=cid;window.CHIF_SFX?.play("modal");gwRender();return;
      }
      gwToggleMyTileInPlace(cid,isOnline?()=>gwPushMyMarksOnline():null);
      return;
    }

    if(a==="confirm-pick"&&gwPickSelId){
      const cid=gwPickSelId;gwPickSelId="";
      if(gwScreen==="ai-play"&&gwAi){
        gwAi.mySecret=cid;gwAi.phase="play";
        window.CHIF_SFX?.play("coin");gwRender();return;
      }
      if(gwScreen==="on-play"&&gwRoom&&gwOnState?.round){
        gwMySecret=cid;
        await set(ref(db,"rooms/"+gwRoom+"/rounds/"+gwOnState.round+"/private/"+H.uid),{secretId:cid});
        await gwSendAction({type:"picked"});
        window.CHIF_SFX?.play("coin");gwRender();return;
      }
    }

    if(a==="inspect"){gwInspectId=b.dataset.v||"";window.CHIF_SFX?.play("soft");gwRender();return}
    if(a==="toggle-hide"){gwHideMyMyst=!gwHideMyMyst;gwRender();return}
    if(a==="open-log"){gwLogOpen=true;window.CHIF_SFX?.play("modal");gwRender();return}
    if(a==="toggle-guess"){gwGuessMode=!gwGuessMode;window.CHIF_SFX?.play("soft");gwRender();return}

    if(a==="undo-flip"){
      if(gwScreen==="on-play"&&gwOnState?.phase==="play"&&gwOnState?.cfg?.playStyle==="inperson"&&gwOnState?.cfg?.turnFlow!=="free"&&gwOnState?.turnUid!==H.uid)return;
      const last=gwFlipHistory.pop();if(!last)return;
      const total=gwCurBoardTotal();
      if(last.prev)gwMyDown[last.id]=true;else delete gwMyDown[last.id];
      window.CHIF_SFX?.play("cardFlip");
      const well=document.querySelector('.gw-well[data-gw-id="'+last.id+'"]');
      if(well)well.classList.toggle("down",last.prev);
      const upCnt=total-Object.keys(gwMyDown).length;
      const elMyCnt=document.getElementById("gw-my-up-cnt");if(elMyCnt)elMyCnt.textContent=upCnt+" / "+total;
      const elMyPill=document.getElementById("gw-hud-my-cnt");if(elMyPill)elMyPill.textContent=upCnt+" up";
      if(gwScreen==="on-play")gwPushMyMarksOnline();
      return;
    }
    if(a==="reset-up"){
      if(gwScreen==="on-play"&&gwOnState?.phase==="play"&&gwOnState?.cfg?.playStyle==="inperson"&&gwOnState?.cfg?.turnFlow!=="free"&&gwOnState?.turnUid!==H.uid)return;
      const total=gwCurBoardTotal();
      gwMyDown={};gwFlipHistory=[];
      window.CHIF_SFX?.play("cardFlip");
      document.querySelectorAll(".gw-well.down").forEach(w=>w.classList.remove("down"));
      const elMyCnt=document.getElementById("gw-my-up-cnt");if(elMyCnt)elMyCnt.textContent=total+" / "+total;
      const elMyPill=document.getElementById("gw-hud-my-cnt");if(elMyPill)elMyPill.textContent=total+" up";
      if(gwScreen==="on-play")gwPushMyMarksOnline();
      return;
    }

    if(a==="qchip"){
      const qid=b.dataset.qid;
      const th=gwThemeMeta(gwScreen==="on-play"?gwOnState?.themeId:gwAi?.themeId);
      const q=th.quickQs.find(x=>x.id===qid);if(!q)return;
      gwAskDraft="";
      if(gwScreen==="ai-play"){gwAiAnswerPlayerQ(q.id,q.label);return}
      if(gwScreen==="on-play"){await gwSendAction({type:"ask",text:q.label});window.CHIF_SFX?.play("soft");return}
    }
    if(a==="ask-send"){
      const txt=(document.getElementById("gw-ask-inp")?.value||gwAskDraft||"").trim();
      if(!txt)return;
      gwAskDraft="";
      if(gwScreen==="ai-play"){gwAiAnswerPlayerQ("",txt);return}
      if(gwScreen==="on-play"){await gwSendAction({type:"ask",text:txt});window.CHIF_SFX?.play("soft");return}
    }
    if(a==="ans-yes"||a==="ans-no"){
      const ans=(a==="ans-yes")?"YES":"NO";
      if(gwScreen==="ai-play"){gwAiHandleMyAnswer(ans);return}
      if(gwScreen==="on-play"){await gwSendAction({type:"answer",ans});window.CHIF_SFX?.play(ans==="YES"?"coin":"soft");return}
    }
    if(a==="voice-pass"&&gwScreen==="on-play"){
      await gwSendAction({type:"voice-pass"});window.CHIF_SFX?.play("soft");return;
    }
    if(a==="commit-guess"){
      const tid=b.dataset.v;gwGuessConfirmId="";gwGuessMode=false;if(!tid)return;
      if(gwScreen==="ai-play"&&gwAi){
        const g=gwAi;
        const ok=(tid===g.aiSecret);
        g.lastGuess={by:"me",targetId:tid,correct:ok,actualId:g.aiSecret};
        const need=Math.ceil(g.bestOf/2);
        if(ok){
          g.myScore++;g.roundWinner="me";
          if(g.myScore>=need){g.matchWinner="me";g.phase="finished";if(typeof bgRecordWin==="function")bgRecordWin(H.savedProfile?.name||"Player","guesswho",H.savedProfile?.photo||"");}
          else g.phase="round_over";
          window.CHIF_SFX?.play("win");
        }else if(g.wrongRule==="sudden"){
          g.aiScore++;g.roundWinner="ai";
          if(g.aiScore>=need){g.matchWinner="ai";g.phase="finished"}else g.phase="round_over";
          window.CHIF_SFX?.play("alarm");
        }else{
          gwMyDown[tid]=true;
          g.log.unshift({by:"me",text:"Guessed "+gwFindItem(g.themeId,tid).name+"!",ans:"WRONG"});
          g.lastAns={by:"me",text:"Wrong guess! "+gwFindItem(g.themeId,tid).name+" flipped down.",ans:"WRONG"};
          g.turn="ai";
          window.CHIF_SFX?.play("alarm");
          gwRender();gwScheduleAiTurn();return;
        }
        gwRender();return;
      }
      if(gwScreen==="on-play"){
        await gwSendAction({type:"guess",targetId:tid});
        if(gwOnState?.cfg?.wrongRule==="penalty"){gwMyDown[tid]=true;gwPushMyMarksOnline()}
        window.CHIF_SFX?.play("reveal");return;
      }
    }
  }catch(err){
    gwErr=err?.message||String(err);
    gwRender();
  }
},true);



  return {
    id: "guesswho",
    kind: "gw",
    title: "Guess Who?",
    open: gwOpenGame,
    onSync: async (code, isHost) => { gwRoom = code; gwHost = isHost; return gwOnSync(code, isHost); },
    stopAll: gwStopAll,
    render: gwRender,
    getScreen: () => gwScreen,
    getRoom: () => gwRoom,
    isHost: () => gwHost,
    setError: (msg) => { gwErr = msg; gwRender(); },
    retrySync: () => { if(gwRoom && gwSyncErr){ gwSyncErr = false; gwOnSync(gwRoom, gwHost); return true; } return false; },
    getOfflineActivity: () => gwScreen === "ai-play" ? { status: "offline_game", gameName: "Guess Who?", room: "" } : null,
    extractTournamentResult: (ctx, h) => {
      if(gwRoom && gwOnState?.phase === "finished" && (gwOnState.matchWinnerUid || gwOnState.winnerUid)){
        const wUid = gwOnState.matchWinnerUid || gwOnState.winnerUid;
        const wNm = gwOnPlayers?.[wUid]?.name || "";
        const ord = h.normL([wNm, ...(gwOnState.order || []).map(id => gwOnPlayers?.[id]?.name)]);
        return { sig: "gw:" + gwRoom + ":" + (gwOnState.round || 1) + ":" + wUid, rankedNames: ord, winnerName: wNm, winTeam: h.eval2v2W(wNm), draw: false };
      }
      return null;
    }
  };

}
