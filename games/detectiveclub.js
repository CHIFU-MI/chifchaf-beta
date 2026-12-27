/* ============================================================================
   CHIFCHAF Lazy Game Module — detectiveclub (Phase 12 · v241)
   Loaded on demand via CHIF.loader.load('detectiveclub')
   ============================================================================ */
export function initGame(H){
  const CHIF = window.CHIF;
  const {
    db, ref, get, set, update, remove, onValue, BUILD, app, esc,
    CHIF_AVATARS, UNO_AV_COLORS, admGetVisibleSectionItems, admRenderHubButtonsHtml, admRenderModal,
    bgClearAnim, bgEsc, bgRecordWin, bgStopAi, cahStopAll, catShowToast,
    cgFlushFlights, cgHideRemoteDragDom, cgQueueFlight, cgStop, cgSyncRemoteDragDom,
    chifAcctAddCoins, chifAcctPersist, chifActivePlayersMap, chifApplyGameModeClasses,
    chifAvatarDataUrl, chifAwardMatchCoins, chifCoinSvg, chifFailoverRun, chifGetEcon,
    chifGetPackCost, chifGmFabHtml, chifGmRenderMenuModal, chifIsFamilySafe,
    chifIsPermErr, chifIsTvDevice, chifMergeLocalClaims, chifNormId, chifPreferTranslated,
    chifQrLobbyCardHtml, chifRewardFromMafia, chifRewardFromScoreMap, chifRewardFromScores,
    chifSaveLocalAcct, chifSaveLocalClaims, chifSetGameOrient, chifShowFamilyBlockedToast,
    chifSmartDirectJoin, chifStatsTrackRoom, chifUidJitterMs, clearSession, doStopAll,
    ek2TriggerFx, ekShuf, ekStopAll, ekUid, fsButtonsHtml, fsExit, getProfile, indStopAll,
    jhStopAll, profileFieldHtml, qgAwardLocalQuickGame, queueDraw, renderToApp,
    rkAutoRecordNamedWinner, rkOpenModal, rkRowsFor, saveSession, stopPresence, trackPresence,
    tvGroupSeats, tvLiveToggleBtnHtml, tvLobbyControlsHtml, tvPartyApplyClasses,
    tvPartyClearClasses, tvPartyCtrlBarHtml, tvPartyLobbyCardHtml, tvPartyLobbyRowHtml,
    tvPartySlotCardHtml, tvPartyTopbarHtml, tvResolveSides
  } = H;

// ============================================================================
// DETECTIVE CLUB — FULL OFFICIAL GAME (168 SURREAL EVIDENCE CARDS · 4–8P)
// Under 🃏 Cards · Online Multi-Device & Offline Pass & Play
// ============================================================================
var DC_EXTRA_CARDS=[
  [147,"#1a1026","#3d1d3a","#f5c542","pocketPortal"],
  [148,"#0c241f","#1e4a3d","#fde047","magForest"],
  [149,"#0c1933","#1e3a5f","#f59e0b","compassMoon"],
  [150,"#2b120d","#5c2416","#fbbf24","fireplaceDoor"],
  [151,"#111827","#312e81","#38bdf8","ravenWire"],
  [152,"#3b0d24","#7a1b43","#fde68a","velvetMask"],
  [153,"#172554","#3b82f6","#ef4444","cloudSteps"],
  [154,"#1c1033","#4c1d95","#7dd3fc","teacupGalaxy"],
  [155,"#1a2417","#365314","#eab308","keyLabyrinth"],
  [156,"#0b1324","#1e293b","#fde047","rainLamp"],
  [157,"#231710","#573620","#f5d0a9","chessHall"],
  [158,"#18181b","#3f3f46","#38bdf8","typeButterflies"],
  [159,"#0e2433","#1d4e66","#fbbf24","cageLighthouse"],
  [160,"#1e1b4b","#4338ca","#f8fafc","bowlerSky"],
  [161,"#26140c","#6b2d14","#fca5a5","waxTrain"],
  [162,"#2e1036","#6b21a8","#f5c542","violinStairs"],
  [163,"#141e2e","#2c4257","#fbbf24","clockOwl"],
  [164,"#092920","#115e59","#6ee7b7","monoclePrism"],
  [165,"#3a0a16","#881337","#fde047","velvetCurtain"],
  [166,"#0f172a","#334155","#60a5fa","inkStorm"],
  [167,"#3b1512","#9a3412","#fde68a","marsTicket"],
  [168,"#14121f","#2e294e","#e6b85c","topHatMirror"]
];
var DC_DECK_IDS=[...Array.from({length:146},(_,i)=>i+1),...DC_EXTRA_CARDS.map(c=>c[0])]; // Exactly 168 Evidence Cards!
var DC_WORD_IDEAS=[
  "Silence","Trap","Betrayal","Journey","Illusion","Escape","Midnight","Treasure","Shadow","Miracle",
  "Storm","Memory","Secret","Freedom","Disguise","Danger","Flight","Mystery","Time","Magic",
  "Loneliness","Crown","Fire","Ocean","Dream","Mask","Labyrinth","Gravity","Echo","Destiny"
];

function dcCardSvg(cardId){
  const n=+cardId||1;
  if(n<=146){const dxApi=CHIF.loader.get("dixit");if(dxApi&&typeof dxApi.cardSvg==="function")return dxApi.cardSvg(n);}
  const meta=DC_EXTRA_CARDS.find(c=>c[0]===n)||DC_EXTRA_CARDS[0];
  const [id,c1,c2,ac,scene]=meta;
  const g="dcg"+id;
  let art="";
  switch(scene){
    case"pocketPortal":
      art=`<circle cx="100" cy="148" r="64" fill="none" stroke="${ac}" stroke-width="7"/>
        <circle cx="100" cy="148" r="54" fill="#09071a"/>
        <circle cx="100" cy="148" r="36" fill="#7c3aed" opacity=".55"/>
        <circle cx="100" cy="148" r="18" fill="#fde68a"/>
        <rect x="92" y="64" width="16" height="20" rx="4" fill="${ac}"/>
        <circle cx="100" cy="56" r="10" fill="none" stroke="${ac}" stroke-width="4"/>
        <line x1="100" y1="148" x2="100" y2="110" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="100" y1="148" x2="128" y2="156" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>`;
      break;
    case"magForest":
      art=`<path d="M0 245 Q55 215 110 238 T200 230 L200 290 L0 290Z" fill="#061411"/>
        <polygon points="34,242 54,148 74,242" fill="#134e4a"/><polygon points="132,240 156,136 180,240" fill="#115e59"/>
        <line x1="128" y1="176" x2="168" y2="226" stroke="${ac}" stroke-width="12" stroke-linecap="round"/>
        <circle cx="96" cy="134" r="46" fill="#6ee7b7" fill-opacity=".24" stroke="${ac}" stroke-width="7"/>
        <circle cx="88" cy="126" r="14" fill="#fde047" opacity=".85"/>`;
      break;
    case"compassMoon":
      art=`<circle cx="100" cy="136" r="62" fill="#102542" stroke="${ac}" stroke-width="6"/>
        <polygon points="100,82 114,136 100,190 86,136" fill="${ac}"/>
        <polygon points="46,136 100,122 154,136 100,150" fill="#e2e8f0" opacity=".85"/>
        <circle cx="100" cy="136" r="9" fill="#ef4444"/>
        <path d="M0 232 Q100 198 200 232 L200 290 L0 290Z" fill="#081224"/>`;
      break;
    case"fireplaceDoor":
      art=`<rect x="34" y="94" width="132" height="176" rx="14" fill="#3b190f" stroke="${ac}" stroke-width="4"/>
        <path d="M58 270 L58 154 A42 42 0 0 1 142 154 L142 270 Z" fill="#090714"/>
        <path d="M74 270 Q100 180 126 270 Z" fill="#f97316" opacity=".85"/>
        <path d="M84 270 Q100 212 116 270 Z" fill="#fde047"/>
        <circle cx="100" cy="138" r="14" fill="#38bdf8" opacity=".75"/>`;
      break;
    case"ravenWire":
      art=`<circle cx="144" cy="82" r="34" fill="#fef08a" opacity=".85"/>
        <line x1="0" y1="168" x2="200" y2="152" stroke="#94a3b8" stroke-width="2.5"/>
        <line x1="0" y1="196" x2="200" y2="180" stroke="#94a3b8" stroke-width="2"/>
        <ellipse cx="96" cy="144" rx="28" ry="18" fill="#09090b"/>
        <circle cx="116" cy="126" r="14" fill="#09090b"/>
        <polygon points="128,124 146,130 128,134" fill="${ac}"/>
        <circle cx="120" cy="124" r="3" fill="#fde047"/>
        <path d="M70 148 L42 174 L78 158Z" fill="#09090b"/>`;
      break;
    case"velvetMask":
      art=`<path d="M26 122 C26 88 174 88 174 122 C174 166 134 180 100 154 C66 180 26 166 26 122Z" fill="${ac}" stroke="#fff" stroke-width="3"/>
        <ellipse cx="68" cy="128" rx="18" ry="11" fill="#1e0814"/>
        <ellipse cx="132" cy="128" rx="18" ry="11" fill="#1e0814"/>
        <line x1="162" y1="146" x2="184" y2="256" stroke="${ac}" stroke-width="7" stroke-linecap="round"/>
        <path d="M100 94 L88 54 L100 68 L112 50 Z" fill="#f43f5e"/>`;
      break;
    case"cloudSteps":
      art=`<circle cx="56" cy="196" r="34" fill="#e2e8f0"/><circle cx="102" cy="186" r="42" fill="#f8fafc"/><circle cx="148" cy="198" r="32" fill="#e2e8f0"/>
        <ellipse cx="72" cy="192" rx="10" ry="16" fill="${ac}" transform="rotate(-18 72 192)"/>
        <ellipse cx="114" cy="166" rx="10" ry="16" fill="${ac}" transform="rotate(12 114 166)"/>
        <ellipse cx="96" cy="122" rx="9" ry="14" fill="${ac}" opacity=".85" transform="rotate(-10 96 122)"/>`;
      break;
    case"teacupGalaxy":
      art=`<ellipse cx="100" cy="168" rx="64" ry="18" fill="#e2e8f0"/>
        <path d="M46 146 L154 146 C150 202 132 214 100 214 C68 214 50 202 46 146Z" fill="#f8fafc" stroke="${ac}" stroke-width="3"/>
        <path d="M150 156 C174 156 174 190 144 192" fill="none" stroke="#f8fafc" stroke-width="7"/>
        <ellipse cx="100" cy="146" rx="54" ry="15" fill="#1e1b4b"/>
        <circle cx="100" cy="108" r="24" fill="${ac}" opacity=".55"/>
        <circle cx="84" cy="86" r="4" fill="#fde047"/><circle cx="122" cy="96" r="3.5" fill="#f472b6"/>`;
      break;
    case"keyLabyrinth":
      art=`<rect x="34" y="76" width="132" height="132" rx="12" fill="none" stroke="${ac}" stroke-width="4" opacity=".45"/>
        <rect x="54" y="96" width="92" height="92" rx="8" fill="none" stroke="${ac}" stroke-width="3" opacity=".6"/>
        <circle cx="100" cy="108" r="24" fill="none" stroke="${ac}" stroke-width="7"/>
        <line x1="100" y1="132" x2="100" y2="230" stroke="${ac}" stroke-width="8" stroke-linecap="round"/>
        <line x1="100" y1="196" x2="124" y2="196" stroke="${ac}" stroke-width="7" stroke-linecap="round"/>
        <line x1="100" y1="216" x2="118" y2="216" stroke="${ac}" stroke-width="7" stroke-linecap="round"/>`;
      break;
    case"rainLamp":
      art=`<line x1="100" y1="92" x2="100" y2="286" stroke="#334155" stroke-width="8"/>
        <polygon points="82,92 118,92 110,64 90,64" fill="${ac}"/>
        <polygon points="100,92 22,286 178,286" fill="${ac}" opacity=".18"/>
        <circle cx="100" cy="78" r="12" fill="#fff"/>
        <g stroke="#93c5fd" stroke-width="2" opacity=".6"><line x1="34" y1="40" x2="26" y2="70"/><line x1="154" y1="56" x2="146" y2="86"/><line x1="62" y1="130" x2="54" y2="160"/><line x1="142" y1="146" x2="134" y2="176"/></g>`;
      break;
    case"chessHall":
      art=`<path d="M24 286 L62 180 L138 180 L176 286Z" fill="${ac}" opacity=".25"/>
        <path d="M78 214 L122 214 L112 134 L88 134Z" fill="#09090b" stroke="${ac}" stroke-width="3"/>
        <circle cx="100" cy="112" r="22" fill="#09090b" stroke="${ac}" stroke-width="3"/>
        <line x1="100" y1="68" x2="100" y2="92" stroke="${ac}" stroke-width="5"/>
        <line x1="88" y1="78" x2="112" y2="78" stroke="${ac}" stroke-width="5"/>`;
      break;
    case"typeButterflies":
      art=`<rect x="38" y="168" width="124" height="66" rx="12" fill="#1e293b" stroke="#94a3b8" stroke-width="3"/>
        <rect x="58" y="114" width="84" height="62" rx="4" fill="#fbf3df"/>
        <path d="M84 96 C64 76 62 112 86 106 C64 114 70 132 88 112Z" fill="${ac}"/>
        <path d="M90 96 C110 76 112 112 88 106 C110 114 104 132 86 112Z" fill="${ac}"/>
        <path d="M132 68 C118 52 116 80 134 76 C118 82 122 96 136 80Z" fill="#fde047"/>
        <path d="M136 68 C150 52 152 80 134 76 C150 82 146 96 132 80Z" fill="#fde047"/>`;
      break;
    case"cageLighthouse":
      art=`<path d="M56 196 L56 126 A44 44 0 0 1 144 126 L144 196 Z" fill="none" stroke="${ac}" stroke-width="4"/>
        <line x1="78" y1="88" x2="78" y2="196" stroke="${ac}" stroke-width="2.5"/>
        <line x1="100" y1="82" x2="100" y2="196" stroke="${ac}" stroke-width="2.5"/>
        <line x1="122" y1="88" x2="122" y2="196" stroke="${ac}" stroke-width="2.5"/>
        <rect x="86" y="138" width="28" height="58" fill="#f8fafc"/><circle cx="100" cy="130" r="10" fill="#fde047"/>
        <polygon points="100,130 198,96 198,162" fill="#fde047" opacity=".28"/>`;
      break;
    case"bowlerSky":
      art=`<g fill="#09090b" stroke="${ac}" stroke-width="2.5">
        <ellipse cx="64" cy="116" rx="34" ry="10"/><path d="M40 114 A24 24 0 0 1 88 114Z"/>
        <ellipse cx="142" cy="158" rx="32" ry="9"/><path d="M120 156 A22 22 0 0 1 164 156Z"/>
        <ellipse cx="86" cy="212" rx="38" ry="11"/><path d="M58 210 A28 28 0 0 1 114 210Z"/>
      </g>`;
      break;
    case"waxTrain":
      art=`<rect x="26" y="132" width="148" height="72" rx="28" fill="#7dd3fc" fill-opacity=".2" stroke="#e2e8f0" stroke-width="3.5"/>
        <rect x="52" y="156" width="84" height="32" rx="6" fill="#0f172a"/>
        <rect x="116" y="136" width="12" height="22" fill="#0f172a"/>
        <circle cx="70" cy="190" r="9" fill="#fde047"/><circle cx="118" cy="190" r="9" fill="#fde047"/>
        <circle cx="176" cy="168" r="14" fill="#dc2626" stroke="${ac}" stroke-width="2.5"/>`;
      break;
    case"violinStairs":
      art=`<ellipse cx="100" cy="192" rx="44" ry="38" fill="#78350f" stroke="${ac}" stroke-width="4"/>
        <ellipse cx="100" cy="134" rx="30" ry="26" fill="#78350f" stroke="${ac}" stroke-width="4"/>
        <rect x="93" y="54" width="14" height="170" fill="#1c1917"/>
        <line x1="97" y1="60" x2="97" y2="218" stroke="#fde68a" stroke-width="1.5"/>
        <line x1="103" y1="60" x2="103" y2="218" stroke="#fde68a" stroke-width="1.5"/>`;
      break;
    case"clockOwl":
      art=`<ellipse cx="100" cy="166" rx="50" ry="62" fill="#334155" stroke="${ac}" stroke-width="4"/>
        <circle cx="78" cy="136" r="18" fill="${ac}"/><circle cx="122" cy="136" r="18" fill="${ac}"/>
        <circle cx="78" cy="136" r="7" fill="#0f172a"/><circle cx="122" cy="136" r="7" fill="#0f172a"/>
        <polygon points="100,148 92,164 108,164" fill="#f97316"/>
        <circle cx="100" cy="194" r="16" fill="none" stroke="#fde047" stroke-width="3" stroke-dasharray="5 4"/>`;
      break;
    case"monoclePrism":
      art=`<polygon points="100,72 42,196 158,196" fill="#ffffff" fill-opacity=".14" stroke="${ac}" stroke-width="4"/>
        <line x1="0" y1="150" x2="76" y2="146" stroke="#fff" stroke-width="4"/>
        <line x1="126" y1="142" x2="200" y2="112" stroke="#ef4444" stroke-width="4"/>
        <line x1="128" y1="148" x2="200" y2="148" stroke="#fde047" stroke-width="4"/>
        <line x1="126" y1="154" x2="200" y2="184" stroke="#38bdf8" stroke-width="4"/>`;
      break;
    case"velvetCurtain":
      art=`<path d="M0 0 L84 0 C74 110 46 184 0 230Z" fill="#991b1b" stroke="${ac}" stroke-width="3"/>
        <path d="M200 0 L116 0 C126 110 154 184 200 230Z" fill="#991b1b" stroke="${ac}" stroke-width="3"/>
        <circle cx="100" cy="156" r="24" fill="${ac}" opacity=".85"/>
        <rect x="66" y="218" width="68" height="46" rx="6" fill="#09090b" stroke="${ac}" stroke-width="2.5"/>`;
      break;
    case"inkStorm":
      art=`<rect x="64" y="180" width="72" height="62" rx="10" fill="#1e293b" stroke="${ac}" stroke-width="3.5"/>
        <rect x="82" y="160" width="36" height="22" rx="4" fill="#334155"/>
        <path d="M100 160 C84 118 130 98 102 58 C144 84 134 134 100 160Z" fill="${ac}" opacity=".8"/>
        <polygon points="104,76 92,108 108,106 96,134" fill="#fde047"/>`;
      break;
    case"marsTicket":
      art=`<circle cx="100" cy="108" r="46" fill="#ea580c"/><circle cx="84" cy="96" r="10" fill="#c2410c"/>
        <rect x="34" y="176" width="132" height="58" rx="8" fill="#fef3c7" stroke="${ac}" stroke-width="3" transform="rotate(-6 100 205)"/>
        <line x1="68" y1="176" x2="68" y2="234" stroke="#b45309" stroke-width="2" stroke-dasharray="4 4" transform="rotate(-6 100 205)"/>`;
      break;
    default:
      art=`<ellipse cx="100" cy="154" rx="52" ry="74" fill="#0f172a" stroke="${ac}" stroke-width="6"/>
        <ellipse cx="100" cy="146" rx="34" ry="8" fill="#09090b" stroke="${ac}" stroke-width="2"/>
        <rect x="78" y="102" width="44" height="44" rx="4" fill="#09090b" stroke="${ac}" stroke-width="2"/>
        <circle cx="88" cy="176" r="4" fill="#fde047"/><circle cx="112" cy="176" r="4" fill="#fde047"/>`;
      break;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 290"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="200" height="290" fill="url(#${g})"/>${art}<rect x="7" y="7" width="186" height="276" rx="10" fill="none" stroke="#e6b85c" stroke-opacity=".55" stroke-width="2"/></svg>`;
}

// Hoisted top-level state (var = zero TDZ)
var dcScreen="",dcErr="",dcHowOpen=false,dcZoomId=0,dcHoldNb=false;
var dcCyclesMode="auto"; // "auto" (2 cycles 4-5P, 1 cycle 6-8P) | "1" | "2" | "0"
var dcDraftWord="",dcSelCard=0;

// Offline state
var dcOffNames=["Detective 1","Detective 2","Detective 3","Detective 4"];
var dcOff=null,dcOffVotes={},dcOffRevealShield=false;

// Online state
var dcRoom="",dcHost=false,dcOnMeta={},dcOnPlayers={},dcOnState={},dcOnRole=null,dcUn=[],dcRoundUn=[];
var dcOnJoinCode="",dcOnBusy=false,dcOnMyVote="",dcOnRoundSub=0,dcOnReadyMap={},dcOnVotes={};
var dcHostSecret=null,dcOnAutoLock="";

function dcR(p){return ref(db,"rooms/"+dcRoom+"/"+p)}
function dcShuf(arr){return CHIF.utils.shuffle(arr);}
function dcCalcMaxRounds(pCount,mode){
  if(mode==="0")return 0;
  if(mode==="1")return pCount;
  if(mode==="2")return pCount*2;
  // Official IGAMES rule: 4-5 players = 2 cycles, 6-8 players = 1 cycle
  return pCount<=5?(pCount*2):pCount;
}
function dcDrawCards(deck,n){
  const out=[];
  while(out.length<n){
    if(!deck.length)deck.push(...dcShuf(DC_DECK_IDS));
    out.push(deck.pop());
  }
  return out;
}

function dcClearRoundSubs(){
  dcRoundUn.forEach(f=>{try{f&&f()}catch(_){}});
  dcRoundUn=[];
}
function dcStopOnline(){
  dcClearRoundSubs();
  try{tvPartyClearClasses()}catch(_){}
  dcUn.forEach(f=>{try{f&&f()}catch(_){}});
  dcUn=[];
  dcRoom="";dcHost=false;dcOnMeta={};dcOnPlayers={};dcOnState={};dcOnRole=null;
  dcOnMyVote="";dcOnRoundSub=0;dcOnReadyMap={};dcOnVotes={};dcHostSecret=null;dcOnAutoLock="";
}
function dcOpenGame(){
  dcStopOnline();
  dcOff=null;dcErr="";dcHowOpen=false;dcZoomId=0;dcHoldNb=false;dcDraftWord="";dcSelCard=0;
  dcScreen="hub";
  window.CHIF_SFX?.play("modal");
  if(!CHIF.loader.get("dixit"))CHIF.loader.load("dixit").then(()=>{if(dcScreen)dcRender();}).catch(()=>{});
  dcRender();
}
function dcClose(){
  dcStopOnline();
  dcOff=null;dcScreen="";dcErr="";dcHowOpen=false;dcZoomId=0;
  clearSession();stopPresence();
  CHIF.nav.goHome();
}

function dcMount(body){
  const isTvNow=Boolean(dcRoom&&(dcScreen==="on-lobby"||dcScreen==="on-play")&&dcIsTvScreen());
  const isCtrlNow=Boolean(dcRoom&&dcScreen==="on-play"&&dcIsTvOnlyCtrl());
  tvPartyApplyClasses(isTvNow,isCtrlNow);
  const key="dc:"+dcScreen+(dcRoom?(":"+(dcOnState.phase||"")+":"+(dcOnState.round||0)):(dcOff?(":"+dcOff.phase+":"+dcOff.round):""));
  renderToApp(key,
    '<div class="row b-page-head">'
      +'<button class="ib" data-dc="back" aria-label="Back">‹</button>'
      +'<h2>🔎 Detective Club</h2>'
      +'<button class="chip" data-dc="how-open">📖 Rules</button>'
      +'<button class="chip" data-dc="home">⌂ Menu</button>'
    +'</div>'
    +'<main class="b-flow">'+body+'</main>'
    +(dcHowOpen?dcHowModalHtml():"")
    +(dcZoomId?('<div class="dx-zoom-modal" data-dc="zoom-close"><div class="dx-zoom-card">'+dcCardSvg(dcZoomId)+'</div><button type="button" class="chip on" data-dc="zoom-close">Close Evidence</button></div>'):"")
    +(dcErr?'<div class="idg-error">'+bgEsc(dcErr)+'</div>':'')
    +'<p class="idg-small" style="text-align:center;margin-top:12px">CHIFCHAF <b style="color:#4ade80">v241</b> · '+BUILD+'</p>'
  );
}

function dcHowModalHtml(){
  if(typeof H.chifLang!=="undefined"&&H.chifLang==="fa"){
    return '<div class="idg-modal" data-dc="how-close" data-i18n-skip="1"><div class="idg-modal-box">'
      +'<div class="row"><h2>🔎 قوانین باشگاه کارآگاهان</h2><span style="flex:1"></span><button type="button" class="chip" data-dc="how-close">بستن</button></div>'
      +'<div class="dx-rules-grid">'
      +'<div class="dx-rule-step"><div class="dx-rule-num">۱</div><div><b>کلمه مخفی و دفترچه خالی</b><div class="idg-small">نفر اول (<b>خبرچین</b>) یک کارت مدرک می‌گذارد و یک کلمه مخفی می‌نویسد. همه بجز یک نفر کلمه را می‌بینند؛ دفترچه آن یک نفر (<b>همدست جعلی</b>) خالی است!</div></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">۲</div><div><b>دو دور گذاشتن کارت مدرک</b><div class="idg-small">به نوبت هر بازیکن ۲ کارت مدرک مرتبط با کلمه روی میز می‌گذارد. همدست جعلی باید از روی کارت‌های بقیه حدس بزند موضوع چیست و طوری کارت بگذارد که لو نرود!</div></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">۳</div><div><b>توضیح و دفاع از مدارک</b><div class="idg-small">خبرچین کلمه مخفی را اعلام می‌کند و همه به نوبت توضیح می‌دهند چرا این ۲ کارت را انتخاب کرده‌اند. اینجا وقت بلوف زدن و دفاع کردن است!</div></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">۴</div><div><b>رأی‌گیری با ذره‌بین</b><div class="idg-small">همه (بجز خبرچین) <b>🔍 ذره‌بین</b> خودشان را روی کسی می‌گذارند که فکر می‌کنند دفترچه‌اش خالی بوده!</div></div></div>'
      +'</div>'
      +'<div class="dx-score-table">'
      +'<b style="color:#fde047">امتیازدهی بازی:</b>'
      +'<div>• <b>هر کارآگاهی که همدست جعلی را درست پیدا کند:</b> <b style="color:#4ade80">+۳ امتیاز</b></div>'
      +'<div>• <b>اگر ۰ یا ۱ نفر به همدست جعلی شک کنند:</b> همدست <b style="color:#ef4444">+۵ امتیاز</b> و خبرچین <b style="color:#fde047">+۴ امتیاز</b> می‌گیرند!</div>'
      +'<div>• <b>اگر ۲ نفر یا بیشتر همدست را لو بدهند:</b> همدست و خبرچین <b>۰ امتیاز</b> می‌گیرند.</div>'
      +'</div>'
      +'<button type="button" class="dc-btn-brass" style="margin-top:12px" data-dc="how-close">متوجه شدم، بزن بریم!</button>'
      +'</div></div>';
  }
  return '<div class="idg-modal" data-dc="how-close"><div class="idg-modal-box">'
    +'<div class="row"><h2>🔎 Detective Club Rules</h2><span style="flex:1"></span><button type="button" class="chip" data-dc="how-close">Close</button></div>'
    +'<div class="dx-rules-grid">'
      +'<div class="dx-rule-step"><div class="dx-rule-num">1</div><div><b>Secret Word &amp; Blank Notebook</b><div class="idg-small">The Active Player (<b>Informer</b>) plays 1 Evidence Card from their 6-card hand &amp; writes a Secret Word into every notebook EXCEPT one — that random player becomes the <b>Conspirator</b> (even the Informer doesn’t know who!).</div></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">2</div><div><b>Two Rounds of Evidence</b><div class="idg-small">Going clockwise, everyone plays Card #1 face-up. Then the Informer plays Card #2, and everyone else plays Card #2 clockwise. The Conspirator reads the cards on the table to bluff!</div></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">3</div><div><b>Alibi Explanations</b><div class="idg-small">The Informer reveals the Secret Word and explains their 2 cards. Going clockwise, everyone defends how their 2 cards connect to the word!</div></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">4</div><div><b>Place Your Magnifying Glass</b><div class="idg-small">Everyone except the Informer places their <b>🔍 Magnifying Glass</b> on who they think is the Conspirator (cannot pick self or Informer).</div></div></div>'
    +'</div>'
    +'<div class="dx-score-table">'
      +'<b style="color:#fde047">Official IGAMES Scoring:</b>'
      +'<div>• <b>Each Detective who accuses the Conspirator:</b> <b style="color:#4ade80">+3 VP</b></div>'
      +'<div>• <b>0 or 1 Magnifying Glass on the Conspirator:</b> Conspirator <b style="color:#ef4444">+5 VP</b> &amp; Informer <b style="color:#fde047">+4 VP</b>!</div>'
      +'<div>• <b>2+ Magnifying Glasses on the Conspirator:</b> Conspirator &amp; Informer get <b>0 VP</b>!</div>'
      +'<div style="margin-top:4px;opacity:.85">Official length: <b>2 cycles</b> for 4–5 players, <b>1 cycle</b> for 6–8 players.</div>'
    +'</div>'
    +'<button type="button" class="dc-btn-brass" style="margin-top:12px" data-dc="how-close">Case Briefed!</button>'
  +'</div></div>';
}

// ============================================================================
// ONLINE MULTI-DEVICE DETECTIVE CLUB ENGINE (4–8P)
// ============================================================================
function dcTvUid(){return String(dcOnMeta?.tvUid||"")}
function dcIsTvScreen(){return Boolean(dcRoom&&dcTvUid()&&H.uid===dcTvUid())}
function dcIsTvOnlyCtrl(){return Boolean(dcRoom&&dcTvUid()&&H.uid!==dcTvUid()&&(dcOnMeta?.tvFocus||"tv-only")==="tv-only")}
function dcOnIds(){
  const raw=Array.isArray(dcOnState.order)&&dcOnState.order.length&&dcOnState.phase&&dcOnState.phase!=="waiting"?dcOnState.order:Object.keys(dcOnPlayers||{});
  return raw.filter(id=>dcOnPlayers&&dcOnPlayers[id]&&id!==dcTvUid());
}
function dcOnName(id){return dcOnPlayers?.[id]?.name||"Detective"}
function dcOnPhoto(id){return dcOnPlayers?.[id]?.photo||""}

async function dcOnCreate(){
  const p=await getProfile();
  let code=CHIF.utils.roomCode();
  while((await get(ref(db,"rooms/"+code+"/meta"))).exists()){
    code=CHIF.utils.roomCode();
  }
  const autoTv=typeof chifIsTvDevice==="function"&&chifIsTvDevice();
  await set(ref(db,"rooms/"+code+"/meta"),{hostUid:H.uid,gameType:"detectiveclub",cyclesMode:dcCyclesMode,tvUid:autoTv?H.uid:"",tvFocus:"tv-only",createdAt:Date.now()});
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),{name:p.name,photo:p.photo,joined:Date.now(),...(H.chifAcctId?{acctId:H.chifAcctId}:{})});
  await set(ref(db,"rooms/"+code+"/scState"),{phase:"waiting",round:0,cyclesMode:dcCyclesMode,scores:{},stats:{},actionSeq:1});
  dcRoom=code;dcHost=true;
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("detectiveclub",code,true,p);
  await dcOnSync(code,true);
}

async function dcOnJoin(codeRaw){
  const code=String(codeRaw||dcOnJoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  if(code.length!==7)throw Error("Enter a 7-character room code.");
  const mSnap=await get(ref(db,"rooms/"+code+"/meta"));
  if(!mSnap.exists()||mSnap.val()?.gameType!=="detectiveclub")throw Error("Detective Club room not found.");
  const m=mSnap.val()||{};
  const p=await getProfile();
  const isH=(m.hostUid===H.uid);
  const stSnap=await get(ref(db,"rooms/"+code+"/scState"));
  const st=stSnap.val()||{};
  if(st.phase==="closed")throw Error("This Detective Club room has closed.");
  const pls=(await get(ref(db,"rooms/"+code+"/players"))).val()||{};
  if(st.phase&&st.phase!=="waiting"&&!isH&&!pls[H.uid])throw Error("That Detective Club game has already started.");
  const _dcTv=String(m.tvUid||"");
  if(Object.keys(pls).filter(k=>k!==_dcTv).length>=8&&!pls[H.uid])throw Error("This Detective Club room is full (max 8 players).");
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),{name:p.name,photo:p.photo,joined:Date.now(),...(H.chifAcctId?{acctId:H.chifAcctId}:{})});
  dcRoom=code;dcHost=isH;
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("detectiveclub",code,isH,p);
  await dcOnSync(code,isH);
}

async function dcSendAction(payload){
  if(!dcRoom||!H.uid)return;
  await set(dcR("bgAction"),{...payload,from:H.uid,ts:Date.now(),nonce:Math.random().toString(36).slice(2,8)});
}

async function dcOnSync(code,isHost){
  dcStopOnline();
  dcRoom=code;dcHost=isHost;dcScreen="on-lobby";dcErr="";
  if(!CHIF.loader.get("dixit"))CHIF.loader.load("dixit").then(()=>{if(dcScreen)dcRender();}).catch(()=>{});
  dcUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()){dcOpenGame();return}
    dcOnMeta=s.val()||{};
    dcHost=(dcOnMeta.hostUid===H.uid);
    queueDraw("dc",dcRender);
  }));
  dcUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    dcOnPlayers=chifActivePlayersMap(s.val());
    queueDraw("dc",dcRender);
  }));
  dcUn.push(onValue(ref(db,"rooms/"+code+"/scState"),s=>{
    if(!s.exists())return;
    const prevPhase=dcOnState.phase||"";
    const prevRound=+dcOnState.round||0;
    const st=s.val()||{};
    dcOnState=st;
    if(st.phase==="closed"){
      dcStopOnline();clearSession();stopPresence();
      dcScreen="hub";dcErr="The host closed the Detective Club room.";dcRender();return;
    }
    if(st.phase==="waiting"){
      dcClearRoundSubs();dcOnRoundSub="";dcOnRole=null;dcHostSecret=null;
      dcScreen="on-lobby";
    }else{
      dcScreen="on-play";
      const r=+st.round||1;
      const rKey=String(st.dealId||0)+":"+r;
      if(rKey!==String(dcOnRoundSub)){
        dcClearRoundSubs();
        dcOnRoundSub=rKey;
        if(!dcHostSecret||+dcHostSecret.round!==r||+dcHostSecret.dealId!==(+st.dealId||0))dcHostSecret=null;
        dcOnRole=null;dcOnReadyMap={};dcOnVotes={};dcOnMyVote="";dcSelCard=0;dcDraftWord="";dcHoldNb=false;
        dcRoundUn.push(onValue(ref(db,"rooms/"+code+"/impRoles/"+r+"/"+H.uid),rs=>{
          dcOnRole=rs.val()||null;
          queueDraw("dc",dcRender);
        }));
        dcRoundUn.push(onValue(ref(db,"rooms/"+code+"/wyrVotes/dcrdy_"+r),rs=>{
          dcOnReadyMap=rs.val()||{};
          if(dcOnState.phase==="notebook"&&dcRoom){
            chifFailoverRun("dc_rdy:"+code,dcIsTvScreen(),dcHost,async()=>{
              const pub={};Object.keys(dcOnReadyMap).forEach(k=>{pub[k]=true});
              update(dcR("scState"),{readyMap:pub}).catch(()=>{});
              await dcHostCheckNotebookReady();
            });
          }
          queueDraw("dc",dcRender);
        }));
        dcRoundUn.push(onValue(ref(db,"rooms/"+code+"/wyrVotes/dcvot_"+r),rs=>{
          dcOnVotes=rs.val()||{};
          if(dcOnVotes[H.uid]?.targetUid)dcOnMyVote=dcOnVotes[H.uid].targetUid;
          if(dcOnState.phase==="vote"&&dcRoom){
            chifFailoverRun("dc_vot:"+code,dcIsTvScreen(),dcHost,async()=>{
              const pub={};Object.keys(dcOnVotes).forEach(k=>{if(dcOnVotes[k]?.targetUid)pub[k]=true});
              update(dcR("scState"),{votedMap:pub}).catch(()=>{});
              await dcHostCheckVotes();
            });
          }
          queueDraw("dc",dcRender);
        }));
      }
      if(prevPhase!==st.phase||prevRound!==r){
        dcSelCard=0;
        if(st.phase==="discuss")window.CHIF_SFX?.play("dxChime");
        if(st.phase==="vote")window.CHIF_SFX?.play("alarm");
        if(st.phase==="reveal")window.CHIF_SFX?.play("dramaticReveal");
        if(st.phase==="finished"&&typeof chifRewardFromScores==="function"){
          const rows=dcOnIds().map(id=>({id,pts:+(st.scores?.[id]||0)})).sort((a,b)=>b.pts-a.pts);
          chifRewardFromScores("detectiveclub",code+":fin",rows,r=>r.id,r=>r.pts);
        }
      }
    }
    queueDraw("dc",dcRender);
  }));
  dcUn.push(onValue(ref(db,"rooms/"+code+"/bgAction"),s=>{
    if(!s.exists()||!dcRoom)return;
    const act=s.val();
    if(act&&act.ts)chifFailoverRun("dc_act:"+code,act.from===H.uid||dcIsTvScreen(),dcHost,()=>dcHostHandleAction(act));
  }));
  dcRender();
}

async function dcHostStartMatch(){
  if(!dcHost||!dcRoom)return;
  const ids=dcOnIds();
  if(ids.length<4)throw Error("Detective Club needs at least 4 players!");
  const order=dcShuf(ids);
  const deck=dcShuf(DC_DECK_IDS);
  const hands={},scores={},stats={};
  order.forEach(id=>{
    hands[id]=dcDrawCards(deck,6);
    scores[id]=0;
    stats[id]={escapes:0,catches:0,informerWins:0};
  });
  const maxR=dcCalcMaxRounds(order.length,dcOnState.cyclesMode||dcOnMeta.cyclesMode||"auto");
  await dcHostStartRound(1,{order,deck,hands,scores,stats,maxRounds:maxR,informerIdx:0});
}

async function dcHostStartRound(roundNum,carry){
  const st=dcOnState||{};
  const secPrev=carry||dcHostSecret||{};
  const order=carry?.order||dcOnIds();
  const deck=Array.isArray(secPrev.deck)?[...secPrev.deck]:dcShuf(DC_DECK_IDS);
  const hands={...(secPrev.hands||{})};
  order.forEach(id=>{
    const h=Array.isArray(hands[id])?[...hands[id]]:[];
    if(h.length<6)h.push(...dcDrawCards(deck,6-h.length));
    hands[id]=h.slice(0,6);
  });
  const infIdx=(carry?.informerIdx!==undefined)?carry.informerIdx:(((+st.informerIdx||0)+1)%order.length);
  const informerUid=order[infIdx];
  const others=order.filter(id=>id!==informerUid);
  // Pre-pick secret Conspirator (not even the Informer knows who!)
  const conspiratorUid=others[Math.random()*others.length|0];
  const rolesObj={};
  order.forEach(id=>{
    rolesObj[id]={hand:hands[id],notebook:null};
  });
  const dealId=Date.now();
  dcHostSecret={round:roundNum,dealId,deck,hands,informerUid,conspiratorUid,word:""};
  await Promise.all([
    set(dcR("impRoles/"+roundNum),rolesObj),
    set(dcR("impSecret/"+roundNum),dcHostSecret),
    remove(dcR("wyrVotes/dcrdy_"+roundNum)),
    remove(dcR("wyrVotes/dcvot_"+roundNum)),
    remove(dcR("bgAction"))
  ]);
  await update(dcR("scState"),{
    phase:"informer-c1",
    round:roundNum,
    dealId,
    maxRounds:carry?.maxRounds!==undefined?carry.maxRounds:(+st.maxRounds||0),
    order,
    informerIdx:infIdx,
    informerUid,
    turnOrder:order.slice(infIdx+1).concat(order.slice(0,infIdx)),
    turnPos:0,
    played:{},
    wordRevealed:"",
    alibiPos:0,
    readyMap:{},
    votedMap:{},
    reveal:null,
    scores:carry?.scores||st.scores||{},
    stats:carry?.stats||st.stats||{},
    actionSeq:(+st.actionSeq||1)+1
  });
}

async function dcHostEnsureSecret(){
  const curR=+dcOnState.round||1;
  const curD=+dcOnState.dealId||0;
  if(dcHostSecret&&dcHostSecret.conspiratorUid&&+dcHostSecret.round===curR&&(!curD||+dcHostSecret.dealId===curD))return dcHostSecret;
  const s=await get(dcR("impSecret/"+curR));
  dcHostSecret=s.exists()?s.val():null;
  return dcHostSecret;
}

async function dcHostHandleAction(act){
  if(!dcRoom)return;
  await remove(dcR("bgAction")).catch(()=>{});
  const st=dcOnState||{};
  const r=+st.round||1;
  const sec=await dcHostEnsureSecret();
  if(!sec)return;

  if(act.type==="informer-c1"&&st.phase==="informer-c1"&&act.from===st.informerUid){
    const word=String(act.word||"").trim().slice(0,36);
    const cid=+act.cardId;
    const h=Array.isArray(sec.hands?.[act.from])?[...sec.hands[act.from]]:[];
    const idx=h.indexOf(cid);
    if(!word||idx===-1)return;
    h.splice(idx,1);
    sec.hands[act.from]=h;
    sec.word=word;
    const rolesUpdate={};
    dcOnIds().forEach(id=>{
      const isInf=(id===st.informerUid);
      const isCon=(id===sec.conspiratorUid);
      rolesUpdate[id]={
        hand:sec.hands[id]||[],
        notebook:isInf?{isInformer:true,word}:(isCon?{isConspirator:true,word:""}:{isConspirator:false,word})
      };
    });
    const played={...(st.played||{}),[act.from]:[cid]};
    await Promise.all([
      set(dcR("impRoles/"+r),rolesUpdate),
      set(dcR("impSecret/"+r),sec),
      set(dcR("wyrVotes/dcrdy_"+r+"/"+st.informerUid),{ready:true,ts:Date.now()})
    ]);
    await update(dcR("scState"),{
      phase:"notebook",
      played,
      readyMap:{[st.informerUid]:true},
      actionSeq:(+st.actionSeq||1)+1
    });
    return;
  }

  if(act.type==="play-c1"&&st.phase==="play-c1"){
    const tOrder=Array.isArray(st.turnOrder)?st.turnOrder:[];
    const expected=tOrder[+st.turnPos||0];
    if(act.from!==expected)return;
    const cid=+act.cardId;
    const h=Array.isArray(sec.hands?.[act.from])?[...sec.hands[act.from]]:[];
    const idx=h.indexOf(cid);
    if(idx===-1)return;
    h.splice(idx,1);
    sec.hands[act.from]=h;
    const played={...(st.played||{}),[act.from]:[cid]};
    const nextPos=(+st.turnPos||0)+1;
    await Promise.all([
      update(dcR("impRoles/"+r+"/"+act.from),{hand:h}),
      set(dcR("impSecret/"+r),sec)
    ]);
    await update(dcR("scState"),{
      phase:nextPos>=tOrder.length?"informer-c2":"play-c1",
      turnPos:nextPos>=tOrder.length?0:nextPos,
      played,
      actionSeq:(+st.actionSeq||1)+1
    });
    return;
  }

  if(act.type==="informer-c2"&&st.phase==="informer-c2"&&act.from===st.informerUid){
    const cid=+act.cardId;
    const h=Array.isArray(sec.hands?.[act.from])?[...sec.hands[act.from]]:[];
    const idx=h.indexOf(cid);
    if(idx===-1)return;
    h.splice(idx,1);
    sec.hands[act.from]=h;
    const cur=Array.isArray(st.played?.[act.from])?[...st.played[act.from]]:[];
    cur.push(cid);
    const played={...(st.played||{}),[act.from]:cur};
    await Promise.all([
      update(dcR("impRoles/"+r+"/"+act.from),{hand:h}),
      set(dcR("impSecret/"+r),sec)
    ]);
    await update(dcR("scState"),{
      phase:"play-c2",
      turnPos:0,
      played,
      actionSeq:(+st.actionSeq||1)+1
    });
    return;
  }

  if(act.type==="play-c2"&&st.phase==="play-c2"){
    const tOrder=Array.isArray(st.turnOrder)?st.turnOrder:[];
    const expected=tOrder[+st.turnPos||0];
    if(act.from!==expected)return;
    const cid=+act.cardId;
    const h=Array.isArray(sec.hands?.[act.from])?[...sec.hands[act.from]]:[];
    const idx=h.indexOf(cid);
    if(idx===-1)return;
    h.splice(idx,1);
    sec.hands[act.from]=h;
    const cur=Array.isArray(st.played?.[act.from])?[...st.played[act.from]]:[];
    cur.push(cid);
    const played={...(st.played||{}),[act.from]:cur};
    const nextPos=(+st.turnPos||0)+1;
    await Promise.all([
      update(dcR("impRoles/"+r+"/"+act.from),{hand:h}),
      set(dcR("impSecret/"+r),sec)
    ]);
    const done=(nextPos>=tOrder.length);
    await update(dcR("scState"),{
      phase:done?"discuss":"play-c2",
      turnPos:done?0:nextPos,
      played,
      wordRevealed:done?(sec.word||""):"",
      alibiPos:0,
      actionSeq:(+st.actionSeq||1)+1
    });
    return;
  }

  if(act.type==="alibi-next"&&st.phase==="discuss"&&(act.from===st.informerUid||act.from===dcOnMeta.hostUid)){
    const total=dcOnIds().length;
    const nxt=Math.min(total-1,(+st.alibiPos||0)+1);
    await update(dcR("scState"),{alibiPos:nxt,actionSeq:(+st.actionSeq||1)+1});
    return;
  }

  if(act.type==="start-vote"&&st.phase==="discuss"&&(act.from===st.informerUid||act.from===dcOnMeta.hostUid)){
    await update(dcR("scState"),{phase:"vote",votedMap:{},actionSeq:(+st.actionSeq||1)+1});
    return;
  }
}

async function dcHostCheckNotebookReady(force=false){
  if(!dcRoom||dcOnState.phase!=="notebook")return;
  const voters=dcOnIds().filter(id=>id!==dcOnState.informerUid);
  if(!force&&!voters.every(id=>dcOnReadyMap&&dcOnReadyMap[id]))return;
  const key="nb:"+dcOnState.round;
  if(dcOnAutoLock===key)return;
  dcOnAutoLock=key;
  try{
    await update(dcR("scState"),{phase:"play-c1",turnPos:0,actionSeq:(+dcOnState.actionSeq||1)+1});
  }finally{if(dcOnAutoLock===key)dcOnAutoLock=""}
}

async function dcHostCheckVotes(force=false){
  if(!dcRoom||dcOnState.phase!=="vote")return;
  const voters=dcOnIds().filter(id=>id!==dcOnState.informerUid);
  if(!voters.length)return;
  const doneCnt=voters.filter(id=>dcOnVotes&&dcOnVotes[id]?.targetUid).length;
  if(!force&&doneCnt<voters.length)return;
  const key="vot:"+dcOnState.round;
  if(dcOnAutoLock===key)return;
  dcOnAutoLock=key;
  try{
    const sec=await dcHostEnsureSecret();
    if(!sec)return;
    const conUid=sec.conspiratorUid;
    const infUid=dcOnState.informerUid;
    const voteMap={};
    let hitsOnCon=0;
    voters.forEach(vid=>{
      const t=dcOnVotes?.[vid]?.targetUid||"";
      if(t){
        voteMap[vid]=t;
        if(t===conUid&&vid!==conUid)hitsOnCon++;
      }
    });
    const scores={...(dcOnState.scores||{})};
    const stats={...(dcOnState.stats||{})};
    const roundPts={};
    dcOnIds().forEach(id=>{
      if(!(id in scores))scores[id]=0;
      if(!stats[id])stats[id]={escapes:0,catches:0,informerWins:0};
      roundPts[id]=0;
    });
    // EXACT OFFICIAL DETECTIVE CLUB SCORING:
    // Each Detective who voted for the Conspirator: +3 VP
    voters.forEach(vid=>{
      if(vid!==conUid&&voteMap[vid]===conUid){
        scores[vid]+=3;roundPts[vid]+=3;stats[vid].catches++;
      }
    });
    // If 0 or 1 Magnifying Glass on the Conspirator -> Conspirator +5 VP, Informer +4 VP!
    const escaped=(hitsOnCon<=1);
    if(escaped){
      scores[conUid]=(scores[conUid]||0)+5;roundPts[conUid]+=5;stats[conUid].escapes++;
      scores[infUid]=(scores[infUid]||0)+4;roundPts[infUid]+=4;stats[infUid].informerWins++;
    }
    await update(dcR("scState"),{
      phase:"reveal",
      scores,
      stats,
      reveal:{
        word:sec.word||dcOnState.wordRevealed||"",
        conspiratorUid:conUid,
        informerUid:infUid,
        voteMap,
        hitsOnCon,
        escaped,
        roundPts
      },
      actionSeq:(+dcOnState.actionSeq||1)+1
    });
  }finally{if(dcOnAutoLock===key)dcOnAutoLock=""}
}

async function dcHostNextOrFinish(){
  if(!dcRoom)return;
  const st=dcOnState||{};
  const r=+st.round||1;
  const maxR=+st.maxRounds||0;
  if(maxR>0&&r>=maxR){
    await update(dcR("scState"),{phase:"finished",actionSeq:(+st.actionSeq||1)+1});
    return;
  }
  const sec=await dcHostEnsureSecret();
  await dcHostStartRound(r+1,{
    order:dcOnIds(),
    deck:sec?.deck||dcShuf(DC_DECK_IDS),
    hands:sec?.hands||{},
    scores:st.scores||{},
    stats:st.stats||{},
    maxRounds:maxR
  });
}

// ============================================================================
// OFFLINE PASS & PLAY DETECTIVE CLUB ENGINE (4–8P ON 1 PHONE)
// ============================================================================
function dcStartOffline(){
  const clean=dcOffNames.map((n,i)=>String(n||"").trim()||("Detective "+(i+1))).slice(0,8);
  if(clean.length<4){dcErr="Detective Club needs at least 4 players!";dcRender();return}
  const deck=dcShuf(DC_DECK_IDS);
  const hands={},scores={},stats={};
  clean.forEach(nm=>{
    hands[nm]=dcDrawCards(deck,6);
    scores[nm]=0;
    stats[nm]={escapes:0,catches:0,informerWins:0};
  });
  dcOff={
    players:clean,deck,hands,scores,stats,
    maxRounds:dcCalcMaxRounds(clean.length,dcCyclesMode),
    round:0,informerIdx:-1
  };
  dcOffStartRound(1);
  dcScreen="off-play";
  dcRender();
}

function dcOffStartRound(rNum){
  const g=dcOff;if(!g)return;
  g.players.forEach(nm=>{
    if(g.hands[nm].length<6)g.hands[nm].push(...dcDrawCards(g.deck,6-g.hands[nm].length));
  });
  g.round=rNum;
  g.informerIdx=(g.informerIdx+1)%g.players.length;
  g.informer=g.players[g.informerIdx];
  g.turnOrder=g.players.slice(g.informerIdx+1).concat(g.players.slice(0,g.informerIdx));
  g.conspirator=g.turnOrder[Math.random()*g.turnOrder.length|0];
  g.word="";
  g.played={};
  g.turnPos=0;
  g.alibiPos=0;
  g.phase="informer-c1";
  g.reveal=null;
  dcOffVotes={};
  dcOffRevealShield=false;
  dcSelCard=0;dcDraftWord="";
}

function dcOffTallyAndReveal(){
  const g=dcOff;if(!g)return;
  const voters=g.turnOrder;
  let hitsOnCon=0;
  voters.forEach(v=>{if(v!==g.conspirator&&dcOffVotes[v]===g.conspirator)hitsOnCon++});
  const roundPts={};
  g.players.forEach(p=>roundPts[p]=0);
  voters.forEach(v=>{
    if(v!==g.conspirator&&dcOffVotes[v]===g.conspirator){
      g.scores[v]+=3;roundPts[v]+=3;g.stats[v].catches++;
    }
  });
  const escaped=(hitsOnCon<=1);
  if(escaped){
    g.scores[g.conspirator]+=5;roundPts[g.conspirator]+=5;g.stats[g.conspirator].escapes++;
    g.scores[g.informer]+=4;roundPts[g.informer]+=4;g.stats[g.informer].informerWins++;
  }
  g.reveal={hitsOnCon,escaped,roundPts,voteMap:{...dcOffVotes}};
  g.phase="reveal";
  window.CHIF_SFX?.play("dramaticReveal");
  dcRender();
}

// ============================================================================
// SHARED TABLE & HAND HTML BUILDERS
// ============================================================================
function dcTableGridHtml(ids,nameFn,photoFn,infId,played,opts={}){
  const spotId=opts.spotId||"";
  const turnId=opts.turnId||"";
  const conId=opts.conId||"";
  const voteMap=opts.voteMap||null;
  return '<div class="dc-table-grid">'
    +ids.map(id=>{
      const cards=Array.isArray(played?.[id])?played[id]:[];
      const isInf=(id===infId);
      const isSpot=(id===spotId);
      const isTurn=(id===turnId);
      const isCon=(id===conId);
      const cls=(isCon?'is-con':(isSpot?'is-spot':(isTurn?'is-turn':(isInf?'is-inf':''))));
      const tag=isCon?'<span class="dc-seat-tag con">BLANK NOTEBOOK</span>'
        :(isSpot?'<span class="dc-seat-tag spot">🎤 EXPLAINING</span>'
        :(isTurn?'<span class="dc-seat-tag" style="background:#14532d;color:#bbf7d0;border-color:#4ade80">PLAYING…</span>'
        :(isInf?'<span class="dc-seat-tag">INFORMER</span>':'')));
      let magsHtml="";
      if(voteMap){
        const accusers=Object.entries(voteMap).filter(([,t])=>t===id).map(([v])=>v);
        if(accusers.length){
          magsHtml='<div class="dc-mags-row">'+accusers.map(v=>'<span class="dc-mag-chip '+(isCon?'hit':'')+'">🔍 '+bgEsc(nameFn(v))+'</span>').join("")+'</div>';
        }
      }
      return '<div class="dc-seat-box '+cls+'">'
        +'<div class="dc-seat-head"><div class="dc-spod-av" style="width:22px;height:22px;font-size:10px">'+(photoFn(id)?'<img src="'+bgEsc(photoFn(id))+'" alt="">':bgEsc(nameFn(id)[0].toUpperCase()))+'</div><b>'+bgEsc(nameFn(id))+'</b>'+tag+'</div>'
        +'<div class="dc-pair">'
          +[0,1].map(idx=>cards[idx]
            ?('<button type="button" class="dc-ecard" data-dc="zoom" data-v="'+cards[idx]+'">'+dcCardSvg(cards[idx])+'</button>')
            :('<div class="dc-slot-empty">Card #'+(idx+1)+'</div>')
          ).join("")
        +'</div>'
        +magsHtml
      +'</div>';
    }).join("")
  +'</div>';
}

function dcHandGridHtml(hand,canPick,selId){
  return '<div class="dc-hand-grid">'
    +(Array.isArray(hand)?hand:[]).map(cid=>{
      const on=(+selId===+cid);
      return '<div style="position:relative">'
        +'<button type="button" class="dc-ecard '+(on?'sel':'')+'" '+(canPick?'data-dc="sel-card" data-v="'+cid+'"':'data-dc="zoom" data-v="'+cid+'"')+'>'+dcCardSvg(cid)+'</button>'
        +'<button type="button" class="dc-zoom-ico" data-dc="zoom" data-v="'+cid+'" aria-label="Zoom">🔍</button>'
      +'</div>';
    }).join("")
  +'</div>';
}

// ============================================================================
// DETECTIVE CLUB RENDERER
// ============================================================================
function dcRender(){
  if(!dcScreen)return;
  const art=window.CHIF_ART;
  const thumbHtml=art&&art.isReady("detectiveclub")?art.imgHtml("detectiveclub","","Detective Club"):'<div style="display:grid;place-items:center;height:100%;font-size:36px">🔎</div>';

  if(dcScreen==="hub"){
    dcMount(
      '<div class="dc-hero">'
        +'<div class="dc-hero-thumb">'+thumbHtml+'</div>'
        +'<div class="dc-hero-copy"><small>CARDS · 4–8 PLAYERS · 168 ART CARDS</small><b>Detective Club</b><p>Write a Secret Word, leave 1 notebook BLANK, lay 2 Evidence Cards, defend your alibi &amp; drop your Magnifying Glass!</p></div>'
      +'</div>'
      +'<div class="sc-mode-cards">'
        +'<button type="button" class="sc-mode-card m-on" style="background:linear-gradient(135deg,#6b3617,#1f1008);border-color:#e6b85c99" data-dc="on-create-form">'
          +'<div class="sc-mode-ico">🌐</div>'
          +'<div><b>Host Online Club</b><small>4–8 players on their own phones · Secret Victorian notebooks, live clockwise evidence table &amp; Magnifying Glass votes!</small></div>'
        +'</button>'
        +'<button type="button" class="sc-mode-card m-on" style="background:linear-gradient(135deg,#1d4ed8,#17193a);border-color:#7dd3fc77" data-dc="on-join-form">'
          +'<div class="sc-mode-ico">🔗</div>'
          +'<div><b>Join Online Club</b><small>Enter a 7-character Detective Club room code to take your seat at the table.</small></div>'
        +'</button>'
        +'<button type="button" class="sc-mode-card m-off" style="background:linear-gradient(135deg,#854d0e,#241508);border-color:#fde04777" data-dc="off-setup">'
          +'<div class="sc-mode-ico">📱</div>'
          +'<div><b>Offline Pass &amp; Play</b><small>4–8 players on 1 phone · Streamlined Notebook + Card play pass, shared Evidence Table &amp; instant scoring!</small></div>'
        +'</button>'
      +'</div>'
      +'<div class="sec"><h3><span>✨ Authentic Box Fidelity</span><span>168 Cards</span></h3>'
        +'<p class="idg-small" style="margin:0">Includes <b>168 unique surreal illustrated Evidence Cards</b>, secret Blank Conspirator Notebooks (even the Informer doesn’t know who!), clockwise 2-card turns, Alibi Spotlight, and exact official IGAMES scoring (+3 / +4 / +5 VP).</p>'
      +'</div>'
    );
    return;
  }

  if(dcScreen==="on-create"||dcScreen==="on-join"){
    const isC=(dcScreen==="on-create");
    dcMount(
      '<div class="idg-entry-hero"><span>'+(isC?'HOST DETECTIVE CLUB':'JOIN DETECTIVE CLUB')+'</span><b>'+(isC?'Open Parlour Table':'Enter Room Code')+'</b><p>'+(isC?'4–8 players · Official rules with private Firebase hands &amp; notebooks.':'Join with your 7-character room code.')+'</p></div>'
      +profileFieldHtml()
      +(isC?(
        '<div class="sec"><h3><span>Game Length</span><span>Official Auto</span></h3>'
          +'<div class="chips">'
            +'<button type="button" class="chip '+(dcCyclesMode==="auto"?'on':'')+'" data-dc="cycles" data-v="auto">🏆 Official (2× 4–5P / 1× 6–8P)</button>'
            +'<button type="button" class="chip '+(dcCyclesMode==="1"?'on':'')+'" data-dc="cycles" data-v="1">⚡ 1 Cycle</button>'
            +'<button type="button" class="chip '+(dcCyclesMode==="2"?'on':'')+'" data-dc="cycles" data-v="2">🎩 2 Cycles</button>'
            +'<button type="button" class="chip '+(dcCyclesMode==="0"?'on':'')+'" data-dc="cycles" data-v="0">∞ Unlimited</button>'
          +'</div>'
        +'</div>'
        +'<button type="button" class="dc-btn-brass" data-dc="on-create-go" '+(dcOnBusy?'disabled':'')+'>'+(dcOnBusy?'Opening Parlour…':'🔎 Create Detective Club Room')+'</button>'
      ):(
        '<div class="sec idg-code-entry"><h3>Room Code</h3><input id="dc-join-code" maxlength="7" value="'+bgEsc(dcOnJoinCode)+'" placeholder="7-CHAR CODE" autocomplete="off"></div>'
        +'<button type="button" class="dc-btn-brass" data-dc="on-join-go" '+(dcOnBusy?'disabled':'')+'>'+(dcOnBusy?'Joining…':'🔗 Join Detective Club')+'</button>'
      ))
    );
    return;
  }

  if(dcScreen==="on-lobby"){
    const ids=dcOnIds();
    const st=dcOnState||{};
    const cm=st.cyclesMode||dcOnMeta.cyclesMode||"auto";
    dcMount(
      '<div class="'+(dcIsTvScreen()?'tv-big-code-hero':'idg-intro')+'"><p>DETECTIVE CLUB CODE</p><div class="idg-code">'+dcRoom+'</div><p style="text-align:center">Invite 4–8 players (or tap <b>👥 Friends</b> to join in 1 tap!).</p></div>'
      +tvPartyLobbyCardHtml({prefix:"dc",isHost:dcHost,meta:dcOnMeta,playersMap:dcOnPlayers,nameFn:dcOnName,activeIds:ids})
      +'<div class="sec"><h3><span>Club Members</span><span>'+ids.length+' / 8</span></h3>'
        +tvPartyLobbyRowHtml("dc",dcTvUid(),dcOnPlayers,dcOnName,dcHost)
        +ids.map(id=>{const tvBtn=dcHost&&!dcTvUid()?'<button type="button" class="tv-assign-btn" data-dc="tv-set" data-v="'+bgEsc(id)+'">📺 TV</button>':'';return '<div class="idg-player"><img class="idg-avatar" src="'+bgEsc(dcOnPhoto(id))+'" alt=""><b style="flex:1;min-width:0">'+bgEsc(dcOnName(id))+(id===H.uid?' (You)':'')+'</b>'+(id===dcOnMeta.hostUid?'<span class="chip on" style="padding:3px 9px;font-size:11px">Host</span>':'')+tvBtn+'</div>'}).join("")
      +'</div>'
      +(dcHost?(
        '<div class="sec"><h3><span>Match Length</span></h3>'
          +'<div class="chips">'
            +'<button type="button" class="chip '+(cm==="auto"?'on':'')+'" data-dc="lobby-cycles" data-v="auto">🏆 Official</button>'
            +'<button type="button" class="chip '+(cm==="1"?'on':'')+'" data-dc="lobby-cycles" data-v="1">⚡ 1 Cycle</button>'
            +'<button type="button" class="chip '+(cm==="2"?'on':'')+'" data-dc="lobby-cycles" data-v="2">🎩 2 Cycles</button>'
            +'<button type="button" class="chip '+(cm==="0"?'on':'')+'" data-dc="lobby-cycles" data-v="0">∞ Endless</button>'
          +'</div>'
        +'</div>'
        +'<button type="button" class="dc-btn-brass" data-dc="on-start" '+(ids.length<4?'disabled':'')+'>'+(ids.length<4?'Need at least 4 Players ('+ids.length+'/4)':'🃏 Deal 6 Evidence Cards & Start!')+'</button>'
      ):'<div class="sec"><p class="idg-small" style="margin:0;text-align:center">Waiting for host to deal the 168-card Evidence Deck…</p></div>')
      +'<button type="button" class="btn ghost" data-dc="back">Leave Club</button>'
    );
    return;
  }

  // --- ONLINE GAMEPLAY ---
  if(dcScreen==="on-play"){
    const st=dcOnState||{};
    const ids=dcOnIds();
    const r=+st.round||1;
    const maxR=+st.maxRounds||0;
    const infUid=st.informerUid||ids[0];
    const isInf=(H.uid===infUid);
    const hand=Array.isArray(dcOnRole?.hand)?dcOnRole.hand:[];
    const nb=dcOnRole?.notebook||null;
    const isCon=Boolean(nb?.isConspirator);
    const tOrder=Array.isArray(st.turnOrder)?st.turnOrder:[];
    const curTurnUid=(st.phase==="play-c1"||st.phase==="play-c2")?(tOrder[+st.turnPos||0]||""):((st.phase==="informer-c1"||st.phase==="informer-c2")?infUid:"");

    const hud='<div class="dc-hud">'
      +'<span class="dc-round-pill">CASE '+r+(maxR?' / '+maxR:'')+'</span>'
      +'<span class="dc-inf-pill">🎩 Informer: <b>'+bgEsc(dcOnName(infUid))+'</b></span>'
    +'</div>'
    +'<div class="dc-scores">'
      +ids.map(id=>'<div class="dc-spod '+(id===infUid?'inf':'')+(id===curTurnUid?' turn':'')+'"><div class="dc-spod-av">'+(dcOnPhoto(id)?'<img src="'+bgEsc(dcOnPhoto(id))+'" alt="">':bgEsc(dcOnName(id)[0]))+'</div><span>'+bgEsc(dcOnName(id))+'</span><span class="dc-spod-vp">'+(+(st.scores?.[id]||0))+'</span></div>').join("")
    +'</div>';

    const nbCard=(compact)=>nb?('<div class="dc-notebook '+(compact?'compact ':'')+(dcHoldNb?'holding ':'')+(isCon?'is-con':'is-det')+'" data-dchold="1" role="button" tabindex="0">'
      +'<div class="dc-nb-cov"><div style="font-size:'+(compact?22:34)+'px">📓</div><b style="color:#fde047;font-size:'+(compact?13.5:16)+'px">HOLD TO OPEN YOUR NOTEBOOK</b><small style="color:#b8a596;font-size:11px">Release to keep it secret</small></div>'
      +'<div class="dc-nb-rev">'
        +(isCon
          ?'<span class="dc-blank-stamp">BLANK PAGE</span><b style="font-size:16px;margin-top:3px">🕵️ YOU ARE THE CONSPIRATOR!</b><small style="font-size:11.5px;color:#7f1d1d">Study the cards on the table &amp; bluff your way through!</small>'
          :'<small style="font-size:10px;font-weight:950;letter-spacing:1.4px;color:#8c2323">SECRET WORD</small><b style="font-family:Georgia,serif;font-size:24px;font-style:italic">“'+bgEsc(nb.word||"")+'”</b><small style="font-size:11px;color:#475569">'+(isInf?'You are the Informer — hope the Conspirator isn’t caught by 2+ Detectives!':'You are a Detective — play matching cards &amp; spot the bluff!')+'</small>')
      +'</div>'
    +'</div>'):'';

    if(dcIsTvScreen()&&st.phase!=="finished"){
      const topbar=tvPartyTopbarHtml({
        ico:"🔎",title:"Detective Club · Case "+r+(maxR?"/"+maxR:""),
        sub:"Informer: "+dcOnName(infUid),
        pillsHtml:'<span class="tvp-pill gold">ROOM '+bgEsc(dcRoom)+'</span>',
        prefix:"dc",meta:dcOnMeta,isHost:dcHost
      });
      const scoreRail='<div class="tvp-tv-score-rail">'+ids.map(id=>'<span class="tvp-tv-spod'+(id===curTurnUid?' hot':(id===infUid?' done':''))+'">'+bgEsc(dcOnName(id))+(id===infUid?' 🎩':'')+' <span class="tvp-tv-spod-pts">'+(+(st.scores?.[id]||0))+' VP</span></span>').join("")+'</div>';
      if(st.phase==="informer-c1"){
        dcMount('<div class="tvp-stage th-dc">'+topbar+scoreRail
          +'<div class="tvp-hero-banner"><small>CASE '+r+' · SECRET WORD</small><h2>🖋️ '+bgEsc(dcOnName(infUid))+' is choosing the Secret Word &amp; Card #1…</h2><p>One random Detective will receive a BLANK notebook!</p></div>'
          +dcTableGridHtml(ids,dcOnName,dcOnPhoto,infUid,st.played,{turnId:infUid})+'</div>');
        return;
      }
      if(st.phase==="notebook"){
        const pubRdy=st.readyMap||{},others=ids.filter(id=>id!==infUid);
        const rdyCnt=others.filter(id=>pubRdy[id]).length;
        const slots='<div class="tvp-slots-grid">'+others.map(id=>tvPartySlotCardHtml({
          name:dcOnName(id),photo:dcOnPhoto(id),locked:Boolean(pubRdy[id]),short:true,
          backCls:"bk-dc",backIco:"📓",backBrand:"NOTEBOOK",lockLbl:"SEALED",
          emptyIco:"👀",emptyLbl:"Reading…"
        })).join("")+'</div>';
        dcMount('<div class="tvp-stage th-dc">'+topbar+scoreRail
          +'<div class="tvp-hero-banner"><small>NOTEBOOKS DISTRIBUTED · '+rdyCnt+'/'+others.length+' READY</small><h2>📓 Hold to Peek at Your Victorian Notebook on Your Phone!</h2><p>Informer’s 1st Evidence Card is already on the table below.</p></div>'
          +dcTableGridHtml([infUid],dcOnName,dcOnPhoto,infUid,st.played)
          +slots
          +(dcHost?'<button type="button" class="dc-btn-brass" style="max-width:360px;margin:0 auto" data-dc="on-force-nb">⚡ Start Card Turns Now</button>':'')+'</div>');
        return;
      }
      if(st.phase==="play-c1"||st.phase==="informer-c2"||st.phase==="play-c2"){
        const cardNum=(st.phase==="play-c1")?1:2;
        dcMount('<div class="tvp-stage th-dc">'+topbar+scoreRail
          +'<div class="tvp-hero-banner"><small>EVIDENCE TABLE · CARD #'+cardNum+'</small><h2>🃏 '+bgEsc(dcOnName(curTurnUid))+'’s Turn — Laying Evidence Card #'+cardNum+'</h2><p>Watch each detective’s evidence drop onto the parlour table!</p></div>'
          +dcTableGridHtml(ids,dcOnName,dcOnPhoto,infUid,st.played,{turnId:curTurnUid})+'</div>');
        return;
      }
      if(st.phase==="discuss"){
        const alibiOrder=[infUid,...tOrder],aPos=Math.min(alibiOrder.length-1,+st.alibiPos||0),speakerId=alibiOrder[aPos];
        dcMount('<div class="tvp-stage th-dc">'+topbar+scoreRail
          +'<div class="tvp-hero-banner"><small>WAX SEAL BROKEN · SECRET WORD · ALIBI '+(aPos+1)+'/'+alibiOrder.length+'</small><h2 style="font-family:Georgia,serif;font-style:italic">“'+bgEsc(st.wordRevealed||"")+'”</h2><p>🎤 <b>'+bgEsc(dcOnName(speakerId))+'</b> explains their 2 Evidence Cards!</p></div>'
          +dcTableGridHtml(ids,dcOnName,dcOnPhoto,infUid,st.played,{spotId:speakerId})
          +(dcHost?'<div class="row" style="max-width:480px;margin:0 auto;width:100%">'+(aPos<alibiOrder.length-1?'<button type="button" class="dc-btn-mahog" data-dc="on-alibi-next">Next Alibi →</button>':'')+'<button type="button" class="dc-btn-brass" data-dc="on-start-vote">🔍 Start Magnifying Glass Vote</button></div>':'')+'</div>');
        return;
      }
      if(st.phase==="vote"){
        const voters=tOrder,pubV=st.votedMap||{};
        const slots='<div class="tvp-slots-grid">'+voters.map(id=>tvPartySlotCardHtml({
          name:dcOnName(id),photo:dcOnPhoto(id),locked:Boolean(pubV[id]),short:true,
          backCls:"bk-dc",backIco:"🔍",backBrand:"ACCUSATION",lockLbl:"PLACED",
          emptyIco:"🤔",emptyLbl:"Suspecting…"
        })).join("")+'</div>';
        dcMount('<div class="tvp-stage th-dc">'+topbar+scoreRail
          +'<div class="tvp-hero-banner"><small>MAGNIFYING GLASS VOTE · SECRET WORD</small><h2 style="font-family:Georgia,serif;font-style:italic">“'+bgEsc(st.wordRevealed||"")+'”</h2><p>Place your Magnifying Glass on your phone — who had the BLANK notebook?</p></div>'
          +dcTableGridHtml(ids,dcOnName,dcOnPhoto,infUid,st.played)+slots
          +(dcHost?'<button type="button" class="dc-btn-mahog" style="max-width:360px;margin:0 auto" data-dc="on-force-vote">⚡ Reveal Blank Notebook Now</button>':'')+'</div>');
        return;
      }
      if(st.phase==="reveal"&&st.reveal){
        const rev=st.reveal;
        dcMount('<div class="tvp-stage th-dc">'+topbar+scoreRail
          +'<div class="sf-debrief '+(rev.escaped?'spy-win':'')+'"><span class="'+(rev.escaped?'sf-stamp-red':'sf-stamp-green')+'">'+(rev.escaped?'CONSPIRATOR ESCAPED!':'CONSPIRATOR BUSTED!')+'</span><h2>📓 '+bgEsc(dcOnName(rev.conspiratorUid))+' had the BLANK Notebook!</h2><p>Secret Word: <b>“'+bgEsc(st.wordRevealed||"")+'”</b></p></div>'
          +dcTableGridHtml(ids,dcOnName,dcOnPhoto,infUid,st.played,{conId:rev.conspiratorUid,voteMap:rev.voteMap||{}})
          +(dcHost?'<button type="button" class="dc-btn-brass" style="max-width:380px;margin:0 auto" data-dc="on-next">'+(maxR&&r>=maxR?'🏆 Show Final Podium':'➡️ Next Case')+'</button>':'')+'</div>');
        return;
      }
    }

    if(dcIsTvOnlyCtrl()&&st.phase!=="finished"){
      const ctrlBar=tvPartyCtrlBarHtml("🔎","Case "+r,(+(st.scores?.[H.uid]||0))+" VP");
      if(st.phase==="play-c1"||st.phase==="informer-c2"||st.phase==="play-c2"){
        const isMyTurn=(H.uid===curTurnUid),cardNum=(st.phase==="play-c1")?1:2;
        const actKey=(st.phase==="play-c1")?"on-play-c1":(st.phase==="informer-c2"?"on-inf-c2":"on-play-c2");
        dcMount('<div class="dc-arena">'+ctrlBar
          +'<div style="text-align:center;padding:8px 10px;border-radius:14px;background:'+(isMyTurn?'linear-gradient(135deg,#14532d,#0f2933)':'rgba(255,255,255,.05)')+';border:1.5px solid '+(isMyTurn?'#4ade80':'#4a2f1f')+'"><b style="font-size:15px;color:'+(isMyTurn?'#bbf7d0':'#fde68a')+'">'+(isMyTurn?('🃏 YOUR TURN — Lay Card #'+cardNum+' on TV!'):('👀 Look at TV — '+bgEsc(dcOnName(curTurnUid))+' is playing Card #'+cardNum))+'</b></div>'
          +nbCard(true)+dcHandGridHtml(hand,isMyTurn,dcSelCard)
          +(isMyTurn?'<button type="button" class="dc-btn-brass" data-dc="'+actKey+'" '+(!dcSelCard?'disabled':'')+'>🃏 Place Card #'+cardNum+' on TV Table</button>':'')
          +'</div>');
        return;
      }
      if(st.phase==="discuss"){
        const alibiOrder=[infUid,...tOrder],aPos=Math.min(alibiOrder.length-1,+st.alibiPos||0),speakerId=alibiOrder[aPos];
        dcMount('<div class="dc-arena">'+ctrlBar
          +'<div class="tvp-ctrl-locked"><span>🎤</span><b>Alibi Spotlight on TV!</b><p>Secret Word: <b>“'+bgEsc(st.wordRevealed||"")+'”</b><br>Now explaining: <b>'+bgEsc(dcOnName(speakerId))+'</b></p></div>'
          +((isInf||dcHost)?'<div style="display:grid;gap:8px">'+(aPos<alibiOrder.length-1?'<button type="button" class="dc-btn-mahog" data-dc="on-alibi-next">Next Alibi →</button>':'')+'<button type="button" class="dc-btn-brass" data-dc="on-start-vote">🔍 Start Magnifying Glass Vote</button></div>':'')
          +'</div>');
        return;
      }
    }

    // Phase 1: Informer picks Word + Card #1
    if(st.phase==="informer-c1"){
      if(isInf){
        const ideas=dcShuf(DC_WORD_IDEAS).slice(0,5);
        dcMount(
          '<div class="dc-arena">'+hud
            +'<div style="text-align:center"><small style="font-size:10.5px;font-weight:950;letter-spacing:1.6px;color:#fde047">YOU ARE THE INFORMER</small><h2 style="font-size:20px;margin:2px 0 4px">Pick Card #1 &amp; Secret Word</h2><p class="idg-small" style="margin:0">Think of a word connecting <b>2 cards</b> in your hand, then play your 1st card. One random player gets a BLANK notebook!</p></div>'
            +'<input id="dc-word-inp" class="dc-word-inp" value="'+bgEsc(dcDraftWord)+'" placeholder="Type Secret Word (e.g. Eclipse)" maxlength="36">'
            +'<div class="dc-inspo-row">'+ideas.map(w=>'<button type="button" class="dc-inspo-chip" data-dc="inspo" data-v="'+bgEsc(w)+'">💡 '+bgEsc(w)+'</button>').join("")+'</div>'
            +'<div class="idg-small" style="text-align:center;margin-top:2px">Tap a card below to select Card #1 (🔍 to zoom):</div>'
            +dcHandGridHtml(hand,true,dcSelCard)
            +'<button type="button" class="dc-btn-brass" data-dc="on-inf-c1" '+(!dcSelCard||!dcDraftWord.trim()?'disabled':'')+'>📓 Send Notebooks &amp; Lay Card #1</button>'
          +'</div>'
        );
      }else{
        dcMount(
          '<div class="dc-arena">'+hud
            +'<div class="cah-wait-box" style="border-color:#e6b85c66"><div style="font-size:34px;margin-bottom:4px">🖋️</div><b>'+bgEsc(dcOnName(infUid))+' is writing the Secret Word…</b><div class="idg-small" style="margin-top:4px">Inspect your 6 Evidence Cards while waiting (tap any card to zoom).</div></div>'
            +dcHandGridHtml(hand,false,0)
          +'</div>'
        );
      }
      return;
    }

    // Phase 2: Notebooks Distributed
    if(st.phase==="notebook"){
      const pubRdy=st.readyMap||{};
      const others=ids.filter(id=>id!==infUid);
      const rdyCnt=others.filter(id=>pubRdy[id]).length;
      const iReady=isInf||Boolean(pubRdy[H.uid]||dcOnReadyMap[H.uid]);
      dcMount(
        '<div class="dc-arena">'+hud
          +'<div style="text-align:center"><small style="font-size:10.5px;font-weight:950;letter-spacing:1.6px;color:#fde047">NOTEBOOKS DEALT</small><h2 style="font-size:21px;margin:2px 0 4px">'+(isInf?'Waiting for Detectives to Open Notebooks':'Open Your Victorian Notebook')+'</h2></div>'
          +nbCard(false)
          +(iReady
            ?'<div class="cah-wait-box" style="border-color:#4ade8066"><b>✓ Ready! Waiting for others ('+rdyCnt+'/'+others.length+')</b></div>'
            :'<button type="button" class="dc-btn-brass" data-dc="on-nb-ready">✓ Notebook Read — Ready to Play!</button>')
          +'<div class="idg-small" style="text-align:center">Informer’s 1st Evidence Card on the table:</div>'
          +dcTableGridHtml([infUid],dcOnName,dcOnPhoto,infUid,st.played)
          +(dcHost?'<button type="button" class="dc-btn-mahog" data-dc="on-force-nb">⚡ Start Card Turns Now</button>':'')
        +'</div>'
      );
      return;
    }

    // Phase 3 & 4: Play Card #1, Informer Card #2, Play Card #2
    if(st.phase==="play-c1"||st.phase==="informer-c2"||st.phase==="play-c2"){
      const isMyTurn=(H.uid===curTurnUid);
      const cardNum=(st.phase==="play-c1")?1:2;
      const actKey=(st.phase==="play-c1")?"on-play-c1":(st.phase==="informer-c2"?"on-inf-c2":"on-play-c2");
      dcMount(
        '<div class="dc-arena">'+hud
          +'<div style="text-align:center;padding:8px 10px;border-radius:14px;background:'+(isMyTurn?'linear-gradient(135deg,#14532d,#0f2933)':'rgba(255,255,255,.05)')+';border:1.5px solid '+(isMyTurn?'#4ade80':'#4a2f1f')+'">'
            +'<b style="font-size:15px;color:'+(isMyTurn?'#bbf7d0':'#fde68a')+'">'+(isMyTurn?('🃏 YOUR TURN — Play Card #'+cardNum+'!'):('⏳ '+bgEsc(dcOnName(curTurnUid))+' is playing Card #'+cardNum+'…'))+'</b>'
          +'</div>'
          +nbCard(true)
          +dcTableGridHtml(ids,dcOnName,dcOnPhoto,infUid,st.played,{turnId:curTurnUid})
          +'<div class="idg-small" style="text-align:center">Your Hand ('+hand.length+' cards)'+(isMyTurn?' — tap a card to select, 🔍 to zoom':'')+'</div>'
          +dcHandGridHtml(hand,isMyTurn,dcSelCard)
          +(isMyTurn?'<button type="button" class="dc-btn-brass" data-dc="'+actKey+'" '+(!dcSelCard?'disabled':'')+'>🃏 Lay Down Evidence Card #'+cardNum+'</button>':'')
        +'</div>'
      );
      return;
    }

    // Phase 5: Discussion & Alibi Spotlight
    if(st.phase==="discuss"){
      const alibiOrder=[infUid,...tOrder];
      const aPos=Math.min(alibiOrder.length-1,+st.alibiPos||0);
      const speakerId=alibiOrder[aPos];
      const canControl=(isInf||dcHost);
      dcMount(
        '<div class="dc-arena">'+hud
          +'<div class="dc-word-seal"><small>WAX SEAL BROKEN · SECRET WORD</small><b>“'+bgEsc(st.wordRevealed||"")+'”</b></div>'
          +'<div class="sf-asker-bar" style="background:linear-gradient(135deg,rgba(120,53,15,.48),rgba(20,12,8,.9));border-color:#e6b85c88"><div class="sf-asker-av" style="border-color:#fde047;color:#fde047">'+(dcOnPhoto(speakerId)?'<img src="'+bgEsc(dcOnPhoto(speakerId))+'" alt="">':bgEsc(dcOnName(speakerId)[0]))+'</div><div class="sf-asker-copy"><small style="color:#fde047">🎤 ALIBI SPOTLIGHT ('+(aPos+1)+'/'+alibiOrder.length+')</small><b>'+bgEsc(dcOnName(speakerId))+' explains their 2 cards!</b></div></div>'
          +dcTableGridHtml(ids,dcOnName,dcOnPhoto,infUid,st.played,{spotId:speakerId})
          +(canControl?(
            '<div style="display:grid;grid-template-columns:'+(aPos<alibiOrder.length-1?'1fr 1fr':'1fr')+';gap:8px">'
              +(aPos<alibiOrder.length-1?'<button type="button" class="dc-btn-mahog" data-dc="on-alibi-next">Next Alibi →</button>':'')
              +'<button type="button" class="dc-btn-brass" data-dc="on-start-vote">🔍 Start Magnifying Glass Vote</button>'
            +'</div>'
          ):'<p class="idg-small" style="text-align:center;margin:2px 0 0">Listen to everyone’s alibi! Informer starts the Magnifying Glass vote when ready.</p>')
        +'</div>'
      );
      return;
    }

    // Phase 6: Magnifying Glass Vote
    if(st.phase==="vote"){
      const voters=tOrder;
      const pubV=st.votedMap||{};
      const vCnt=voters.filter(id=>pubV[id]||(dcOnVotes[id]?.targetUid)).length;
      const myPick=dcOnVotes?.[H.uid]?.targetUid||dcOnMyVote||"";
      dcMount(
        '<div class="dc-arena">'+hud
          +'<div class="dc-word-seal"><small>SECRET WORD</small><b>“'+bgEsc(st.wordRevealed||"")+'”</b></div>'
          +(isInf?(
            '<div class="cah-wait-box" style="border-color:#e6b85c88"><b>🎩 As Informer, you don’t vote!</b><div class="idg-small" style="margin-top:4px">Hope at most 1 Detective catches the Conspirator so you score <b>+4 VP</b>! ('+vCnt+'/'+voters.length+' voted)</div></div>'
          ):(
            '<div class="sec" style="margin:0"><h3><span>🔍 Place Your Magnifying Glass</span><span>'+vCnt+' / '+voters.length+'</span></h3>'
              +'<p class="idg-small" style="margin:0 0 8px">Who had the <b>BLANK</b> notebook? (Can’t pick yourself or the Informer.)</p>'
              +voters.map(id=>{
                const self=(id===H.uid);
                const on=(myPick===id);
                return '<button type="button" class="nhie-pick '+(on?'on':'')+'" data-dc="on-vote" data-v="'+id+'" '+(self?'disabled':'')+'>'
                  +'<img class="idg-avatar" style="width:40px;height:40px" src="'+bgEsc(dcOnPhoto(id))+'" alt="">'
                  +'<b>'+bgEsc(dcOnName(id))+(self?' (You)':'')+'</b>'
                  +'<span class="nhie-pick-tag">'+(on?'🔍 Accused!':(self?'Self':'Accuse'))+'</span>'
                +'</button>';
              }).join("")
            +'</div>'
          ))
          +dcTableGridHtml(ids,dcOnName,dcOnPhoto,infUid,st.played)
          +(dcHost?'<button type="button" class="dc-btn-mahog" data-dc="on-force-vote">⚡ Reveal Blank Notebook Now</button>':'')
        +'</div>'
      );
      return;
    }

    // Phase 7: Reveal & Official Scoring
    if(st.phase==="reveal"&&st.reveal){
      const rev=st.reveal;
      const rows=ids.map(id=>({id,pts:+(st.scores?.[id]||0),delta:+(rev.roundPts?.[id]||0)})).sort((a,b)=>b.pts-a.pts);
      dcMount(
        '<div class="dc-arena">'+hud
          +'<div class="sf-debrief '+(rev.escaped?'spy-win':'')+'">'
            +'<span class="'+(rev.escaped?'sf-stamp-red':'sf-stamp-green')+'">'+(rev.escaped?'CONSPIRATOR ESCAPED!':'CONSPIRATOR BUSTED!')+'</span>'
            +'<h2>📓 '+bgEsc(dcOnName(rev.conspiratorUid))+' had the BLANK Notebook!</h2>'
            +'<p>'+(rev.escaped
              ?('Only '+rev.hitsOnCon+' Magnifying Glass'+(rev.hitsOnCon===1?'':'es')+' landed on '+dcOnName(rev.conspiratorUid)+'! Conspirator +5 VP · Informer +4 VP'+(rev.hitsOnCon===1?' · Sharp Detective +3 VP':''))
              :(rev.hitsOnCon+' Detectives caught '+dcOnName(rev.conspiratorUid)+' (+3 VP each)! Conspirator & Informer get 0 VP.'))
            +'</p>'
          +'</div>'
          +dcTableGridHtml(ids,dcOnName,dcOnPhoto,infUid,st.played,{conId:rev.conspiratorUid,voteMap:rev.voteMap||{}})
          +'<div class="sec" style="margin:0"><h3><span>🏆 VP Standings</span><span>Case '+r+'</span></h3>'
            +rows.map(row=>'<div class="sf-prow" style="'+(row.id===rev.conspiratorUid?'border-color:#ef4444;background:#260d16':'')+'">'
              +'<div class="sf-pav">'+(dcOnPhoto(row.id)?'<img src="'+bgEsc(dcOnPhoto(row.id))+'" alt="">':bgEsc(dcOnName(row.id)[0]))+'</div>'
              +'<div class="sf-pmeta"><b>'+bgEsc(dcOnName(row.id))+'</b><small>'+(row.id===rev.conspiratorUid?'🕵️ Conspirator':(row.id===rev.informerUid?'🎩 Informer':'🔎 Detective'))+'</small></div>'
              +'<div style="text-align:right"><b style="color:#fde047;font-size:15px">'+row.pts+' VP</b>'+(row.delta?'<div style="font-size:11px;font-weight:950;color:#4ade80">+'+row.delta+'</div>':'')+'</div>'
            +'</div>').join("")
          +'</div>'
          +(dcHost
            ?'<button type="button" class="dc-btn-brass" data-dc="on-next">'+(maxR&&r>=maxR?'🏆 Show Final Podium':'➡️ Next Case (Case '+(r+1)+')')+'</button>'
            :'<p class="idg-small" style="text-align:center">Waiting for host to deal the next case…</p>')
        +'</div>'
      );
      return;
    }

    // Phase 8: Finished
    if(st.phase==="finished"){
      const rows=ids.map(id=>({id,pts:+(st.scores?.[id]||0),st:st.stats?.[id]||{}})).sort((a,b)=>b.pts-a.pts);
      const top=rows[0]?.pts||0;
      const winners=rows.filter(x=>x.pts===top);
      dcMount(
        '<div class="b-winner"><div>🔎</div><p>'+(winners.length>1?'JOINT MASTER DETECTIVES':'GOLDEN MAGNIFYING GLASS')+'</p><h1>'+bgEsc(winners.map(w=>dcOnName(w.id)).join(" & "))+'</h1><p class="b-winner-caption">'+top+' VP across '+(+st.round||1)+' cases!</p></div>'
        +'<div class="sec"><h3><span>Final Standings</span><span>'+(+st.round||1)+' Cases</span></h3>'
          +rows.map((row,i)=>'<div class="idg-score-row"><b>'+(i+1)+'.</b><img class="idg-avatar" style="width:38px;height:38px" src="'+bgEsc(dcOnPhoto(row.id))+'" alt=""><div><b>'+bgEsc(dcOnName(row.id))+'</b><div class="idg-small">🕵️ '+(row.st.escapes||0)+' escapes · 🔍 '+(row.st.catches||0)+' catches · 🎩 '+(row.st.informerWins||0)+' informer wins</div></div><span class="idg-score-num">'+row.pts+'</span></div>').join("")
        +'</div>'
        +(dcHost?'<button type="button" class="dc-btn-brass" data-dc="on-rematch">🔄 Play New Match</button><button type="button" class="dc-btn-mahog" data-dc="on-lobby">Back to Lobby</button>':'')
      );
      return;
    }
  }

  // --- OFFLINE PASS & PLAY SETUP ---
  if(dcScreen==="off-setup"){
    dcMount(
      '<div class="dc-hero"><div class="dc-hero-thumb">'+thumbHtml+'</div><div class="dc-hero-copy"><small>PASS &amp; PLAY · 4–8 PLAYERS</small><b>Detective Club</b><p>Streamlined pass-and-play: peek at your notebook &amp; lay your card in one smooth pass, then debate &amp; vote around the phone!</p></div></div>'
      +'<div class="sec"><h3><span>Detectives ('+dcOffNames.length+'/8)</span><button type="button" class="chip" style="padding:4px 10px;font-size:12px" data-dc="off-addp" '+(dcOffNames.length>=8?'disabled':'')+'>+ Add Player</button></h3>'
        +dcOffNames.map((nm,i)=>'<div class="row"><input data-dc-pname="'+i+'" value="'+bgEsc(nm)+'" placeholder="Detective '+(i+1)+'" maxlength="20">'+(dcOffNames.length>4?'<button type="button" class="ib" data-dc="off-delp" data-i="'+i+'">✕</button>':'')+'</div>').join("")
      +'</div>'
      +'<div class="sec"><h3><span>Match Length</span></h3>'
        +'<div class="chips">'
          +'<button type="button" class="chip '+(dcCyclesMode==="auto"?'on':'')+'" data-dc="cycles" data-v="auto">🏆 Official ('+(dcOffNames.length<=5?'2 Cycles':'1 Cycle')+')</button>'
          +'<button type="button" class="chip '+(dcCyclesMode==="1"?'on':'')+'" data-dc="cycles" data-v="1">⚡ 1 Cycle</button>'
          +'<button type="button" class="chip '+(dcCyclesMode==="2"?'on':'')+'" data-dc="cycles" data-v="2">🎩 2 Cycles</button>'
          +'<button type="button" class="chip '+(dcCyclesMode==="0"?'on':'')+'" data-dc="cycles" data-v="0">∞ Endless</button>'
        +'</div>'
      +'</div>'
      +'<button type="button" class="dc-btn-brass" data-dc="off-start">🃏 Deal 168-Card Evidence Deck</button>'
    );
    return;
  }

  // --- OFFLINE PASS & PLAY GAMEPLAY ---
  if(dcScreen==="off-play"&&dcOff){
    const g=dcOff;
    const nameId=x=>x,noPhoto=()=>"";
    const hud='<div class="dc-hud">'
      +'<span class="dc-round-pill">CASE '+g.round+(g.maxRounds?' / '+g.maxRounds:'')+'</span>'
      +'<span class="dc-inf-pill">🎩 Informer: <b>'+bgEsc(g.informer)+'</b></span>'
    +'</div>'
    +'<div class="dc-scores">'
      +g.players.map(nm=>'<div class="dc-spod '+(nm===g.informer?'inf':'')+'"><div class="dc-spod-av">'+bgEsc(nm[0].toUpperCase())+'</div><span>'+bgEsc(nm)+'</span><span class="dc-spod-vp">'+(g.scores[nm]||0)+'</span></div>').join("")
    +'</div>';

    if(g.phase==="informer-c1"){
      if(!dcOffRevealShield){
        dcMount('<div class="dc-arena">'+hud+'<div class="dx-shield"><div class="dx-shield-av" style="background:#e6b85c">🎩</div><small style="color:#fde047;font-weight:950;letter-spacing:1.6px">INFORMER’S TURN</small><h2 style="font-size:26px;margin:0">Pass to '+bgEsc(g.informer)+'</h2><p class="idg-small" style="margin:0">Choose the Secret Word &amp; your 1st Evidence Card in secret.</p><button type="button" class="dc-btn-brass" data-dc="off-shield-open">I’m '+bgEsc(g.informer)+' — Open Hand</button></div></div>');
        return;
      }
      const ideas=dcShuf(DC_WORD_IDEAS).slice(0,5);
      dcMount(
        '<div class="dc-arena">'+hud
          +'<div style="text-align:center"><b style="color:#fde047;font-size:16px">🎩 '+bgEsc(g.informer)+': Write Secret Word &amp; Pick Card #1</b></div>'
          +'<input id="dc-word-inp" class="dc-word-inp" value="'+bgEsc(dcDraftWord)+'" placeholder="Type Secret Word…" maxlength="36">'
          +'<div class="dc-inspo-row">'+ideas.map(w=>'<button type="button" class="dc-inspo-chip" data-dc="inspo" data-v="'+bgEsc(w)+'">💡 '+bgEsc(w)+'</button>').join("")+'</div>'
          +dcHandGridHtml(g.hands[g.informer],true,dcSelCard)
          +'<button type="button" class="dc-btn-brass" data-dc="off-inf-c1" '+(!dcSelCard||!dcDraftWord.trim()?'disabled':'')+'>📓 Seal Notebooks &amp; Lay Card #1</button>'
        +'</div>'
      );
      return;
    }

    if(g.phase==="play-c1"||g.phase==="play-c2"){
      const cur=g.turnOrder[g.turnPos];
      const isCon=(cur===g.conspirator);
      const cardNum=(g.phase==="play-c1")?1:2;
      if(!dcOffRevealShield){
        dcMount('<div class="dc-arena">'+hud
          +'<div class="dx-shield"><div class="dx-shield-av" style="background:#f5cf7b">'+bgEsc(cur[0].toUpperCase())+'</div><small style="color:#fde047;font-weight:950;letter-spacing:1.6px">CARD #'+cardNum+' · PASS THE PHONE</small><h2 style="font-size:26px;margin:0">Pass to '+bgEsc(cur)+'</h2><p class="idg-small" style="margin:0">'+(cardNum===1?'Read your secret Notebook &amp; play Evidence Card #1.':'Check the new table cards &amp; play Evidence Card #2.')+'</p><button type="button" class="dc-btn-brass" data-dc="off-shield-open">I’m '+bgEsc(cur)+' — View Notebook &amp; Hand</button></div>'
          +dcTableGridHtml(g.players,nameId,noPhoto,g.informer,g.played,{turnId:cur})
        +'</div>');
        return;
      }
      dcMount(
        '<div class="dc-arena">'+hud
          +(isCon
            ?'<div class="dc-word-seal" style="background:linear-gradient(155deg,#4f101d,#1f080d);border-color:#ef4444;color:#fff"><span class="dc-blank-stamp" style="background:#fee2e2">BLANK NOTEBOOK</span><b style="color:#fca5a5;font-size:20px;margin-top:4px;font-style:normal">🕵️ YOU ARE THE CONSPIRATOR!</b><small style="color:#fecdd3;margin-top:3px">Study the table cards below &amp; bluff a matching card!</small></div>'
            :'<div class="dc-word-seal"><small>YOUR NOTEBOOK · SECRET WORD</small><b>“'+bgEsc(g.word)+'”</b></div>')
          +dcTableGridHtml(g.players,nameId,noPhoto,g.informer,g.played,{turnId:cur})
          +'<div class="idg-small" style="text-align:center">'+bgEsc(cur)+'’s Hand — pick Evidence Card #'+cardNum+':</div>'
          +dcHandGridHtml(g.hands[cur],true,dcSelCard)
          +'<button type="button" class="dc-btn-brass" data-dc="off-play-card" '+(!dcSelCard?'disabled':'')+'>🔒 Lay Card #'+cardNum+' &amp; Hide Screen</button>'
        +'</div>'
      );
      return;
    }

    if(g.phase==="informer-c2"){
      if(!dcOffRevealShield){
        dcMount('<div class="dc-arena">'+hud
          +'<div class="dx-shield"><div class="dx-shield-av" style="background:#e6b85c">🎩</div><small style="color:#fde047;font-weight:950;letter-spacing:1.6px">ROUND 2 · INFORMER</small><h2 style="font-size:26px;margin:0">Pass to '+bgEsc(g.informer)+'</h2><p class="idg-small" style="margin:0">Play your 2nd Evidence Card for “Secret Word”!</p><button type="button" class="dc-btn-brass" data-dc="off-shield-open">I’m '+bgEsc(g.informer)+' — Open Hand</button></div>'
          +dcTableGridHtml(g.players,nameId,noPhoto,g.informer,g.played,{turnId:g.informer})
        +'</div>');
        return;
      }
      dcMount(
        '<div class="dc-arena">'+hud
          +'<div class="dc-word-seal"><small>YOUR SECRET WORD</small><b>“'+bgEsc(g.word)+'”</b></div>'
          +dcTableGridHtml(g.players,nameId,noPhoto,g.informer,g.played,{turnId:g.informer})
          +'<div class="idg-small" style="text-align:center">'+bgEsc(g.informer)+'’s Hand — pick Evidence Card #2:</div>'
          +dcHandGridHtml(g.hands[g.informer],true,dcSelCard)
          +'<button type="button" class="dc-btn-brass" data-dc="off-inf-c2" '+(!dcSelCard?'disabled':'')+'>🔒 Lay Card #2 &amp; Hide Screen</button>'
        +'</div>'
      );
      return;
    }

    if(g.phase==="discuss"){
      const order=[g.informer,...g.turnOrder];
      const speaker=order[g.alibiPos]||g.informer;
      dcMount(
        '<div class="dc-arena">'+hud
          +'<div class="dc-word-seal"><small>WAX SEAL BROKEN · SECRET WORD</small><b>“'+bgEsc(g.word)+'”</b></div>'
          +'<div class="sf-asker-bar" style="background:linear-gradient(135deg,rgba(120,53,15,.48),rgba(20,12,8,.9));border-color:#e6b85c88"><div class="sf-asker-av" style="border-color:#fde047;color:#fde047">'+bgEsc(speaker[0].toUpperCase())+'</div><div class="sf-asker-copy"><small style="color:#fde047">🎤 ALIBI SPOTLIGHT ('+(g.alibiPos+1)+'/'+order.length+')</small><b>'+bgEsc(speaker)+' explains their 2 cards!</b></div></div>'
          +dcTableGridHtml(g.players,nameId,noPhoto,g.informer,g.played,{spotId:speaker})
          +'<div style="display:grid;grid-template-columns:'+(g.alibiPos<order.length-1?'1fr 1fr':'1fr')+';gap:8px">'
            +(g.alibiPos<order.length-1?'<button type="button" class="dc-btn-mahog" data-dc="off-alibi-next">Next Alibi →</button>':'')
            +'<button type="button" class="dc-btn-brass" data-dc="off-start-vote">🔍 Place Magnifying Glasses</button>'
          +'</div>'
        +'</div>'
      );
      return;
    }

    if(g.phase==="vote"){
      const voters=g.turnOrder;
      const allDone=voters.every(v=>dcOffVotes[v]);
      dcMount(
        '<div class="dc-arena">'+hud
          +'<div class="dc-word-seal"><small>MAGNIFYING GLASS ACCUSATIONS</small><b>“'+bgEsc(g.word)+'”</b></div>'
          +'<p class="idg-small" style="margin:0;text-align:center">Each Detective (except Informer '+bgEsc(g.informer)+') places their 🔍 Magnifying Glass on who they think had the BLANK notebook!</p>'
          +voters.map(v=>'<div class="sec" style="margin:0;padding:10px"><h3 style="margin-bottom:7px"><span>🔍 '+bgEsc(v)+' accuses:</span><span style="color:#fde047">'+(dcOffVotes[v]?bgEsc(dcOffVotes[v]):'Pick…')+'</span></h3><div class="chips">'
            +voters.filter(t=>t!==v).map(t=>'<button type="button" class="chip '+(dcOffVotes[v]===t?'on':'')+'" style="padding:6px 11px;font-size:13px" data-dc="off-vote" data-from="'+bgEsc(v)+'" data-to="'+bgEsc(t)+'">'+bgEsc(t)+'</button>').join("")
          +'</div></div>').join("")
          +'<button type="button" class="dc-btn-brass" data-dc="off-reveal" '+(!allDone?'disabled':'')+'>📓 Reveal Blank Notebook &amp; Score!</button>'
        +'</div>'
      );
      return;
    }

    if(g.phase==="reveal"&&g.reveal){
      const rev=g.reveal;
      const rows=g.players.map(nm=>({nm,pts:g.scores[nm]||0,delta:rev.roundPts[nm]||0})).sort((a,b)=>b.pts-a.pts);
      dcMount(
        '<div class="dc-arena">'+hud
          +'<div class="sf-debrief '+(rev.escaped?'spy-win':'')+'">'
            +'<span class="'+(rev.escaped?'sf-stamp-red':'sf-stamp-green')+'">'+(rev.escaped?'CONSPIRATOR ESCAPED!':'CONSPIRATOR BUSTED!')+'</span>'
            +'<h2>📓 '+bgEsc(g.conspirator)+' had the BLANK Notebook!</h2>'
            +'<p>'+(rev.escaped
              ?('Only '+rev.hitsOnCon+' Magnifying Glass'+(rev.hitsOnCon===1?'':'es')+' landed on '+g.conspirator+'! Conspirator +5 VP · Informer +4 VP'+(rev.hitsOnCon===1?' · Sharp Detective +3 VP':''))
              :(rev.hitsOnCon+' Detectives caught '+g.conspirator+' (+3 VP each)! Conspirator & Informer get 0 VP.'))
            +'</p>'
          +'</div>'
          +dcTableGridHtml(g.players,nameId,noPhoto,g.informer,g.played,{conId:g.conspirator,voteMap:rev.voteMap})
          +'<div class="sec" style="margin:0"><h3><span>🏆 VP Standings</span><span>Case '+g.round+'</span></h3>'
            +rows.map(row=>'<div class="sf-prow" style="'+(row.nm===g.conspirator?'border-color:#ef4444;background:#260d16':'')+'">'
              +'<div class="sf-pav">'+bgEsc(row.nm[0].toUpperCase())+'</div>'
              +'<div class="sf-pmeta"><b>'+bgEsc(row.nm)+'</b><small>'+(row.nm===g.conspirator?'🕵️ Conspirator':(row.nm===g.informer?'🎩 Informer':'🔎 Detective'))+'</small></div>'
              +'<div style="text-align:right"><b style="color:#fde047;font-size:15px">'+row.pts+' VP</b>'+(row.delta?'<div style="font-size:11px;font-weight:950;color:#4ade80">+'+row.delta+'</div>':'')+'</div>'
            +'</div>').join("")
          +'</div>'
          +'<button type="button" class="dc-btn-brass" data-dc="off-next">'+(g.maxRounds&&g.round>=g.maxRounds?'🏆 Final Podium':'➡️ Next Case (Case '+(g.round+1)+')')+'</button>'
        +'</div>'
      );
      return;
    }

    if(g.phase==="finished"){
      const rows=g.players.map(nm=>({nm,pts:g.scores[nm]||0,st:g.stats[nm]||{}})).sort((a,b)=>b.pts-a.pts);
      const top=rows[0]?.pts||0;
      const winners=rows.filter(x=>x.pts===top).map(x=>x.nm);
      dcMount(
        '<div class="b-winner"><div>🔎</div><p>'+(winners.length>1?'JOINT MASTER DETECTIVES':'GOLDEN MAGNIFYING GLASS')+'</p><h1>'+bgEsc(winners.join(" & "))+'</h1><p class="b-winner-caption">'+top+' VP across '+g.round+' cases!</p></div>'
        +'<div class="sec"><h3>Final Standings</h3>'
          +rows.map((r,i)=>'<div class="idg-score-row"><b>'+(i+1)+'.</b><div><b>'+bgEsc(r.nm)+'</b><div class="idg-small">🕵️ '+(r.st.escapes||0)+' escapes · 🔍 '+(r.st.catches||0)+' catches</div></div><span class="idg-score-num">'+r.pts+'</span></div>').join("")
        +'</div>'
        +'<button type="button" class="dc-btn-brass" data-dc="off-start">🔄 Play Again</button>'
        +'<button type="button" class="dc-btn-mahog" data-dc="off-setup">Change Players / Settings</button>'
      );
      return;
    }
  }
}

// ---------- DETECTIVE CLUB HOLD-TO-PEEK & CLICK / INPUT LISTENERS ----------
function dcStartHold(e){
  const el=e.target.closest("[data-dchold]");
  if(!el)return;
  e.preventDefault();
  if(dcHoldNb)return;
  dcHoldNb=true;
  window.CHIF_SFX?.play("cardFlip");
  el.classList.add("holding");
}
function dcEndHold(){
  if(!dcHoldNb)return;
  dcHoldNb=false;
  const el=app.querySelector("[data-dchold]");
  if(el)el.classList.remove("holding");
}
document.addEventListener("pointerdown",dcStartHold,true);
document.addEventListener("pointerup",dcEndHold,true);
document.addEventListener("pointercancel",dcEndHold,true);
document.addEventListener("touchend",dcEndHold,true);
document.addEventListener("touchcancel",dcEndHold,true);
window.addEventListener("blur",dcEndHold);

CHIF.input.onInput(["#dc-join-code", "#dc-word-inp", "data-dc-pname"],e=>{
  const t=e.target;
  if(t.id==="dc-join-code"){dcOnJoinCode=t.value.toUpperCase();return}
  if(t.id==="dc-word-inp"){
    dcDraftWord=t.value;
    const btn=app.querySelector('[data-dc="on-inf-c1"],[data-dc="off-inf-c1"]');
    if(btn)btn.disabled=(!dcSelCard||!dcDraftWord.trim());
    return;
  }
  if(t.dataset?.dcPname!==undefined){dcOffNames[+t.dataset.dcPname]=t.value;return}
},true);

CHIF.input.onClick(["data-dc"],async e=>{
  const b=e.target.closest("[data-dc]");
  if(!b)return;
  const a=b.dataset.dc;
  if((a==="how-close"||a==="zoom-close")&&b.classList.contains("idg-modal")&&e.target!==b)return;
  e.preventDefault();e.stopImmediatePropagation();
  dcErr="";
  try{
    if(a==="home"){
      if(dcRoom){
        if(!(await CHIF.ui.confirm(dcHost?"Leave and close this Detective Club room for everyone?":"Leave this Detective Club room?")))return;
        if(dcHost)await update(dcR("scState"),{phase:"closed"}).catch(()=>{});
        await remove(ref(db,"rooms/"+dcRoom+"/players/"+H.uid)).catch(()=>{});
      }
      dcClose();return;
    }
    if(a==="back"){
      if(dcRoom){
        if(!(await CHIF.ui.confirm(dcHost?"Leave and close this Detective Club room for everyone?":"Leave this Detective Club room?")))return;
        if(dcHost)await update(dcR("scState"),{phase:"closed"}).catch(()=>{});
        await remove(ref(db,"rooms/"+dcRoom+"/players/"+H.uid)).catch(()=>{});
        dcStopOnline();clearSession();stopPresence();dcScreen="hub";dcRender();return;
      }
      if(dcScreen==="off-play"){if(!(await CHIF.ui.confirm("End this offline Detective Club match?")))return;dcOff=null;dcScreen="off-setup";dcRender();return}
      if(dcScreen==="hub"){dcStopOnline();dcScreen="";CHIF.nav.goHome();return}
      dcScreen="hub";dcRender();return;
    }
    if(a==="how-open"){dcHowOpen=true;dcRender();return}
    if(a==="how-close"){dcHowOpen=false;dcRender();return}
    if(a==="zoom"){dcZoomId=+b.dataset.v||0;dcRender();return}
    if(a==="zoom-close"){dcZoomId=0;dcRender();return}
    if(a==="cycles"){dcCyclesMode=b.dataset.v||"auto";dcRender();return}
    if(a==="inspo"){dcDraftWord=b.dataset.v||"";dcRender();return}
    if(a==="sel-card"){dcSelCard=(dcSelCard===+b.dataset.v)?0:+b.dataset.v;window.CHIF_SFX?.play("soft");dcRender();return}

    // Online forms & lobby
    if(a==="on-create-form"){dcScreen="on-create";dcRender();return}
    if(a==="on-join-form"){dcScreen="on-join";dcRender();return}
    if(a==="on-create-go"){dcOnBusy=true;dcRender();try{await dcOnCreate()}finally{dcOnBusy=false}return}
    if(a==="on-join-go"){dcOnBusy=true;dcRender();try{await dcOnJoin(document.getElementById("dc-join-code")?.value||dcOnJoinCode)}finally{dcOnBusy=false}return}
    if(a==="tv-set"&&dcHost&&dcRoom){const v=String(b.dataset.v||"");await update(ref(db,"rooms/"+dcRoom+"/meta"),{tvUid:v,tvFocus:dcOnMeta.tvFocus||"tv-only"});if(typeof catShowToast==="function")catShowToast(v?("📺 TV Screen: "+dcOnName(v)):"📺 TV Screen turned off");return}
    if(a==="tv-focus"&&(dcHost||dcIsTvScreen())&&dcRoom){await update(ref(db,"rooms/"+dcRoom+"/meta"),{tvFocus:b.dataset.v==="both"?"both":"tv-only"});return}
    if(a==="lobby-cycles"&&dcHost&&dcRoom){
      const m=b.dataset.v||"auto";
      await update(ref(db,"rooms/"+dcRoom+"/meta"),{cyclesMode:m});
      await update(dcR("scState"),{cyclesMode:m});return;
    }
    if(a==="on-start"||a==="on-rematch"){await dcHostStartMatch();return}
    if(a==="on-lobby"&&dcHost){await update(dcR("scState"),{phase:"waiting",round:0});return}

    // Online gameplay
    if(a==="on-inf-c1"&&dcRoom&&dcSelCard&&dcDraftWord.trim()){
      await dcSendAction({type:"informer-c1",cardId:dcSelCard,word:dcDraftWord.trim()});
      dcSelCard=0;dcDraftWord="";window.CHIF_SFX?.play("lockIn");return;
    }
    if(a==="on-nb-ready"&&dcRoom){
      await set(dcR("wyrVotes/dcrdy_"+(dcOnState.round||1)+"/"+H.uid),{ready:true,ts:Date.now()});
      window.CHIF_SFX?.play("lockIn");return;
    }
    if(a==="on-force-nb"&&dcHost){await dcHostCheckNotebookReady(true);return}
    if(a==="on-play-c1"&&dcRoom&&dcSelCard){
      await dcSendAction({type:"play-c1",cardId:dcSelCard});
      dcSelCard=0;window.CHIF_SFX?.play("cardFlip");return;
    }
    if(a==="on-inf-c2"&&dcRoom&&dcSelCard){
      await dcSendAction({type:"informer-c2",cardId:dcSelCard});
      dcSelCard=0;window.CHIF_SFX?.play("cardFlip");return;
    }
    if(a==="on-play-c2"&&dcRoom&&dcSelCard){
      await dcSendAction({type:"play-c2",cardId:dcSelCard});
      dcSelCard=0;window.CHIF_SFX?.play("cardFlip");return;
    }
    if(a==="on-alibi-next"&&dcRoom){await dcSendAction({type:"alibi-next"});return}
    if(a==="on-start-vote"&&dcRoom){await dcSendAction({type:"start-vote"});return}
    if(a==="on-vote"&&dcRoom){
      dcOnMyVote=b.dataset.v;
      await set(dcR("wyrVotes/dcvot_"+(dcOnState.round||1)+"/"+H.uid),{targetUid:dcOnMyVote,ts:Date.now()});
      window.CHIF_SFX?.play("lockIn");dcRender();return;
    }
    if(a==="on-force-vote"&&dcHost){await dcHostCheckVotes(true);return}
    if(a==="on-next"&&dcHost){await dcHostNextOrFinish();return}

    // Offline actions
    if(a==="off-setup"){dcScreen="off-setup";dcRender();return}
    if(a==="off-addp"){if(dcOffNames.length<8){dcOffNames.push("Detective "+(dcOffNames.length+1));dcRender()}return}
    if(a==="off-delp"){if(dcOffNames.length>4){dcOffNames.splice(+b.dataset.i,1);dcRender()}return}
    if(a==="off-start"){dcStartOffline();return}
    if(a==="off-shield-open"){dcOffRevealShield=true;dcSelCard=0;window.CHIF_SFX?.play("cardFlip");dcRender();return}
    if(a==="off-inf-c1"&&dcOff&&dcSelCard&&dcDraftWord.trim()){
      const g=dcOff;
      const idx=g.hands[g.informer].indexOf(dcSelCard);
      if(idx!==-1)g.hands[g.informer].splice(idx,1);
      g.word=dcDraftWord.trim();
      g.played[g.informer]=[dcSelCard];
      g.phase="play-c1";g.turnPos=0;dcOffRevealShield=false;dcSelCard=0;dcDraftWord="";
      window.CHIF_SFX?.play("lockIn");dcRender();return;
    }
    if(a==="off-play-card"&&dcOff&&dcSelCard){
      const g=dcOff;
      const cur=g.turnOrder[g.turnPos];
      const idx=g.hands[cur].indexOf(dcSelCard);
      if(idx!==-1)g.hands[cur].splice(idx,1);
      if(!Array.isArray(g.played[cur]))g.played[cur]=[];
      g.played[cur].push(dcSelCard);
      g.turnPos++;
      dcOffRevealShield=false;dcSelCard=0;
      if(g.turnPos>=g.turnOrder.length){
        g.turnPos=0;
        if(g.phase==="play-c1"){g.phase="informer-c2"}
        else{g.phase="discuss";g.alibiPos=0;window.CHIF_SFX?.play("dxChime")}
      }else{window.CHIF_SFX?.play("cardFlip")}
      dcRender();return;
    }
    if(a==="off-inf-c2"&&dcOff&&dcSelCard){
      const g=dcOff;
      const idx=g.hands[g.informer].indexOf(dcSelCard);
      if(idx!==-1)g.hands[g.informer].splice(idx,1);
      g.played[g.informer].push(dcSelCard);
      g.phase="play-c2";g.turnPos=0;dcOffRevealShield=false;dcSelCard=0;
      window.CHIF_SFX?.play("cardFlip");dcRender();return;
    }
    if(a==="off-alibi-next"&&dcOff){dcOff.alibiPos=Math.min(dcOff.players.length-1,dcOff.alibiPos+1);dcRender();return}
    if(a==="off-start-vote"&&dcOff){dcOffVotes={};dcOff.phase="vote";window.CHIF_SFX?.play("alarm");dcRender();return}
    if(a==="off-vote"&&dcOff){dcOffVotes[b.dataset.from]=b.dataset.to;window.CHIF_SFX?.play("soft");dcRender();return}
    if(a==="off-reveal"&&dcOff){dcOffTallyAndReveal();return}
    if(a==="off-next"&&dcOff){
      if(dcOff.maxRounds&&dcOff.round>=dcOff.maxRounds){dcOff.phase="finished";dcRender();return}
      dcOffStartRound(dcOff.round+1);dcRender();return;
    }
  }catch(err){
    dcErr=err?.message||String(err);
    dcRender();
  }
},true);



  return {
    id: "detectiveclub",
    kind: "dc",
    title: "Detective Club",
    open: dcOpenGame,
    onSync: async (code, isHost) => { dcRoom = code; dcHost = isHost; return dcOnSync(code, isHost); },
    stopAll: () => { dcStopOnline(); dcOff = null; dcScreen = ""; dcErr = ""; },
    render: dcRender,
    getScreen: () => dcScreen,
    getRoom: () => dcRoom,
    isHost: () => dcHost,
    extractTournamentResult: (ctx, h) => {
      if(dcRoom && dcOnState?.phase === "finished"){
        const sp = Object.keys(dcOnPlayers || {}).map(id => ({ name: dcOnPlayers[id]?.name || "Player", score: +(dcOnState.scores?.[id] || 0) })).sort((a, b) => b.score - a.score);
        return h.scoreRes("dc:" + dcRoom + ":" + (dcOnState.round || 1), sp);
      }
      return null;
    }
  };

}
