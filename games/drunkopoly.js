/* ============================================================================
   CHIFCHAF Lazy Game Module — drunkopoly (Phase 13 · v243)
   Loaded on demand via CHIF.loader.load('drunkopoly')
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
    clearSession, ek2TriggerFx, ekShuf, ekStopAll, ekUid, fsButtonsHtml, fsEnter, fsExit,
    getProfile, indStopAll, jhStopAll, profileFieldHtml, qgAwardLocalQuickGame, queueDraw, renderToApp, rkAutoRecordNamedWinner,
    rkOpenModal, rkRowsFor, saveSession, stopPresence, trackPresence, tvGroupSeats, tvLiveToggleBtnHtml, tvLobbyControlsHtml,
    tvPartyApplyClasses, tvPartyClearClasses, tvPartyCtrlBarHtml, tvPartyLobbyCardHtml, tvPartyLobbyRowHtml, tvPartySlotCardHtml, tvPartyTopbarHtml, tvResolveSides
  } = H;

// ============================================================================
// DRUNK-OPOLY 3D — 36-SQUARE NEON PARTY BOARD GAME (OFFLINE, BOTS & ONLINE)
// ============================================================================
var doScreen="",doErr="",doBusy=false,doSyncErr=false;
var doRoom="",doHost=false,doMeta={},doOnPlayers={},doOnState={};
var doJoinCode="",doUn=[],doProcessedActs=new Set(),doHostBusy=false;
var doLocal=null,doCam3d=true,doAutoZoom=true,doZoomTile=-1,doInspectTile=-1;
var doRulesOpen=false,doActiveRulesOpen=false,doPeekBoard=false;
var doTargetSel=[],doRuleDraft="",doAnimTimer=null,doAnimPos={},doHopPid="",doDiceRollAnim=false;
var doTimerSec=0,doTimerLeft=0,doTimerRun=false,doTimerInt=null,doLastAnimKey="";
var doSetup={mode:"pass",drinkMode:"drinks",laps:2,botCount:3,localPlayers:["Player 1","Player 2","Player 3","Player 4"]};

const DO_COLORS=["#facc15","#22c55e","#38bdf8","#f43f5e","#a855f7","#fb923c","#ec4899","#2dd4bf"];
const DO_BOT_NAMES=["Tipsy Bot","Shotgun Sam","Captain Pour","DJ Double","Baron Brew","Dizzy Dan"];
const DO_PRESET_RULES=[
  "Drink with your non-dominant hand only!",
  "No pointing with fingers — elbows only!",
  "No saying anyone’s real first name!",
  "No swearing — slip up = 1 sip!",
  "Remove the imaginary Little Green Man before sipping!",
  "Say 'Cheers Boss!' before every single sip!",
  "No saying the words 'Drink', 'Sip' or 'Shot'!",
  "Keep your pinky up whenever you take a sip!"
];

const DO_TILES=[
  {i:0,r:10,c:10,col:"c-corner is-start",ico:"🏁",lbl:"START",title:"START / FINISH",act:"start",sips:1,desc:"Pass Start for +1 Lap! Take 1 victory sip & celebrate staying upright!"},
  {i:1,r:10,c:9,col:"c-blue",ico:"🎤",lbl:"WRECKED RHYMES",title:"Wrecked Rhymes",act:"group",sips:2,desc:"Say a word out loud! Go clockwise rhyming — first person to repeat or hesitate takes 2 sips!"},
  {i:2,r:10,c:8,col:"c-yellow",ico:"🍻",lbl:"ALL DRINK!",title:"EVERYBODY DRINKS!",act:"all",sips:1,desc:"Raise your glasses! Every single player at the table takes 1 big sip right now!"},
  {i:3,r:10,c:7,col:"c-red",ico:"🔥",lbl:"CHALLENGE",title:"Red Challenge Card",act:"challenge",sips:2,desc:"Draw from the Red Challenge Deck — complete it or take 2 penalty sips!"},
  {i:4,r:10,c:6,col:"c-purple",ico:"👕",lbl:"SWAP ITEM",title:"Swap an Item",act:"pick1",sips:2,desc:"Pick a player & swap 1 wearable item (hat, watch, jacket, shoe) for 2 turns — or both drink 2!"},
  {i:5,r:10,c:5,col:"c-orange",ico:"🤐",lbl:"TRUTH OR SIP",title:"Truth or Drink",act:"self",sips:2,desc:"The group asks you ONE brutally honest question. Answer it truthfully or take 2 sips!"},
  {i:6,r:10,c:4,col:"c-green",ico:"📸",lbl:"GROUP SELFIE",title:"Take a Group Selfie",act:"group",sips:1,desc:"Take a chaotic group selfie right now! Anyone who dodges the camera takes 2 sips!"},
  {i:7,r:10,c:3,col:"c-yellow",ico:"🥃",lbl:"PICK A SHOT",title:"Pick Someone for a Shot!",act:"pick1",sips:3,desc:"Power move! Point at any player — they must take a shot (or 3 big sips)!"},
  {i:8,r:10,c:2,col:"c-blue",ico:"🗂️",lbl:"CATEGORIES",title:"Rapid Categories",act:"group",sips:2,desc:"Pick any category (car brands, cocktails, excuses). Go clockwise — first to blank drinks 2!"},
  {i:9,r:10,c:1,col:"c-corner is-tank",ico:"🚔",lbl:"DRUNK TANK",title:"Drunk Tank (Just Visiting)",act:"visit",sips:0,desc:"Just visiting the Drunk Tank! Wave at anyone trapped inside and enjoy a free turn."},
  {i:10,r:9,c:1,col:"c-purple",ico:"👑",lbl:"MAKE A RULE",title:"Make a House Rule!",act:"rule",sips:0,desc:"You’re the Boss! Invent a brand-new House Rule that stays active for the rest of the game!"},
  {i:11,r:8,c:1,col:"c-red",ico:"🔥",lbl:"CHALLENGE",title:"Red Challenge Card",act:"challenge",sips:2,desc:"Draw from the Red Challenge Deck — complete the stunt or take 2 sips!"},
  {i:12,r:7,c:1,col:"c-orange",ico:"✊",lbl:"RPS DUEL",title:"Rock Paper Shot!",act:"pick1",sips:2,desc:"Challenge anyone to Best-of-1 Rock-Paper-Scissors. Loser takes 2 sips!"},
  {i:13,r:6,c:1,col:"c-yellow",ico:"🧔",lbl:"GUYS DRINK",title:"All Guys Drink!",act:"group",sips:2,desc:"Every guy at the table takes 2 sips! (No guys playing? The roller drinks 1!)"},
  {i:14,r:5,c:1,col:"c-green",ico:"🙋",lbl:"NEVER HAVE I",title:"Never Have I Ever",act:"group",sips:1,desc:"Say 1 juicy thing you’ve NEVER done. Everyone who HAS done it takes 2 sips!"},
  {i:15,r:4,c:1,col:"c-blue",ico:"🌊",lbl:"WATERFALL",title:"WATERFALL!",act:"all",sips:2,desc:"Everyone starts sipping together! You cannot stop until the person before you stops!"},
  {i:16,r:3,c:1,col:"c-purple",ico:"🗣️",lbl:"ACCENT",title:"Accent Curse",act:"self",sips:2,desc:"Speak in a dramatic accent chosen by the group until your next turn — slip up & drink 2!"},
  {i:17,r:2,c:1,col:"c-yellow",ico:"✌️",lbl:"DRINK BUDDY",title:"Pick a Drinking Buddy!",act:"buddy",sips:1,desc:"Link up with a Drinking Buddy! Whenever you drink, they drink too until someone else steals Buddy!"},
  {i:18,r:1,c:1,col:"c-corner is-water",ico:"💧",lbl:"HYDRATE",title:"Hydration Pit Stop!",act:"hydrate",sips:0,desc:"Safe Zone! Take a refreshing sip of water AND earn +1 Free Pass Shield to skip any future penalty!"},
  {i:19,r:1,c:2,col:"c-red",ico:"🔥",lbl:"CHALLENGE",title:"Red Challenge Card",act:"challenge",sips:2,desc:"Draw from the Red Challenge Deck — pull it off or drink 2!"},
  {i:20,r:1,c:3,col:"c-blue",ico:"👉",lbl:"MOST LIKELY",title:"Who’s Most Likely To...",act:"group",sips:2,desc:"Ask a 'Most Likely To...' question! Count 3-2-1 and point — most fingers takes 2 sips!"},
  {i:21,r:1,c:4,col:"c-yellow",ico:"💃",lbl:"LADIES DRINK",title:"All Ladies Drink!",act:"group",sips:2,desc:"Every lady at the table takes 2 sips! (No ladies playing? The roller drinks 1!)"},
  {i:22,r:1,c:5,col:"c-orange",ico:"👁️",lbl:"STARE OFF",title:"Staring Contest",act:"pick1",sips:2,desc:"Lock eyes with any player! First person to blink or laugh takes 2 sips!"},
  {i:23,r:1,c:6,col:"c-purple",ico:"🤬",lbl:"NO SWEARING",title:"No Swearing Zone!",act:"rule_preset",ruleText:"No swearing until someone breaks it!",sips:1,desc:"Active rule added! Anyone caught swearing takes 1 sip on the spot!"},
  {i:24,r:1,c:7,col:"c-green",ico:"🃏",lbl:"WILD CARD",title:"Wild Party Card",act:"wild",sips:0,desc:"Draw from the Purple Wild Deck — expect teleports, swaps & pure board chaos!"},
  {i:25,r:1,c:8,col:"c-red",ico:"🍺",lbl:"BIG POUR",title:"Down 3 Big Sips!",act:"self",sips:3,desc:"Ouch! Take 3 massive sips right now (or burn a Free Pass Shield if you have one)!"},
  {i:26,r:1,c:9,col:"c-blue",ico:"👍",lbl:"THUMB BOSS",title:"You Are Thumb Master!",act:"thumb",sips:0,desc:"Secret power! Subtly place your thumb on the table edge anytime — last player to copy drinks 2!"},
  {i:27,r:1,c:10,col:"c-corner is-arrest",ico:"🚨",lbl:"GO TO TANK",title:"GO TO DRUNK TANK!",act:"arrest",sips:2,desc:"Busted for Party Crimes! Move straight to the Drunk Tank and take 2 sips!"},
  {i:28,r:2,c:10,col:"c-orange",ico:"🌋",lbl:"FLOOR LAVA",title:"The Floor Is Lava!",act:"group",sips:2,desc:"RIGHT NOW! Last player to lift both feet off the floor takes 2 sips!"},
  {i:29,r:3,c:10,col:"c-yellow",ico:"🥂",lbl:"PICK 2 SIP",title:"Pick 2 Players to Drink!",act:"pick2",sips:2,desc:"Double nomination! Choose up to 2 players — both take 2 sips!"},
  {i:30,r:4,c:10,col:"c-red",ico:"🔥",lbl:"CHALLENGE",title:"Red Challenge Card",act:"challenge",sips:2,desc:"Draw from the Red Challenge Deck — show no mercy!"},
  {i:31,r:5,c:10,col:"c-purple",ico:"🦖",lbl:"T-REX ARMS",title:"T-Rex Arms Curse",act:"self",sips:2,desc:"Keep your elbows glued to your ribs until your next turn! Forget & take 2 sips!"},
  {i:32,r:6,c:10,col:"c-green",ico:"🃏",lbl:"WILD CARD",title:"Wild Party Card",act:"wild",sips:0,desc:"Draw from the Purple Wild Deck — shake up the entire board!"},
  {i:33,r:7,c:10,col:"c-blue",ico:"🤥",lbl:"2 TRUTHS",title:"Two Truths & A Lie",act:"group",sips:2,desc:"Tell 2 truths and 1 lie! Wrong guessers drink 1; if you fool everyone, they all drink 2!"},
  {i:34,r:8,c:10,col:"c-orange",ico:"📱",lbl:"LAST TEXT",title:"Text Roulette!",act:"self",sips:3,desc:"Read the very last message you sent out loud with zero context — or chicken out for 3 sips!"},
  {i:35,r:9,c:10,col:"c-red",ico:"💀",lbl:"FINAL BOSS",title:"Double Shot Boss!",act:"self",sips:3,desc:"The Final Square before Start! Take 3 big sips OR draw a Red Challenge Card to dodge it!"}
];

const DO_CHALLENGES=[
  {t:"Do your best impression of another player until someone guesses who it is!",sec:20,sips:2},
  {t:"Hold a straight face for 20 seconds while everyone else tries to make you laugh!",sec:20,sips:2},
  {t:"Speak without using the letter 'E' for the next 20 seconds!",sec:20,sips:2},
  {t:"Do 10 squats right now while naming 5 countries!",sec:20,sips:2},
  {t:"Balance your drink (or phone) on your head for 10 seconds hands-free!",sec:10,sips:2},
  {t:"Let the player to your left pick a song — sing the chorus dramatically!",sec:15,sips:2},
  {t:"Recite the alphabet backwards from Z to M without messing up!",sec:15,sips:2},
  {t:"Keep your eyes wide open without blinking for 15 full seconds!",sec:15,sips:2},
  {t:"Give a 15-second Oscar acceptance speech thanking your biggest red flag!",sec:15,sips:2},
  {t:"Show the 5th photo in your camera roll to the table (or drink 3)!",sec:0,sips:3},
  {t:"Talk like a sports commentator narrating everything the next player does!",sec:0,sips:2},
  {t:"Name 6 pizza toppings in 8 seconds — GO!",sec:8,sips:2},
  {t:"Name 5 UK cities in 7 seconds — GO!",sec:7,sips:2},
  {t:"Stand on one leg with your eyes closed for 12 seconds!",sec:12,sips:2},
  {t:"Compliment every single person playing in 15 seconds flat!",sec:15,sips:2},
  {t:"Let the group choose a silly nickname for you for the rest of the game!",sec:0,sips:2},
  {t:"Do a 10-second plank or take 2 big sips!",sec:10,sips:2},
  {t:"Try to lick your own elbow for 8 seconds while everyone watches!",sec:8,sips:1},
  {t:"Say a tongue twister 3 times fast: 'Red lorry, yellow lorry!'",sec:10,sips:2},
  {t:"Confess your weirdest 3 AM snack combination!",sec:0,sips:2},
  {t:"Act out your favorite movie in 15 seconds with ZERO words!",sec:15,sips:2},
  {t:"Keep a serious news-anchor voice until your next turn!",sec:0,sips:2},
  {t:"Count from 1 to 20 substituting every multiple of 3 with 'CHEERS!'",sec:18,sips:2},
  {t:"Show your screen time average for this week — highest in the room drinks 2!",sec:0,sips:2},
  {t:"Let the person across from you pose you like a statue for 15 seconds!",sec:15,sips:2},
  {t:"Freestyle a 4-line rap about this exact party right now!",sec:15,sips:2},
  {t:"Rate everyone’s drink choice out of 10 with brutal honesty!",sec:0,sips:2},
  {t:"Do your absolute best evil villain laugh for 5 seconds straight!",sec:5,sips:2},
  {t:"Spell 'CONSCIOUSNESS' out loud on the first try!",sec:12,sips:2},
  {t:"Name 5 celebrities whose first name starts with J in 10 seconds!",sec:10,sips:2},
  {t:"No smiling or laughing until your next turn — every grin costs 1 sip!",sec:0,sips:2},
  {t:"Hands behind your back! Take your next sip with zero hands (or drink 2 normally)!",sec:0,sips:2}
];

const DO_WILDS=[
  {title:"🚀 Turbo Boost!",desc:"Party energy! Rocket forward +4 spaces right now!",fx:"move",val:4},
  {title:"⏪ Rewind Time!",desc:"Oops, forgot your jacket! Move back 3 spaces & take 1 sip!",fx:"move",val:-3,sips:1},
  {title:"🎟️ VIP Free Pass!",desc:"Score! You found a Golden Free Pass Shield — use it anytime to skip a Drink or escape Drunk Tank!",fx:"shield"},
  {title:"💧 Hydration Fairy!",desc:"Teleport straight to Hydration Pit Stop and grab +1 Free Pass Shield!",fx:"goto",val:18},
  {title:"🔄 Board Swap!",desc:"Swap exact board positions with the player currently in 1st place (or last if you’re 1st)!",fx:"swap_lead"},
  {title:"🍻 Social Round!",desc:"Everyone at the table clinks glasses and takes 2 sips together!",fx:"all",sips:2},
  {title:"🚔 Party Police!",desc:"Wait a second... you’re having TOO much fun! Go straight to the Drunk Tank!",fx:"arrest"},
  {title:"🎯 Sniper Shot!",desc:"Pick any player on the board to take 2 sips!",fx:"pick1",sips:2},
  {title:"👑 Instant Rule!",desc:"Override the table! Add a brand-new House Rule right now!",fx:"rule"},
  {title:"🎲 Lucky Extra Turn!",desc:"Party legend! Take 1 celebration sip and ROLL AGAIN immediately!",fx:"extra_turn",sips:1},
  {title:"💣 Tax The Leader!",desc:"Whoever is furthest ahead on the board takes 3 sips! (If it’s you, sorry boss!)",fx:"tax_lead",sips:3},
  {title:"🛡️ Underdog Boost!",desc:"Whoever is in LAST place jumps forward +5 spaces for free!",fx:"boost_last",val:5},
  {title:"📱 Phone Check!",desc:"Whoever has the lowest phone battery percentage takes 2 sips!",fx:"group",sips:2},
  {title:"👟 Shoe Check!",desc:"Anyone wearing white shoes or socks takes 1 sip!",fx:"group",sips:1},
  {title:"🧥 Color Call!",desc:"Anyone wearing black right now takes 2 sips!",fx:"group",sips:2},
  {title:"⚡ Speed Lap!",desc:"Jump forward +3 spaces — no sips required!",fx:"move",val:3},
  {title:"🌀 Dizzy Spin!",desc:"Move back 2 spaces and give 2 sips to the player on your right!",fx:"move",val:-2},
  {title:"🏆 VIP Shortcut!",desc:"Advance straight to START and collect +1 Lap immediately!",fx:"lap"},
  {title:"🎭 Truth Bomb!",desc:"Everyone votes on who is the biggest lightweight — winner takes 2 sips!",fx:"group",sips:2},
  {title:"🔥 Double Challenge!",desc:"Everybody has 10 seconds to touch something yellow — last one drinks 2!",fx:"group",sips:2},
  {title:"🥂 Cheers To The Host!",desc:"The person sitting closest to the drinks takes 2 sips!",fx:"group",sips:2},
  {title:"🧊 Ice Cold!",desc:"You’re immune for this turn — relax and hand out 2 sips to anyone!",fx:"pick1",sips:2},
  {title:"🎪 Chaos Magnet!",desc:"Teleport ALL players forward +1 space & everyone takes 1 sip!",fx:"all_step",sips:1},
  {title:"🌟 Party Royalty!",desc:"Gain +1 Free Pass Shield AND everyone else takes 1 sip!",fx:"royal",sips:1}
];

function doDrinkLabel(n,mode){
  const isMock=(mode==="mocktail");
  if(n<=0)return "0";
  if(isMock)return n===1?"1 Sip / Forfeit":(n+" Sips / Forfeits");
  return n===1?"1 Sip":(n+" Sips");
}

function doTileCenterPct(tileIdx){
  const t=DO_TILES[tileIdx%36]||DO_TILES[0];
  const weights=[1.32,1,1,1,1,1,1,1,1,1.32];
  const total=10.64;
  const centerOf=n=>{let sum=0;for(let k=0;k<n-1;k++)sum+=weights[k];return ((sum+weights[n-1]/2)/total)*100};
  return {x:centerOf(t.c),y:centerOf(t.r)};
}

function doComputeCamTransform(zoomIdx){
  if(zoomIdx>=0&&zoomIdx<36){
    const {x,y}=doTileCenterPct(zoomIdx);
    const scale=doCam3d?2.15:2.25;
    const dx=Math.max(-39,Math.min(39,50-x));
    const dy=Math.max(-39,Math.min(39,50-y));
    if(doCam3d)return "rotateX(28deg) scale("+scale+") translate3d("+dx.toFixed(1)+"%,"+dy.toFixed(1)+"%,12px)";
    return "scale("+scale+") translate3d("+dx.toFixed(1)+"%,"+dy.toFixed(1)+"%,0)";
  }
  return doCam3d?"rotateX(22deg) scale(.94)":"rotateX(0deg) scale(1)";
}

function doApplyCameraLive(zoomIdx,fast=false){
  const rig=document.querySelector(".do-camera-rig");
  if(!rig)return;
  rig.classList.toggle("fast",Boolean(fast));
  rig.classList.toggle("flat",!doCam3d&&zoomIdx<0);
  rig.style.setProperty("--do-cam",doComputeCamTransform(zoomIdx));
  document.querySelectorAll(".do-tile.is-spot").forEach(el=>el.classList.remove("is-spot"));
  if(zoomIdx>=0){
    const tileEl=document.querySelector('[data-do-tile="'+zoomIdx+'"]');
    if(tileEl)tileEl.classList.add("is-spot");
  }
}

function doR(p){return ref(db,"rooms/"+doRoom+"/"+p)}
function doStopOnline(){doUn.forEach(u=>{try{u()}catch(_){}});doUn=[]}
function doClearTimers(){
  if(doAnimTimer){clearTimeout(doAnimTimer);doAnimTimer=null}
  if(doTimerInt){clearInterval(doTimerInt);doTimerInt=null}
  doTimerRun=false;
}
function doStopAll(){
  doStopOnline();doClearTimers();
  document.body.classList.remove("do-studio-on","uno-wide");
  if(H.fsActive)fsExit(true);
  doScreen="";doErr="";doBusy=false;doSyncErr=false;
  doRoom="";doHost=false;doMeta={};doOnPlayers={};doOnState={};
  doLocal=null;doZoomTile=-1;doInspectTile=-1;doRulesOpen=false;doActiveRulesOpen=false;
  doPeekBoard=false;doTargetSel=[];doRuleDraft="";doAnimPos={};doHopPid="";doDiceRollAnim=false;
  doProcessedActs.clear();doHostBusy=false;doLastAnimKey="";
}
function doOpenGame(){
  H.clearBgState();
  CHIF.loader.stop("dixit");
  CHIF.loader.stop("jokinghazard");
  doStopAll();
  doScreen="start";
  doRender();
}
function doReturnBgHub(){
  doStopAll();CHIF.nav.goHome();
}

function doDiePipsHtml(val,isYellow,cls){
  const map={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
  const on=map[val]||map[1];
  return '<div class="do-mini-die'+(isYellow?' d2':'')+(cls?' '+cls:'')+'">'+Array.from({length:9},(_,i)=>'<span class="do-mini-pip'+(on.includes(i)?' on':'')+'"></span>').join("")+'</div>';
}

function doPlayMoveAnim(pid,fromPos,steps,finalPos,onComplete){
  doClearTimers();
  doDiceRollAnim=true;
  doZoomTile=-1;doPeekBoard=false;
  doRender();
  window.CHIF_SFX?.play("diceTick");
  setTimeout(()=>window.CHIF_SFX?.play("diceLand"),360);

  doAnimTimer=setTimeout(()=>{
    doDiceRollAnim=false;
    doHopPid=pid;
    let cur=fromPos;
    let done=0;
    const stepNext=()=>{
      if(!doScreen)return;
      if(done>=steps){
        doAnimPos[pid]=finalPos;
        doHopPid="";
        if(doAutoZoom){
          doZoomTile=finalPos;
          doApplyCameraLive(finalPos,false);
        }
        const pawn=document.querySelector('[data-do-pawn="'+pid+'"]');
        if(pawn){
          const pt=doTileCenterPct(finalPos);
          pawn.style.left=pt.x+"%";pawn.style.top=pt.y+"%";
        }
        window.CHIF_SFX?.play("reveal");
        doAnimTimer=setTimeout(()=>{if(typeof onComplete==="function")onComplete()},doAutoZoom?720:260);
        return;
      }
      cur=(cur+1)%36;
      done++;
      doAnimPos[pid]=cur;
      window.CHIF_SFX?.play("hop");
      const pawn=document.querySelector('[data-do-pawn="'+pid+'"]');
      if(pawn){
        const pt=doTileCenterPct(cur);
        pawn.style.left=pt.x+"%";pawn.style.top=pt.y+"%";
        const body=pawn.querySelector(".do-pawn-body");
        if(body){body.classList.remove("hop");void body.offsetWidth;body.classList.add("hop")}
      }
      if(doAutoZoom&&steps-done<=2){
        doZoomTile=cur;
        doApplyCameraLive(cur,true);
      }
      doAnimTimer=setTimeout(stepNext,195);
    };
    stepNext();
  },460);
}

function doBuildTileEvent(tileIdx,rollerId,drinkMode){
  const t=DO_TILES[tileIdx%36]||DO_TILES[0];
  const base={tileIdx:t.i,kind:t.act,ico:t.ico,title:t.title,desc:t.desc,sips:t.sips||0,accent:t.col.includes("red")?"#ef4444":(t.col.includes("purple")?"#a855f7":(t.col.includes("green")?"#22c55e":(t.col.includes("blue")?"#38bdf8":(t.col.includes("orange")?"#fb923c":"#facc15")))),rollerId,sec:0,ruleText:t.ruleText||""};
  if(t.act==="challenge"){
    const ch=DO_CHALLENGES[Math.floor(Math.random()*DO_CHALLENGES.length)];
    return {...base,kind:"challenge",ico:"🔥",title:"RED CHALLENGE CARD",desc:ch.t,sips:ch.sips||2,sec:ch.sec||0,accent:"#ef4444"};
  }
  if(t.act==="wild"){
    const w=DO_WILDS[Math.floor(Math.random()*DO_WILDS.length)];
    return {...base,kind:"wild",wildFx:w.fx,wildVal:w.val||0,ico:"🃏",title:w.title,desc:w.desc,sips:w.sips||0,accent:"#a855f7"};
  }
  return base;
}

function doStartLocalMatch(){
  const isAi=(doSetup.mode==="ai");
  const players=[];
  if(isAi){
    players.push({id:"p0",name:H.savedProfile?.name||"You",photo:H.savedProfile?.photo||"",color:DO_COLORS[0],bot:false,pos:0,laps:0,sips:0,chals:0,inTank:false,shields:0});
    const bCnt=Math.max(1,Math.min(5,+doSetup.botCount||3));
    for(let i=0;i<bCnt;i++)players.push({id:"bot"+i,name:DO_BOT_NAMES[i%DO_BOT_NAMES.length],photo:"",color:DO_COLORS[(i+1)%DO_COLORS.length],bot:true,pos:0,laps:0,sips:0,chals:0,inTank:false,shields:0});
  }else{
    const names=doSetup.localPlayers.map((n,i)=>String(n||"").trim()||("Player "+(i+1))).slice(0,8);
    if(names.length<2){doErr="Add at least 2 players!";doRender();return}
    names.forEach((nm,i)=>players.push({id:"p"+i,name:nm,photo:"",color:DO_COLORS[i%DO_COLORS.length],bot:false,pos:0,laps:0,sips:0,chals:0,inTank:false,shields:0}));
  }
  doAnimPos={};players.forEach(p=>{doAnimPos[p.id]=0});
  doLocal={
    isAi,drinkMode:doSetup.drinkMode||"drinks",targetLaps:+doSetup.laps||2,
    players,turnIdx:0,phase:"roll",dice:[1,1],doublesStreak:0,extraTurn:false,
    activeRules:[],thumbMasterId:"",buddyPair:[],
    pendingEvent:null,log:"🎲 "+players[0].name+" kicks off Drunk-Opoly! Roll the 3D dice!",
    winnerId:""
  };
  doZoomTile=-1;doInspectTile=-1;doPeekBoard=false;doTargetSel=[];
  doScreen="local-play";
  doRender();
}

function doLocalRoll(mode){
  const L=doLocal;if(!L||L.phase!=="roll"||doDiceRollAnim)return;
  const p=L.players[L.turnIdx];
  const d1=1+Math.floor(Math.random()*6),d2=1+Math.floor(Math.random()*6);
  const sum=d1+d2,isDoubles=(d1===d2);
  L.dice=[d1,d2];

  if(p.inTank){
    if(mode==="bail"){
      p.inTank=false;p.sips+=2;
      L.log="🥃 "+p.name+" paid 2-sip bail to escape the Drunk Tank & rolls "+d1+"+"+d2+"="+sum+"!";
    }else if(mode==="shield"&&p.shields>0){
      p.inTank=false;p.shields--;
      L.log="🎟️ "+p.name+" flashed a Free Pass Shield & escaped the Drunk Tank!";
    }else{
      if(isDoubles){
        p.inTank=false;
        L.log="🎉 DOUBLES ("+d1+"+"+d2+")! "+p.name+" broke out of the Drunk Tank!";
      }else{
        p.sips+=1;
        L.log="🚔 "+p.name+" rolled "+d1+"+"+d2+" (no doubles) — stuck in the Drunk Tank (+1 sip)!";
        window.CHIF_SFX?.play("diceLand");
        doLocalAdvanceTurn();
        return;
      }
    }
  }

  if(isDoubles){
    L.doublesStreak=(L.doublesStreak||0)+1;
    if(L.doublesStreak>=3){
      p.pos=9;p.inTank=true;p.sips+=2;L.doublesStreak=0;L.extraTurn=false;doAnimPos[p.id]=9;
      L.log="🚨 TRIPLE DOUBLES! "+p.name+" speed-ran straight into the Drunk Tank (+2 sips)!";
      window.CHIF_SFX?.play("alarm");
      doLocalAdvanceTurn();
      return;
    }
    L.extraTurn=true;
  }else{
    L.doublesStreak=0;L.extraTurn=false;
  }

  const fromPos=p.pos;
  const newPos=(fromPos+sum)%36;
  const passedStart=(fromPos+sum)>=36;
  p.pos=newPos;
  if(passedStart){
    p.laps++;
    if(L.targetLaps>0&&p.laps>=L.targetLaps){
      L.phase="anim";
      L.log="🏁 "+p.name+" rolled "+d1+"+"+d2+" & crossed START to WIN Lap "+p.laps+"!";
      doPlayMoveAnim(p.id,fromPos,sum,newPos,()=>{
        L.winnerId=p.id;L.phase="finished";
        window.CHIF_SFX?.play("win");
        doRender();
      });
      return;
    }
  }

  L.phase="anim";
  L.log="🎲 "+p.name+" rolled "+d1+" + "+d2+" = "+sum+(isDoubles?" (DOUBLES! Roll again after!)":"")+(passedStart?" · 🏁 +1 Lap!":"");
  doPlayMoveAnim(p.id,fromPos,sum,newPos,()=>{
    const ev=doBuildTileEvent(newPos,p.id,L.drinkMode);
    L.pendingEvent=ev;L.phase="event";
    doTargetSel=[];doRuleDraft="";doPeekBoard=false;
    doTimerSec=ev.sec||0;doTimerLeft=ev.sec||0;doTimerRun=false;
    doRender();
    if(p.bot){
      setTimeout(()=>{if(doLocal&&doLocal.phase==="event")doLocalResolveEvent("done")},1400);
    }
  });
}

function doApplySipsLocal(L,pid,amt){
  if(!amt||amt<=0)return;
  const pl=L.players.find(x=>x.id===pid);
  if(pl)pl.sips+=amt;
  if(L.buddyPair&&L.buddyPair.length===2&&L.buddyPair.includes(pid)){
    const otherId=L.buddyPair.find(x=>x!==pid);
    const other=L.players.find(x=>x.id===otherId);
    if(other)other.sips+=amt;
  }
}

function doLocalResolveEvent(outcome){
  const L=doLocal;if(!L||!L.pendingEvent)return;
  doClearTimers();
  const ev=L.pendingEvent;
  const p=L.players.find(x=>x.id===ev.rollerId)||L.players[L.turnIdx];
  const sips=ev.sips||0;

  if(outcome==="shield"&&p.shields>0){
    p.shields--;
    L.log="🎟️ "+p.name+" used a Free Pass Shield to dodge "+ev.title+"!";
  }else if(ev.kind==="hydrate"){
    p.shields++;
    L.log="💧 "+p.name+" hydrated & gained +1 Free Pass Shield!";
  }else if(ev.kind==="arrest"||(ev.kind==="wild"&&ev.wildFx==="arrest")){
    p.pos=9;p.inTank=true;doAnimPos[p.id]=9;doApplySipsLocal(L,p.id,2);L.extraTurn=false;
    L.log="🚔 "+p.name+" was thrown into the Drunk Tank (+2 sips)!";
    window.CHIF_SFX?.play("alarm");
  }else if(ev.kind==="thumb"){
    L.thumbMasterId=p.id;
    L.log="👍 "+p.name+" is now the THUMB MASTER!";
  }else if(ev.kind==="rule"||(ev.kind==="wild"&&ev.wildFx==="rule")){
    const txt=(doRuleDraft||"").trim()||DO_PRESET_RULES[Math.floor(Math.random()*DO_PRESET_RULES.length)];
    L.activeRules.unshift({by:p.name,text:txt});
    L.activeRules=L.activeRules.slice(0,6);
    L.log="👑 "+p.name+" enacted rule: \""+txt+"\"";
  }else if(ev.kind==="rule_preset"){
    if(!L.activeRules.some(r=>r.text===ev.ruleText))L.activeRules.unshift({by:p.name,text:ev.ruleText});
    L.log="🤬 Active Rule added: "+ev.ruleText;
  }else if(ev.kind==="buddy"){
    const tid=doTargetSel[0]||L.players.find(x=>x.id!==p.id)?.id;
    if(tid){
      L.buddyPair=[p.id,tid];
      const bn=L.players.find(x=>x.id===tid)?.name||"Buddy";
      L.log="✌️ "+p.name+" & "+bn+" are now Drinking Buddies!";
    }
  }else if(ev.kind==="pick1"||ev.kind==="pick2"||(ev.kind==="wild"&&ev.wildFx==="pick1")){
    const tIds=doTargetSel.length?doTargetSel:[L.players.find(x=>x.id!==p.id)?.id].filter(Boolean);
    tIds.forEach(tid=>doApplySipsLocal(L,tid,sips||2));
    const names=tIds.map(id=>L.players.find(x=>x.id===id)?.name||"Player").join(" & ");
    L.log="🥃 "+p.name+" nominated "+names+" for "+doDrinkLabel(sips||2,L.drinkMode)+"!";
  }else if(ev.kind==="all"||(ev.kind==="wild"&&ev.wildFx==="all")){
    L.players.forEach(x=>{x.sips+=(sips||1)});
    L.log="🍻 EVERYBODY drank "+doDrinkLabel(sips||1,L.drinkMode)+"!";
  }else if(ev.kind==="challenge"){
    if(outcome==="chicken"){doApplySipsLocal(L,p.id,sips||2);L.log="🐔 "+p.name+" chickened out & drank "+doDrinkLabel(sips||2,L.drinkMode)+"!"}
    else{p.chals++;L.log="🔥 "+p.name+" CRUSHED the Red Challenge Card!"}
  }else if(ev.kind==="wild"){
    const fx=ev.wildFx;
    if(fx==="shield"){p.shields++;L.log="🎟️ "+p.name+" gained +1 Free Pass Shield!"}
    else if(fx==="royal"){p.shields++;L.players.forEach(x=>{if(x.id!==p.id)x.sips+=1});L.log="🌟 "+p.name+" got a Shield & everyone else sipped 1!"}
    else if(fx==="extra_turn"){doApplySipsLocal(L,p.id,1);L.extraTurn=true;L.log="🎲 "+p.name+" gets a BONUS ROLL!"}
    else if(fx==="goto"){p.pos=ev.wildVal;doAnimPos[p.id]=ev.wildVal;p.shields++;L.log="💧 "+p.name+" teleported to Hydration Pit Stop (+1 Shield)!"}
    else if(fx==="lap"){p.pos=0;doAnimPos[p.id]=0;p.laps++;L.log="🏆 "+p.name+" took the VIP Shortcut to START (+1 Lap)!";if(L.targetLaps>0&&p.laps>=L.targetLaps){L.winnerId=p.id;L.phase="finished";L.pendingEvent=null;doZoomTile=-1;window.CHIF_SFX?.play("win");doRender();return}}
    else if(fx==="move"){
      const np=(p.pos+ev.wildVal+36)%36;
      if(ev.wildVal>0&&p.pos+ev.wildVal>=36)p.laps++;
      p.pos=np;doAnimPos[p.id]=np;if(sips)doApplySipsLocal(L,p.id,sips);
      L.log="🃏 "+p.name+" shifted "+(ev.wildVal>0?"+":"")+ev.wildVal+" spaces!";
    }else if(fx==="swap_lead"){
      const sorted=[...L.players].sort((a,b)=>(b.laps*36+b.pos)-(a.laps*36+a.pos));
      const tgt=(sorted[0].id===p.id)?sorted[sorted.length-1]:sorted[0];
      if(tgt&&tgt.id!==p.id){
        const tp=p.pos,tl=p.laps;p.pos=tgt.pos;p.laps=tgt.laps;tgt.pos=tp;tgt.laps=tl;
        doAnimPos[p.id]=p.pos;doAnimPos[tgt.id]=tgt.pos;
        L.log="🔄 "+p.name+" SWAPPED board spots with "+tgt.name+"!";
      }
    }else if(fx==="tax_lead"){
      const lead=[...L.players].sort((a,b)=>(b.laps*36+b.pos)-(a.laps*36+a.pos))[0];
      if(lead){doApplySipsLocal(L,lead.id,3);L.log="💣 Leader "+lead.name+" got taxed 3 sips!"}
    }else if(fx==="boost_last"){
      const last=[...L.players].sort((a,b)=>(a.laps*36+a.pos)-(b.laps*36+b.pos))[0];
      if(last){if(last.pos+5>=36)last.laps++;last.pos=(last.pos+5)%36;doAnimPos[last.id]=last.pos;L.log="🛡️ Underdog "+last.name+" jumped +5 spaces!"}
    }else if(fx==="all_step"){
      L.players.forEach(x=>{if(x.pos+1>=36)x.laps++;x.pos=(x.pos+1)%36;doAnimPos[x.id]=x.pos;x.sips+=1});
      L.log="🎪 Everyone moved +1 space & took 1 sip!";
    }else{
      L.log="🃏 "+ev.title+" resolved!";
    }
  }else if(ev.kind==="self"){
    if(outcome==="boss_chal"){
      const ch=DO_CHALLENGES[Math.floor(Math.random()*DO_CHALLENGES.length)];
      L.pendingEvent={...ev,kind:"challenge",ico:"🔥",title:"BOSS CHALLENGE!",desc:ch.t,sips:ch.sips||2,sec:ch.sec||0,accent:"#ef4444"};
      doTimerSec=ch.sec||0;doTimerLeft=ch.sec||0;doRender();return;
    }
    doApplySipsLocal(L,p.id,sips||2);
    L.log="🍺 "+p.name+" resolved "+ev.title+"!";
  }else{
    if(sips&&outcome==="drink")doApplySipsLocal(L,p.id,sips);
    L.log="✅ "+ev.title+" completed!";
  }

  L.pendingEvent=null;
  doZoomTile=-1;doPeekBoard=false;doTargetSel=[];
  doLocalAdvanceTurn();
}

function doLocalAdvanceTurn(){
  const L=doLocal;if(!L||L.phase==="finished")return;
  if(!L.extraTurn){
    L.turnIdx=(L.turnIdx+1)%L.players.length;
    L.doublesStreak=0;
  }else{
    L.extraTurn=false;
  }
  L.phase="roll";
  doRender();
  const nxt=L.players[L.turnIdx];
  if(nxt&&nxt.bot){
    setTimeout(()=>{if(doLocal&&doLocal.phase==="roll"&&doLocal.players[doLocal.turnIdx]?.id===nxt.id)doLocalRoll("roll")},950);
  }
}

function doOnIds(){return Object.keys(doOnPlayers).sort((a,b)=>(doOnPlayers[a]?.joined||0)-(doOnPlayers[b]?.joined||0))}
function doOnName(id){return doOnPlayers[id]?.name||"Player"}

async function doOnCreate(){
  if(doBusy)return;
  if(!H.uid){doErr="Firebase is still signing in. Wait a second and tap again.";doRender();return}
  doBusy=true;doErr="";doRender();
  try{
    const p=await getProfile();
    const code=CHIF.utils.roomCode();
    const meta={hostUid:H.uid,gameType:"drunkopoly",drinkMode:"drinks",targetLaps:2};
    await set(ref(db,"rooms/"+code+"/meta"),meta);
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    await set(ref(db,"rooms/"+code+"/bgState"),{hostUid:H.uid,game:"drunkopoly",phase:"waiting",round:0});
    doRoom=code;doHost=true;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("drunkopoly",code,true,p);
    await doOnSync(code,true);
  }catch(e){doErr=e.message||String(e)}
  finally{doBusy=false;if(doScreen==="on-create")doRender()}
}

async function doOnJoin(){
  if(doBusy)return;
  if(!H.uid){doErr="Firebase is still signing in. Wait a second and tap again.";doRender();return}
  doBusy=true;doErr="";doRender();
  try{
    const code=doJoinCode.trim().toUpperCase();
    if(code.length<6)throw Error("Enter the 7-character room code.");
    const p=await getProfile();
    const m=await get(ref(db,"rooms/"+code+"/meta"));
    if(!m.exists()||m.val()?.gameType!=="drunkopoly")throw Error("That Drunk-Opoly room was not found.");
    const stSnap=await get(ref(db,"rooms/"+code+"/bgState"));
    const st=stSnap.val()||{};
    if(st.phase==="closed")throw Error("That Drunk-Opoly room has closed.");
    const plSnap=await get(ref(db,"rooms/"+code+"/players"));
    const pls=plSnap.val()||{};
    if(st.phase&&st.phase!=="waiting"&&!pls[H.uid])throw Error("That Drunk-Opoly match has already started.");
    if(Object.keys(pls).length>=8&&!pls[H.uid])throw Error("Room is full (max 8 players).");
    doRoom=code;doHost=(m.val()?.hostUid===H.uid);
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("drunkopoly",code,doHost,p);
    await doOnSync(code,doHost);
  }catch(e){doErr=e.message||String(e)}
  finally{doBusy=false;if(doScreen==="on-join")doRender()}
}

async function doOnLeave(){
  const wasHost=doHost,rCode=doRoom;
  clearSession();stopPresence();doStopAll();
  if(rCode){
    try{
      if(wasHost)await update(ref(db,"rooms/"+rCode+"/bgState"),{phase:"closed"});
      else await remove(ref(db,"rooms/"+rCode+"/players/"+H.uid));
    }catch(_){}
  }
  doScreen="start";doRender();
}

async function doOnSync(code,isHost){
  doStopOnline();
  doRoom=code;doHost=isHost;doSyncErr=false;doErr="";
  doScreen="on-lobby";doRender();
  const onErr=err=>{doSyncErr=true;doErr="Connection paused — reconnecting…";doRender();console.warn("DO sync:",err)};

  doUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="drunkopoly"){doReturnBgHub();return}
    doMeta=s.val()||{};
    if(doScreen==="on-lobby")doRender();
  },onErr));

  doUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    doOnPlayers=chifActivePlayersMap(s.val());
    if(doScreen==="on-lobby"||doScreen==="on-play")doRender();
  },onErr));

  doUn.push(onValue(ref(db,"rooms/"+code+"/bgState"),s=>{
    if(!s.exists())return;
    const st=s.val()||{};
    if(st.phase==="closed"){
      clearSession();stopPresence();doStopAll();
      doScreen="start";doErr="The host closed the Drunk-Opoly room.";doRender();return;
    }
    doOnState=st;
    if(st.phase==="waiting"){doScreen="on-lobby";doZoomTile=-1;doRender();return}
    doScreen="on-play";
    const pls=Array.isArray(st.players)?st.players:[];
    const mv=st.lastMove;
    if(mv&&mv.key&&mv.key!==doLastAnimKey){
      doLastAnimKey=mv.key;
      pls.forEach(p=>{doAnimPos[p.id]=(p.id===mv.pid)?mv.fromPos:p.pos});
      doPeekBoard=true;
      doPlayMoveAnim(mv.pid,mv.fromPos,mv.steps,mv.toPos,()=>{
        doPeekBoard=false;
        doTargetSel=[];doRuleDraft="";
        if(st.pendingEvent){doTimerSec=st.pendingEvent.sec||0;doTimerLeft=st.pendingEvent.sec||0;doTimerRun=false}
        if(st.phase==="finished"){
          window.CHIF_SFX?.play("win");
          if(st.winnerId&&typeof chifAwardMatchCoins==="function"){
            const ranked=[...pls].sort((a,b)=>(b.laps*36+b.pos)-(a.laps*36+a.pos)).map(x=>x.id);
            chifAwardMatchCoins("do_"+code+"_m"+(st.matchId||1),ranked,ranked.length,"Drunk-Opoly");
          }
        }
        doRender();
      });
      return;
    }
    pls.forEach(p=>{doAnimPos[p.id]=p.pos});
    if(st.phase==="roll")doZoomTile=-1;
    doRender();
  },onErr));

  doUn.push(onValue(ref(db,"rooms/"+code+"/bgAction"),s=>{
    const act=s.val();
    if(act&&act.seq&&!doProcessedActs.has(act.seq)&&doRoom)chifFailoverRun("do:"+code,act.uid===H.uid,doHost,()=>doHostProcessAction(act));
  },onErr));
}

async function doOnSendAction(payload){
  if(!doRoom)return;
  const seq=Date.now()+"_"+Math.random().toString(36).slice(2,6);
  const act={...payload,uid:H.uid,seq,ts:Date.now()};
  if(doHost){await doHostProcessAction(act);return}
  await set(doR("bgAction"),act);
}

async function doHostStartMatch(){
  if(!doHost||!doRoom)return;
  const ids=doOnIds();
  if(ids.length<2){doErr="Need at least 2 players to start Drunk-Opoly!";doRender();return}
  const players=ids.map((id,i)=>({
    id,name:doOnName(id),photo:doOnPlayers[id]?.photo||"",color:DO_COLORS[i%DO_COLORS.length],
    pos:0,laps:0,sips:0,chals:0,inTank:false,shields:0
  }));
  await remove(doR("bgAction"));
  await set(doR("bgState"),{
    hostUid:H.uid,game:"drunkopoly",matchId:(+doOnState.matchId||0)+1,
    drinkMode:doMeta.drinkMode||"drinks",targetLaps:+doMeta.targetLaps||2,
    players,turnIdx:0,phase:"roll",dice:[1,1],doublesStreak:0,extraTurn:false,
    activeRules:[],thumbMasterId:"",buddyPair:[],pendingEvent:null,lastMove:null,
    log:"🎲 "+players[0].name+" kicks off Drunk-Opoly! Roll the 3D dice!",winnerId:""
  });
}

async function doHostProcessAction(act){
  if(!doRoom||!act?.seq||doProcessedActs.has(act.seq))return;
  if(doHostBusy){setTimeout(()=>doHostProcessAction(act),120);return}
  doHostBusy=true;doProcessedActs.add(act.seq);
  try{
    const st=JSON.parse(JSON.stringify(doOnState||{}));
    const pls=Array.isArray(st.players)?st.players:[];
    const p=pls[st.turnIdx];
    if(!p)return;
    const addSips=(pid,amt)=>{
      if(!amt||amt<=0)return;
      const pl=pls.find(x=>x.id===pid);if(pl)pl.sips+=amt;
      if(Array.isArray(st.buddyPair)&&st.buddyPair.length===2&&st.buddyPair.includes(pid)){
        const oid=st.buddyPair.find(x=>x!==pid);
        const op=pls.find(x=>x.id===oid);if(op)op.sips+=amt;
      }
    };

    if(act.type==="roll"&&st.phase==="roll"&&(act.uid===p.id||act.uid===st.hostUid)){
      const d1=1+Math.floor(Math.random()*6),d2=1+Math.floor(Math.random()*6);
      const sum=d1+d2,isDoubles=(d1===d2);
      st.dice=[d1,d2];
      if(p.inTank){
        if(act.mode==="bail"){p.inTank=false;p.sips+=2;st.log="🥃 "+p.name+" paid 2-sip bail & rolled "+d1+"+"+d2+"="+sum+"!"}
        else if(act.mode==="shield"&&p.shields>0){p.inTank=false;p.shields--;st.log="🎟️ "+p.name+" used a Free Pass Shield to escape Drunk Tank!"}
        else if(isDoubles){p.inTank=false;st.log="🎉 DOUBLES! "+p.name+" escaped the Drunk Tank!"}
        else{
          p.sips+=1;st.log="🚔 "+p.name+" rolled "+d1+"+"+d2+" (no doubles) — stuck in Drunk Tank (+1 sip)!";
          st.turnIdx=(st.turnIdx+1)%pls.length;st.doublesStreak=0;st.extraTurn=false;
          await set(doR("bgState"),st);return;
        }
      }
      if(isDoubles){
        st.doublesStreak=(+st.doublesStreak||0)+1;
        if(st.doublesStreak>=3){
          p.pos=9;p.inTank=true;p.sips+=2;st.doublesStreak=0;st.extraTurn=false;
          st.log="🚨 TRIPLE DOUBLES! "+p.name+" went straight to Drunk Tank (+2 sips)!";
          st.turnIdx=(st.turnIdx+1)%pls.length;
          await set(doR("bgState"),st);return;
        }
        st.extraTurn=true;
      }else{st.doublesStreak=0;st.extraTurn=false}

      const fromPos=p.pos,toPos=(fromPos+sum)%36,passed=(fromPos+sum)>=36;
      p.pos=toPos;
      if(passed)p.laps=(+p.laps||0)+1;
      st.lastMove={key:act.seq,pid:p.id,fromPos,steps:sum,toPos};
      if(passed&&st.targetLaps>0&&p.laps>=st.targetLaps){
        st.phase="finished";st.winnerId=p.id;st.pendingEvent=null;
        st.log="🏆 "+p.name+" crossed START on Lap "+p.laps+" to WIN DRUNK-OPOLY!";
        await set(doR("bgState"),st);return;
      }
      st.pendingEvent=doBuildTileEvent(toPos,p.id,st.drinkMode);
      st.phase="event";
      st.log="🎲 "+p.name+" rolled "+d1+"+"+d2+"="+sum+(isDoubles?" (DOUBLES!)":"")+(passed?" · 🏁 +1 Lap!":"");
      await set(doR("bgState"),st);return;
    }

    if(act.type==="resolve"&&st.phase==="event"&&st.pendingEvent&&(act.uid===p.id||act.uid===st.hostUid)){
      const ev=st.pendingEvent,sips=ev.sips||0,out=act.outcome||"done";
      const tIds=Array.isArray(act.targets)?act.targets:[];
      if(!Array.isArray(st.activeRules))st.activeRules=[];
      if(out==="shield"&&p.shields>0){p.shields--;st.log="🎟️ "+p.name+" used a Free Pass Shield!"}
      else if(ev.kind==="hydrate"){p.shields++;st.log="💧 "+p.name+" hydrated (+1 Shield)!"}
      else if(ev.kind==="arrest"||(ev.kind==="wild"&&ev.wildFx==="arrest")){p.pos=9;p.inTank=true;addSips(p.id,2);st.extraTurn=false;st.log="🚔 "+p.name+" arrested into Drunk Tank!"}
      else if(ev.kind==="thumb"){st.thumbMasterId=p.id;st.log="👍 "+p.name+" is now THUMB MASTER!"}
      else if(ev.kind==="rule"||(ev.kind==="wild"&&ev.wildFx==="rule")){
        const txt=String(act.ruleText||"").trim()||DO_PRESET_RULES[Math.floor(Math.random()*DO_PRESET_RULES.length)];
        st.activeRules.unshift({by:p.name,text:txt});st.activeRules=st.activeRules.slice(0,6);
        st.log="👑 "+p.name+" made rule: \""+txt+"\"";
      }else if(ev.kind==="rule_preset"){
        if(!st.activeRules.some(r=>r.text===ev.ruleText))st.activeRules.unshift({by:p.name,text:ev.ruleText});
        st.log="🤬 Rule active: "+ev.ruleText;
      }else if(ev.kind==="buddy"){
        const tid=tIds[0]||pls.find(x=>x.id!==p.id)?.id;
        if(tid){st.buddyPair=[p.id,tid];st.log="✌️ "+p.name+" & "+(pls.find(x=>x.id===tid)?.name||"Buddy")+" are Drinking Buddies!"}
      }else if(ev.kind==="pick1"||ev.kind==="pick2"||(ev.kind==="wild"&&ev.wildFx==="pick1")){
        const picks=tIds.length?tIds:[pls.find(x=>x.id!==p.id)?.id].filter(Boolean);
        picks.forEach(id=>addSips(id,sips||2));
        st.log="🥃 "+p.name+" nominated "+picks.map(id=>pls.find(x=>x.id===id)?.name||"Player").join(" & ")+"!";
      }else if(ev.kind==="all"||(ev.kind==="wild"&&ev.wildFx==="all")){
        pls.forEach(x=>{x.sips+=(sips||1)});st.log="🍻 EVERYBODY drank "+doDrinkLabel(sips||1,st.drinkMode)+"!";
      }else if(ev.kind==="challenge"){
        if(out==="chicken"){addSips(p.id,sips||2);st.log="🐔 "+p.name+" chickened out (+sips)!"}
        else{p.chals=(+p.chals||0)+1;st.log="🔥 "+p.name+" crushed the Red Challenge!"}
      }else if(ev.kind==="wild"){
        const fx=ev.wildFx;
        if(fx==="shield")p.shields++;
        else if(fx==="royal"){p.shields++;pls.forEach(x=>{if(x.id!==p.id)x.sips+=1})}
        else if(fx==="extra_turn"){addSips(p.id,1);st.extraTurn=true}
        else if(fx==="goto"){p.pos=ev.wildVal;p.shields++}
        else if(fx==="lap"){p.pos=0;p.laps++;if(st.targetLaps>0&&p.laps>=st.targetLaps){st.phase="finished";st.winnerId=p.id;st.pendingEvent=null;await set(doR("bgState"),st);return}}
        else if(fx==="move"){if(ev.wildVal>0&&p.pos+ev.wildVal>=36)p.laps++;p.pos=(p.pos+ev.wildVal+36)%36;if(sips)addSips(p.id,sips)}
        else if(fx==="swap_lead"){
          const sorted=[...pls].sort((a,b)=>(b.laps*36+b.pos)-(a.laps*36+a.pos));
          const tgt=(sorted[0].id===p.id)?sorted[sorted.length-1]:sorted[0];
          if(tgt&&tgt.id!==p.id){const tp=p.pos,tl=p.laps;p.pos=tgt.pos;p.laps=tgt.laps;tgt.pos=tp;tgt.laps=tl}
        }else if(fx==="tax_lead"){const lead=[...pls].sort((a,b)=>(b.laps*36+b.pos)-(a.laps*36+a.pos))[0];if(lead)addSips(lead.id,3)}
        else if(fx==="boost_last"){const last=[...pls].sort((a,b)=>(a.laps*36+a.pos)-(b.laps*36+b.pos))[0];if(last){if(last.pos+5>=36)last.laps++;last.pos=(last.pos+5)%36}}
        else if(fx==="all_step"){pls.forEach(x=>{if(x.pos+1>=36)x.laps++;x.pos=(x.pos+1)%36;x.sips+=1})}
        st.log="🃏 "+p.name+" resolved "+ev.title+"!";
      }else if(ev.kind==="self"){
        if(out==="boss_chal"){
          const ch=DO_CHALLENGES[Math.floor(Math.random()*DO_CHALLENGES.length)];
          st.pendingEvent={...ev,kind:"challenge",ico:"🔥",title:"BOSS CHALLENGE!",desc:ch.t,sips:ch.sips||2,sec:ch.sec||0,accent:"#ef4444"};
          await set(doR("bgState"),st);return;
        }
        addSips(p.id,sips||2);st.log="🍺 "+p.name+" resolved "+ev.title+"!";
      }else{
        if(sips&&out==="drink")addSips(p.id,sips);
        st.log="✅ "+ev.title+" done!";
      }
      st.pendingEvent=null;
      if(!st.extraTurn){st.turnIdx=(st.turnIdx+1)%pls.length;st.doublesStreak=0}else{st.extraTurn=false}
      st.phase="roll";
      await set(doR("bgState"),st);
    }
  }finally{doHostBusy=false}
}

function doCenterLogoSvg(){
  return '<svg viewBox="0 0 320 118" xmlns="http://www.w3.org/2000/svg">'
    +'<g fill="#facc15" opacity=".9">'
      +'<rect x="18" y="34" width="9" height="24" rx="2"/><rect x="21" y="26" width="3" height="10"/>'
      +'<rect x="34" y="26" width="11" height="32" rx="2.5"/><rect x="37" y="16" width="5" height="12"/>'
      +'<rect x="52" y="38" width="9" height="20" rx="2"/><rect x="55" y="31" width="3" height="9"/>'
      +'<rect x="258" y="32" width="11" height="26" rx="2.5"/><rect x="261" y="22" width="5" height="12"/>'
      +'<rect x="276" y="38" width="9" height="20" rx="2"/><rect x="279" y="30" width="3" height="10"/>'
      +'<rect x="292" y="26" width="11" height="32" rx="2.5"/><rect x="295" y="16" width="5" height="12"/>'
    +'</g>'
    +'<g fill="#fff" stroke="#fff" stroke-linecap="round" stroke-linejoin="round">'
      +'<circle cx="144" cy="24" r="8.5" stroke="none"/>'
      +'<path d="M148 34 L178 54 L208 54" fill="none" stroke-width="8"/>'
      +'<path d="M178 54 L196 36 L210 54" fill="none" stroke-width="6.5"/>'
      +'<path d="M155 40 L132 27" fill="none" stroke-width="5.5"/>'
      +'<rect x="120" y="11" width="8.5" height="17" rx="2.5" transform="rotate(-35 124 19)" fill="#facc15" stroke="none"/>'
    +'</g>'
    +'<text x="160" y="96" text-anchor="middle" font-family="Arial Black,Impact,sans-serif" font-size="37" font-weight="900" letter-spacing="1" fill="#facc15" stroke="#000" stroke-width="4" paint-order="stroke">DRUNK-OPOLY</text>'
    +'<text x="160" y="112" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="8.5" letter-spacing="1.6" fill="#fef08a">THE 3D PARTY BOARD GAME</text>'
  +'</svg>';
}

function doBoardViewportHtml(ctx){
  const {players,turnIdx,dice,activeZoom}=ctx;
  const activePid=players[turnIdx]?.id||"";
  const camStyle=doComputeCamTransform(activeZoom);

  const tilesHtml=DO_TILES.map(t=>{
    const spot=(activeZoom===t.i);
    return '<button type="button" class="do-tile '+t.col+(spot?' is-spot':'')+'" data-do="tile-tap" data-do-tile="'+t.i+'" style="grid-row:'+t.r+';grid-column:'+t.c+'">'
      +'<span class="do-tile-ico">'+t.ico+'</span>'
      +'<span class="do-tile-lbl">'+bgEsc(t.lbl)+'</span>'
    +'</button>';
  }).join("");

  const byTile={};
  players.forEach(p=>{
    const pos=(typeof doAnimPos[p.id]==="number")?doAnimPos[p.id]:p.pos;
    if(!byTile[pos])byTile[pos]=[];
    byTile[pos].push(p);
  });
  const offsets=[[0,0],[-2.1,-1.8],[2.1,1.8],[-2.1,1.8],[2.1,-1.8],[0,-2.4],[0,2.4],[-2.8,0]];
  const pawnsHtml=players.map(p=>{
    const pos=(typeof doAnimPos[p.id]==="number")?doAnimPos[p.id]:p.pos;
    const grp=byTile[pos]||[p];
    const gIdx=grp.indexOf(p);
    const pt=doTileCenterPct(pos);
    const [ox,oy]=grp.length>1?(offsets[gIdx%offsets.length]):[0,0];
    const isAct=(p.id===activePid);
    const av=p.photo?'<img src="'+bgEsc(p.photo)+'" alt="">':bgEsc((p.name||"P")[0].toUpperCase());
    return '<div class="do-pawn'+(isAct?' active':'')+'" data-do-pawn="'+bgEsc(p.id)+'" style="left:'+(pt.x+ox)+'%;top:'+(pt.y+oy)+'%">'
      +'<div class="do-pawn-body'+(doHopPid===p.id?' hop':'')+'" style="background:'+p.color+'">'+av+'</div>'
    +'</div>';
  }).join("");

  const zoomTileObj=activeZoom>=0?DO_TILES[activeZoom]:null;
  const diceCls=doDiceRollAnim?"rolling":"landed";

  return '<div class="do-stage-viewport">'
    +(zoomTileObj?'<div class="do-zoom-banner">'+zoomTileObj.ico+' '+bgEsc(zoomTileObj.title)+'</div>':'')
    +'<div class="do-camera-rig'+(doCam3d?'':' flat')+'" style="--do-cam:'+camStyle+'">'
      +'<div class="do-board-slab">'
        +'<div class="do-grid">'
          +tilesHtml
          +'<div class="do-center">'
            +'<div class="do-deck-bay chal" data-do="deck-peek" data-v="chal"><span>🔥</span><b>Challenge<br>Deck</b></div>'
            +'<div class="do-center-logo">'+doCenterLogoSvg()+'</div>'
            +'<div class="do-deck-bay wild" data-do="deck-peek" data-v="wild"><span>🃏</span><b>Wild<br>Cards</b></div>'
            +'<div class="do-center-dice">'
              +doDiePipsHtml(dice[0]||1,false,diceCls)
              +doDiePipsHtml(dice[1]||1,true,diceCls)
            +'</div>'
          +'</div>'
        +'</div>'
        +'<div class="do-pawns-layer">'+pawnsHtml+'</div>'
      +'</div>'
    +'</div>'
  +'</div>';
}

function doEventModalHtml(ctx){
  const {ev,players,canAct,drinkMode,roller}=ctx;
  if(!ev||doPeekBoard)return "";
  const others=players.filter(x=>x.id!==roller.id);
  const needTargets=(ev.kind==="pick1"||ev.kind==="buddy"||(ev.kind==="wild"&&ev.wildFx==="pick1"))?1:(ev.kind==="pick2"?Math.min(2,others.length):0);
  const hasShield=(+roller.shields||0)>0&&(ev.sips>0||ev.kind==="arrest"||(ev.kind==="wild"&&ev.wildFx==="arrest"));

  let bodyHtml="";
  if(needTargets>0&&canAct){
    bodyHtml+='<div style="margin:6px 0 4px;font-size:12px;font-weight:900;color:#fde047">Select '+(needTargets===1?'1 Player':'up to 2 Players')+':</div>'
      +'<div class="do-target-grid">'+others.map(o=>{
        const on=doTargetSel.includes(o.id);
        return '<button type="button" class="do-tbtn'+(on?' on':'')+'" data-do="pick-tgt" data-v="'+bgEsc(o.id)+'" data-max="'+needTargets+'">'
          +'<span class="do-ppod-cap" style="width:22px;height:22px;background:'+o.color+'">'+bgEsc((o.name||"P")[0].toUpperCase())+'</span>'
          +'<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+bgEsc(o.name)+'</span></button>';
      }).join("")+'</div>';
  }
  if((ev.kind==="rule"||(ev.kind==="wild"&&ev.wildFx==="rule"))&&canAct){
    bodyHtml+='<input id="do-rule-inp" value="'+bgEsc(doRuleDraft)+'" maxlength="70" placeholder="Type your custom House Rule..." style="width:100%;min-height:44px;border-radius:12px;border:1.5px solid #a855f7;background:#0c0e18;color:#fff;padding:10px 12px;margin:6px 0">'
      +'<button type="button" class="do-btn-dark" style="min-height:36px;font-size:12px;margin-bottom:8px" data-do="rule-rand">🎲 Random Classic Rule Idea</button>';
  }
  if(ev.sec>0){
    const pct=Math.max(0,Math.round((doTimerLeft/Math.max(1,doTimerSec))*100));
    bodyHtml+='<div class="tod-timer-box" style="margin:8px 0 12px;border-color:#ef444488">'
      +'<div class="tod-timer-top"><small>⏱️ Challenge Countdown</small><span class="tod-timer-clock'+(doTimerLeft===0?' done':'')+'">'+doTimerLeft+'s</span></div>'
      +'<div class="tod-timer-bar"><i style="width:'+pct+'%"></i></div>'
      +'<div class="tod-timer-btns"><button type="button" class="go" data-do="tm-tog">'+(doTimerRun?'⏸ Pause':'▶ Start '+doTimerSec+'s Timer')+'</button><button type="button" data-do="tm-rst">↺ Reset</button></div>'
    +'</div>';
  }

  let btnsHtml="";
  if(!canAct){
    btnsHtml='<div class="cg-wait-box" style="margin-top:8px">Waiting for <b>'+bgEsc(roller.name)+'</b> to complete this tile…</div>';
  }else if(ev.kind==="challenge"){
    btnsHtml='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'
      +'<button type="button" class="do-btn-yel" style="font-size:14.5px;min-height:48px" data-do="resolve" data-v="done">🔥 Crushed It!</button>'
      +'<button type="button" class="do-btn-red" style="font-size:14px" data-do="resolve" data-v="chicken">🐔 Drink '+doDrinkLabel(ev.sips||2,drinkMode)+'</button>'
    +'</div>';
  }else if(ev.tileIdx===35&&ev.kind==="self"){
    btnsHtml='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'
      +'<button type="button" class="do-btn-red" data-do="resolve" data-v="done">💀 Drink '+doDrinkLabel(3,drinkMode)+'</button>'
      +'<button type="button" class="do-btn-yel" style="font-size:14px" data-do="resolve" data-v="boss_chal">🔥 Take Dare Instead</button>'
    +'</div>';
  }else if(needTargets>0){
    btnsHtml='<button type="button" class="do-btn-yel" data-do="resolve" data-v="done" '+(doTargetSel.length?'':'disabled')+'>✅ Confirm Nomination ('+doTargetSel.length+'/'+needTargets+')</button>';
  }else{
    btnsHtml='<button type="button" class="do-btn-yel" data-do="resolve" data-v="done">'+(ev.sips>0?('🍻 Done · '+doDrinkLabel(ev.sips,drinkMode)):'✅ Continue')+'</button>';
  }
  if(canAct&&hasShield){
    btnsHtml+='<button type="button" class="do-btn-dark" style="margin-top:7px;border-color:#67e8f9;color:#67e8f9" data-do="resolve" data-v="shield">🎟️ Use Free Pass Shield ('+roller.shields+' left)</button>';
  }
  btnsHtml+='<button type="button" class="do-btn-dark" style="margin-top:7px;min-height:38px;font-size:12.5px" data-do="peek-board">👀 Minimize &amp; Inspect 3D Board</button>';

  return '<div class="do-card-modal"><div class="do-card-box" style="--accent:'+(ev.accent||'#facc15')+'">'
    +'<span class="do-card-badge">'+bgEsc(roller.name)+' LANDED ON #'+((ev.tileIdx||0)+1)+'</span>'
    +'<div class="do-card-ico">'+ev.ico+'</div>'
    +'<h2>'+bgEsc(ev.title)+'</h2>'
    +'<p class="do-card-desc">'+bgEsc(ev.desc)+'</p>'
    +bodyHtml
    +btnsHtml
  +'</div></div>';
}

function doActiveRulesModalHtml(rules){
  return '<div class="idg-modal" data-do="arules-close"><div class="idg-modal-box" style="background:linear-gradient(165deg,#171824,#090a10);border-color:rgba(192,132,252,.55)">'
    +'<div class="row" style="margin:0 0 10px"><h2>👑 Active House Rules</h2><span style="flex:1"></span><button type="button" class="chip" data-do="arules-close">Close</button></div>'
    +(rules.length?rules.map(r=>'<div class="sc-custom-item" style="background:rgba(147,51,234,.18);border-color:rgba(192,132,252,.4)"><span>👑 <b>'+bgEsc(r.text)+'</b><small style="display:block;color:#c4b5fd;font-size:11px">Enacted by '+bgEsc(r.by)+'</small></span></div>').join("")
      :'<p class="idg-small" style="text-align:center;padding:22px 0">No House Rules enacted yet! Land on a purple Make a Rule square to invent one.</p>')
  +'</div></div>';
}

function doInspectTileModalHtml(){
  if(doInspectTile<0)return "";
  const t=DO_TILES[doInspectTile%36];
  return '<div class="do-card-modal" data-do="insp-close"><div class="do-card-box" style="--accent:#facc15">'
    +'<span class="do-card-badge">SQUARE #'+(t.i+1)+' / 36</span>'
    +'<div class="do-card-ico">'+t.ico+'</div>'
    +'<h2>'+bgEsc(t.title)+'</h2>'
    +'<p class="do-card-desc">'+bgEsc(t.desc)+'</p>'
    +'<button type="button" class="do-btn-yel" data-do="insp-close">Back to 3D Board</button>'
  +'</div></div>';
}

function doRulesGuideHtml(){
  if(typeof H.chifLang!=="undefined"&&H.chifLang==="fa"){
    return '<div class="idg-modal" data-do="rules-close" data-i18n-skip="1"><div class="idg-modal-box" style="background:linear-gradient(165deg,#171824,#090a10);border-color:rgba(250,204,21,.55)">'
      +'<div class="row" style="margin:0 0 8px"><h2>🍻 آموزش بازی پارتی‌پولی</h2><span style="flex:1"></span><button type="button" class="chip" data-do="rules-close">بستن</button></div>'
      +'<div class="dx-rules-grid">'
      +'<div class="dx-rule-step"><div class="dx-rule-num">🎲</div><div><b>دو تاس بریز و حرکت کن</b><small style="display:block;color:#cbd5e1;margin-top:2px">مهره‌ات روی صفحه سه‌بعدی حرکت می‌کند و هر خانه‌ای که بیفتی باید چالشش را انجام دهی!</small></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">🔥</div><div><b>کارت چالش، کارت شانس و قانون‌سازی</b><small style="display:block;color:#cbd5e1;margin-top:2px">خانه‌های قرمز چالش دارند، خانه‌های سبز کارت شانس و خانه‌های بنفش اجازه ساخت قانون جدید می‌دهند!</small></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">🚔</div><div><b>جفت آوردن و زندان مهمانی</b><small style="display:block;color:#cbd5e1;margin-top:2px">تاس جفت بیاوری یک بار دیگر نوبتت می‌شود! اما ۳ بار جفت پشت‌سرهم می‌فرستدت به زندان!</small></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">💧</div><div><b>حالت بدون الکل (آب/شربت)</b><small style="display:block;color:#67e8f9;margin-top:2px">می‌توانی در تنظیمات روی حالت بدون الکل (Mocktail) یا امتیازی بگذاری.</small></div></div>'
      +'</div><button type="button" class="do-btn-yel" style="margin-top:10px" data-do="rules-close">بزن بریم تاس بریزیم!</button></div></div>';
  }
  return '<div class="idg-modal" data-do="rules-close"><div class="idg-modal-box" style="background:linear-gradient(165deg,#171824,#090a10);border-color:rgba(250,204,21,.55)">'
    +'<div class="row" style="margin:0 0 8px"><h2>🍻 How to Play Drunk-Opoly</h2><span style="flex:1"></span><button type="button" class="chip" data-do="rules-close">Close</button></div>'
    +'<div class="dx-rules-grid">'
      +'<div class="dx-rule-step"><div class="dx-rule-num">🎲</div><div><b>Roll 2 Dice &amp; 3D Zoom-In</b><small style="display:block;color:#cbd5e1;margin-top:2px">Your 3D bottle-cap token hops around the 36 neon squares. As you land, the camera zooms right into the square!</small></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">🔥</div><div><b>Challenges, Wild Cards &amp; Rules</b><small style="display:block;color:#cbd5e1;margin-top:2px">Land on Red for Challenge Cards (with timers!), Green for Wild Cards, and Purple to invent live House Rules.</small></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">🚔</div><div><b>Doubles &amp; The Drunk Tank</b><small style="display:block;color:#cbd5e1;margin-top:2px">Roll Doubles to go again! Roll 3 doubles in a row (or hit Arrest) and you land in the Drunk Tank — roll doubles, pay 2-sip bail, or flash a Free Pass Shield!</small></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">💧</div><div><b>Hydrate &amp; Drink Responsibly</b><small style="display:block;color:#67e8f9;margin-top:2px">Switch to Mocktail / Forfeit Mode anytime in setup, and land on Hydration Pit Stop for a water break + Free Pass Shield!</small></div></div>'
    +'</div>'
    +'<button type="button" class="do-btn-yel" style="margin-top:10px" data-do="rules-close">Let’s Roll!</button>'
  +'</div></div>';
}

function doPlayArenaHtml(ctx){
  const {isOnline,players,turnIdx,phase,dice,drinkMode,targetLaps,activeRules,thumbMasterId,buddyPair,pendingEvent,log,winnerId,myId}=ctx;
  const curP=players[turnIdx]||players[0];
  const isMyTurn=isOnline?(curP.id===myId||doHost):(!curP.bot);
  const activeZoom=(doInspectTile>=0)?doInspectTile:doZoomTile;

  if(phase==="finished"){
    const champ=players.find(x=>x.id===winnerId)||players[0];
    const mostSips=[...players].sort((a,b)=>(b.sips||0)-(a.sips||0))[0];
    const topChal=[...players].sort((a,b)=>(b.chals||0)-(a.chals||0))[0];
    return '<div class="do-arena">'
      +'<div style="text-align:center;padding:14px 8px">'
        +'<div style="font-size:56px">🏆</div>'
        +'<small style="font-size:11px;font-weight:1000;letter-spacing:2px;color:#facc15">DRUNK-OPOLY CHAMPION</small>'
        +'<h2 style="font-size:30px;color:#fff;margin:4px 0 6px">'+bgEsc(champ.name)+' WINS!</h2>'
        +'<p class="idg-small" style="margin:0">Completed '+targetLaps+' Lap'+(targetLaps===1?'':'s')+' of chaos!</p>'
      +'</div>'
      +'<div class="tod-awards-grid">'
        +'<div class="tod-award"><span>🥃</span><small>Tank Survivor</small><b>'+bgEsc(mostSips.name)+'</b><em>'+(mostSips.sips||0)+' Sips</em></div>'
        +'<div class="tod-award"><span>🔥</span><small>Challenge King</small><b>'+bgEsc(topChal.name)+'</b><em>'+(topChal.chals||0)+' Crushed</em></div>'
      +'</div>'
      +'<div style="display:grid;gap:8px;margin-top:4px">'
        +(isOnline?(doHost?'<button type="button" class="do-btn-yel" data-do="on-start">↻ Play Again</button><button type="button" class="do-btn-dark" data-do="on-tolobby">Lobby</button>':'<div class="cg-wait-box">Waiting for host to start a rematch…</div>')
          :'<button type="button" class="do-btn-yel" data-do="local-rematch">↻ Play Again</button><button type="button" class="do-btn-dark" data-do="to-start">Mode Menu</button>')
      +'</div></div>';
  }

  const podsHtml=players.map((p,idx)=>{
    const isT=(idx===turnIdx);
    const isThumb=(p.id===thumbMasterId);
    const isBuddy=Array.isArray(buddyPair)&&buddyPair.includes(p.id);
    const av=p.photo?'<img src="'+bgEsc(p.photo)+'" alt="">':bgEsc((p.name||"P")[0].toUpperCase());
    return '<div class="do-ppod'+(isT?' turn':'')+(p.inTank?' tank':'')+'">'
      +'<div class="do-ppod-cap" style="background:'+p.color+'">'+av+'</div>'
      +'<div class="do-ppod-meta"><b>'+bgEsc(p.name)+(p.inTank?' 🚔':'')+(isThumb?' 👍':'')+(isBuddy?' ✌️':'')+'</b>'
      +'<small>Lap '+(p.laps||0)+(targetLaps?'/'+targetLaps:'')+' · 🥃'+(p.sips||0)+(p.shields?' · 🎟️'+p.shields:'')+'</small></div>'
    +'</div>';
  }).join("");

  let controlsHtml="";
  if(phase==="event"&&pendingEvent&&doPeekBoard){
    controlsHtml='<button type="button" class="do-btn-yel" data-do="unpeek">🃏 Open '+bgEsc(pendingEvent.title)+' Card</button>';
  }else if(phase==="roll"){
    if(isMyTurn){
      if(curP.inTank){
        controlsHtml='<div style="display:grid;gap:7px">'
          +'<button type="button" class="do-btn-yel" data-do="roll" data-m="roll">🎲 Roll for Doubles (Escape Free!)</button>'
          +'<div style="display:grid;grid-template-columns:1fr '+(curP.shields>0?'1fr':'')+';gap:7px">'
            +'<button type="button" class="do-btn-red" data-do="roll" data-m="bail">🥃 Pay 2-Sip Bail &amp; Roll</button>'
            +(curP.shields>0?'<button type="button" class="do-btn-dark" style="border-color:#67e8f9;color:#67e8f9" data-do="roll" data-m="shield">🎟️ Use Shield</button>':'')
          +'</div></div>';
      }else{
        controlsHtml='<button type="button" class="do-btn-yel" data-do="roll" data-m="roll" '+(doDiceRollAnim?'disabled':'')+'>🎲 Roll 3D Dice · '+bgEsc(curP.name)+'</button>';
      }
    }else{
      controlsHtml='<div class="cg-wait-box">🎲 Waiting for <b>'+bgEsc(curP.name)+'</b> to roll the dice…</div>';
    }
  }else{
    controlsHtml='<div class="cg-wait-box">✨ Tracking <b>'+bgEsc(curP.name)+'</b> around the 3D board…</div>';
  }

  return '<div class="do-arena">'
    +'<div class="do-top-bar">'
      +'<span class="do-turn-pill'+(isMyTurn?' mine':'')+'">🎲 '+bgEsc(curP.name)+'’s Turn</span>'
      +'<div class="do-cam-bar">'
        +'<button type="button" class="do-cam-btn'+(doCam3d?' on':'')+'" data-do="cam-3d">'+(doCam3d?'🎥 3D Tilt':'🗺️ 2D Flat')+'</button>'
        +'<button type="button" class="do-cam-btn'+(doAutoZoom?' on':'')+'" data-do="cam-zoom">'+(doAutoZoom?'🔍 Zoom ON':'🔍 Zoom OFF')+'</button>'
        +'<button type="button" class="do-cam-btn'+(activeRules.length?' on':'')+'" data-do="arules-open">👑 Rules ('+activeRules.length+')</button>'
      +'</div>'
    +'</div>'
    +'<div class="do-pstrip">'+podsHtml+'</div>'
    +(activeRules.length?'<div class="do-rules-bar" data-do="arules-open" style="cursor:pointer"><b>👑 RULE:</b><span>'+bgEsc(activeRules[0].text)+'</span></div>':'')
    +'<div class="do-fs-grid">'
      +doBoardViewportHtml({players,turnIdx,dice,activeZoom})
      +'<div class="do-side-col"><div class="do-dock">'
        +'<div class="do-log">'+bgEsc(log)+'</div>'
        +controlsHtml
      +'</div></div>'
    +'</div>'
  +'</div>'
  +doEventModalHtml({ev:pendingEvent,players,canAct:isMyTurn,drinkMode,roller:curP});
}

function doMount(body,title="🍻 Drunk-Opoly 3D",allowFs=false){
  const inPlay=(doScreen==="local-play"||doScreen==="on-play");
  document.body.classList.toggle("do-studio-on",Boolean(doScreen));
  document.body.classList.toggle("uno-wide",inPlay);
  const fsHtml=allowFs?fsButtonsHtml("portrait"):"";
  const rules=doScreen==="on-play"?(doOnState.activeRules||[]):(doLocal?.activeRules||[]);
  renderToApp("do:"+doScreen,
    '<div class="row b-page-head" style="margin:0">'
      +'<button type="button" class="ib" data-do="back" aria-label="Back">‹</button>'
      +'<h2 style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+title+'</h2>'
      +fsHtml
      +'<button type="button" class="chip" data-do="rules-open" style="padding:6px 10px;font-size:13px">?</button>'
      +'<button type="button" class="chip" data-do="home" style="padding:6px 10px;font-size:13px">🏠</button>'
    +'</div>'
    +'<div class="b-flow">'
    +(doErr?'<div class="idg-error" style="margin:0">'+bgEsc(doErr)+'</div>':'')
    +body
    +'</div>'
    +(doRulesOpen?doRulesGuideHtml():"")
    +(doActiveRulesOpen?doActiveRulesModalHtml(rules):"")
    +doInspectTileModalHtml()
    +'<p class="idg-small" style="text-align:center;margin-top:12px">CHIFCHAF <b style="color:#facc15">v243</b> · '+BUILD+'</p>'
  );
}

function doRender(){
  if(!doScreen)return;

  if(doScreen==="start"){
    const artThumb=window.CHIF_ART&&window.CHIF_ART.isReady("drunkopoly")
      ?('<div class="do-hero-thumb">'+window.CHIF_ART.imgHtml("drunkopoly","","Drunk-Opoly")+'</div>')
      :'<div class="do-hero-thumb" style="display:grid;place-items:center;font-size:38px">🍻</div>';
    doMount(
      '<div class="do-hero">'+artThumb+'<div class="do-hero-copy"><small>3D NEON TABLETOP EDITION</small><b>DRUNK-OPOLY</b><p>36 color-coded party squares, 3D landing zoom-in camera, Red Challenge &amp; Wild Card decks, Drunk Tank &amp; live House Rules!</p></div></div>'
      +'<div style="display:grid;gap:10px">'
        +'<button type="button" class="do-mode-card m-on" data-do="go-on-create"><div class="sc-mode-ico">🌐</div><div><b>Host Online Room (2–8P)</b><small>Play on separate phones · Synced 3D board, landing zoom-in, live Challenges, House Rules &amp; Coins!</small></div><span style="margin-left:auto;font-size:22px">›</span></button>'
        +'<button type="button" class="do-mode-card m-on" style="background:linear-gradient(135deg,#1e293b,#0a0b10)" data-do="go-on-join"><div class="sc-mode-ico">🔗</div><div><b>Join Online Room</b><small>Enter a 7-character room code (or use Quick Join on the Home screen).</small></div><span style="margin-left:auto;font-size:22px">›</span></button>'
        +'<button type="button" class="do-mode-card m-pass" data-do="go-setup-pass"><div class="sc-mode-ico">📱</div><div><b>Pass &amp; Play (2–8P Table Mode)</b><small>Pass one phone around the table or cast to a TV! Supports Classic Drinks or Mocktail/Forfeit Mode.</small></div><span style="margin-left:auto;font-size:22px">›</span></button>'
        +'<button type="button" class="do-mode-card m-ai" data-do="go-setup-ai"><div class="sc-mode-ico">🤖</div><div><b>Solo vs Party Bots</b><small>Test the 3D board &amp; zoom camera instantly against 1–5 chaotic Party Bots!</small></div><span style="margin-left:auto;font-size:22px">›</span></button>'
      +'</div>'
    );
    return;
  }

  if(doScreen==="local-setup"){
    const isAi=(doSetup.mode==="ai");
    doMount(
      '<div class="sec"><h3><span>'+(isAi?'🤖 Solo vs Party Bots':'📱 Table Pass & Play Setup')+'</span><span>36 Squares</span></h3>'
        +(isAi
          ?('<label class="idg-field" style="margin:6px 0">Party Bots<div class="chips" style="margin-top:6px">'+[1,2,3,4,5].map(n=>'<button type="button" class="chip'+(doSetup.botCount===n?' on':'')+'" data-do="set-bots" data-v="'+n+'">'+n+' Bot'+(n===1?'':'s')+'</button>').join("")+'</div></label>')
          :('<div>'+doSetup.localPlayers.map((nm,i)=>'<div class="row"><input data-do-pname="'+i+'" value="'+bgEsc(nm)+'" placeholder="Player '+(i+1)+'">'+(doSetup.localPlayers.length>2?'<button type="button" class="ib" data-do="del-p" data-i="'+i+'">✕</button>':'')+'</div>').join("")
            +(doSetup.localPlayers.length<8?'<button type="button" class="chip" style="margin-top:6px" data-do="add-p">+ Add Player</button>':'')+'</div>'))
      +'</div>'
      +'<div class="sec"><h3><span>🍻 Party Mode &amp; Laps</span></h3>'
        +'<div class="row" style="justify-content:space-between;flex-wrap:wrap"><span>Penalty Style</span><div class="chips"><button type="button" class="chip'+(doSetup.drinkMode==="drinks"?' on':'')+'" data-do="set-dm" data-v="drinks">🍺 Classic Drinks</button><button type="button" class="chip'+(doSetup.drinkMode==="mocktail"?' on':'')+'" data-do="set-dm" data-v="mocktail">🥤 Mocktail / Forfeits</button></div></div>'
        +'<div class="row" style="justify-content:space-between;margin-top:10px;flex-wrap:wrap"><span>Race Goal</span><div class="chips">'+[[1,"1 Lap"],[2,"2 Laps"],[3,"3 Laps"],[0,"Endless"]].map(([v,l])=>'<button type="button" class="chip'+(doSetup.laps===v?' on':'')+'" data-do="set-laps" data-v="'+v+'">'+l+'</button>').join("")+'</div></div>'
      +'</div>'
      +'<button type="button" class="do-btn-yel" data-do="start-local">🎲 Launch 3D Drunk-Opoly!</button>'
    );
    return;
  }

  if(doScreen==="local-play"&&doLocal){
    const L=doLocal;
    doMount(doPlayArenaHtml({
      isOnline:false,players:L.players,turnIdx:L.turnIdx,phase:L.phase,dice:L.dice,
      drinkMode:L.drinkMode,targetLaps:L.targetLaps,activeRules:L.activeRules,
      thumbMasterId:L.thumbMasterId,buddyPair:L.buddyPair,pendingEvent:L.pendingEvent,
      log:L.log,winnerId:L.winnerId,myId:"p0"
    }),"🍻 Drunk-Opoly 3D",true);
    return;
  }

  if(doScreen==="on-create"||doScreen==="on-join"){
    const isCreate=(doScreen==="on-create");
    doMount(
      '<div class="sec"><h3><span>'+(isCreate?'🌐 Host Drunk-Opoly 3D Room':'🔗 Join Drunk-Opoly Room')+'</span></h3>'
      +'<p class="idg-small" style="margin:0 0 10px">'+(isCreate?'2–8 players on separate phones · Synced 3D board, dynamic zoom-in & live challenges!':'Enter the 7-character room code from the host.')+'</p>'
      +profileFieldHtml()
      +(isCreate?'':'<div class="idg-code-entry" style="margin-top:10px"><input id="do-code" maxlength="7" autocomplete="off" autocapitalize="characters" value="'+bgEsc(doJoinCode)+'" placeholder="ROOM CODE"></div>')
      +'<button type="button" class="do-btn-yel" style="margin-top:12px" data-do="'+(isCreate?'make':'join')+'" '+(doBusy?'disabled':'')+'>'+(doBusy?(isCreate?'Opening Table…':'Joining…'):(isCreate?'Create Drunk-Opoly Room':'Join Drunk-Opoly Room'))+'</button></div>'
    );
    return;
  }

  if(doScreen==="on-lobby"&&doRoom){
    const ids=doOnIds();
    const dm=doMeta.drinkMode||"drinks";
    const laps=(typeof doMeta.targetLaps==="number")?doMeta.targetLaps:2;
    const plHtml=ids.map((id,i)=>{
      const pl=doOnPlayers[id]||{};
      const av=pl.photo?'<img class="idg-avatar" style="width:40px;height:40px;border-radius:10px" src="'+bgEsc(pl.photo)+'" alt="">':'<div class="idg-avatar" style="width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:'+DO_COLORS[i%DO_COLORS.length]+';color:#111;font-weight:1000">🍻</div>';
      return '<div class="idg-player">'+av+'<b>'+bgEsc(pl.name||"Player")+(id===doMeta.hostUid?' 👑':'')+(id===H.uid?' (You)':'')+'</b></div>';
    }).join("");

    doMount(
      '<div class="sec" style="text-align:center"><small class="b-overline">DRUNK-OPOLY ROOM CODE</small><div class="idg-code">'+bgEsc(doRoom)+'</div><small class="idg-small">Friends can also use Quick Join right from the Home screen!</small></div>'
      +'<div class="sec"><h3><span>Players</span><span>'+ids.length+'/8</span></h3>'+plHtml+'</div>'
      +(doHost?(
        '<div class="sec"><h3><span>⚙️ Table Settings</span></h3>'
          +'<div class="row" style="justify-content:space-between;flex-wrap:wrap"><span>Penalty Style</span><div class="chips"><button type="button" class="chip'+(dm==="drinks"?' on':'')+'" data-do="on-dm" data-v="drinks">🍺 Drinks</button><button type="button" class="chip'+(dm==="mocktail"?' on':'')+'" data-do="on-dm" data-v="mocktail">🥤 Mocktails / Forfeits</button></div></div>'
          +'<div class="row" style="justify-content:space-between;margin-top:8px;flex-wrap:wrap"><span>Race Goal</span><div class="chips">'+[[1,"1 Lap"],[2,"2 Laps"],[3,"3 Laps"],[0,"Endless"]].map(([v,l])=>'<button type="button" class="chip'+(laps===v?' on':'')+'" data-do="on-laps" data-v="'+v+'">'+l+'</button>').join("")+'</div></div>'
        +'</div>'
        +'<button type="button" class="do-btn-yel" data-do="on-start" '+(ids.length<2?'disabled':'')+'>'+(ids.length<2?'Waiting for 2+ Players…':'🎲 Launch 3D Drunk-Opoly!')+'</button>'
      ):'<div class="cg-wait-box">Waiting for <b>'+bgEsc(doOnName(doMeta.hostUid))+'</b> to start the match…</div>')
      +'<button type="button" class="do-btn-dark" data-do="on-leave">'+(doHost?'Close Room':'Leave Room')+'</button>'
    );
    return;
  }

  if(doScreen==="on-play"&&doRoom&&doOnState.phase){
    const st=doOnState;
    doMount(doPlayArenaHtml({
      isOnline:true,players:Array.isArray(st.players)?st.players:[],turnIdx:+st.turnIdx||0,
      phase:st.phase,dice:Array.isArray(st.dice)?st.dice:[1,1],drinkMode:st.drinkMode||"drinks",
      targetLaps:(typeof st.targetLaps==="number")?st.targetLaps:2,
      activeRules:Array.isArray(st.activeRules)?st.activeRules:[],
      thumbMasterId:st.thumbMasterId||"",buddyPair:Array.isArray(st.buddyPair)?st.buddyPair:[],
      pendingEvent:st.pendingEvent||null,log:st.log||"",winnerId:st.winnerId||"",myId:H.uid
    }),"🍻 Drunk-Opoly 3D",true);
  }
}

CHIF.input.onInput(["#do-code", "#do-rule-inp", "data-do-pname"],e=>{
  const t=e.target;
  if(t.id==="do-code"){doJoinCode=t.value.toUpperCase().replace(/[^A-Z0-9]/g,"");return}
  if(t.id==="do-rule-inp"){doRuleDraft=t.value;return}
  if(t.dataset&&t.dataset.doPname!==undefined){doSetup.localPlayers[+t.dataset.doPname]=t.value;return}
},true);

CHIF.input.onClick(["data-do"],async e=>{
  const btn=e.target.closest("[data-do]");
  if(!btn)return;
  const a=btn.dataset.do;
  if((a==="rules-close"||a==="arules-close"||a==="insp-close")&&(btn.classList.contains("idg-modal")||btn.classList.contains("do-card-modal"))&&e.target!==btn)return;
  e.preventDefault();e.stopImmediatePropagation();
  doErr="";
  try{
    if(a==="rules-open"){doRulesOpen=true;window.CHIF_SFX?.play("modal");doRender();return}
    if(a==="rules-close"){doRulesOpen=false;doRender();return}
    if(a==="arules-open"){doActiveRulesOpen=true;window.CHIF_SFX?.play("modal");doRender();return}
    if(a==="arules-close"){doActiveRulesOpen=false;doRender();return}
    if(a==="insp-close"){doInspectTile=-1;doApplyCameraLive(doZoomTile,false);doRender();return}

    if(a==="tile-tap"){
      const ti=+btn.dataset.doTile;
      if(Number.isFinite(ti)){
        doInspectTile=ti;
        doApplyCameraLive(ti,false);
        window.CHIF_SFX?.play("soft");
        setTimeout(()=>{if(doInspectTile===ti)doRender()},360);
      }
      return;
    }
    if(a==="deck-peek"){
      catShowToast(btn.dataset.v==="chal"?"🔥 Red Challenge Deck (32 Timed Dares & Stunts)":"🃏 Purple Wild Deck (24 Swaps, Teleports & Shields)");
      window.CHIF_SFX?.play("soft");return;
    }

    if(a==="cam-3d"){doCam3d=!doCam3d;doApplyCameraLive(doZoomTile,false);window.CHIF_SFX?.play("soft");doRender();return}
    if(a==="cam-zoom"){doAutoZoom=!doAutoZoom;if(!doAutoZoom){doZoomTile=-1;doApplyCameraLive(-1,false)}window.CHIF_SFX?.play("soft");doRender();return}
    if(a==="peek-board"){doPeekBoard=true;doRender();return}
    if(a==="unpeek"){doPeekBoard=false;doRender();return}

    if(a==="home"){
      if(doRoom&&!(await CHIF.ui.confirm(doHost?"Close this Drunk-Opoly room?":"Leave this room?")))return;
      if(doRoom){await doOnLeave();return}
      doStopAll();
      CHIF.nav.goHome();
      return;
    }
    if(a==="back"){
      if(doRoom){if(!(await CHIF.ui.confirm(doHost?"Close this Drunk-Opoly room?":"Leave this room?")))return;await doOnLeave();return}
      if(doScreen==="local-play"){if(doLocal&&doLocal.phase!=="finished"&&!(await CHIF.ui.confirm("Exit this Drunk-Opoly game?")))return;doClearTimers();doLocal=null;doScreen="start";doRender();return}
      if(doScreen==="local-setup"||doScreen==="on-create"||doScreen==="on-join"){doScreen="start";doRender();return}
      doReturnBgHub();return;
    }
    if(a==="to-start"){doClearTimers();doLocal=null;doScreen="start";doRender();return}

    if(a==="go-on-create"){H.resetInlineProfile();doScreen="on-create";doRender();return}
    if(a==="go-on-join"){H.resetInlineProfile();doJoinCode="";doScreen="on-join";doRender();return}
    if(a==="go-setup-pass"){doSetup.mode="pass";doScreen="local-setup";doRender();return}
    if(a==="go-setup-ai"){doSetup.mode="ai";doScreen="local-setup";doRender();return}

    if(a==="set-bots"){doSetup.botCount=+btn.dataset.v||3;doRender();return}
    if(a==="add-p"&&doSetup.localPlayers.length<8){doSetup.localPlayers.push("Player "+(doSetup.localPlayers.length+1));doRender();return}
    if(a==="del-p"&&doSetup.localPlayers.length>2){doSetup.localPlayers.splice(+btn.dataset.i,1);doRender();return}
    if(a==="set-dm"){doSetup.drinkMode=btn.dataset.v==="mocktail"?"mocktail":"drinks";doRender();return}
    if(a==="set-laps"){doSetup.laps=+btn.dataset.v;doRender();return}
    if(a==="start-local"||a==="local-rematch"){doStartLocalMatch();return}

    if(a==="make"){await doOnCreate();return}
    if(a==="join"){await doOnJoin();return}
    if(a==="on-leave"){await doOnLeave();return}
    if(a==="on-dm"&&doHost&&doRoom){await update(doR("meta"),{drinkMode:btn.dataset.v==="mocktail"?"mocktail":"drinks"});return}
    if(a==="on-laps"&&doHost&&doRoom){await update(doR("meta"),{targetLaps:+btn.dataset.v});return}
    if(a==="on-start"&&doHost&&doRoom){await doHostStartMatch();return}
    if(a==="on-tolobby"&&doHost&&doRoom){await update(doR("bgState"),{phase:"waiting"});return}

    const isOnline=(doScreen==="on-play"&&doRoom);
    if(a==="roll"){
      const mode=btn.dataset.m||"roll";
      if(isOnline){await doOnSendAction({type:"roll",mode});return}
      doLocalRoll(mode);return;
    }
    if(a==="pick-tgt"){
      const tid=btn.dataset.v,mx=+btn.dataset.max||1;
      const ix=doTargetSel.indexOf(tid);
      if(ix>=0)doTargetSel.splice(ix,1);
      else{if(doTargetSel.length>=mx)doTargetSel.shift();doTargetSel.push(tid)}
      window.CHIF_SFX?.play("soft");doRender();return;
    }
    if(a==="rule-rand"){
      doRuleDraft=DO_PRESET_RULES[Math.floor(Math.random()*DO_PRESET_RULES.length)];
      doRender();return;
    }
    if(a==="tm-tog"){
      if(doTimerRun){if(doTimerInt){clearInterval(doTimerInt);doTimerInt=null}doTimerRun=false;doRender();return}
      if(doTimerLeft<=0)doTimerLeft=doTimerSec;
      doTimerRun=true;
      doTimerInt=setInterval(()=>{
        doTimerLeft=Math.max(0,doTimerLeft-1);
        if(doTimerLeft===0){clearInterval(doTimerInt);doTimerInt=null;doTimerRun=false;window.CHIF_SFX?.play("alarm")}
        else if(doTimerLeft<=3)window.CHIF_SFX?.play("timer");
        doRender();
      },1000);
      doRender();return;
    }
    if(a==="tm-rst"){
      if(doTimerInt){clearInterval(doTimerInt);doTimerInt=null}
      doTimerRun=false;doTimerLeft=doTimerSec;doRender();return;
    }
    if(a==="resolve"){
      const outcome=btn.dataset.v||"done";
      if(isOnline){
        await doOnSendAction({type:"resolve",outcome,targets:[...doTargetSel],ruleText:doRuleDraft});
        doTargetSel=[];doRuleDraft="";doPeekBoard=false;doZoomTile=-1;
        return;
      }
      doLocalResolveEvent(outcome);
    }
  }catch(err){
    doErr=err?.message||String(err);
    doRender();
  }
},true);




  return {
    id: "drunkopoly",
    kind: "do",
    title: "Drunk-Opoly",
    open: doOpenGame,
    onSync: async (code, isHost) => { doRoom = code; doHost = isHost; return doOnSync(code, isHost); },
    stopAll: doStopAll,
    render: doRender,
    getScreen: () => doScreen,
    getRoom: () => doRoom,
    isHost: () => doHost,
    retrySync: () => { if(doRoom && doSyncErr){ doSyncErr = false; doOnSync(doRoom, doHost); return true; } return false; },
    getOfflineActivity: () => (doScreen && doScreen !== "start") ? { status: "offline_game", gameName: "Drunk-Opoly", room: "" } : null,
    extractTournamentResult: (ctx, h) => {
      if(doRoom && doOnState?.phase === "finished"){
        const pls = Array.isArray(doOnState.players) ? doOnState.players : Object.values(doOnState.players || {});
        const sp = pls.map(p => ({ name: p.name || doOnPlayers?.[p.id]?.name || "Player", score: (+p.laps || 0) * 36 + (+p.pos || 0) })).sort((a, b) => b.score - a.score);
        return h.scoreRes("do:" + doRoom + ":" + (doOnState.matchId || 1), sp);
      }
      return null;
    }
  };

}
