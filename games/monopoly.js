/* ============================================================================
   CHIFCHAF Lazy Game Module — monopoly (Phase 10 · v235)
   Loaded on demand via CHIF.loader.load('monopoly')
   ============================================================================ */
export function initGame(H){
  const CHIF = window.CHIF;
  const {
    db, ref, get, set, update, remove, onValue, BUILD, app,
    bgEsc, bgRecordWin, cahStopAll, catShowToast, cgStop,
    chifActivePlayersMap, chifApplyGameModeClasses, chifAwardMatchCoins,
    chifGmFabHtml, chifGmRenderMenuModal, chifIsPermErr, chifIsTvDevice,
    chifQrLobbyCardHtml, chifSetGameOrient, chifSmartDirectJoin,
    chifStatsTrackRoom, chifUidJitterMs, clearSession, ekStopAll, fsExit,
    getProfile, indStopAll, profileFieldHtml, queueDraw, renderToApp,
    rkAutoRecordNamedWinner, rkOpenModal, rkRowsFor, saveSession,
    stopPresence, trackPresence, tvGroupSeats, tvLiveToggleBtnHtml,
    tvLobbyControlsHtml, tvResolveSides
  } = H;

// ============================================================================
// v235: CHIFOPOLY (PART 1) — LUXURY TV BOARD + CINEMATIC PHONE CONTROLLERS
// ============================================================================
const MN_TOKENS=[
  {id:"hat",name:"Top Hat",ico:"🎩",col:"#38bdf8"},
  {id:"car",name:"Race Car",ico:"🏎️",col:"#ef4444"},
  {id:"dog",name:"Scottie",ico:"🐕",col:"#facc15"},
  {id:"ship",name:"Battleship",ico:"🚢",col:"#60a5fa"},
  {id:"duck",name:"Rubber Duck",ico:"🦆",col:"#fbbf24"},
  {id:"cat",name:"Lucky Cat",ico:"🐈",col:"#f472b6"},
  {id:"penguin",name:"Penguin",ico:"🐧",col:"#22d3ee"},
  {id:"thimble",name:"Crown",ico:"👑",col:"#a78bfa"}
];

const MN_BILL_DEFS=[
  {v:500,bg:"#f6b868",bg2:"#df9642",bd:"#8c4a12",tx:"#3d1d05"},
  {v:100,bg:"#ebd8b7",bg2:"#d3ba91",bd:"#7b5c34",tx:"#2f2111"},
  {v:50,bg:"#a4c8ec",bg2:"#7ca8d6",bd:"#2c5282",tx:"#13294b"},
  {v:20,bg:"#98d7a8",bg2:"#6ebd84",bd:"#1f6a3b",tx:"#0b3118"},
  {v:10,bg:"#f6e58d",bg2:"#e2ca64",bd:"#8f7216",tx:"#3f3005"},
  {v:5,bg:"#f4b8c8",bg2:"#de93a9",bd:"#9b3859",tx:"#4a1326"},
  {v:1,bg:"#f5f2ea",bg2:"#e2ddd1",bd:"#64748b",tx:"#1e293b"}
];
const MN_PREF_KEY="chif_mn_pref_v1";
let mnPref=(()=>{
  try{
    const d=JSON.parse(localStorage.getItem(MN_PREF_KEY)||"{}");
    return {
      font:["bold","serif","large"].includes(d.font)?d.font:"bold",
      board:["linen","parchment","crisp"].includes(d.board)?d.board:"linen",
      pieces:["pewter","gold","enamel"].includes(d.pieces)?d.pieces:"pewter",
      zoom:["balanced","close","wide"].includes(d.zoom)?d.zoom:"balanced"
    };
  }catch(_){return {font:"bold",board:"linen",pieces:"pewter",zoom:"balanced"};}
})();
function mnSavePref(){
  try{localStorage.setItem(MN_PREF_KEY,JSON.stringify(mnPref))}catch(_){}
  mnBoardCache=null;
}

const MN_GROUPS={
  brown:{name:"Brown",col:"#8b4513",light:false,cnt:2,houseCost:50},
  lblue:{name:"Light Blue",col:"#7dd3fc",light:true,cnt:3,houseCost:50},
  pink:{name:"Pink",col:"#d946ef",light:false,cnt:3,houseCost:100},
  orange:{name:"Orange",col:"#f97316",light:false,cnt:3,houseCost:100},
  red:{name:"Red",col:"#dc2626",light:false,cnt:3,houseCost:150},
  yellow:{name:"Yellow",col:"#facc15",light:true,cnt:3,houseCost:150},
  green:{name:"Green",col:"#16a34a",light:false,cnt:3,houseCost:200},
  dblue:{name:"Dark Blue",col:"#1d4ed8",light:false,cnt:2,houseCost:200}
};

// Lore-Ready Theme Registry (Classic London £ Default + Atlantic City $ + Custom CHIFCHAF Lore Hook!)
const MN_THEMES={
  london:{
    id:"london",name:"Classic London (£)",sym:"£",banner:"CHIFOPOLY",
    names:[
      "GO","Old Kent Road","Community Chest","Whitechapel Road","Income Tax","King's Cross Station",
      "The Angel Islington","Chance","Euston Road","Pentonville Road","Jail / Visiting",
      "Pall Mall","Electric Company","Whitehall","Northumberland Ave","Marylebone Station",
      "Bow Street","Community Chest","Marlborough Street","Vine Street","Free Parking",
      "Strand","Chance","Fleet Street","Trafalgar Square","Fenchurch St Station",
      "Leicester Square","Coventry Street","Water Works","Piccadilly","Go To Jail",
      "Regent Street","Oxford Street","Community Chest","Bond Street","Liverpool St Station",
      "Chance","Park Lane","Super Tax","Mayfair"
    ]
  },
  atlantic:{
    id:"atlantic",name:"Atlantic City ($)",sym:"$",banner:"CHIFOPOLY",
    names:[
      "GO","Mediterranean Ave","Community Chest","Baltic Ave","Income Tax","Reading Railroad",
      "Oriental Ave","Chance","Vermont Ave","Connecticut Ave","Jail / Visiting",
      "St. Charles Place","Electric Company","States Ave","Virginia Ave","Pennsylvania RR",
      "St. James Place","Community Chest","Tennessee Ave","New York Ave","Free Parking",
      "Kentucky Ave","Chance","Indiana Ave","Illinois Ave","B. & O. Railroad",
      "Atlantic Ave","Ventnor Ave","Water Works","Marvin Gardens","Go To Jail",
      "Pacific Ave","North Carolina Ave","Community Chest","Pennsylvania Ave","Short Line RR",
      "Chance","Park Place","Luxury Tax","Boardwalk"
    ]
  },
  chifroyale:{
    id:"chifroyale",name:"CHIFCHAF Royale (🪙)",sym:"🪙",banner:"CHIFCHAF",
    boardBg:"#d8e4f2",tileBg:"#edf3fa",bannerBg:"#7c3aed",
    names:[
      "GO","Lobby Lane","Community Chest","Pixel Alley","Server Tax","Express Line East",
      "Card Table Row","Chance","Uno Flip Ave","Dice Tower Way","Jail / Visiting",
      "Treehouse Terrace","Power Grid Co.","Surf Pier Walk","Trap Lane","Express Line South",
      "Mafia Square","Community Chest","Codenames Ct","Dixit Dreams","Free Parking",
      "Casino Strip","Chance","Flip 7 Plaza","Blackjack Blvd","Express Line West",
      "Sketch Studio","Riddle Road","Cloud Network","Trophy Avenue","Go To Jail",
      "Emerald Lounge","Sapphire Suite","Community Chest","Diamond Deck","Express Line North",
      "Chance","Founder's Crest","Luxury Tax","Chif Palace"
    ]
  }
};
window.MN_REGISTER_THEME=function(id,obj){if(id&&obj){MN_THEMES[id]={...MN_THEMES.london,...obj,id};mnBoardCache=null;}};
window.MN_REGISTER_TOKENS=function(arr){if(Array.isArray(arr)&&arr.length){MN_TOKENS.length=0;arr.forEach(t=>MN_TOKENS.push(t));}};

// Exact Official 40-Tile Board Economics
const MN_TILES=[
  {i:0,t:"go"},
  {i:1,t:"prop",g:"brown",p:60,r:[2,10,30,90,160,250]},
  {i:2,t:"chest"},
  {i:3,t:"prop",g:"brown",p:60,r:[4,20,60,180,320,450]},
  {i:4,t:"tax",amt:200},
  {i:5,t:"station",p:200},
  {i:6,t:"prop",g:"lblue",p:100,r:[6,30,90,270,400,550]},
  {i:7,t:"chance"},
  {i:8,t:"prop",g:"lblue",p:100,r:[6,30,90,270,400,550]},
  {i:9,t:"prop",g:"lblue",p:120,r:[8,40,100,300,450,600]},
  {i:10,t:"jail"},
  {i:11,t:"prop",g:"pink",p:140,r:[10,50,150,450,625,750]},
  {i:12,t:"util",p:150,u:"elec"},
  {i:13,t:"prop",g:"pink",p:140,r:[10,50,150,450,625,750]},
  {i:14,t:"prop",g:"pink",p:160,r:[12,60,180,500,700,900]},
  {i:15,t:"station",p:200},
  {i:16,t:"prop",g:"orange",p:180,r:[14,70,200,550,750,950]},
  {i:17,t:"chest"},
  {i:18,t:"prop",g:"orange",p:180,r:[14,70,200,550,750,950]},
  {i:19,t:"prop",g:"orange",p:200,r:[16,80,220,600,800,1000]},
  {i:20,t:"parking"},
  {i:21,t:"prop",g:"red",p:220,r:[18,90,250,700,875,1050]},
  {i:22,t:"chance"},
  {i:23,t:"prop",g:"red",p:220,r:[18,90,250,700,875,1050]},
  {i:24,t:"prop",g:"red",p:240,r:[20,100,300,750,925,1100]},
  {i:25,t:"station",p:200},
  {i:26,t:"prop",g:"yellow",p:260,r:[22,110,330,800,975,1150]},
  {i:27,t:"prop",g:"yellow",p:260,r:[22,110,330,800,975,1150]},
  {i:28,t:"util",p:150,u:"water"},
  {i:29,t:"prop",g:"yellow",p:280,r:[24,120,360,850,1025,1200]},
  {i:30,t:"gotojail"},
  {i:31,t:"prop",g:"green",p:300,r:[26,130,390,900,1100,1275]},
  {i:32,t:"prop",g:"green",p:300,r:[26,130,390,900,1100,1275]},
  {i:33,t:"chest"},
  {i:34,t:"prop",g:"green",p:320,r:[28,150,450,1000,1200,1400]},
  {i:35,t:"station",p:200},
  {i:36,t:"chance"},
  {i:37,t:"prop",g:"dblue",p:350,r:[35,175,500,1100,1300,1500]},
  {i:38,t:"tax",amt:100},
  {i:39,t:"prop",g:"dblue",p:400,r:[50,200,600,1400,1700,2000]}
];

const MN_CHANCE_CARDS=[
  {id:"ch0",txt:"Advance to GO. Collect {S}200!",act:"move",to:0},
  {id:"ch1",txt:"Advance to Trafalgar Square. Pass GO to collect {S}200.",act:"move",to:24},
  {id:"ch2",txt:"Advance to Pall Mall. Pass GO to collect {S}200.",act:"move",to:11},
  {id:"ch3",txt:"Advance to Mayfair!",act:"move",to:39},
  {id:"ch4",txt:"Take a trip to King's Cross Station. Pass GO for {S}200.",act:"move",to:5},
  {id:"ch5",txt:"Bank pays you dividend of {S}50.",act:"cash",amt:50},
  {id:"ch6",txt:"Your building loan matures. Receive {S}150!",act:"cash",amt:150},
  {id:"ch7",txt:"You won a crossword competition! Collect {S}100.",act:"cash",amt:100},
  {id:"ch8",txt:"Speeding fine: pay {S}15.",act:"cash",amt:-15},
  {id:"ch9",txt:"Pay school fees of {S}150.",act:"cash",amt:-150},
  {id:"ch10",txt:"Drunk in charge fine: pay {S}20.",act:"cash",amt:-20},
  {id:"ch11",txt:"Go back 3 spaces!",act:"back",steps:3},
  {id:"ch12",txt:"GO TO JAIL. Move directly to Jail — do not pass GO.",act:"jail"},
  {id:"ch13",txt:"Get Out of Jail Free! Keep this card until needed.",act:"goojf"},
  {id:"ch14",txt:"Elected Chairman of the Board! Pay each player {S}50.",act:"pay_all",amt:50},
  {id:"ch15",txt:"Advance to the nearest Station!",act:"nearest_station"}
];

const MN_CHEST_CARDS=[
  {id:"cc0",txt:"Advance to GO. Collect {S}200!",act:"move",to:0},
  {id:"cc1",txt:"Bank error in your favour! Collect {S}200.",act:"cash",amt:200},
  {id:"cc2",txt:"Doctor's fee: pay {S}50.",act:"cash",amt:-50},
  {id:"cc3",txt:"From sale of stock you get {S}50.",act:"cash",amt:50},
  {id:"cc4",txt:"Get Out of Jail Free! Keep this card until needed.",act:"goojf"},
  {id:"cc5",txt:"GO TO JAIL. Move directly to Jail — do not pass GO.",act:"jail"},
  {id:"cc6",txt:"Holiday fund matures. Receive {S}100!",act:"cash",amt:100},
  {id:"cc7",txt:"Income tax refund: collect {S}20.",act:"cash",amt:20},
  {id:"cc8",txt:"It's your birthday! Collect {S}10 from every player.",act:"collect_all",amt:10},
  {id:"cc9",txt:"Life insurance matures: collect {S}100.",act:"cash",amt:100},
  {id:"cc10",txt:"Hospital fees: pay {S}100.",act:"cash",amt:-100},
  {id:"cc11",txt:"Receive consultancy fee of {S}25.",act:"cash",amt:25},
  {id:"cc12",txt:"You won 2nd prize in a beauty contest! Collect {S}10.",act:"cash",amt:10},
  {id:"cc13",txt:"You inherit {S}100!",act:"cash",amt:100},
  {id:"cc14",txt:"Pay insurance premium of {S}50.",act:"cash",amt:-50},
  {id:"cc15",txt:"Go back to Old Kent Road.",act:"move_no_go",to:1}
];

// Runtime State
let mnScreen="",mnRoom="",mnHost=false,mnMeta={},mnPlayers={},mnUn=[];
let mnState=null,mnMountedShell="";
let mnBusy=false,mnErr="",mnJoinCode="",mnRulesOpen=false,mnDeedsOpen=false,mnTradeOpen=false,mnWealthOpen=false,mnInspectTile=-1,mnLastTimeoutKey="";
let mnTradeDraft={to:"",offerProps:[],offerCash:0,offerGoojf:0,reqProps:[],reqCash:0,reqGoojf:0};
let mnCamFull=false; // Phone controller toggle: false = Cinematic Street Zoom, true = Full Board Peek
let mnRaf=0,mnLastTs=0,mnAiTimer=null;
let mnBoardCache=null,mnBoardCacheTheme="";

// --- PART 3: CUSTOM TABLETOP WEB AUDIO FOLEY ENGINE ---
const MN_SFX=(()=>{
  let ac=null,master=null;
  function ctx(){
    ac=CHIF.audio.getContext(4000);
    if(!ac)return null;
    if(!master)master=CHIF.audio.createBus(0.22,"sfx");
    return ac;
  }
  function muted(){return Boolean(window.CHIF_SFX&&window.CHIF_SFX.isMuted&&window.CHIF_SFX.isMuted())||document.hidden;}
  function tone(f1,f2,dur,type="triangle",vol=0.2,delay=0){
    const c=ctx();if(!c)return;
    const now=c.currentTime+delay,o=c.createOscillator(),g=c.createGain();
    o.type=type;o.frequency.setValueAtTime(f1,now);
    if(f2&&f2!==f1)o.frequency.exponentialRampToValueAtTime(Math.max(25,f2),now+dur);
    g.gain.setValueAtTime(0.0001,now);
    g.gain.linearRampToValueAtTime(vol,now+0.008);
    g.gain.exponentialRampToValueAtTime(0.0001,now+dur);
    o.connect(g);g.connect(master);o.start(now);o.stop(now+dur+0.02);
  }
  function noise(dur,vol=0.14,delay=0,hp=1200){
    const c=ctx();if(!c)return;
    const len=Math.max(1,Math.floor(c.sampleRate*dur));
    const buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);
    for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(len*0.45));
    const src=c.createBufferSource();src.buffer=buf;
    const flt=c.createBiquadFilter();flt.type="highpass";flt.frequency.value=hp;
    const g=c.createGain();g.gain.value=vol;
    src.connect(flt);flt.connect(g);g.connect(master);
    src.start(c.currentTime+delay);
  }
  function play(k){
    if(muted())return;
    if(k==="dice"){
      [0,0.065,0.13,0.20,0.28].forEach((dl,i)=>{tone(320+i*48,140,0.045,"triangle",0.18-i*0.02,dl);noise(0.035,0.09,dl,1600);});
    }else if(k==="hop"){
      tone(520,260,0.045,"triangle",0.17);tone(980,620,0.03,"sine",0.07,0.005);
    }else if(k==="cash"){
      noise(0.08,0.11,0,2400);tone(880,1318.5,0.11,"sine",0.18,0.03);tone(1318.5,1760,0.16,"triangle",0.16,0.09);
    }else if(k==="card"){
      noise(0.11,0.13,0,1800);tone(360,720,0.11,"sine",0.12,0.02);
    }else if(k==="gavel"){
      tone(165,68,0.14,"triangle",0.28,0);tone(155,62,0.18,"triangle",0.32,0.16);noise(0.05,0.14,0.16,800);
    }else if(k==="house"){
      tone(220,92,0.11,"triangle",0.26);noise(0.04,0.1,0,900);
    }else if(k==="jail"){
      tone(440,180,0.26,"sawtooth",0.16,0);tone(295,120,0.32,"square",0.14,0.06);
    }else if(k==="jackpot"){
      [523.25,659.25,783.99,1046.5,1318.5].forEach((f,i)=>tone(f,f*1.01,0.22,"triangle",0.2,i*0.065));
    }
  }
  CHIF.audio.registerPack("mn",play);
  return {play};
})();

const MN_SPEED_FACES=["1","2","3","🚌","🎩","🎩"];

let mnSetup={theme:"london",aiCount:3,myToken:"hat",startCash:1500,freeParkingPot:true,doubleGo:true,quickStart:false,speedDie:false,turnSec:0};

// Smooth Visual Camera + Token Hop Animation State (Client-Side 60fps!)
let mnVis={
  lastMoveSeq:0,
  animating:false,
  animPid:"",
  path:[], // array of tile indices to hop through
  stepIdx:0,
  hopT:0,
  diceRollT:0,
  curPos:{}, // pid -> fractional tile index or {x,y,z}
  camX:600,camY:600,camAng:0,camZoom:2.65,
  lastFxSeq:0,flyBills:[],houseDrops:[],floats:[]
};

function mnR(sub){return ref(db,"rooms/"+mnRoom+"/"+sub)}
function mnShuf(arr){return CHIF.utils.shuffle(arr);}
function mnTheme(st){return MN_THEMES[st?.theme||mnSetup.theme||"london"]||MN_THEMES.london}
function mnSym(st){return mnTheme(st).sym||"£"}
function mnTileName(st,idx){return mnTheme(st).names?.[idx]||MN_THEMES.london.names[idx]||("Tile "+idx)}
function mnTok(id){return MN_TOKENS.find(t=>t.id===id)||MN_TOKENS[0]}
function mnIsMeTv(){return Boolean(mnRoom&&mnMeta?.tvUid&&mnMeta.tvUid===H.uid)}
function mnIsTvActive(){return Boolean(mnRoom&&mnMeta?.tvUid&&mnPlayers[mnMeta.tvUid])}
function mnOnActiveIds(){
  const tv=String(mnMeta?.tvUid||"");
  return Object.keys(mnPlayers||{}).filter(id=>id!==tv&&mnPlayers[id]&&!mnPlayers[id].spectator);
}
function mnMyId(){return mnRoom?H.uid:"me"}

function mnBreakdownCash(amount,allSlots=false){
  let rem=Math.max(0,Math.floor(+amount||0));
  const counts={500:0,100:0,50:0,20:0,10:0,5:0,1:0};
  if(rem>=350){
    const seed=[[100,2],[50,1],[20,3],[10,2],[5,1],[1,5]];
    for(const [v,n] of seed){if(rem>=v*n){counts[v]+=n;rem-=v*n;}}
  }else if(rem>=95){
    const seed=[[20,2],[10,2],[5,1],[1,5]];
    for(const [v,n] of seed){if(rem>=v*n){counts[v]+=n;rem-=v*n;}}
  }
  for(const b of MN_BILL_DEFS){
    const c=Math.floor(rem/b.v);
    if(c>0){counts[b.v]+=c;rem-=c*b.v;}
  }
  return MN_BILL_DEFS
    .map(b=>({...b,cnt:counts[b.v]||0}))
    .filter(b=>allSlots||b.cnt>0);
}

function mnStopLoop(){CHIF.fx.stopLoop("mn");mnRaf=0;}
function mnStopAi(){if(mnAiTimer){clearTimeout(mnAiTimer);mnAiTimer=null}}
function mnStopOnline(){
  mnUn.forEach(u=>{try{u()}catch(_){}});mnUn=[];
  mnRoom="";mnHost=false;mnMeta={};mnPlayers={};
}
function mnSetLiveClasses(on){
  document.documentElement.classList.toggle("mn-live-html",Boolean(on));
  document.body.classList.toggle("mn-live",Boolean(on));
}
function mnStopAll(){
  mnStopLoop();mnStopAi();mnStopOnline();
  mnScreen="";mnState=null;mnMountedShell="";mnErr="";mnRulesOpen=false;mnDeedsOpen=false;mnTradeOpen=false;mnWealthOpen=false;mnInspectTile=-1;mnLastTimeoutKey="";mnCamFull=false;
  mnVis.animating=false;mnVis.lastMoveSeq=0;mnVis.lastFxSeq=0;mnVis.diceRollT=0;mnVis.curPos={};mnVis.flyBills=[];mnVis.houseDrops=[];mnVis.floats=[];
  document.body.classList.remove("tv-screen-on");
  mnSetLiveClasses(false);
  chifApplyGameModeClasses(false,false);
}
function mnReturnHub(){
  mnStopAll();CHIF.nav.goHome();
}
function mnOpenGame(){
  mnStopAll();
  mnScreen="hub";
  mnRender();
}

// ------------------------------------------------------------------
// Board Geometry (1000x1000 Logical Board Coordinates)
// Corners = 132x132, Streets = 81.77 x 132 (9 streets = 736, + 2*132 = 1000)
// ------------------------------------------------------------------
const MN_B=1000,MN_C=132,MN_S=(MN_B-2*MN_C)/9; // 81.777...

function mnTileRect(idx){
  const i=((idx%40)+40)%40;
  if(i===0)return {x:MN_B-MN_C,y:MN_B-MN_C,w:MN_C,h:MN_C,side:0,cx:MN_B-MN_C*0.5,cy:MN_B-MN_C*0.5,ang:0};
  if(i<10){const k=i-1;const x=MN_B-MN_C-(k+1)*MN_S;return {x,y:MN_B-MN_C,w:MN_S,h:MN_C,side:0,cx:x+MN_S*0.5,cy:MN_B-MN_C*0.5,ang:0};}
  if(i===10)return {x:0,y:MN_B-MN_C,w:MN_C,h:MN_C,side:1,cx:MN_C*0.5,cy:MN_B-MN_C*0.5,ang:-Math.PI*0.5};
  if(i<20){const k=i-11;const y=MN_B-MN_C-(k+1)*MN_S;return {x:0,y,w:MN_C,h:MN_S,side:1,cx:MN_C*0.5,cy:y+MN_S*0.5,ang:-Math.PI*0.5};}
  if(i===20)return {x:0,y:0,w:MN_C,h:MN_C,side:2,cx:MN_C*0.5,cy:MN_C*0.5,ang:-Math.PI};
  if(i<30){const k=i-21;const x=MN_C+k*MN_S;return {x,y:0,w:MN_S,h:MN_C,side:2,cx:x+MN_S*0.5,cy:MN_C*0.5,ang:-Math.PI};}
  if(i===30)return {x:MN_B-MN_C,y:0,w:MN_C,h:MN_C,side:3,cx:MN_B-MN_C*0.5,cy:MN_C*0.5,ang:-Math.PI*1.5};
  const k=i-31;const y=MN_C+k*MN_S;
  return {x:MN_B-MN_C,y,w:MN_C,h:MN_S,side:3,cx:MN_B-MN_C*0.5,cy:y+MN_S*0.5,ang:-Math.PI*1.5};
}

// Smooth shortest-angle interpolation
function mnLerpAng(a,b,t){
  let d=((b-a+Math.PI*3)%(Math.PI*2))-Math.PI;
  return a+d*t;
}

// ------------------------------------------------------------------
// Core Monopoly Rules Engine (Authoritative Turn-Based State)
// ------------------------------------------------------------------
function mnCreateMatch(players,opts){
  const order=players.map(p=>p.id);
  const pMap={};
  const startCash=+opts.startCash||1500;
  players.forEach((p,i)=>{
    pMap[p.id]={
      id:p.id,name:p.name||("Player "+(i+1)),ai:Boolean(p.ai),
      token:p.token||MN_TOKENS[i%MN_TOKENS.length].id,
      cash:startCash,pos:0,inJail:false,jailTurns:0,goojf:0,bankrupt:false
    };
  });
  return {
    game:"monopoly",
    theme:MN_THEMES[opts.theme]?opts.theme:"london",
    phase:"playing", // playing | ended
    order,
    players:pMap,
    turnIdx:0,
    turnStep:"roll", // roll | buy | card | done
    rules:{
      freeParkingPot:opts.freeParkingPot!==false,
      doubleGo:opts.doubleGo!==false,
      quickStart:Boolean(opts.quickStart),
      speedDie:Boolean(opts.speedDie),
      turnSec:+opts.turnSec||0
    },
    turnDeadline:(+opts.turnSec>0)?(Date.now()+(+opts.turnSec)*1000):0,
    stats:{turns:1,maxRent:0,maxRentBy:"",rentCollected:{},housesBuilt:{}},
    freeParkingCash:opts.freeParkingPot!==false?200:0,
    dice:[3,4],
    speedDieVal:"",
    doublesCount:0,
    canRollAgain:false,
    owners:{},
    houses:{},
    mortgaged:{},
    bankHouses:32,
    bankHotels:12,
    chanceDeck:mnShuf(MN_CHANCE_CARDS.map(c=>c.id)),
    chestDeck:mnShuf(MN_CHEST_CARDS.map(c=>c.id)),
    activeCard:null,
    auction:null,
    trade:null,
    debt:null,
    aiTradeCd:{},
    fxSeq:1,
    lastFx:null,
    moveSeq:1,
    lastMove:null,
    lastEvent:"🎩 Match started! Roll the ivory dice to begin!",
    winnerId:"",
    matchId:Date.now()
  };
}


function mnApplyQuickStartIfEnabled(st){
  if(!st||!st.rules?.quickStart)return st;
  const pool=mnShuf(MN_TILES.filter(t=>t.t==="prop"||t.t==="station"||t.t==="util").map(t=>t.i));
  st.order.forEach(pid=>{
    for(let k=0;k<3&&pool.length;k++){
      const ti=pool.pop();
      st.owners[ti]=pid;
    }
    if(st.players[pid])st.players[pid].cash=Math.max(500,st.players[pid].cash-300);
  });
  st.lastEvent="⚡ QUICK-START! Everyone dealt 3 starter deeds — start trading & building!";
  return st;
}
function mnEmitFx(st,fx){
  st.fxSeq=(st.fxSeq||0)+1;
  st.lastFx={...fx,seq:st.fxSeq};
}


// --- PART 4: LIVE NET-WORTH ENGINE, TURN TIMER & TYCOON AWARDS ---
function mnCalcNetWorth(st,pid){
  const p=st?.players?.[pid];
  if(!p||p.bankrupt)return {id:pid,total:0,cash:0,propVal:0,buildVal:0,deeds:0,houses:0,hotels:0};
  let propVal=0,buildVal=0,houses=0,hotels=0;
  const deeds=mnOwnedBy(st,pid);
  deeds.forEach(i=>{
    const tl=MN_TILES[i];if(!tl||!tl.p)return;
    propVal+=st.mortgaged?.[i]?Math.floor(tl.p/2):tl.p;
    const h=+(st.houses?.[i]||0);
    if(h>0&&tl.g){
      buildVal+=h*MN_GROUPS[tl.g].houseCost;
      if(h>=5)hotels++;else houses+=h;
    }
  });
  const cash=Math.max(0,+p.cash||0);
  return {id:pid,total:cash+propVal+buildVal,cash,propVal,buildVal,deeds:deeds.length,houses,hotels};
}

function mnNetWorthRows(st){
  return (st?.order||[]).map(pid=>({
    ...mnCalcNetWorth(st,pid),
    p:st.players?.[pid]
  })).sort((a,b)=>{
    if(Boolean(a.p?.bankrupt)!==Boolean(b.p?.bankrupt))return a.p?.bankrupt?1:-1;
    return b.total-a.total;
  });
}

function mnResetTurnTimer(st){
  const sec=+(st?.rules?.turnSec||0);
  st.turnDeadline=(sec>0&&st.phase==="playing")?(Date.now()+sec*1000):0;
}

function mnCurPid(st){return st?.order?.[st.turnIdx]||""}
function mnOwnedBy(st,pid){return Object.keys(st.owners||{}).map(Number).filter(i=>st.owners[i]===pid).sort((a,b)=>a-b)}

function mnHasFullSet(st,pid,group){
  const g=MN_GROUPS[group];if(!g)return false;
  const tiles=MN_TILES.filter(t=>t.g===group);
  return tiles.every(t=>st.owners[t.i]===pid&&!st.mortgaged?.[t.i]);
}

function mnCalcRent(st,tileIdx,diceSum){
  const tile=MN_TILES[tileIdx],owner=st.owners?.[tileIdx];
  if(!tile||!owner||st.mortgaged?.[tileIdx])return 0;
  if(tile.t==="prop"){
    const h=+(st.houses?.[tileIdx]||0);
    if(h>0)return tile.r[Math.min(5,h)];
    return tile.r[0]*(mnHasFullSet(st,owner,tile.g)?2:1);
  }
  if(tile.t==="station"){
    const cnt=[5,15,25,35].filter(i=>st.owners[i]===owner&&!st.mortgaged?.[i]).length;
    return 25*Math.pow(2,Math.max(0,cnt-1));
  }
  if(tile.t==="util"){
    const cnt=[12,28].filter(i=>st.owners[i]===owner&&!st.mortgaged?.[i]).length;
    return (cnt>=2?10:4)*Math.max(2,diceSum||7);
  }
  return 0;
}

function mnCheckWinner(st){
  const alive=st.order.filter(id=>st.players[id]&&!st.players[id].bankrupt);
  if(alive.length===1){
    st.phase="ended";st.winnerId=alive[0];
    st.lastEvent="👑 "+st.players[alive[0]].name+" wins CHIFOPOLY!";
    if(typeof bgRecordWin==="function"&&!st.players[alive[0]].ai){
      const photo=mnRoom?(mnPlayers[alive[0]]?.photo||""):(H.savedProfile?.photo||"");
      bgRecordWin(st.players[alive[0]].name,"monopoly",photo).catch(()=>{});
    }
    window.CHIF_SFX?.play("win");
  }
}


// --- PART 2: EVEN-BUILD HOUSES/HOTELS, MORTGAGES, AUCTIONS, TRADING & DEBT RECOVERY ---
function mnGroupTiles(group){return MN_TILES.filter(t=>t.g===group)}
function mnGroupHasHouses(st,group){return mnGroupTiles(group).some(t=>(+(st.houses?.[t.i]||0))>0)}

function mnCanBuildHouse(st,pid,tileIdx){
  const tile=MN_TILES[tileIdx],p=st?.players?.[pid];
  if(!tile||tile.t!=="prop"||!p||p.bankrupt)return {ok:false,why:"Not buildable"};
  if(!mnHasFullSet(st,pid,tile.g))return {ok:false,why:"Need full unmortgaged set"};
  const h=+(st.houses?.[tileIdx]||0);
  if(h>=5)return {ok:false,why:"Max Hotel built"};
  const grp=mnGroupTiles(tile.g);
  const minH=Math.min(...grp.map(t=>+(st.houses?.[t.i]||0)));
  if(h>minH)return {ok:false,why:"Must build evenly"};
  const cost=MN_GROUPS[tile.g].houseCost;
  if(p.cash<cost)return {ok:false,why:"Need "+mnSym(st)+cost};
  if(h===4&&(st.bankHotels??12)<1)return {ok:false,why:"No Hotels left in Bank"};
  if(h<4&&(st.bankHouses??32)<1)return {ok:false,why:"No Houses left in Bank"};
  return {ok:true,cost,isHotel:h===4};
}

function mnCanSellHouse(st,pid,tileIdx){
  const tile=MN_TILES[tileIdx],p=st?.players?.[pid];
  if(!tile||tile.t!=="prop"||!p||p.bankrupt||st.owners?.[tileIdx]!==pid)return {ok:false,why:"Not owned"};
  const h=+(st.houses?.[tileIdx]||0);
  if(h<=0)return {ok:false,why:"No houses"};
  const grp=mnGroupTiles(tile.g);
  const maxH=Math.max(...grp.map(t=>+(st.houses?.[t.i]||0)));
  if(h<maxH)return {ok:false,why:"Must sell evenly"};
  return {ok:true,refund:Math.floor(MN_GROUPS[tile.g].houseCost/2),wasHotel:h===5};
}

function mnCanMortgage(st,pid,tileIdx){
  const tile=MN_TILES[tileIdx],p=st?.players?.[pid];
  if(!tile||!tile.p||!p||p.bankrupt||st.owners?.[tileIdx]!==pid)return {ok:false,why:"Not owned"};
  if(st.mortgaged?.[tileIdx])return {ok:false,why:"Already mortgaged"};
  if(tile.t==="prop"&&mnGroupHasHouses(st,tile.g))return {ok:false,why:"Sell houses in set first"};
  return {ok:true,val:Math.floor(tile.p/2)};
}

function mnCanUnmortgage(st,pid,tileIdx){
  const tile=MN_TILES[tileIdx],p=st?.players?.[pid];
  if(!tile||!tile.p||!p||p.bankrupt||st.owners?.[tileIdx]!==pid)return {ok:false,why:"Not owned"};
  if(!st.mortgaged?.[tileIdx])return {ok:false,why:"Not mortgaged"};
  const cost=Math.ceil(tile.p*0.55);
  if(p.cash<cost)return {ok:false,why:"Need "+mnSym(st)+cost};
  return {ok:true,cost};
}

function mnTradeableProps(st,pid){
  return mnOwnedBy(st,pid).filter(i=>{
    const tile=MN_TILES[i];
    if(!tile)return false;
    if(tile.t==="prop"&&mnGroupHasHouses(st,tile.g))return false;
    return true;
  });
}

function mnLiquidatableValue(st,pid){
  let sum=0;
  mnOwnedBy(st,pid).forEach(i=>{
    const tile=MN_TILES[i];if(!tile||!tile.p)return;
    const h=+(st.houses?.[i]||0);
    if(h>0&&tile.g)sum+=h*Math.floor(MN_GROUPS[tile.g].houseCost/2);
    if(!st.mortgaged?.[i])sum+=Math.floor(tile.p/2);
  });
  return sum;
}

function mnExecuteBankruptcy(st,fromId,toId,reason){
  const pFrom=st.players[fromId];if(!pFrom||pFrom.bankrupt)return;
  const cred=(toId&&st.players[toId]&&!st.players[toId].bankrupt)?st.players[toId]:null;
  const remCash=Math.max(0,pFrom.cash||0);
  if(cred){
    cred.cash+=remCash;
    cred.goojf=(cred.goojf||0)+(pFrom.goojf||0);
  }
  pFrom.cash=0;pFrom.goojf=0;pFrom.bankrupt=true;pFrom.inJail=false;
  mnOwnedBy(st,fromId).forEach(i=>{
    const h=+(st.houses?.[i]||0);
    if(h>0){
      if(h===5)st.bankHotels=Math.min(12,(st.bankHotels??12)+1);
      else st.bankHouses=Math.min(32,(st.bankHouses??32)+h);
      delete st.houses[i];
    }
    if(cred){
      st.owners[i]=cred.id;
    }else{
      delete st.owners[i];
      delete st.mortgaged[i];
    }
  });
  st.debt=null;
  st.trade=null;
  st.lastEvent="💥 "+pFrom.name+" declared BANKRUPTCY ("+reason+")!"+(cred?(" Assets transferred to "+cred.name+"!"):" Properties returned to Bank!");
  mnCheckWinner(st);
  if(st.phase!=="ended"){
    st.doublesCount=0;st.canRollAgain=false;st.turnStep="roll";
    const n=st.order.length;
    for(let k=1;k<=n;k++){
      const nxt=(st.turnIdx+k)%n;
      if(!st.players[st.order[nxt]]?.bankrupt){st.turnIdx=nxt;break;}
    }
  }
}

function mnAiAutoLiquidate(st,pid,targetAmt){
  const p=st.players[pid];if(!p)return;
  let guard=0;
  while(p.cash<targetAmt&&guard++<40){
    // 1. Sell houses evenly first
    const sellable=mnOwnedBy(st,pid).find(i=>mnCanSellHouse(st,pid,i).ok);
    if(sellable!=null){
      const res=mnCanSellHouse(st,pid,sellable);
      const h=+(st.houses[sellable]||0);
      if(h===5){st.houses[sellable]=4;st.bankHotels=Math.min(12,(st.bankHotels??12)+1);st.bankHouses=Math.max(0,(st.bankHouses??32)-4);}
      else{st.houses[sellable]=h-1;if(st.houses[sellable]<=0)delete st.houses[sellable];st.bankHouses=Math.min(32,(st.bankHouses??32)+1);}
      p.cash+=res.refund;continue;
    }
    // 2. Mortgage properties
    const mort=mnOwnedBy(st,pid).find(i=>mnCanMortgage(st,pid,i).ok);
    if(mort!=null){
      const res=mnCanMortgage(st,pid,mort);
      st.mortgaged[mort]=true;p.cash+=res.val;continue;
    }
    break;
  }
}

function mnStartAuction(st,tileIdx){
  const activeOrder=st.order.filter(id=>st.players[id]&&!st.players[id].bankrupt);
  if(!activeOrder.length){st.turnStep="done";return;}
  st.auction={tileIdx,highBid:0,highBidder:"",passed:{},activeOrder,startedAt:Date.now()};
  st.turnStep="auction";
  st.lastEvent="🔨 LIVE AUCTION for "+mnTileName(st,tileIdx)+"! Place your bids!";
  window.CHIF_SFX?.play("start");
}

function mnTryResolveAuction(st){
  const auc=st.auction;if(!auc)return false;
  const alive=auc.activeOrder.filter(id=>st.players[id]&&!st.players[id].bankrupt&&!auc.passed?.[id]);
  const s=mnSym(st),tName=mnTileName(st,auc.tileIdx);
  if(alive.length===0){
    st.auction=null;st.turnStep="done";
    st.lastEvent="🔨 No bids — "+tName+" stays with the Bank.";
    return true;
  }
  if(alive.length===1&&auc.highBidder&&alive[0]===auc.highBidder){
    const w=st.players[auc.highBidder];
    if(w&&w.cash>=auc.highBid){
      w.cash-=auc.highBid;st.owners[auc.tileIdx]=w.id;
      st.lastEvent="🔨 SOLD! "+w.name+" won "+tName+" at auction for "+s+auc.highBid+"!";
      mnEmitFx(st,{kind:"gavel",from:w.id,to:"bank",amt:auc.highBid,tileIdx:auc.tileIdx,txt:"🔨 SOLD "+s+auc.highBid+"!"});
    }
    st.auction=null;st.turnStep="done";
    return true;
  }
  return false;
}

function mnTransferCash(st,fromId,toId,amt,reason){
  const s=mnSym(st),pFrom=st.players[fromId];
  if(!pFrom||pFrom.bankrupt||amt<=0)return;
  if(pFrom.cash>=amt){
    pFrom.cash-=amt;
    if(toId&&st.players[toId])st.players[toId].cash+=amt;
    else if(!toId&&st.rules?.freeParkingPot&&/tax|fine|fee|bail|penalty|premium/i.test(reason||"")){
      st.freeParkingCash=(st.freeParkingCash||0)+amt;
    }
    mnEmitFx(st,{kind:"cash",from:fromId,to:toId||"bank",amt,tileIdx:pFrom.pos,txt:"-"+s+amt});
    return;
  }
  if(pFrom.ai){
    mnAiAutoLiquidate(st,fromId,amt);
    if(pFrom.cash>=amt){
      pFrom.cash-=amt;
      if(toId&&st.players[toId])st.players[toId].cash+=amt;
      return;
    }
    mnExecuteBankruptcy(st,fromId,toId,reason);
    return;
  }
  // Human debtor: if they can potentially raise funds via Selling Houses / Mortgaging / Trading, enter Debt Rescue!
  if(mnLiquidatableValue(st,fromId)+pFrom.cash>=amt||mnOwnedBy(st,fromId).length>0){
    st.debt={pid:fromId,toId:toId||"",amt,reason,resumeStep:"done"};
    st.turnStep="debt";
    st.lastEvent="🚨 "+pFrom.name+" owes "+s+amt+" ("+reason+")! Mortgage, sell houses, or trade to survive!";
    window.CHIF_SFX?.play("wrong");
  }else{
    mnExecuteBankruptcy(st,fromId,toId,reason);
  }
}

function mnBuildHopPath(from,to){
  const path=[];
  let cur=from;
  for(let k=0;k<40;k++){
    cur=(cur+1)%40;
    path.push(cur);
    if(cur===to)break;
  }
  return path;
}

function mnSendToJail(st,pid,reason){
  const p=st.players[pid];if(!p)return;
  const oldPos=p.pos;
  p.pos=10;p.inJail=true;p.jailTurns=0;
  st.canRollAgain=false;st.doublesCount=0;
  st.moveSeq=(st.moveSeq||0)+1;
  st.lastMove={pid,from:oldPos,to:10,path:[10],dice:st.dice,seq:st.moveSeq,instant:true};
  st.turnStep="done";
  st.lastEvent="🚔 "+p.name+" sent to JAIL! ("+reason+")";
  mnEmitFx(st,{kind:"jail",from:pid,tileIdx:10,txt:"🚔 JAIL!"});
  MN_SFX.play("jail");
}

function mnResolveLanding(st,pid,diceSum){
  const p=st.players[pid],tile=MN_TILES[p.pos],s=mnSym(st),tName=mnTileName(st,p.pos);
  if(!p||p.bankrupt)return;
  if(tile.t==="go"){
    if(st.rules?.doubleGo){
      p.cash+=200;
      mnEmitFx(st,{kind:"jackpot",from:"bank",to:pid,amt:200,tileIdx:0,txt:"🏁 EXACT GO +"+s+"400!"});
      st.lastEvent="🏁 EXACT GO! "+p.name+" collected DOUBLE "+s+"400!";
    }else{
      st.lastEvent="🏁 "+p.name+" landed right on GO!";
    }
    st.turnStep="done";
  }else if(tile.t==="jail"){
    st.lastEvent="👀 "+p.name+" is Just Visiting Jail.";
    st.turnStep="done";
  }else if(tile.t==="parking"){
    const pot=st.rules?.freeParkingPot?(st.freeParkingCash||0):0;
    if(pot>0){
      p.cash+=pot;st.freeParkingCash=0;
      mnEmitFx(st,{kind:"jackpot",from:"bank",to:pid,amt:pot,tileIdx:20,txt:"🚗 JACKPOT +"+s+pot+"!"});
      st.lastEvent="🚗 FREE PARKING JACKPOT! "+p.name+" scooped "+s+pot+"!";
    }else{
      st.lastEvent="🚗 "+p.name+" relaxed at Free Parking.";
    }
    st.turnStep="done";
  }else if(tile.t==="gotojail"){
    mnSendToJail(st,pid,"Landed on Go To Jail");
  }else if(tile.t==="tax"){
    mnTransferCash(st,pid,"",tile.amt,tName);
    if(!p.bankrupt&&!st.debt){st.lastEvent="💸 "+p.name+" paid "+s+tile.amt+" for "+tName+".";st.turnStep="done";}
  }else if(tile.t==="chance"||tile.t==="chest"){
    const isCh=(tile.t==="chance");
    const deckKey=isCh?"chanceDeck":"chestDeck";
    const src=isCh?MN_CHANCE_CARDS:MN_CHEST_CARDS;
    if(!Array.isArray(st[deckKey])||!st[deckKey].length)st[deckKey]=mnShuf(src.map(c=>c.id));
    const cid=st[deckKey].shift();
    st[deckKey].push(cid);
    const card=src.find(c=>c.id===cid)||src[0];
    st.activeCard={deck:tile.t,id:card.id,txt:card.txt.replace(/\{S\}/g,s),pid};
    st.turnStep="card";
    st.lastEvent=(isCh?"❓ ":"💰 ")+p.name+" drew "+(isCh?"Chance":"Community Chest")+"!";
    mnEmitFx(st,{kind:"card",from:pid,tileIdx:p.pos});
  }else if(tile.t==="prop"||tile.t==="station"||tile.t==="util"){
    const owner=st.owners?.[tile.i];
    if(!owner){
      st.turnStep="buy";
      st.lastEvent="🏠 "+p.name+" landed on "+tName+" ("+s+tile.p+").";
    }else if(owner===pid){
      st.turnStep="done";
      st.lastEvent="🏡 "+p.name+" visited their own "+tName+".";
    }else{
      const rent=mnCalcRent(st,tile.i,diceSum);
      const oName=st.players[owner]?.name||"Owner";
      if(rent>0){
        if(!st.stats)st.stats={turns:1,maxRent:0,maxRentBy:"",rentCollected:{},housesBuilt:{}};
        if(!st.stats.rentCollected)st.stats.rentCollected={};
        st.stats.rentCollected[owner]=(st.stats.rentCollected[owner]||0)+rent;
        if(rent>(st.stats.maxRent||0)){st.stats.maxRent=rent;st.stats.maxRentBy=oName;}
        mnTransferCash(st,pid,owner,rent,"Rent at "+tName);
        if(!p.bankrupt&&!st.debt){st.lastEvent="💷 "+p.name+" paid "+s+rent+" rent to "+oName+" at "+tName+"!";st.turnStep="done";}
      }else{
        st.lastEvent="🏦 "+tName+" is mortgaged — no rent!";
        st.turnStep="done";
      }
    }
  }
}

function mnApplyAction(st,act){
  if(!st||st.phase==="ended")return false;
  const pid=mnCurPid(st),p=st.players[pid],s=mnSym(st);
  const actor=st.players?.[act.byUid];
  if(!actor||actor.bankrupt)return false;

  // --- MULTI-PLAYER AUCTION ACTIONS (Any non-bankrupt bidder!) ---
  if(st.turnStep==="auction"&&st.auction){
    const auc=st.auction;
    if(!auc.passed)auc.passed={};
    if(act.type==="auc-bid"){
      if(auc.passed[actor.id])return false;
      const inc=Math.max(10,+act.inc||10);
      const nextBid=auc.highBidder?(auc.highBid+inc):Math.max(10,inc);
      if(actor.cash<nextBid)return false;
      auc.highBid=nextBid;auc.highBidder=actor.id;
      st.lastEvent="🔨 "+actor.name+" bids "+s+nextBid+" for "+mnTileName(st,auc.tileIdx)+"!";
      window.CHIF_SFX?.play("tap");
      mnTryResolveAuction(st);
      return true;
    }
    if(act.type==="auc-pass"){
      if(auc.passed[actor.id])return false;
      auc.passed[actor.id]=true;
      st.lastEvent="✋ "+actor.name+" dropped out of the auction.";
      mnTryResolveAuction(st);
      return true;
    }
    if(act.type==="auc-hammer"&&auc.highBidder){
      auc.activeOrder.forEach(id=>{if(id!==auc.highBidder)auc.passed[id]=true;});
      mnTryResolveAuction(st);
      return true;
    }
    return false;
  }

  // --- MULTI-PLAYER TRADE ACTIONS (Target accepts/declines; Proposer cancels!) ---
  if(st.trade){
    const tr=st.trade;
    if(act.type==="trade-cancel"&&actor.id===tr.from){
      st.trade=null;st.lastEvent="🤝 "+actor.name+" cancelled the trade offer.";return true;
    }
    if(act.type==="trade-decline"&&actor.id===tr.to){
      st.trade=null;st.lastEvent="❌ "+actor.name+" declined "+st.players[tr.from]?.name+"’s trade offer.";
      window.CHIF_SFX?.play("wrong");return true;
    }
    if(act.type==="trade-accept"&&actor.id===tr.to){
      const pFrom=st.players[tr.from],pTo=st.players[tr.to];
      if(!pFrom||!pTo||pFrom.bankrupt||pTo.bankrupt){st.trade=null;return true;}
      const oc=+tr.offerCash||0,rc=+tr.reqCash||0,og=+tr.offerGoojf||0,rg=+tr.reqGoojf||0;
      const op=Array.isArray(tr.offerProps)?tr.offerProps:[],rp=Array.isArray(tr.reqProps)?tr.reqProps:[];
      if(pFrom.cash<oc||pTo.cash<rc||(pFrom.goojf||0)<og||(pTo.goojf||0)<rg)return false;
      if(!op.every(i=>st.owners?.[i]===tr.from)||!rp.every(i=>st.owners?.[i]===tr.to))return false;
      pFrom.cash=pFrom.cash-oc+rc;pTo.cash=pTo.cash-rc+oc;
      pFrom.goojf=(pFrom.goojf||0)-og+rg;pTo.goojf=(pTo.goojf||0)-rg+og;
      op.forEach(i=>{st.owners[i]=tr.to;});
      rp.forEach(i=>{st.owners[i]=tr.from;});
      st.trade=null;
      st.lastEvent="🤝 DEAL CLOSED! "+pFrom.name+" & "+pTo.name+" completed a trade!";
      window.CHIF_SFX?.play("fanfare");
      return true;
    }
  }

  // --- DEBT RECOVERY ACTIONS (Allow debtor to build/sell/mortgage/trade/pay/bankrupt!) ---
  const isDebtor=(st.turnStep==="debt"&&st.debt&&actor.id===st.debt.pid);
  if(isDebtor){
    if(act.type==="debt-pay"){
      if(actor.cash<st.debt.amt)return false;
      const d=st.debt;
      actor.cash-=d.amt;
      if(d.toId&&st.players[d.toId])st.players[d.toId].cash+=d.amt;
      st.debt=null;st.turnStep=d.resumeStep||"done";
      st.lastEvent="✅ "+actor.name+" raised cash and paid "+s+d.amt+" ("+d.reason+")!";
      window.CHIF_SFX?.play("coin");
      return true;
    }
    if(act.type==="debt-bankrupt"){
      mnExecuteBankruptcy(st,st.debt.pid,st.debt.toId,st.debt.reason);
      return true;
    }
  }

  // --- PROPERTY MANAGEMENT & TRADE PROPOSAL (Allowed on your turn OR while in Debt Rescue!) ---
  const canManage=((actor.id===pid&&(st.turnStep==="roll"||st.turnStep==="done"))||isDebtor)&&!st.trade;
  if(canManage){
    if(act.type==="build-house"){
      const ti=+act.tileIdx,chk=mnCanBuildHouse(st,actor.id,ti);
      if(!chk.ok)return false;
      actor.cash-=chk.cost;
      const cur=+(st.houses?.[ti]||0);
      st.houses[ti]=cur+1;
      if(chk.isHotel){st.bankHotels=Math.max(0,(st.bankHotels??12)-1);st.bankHouses=Math.min(32,(st.bankHouses??32)+4);}
      else{st.bankHouses=Math.max(0,(st.bankHouses??32)-1);}
      if(!st.stats)st.stats={turns:1,maxRent:0,maxRentBy:"",rentCollected:{},housesBuilt:{}};if(!st.stats.housesBuilt)st.stats.housesBuilt={};st.stats.housesBuilt[actor.id]=(st.stats.housesBuilt[actor.id]||0)+1;
      st.lastEvent=(chk.isHotel?"🏨 ":"🏠 ")+actor.name+" built a "+(chk.isHotel?"Hotel":"House")+" on "+mnTileName(st,ti)+"!";
      mnEmitFx(st,{kind:"house",from:actor.id,to:"bank",amt:chk.cost,tileIdx:ti,txt:chk.isHotel?"🏨 HOTEL!":"🏠 +HOUSE"});
      return true;
    }
    if(act.type==="sell-house"){
      const ti=+act.tileIdx,chk=mnCanSellHouse(st,actor.id,ti);
      if(!chk.ok)return false;
      const cur=+(st.houses?.[ti]||0);
      if(cur===5){st.houses[ti]=4;st.bankHotels=Math.min(12,(st.bankHotels??12)+1);st.bankHouses=Math.max(0,(st.bankHouses??32)-4);}
      else{st.houses[ti]=cur-1;if(st.houses[ti]<=0)delete st.houses[ti];st.bankHouses=Math.min(32,(st.bankHouses??32)+1);}
      actor.cash+=chk.refund;
      st.lastEvent="💰 "+actor.name+" sold a "+(chk.wasHotel?"Hotel":"House")+" on "+mnTileName(st,ti)+" (+"+s+chk.refund+").";
      window.CHIF_SFX?.play("coin");
      return true;
    }
    if(act.type==="mortgage"){
      const ti=+act.tileIdx,chk=mnCanMortgage(st,actor.id,ti);
      if(!chk.ok)return false;
      st.mortgaged[ti]=true;actor.cash+=chk.val;
      st.lastEvent="🏦 "+actor.name+" mortgaged "+mnTileName(st,ti)+" for +"+s+chk.val+".";
      window.CHIF_SFX?.play("coin");
      return true;
    }
    if(act.type==="unmortgage"){
      const ti=+act.tileIdx,chk=mnCanUnmortgage(st,actor.id,ti);
      if(!chk.ok)return false;
      delete st.mortgaged[ti];actor.cash-=chk.cost;
      st.lastEvent="🔓 "+actor.name+" unmortgaged "+mnTileName(st,ti)+" for "+s+chk.cost+".";
      window.CHIF_SFX?.play("coin");
      return true;
    }
    if(act.type==="trade-propose"&&act.trade){
      const d=act.trade,tgt=st.players?.[d.to];
      if(!tgt||tgt.bankrupt||tgt.id===actor.id)return false;
      const op=(d.offerProps||[]).map(Number).filter(i=>st.owners?.[i]===actor.id);
      const rp=(d.reqProps||[]).map(Number).filter(i=>st.owners?.[i]===tgt.id);
      const oc=Math.max(0,Math.min(actor.cash,Math.floor(+d.offerCash||0)));
      const rc=Math.max(0,Math.min(tgt.cash,Math.floor(+d.reqCash||0)));
      const og=Math.max(0,Math.min(actor.goojf||0,Math.floor(+d.offerGoojf||0)));
      const rg=Math.max(0,Math.min(tgt.goojf||0,Math.floor(+d.reqGoojf||0)));
      if(!op.length&&!rp.length&&oc===0&&rc===0&&og===0&&rg===0)return false;
      st.trade={from:actor.id,to:tgt.id,offerProps:op,offerCash:oc,offerGoojf:og,reqProps:rp,reqCash:rc,reqGoojf:rg};
      st.lastEvent="🤝 "+actor.name+" proposed a deal to "+tgt.name+"!";
      window.CHIF_SFX?.play("tap");
      return true;
    }
  }

  if(!p||act.byUid!==pid)return false;

  if(act.type==="jail-pay"&&st.turnStep==="roll"&&p.inJail){
    if(p.cash<50)return false;
    p.cash-=50;p.inJail=false;p.jailTurns=0;
    st.lastEvent="🔓 "+p.name+" paid "+s+"50 bail — now roll to move!";
    window.CHIF_SFX?.play("coin");
    return true;
  }
  if(act.type==="jail-card"&&st.turnStep==="roll"&&p.inJail&&p.goojf>0){
    p.goojf--;p.inJail=false;p.jailTurns=0;
    st.lastEvent="🎟️ "+p.name+" used Get Out of Jail Free — now roll!";
    window.CHIF_SFX?.play("coin");
    return true;
  }
  if(act.type==="roll"&&st.turnStep==="roll"){
    const d1=1+((Math.random()*6)|0),d2=1+((Math.random()*6)|0),isDbl=(d1===d2);
    let sum=d1+d2,spFace="";
    if(st.rules?.speedDie&&!p.inJail){
      spFace=MN_SPEED_FACES[(Math.random()*6)|0];
      if(spFace==="1"||spFace==="2"||spFace==="3")sum+=(+spFace);
      else if(spFace==="🚌")sum+=2;
    }
    st.dice=[d1,d2];st.speedDieVal=spFace;
    if(p.inJail){
      if(isDbl){
        p.inJail=false;p.jailTurns=0;st.canRollAgain=false;
        const from=p.pos,to=(from+sum)%40;
        p.pos=to;
        st.moveSeq=(st.moveSeq||0)+1;
        st.lastMove={pid,from,to,path:mnBuildHopPath(from,to),dice:[d1,d2],seq:st.moveSeq};
        mnResolveLanding(st,pid,sum);
        st.lastEvent="🎲 Doubles ("+d1+"+"+d2+")! "+p.name+" escaped Jail!";
      }else{
        p.jailTurns=(p.jailTurns||0)+1;
        if(p.jailTurns>=3){
          p.inJail=false;p.jailTurns=0;
          mnTransferCash(st,pid,"",50,"3rd Jail Turn Bail");
          if(!p.bankrupt){
            const from=p.pos,to=(from+sum)%40;p.pos=to;
            st.moveSeq=(st.moveSeq||0)+1;
            st.lastMove={pid,from,to,path:mnBuildHopPath(from,to),dice:[d1,d2],seq:st.moveSeq};
            mnResolveLanding(st,pid,sum);
          }
        }else{
          st.turnStep="done";st.canRollAgain=false;
          st.lastEvent="🔒 "+p.name+" rolled "+d1+"+"+d2+" — still in Jail ("+p.jailTurns+"/3).";
        }
      }
      return true;
    }

    if(isDbl){
      st.doublesCount=(st.doublesCount||0)+1;
      if(st.doublesCount>=3){
        mnSendToJail(st,pid,"3 Doubles in a Row!");
        return true;
      }
      st.canRollAgain=true;
    }else{
      st.doublesCount=0;st.canRollAgain=false;
    }

    let from=p.pos,to=(from+sum)%40,passedGo=(from+sum>=40);
    if(spFace==="🎩"){
      const baseTo=to;
      let jumpTo=-1;
      for(let k=1;k<=40;k++){const idx=(baseTo+k)%40,tl=MN_TILES[idx];if((tl.t==="prop"||tl.t==="station"||tl.t==="util")&&!st.owners?.[idx]){jumpTo=idx;break;}}
      if(jumpTo<0){for(let k=1;k<=40;k++){const idx=(baseTo+k)%40;if(st.owners?.[idx]&&st.owners[idx]!==pid){jumpTo=idx;break;}}}
      if(jumpTo>=0){if(jumpTo<baseTo)passedGo=true;to=jumpTo;}
    }
    if(passedGo){p.cash+=200;mnEmitFx(st,{kind:"cash",from:"bank",to:pid,amt:200,tileIdx:0,txt:"🏁 +"+s+"200 GO!"});}
    p.pos=to;
    st.moveSeq=(st.moveSeq||0)+1;
    st.lastMove={pid,from,to,path:mnBuildHopPath(from,to),dice:[d1,d2],speedDie:spFace,seq:st.moveSeq,passedGo};
    mnResolveLanding(st,pid,sum);
    if(spFace==="🎩"&&!p.bankrupt)st.lastEvent="🎩 SPEED DIE LEAP! "+st.lastEvent;
    else if(passedGo&&st.turnStep!=="card"&&!p.bankrupt)st.lastEvent="🏁 Passed GO (+"+s+"200)! "+st.lastEvent;
    return true;
  }

  if(act.type==="buy"&&st.turnStep==="buy"){
    const tile=MN_TILES[p.pos];
    if(!tile||!tile.p||st.owners[tile.i]||p.cash<tile.p)return false;
    p.cash-=tile.p;st.owners[tile.i]=pid;
    st.turnStep="done";
    st.lastEvent="🏠 "+p.name+" bought "+mnTileName(st,tile.i)+" for "+s+tile.p+"!";
    mnEmitFx(st,{kind:"cash",from:pid,to:"bank",amt:tile.p,tileIdx:tile.i,txt:"🏠 BOUGHT!"});
    return true;
  }

  if(act.type==="pass"&&st.turnStep==="buy"){
    mnStartAuction(st,p.pos);
    return true;
  }

  if(act.type==="card-ack"&&st.turnStep==="card"&&st.activeCard){
    const cInfo=st.activeCard;
    const src=cInfo.deck==="chance"?MN_CHANCE_CARDS:MN_CHEST_CARDS;
    const card=src.find(c=>c.id===cInfo.id);
    st.activeCard=null;
    st.turnStep="done";
    if(card){
      if(card.act==="cash"){
        if(card.amt>=0){p.cash+=card.amt;st.lastEvent="💵 "+p.name+" received "+s+card.amt+"!";}
        else{mnTransferCash(st,pid,"",-card.amt,"Card Penalty");if(!p.bankrupt)st.lastEvent="💸 "+p.name+" paid "+s+(-card.amt)+".";}
      }else if(card.act==="goojf"){
        p.goojf=(p.goojf||0)+1;st.lastEvent="🎟️ "+p.name+" pocketed a Get Out of Jail Free card!";
      }else if(card.act==="jail"){
        mnSendToJail(st,pid,"Card Order");
      }else if(card.act==="move"||card.act==="move_no_go"){
        const from=p.pos,to=card.to;
        if(card.act==="move"&&to<=from){p.cash+=200;}
        p.pos=to;st.moveSeq=(st.moveSeq||0)+1;
        st.lastMove={pid,from,to,path:mnBuildHopPath(from,to),dice:st.dice,seq:st.moveSeq};
        mnResolveLanding(st,pid,(st.dice[0]||3)+(st.dice[1]||4));
      }else if(card.act==="back"){
        const from=p.pos,to=(from-card.steps+40)%40;
        const backPath=[];for(let k=1;k<=card.steps;k++)backPath.push((from-k+40)%40);
        p.pos=to;st.moveSeq=(st.moveSeq||0)+1;
        st.lastMove={pid,from,to,path:backPath,dice:st.dice,seq:st.moveSeq};
        mnResolveLanding(st,pid,(st.dice[0]||3)+(st.dice[1]||4));
      }else if(card.act==="nearest_station"){
        const from=p.pos,sts=[5,15,25,35];
        let to=sts.find(x=>x>from);if(to==null){to=5;p.cash+=200;}
        p.pos=to;st.moveSeq=(st.moveSeq||0)+1;
        st.lastMove={pid,from,to,path:mnBuildHopPath(from,to),dice:st.dice,seq:st.moveSeq};
        mnResolveLanding(st,pid,(st.dice[0]||3)+(st.dice[1]||4));
      }else if(card.act==="pay_all"){
        st.order.forEach(oid=>{if(oid!==pid&&!st.players[oid]?.bankrupt)mnTransferCash(st,pid,oid,card.amt,"Chairman Card");});
        if(!p.bankrupt)st.lastEvent="🎩 "+p.name+" paid every player "+s+card.amt+"!";
      }else if(card.act==="collect_all"){
        st.order.forEach(oid=>{if(oid!==pid&&!st.players[oid]?.bankrupt)mnTransferCash(st,oid,pid,card.amt,"Birthday Gift");});
        st.lastEvent="🎂 Happy Birthday "+p.name+"! Collected "+s+card.amt+" from everyone!";
      }
    }
    return true;
  }

  if(act.type==="end-turn"&&st.turnStep==="done"){
    if(st.canRollAgain&&!p.inJail&&!p.bankrupt){
      st.canRollAgain=false;st.turnStep="roll";mnResetTurnTimer(st);
      st.lastEvent="🎲 Doubles! "+p.name+" rolls again!";
      return true;
    }
    st.doublesCount=0;st.canRollAgain=false;st.turnStep="roll";
    const n=st.order.length;
    for(let k=1;k<=n;k++){
      const nxt=(st.turnIdx+k)%n;
      if(!st.players[st.order[nxt]]?.bankrupt){st.turnIdx=nxt;break;}
    }
    if(!st.stats)st.stats={turns:1,maxRent:0,maxRentBy:"",rentCollected:{},housesBuilt:{}};
    st.stats.turns=(st.stats.turns||1)+1;
    mnResetTurnTimer(st);
    const np=st.players[mnCurPid(st)];
    st.lastEvent="👉 It's "+(np?.name||"Player")+"’s turn!";
    return true;
  }
  return false;
}

// ------------------------------------------------------------------
// Procedural High-DPI Linen Monopoly Board Cache + Live Renderer
// ------------------------------------------------------------------
function mnWrapLines(ctx,text,maxW){
  const words=String(text||"").split(" "),lines=[];
  let cur="";
  words.forEach(w=>{
    const test=cur?(cur+" "+w):w;
    if(ctx.measureText(test).width>maxW&&cur){lines.push(cur);cur=w;}
    else cur=test;
  });
  if(cur)lines.push(cur);
  return lines;
}

function mnDrawVectorTileIcon(ctx,kind,x,y,sc=1){
  ctx.save();ctx.translate(x,y);ctx.scale(sc,sc);
  ctx.strokeStyle="#141923";ctx.lineWidth=2;ctx.lineCap="round";ctx.lineJoin="round";
  if(kind==="train"){
    ctx.fillStyle="#18202c";
    ctx.beginPath();ctx.roundRect(-20,-10,34,18,4);ctx.fill();ctx.stroke();
    ctx.fillRect(-16,-20,13,12);ctx.strokeRect(-16,-20,13,12);
    ctx.fillRect(4,-21,7,11);ctx.strokeRect(4,-21,7,11);
    ctx.beginPath();ctx.moveTo(14,8);ctx.lineTo(23,12);ctx.lineTo(14,12);ctx.closePath();ctx.fill();
    ctx.fillStyle="#f8fafc";ctx.fillRect(-13,-17,7,6);
    ctx.fillStyle="#334155";
    [-12,0,11].forEach(wx=>{ctx.beginPath();ctx.arc(wx,11,5,0,Math.PI*2);ctx.fill();ctx.stroke();});
  }else if(kind==="elec"){
    ctx.strokeStyle="#ca8a04";ctx.lineWidth=1.8;
    for(let a=0;a<8;a++){const ang=a*Math.PI/4;ctx.beginPath();ctx.moveTo(Math.cos(ang)*16,-4+Math.sin(ang)*16);ctx.lineTo(Math.cos(ang)*21,-4+Math.sin(ang)*21);ctx.stroke();}
    ctx.fillStyle="#fef08a";ctx.strokeStyle="#1c1917";ctx.lineWidth=2;
    ctx.beginPath();ctx.arc(0,-4,13,Math.PI*0.75,Math.PI*0.25,false);ctx.lineTo(6,11);ctx.lineTo(-6,11);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle="#94a3b8";ctx.fillRect(-6,11,12,6);ctx.strokeRect(-6,11,12,6);
  }else if(kind==="water"){
    ctx.fillStyle="#38bdf8";ctx.strokeStyle="#0f172a";ctx.lineWidth=2;
    ctx.beginPath();ctx.roundRect(-18,-4,26,9,4);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.roundRect(4,-4,8,16,3);ctx.fill();ctx.stroke();
    ctx.fillStyle="#1e293b";ctx.fillRect(-8,-13,8,9);ctx.fillRect(-14,-15,20,4);
    ctx.fillStyle="#0284c7";ctx.beginPath();ctx.moveTo(8,14);ctx.quadraticCurveTo(13,21,8,24);ctx.quadraticCurveTo(3,21,8,14);ctx.fill();
  }else if(kind==="chest"){
    ctx.fillStyle="#2563eb";ctx.strokeStyle="#172554";ctx.lineWidth=2;
    ctx.beginPath();ctx.roundRect(-18,-10,36,24,4);ctx.fill();ctx.stroke();
    ctx.fillStyle="#facc15";ctx.fillRect(-18,-2,36,4);
    ctx.beginPath();ctx.roundRect(-5,-6,10,11,2);ctx.fill();ctx.stroke();
  }else if(kind==="tax"){
    ctx.fillStyle="#bae6fd";ctx.strokeStyle="#1e293b";ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(0,-16);ctx.lineTo(16,-3);ctx.lineTo(0,16);ctx.lineTo(-16,-3);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(-16,-3);ctx.lineTo(16,-3);ctx.moveTo(-8,-10);ctx.lineTo(0,16);ctx.moveTo(8,-10);ctx.lineTo(0,16);ctx.stroke();
  }else if(kind==="parking"){
    ctx.fillStyle="#dc2626";ctx.strokeStyle="#450a0a";ctx.lineWidth=2;
    ctx.beginPath();ctx.roundRect(-22,-4,44,15,5);ctx.fill();ctx.stroke();
    ctx.fillStyle="#ef4444";ctx.beginPath();ctx.moveTo(-14,-4);ctx.lineTo(-8,-15);ctx.lineTo(10,-15);ctx.lineTo(15,-4);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle="#bae6fd";ctx.fillRect(-6,-12,14,7);
    ctx.fillStyle="#18181b";[-13,13].forEach(wx=>{ctx.beginPath();ctx.arc(wx,12,6,0,Math.PI*2);ctx.fill();ctx.stroke();});
  }else if(kind==="police"){
    ctx.fillStyle="#1e3a8a";ctx.strokeStyle="#0f172a";ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(-18,-4);ctx.lineTo(-14,-16);ctx.lineTo(14,-16);ctx.lineTo(18,-4);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle="#0f172a";ctx.beginPath();ctx.ellipse(0,-3,20,5,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#facc15";ctx.beginPath();ctx.arc(0,-10,4,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#fed7aa";ctx.beginPath();ctx.arc(0,8,11,0,Math.PI*2);ctx.fill();ctx.stroke();
  }
  ctx.restore();
}

function mnDrawSculptedToken(ctx,tokId,x,y,sc=1,styleMode=null,playerCol="#38bdf8"){
  const mode=styleMode||mnPref.pieces||"pewter";
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(sc,sc);

  let cHi="#ffffff",cMid="#cfd6df",cDark="#525d6e",cInk="#1e2430";
  if(mode==="gold"){cHi="#fffbeb";cMid="#f6c453";cDark="#925b10";cInk="#3d2305";}
  else if(mode==="enamel"){cHi="#ffffff";cMid=playerCol||"#38bdf8";cDark="#1e293b";cInk="#0f172a";}

  const metal=ctx.createLinearGradient(-16,-18,16,18);
  metal.addColorStop(0,cHi);metal.addColorStop(0.32,cMid);metal.addColorStop(0.68,cDark);metal.addColorStop(1,cMid);
  ctx.fillStyle=metal;ctx.strokeStyle=cInk;ctx.lineWidth=2;ctx.lineJoin="round";ctx.lineCap="round";

  if(tokId==="hat"){
    ctx.save();ctx.rotate(-0.14);
    ctx.beginPath();ctx.ellipse(0,9,21,8.5,0,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(-12,8);ctx.lineTo(-14,-14);ctx.quadraticCurveTo(0,-19,14,-14);ctx.lineTo(12,8);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle=mode==="enamel"?"#facc15":"#334155";
    ctx.beginPath();ctx.ellipse(0,5.5,12.5,3.2,0,0,Math.PI);ctx.lineTo(-12.5,2);ctx.ellipse(0,2,12.5,3.2,0,Math.PI,0,true);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle="rgba(255,255,255,.55)";ctx.fillRect(-7,-12,4,13);
    ctx.restore();
  }else if(tokId==="car"){
    ctx.beginPath();ctx.moveTo(-21,6);ctx.lineTo(-17,-5);ctx.lineTo(-4,-7);ctx.lineTo(6,-2);ctx.lineTo(22,3);ctx.lineTo(20,9);ctx.lineTo(-20,9);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle="#1e293b";ctx.beginPath();ctx.ellipse(-3,-4,6,3.5,0,0,Math.PI*2);ctx.fill();
    [-12,12].forEach(wx=>{
      ctx.fillStyle="#1e293b";ctx.beginPath();ctx.arc(wx,9,6,0,Math.PI*2);ctx.fill();ctx.stroke();
      ctx.fillStyle=cHi;ctx.beginPath();ctx.arc(wx,9,2.4,0,Math.PI*2);ctx.fill();
    });
  }else if(tokId==="dog"){
    ctx.beginPath();
    ctx.moveTo(-15,12);ctx.lineTo(-15,-1);ctx.lineTo(-19,-7);ctx.lineTo(-12,-3);
    ctx.lineTo(4,-4);ctx.lineTo(7,-14);ctx.lineTo(11,-9);ctx.lineTo(14,-14);ctx.lineTo(16,-6);
    ctx.lineTo(22,-4);ctx.lineTo(20,3);ctx.lineTo(13,3);ctx.lineTo(12,12);ctx.lineTo(5,12);ctx.lineTo(5,6);ctx.lineTo(-8,6);ctx.lineTo(-8,12);ctx.closePath();
    ctx.fill();ctx.stroke();
    ctx.fillStyle=cInk;ctx.beginPath();ctx.arc(13,-4,1.6,0,Math.PI*2);ctx.fill();
  }else if(tokId==="ship"){
    ctx.beginPath();ctx.moveTo(-22,3);ctx.lineTo(22,3);ctx.lineTo(16,12);ctx.lineTo(-17,12);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillRect(-10,-5,18,8);ctx.strokeRect(-10,-5,18,8);
    ctx.fillRect(-6,-14,5,9);ctx.strokeRect(-6,-14,5,9);
    ctx.fillRect(2,-12,4,7);ctx.strokeRect(2,-12,4,7);
    ctx.beginPath();ctx.moveTo(8,-1);ctx.lineTo(19,-4);ctx.stroke();
  }else if(tokId==="duck"){
    ctx.beginPath();ctx.ellipse(-2,6,15,9,0,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.arc(8,-6,8.5,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(15,-8);ctx.lineTo(23,-5);ctx.lineTo(15,-2);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.arc(-4,6,8,0.2,2.5);ctx.stroke();
    ctx.fillStyle=cInk;ctx.beginPath();ctx.arc(10,-8,1.7,0,Math.PI*2);ctx.fill();
  }else if(tokId==="cat"){
    ctx.beginPath();ctx.ellipse(0,5,12,10,0,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.arc(0,-8,9,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(-8,-13);ctx.lineTo(-10,-21);ctx.lineTo(-2,-16);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(8,-13);ctx.lineTo(10,-21);ctx.lineTo(2,-16);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(11,9);ctx.quadraticCurveTo(21,5,17,-4);ctx.stroke();
    ctx.fillStyle=cInk;ctx.beginPath();ctx.arc(-3.5,-9,1.6,0,Math.PI*2);ctx.arc(3.5,-9,1.6,0,Math.PI*2);ctx.fill();
  }else if(tokId==="penguin"){
    ctx.beginPath();ctx.ellipse(0,1,12,15,0,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle=cHi;ctx.beginPath();ctx.ellipse(0,4,7.5,10,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#f97316";ctx.beginPath();ctx.moveTo(-3,-7);ctx.lineTo(0,-2);ctx.lineTo(3,-7);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle=cInk;ctx.beginPath();ctx.arc(-4,-10,1.7,0,Math.PI*2);ctx.arc(4,-10,1.7,0,Math.PI*2);ctx.fill();
  }else{
    ctx.beginPath();ctx.moveTo(-16,10);ctx.lineTo(-18,-8);ctx.lineTo(-7,0);ctx.lineTo(0,-14);ctx.lineTo(7,0);ctx.lineTo(18,-8);ctx.lineTo(16,10);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle="#ef4444";ctx.beginPath();ctx.arc(0,3,3,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#38bdf8";ctx.beginPath();ctx.arc(-10,4,2.2,0,Math.PI*2);ctx.arc(10,4,2.2,0,Math.PI*2);ctx.fill();
  }
  ctx.restore();
}

function mnDrawOrnateBillCanvas(ctx,x,y,w,h,b,sym,stackDepth=3){
  ctx.save();
  for(let s=stackDepth;s>=1;s--){
    ctx.fillStyle=b.bg2||b.bg;ctx.strokeStyle=b.bd;ctx.lineWidth=1.2;
    ctx.beginPath();ctx.roundRect(x+s*1.4,y+s*1.4,w,h,3);ctx.fill();ctx.stroke();
  }
  const g=ctx.createLinearGradient(x,y,x,y+h);
  g.addColorStop(0,b.bg);g.addColorStop(1,b.bg2||b.bg);
  ctx.fillStyle=g;ctx.strokeStyle=b.bd;ctx.lineWidth=1.8;
  ctx.beginPath();ctx.roundRect(x,y,w,h,3);ctx.fill();ctx.stroke();
  ctx.strokeStyle="rgba(255,255,255,.55)";ctx.lineWidth=1.2;ctx.strokeRect(x+3,y+3,w-6,h-6);
  ctx.strokeStyle=b.bd;ctx.lineWidth=0.9;ctx.strokeRect(x+5,y+5,w-10,h-10);
  const cw=Math.min(24,w*0.18),ch=Math.min(13,h*0.46);
  [[x+7,y+7],[x+w-cw-7,y+7]].forEach(([cx,cy])=>{
    ctx.fillStyle="rgba(255,255,255,.38)";ctx.fillRect(cx,cy,cw,ch);
    ctx.strokeStyle=b.bd;ctx.lineWidth=0.7;ctx.strokeRect(cx,cy,cw,ch);
    ctx.fillStyle=b.tx;ctx.font="900 8px Georgia,serif";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillText(String(b.v),cx+cw*0.5,cy+ch*0.5+0.5);
  });
  const mx=x+w*0.5,my=y+h*0.54,rx=Math.min(34,w*0.24),ry=Math.min(14,h*0.38);
  ctx.fillStyle="rgba(255,255,255,.46)";ctx.strokeStyle=b.bd;ctx.lineWidth=1.2;
  ctx.beginPath();ctx.ellipse(mx,my,rx,ry,0,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle=b.tx;ctx.font="1000 "+Math.max(12,Math.min(16,h*0.44))+"px Georgia,serif";
  ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillText(sym+b.v,mx,my+0.5);
  ctx.fillStyle="#1c1917";ctx.fillRect(mx-22,y+2.5,44,6.5);
  ctx.fillStyle="#fef3c7";ctx.font="900 5.5px system-ui,sans-serif";ctx.fillText("CHIFOPOLY",mx,y+6);
  ctx.restore();
}

function mnGetStaticBoardCanvas(st){
  const th=mnTheme(st);
  const cacheKey=th.id+"|"+mnPref.font+"|"+mnPref.board;
  if(mnBoardCache&&mnBoardCacheTheme===cacheKey)return mnBoardCache;

  const cv=document.createElement("canvas");
  cv.width=1600;cv.height=1600;
  const ctx=cv.getContext("2d");
  ctx.scale(1.6,1.6);

  const isParch=(mnPref.board==="parchment"),isCrisp=(mnPref.board==="crisp");
  const baseBg=isParch?"#e8dec6":(isCrisp?"#d9f0dd":(th.boardBg||"#cee3d1"));
  const tileBg=isParch?"#f5eedc":(isCrisp?"#eefaf0":(th.tileBg||"#e6f1e6"));

  ctx.fillStyle=baseBg;ctx.fillRect(0,0,MN_B,MN_B);
  if(!isCrisp){
    ctx.fillStyle="rgba(255,255,255,.16)";
    for(let y=0;y<MN_B;y+=4)ctx.fillRect(0,y,MN_B,1);
    ctx.fillStyle="rgba(60,45,25,.035)";
    for(let x=0;x<MN_B;x+=4)ctx.fillRect(x,0,1,MN_B);
    const vg=ctx.createRadialGradient(500,500,120,500,500,480);
    vg.addColorStop(0,"rgba(255,252,240,.22)");vg.addColorStop(1,"rgba(35,45,30,.09)");
    ctx.fillStyle=vg;ctx.fillRect(MN_C,MN_C,MN_B-2*MN_C,MN_B-2*MN_C);
    ctx.strokeStyle="rgba(20,30,20,.08)";ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(MN_C,500);ctx.lineTo(MN_B-MN_C,500);ctx.stroke();
  }

  ctx.strokeStyle="#111827";ctx.lineWidth=6;ctx.strokeRect(3,3,MN_B-6,MN_B-6);
  ctx.lineWidth=2.6;ctx.strokeRect(MN_C,MN_C,MN_B-2*MN_C,MN_B-2*MN_C);

  ctx.save();
  ctx.save();ctx.translate(310,310);ctx.rotate(-Math.PI*0.25);
  for(let d=4;d>=0;d--){
    ctx.fillStyle=d===0?"#bae6fd":"#7dd3fc";ctx.strokeStyle="#0f172a";ctx.lineWidth=2;
    ctx.beginPath();ctx.roundRect(-84+d*1.5,-54-d*1.8,168,108,8);ctx.fill();ctx.stroke();
  }
  ctx.strokeStyle="#1d4ed8";ctx.lineWidth=1.5;ctx.strokeRect(-75,-45,150,90);
  ctx.fillStyle="#1e3a8a";ctx.font="1000 15px Georgia,serif";ctx.textAlign="center";
  ctx.fillText("COMMUNITY",0,-18);ctx.fillText("CHEST",0,2);
  mnDrawVectorTileIcon(ctx,"chest",0,24,0.78);
  ctx.restore();

  ctx.save();ctx.translate(690,690);ctx.rotate(-Math.PI*0.25);
  for(let d=4;d>=0;d--){
    ctx.fillStyle=d===0?"#fb923c":"#ea580c";ctx.strokeStyle="#1c1917";ctx.lineWidth=2;
    ctx.beginPath();ctx.roundRect(-84+d*1.5,-54-d*1.8,168,108,8);ctx.fill();ctx.stroke();
  }
  ctx.strokeStyle="#7c2d12";ctx.lineWidth=1.5;ctx.strokeRect(-75,-45,150,90);
  ctx.fillStyle="#fff7ed";ctx.font="1000 20px Georgia,serif";ctx.textAlign="center";ctx.fillText("CHANCE",0,-12);
  ctx.font="1000 42px Georgia,serif";ctx.fillText("?",0,34);
  ctx.restore();

  ctx.save();ctx.translate(500,500);ctx.rotate(-Math.PI*0.25);
  ctx.fillStyle="rgba(0,0,0,.24)";ctx.beginPath();ctx.roundRect(-214,-42,442,96,10);ctx.fill();
  ctx.fillStyle=th.bannerBg||"#c81e1e";ctx.strokeStyle="#ffffff";ctx.lineWidth=6;
  ctx.beginPath();ctx.roundRect(-220,-50,440,94,9);ctx.fill();ctx.stroke();
  ctx.strokeStyle="#111827";ctx.lineWidth=2.5;ctx.strokeRect(-223,-53,446,100);
  ctx.fillStyle="#ffffff";ctx.font="1000 62px Impact,Arial Black,sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillText(th.banner||"CHIFOPOLY",0,1);
  ctx.fillStyle="#14532d";ctx.font="950 12px Georgia,serif";
  ctx.fillText("★ FAST-DEALING PROPERTY TRADING GAME ★",0,-68);
  ctx.restore();
  ctx.restore();

  const fontFam=(mnPref.font==="serif")?'Georgia,"Times New Roman",serif':'system-ui,-apple-system,Segoe UI,Roboto,sans-serif';
  const nameSz=(mnPref.font==="large")?12.2:(mnPref.font==="serif"?10.4:11.0);
  const priceSz=(mnPref.font==="large")?13.2:12.2;
  const lineH=(mnPref.font==="large")?13:11.8;

  for(let i=0;i<40;i++){
    const tile=MN_TILES[i],r=mnTileRect(i),name=th.names[i]||"";
    ctx.save();
    ctx.fillStyle=tileBg;ctx.strokeStyle="#111827";ctx.lineWidth=2.2;
    ctx.fillRect(r.x,r.y,r.w,r.h);ctx.strokeRect(r.x,r.y,r.w,r.h);

    if(i===0||i===10||i===20||i===30){
      ctx.translate(r.cx,r.cy);
      if(i===0){
        ctx.rotate(-Math.PI*0.25);
        ctx.fillStyle="#111827";ctx.font="950 10.5px "+fontFam;ctx.textAlign="center";
        ctx.fillText("COLLECT "+th.sym+"200",0,-34);ctx.fillText("SALARY AS YOU PASS",0,-21);
        ctx.fillStyle="#dc2626";ctx.font="1000 46px Impact,sans-serif";ctx.fillText("GO",0,22);
        ctx.fillStyle="#dc2626";ctx.beginPath();ctx.moveTo(-42,40);ctx.lineTo(20,40);ctx.lineTo(20,33);ctx.lineTo(40,44);ctx.lineTo(20,55);ctx.lineTo(20,48);ctx.lineTo(-42,48);ctx.closePath();ctx.fill();
      }else if(i===10){
        ctx.fillStyle="#ea580c";ctx.strokeStyle="#111827";ctx.lineWidth=2.5;
        ctx.fillRect(-20,-66,86,86);ctx.strokeRect(-20,-66,86,86);
        ctx.fillStyle="#fffbeb";ctx.fillRect(-10,-56,66,66);ctx.strokeRect(-10,-56,66,66);
        ctx.strokeStyle="#111827";ctx.lineWidth=3.2;
        for(let bx=-2;bx<=50;bx+=13){ctx.beginPath();ctx.moveTo(bx,-56);ctx.lineTo(bx,10);ctx.stroke();}
        ctx.fillStyle="#111827";ctx.font="1000 13px "+fontFam;ctx.textAlign="center";ctx.fillText("IN JAIL",23,-18);
        ctx.font="950 12px "+fontFam;ctx.fillText("JUST VISITING",0,48);
      }else if(i===20){
        ctx.rotate(Math.PI*0.75);
        ctx.fillStyle="#dc2626";ctx.font="1000 16px "+fontFam;ctx.textAlign="center";ctx.fillText("FREE",0,-34);
        mnDrawVectorTileIcon(ctx,"parking",0,4,1.15);
        ctx.fillStyle="#111827";ctx.font="1000 15px "+fontFam;ctx.fillText("PARKING",0,44);
      }else if(i===30){
        ctx.rotate(-Math.PI*0.75);
        ctx.fillStyle="#111827";ctx.font="1000 15px "+fontFam;ctx.textAlign="center";ctx.fillText("GO TO",0,-34);
        mnDrawVectorTileIcon(ctx,"police",0,4,1.15);
        ctx.fillStyle="#dc2626";ctx.font="1000 17px "+fontFam;ctx.fillText("JAIL",0,44);
      }
      ctx.restore();
      continue;
    }

    ctx.translate(r.cx,r.cy);
    ctx.rotate(r.side*Math.PI*0.5);
    const tw=MN_S,thH=MN_C;
    if(tile.t==="prop"){
      const grp=MN_GROUPS[tile.g];
      ctx.fillStyle=grp.col;ctx.fillRect(-tw*0.5+1,-thH*0.5+1,tw-2,27);
      ctx.fillStyle="rgba(255,255,255,.24)";ctx.fillRect(-tw*0.5+1,-thH*0.5+1,tw-2,5);
      ctx.strokeStyle="#111827";ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(-tw*0.5,-thH*0.5+28);ctx.lineTo(tw*0.5,-thH*0.5+28);ctx.stroke();
    }

    ctx.fillStyle="#0f172a";ctx.font="950 "+nameSz+"px "+fontFam;ctx.textAlign="center";
    const lines=mnWrapLines(ctx,name.toUpperCase(),tw-6);
    const startY=tile.t==="prop"?-22:-45;
    lines.slice(0,3).forEach((ln,li)=>ctx.fillText(ln,0,startY+li*lineH));

    if(tile.t==="station")mnDrawVectorTileIcon(ctx,"train",0,12,0.95);
    else if(tile.t==="chance"){
      ctx.fillStyle=i===7?"#db2777":(i===22?"#2563eb":"#ea580c");
      ctx.font="1000 46px Georgia,serif";ctx.fillText("?",0,28);
    }else if(tile.t==="chest")mnDrawVectorTileIcon(ctx,"chest",0,12,0.95);
    else if(tile.t==="util")mnDrawVectorTileIcon(ctx,tile.u==="elec"?"elec":"water",0,12,0.95);
    else if(tile.t==="tax")mnDrawVectorTileIcon(ctx,"tax",0,10,0.9);

    if(tile.p||tile.amt){
      ctx.fillStyle="#0f172a";ctx.font="1000 "+priceSz+"px "+fontFam;
      ctx.fillText((tile.amt?"PAY ":"")+th.sym+(tile.p||tile.amt),0,thH*0.5-10);
    }
    ctx.restore();
  }
  mnBoardCache=cv;mnBoardCacheTheme=cacheKey;
  return cv;
}

function mnDraw3dHouse(ctx,x,y,isHotel,dropScale=1){
  ctx.save();ctx.translate(x,y);ctx.scale(dropScale,2-dropScale);
  const w=isHotel?15:9.5,h=isHotel?12:8.5;
  ctx.fillStyle="rgba(0,0,0,.34)";ctx.beginPath();ctx.ellipse(2,h*0.72,w*1.12,4.5,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle=isHotel?"#dc2626":"#16a34a";ctx.strokeStyle=isHotel?"#450a0a":"#052e16";ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(-w,h*0.55);ctx.lineTo(-w,-h*0.2);ctx.lineTo(0,-h*0.95);ctx.lineTo(w*0.55,-h*0.25);ctx.lineTo(w*0.55,h*0.55);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle=isHotel?"#991b1b":"#15803d";
  ctx.beginPath();ctx.moveTo(w*0.55,h*0.55);ctx.lineTo(w*0.55,-h*0.25);ctx.lineTo(w*1.1,-h*0.55);ctx.lineTo(w*1.1,h*0.25);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle=isHotel?"#f87171":"#4ade80";
  ctx.beginPath();ctx.moveTo(0,-h*0.95);ctx.lineTo(w*0.65,-h*1.22);ctx.lineTo(w*1.18,-h*0.55);ctx.lineTo(w*0.55,-h*0.25);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle=isHotel?"#fef08a":"#bbf7d0";ctx.fillRect(-w*0.45,-1,isHotel?5:3.5,isHotel?5:3.5);
  if(isHotel)ctx.fillRect(2,-1,5,5);
  ctx.restore();
}

function mnDrawBoardLiveLayer(ctx,st,t,isController=false){
  if(st.rules?.freeParkingPot&&(st.freeParkingCash||0)>0){
    const pr=mnTileRect(20),sym=mnSym(st);
    ctx.save();ctx.translate(pr.cx+34,pr.cy+34);
    for(let k=2;k>=0;k--){
      ctx.fillStyle=k===0?"#98d7a8":"#f6b868";ctx.strokeStyle="#14532d";ctx.lineWidth=1.5;
      ctx.beginPath();ctx.roundRect(-24+k*1.8,-11-k*1.8,48,22,4);ctx.fill();ctx.stroke();
    }
    ctx.fillStyle="#052e16";ctx.font="1000 10.5px Georgia,serif";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillText(sym+st.freeParkingCash,0,-1);
    ctx.restore();
  }

  Object.entries(st.owners||{}).forEach(([k,ownerId])=>{
    const i=+k,tile=MN_TILES[i],r=mnTileRect(i),pl=st.players?.[ownerId];
    if(!tile||!pl)return;
    const tok=mnTok(pl.token);
    ctx.save();ctx.translate(r.cx,r.cy);ctx.rotate(r.side*Math.PI*0.5);
    ctx.fillStyle=tok.col;ctx.strokeStyle="#0f172a";ctx.lineWidth=1.8;
    ctx.beginPath();ctx.roundRect(-MN_S*0.44,MN_C*0.5-6,MN_S*0.88,6,3);ctx.fill();ctx.stroke();
    if(st.mortgaged?.[i]){
      ctx.fillStyle="rgba(220,38,38,.9)";ctx.fillRect(-MN_S*0.43,-7,MN_S*0.86,16);
      ctx.fillStyle="#fff";ctx.font="950 8.5px system-ui,sans-serif";ctx.textAlign="center";ctx.fillText("MORTGAGED",0,4);
    }
    const drop=(mnVis.houseDrops||[]).find(d=>d.tileIdx===i);
    const dScale=drop?(1+Math.sin(drop.t*Math.PI)*0.34):1;
    const h=+(st.houses?.[i]||0);
    if(h>0&&h<5){
      const gap=18,sx=-((h-1)*gap)*0.5;
      for(let j=0;j<h;j++)mnDraw3dHouse(ctx,sx+j*gap,-MN_C*0.5+13,false,j===h-1?dScale:1);
    }else if(h>=5){
      mnDraw3dHouse(ctx,0,-MN_C*0.5+12,true,dScale);
    }
    ctx.restore();
  });

  const curId=mnCurPid(st),curPl=st.players?.[curId];
  if(curPl&&!curPl.bankrupt&&!mnVis.animating){
    const r=mnTileRect(curPl.pos);
    ctx.save();
    const aura=ctx.createRadialGradient(r.cx,r.cy,8,r.cx,r.cy,r.w*0.82);
    aura.addColorStop(0,"rgba(254,240,138,.36)");aura.addColorStop(1,"rgba(250,204,21,.05)");
    ctx.fillStyle=aura;ctx.fillRect(r.x+2,r.y+2,r.w-4,r.h-4);
    ctx.strokeStyle="rgba(217,160,67,"+(0.75+0.25*Math.sin(t*5))+")";
    ctx.lineWidth=4.5;ctx.strokeRect(r.x+2,r.y+2,r.w-4,r.h-4);

    if(isController&&!mnCamFull&&st.turnStep!=="roll"&&curPl.pos%10!==0){
      ctx.translate(r.cx,r.cy);ctx.rotate(r.side*Math.PI*0.5);
      const rg=ctx.createLinearGradient(0,-MN_C*0.5+2,0,-MN_C*0.5+24);
      rg.addColorStop(0,"#fef08a");rg.addColorStop(0.5,"#d99b32");rg.addColorStop(1,"#925712");
      ctx.fillStyle=rg;ctx.strokeStyle="#5c350a";ctx.lineWidth=1.8;
      ctx.beginPath();ctx.roundRect(-30,-MN_C*0.5+3,60,20,5);ctx.fill();ctx.stroke();
      ctx.beginPath();ctx.moveTo(-5,-MN_C*0.5+23);ctx.lineTo(0,-MN_C*0.5+29);ctx.lineTo(5,-MN_C*0.5+23);ctx.closePath();ctx.fill();
      ctx.fillStyle="#fffbeb";ctx.strokeStyle="#451a03";ctx.lineWidth=2.2;
      ctx.font="1000 9.5px system-ui,sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.strokeText("LANDED!",0,-MN_C*0.5+13.5);ctx.fillText("LANDED!",0,-MN_C*0.5+13.5);
    }
    ctx.restore();
  }

  const byTile={};
  st.order.forEach(pid=>{
    const pl=st.players[pid];if(!pl||pl.bankrupt)return;
    const key=mnVis.animating&&mnVis.animPid===pid?"anim":String(pl.pos);
    if(!byTile[key])byTile[key]=[];
    byTile[key].push(pid);
  });

  st.order.forEach(pid=>{
    const pl=st.players[pid];if(!pl||pl.bankrupt)return;
    let tx,ty,hopZ=0,rotAng=0;
    const isCorner=(pl.pos%10===0);
    if(mnVis.animating&&mnVis.animPid===pid&&mnVis.curPos[pid]){
      tx=mnVis.curPos[pid].x;ty=mnVis.curPos[pid].y;hopZ=mnVis.curPos[pid].z||0;
      const cT=mnVis.path[Math.min(mnVis.stepIdx,mnVis.path.length-1)]??pl.pos;
      rotAng=mnTileRect(cT).side*Math.PI*0.5;
    }else{
      const r=mnTileRect(pl.pos);
      rotAng=r.side*Math.PI*0.5;
      const grp=byTile[String(pl.pos)]||[pid];
      const slot=grp.indexOf(pid),cnt=grp.length;
      const localY=isCorner?(pl.inJail&&pl.pos===10?-18:6):16;
      const offX=cnt>1?((slot%2===0?-1:1)*16):0;
      const offY=cnt>2?((slot<2?-1:1)*14):0;
      const cos=Math.cos(rotAng),sin=Math.sin(rotAng);
      const lx=offX,ly=localY+offY;
      tx=r.cx+lx*cos-ly*sin;
      ty=r.cy+lx*sin+ly*cos;
    }
    const tok=mnTok(pl.token),isTurn=(pid===curId);
    const pScale=isController?0.95:0.86;
    ctx.save();
    ctx.translate(tx,ty);
    if(isController)ctx.rotate(rotAng);

    if(isTurn&&!mnVis.animating){
      ctx.save();ctx.rotate(t*0.65);
      ctx.strokeStyle="#eab308";ctx.lineWidth=2.6;
      ctx.beginPath();ctx.arc(0,4,22*pScale,0,Math.PI*2);ctx.stroke();
      for(let a=0;a<4;a++){
        ctx.rotate(Math.PI*0.5);
        ctx.fillStyle="#fef08a";ctx.strokeStyle="#854d0e";ctx.lineWidth=1.3;
        ctx.beginPath();ctx.moveTo(19*pScale,-3);ctx.lineTo(27*pScale,0);ctx.lineTo(19*pScale,3);ctx.closePath();ctx.fill();ctx.stroke();
      }
      ctx.restore();
    }
    ctx.fillStyle="rgba(0,0,0,"+(0.38-hopZ*0.004)+")";
    ctx.beginPath();ctx.ellipse(2,10*pScale,17*pScale+hopZ*0.14,9*pScale+hopZ*0.08,0,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle=tok.col;ctx.lineWidth=2.2;ctx.globalAlpha=0.72;
    ctx.beginPath();ctx.ellipse(0,8*pScale,17*pScale,8.5*pScale,0,0,Math.PI*2);ctx.stroke();
    ctx.globalAlpha=1;

    mnDrawSculptedToken(ctx,pl.token,0,-hopZ,pScale,mnPref.pieces,tok.col);
    ctx.restore();
  });

  (mnVis.flyBills||[]).forEach(fb=>{
    if(fb.t<0)return;
    const u=Math.min(1,fb.t/fb.dur);
    const x=fb.x0+(fb.x1-fb.x0)*u;
    const y=fb.y0+(fb.y1-fb.y0)*u-Math.sin(u*Math.PI)*95;
    ctx.save();ctx.translate(x,y);ctx.rotate(fb.rot0+u*fb.spin);ctx.globalAlpha=u<0.85?1:(1-(u-0.85)/0.15);
    ctx.fillStyle=fb.bg;ctx.strokeStyle=fb.bd;ctx.lineWidth=2;
    ctx.beginPath();ctx.roundRect(-22,-11,44,22,3);ctx.fill();ctx.stroke();
    ctx.strokeStyle="rgba(255,255,255,.55)";ctx.lineWidth=1;ctx.strokeRect(-19,-8,38,16);
    ctx.fillStyle=fb.tx;ctx.font="950 10px Georgia,serif";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillText(fb.lbl,0,1);
    ctx.restore();
  });
  (mnVis.floats||[]).forEach(fl=>{
    const a=Math.min(1,fl.life*2);
    ctx.save();ctx.globalAlpha=a;ctx.translate(fl.x,fl.y);
    ctx.font="1000 19px system-ui,sans-serif";ctx.textAlign="center";
    ctx.lineWidth=4.5;ctx.strokeStyle="#0f172a";ctx.strokeText(fl.txt,0,0);
    ctx.fillStyle=fl.col;ctx.fillText(fl.txt,0,0);
    ctx.restore();
  });
}

function mnDrawCanvasDie(ctx,x,y,sz,val,isRed=false,ang=0){
  ctx.save();ctx.translate(x,y);ctx.rotate(ang);
  ctx.fillStyle="rgba(0,0,0,.38)";ctx.beginPath();ctx.roundRect(-sz*0.5+3,-sz*0.5+5,sz,sz,sz*0.22);ctx.fill();
  const dg=ctx.createRadialGradient(-sz*0.22,-sz*0.22,2,0,0,sz*0.8);
  dg.addColorStop(0,"#ffffff");dg.addColorStop(0.65,"#f4efe2");dg.addColorStop(1,"#cfc6b3");
  ctx.fillStyle=dg;ctx.strokeStyle="#78716c";ctx.lineWidth=2;
  ctx.beginPath();ctx.roundRect(-sz*0.5,-sz*0.5,sz,sz,sz*0.22);ctx.fill();ctx.stroke();
  const pips=MN_PIP_MAP[val]||[4];
  const off=sz*0.25,pr=sz*0.095;
  ctx.fillStyle=isRed?"#dc2626":"#1c1917";
  pips.forEach(idx=>{
    const col=(idx%3)-1,row=((idx/3)|0)-1;
    ctx.beginPath();ctx.arc(col*off,row*off,pr,0,Math.PI*2);ctx.fill();
  });
  ctx.restore();
}

function mnDrawTvCanvas(ctx,W,H,st,t){
  const bg=ctx.createRadialGradient(W*0.5,H*0.48,H*0.12,W*0.5,H*0.5,W*0.72);
  bg.addColorStop(0,"#5a3723");bg.addColorStop(0.55,"#392014");bg.addColorStop(1,"#1c0f08");
  ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
  ctx.fillStyle="rgba(0,0,0,.09)";
  for(let y=0;y<H;y+=11)ctx.fillRect(0,y,W,2);
  ctx.fillStyle="rgba(255,215,155,.04)";
  for(let y=4;y<H;y+=17)ctx.fillRect(0,y,W,1.5);
  ctx.strokeStyle="rgba(212,155,61,.32)";ctx.lineWidth=2.5;ctx.strokeRect(10,10,W-20,H-20);

  const topPad=52,botPad=46;
  const bSize=Math.min(H-topPad-botPad-12,W*0.53);
  const bx=(W-bSize)*0.5,by=topPad+(H-topPad-botPad-bSize)*0.5;
  ctx.save();
  ctx.shadowColor="rgba(0,0,0,.72)";ctx.shadowBlur=34;ctx.shadowOffsetY=12;
  ctx.fillStyle="#24150d";ctx.fillRect(bx-7,by-7,bSize+14,bSize+14);
  ctx.restore();
  ctx.strokeStyle="rgba(212,155,61,.55)";ctx.lineWidth=2;ctx.strokeRect(bx-7,by-7,bSize+14,bSize+14);

  const bCanvas=mnGetStaticBoardCanvas(st);
  ctx.save();
  ctx.translate(bx,by);ctx.scale(bSize/MN_B,bSize/MN_B);
  ctx.drawImage(bCanvas,0,0,MN_B,MN_B);
  mnDrawBoardLiveLayer(ctx,st,t,false);
  ctx.restore();

  const sideW=bx-28;
  if(sideW>128){
    const sym=mnSym(st);
    const tx=16,ty=by,tw=sideW,th=bSize;

    ctx.save();
    const trayG=ctx.createLinearGradient(tx,ty,tx,ty+th);
    trayG.addColorStop(0,"rgba(46,27,16,.94)");trayG.addColorStop(1,"rgba(24,14,8,.96)");
    ctx.fillStyle=trayG;ctx.strokeStyle="rgba(212,155,61,.68)";ctx.lineWidth=2.2;
    ctx.beginPath();ctx.roundRect(tx,ty,tw,th,14);ctx.fill();ctx.stroke();

    ctx.fillStyle="rgba(212,155,61,.16)";ctx.beginPath();ctx.roundRect(tx+10,ty+8,tw-20,24,7);ctx.fill();
    ctx.fillStyle="#fef08a";ctx.font="950 12px Georgia,serif";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillText("THE BANK TRAY",tx+tw*0.5,ty+20);

    const supplyH=82;
    const availH=th-46-supplyH-12;
    const billH=Math.min(46,Math.max(26,(availH/7)-6));
    MN_BILL_DEFS.forEach((b,idx)=>{
      const y=ty+40+idx*(billH+6);
      mnDrawOrnateBillCanvas(ctx,tx+12,y,tw-26,billH,b,sym,2);
    });

    const binY=ty+th-supplyH-8;
    ctx.fillStyle="rgba(16,10,6,.72)";ctx.strokeStyle="rgba(212,155,61,.38)";ctx.lineWidth=1.5;
    ctx.beginPath();ctx.roundRect(tx+10,binY,tw-20,supplyH,10);ctx.fill();ctx.stroke();
    mnDraw3dHouse(ctx,tx+30,binY+24,false,1.15);
    ctx.fillStyle="#86efac";ctx.font="950 12.5px system-ui,sans-serif";ctx.textAlign="left";ctx.textBaseline="middle";
    ctx.fillText("Houses: "+(st.bankHouses??32),tx+48,binY+24);
    mnDraw3dHouse(ctx,tx+30,binY+54,true,0.95);
    ctx.fillStyle="#fca5a5";
    ctx.fillText("Hotels: "+(st.bankHotels??12),tx+48,binY+54);
    const unowned=MN_TILES.filter(x=>(x.t==="prop"||x.t==="station"||x.t==="util")&&!st.owners?.[x.i]).length;
    ctx.fillStyle="#fde68a";ctx.font="900 11px Georgia,serif";ctx.textAlign="right";
    ctx.fillText("Deeds: "+unowned+"/28",tx+tw-20,binY+39);
    ctx.restore();

    const rx=bx+bSize+14,rw=W-rx-16;
    ctx.save();
    ctx.fillStyle=trayG;ctx.strokeStyle="rgba(212,155,61,.68)";ctx.lineWidth=2.2;
    ctx.beginPath();ctx.roundRect(rx,ty,rw,th,14);ctx.fill();ctx.stroke();

    ctx.fillStyle="rgba(212,155,61,.16)";ctx.beginPath();ctx.roundRect(rx+10,ty+8,rw-20,24,7);ctx.fill();
    ctx.fillStyle="#fef08a";ctx.font="950 12px Georgia,serif";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillText("PLAYERS",rx+rw*0.5,ty+20);

    const curId=mnCurPid(st);
    const nwRows=mnNetWorthRows(st);
    const maxNw=Math.max(1500,...nwRows.map(x=>x.total));
    const topNwId=nwRows[0]&&!nwRows[0].p?.bankrupt?nwRows[0].id:"";
    const diceAreaH=76;
    const cardH=Math.min(92,(th-46-diceAreaH-10)/Math.max(2,st.order.length)-7);

    st.order.forEach((pid,idx)=>{
      const pl=st.players[pid],tok=mnTok(pl.token),isTurn=(pid===curId);
      const nw=mnCalcNetWorth(st,pid);
      const py=ty+40+idx*(cardH+7);
      const cg=ctx.createLinearGradient(rx+10,py,rx+10,py+cardH);
      if(isTurn){cg.addColorStop(0,"#fef8e2");cg.addColorStop(1,"#eed9a4");}
      else if(pl.bankrupt){cg.addColorStop(0,"rgba(45,35,35,.65)");cg.addColorStop(1,"rgba(28,20,20,.75)");}
      else{cg.addColorStop(0,"#efe6d2");cg.addColorStop(1,"#dcd0b5");}
      ctx.fillStyle=cg;
      ctx.strokeStyle=isTurn?"#facc15":(pl.bankrupt?"#7f1d1d":"#8c6a3b");
      ctx.lineWidth=isTurn?3:1.5;
      ctx.beginPath();ctx.roundRect(rx+10,py,rw-20,cardH,11);ctx.fill();ctx.stroke();

      mnDrawSculptedToken(ctx,pl.token,rx+rw-34,py+24,0.68,mnPref.pieces,tok.col);

      ctx.textAlign="left";ctx.textBaseline="middle";
      ctx.fillStyle=pl.bankrupt?"#94a3b8":"#1c1917";ctx.font="950 13px Georgia,serif";
      ctx.fillText((pid===topNwId?"👑 ":"")+pl.name.slice(0,11)+(pl.inJail?" 🔒":""),rx+19,py+17);
      ctx.fillStyle=pl.bankrupt?"#991b1b":"#14532d";ctx.font="1000 14.5px system-ui,sans-serif";
      ctx.fillText(pl.bankrupt?"BANKRUPT":(sym+pl.cash.toLocaleString()),rx+19,py+35);

      if(!pl.bankrupt){
        const barX=rx+19,barY=py+47,barW=rw-82,barH=6;
        ctx.fillStyle="rgba(28,25,23,.18)";ctx.beginPath();ctx.roundRect(barX,barY,barW,barH,3);ctx.fill();
        const wC=(nw.cash/maxNw)*barW,wP=(nw.propVal/maxNw)*barW,wB=(nw.buildVal/maxNw)*barW;
        if(wC>0){ctx.fillStyle="#16a34a";ctx.fillRect(barX,barY,wC,barH);}
        if(wP>0){ctx.fillStyle="#0284c7";ctx.fillRect(barX+wC,barY,wP,barH);}
        if(wB>0){ctx.fillStyle="#d97706";ctx.fillRect(barX+wC+wP,barY,wB,barH);}
        ctx.fillStyle="#57534e";ctx.font="900 9.5px system-ui,sans-serif";ctx.textAlign="right";
        ctx.fillText("NW "+sym+nw.total.toLocaleString(),rx+rw-20,py+50);
        ctx.textAlign="left";
      }

      const owned=mnOwnedBy(st,pid);
      owned.slice(0,12).forEach((ti,oi)=>{
        const tl=MN_TILES[ti];
        const dx=rx+19+oi*14,dy=py+cardH-18;
        ctx.fillStyle="#fff";ctx.strokeStyle="#292524";ctx.lineWidth=1;
        ctx.fillRect(dx,dy,11,13);ctx.strokeRect(dx,dy,11,13);
        ctx.fillStyle=tl.g?MN_GROUPS[tl.g].col:(tl.t==="station"?"#1e293b":"#38bdf8");
        ctx.fillRect(dx+1,dy+1,9,4);
      });
    });

    const dy=ty+th-diceAreaH-4;
    ctx.fillStyle="rgba(16,10,6,.68)";ctx.strokeStyle="rgba(212,155,61,.42)";ctx.lineWidth=1.5;
    ctx.beginPath();ctx.roundRect(rx+10,dy,rw-20,diceAreaH-4,11);ctx.fill();ctx.stroke();
    mnDrawCanvasDie(ctx,rx+rw*0.36,dy+34,38,st.dice[0]||3,false,-0.12);
    mnDrawCanvasDie(ctx,rx+rw*0.64,dy+34,38,st.dice[1]||4,true,0.12);
    ctx.restore();
  }
}

function mnDrawControllerCanvas(ctx,W,H,st,t){
  ctx.fillStyle="#24140c";ctx.fillRect(0,0,W,H);
  const bCanvas=mnGetStaticBoardCanvas(st);

  if(mnCamFull){
    const bSize=Math.min(W-16,H-16);
    const ox=(W-bSize)*0.5,oy=(H-bSize)*0.5;
    ctx.save();ctx.translate(ox,oy);ctx.scale(bSize/MN_B,bSize/MN_B);
    ctx.drawImage(bCanvas,0,0,MN_B,MN_B);
    mnDrawBoardLiveLayer(ctx,st,t,false);
    ctx.restore();
    return;
  }

  const focusId=mnVis.animating?mnVis.animPid:mnCurPid(st);
  const focusPl=st.players?.[focusId]||st.players?.[mnMyId()];
  let tgtX=500,tgtY=934,tgtAng=0;
  if(focusPl){
    if(mnVis.animating&&mnVis.curPos[focusId]){
      tgtX=mnVis.curPos[focusId].x;tgtY=mnVis.curPos[focusId].y;
      const curTile=mnVis.path[Math.min(mnVis.stepIdx,mnVis.path.length-1)]??focusPl.pos;
      tgtAng=-mnTileRect(curTile).side*Math.PI*0.5;
    }else{
      const r=mnTileRect(focusPl.pos);
      tgtX=r.cx;tgtY=r.cy;
      tgtAng=-r.side*Math.PI*0.5;
    }
  }

  const zoomMul=mnPref.zoom==="close"?1.24:(mnPref.zoom==="wide"?0.78:1.0);
  const wantZoom=Math.min(W/495,H/255)*zoomMul;
  mnVis.camX+=(tgtX-mnVis.camX)*0.12;
  mnVis.camY+=(tgtY-mnVis.camY)*0.12;
  mnVis.camAng=mnLerpAng(mnVis.camAng,tgtAng,0.12);
  mnVis.camZoom+=(wantZoom-mnVis.camZoom)*0.13;

  const drEl=document.getElementById("mn-action-drawer");
  const drawerOpen=Boolean(drEl&&!drEl.classList.contains("hidden-moving"));
  const centerX=drawerOpen?(W*0.46):(W*0.52);

  ctx.save();
  ctx.translate(centerX,H*0.64);
  ctx.scale(mnVis.camZoom,mnVis.camZoom);
  ctx.rotate(mnVis.camAng);
  ctx.translate(-mnVis.camX,-mnVis.camY);
  ctx.drawImage(bCanvas,0,0,MN_B,MN_B);
  mnDrawBoardLiveLayer(ctx,st,t,true);
  ctx.restore();

  const vg=ctx.createRadialGradient(centerX,H*0.6,W*0.24,centerX,H*0.6,W*0.72);
  vg.addColorStop(0,"rgba(0,0,0,0)");vg.addColorStop(1,"rgba(18,10,6,.36)");
  ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
}

// ------------------------------------------------------------------
// 60fps Animation Loop (Hop-by-Hop Token Walk + Auto-Hiding Action Drawer!)
// ------------------------------------------------------------------
function mnTriggerMoveAnimIfNeeded(st){
  const lm=st?.lastMove;
  if(!lm||!lm.seq||lm.seq===mnVis.lastMoveSeq)return;
  mnVis.lastMoveSeq=lm.seq;
  const path=Array.isArray(lm.path)?lm.path:Object.values(lm.path||{});
  if(!path.length||lm.instant){mnVis.animating=false;mnUpdatePlayUi(false);return;}
  mnVis.animating=true;
  mnVis.animPid=lm.pid;
  mnVis.path=[lm.from,...path];
  mnVis.stepIdx=0;
  mnVis.hopT=0;
  mnVis.diceRollT=0.45;
  const r0=mnTileRect(lm.from);
  mnVis.curPos[lm.pid]={x:r0.cx,y:r0.cy,z:0};
  // Hide right Action Drawer immediately while token walks!
  const dr=document.getElementById("mn-action-drawer");
  if(dr)dr.classList.add("hidden-moving");
  MN_SFX.play("dice");
}

function mnTriggerFxIfNeeded(st){
  const fx=st?.lastFx;
  if(!fx||!fx.seq||fx.seq===mnVis.lastFxSeq)return;
  mnVis.lastFxSeq=fx.seq;
  const sym=mnSym(st);
  const ptFor=(who,fallbackTile)=>{
    if(who==="bank")return {x:500,y:500};
    const pl=st.players?.[who];
    const r=mnTileRect(pl?pl.pos:(fallbackTile??0));
    return {x:r.cx,y:r.cy};
  };
  if(fx.kind==="cash"||fx.kind==="jackpot"||fx.kind==="gavel"){
    MN_SFX.play(fx.kind==="gavel"?"gavel":(fx.kind==="jackpot"?"jackpot":"cash"));
    const p0=ptFor(fx.from,fx.tileIdx),p1=ptFor(fx.to,fx.tileIdx);
    const bills=mnBreakdownCash(fx.amt||50).slice(0,5);
    const list=bills.length?bills:[MN_BILL_DEFS[2]];
    list.forEach((b,bi)=>{
      mnVis.flyBills.push({
        x0:p0.x+(Math.random()-0.5)*28,y0:p0.y+(Math.random()-0.5)*28,
        x1:p1.x+(Math.random()-0.5)*28,y1:p1.y+(Math.random()-0.5)*28,
        bg:b.bg,bd:b.bd,tx:b.tx,lbl:sym+b.v,
        t:-bi*0.07,dur:0.78,rot0:(Math.random()-0.5)*0.8,spin:(Math.random()>0.5?1:-1)*2.4
      });
    });
    if(fx.txt){
      const r=mnTileRect(fx.tileIdx??0);
      mnVis.floats.push({x:r.cx,y:r.cy-16,txt:fx.txt,col:fx.kind==="jackpot"?"#fef08a":"#86efac",life:1.35});
    }
  }else if(fx.kind==="house"){
    MN_SFX.play("house");
    mnVis.houseDrops.push({tileIdx:fx.tileIdx,t:0});
    const r=mnTileRect(fx.tileIdx??0);
    mnVis.floats.push({x:r.cx,y:r.cy-18,txt:fx.txt||"🏠 +HOUSE",col:"#86efac",life:1.1});
  }else if(fx.kind==="card"){
    MN_SFX.play("card");
  }else if(fx.kind==="jail"){
    MN_SFX.play("jail");
    const r=mnTileRect(10);
    mnVis.floats.push({x:r.cx,y:r.cy-20,txt:"🚔 JAIL!",col:"#fca5a5",life:1.3});
  }
}

function mnLoop(ts){
  if(mnScreen!=="off-play"&&mnScreen!=="on-play"){mnRaf=0;return false;}
  try{
    if(!mnLastTs)mnLastTs=ts;
    const dt=Math.min(0.05,Math.max(0.001,(ts-mnLastTs)/1000));
    mnLastTs=ts;

    if(mnState){
      mnTriggerMoveAnimIfNeeded(mnState);
      mnTriggerFxIfNeeded(mnState);
      mnVis.flyBills=(mnVis.flyBills||[]).filter(fb=>{fb.t+=dt;return fb.t<fb.dur;});
      mnVis.houseDrops=(mnVis.houseDrops||[]).filter(hd=>{hd.t+=dt*2.4;return hd.t<1;});
      mnVis.floats=(mnVis.floats||[]).filter(fl=>{fl.life-=dt;fl.y-=32*dt;return fl.life>0;});
      if(mnVis.diceRollT>0){
        mnVis.diceRollT=Math.max(0,mnVis.diceRollT-dt);
      }else if(mnVis.animating){
        const HOP_DUR=0.22;
        mnVis.hopT+=dt/HOP_DUR;
        if(mnVis.hopT>=1){
          mnVis.hopT=0;
          mnVis.stepIdx++;
          MN_SFX.play("hop");
          if(mnVis.stepIdx>=mnVis.path.length-1){
            mnVis.animating=false;
            mnUpdatePlayUi(false); // Slides Action Drawer cleanly back in on landing!
            mnScheduleAiIfNeeded();
          }
        }
        if(mnVis.animating){
          const a=mnTileRect(mnVis.path[mnVis.stepIdx]);
          const b=mnTileRect(mnVis.path[Math.min(mnVis.stepIdx+1,mnVis.path.length-1)]);
          const u=mnVis.hopT;
          mnVis.curPos[mnVis.animPid]={
            x:a.cx+(b.cx-a.cx)*u,
            y:a.cy+(b.cy-a.cy)*u,
            z:Math.sin(u*Math.PI)*34
          };
        }
      }

      const tEl=document.getElementById("mn-turn-timer");
      if(mnState.phase==="playing"&&(mnState.rules?.turnSec||0)>0&&mnState.turnDeadline&&!mnState.trade&&mnState.turnStep!=="auction"){
        const remMs=Math.max(0,mnState.turnDeadline-Date.now());
        const remS=Math.ceil(remMs/1000);
        if(tEl){
          tEl.style.display="inline-flex";
          tEl.textContent="⏱️ "+remS+"s";
          tEl.classList.toggle("low",remS<=10);
        }
        const isAuth=(!mnRoom||mnHost);
        const curId=mnCurPid(mnState),curP=mnState.players?.[curId];
        if(remMs<=0&&isAuth&&!mnVis.animating&&curP&&!curP.ai&&!curP.bankrupt){
          const tKey=mnState.turnDeadline+"_"+mnState.turnStep+"_"+curId;
          if(mnLastTimeoutKey!==tKey){
            mnLastTimeoutKey=tKey;
            if(mnState.turnStep==="roll")mnDispatchAction({type:"roll",byUid:curId});
            else if(mnState.turnStep==="buy")mnDispatchAction({type:"pass",byUid:curId});
            else if(mnState.turnStep==="card")mnDispatchAction({type:"card-ack",byUid:curId});
            else if(mnState.turnStep==="done")mnDispatchAction({type:"end-turn",byUid:curId});
            else if(mnState.turnStep==="debt"){
              mnAiAutoLiquidate(mnState,curId,mnState.debt?.amt||0);
              if(curP.cash>=(mnState.debt?.amt||0))mnDispatchAction({type:"debt-pay",byUid:curId});
              else mnDispatchAction({type:"debt-bankrupt",byUid:curId});
            }
          }
        }
      }else if(tEl){tEl.style.display="none";}

      const cv=document.getElementById("mn-canvas");
      if(cv){
        const dpr=Math.min(2,window.devicePixelRatio||1);
        const W=cv.clientWidth||window.innerWidth,H=cv.clientHeight||window.innerHeight;
        if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);}
        const ctx=cv.getContext("2d");
        ctx.save();ctx.scale(dpr,dpr);
        if(mnIsMeTv())mnDrawTvCanvas(ctx,W,H,mnState,ts/1000);
        else mnDrawControllerCanvas(ctx,W,H,mnState,ts/1000);
        ctx.restore();
      }
    }
  }catch(e){console.warn("mnLoop:",e);}
  if(mnScreen!=="off-play"&&mnScreen!=="on-play"){mnRaf=0;return false;}
}

// ------------------------------------------------------------------
// Action Dispatch (Offline + Online via bgState / bgAction) + Smart AI
// ------------------------------------------------------------------
async function mnDispatchAction(act){
  if(!mnState||mnState.phase==="ended")return;
  const fullAct={...act,byUid:act.byUid||mnMyId(),ts:Date.now()};
  if(!mnRoom){
    if(mnApplyAction(mnState,fullAct)){
      mnTriggerMoveAnimIfNeeded(mnState);
      mnUpdatePlayUi(false);
      mnScheduleAiIfNeeded();
    }
    return;
  }
  if(mnHost){
    const next=JSON.parse(JSON.stringify(mnState));
    if(mnApplyAction(next,fullAct)){
      await set(mnR("bgState"),next);
    }
    return;
  }
  await set(mnR("bgAction"),fullAct);
}

function mnAiEvalTrade(st,tr){
  const ai=st.players[tr.to];if(!ai)return false;
  const valProps=(arr,forPid)=>arr.reduce((sum,i)=>{
    const tl=MN_TILES[i];if(!tl||!tl.p)return sum;
    let v=st.mortgaged?.[i]?(tl.p*0.55):tl.p;
    if(tl.g){
      const ownedInGrp=mnGroupTiles(tl.g).filter(t=>st.owners?.[t.i]===forPid).length;
      if(ownedInGrp>=MN_GROUPS[tl.g].cnt-1)v*=1.45; // Values completing a color set!
    }
    return sum+v;
  },0);
  const gain=valProps(tr.offerProps||[],tr.to)+(+tr.offerCash||0)+(+tr.offerGoojf||0)*55;
  const give=valProps(tr.reqProps||[],tr.to)+(+tr.reqCash||0)+(+tr.reqGoojf||0)*55;
  return gain>=give*0.95&&gain>0;
}

function mnScheduleAiIfNeeded(){
  mnStopAi();
  if(!mnState||mnState.phase==="ended"||mnVis.animating)return;
  if(mnRoom&&!mnHost)return;

  // 1. AI responding to an incoming Trade Offer!
  if(mnState.trade){
    const tgt=mnState.players?.[mnState.trade.to];
    if(tgt&&tgt.ai&&!tgt.bankrupt){
      mnAiTimer=setTimeout(()=>{
        if(!mnState||!mnState.trade)return;
        const ok=mnAiEvalTrade(mnState,mnState.trade);
        mnDispatchAction({type:ok?"trade-accept":"trade-decline",byUid:tgt.id});
      },950);
    }
    return;
  }

  // 2. AI participating in a Live Auction!
  if(mnState.turnStep==="auction"&&mnState.auction){
    const auc=mnState.auction;
    const aiBidders=auc.activeOrder.filter(id=>{
      const pl=mnState.players?.[id];
      return pl&&pl.ai&&!pl.bankrupt&&!auc.passed?.[id]&&id!==auc.highBidder;
    });
    if(aiBidders.length){
      const bidderId=aiBidders[0];
      mnAiTimer=setTimeout(()=>{
        if(!mnState||mnState.turnStep!=="auction"||!mnState.auction)return;
        const a=mnState.auction,pl=mnState.players?.[bidderId],tile=MN_TILES[a.tileIdx];
        if(!pl||!tile||a.passed?.[bidderId]||a.highBidder===bidderId)return;
        let maxWilling=Math.floor((tile.p||150)*(0.82+Math.random()*0.25));
        if(tile.g&&mnGroupTiles(tile.g).filter(t=>mnState.owners?.[t.i]===bidderId).length>=MN_GROUPS[tile.g].cnt-1){
          maxWilling=Math.floor((tile.p||150)*1.3);
        }
        maxWilling=Math.min(maxWilling,Math.max(0,pl.cash-120));
        const nextBid=a.highBidder?(a.highBid+10):10;
        if(nextBid<=maxWilling)mnDispatchAction({type:"auc-bid",inc:10,byUid:bidderId});
        else mnDispatchAction({type:"auc-pass",byUid:bidderId});
      },780);
    }
    return;
  }

  // 3. Regular AI Turn (Roll -> Buy/Auction -> Build Evenly -> End Turn)
  const pid=mnCurPid(mnState),p=mnState.players?.[pid];
  if(!p||!p.ai||p.bankrupt)return;
  mnAiTimer=setTimeout(()=>{
    if(!mnState||mnState.phase==="ended"||mnVis.animating||mnState.trade)return;
    const cur=mnCurPid(mnState),pl=mnState.players?.[cur];
    if(!pl||!pl.ai)return;
    if(mnState.turnStep==="roll"){
      if(pl.inJail&&pl.goojf>0)mnDispatchAction({type:"jail-card",byUid:cur});
      else if(pl.inJail&&pl.cash>350)mnDispatchAction({type:"jail-pay",byUid:cur});
      else mnDispatchAction({type:"roll",byUid:cur});
    }else if(mnState.turnStep==="buy"){
      const tile=MN_TILES[pl.pos];
      if(tile&&pl.cash>=tile.p+110)mnDispatchAction({type:"buy",byUid:cur});
      else mnDispatchAction({type:"pass",byUid:cur});
    }else if(mnState.turnStep==="card"){
      mnDispatchAction({type:"card-ack",byUid:cur});
    }else if(mnState.turnStep==="done"){
      const unmortTile=mnOwnedBy(mnState,cur).find(i=>{
        const chk=mnCanUnmortgage(mnState,cur,i);
        return chk.ok&&pl.cash>=chk.cost+260;
      });
      if(unmortTile!=null){mnDispatchAction({type:"unmortgage",tileIdx:unmortTile,byUid:cur});return;}
      const buildTile=mnOwnedBy(mnState,cur).find(i=>{
        const chk=mnCanBuildHouse(mnState,cur,i);
        return chk.ok&&pl.cash>=chk.cost+220;
      });
      if(buildTile!=null){mnDispatchAction({type:"build-house",tileIdx:buildTile,byUid:cur});return;}
      const lastCd=mnState.aiTradeCd?.[cur]||0;
      if(Date.now()-lastCd>45000&&!mnState.trade){
        for(const gKey of Object.keys(MN_GROUPS)){
          const gTiles=mnGroupTiles(gKey);
          const myInG=gTiles.filter(t=>mnState.owners?.[t.i]===cur);
          const miss=gTiles.filter(t=>mnState.owners?.[t.i]&&mnState.owners[t.i]!==cur&&!mnGroupHasHouses(mnState,gKey));
          if(myInG.length===gTiles.length-1&&miss.length===1){
            const wantTi=miss[0].i,tgtId=mnState.owners[wantTi];
            const offerAmt=Math.min(pl.cash-180,Math.round((miss[0].p||150)*1.35/10)*10);
            if(tgtId&&!mnState.players?.[tgtId]?.bankrupt&&offerAmt>=60){
              if(!mnState.aiTradeCd)mnState.aiTradeCd={};
              mnState.aiTradeCd[cur]=Date.now();
              mnDispatchAction({type:"trade-propose",byUid:cur,trade:{to:tgtId,offerProps:[],offerCash:offerAmt,offerGoojf:0,reqProps:[wantTi],reqCash:0,reqGoojf:0}});
              return;
            }
          }
        }
      }
      mnDispatchAction({type:"end-turn",byUid:cur});
    }
  },820);
}

// ------------------------------------------------------------------
// Offline & Online Launchers (Uses Existing Firebase Rules: meta, players, bgState, bgAction!)
// ------------------------------------------------------------------
function mnStartOffline(){
  mnStopLoop();mnStopAi();mnMountedShell="";
  const meName=(typeof H.savedProfile!=="undefined"&&H.savedProfile?.name)?H.savedProfile.name:"You";
  const aiNames=["Milo","Nova","Kira"];
  const others=MN_TOKENS.map(t=>t.id).filter(id=>id!==mnSetup.myToken);
  const pls=[{id:"me",name:meName,token:mnSetup.myToken,ai:false}];
  const cnt=Math.max(1,Math.min(3,+mnSetup.aiCount||3));
  for(let i=0;i<cnt;i++)pls.push({id:"ai"+i,name:aiNames[i],token:others[i%others.length],ai:true});
  mnState=mnApplyQuickStartIfEnabled(mnCreateMatch(pls,{theme:mnSetup.theme,startCash:mnSetup.startCash,freeParkingPot:mnSetup.freeParkingPot,doubleGo:mnSetup.doubleGo,quickStart:mnSetup.quickStart,speedDie:mnSetup.speedDie,turnSec:mnSetup.turnSec}));
  const r0=mnTileRect(0);mnVis.camX=r0.cx;mnVis.camY=r0.cy;mnVis.camAng=0;mnVis.lastMoveSeq=mnState.moveSeq;
  mnScreen="off-play";
  mnRender();
}

async function mnOnCreate(){
  if(!H.uid)throw Error("Signing in — wait 1 second and tap again.");
  const p=await getProfile();
  let code=CHIF.utils.roomCode();
  while((await get(ref(db,"rooms/"+code+"/meta"))).exists()){
    code=CHIF.utils.roomCode();
  }
  const autoTv=(typeof chifIsTvDevice==="function"&&chifIsTvDevice())?H.uid:"";
  await set(ref(db,"rooms/"+code+"/meta"),{
    gameType:"monopoly",hostUid:H.uid,theme:mnSetup.theme||"london",startCash:mnSetup.startCash||1500,
    rules:{freeParkingPot:mnSetup.freeParkingPot!==false,doubleGo:mnSetup.doubleGo!==false,quickStart:Boolean(mnSetup.quickStart),speedDie:Boolean(mnSetup.speedDie),turnSec:+mnSetup.turnSec||0},
    tvUid:autoTv,tvFocus:"tv-only",tokens:{[H.uid]:mnSetup.myToken||"hat"},createdAt:Date.now()
  });
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  await set(ref(db,"rooms/"+code+"/bgState"),{hostUid:H.uid,game:"monopoly",phase:"waiting",matchId:Date.now()});
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("monopoly",code,true,p);
  try{if(typeof chifStatsTrackRoom==="function")chifStatsTrackRoom("monopoly","create")}catch(_){}
  await mnOnSync(code,true);
}

async function mnOnJoin(rawCode){
  const domVal=document.getElementById("mn-join-code")?.value||"";
  const code=String(rawCode||domVal||mnJoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  return await chifSmartDirectJoin(code,"monopoly");
}

async function mnHostStartMatch(){
  if(!mnRoom||!mnHost)return;
  const ids=mnOnActiveIds().slice(0,8);
  if(ids.length<1){mnErr="At least 1 player phone must join to start!";mnRender();return}
  const tokMap=mnMeta.tokens||{};
  const pls=ids.map((id,i)=>({
    id,name:mnPlayers[id]?.name||("Player "+(i+1)),
    token:tokMap[id]||MN_TOKENS[i%MN_TOKENS.length].id,ai:false
  }));
  if(pls.length===1){
    const other=MN_TOKENS.find(t=>t.id!==pls[0].token)||MN_TOKENS[1];
    pls.push({id:"ai0",name:"Bot "+other.name,token:other.id,ai:true});
  }
  const rls=mnMeta.rules||{};const initSt=mnApplyQuickStartIfEnabled(mnCreateMatch(pls,{theme:mnMeta.theme||"london",startCash:+mnMeta.startCash||1500,freeParkingPot:rls.freeParkingPot!==false,doubleGo:rls.doubleGo!==false,quickStart:Boolean(rls.quickStart),speedDie:Boolean(rls.speedDie),turnSec:+rls.turnSec||0}));
  await remove(mnR("bgAction")).catch(()=>{});
  await set(mnR("bgState"),initSt);
}

async function mnOnSync(code,isHost){
  mnStopLoop();mnStopAi();mnStopOnline();
  mnRoom=code;mnHost=isHost;mnErr="";mnScreen="on-lobby";mnMountedShell="";
  mnUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="monopoly"){mnOpenGame();return}
    const prevTv=String(mnMeta?.tvUid||"");
    mnMeta=s.val()||{};mnHost=(mnMeta.hostUid===H.uid);
    if(mnScreen==="on-lobby")queueDraw("mn",mnRender);
    else if(mnScreen==="on-play"){
      if(prevTv!==String(mnMeta?.tvUid||"")){mnMountedShell="";queueDraw("mn",mnRender);}
      else mnUpdatePlayUi(false);
    }
  }));
  mnUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    mnPlayers=chifActivePlayersMap(s.val());
    if(mnScreen==="on-lobby")queueDraw("mn",mnRender);
  }));
  mnUn.push(onValue(ref(db,"rooms/"+code+"/bgAction"),s=>{
    if(!mnHost||!s.exists())return;
    const act=s.val();if(!act||!act.type)return;
    remove(mnR("bgAction")).catch(()=>{});
    if(act.type==="mn_start"){mnHostStartMatch().catch(()=>{});return;}
    if(act.type==="mn_lobby"){update(mnR("bgState"),{phase:"waiting"}).catch(()=>{});return;}
    if(mnState&&mnState.phase==="playing"){
      const next=JSON.parse(JSON.stringify(mnState));
      if(mnApplyAction(next,act))set(mnR("bgState"),next).catch(()=>{});
    }
  }));
  mnUn.push(onValue(ref(db,"rooms/"+code+"/bgState"),s=>{
    if(!s.exists()){mnScreen="on-lobby";mnMountedShell="";queueDraw("mn",mnRender);return}
    const st=s.val()||{};
    if(st.phase==="closed"){clearSession();mnStopOnline();mnOpenGame();mnErr="Host closed the Chifopoly room.";mnRender();return;}
    if(st.phase==="waiting"){mnStopLoop();mnStopAi();mnState=null;mnScreen="on-lobby";mnMountedShell="";queueDraw("mn",mnRender);return;}
    if(st.phase==="playing"||st.phase==="ended"){
      const wasLobby=(mnScreen!=="on-play");
      mnScreen="on-play";
      st.order=Array.isArray(st.order)?st.order:Object.values(st.order||{});
      st.dice=Array.isArray(st.dice)?st.dice:[3,4];
      st.owners=st.owners||{};st.houses=st.houses||{};st.mortgaged=st.mortgaged||{};
      if(st.auction){st.auction.passed=st.auction.passed||{};st.auction.activeOrder=Array.isArray(st.auction.activeOrder)?st.auction.activeOrder:Object.values(st.auction.activeOrder||{});}
      if(st.trade){st.trade.offerProps=Array.isArray(st.trade.offerProps)?st.trade.offerProps:Object.values(st.trade.offerProps||{});st.trade.reqProps=Array.isArray(st.trade.reqProps)?st.trade.reqProps:Object.values(st.trade.reqProps||{});}
      mnState=st;
      mnTriggerMoveAnimIfNeeded(st);
      if(wasLobby){mnMountedShell="";queueDraw("mn",mnRender);}
      else mnUpdatePlayUi(false);
      mnScheduleAiIfNeeded();
    }
  }));
}

async function mnOnLeave(){
  const wasHost=mnHost,rCode=mnRoom;
  clearSession();stopPresence();mnStopAll();
  if(rCode){
    try{
      if(wasHost)await update(ref(db,"rooms/"+rCode+"/bgState"),{phase:"closed"});
      await remove(ref(db,"rooms/"+rCode+"/players/"+H.uid));
    }catch(_){}
  }
  mnReturnHub();
}

// ------------------------------------------------------------------
// UI Builders: Ivory Dice, Fanned Banknotes Wallet, Auto-Hiding Action Drawer, Deeds Modal
// ------------------------------------------------------------------
const MN_PIP_MAP={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
function mnDieHtml(val,isRed=false,rolling=false){
  const on=new Set(MN_PIP_MAP[val]||[4]);
  let h='<div class="mn-die '+(isRed?'red':'')+' '+(rolling?'rolling':'')+'">';
  for(let i=0;i<9;i++)h+='<span class="mn-pip '+(on.has(i)?'on':'')+'"></span>';
  return h+'</div>';
}

function mnDeedCardHtml(st,tileIdx){
  const tile=MN_TILES[tileIdx],s=mnSym(st),name=mnTileName(st,tileIdx);
  if(!tile)return "";
  if(tile.t==="prop"){
    const g=MN_GROUPS[tile.g];
    return '<div class="mn-deed">'
      +'<div class="mn-deed-bar '+(g.light?'light':'')+'" style="background:'+g.col+'">'+bgEsc(name)+'</div>'
      +'<div class="mn-deed-body">'
        +'<div class="mn-deed-row"><span>Price</span><b>'+s+tile.p+'</b></div>'
        +'<div class="mn-deed-row"><span>Base Rent</span><b>'+s+tile.r[0]+'</b></div>'
        +'<div class="mn-deed-row"><span>Full Set (2×)</span><b>'+s+(tile.r[0]*2)+'</b></div>'
        +'<div class="mn-deed-row"><span>With 1–4 Houses</span><b>'+s+tile.r[1]+'–'+s+tile.r[4]+'</b></div>'
        +'<div class="mn-deed-row"><span>With Hotel 🏨</span><b>'+s+tile.r[5]+'</b></div>'
      +'</div></div>';
  }
  if(tile.t==="station"){
    return '<div class="mn-deed"><div class="mn-deed-bar" style="background:#1e293b">🚂 '+bgEsc(name)+'</div>'
      +'<div class="mn-deed-body">'
        +'<div class="mn-deed-row"><span>Price</span><b>'+s+'200</b></div>'
        +'<div class="mn-deed-row"><span>1 / 2 / 3 / 4 Stations</span><b>'+s+'25 / 50 / 100 / 200</b></div>'
      +'</div></div>';
  }
  if(tile.t==="util"){
    return '<div class="mn-deed"><div class="mn-deed-bar light" style="background:#bae6fd">'+(tile.u==="elec"?'💡 ':'🚰 ')+bgEsc(name)+'</div>'
      +'<div class="mn-deed-body">'
        +'<div class="mn-deed-row"><span>Price</span><b>'+s+'150</b></div>'
        +'<div class="mn-deed-row"><span>1 Utility</span><b>4× Dice Roll</b></div>'
        +'<div class="mn-deed-row"><span>Both Utilities</span><b>10× Dice Roll</b></div>'
      +'</div></div>';
  }
  return "";
}

function mnTradeSummaryHtml(st,tr){
  const s=mnSym(st),pF=st.players?.[tr.from],pT=st.players?.[tr.to];
  const fmtSide=(props,cash,goojf)=>{
    const bits=[];
    if(cash>0)bits.push(s+cash);
    (props||[]).forEach(i=>bits.push(mnTileName(st,i)));
    if(goojf>0)bits.push("🎟️ ×"+goojf);
    return bits.length?bits.join(" + "):"Nothing";
  };
  return '<div class="mn-trade-summary">'
    +'<b>'+bgEsc(pF?.name||"Player")+' offers:</b> '+bgEsc(fmtSide(tr.offerProps,+tr.offerCash||0,+tr.offerGoojf||0))+'<br>'
    +'<b>For '+bgEsc(pT?.name||"Player")+'’s:</b> '+bgEsc(fmtSide(tr.reqProps,+tr.reqCash||0,+tr.reqGoojf||0))
  +'</div>';
}

function mnCtrlOverlayInnerHtml(st){
  if(!st)return "";
  const myId=mnMyId(),me=st.players?.[myId],curId=mnCurPid(st),curPl=st.players?.[curId];
  const isMyTurn=(curId===myId&&!me?.bankrupt&&st.phase==="playing");
  const isAuction=(st.turnStep==="auction"&&Boolean(st.auction));
  const isTradeForMe=Boolean(st.trade&&(st.trade.to===myId||st.trade.from===myId));
  const isMyDebt=(st.turnStep==="debt"&&st.debt&&st.debt.pid===myId);
  const canRoll=(isMyTurn&&st.turnStep==="roll"&&!st.trade&&!mnVis.animating);
  const s=mnSym(st),rolling=mnVis.diceRollT>0;
  const bills=me?mnBreakdownCash(me.cash,true):[];
  const myDeeds=me?mnOwnedBy(st,myId):[];
  const canManage=((isMyTurn&&(st.turnStep==="roll"||st.turnStep==="done"))||isMyDebt)&&!st.trade&&!mnVis.animating;
  const hideDrawer=mnVis.animating||(st.phase==="playing"&&!isMyTurn&&!st.activeCard&&!isAuction&&!isTradeForMe&&!isMyDebt);

  let actTitle="ACTION BAR",actBody="",actBtns="";
  if(st.phase==="ended"){
    const w=st.players?.[st.winnerId];
    actTitle="👑 MATCH OVER";
    actBody='<div class="mn-act-note"><b>'+bgEsc(w?.name||"Winner")+'</b> wins CHIFOPOLY!</div>';
    actBtns='<button type="button" class="mn-btn gold" data-mn="rematch">🔄 New Match</button>';
  }else if(st.trade){
    const tr=st.trade;
    actTitle="🤝 NEGOTIATION";
    actBody=mnTradeSummaryHtml(st,tr);
    if(tr.to===myId){
      actBtns='<button type="button" class="mn-btn" data-mn="act-trade-accept">✅ Accept Deal</button>'
        +'<div class="mn-act-grid2">'
          +'<button type="button" class="mn-btn gold" style="font-size:12px;padding:9px" data-mn="trade-counter">🔄 Counter</button>'
          +'<button type="button" class="mn-btn red" style="font-size:12px;padding:9px" data-mn="act-trade-decline">✕ Decline</button>'
        +'</div>';
    }else if(tr.from===myId){
      actBtns='<div class="mn-act-note">Waiting for <b>'+bgEsc(st.players?.[tr.to]?.name||"Player")+'</b>…</div>'
        +'<button type="button" class="mn-btn slate" data-mn="act-trade-cancel">✕ Cancel Offer</button>';
    }else{
      actBtns='<div class="mn-act-note"><b>'+bgEsc(st.players?.[tr.from]?.name||"")+'</b> &amp; <b>'+bgEsc(st.players?.[tr.to]?.name||"")+'</b> are negotiating…</div>';
    }
  }else if(isAuction){
    const auc=st.auction,leadP=auc.highBidder?st.players?.[auc.highBidder]:null;
    const iPassed=Boolean(auc.passed?.[myId]||me?.bankrupt);
    const iLead=(auc.highBidder===myId);
    const baseBid=auc.highBidder?auc.highBid:0;
    actTitle="🔨 LIVE AUCTION";
    actBody='<div class="mn-auc-box">'
        +'<div style="font-size:12.5px;font-weight:950;color:#fff">'+bgEsc(mnTileName(st,auc.tileIdx))+'</div>'
        +'<div class="mn-auc-price">'+s+(auc.highBid||10)+'</div>'
        +'<div class="mn-auc-lead">'+(leadP?('Leading: '+mnTok(leadP.token).ico+' '+bgEsc(leadP.name)):'Opening Bid: '+s+'10')+'</div>'
        +'<div class="mn-auc-bidders">'+auc.activeOrder.map(id=>{
          const bp=st.players?.[id];if(!bp)return "";
          return '<span class="mn-auc-chip '+(auc.highBidder===id?'lead':(auc.passed?.[id]?'out':''))+'">'+mnTok(bp.token).ico+' '+bgEsc(bp.name.slice(0,7))+'</span>';
        }).join("")+'</div>'
      +'</div>';
    if(iPassed){
      actBtns='<div class="mn-act-note">You passed. Watching final bids…</div>';
    }else{
      actBtns='<div class="mn-bid-row">'
          +[10,50,100].map(inc=>{
            const nextV=baseBid+inc;
            return '<button type="button" class="mn-btn gold" style="padding:8px 4px;font-size:12px" data-mn="act-bid" data-v="'+inc+'" '+(me.cash<nextV||iLead?'disabled':'')+'>+'+s+inc+'</button>';
          }).join("")
        +'</div>'
        +'<button type="button" class="mn-btn red" style="padding:9px;font-size:13px" data-mn="act-auc-pass" '+(iLead?'disabled':'')+'>✋ Pass / Drop Out</button>'
        +((!mnRoom||mnHost)&&auc.highBidder?'<button type="button" class="mn-btn slate" style="padding:7px;font-size:11.5px" data-mn="act-auc-hammer">🔨 Hammer Sold Now</button>':'');
    }
  }else if(isMyDebt){
    const d=st.debt,shortBy=Math.max(0,d.amt-(me?.cash||0));
    actTitle="🚨 DEBT RESCUE";
    actBody='<div class="mn-debt-alert">You owe '+s+d.amt+' ('+bgEsc(d.reason)+')!<br>'+(shortBy>0?('Raise '+s+shortBy+' more to pay!'):'You have enough cash now!')+'</div>';
    actBtns='<button type="button" class="mn-btn" data-mn="act-debt-pay" '+(shortBy>0?'disabled':'')+'>💸 Pay '+s+d.amt+' Debt</button>'
      +'<div class="mn-act-grid2">'
        +'<button type="button" class="mn-btn gold" style="font-size:12px;padding:8px" data-mn="deeds-open">🏦 Sell/Mortgage</button>'
        +'<button type="button" class="mn-btn blue" style="font-size:12px;padding:8px" data-mn="trade-open">🤝 Trade</button>'
      +'</div>'
      +'<button type="button" class="mn-btn red" style="padding:8px;font-size:12px" data-mn="act-debt-bankrupt">💀 Declare Bankruptcy</button>';
  }else if(st.activeCard){
    const isCh=(st.activeCard.deck==="chance");
    actTitle=isCh?"❓ CHANCE":"💰 COMMUNITY CHEST";
    actBody='<div class="mn-card-pop '+(isCh?'':'chest')+'"><small>'+(isCh?'CHANCE CARD':'COMMUNITY CHEST')+'</small><p>'+bgEsc(st.activeCard.txt)+'</p></div>';
    if(isMyTurn)actBtns='<button type="button" class="mn-btn gold" data-mn="act-card">Continue ▶</button>';
    else actBtns='<div class="mn-act-note">Waiting for <b>'+bgEsc(curPl?.name||"")+'</b>…</div>';
  }else if(isMyTurn&&st.turnStep==="roll"){
    actTitle=me?.inJail?"🔒 IN JAIL":"🎲 YOUR TURN";
    actBody='<div class="mn-act-note">'+(me?.inJail?'Roll doubles to escape Jail, pay '+s+'50 bail, or use a card!':'Tap the <b>Ivory Dice</b> up top, or manage Houses &amp; Trades first!')+'</div>';
    actBtns=(me?.inJail
        ?('<button type="button" class="mn-btn" data-mn="act-roll">🎲 Roll for Doubles</button>'
          +'<div class="mn-act-grid2">'
            +'<button type="button" class="mn-btn gold" style="font-size:12px;padding:8px" data-mn="act-jail-pay" '+(me.cash<50?'disabled':'')+'>💸 Pay '+s+'50</button>'
            +'<button type="button" class="mn-btn blue" style="font-size:12px;padding:8px" data-mn="act-jail-card" '+(me.goojf<1?'disabled':'')+'>🎟️ Card ('+(me.goojf||0)+')</button>'
          +'</div>')
        :'<button type="button" class="mn-btn" data-mn="act-roll">🎲 Roll Dice</button>')
      +'<div class="mn-act-grid2">'
        +'<button type="button" class="mn-btn slate" style="font-size:11.5px;padding:7px" data-mn="deeds-open">🏗️ Build / Mort</button>'
        +'<button type="button" class="mn-btn slate" style="font-size:11.5px;padding:7px" data-mn="trade-open">🤝 Trade</button>'
      +'</div>';
  }else if(isMyTurn&&st.turnStep==="buy"){
    const tile=MN_TILES[me.pos];
    actTitle="🏠 FOR SALE";
    actBody=mnDeedCardHtml(st,me.pos,false);
    actBtns='<button type="button" class="mn-btn" data-mn="act-buy" '+(me.cash<tile.p?'disabled':'')+'>💵 Buy for '+s+tile.p+'</button>'
      +'<button type="button" class="mn-btn gold" data-mn="act-pass">🔨 Send to Auction</button>';
  }else if(isMyTurn&&st.turnStep==="done"){
    actTitle="✅ LANDED";
    actBody='<div class="mn-act-note">'+bgEsc(st.lastEvent)+'</div>';
    actBtns='<div class="mn-act-grid2">'
        +'<button type="button" class="mn-btn slate" style="font-size:11.5px;padding:8px" data-mn="deeds-open">🏗️ Build / Mort</button>'
        +'<button type="button" class="mn-btn blue" style="font-size:11.5px;padding:8px" data-mn="trade-open">🤝 Trade</button>'
      +'</div>'
      +'<button type="button" class="mn-btn '+(st.canRollAgain?'gold':'red')+'" data-mn="act-end">'+(st.canRollAgain?'🎲 Roll Doubles Again!':'End Turn ▶')+'</button>';
  }else{
    actTitle="👀 WATCHING";
    actBody='<div class="mn-act-note"><b>'+bgEsc(curPl?.name||"Player")+'</b>’s turn.<br>'+bgEsc(st.lastEvent)+'</div>';
  }

  const speedDieHtml=st.rules?.speedDie?'<div class="mn-die speed '+(rolling?'rolling':'')+'">'+(st.speedDieVal||'⚡')+'</div>':'';
  const landedSub=(isAuction?('AUCTION: '+mnTileName(st,st.auction.tileIdx)):(st.trade?'TRADE OFFER':('YOU LANDED ON '+mnTileName(st,curPl?.pos||0)+'!')));
  return '<div class="mn-ctrl-layer">'
    +'<div class="mn-dice-dock">'
      +'<button type="button" class="mn-dice-btn '+(canRoll?'can-roll':'')+'" data-mn="act-roll" '+(canRoll?'':'disabled')+'>'
        +mnDieHtml(st.dice[0]||1,false,rolling)+mnDieHtml(st.dice[1]||1,true,rolling)+speedDieHtml
      +'</button>'
      +'<span class="mn-dice-lbl">'+(canRoll?'🎲 TAP DICE TO ROLL':(rolling?'Rolling…':(isAuction?'🔨 AUCTION LIVE!':(st.trade?'🤝 TRADE OFFER':(isMyTurn?'★ YOUR TURN · Total '+(st.dice[0]+st.dice[1]):(mnTok(curPl?.token).ico+' '+bgEsc(curPl?.name||"")+'’s Turn'))))))+'</span>'
      +'<span id="mn-turn-timer" class="mn-timer-pill" style="display:none">⏱️</span>'
    +'</div>'
    +(me?('<div class="mn-wallet">'
        +'<div class="mn-w-head">'
          +'<span class="mn-w-tok">💵 MY CASH:</span>'
          +'<span class="mn-w-cash">'+s+me.cash.toLocaleString()+'</span>'
        +'</div>'
        +'<div class="mn-bills-stack">'
          +bills.map(b=>'<div class="mn-bill '+(b.cnt<=0?'zero':'')+'" style="--b-bg:'+b.bg+';--b-bg2:'+(b.bg2||b.bg)+';--b-bd:'+b.bd+';--b-tx:'+b.tx+'"><span class="b-cor">'+b.v+'</span><span class="b-med">'+b.v+'</span><span class="b-cnt">'+(b.cnt>0?('×'+b.cnt):'0')+'</span></div>').join("")
        +'</div>'
        +'<div class="mn-w-foot">'
          +'<div class="mn-w-foot2">'
            +'<button type="button" class="mn-w-btn" data-mn="deeds-open">🏠 '+myDeeds.length+(me.inJail?'🔒':'')+'</button>'
            +'<button type="button" class="mn-w-btn" style="border-color:rgba(74,222,128,.6);color:#86efac" data-mn="wealth-open">📊 Net</button>'
          +'</div>'
          +'<button type="button" class="mn-w-btn cam" data-mn="cam-toggle">'+(mnCamFull?'🎥 Street Cam':'🗺️ Full Board')+'</button>'
        +'</div>'
      +'</div>'):'')
    +(mnCamFull?'<div class="mn-peek-hint">👆 Tap any street on the board to inspect its Deed &amp; Rent!</div>'
      :('<div class="mn-style-dock">'
          +(st.rules?.freeParkingPot&&(st.freeParkingCash||0)>0?'<span class="mn-st-btn pot">🚗 '+s+st.freeParkingCash+'</span>':'')
          +'<button type="button" class="mn-st-btn" data-mn="pref-font">Aa: '+mnPref.font+'</button>'
          +'<button type="button" class="mn-st-btn" data-mn="pref-board">🎨 '+mnPref.board+'</button>'
          +'<button type="button" class="mn-st-btn" data-mn="pref-pieces">♟ '+mnPref.pieces+'</button>'
          +'<button type="button" class="mn-st-btn" data-mn="pref-zoom">🔍 '+mnPref.zoom+'</button>'
        +'</div>'))
    +'<div id="mn-action-drawer" class="mn-action-drawer '+(hideDrawer?'hidden-moving':'')+'">'
      +'<div class="mn-act-hdr"><b>ACTION BAR</b><span></span></div>'
      +'<div class="mn-act-inner">'
        +'<div class="mn-act-sub">'+bgEsc(landedSub)+'</div>'
        +actBody
        +'<div class="mn-act-btns">'+actBtns+'</div>'
      +'</div>'
    +'</div>'
  +'</div>';
}

function mnTvOverlayInnerHtml(st){
  if(!st)return "";
  const curPl=st.players?.[mnCurPid(st)],s=mnSym(st);
  let centerPop="";
  if(st.trade){
    centerPop='<div class="mn-tv-center-pop trade"><h4>🤝 LIVE NEGOTIATION</h4>'+mnTradeSummaryHtml(st,st.trade)+'</div>';
  }else if(st.turnStep==="auction"&&st.auction){
    const auc=st.auction,leadP=auc.highBidder?st.players?.[auc.highBidder]:null;
    centerPop='<div class="mn-tv-center-pop auction">'
      +'<h4>🔨 LIVE AUCTION · '+bgEsc(mnTileName(st,auc.tileIdx))+'</h4>'
      +'<div style="font-size:32px;font-weight:1000;color:#991b1b;margin:4px 0">'+s+(auc.highBid||10)+'</div>'
      +'<p style="font-size:13.5px">'+(leadP?('Highest Bidder: '+mnTok(leadP.token).ico+' '+bgEsc(leadP.name)):'Waiting for opening bid on phones…')+'</p>'
    +'</div>';
  }else if(st.activeCard){
    centerPop='<div class="mn-tv-center-pop '+(st.activeCard.deck==="chest"?'chest':'')+'">'
      +'<h4>'+(st.activeCard.deck==="chance"?'❓ CHANCE':'💰 COMMUNITY CHEST')+'</h4>'
      +'<p>'+bgEsc(st.activeCard.txt)+'</p>'
    +'</div>';
  }
  const unowned=MN_TILES.filter(x=>(x.t==="prop"||x.t==="station"||x.t==="util")&&!st.owners?.[x.i]).length;
  return '<div class="mn-tv-top">'
      +'<div class="mn-tv-banner"><b>'+mnTok(curPl?.token).ico+' '+bgEsc(curPl?.name||"")+'</b> · '+bgEsc(st.lastEvent)+'</div>'
      +'<span id="mn-turn-timer" class="mn-timer-pill" style="display:none;font-size:12.5px;padding:6px 12px">⏱️</span>'
      +(st.rules?.freeParkingPot&&(st.freeParkingCash||0)>0?'<span class="mn-pot-pill" style="font-size:12.5px;padding:6px 13px">🚗 Jackpot: '+s+st.freeParkingCash+'</span>':'')
    +'</div>'
    +centerPop
    +'<div class="mn-tv-foot">'
      +'<div class="mn-tv-foot-grp">'
        +'<button type="button" class="mn-st-btn" data-mn="pref-font">Font: '+mnPref.font+'</button>'
        +'<button type="button" class="mn-st-btn" data-mn="pref-board">Board: '+mnPref.board+'</button>'
        +'<button type="button" class="mn-st-btn" data-mn="pref-pieces">Pieces: '+mnPref.pieces+'</button>'
      +'</div>'
      +'<div class="mn-tv-foot-stat">'
        +'<span>🏠 Houses: '+(st.bankHouses??32)+'</span>'
        +'<span>🏨 Hotels: '+(st.bankHotels??12)+'</span>'
        +'<span>📜 Deeds Left: '+unowned+'/28</span>'
      +'</div>'
    +'</div>';
}

function mnDeedsModalHtml(st){
  if(!mnDeedsOpen||!st)return "";
  const myId=mnMyId(),me=st.players?.[myId],deeds=mnOwnedBy(st,myId),s=mnSym(st);
  const canManage=((mnCurPid(st)===myId&&(st.turnStep==="roll"||st.turnStep==="done"))||(st.turnStep==="debt"&&st.debt?.pid===myId))&&!st.trade;
  return '<div class="mn-modal-ov" data-mn="deeds-close"><div class="mn-modal-box" onclick="event.stopPropagation()">'
    +'<div class="row"><h3>🏗️ Property Portfolio ('+deeds.length+')</h3><span style="flex:1"></span>'
      +(canManage?'<button type="button" class="chip on" style="padding:6px 10px;font-size:12px" data-mn="trade-open">🤝 Trade</button>':'')
      +'<button type="button" class="chip" data-mn="deeds-close">Close</button>'
    +'</div>'
    +'<p class="idg-small" style="margin:4px 0 8px">Cash: <b style="color:#4ade80">'+s+(me?.cash||0).toLocaleString()+'</b> · Bank Supply: <b>'+(st.bankHouses??32)+' 🏠</b> / <b>'+(st.bankHotels??12)+' 🏨</b>'+(canManage?'':' · <i>Manage on your turn</i>')+'</p>'
    +(deeds.length
      ?('<div class="mn-deed-grid">'+deeds.map(i=>{
        const tile=MN_TILES[i],h=+(st.houses?.[i]||0),isMort=Boolean(st.mortgaged?.[i]);
        const bChk=mnCanBuildHouse(st,myId,i),sChk=mnCanSellHouse(st,myId,i);
        const mChk=mnCanMortgage(st,myId,i),uChk=mnCanUnmortgage(st,myId,i);
        const hIcons=h>=5?'🏨 HOTEL':(h>0?'🏠'.repeat(h):(isMort?'Bank Mortgaged':'Unimproved'));
        return '<div class="mn-deed '+(isMort?'mortgaged':'')+'">'
          +(isMort?'<div class="mn-mort-stamp">MORTGAGED</div>':'')
          +'<div class="mn-deed-bar '+(tile.g&&MN_GROUPS[tile.g].light?'light':'')+'" style="background:'+(tile.g?MN_GROUPS[tile.g].col:(tile.t==="station"?'#1e293b':'#7dd3fc'))+'">'+bgEsc(mnTileName(st,i))+'</div>'
          +'<div class="mn-deed-houses">'+hIcons+'</div>'
          +'<div class="mn-deed-body">'
            +'<div class="mn-deed-row"><span>Rent Now</span><b>'+s+mnCalcRent(st,i,7)+'</b></div>'
            +(tile.g?'<div class="mn-deed-row"><span>House Cost</span><b>'+s+MN_GROUPS[tile.g].houseCost+'</b></div>':'')
          +'</div>'
          +(canManage
            ?('<div class="mn-deed-acts">'
                +(tile.t==="prop"
                  ?('<button type="button" class="mn-mini-btn" data-mn="act-build" data-v="'+i+'" '+(bChk.ok?'':'disabled title="'+bgEsc(bChk.why)+'"')+'>'+(bChk.isHotel?'+🏨':'+🏠')+' '+s+(MN_GROUPS[tile.g].houseCost)+'</button>'
                    +'<button type="button" class="mn-mini-btn sell" data-mn="act-sell" data-v="'+i+'" '+(sChk.ok?'':'disabled')+'>-🏠 +'+s+Math.floor(MN_GROUPS[tile.g].houseCost/2)+'</button>')
                  :'')
                +(isMort
                  ?'<button type="button" class="mn-mini-btn unmort" style="grid-column:1/3" data-mn="act-unmort" data-v="'+i+'" '+(uChk.ok?'':'disabled')+'>🔓 Unmortgage (-'+s+Math.ceil(tile.p*0.55)+')</button>'
                  :'<button type="button" class="mn-mini-btn mort" style="grid-column:1/3" data-mn="act-mort" data-v="'+i+'" '+(mChk.ok?'':'disabled title="'+bgEsc(mChk.why)+'"')+'>🏦 Mortgage (+'+s+Math.floor(tile.p/2)+')</button>')
              +'</div>')
            :'')
        +'</div>';
      }).join("")+'</div>')
      :'<p class="idg-small" style="margin:12px 0">You don’t own any Title Deeds yet — roll the dice and buy streets!</p>')
  +'</div></div>';
}

function mnTradeModalHtml(st){
  if(!mnTradeOpen||!st)return "";
  const myId=mnMyId(),me=st.players?.[myId],s=mnSym(st);
  const rivals=st.order.filter(id=>id!==myId&&st.players?.[id]&&!st.players[id].bankrupt);
  if(!rivals.length)return "";
  if(!rivals.includes(mnTradeDraft.to))mnTradeDraft.to=rivals[0];
  const tgt=st.players[mnTradeDraft.to];
  const myProps=mnTradeableProps(st,myId),tgtProps=mnTradeableProps(st,tgt.id);

  const calcSideVal=(props,cash,goojf)=>props.reduce((sum,i)=>{
    const tl=MN_TILES[i];return sum+(tl?.p?(st.mortgaged?.[i]?Math.floor(tl.p*0.5):tl.p):0);
  },0)+(+cash||0)+(+goojf||0)*50;

  const myCash=Math.min(me?.cash||0,mnTradeDraft.offerCash||0);
  const tgtCash=Math.min(tgt.cash||0,mnTradeDraft.reqCash||0);
  const offerVal=calcSideVal(mnTradeDraft.offerProps,myCash,mnTradeDraft.offerGoojf);
  const reqVal=calcSideVal(mnTradeDraft.reqProps,tgtCash,mnTradeDraft.reqGoojf);
  const totVal=Math.max(1,offerVal+reqVal);
  const offerPct=Math.round((offerVal/totVal)*100);

  const renderDeedCards=(list,selArr,side)=>list.length
    ?list.map(i=>{
      const tl=MN_TILES[i],col=tl.g?MN_GROUPS[tl.g].col:(tl.t==="station"?"#1e293b":"#38bdf8");
      const on=selArr.includes(i),isM=Boolean(st.mortgaged?.[i]);
      return '<button type="button" class="mn-tdeed '+(on?'on':'')+' '+(isM?'mort':'')+'" data-mn="tr-prop" data-side="'+side+'" data-v="'+i+'">'
        +'<span class="td-bar" style="background:'+col+'"></span>'
        +'<span class="td-nm">'+bgEsc(mnTileName(st,i))+'</span>'
        +'<span class="td-pr">'+(isM?'MORT · ':'')+s+(tl.p||0)+'</span>'
      +'</button>';
    }).join("")
    :'<div class="idg-small" style="padding:10px;text-align:center">No unimproved deeds</div>';

  return '<div class="mn-modal-ov" data-mn="trade-close"><div class="mn-modal-box mn-trade-box" onclick="event.stopPropagation()">'
    +'<div class="row"><h3>🤝 Luxury Trade &amp; Negotiation Desk</h3><span style="flex:1"></span><button type="button" class="chip" data-mn="trade-close">Close</button></div>'
    +'<div class="chips" style="margin:8px 0">'+rivals.map(id=>{
      const rp=st.players[id],dCnt=mnTradeableProps(st,id).length;
      return '<button type="button" class="chip '+(mnTradeDraft.to===id?'on':'')+'" data-mn="tr-to" data-v="'+bgEsc(id)+'">'+mnTok(rp.token).ico+' '+bgEsc(rp.name)+' · '+s+rp.cash+' ('+dCnt+'📜)</button>';
    }).join("")+'</div>'
    +'<div class="mn-trade-cols">'
      +'<div class="mn-trade-col">'
        +'<h4><span>Your Offer</span><span style="color:#4ade80">'+s+(me?.cash||0)+'</span></h4>'
        +'<div class="mn-tdeed-grid">'+renderDeedCards(myProps,mnTradeDraft.offerProps,"o")+'</div>'
        +'<div class="mn-cash-presets">'
          +[50,100,250].map(v=>'<button type="button" class="mn-cp-btn" data-mn="tr-addcash" data-side="o" data-v="'+v+'">+'+s+v+'</button>').join("")
          +'<button type="button" class="mn-cp-btn" data-mn="tr-addcash" data-side="o" data-v="0">Clear</button>'
        +'</div>'
        +'<div class="mn-cash-ctl"><input id="mn-tr-ocash" type="range" min="0" max="'+(me?.cash||0)+'" step="10" value="'+myCash+'"><span id="mn-tr-ocash-v" class="mn-cash-val">'+s+myCash+'</span></div>'
        +((me?.goojf||0)>0?'<button type="button" class="chip '+(mnTradeDraft.offerGoojf>0?'on':'')+'" style="font-size:11px;padding:4px 8px" data-mn="tr-goojf" data-side="o">🎟️ Include Jail Free Card</button>':'')
      +'</div>'
      +'<div class="mn-trade-mid"><span>⇄</span></div>'
      +'<div class="mn-trade-col">'
        +'<h4><span>'+bgEsc(tgt.name)+' Gives</span><span style="color:#38bdf8">'+s+tgt.cash+'</span></h4>'
        +'<div class="mn-tdeed-grid">'+renderDeedCards(tgtProps,mnTradeDraft.reqProps,"r")+'</div>'
        +'<div class="mn-cash-presets">'
          +[50,100,250].map(v=>'<button type="button" class="mn-cp-btn" data-mn="tr-addcash" data-side="r" data-v="'+v+'">+'+s+v+'</button>').join("")
          +'<button type="button" class="mn-cp-btn" data-mn="tr-addcash" data-side="r" data-v="0">Clear</button>'
        +'</div>'
        +'<div class="mn-cash-ctl"><input id="mn-tr-rcash" type="range" min="0" max="'+tgt.cash+'" step="10" value="'+tgtCash+'"><span id="mn-tr-rcash-v" class="mn-cash-val">'+s+tgtCash+'</span></div>'
        +((tgt.goojf||0)>0?'<button type="button" class="chip '+(mnTradeDraft.reqGoojf>0?'on':'')+'" style="font-size:11px;padding:4px 8px" data-mn="tr-goojf" data-side="r">🎟️ Request Jail Free Card</button>':'')
      +'</div>'
    +'</div>'
    +'<div class="mn-fair-bar">'
      +'<div class="mn-fair-top"><span style="color:#86efac">You Give: '+s+offerVal+'</span><span style="color:#fef08a">'+(offerVal===0&&reqVal===0?'Select Deeds or Cash':'Deal Balance')+'</span><span style="color:#7dd3fc">You Get: '+s+reqVal+'</span></div>'
      +'<div class="mn-fair-track"><div class="mn-fair-l" style="width:'+(offerVal+reqVal>0?offerPct:50)+'%"></div><div class="mn-fair-r" style="width:'+(offerVal+reqVal>0?(100-offerPct):50)+'%"></div></div>'
    +'</div>'
    +'<button type="button" class="mn-btn" style="width:100%" data-mn="act-trade-send" '+(offerVal+reqVal>0?'':'disabled')+'>📨 Propose Trade to '+bgEsc(tgt.name)+'</button>'
  +'</div></div>';
}

function mnWealthModalHtml(st){
  if(!st||(!mnWealthOpen&&st.phase!=="ended"))return "";
  const isEnd=(st.phase==="ended"),s=mnSym(st),rows=mnNetWorthRows(st);
  const maxNw=Math.max(1500,...rows.map(r=>r.total));
  const winner=isEnd?st.players?.[st.winnerId]:null;
  const canCtl=(!mnRoom||mnHost||mnIsMeTv());
  const mostDeeds=[...rows].sort((a,b)=>b.deeds-a.deeds)[0];
  const bldEntries=Object.entries(st.stats?.housesBuilt||{}).sort((a,b)=>b[1]-a[1]);
  const topBldP=bldEntries[0]?st.players?.[bldEntries[0][0]]:null;

  return '<div class="mn-modal-ov" data-mn="'+(isEnd?'':'wealth-close')+'"><div class="mn-modal-box" onclick="event.stopPropagation()">'
    +'<div class="row"><h3>'+(isEnd?('👑 '+bgEsc(winner?.name||'Tycoon')+' WINS CHIFOPOLY!'):'📊 Live Net-Worth Leaderboard')+'</h3><span style="flex:1"></span>'
      +(!isEnd?'<button type="button" class="chip" data-mn="wealth-close">Close</button>':'')
    +'</div>'
    +'<div class="mn-nw-legend">'
      +'<span><i style="background:#4ade80"></i>Cash</span>'
      +'<span><i style="background:#38bdf8"></i>Title Deeds</span>'
      +'<span><i style="background:#facc15"></i>Houses &amp; Hotels</span>'
      +'<span>· Turn #'+(st.stats?.turns||1)+'</span>'
    +'</div>'
    +rows.map((r,idx)=>{
      const p=r.p||{};
      const wC=(r.cash/maxNw)*100,wP=(r.propVal/maxNw)*100,wB=(r.buildVal/maxNw)*100;
      return '<div class="mn-nw-row '+(idx===0&&!p.bankrupt?'lead':'')+' '+(p.bankrupt?'out':'')+'">'
        +'<div class="mn-nw-top"><span>'+(idx===0&&!p.bankrupt?'👑 ':'#'+(idx+1)+' ')+mnTok(p.token).ico+' '+bgEsc(p.name||"Player")+(p.bankrupt?' (Bankrupt)':'')+'</span><span style="color:#fef08a">'+s+r.total.toLocaleString()+'</span></div>'
        +'<div class="mn-nw-bar"><div class="mn-nw-seg cash" style="width:'+wC.toFixed(1)+'%"></div><div class="mn-nw-seg prop" style="width:'+wP.toFixed(1)+'%"></div><div class="mn-nw-seg bld" style="width:'+wB.toFixed(1)+'%"></div></div>'
        +'<div class="mn-nw-sub"><span>💵 '+s+r.cash.toLocaleString()+'</span><span>📜 '+r.deeds+' Deeds ('+s+r.propVal+')</span><span>🏠 '+r.houses+' / 🏨 '+r.hotels+'</span></div>'
      +'</div>';
    }).join("")
    +(isEnd
      ?('<div class="mn-awards-grid">'
          +'<div class="mn-award-card"><small>👑 Landlord</small><b>'+(mostDeeds&&mostDeeds.deeds>0?(bgEsc(mostDeeds.p?.name||"")+' ('+mostDeeds.deeds+')'):'—')+'</b></div>'
          +'<div class="mn-award-card"><small>💷 Biggest Rent</small><b>'+(st.stats?.maxRent>0?(bgEsc(st.stats.maxRentBy)+' ('+s+st.stats.maxRent+')'):'—')+'</b></div>'
          +'<div class="mn-award-card"><small>🏗️ Top Builder</small><b>'+(topBldP?(bgEsc(topBldP.name)+' ('+bldEntries[0][1]+')'):'—')+'</b></div>'
        +'</div>'
        +'<div style="display:grid;gap:8px;margin-top:10px">'
          +(canCtl?'<button type="button" class="mn-btn" data-mn="rematch">🔄 Play New Match!</button>':'<p class="idg-small" style="text-align:center;margin:4px 0">Waiting for host to start rematch…</p>')
          +'<div class="mn-act-grid2">'
            +'<button type="button" class="mn-btn gold" style="font-size:13px" data-mn="open-ranks">🏆 Rank Board</button>'
            +'<button type="button" class="mn-btn slate" style="font-size:13px" data-mn="'+(mnRoom?'on-leave':'off-setup')+'">'+(mnRoom?'🚪 Leave Room':'⚙️ Setup')+'</button>'
          +'</div>'
        +'</div>')
      :'')
  +'</div></div>';
}

function mnInspectModalHtml(st){
  if(mnInspectTile<0||!st)return "";
  const ti=mnInspectTile,tile=MN_TILES[ti],s=mnSym(st),ownerId=st.owners?.[ti],owner=ownerId?st.players?.[ownerId]:null;
  const h=+(st.houses?.[ti]||0),isMort=Boolean(st.mortgaged?.[ti]);
  return '<div class="mn-modal-ov" data-mn="inspect-close"><div class="mn-modal-box" style="max-width:340px" onclick="event.stopPropagation()">'
    +'<div class="row" style="margin-bottom:8px"><h3>🔍 '+bgEsc(mnTileName(st,ti))+'</h3><span style="flex:1"></span><button type="button" class="chip" data-mn="inspect-close">Close</button></div>'
    +(tile&&(tile.t==="prop"||tile.t==="station"||tile.t==="util")
      ?(mnDeedCardHtml(st,ti)
        +'<div class="mn-act-note" style="margin-top:8px">'
          +(owner?('Owned by <b>'+mnTok(owner.token).ico+' '+bgEsc(owner.name)+'</b>'+(isMort?' · <span style="color:#fca5a5">MORTGAGED</span>':(' · Current Rent: <b>'+s+mnCalcRent(st,ti,7)+'</b>'))+(h>0?(' · '+(h>=5?'🏨 Hotel':'🏠'.repeat(h))):'')):'<b>Unowned</b> — Available from the Bank for '+s+tile.p)
        +'</div>')
      :'<div class="mn-act-note">Special Corner / Event Space: <b>'+bgEsc(mnTileName(st,ti))+'</b></div>')
  +'</div></div>';
}

function mnRulesModalHtml(){
  const steps=[
    ["📺","TV Tabletop Board","Make a TV or laptop the TV Screen to display the full luxury London (£) board, Banker's Tray with stacked bills/houses, and live Player Stations."],
    ["🎥","Cinematic Phone Controller","Your phone zooms straight onto the street strip, follows your pewter token hop-by-hop around corners, and hides the right Action Bar while moving!"],
    ["💵","Visual Money Wallet","Your exact cash is displayed on the left as fanned pastel Monopoly banknotes (£500, £100, £50, £20, £10, £5, £1) plus a quick Deeds button."],
    ["🏗️","Full Monopoly Economy","Even-building Houses & Hotels (32/12 bank supply), Mortgages, Debt Rescue, Live Multiplayer Auctions, Multi-Item Trading, Free Parking Jackpot, Exact GO 2×, Quick-Start, Golden Speed Die & Turn Timer!"]
  ];
  return '<div class="idg-modal" data-mn="rules-close"><div class="idg-modal-box" onclick="event.stopPropagation()">'
    +'<div class="row"><h2>🎩 Chifopoly Guide</h2><span style="flex:1"></span><button type="button" class="chip" data-mn="rules-close">Close</button></div>'
    +steps.map(([i,t,d])=>'<div class="dx-rule-step"><div class="dx-rule-num" style="background:#15803d;color:#fef08a">'+i+'</div><div><b style="display:block;font-size:13px">'+t+'</b><small style="color:#cbd5e1;font-size:11.5px">'+d+'</small></div></div>').join("")
    +'<button type="button" class="mn-btn" style="width:100%;margin-top:10px" data-mn="rules-close">Got It!</button>'
  +'</div></div>';
}

function mnUpdatePlayUi(forceFull=false){
  if(mnScreen!=="off-play"&&mnScreen!=="on-play")return;
  const want=mnIsMeTv()?"tv":"ctrl";
  if(forceFull||mnMountedShell!==want||!document.getElementById("mn-canvas")){
    mnMountedShell="";mnRender();return;
  }
  const slot=document.getElementById("mn-ui-slot");
  if(slot)slot.innerHTML=want==="tv"?mnTvOverlayInnerHtml(mnState):mnCtrlOverlayInnerHtml(mnState);
  const ms=document.getElementById("mn-modal-slot");
  if(ms)ms.innerHTML=mnDeedsModalHtml(mnState)+mnTradeModalHtml(mnState)+mnWealthModalHtml(mnState)+mnInspectModalHtml(mnState)+(mnRulesOpen?mnRulesModalHtml():"")+chifGmRenderMenuModal();
}

function mnRender(){
  if(!mnScreen)return;
  const art=window.CHIF_ART?.srcFor("monopoly")||"";
  const heroArt=art?'<img class="mn-hero-art" src="'+art+'" alt="Chifopoly">':'';
  const inGame=(mnScreen==="off-play"||mnScreen==="on-play")&&Boolean(mnState);
  let body="";

  if(mnScreen==="hub"){
    const rkRows=(typeof rkRowsFor==="function")?rkRowsFor("monopoly"):[];
    const champ=rkRows[0];
    const rankBarHtml='<div class="mn-rank-bar"><div><b>🏆 Chifopoly Tycoon Champions</b><small>'
      +(champ?(bgEsc(champ.name)+' leads with '+champ.wins+' win'+(champ.wins===1?'':'s')+'!'):'Win a match to claim #1 on the CHIFCHAF Rank Board!')
      +'</small></div><button type="button" class="chip on" style="padding:7px 12px;font-size:12px;flex:none" data-mn="open-ranks">Rankings ↗</button></div>';
    body='<div class="mn-hero">'+heroArt
        +'<div class="mn-hero-copy"><small>COMPLETE EDITION · ALL 4 PARTS</small><b>Chifopoly</b><p>Classic London (£), Atlantic City ($) &amp; CHIFCHAF Royale boards · Luxury TV Banker’s Tray &amp; Net-Worth Graph · Cinematic Phone Controllers · Auctions, Trading, Houses, Foley &amp; Turn Timers!</p></div>'
      +'</div>'
      +rankBarHtml
      +'<button type="button" class="cat-hub-btn" style="background:linear-gradient(135deg,#15803d 0%,#1e3a8a 100%);border-color:#fde047aa" data-mn="go-off">'
        +'<span class="cg-m-ico">🤖</span><div><b>Solo vs AI Tycoons (2–4P)</b><small>Try the cinematic street camera, visual banknote wallet &amp; full 40-tile board now!</small></div><span style="margin-left:auto;font-size:22px">↗</span>'
      +'</button>'
      +'<button type="button" class="cat-hub-btn" style="background:linear-gradient(135deg,#dc2626 0%,#7c2d12 100%);border-color:#fde04788" data-mn="go-on-start">'
        +'<span class="cg-m-ico">📺</span><div><b>Online &amp; TV Tabletop Mode (2–8P)</b><small>Turn your TV into the full luxury Monopoly board while phones become cinematic controllers!</small></div><span style="margin-left:auto;font-size:22px">↗</span>'
      +'</button>';
  }else if(mnScreen==="off-setup"){
    body='<div class="mn-hero">'+heroArt
        +'<div class="mn-hero-copy"><small>SOLO MATCH SETUP</small><b>Classic Board Settings</b><p>Choose board edition, metallic pewter token &amp; AI rivals!</p></div>'
      +'</div>'
      +'<div class="sec"><h3><span>🗺️ Board Edition</span></h3><div class="chips">'
        +Object.values(MN_THEMES).map(th=>'<button type="button" class="chip '+(mnSetup.theme===th.id?'on':'')+'" data-mn="set-theme" data-v="'+th.id+'">'+th.name+'</button>').join("")
      +'</div></div>'
      +'<div class="sec"><h3><span>🎩 Your Metallic Token</span></h3><div class="chips">'
        +MN_TOKENS.map(t=>'<button type="button" class="chip '+(mnSetup.myToken===t.id?'on':'')+'" data-mn="set-tok" data-v="'+t.id+'">'+t.ico+' '+t.name+'</button>').join("")
      +'</div></div>'
      +'<div class="sec"><h3><span>🤖 Players &amp; Starting Cash</span></h3>'
        +'<div class="chips" style="margin-bottom:8px">'+[1,2,3].map(n=>'<button type="button" class="chip '+(mnSetup.aiCount===n?'on':'')+'" data-mn="set-ai" data-v="'+n+'">'+(n+1)+'P (You + '+n+' AI)</button>').join("")+'</div>'
        +'<div class="chips">'+[1000,1500,2000].map(c=>'<button type="button" class="chip '+(mnSetup.startCash===c?'on':'')+'" data-mn="set-cash" data-v="'+c+'">'+mnSym({theme:mnSetup.theme})+c+'</button>').join("")+'</div>'
      +'</div>'
      +'<div class="sec"><h3><span>⚙️ House Rules &amp; Speed Presets</span></h3><div class="chips">'
        +'<button type="button" class="chip '+(mnSetup.freeParkingPot?'on':'')+'" data-mn="tog-rule" data-v="freeParkingPot">🚗 Free Parking Jackpot</button>'
        +'<button type="button" class="chip '+(mnSetup.doubleGo?'on':'')+'" data-mn="tog-rule" data-v="doubleGo">🏁 Exact GO '+mnSym({theme:mnSetup.theme})+'400</button>'
        +'<button type="button" class="chip '+(mnSetup.quickStart?'on':'')+'" data-mn="tog-rule" data-v="quickStart">⚡ Quick-Start (3 Deeds)</button>'
        +'<button type="button" class="chip '+(mnSetup.speedDie?'on':'')+'" data-mn="tog-rule" data-v="speedDie">🎲 Golden Speed Die</button>'
      +'</div><div class="chips" style="margin-top:8px">'
        +[[0,"⏱️ Timer: Off"],[45,"⏱️ 45s"],[60,"⏱️ 60s"],[90,"⏱️ 90s"]].map(([v,l])=>'<button type="button" class="chip '+(mnSetup.turnSec===v?'on':'')+'" data-mn="set-tsec" data-v="'+v+'">'+l+'</button>').join("")
      +'</div></div>'
      +'<button type="button" class="mn-btn" style="width:100%;min-height:54px;font-size:17px" data-mn="off-start">🎲 Deal Cash &amp; Start Chifopoly!</button>';
  }else if(mnScreen==="on-start"){
    body='<div class="mn-hero">'+heroArt
        +'<div class="mn-hero-copy"><small>ONLINE &amp; TV TABLETOP</small><b>Host or Join a Table</b><p>Host on your TV/laptop for the full board + Banker’s Tray, then join from phones as cinematic controllers!</p></div>'
      +'</div>'
      +'<button type="button" class="mn-btn" style="width:100%;min-height:54px;font-size:16.5px" data-mn="on-create" '+(mnBusy?'disabled':'')+'>'+(mnBusy?'Opening Table…':'👑 Host New Chifopoly Room')+'</button>'
      +'<div class="sec idg-code-entry"><h3>Join with Room Code</h3><div class="row"><input id="mn-join-code" maxlength="7" value="'+bgEsc(mnJoinCode)+'" placeholder="7-CHAR CODE" style="font-size:18px;letter-spacing:3px;text-transform:uppercase"><button type="button" class="chip on" style="padding:12px 16px" data-mn="on-join" '+(mnBusy?'disabled':'')+'>Join</button></div></div>';
  }else if(mnScreen==="on-lobby"){
    const ids=mnOnActiveIds(),tokMap=mnMeta.tokens||{};
    const myTok=tokMap[H.uid]||mnSetup.myToken||"hat";
    const curTh=mnMeta.theme||"london",curCash=+mnMeta.startCash||1500;
    const tvUid=String(mnMeta?.tvUid||""),isTv=mnIsMeTv(),tvOn=mnIsTvActive();
    const qrHtml=(typeof chifQrLobbyCardHtml==="function")?chifQrLobbyCardHtml(mnRoom,"Chifopoly"):('<div class="idg-code">'+bgEsc(mnRoom)+'</div>');
    const tvRowHtml=tvOn?('<div class="idg-player" style="border:2px solid #fde047;background:rgba(250,204,21,.12)"><div class="idg-avatar" style="width:40px;height:40px;display:grid;place-items:center;font-size:22px;background:#15803d">📺</div><b style="flex:1">'+bgEsc(mnPlayers[tvUid]?.name||"TV Board")+(tvUid===H.uid?' (This Screen)':'')+' <span class="tv-badge gold">TV BOARD</span></b>'+(mnHost?'<button type="button" class="tv-assign-btn is-tv" data-mn="tv-set" data-v="">✕ Unassign</button>':'')+'</div>'):'';
    body=qrHtml
      +'<div class="sec" style="border-color:#4ade8077"><h3><span>📺 TV Board &amp; Phone Controllers</span></h3>'
        +'<p class="idg-small" style="margin:0 0 8px">'+(tvOn?(isTv?'<b>This device is the 📺 TV Board!</b> Full tabletop + Banker’s Tray will render here while phones get the zoomed cinematic controller.':('<b>'+bgEsc(mnPlayers[tvUid]?.name||"TV")+'</b> is displaying the full 📺 TV Board!')):'Tap <b>Make This Device the TV Board</b> or assign any connected laptop/TV below!')+'</p>'
        +(mnHost?('<div class="chips">'+(isTv?'<button type="button" class="chip on" data-mn="tv-set" data-v="">✕ Turn Off TV Board</button>':'<button type="button" class="chip" style="border-color:#4ade80;color:#bbf7d0" data-mn="tv-set" data-v="'+bgEsc(H.uid)+'">📺 Make This Device the TV Board</button>')+'</div>'):'')
      +'</div>'
      +'<div class="sec"><h3><span>🎩 Players at the Table</span><span>'+ids.length+' / 8</span></h3>'
        +tvRowHtml
        +(ids.length
          ?ids.map((id,i)=>{
            const p=mnPlayers[id]||{},t=mnTok(tokMap[id]||MN_TOKENS[i%MN_TOKENS.length].id);
            const tvBtn=(mnHost&&!tvOn)?'<button type="button" class="tv-assign-btn" data-mn="tv-set" data-v="'+bgEsc(id)+'">📺 TV</button>':'';
            return '<div class="idg-player" style="gap:8px"><div class="idg-avatar" style="width:40px;height:40px;display:grid;place-items:center;font-size:22px;background:'+t.col+'">'+t.ico+'</div><b style="flex:1;min-width:0">'+bgEsc(p.name||"Player")+(id===mnMeta.hostUid?' 👑':'')+(id===H.uid?' (You)':'')+'</b><span style="font-size:11.5px;color:#fef08a;font-weight:900">'+t.name+'</span>'+tvBtn+'</div>';
          }).join("")
          :'<p class="idg-small" style="margin:4px 0 0">Waiting for phones to scan the QR code or enter <b>'+bgEsc(mnRoom)+'</b>…</p>')
      +'</div>'
      +(!isTv?'<div class="sec"><h3><span>🎩 Pick Your Pewter Token</span></h3><div class="chips">'+MN_TOKENS.map(t=>'<button type="button" class="chip '+(myTok===t.id?'on':'')+'" data-mn="on-tok" data-v="'+t.id+'">'+t.ico+' '+t.name+'</button>').join("")+'</div></div>':'')
      +(mnHost
        ?('<div class="sec"><h3><span>🗺️ Board &amp; Starting Cash</span></h3>'
            +'<div class="chips" style="margin-bottom:8px">'+Object.values(MN_THEMES).map(th=>'<button type="button" class="chip '+(curTh===th.id?'on':'')+'" data-mn="on-theme" data-v="'+th.id+'">'+th.name+'</button>').join("")+'</div>'
            +'<div class="chips" style="margin-bottom:8px">'+[1000,1500,2000].map(c=>'<button type="button" class="chip '+(curCash===c?'on':'')+'" data-mn="on-cash" data-v="'+c+'">'+mnSym({theme:curTh})+c+'</button>').join("")+'</div>'
            +'<div class="chips">'
              +'<button type="button" class="chip '+((mnMeta.rules?.freeParkingPot!==false)?'on':'')+'" data-mn="on-rule" data-v="freeParkingPot">🚗 Parking Jackpot</button>'
              +'<button type="button" class="chip '+((mnMeta.rules?.doubleGo!==false)?'on':'')+'" data-mn="on-rule" data-v="doubleGo">🏁 Exact GO 2×</button>'
              +'<button type="button" class="chip '+(mnMeta.rules?.quickStart?'on':'')+'" data-mn="on-rule" data-v="quickStart">⚡ Quick-Start</button>'
              +'<button type="button" class="chip '+(mnMeta.rules?.speedDie?'on':'')+'" data-mn="on-rule" data-v="speedDie">🎲 Speed Die</button>'
            +'</div>'
            +'<div class="chips" style="margin-top:8px">'
              +[[0,"⏱️ Timer: Off"],[45,"⏱️ 45s"],[60,"⏱️ 60s"],[90,"⏱️ 90s"]].map(([v,l])=>'<button type="button" class="chip '+((+mnMeta.rules?.turnSec||0)===v?'on':'')+'" data-mn="on-tsec" data-v="'+v+'">'+l+'</button>').join("")
            +'</div>'
          +'</div>'
          +'<button type="button" class="mn-btn" style="width:100%;min-height:54px;font-size:17px" data-mn="on-start" '+(ids.length<1?'disabled':'')+'>🎲 Start Chifopoly ('+ids.length+'P)</button>')
        :'<div class="cg-wait-box">Board: <b>'+MN_THEMES[curTh].name+'</b> · Cash: <b>'+mnSym({theme:curTh})+curCash+'</b><br>Waiting for host to deal…</div>')
      +'<button type="button" class="btn ghost" data-mn="on-leave">🚪 Leave Room</button>';
  }

  if(inGame){
    const isTvNow=mnIsMeTv(),want=isTvNow?"tv":"ctrl";
    H.chifGmCtx={kind:"mn",title:"🎩 Chifopoly",isOnline:Boolean(mnRoom),isHost:mnHost,isTv:isTvNow,isCtrl:!isTvNow,hasScores:false,hasRules:true,meta:mnMeta};
    document.body.classList.toggle("tv-screen-on",isTvNow);
    mnSetLiveClasses(true);
    chifApplyGameModeClasses(true,isTvNow);
    if(mnMountedShell===want&&document.getElementById("mn-canvas")){
      mnUpdatePlayUi(false);
      if(!CHIF.fx.hasLoop("mn")){mnLastTs=0;mnRaf=1;CHIF.fx.loop("mn",mnLoop);}
      return;
    }
    mnMountedShell=want;
    const stageHtml='<div class="mn-stage">'
      +'<canvas id="mn-canvas"></canvas>'
      +'<div id="mn-ui-slot">'+(isTvNow?mnTvOverlayInnerHtml(mnState):mnCtrlOverlayInnerHtml(mnState))+'</div>'
    +'</div>';
    renderToApp("mn:play:"+want,stageHtml+chifGmFabHtml(H.chifGmCtx)+'<div id="mn-modal-slot">'+mnDeedsModalHtml(mnState)+mnTradeModalHtml(mnState)+mnWealthModalHtml(mnState)+mnInspectModalHtml(mnState)+(mnRulesOpen?mnRulesModalHtml():"")+chifGmRenderMenuModal()+'</div>');
    requestAnimationFrame(()=>{if(!CHIF.fx.hasLoop("mn")){mnLastTs=0;mnRaf=1;CHIF.fx.loop("mn",mnLoop);}});
    return;
  }

  mnMountedShell="";mnStopLoop();mnStopAi();
  document.body.classList.remove("tv-screen-on");
  mnSetLiveClasses(false);
  chifApplyGameModeClasses(false,false);

  renderToApp("mn:"+mnScreen,
    '<div class="row b-page-head"><button type="button" class="ib" data-mn="back" aria-label="Back">‹</button><h2 style="white-space:nowrap">🎩 Chifopoly</h2><span style="flex:1"></span>'
      +'<button type="button" class="chip" data-mn="rules-open" style="padding:7px 10px;font-size:12.5px;white-space:nowrap;flex:none">? Rules</button>'
      +'<button type="button" class="chip" data-mn="home" style="white-space:nowrap;flex:none">Home</button></div>'
      +'<div class="b-flow">'+(mnErr?'<div class="idg-error">'+bgEsc(mnErr)+'</div>':'')+body+'</div>'
      +'<p class="idg-small" style="text-align:center;margin-top:14px">Board &amp; Arcade · Chifopoly Complete · '+BUILD+'</p>'
      +(mnRulesOpen?mnRulesModalHtml():"")
  );
}


// Full-Board Tap-to-Inspect Deed Viewer (tap any street while peeking full board!)
document.addEventListener("pointerdown",e=>{
  if((mnScreen!=="off-play"&&mnScreen!=="on-play")||!mnState||!mnCamFull||mnIsMeTv())return;
  if(!e.target||e.target.id!=="mn-canvas")return;
  const cv=e.target,rect=cv.getBoundingClientRect();
  const bSize=Math.min(rect.width-16,rect.height-16);
  const ox=(rect.width-bSize)*0.5,oy=(rect.height-bSize)*0.5;
  const bx=((e.clientX-rect.left)-ox)*(MN_B/bSize);
  const by=((e.clientY-rect.top)-oy)*(MN_B/bSize);
  if(bx<0||bx>MN_B||by<0||by>MN_B)return;
  for(let i=0;i<40;i++){
    const r=mnTileRect(i);
    if(bx>=r.x&&bx<=r.x+r.w&&by>=r.y&&by<=r.y+r.h){
      mnInspectTile=i;mnUpdatePlayUi(false);return;
    }
  }
});

// Strict Multi-Touch Zoom Lockout During Play (While Keeping Every Button Tappable!)
document.addEventListener("touchstart",e=>{
  if(mnScreen!=="off-play"&&mnScreen!=="on-play")return;
  if(e.touches&&e.touches.length>=2)e.preventDefault();
},{passive:false,capture:true});
document.addEventListener("touchmove",e=>{
  if(mnScreen!=="off-play"&&mnScreen!=="on-play")return;
  if(e.touches&&e.touches.length>=2){e.preventDefault();return;}
  const t=e.target;
  if(t&&t.closest("button,[data-mn],[data-gm],.mn-bills-stack,.mn-action-drawer,.mn-modal-box,.idg-modal-box,.gm-menu-box"))return;
  e.preventDefault();
},{passive:false,capture:true});
CHIF.input.onInput(["#mn-join-code", "#mn-tr-ocash", "#mn-tr-rcash"],e=>{
  if(e.target.id==="mn-join-code")mnJoinCode=e.target.value.toUpperCase();
  if(e.target.id==="mn-tr-ocash"){mnTradeDraft.offerCash=+e.target.value||0;const el=document.getElementById("mn-tr-ocash-v");if(el)el.textContent=mnSym(mnState)+mnTradeDraft.offerCash;}
  if(e.target.id==="mn-tr-rcash"){mnTradeDraft.reqCash=+e.target.value||0;const el=document.getElementById("mn-tr-rcash-v");if(el)el.textContent=mnSym(mnState)+mnTradeDraft.reqCash;}
},false);
CHIF.input.onChange(["#mn-tr-ocash", "#mn-tr-rcash"],e=>{if(e.target&&(e.target.id==="mn-tr-ocash"||e.target.id==="mn-tr-rcash"))mnUpdatePlayUi(false);},false);

CHIF.input.onClick(["data-mn"],async e=>{
  const btn=e.target.closest("[data-mn]");
  if(!btn)return;
  const a=btn.dataset.mn;
  if((a==="rules-close"||a==="deeds-close"||a==="trade-close"||a==="wealth-close"||a==="inspect-close")&&(btn.classList.contains("idg-modal")||btn.classList.contains("mn-modal-ov"))&&e.target!==btn)return;
  e.preventDefault();e.stopImmediatePropagation();
  mnErr="";
  try{
    if(a==="home"){mnStopAll();if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();return}
    if(a==="back"){
      if(mnScreen==="hub"){mnReturnHub();return}
      if(mnScreen==="on-lobby"){await mnOnLeave();return}
      mnScreen="hub";mnRender();return;
    }
    if(a==="rules-open"){mnRulesOpen=true;mnRender();return}
    if(a==="rules-close"){mnRulesOpen=false;mnRender();return}
    if(a==="deeds-open"){mnDeedsOpen=true;mnUpdatePlayUi(false);return}
    if(a==="deeds-close"){mnDeedsOpen=false;mnUpdatePlayUi(false);return}
    if(a==="cam-toggle"){mnCamFull=!mnCamFull;mnInspectTile=-1;mnUpdatePlayUi(false);return}
    if(a==="wealth-open"){mnDeedsOpen=false;mnTradeOpen=false;mnWealthOpen=true;mnUpdatePlayUi(false);return}
    if(a==="wealth-close"){mnWealthOpen=false;mnUpdatePlayUi(false);return}
    if(a==="inspect-close"){mnInspectTile=-1;mnUpdatePlayUi(false);return}
    if(a==="open-ranks"){if(typeof rkOpenModal==="function")rkOpenModal("board");return}
    if(a==="off-setup"){mnStopAll();mnScreen="off-setup";mnRender();return}
    if(a==="trade-open"){
      mnDeedsOpen=false;mnTradeOpen=true;
      mnTradeDraft={to:"",offerProps:[],offerCash:0,offerGoojf:0,reqProps:[],reqCash:0,reqGoojf:0};
      mnUpdatePlayUi(false);return;
    }
    if(a==="trade-counter"&&mnState?.trade){
      const tr=mnState.trade;
      mnTradeDraft={to:tr.from,offerProps:[...(tr.reqProps||[])],offerCash:+tr.reqCash||0,offerGoojf:+tr.reqGoojf||0,reqProps:[...(tr.offerProps||[])],reqCash:+tr.offerCash||0,reqGoojf:+tr.offerGoojf||0};
      await mnDispatchAction({type:"trade-decline"});
      mnTradeOpen=true;mnUpdatePlayUi(false);return;
    }
    if(a==="trade-close"){mnTradeOpen=false;mnUpdatePlayUi(false);return}
    if(a==="tr-to"){mnTradeDraft={to:btn.dataset.v||"",offerProps:[],offerCash:0,offerGoojf:0,reqProps:[],reqCash:0,reqGoojf:0};mnUpdatePlayUi(false);return}
    if(a==="tr-prop"){
      const ti=+btn.dataset.v,arr=btn.dataset.side==="o"?mnTradeDraft.offerProps:mnTradeDraft.reqProps;
      const idx=arr.indexOf(ti);if(idx>=0)arr.splice(idx,1);else arr.push(ti);
      mnUpdatePlayUi(false);return;
    }
    if(a==="pref-font"){const o=["bold","serif","large"];mnPref.font=o[(o.indexOf(mnPref.font)+1)%o.length];mnSavePref();mnUpdatePlayUi(false);return}
    if(a==="pref-board"){const o=["linen","parchment","crisp"];mnPref.board=o[(o.indexOf(mnPref.board)+1)%o.length];mnSavePref();mnUpdatePlayUi(false);return}
    if(a==="pref-pieces"){const o=["pewter","gold","enamel"];mnPref.pieces=o[(o.indexOf(mnPref.pieces)+1)%o.length];mnSavePref();mnUpdatePlayUi(false);return}
    if(a==="pref-zoom"){const o=["balanced","close","wide"];mnPref.zoom=o[(o.indexOf(mnPref.zoom)+1)%o.length];mnSavePref();mnUpdatePlayUi(false);return}
    if(a==="tr-addcash"&&mnState){
      const v=+btn.dataset.v||0,myId=mnMyId();
      if(btn.dataset.side==="o"){
        const cap=mnState.players?.[myId]?.cash||0;
        mnTradeDraft.offerCash=v===0?0:Math.min(cap,(mnTradeDraft.offerCash||0)+v);
      }else{
        const cap=mnState.players?.[mnTradeDraft.to]?.cash||0;
        mnTradeDraft.reqCash=v===0?0:Math.min(cap,(mnTradeDraft.reqCash||0)+v);
      }
      mnUpdatePlayUi(false);return;
    }
    if(a==="tr-goojf"){
      if(btn.dataset.side==="o")mnTradeDraft.offerGoojf=mnTradeDraft.offerGoojf?0:1;
      else mnTradeDraft.reqGoojf=mnTradeDraft.reqGoojf?0:1;
      mnUpdatePlayUi(false);return;
    }
    if(a==="go-off"){mnScreen="off-setup";mnRender();return}
    if(a==="go-on-start"){mnScreen="on-start";mnRender();return}
    if(a==="set-theme"){mnSetup.theme=btn.dataset.v||"london";mnRender();return}
    if(a==="set-tok"){mnSetup.myToken=btn.dataset.v||"hat";mnRender();return}
    if(a==="set-ai"){mnSetup.aiCount=+btn.dataset.v||3;mnRender();return}
    if(a==="set-cash"){mnSetup.startCash=+btn.dataset.v||1500;mnRender();return}
    if(a==="tog-rule"){const k=btn.dataset.v;if(k)mnSetup[k]=!mnSetup[k];mnRender();return}
    if(a==="set-tsec"){mnSetup.turnSec=+btn.dataset.v||0;mnRender();return}
    if(a==="off-start"){mnStartOffline();return}
    if(a==="on-create"){mnBusy=true;mnRender();try{await mnOnCreate()}finally{mnBusy=false;mnRender()}return}
    if(a==="on-join"){mnBusy=true;mnRender();try{await mnOnJoin()}finally{mnBusy=false;mnRender()}return}
    if(a==="on-leave"){if(!(await CHIF.ui.confirm(mnHost?"Close this Chifopoly table for everyone?":"Leave this table?")))return;await mnOnLeave();return}
    if(a==="tv-set"&&mnRoom&&mnHost){await update(mnR("meta"),{tvUid:btn.dataset.v||""});return}
    if(a==="on-tok"&&mnRoom&&H.uid){await update(mnR("meta/tokens"),{[H.uid]:btn.dataset.v||"hat"});return}
    if(a==="on-theme"&&mnRoom&&mnHost){await update(mnR("meta"),{theme:btn.dataset.v||"london"});return}
    if(a==="on-cash"&&mnRoom&&mnHost){await update(mnR("meta"),{startCash:+btn.dataset.v||1500});return}
    if(a==="on-rule"&&mnRoom&&mnHost){const k=btn.dataset.v,cur=(k==="freeParkingPot"||k==="doubleGo")?(mnMeta.rules?.[k]!==false):Boolean(mnMeta.rules?.[k]);await update(mnR("meta/rules"),{[k]:!cur});return}
    if(a==="on-tsec"&&mnRoom&&mnHost){await update(mnR("meta/rules"),{turnSec:+btn.dataset.v||0});return}
    if(a==="on-start"){await mnHostStartMatch();return}
    if(a==="rematch"){mnWealthOpen=false;if(mnRoom){if(mnHost)await mnHostStartMatch();else await set(mnR("bgAction"),{type:"mn_start",byUid:H.uid,ts:Date.now()}).catch(()=>{});}else mnStartOffline();return}

    // Gameplay Actions
    if(a==="act-roll"){await mnDispatchAction({type:"roll"});return}
    if(a==="act-buy"){await mnDispatchAction({type:"buy"});return}
    if(a==="act-pass"){await mnDispatchAction({type:"pass"});return}
    if(a==="act-card"){await mnDispatchAction({type:"card-ack"});return}
    if(a==="act-jail-pay"){await mnDispatchAction({type:"jail-pay"});return}
    if(a==="act-jail-card"){await mnDispatchAction({type:"jail-card"});return}
    if(a==="act-end"){await mnDispatchAction({type:"end-turn"});return}
    if(a==="act-build"){await mnDispatchAction({type:"build-house",tileIdx:+btn.dataset.v});return}
    if(a==="act-sell"){await mnDispatchAction({type:"sell-house",tileIdx:+btn.dataset.v});return}
    if(a==="act-mort"){await mnDispatchAction({type:"mortgage",tileIdx:+btn.dataset.v});return}
    if(a==="act-unmort"){await mnDispatchAction({type:"unmortgage",tileIdx:+btn.dataset.v});return}
    if(a==="act-bid"){await mnDispatchAction({type:"auc-bid",inc:+btn.dataset.v||10});return}
    if(a==="act-auc-pass"){await mnDispatchAction({type:"auc-pass"});return}
    if(a==="act-auc-hammer"){await mnDispatchAction({type:"auc-hammer"});return}
    if(a==="act-trade-send"){mnTradeOpen=false;await mnDispatchAction({type:"trade-propose",trade:{...mnTradeDraft}});mnUpdatePlayUi(false);return}
    if(a==="act-trade-accept"){await mnDispatchAction({type:"trade-accept"});return}
    if(a==="act-trade-decline"){await mnDispatchAction({type:"trade-decline"});return}
    if(a==="act-trade-cancel"){await mnDispatchAction({type:"trade-cancel"});return}
    if(a==="act-debt-pay"){await mnDispatchAction({type:"debt-pay"});return}
    if(a==="act-debt-bankrupt"){if((await CHIF.ui.confirm("Declare Bankruptcy and transfer your remaining assets?")))await mnDispatchAction({type:"debt-bankrupt"});return}
  }catch(err){
    mnErr=err?.message||String(err);
    mnRender();
  }
},true);


  return {
    id: "monopoly",
    kind: "mn",
    title: "Chifopoly",
    open: mnOpenGame,
    onSync: async (code, isHost) => { mnRoom = code; mnHost = isHost; return mnOnSync(code, isHost); },
    stopAll: mnStopAll,
    render: mnRender,
    getScreen: () => mnScreen,
    getRoom: () => mnRoom,
    isHost: () => mnHost,
    onOrientChange: () => { mnRender(); },
    gmExtraButtons: (c) =>
      (c.isOnline && (c.isHost || c.isTv) ? '<button type="button" class="gm-mbtn" data-gm="mn-rematch">🔄 New Match</button><button type="button" class="gm-mbtn" data-gm="mn-lobby">🏠 Return to Lobby</button>' : '')
      + (!c.isOnline ? '<button type="button" class="gm-mbtn full" data-gm="mn-setup">⚙️ Change Settings</button>' : ''),
    gmAction: async (a) => {
      if(a === "open" || a === "close" || a === "toggle-sfx"){ mnRender(); return true; }
      if(a === "rules"){ mnRulesOpen = true; mnRender(); return true; }
      if(a === "mn-rematch"){
        if(mnHost){ if(typeof mnHostStartMatch === "function") await mnHostStartMatch(); }
        else if(mnRoom){ await set(mnR("bgAction"), { type: "mn_start", byUid: H.uid, ts: Date.now() }).catch(() => {}); }
        return true;
      }
      if(a === "mn-lobby"){
        if(mnHost && mnRoom) await update(mnR("bgState"), { phase: "waiting" });
        else if(mnRoom){ await set(mnR("bgAction"), { type: "mn_lobby", byUid: H.uid, ts: Date.now() }).catch(() => {}); }
        return true;
      }
      if(a === "mn-setup"){ mnStopAll(); mnScreen = "off-setup"; mnRender(); return true; }
      if(a === "leave"){
        if(mnRoom){
          if(!(await CHIF.ui.confirm(mnHost ? "Close this Chifopoly table for everyone?" : "Leave this table?"))) return true;
          await mnOnLeave(); return true;
        }
        mnStopAll(); mnScreen = "off-setup"; mnRender(); return true;
      }
      if(a === "home"){
        if(mnRoom && !(await CHIF.ui.confirm(mnHost ? "Close this table for everyone?" : "Leave this table?"))) return true;
        if(mnRoom){ await mnOnLeave(); return true; }
        mnStopAll(); if(window.CHIF_OPEN_HOME) window.CHIF_OPEN_HOME(); return true;
      }
      return false;
    }
  };

}
