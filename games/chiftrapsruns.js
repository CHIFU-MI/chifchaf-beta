/* ============================================================================
   CHIFCHAF Lazy Game Module — chiftrapsruns (Phase 10 · v238)
   Loaded on demand via CHIF.loader.load('chiftrapsruns')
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
// v238: CHIF TRAPS RUNS (PART 3) — 8 STAGES · 8 MASCOTS + HATS · CREATIVE MODE
// ============================================================================
const CTR_W=1200,CTR_H=675,CTR_CELL=50;

// Lore-Ready Skin Registry (All 8 Mascots + 7 Alt Hats/Outfits)
const CTR_SKINS={
  toybox:{
    id:"toybox",
    name:"Painted Toybox",
    mascots:[
      {id:"fox",name:"Fox",ico:"🦊",col:"#f97316",col2:"#c2410c",accent:"#fff7ed",outline:"#29150b"},
      {id:"frog",name:"Frog",ico:"🐸",col:"#22c55e",col2:"#15803d",accent:"#dcfce7",outline:"#072611"},
      {id:"panda",name:"Panda",ico:"🐼",col:"#f8fafc",col2:"#1e293b",accent:"#e2e8f0",outline:"#0f172a"},
      {id:"penguin",name:"Penguin",ico:"🐧",col:"#38bdf8",col2:"#1e3a8a",accent:"#fef08a",outline:"#0c1a36"},
      {id:"goat",name:"Goat",ico:"🐐",col:"#e7e5e4",col2:"#a8a29e",accent:"#fef3c7",outline:"#292524"},
      {id:"duck",name:"Duck",ico:"🦆",col:"#facc15",col2:"#ca8a04",accent:"#fef9c3",outline:"#422006"},
      {id:"redpanda",name:"Red Panda",ico:"🦝",col:"#dc2626",col2:"#7f1d1d",accent:"#ffedd5",outline:"#270808"},
      {id:"axolotl",name:"Axolotl",ico:"🩷",col:"#f9a8d4",col2:"#ec4899",accent:"#fdf2f8",outline:"#500724"}
    ],
    itemNames:{}
  }
};
const CTR_HATS=[
  {id:"none",name:"No Hat",ico:"✨"},
  {id:"crown",name:"Crown",ico:"👑"},
  {id:"tophat",name:"Top Hat",ico:"🎩"},
  {id:"cowboy",name:"Cowboy",ico:"🤠"},
  {id:"shades",name:"Shades",ico:"🕶️"},
  {id:"bow",name:"Ribbon",ico:"🎀"},
  {id:"phones",name:"Headphones",ico:"🎧"}
];
let ctrActiveSkinId="toybox";
window.CTR_REGISTER_SKIN=function(id,skinObj){
  if(!id||!skinObj)return;
  CTR_SKINS[id]={...CTR_SKINS.toybox,...skinObj,id};
};
function ctrSkin(){return CTR_SKINS[ctrActiveSkinId]||CTR_SKINS.toybox}
function ctrMascots(){return ctrSkin().mascots||CTR_SKINS.toybox.mascots}
function ctrItemName(id){return ctrSkin().itemNames?.[id]||CTR_ITEMS[id]?.name||id}

// Full 40-Contraption UCH Arsenal (7 Official Categories + True Honey Welding!)
const CTR_ITEM_CATS=[
  {id:"all",lbl:"All (40)"},
  {id:"plat",lbl:"🪵 Platforms"},
  {id:"move",lbl:"⚙️ Moving"},
  {id:"haz",lbl:"🔺 Hazards"},
  {id:"shoot",lbl:"🏹 Shooty"},
  {id:"sci",lbl:"🚀 Sciency"},
  {id:"bomb",lbl:"💣 Bombs & Pickups"}
];
const CTR_ITEMS={
  // 1. Platforms
  wood:{id:"wood",cat:"plat",name:"Wood Plank",ico:"🪵",w:150,h:32,rot:true,solid:true,breakable:true,desc:"Timber beam for bridges & wall-jumps"},
  steel:{id:"steel",cat:"plat",name:"Steel I-Beam",ico:"🧱",w:100,h:40,rot:true,solid:true,desc:"Indestructible riveted girder"},
  lgirder:{id:"lgirder",cat:"plat",name:"L-Girder",ico:"📐",w:100,h:100,rot:true,solid:true,compound:"L",desc:"Metal L-beam corner for clutch vaults"},
  stairs:{id:"stairs",cat:"plat",name:"Stairs",ico:"🪜",w:120,h:72,rot:false,solid:true,breakable:true,compound:"stairs",desc:"Run straight up without jumping (C flips)!"},
  oneway:{id:"oneway",cat:"plat",name:"Cloud Deck",ico:"☁️",w:144,h:22,rot:false,oneway:true,desc:"Jump up through · Down+A drops through"},
  crumble:{id:"crumble",cat:"plat",name:"Crumble Bridge",ico:"🏚️",w:136,h:26,rot:false,solid:true,breakable:true,desc:"Shakes & snaps 0.55s after stepping on"},

  // 2. Moving Things
  track:{id:"track",cat:"move",name:"Moving Track",ico:"🛤️",w:96,h:28,rot:true,solid:true,mover:true,desc:"Sliding rail platform · carries welded traps!"},
  flipblock:{id:"flipblock",cat:"move",name:"Trap Door",ico:"🚪",w:120,h:24,rot:false,solid:true,breakable:true,desc:"Tilts open 0.32s after stepping on!"},
  conveyor:{id:"conveyor",cat:"move",name:"Conveyor Belt",ico:"⏩",w:150,h:32,rot:false,solid:true,desc:"Motorized treadmill · press C to flip dir!"},
  tire:{id:"tire",cat:"move",name:"Spinning Tire",ico:"🛞",w:84,h:84,rot:false,solid:true,mover:true,desc:"Spins runners off & rotates welded traps!"},
  gear:{id:"gear",cat:"move",name:"Rotating Gear",ico:"⚙️",w:76,h:76,rot:false,solid:true,mover:true,desc:"Brass cog that orbits welded platforms/traps!"},
  spring:{id:"spring",cat:"move",name:"Spring Pad",ico:"🟡",w:66,h:34,rot:true,solid:true,desc:"4-way super-bouncy launch pad"},
  fan:{id:"fan",cat:"move",name:"Updraft Fan",ico:"🌀",w:76,h:34,rot:true,solid:true,desc:"Blasts runners & arrows in wind column!"},

  // 3. Hazards
  spikes:{id:"spikes",cat:"haz",name:"Spike Strip",ico:"🔺",w:100,h:28,rot:true,lethal:true,snapSurf:true,desc:"Snaps to block faces · razor-sharp spikes"},
  barbed:{id:"barbed",cat:"haz",name:"Barbed Wire",ico:"➰",w:110,h:34,rot:true,lethal:true,snapSurf:true,desc:"Snaps to faces · arrows fly right through"},
  ice:{id:"ice",cat:"haz",name:"Ice Strip",ico:"🧊",w:140,h:28,rot:false,solid:true,snapSurf:true,desc:"Ultra-slippery block for crouch-slides!"},
  saw:{id:"saw",cat:"haz",name:"Buzzsaw",ico:"🪚",w:60,h:60,rot:false,lethal:true,desc:"Spinning steel sawblade"},
  pendulum:{id:"pendulum",cat:"haz",name:"Swinging Saw",ico:"🪓",w:44,h:44,rot:false,solid:true,desc:"Anchor block with giant swinging blade"},
  triggerspikes:{id:"triggerspikes",cat:"haz",name:"Trigger Spikes",ico:"💥",w:48,h:48,rot:false,solid:true,desc:"Spikes shoot out on all 4 sides when near!"},
  fallingblock:{id:"fallingblock",cat:"haz",name:"Falling Block",ico:"🪨",w:72,h:56,rot:false,solid:true,desc:"Slams down when a runner passes below!"},
  linearsaw:{id:"linearsaw",cat:"haz",name:"Linear Saw",ico:"⚡",w:52,h:52,rot:true,lethal:true,desc:"Buzzsaw patrolling back & forth on a rail!"},
  wreckingball:{id:"wreckingball",cat:"haz",name:"Wrecking Ball",ico:"⛓️",w:42,h:42,rot:false,solid:true,desc:"Heavy spiked iron ball swinging on a chain"},
  glove:{id:"glove",cat:"haz",name:"Boxing Glove",ico:"🥊",w:54,h:44,rot:true,solid:true,desc:"Punches approaching rivals flying back!"},
  beehive:{id:"beehive",cat:"haz",name:"Beehive",ico:"🐝",w:48,h:54,rot:false,desc:"Releases homing angry bees when approached!"},

  // 4. Shooty
  crossbow:{id:"crossbow",cat:"shoot",name:"Crossbow",ico:"🏹",w:52,h:46,rot:true,solid:true,desc:"Fires fast feathered arrows every 2.1s"},
  cannon:{id:"cannon",cat:"shoot",name:"Fire Cannon",ico:"💣",w:62,h:48,rot:true,solid:true,desc:"Fires heavy fireballs that shatter wood!"},
  hockey:{id:"hockey",cat:"shoot",name:"Hockey Turret",ico:"🏒",w:56,h:44,rot:true,solid:true,desc:"Shoots fast pucks that ricochet off walls!"},
  tennis:{id:"tennis",cat:"shoot",name:"Tennis Turret",ico:"🎾",w:56,h:44,rot:true,solid:true,desc:"Bouncy balls knock rivals back (non-lethal)!"},
  airplane:{id:"airplane",cat:"shoot",name:"Paper Plane",ico:"✈️",w:54,h:42,rot:true,solid:true,desc:"Launches gliding paper planes across map!"},
  flame:{id:"flame",cat:"shoot",name:"Flamethrower",ico:"🔥",w:54,h:42,rot:true,solid:true,desc:"Cycles roaring flame jets every 3.6s"},

  // 5. Sciency & Honey
  blackhole:{id:"blackhole",cat:"sci",name:"Black Hole",ico:"🕳️",w:54,h:54,rot:false,desc:"Gravity vortex — slingshot or vaporize!"},
  teleporter:{id:"teleporter",cat:"sci",name:"Teleporter",ico:"🔵",w:48,h:58,rot:false,desc:"Linked Blue/Orange portals for players & shots"},
  barrel:{id:"barrel",cat:"sci",name:"Launch Barrel",ico:"🛢️",w:58,h:58,rot:true,desc:"Hop in & press A to blast out like a cannon!"},
  jetpack:{id:"jetpack",cat:"sci",name:"Jetpack",ico:"🚀",w:46,h:52,rot:false,collect:true,desc:"Grab for 2.6s of mid-air thrust (hold A)!"},
  honey:{id:"honey",cat:"sci",name:"Honey Glue",ico:"🍯",w:88,h:28,rot:true,solid:true,breakable:true,snapSurf:true,desc:"WELDS nearby traps onto Tracks/Tires/Gears!"},

  // 6. Bombs & Pickups
  coin:{id:"coin",cat:"bomb",name:"Gold Coin",ico:"🪙",w:42,h:42,rot:false,collect:true,desc:"Grab & finish for +0.5 Coin bonus!"},
  slowatch:{id:"slowatch",cat:"bomb",name:"Slowatch",ico:"⏱️",w:44,h:44,rot:false,collect:true,desc:"Triggers 4.5s of 0.45x global Slow-Motion!"},
  minibomb:{id:"minibomb",cat:"bomb",name:"Mini Bomb",ico:"🧨",w:44,h:44,rot:false,demo:true,blastR:72,desc:"Precision small bomb (deletes 1–2 items)"},
  bomb:{id:"bomb",cat:"bomb",name:"Bomb",ico:"💣",w:56,h:56,rot:false,demo:true,blastR:140,desc:"Classic 3x3 demolition bomb"},
  megabomb:{id:"megabomb",cat:"bomb",name:"Mega Bomb",ico:"☢️",w:66,h:66,rot:false,demo:true,blastR:235,desc:"Massive 5x5 arena-clearing nuke!"}
};
const CTR_ALL_ITEM_IDS=Object.keys(CTR_ITEMS);
let ctrWheelCat="all";

const CTR_DECKS={
  full:{id:"full",name:"Full Chaos (40)",pool:CTR_ALL_ITEM_IDS.filter(k=>!CTR_ITEMS[k].demo)},
  drop2:{id:"drop2",name:"Drop 2 New (19)",pool:["lgirder","stairs","flipblock","tire","gear","triggerspikes","fallingblock","linearsaw","wreckingball","beehive","cannon","hockey","tennis","airplane","barrel","jetpack","slowatch","honey","track"]},
  shooty:{id:"shooty",name:"Shooty & Sciency",pool:["crossbow","cannon","hockey","tennis","airplane","flame","blackhole","teleporter","barrel","jetpack","slowatch","wood","stairs","lgirder"]},
  classic:{id:"classic",name:"Classic Core (9)",pool:["wood","steel","spikes","crossbow","saw","fan","spring","coin","wood","spikes","crossbow"]}
};

// Full 8-Stage Dynamic Roster!
const CTR_MAPS={
  pier:{
    id:"pier",name:"Surf Pier",ico:"🌊",
    desc:"Seaside pier with rope pilings, crashing wave & surfboard!",
    sky:["#38bdf8","#7dd3fc","#cffafe"],
    start:{x:115,y:455},goal:{x:1060,y:245},
    blocks:[
      {x:35,y:495,w:210,h:180,kind:"dock"},
      {x:955,y:285,w:215,h:390,kind:"dock_goal"},
      {x:395,y:360,w:38,h:210,kind:"piling"},
      {x:765,y:305,w:38,h:235,kind:"piling"}
    ],
    hazard:"wave"
  },
  rooftop:{
    id:"rooftop",name:"Rooftop Rumble",ico:"🏙️",
    desc:"Golden-sunset skyline with brick ledges & big leaps.",
    sky:["#312e81","#c026d3","#fb923c"],
    start:{x:115,y:460},goal:{x:1065,y:255},
    blocks:[
      {x:30,y:500,w:225,h:175,kind:"brick"},
      {x:955,y:295,w:220,h:380,kind:"brick_goal"},
      {x:485,y:460,w:170,h:34,kind:"wood"},
      {x:735,y:390,w:135,h:32,kind:"wood"}
    ],
    hazard:"none"
  },
  windmill:{
    id:"windmill",name:"Old Windmill",ico:"🌾",
    desc:"Golden barn valley with giant spinning timber sails!",
    sky:["#0284c7","#fb923c","#fef08a"],
    start:{x:115,y:465},goal:{x:1065,y:235},
    blocks:[
      {x:30,y:505,w:215,h:170,kind:"barn"},
      {x:960,y:275,w:215,h:400,kind:"barn_goal"},
      {x:335,y:465,w:125,h:30,kind:"wood"},
      {x:760,y:420,w:125,h:30,kind:"wood"}
    ],
    hazard:"windmill"
  },
  waterfall:{
    id:"waterfall",name:"Crumbling Falls",ico:"💧",
    desc:"Misty canyon waterfall with downward current & falling logs!",
    sky:["#0f766e","#38bdf8","#bbf7d0"],
    start:{x:110,y:445},goal:{x:1070,y:215},
    blocks:[
      {x:25,y:485,w:215,h:190,kind:"stone"},
      {x:960,y:255,w:215,h:420,kind:"stone_goal"},
      {x:330,y:440,w:115,h:30,kind:"stone"},
      {x:760,y:345,w:115,h:30,kind:"stone"}
    ],
    hazard:"waterfall"
  },
  volcano:{
    id:"volcano",name:"Volcano Crater",ico:"🌋",
    desc:"Obsidian ledges over a rising & falling bubbling magma tide!",
    sky:["#18181b","#7f1d1d","#ea580c"],
    start:{x:110,y:390},goal:{x:1070,y:235},
    blocks:[
      {x:25,y:430,w:205,h:245,kind:"obsidian"},
      {x:960,y:275,w:215,h:400,kind:"obsidian_goal"},
      {x:355,y:440,w:135,h:32,kind:"obsidian"},
      {x:585,y:370,w:125,h:32,kind:"obsidian"},
      {x:780,y:425,w:125,h:32,kind:"obsidian"}
    ],
    hazard:"lava"
  },
  elevator:{
    id:"elevator",name:"Haunted Lift",ico:"👻",
    desc:"Spooky manor with twin counter-moving brass elevator shafts!",
    sky:["#0f172a","#3b0764","#1e1b4b"],
    start:{x:105,y:495},goal:{x:1070,y:195},
    blocks:[
      {x:25,y:535,w:205,h:140,kind:"manor"},
      {x:965,y:235,w:210,h:440,kind:"manor_goal"},
      {x:555,y:380,w:95,h:28,kind:"manor"}
    ],
    hazard:"elevator"
  },
  iceberg:{
    id:"iceberg",name:"Frostbite Berg",ico:"🧊",
    desc:"Aurora glacier — all ledges are slippery + icy blizzard gusts!",
    sky:["#0f172a","#0369a1","#a5f3fc"],
    start:{x:110,y:450},goal:{x:1065,y:235},
    blocks:[
      {x:25,y:490,w:215,h:185,kind:"glacier"},
      {x:955,y:275,w:215,h:400,kind:"glacier_goal"},
      {x:355,y:460,w:155,h:32,kind:"glacier"},
      {x:660,y:375,w:155,h:32,kind:"glacier"}
    ],
    hazard:"blizzard"
  },
  space:{
    id:"space",name:"Low-Grav Orbit",ico:"🚀",
    desc:"0.6x moon gravity, asteroid pads & pulsing laser barrier!",
    sky:["#020617","#1e1b4b","#312e81"],
    start:{x:105,y:475},goal:{x:1070,y:210},
    blocks:[
      {x:25,y:515,w:205,h:160,kind:"moon"},
      {x:960,y:250,w:210,h:425,kind:"moon_goal"},
      {x:340,y:410,w:130,h:30,kind:"moon"},
      {x:730,y:345,w:130,h:30,kind:"moon"}
    ],
    hazard:"space"
  }
};
const CTR_MAP_LIST=["pier","rooftop","windmill","waterfall","volcano","elevator","iceberg","space"];

// Runtime state
let ctrScreen="";
let ctrRoom="",ctrHost=false,ctrMeta={},ctrPlayers={},ctrUn=[];
let ctrState=null;
let ctrRemoteInputs={};
let ctrLocalIn={mx:0,my:0,a:false,b:false,c:false,d:false,aEdge:false,bEdge:false,cEdge:false,dEdge:false};
let ctrLastSentIn="",ctrLastSnapPush=0;
let ctrBusy=false,ctrErr="",ctrJoinCode="",ctrRulesOpen=false,ctrPeekPhone=false;
let ctrRaf=0,ctrLastTs=0,ctrAcc=0;
let ctrCanvasBound=null,ctrPadBound=null;
let ctrKeys={};

// --- DROP 1 (v238): FUNKY GROOVE SOUNDTRACK & CRISP CARTOON SFX ---
const CTR_AUDIO=(()=>{
  const KEY="chif_ctr_bgm_v1";
  let musicOff=false;
  try{musicOff=localStorage.getItem(KEY)==="1"}catch(_){}
  let ac=null,master=null,bgmGain=null,bgmTimer=null,mood="",step=0;
  const BUILD_BAS=[130.81,0,164.81,0, 196.00,0,164.81,0, 174.61,0,220.00,0, 196.00,0,146.83,0];
  const BUILD_CHD=[[261.6,329.6,392.0],0,0,0, [293.7,349.2,440.0],0,0,0, [349.2,440.0,523.3],0,0,0, [392.0,493.9,587.3],0,0,0];
  const RUN_BAS=[130.81,0,130.81,155.56, 164.81,0,196.00,0, 174.61,0,174.61,196.00, 220.00,0,196.00,146.83];
  const RUN_MEL=[523.25,0,659.25,0, 783.99,659.25,0,587.33, 698.46,0,659.25,587.33, 523.25,0,392.00,0];

  function ctx(){
    ac=CHIF.audio.getContext(4000);
    if(!ac)return null;
    if(!master){
      master=CHIF.audio.createBus(0.18,"sfx");
      bgmGain=CHIF.audio.createBus(0.095,"bgm");
    }
    return ac;
  }
  function sfxMuted(){return Boolean(window.CHIF_SFX&&window.CHIF_SFX.isMuted&&window.CHIF_SFX.isMuted());}
  function tone(f1,f2,dur,type="triangle",vol=0.2,delay=0,toBgm=false){
    const c=ctx();if(!c)return;
    const now=c.currentTime+delay,o=c.createOscillator(),g=c.createGain();
    o.type=type;o.frequency.setValueAtTime(f1,now);
    if(f2&&f2!==f1)o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),now+dur);
    g.gain.setValueAtTime(0.0001,now);
    g.gain.linearRampToValueAtTime(vol,now+0.014);
    g.gain.exponentialRampToValueAtTime(0.0001,now+dur);
    o.connect(g);g.connect(toBgm?bgmGain:master);o.start(now);o.stop(now+dur+0.025);
  }
  function playSfx(k){
    if(sfxMuted()||document.hidden)return;
    if(k==="jump"){tone(290,580,0.11,"triangle",0.2);}
    else if(k==="walljump"){tone(390,820,0.12,"triangle",0.22);}
    else if(k==="quickjump"){tone(520,1080,0.13,"sine",0.22);}
    else if(k==="headbounce"){tone(240,640,0.14,"sine",0.24);}
    else if(k==="boing"){tone(175,720,0.26,"sine",0.28);tone(350,900,0.2,"triangle",0.12,0.03);}
    else if(k==="splat"){tone(390,72,0.24,"sawtooth",0.19);tone(150,48,0.28,"triangle",0.22,0.04);}
    else if(k==="punch"){tone(200,66,0.15,"square",0.2);tone(500,170,0.11,"sawtooth",0.14,0.02);}
    else if(k==="warp"){tone(520,1140,0.13,"sine",0.18);tone(780,1520,0.15,"triangle",0.14,0.05);}
    else if(k==="boo"){tone(500,360,0.26,"sine",0.2);tone(380,470,0.22,"sine",0.14,0.15);}
    else if(k==="coin"){tone(987.77,987.77,0.08,"sine",0.22);tone(1318.51,1318.51,0.18,"triangle",0.22,0.07);}
    else if(k==="boom"){tone(130,32,0.34,"sawtooth",0.25);tone(90,28,0.38,"triangle",0.22,0.02);}
    else if(k==="flag"){[523.25,659.25,783.99,1046.5].forEach((f,i)=>tone(f,f*1.01,0.2,"triangle",0.2,i*0.065));}
    else if(k==="grab"){tone(440,660,0.09,"sine",0.18);}
    else if(k==="place"){tone(260,180,0.08,"triangle",0.2);}
  }
  function tickBgm(){
    if(musicOff||sfxMuted()||document.hidden||!mood)return;
    const isRun=(mood==="run"),i=step%16;step++;
    if(isRun){
      const b=RUN_BAS[i],m=RUN_MEL[i];
      if(b)tone(b,b*0.99,0.16,"triangle",0.16,0,true);
      if(m)tone(m,m,0.14,"sine",0.11,0,true);
      if(i%4===2)tone(1200,400,0.035,"triangle",0.04,0,true);
    }else{
      const b=BUILD_BAS[i],ch=BUILD_CHD[i];
      if(b)tone(b,b,0.22,"triangle",0.15,0,true);
      if(ch)ch.forEach(f=>tone(f,f,0.32,"sine",0.055,0,true));
    }
  }
  function syncBgm(){
    if(document.hidden||musicOff||sfxMuted()||!mood){
      if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;}
      CHIF.audio.setBgmActive("ctr",false);
    }else if(!bgmTimer){
      CHIF.audio.setBgmActive("ctr",true);
      bgmTimer=setInterval(tickBgm,mood==="run"?165:225);
    }
  }
  function setMood(m){
    const next=(m==="run"||m==="build")?m:"";
    if(next===mood&&(bgmTimer||!next))return;
    mood=next;
    if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;}
    if(!mood||musicOff||sfxMuted()){CHIF.audio.setBgmActive("ctr",false);return;}
    step=0;
    CHIF.audio.setBgmActive("ctr",true);
    bgmTimer=setInterval(tickBgm,mood==="run"?165:225);
  }
  function stop(){mood="";if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;}CHIF.audio.setBgmActive("ctr",false);}
  function toggleMusic(){
    musicOff=!musicOff;
    try{localStorage.setItem(KEY,musicOff?"1":"0")}catch(_){}
    syncBgm();
    return musicOff;
  }
  CHIF.audio.registerBgm("ctr",{stop,sync:syncBgm});
  CHIF.audio.registerPack("ctr",playSfx);
  return {play:playSfx,setMood,stop,toggleMusic,isMusicOff:()=>musicOff};
})();

// --- PART 4B: CONTROL TUNING CONFIG & RANK BOARD INTEGRATION ---
const CTR_CTRL_KEY="chif_ctr_ctrl_v1";
let ctrCtrlCfg=(()=>{
  try{const v=JSON.parse(localStorage.getItem(CTR_CTRL_KEY)||"{}");return {scale:(v.scale==="sm"||v.scale==="lg")?v.scale:"md",haptics:v.haptics!==false};}
  catch(_){return {scale:"md",haptics:true};}
})();
function ctrSaveCtrlCfg(){try{localStorage.setItem(CTR_CTRL_KEY,JSON.stringify(ctrCtrlCfg))}catch(_){}}
let ctrRecordedMatchId=0;
function ctrRecordRankWinOnce(st,winnerRow){
  if(!st||!winnerRow||st.mode==="creative")return;
  const runner=st.runners?.[winnerRow.id];
  if(!runner||runner.ai)return;
  const key=st.matchStamp||(st.round+"_"+winnerRow.id+"_"+winnerRow.next);
  if(ctrRecordedMatchId===key)return;
  ctrRecordedMatchId=key;
  const photo=ctrRoom?(ctrPlayers?.[winnerRow.id]?.photo||""):(H.savedProfile?.photo||"");
  if(typeof bgRecordWin==="function")bgRecordWin(runner.name,"chiftrapsruns",photo).catch(()=>{});
}
function ctrFindMvpTrap(st){
  let best=null;
  (st.placed||[]).forEach(p=>{
    if((p.kills||0)>0&&(!best||(p.kills||0)>(best.kills||0)))best=p;
  });
  return best;
}

let ctrShake=0;
function ctrAddShake(amt){ctrShake=Math.min(18,Math.max(ctrShake,amt));}
function ctrSpawnRing(st,x,y,col,maxR=52){
  if(!st.rings)st.rings=[];
  st.rings.push({x,y,r:10,maxR,col,life:0.36,maxL:0.36});
  if(st.rings.length>36)st.rings.shift();
}
function ctrSpawnFloat(st,x,y,txt,col="#fef08a"){
  if(!st.floats)st.floats=[];
  st.floats.push({x,y,txt,col,life:1.05,maxL:1.05});
  if(st.floats.length>24)st.floats.shift();
}

let ctrSetup={
  mode:"party", // party | creative
  mapId:"pier",
  deckId:"full",
  targetPts:5,
  aiCount:3,
  myMascot:"fox",
  myHat:"none",
  gravMul:1.0,
  spdMul:1.0,
  trapPts:0.4,
  boxExtra:0,
  pvpBump:true
};

function ctrR(sub){return ref(db,"rooms/"+ctrRoom+"/"+sub)}
function ctrShuf(arr){return CHIF.utils.shuffle(arr);}
function ctrMascot(id){return ctrMascots().find(m=>m.id===id)||ctrMascots()[0]}
function ctrClamp(v,lo,hi){return v<lo?lo:(v>hi?hi:v)}
let ctrSnapPermDenied=false;
let ctrLastSnapTs=0;
let ctrMountedShell=""; // "" | "stage" | "pad" — prevents DOM nuking during gameplay!
let ctrPendingTap=null; // {x,y,phase,seq} for non-authority tap relay
let ctrLastProcessedTaps={}; // uid -> seq
function ctrIsMeTv(){return Boolean(ctrRoom&&ctrMeta?.tvUid&&ctrMeta.tvUid===H.uid)}
function ctrIsTvActive(){return Boolean(ctrRoom&&ctrMeta?.tvUid&&ctrPlayers[ctrMeta.tvUid])}
function ctrIsPhoneCtrlOnly(){return Boolean(ctrIsTvActive()&&!ctrIsMeTv()&&(ctrMeta?.tvFocus||"tv-only")==="tv-only"&&!ctrPeekPhone)}
function ctrIsAuthority(){
  if(ctrScreen==="off-play")return true;
  if(ctrRoom){
    if(ctrIsTvActive())return ctrIsMeTv();
    return ctrHost;
  }
  return false;
}
function ctrSetLiveClasses(on){
  document.documentElement.classList.toggle("ctr-live-html",Boolean(on));
  document.body.classList.toggle("ctr-live",Boolean(on));
}
function ctrOnActiveIds(){
  const tv=String(ctrMeta?.tvUid||"");
  return Object.keys(ctrPlayers||{}).filter(id=>id!==tv&&ctrPlayers[id]&&!ctrPlayers[id].spectator);
}

function ctrStopLoop(){
  CHIF.fx.stopLoop("ctr");ctrRaf=0;
  ctrCanvasBound=null;ctrPadBound=null;
}
function ctrStopOnline(){
  ctrUn.forEach(u=>{try{u()}catch(_){}});ctrUn=[];
  ctrRoom="";ctrHost=false;ctrMeta={};ctrPlayers={};ctrRemoteInputs={};ctrLastSentIn="";
  ctrSnapPermDenied=false;ctrLastSnapTs=0;ctrPendingTap=null;ctrLastProcessedTaps={};
}
function ctrStopAll(){
  ctrStopLoop();ctrStopOnline();CTR_AUDIO.stop();ctrShake=0;ctrMountedShell="";
  ctrScreen="";ctrState=null;ctrErr="";ctrRulesOpen=false;ctrPeekPhone=false;ctrThDrawerOpen=false;
  ctrLocalIn={mx:0,my:0,a:false,b:false,c:false,d:false,aEdge:false,bEdge:false,cEdge:false,dEdge:false};
  document.body.classList.remove("tv-screen-on");
  ctrSetLiveClasses(false);
  chifApplyGameModeClasses(false,false);
}
function ctrReturnHub(){
  ctrStopAll();CHIF.nav.goHome();
}
function ctrOpenGame(){
  ctrStopAll();
  ctrScreen="hub";
  ctrRender();
}

// ------------------------------------------------------------------
// Match State, Party Box, Creative Sandbox & Custom Rules
// ------------------------------------------------------------------
function ctrRollBox(roundNum,nPlayers,deckId,boxExtra=0){
  const deck=CTR_DECKS[deckId]||CTR_DECKS.full;
  const want=Math.min(8,Math.max(4,nPlayers+2+(+boxExtra||0)));
  const picks=[];
  if(roundNum>=2){const bs=["minibomb","bomb","bomb","megabomb"];picks.push(bs[(Math.random()*bs.length)|0]);}
  const sh=ctrShuf(deck.pool);
  for(const id of sh){
    if(picks.length>=want)break;
    if(!picks.includes(id)||sh.length<want)picks.push(id);
  }
  const cols=want>6?4:Math.min(3,picks.length);
  const gapX=cols===4?156:175,startX=cols===4?365:425;
  return picks.map((type,i)=>{
    const col=i%cols,row=(i/cols)|0;
    return {uid:"b"+roundNum+"_"+i,type,x:startX+col*gapX,y:252+row*126,takenBy:""};
  });
}

function ctrCreateMatch(players,opts){
  const mapId=CTR_MAPS[opts.mapId]?opts.mapId:"pier";
  const deckId=CTR_DECKS[opts.deckId]?opts.deckId:"full";
  const isCreative=(opts.mode==="creative");
  const rules={
    gravMul:+opts.gravMul||1.0,
    spdMul:+opts.spdMul||1.0,
    trapPts:+opts.trapPts||0.4,
    boxExtra:+opts.boxExtra||0,
    pvpBump:opts.pvpBump!==false
  };
  const m=CTR_MAPS[mapId];
  const order=players.map(p=>p.id);
  const runners={},scores={};
  const masList=ctrMascots();
  players.forEach((p,i)=>{
    const mas=ctrMascot(p.mascot||masList[i%masList.length].id);
    runners[p.id]={
      id:p.id,name:p.name||("Runner "+(i+1)),ai:Boolean(p.ai),mascot:mas.id,hat:p.hat||"none",
      x:m.start.x+(i%2)*28,y:m.start.y-16,vx:0,vy:0,w:38,h:46,facing:1,lean:0,hbCd:0,aiDelay:0,jumpCutDone:false,aiStuckHits:0,aiStuckX:0,aiLowT:0,
      onGround:false,wallDir:0,coyote:0,jumpBuf:0,wallLock:0,onIce:false,onHoney:false,tpCd:0,dropT:0,crouching:false,springCd:0,qjWin:0,aiStuckT:0,aiBackT:0,aiLastX:0,jetFuel:0,inBarrelId:"",barrelCd:0,barrelAng:0,
      alive:true,finished:false,finishTime:0,postTimer:0,coinGot:false,
      danceT:0,squash:1,deadSpin:0,killedBy:"",ragdollT:0,ghost:false,booT:0,
      cx:380+i*110,cy:260+(i%2)*80,pickedItem:isCreative?"wood":null,rot:0,flip:1,placed:false,aiWait:0.75+i*0.32
    };
    scores[p.id]=0;
  });
  return {
    game:"chiftrapsruns",
    mode:isCreative?"creative":"party",
    mapId,deckId,rules,
    targetPts:+opts.targetPts||5,
    round:1,
    phase:isCreative?"creative_build":"box",
    phaseTimer:isCreative?999:11,
    runTime:0,t:0,
    order,runners,scores,placed:[],
    box:isCreative?[]:ctrRollBox(1,order.length,deckId,rules.boxExtra),
    arrows:[],bees:[],parts:[],rings:[],floats:[],coinsCollected:{},slowT:0,
    firstFinishId:"",trapKills:{},gradeData:null,winnerId:"",
    banner:isCreative?"🛠️ SANDBOX BUILD! Pick any trap from the wheel & stamp freely!":"📦 PARTY BOX! Grab a contraption!"
  };
}


// ============================================================================
// DROP 3 (v238): INTERACTIVE TREEHOUSE HUB LOBBY (SOLO · ONLINE · TV MODE)
// ============================================================================
const CTR_TH_BLOCKS=[
  {x:20,y:585,w:1160,h:90,kind:"th_ground"},
  {x:20,y:215,w:34,h:370,kind:"piling"},
  {x:148,y:285,w:28,h:215,kind:"piling"},
  {x:185,y:455,w:225,h:24,kind:"wood",oneway:true},
  {x:455,y:435,w:290,h:26,kind:"wood",oneway:true},
  {x:785,y:455,w:385,h:24,kind:"wood",oneway:true},
  {x:415,y:265,w:745,h:24,kind:"wood",oneway:true},
  {x:402,y:562,w:56,h:23,kind:"th_spring"}
];

const CTR_TH_STATIONS=[
  {id:"wardrobe",x:295,y:410,w:92,h:76,lbl:"👗 Wardrobe",hint:"C: Mascot · D: Hat"},
  {id:"mode",x:490,y:542,w:102,h:68,lbl:"🎮 Mode Lever",hint:"C: Toggle Party / Sandbox"},
  {id:"rules",x:675,y:542,w:110,h:68,lbl:"⚙️ Rules Board",hint:"C: Open Rules & Modifiers"},
  {id:"launch",x:600,y:385,w:116,h:94,lbl:"🏁 START MATCH",hint:"C: Launch Selected Stage!"},
  {id:"map:pier",mapId:"pier",x:835,y:405,w:76,h:62,lbl:"🌊 Pier",hint:"C: Select · Double-C: Play!"},
  {id:"map:rooftop",mapId:"rooftop",x:930,y:405,w:76,h:62,lbl:"🏙️ Rooftop",hint:"C: Select · Double-C: Play!"},
  {id:"map:windmill",mapId:"windmill",x:1025,y:405,w:76,h:62,lbl:"🌾 Windmill",hint:"C: Select · Double-C: Play!"},
  {id:"map:waterfall",mapId:"waterfall",x:1120,y:405,w:76,h:62,lbl:"💧 Falls",hint:"C: Select · Double-C: Play!"},
  {id:"map:volcano",mapId:"volcano",x:535,y:215,w:80,h:62,lbl:"🌋 Volcano",hint:"C: Select · Double-C: Play!"},
  {id:"map:elevator",mapId:"elevator",x:695,y:215,w:80,h:62,lbl:"👻 Lift",hint:"C: Select · Double-C: Play!"},
  {id:"map:iceberg",mapId:"iceberg",x:865,y:215,w:80,h:62,lbl:"🧊 Iceberg",hint:"C: Select · Double-C: Play!"},
  {id:"map:space",mapId:"space",x:1035,y:215,w:80,h:62,lbl:"🚀 Orbit",hint:"C: Select · Double-C: Play!"}
];

let ctrThDrawerOpen=false;

function ctrMakeTreehouseState(players,opts){
  const st=ctrCreateMatch(players,{...opts,mode:opts.mode||"party"});
  st.phase="treehouse";
  st.phaseTimer=999;
  st.placed=[];st.box=[];st.arrows=[];st.bees=[];st.slowT=0;
  st.banner="🌳 WELCOME TO THE TREEHOUSE! Test jumps, visit the Wardrobe, pick a Stage Painting & Launch!";
  st.order.forEach((id,i)=>{
    const r=st.runners[id];if(!r)return;
    r.x=250+i*95;r.y=520;r.vx=0;r.vy=0;r.alive=true;r.finished=false;r.ghost=false;r.ragdollT=0;
    r.nearStation="";r.thCd=0;
  });
  return st;
}

function ctrSyncOnlineTreehouseRunners(st){
  if(!st||st.phase!=="treehouse"||!ctrRoom)return;
  const ids=ctrOnActiveIds();
  const masMap=ctrMeta.mascots||{},hatMap=ctrMeta.hats||{},masList=ctrMascots();
  ids.forEach((id,i)=>{
    if(!st.runners[id]){
      const mId=masMap[id]||masList[i%masList.length].id,hId=hatMap[id]||"none";
      st.runners[id]={
        id,name:ctrPlayers[id]?.name||("Runner "+(i+1)),ai:false,mascot:mId,hat:hId,
        x:260+(i*85)%420,y:510,vx:0,vy:0,w:38,h:46,facing:1,lean:0,hbCd:0,aiDelay:0,jumpCutDone:false,aiStuckHits:0,aiStuckX:0,aiLowT:0,
        onGround:false,wallDir:0,coyote:0,jumpBuf:0,wallLock:0,onIce:false,onHoney:false,tpCd:0,dropT:0,
        crouching:false,springCd:0,qjWin:0,aiStuckT:0,aiBackT:0,aiLastX:0,jetFuel:0,inBarrelId:"",barrelCd:0,barrelAng:0,
        alive:true,finished:false,finishTime:0,postTimer:0,coinGot:false,danceT:0.8,squash:1.2,deadSpin:0,killedBy:"",
        ragdollT:0,ghost:false,booT:0,cx:400,cy:260,pickedItem:null,rot:0,flip:1,placed:false,aiWait:0.8,nearStation:"",thCd:0
      };
      st.scores[id]=0;
      if(!st.order.includes(id))st.order.push(id);
      ctrSpawnParts(st,st.runners[id].x+17,st.runners[id].y+20,"#fde047",16);
      ctrSpawnFloat(st,st.runners[id].x+17,st.runners[id].y-16,"👋 "+st.runners[id].name+" JOINED!","#86efac");
      CTR_AUDIO.play("grab");
    }else{
      if(masMap[id])st.runners[id].mascot=masMap[id];
      if(hatMap[id])st.runners[id].hat=hatMap[id];
      st.runners[id].name=ctrPlayers[id]?.name||st.runners[id].name;
    }
  });
  st.order=st.order.filter(id=>ids.includes(id));
  st.mapId=CTR_MAPS[ctrMeta.mapId]?ctrMeta.mapId:(st.mapId||"pier");
  st.mode=(ctrMeta.mode==="creative")?"creative":"party";
  st.deckId=CTR_DECKS[ctrMeta.deckId]?ctrMeta.deckId:(st.deckId||"full");
  st.targetPts=+ctrMeta.targetPts||st.targetPts||5;
  if(ctrMeta.rules)st.rules={...st.rules,...ctrMeta.rules};
}

function ctrFindNearStation(r){
  const cx=r.x+r.w*0.5,cy=r.y+r.h*0.5;
  let best=null,bd=68;
  for(const stn of CTR_TH_STATIONS){
    const d=Math.hypot(cx-stn.x,cy-stn.y);
    if(d<bd){bd=d;best=stn;}
  }
  return best;
}

function ctrTriggerTreehouseStation(st,r,stn,isAltBtn=false){
  if(!stn||r.thCd>0)return;
  r.thCd=0.35;
  const isHostOrSolo=(ctrScreen==="off-play"||ctrHost||ctrIsMeTv()||r.id===ctrMeta.hostUid);
  if(stn.id==="wardrobe"){
    if(isAltBtn){
      const hi=CTR_HATS.findIndex(h=>h.id===(r.hat||"none"));
      const nh=CTR_HATS[(hi+1)%CTR_HATS.length];
      r.hat=nh.id;
      if(ctrScreen==="off-play"&&r.id==="me")ctrSetup.myHat=nh.id;
      if(ctrRoom&&!r.ai)update(ctrR("meta/hats"),{[r.id]:nh.id}).catch(()=>{});
      ctrSpawnFloat(st,r.x+17,r.y-18,nh.ico+" "+nh.name,"#fef08a");
    }else{
      const ml=ctrMascots(),mi=ml.findIndex(m=>m.id===r.mascot);
      const nm=ml[(mi+1)%ml.length];
      r.mascot=nm.id;
      if(ctrScreen==="off-play"&&r.id==="me")ctrSetup.myMascot=nm.id;
      if(ctrRoom&&!r.ai)update(ctrR("meta/mascots"),{[r.id]:nm.id}).catch(()=>{});
      ctrSpawnFloat(st,r.x+17,r.y-18,nm.ico+" "+nm.name,"#fef08a");
    }
    ctrSpawnParts(st,r.x+17,r.y+15,"#facc15",14);
    CTR_AUDIO.play("grab");
    return;
  }
  if(stn.id==="mode"){
    if(!isHostOrSolo){ctrSpawnFloat(st,stn.x,stn.y-30,"Host Only","#fca5a5");return;}
    const nextM=(st.mode==="creative")?"party":"creative";
    st.mode=nextM;ctrSetup.mode=nextM;
    if(ctrRoom)update(ctrR("meta"),{mode:nextM}).catch(()=>{});
    ctrSpawnParts(st,stn.x,stn.y,"#38bdf8",16);
    ctrSpawnFloat(st,stn.x,stn.y-28,nextM==="creative"?"🛠️ CREATIVE SANDBOX!":"🎉 PARTY MODE!","#7dd3fc");
    CTR_AUDIO.play("quickjump");
    ctrRenderOverlayOnly();
    return;
  }
  if(stn.id==="rules"){
    if(!isHostOrSolo){ctrSpawnFloat(st,stn.x,stn.y-30,"Host Only","#fca5a5");return;}
    ctrThDrawerOpen="rules";
    CTR_AUDIO.play("grab");
    ctrRenderOverlayOnly();
    return;
  }
  if(stn.mapId){
    if(!isHostOrSolo){ctrSpawnFloat(st,stn.x,stn.y-30,"Voted "+CTR_MAPS[stn.mapId].ico,"#bae6fd");CTR_AUDIO.play("grab");return;}
    if(st.mapId===stn.mapId&&!isAltBtn){ctrLaunchFromTreehouse();return;}
    st.mapId=stn.mapId;ctrSetup.mapId=stn.mapId;
    if(ctrRoom)update(ctrR("meta"),{mapId:stn.mapId}).catch(()=>{});
    ctrSpawnParts(st,stn.x,stn.y,"#fde047",18);
    ctrSpawnRing(st,stn.x,stn.y,"#fde047",54);
    ctrSpawnFloat(st,stn.x,stn.y-32,CTR_MAPS[stn.mapId].ico+" "+CTR_MAPS[stn.mapId].name+"!","#fef08a");
    CTR_AUDIO.play("coin");
    ctrRenderOverlayOnly();
    return;
  }
  if(stn.id==="launch"){
    if(!isHostOrSolo){ctrSpawnFloat(st,stn.x,stn.y-30,"Host Starts!","#fca5a5");return;}
    ctrLaunchFromTreehouse();
  }
}

function ctrStepTreehouse(st,dt){
  if(ctrRoom)ctrSyncOnlineTreehouseRunners(st);
  const solids=CTR_TH_BLOCKS;
  const gravMul=+(st.rules?.gravMul||1.0),spdMul=+(st.rules?.spdMul||1.0);
  for(const id of st.order){
    const r=st.runners[id];if(!r)continue;
    if(r.thCd>0)r.thCd=Math.max(0,r.thCd-dt);
    if(r.dropT>0)r.dropT=Math.max(0,r.dropT-dt);
    if(r.springCd>0)r.springCd=Math.max(0,r.springCd-dt);
    if(r.qjWin>0)r.qjWin=Math.max(0,r.qjWin-dt);
    if(r.danceT>0)r.danceT=Math.max(0,r.danceT-dt);

    let inp;
    if(r.ai){
      inp={mx:0,my:0,a:false,b:false,c:false,d:false,aEdge:false,bEdge:false,cEdge:false,dEdge:false};
      const wave=Math.sin(st.t*0.75+(r.id.charCodeAt(2)||1)*2.1);
      if(Math.abs(wave)>0.32)inp.mx=Math.sign(wave);
      if(r.onGround&&Math.random()<0.014){inp.a=true;inp.aEdge=true;}
      if(r.onGround&&Math.random()<0.004)r.danceT=0.7;
    }else{
      inp=ctrGetInputFor(st,r,dt);
    }

    const near=ctrFindNearStation(r);
    r.nearStation=near?near.id:"";
    if(!r.ai&&near){
      if(inp.cEdge){ctrTriggerTreehouseStation(st,r,near,false);if(st.phase!=="treehouse")return;}
      else if(inp.dEdge&&near.id==="wardrobe"){ctrTriggerTreehouseStation(st,r,near,true);}
    }else if(!r.ai&&inp.cEdge){
      r.danceT=0.7;CTR_AUDIO.play("grab");
    }

    const wantCrouch=Boolean(r.onGround&&inp.my>0.65&&Math.abs(inp.mx)<0.55);
    if(wantCrouch&&!r.crouching){r.crouching=true;r.y+=18;r.h=28;}
    else if(!wantCrouch&&r.crouching){r.crouching=false;r.y-=18;r.h=46;}
    if(inp.my>0.60&&inp.aEdge&&r.onGround){
      const onOw=solids.some(s=>s.oneway&&ctrRectOverlap(r.x+2,r.y+r.h-2,r.w-4,8,s.x,s.y,s.w,s.h));
      if(onOw){r.dropT=0.22;r.onGround=false;}
    }

    // UCH Mobile Edition Movement: Outer Stick Auto-Sprint (|mx|>0.68) + Crisp Turnaround Braking!
    const absMx=Math.abs(inp.mx);
    const sprintOn=Boolean(inp.b||absMx>0.68);
    const targetSpd=(absMx>0.18?(sprintOn?362:245):0)*spdMul*(r.crouching?0.45:1);
    if(r.wallLock>0){r.wallLock-=dt;}
    else if(absMx>0.18){
      const wantDir=Math.sign(inp.mx);
      const reversing=(r.onGround&&r.vx!==0&&Math.sign(r.vx)!==wantDir);
      const accel=(r.onGround?(reversing?6400:2900):2100)*spdMul;
      const desiredVx=wantDir*targetSpd;
      if(r.vx<desiredVx)r.vx=Math.min(desiredVx,r.vx+accel*dt);
      else if(r.vx>desiredVx)r.vx=Math.max(desiredVx,r.vx-accel*dt);
      r.facing=wantDir;
    }else{
      const fric=r.onGround?2900:640;
      if(Math.abs(r.vx)<=fric*dt)r.vx=0;else r.vx-=Math.sign(r.vx)*fric*dt;
    }
    r.lean=((r.lean||0)+((r.vx/380)*0.15-(r.lean||0))*14*dt);

    if(r.qjWin>0&&sprintOn&&r.vy<0){r.vy-=92;r.qjWin=0;r.squash=1.24;if(!r.ai)CTR_AUDIO.play("quickjump");}
    if(r.onGround)r.coyote=0.12;else r.coyote=Math.max(0,r.coyote-dt);
    if(inp.aEdge&&r.dropT<=0)r.jumpBuf=0.12;else r.jumpBuf=Math.max(0,r.jumpBuf-dt);

    if(r.jumpBuf>0){
      const jScale=Math.sqrt(Math.max(0.65,gravMul))*(sprintOn?1.05:1);
      if(r.coyote>0){
        r.vy=-512*jScale;r.onGround=false;r.coyote=0;r.jumpBuf=0;r.jumpCutDone=false;r.squash=1.22;
        ctrSpawnParts(st,r.x+19,r.y+r.h,"#e2e8f0",5);if(!r.ai)CTR_AUDIO.play("jump");
      }else if(r.wallDir!==0){
        const tw=(absMx>0.18&&Math.sign(inp.mx)===r.wallDir);
        r.vy=-505*jScale;r.vx=-r.wallDir*(tw?235:295)*spdMul;r.facing=-r.wallDir;
        r.wallLock=tw?0.07:0.095;r.qjWin=sprintOn?0:0.20;r.jumpBuf=0;r.jumpCutDone=false;r.squash=1.22;
        ctrSpawnParts(st,r.x+(r.wallDir>0?r.w:0),r.y+r.h*0.5,"#f8fafc",7);if(!r.ai)CTR_AUDIO.play("walljump");
      }
    }

    // Crisp One-Shot Short-Hop Cut on A release + UCH Two-Stage Gravity
    if(!inp.a&&r.vy<-160&&!r.jumpCutDone){r.vy*=0.56;r.jumpCutDone=true;}
    const effGrav=((r.vy<-105&&inp.a)?830:1760)*gravMul;
    r.vy+=effGrav*dt;
    if(r.wallDir!==0&&r.vy>0&&!r.onGround){
      const cap=inp.my<-0.40?36:(inp.my>0.45?340:115);
      if(r.vy>cap)r.vy=cap;
    }
    r.vy=Math.min(820,r.vy);

    r.x+=r.vx*dt;r.wallDir=0;
    for(const s of solids){
      if(s.oneway)continue;
      if(ctrRectOverlap(r.x,r.y+3,r.w,r.h-6,s.x,s.y,s.w,s.h)){
        if(r.vx>0){r.x=s.x-r.w;r.vx=0;r.wallDir=1;}
        else if(r.vx<0){r.x=s.x+s.w;r.vx=0;r.wallDir=-1;}
      }
    }
    if(r.wallDir===0&&!r.onGround){
      for(const s of solids){
        if(s.oneway)continue;
        if(ctrRectOverlap(r.x+2,r.y+4,r.w,r.h-8,s.x,s.y,s.w,s.h)){r.wallDir=1;break;}
        if(ctrRectOverlap(r.x-2,r.y+4,r.w,r.h-8,s.x,s.y,s.w,s.h)){r.wallDir=-1;break;}
      }
    }
    r.x=ctrClamp(r.x,54,CTR_W-54);

    const prevBot=r.y+r.h;
    r.y+=r.vy*dt;r.onGround=false;
    for(const s of solids){
      if(s.oneway){
        if(r.dropT<=0&&r.vy>=0&&prevBot<=s.y+10&&ctrRectOverlap(r.x+2,r.y,r.w-4,r.h,s.x,s.y,s.w,s.h)){r.y=s.y-r.h;r.vy=0;r.onGround=true;}
        continue;
      }
      if(ctrRectOverlap(r.x+2,r.y,r.w-4,r.h,s.x,s.y,s.w,s.h)){
        if(r.vy>=0){
          r.y=s.y-r.h;r.vy=0;r.onGround=true;
          if(s.kind==="th_spring"&&r.springCd<=0){
            r.springCd=0.2;r.vy=-810;r.onGround=false;r.squash=1.35;
            ctrSpawnParts(st,s.x+28,s.y,"#fde047",12);if(!r.ai)CTR_AUDIO.play("boing");
          }
        }else if(r.vy<0){r.y=s.y+s.h;r.vy=0;}
      }
    }
    if(r.y>CTR_H){r.x=560;r.y=480;r.vy=0;}
    r.squash+=(1-r.squash)*12*dt;

    if(st.rules?.pvpBump!==false){
      for(const oid of st.order){
        if(oid===id)continue;const o=st.runners[oid];if(!o)continue;
        if(ctrRectOverlap(r.x+3,r.y+2,r.w-6,r.h-4,o.x+3,o.y+2,o.w-6,o.h-4)){
          if(r.vy>60&&prevBot<=o.y+14){r.y=o.y-r.h;r.vy=-510;r.onGround=false;r.squash=1.3;o.squash=0.68;if(!r.ai)CTR_AUDIO.play("headbounce");}
          else{const push=(r.x+r.w*0.5<o.x+o.w*0.5)?-1:1;r.x+=push*3;o.x-=push*3;}
        }
      }
    }
  }
}

function ctrDrawTreehouseCanvas(st){
  const cv=document.getElementById("ctr-canvas");
  if(!cv||!st)return;
  const dpr=Math.min(2,window.devicePixelRatio||1);
  const W=cv.clientWidth||window.innerWidth,H=cv.clientHeight||window.innerHeight;
  if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);}
  const ctx=cv.getContext("2d");
  ctx.save();ctx.scale(dpr,dpr);

  const sky=ctx.createLinearGradient(0,0,0,H);
  sky.addColorStop(0,"#38bdf8");sky.addColorStop(0.55,"#93c5fd");sky.addColorStop(1,"#fef08a");
  ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);

  const sc=Math.min(W/CTR_W,H/CTR_H);
  const ox=(W-CTR_W*sc)*0.5,oy=(H-CTR_H*sc)*0.5;
  ctx.translate(ox,oy);ctx.scale(sc,sc);

  ctx.fillStyle="#86efac";ctx.beginPath();ctx.ellipse(260,610,420,160,0,Math.PI,0);ctx.ellipse(920,615,480,175,0,Math.PI,0);ctx.fill();

  // Distant Storybook Pine Ridge & Golden Sunbeams
  ctx.fillStyle="rgba(255,255,255,.12)";
  ctx.beginPath();ctx.moveTo(120,0);ctx.lineTo(270,0);ctx.lineTo(440,675);ctx.lineTo(220,675);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(760,0);ctx.lineTo(920,0);ctx.lineTo(1080,675);ctx.lineTo(860,675);ctx.closePath();ctx.fill();
  ctx.fillStyle="#4ade80";ctx.beginPath();ctx.ellipse(250,625,460,150,0,Math.PI,0);ctx.ellipse(930,628,500,165,0,Math.PI,0);ctx.fill();
  ctx.fillStyle="#22c55e";ctx.beginPath();ctx.ellipse(600,645,560,115,0,Math.PI,0);ctx.fill();

  // Giant Gnarled Oak Tree Trunk with Bark Grain & Root Flare
  const trG=ctx.createLinearGradient(515,0,695,0);
  trG.addColorStop(0,"#5c2d0e");trG.addColorStop(0.38,"#854d1e");trG.addColorStop(0.75,"#6b3812");trG.addColorStop(1,"#451a03");
  ctx.fillStyle=trG;ctx.strokeStyle="#2b1203";ctx.lineWidth=3.5;
  ctx.beginPath();
  ctx.moveTo(490,592);ctx.quadraticCurveTo(540,540,542,380);ctx.quadraticCurveTo(540,260,520,175);
  ctx.lineTo(682,175);ctx.quadraticCurveTo(662,265,660,380);ctx.quadraticCurveTo(662,540,712,592);
  ctx.closePath();ctx.fill();ctx.stroke();
  // Organic Bark Lines
  ctx.strokeStyle="rgba(43,18,3,.42)";ctx.lineWidth=2.2;
  [[562,210,558,545],[602,195,606,560],[638,215,642,540]].forEach(([x1,y1,x2,y2])=>{
    ctx.beginPath();ctx.moveTo(x1,y1);ctx.quadraticCurveTo((x1+x2)*0.5+8,(y1+y2)*0.5,x2,y2);ctx.stroke();
  });

  // Cozy Timber Treehouse Cabin Wall + Pitched Shingle Roof behind Center Deck!
  ctx.fillStyle="#92400e";ctx.strokeStyle="#3b1d08";ctx.lineWidth=3;
  ctx.beginPath();ctx.roundRect(478,286,244,154,6);ctx.fill();ctx.stroke();
  // Horizontal cabin timber boards
  ctx.strokeStyle="rgba(59,29,8,.35)";ctx.lineWidth=2;
  for(let y=306;y<435;y+=20){ctx.beginPath();ctx.moveTo(480,y);ctx.lineTo(720,y);ctx.stroke();}
  // Warm Glowing Cabin Windows
  [[502,316],[668,316]].forEach(([wx,wy])=>{
    ctx.fillStyle="#fef08a";ctx.strokeStyle="#451a03";ctx.lineWidth=2.5;
    ctx.fillRect(wx,wy,30,34);ctx.strokeRect(wx,wy,30,34);
    ctx.beginPath();ctx.moveTo(wx+15,wy);ctx.lineTo(wx+15,wy+34);ctx.moveTo(wx,wy+17);ctx.lineTo(wx+30,wy+17);ctx.stroke();
  });
  // Pitched Wooden Shingle Roof
  ctx.fillStyle="#b45309";ctx.strokeStyle="#3b1d08";ctx.lineWidth=3.5;
  ctx.beginPath();ctx.moveTo(454,294);ctx.lineTo(600,230);ctx.lineTo(746,294);ctx.closePath();ctx.fill();ctx.stroke();

  // Organic Tapered Oak Branches Supporting Balconies
  ctx.fillStyle="#6b3812";ctx.strokeStyle="#2b1203";ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(545,442);ctx.quadraticCurveTo(400,455,215,465);ctx.lineTo(215,484);ctx.quadraticCurveTo(410,480,545,470);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(655,442);ctx.quadraticCurveTo(850,455,1140,464);ctx.lineTo(1140,482);ctx.quadraticCurveTo(850,478,655,470);ctx.closePath();ctx.fill();ctx.stroke();

  // Rope Ladder (Right Side of Center Trunk)
  ctx.strokeStyle="#d97706";ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(742,275);ctx.lineTo(742,585);ctx.moveTo(768,275);ctx.lineTo(768,585);ctx.stroke();
  for(let ly=292;ly<575;ly+=24){ctx.fillStyle="#a16207";ctx.fillRect(740,ly,30,5);}

  // Rich Layered Scalloped Oak Canopy Foliage (Sunlit Top + Deep Forest Shadow)
  [[210,122,102,"#14532d"],[360,88,122,"#166534"],[540,70,138,"#14532d"],[720,76,134,"#166534"],[910,92,126,"#14532d"],[1070,124,108,"#166534"]].forEach(([lx,ly,lr,col])=>{
    ctx.fillStyle=col;ctx.beginPath();ctx.arc(lx,ly,lr,0,Math.PI*2);ctx.fill();
  });
  [[240,104,76,"#22c55e"],[410,76,88,"#4ade80"],[590,58,96,"#22c55e"],[780,68,90,"#4ade80"],[960,84,84,"#22c55e"],[1095,112,68,"#4ade80"]].forEach(([lx,ly,lr,col])=>{
    ctx.fillStyle=col;ctx.globalAlpha=0.52;ctx.beginPath();ctx.arc(lx,ly,lr,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
  });

  // Glowing Hanging Paper Lanterns on Festoon Cord
  ctx.strokeStyle="#29150b";ctx.lineWidth=2.2;
  ctx.beginPath();ctx.moveTo(185,172);ctx.quadraticCurveTo(600,224,1115,172);ctx.stroke();
  const lCols=["#fef08a","#fb923c","#f472b6","#38bdf8"];
  for(let i=0;i<9;i++){
    const lx=228+i*104,ly=183+Math.sin((i/8)*Math.PI)*24;
    ctx.fillStyle="rgba(254,240,138,.25)";ctx.beginPath();ctx.arc(lx,ly+6,14,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=lCols[i%4];ctx.strokeStyle="#451a03";ctx.lineWidth=1.8;
    ctx.beginPath();ctx.ellipse(lx,ly+6,6.5,8.5,0,0,Math.PI*2);ctx.fill();ctx.stroke();
  }

  // Hand-Crafted Wooden Hanging Signboard (Room Code or Treehouse Guide)
  ctx.save();
  ctx.strokeStyle="#78350f";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(222,110);ctx.lineTo(222,135);ctx.moveTo(364,110);ctx.lineTo(364,135);ctx.stroke();
  ctx.fillStyle="#1e3a2f";ctx.strokeStyle="#78350f";ctx.lineWidth=5.5;
  ctx.beginPath();ctx.roundRect(192,132,202,84,10);ctx.fill();ctx.stroke();
  if(ctrRoom){
    ctx.fillStyle="#fde047";ctx.font="950 11px system-ui,sans-serif";ctx.textAlign="center";
    ctx.fillText(ctrIsTvActive()?"📺 TV ROOM CODE":"🌐 ONLINE ROOM",293,152);
    ctx.fillStyle="#fff";ctx.font="1000 26px monospace";ctx.fillText(ctrRoom,293,184);
    ctx.fillStyle="#86efac";ctx.font="900 11px system-ui,sans-serif";ctx.fillText(st.order.length+" / 8 Runners Ready",293,205);
  }else{
    ctx.fillStyle="#fde047";ctx.font="950 12.5px system-ui,sans-serif";ctx.textAlign="center";ctx.fillText("🌳 TREEHOUSE HUB",293,156);
    ctx.fillStyle="#e0f2fe";ctx.font="800 11px system-ui,sans-serif";ctx.fillText("Wall-Jump Practice ⬅️",293,178);
    ctx.fillText("Jump to Paintings & Press C!",293,198);
  }
  ctx.restore();

  // Treehouse Platforms
  CTR_TH_BLOCKS.forEach(s=>{
    if(s.kind==="th_ground"){
      ctx.fillStyle="#78350f";ctx.fillRect(s.x,s.y+18,s.w,s.h-18);
      ctx.fillStyle="#22c55e";ctx.strokeStyle="#14532d";ctx.lineWidth=3.5;
      ctx.beginPath();ctx.roundRect(s.x,s.y,s.w,22,8);ctx.fill();ctx.stroke();
    }else if(s.kind==="piling"){ctrDrawWoodPlank(ctx,s.x,s.y,s.w,s.h,true);}
    else if(s.kind==="th_spring"){ctrDrawPlacedItem(ctx,{type:"spring",x:s.x+28,y:s.y+12,w:56,h:28,rot:0},st.t,1,null);}
    else{ctrDrawWoodPlank(ctx,s.x,s.y,s.w,s.h,false);}
  });
  ctx.fillStyle="rgba(15,23,42,.72)";ctx.beginPath();ctx.roundRect(58,255,82,22,7);ctx.fill();
  ctx.fillStyle="#fef08a";ctx.font="900 10px system-ui,sans-serif";ctx.textAlign="center";ctx.fillText("WALL-JUMP!",99,270);

  // Interactive Stations
  const myId=(ctrScreen==="off-play")?"me":H.uid;
  const myNear=st.runners[myId]?.nearStation||"";
  CTR_TH_STATIONS.forEach(stn=>{
    const isNear=(myNear===stn.id);
    ctx.save();ctx.translate(stn.x,stn.y);
    if(stn.id==="wardrobe"){
      ctx.fillStyle="#92400e";ctx.strokeStyle="#451a03";ctx.lineWidth=3;
      ctx.beginPath();ctx.roundRect(-42,-36,84,80,8);ctx.fill();ctx.stroke();
      ctx.fillStyle="#bae6fd";ctx.fillRect(-28,-24,56,48);ctx.strokeRect(-28,-24,56,48);
      ctx.font="28px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("👗",0,0);
      ctx.fillStyle="#fef08a";ctx.font="950 11px system-ui,sans-serif";ctx.fillText("WARDROBE",0,-46);
    }else if(stn.id==="mode"){
      const isCre=(st.mode==="creative");
      ctx.fillStyle=isCre?"#7c3aed":"#0284c7";ctx.strokeStyle="#fef08a";ctx.lineWidth=3;
      ctx.beginPath();ctx.roundRect(-48,-28,96,56,12);ctx.fill();ctx.stroke();
      ctx.fillStyle="#fff";ctx.font="950 12px system-ui,sans-serif";ctx.textAlign="center";
      ctx.fillText(isCre?"🛠️ SANDBOX":"🎉 PARTY",0,-4);
      ctx.fillStyle="#fef08a";ctx.font="800 10px system-ui,sans-serif";ctx.fillText("Press C to Flip",0,14);
    }else if(stn.id==="rules"){
      ctx.fillStyle="#1e293b";ctx.strokeStyle="#facc15";ctx.lineWidth=3;
      ctx.beginPath();ctx.roundRect(-52,-28,104,56,12);ctx.fill();ctx.stroke();
      ctx.fillStyle="#fef08a";ctx.font="950 12px system-ui,sans-serif";ctx.textAlign="center";ctx.fillText("⚙️ RULES",0,-4);
      ctx.fillStyle="#cbd5e1";ctx.font="800 10px system-ui,sans-serif";ctx.fillText("Grav "+(st.rules?.gravMul||1)+"x · "+(st.targetPts||5)+"pt",0,14);
    }else if(stn.id==="launch"){
      const pulse=1+0.04*Math.sin(st.t*5);ctx.scale(pulse,pulse);
      ctx.fillStyle="rgba(34,197,94,.28)";ctx.strokeStyle="#4ade80";ctx.lineWidth=4;
      ctx.beginPath();ctx.roundRect(-54,-48,108,98,18);ctx.fill();ctx.stroke();
      ctx.fillStyle="#15803d";ctx.strokeStyle="#fef08a";ctx.lineWidth=3;
      ctx.beginPath();ctx.roundRect(-50,-42,100,32,9);ctx.fill();ctx.stroke();
      ctx.fillStyle="#fef08a";ctx.font="1000 13px system-ui,sans-serif";ctx.textAlign="center";ctx.fillText("🏁 LAUNCH!",0,-22);
      const curM=CTR_MAPS[st.mapId]||CTR_MAPS.pier;
      ctx.fillStyle="#fff";ctx.font="900 11px system-ui,sans-serif";ctx.fillText(curM.ico+" "+curM.name,0,10);
      ctx.fillStyle="#bbf7d0";ctx.font="850 10px system-ui,sans-serif";ctx.fillText("Press C / Tap",0,28);
    }else if(stn.mapId){
      const mp=CTR_MAPS[stn.mapId],sel=(st.mapId===stn.mapId);
      ctx.fillStyle=sel?"#facc15":"#92400e";ctx.strokeStyle=sel?"#fef9c3":"#451a03";ctx.lineWidth=sel?4:3;
      ctx.beginPath();ctx.roundRect(-38,-31,76,62,8);ctx.fill();ctx.stroke();
      const pg=ctx.createLinearGradient(0,-25,0,25);pg.addColorStop(0,mp.sky[0]);pg.addColorStop(1,mp.sky[2]);
      ctx.fillStyle=pg;ctx.fillRect(-31,-24,62,48);
      ctx.font="22px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(mp.ico,0,-4);
      ctx.fillStyle="rgba(15,23,42,.82)";ctx.fillRect(-31,10,62,15);
      ctx.fillStyle="#fff";ctx.font="900 9.5px system-ui,sans-serif";ctx.fillText(mp.name.split(" ")[0],0,18);
      if(sel){
        ctx.fillStyle="#22c55e";ctx.strokeStyle="#fff";ctx.lineWidth=2;
        ctx.beginPath();ctx.roundRect(-30,-44,60,16,8);ctx.fill();ctx.stroke();
        ctx.fillStyle="#fff";ctx.font="950 9px system-ui,sans-serif";ctx.fillText("SELECTED ✓",0,-36);
      }
    }
    if(isNear){
      ctx.strokeStyle="#fef08a";ctx.lineWidth=3;ctx.setLineDash([6,4]);
      ctx.strokeRect(-stn.w*0.5-6,-stn.h*0.5-6,stn.w+12,stn.h+12);ctx.setLineDash([]);
    }
    ctx.restore();
  });

  st.order.forEach(id=>{const r=st.runners[id];if(r)ctrDrawMascot(ctx,r,st.t);});
  (st.rings||[]).forEach(rg=>{ctx.save();ctx.globalAlpha=Math.max(0,rg.life/rg.maxL);ctx.strokeStyle=rg.col;ctx.lineWidth=4;ctx.beginPath();ctx.arc(rg.x,rg.y,rg.r,0,Math.PI*2);ctx.stroke();ctx.restore();});
  st.parts.forEach(p=>{ctx.save();ctx.globalAlpha=Math.min(1,p.life*2);ctx.fillStyle=p.col;ctx.beginPath();ctx.arc(p.x,p.y,p.sz,0,Math.PI*2);ctx.fill();ctx.restore();});
  (st.floats||[]).forEach(fl=>{ctx.save();ctx.globalAlpha=Math.min(1,(fl.life/fl.maxL)*1.6);ctx.font="1000 18px system-ui,sans-serif";ctx.textAlign="center";ctx.lineWidth=4.5;ctx.strokeStyle="rgba(15,23,42,.92)";ctx.strokeText(fl.txt,fl.x,fl.y);ctx.fillStyle=fl.col;ctx.fillText(fl.txt,fl.x,fl.y);ctx.restore();});
  ctx.restore();
}

function ctrStartTreehouseOffline(){
  ctrStopLoop();ctrThDrawerOpen=false;
  const meName=(typeof H.savedProfile!=="undefined"&&H.savedProfile?.name)?H.savedProfile.name:"You";
  const aiNames=["Milo","Nova","Kira"];
  const others=ctrMascots().map(x=>x.id).filter(id=>id!==ctrSetup.myMascot);
  const hats=CTR_HATS.map(h=>h.id);
  const pls=[{id:"me",name:meName,mascot:ctrSetup.myMascot,hat:ctrSetup.myHat,ai:false}];
  const cnt=Math.max(1,Math.min(3,+ctrSetup.aiCount||3));
  for(let i=0;i<cnt;i++)pls.push({id:"ai"+i,name:aiNames[i],mascot:others[i%others.length],hat:hats[(i+1)%hats.length],ai:true});
  ctrState=ctrMakeTreehouseState(pls,{
    mode:ctrSetup.mode,mapId:ctrSetup.mapId,deckId:ctrSetup.deckId,targetPts:ctrSetup.targetPts,
    gravMul:ctrSetup.gravMul,spdMul:ctrSetup.spdMul,trapPts:ctrSetup.trapPts,boxExtra:ctrSetup.boxExtra,pvpBump:ctrSetup.pvpBump
  });
  ctrScreen="off-play";
  ctrRender();
}

async function ctrSendHostCmd(type,payload={}){
  if(!ctrRoom)return;
  if(ctrHost){
    if(type==="start-match")await ctrHostStartMatch();
    else if(type==="treehouse")await ctrEnterOnlineTreehouse();
    else if(type==="lobby")await update(ctrR("bgState"),{phase:"waiting"}).catch(()=>{});
    else if(type==="meta")await update(ctrR("meta"),payload).catch(()=>{});
    else if(type==="rules")await update(ctrR("meta/rules"),payload).catch(()=>{});
    return;
  }
  await set(ctrR("bgAction"),{type:"ctr_"+type,payload,byUid:H.uid,ts:Date.now()}).catch(()=>{});
}

async function ctrEnterOnlineTreehouse(){
  if(!ctrRoom||!(ctrHost||ctrIsMeTv()))return;
  if(!ctrHost){await ctrSendHostCmd("treehouse");return;}
  ctrThDrawerOpen=false;
  const ids=ctrOnActiveIds().slice(0,8),masMap=ctrMeta.mascots||{},hatMap=ctrMeta.hats||{},masList=ctrMascots();
  const pls=ids.map((id,i)=>({
    id,name:ctrPlayers[id]?.name||("Runner "+(i+1)),
    mascot:masMap[id]||masList[i%masList.length].id,hat:hatMap[id]||"none",ai:false
  }));
  const rls=ctrMeta.rules||{};
  const thSt=ctrMakeTreehouseState(pls,{
    mode:ctrMeta.mode||"party",mapId:ctrMeta.mapId||"pier",deckId:ctrMeta.deckId||"full",targetPts:+ctrMeta.targetPts||5,
    gravMul:+rls.gravMul||1,spdMul:+rls.spdMul||1,trapPts:+rls.trapPts||0.4,boxExtra:+rls.boxExtra||0,pvpBump:rls.pvpBump!==false
  });
  await remove(ctrR("cgDrag/ctrIn")).catch(()=>{});
  await set(ctrR("bgState"),{
    hostUid:ctrMeta.hostUid||H.uid,game:"chiftrapsruns",phase:"treehouse",matchId:Date.now(),
    players:pls,mode:thSt.mode,mapId:thSt.mapId,deckId:thSt.deckId,targetPts:thSt.targetPts,rules:thSt.rules
  });
  ctrState=thSt;ctrScreen="on-play";
  if(ctrIsAuthority())ctrPushSnapshot(thSt);
  ctrRender();
}

async function ctrLaunchFromTreehouse(){
  ctrThDrawerOpen=false;
  if(ctrScreen==="off-play"){ctrStartOffline();return;}
  if(ctrRoom&&(ctrHost||ctrIsMeTv())){ctrState=null;await ctrHostStartMatch();}
}

function ctrTreehouseDrawerHtml(st){
  if(!ctrThDrawerOpen||!st||st.phase!=="treehouse")return "";
  const isOn=Boolean(ctrRoom),canEdit=(!isOn||ctrHost||ctrIsMeTv());
  if(ctrThDrawerOpen==="qr"&&isOn){
    const qrHtml=(typeof chifQrLobbyCardHtml==="function")?chifQrLobbyCardHtml(ctrRoom,"Chif Traps Runs"):('<div class="idg-code">'+bgEsc(ctrRoom)+'</div>');
    const isTv=ctrIsMeTv(),tvOn=ctrIsTvActive(),tvFocus=(ctrMeta.tvFocus==="both")?"both":"tv-only";
    return '<div class="ctr-drawer-ov" data-ctr="th-drawer-close"><div class="ctr-drawer-box" onclick="event.stopPropagation()">'
      +'<div class="row" style="margin-bottom:8px"><h3>📺 Room Invite &amp; TV Mode</h3><span style="flex:1"></span><button type="button" class="chip" data-ctr="th-drawer-close">Close</button></div>'
      +qrHtml
      +(ctrHost?('<div class="chips" style="margin:8px 0">'
          +(isTv?'<button type="button" class="chip on" data-ctr="tv-set" data-v="">✕ Turn Off TV Screen</button>'
            :'<button type="button" class="chip" data-ctr="tv-set" data-v="'+bgEsc(H.uid)+'">📺 Make This Device TV Screen</button>')
          +(tvOn?'<button type="button" class="chip '+(tvFocus==="tv-only"?'on':'')+'" data-ctr="tv-focus" data-v="tv-only">🎮 Phones = Gamepad</button><button type="button" class="chip '+(tvFocus==="both"?'on':'')+'" data-ctr="tv-focus" data-v="both">📺📱 Mirror</button>':'')
        +'</div>'):'')
      +'<button type="button" class="ctr-btn" style="width:100%;margin-top:8px" data-ctr="th-drawer-close">Back to Treehouse!</button>'
    +'</div></div>';
  }
  const curMode=st.mode||"party",rls=st.rules||{gravMul:1,spdMul:1,trapPts:0.4,pvpBump:true};
  const pre=isOn?"on-":"set-";
  return '<div class="ctr-drawer-ov" data-ctr="th-drawer-close"><div class="ctr-drawer-box" onclick="event.stopPropagation()">'
    +'<div class="row" style="margin-bottom:8px"><h3>⚙️ Treehouse Rules &amp; Modifiers</h3><span style="flex:1"></span><button type="button" class="chip" data-ctr="th-drawer-close">Close</button></div>'
    +'<div class="ctr-rule-row"><span class="ctr-rule-lbl">🎮 Mode</span><div class="chips">'
      +'<button type="button" class="chip '+(curMode==="party"?'on':'')+'" data-ctr="'+pre+'mode" data-v="party" '+(!canEdit?'disabled':'')+'>🎉 Party</button>'
      +'<button type="button" class="chip '+(curMode==="creative"?'on':'')+'" data-ctr="'+pre+'mode" data-v="creative" '+(!canEdit?'disabled':'')+'>🛠️ Sandbox</button>'
    +'</div></div>'
    +'<div class="ctr-rule-row"><span class="ctr-rule-lbl">🪐 Gravity</span><div class="chips">'
      +[[0.58,"Moon"],[1.0,"Normal"],[1.42,"Heavy"]].map(([v,l])=>'<button type="button" class="chip '+((+rls.gravMul||1)===v?'on':'')+'" data-ctr="'+pre+'grav" data-v="'+v+'" '+(!canEdit?'disabled':'')+'>'+l+'</button>').join("")
    +'</div></div>'
    +'<div class="ctr-rule-row"><span class="ctr-rule-lbl">⚡ Run Speed</span><div class="chips">'
      +[[0.8,"Chill"],[1.0,"Normal"],[1.35,"Turbo"]].map(([v,l])=>'<button type="button" class="chip '+((+rls.spdMul||1)===v?'on':'')+'" data-ctr="'+pre+'spd" data-v="'+v+'" '+(!canEdit?'disabled':'')+'>'+l+'</button>').join("")
    +'</div></div>'
    +'<div class="ctr-rule-row"><span class="ctr-rule-lbl">🤕 Head-Bounce</span><div class="chips">'
      +'<button type="button" class="chip '+(rls.pvpBump!==false?'on':'')+'" data-ctr="'+pre+'pvp" data-v="1" '+(!canEdit?'disabled':'')+'>ON</button>'
      +'<button type="button" class="chip '+(rls.pvpBump===false?'on':'')+'" data-ctr="'+pre+'pvp" data-v="0" '+(!canEdit?'disabled':'')+'>OFF</button>'
    +'</div></div>'
    +'<div class="ctr-rule-row"><span class="ctr-rule-lbl">📦 Trap Deck</span><div class="chips">'
      +Object.values(CTR_DECKS).map(d=>'<button type="button" class="chip '+((st.deckId||"full")===d.id?'on':'')+'" data-ctr="'+pre+'deck" data-v="'+d.id+'" '+(!canEdit?'disabled':'')+'>'+d.name+'</button>').join("")
    +'</div></div>'
    +'<div class="ctr-rule-row"><span class="ctr-rule-lbl">🏆 Target Pts</span><div class="chips">'
      +[3,5,7,10].map(p=>'<button type="button" class="chip '+((+st.targetPts||5)===p?'on':'')+'" data-ctr="'+pre+'pts" data-v="'+p+'" '+(!canEdit?'disabled':'')+'>'+p+' pts</button>').join("")
    +'</div></div>'
    +(!isOn?('<div class="ctr-rule-row"><span class="ctr-rule-lbl">🤖 AI Bots</span><div class="chips">'
        +[1,2,3].map(n=>'<button type="button" class="chip '+(ctrSetup.aiCount===n?'on':'')+'" data-ctr="set-ai" data-v="'+n+'">'+(n+1)+'P</button>').join("")
      +'</div></div>'):'')
    +'<button type="button" class="ctr-btn" style="width:100%;margin-top:12px" data-ctr="th-drawer-close">✅ Done — Back to Treehouse</button>'
  +'</div></div>';
}

function ctrStartPlacePhase(st){
  st.phase="place";st.phaseTimer=14;
  st.banner="🔨 PLACE PHASE! A: Place · B: Rotate · C: Flip";
  st.order.forEach((id,i)=>{
    const r=st.runners[id];if(!r)return;
    r.placed=false;r.rot=0;r.flip=1;
    if(!r.pickedItem){
      const free=st.box.find(b=>!b.takenBy);
      if(free){free.takenBy=id;r.pickedItem=free.type;}
    }
    r.cx=400+((i*150)%500);r.cy=300;r.aiWait=0.65+i*0.4;
  });
  window.CHIF_SFX?.play("start");
}

function ctrStartRunPhase(st){
  const m=CTR_MAPS[st.mapId]||CTR_MAPS.pier;
  st.phase="run";st.phaseTimer=(st.mode==="creative")?999:38;st.runTime=0;
  st.arrows=[];st.bees=[];st.rings=[];st.floats=[];st.coinsCollected={};st.slowT=0;st.firstFinishId="";st.trapKills={};st.roundTrapKills={};
  st.banner=(st.mode==="creative")?"🏁 SANDBOX TEST RUN! Tap 🛠️ Build anytime!":"🏁 RUN! Wall-jump & survive to the Flag!";
  st.order.forEach((id,i)=>{
    const r=st.runners[id];if(!r)return;
    r.x=m.start.x+(i*24)-30;r.y=m.start.y-48;r.vx=0;r.vy=0;r.facing=1;r.lean=0;r.hbCd=0;r.aiDelay=r.ai?(0.18+i*0.22):0;
    r.onGround=false;r.wallDir=0;r.coyote=0;r.jumpBuf=0;r.wallLock=0;
    r.onIce=false;r.onHoney=false;r.tpCd=0;r.dropT=0;r.crouching=false;r.springCd=0;r.qjWin=0;r.aiStuckT=0;r.aiBackT=0;r.aiLastX=r.x;r.w=38;r.h=46;r.jumpCutDone=false;r.aiStuckHits=0;r.aiStuckX=r.x;r.aiLowT=0;r.jetFuel=0;r.inBarrelId="";r.barrelCd=0;r.barrelAng=0;
    r.alive=true;r.finished=false;r.finishTime=0;r.postTimer=0;
    r.coinGot=false;r.danceT=0;r.squash=1;r.deadSpin=0;r.killedBy="";r.ragdollT=0;r.ghost=false;r.booT=0;
    if(st.mode!=="creative"){r.pickedItem=null;r.placed=false;}
  });
  st.placed.forEach(p=>{
    p.broken=false;
    if(["crossbow","cannon","hockey","tennis","airplane"].includes(p.type))p.fireT=1.2+Math.random()*0.6;
    if(p.type==="glove"){p.punchT=0;p.coolT=0;}
    if(p.type==="crumble"){p.shakeT=0;p.goneT=0;}
    if(p.type==="flipblock"){p.flipTrigT=0;p.flipOpenT=0;}
    if(p.type==="triggerspikes"){p.tsState="idle";p.tsT=0;}
    if(p.type==="fallingblock"){p.fbState="idle";p.fbY=p.baseY??p.y;p.fbVy=0;p.fbT=0;}
    if(p.type==="beehive"){p.beeCd=0;}
  });
  window.CHIF_SFX?.play("fanfare");
}

function ctrEnterCreativeBuild(st){
  st.phase="creative_build";st.phaseTimer=999;st.arrows=[];st.coinsCollected={};
  st.banner="🛠️ SANDBOX BUILD! Pick any trap from the wheel & stamp freely!";
  st.order.forEach((id,i)=>{
    const r=st.runners[id];if(!r)return;
    r.placed=false;
    if(!r.pickedItem)r.pickedItem="wood";
    r.cx=420+(i*110)%480;r.cy=300;
  });
  ctrRenderOverlayOnly();
}

function ctrFinishRoundAndGrade(st){
  if(st.mode==="creative"){
    // In Creative Sandbox, auto-respawn runners right back at start!
    ctrStartRunPhase(st);
    return;
  }
  st.phase="grade";st.phaseTimer=5.2;
  const n=st.order.length;
  const finishers=st.order.filter(id=>st.runners[id]?.finished);
  const tooEasy=(n>=2&&finishers.length===n);
  const tooHard=(finishers.length===0);
  const maxBefore=Math.max(0,...st.order.map(id=>st.scores[id]||0));
  const trapMul=+(st.rules?.trapPts||0.4);
  const rows=[];
  st.order.forEach(id=>{
    const r=st.runners[id];
    const prev=+(st.scores[id]||0).toFixed(2);
    const awards=[];let add=0;
    if(!tooEasy&&!tooHard){
      if(r.finished){
        awards.push({k:"goal",lbl:"Goal +1.0",v:1.0});add+=1.0;
        if(st.firstFinishId===id&&finishers.length>1){awards.push({k:"first",lbl:"First! +0.2",v:0.2});add+=0.2;}
        if(finishers.length===1&&n>=2){awards.push({k:"solo",lbl:"Solo! +0.5",v:0.5});add+=0.5;}
        if(r.coinGot){awards.push({k:"coin",lbl:"Coin! +0.5",v:0.5});add+=0.5;}
        if(!r.alive){awards.push({k:"post",lbl:"Postmortem! +0.4",v:0.4});add+=0.4;}
        if(maxBefore-prev>=2.0){awards.push({k:"come",lbl:"Comeback! +0.4",v:0.4});add+=0.4;}
      }
      const tk=st.trapKills[id]||0;
      if(tk>0){const tv=+(tk*trapMul).toFixed(1);awards.push({k:"trap",lbl:"Trap! +"+tv,v:tv});add+=tv;}
    }
    const next=+(prev+add).toFixed(2);
    st.scores[id]=next;
    rows.push({id,name:r.name,mascot:r.mascot,hat:r.hat||"none",prev,add:+add.toFixed(2),next,awards});
  });
  rows.sort((a,b)=>b.next-a.next);
  const top=rows[0];
  const won=(top&&top.next>=st.targetPts&&!tooEasy&&!tooHard);
  const mvpP=ctrFindMvpTrap(st);
  const mvpTrap=mvpP?{type:mvpP.type,ico:CTR_ITEMS[mvpP.type]?.ico||"⚙️",name:ctrItemName(mvpP.type),owner:st.runners?.[mvpP.owner]?.name||"Builder",kills:mvpP.kills||0}:null;
  st.gradeData={
    round:st.round,tooEasy,tooHard,rows,mvpTrap,
    headline:won?("👑 "+top.name+" WINS CHIF TRAPS RUNS!"):(tooEasy?"😎 TOO EASY! Everyone Finished — 0 Pts!":(tooHard?"💀 TOO HARD! Nobody Made It — 0 Pts!":("🏆 Round "+st.round+" Results!")))
  };
  if(won){st.phase="match_end";st.winnerId=top.id;ctrRecordRankWinOnce(st,top);window.CHIF_SFX?.play("win");}
  else window.CHIF_SFX?.play(tooEasy||tooHard?"wrong":"coin");
  ctrRenderOverlayOnly();
}

function ctrStartNextRound(st){
  // Auto-add any runners who joined the room mid-match so they play the new round!
  if(ctrRoom&&ctrIsAuthority()){
    const activeIds=ctrOnActiveIds(),masMap=ctrMeta.mascots||{},hatMap=ctrMeta.hats||{},masList=ctrMascots();
    activeIds.forEach((id,i)=>{
      if(!st.runners[id]&&st.order.length<8){
        const mId=masMap[id]||masList[i%masList.length].id,hId=hatMap[id]||"none";
        st.runners[id]={
          id,name:ctrPlayers[id]?.name||("Runner "+(i+1)),ai:false,mascot:mId,hat:hId,
          x:115,y:400,vx:0,vy:0,w:38,h:46,facing:1,lean:0,hbCd:0,aiDelay:0,jumpCutDone:false,aiStuckHits:0,aiStuckX:0,aiLowT:0,
          onGround:false,wallDir:0,coyote:0,jumpBuf:0,wallLock:0,onIce:false,onHoney:false,tpCd:0,dropT:0,
          crouching:false,springCd:0,qjWin:0,aiStuckT:0,aiBackT:0,aiLastX:0,jetFuel:0,inBarrelId:"",barrelCd:0,barrelAng:0,
          alive:true,finished:false,finishTime:0,postTimer:0,coinGot:false,danceT:0,squash:1,deadSpin:0,killedBy:"",
          ragdollT:0,ghost:false,booT:0,cx:400,cy:260,pickedItem:null,rot:0,flip:1,placed:false,aiWait:0.8,nearStation:"",thCd:0
        };
        st.scores[id]=st.scores[id]||0;
        st.order.push(id);
      }
    });
  }
  st.round=(st.round||1)+1;
  st.phase="box";st.phaseTimer=11;st.gradeData=null;
  st.box=ctrRollBox(st.round,st.order.length,st.deckId||"full",st.rules?.boxExtra||0);
  st.banner="📦 Round "+st.round+" Party Box! Grab your next trap!";
  st.order.forEach((id,i)=>{
    const r=st.runners[id];if(!r)return;
    r.pickedItem=null;r.placed=false;r.rot=0;r.flip=1;
    r.cx=380+i*110;r.cy=240+(i%2)*80;r.aiWait=0.6+i*0.35;
  });
  ctrRenderOverlayOnly();
}

// ------------------------------------------------------------------
// Stage Hazards & Contraption Kinematics (All 8 Stages!)
// ------------------------------------------------------------------
function ctrItemDims(type,rot){
  const def=CTR_ITEMS[type]||CTR_ITEMS.wood;
  const r=((rot||0)%4+4)%4;
  if(def.rot&&(r===1||r===3))return {w:def.h,h:def.w};
  return {w:def.w,h:def.h};
}

function ctrTrackOffset(p,t){
  const ph=p.phase||0,dist=Math.sin(t*1.65+ph)*88,vel=Math.cos(t*1.65+ph)*88*1.65;
  return ((p.rot||0)%2===1)?{dx:0,dy:dist,vx:0,vy:vel}:{dx:dist,dy:0,vx:vel,vy:0};
}
function ctrLinearSawOffset(p,t){
  const ph=p.phase||0,dist=Math.sin(t*2.2+ph)*92;
  return ((p.rot||0)%2===1)?{dx:0,dy:dist}:{dx:dist,dy:0};
}

// TRUE HONEY WELDING + ORBITAL KINEMATICS (Track sliding + Spinning Tire/Gear orbiting!)
function ctrResolvedItemPos(st,p){
  let x=p.baseX!=null?p.baseX:p.x,y=p.baseY!=null?p.baseY:p.y,vx=0,vy=0;
  if(p.type==="track"){
    const o=ctrTrackOffset(p,st.t);x+=o.dx;y+=o.dy;vx=o.vx;vy=o.vy;
  }else if(p.type==="linearsaw"){
    const o=ctrLinearSawOffset(p,st.t);x+=o.dx;y+=o.dy;
  }else if(p.type==="fallingblock"){
    y=(p.fbY!=null)?p.fbY:y;vy=p.fbVy||0;
  }else if(p.attachTo){
    const host=st.placed.find(q=>q.id===p.attachTo&&!q.broken);
    if(host){
      if(host.type==="track"){
        const o=ctrTrackOffset(host,st.t);x+=o.dx;y+=o.dy;vx=o.vx;vy=o.vy;
      }else if(host.type==="tire"||host.type==="gear"){
        const spd=(host.type==="tire"?1.9:1.25)*(host.flip||1);
        const hPos=ctrResolvedItemPos(st,host);
        const ang=(p.orbitA0||0)+st.t*spd;
        const rad=p.orbitR||56;
        x=hPos.x+Math.cos(ang)*rad;
        y=hPos.y+Math.sin(ang)*rad;
        vx=-Math.sin(ang)*rad*spd;
        vy=Math.cos(ang)*rad*spd;
      }
    }
  }
  return {x,y,vx,vy};
}

function ctrPendulumBladePos(st,p){
  const pos=ctrResolvedItemPos(st,p);
  const isWreck=(p.type==="wreckingball");
  const ang=Math.sin(st.t*(isWreck?1.85:2.15)+(p.phase||0))*(isWreck?1.25:1.18);
  const len=isWreck?136:122;
  return {ax:pos.x,ay:pos.y,bx:pos.x+Math.sin(ang)*len,by:pos.y+Math.cos(ang)*len,ang};
}

function ctrFlamePhase(st,p){
  const cyc=(st.t+(p.phase||0))%3.6;
  return cyc<1.8?"idle":(cyc<2.35?"warn":"fire");
}

function ctrFlameBox(pos,rot){
  const r=(rot||0)%4;
  if(r===0)return {x:pos.x+24,y:pos.y-20,w:148,h:40};
  if(r===1)return {x:pos.x-20,y:pos.y+22,w:40,h:148};
  if(r===2)return {x:pos.x-172,y:pos.y-20,w:148,h:40};
  return {x:pos.x-20,y:pos.y-170,w:40,h:148};
}

function ctrSnapSurfacePos(st,type,rawX,rawY,curRot){
  const def=CTR_ITEMS[type];
  if(!def||!def.snapSurf)return {x:rawX,y:rawY,rot:curRot,snapped:false};
  const m=CTR_MAPS[st.mapId]||CTR_MAPS.pier;
  const boxes=[...m.blocks];
  (st.placed||[]).forEach(p=>{
    const pd=CTR_ITEMS[p.type];
    if(pd&&pd.solid&&!p.broken){
      const px=p.baseX??p.x,py=p.baseY??p.y;
      boxes.push({x:px-p.w*0.5,y:py-p.h*0.5,w:p.w,h:p.h});
    }
  });
  let best=null,bestD=40;
  for(const b of boxes){
    if(rawX>=b.x-12&&rawX<=b.x+b.w+12){
      const dTop=Math.abs(rawY-(b.y-def.h*0.5));
      if(dTop<bestD){bestD=dTop;best={x:ctrClamp(rawX,b.x+16,b.x+b.w-16),y:b.y-def.h*0.5,rot:0,snapped:true};}
      if(def.rot){
        const dBot=Math.abs(rawY-(b.y+b.h+def.h*0.5));
        if(dBot<bestD){bestD=dBot;best={x:ctrClamp(rawX,b.x+16,b.x+b.w-16),y:b.y+b.h+def.h*0.5,rot:2,snapped:true};}
      }
    }
    if(def.rot&&rawY>=b.y-12&&rawY<=b.y+b.h+12){
      const dR=Math.abs(rawX-(b.x+b.w+def.h*0.5));
      if(dR<bestD){bestD=dR;best={x:b.x+b.w+def.h*0.5,y:ctrClamp(rawY,b.y+16,b.y+b.h-16),rot:1,snapped:true};}
      const dL=Math.abs(rawX-(b.x-def.h*0.5));
      if(dL<bestD){bestD=dL;best={x:b.x-def.h*0.5,y:ctrClamp(rawY,b.y+16,b.y+b.h-16),rot:3,snapped:true};}
    }
  }
  return best||{x:rawX,y:rawY,rot:curRot,snapped:false};
}

function ctrWaveBox(st){
  const cyc=st.t%7.6;
  if(cyc<4.1)return null;
  const p=(cyc-4.1)/3.5;
  return {x:-210+p*1520,y:475,w:235,h:205};
}
function ctrLavaY(st){return 585-Math.sin(st.t*0.95)*85;} // Rises to y=500, drops to y=670
function ctrBlizzardForce(st){const cyc=st.t%6.8;return cyc>4.2?(Math.sin(st.t*0.5)>0?1:-1)*560:0;}
function ctrSpaceLaserOn(st){return (st.t%4.2)>2.3;}

function ctrGetDynamicSolids(st){
  const m=CTR_MAPS[st.mapId]||CTR_MAPS.pier;
  const out=[...m.blocks];
  if(m.hazard==="wave"){
    const sx=352+Math.sin(st.t*0.95)*92,sy=536+Math.cos(st.t*2.1)*8;
    out.push({x:sx,y:sy,w:142,h:24,kind:"surf",vx:Math.cos(st.t*0.95)*92*0.95});
  }else if(m.hazard==="windmill"){
    const cx=610,cy=365,rad=160;
    for(let i=0;i<4;i++){
      const ang=st.t*0.65+i*(Math.PI/2);
      out.push({x:cx+Math.cos(ang)*rad-56,y:cy+Math.sin(ang)*rad-12,w:112,h:24,kind:"sail",vx:-Math.sin(ang)*rad*0.65});
    }
  }else if(m.hazard==="waterfall"){
    // 2 wooden rafts cycling down the central waterfall!
    for(let i=0;i<2;i++){
      const cyc=((st.t*95+i*310)%620);
      out.push({x:535+(i===0?-26:26),y:70+cyc,w:102,h:24,kind:"raft",vy:95});
    }
  }else if(m.hazard==="elevator"){
    // Twin counter-moving Haunted Brass Elevators!
    const y1=345+Math.sin(st.t*1.15)*165,v1=Math.cos(st.t*1.15)*165*1.15;
    const y2=345-Math.sin(st.t*1.15)*165,v2=-v1;
    out.push({x:320,y:y1,w:122,h:24,kind:"lift",vy:v1});
    out.push({x:755,y:y2,w:122,h:24,kind:"lift",vy:v2});
  }else if(m.hazard==="space"){
    // Orbiting central asteroid pad
    const ax=545+Math.cos(st.t*0.85)*90,ay=295+Math.sin(st.t*0.85)*65;
    out.push({x:ax,y:ay,w:116,h:26,kind:"moon",vx:-Math.sin(st.t*0.85)*90*0.85});
  }
  st.placed.forEach(p=>{
    const def=CTR_ITEMS[p.type];if(!def||p.broken)return;
    if(p.type==="crumble"&&(p.goneT||0)>0)return;
    if(p.type==="flipblock"&&(p.flipOpenT||0)>0)return;
    if(def.solid||def.oneway){
      const pos=ctrResolvedItemPos(st,p);
      if(p.type==="lgirder"){
        const r=(p.rot||0)%4,t=28,hw=p.w*0.5,hh=p.h*0.5;
        if(r===0){out.push({x:pos.x-hw,y:pos.y-hh,w:t,h:p.h,kind:"steel",item:p,vx:pos.vx,vy:pos.vy});out.push({x:pos.x-hw,y:pos.y+hh-t,w:p.w,h:t,kind:"steel",item:p,vx:pos.vx,vy:pos.vy});}
        else if(r===1){out.push({x:pos.x-hw,y:pos.y-hh,w:p.w,h:t,kind:"steel",item:p,vx:pos.vx,vy:pos.vy});out.push({x:pos.x-hw,y:pos.y-hh,w:t,h:p.h,kind:"steel",item:p,vx:pos.vx,vy:pos.vy});}
        else if(r===2){out.push({x:pos.x+hw-t,y:pos.y-hh,w:t,h:p.h,kind:"steel",item:p,vx:pos.vx,vy:pos.vy});out.push({x:pos.x-hw,y:pos.y-hh,w:p.w,h:t,kind:"steel",item:p,vx:pos.vx,vy:pos.vy});}
        else{out.push({x:pos.x+hw-t,y:pos.y-hh,w:t,h:p.h,kind:"steel",item:p,vx:pos.vx,vy:pos.vy});out.push({x:pos.x-hw,y:pos.y+hh-t,w:p.w,h:t,kind:"steel",item:p,vx:pos.vx,vy:pos.vy});}
      }else if(p.type==="stairs"){
        const steps=4,sw=p.w/steps,sh=p.h/steps,fl=(p.flip||1);
        for(let i=0;i<steps;i++){
          const idx=fl>0?i:(steps-1-i),curH=(i+1)*sh;
          out.push({x:pos.x-p.w*0.5+idx*sw,y:pos.y+p.h*0.5-curH,w:sw+1,h:curH,kind:"wood",item:p,vx:pos.vx,vy:pos.vy});
        }
      }else{
        out.push({x:pos.x-p.w*0.5,y:pos.y-p.h*0.5,w:p.w,h:p.h,kind:p.type,item:p,vx:pos.vx,vy:pos.vy,oneway:Boolean(def.oneway)});
      }
    }
  });
  return out;
}

function ctrRectOverlap(ax,ay,aw,ah,bx,by,bw,bh){
  return ax<bx+bw&&ax+aw>bx&&ay<by+bh&&ay+ah>by;
}

function ctrSpawnParts(st,x,y,col,cnt=12){
  for(let i=0;i<cnt;i++){
    const a=Math.random()*Math.PI*2,sp=70+Math.random()*240;
    st.parts.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-95,col,sz:3+Math.random()*4.5,life:0.42+Math.random()*0.36});
  }
  if(st.parts.length>150)st.parts.splice(0,st.parts.length-150);
}

function ctrKillRunner(st,r,ownerId,trapObj=null){
  if(!r.alive||r.finished)return;
  r.alive=false;r.postTimer=0.42;r.ragdollT=0.95;r.ghost=false;r.booT=0;
  r.vy=-375;r.vx=(r.vx||135)*0.82;
  r.deadSpin=(Math.random()>0.5?1:-1)*13;
  r.killedBy=ownerId||"";
  const isTrapKill=Boolean(ownerId&&ownerId!==r.id);
  if(isTrapKill)st.trapKills[ownerId]=(st.trapKills[ownerId]||0)+1;
  if(trapObj){trapObj.kills=(trapObj.kills||0)+1;st.roundTrapKills=(st.roundTrapKills||{});st.roundTrapKills[trapObj.id]=(st.roundTrapKills[trapObj.id]||0)+1;}
  const cx=r.x+r.w*0.5,cy=r.y+r.h*0.5;
  ctrSpawnParts(st,cx,cy,ctrMascot(r.mascot).col,24);
  ctrSpawnParts(st,cx,cy,"#fef08a",10);
  ctrSpawnRing(st,cx,cy,isTrapKill?"#ef4444":"#f8fafc",68);
  ctrSpawnFloat(st,cx,cy-18,isTrapKill?"🎯 TRAP KILL!":"💥 KO!",isTrapKill?"#fca5a5":"#fef08a");
  ctrAddShake(isTrapKill?11:8);
  CTR_AUDIO.play("splat");
}

function ctrCanPlaceAt(st,type,x,y,rot){
  const m=CTR_MAPS[st.mapId]||CTR_MAPS.pier,def=CTR_ITEMS[type];
  const {w,h}=ctrItemDims(type,rot);
  if(x-w*0.5<10||x+w*0.5>CTR_W-10||y-h*0.5<28||y+h*0.5>CTR_H-18)return false;
  if(def&&def.demo)return true;
  if(Math.hypot(x-m.start.x,y-m.start.y)<92)return false;
  if(Math.hypot(x-m.goal.x,y-m.goal.y)<82)return false;
  return true;
}

function ctrWeldToHost(item,host){
  item.attachTo=host.id;
  if(host.type==="tire"||host.type==="gear"){
    const hx=host.baseX??host.x,hy=host.baseY??host.y;
    const dx=(item.baseX??item.x)-hx,dy=(item.baseY??item.y)-hy;
    item.orbitR=Math.max(46,Math.min(130,Math.hypot(dx,dy)));
    item.orbitA0=Math.atan2(dy,dx);
  }
}

function ctrCommitPlacement(st,r){
  if(!r.pickedItem||(r.placed&&st.mode!=="creative"))return false;
  const type=r.pickedItem,def=CTR_ITEMS[type];
  const snap=ctrSnapSurfacePos(st,type,r.cx,r.cy,r.rot);
  const px=snap.x,py=snap.y,prot=snap.rot;
  if(!ctrCanPlaceAt(st,type,px,py,prot))return false;

  if(def&&def.demo){
    const blastR=def.blastR||140,before=st.placed.length;
    st.placed=st.placed.filter(p=>{const pos=ctrResolvedItemPos(st,p);return Math.hypot(pos.x-px,pos.y-py)>blastR;});
    ctrSpawnParts(st,px,py,"#f97316",blastR>180?36:24);ctrSpawnParts(st,px,py,"#fde047",16);
    CTR_AUDIO.play("boom");ctrAddShake(blastR>180?18:13);ctrSpawnRing(st,px,py,"#f97316",blastR);
    st.banner=def.ico+" "+r.name+" blasted "+(before-st.placed.length)+" item(s)!";
  }else if(type==="teleporter"){
    const pid="tp"+st.round+"_"+st.placed.length+"_"+((Math.random()*99)|0);
    const tx2=ctrClamp(px+(px>600?-220:220),160,CTR_W-160),ty2=ctrClamp(py+(py>340?-110:90),120,CTR_H-130);
    st.placed.push({id:pid+"_B",type:"teleporter",variant:"B",pairId:pid,x:px,y:py,baseX:px,baseY:py,w:48,h:58,rot:0,flip:1,owner:r.id});
    st.placed.push({id:pid+"_O",type:"teleporter",variant:"O",pairId:pid,x:tx2,y:ty2,baseX:tx2,baseY:ty2,w:48,h:58,rot:0,flip:1,owner:r.id});
    ctrSpawnParts(st,px,py,"#38bdf8",14);ctrSpawnParts(st,tx2,ty2,"#f97316",14);
    ctrSpawnRing(st,px,py,"#38bdf8",56);ctrSpawnRing(st,tx2,ty2,"#f97316",56);CTR_AUDIO.play("warp");
  }else{
    const {w,h}=ctrItemDims(type,prot);
    const newItem={
      id:"p"+st.round+"_"+st.placed.length+"_"+((Math.random()*999)|0),
      type,x:px,y:py,baseX:px,baseY:py,w,h,rot:prot,flip:r.flip,owner:r.id,
      fireT:1.4,phase:Math.random()*3.2,attachTo:"",orbitR:0,orbitA0:0,
      punchT:0,coolT:0,shakeT:0,goneT:0,flipTrigT:0,flipOpenT:0,
      tsState:"idle",tsT:0,fbState:"idle",fbY:py,fbVy:0,fbT:0,beeCd:0,broken:false
    };
    let welded=false;
    if(!def.mover){
      const nearMover=st.placed.find(q=>CTR_ITEMS[q.type]?.mover&&Math.hypot((q.baseX??q.x)-px,(q.baseY??q.y)-py)<125);
      const nearHoney=st.placed.find(q=>q.type==="honey"&&q.attachTo&&Math.hypot((q.baseX??q.x)-px,(q.baseY??q.y)-py)<115);
      const host=nearMover||(nearHoney?st.placed.find(q=>q.id===nearHoney.attachTo):null);
      if(host){ctrWeldToHost(newItem,host);welded=true;}
    }
    st.placed.push(newItem);
    if(type==="honey"){
      const host=newItem.attachTo?st.placed.find(q=>q.id===newItem.attachTo):st.placed.find(q=>CTR_ITEMS[q.type]?.mover&&Math.hypot((q.baseX??q.x)-px,(q.baseY??q.y)-py)<145);
      if(host){
        let wCnt=0;
        st.placed.forEach(q=>{
          if(q.id===host.id||q.id===newItem.id||CTR_ITEMS[q.type]?.mover||q.attachTo)return;
          if(Math.hypot((q.baseX??q.x)-px,(q.baseY??q.y)-py)<125){ctrWeldToHost(q,host);wCnt++;}
        });
        if(wCnt>0||welded){ctrSpawnFloat(st,px,py-26,"🍯 WELDED!","#fde047");welded=true;}
      }
    }
    ctrSpawnParts(st,px,py,welded?"#facc15":"#fef08a",welded?18:12);
    ctrSpawnRing(st,px,py,welded?"#facc15":"#fef08a",welded?56:44);CTR_AUDIO.play("place");
  }
  if(st.mode!=="creative")r.placed=true;
  return true;
}

// ------------------------------------------------------------------
// Input Gathering (Keyboard + Touch + Gamepad + Remote Firebase + AI)
// ------------------------------------------------------------------
function ctrPollGamepad(){
  const gps=navigator.getGamepads?navigator.getGamepads():[];
  const gp=gps&&gps[0];if(!gp)return null;
  const ax=Math.abs(gp.axes[0]||0)>0.18?(gp.axes[0]||0):0;
  const ay=Math.abs(gp.axes[1]||0)>0.18?(gp.axes[1]||0):0;
  return {mx:ax,my:ay,a:Boolean(gp.buttons[0]?.pressed),b:Boolean(gp.buttons[1]?.pressed||gp.buttons[2]?.pressed),c:Boolean(gp.buttons[3]?.pressed),d:Boolean(gp.buttons[4]?.pressed||gp.buttons[5]?.pressed)};
}

function ctrBuildLocalInput(){
  let mx=ctrLocalIn.mx,my=ctrLocalIn.my;
  if(ctrKeys.ArrowLeft||ctrKeys.KeyA)mx=-1;else if(ctrKeys.ArrowRight||ctrKeys.KeyD)mx=1;
  if(ctrKeys.ArrowUp||ctrKeys.KeyW)my=-1;else if(ctrKeys.ArrowDown||ctrKeys.KeyS)my=1;
  let a=ctrLocalIn.a||Boolean(ctrKeys.Space||ctrKeys.KeyJ);
  let b=ctrLocalIn.b||Boolean(ctrKeys.ShiftLeft||ctrKeys.ShiftRight||ctrKeys.KeyK);
  let c=ctrLocalIn.c||Boolean(ctrKeys.KeyE||ctrKeys.KeyL);
  let d=ctrLocalIn.d||Boolean(ctrKeys.KeyR||ctrKeys.KeyQ);
  const gp=ctrPollGamepad();
  if(gp){
    if(Math.abs(gp.mx)>Math.abs(mx))mx=gp.mx;
    if(Math.abs(gp.my)>Math.abs(my))my=gp.my;
    a=a||gp.a;b=b||gp.b;c=c||gp.c;d=d||gp.d;
  }
  const out={
    mx:+mx.toFixed(2),my:+my.toFixed(2),a,b,c,d,
    aEdge:ctrLocalIn.aEdge||(a&&!ctrLocalIn._pa),
    bEdge:ctrLocalIn.bEdge||(b&&!ctrLocalIn._pb),
    cEdge:ctrLocalIn.cEdge||(c&&!ctrLocalIn._pc),
    dEdge:ctrLocalIn.dEdge||(d&&!ctrLocalIn._pd)
  };
  ctrLocalIn._pa=a;ctrLocalIn._pb=b;ctrLocalIn._pc=c;ctrLocalIn._pd=d;
  ctrLocalIn.aEdge=false;ctrLocalIn.bEdge=false;ctrLocalIn.cEdge=false;ctrLocalIn.dEdge=false;
  return out;
}

function ctrGetInputFor(st,r,dt){
  if(r.ai)return ctrAiInput(st,r,dt);
  if(ctrScreen==="off-play"&&r.id==="me")return ctrBuildLocalInput();
  if(ctrScreen==="on-play"){
    if(r.id===H.uid&&!ctrIsMeTv())return ctrBuildLocalInput();
    const ri=ctrRemoteInputs[r.id]||{mx:0,my:0,a:false,b:false,c:false,d:false};
    if(ri.pick&&st.phase==="creative_build")r.pickedItem=ri.pick;
    // Process one-shot remote taps (Party Box card tap / Place map tap / Treehouse station tap!)
    if(ri.tap&&ri.tap.seq&&ctrLastProcessedTaps[r.id]!==ri.tap.seq){
      ctrLastProcessedTaps[r.id]=ri.tap.seq;
      const tp=ri.tap;
      if(tp.boxUid&&st.phase==="box"&&!r.pickedItem){
        const b=st.box.find(x=>x.uid===tp.boxUid&&!x.takenBy);
        if(b){b.takenBy=r.id;r.pickedItem=b.type;ctrSpawnParts(st,b.x,b.y,ctrMascot(r.mascot).col,10);CTR_AUDIO.play("grab");}
      }else if(tp.x!=null&&tp.y!=null){
        if(st.phase==="treehouse"){
          const hitS=CTR_TH_STATIONS.find(s=>Math.abs(s.x-tp.x)<s.w*0.65&&Math.abs(s.y-tp.y)<s.h*0.7);
          if(hitS){r.thCd=0;ctrTriggerTreehouseStation(st,r,hitS,false);}
        }else if(st.phase==="box"&&!r.pickedItem){
          const hit=st.box.find(b=>!b.takenBy&&Math.abs(b.x-tp.x)<78&&Math.abs(b.y-tp.y)<52);
          if(hit){hit.takenBy=r.id;r.pickedItem=hit.type;ctrSpawnParts(st,hit.x,hit.y,ctrMascot(r.mascot).col,10);CTR_AUDIO.play("grab");}
        }else if((st.phase==="place"&&!r.placed&&r.pickedItem)||(st.phase==="creative_build"&&r.pickedItem)){
          r.cx=Math.round(ctrClamp(tp.x,60,CTR_W-60)/25)*25;
          r.cy=Math.round(ctrClamp(tp.y,70,CTR_H-60)/25)*25;
          ctrCommitPlacement(st,r);
        }
      }
    }
    const out={
      mx:+ri.mx||0,my:+ri.my||0,a:Boolean(ri.a),b:Boolean(ri.b),c:Boolean(ri.c),d:Boolean(ri.d),
      aEdge:Boolean(ri.a&&!r._pa),bEdge:Boolean(ri.b&&!r._pb),cEdge:Boolean(ri.c&&!r._pc),dEdge:Boolean(ri.d&&!r._pd)
    };
    r._pa=out.a;r._pb=out.b;r._pc=out.c;r._pd=out.d;
    return out;
  }
  return {mx:0,my:0,a:false,b:false,c:false,d:false,aEdge:false,bEdge:false,cEdge:false,dEdge:false};
}

function ctrAiInput(st,r,dt){
  const m=CTR_MAPS[st.mapId]||CTR_MAPS.pier;
  const out={mx:0,my:0,a:false,b:false,c:false,d:false,aEdge:false,bEdge:false,cEdge:false,dEdge:false};
  if(st.phase==="creative_build")return out;
  if(st.phase==="box"){
    if(r.pickedItem)return out;
    r.aiWait-=dt;
    const tgt=st.box.find(b=>!b.takenBy);if(!tgt)return out;
    const dx=tgt.x-r.cx,dy=tgt.y-r.cy,dist=Math.hypot(dx,dy);
    if(dist>18){out.mx=dx/dist;out.my=dy/dist;}else if(r.aiWait<=0){out.a=true;out.aEdge=true;}
    return out;
  }
  if(st.phase==="place"){
    if(r.placed||!r.pickedItem)return out;
    if(!r._aiGoal){
      const it=r.pickedItem,def=CTR_ITEMS[it]||{};
      const isHelp=["wood","steel","lgirder","stairs","fan","spring","oneway","track","conveyor","crumble","barrel"].includes(it);
      const anchors=[...m.blocks.filter(b=>b.x>220&&b.x<920),...st.placed.filter(p=>CTR_ITEMS[p.type]?.solid&&!p.broken)];
      let best=null;
      for(let tries=0;tries<16;tries++){
        let gx=Math.round((275+Math.random()*610)/CTR_CELL)*CTR_CELL;
        let gy=Math.round((isHelp?(295+Math.random()*190):(210+Math.random()*255))/CTR_CELL)*CTR_CELL;
        let rot=0;
        if(def.snapSurf&&anchors.length){
          const an=anchors[(Math.random()*anchors.length)|0];
          gx=Math.round(ctrClamp((an.x+(an.w||60)*0.5)+(Math.random()-0.5)*30,260,900)/25)*25;
          gy=Math.round(ctrClamp((an.y-16),120,520)/25)*25;
        }else if(["crossbow","cannon","hockey","tennis","airplane","flame","glove"].includes(it)){
          rot=2;gx=Math.round((520+Math.random()*360)/CTR_CELL)*CTR_CELL;
        }else if(it==="spring"||it==="fan"){
          rot=0;gy=Math.round((390+Math.random()*135)/CTR_CELL)*CTR_CELL;
        }
        const crowded=st.placed.some(p=>!p.broken&&Math.hypot((p.baseX??p.x)-gx,(p.baseY??p.y)-gy)<(def.snapSurf?46:82));
        if(!crowded&&ctrCanPlaceAt(st,it,gx,gy,rot)){best={x:gx,y:gy,rot};break;}
        if(!best&&ctrCanPlaceAt(st,it,gx,gy,rot))best={x:gx,y:gy,rot};
      }
      r._aiGoal=best||{x:550,y:340,rot:0};
    }
    r.aiWait-=dt;
    const dx=r._aiGoal.x-r.cx,dy=r._aiGoal.y-r.cy,dist=Math.hypot(dx,dy);
    if(dist>22){out.mx=dx/dist;out.my=dy/dist;}
    else if(r.aiWait<=0){r.rot=r._aiGoal.rot;out.a=true;out.aEdge=true;r._aiGoal=null;}
    return out;
  }
  if(st.phase==="run"){
    if(!r.alive||r.finished)return out;
    if((r.aiDelay||0)>0){r.aiDelay-=dt;return out;}
    const solids=ctrGetDynamicSolids(st);

    if(Math.abs(r.x-(r.aiLastX||0))<18*dt){r.aiStuckT=(r.aiStuckT||0)+dt;}
    else{
      r.aiStuckT=Math.max(0,(r.aiStuckT||0)-dt*2.2);
      if(Math.abs(r.x-(r.aiStuckX||0))>90)r.aiStuckHits=0;
      r.aiLastX=r.x;
    }
    if(r.aiStuckT>0.70){
      r.aiStuckT=0;r.aiStuckX=r.x;r.aiStuckHits=(r.aiStuckHits||0)+1;
      if(r.aiStuckHits>=4){out.d=true;out.dEdge=true;return out;}
      r.aiBackT=(r.aiStuckHits>=2)?0.68:0.46;
      if(r.aiStuckHits===2)r.aiLowT=0.95;
    }
    if((r.aiBackT||0)>0){
      r.aiBackT-=dt;
      const dirToGoal=m.goal.x>=r.x?1:-1;
      if(r.aiBackT>0.18){out.mx=-dirToGoal*0.95;out.b=true;}
      else{out.mx=dirToGoal;out.b=true;if(r.onGround){out.a=true;out.aEdge=true;}}
      return out;
    }
    if((r.aiLowT||0)>0){
      r.aiLowT-=dt;
      if(r.onGround){out.my=0.8;out.a=true;out.aEdge=true;}
    }

    const dx=m.goal.x-r.x,dir=dx>=0?1:-1;
    out.mx=dir*0.85;
    out.b=Boolean(!r.onHoney&&Math.abs(dx)>180&&(!r.onGround||r.aiStuckHits>0));

    const footX=r.x+(dir>0?r.w+18:-18),footY=r.y+r.h+16;
    const hasGroundAhead=solids.some(s=>footX>=s.x&&footX<=s.x+s.w&&footY>=s.y-6&&footY<=s.y+s.h+48);
    const wallAhead=solids.some(s=>!s.oneway&&ctrRectOverlap(r.x+dir*24,r.y+8,r.w,r.h-14,s.x,s.y,s.w,s.h));
    const ceilAbove=solids.some(s=>!s.oneway&&ctrRectOverlap(r.x-4,r.y-58,r.w+8,54,s.x,s.y,s.w,s.h));
    const arrowAtHead=st.arrows.some(ar=>Math.abs(ar.x-(r.x+r.w*0.5))<85&&ar.y>r.y&&ar.y<r.y+24);
    const hazardAhead=st.placed.some(p=>{
      if(p.broken)return false;
      const pos=ctrResolvedItemPos(st,p),def=CTR_ITEMS[p.type];
      return def&&(def.lethal||p.type==="blackhole"||p.type==="flame"||p.type==="glove"||p.type==="triggerspikes")&&Math.abs(pos.x-(r.x+dir*64))<58&&Math.abs(pos.y-(r.y+r.h*0.5))<50;
    });

    if(arrowAtHead&&r.onGround){out.mx=0;out.my=0.85;return out;}
    if(r.wallDir!==0){
      if(ceilAbove){out.mx=-r.wallDir;out.a=true;out.aEdge=true;out.b=true;}
      else{out.mx=r.wallDir*0.8;out.my=-0.45;if(r.vy>25||Math.random()<0.15){out.a=true;out.aEdge=true;}}
      return out;
    }
    if(r.onGround&&(!hasGroundAhead||(wallAhead&&!ceilAbove)||hazardAhead||r.onHoney)){
      out.a=true;out.aEdge=true;
    }else if(r.onGround&&wallAhead&&ceilAbove){
      r.aiBackT=0.52;
    }else if(!r.onGround&&r.vy<-135){
      out.a=true;
    }
    return out;
  }
  return out;
}

// ------------------------------------------------------------------
// Fixed 60Hz Authoritative Simulation Step
// ------------------------------------------------------------------
function ctrStepSimulation(st,dt){
  st.t+=dt;
  st.parts=st.parts.filter(p=>{
    p.life-=dt;if(p.life<=0)return false;
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=460*dt;
    return true;
  });
  st.rings=(st.rings||[]).filter(rg=>{
    rg.life-=dt;if(rg.life<=0)return false;
    rg.r=10+(1-rg.life/rg.maxL)*(rg.maxR-10);
    return true;
  });
  st.floats=(st.floats||[]).filter(fl=>{
    fl.life-=dt;if(fl.life<=0)return false;
    fl.y-=48*dt;
    return true;
  });

  if(st.phase==="treehouse"){ctrStepTreehouse(st,dt);return;}

  if(st.phase==="creative_build"){
    for(const id of st.order){
      const r=st.runners[id];if(!r||r.ai)continue;
      const inp=ctrGetInputFor(st,r,dt);
      r.cx=ctrClamp(r.cx+inp.mx*560*dt,55,CTR_W-55);
      r.cy=ctrClamp(r.cy+inp.my*560*dt,75,CTR_H-55);
      if(inp.bEdge){r.rot=(r.rot+1)%4;window.CHIF_SFX?.play("tap");}
      if(inp.cEdge){r.flip=r.flip*-1;window.CHIF_SFX?.play("tap");}
      if(inp.dEdge){
        // Cycle next item in wheel with D button on gamepad!
        const idx=CTR_ALL_ITEM_IDS.indexOf(r.pickedItem||"wood");
        r.pickedItem=CTR_ALL_ITEM_IDS[(idx+1)%CTR_ALL_ITEM_IDS.length];
        window.CHIF_SFX?.play("tap");
        ctrRenderOverlayOnly();
      }
      if(inp.aEdge){
        r.cx=Math.round(r.cx/25)*25;r.cy=Math.round(r.cy/25)*25;
        ctrCommitPlacement(st,r);
      }
    }
    return;
  }

  if(st.phase==="box"){
    st.phaseTimer-=dt;
    let allPicked=true;
    for(const id of st.order){
      const r=st.runners[id];if(!r)continue;
      const inp=ctrGetInputFor(st,r,dt);
      if(!r.pickedItem){
        allPicked=false;
        r.cx=ctrClamp(r.cx+inp.mx*520*dt,260,940);r.cy=ctrClamp(r.cy+inp.my*520*dt,145,515);
        if(inp.aEdge){
          let best=null,bd=88;
          st.box.forEach(b=>{if(b.takenBy)return;const d=Math.hypot(b.x-r.cx,b.y-r.cy);if(d<bd){bd=d;best=b;}});
          if(best){best.takenBy=id;r.pickedItem=best.type;window.CHIF_SFX?.play("tap");ctrSpawnParts(st,best.x,best.y,ctrMascot(r.mascot).col,10);}
        }
      }
    }
    if(allPicked||st.phaseTimer<=0)ctrStartPlacePhase(st);
    return;
  }

  if(st.phase==="place"){
    st.phaseTimer-=dt;
    let allPlaced=true;
    for(const id of st.order){
      const r=st.runners[id];if(!r)continue;
      const inp=ctrGetInputFor(st,r,dt);
      if(!r.placed&&r.pickedItem){
        allPlaced=false;
        r.cx=ctrClamp(r.cx+inp.mx*540*dt,60,CTR_W-60);r.cy=ctrClamp(r.cy+inp.my*540*dt,70,CTR_H-60);
        if(inp.bEdge){r.rot=(r.rot+1)%4;window.CHIF_SFX?.play("tap");}
        if(inp.cEdge){r.flip=r.flip*-1;window.CHIF_SFX?.play("tap");}
        if(inp.dEdge){r.placed=true;}
        if(inp.aEdge){r.cx=Math.round(r.cx/25)*25;r.cy=Math.round(r.cy/25)*25;ctrCommitPlacement(st,r);}
      }
    }
    if(allPlaced||st.phaseTimer<=0)ctrStartRunPhase(st);
    return;
  }

  if(st.phase==="run"){
    const m=CTR_MAPS[st.mapId]||CTR_MAPS.pier;
    if((st.slowT||0)>0)st.slowT=Math.max(0,st.slowT-dt);
    const simDt=(st.slowT||0)>0?(dt*0.46):dt;
    if((st.slowT||0)>0)st.t-=(dt-simDt);
    const rawDtRun=dt;
    dt=simDt;

    const gravMul=(+(st.rules?.gravMul||1.0))*(m.hazard==="space"?0.62:1.0);
    const spdMul=+(st.rules?.spdMul||1.0);
    st.runTime+=dt;
    if(st.mode!=="creative")st.phaseTimer-=rawDtRun;

    const liveRunners=st.order.map(id=>st.runners[id]).filter(x=>x&&x.alive&&!x.finished);

    st.placed.forEach(p=>{
      if(p.broken)return;
      const pos=ctrResolvedItemPos(st,p);p.x=pos.x;p.y=pos.y;
      if(p.type==="crumble"){
        if((p.goneT||0)>0)p.goneT=Math.max(0,p.goneT-dt);
        else if((p.shakeT||0)>0){p.shakeT-=dt;if(p.shakeT<=0){p.goneT=3.2;ctrSpawnParts(st,p.x,p.y,"#b45309",14);CTR_AUDIO.play("place");}}
      }else if(p.type==="flipblock"){
        if((p.flipOpenT||0)>0)p.flipOpenT=Math.max(0,p.flipOpenT-dt);
        else if((p.flipTrigT||0)>0){p.flipTrigT-=dt;if(p.flipTrigT<=0){p.flipOpenT=2.2;CTR_AUDIO.play("place");}}
      }else if(p.type==="glove"){
        if((p.punchT||0)>0)p.punchT=Math.max(0,p.punchT-dt);
        if((p.coolT||0)>0)p.coolT=Math.max(0,p.coolT-dt);
      }else if(p.type==="triggerspikes"){
        if(p.tsState==="arm"){p.tsT-=dt;if(p.tsT<=0){p.tsState="out";p.tsT=1.15;CTR_AUDIO.play("punch");}}
        else if(p.tsState==="out"){p.tsT-=dt;if(p.tsT<=0){p.tsState="cool";p.tsT=1.1;}}
        else if(p.tsState==="cool"){p.tsT-=dt;if(p.tsT<=0)p.tsState="idle";}
        else if(liveRunners.some(lr=>Math.hypot((lr.x+lr.w*0.5)-p.x,(lr.y+lr.h*0.5)-p.y)<56)){p.tsState="arm";p.tsT=0.28;}
      }else if(p.type==="fallingblock"){
        const by=p.baseY??p.y;
        if(p.fbState==="idle"||!p.fbState){
          p.fbY=by;p.fbVy=0;
          if(liveRunners.some(lr=>Math.abs((lr.x+lr.w*0.5)-p.x)<52&&(lr.y-by)>10&&(lr.y-by)<250)){p.fbState="shake";p.fbT=0.22;}
        }else if(p.fbState==="shake"){p.fbT-=dt;if(p.fbT<=0){p.fbState="fall";p.fbVy=160;}}
        else if(p.fbState==="fall"){
          p.fbVy=Math.min(820,(p.fbVy||0)+1900*dt);p.fbY=(p.fbY??by)+p.fbVy*dt;
          if(p.fbY>Math.min(CTR_H-40,by+240)){p.fbState="wait";p.fbT=0.8;p.fbVy=0;ctrAddShake(6);ctrSpawnParts(st,p.x,p.fbY+28,"#94a3b8",10);CTR_AUDIO.play("punch");}
        }else if(p.fbState==="wait"){p.fbT-=dt;if(p.fbT<=0)p.fbState="rise";}
        else if(p.fbState==="rise"){p.fbVy=-135;p.fbY=(p.fbY??by)-135*dt;if(p.fbY<=by){p.fbY=by;p.fbVy=0;p.fbState="idle";}}
        p.y=p.fbY??by;
      }else if(p.type==="beehive"){
        if((p.beeCd||0)>0)p.beeCd-=dt;
        else if((st.bees||[]).length<6){
          const nearR=liveRunners.find(lr=>Math.hypot((lr.x+lr.w*0.5)-p.x,(lr.y+lr.h*0.5)-p.y)<195);
          if(nearR){
            p.beeCd=2.8;if(!st.bees)st.bees=[];
            st.bees.push({x:p.x,y:p.y+22,vx:0,vy:40,owner:p.owner,trapId:p.id,life:4.6});
            ctrSpawnParts(st,p.x,p.y+16,"#facc15",8);
          }
        }
      }else if(["crossbow","cannon","hockey","tennis","airplane"].includes(p.type)){
        p.fireT=(p.fireT||1.5)-dt;
        if(p.fireT<=0){
          const cfg={
            crossbow:{cd:2.1,spd:470,kind:"arrow",bounces:0,life:3.2},
            cannon:{cd:2.8,spd:310,kind:"fireball",bounces:0,life:3.8},
            hockey:{cd:2.3,spd:430,kind:"puck",bounces:3,life:4.2},
            tennis:{cd:1.8,spd:390,kind:"tennis",bounces:3,life:3.8},
            airplane:{cd:2.6,spd:235,kind:"plane",bounces:0,life:4.8}
          }[p.type];
          p.fireT=cfg.cd;
          const dirs=[[1,0],[0,1],[-1,0],[0,-1]],[dx,dy]=dirs[(p.rot||0)%4];
          st.arrows.push({kind:cfg.kind,x:p.x+dx*30,y:p.y+dy*30,vx:dx*cfg.spd,vy:dy*cfg.spd,owner:p.owner,trapId:p.id,life:cfg.life,bounces:cfg.bounces,tpCd:0,age:0});
          if(p.type==="cannon"){ctrAddShake(4);CTR_AUDIO.play("boom");}
        }
      }
    });

    const solids=ctrGetDynamicSolids(st);
    const wave=m.hazard==="wave"?ctrWaveBox(st):null;
    const lavaY=m.hazard==="lava"?ctrLavaY(st):9999;
    const blizX=m.hazard==="blizzard"?ctrBlizzardForce(st):0;
    const laserOn=(m.hazard==="space"&&ctrSpaceLaserOn(st));
    const blackholes=st.placed.filter(p=>p.type==="blackhole"&&!p.broken);
    const portals=st.placed.filter(p=>p.type==="teleporter"&&!p.broken);

    st.bees=(st.bees||[]).filter(bee=>{
      bee.life-=dt;if(bee.life<=0)return false;
      let tgt=null,bd=420;
      liveRunners.forEach(lr=>{const d=Math.hypot((lr.x+lr.w*0.5)-bee.x,(lr.y+lr.h*0.5)-bee.y);if(d<bd){bd=d;tgt=lr;}});
      if(tgt){
        const dx=(tgt.x+tgt.w*0.5)-bee.x,dy=(tgt.y+tgt.h*0.5)-bee.y,d=Math.max(1,Math.hypot(dx,dy));
        bee.vx+=(dx/d)*460*dt;bee.vy+=(dy/d)*460*dt;
        const sp=Math.hypot(bee.vx,bee.vy);if(sp>185){bee.vx=bee.vx/sp*185;bee.vy=bee.vy/sp*185;}
      }
      bee.x+=bee.vx*dt;bee.y+=bee.vy*dt;
      return true;
    });

    st.arrows=st.arrows.filter(ar=>{
      ar.life-=dt;ar.age=(ar.age||0)+dt;if(ar.life<=0)return false;
      if(ar.tpCd>0)ar.tpCd-=dt;
      if(ar.kind==="plane"){ar.vy=Math.sin(ar.age*5.5)*85+28;}
      else if(ar.kind==="tennis"||ar.kind==="puck"){ar.vy+=520*dt;}
      for(const bh of blackholes){
        const dx=bh.x-ar.x,dy=bh.y-ar.y,d=Math.hypot(dx,dy);
        if(d<22)return false;
        if(d<220){const pull=(1-d/220)*1100;ar.vx+=(dx/d)*pull*dt;ar.vy+=(dy/d)*pull*dt;}
      }
      if(ar.tpCd<=0){
        for(const tp of portals){
          if(Math.hypot(ar.x-tp.x,ar.y-tp.y)<26){
            const other=portals.find(q=>q.pairId===tp.pairId&&q.id!==tp.id);
            if(other){ar.x=other.x;ar.y=other.y;ar.tpCd=0.35;ctrSpawnParts(st,other.x,other.y,"#38bdf8",6);break;}
          }
        }
      }
      const nx=ar.x+ar.vx*dt,ny=ar.y+ar.vy*dt;
      if(nx<0||nx>CTR_W||ny<0||ny>CTR_H)return false;
      for(const s of solids){
        if(s.oneway)continue;
        if(s.item&&ar.trapId===s.item.id&&ar.age<0.22)continue;
        if(ctrRectOverlap(nx-7,ny-7,14,14,s.x,s.y,s.w,s.h)){
          if(ar.kind==="fireball"){
            if(s.item&&CTR_ITEMS[s.item.type]?.breakable){s.item.broken=true;ctrSpawnParts(st,s.item.x,s.item.y,"#f97316",16);ctrAddShake(6);}
            ctrSpawnParts(st,nx,ny,"#fde047",10);CTR_AUDIO.play("boom");return false;
          }
          if((ar.bounces||0)>0){
            ar.bounces--;
            if(ctrRectOverlap(nx-7,ar.y-7,14,14,s.x,s.y,s.w,s.h))ar.vx=-ar.vx*0.92;else ar.vy=-ar.vy*0.88;
            ctrSpawnParts(st,nx,ny,ar.kind==="tennis"?"#a3e635":"#e2e8f0",5);return true;
          }
          ctrSpawnParts(st,nx,ny,"#fde68a",5);return false;
        }
      }
      ar.x=nx;ar.y=ny;return true;
    });

    let activeCount=0;
    for(const id of st.order){
      const r=st.runners[id];if(!r)continue;
      const inp=ctrGetInputFor(st,r,dt);
      if(r.finished){
        if(inp.cEdge)r.danceT=0.8;
        if(r.danceT>0)r.danceT-=dt;
        continue;
      }
      if(!r.alive){
        if((r.ragdollT||0)>0){
          r.ragdollT-=dt;
          if(r.postTimer>0)r.postTimer-=dt;
          r.x+=r.vx*dt;r.y+=r.vy*dt;r.vy+=1180*gravMul*dt;
          for(const s of solids){
            if(s.oneway)continue;
            if(ctrRectOverlap(r.x,r.y,r.w,r.h,s.x,s.y,s.w,s.h)){
              if(r.vy>40){r.y=s.y-r.h;r.vy=-r.vy*0.52;r.vx*=0.72;r.deadSpin*=0.8;ctrSpawnParts(st,r.x+r.w*0.5,s.y,"#e2e8f0",4);}
              else if(r.vy<-40){r.y=s.y+s.h;r.vy=-r.vy*0.4;}
              break;
            }
          }
          if(r.postTimer>0&&Math.hypot((r.x+r.w*0.5)-m.goal.x,(r.y+r.h*0.5)-m.goal.y)<54){
            r.finished=true;r.finishTime=st.runTime;
            if(!st.firstFinishId)st.firstFinishId=id;
            ctrSpawnParts(st,m.goal.x,m.goal.y,"#38bdf8",24);
            ctrSpawnFloat(st,m.goal.x,m.goal.y-30,"💀 POSTMORTEM!","#7dd3fc");
            CTR_AUDIO.play("flag");
          }
          if(r.ragdollT<=0&&!r.finished){
            r.ghost=true;
            r.x=ctrClamp(r.x,80,CTR_W-80);r.y=ctrClamp(r.y,90,CTR_H-110);
            ctrSpawnRing(st,r.x+r.w*0.5,r.y+r.h*0.5,"#bae6fd",46);
          }
        }else if(r.ghost){
          if(r.ai){
            r.x=ctrClamp(r.x+Math.cos(st.t*1.4+r.deadSpin)*95*dt,80,CTR_W-80);
            r.y=ctrClamp(r.y+Math.sin(st.t*2.1+r.deadSpin)*65*dt,90,CTR_H-110);
          }else{
            r.x=ctrClamp(r.x+inp.mx*360*dt,30,CTR_W-60);
            r.y=ctrClamp(r.y+inp.my*360*dt,40,CTR_H-70);
            if(Math.abs(inp.mx)>0.15)r.facing=Math.sign(inp.mx);
            if(inp.cEdge&&!(r.booT>0)){
              r.booT=0.85;
              ctrSpawnRing(st,r.x+r.w*0.5,r.y+r.h*0.5,"#e0f2fe",74);
              ctrSpawnFloat(st,r.x+r.w*0.5,r.y-16,"👻 BOO!","#e0f2fe");
              CTR_AUDIO.play("boo");
            }
          }
          if(r.booT>0)r.booT=Math.max(0,r.booT-dt);
        }
        continue;
      }
      activeCount++;
      const isHuman=!r.ai;
      if(r.tpCd>0)r.tpCd-=dt;
      if(r.dropT>0)r.dropT-=dt;
      if(r.springCd>0)r.springCd-=dt;
      if(r.qjWin>0)r.qjWin-=dt;
      if(r.barrelCd>0)r.barrelCd-=dt;

      if(r.inBarrelId){
        const br=st.placed.find(q=>q.id===r.inBarrelId&&!q.broken);
        if(!br){r.inBarrelId="";}
        else{
          r.x=br.x-r.w*0.5;r.y=br.y-r.h*0.5;r.vx=0;r.vy=0;r.onGround=false;
          r.barrelAng=(r.barrelAng||0)+(Math.abs(inp.mx)>0.2?inp.mx*3.2:1.9)*dt;
          if(inp.aEdge||r.ai){
            const ang=((br.rot||0)*Math.PI*0.5)+(r.ai?-0.45:Math.sin(r.barrelAng)*0.55);
            r.vx=Math.cos(ang)*760;r.vy=Math.sin(ang)*760-120;
            r.inBarrelId="";r.barrelCd=0.45;r.squash=1.35;
            ctrSpawnParts(st,br.x,br.y,"#f97316",18);ctrSpawnRing(st,br.x,br.y,"#fde047",56);
            ctrAddShake(8);CTR_AUDIO.play("boom");
          }
          continue;
        }
      }
      if(inp.dEdge){ctrKillRunner(st,r,"");continue;}
      if(inp.cEdge){r.danceT=0.65;if(isHuman)CTR_AUDIO.play("grab");}
      if(r.danceT>0)r.danceT-=dt;

      // Intentional Down-Only Crouch & One-Way Drop-Through
      const absMx=Math.abs(inp.mx);
      const wantCrouch=Boolean(r.onGround&&inp.my>0.65&&absMx<0.55);
      if(wantCrouch&&!r.crouching){r.crouching=true;r.y+=18;r.h=28;}
      else if(!wantCrouch&&r.crouching){
        const blockedHead=solids.some(s=>!s.oneway&&ctrRectOverlap(r.x+2,r.y-18,r.w-4,18,s.x,s.y,s.w,s.h));
        if(!blockedHead){r.crouching=false;r.y-=18;r.h=46;}
      }
      if(inp.my>0.60&&inp.aEdge&&r.onGround){
        const onOneWay=solids.some(s=>s.oneway&&ctrRectOverlap(r.x+2,r.y+r.h-2,r.w-4,8,s.x,s.y,s.w,s.h));
        if(onOneWay){r.dropT=0.22;r.onGround=false;}
      }

      // UCH Mobile Edition Movement: Outer Stick Auto-Sprint (|mx|>0.68) + Crisp Turnaround Braking!
      if(r.hbCd>0)r.hbCd=Math.max(0,r.hbCd-dt);
      const sprintOn=Boolean(inp.b||(isHuman&&absMx>0.68));
      const baseMax=(sprintOn?362:245)*spdMul;
      const maxSpd=baseMax*(r.onHoney?0.58:(r.crouching?(r.onIce?1.18:(sprintOn?0.52:0.38)):1));
      if(r.wallLock>0){r.wallLock-=dt;}
      else if(absMx>0.18){
        const wantDir=Math.sign(inp.mx);
        if(r.crouching&&r.onIce){
          r.vx=ctrClamp(r.vx+wantDir*220*dt,-baseMax*1.18,baseMax*1.18);
        }else{
          const reversing=(r.onGround&&!r.onIce&&r.vx!==0&&Math.sign(r.vx)!==wantDir);
          const accel=(r.onGround?(r.onIce?560:(reversing?6400:2900)):2100)*spdMul*(r.onHoney?0.62:1);
          const desiredVx=wantDir*maxSpd;
          if(r.vx<desiredVx)r.vx=Math.min(desiredVx,r.vx+accel*dt);
          else if(r.vx>desiredVx)r.vx=Math.max(desiredVx,r.vx-accel*dt);
        }
        r.facing=wantDir;
      }else{
        const fric=r.onGround?(r.onIce?(r.crouching?45:115):(r.onHoney?2600:(r.crouching?1400:2900))):640;
        if(Math.abs(r.vx)<=fric*dt)r.vx=0;else r.vx-=Math.sign(r.vx)*fric*dt;
      }
      r.lean=((r.lean||0)+((r.vx/380)*0.15-(r.lean||0))*14*dt);

      // Quick-Jump Tech: push full sprint or tap B right after a walking wall-jump!
      if(r.qjWin>0&&sprintOn&&r.vy<0){
        r.vy-=92;r.qjWin=0;r.squash=1.24;
        ctrSpawnParts(st,r.x+r.w*0.5,r.y+r.h,"#fde047",7);
        if(isHuman)CTR_AUDIO.play("quickjump");
      }

      if(r.onGround)r.coyote=0.12;else r.coyote=Math.max(0,r.coyote-dt);
      if(inp.aEdge&&r.dropT<=0)r.jumpBuf=0.12;else r.jumpBuf=Math.max(0,r.jumpBuf-dt);

      const rcx0=r.x+r.w*0.5,rcy0=r.y+r.h*0.5;
      if(r.jumpBuf>0){
        const sprintBoost=sprintOn?1.05:1.0;
        const jScale=(r.onHoney?0.85:1)*Math.sqrt(Math.max(0.65,gravMul))*sprintBoost;
        const underBH=blackholes.find(bh=>bh.y<rcy0-20&&Math.hypot(bh.x-rcx0,bh.y-rcy0)>48&&Math.hypot(bh.x-rcx0,bh.y-rcy0)<210);
        if(r.coyote>0){
          r.vy=-512*jScale;
          if(sprintOn&&absMx>0.2)r.vx=ctrClamp(r.vx+Math.sign(inp.mx)*38,-maxSpd*1.08,maxSpd*1.08);
          if(underBH){r.vy=-585*jScale;ctrSpawnRing(st,rcx0,rcy0,"#c084fc",38);}
          r.onGround=false;r.coyote=0;r.jumpBuf=0;r.jumpCutDone=false;r.squash=1.22;
          ctrSpawnParts(st,rcx0,r.y+r.h,"#e2e8f0",6);
          if(isHuman){ctrSpawnRing(st,rcx0,r.y+r.h,"rgba(255,255,255,.72)",26);CTR_AUDIO.play("jump");}
        }else if(r.wallDir!==0){
          const towardWall=(absMx>0.18&&Math.sign(inp.mx)===r.wallDir);
          r.vy=-505*jScale;
          r.vx=-r.wallDir*(towardWall?235:295)*spdMul;
          r.facing=-r.wallDir;
          r.wallLock=towardWall?0.07:0.095;
          r.qjWin=sprintOn?0:0.20;
          r.jumpBuf=0;r.jumpCutDone=false;r.squash=1.22;
          ctrSpawnParts(st,r.x+(r.wallDir>0?r.w:0),r.y+r.h*0.5,"#f8fafc",8);
          if(isHuman){ctrSpawnRing(st,r.x+(r.wallDir>0?r.w:0),r.y+r.h*0.5,"#bae6fd",30);CTR_AUDIO.play("walljump");}
        }
      }

      if((r.jetFuel||0)>0&&inp.a&&!r.onGround&&r.coyote<=0){
        r.jetFuel=Math.max(0,r.jetFuel-dt);
        r.vy=Math.max(-420,r.vy-2250*dt);
        if(Math.random()<0.6)ctrSpawnParts(st,r.x+r.w*0.5-r.facing*10,r.y+r.h,"#f97316",1);
      }
      // Crisp One-Shot Short-Hop Cut on A release + UCH Two-Stage Gravity (0.47x rising -> crisp fall)
      if(!inp.a&&r.vy<-160&&!r.jumpCutDone){r.vy*=0.56;r.jumpCutDone=true;}
      const risingHold=(r.vy<-105&&inp.a);
      const effGrav=(risingHold?830:1760)*gravMul;
      r.vy+=effGrav*dt;

      // Controllable Wall-Slides (Up=grip/slow 42, Neutral=120, Down=fast 340)
      if(r.wallDir!==0&&r.vy>0&&!r.onGround){
        const slideCap=r.onHoney?20:(inp.my<-0.40?36:(inp.my>0.45?340:115));
        if(r.vy>slideCap){
          r.vy=slideCap;
          if(Math.random()<0.22)ctrSpawnParts(st,r.x+(r.wallDir>0?r.w:0),r.y+r.h*0.7,r.onHoney?"#facc15":"#f1f5f9",1);
        }
      }
      r.vy=Math.min(820,r.vy);

      const rcx=r.x+r.w*0.5,rcy=r.y+r.h*0.5;
      if(m.hazard==="waterfall"&&rcx>500&&rcx<700){r.vy=Math.min(820,r.vy+620*dt);}
      if(blizX){r.vx=ctrClamp(r.vx+blizX*dt,-460,460);}

      let killed=false;
      for(const bh of blackholes){
        const dx=bh.x-rcx,dy=bh.y-rcy,d=Math.hypot(dx,dy);
        if(d<26){ctrKillRunner(st,r,bh.owner,bh);killed=true;break;}
        if(d<215){const pull=(1-d/215)*1380;r.vx+=(dx/d)*pull*dt;r.vy+=(dy/d)*pull*dt;r.onGround=false;}
      }
      if(killed)continue;

      st.placed.forEach(p=>{
        if(p.type!=="fan")return;
        const rot=(p.rot||0)%4;
        let wx=p.x-36,wy=p.y-235,ww=72,wh=230,fx=0,fy=-2350;
        if(rot===1){wx=p.x+10;wy=p.y-36;ww=230;wh=72;fx=1850;fy=-400;}
        else if(rot===2){wx=p.x-36;wy=p.y+10;ww=72;wh=220;fx=0;fy=1400;}
        else if(rot===3){wx=p.x-240;wy=p.y-36;ww=230;wh=72;fx=-1850;fy=-400;}
        if(ctrRectOverlap(r.x,r.y,r.w,r.h,wx,wy,ww,wh)){
          r.vx=ctrClamp(r.vx+fx*dt,-480,480);r.vy=ctrClamp(r.vy+fy*dt,-540,760);r.onGround=false;
        }
      });

      st.placed.forEach(p=>{
        if(p.type!=="glove"||(p.coolT||0)>0)return;
        const dirs=[[1,0],[0,1],[-1,0],[0,-1]],[dx,dy]=dirs[(p.rot||0)%4];
        const px=p.x+dx*52,py=p.y+dy*52;
        if(Math.hypot(rcx-px,rcy-py)<48){
          p.punchT=0.28;p.coolT=1.45;r.vx=dx*640+(dx===0?r.vx:0);r.vy=dy*620+(dy===0?-290:0);
          r.onGround=false;r.wallLock=0.20;r.squash=0.72;
          ctrSpawnParts(st,px,py,"#ef4444",18);ctrSpawnRing(st,px,py,"#ef4444",60);ctrSpawnFloat(st,px,py-20,"🥊 POW!","#fca5a5");ctrAddShake(8);CTR_AUDIO.play("punch");
        }
      });

      const triggerSpring=(sp)=>{
        if(r.springCd>0)return;
        r.springCd=0.18;
        const sr=(sp.rot||0)%4;
        if(sr===0){r.vy=-830;r.onGround=false;r.squash=1.35;}
        else if(sr===1){r.vx=640;r.vy=-360;r.onGround=false;r.wallLock=0.18;}
        else if(sr===2){r.vy=620;r.onGround=false;}
        else if(sr===3){r.vx=-640;r.vy=-360;r.onGround=false;r.wallLock=0.18;}
        ctrSpawnParts(st,sp.x,sp.y,"#fde047",14);ctrSpawnRing(st,sp.x,sp.y,"#fde047",46);ctrSpawnFloat(st,sp.x,sp.y-24,"🌀 BOING!","#fef08a");CTR_AUDIO.play("boing");
      };

      r.x+=r.vx*dt;r.wallDir=0;let wallHoney=false;
      for(const s of solids){
        if(s.oneway)continue;
        if(ctrRectOverlap(r.x,r.y+3,r.w,r.h-6,s.x,s.y,s.w,s.h)){
          if(r.vx>0){r.x=s.x-r.w;r.vx=0;r.wallDir=1;}
          else if(r.vx<0){r.x=s.x+s.w;r.vx=0;r.wallDir=-1;}
          if(s.kind==="honey")wallHoney=true;
          if(s.item&&s.item.type==="spring")triggerSpring(s.item);
        }
      }
      if(r.wallDir===0&&!r.onGround){
        for(const s of solids){
          if(s.oneway)continue;
          if(ctrRectOverlap(r.x+2,r.y+4,r.w,r.h-8,s.x,s.y,s.w,s.h)){r.wallDir=1;if(s.kind==="honey")wallHoney=true;break;}
          if(ctrRectOverlap(r.x-2,r.y+4,r.w,r.h-8,s.x,s.y,s.w,s.h)){r.wallDir=-1;if(s.kind==="honey")wallHoney=true;break;}
        }
      }
      if(r.x<0){r.x=0;r.vx=0;}
      if(r.x+r.w>CTR_W){r.x=CTR_W-r.w;r.vx=0;}

      const prevBot=r.y+r.h,wasGround=r.onGround;
      r.y+=r.vy*dt;r.onGround=false;r.onIce=false;r.onHoney=wallHoney;
      for(const s of solids){
        if(s.oneway){
          if(r.dropT<=0&&r.vy>=0&&prevBot<=s.y+10&&ctrRectOverlap(r.x+2,r.y,r.w-4,r.h,s.x,s.y,s.w,s.h)){
            r.y=s.y-r.h;r.vy=0;r.onGround=true;
          }
          continue;
        }
        if(ctrRectOverlap(r.x+2,r.y,r.w-4,r.h,s.x,s.y,s.w,s.h)){
          if(r.vy>=0){
            r.y=s.y-r.h;if(!wasGround&&r.vy>220)r.squash=0.76;
            r.vy=0;r.onGround=true;
            if(s.vx)r.x+=s.vx*dt;if(s.vy)r.y+=s.vy*dt;
            if(s.kind==="ice"||s.kind==="glacier"||s.kind==="glacier_goal")r.onIce=true;
            if(s.kind==="honey")r.onHoney=true;
            if(s.kind==="conveyor")r.x+=(s.item?.flip||1)*165*dt;
            if(s.kind==="tire")r.x+=(s.item?.flip||1)*225*dt;
            if(s.kind==="crumble"&&s.item&&!(s.item.shakeT>0))s.item.shakeT=0.55;
            if(s.kind==="flipblock"&&s.item&&!(s.item.flipTrigT>0))s.item.flipTrigT=0.32;
            if(s.item&&s.item.type==="spring")triggerSpring(s.item);
          }else if(r.vy<0){
            r.y=s.y+s.h;r.vy=0;
            if(s.item&&s.item.type==="spring")triggerSpring(s.item);
          }
        }
      }
      r.squash+=(1-r.squash)*12*dt;

      // Player-to-Player Collision & Head-Bouncing (with 1.0s spawn grace & cooldown so bots never rocket-stack!)
      if(st.rules?.pvpBump!==false&&st.runTime>1.0){
        for(const oid of st.order){
          if(oid===id)continue;
          const o=st.runners[oid];
          if(!o||!o.alive||o.finished)continue;
          if(ctrRectOverlap(r.x+3,r.y+2,r.w-6,r.h-4,o.x+3,o.y+2,o.w-6,o.h-4)){
            if(r.vy>75&&prevBot<=o.y+14&&!(r.hbCd>0)&&!(r.ai&&o.ai)){
              r.y=o.y-r.h;r.vy=-425;r.hbCd=0.38;r.onGround=false;r.squash=1.24;o.squash=0.72;
              ctrSpawnParts(st,o.x+o.w*0.5,o.y,"#fef08a",8);
              if(isHuman)CTR_AUDIO.play("headbounce");
            }else{
              const push=(r.x+r.w*0.5<o.x+o.w*0.5)?-1:1;
              r.x+=push*2.6;o.x-=push*2.6;
            }
          }
        }
      }

      // Stage Hazards: Pit, Ocean Wave, Rising Magma Tide, Space Laser!
      if(r.y>CTR_H+45){ctrKillRunner(st,r,"");continue;}
      if(r.y+r.h>lavaY+8){ctrKillRunner(st,r,"");continue;}
      if(wave&&ctrRectOverlap(r.x+4,r.y+4,r.w-8,r.h-8,wave.x+26,wave.y+30,wave.w-52,wave.h)){ctrKillRunner(st,r,"");continue;}
      if(laserOn&&ctrRectOverlap(r.x+4,r.y+4,r.w-8,r.h-8,588,360,24,315)){ctrKillRunner(st,r,"");continue;}

      for(const p of st.placed){
        if(p.broken)continue;
        if(p.type==="coin"){
          if(!st.coinsCollected[p.id]&&Math.hypot((r.x+r.w*0.5)-p.x,(r.y+r.h*0.5)-p.y)<34){
            st.coinsCollected[p.id]=id;r.coinGot=true;ctrSpawnParts(st,p.x,p.y,"#facc15",18);ctrSpawnRing(st,p.x,p.y,"#fde047",48);ctrSpawnFloat(st,p.x,p.y-20,"🪙 +0.5 COIN!","#fef08a");CTR_AUDIO.play("coin");
          }
        }else if(p.type==="jetpack"){
          if(!st.coinsCollected[p.id]&&Math.hypot((r.x+r.w*0.5)-p.x,(r.y+r.h*0.5)-p.y)<36){
            st.coinsCollected[p.id]=id;r.jetFuel=2.6;ctrSpawnParts(st,p.x,p.y,"#f97316",16);ctrSpawnFloat(st,p.x,p.y-20,"🚀 JETPACK!","#fed7aa");CTR_AUDIO.play("quickjump");
          }
        }else if(p.type==="slowatch"){
          if(!st.coinsCollected[p.id]&&Math.hypot((r.x+r.w*0.5)-p.x,(r.y+r.h*0.5)-p.y)<34){
            st.coinsCollected[p.id]=id;st.slowT=4.5;ctrSpawnRing(st,p.x,p.y,"#38bdf8",120);ctrSpawnFloat(st,p.x,p.y-24,"⏱️ SLOW-MO!","#7dd3fc");CTR_AUDIO.play("warp");
          }
        }else if(p.type==="barrel"&&r.barrelCd<=0){
          if(Math.hypot((r.x+r.w*0.5)-p.x,(r.y+r.h*0.5)-p.y)<34){r.inBarrelId=p.id;r.barrelAng=0;CTR_AUDIO.play("grab");break;}
        }else if(p.type==="teleporter"&&r.tpCd<=0){
          if(Math.hypot((r.x+r.w*0.5)-p.x,(r.y+r.h*0.5)-p.y)<32){
            const other=portals.find(q=>q.pairId===p.pairId&&q.id!==p.id);
            if(other){r.x=other.x-r.w*0.5;r.y=other.y-r.h*0.5;r.tpCd=0.65;ctrSpawnParts(st,p.x,p.y,"#38bdf8",10);ctrSpawnParts(st,other.x,other.y,"#f97316",14);ctrSpawnRing(st,other.x,other.y,"#f97316",48);CTR_AUDIO.play("warp");}
          }
        }else if(p.type==="spikes"||p.type==="saw"||p.type==="barbed"||p.type==="linearsaw"){
          const pad=(p.type==="saw"||p.type==="linearsaw")?10:5;
          if(ctrRectOverlap(r.x+4,r.y+4,r.w-8,r.h-8,p.x-p.w*0.5+pad,p.y-p.h*0.5+pad,p.w-pad*2,p.h-pad*2)){ctrKillRunner(st,r,p.owner,p);break;}
        }else if(p.type==="triggerspikes"&&p.tsState==="out"){
          if(ctrRectOverlap(r.x+2,r.y+2,r.w-4,r.h-4,p.x-36,p.y-36,72,72)){ctrKillRunner(st,r,p.owner,p);break;}
        }else if(p.type==="fallingblock"&&p.fbState==="fall"){
          if(ctrRectOverlap(r.x+4,r.y+4,r.w-8,r.h-8,p.x-p.w*0.5+4,p.y+p.h*0.5-10,p.w-8,18)){ctrKillRunner(st,r,p.owner,p);break;}
        }else if(p.type==="pendulum"||p.type==="wreckingball"){
          const pb=ctrPendulumBladePos(st,p);
          if(Math.hypot((r.x+r.w*0.5)-pb.bx,(r.y+r.h*0.5)-pb.by)<(p.type==="wreckingball"?36:34)){ctrKillRunner(st,r,p.owner,p);break;}
        }else if(p.type==="flame"&&ctrFlamePhase(st,p)==="fire"){
          const fb=ctrFlameBox(p,p.rot);
          if(ctrRectOverlap(r.x+4,r.y+4,r.w-8,r.h-8,fb.x,fb.y,fb.w,fb.h)){ctrKillRunner(st,r,p.owner,p);break;}
        }
      }
      if(!r.alive||r.inBarrelId)continue;

      for(const bee of (st.bees||[])){
        if(Math.hypot((r.x+r.w*0.5)-bee.x,(r.y+r.h*0.5)-bee.y)<22){
          bee.life=0;const srcHive=st.placed.find(q=>q.id===bee.trapId)||null;ctrKillRunner(st,r,bee.owner,srcHive);break;
        }
      }
      if(!r.alive)continue;

      for(const ar of st.arrows){
        if(ctrRectOverlap(r.x+3,r.y+3,r.w-6,r.h-6,ar.x-9,ar.y-9,18,18)){
          ar.life=0;
          if(ar.kind==="tennis"){
            r.vx=Math.sign(ar.vx||1)*540;r.vy=-310;r.onGround=false;r.wallLock=0.2;r.squash=0.72;
            ctrSpawnParts(st,ar.x,ar.y,"#a3e635",12);ctrSpawnFloat(st,ar.x,ar.y-18,"🎾 BONK!","#bef264");CTR_AUDIO.play("boing");
          }else{
            const srcT=st.placed.find(q=>q.id===ar.trapId)||null;
            ctrKillRunner(st,r,ar.owner,srcT);break;
          }
        }
      }
      if(!r.alive)continue;

      if(r.onGround&&inp.b&&Math.abs(r.vx)>310&&Math.random()<0.35){
        ctrSpawnParts(st,r.x+r.w*0.5-r.facing*12,r.y+r.h-2,"rgba(255,255,255,.78)",1);
      }
      if(Math.hypot((r.x+r.w*0.5)-m.goal.x,(r.y+r.h*0.5)-m.goal.y)<46){
        const finIdx=st.order.filter(oid=>st.runners[oid]?.finished).length;
        r.finished=true;r.finishTime=st.runTime;r.danceT=2.2;r.vx=0;r.vy=0;
        r.x=ctrClamp(m.goal.x-36+finIdx*24,955,1135);
        const isFirst=!st.firstFinishId;
        if(isFirst)st.firstFinishId=id;
        ctrSpawnParts(st,m.goal.x,m.goal.y,"#4ade80",26);ctrSpawnParts(st,m.goal.x,m.goal.y,"#fde047",18);
        ctrSpawnRing(st,m.goal.x,m.goal.y,"#4ade80",72);
        ctrSpawnFloat(st,m.goal.x,m.goal.y-42,isFirst?"🏁 FIRST!":"🏁 GOAL!","#86efac");
        CTR_AUDIO.play("flag");
      }
    }
    if(activeCount===0||(st.mode!=="creative"&&st.phaseTimer<=0))ctrFinishRoundAndGrade(st);
    return;
  }

  if(st.phase==="grade"){
    st.phaseTimer-=dt;
    if(st.phaseTimer<=0)ctrStartNextRound(st);
  }
}

// ------------------------------------------------------------------
// Painted Toybox Art: All 8 Mascots + 7 Hats + All 8 Stages + 21 Props
// ------------------------------------------------------------------
function ctrDrawWoodPlank(ctx,x,y,w,h,vertical){
  const g=ctx.createLinearGradient(x,y,vertical?x+w:x,vertical?y:y+h);
  g.addColorStop(0,"#e59a4b");g.addColorStop(0.45,"#c27228");g.addColorStop(1,"#8a4917");
  ctx.fillStyle=g;ctx.strokeStyle="#3b1d08";ctx.lineWidth=2.6;
  ctx.beginPath();ctx.roundRect(x,y,w,h,5);ctx.fill();ctx.stroke();
  ctx.strokeStyle="rgba(69,26,3,.36)";ctx.lineWidth=1.6;
  ctx.beginPath();
  if(vertical){ctx.moveTo(x+w*0.33,y+5);ctx.lineTo(x+w*0.33,y+h-5);ctx.moveTo(x+w*0.66,y+9);ctx.lineTo(x+w*0.66,y+h-8);}
  else{ctx.moveTo(x+6,y+h*0.34);ctx.lineTo(x+w-6,y+h*0.34);ctx.moveTo(x+12,y+h*0.68);ctx.lineTo(x+w-10,y+h*0.68);}
  ctx.stroke();
  ctx.fillStyle="rgba(254,243,199,.32)";ctx.fillRect(x+3,y+2.5,w-6,3.5);
  ctx.fillStyle="#cbd5e1";ctx.strokeStyle="#1e293b";ctx.lineWidth=1;
  [[x+9,y+h*0.5],[x+w-9,y+h*0.5]].forEach(([nx,ny])=>{ctx.beginPath();ctx.arc(nx,ny,2.8,0,Math.PI*2);ctx.fill();ctx.stroke();});
}

function ctrDrawPierStructure(ctx,s,isGoal){
  const posts=[s.x+24,s.x+s.w-24];
  ctx.strokeStyle="#7c4119";ctx.lineWidth=10;
  ctx.beginPath();ctx.moveTo(posts[0],s.y+28);ctx.lineTo(posts[1],s.y+s.h-20);ctx.moveTo(posts[1],s.y+28);ctx.lineTo(posts[0],s.y+s.h-20);ctx.stroke();
  ctx.strokeStyle="#3b1d08";ctx.lineWidth=2;ctx.stroke();
  posts.forEach(px=>{
    ctrDrawWoodPlank(ctx,px-12,s.y+12,24,s.h-12,true);
    ctx.strokeStyle="#eab308";ctx.lineWidth=3.5;
    for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(px-13,s.y+34+i*5);ctx.lineTo(px+13,s.y+36+i*5);ctx.stroke();}
  });
  ctrDrawWoodPlank(ctx,s.x-6,s.y,s.w+12,24,false);
  if(isGoal){
    ctx.strokeStyle="#451a03";ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(s.x+10,s.y-30);ctx.quadraticCurveTo(s.x+s.w*0.5,s.y-10,s.x+s.w-10,s.y-30);ctx.stroke();
    const cols=["#ef4444","#facc15","#38bdf8","#22c55e","#f472b6"];
    for(let i=0;i<7;i++){
      const bx=s.x+22+i*((s.w-44)/6),by=s.y-24+Math.sin((i/6)*Math.PI)*9;
      ctx.fillStyle=cols[i%cols.length];ctx.strokeStyle="#1e293b";ctx.lineWidth=1.4;
      ctx.beginPath();ctx.moveTo(bx-8,by);ctx.lineTo(bx+8,by);ctx.lineTo(bx,by+14);ctx.closePath();ctx.fill();ctx.stroke();
    }
  }
}

function ctrDrawHat(ctx,hatId){
  if(!hatId||hatId==="none")return;
  ctx.save();
  if(hatId==="crown"){
    ctx.fillStyle="#facc15";ctx.strokeStyle="#854d0e";ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(-11,-34);ctx.lineTo(-12,-48);ctx.lineTo(-4,-41);ctx.lineTo(0,-50);ctx.lineTo(4,-41);ctx.lineTo(12,-48);ctx.lineTo(11,-34);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle="#ef4444";ctx.beginPath();ctx.arc(0,-39,2.2,0,Math.PI*2);ctx.fill();
  }else if(hatId==="tophat"){
    ctx.fillStyle="#18181b";ctx.strokeStyle="#0f172a";ctx.lineWidth=2;
    ctx.fillRect(-15,-37,30,5);ctx.strokeRect(-15,-37,30,5);
    ctx.fillRect(-10,-53,20,17);ctx.strokeRect(-10,-53,20,17);
    ctx.fillStyle="#dc2626";ctx.fillRect(-10,-41,20,4);
  }else if(hatId==="cowboy"){
    ctx.fillStyle="#92400e";ctx.strokeStyle="#451a03";ctx.lineWidth=2;
    ctx.beginPath();ctx.ellipse(0,-35,19,5,0,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.roundRect(-10,-48,20,14,5);ctx.fill();ctx.stroke();
    ctx.fillStyle="#facc15";ctx.fillRect(-10,-39,20,3.5);
  }else if(hatId==="shades"){
    ctx.fillStyle="#0f172a";ctx.strokeStyle="#f8fafc";ctx.lineWidth=1.5;
    ctx.fillRect(-10,-28,9,6);ctx.strokeRect(-10,-28,9,6);
    ctx.fillRect(2,-28,9,6);ctx.strokeRect(2,-28,9,6);
    ctx.fillRect(-1,-26,3,2);
  }else if(hatId==="bow"){
    ctx.fillStyle="#f43f5e";ctx.strokeStyle="#881337";ctx.lineWidth=1.8;
    ctx.beginPath();ctx.moveTo(0,-36);ctx.lineTo(-11,-43);ctx.lineTo(-11,-31);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(0,-36);ctx.lineTo(11,-43);ctx.lineTo(11,-31);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.arc(0,-36,3.5,0,Math.PI*2);ctx.fill();ctx.stroke();
  }else if(hatId==="phones"){
    ctx.strokeStyle="#38bdf8";ctx.lineWidth=3.5;
    ctx.beginPath();ctx.arc(0,-24,17,Math.PI,0);ctx.stroke();
    ctx.fillStyle="#0284c7";ctx.strokeStyle="#0f172a";ctx.lineWidth=2;
    ctx.beginPath();ctx.roundRect(-19,-28,6,12,3);ctx.roundRect(13,-28,6,12,3);ctx.fill();ctx.stroke();
  }
  ctx.restore();
}

function ctrDrawMascot(ctx,r,t){
  const m=ctrMascot(r.mascot);
  const cx=r.x+r.w*0.5,by=r.y+r.h;
  ctx.save();
  ctx.translate(cx,by);
  if(!r.alive){ctx.translate(0,-r.h*0.5);ctx.rotate(r.deadSpin*t);ctx.translate(0,r.h*0.5);ctx.globalAlpha=0.84;}
  const dance=r.danceT>0?Math.sin(t*22)*0.20:0;
  const moving=(r.onGround&&Math.abs(r.vx)>22);
  const runCycle=moving?Math.sin(t*16):0;
  const runBob=moving?Math.abs(runCycle)*4.2:0;
  const cSqY=r.crouching?0.68:1,cSqX=r.crouching?1.18:1;
  // Slightly larger storybook scale (1.16x) + natural velocity run-lean!
  ctx.scale((2-r.squash)*r.facing*cSqX*1.14,r.squash*cSqY*1.14);
  ctx.rotate(dance+(r.lean||0)*r.facing);

  if(r.onGround){
    ctx.fillStyle="rgba(15,23,42,.24)";
    ctx.beginPath();ctx.ellipse(0,1,15,4.5,0,0,Math.PI*2);ctx.fill();
  }

  const ink=m.outline||"#231815";
  ctx.strokeStyle=ink;ctx.lineWidth=2.3;ctx.lineCap="round";ctx.lineJoin="round";

  // Back Arm
  const armSwing=moving?runCycle*0.65:(!r.onGround?-0.75:Math.sin(t*3)*0.08);
  ctx.save();ctx.translate(-3,-19-runBob);ctx.rotate(-armSwing);
  ctx.fillStyle=m.col2;ctx.beginPath();ctx.roundRect(-3.5,0,7,12,3.5);ctx.fill();ctx.stroke();
  ctx.restore();

  // Animated Legs & Paws
  const stride=moving?runCycle*8:(!r.onGround?(r.vy<0?5:-4):0);
  ctx.fillStyle=r.mascot==="duck"?"#f97316":m.col2;
  ctx.beginPath();ctx.ellipse(-6+stride,-4,6,4.4,0,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.ellipse(6-stride,-4,6,4.4,0,0,Math.PI*2);ctx.fill();ctx.stroke();

  ctx.translate(0,-runBob);

  // Expressive Tails behind torso
  if(r.mascot==="fox"||r.mascot==="redpanda"){
    const wag=Math.sin(t*9)*0.22-(r.vy*0.0005);
    ctx.save();ctx.translate(-9,-12);ctx.rotate(-0.5+wag);
    ctx.fillStyle=m.col;ctx.beginPath();ctx.ellipse(-9,0,14,7,0,0,Math.PI*2);ctx.fill();ctx.stroke();
    if(r.mascot==="redpanda"){ctx.fillStyle="#7f1d1d";ctx.fillRect(-15,-5.5,3.5,11);ctx.fillRect(-7,-5.5,3.5,11);}
    else{ctx.fillStyle="#fff7ed";ctx.beginPath();ctx.arc(-19,0,5.2,0,Math.PI*2);ctx.fill();}
    ctx.restore();
  }else if(r.mascot==="axolotl"){
    ctx.fillStyle="#f472b6";ctx.beginPath();ctx.ellipse(-14,-11,11,5.5,-0.25,0,Math.PI*2);ctx.fill();ctx.stroke();
  }

  // Sculpted Torso (Distinct from Head — less generic square!)
  const tg=ctx.createLinearGradient(-10,-22,10,-4);
  tg.addColorStop(0,m.col);tg.addColorStop(1,m.col2);
  ctx.fillStyle=(r.mascot==="panda"||r.mascot==="goat")?m.col:tg;
  ctx.beginPath();ctx.ellipse(0,-13,12.5,11,0,0,Math.PI*2);ctx.fill();ctx.stroke();
  // Belly patch
  ctx.fillStyle=r.mascot==="penguin"?"#ffffff":(m.accent||"#fff7ed");
  ctx.beginPath();ctx.ellipse(2,-12,7.5,7,0,0,Math.PI*2);ctx.fill();
  if(r.mascot==="panda"){ctx.fillStyle="#ef4444";ctx.fillRect(-11,-17,22,4.5);}

  // Distinct Round Storybook Head
  ctx.save();ctx.translate(1,-27);
  const hg=ctx.createRadialGradient(-3,-4,2,0,0,15);
  hg.addColorStop(0,m.col);hg.addColorStop(1,m.col2);
  ctx.fillStyle=(r.mascot==="panda"||r.mascot==="goat")?m.col:hg;
  ctx.beginPath();ctx.ellipse(0,0,13.5,11.5,0,0,Math.PI*2);ctx.fill();ctx.stroke();

  // Species Ears, Snouts, Beaks & Gills
  if(r.mascot==="fox"){
    ctx.fillStyle=m.col;
    ctx.beginPath();ctx.moveTo(-10,-7);ctx.lineTo(-14,-21);ctx.lineTo(-2,-10);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(9,-7);ctx.lineTo(13,-21);ctx.lineTo(1,-10);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle="#fed7aa";
    ctx.beginPath();ctx.moveTo(-9,-9);ctx.lineTo(-11,-17);ctx.lineTo(-4,-11);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.moveTo(8,-9);ctx.lineTo(10,-17);ctx.lineTo(3,-11);ctx.closePath();ctx.fill();
    ctx.fillStyle="#fff7ed";ctx.beginPath();ctx.ellipse(6,4,8.5,5.2,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=ink;ctx.beginPath();ctx.arc(13,2.5,2.6,0,Math.PI*2);ctx.fill();
  }else if(r.mascot==="frog"){
    ctx.fillStyle="#4ade80";
    ctx.beginPath();ctx.arc(-6,-10,6.8,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.arc(7,-10,6.8,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(-5.5,-10,4,0,Math.PI*2);ctx.arc(7.5,-10,4,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=ink;ctx.beginPath();ctx.arc(-4.5,-10,2.2,0,Math.PI*2);ctx.arc(8.5,-10,2.2,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle="#052e16";ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(3,2,6.5,0.15,Math.PI-0.15);ctx.stroke();
  }else if(r.mascot==="panda"){
    ctx.fillStyle="#1e293b";
    ctx.beginPath();ctx.arc(-10,-10,5.5,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.arc(9,-10,5.5,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.ellipse(-2,-1,4.2,5,0.2,0,Math.PI*2);ctx.ellipse(7,-1,4.2,5,-0.2,0,Math.PI*2);ctx.fill();
  }else if(r.mascot==="penguin"){
    ctx.fillStyle="#92400e";ctx.fillRect(-13,-7,26,4);
    ctx.fillStyle="#fde047";ctx.strokeStyle="#451a03";ctx.lineWidth=1.6;
    ctx.beginPath();ctx.arc(-1,-5,4.2,0,Math.PI*2);ctx.arc(8,-5,4.2,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle="#f97316";ctx.strokeStyle=ink;ctx.beginPath();ctx.moveTo(11,0);ctx.lineTo(20,3);ctx.lineTo(11,6);ctx.closePath();ctx.fill();ctx.stroke();
  }else if(r.mascot==="goat"){
    ctx.strokeStyle="#78716c";ctx.lineWidth=4;
    ctx.beginPath();ctx.moveTo(-6,-9);ctx.quadraticCurveTo(-13,-21,-5,-22);ctx.moveTo(6,-9);ctx.quadraticCurveTo(13,-21,5,-22);ctx.stroke();
    ctx.fillStyle="#d6d3d1";ctx.strokeStyle=ink;ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(6,10);ctx.lineTo(12,16);ctx.lineTo(3,13);ctx.closePath();ctx.fill();ctx.stroke();
  }else if(r.mascot==="duck"){
    ctx.strokeStyle="#ca8a04";ctx.lineWidth=3.2;ctx.beginPath();ctx.moveTo(-1,-11);ctx.quadraticCurveTo(4,-20,8,-14);ctx.stroke();
    ctx.fillStyle="#f97316";ctx.strokeStyle="#7c2d12";ctx.lineWidth=1.8;ctx.beginPath();ctx.ellipse(14,2,7.5,4.2,0,0,Math.PI*2);ctx.fill();ctx.stroke();
  }else if(r.mascot==="redpanda"){
    ctx.fillStyle="#fff7ed";
    ctx.beginPath();ctx.arc(-9,-10,5.5,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.arc(9,-10,5.5,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.ellipse(5,4,8,4.8,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=ink;ctx.beginPath();ctx.arc(11,2.5,2.4,0,Math.PI*2);ctx.fill();
  }else if(r.mascot==="axolotl"){
    ctx.strokeStyle="#db2777";ctx.lineWidth=3.5;
    [[-13,-5,-21,-10],[-14,1,-22,1],[-13,6,-20,9],[13,-5,21,-10],[14,1,22,1],[13,6,20,9]].forEach(([x1,y1,x2,y2])=>{ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();});
    ctx.strokeStyle="#831843";ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(3,4,5,0.15,Math.PI-0.15);ctx.stroke();
  }

  // Expressive Eyes + Rosy Cheek (non-frog)
  if(r.mascot!=="frog"){
    ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(-1,-1.5,3.5,0,Math.PI*2);ctx.arc(7.5,-1.5,3.5,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=ink;ctx.beginPath();ctx.arc(0,-1.5,2,0,Math.PI*2);ctx.arc(8.5,-1.5,2,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(-0.8,-2.8,0.9,0,Math.PI*2);ctx.arc(7.7,-2.8,0.9,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="rgba(244,63,94,.26)";ctx.beginPath();ctx.ellipse(2,3.5,3,1.8,0,0,Math.PI*2);ctx.fill();
  }

  // Hat aligned cleanly to head!
  ctx.translate(0,25);
  ctrDrawHat(ctx,r.hat);
  ctx.restore();

  // Front Swinging Arm
  ctx.save();ctx.translate(4,-18);ctx.rotate(armSwing);
  ctx.fillStyle=m.col;ctx.beginPath();ctx.roundRect(-3.5,0,7,12,3.5);ctx.fill();ctx.stroke();
  ctx.restore();
  ctx.restore();

  // Name Tag
  ctx.save();
  ctx.font="900 12.5px system-ui,sans-serif";ctx.textAlign="center";
  ctx.lineWidth=3.8;ctx.strokeStyle="rgba(15,23,42,.92)";
  const lbl=r.name.slice(0,9)+(r.coinGot?" 🪙":"")+((r.jetFuel||0)>0?" 🚀":"")+(r.finished?" 🏁":"");
  ctx.strokeText(lbl,cx,r.y-18);
  ctx.fillStyle=r.finished?"#86efac":"#fff";
  ctx.fillText(lbl,cx,r.y-18);
  ctx.restore();
}

function ctrDrawPlacedItem(ctx,p,t,alpha=1,stRef=null){
  ctx.save();ctx.globalAlpha=alpha;ctx.translate(p.x,p.y);
  const w=p.w,h=p.h;
  if(p.type==="wood"){ctrDrawWoodPlank(ctx,-w*0.5,-h*0.5,w,h,h>w);}
  else if(p.type==="steel"){
    const g=ctx.createLinearGradient(-w*0.5,-h*0.5,w*0.5,h*0.5);
    g.addColorStop(0,"#cbd5e1");g.addColorStop(0.5,"#64748b");g.addColorStop(1,"#334155");
    ctx.fillStyle=g;ctx.strokeStyle="#0f172a";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.roundRect(-w*0.5,-h*0.5,w,h,5);ctx.fill();ctx.stroke();
    ctx.fillStyle="rgba(15,23,42,.26)";ctx.fillRect(-w*0.5+6,-h*0.5+7,w-12,h-14);
    ctx.fillStyle="#f1f5f9";
    [[-w*0.38,-h*0.28],[w*0.38,-h*0.28],[-w*0.38,h*0.28],[w*0.38,h*0.28]].forEach(([rx,ry])=>{ctx.beginPath();ctx.arc(rx,ry,2.8,0,Math.PI*2);ctx.fill();});
  }else if(p.type==="spikes"){
    ctx.rotate((p.rot||0)*Math.PI*0.5);
    ctx.fillStyle="#334155";ctx.strokeStyle="#0f172a";ctx.lineWidth=2;ctx.fillRect(-50,4,100,10);ctx.strokeRect(-50,4,100,10);
    for(let i=0;i<5;i++){
      const sx=-50+i*20;
      ctx.fillStyle="#e2e8f0";ctx.beginPath();ctx.moveTo(sx+1,5);ctx.lineTo(sx+10,-15);ctx.lineTo(sx+19,5);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.fillStyle="#94a3b8";ctx.beginPath();ctx.moveTo(sx+10,-15);ctx.lineTo(sx+19,5);ctx.lineTo(sx+10,5);ctx.closePath();ctx.fill();
    }
  }else if(p.type==="saw"){
    ctx.rotate(t*11);
    const sg=ctx.createRadialGradient(-4,-4,4,0,0,30);
    sg.addColorStop(0,"#ffffff");sg.addColorStop(0.6,"#cbd5e1");sg.addColorStop(1,"#64748b");
    ctx.fillStyle=sg;ctx.strokeStyle="#0f172a";ctx.lineWidth=2.4;
    ctx.beginPath();
    for(let i=0;i<24;i++){const a=i*Math.PI/12,rad=i%2===0?30:22;if(i===0)ctx.moveTo(Math.cos(a)*rad,Math.sin(a)*rad);else ctx.lineTo(Math.cos(a)*rad,Math.sin(a)*rad);}
    ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle="#ef4444";ctx.beginPath();ctx.arc(0,0,8,0,Math.PI*2);ctx.fill();ctx.stroke();
  }else if(p.type==="crossbow"){
    ctx.rotate((p.rot||0)*Math.PI*0.5);
    ctrDrawWoodPlank(ctx,-23,-14,46,28,false);
    ctx.strokeStyle="#92400e";ctx.lineWidth=6;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(8,-22);ctx.quadraticCurveTo(24,0,8,22);ctx.stroke();
    ctx.strokeStyle="#fef3c7";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(8,-20);ctx.lineTo(-10,0);ctx.lineTo(8,20);ctx.stroke();
    ctx.fillStyle="#ef4444";ctx.beginPath();ctx.moveTo(14,-5);ctx.lineTo(26,0);ctx.lineTo(14,5);ctx.closePath();ctx.fill();
  }else if(p.type==="fan"){
    ctx.rotate((p.rot||0)*Math.PI*0.5);
    if(!p.isIcon){
      ctx.strokeStyle="rgba(255,255,255,.58)";ctx.lineWidth=3;ctx.lineCap="round";
      for(let i=-1;i<=1;i++){const off=((t*210+i*52)%195);ctx.beginPath();ctx.moveTo(i*22,-22-off);ctx.quadraticCurveTo(i*22+Math.sin(t*8+i)*7,-38-off,i*22,-56-off);ctx.stroke();}
    }
    // Hand-inked iron turbine cage + spinning curved blades!
    ctx.fillStyle="#475569";ctx.strokeStyle="#0f172a";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.roundRect(-38,-15,76,30,12);ctx.fill();ctx.stroke();
    ctx.fillStyle="#1e293b";ctx.fillRect(-30,-9,60,18);
    const spin=Math.sin(t*26)*26;
    ctx.fillStyle="#38bdf8";ctx.beginPath();ctx.ellipse(0,0,Math.max(4,Math.abs(spin)),7,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#facc15";ctx.beginPath();ctx.arc(0,0,4.5,0,Math.PI*2);ctx.fill();
    // Wire safety grille bars
    ctx.strokeStyle="#cbd5e1";ctx.lineWidth=1.8;
    for(let gx=-24;gx<=24;gx+=12){ctx.beginPath();ctx.moveTo(gx,-14);ctx.lineTo(gx,14);ctx.stroke();}
  }else if(p.type==="spring"){
    ctx.rotate((p.rot||0)*Math.PI*0.5);
    ctx.strokeStyle="#e2e8f0";ctx.lineWidth=4.5;ctx.lineJoin="round";ctx.beginPath();ctx.moveTo(-20,14);ctx.lineTo(20,6);ctx.lineTo(-20,-2);ctx.lineTo(20,-8);ctx.stroke();
    ctx.fillStyle="#facc15";ctx.strokeStyle="#713f12";ctx.lineWidth=2.6;ctx.beginPath();ctx.roundRect(-33,-17,66,13,5);ctx.fill();ctx.stroke();
  }else if(p.type==="coin"){
    const bob=Math.sin(t*6)*4.5,scx=0.65+0.35*Math.abs(Math.cos(t*4));ctx.scale(scx,1);
    ctx.fillStyle="#facc15";ctx.strokeStyle="#854d0e";ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,bob,18,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle="#fef08a";ctx.beginPath();ctx.arc(0,bob,11,0,Math.PI*2);ctx.fill();
  }else if(p.type==="bomb"){
    if(!p.isIcon){
      ctx.strokeStyle="rgba(239,68,68,.78)";ctx.fillStyle="rgba(239,68,68,.16)";ctx.lineWidth=3;ctx.setLineDash([8,6]);
      ctx.beginPath();ctx.arc(0,0,140,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.setLineDash([]);
    }
    ctx.fillStyle="#18181b";ctx.strokeStyle="#ef4444";ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,22,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle="#fde047";ctx.beginPath();ctx.arc(10,-22,6+Math.sin(t*20)*2,0,Math.PI*2);ctx.fill();
  }else if(p.type==="blackhole"){
    const pulse=1+0.07*Math.sin(t*7),rg=ctx.createRadialGradient(0,0,12,0,0,66);
    rg.addColorStop(0,"rgba(88,28,135,.65)");rg.addColorStop(1,"rgba(88,28,135,0)");
    ctx.fillStyle=rg;ctx.beginPath();ctx.arc(0,0,66,0,Math.PI*2);ctx.fill();
    ctx.save();ctx.rotate(t*4);ctx.strokeStyle="#c084fc";ctx.lineWidth=3;ctx.setLineDash([10,7]);ctx.beginPath();ctx.arc(0,0,28*pulse,0,Math.PI*2);ctx.stroke();ctx.restore();
    ctx.fillStyle="#050510";ctx.strokeStyle="#e879f9";ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(0,0,20,0,Math.PI*2);ctx.fill();ctx.stroke();
  }else if(p.type==="pendulum"){
    const pb=stRef?ctrPendulumBladePos(stRef,p):{ax:p.x,ay:p.y,bx:p.x+45,by:p.y+85};
    const rx=pb.bx-p.x,ry=pb.by-p.y;
    ctx.strokeStyle="#475569";ctx.lineWidth=7;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(rx,ry);ctx.stroke();
    ctx.strokeStyle="#cbd5e1";ctx.lineWidth=2.5;ctx.stroke();
    ctrDrawWoodPlank(ctx,-22,-22,44,44,false);
    ctx.fillStyle="#facc15";ctx.beginPath();ctx.arc(0,0,7,0,Math.PI*2);ctx.fill();
    ctx.save();ctx.translate(rx,ry);ctx.rotate(t*14);
    ctx.fillStyle="#e2e8f0";ctx.strokeStyle="#0f172a";ctx.lineWidth=2.2;
    ctx.beginPath();for(let i=0;i<20;i++){const a=i*Math.PI/10,rad=i%2===0?28:20;if(i===0)ctx.moveTo(Math.cos(a)*rad,Math.sin(a)*rad);else ctx.lineTo(Math.cos(a)*rad,Math.sin(a)*rad);}
    ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle="#dc2626";ctx.beginPath();ctx.arc(0,0,7,0,Math.PI*2);ctx.fill();ctx.restore();
  }else if(p.type==="honey"){
    const hg=ctx.createLinearGradient(0,-h*0.5,0,h*0.5);
    hg.addColorStop(0,"#fde047");hg.addColorStop(0.55,"#f59e0b");hg.addColorStop(1,"#b45309");
    ctx.fillStyle=hg;ctx.strokeStyle="#78350f";ctx.lineWidth=2.6;ctx.beginPath();ctx.roundRect(-w*0.5,-h*0.5,w,h,10);ctx.fill();ctx.stroke();
    ctx.fillStyle="#f59e0b";for(let i=-1;i<=1;i++){ctx.beginPath();ctx.arc(i*w*0.26,h*0.5+4+Math.sin(t*3+i)*2,5.5,0,Math.PI*2);ctx.fill();ctx.stroke();}
  }else if(p.type==="flame"){
    const fState=stRef?ctrFlamePhase(stRef,p):"fire";ctx.rotate((p.rot||0)*Math.PI*0.5);
    if(fState==="fire"){
      const fg=ctx.createLinearGradient(24,0,170,0);fg.addColorStop(0,"#fef08a");fg.addColorStop(0.45,"#f97316");fg.addColorStop(1,"rgba(220,38,38,0)");
      ctx.fillStyle=fg;const fl=Math.sin(t*36)*6;ctx.beginPath();ctx.moveTo(22,-10);ctx.lineTo(168,-22+fl);ctx.lineTo(168,22-fl);ctx.lineTo(22,10);ctx.closePath();ctx.fill();
    }else if(fState==="warn"){ctx.fillStyle="#fde047";ctx.beginPath();ctx.arc(28,0,6+Math.sin(t*28)*3,0,Math.PI*2);ctx.fill();}
    ctx.fillStyle="#991b1b";ctx.strokeStyle="#0f172a";ctx.lineWidth=2.6;ctx.beginPath();ctx.roundRect(-26,-19,44,38,8);ctx.fill();ctx.stroke();
    ctx.fillStyle="#facc15";ctx.fillRect(14,-10,12,20);ctx.strokeRect(14,-10,12,20);
  }else if(p.type==="glove"){
    ctx.rotate((p.rot||0)*Math.PI*0.5);const ext=(p.punchT||0)>0?58:18;
    ctx.strokeStyle="#cbd5e1";ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,-8);ctx.lineTo(ext*0.5,8);ctx.lineTo(ext,-8);ctx.moveTo(0,8);ctx.lineTo(ext*0.5,-8);ctx.lineTo(ext,8);ctx.stroke();
    ctrDrawWoodPlank(ctx,-22,-18,28,36,true);
    ctx.fillStyle="#dc2626";ctx.strokeStyle="#450a0a";ctx.lineWidth=2.6;ctx.beginPath();ctx.arc(ext+10,0,16,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle="#f8fafc";ctx.fillRect(ext-6,-10,8,20);ctx.strokeRect(ext-6,-10,8,20);
  }else if(p.type==="conveyor"){
    const dir=p.flip||1;
    ctx.fillStyle="#1e293b";ctx.strokeStyle="#0f172a";ctx.lineWidth=2.6;ctx.beginPath();ctx.roundRect(-w*0.5,-h*0.5,w,h,14);ctx.fill();ctx.stroke();
    ctx.strokeStyle="#facc15";ctx.lineWidth=2.8;const shift=((t*75*dir)%24+24)%24;
    for(let cx=-w*0.42+shift;cx<w*0.42;cx+=24){ctx.beginPath();ctx.moveTo(cx-4*dir,-7);ctx.lineTo(cx+4*dir,0);ctx.lineTo(cx-4*dir,7);ctx.stroke();}
  }else if(p.type==="ice"){
    const ig=ctx.createLinearGradient(0,-h*0.5,0,h*0.5);ig.addColorStop(0,"#e0f2fe");ig.addColorStop(0.5,"#38bdf8");ig.addColorStop(1,"#0284c7");
    ctx.fillStyle=ig;ctx.strokeStyle="#bae6fd";ctx.lineWidth=2.5;ctx.beginPath();ctx.roundRect(-w*0.5,-h*0.5,w,h,7);ctx.fill();ctx.stroke();
    ctx.strokeStyle="rgba(255,255,255,.75)";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-w*0.3,-8);ctx.lineTo(-w*0.18,8);ctx.moveTo(w*0.1,-8);ctx.lineTo(w*0.24,8);ctx.stroke();
  }else if(p.type==="track"){
    const bx=(p.baseX??p.x)-p.x,by=(p.baseY??p.y)-p.y,vert=((p.rot||0)%2===1);
    ctx.strokeStyle="#334155";ctx.lineWidth=9;ctx.lineCap="round";ctx.beginPath();
    if(vert){ctx.moveTo(bx,by-94);ctx.lineTo(bx,by+94);}else{ctx.moveTo(bx-94,by);ctx.lineTo(bx+94,by);}
    ctx.stroke();ctx.strokeStyle="#94a3b8";ctx.lineWidth=3;ctx.stroke();
    ctx.fillStyle="#f59e0b";ctx.strokeStyle="#1e293b";ctx.lineWidth=2.6;ctx.beginPath();ctx.roundRect(-w*0.5,-h*0.5,w,h,6);ctx.fill();ctx.stroke();
    ctx.fillStyle="#1e293b";ctx.fillRect(-w*0.35,-4,w*0.7,8);
  }else if(p.type==="teleporter"){
    const isO=(p.variant==="O"),c1=isO?"#f97316":"#0ea5e9",c2=isO?"#fef08a":"#bae6fd",pulse=1+0.07*Math.sin(t*7);
    ctx.fillStyle=c1;ctx.strokeStyle=c2;ctx.lineWidth=3.5;ctx.beginPath();ctx.ellipse(0,0,22*pulse,29*pulse,0,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle="#0f172a";ctx.beginPath();ctx.ellipse(0,0,12,18,0,0,Math.PI*2);ctx.fill();
  }else if(p.type==="oneway"){
    ctx.fillStyle="#f8fafc";ctx.strokeStyle="#38bdf8";ctx.lineWidth=2.5;ctx.beginPath();ctx.roundRect(-w*0.5,-h*0.5,w,h,11);ctx.fill();ctx.stroke();
    ctx.fillStyle="#bae6fd";ctx.fillRect(-w*0.42,0,w*0.84,h*0.35);
  }else if(p.type==="crumble"){
    if((p.goneT||0)>0){ctx.strokeStyle="rgba(255,255,255,.35)";ctx.lineWidth=2;ctx.setLineDash([5,5]);ctx.strokeRect(-w*0.5,-h*0.5,w,h);ctx.setLineDash([]);}
    else{const jx=(p.shakeT||0)>0?(Math.random()-0.5)*7:0;ctx.translate(jx,0);for(let i=0;i<4;i++)ctrDrawWoodPlank(ctx,-w*0.5+i*(w/4)+1,-h*0.5,(w/4)-2,h,false);}
  }else if(p.type==="barbed"){
    ctx.rotate((p.rot||0)*Math.PI*0.5);
    ctx.strokeStyle="#334155";ctx.lineWidth=3.5;ctx.beginPath();for(let bx=-50;bx<=50;bx+=16)ctx.ellipse(bx,0,10,13,0.3,0,Math.PI*2);ctx.stroke();
    ctx.strokeStyle="#ef4444";ctx.lineWidth=2.2;for(let bx=-44;bx<=44;bx+=22){ctx.beginPath();ctx.moveTo(bx-5,-12);ctx.lineTo(bx+5,-6);ctx.moveTo(bx-5,12);ctx.lineTo(bx+5,6);ctx.stroke();}
  }else if(p.type==="lgirder"){
    ctx.rotate((p.rot||0)*Math.PI*0.5);
    ctx.fillStyle="#64748b";ctx.strokeStyle="#0f172a";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.roundRect(-50,-50,28,100,4);ctx.roundRect(-50,22,100,28,4);ctx.fill();ctx.stroke();
    ctx.fillStyle="#cbd5e1";[[-36,-38],[-36,36],[36,36]].forEach(([rx,ry])=>{ctx.beginPath();ctx.arc(rx,ry,3,0,Math.PI*2);ctx.fill();});
  }else if(p.type==="stairs"){
    const steps=4,sw=w/steps,sh=h/steps,fl=p.flip||1;
    for(let i=0;i<steps;i++){const idx=fl>0?i:(steps-1-i),ch=(i+1)*sh;ctrDrawWoodPlank(ctx,-w*0.5+idx*sw,h*0.5-ch,sw,ch,false);}
  }else if(p.type==="flipblock"){
    const open=(p.flipOpenT||0)>0;
    if(open){ctx.rotate(1.25);ctx.globalAlpha*=0.55;}
    else if((p.flipTrigT||0)>0){ctx.rotate(Math.sin(t*45)*0.12);}
    ctrDrawWoodPlank(ctx,-w*0.5,-h*0.5,w,h,false);
    ctx.fillStyle="#facc15";ctx.beginPath();ctx.arc(-w*0.42,0,4.5,0,Math.PI*2);ctx.fill();
  }else if(p.type==="tire"){
    ctx.rotate(t*1.9*(p.flip||1));
    ctx.fillStyle="#1e293b";ctx.strokeStyle="#020617";ctx.lineWidth=3.5;
    ctx.beginPath();ctx.arc(0,0,42,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.strokeStyle="#475569";ctx.lineWidth=4;ctx.setLineDash([7,6]);
    ctx.beginPath();ctx.arc(0,0,34,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle="#cbd5e1";ctx.beginPath();ctx.arc(0,0,18,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle="#ef4444";ctx.beginPath();ctx.arc(0,0,6,0,Math.PI*2);ctx.fill();
  }else if(p.type==="gear"){
    ctx.rotate(t*1.25*(p.flip||1));
    ctx.fillStyle="#d97706";ctx.strokeStyle="#451a03";ctx.lineWidth=2.6;
    ctx.beginPath();
    for(let i=0;i<16;i++){const a=i*Math.PI/8,rad=i%2===0?39:29;if(i===0)ctx.moveTo(Math.cos(a)*rad,Math.sin(a)*rad);else ctx.lineTo(Math.cos(a)*rad,Math.sin(a)*rad);}
    ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle="#fef08a";ctx.beginPath();ctx.arc(0,0,14,0,Math.PI*2);ctx.fill();ctx.stroke();
  }else if(p.type==="triggerspikes"){
    if(p.tsState==="out"){
      ctx.fillStyle="#e2e8f0";ctx.strokeStyle="#0f172a";ctx.lineWidth=2;
      for(let d=0;d<4;d++){ctx.save();ctx.rotate(d*Math.PI*0.5);ctx.beginPath();ctx.moveTo(-14,-22);ctx.lineTo(-7,-38);ctx.lineTo(0,-22);ctx.lineTo(7,-38);ctx.lineTo(14,-22);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}
    }
    ctx.fillStyle=p.tsState==="arm"?"#dc2626":(p.tsState==="out"?"#991b1b":"#475569");
    ctx.strokeStyle="#0f172a";ctx.lineWidth=2.6;ctx.beginPath();ctx.roundRect(-24,-24,48,48,7);ctx.fill();ctx.stroke();
    ctx.fillStyle="#fef08a";ctx.beginPath();ctx.arc(0,0,7,0,Math.PI*2);ctx.fill();
  }else if(p.type==="fallingblock"){
    const jx=p.fbState==="shake"?(Math.random()-0.5)*7:0;ctx.translate(jx,0);
    ctx.fillStyle="#52525b";ctx.strokeStyle="#09090b";ctx.lineWidth=3;
    ctx.beginPath();ctx.roundRect(-w*0.5,-h*0.5,w,h,8);ctx.fill();ctx.stroke();
    ctx.fillStyle="#fef08a";ctx.fillRect(-18,-10,12,8);ctx.fillRect(6,-10,12,8);
    ctx.fillStyle="#dc2626";ctx.fillRect(-13,-8,5,5);ctx.fillRect(10,-8,5,5);
    ctx.strokeStyle="#09090b";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-20,-14);ctx.lineTo(-5,-9);ctx.moveTo(20,-14);ctx.lineTo(5,-9);ctx.stroke();
  }else if(p.type==="linearsaw"){
    const bx=(p.baseX??p.x)-p.x,by=(p.baseY??p.y)-p.y,vert=((p.rot||0)%2===1);
    ctx.strokeStyle="#334155";ctx.lineWidth=8;ctx.lineCap="round";ctx.beginPath();
    if(vert){ctx.moveTo(bx,by-96);ctx.lineTo(bx,by+96);}else{ctx.moveTo(bx-96,by);ctx.lineTo(bx+96,by);}
    ctx.stroke();ctx.strokeStyle="#facc15";ctx.lineWidth=2.5;ctx.stroke();
    ctx.rotate(t*14);ctx.fillStyle="#e2e8f0";ctx.strokeStyle="#0f172a";ctx.lineWidth=2.2;
    ctx.beginPath();for(let i=0;i<20;i++){const a=i*Math.PI/10,rad=i%2===0?27:19;if(i===0)ctx.moveTo(Math.cos(a)*rad,Math.sin(a)*rad);else ctx.lineTo(Math.cos(a)*rad,Math.sin(a)*rad);}
    ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle="#dc2626";ctx.beginPath();ctx.arc(0,0,7,0,Math.PI*2);ctx.fill();
  }else if(p.type==="wreckingball"){
    const pb=stRef?ctrPendulumBladePos(stRef,p):{ax:p.x,ay:p.y,bx:p.x+48,by:p.y+90};
    const rx=pb.bx-p.x,ry=pb.by-p.y;
    ctx.strokeStyle="#334155";ctx.lineWidth=6;ctx.setLineDash([7,4]);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(rx,ry);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle="#64748b";ctx.strokeStyle="#0f172a";ctx.lineWidth=2.5;ctx.beginPath();ctx.roundRect(-20,-20,40,40,6);ctx.fill();ctx.stroke();
    ctx.translate(rx,ry);ctx.fillStyle="#1e293b";ctx.strokeStyle="#020617";ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,26,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle="#cbd5e1";for(let i=0;i<8;i++){const a=i*Math.PI/4;ctx.beginPath();ctx.arc(Math.cos(a)*26,Math.sin(a)*26,4.5,0,Math.PI*2);ctx.fill();}
  }else if(p.type==="beehive"){
    const sw=Math.sin(t*5)*0.08;ctx.rotate(sw);
    ctx.fillStyle="#facc15";ctx.strokeStyle="#713f12";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.ellipse(0,-12,17,11,0,0,Math.PI*2);ctx.ellipse(0,0,23,13,0,0,Math.PI*2);ctx.ellipse(0,12,18,11,0,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle="#292524";ctx.beginPath();ctx.arc(0,4,7,0,Math.PI*2);ctx.fill();
  }else if(p.type==="cannon"){
    ctx.rotate((p.rot||0)*Math.PI*0.5);
    ctx.fillStyle="#1e293b";ctx.strokeStyle="#020617";ctx.lineWidth=2.8;
    ctx.beginPath();ctx.roundRect(-26,-17,52,34,12);ctx.fill();ctx.stroke();
    ctx.fillStyle="#f97316";ctx.fillRect(18,-12,10,24);ctx.strokeRect(18,-12,10,24);
    ctx.fillStyle="#92400e";ctx.beginPath();ctx.arc(-8,16,10,0,Math.PI*2);ctx.fill();ctx.stroke();
  }else if(p.type==="hockey"){
    ctx.rotate((p.rot||0)*Math.PI*0.5);
    ctx.fillStyle="#0284c7";ctx.strokeStyle="#0c4a6e";ctx.lineWidth=2.6;ctx.beginPath();ctx.roundRect(-26,-19,48,38,8);ctx.fill();ctx.stroke();
    ctx.fillStyle="#18181b";ctx.fillRect(14,-8,14,16);ctx.fillStyle="#e0f2fe";ctx.font="950 11px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("🏒",-3,0);
  }else if(p.type==="tennis"){
    ctx.rotate((p.rot||0)*Math.PI*0.5);
    ctx.fillStyle="#15803d";ctx.strokeStyle="#052e16";ctx.lineWidth=2.6;ctx.beginPath();ctx.roundRect(-26,-19,48,38,8);ctx.fill();ctx.stroke();
    ctx.fillStyle="#a3e635";ctx.beginPath();ctx.arc(20,0,10,0,Math.PI*2);ctx.fill();ctx.stroke();
  }else if(p.type==="airplane"){
    ctx.rotate((p.rot||0)*Math.PI*0.5);
    ctx.fillStyle="#e2e8f0";ctx.strokeStyle="#334155";ctx.lineWidth=2.5;ctx.beginPath();ctx.roundRect(-25,-17,46,34,8);ctx.fill();ctx.stroke();
    ctx.fillStyle="#38bdf8";ctx.beginPath();ctx.moveTo(8,-10);ctx.lineTo(28,0);ctx.lineTo(8,10);ctx.lineTo(13,0);ctx.closePath();ctx.fill();ctx.stroke();
  }else if(p.type==="barrel"){
    ctx.rotate((p.rot||0)*Math.PI*0.5);
    ctx.fillStyle="#92400e";ctx.strokeStyle="#451a03";ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(-26,-26,52,52,12);ctx.fill();ctx.stroke();
    ctx.fillStyle="#475569";ctx.fillRect(-26,-14,52,6);ctx.fillRect(-26,8,52,6);
    ctx.fillStyle="#facc15";ctx.beginPath();ctx.moveTo(-6,-10);ctx.lineTo(14,0);ctx.lineTo(-6,10);ctx.closePath();ctx.fill();
  }else if(p.type==="jetpack"){
    const bob=Math.sin(t*5)*4;
    ctx.fillStyle="#dc2626";ctx.strokeStyle="#450a0a";ctx.lineWidth=2.5;
    ctx.beginPath();ctx.roundRect(-17,-20+bob,14,34,6);ctx.roundRect(3,-20+bob,14,34,6);ctx.fill();ctx.stroke();
    ctx.fillStyle="#facc15";ctx.beginPath();ctx.arc(-10,16+bob,5,0,Math.PI*2);ctx.arc(10,16+bob,5,0,Math.PI*2);ctx.fill();
  }else if(p.type==="slowatch"){
    const bob=Math.sin(t*5)*4;
    ctx.fillStyle="#38bdf8";ctx.strokeStyle="#0c4a6e";ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,bob,19,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle="#f0f9ff";ctx.beginPath();ctx.arc(0,bob,13,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle="#0f172a";ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(0,bob);ctx.lineTo(0,bob-9);ctx.moveTo(0,bob);ctx.lineTo(7,bob+2);ctx.stroke();
  }else if(p.type==="minibomb"||p.type==="megabomb"){
    const br=CTR_ITEMS[p.type].blastR||140;
    if(!p.isIcon){
      ctx.strokeStyle=p.type==="megabomb"?"rgba(220,38,38,.85)":"rgba(250,204,21,.8)";
      ctx.fillStyle=p.type==="megabomb"?"rgba(220,38,38,.18)":"rgba(250,204,21,.14)";
      ctx.lineWidth=3;ctx.setLineDash([8,6]);ctx.beginPath();ctx.arc(0,0,br,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.setLineDash([]);
    }
    ctx.fillStyle=p.type==="megabomb"?"#7f1d1d":"#27272a";ctx.strokeStyle="#fde047";ctx.lineWidth=3;
    ctx.beginPath();ctx.arc(0,0,p.type==="megabomb"?28:16,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle="#fde047";ctx.beginPath();ctx.arc(8,-20,5+Math.sin(t*22)*2,0,Math.PI*2);ctx.fill();
  }
  ctx.restore();
}


function ctrDrawGhost(ctx,r,t){
  const m=ctrMascot(r.mascot);
  const cx=r.x+r.w*0.5,cy=r.y+r.h*0.5+Math.sin(t*5.5+(r.deadSpin||0))*6;
  const booScale=(r.booT||0)>0?(1+Math.sin(r.booT*22)*0.22):1;
  ctx.save();
  ctx.translate(cx,cy);
  ctx.scale(r.facing*booScale,booScale);
  ctx.globalAlpha=0.72;
  const gg=ctx.createRadialGradient(-3,-8,4,0,0,26);
  gg.addColorStop(0,"#ffffff");gg.addColorStop(0.65,m.accent||"#e0f2fe");gg.addColorStop(1,m.col);
  ctx.fillStyle=gg;ctx.strokeStyle="rgba(255,255,255,.92)";ctx.lineWidth=2.5;
  ctx.beginPath();
  ctx.arc(0,-6,17,Math.PI,0);
  ctx.lineTo(17,15);
  const wv=Math.sin(t*12)*3;
  ctx.quadraticCurveTo(10,22+wv,4,15);
  ctx.quadraticCurveTo(0,22-wv,-5,15);
  ctx.quadraticCurveTo(-11,22+wv,-17,15);
  ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle="#0f172a";
  ctx.beginPath();ctx.arc(-4,-8,2.8,0,Math.PI*2);ctx.arc(6,-8,2.8,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="#38bdf8";
  ctx.beginPath();ctx.arc(-4,-9,1.1,0,Math.PI*2);ctx.arc(6,-9,1.1,0,Math.PI*2);ctx.fill();
  if((r.booT||0)>0){ctx.fillStyle="#0f172a";ctx.beginPath();ctx.ellipse(2,1,4.5,6,0,0,Math.PI*2);ctx.fill();}
  ctx.translate(0,16);ctrDrawHat(ctx,r.hat);
  ctx.restore();
  ctx.save();
  ctx.globalAlpha=0.82;ctx.font="800 11px system-ui,sans-serif";ctx.textAlign="center";
  ctx.lineWidth=3;ctx.strokeStyle="rgba(15,23,42,.85)";
  const lbl="👻 "+r.name.slice(0,8);
  ctx.strokeText(lbl,cx,cy-28);ctx.fillStyle="#bae6fd";ctx.fillText(lbl,cx,cy-28);
  ctx.restore();
}

function ctrDrawArenaCanvas(st){
  if(st&&st.phase==="treehouse"){ctrDrawTreehouseCanvas(st);return;}
  const cv=document.getElementById("ctr-canvas");
  if(!cv||!st)return;
  const dpr=Math.min(2,window.devicePixelRatio||1);
  const W=cv.clientWidth||window.innerWidth,H=cv.clientHeight||window.innerHeight;
  if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);}
  const ctx=cv.getContext("2d");
  const m=CTR_MAPS[st.mapId]||CTR_MAPS.pier;

  ctx.save();ctx.scale(dpr,dpr);
  if(ctrShake>0.3){ctx.translate((Math.random()-0.5)*ctrShake,(Math.random()-0.5)*ctrShake);ctrShake*=0.86;}else ctrShake=0;
  const sky=ctx.createLinearGradient(0,0,0,H);
  sky.addColorStop(0,m.sky[0]);sky.addColorStop(0.58,m.sky[1]);sky.addColorStop(1,m.sky[2]);
  ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);

  // Sky atmosphere (sunbeams OR stars/aurora)
  if(m.id==="space"||m.id==="elevator"||m.id==="iceberg"){
    ctx.fillStyle="rgba(255,255,255,.78)";
    for(let i=0;i<26;i++){
      const sx=((i*197)%W),sy=((i*91)%(H*0.55));
      ctx.beginPath();ctx.arc(sx,sy,1.2+(i%3)*0.7,0,Math.PI*2);ctx.fill();
    }
    if(m.id==="iceberg"){
      ctx.fillStyle="rgba(74,222,128,.22)";
      ctx.beginPath();ctx.moveTo(0,H*0.18);ctx.quadraticCurveTo(W*0.35,H*0.04+Math.sin(st.t)*16,W*0.7,H*0.2);ctx.quadraticCurveTo(W*0.88,H*0.26,W,H*0.14);ctx.lineTo(W,H*0.3);ctx.lineTo(0,H*0.34);ctx.closePath();ctx.fill();
    }
  }else{
    ctx.fillStyle="rgba(255,255,255,.11)";
    for(let i=0;i<3;i++){const sx=W*(0.06+i*0.26);ctx.beginPath();ctx.moveTo(sx,0);ctx.lineTo(sx+W*0.11,0);ctx.lineTo(sx+W*0.32,H);ctx.lineTo(sx+W*0.16,H);ctx.closePath();ctx.fill();}
  }

  const sc=Math.min(W/CTR_W,H/CTR_H);
  const ox=(W-CTR_W*sc)*0.5,oy=(H-CTR_H*sc)*0.5;
  ctx.translate(ox,oy);ctx.scale(sc,sc);

  // Clouds on outdoor daytime stages
  if(m.id==="pier"||m.id==="rooftop"||m.id==="windmill"||m.id==="waterfall"){
    for(let i=0;i<5;i++){
      const cx=((i*310+st.t*11)%(CTR_W+260))-130,cy=78+(i%2)*56;
      ctx.fillStyle="rgba(255,255,255,.76)";
      ctx.beginPath();ctx.ellipse(cx,cy,66,22,0,0,Math.PI*2);ctx.ellipse(cx-28,cy-8,32,18,0,0,Math.PI*2);ctx.ellipse(cx+26,cy-6,36,19,0,0,Math.PI*2);ctx.fill();
    }
  }

  // Stage Scenic Backdrops (All 8!)
  if(m.id==="rooftop"){
    ctx.fillStyle="rgba(30,27,75,.38)";
    [60,210,375,540,710,880,1030].forEach((bx,i)=>{
      const bh=260+(i%3)*55;ctx.fillRect(bx,bh,115,440);
      ctx.fillStyle="rgba(254,240,138,.45)";
      for(let wy=bh+24;wy<620;wy+=34)for(let wx=bx+18;wx<bx+95;wx+=28)ctx.fillRect(wx,wy,14,18);
      ctx.fillStyle="rgba(30,27,75,.38)";
    });
  }else if(m.id==="pier"){
    ctx.fillStyle="rgba(14,116,144,.22)";ctx.beginPath();ctx.ellipse(260,595,210,75,0,Math.PI,0);ctx.ellipse(860,595,250,90,0,Math.PI,0);ctx.fill();
    const sg=ctx.createLinearGradient(0,585,0,675);sg.addColorStop(0,"#0ea5e9");sg.addColorStop(1,"#0369a1");
    ctx.fillStyle=sg;ctx.fillRect(-160,592,CTR_W+320,120);
    ctx.strokeStyle="rgba(224,242,254,.65)";ctx.lineWidth=3.5;ctx.beginPath();
    for(let x=-120;x<=CTR_W+120;x+=40){const y=594+Math.sin(x*0.03+st.t*3)*4;if(x===-120)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
    ctx.stroke();
  }else if(m.id==="windmill"){
    ctx.fillStyle="#78350f";ctx.strokeStyle="#451a03";ctx.lineWidth=4;
    ctx.beginPath();ctx.moveTo(555,675);ctx.lineTo(580,355);ctx.lineTo(640,355);ctx.lineTo(665,675);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.strokeStyle="#b45309";ctx.lineWidth=10;
    for(let i=0;i<4;i++){const ang=st.t*0.65+i*(Math.PI/2);ctx.beginPath();ctx.moveTo(610,365);ctx.lineTo(610+Math.cos(ang)*160,365+Math.sin(ang)*160);ctx.stroke();}
    ctx.fillStyle="#fde047";ctx.strokeStyle="#713f12";ctx.lineWidth=3;ctx.beginPath();ctx.arc(610,365,16,0,Math.PI*2);ctx.fill();ctx.stroke();
  }else if(m.id==="waterfall"){
    // Giant cascading animated waterfall column in center!
    const wf=ctx.createLinearGradient(500,0,700,0);
    wf.addColorStop(0,"rgba(56,189,248,.18)");wf.addColorStop(0.5,"rgba(186,230,253,.52)");wf.addColorStop(1,"rgba(56,189,248,.18)");
    ctx.fillStyle=wf;ctx.fillRect(500,0,200,CTR_H);
    ctx.strokeStyle="rgba(255,255,255,.55)";ctx.lineWidth=4;
    for(let i=0;i<6;i++){
      const fx=520+i*32,fy=((st.t*260+i*110)%680);
      ctx.beginPath();ctx.moveTo(fx,fy-60);ctx.lineTo(fx,fy);ctx.stroke();
    }
  }else if(m.id==="elevator"){
    // Twin vertical brass elevator shafts + spooky moon
    ctx.fillStyle="#fef9c3";ctx.beginPath();ctx.arc(600,115,44,0,Math.PI*2);ctx.fill();
    [381,816].forEach(sx=>{
      ctx.strokeStyle="rgba(148,163,184,.38)";ctx.lineWidth=6;ctx.setLineDash([12,10]);
      ctx.beginPath();ctx.moveTo(sx,40);ctx.lineTo(sx,660);ctx.stroke();ctx.setLineDash([]);
    });
  }else if(m.id==="space"){
    // Planet & Pulsing Central Laser Barrier
    ctx.fillStyle="#7c3aed";ctx.beginPath();ctx.arc(270,150,58,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle="#c084fc";ctx.lineWidth=6;ctx.beginPath();ctx.ellipse(270,150,92,20,-0.25,0,Math.PI*2);ctx.stroke();
    const on=ctrSpaceLaserOn(st);
    ctx.fillStyle="#334155";ctx.fillRect(584,344,32,20);
    if(on){
      ctx.fillStyle="rgba(239,68,68,.85)";ctx.fillRect(590,360,20,315);
      ctx.fillStyle="#fef08a";ctx.fillRect(596,360,8,315);
    }else{
      ctx.strokeStyle="rgba(248,113,113,.38)";ctx.lineWidth=2;ctx.setLineDash([6,8]);ctx.beginPath();ctx.moveTo(600,360);ctx.lineTo(600,675);ctx.stroke();ctx.setLineDash([]);
    }
  }

  if(st.phase==="place"||st.phase==="creative_build"){
    ctx.strokeStyle="rgba(255,255,255,.16)";ctx.lineWidth=1;
    for(let gx=0;gx<=CTR_W;gx+=CTR_CELL){ctx.beginPath();ctx.moveTo(gx,0);ctx.lineTo(gx,CTR_H);ctx.stroke();}
    for(let gy=0;gy<=CTR_H;gy+=CTR_CELL){ctx.beginPath();ctx.moveTo(0,gy);ctx.lineTo(CTR_W,gy);ctx.stroke();}
  }

  // Static & Dynamic Map Structures
  const solids=ctrGetDynamicSolids(st);
  solids.forEach(s=>{
    if(s.item)return;
    ctx.save();
    if(s.kind==="dock"||s.kind==="dock_goal"){ctrDrawPierStructure(ctx,s,s.kind==="dock_goal");}
    else if(s.kind==="piling"){
      ctrDrawWoodPlank(ctx,s.x,s.y,s.w,s.h,true);
      ctx.strokeStyle="#eab308";ctx.lineWidth=3.5;
      for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(s.x-2,s.y+28+i*5);ctx.lineTo(s.x+s.w+2,s.y+30+i*5);ctx.stroke();}
    }else if(s.kind==="surf"){
      ctx.fillStyle="#fff";ctx.strokeStyle="#0284c7";ctx.lineWidth=3.2;ctx.beginPath();ctx.roundRect(s.x,s.y,s.w,s.h,14);ctx.fill();ctx.stroke();
      ctx.fillStyle="#ef4444";ctx.fillRect(s.x+16,s.y+8,s.w-32,7);
    }else if(s.kind==="wood"||s.kind==="sail"||s.kind==="raft"){
      ctrDrawWoodPlank(ctx,s.x,s.y,s.w,s.h,false);
    }else if(s.kind==="lift"){
      ctx.fillStyle="#b45309";ctx.strokeStyle="#fde047";ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(s.x,s.y,s.w,s.h,6);ctx.fill();ctx.stroke();
      ctx.strokeStyle="#facc15";ctx.lineWidth=2.5;ctx.strokeRect(s.x+8,s.y-46,s.w-16,46);
    }else if(s.kind.startsWith("glacier")){
      const ig=ctx.createLinearGradient(s.x,s.y,s.x,s.y+s.h);ig.addColorStop(0,"#e0f2fe");ig.addColorStop(0.25,"#38bdf8");ig.addColorStop(1,"#0369a1");
      ctx.fillStyle=ig;ctx.strokeStyle="#bae6fd";ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(s.x,s.y,s.w,s.h,9);ctx.fill();ctx.stroke();
    }else if(s.kind.startsWith("obsidian")){
      ctx.fillStyle="#27272a";ctx.strokeStyle="#f97316";ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(s.x,s.y,s.w,s.h,8);ctx.fill();ctx.stroke();
      ctx.fillStyle="#ef4444";ctx.fillRect(s.x+6,s.y+4,s.w-12,5);
    }else if(s.kind.startsWith("stone")){
      ctx.fillStyle="#64748b";ctx.strokeStyle="#1e293b";ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(s.x,s.y,s.w,s.h,8);ctx.fill();ctx.stroke();
      ctx.fillStyle="#22c55e";ctx.fillRect(s.x+3,s.y+3,s.w-6,10);
    }else if(s.kind.startsWith("manor")){
      ctx.fillStyle="#4c1d95";ctx.strokeStyle="#c084fc";ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(s.x,s.y,s.w,s.h,7);ctx.fill();ctx.stroke();
    }else if(s.kind.startsWith("moon")){
      ctx.fillStyle="#475569";ctx.strokeStyle="#38bdf8";ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(s.x,s.y,s.w,s.h,10);ctx.fill();ctx.stroke();
      ctx.fillStyle="#94a3b8";ctx.beginPath();ctx.arc(s.x+28,s.y+15,6,0,Math.PI*2);ctx.arc(s.x+s.w-28,s.y+18,5,0,Math.PI*2);ctx.fill();
    }else{
      ctx.fillStyle=s.kind.startsWith("barn")?"#b91c1c":"#9a3412";ctx.strokeStyle="#431407";ctx.lineWidth=3.5;
      ctx.beginPath();ctx.roundRect(s.x,s.y,s.w,s.h,7);ctx.fill();ctx.stroke();
      ctx.fillStyle="#4ade80";ctx.fillRect(s.x+3,s.y+3,s.w-6,11);
    }
    ctx.restore();
  });

  // START Signpost & Goal Flag
  ctx.save();
  ctx.fillStyle="#78350f";ctx.fillRect(m.start.x-3,m.start.y-64,6,64);
  ctrDrawWoodPlank(ctx,m.start.x-36,m.start.y-88,72,26,false);
  ctx.fillStyle="#fef3c7";ctx.font="950 12px system-ui,sans-serif";ctx.textAlign="center";ctx.fillText("START",m.start.x,m.start.y-71);
  const gx=m.goal.x,gy=m.goal.y;
  ctx.strokeStyle="#f8fafc";ctx.lineWidth=6;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(gx,gy+40);ctx.lineTo(gx,gy-60);ctx.stroke();
  const flap=Math.sin(st.t*7)*6;
  ctx.fillStyle="#ef4444";ctx.strokeStyle="#7f1d1d";ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(gx+3,gy-58);ctx.quadraticCurveTo(gx+32,gy-58+flap,gx+58,gy-42+flap*0.5);ctx.lineTo(gx+3,gy-26);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle="#fde047";ctx.strokeStyle="#854d0e";ctx.lineWidth=2;ctx.beginPath();ctx.arc(gx,gy-62,8,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.restore();

  // Placed Contraptions (with Golden MVP Trap Crown on the deadliest contraption!)
  const mvpT=ctrFindMvpTrap(st);
  st.placed.forEach(p=>{
    if(p.broken)return;
    if((p.type==="coin"||p.type==="jetpack"||p.type==="slowatch")&&st.coinsCollected&&st.coinsCollected[p.id])return;
    const pos=ctrResolvedItemPos(st,p);
    ctrDrawPlacedItem(ctx,{...p,x:pos.x,y:pos.y},st.t,1,st);
    if(mvpT&&mvpT.id===p.id&&(st.phase==="place"||st.phase==="creative_build")){
      ctx.save();
      ctx.font="15px sans-serif";ctx.textAlign="center";
      ctx.fillText("👑",pos.x+p.w*0.42,pos.y-p.h*0.5-4);
      ctx.restore();
    }
  });

  // Multi-Projectiles (Arrows, Fireballs, Hockey Pucks, Tennis Balls, Paper Airplanes) & Bees!
  st.arrows.forEach(ar=>{
    ctx.save();ctx.translate(ar.x,ar.y);ctx.rotate(Math.atan2(ar.vy,ar.vx));
    if(ar.kind==="fireball"){
      ctx.fillStyle="#f97316";ctx.strokeStyle="#7c2d12";ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(0,0,12,0,Math.PI*2);ctx.fill();ctx.stroke();
      ctx.fillStyle="#fef08a";ctx.beginPath();ctx.arc(3,0,6,0,Math.PI*2);ctx.fill();
    }else if(ar.kind==="puck"){
      ctx.fillStyle="#09090b";ctx.strokeStyle="#94a3b8";ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(-10,-6,20,12,4);ctx.fill();ctx.stroke();
    }else if(ar.kind==="tennis"){
      ctx.fillStyle="#a3e635";ctx.strokeStyle="#365314";ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,9,0,Math.PI*2);ctx.fill();ctx.stroke();
      ctx.strokeStyle="#fff";ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(-4,0,6,-0.7,0.7);ctx.stroke();
    }else if(ar.kind==="plane"){
      ctx.fillStyle="#f8fafc";ctx.strokeStyle="#334155";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-14,-8);ctx.lineTo(16,0);ctx.lineTo(-14,8);ctx.lineTo(-8,0);ctx.closePath();ctx.fill();ctx.stroke();
    }else{
      ctx.strokeStyle="#78350f";ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-16,0);ctx.lineTo(14,0);ctx.stroke();
      ctx.fillStyle="#ef4444";ctx.beginPath();ctx.moveTo(-16,0);ctx.lineTo(-22,-6);ctx.lineTo(-10,-3);ctx.lineTo(-22,6);ctx.closePath();ctx.fill();
      ctx.fillStyle="#e2e8f0";ctx.strokeStyle="#1e293b";ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(12,-5);ctx.lineTo(22,0);ctx.lineTo(12,5);ctx.closePath();ctx.fill();ctx.stroke();
    }
    ctx.restore();
  });
  (st.bees||[]).forEach(bee=>{
    ctx.save();ctx.translate(bee.x,bee.y);
    ctx.fillStyle="rgba(255,255,255,.85)";ctx.beginPath();ctx.ellipse(0,-8+Math.sin(st.t*45)*2,7,4,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#facc15";ctx.strokeStyle="#1c1917";ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,9,6.5,0,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle="#1c1917";ctx.fillRect(-3,-6,3,12);ctx.fillRect(2,-6,3,12);
    ctx.restore();
  });

  // Foreground Stage Hazards (Crashing Wave, Rising Magma, Blizzard Wind Streaks)
  if(m.hazard==="wave"){
    const wb=ctrWaveBox(st);
    if(wb){
      ctx.save();
      const wg=ctx.createLinearGradient(wb.x,wb.y,wb.x+wb.w,wb.y+wb.h);
      wg.addColorStop(0,"#0284c7");wg.addColorStop(0.55,"#0ea5e9");wg.addColorStop(1,"#0369a1");
      ctx.fillStyle=wg;ctx.strokeStyle="#f0f9ff";ctx.lineWidth=5;
      ctx.beginPath();ctx.moveTo(wb.x,wb.y+wb.h);ctx.quadraticCurveTo(wb.x+42,wb.y-36,wb.x+wb.w*0.86,wb.y+22);ctx.quadraticCurveTo(wb.x+wb.w*0.52,wb.y+54,wb.x+wb.w,wb.y+wb.h);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.fillStyle="rgba(255,255,255,.88)";
      for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(wb.x+wb.w*0.52+i*18,wb.y+12+i*8,10-(i%2)*3,0,Math.PI*2);ctx.fill();}
      ctx.restore();
    }
  }else if(m.hazard==="lava"){
    const ly=ctrLavaY(st);
    const lg=ctx.createLinearGradient(0,ly,0,CTR_H+40);
    lg.addColorStop(0,"#fde047");lg.addColorStop(0.15,"#f97316");lg.addColorStop(1,"#991b1b");
    ctx.fillStyle=lg;ctx.fillRect(-160,ly,CTR_W+320,CTR_H-ly+80);
    ctx.fillStyle="#fef08a";
    for(let i=0;i<8;i++){const bx=90+i*150,by=ly+8+Math.sin(st.t*4+i)*5;ctx.beginPath();ctx.arc(bx,by,8+(i%3)*3,0,Math.PI*2);ctx.fill();}
  }else if(m.hazard==="blizzard"){
    const bf=ctrBlizzardForce(st);
    if(bf){
      ctx.strokeStyle="rgba(255,255,255,.72)";ctx.lineWidth=3;
      const dir=Math.sign(bf);
      for(let i=0;i<14;i++){
        const sx=((st.t*750*dir+i*137)%CTR_W+CTR_W)%CTR_W,sy=40+i*46;
        ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx+dir*54,sy+8);ctx.stroke();
      }
    }
  }

  // Mascot Runners, Tumbling Ragdolls & Floating Post-Death Ghosts!
  if(st.phase==="run"||st.phase==="grade"||st.phase==="match_end"){
    st.order.forEach(id=>{
      const r=st.runners[id];if(!r)return;
      if(r.alive||(r.ragdollT||0)>0||r.finished)ctrDrawMascot(ctx,r,st.t);
      else if(r.ghost)ctrDrawGhost(ctx,r,st.t);
    });
  }

  // OPEN CARDBOARD PARTY BOX (Authentic UCH Kraft Box + Non-Overlapping Cursors!)
  if(st.phase==="box"){
    ctx.save();
    ctx.fillStyle="rgba(15,23,42,.48)";ctx.fillRect(0,0,CTR_W,CTR_H);
    ctx.fillStyle="#c9a87c";ctx.strokeStyle="#6b4b2a";ctx.lineWidth=3.5;
    ctx.beginPath();ctx.moveTo(235,112);ctx.lineTo(192,76);ctx.lineTo(590,76);ctx.lineTo(598,112);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(965,112);ctx.lineTo(1008,76);ctx.lineTo(610,76);ctx.lineTo(602,112);ctx.closePath();ctx.fill();ctx.stroke();
    const cg=ctx.createLinearGradient(235,112,235,546);
    cg.addColorStop(0,"#dfc298");cg.addColorStop(1,"#b99262");
    ctx.fillStyle=cg;ctx.strokeStyle="#5c3d1e";ctx.lineWidth=4.5;
    ctx.beginPath();ctx.roundRect(235,112,730,434,14);ctx.fill();ctx.stroke();
    ctx.fillStyle="rgba(92,61,30,.16)";ctx.fillRect(256,176,688,350);

    ctx.font="1000 32px system-ui,sans-serif";ctx.textAlign="center";
    ctx.lineWidth=5;ctx.strokeStyle="#3b2310";
    const hdr="PARTY BOX  ·  "+Math.max(0,Math.ceil(st.phaseTimer))+"s";
    ctx.strokeText(hdr,CTR_W*0.5,156);
    ctx.fillStyle="#fef08a";ctx.fillText(hdr,CTR_W*0.5,156);

    const cardW=st.box.length>6?142:156;
    st.box.forEach(b=>{
      const def=CTR_ITEMS[b.type]||CTR_ITEMS.wood;
      ctx.save();
      ctx.fillStyle=b.takenBy?"rgba(92,61,30,.22)":"rgba(254,249,235,.94)";
      ctx.strokeStyle=b.takenBy?"rgba(92,61,30,.32)":"#5c3d1e";ctx.lineWidth=3;
      ctx.beginPath();ctx.roundRect(b.x-cardW*0.5,b.y-50,cardW,102,14);ctx.fill();ctx.stroke();
      if(!b.takenBy){
        ctx.save();
        ctx.beginPath();ctx.roundRect(b.x-cardW*0.5+4,b.y-46,cardW-8,68,10);ctx.clip();
        ctx.translate(b.x,b.y-12);ctx.scale(0.45,0.45);
        ctrDrawPlacedItem(ctx,{type:b.type,x:0,y:0,baseX:0,baseY:0,w:def.w,h:def.h,rot:0,flip:1,variant:"B",isIcon:true},st.t,1,null);
        ctx.restore();
        ctx.fillStyle="#292524";ctx.font="950 12.5px system-ui,sans-serif";ctx.textAlign="center";
        ctx.fillText(ctrItemName(b.type),b.x,b.y+38);
      }else{
        const taker=st.runners[b.takenBy];
        const tmas=ctrMascot(taker?.mascot);
        ctx.fillStyle="#57534e";ctx.font="900 12px system-ui,sans-serif";ctx.textAlign="center";
        ctx.fillText(tmas.ico+" "+(taker?.name?.slice(0,9)||"Taken"),b.x,b.y+5);
      }
      ctx.restore();
    });

    st.order.forEach(id=>{
      const r=st.runners[id];if(!r||r.pickedItem)return;
      const mas=ctrMascot(r.mascot);
      ctx.save();ctx.translate(r.cx,r.cy);
      ctx.fillStyle=mas.col;ctx.strokeStyle="#fff";ctx.lineWidth=2.5;
      ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(14,8);ctx.lineTo(6,16);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.beginPath();ctx.roundRect(10,12,68,22,11);ctx.fill();ctx.stroke();
      ctx.fillStyle="#fff";ctx.font="950 10.5px system-ui,sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.fillText(mas.ico+" "+r.name.slice(0,6),44,23);
      ctx.restore();
    });
    ctx.restore();
  }

  // PLACE / CREATIVE BUILD Ghost Previews
  if(st.phase==="place"||st.phase==="creative_build"){
    st.order.forEach(id=>{
      const r=st.runners[id];if(!r||(r.placed&&st.mode!=="creative")||!r.pickedItem||r.ai&&st.mode==="creative")return;
      const mas=ctrMascot(r.mascot);
      const sn=ctrSnapSurfacePos(st,r.pickedItem,r.cx,r.cy,r.rot);
      const dims=ctrItemDims(r.pickedItem,sn.rot);
      const ok=ctrCanPlaceAt(st,r.pickedItem,sn.x,sn.y,sn.rot);
      ctrDrawPlacedItem(ctx,{type:r.pickedItem,x:sn.x,y:sn.y,baseX:sn.x,baseY:sn.y,w:dims.w,h:dims.h,rot:sn.rot,flip:r.flip,variant:"B"},st.t,0.78,null);
      ctx.save();
      ctx.strokeStyle=sn.snapped?"#38bdf8":(ok?"#4ade80":"#ef4444");ctx.lineWidth=3;ctx.setLineDash([6,5]);
      ctx.strokeRect(sn.x-dims.w*0.5-4,sn.y-dims.h*0.5-4,dims.w+8,dims.h+8);ctx.setLineDash([]);
      ctx.fillStyle=mas.col;ctx.strokeStyle="#fff";ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(sn.x,sn.y-dims.h*0.5-20,16,0,Math.PI*2);ctx.fill();ctx.stroke();
      ctx.font="15px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(mas.ico,sn.x,sn.y-dims.h*0.5-19);
      ctx.restore();
    });
  }

  (st.rings||[]).forEach(rg=>{ctx.save();ctx.globalAlpha=Math.max(0,rg.life/rg.maxL);ctx.strokeStyle=rg.col;ctx.lineWidth=4;ctx.beginPath();ctx.arc(rg.x,rg.y,rg.r,0,Math.PI*2);ctx.stroke();ctx.restore();});
  st.parts.forEach(p=>{ctx.save();ctx.globalAlpha=Math.min(1,p.life*2);ctx.fillStyle=p.col;ctx.beginPath();ctx.arc(p.x,p.y,p.sz,0,Math.PI*2);ctx.fill();ctx.restore();});
  if((st.slowT||0)>0){ctx.save();ctx.fillStyle="rgba(56,189,248,.16)";ctx.fillRect(-160,-60,CTR_W+320,CTR_H+120);ctx.restore();}
  (st.floats||[]).forEach(fl=>{ctx.save();ctx.globalAlpha=Math.min(1,(fl.life/fl.maxL)*1.6);ctx.font="1000 20px system-ui,sans-serif";ctx.textAlign="center";ctx.lineWidth=5;ctx.strokeStyle="rgba(15,23,42,.92)";ctx.strokeText(fl.txt,fl.x,fl.y);ctx.fillStyle=fl.col;ctx.fillText(fl.txt,fl.x,fl.y);ctx.restore();});
  ctx.restore();
}

// ------------------------------------------------------------------
// 60fps Master Loop + Firebase Sync
// ------------------------------------------------------------------
function ctrLoop(ts){
  if(ctrScreen!=="off-play"&&ctrScreen!=="on-play"){ctrRaf=0;return false;}
  try{
    if(!ctrLastTs)ctrLastTs=ts;
    const rawDt=Math.min(0.05,Math.max(0.001,(ts-ctrLastTs)/1000));
    ctrLastTs=ts;

    if(!ctrState&&ctrRoom&&!ctrIsMeTv()&&ctrScreen==="on-play"){
      const inp=ctrBuildLocalInput();
      const key=inp.mx+","+inp.my+","+(inp.a?1:0)+(inp.b?1:0)+(inp.c?1:0)+(inp.d?1:0);
      if(key!==ctrLastSentIn||ctrPendingTap||ts-ctrLastSnapPush>240){
        ctrLastSentIn=key;ctrLastSnapPush=ts;
        const pay={mx:inp.mx,my:inp.my,a:inp.a,b:inp.b,c:inp.c,d:inp.d,ts:Date.now()};
        if(ctrPendingTap){pay.tap=ctrPendingTap;ctrPendingTap=null;}
        set(ctrR("cgDrag/ctrIn/"+H.uid),pay).catch(()=>{});
      }
    }

    if(ctrState){
      const prevPhase=ctrState.phase;
      if(ctrIsAuthority()){
        ctrAcc+=rawDt;
        const FIXED=1/60;
        let steps=0;
        while(ctrAcc>=FIXED&&steps<4){ctrStepSimulation(ctrState,FIXED);ctrAcc-=FIXED;steps++;}
        if(steps>=4)ctrAcc=0;
        if(ctrState.phase!==prevPhase)ctrUpdatePlayUi(true);
        if(ctrRoom&&(ctrState.phase!==prevPhase||ts-ctrLastSnapPush>62)){
          ctrLastSnapPush=ts;ctrPushSnapshot(ctrState);
        }
      }else if(ctrRoom&&!ctrIsMeTv()){
        const inp=ctrBuildLocalInput();
        const myPick=ctrState?.runners?.[H.uid]?.pickedItem||"";
        const key=inp.mx+","+inp.my+","+(inp.a?1:0)+(inp.b?1:0)+(inp.c?1:0)+(inp.d?1:0)+","+myPick;
        if(key!==ctrLastSentIn||ctrPendingTap||ts-ctrLastSnapPush>220){
          ctrLastSentIn=key;ctrLastSnapPush=ts;
          const pay={mx:inp.mx,my:inp.my,a:inp.a,b:inp.b,c:inp.c,d:inp.d,pick:myPick,ts:Date.now()};
          if(ctrPendingTap){pay.tap=ctrPendingTap;ctrPendingTap=null;}
          set(ctrR("cgDrag/ctrIn/"+H.uid),pay).catch(()=>{});
        }
        ctrState.t=(ctrState.t||0)+rawDt;
      }

      // Lightweight in-place text updates (NEVER rebuilds DOM or interrupts touches!)
      const hudT=document.getElementById("ctr-hud-phase");
      if(hudT){
        const p=ctrState.phase;
        if(p==="treehouse")hudT.textContent="🌳 TREEHOUSE HUB";
        else if(ctrState.mode==="creative")hudT.textContent=(p==="creative_build"?"🛠️ SANDBOX BUILD":"🏁 SANDBOX RUN");
        else hudT.textContent=(p==="box"?"📦 PARTY BOX":(p==="place"?"🔨 PLACE":(p==="run"?"🏁 RUN!":(p==="grade"?"📊 GRADING":"👑 WINNER"))))
          +(p==="box"||p==="place"||p==="run"?(" · "+Math.max(0,Math.ceil(ctrState.phaseTimer))+"s"):"");
      }
      const gcd=document.getElementById("ctr-grade-cd");
      if(gcd&&ctrState.phase==="grade"){
        gcd.textContent="Round "+ctrState.round+" · Next Party Box in "+Math.max(1,Math.ceil(ctrState.phaseTimer))+"s";
      }
      const skipBtn=document.getElementById("ctr-skip-bots");
      if(skipBtn){
        const anyHumanAlive=ctrState.phase==="run"&&ctrState.mode!=="creative"&&ctrState.order.some(id=>{const r=ctrState.runners[id];return r&&!r.ai&&r.alive&&!r.finished;});
        const anyAiAlive=ctrState.phase==="run"&&ctrState.order.some(id=>{const r=ctrState.runners[id];return r&&r.ai&&r.alive&&!r.finished;});
        skipBtn.style.display=(!anyHumanAlive&&anyAiAlive)?"inline-flex":"none";
      }
      const thPr=document.getElementById("ctr-th-prompt");
      if(thPr&&ctrState.phase==="treehouse"){
        const myId=(ctrScreen==="off-play")?"me":H.uid,ns=ctrState.runners?.[myId]?.nearStation||"";
        const stn=CTR_TH_STATIONS.find(x=>x.id===ns);
        thPr.textContent=stn?(stn.lbl+" — "+stn.hint):"🌳 Jump around! Visit 👗 Wardrobe, 🖼️ Stage Paintings, or 🏁 Launch Arch!";
      }

      if(ctrState.phase==="run")CTR_AUDIO.setMood("run");
      else if(ctrState.phase==="box"||ctrState.phase==="place"||ctrState.phase==="creative_build"||ctrState.phase==="treehouse")CTR_AUDIO.setMood("build");
      else CTR_AUDIO.setMood("");

      if(!ctrIsPhoneCtrlOnly())ctrDrawArenaCanvas(ctrState);
    }
  }catch(err){
    console.warn("ctrLoop recovery:",err);
  }
  if(ctrScreen!=="off-play"&&ctrScreen!=="on-play"){
    ctrRaf=0;return false;
  }
}

function ctrPushSnapshot(st){
  if(!ctrRoom)return;
  const slimRunners={};
  st.order.forEach(id=>{
    const r=st.runners[id];if(!r)return;
    slimRunners[id]={
      id:r.id,name:r.name,ai:r.ai,mascot:r.mascot,hat:r.hat||"none",
      x:Math.round(r.x),y:Math.round(r.y),vx:Math.round(r.vx),vy:Math.round(r.vy),
      w:r.w,h:r.h,facing:r.facing,lean:+(r.lean||0).toFixed(2),onGround:r.onGround,crouching:Boolean(r.crouching),alive:r.alive,finished:r.finished,
      postTimer:+r.postTimer.toFixed(2),coinGot:r.coinGot,jetFuel:+(r.jetFuel||0).toFixed(1),danceT:+r.danceT.toFixed(2),
      squash:+r.squash.toFixed(2),deadSpin:r.deadSpin,ragdollT:+(r.ragdollT||0).toFixed(2),ghost:Boolean(r.ghost),booT:+(r.booT||0).toFixed(2),
      cx:Math.round(r.cx),cy:Math.round(r.cy),pickedItem:r.pickedItem||"",rot:r.rot||0,flip:r.flip||1,placed:r.placed,nearStation:r.nearStation||""
    };
  });
  const slimPlaced=st.placed.map(p=>({
    id:p.id,type:p.type,x:Math.round(p.x),y:Math.round(p.y),
    baseX:Math.round(p.baseX??p.x),baseY:Math.round(p.baseY??p.y),
    w:p.w,h:p.h,rot:p.rot||0,flip:p.flip||1,owner:p.owner||"",
    phase:+(p.phase||0).toFixed(2),variant:p.variant||"",pairId:p.pairId||"",
    attachTo:p.attachTo||"",orbitR:Math.round(p.orbitR||0),orbitA0:+(p.orbitA0||0).toFixed(2),punchT:+(p.punchT||0).toFixed(2),
    shakeT:+(p.shakeT||0).toFixed(2),goneT:+(p.goneT||0).toFixed(2),flipOpenT:+(p.flipOpenT||0).toFixed(2),tsState:p.tsState||"idle",fbY:Math.round(p.fbY??p.y),broken:Boolean(p.broken),kills:p.kills||0
  }));
  const snapObj={
    mode:st.mode||"party",mapId:st.mapId,deckId:st.deckId||"full",rules:st.rules||{},
    targetPts:st.targetPts,round:st.round,phase:st.phase,
    phaseTimer:+st.phaseTimer.toFixed(1),t:+st.t.toFixed(2),order:st.order,
    runners:slimRunners,scores:st.scores,placed:slimPlaced,box:st.box,
    arrows:st.arrows.map(a=>({kind:a.kind||"arrow",x:Math.round(a.x),y:Math.round(a.y),vx:Math.round(a.vx),vy:Math.round(a.vy)})),
    bees:(st.bees||[]).map(b=>({x:Math.round(b.x),y:Math.round(b.y)})),slowT:+(st.slowT||0).toFixed(2),
    coinsCollected:st.coinsCollected,gradeData:st.gradeData||null,winnerId:st.winnerId||"",banner:st.banner||""
  };
  // Write to cgDrag/ctrSnap (100% writable by BOTH Host and assigned non-host TV under existing CHIFCHAF Firebase rules!)
  set(ctrR("cgDrag/ctrSnap"),snapObj).catch(e=>{
    if(chifIsPermErr(e)&&ctrHost)update(ctrR("bgState"),{snap:snapObj}).catch(()=>{});
  });
}

// ------------------------------------------------------------------
// Bulletproof Delegated Multi-Touch Controller (Zero Unbind, Zero Stuck Buttons!)
// ------------------------------------------------------------------
let ctrDelegatedBound=false;
let ctrJoyPid=null;
const ctrPadPids=new Map(); // pointerId -> {k, el}

function ctrResetTouchState(){
  ctrJoyPid=null;
  ctrLocalIn.mx=0;ctrLocalIn.my=0;
  const joy=document.getElementById("ctr-joy"),knob=document.getElementById("ctr-joy-knob");
  if(joy)joy.classList.remove("sprinting");
  if(knob)knob.style.transform="translate(0px,0px)";
  ctrPadPids.forEach(v=>{if(v.el)v.el.classList.remove("down");});
  ctrPadPids.clear();
  ctrLocalIn.a=false;ctrLocalIn.b=false;ctrLocalIn.c=false;ctrLocalIn.d=false;
}

function ctrUpdateJoyFromPoint(clientX,clientY){
  const joy=document.getElementById("ctr-joy");
  const knob=document.getElementById("ctr-joy-knob");
  if(!joy)return;
  const rect=joy.getBoundingClientRect(),cx=rect.left+rect.width*0.5,cy=rect.top+rect.height*0.5,maxR=Math.min(rect.width,rect.height)*0.39;
  let dx=clientX-cx,dy=clientY-cy;
  const appEl=document.getElementById("app");
  const isCssRot=Boolean(appEl&&document.body.classList.contains("gm-land")&&window.innerHeight>window.innerWidth&&getComputedStyle(appEl).transform!=="none");
  if(isCssRot){const nx=dy,ny=-dx;dx=nx;dy=ny;}
  const dist=Math.hypot(dx,dy),dead=maxR*0.16;
  const cDist=Math.min(dist,maxR);
  const kx=dist>0?(dx/dist)*cDist:0,ky=dist>0?(dy/dist)*cDist:0;
  if(knob)knob.style.transform="translate("+kx.toFixed(1)+"px,"+ky.toFixed(1)+"px)";
  if(dist<=dead){
    ctrLocalIn.mx=0;ctrLocalIn.my=0;
    joy.classList.remove("sprinting");
  }else{
    const mag=Math.min(1,(dist-dead)/(maxR-dead));
    const ux=dx/dist,uy=dy/dist;
    ctrLocalIn.mx=ux*mag;
    ctrLocalIn.my=uy*mag;
    joy.classList.toggle("sprinting",Math.abs(ctrLocalIn.mx)>0.68);
  }
}

function ctrInitDelegatedControls(){
  if(ctrDelegatedBound)return;
  ctrDelegatedBound=true;

  document.addEventListener("pointerdown",e=>{
    if(ctrScreen!=="off-play"&&ctrScreen!=="on-play")return;
    const joy=e.target.closest("#ctr-joy");
    if(joy){
      e.preventDefault();
      try{joy.setPointerCapture(e.pointerId);}catch(_){}
      ctrJoyPid=e.pointerId;
      ctrUpdateJoyFromPoint(e.clientX,e.clientY);
      return;
    }
    const pbtn=e.target.closest("[data-ctr-pad]");
    if(pbtn){
      e.preventDefault();
      try{pbtn.setPointerCapture(e.pointerId);}catch(_){}
      const k=pbtn.dataset.ctrPad;
      pbtn.classList.add("down");
      ctrPadPids.set(e.pointerId,{k,el:pbtn});
      if(!ctrLocalIn[k])ctrLocalIn[k+"Edge"]=true;
      ctrLocalIn[k]=true;
      try{if(ctrCtrlCfg.haptics&&navigator.vibrate)navigator.vibrate(12);}catch(_){}
      return;
    }
    // Direct tap on canvas during Treehouse / Party Box / Place / Creative Build (works for BOTH Authority & Clients!)
    if(e.target&&e.target.id==="ctr-canvas"&&ctrState&&!ctrIsMeTv()){
      const p=ctrState.phase;
      if(p!=="box"&&p!=="place"&&p!=="creative_build"&&p!=="treehouse")return;
      const cv=e.target,rect=cv.getBoundingClientRect();
      const sc=Math.min(rect.width/CTR_W,rect.height/CTR_H);
      const ox=(rect.width-CTR_W*sc)*0.5,oy=(rect.height-CTR_H*sc)*0.5;
      const lx=(e.clientX-rect.left-ox)/sc,ly=(e.clientY-rect.top-oy)/sc;
      if(ctrIsAuthority()){
        const myId=(ctrScreen==="off-play")?"me":H.uid,r=ctrState.runners[myId];if(!r)return;
        if(p==="treehouse"){
          const hitS=CTR_TH_STATIONS.find(s=>Math.abs(s.x-lx)<s.w*0.65&&Math.abs(s.y-ly)<s.h*0.7);
          if(hitS){r.thCd=0;ctrTriggerTreehouseStation(ctrState,r,hitS,false);}
        }else if(p==="box"&&!r.pickedItem){
          const hit=ctrState.box.find(b=>!b.takenBy&&Math.abs(b.x-lx)<78&&Math.abs(b.y-ly)<52);
          if(hit){hit.takenBy=myId;r.pickedItem=hit.type;CTR_AUDIO.play("grab");ctrSpawnParts(ctrState,hit.x,hit.y,ctrMascot(r.mascot).col,10);ctrUpdatePlayUi(false);}
        }else if((p==="place"&&!r.placed&&r.pickedItem)||(p==="creative_build"&&r.pickedItem)){
          r.cx=Math.round(ctrClamp(lx,60,CTR_W-60)/25)*25;
          r.cy=Math.round(ctrClamp(ly,70,CTR_H-60)/25)*25;
          ctrCommitPlacement(ctrState,r);
        }
      }else if(ctrRoom){
        ctrPendingTap={x:Math.round(lx),y:Math.round(ly),phase:p,seq:Date.now()};
      }
    }
  },{passive:false});

  document.addEventListener("pointermove",e=>{
    if(ctrJoyPid!==null&&e.pointerId===ctrJoyPid){
      e.preventDefault();
      ctrUpdateJoyFromPoint(e.clientX,e.clientY);
    }
  },{passive:false});

  const endPtr=e=>{
    if(ctrJoyPid!==null&&e.pointerId===ctrJoyPid){
      ctrJoyPid=null;ctrLocalIn.mx=0;ctrLocalIn.my=0;
      const joy=document.getElementById("ctr-joy"),knob=document.getElementById("ctr-joy-knob");
      if(joy)joy.classList.remove("sprinting");
      if(knob)knob.style.transform="translate(0px,0px)";
    }
    const rec=ctrPadPids.get(e.pointerId);
    if(rec){
      ctrPadPids.delete(e.pointerId);
      if(rec.el)rec.el.classList.remove("down");
      let stillDown=false;
      ctrPadPids.forEach(v=>{if(v.k===rec.k)stillDown=true;});
      ctrLocalIn[rec.k]=stillDown;
    }
  };
  document.addEventListener("pointerup",endPtr);
  document.addEventListener("pointercancel",endPtr);
  window.addEventListener("blur",ctrResetTouchState);
}

function ctrBindControls(){
  ctrInitDelegatedControls();
  if(!CHIF.fx.hasLoop("ctr")){ctrLastTs=0;ctrRaf=1;CHIF.fx.loop("ctr",ctrLoop);}
}

function ctrStartOffline(){
  ctrStopLoop();
  const meName=(typeof H.savedProfile!=="undefined"&&H.savedProfile?.name)?H.savedProfile.name:"You";
  const aiNames=["Milo","Nova","Kira"];
  const others=ctrMascots().map(x=>x.id).filter(id=>id!==ctrSetup.myMascot);
  const hats=CTR_HATS.map(h=>h.id);
  const pls=[{id:"me",name:meName,mascot:ctrSetup.myMascot,hat:ctrSetup.myHat,ai:false}];
  if(ctrSetup.mode!=="creative"){
    const cnt=Math.max(1,Math.min(3,+ctrSetup.aiCount||3));
    for(let i=0;i<cnt;i++)pls.push({id:"ai"+i,name:aiNames[i],mascot:others[i%others.length],hat:hats[(i+1)%hats.length],ai:true});
  }
  ctrState=ctrCreateMatch(pls,{
    mode:ctrSetup.mode,mapId:ctrSetup.mapId,deckId:ctrSetup.deckId,targetPts:ctrSetup.targetPts,
    gravMul:ctrSetup.gravMul,spdMul:ctrSetup.spdMul,trapPts:ctrSetup.trapPts,boxExtra:ctrSetup.boxExtra,pvpBump:ctrSetup.pvpBump
  });
  ctrScreen="off-play";
  ctrRender();
}

async function ctrOnCreate(){
  if(!H.uid)throw Error("Signing in — wait 1 second and tap again.");
  const p=await getProfile();
  let code=CHIF.utils.roomCode();
  while((await get(ref(db,"rooms/"+code+"/meta"))).exists()){
    code=CHIF.utils.roomCode();
  }
  const autoTv=(typeof chifIsTvDevice==="function"&&chifIsTvDevice())?H.uid:"";
  await set(ref(db,"rooms/"+code+"/meta"),{
    gameType:"chiftrapsruns",hostUid:H.uid,mode:ctrSetup.mode||"party",
    mapId:ctrSetup.mapId||"pier",deckId:ctrSetup.deckId||"full",targetPts:ctrSetup.targetPts||5,
    rules:{gravMul:ctrSetup.gravMul||1,spdMul:ctrSetup.spdMul||1,trapPts:ctrSetup.trapPts||0.4,boxExtra:ctrSetup.boxExtra||0,pvpBump:ctrSetup.pvpBump!==false},
    tvUid:autoTv,tvFocus:"tv-only",allowMidJoin:true,
    mascots:{[H.uid]:ctrSetup.myMascot||"fox"},hats:{[H.uid]:ctrSetup.myHat||"none"},createdAt:Date.now()
  });
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  await set(ref(db,"rooms/"+code+"/bgState"),{hostUid:H.uid,game:"chiftrapsruns",phase:"waiting",matchId:Date.now()});
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("chiftrapsruns",code,true,p);
  try{if(typeof chifStatsTrackRoom==="function")chifStatsTrackRoom("chiftrapsruns","create")}catch(_){}
  await ctrOnSync(code,true);
}

async function ctrOnJoin(rawCode){
  const domVal=document.getElementById("ctr-join-code")?.value||"";
  const code=String(rawCode||domVal||ctrJoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  return await chifSmartDirectJoin(code,"chiftrapsruns");
}

async function ctrHostStartMatch(){
  if(!ctrRoom||!(ctrHost||ctrIsMeTv()))return;
  if(!ctrHost){await ctrSendHostCmd("start-match");return;}
  const ids=ctrOnActiveIds().slice(0,8);
  if(ids.length<1){ctrErr="At least 1 runner phone must join to start!";ctrRender();return}
  const masMap=ctrMeta.mascots||{},hatMap=ctrMeta.hats||{},masList=ctrMascots();
  const pls=ids.map((id,i)=>({
    id,name:ctrPlayers[id]?.name||("Runner "+(i+1)),
    mascot:masMap[id]||masList[i%masList.length].id,hat:hatMap[id]||"none",ai:false
  }));
  const isCre=(ctrMeta.mode==="creative");
  if(pls.length===1&&!isCre){
    const other=masList.find(x=>x.id!==pls[0].mascot)||masList[1];
    pls.push({id:"ai0",name:"Bot "+other.name,mascot:other.id,hat:"crown",ai:true});
  }
  const rls=ctrMeta.rules||{};
  const initSt=ctrCreateMatch(pls,{
    mode:isCre?"creative":"party",mapId:ctrMeta.mapId||"pier",deckId:ctrMeta.deckId||"full",targetPts:+ctrMeta.targetPts||5,
    gravMul:+rls.gravMul||1,spdMul:+rls.spdMul||1,trapPts:+rls.trapPts||0.4,boxExtra:+rls.boxExtra||0,pvpBump:rls.pvpBump!==false
  });
  await remove(ctrR("cgDrag/ctrIn")).catch(()=>{});
  await set(ctrR("bgState"),{
    hostUid:ctrMeta.hostUid||H.uid,game:"chiftrapsruns",phase:"playing",matchId:Date.now(),
    players:pls,mode:initSt.mode,mapId:initSt.mapId,deckId:initSt.deckId,targetPts:initSt.targetPts,rules:initSt.rules
  });
  ctrState=initSt;ctrScreen="on-play";
  if(ctrIsAuthority())ctrPushSnapshot(initSt);
  ctrRender();
}

function ctrApplyIncomingSnap(snap){
  if(!snap||typeof snap!=="object")return;
  ctrLastSnapTs=Date.now();
  const hadState=Boolean(ctrState);
  const prevPhase=ctrState?.phase||"";
  const prevPick=ctrState?.runners?.[H.uid]?.pickedItem||"";
  const prevNear=ctrState?.runners?.[H.uid]?.nearStation||"";
  const prevGhost=Boolean(ctrState?.runners?.[H.uid]?.ghost);
  const prevFin=Boolean(ctrState?.runners?.[H.uid]?.finished);
  const prevBoxTaken=(ctrState?.box||[]).filter(b=>b?.takenBy).length;
  snap.order=Array.isArray(snap.order)?snap.order:Object.values(snap.order||{});
  snap.placed=Array.isArray(snap.placed)?snap.placed:Object.values(snap.placed||{});
  snap.box=Array.isArray(snap.box)?snap.box:Object.values(snap.box||{});
  snap.arrows=Array.isArray(snap.arrows)?snap.arrows:Object.values(snap.arrows||{});
  snap.bees=Array.isArray(snap.bees)?snap.bees:Object.values(snap.bees||{});
  snap.parts=ctrState?.parts||[];
  snap.rings=ctrState?.rings||[];
  snap.floats=ctrState?.floats||[];
  ctrState=snap;
  const nr=ctrState?.runners?.[H.uid];
  const newBoxTaken=(snap.box||[]).filter(b=>b?.takenBy).length;
  const needUi=(!hadState||prevPhase!==snap.phase||prevPick!==(nr?.pickedItem||"")||prevNear!==(nr?.nearStation||"")||prevGhost!==Boolean(nr?.ghost)||prevFin!==Boolean(nr?.finished)||prevBoxTaken!==newBoxTaken);
  if(needUi)ctrUpdatePlayUi(false);
}

async function ctrOnSync(code,isHost){
  ctrStopLoop();ctrStopOnline();
  ctrRoom=code;ctrHost=isHost;ctrErr="";ctrPeekPhone=false;ctrScreen="on-lobby";ctrMountedShell="";
  ctrUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="chiftrapsruns"){ctrOpenGame();return}
    const prevTv=String(ctrMeta?.tvUid||""),prevFocus=ctrMeta?.tvFocus||"tv-only";
    ctrMeta=s.val()||{};ctrHost=(ctrMeta.hostUid===H.uid);
    const nextTv=String(ctrMeta?.tvUid||""),nextFocus=ctrMeta?.tvFocus||"tv-only";
    if(ctrScreen==="on-lobby"){queueDraw("ctr",ctrRender);}
    else if(ctrScreen==="on-play"){
      if(prevTv!==nextTv||prevFocus!==nextFocus){ctrMountedShell="";queueDraw("ctr",ctrRender);}
      else ctrUpdatePlayUi(false);
    }
  }));
  ctrUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    ctrPlayers=chifActivePlayersMap(s.val());
    if(ctrScreen==="on-lobby")queueDraw("ctr",ctrRender);
  }));
  // Listen to 100% Firebase-allowed cgDrag/ctrIn for live phone controller inputs!
  ctrUn.push(onValue(ref(db,"rooms/"+code+"/cgDrag/ctrIn"),s=>{
    ctrRemoteInputs=s.val()||{};
  }));
  // Listen to bgAction so an assigned non-host TV can trigger Launch / Treehouse / Rules cleanly via Host!
  ctrUn.push(onValue(ref(db,"rooms/"+code+"/bgAction"),s=>{
    if(!ctrHost||!s.exists())return;
    const act=s.val();
    if(!act||!act.type||!String(act.type).startsWith("ctr_"))return;
    remove(ref(db,"rooms/"+code+"/bgAction")).catch(()=>{});
    if(act.type==="ctr_start-match")ctrHostStartMatch().catch(()=>{});
    else if(act.type==="ctr_treehouse")ctrEnterOnlineTreehouse().catch(()=>{});
    else if(act.type==="ctr_lobby")update(ctrR("bgState"),{phase:"waiting"}).catch(()=>{});
    else if(act.type==="ctr_meta"&&act.payload)update(ctrR("meta"),act.payload).catch(()=>{});
    else if(act.type==="ctr_rules"&&act.payload)update(ctrR("meta/rules"),act.payload).catch(()=>{});
  }));
  ctrUn.push(onValue(ref(db,"rooms/"+code+"/bgState"),s=>{
    if(!s.exists()){ctrScreen="on-lobby";ctrMountedShell="";queueDraw("ctr",ctrRender);return}
    const bg=s.val()||{};
    if(bg.phase==="closed"){clearSession();ctrStopOnline();ctrOpenGame();ctrErr="Host closed the Chif Traps Runs room.";ctrRender();return;}
    if(bg.phase==="waiting"){ctrStopLoop();ctrState=null;ctrScreen="on-lobby";ctrMountedShell="";queueDraw("ctr",ctrRender);return;}
    if(bg.phase==="treehouse"||bg.phase==="playing"){
      const wasLobby=(ctrScreen!=="on-play");
      ctrScreen="on-play";
      const pls=Array.isArray(bg.players)?bg.players:Object.values(bg.players||{});
      const rls=bg.rules||{};
      if(ctrIsAuthority()){
        if(bg.phase==="treehouse"&&(!ctrState||ctrState.phase!=="treehouse")){
          ctrState=ctrMakeTreehouseState(pls,{mode:bg.mode,mapId:bg.mapId,deckId:bg.deckId,targetPts:bg.targetPts,...rls});
          ctrSyncOnlineTreehouseRunners(ctrState);
          ctrPushSnapshot(ctrState);
        }else if(bg.phase==="playing"&&(!ctrState||ctrState.phase==="treehouse")){
          ctrState=ctrCreateMatch(pls,{mode:bg.mode,mapId:bg.mapId,deckId:bg.deckId,targetPts:bg.targetPts,...rls});
          ctrPushSnapshot(ctrState);
        }
      }else{
        if(bg.snap)ctrApplyIncomingSnap(bg.snap);
        else if(!ctrState){
          ctrState=(bg.phase==="treehouse")
            ?ctrMakeTreehouseState(pls,{mode:bg.mode,mapId:bg.mapId,deckId:bg.deckId,targetPts:bg.targetPts,...rls})
            :ctrCreateMatch(pls,{mode:bg.mode,mapId:bg.mapId,deckId:bg.deckId,targetPts:bg.targetPts,...rls});
        }
      }
      if(wasLobby){ctrMountedShell="";queueDraw("ctr",ctrRender);}
      else ctrUpdatePlayUi(false);
    }
  }));
  // Listen to 100% Firebase-allowed cgDrag/ctrSnap for live 60fps arena snapshots!
  ctrUn.push(onValue(ref(db,"rooms/"+code+"/cgDrag/ctrSnap"),s=>{
    if(!s.exists()||ctrIsAuthority())return;
    ctrApplyIncomingSnap(s.val());
  }));
}

async function ctrOnLeave(){
  const wasHost=ctrHost,rCode=ctrRoom;
  clearSession();stopPresence();ctrStopAll();
  if(rCode){
    try{
      if(wasHost)await update(ref(db,"rooms/"+rCode+"/bgState"),{phase:"closed"});
      await remove(ref(db,"rooms/"+rCode+"/players/"+H.uid));
    }catch(_){}
  }
  ctrReturnHub();
}

function ctrCreativeWheelHtml(st){
  if(!st||st.mode!=="creative"||st.phase!=="creative_build"||ctrIsMeTv())return "";
  const myId=(ctrScreen==="off-play")?"me":H.uid;
  const cur=st.runners[myId]?.pickedItem||"wood";
  const list=ctrWheelCat==="all"?CTR_ALL_ITEM_IDS:CTR_ALL_ITEM_IDS.filter(id=>CTR_ITEMS[id]?.cat===ctrWheelCat);
  return '<div class="ctr-wcat-row">'
    +CTR_ITEM_CATS.map(c=>'<button type="button" class="ctr-wcat '+(ctrWheelCat===c.id?'on':'')+'" data-ctr="sb-cat" data-v="'+c.id+'">'+c.lbl+'</button>').join("")
  +'</div>'
  +'<div class="ctr-wheel with-cats">'
    +list.map(id=>{
      const it=CTR_ITEMS[id];
      return '<button type="button" class="ctr-witem '+(cur===id?'on':'')+'" data-ctr="sb-pick" data-v="'+id+'">'+it.ico+' '+bgEsc(ctrItemName(id))+'</button>';
    }).join("")
  +'</div>';
}

function ctrGradeOverlayHtml(st){
  if(!st||(st.phase!=="grade"&&st.phase!=="match_end")||!st.gradeData)return "";
  const g=st.gradeData,tgt=Math.max(1,st.targetPts||5),isEnd=(st.phase==="match_end");
  const canCtl=(ctrScreen==="off-play"||ctrHost||ctrIsMeTv());
  const maxNow=Math.max(0,...g.rows.map(r=>r.next));
  const stampTxt=g.tooEasy?"Too Easy! No Points!":(g.tooHard?"Too Hard! No Winners!":"");
  const ticks=[];for(let i=0;i<=tgt;i++)ticks.push('<div class="ctr-grid-line"><i>'+i+'</i></div>');
  return '<div class="ctr-grade-ov"><div class="ctr-grade-box parchment">'
    +'<div class="ctr-grade-head"><h2>'+bgEsc(g.headline)+'</h2>'
      +'<p id="ctr-grade-cd">'+(isEnd?'Final Standings · Target '+tgt+' pts':('Round '+g.round+' · Next Party Box in '+Math.max(1,Math.ceil(st.phaseTimer))+'s'))+'</p></div>'
    +(g.mvpTrap?'<div class="ctr-mvp-card">👑 MVP TRAP: '+g.mvpTrap.ico+' <span>'+bgEsc(g.mvpTrap.owner)+'’s '+bgEsc(g.mvpTrap.name)+' — '+g.mvpTrap.kills+' KO'+(g.mvpTrap.kills>1?'s':'')+'!</span></div>':'')
    +'<div class="ctr-parch-grid">'
      +'<div class="ctr-grid-lines">'+ticks.join("")+'</div>'
      +(stampTxt?'<div class="ctr-stamp">'+stampTxt+'</div>':'')
      +g.rows.map(row=>{
        const m=ctrMascot(row.mascot),basePct=Math.min(100,(row.prev/tgt)*100);
        const isUnderdog=(!isEnd&&maxNow-row.next>=2.0);
        let remPct=Math.max(0,100-basePct);
        const segs=row.awards.map(aw=>{const w=Math.min(remPct,(aw.v/tgt)*100);remPct-=w;return '<div class="ctr-pseg '+aw.k+'" style="width:'+w.toFixed(1)+'%"></div>';}).join("");
        const tagCol={goal:"#16a34a",first:"#ca8a04",solo:"#9333ea",trap:"#dc2626",coin:"#d97706",post:"#0891b2",come:"#2563eb"};
        return '<div class="ctr-prow">'
            +'<div class="ctr-pname"><span class="ico">'+m.ico+'</span><div><b>'+bgEsc(row.name)+'</b>'+(isUnderdog?'<small>Underdog</small>':'')+'</div></div>'
            +'<div class="ctr-ptrack"><div class="ctr-pseg base" style="width:'+basePct.toFixed(1)+'%"></div>'+segs+'</div>'
            +'<span class="ctr-ppts">'+row.next.toFixed(1)+'</span>'
          +'</div>'
          +(row.awards.length?'<div class="ctr-ptags">'+row.awards.map(a=>'<span class="ctr-award" style="background:'+(tagCol[a.k]||"#475569")+'">'+a.lbl+'</span>').join("")+'</div>':'');
      }).join("")
    +'</div>'
    +(isEnd
      ?('<div style="display:grid;gap:8px;margin-top:10px">'
          +(canCtl?'<button type="button" class="ctr-btn" data-ctr="rematch">🔄 Play New Match!</button>':'<p style="text-align:center;color:#57534e;margin:4px 0">Waiting for host to start rematch…</p>')
          +(canCtl?'<button type="button" class="ctr-btn blue" data-ctr="th-return">🌳 Back to Treehouse</button>':'')
          +'<button type="button" class="ctr-btn slate" data-ctr="'+(ctrRoom?'on-leave':'off-setup')+'">'+(ctrRoom?'🚪 Leave Room':'⚙️ Classic Setup Menu')+'</button>'
        +'</div>')
      :(canCtl?'<div class="ctr-grade-foot"><small style="color:#57534e;font-weight:800">Auto-advancing…</small><button type="button" class="ctr-btn gold" style="padding:8px 16px;font-size:14px" data-ctr="grade-next">Next Round ▶</button></div>':''))
  +'</div></div>';
}

function ctrPadLabels(phase){
  const isBuild=(phase==="box"||phase==="place"||phase==="creative_build");
  return {
    a:phase==="box"?"Grab":(isBuild?"Place":"Jump"),
    b:isBuild?"Rot":"Run",
    c:phase==="treehouse"?"Use":(isBuild?"Flip":"Dance"),
    d:phase==="treehouse"?"Hat":(phase==="creative_build"?"Next":(isBuild?"Skip":"Pop"))
  };
}

function ctrTouchControlsHtml(phase){
  const lb=ctrPadLabels(phase);
  return '<div id="ctr-touch-layer" class="ctr-touch-layer ctr-pad-'+ctrCtrlCfg.scale+'">'
    +'<div id="ctr-joy" class="ctr-joy-zone"><div id="ctr-joy-knob" class="ctr-joy-knob"></div></div>'
    +'<div class="ctr-diamond">'
      +'<button type="button" class="ctr-pad-btn btn-d" data-ctr-pad="d"><span class="p-row"><span class="p-ico">✨</span>D</span><small id="ctr-lbl-d">'+lb.d+'</small></button>'
      +'<button type="button" class="ctr-pad-btn btn-c" data-ctr-pad="c"><span class="p-row"><span class="p-ico">♪</span>C</span><small id="ctr-lbl-c">'+lb.c+'</small></button>'
      +'<button type="button" class="ctr-pad-btn btn-b" data-ctr-pad="b"><span class="p-row">B<span class="p-ico">⚡</span></span><small id="ctr-lbl-b">'+lb.b+'</small></button>'
      +'<button type="button" class="ctr-pad-btn btn-a" data-ctr-pad="a"><span class="p-row"><span class="p-ico">🪶</span>A</span><small id="ctr-lbl-a">'+lb.a+'</small></button>'
    +'</div>'
  +'</div>';
}

function ctrGamepadDeckInnerHtml(st){
  const myR=st?.runners?.[H.uid];
  const mas=ctrMascot(myR?.mascot||ctrMeta?.mascots?.[H.uid]||ctrSetup.myMascot||"fox");
  const hatObj=CTR_HATS.find(h=>h.id===(myR?.hat||ctrMeta?.hats?.[H.uid]||"none"))||CTR_HATS[0];
  const sc=st?.scores?.[H.uid]||0;
  const p=st?.phase||"treehouse";
  const picked=myR?.pickedItem?CTR_ITEMS[myR.pickedItem]:null;
  const nearS=CTR_TH_STATIONS.find(x=>x.id===(myR?.nearStation||""));
  const synced=(Date.now()-ctrLastSnapTs<4000)||Boolean(st);
  const mapObj=CTR_MAPS[st?.mapId||ctrMeta?.mapId||"pier"]||CTR_MAPS.pier;

  let phaseTitle="📺 TV CONTROLLER",statusMain="Connected to TV",statusSub="Look at the TV Screen to play!";
  if(p==="treehouse"){
    phaseTitle="🌳 TREEHOUSE HUB";
    statusMain=nearS?nearS.lbl:(mapObj.ico+" "+mapObj.name);
    statusSub=nearS?nearS.hint:"Run & test jumps on TV, or swap outfit below!";
  }else if(p==="box"){
    phaseTitle="📦 PARTY BOX · R"+(st?.round||1);
    statusMain=picked?(picked.ico+" "+ctrItemName(picked.id)):"Tap a Trap Below or Grab on TV!";
    statusSub=picked?"Grabbed! Waiting for rivals…":"Tap any item card OR steer on TV + press A";
  }else if(p==="place"){
    phaseTitle="🔨 PLACE TRAP · R"+(st?.round||1);
    statusMain=myR?.placed?"✅ Placed!":(picked?(picked.ico+" "+ctrItemName(picked.id)):"Placing…");
    statusSub=myR?.placed?"Waiting for others…":"Stick: Aim · B: Rot · C: Flip · A: Place";
  }else if(p==="creative_build"){
    phaseTitle="🛠️ SANDBOX BUILD";
    statusMain=picked?(picked.ico+" "+ctrItemName(picked.id)):"Wood Plank";
    statusSub="Pick item below · A: Stamp · B: Rot · C: Flip";
  }else if(p==="run"){
    phaseTitle="🏁 RUN · R"+(st?.round||1);
    if(myR?.finished){statusMain="🏁 FINISHED!";statusSub="Press C to victory dance on TV!";}
    else if(myR?.ghost){statusMain="👻 GHOST MODE";statusSub="Fly with Stick & press C to BOO!";}
    else if(myR&&!myR.alive){statusMain="💥 KNOCKED OUT!";statusSub="Turning into a Ghost…";}
    else{
      statusMain=(myR?.coinGot?"🪙 COIN! ":"")+(myR?.jetFuel>0?"🚀 JETPACK! ":"")+"🏃 RUNNING!";
      statusSub="A: Jump/Wall-Jump · B: Sprint · C: Dance · D: Pop";
    }
  }else if(p==="grade"||p==="match_end"){
    phaseTitle="📊 SCOREBOARD";
    statusMain=p==="match_end"?"👑 MATCH OVER!":"Round "+(st?.round||1)+" Tallied";
    statusSub="Your Score: "+sc.toFixed(1)+" / "+(st?.targetPts||5)+" pts";
  }

  let deckExtra="";
  if(p==="treehouse"){
    deckExtra='<div class="ctr-gp-quick">'
      +'<button type="button" class="ctr-gp-qbtn" data-ctr="gp-next-mas">'+mas.ico+' Mascot</button>'
      +'<button type="button" class="ctr-gp-qbtn" data-ctr="gp-next-hat">'+hatObj.ico+' Hat</button>'
      +(ctrHost?'<button type="button" class="ctr-gp-qbtn go" data-ctr="th-launch">🏁 Launch '+mapObj.ico+' '+mapObj.name+'</button>':'')
    +'</div>';
  }else if(p==="box"&&!picked&&Array.isArray(st?.box)&&st.box.length){
    deckExtra='<div class="ctr-gp-boxgrid">'
      +st.box.map(b=>{
        const def=CTR_ITEMS[b.type]||CTR_ITEMS.wood;
        return '<button type="button" class="ctr-gp-bcard '+(b.takenBy?'taken':'')+'" data-ctr="gp-box-pick" data-v="'+bgEsc(b.uid)+'">'+def.ico+' '+bgEsc(ctrItemName(b.type))+'</button>';
      }).join("")
    +'</div>';
  }else if(p==="creative_build"){
    const cur=myR?.pickedItem||"wood";
    deckExtra='<div class="ctr-gp-wheel">'
      +CTR_ALL_ITEM_IDS.map(id=>'<button type="button" class="ctr-witem '+(cur===id?'on':'')+'" data-ctr="sb-pick" data-v="'+id+'">'+CTR_ITEMS[id].ico+'</button>').join("")
    +'</div>';
  }else if(picked&&(p==="box"||p==="place")){
    deckExtra='<div class="ctr-gp-item-chip">'+picked.ico+' '+bgEsc(ctrItemName(picked.id))+'</div>';
  }else if((p==="grade"||p==="match_end")&&ctrHost){
    deckExtra='<div class="ctr-gp-quick">'
      +(p==="match_end"
        ?'<button type="button" class="ctr-gp-qbtn go" data-ctr="rematch">🔄 Rematch</button><button type="button" class="ctr-gp-qbtn" data-ctr="th-return">🌳 Treehouse</button>'
        :'<button type="button" class="ctr-gp-qbtn go" data-ctr="grade-next">Next Round ▶</button>')
    +'</div>';
  }

  return '<div class="ctr-gp-id">'
      +'<div class="ico">'+mas.ico+'</div>'
      +'<div class="ctr-gp-id-txt">'
        +'<b>'+bgEsc(myR?.name||H.savedProfile?.name||"Runner")+(hatObj.id!=="none"?(' '+hatObj.ico):'')+'</b>'
        +'<small><i class="ctr-gp-dot '+(synced?'':'wait')+'"></i>'+(st?.mode==="creative"?'Sandbox':(sc.toFixed(1)+' / '+(st?.targetPts||5)+' pts'))+(ctrRoom?(' · '+ctrRoom):'')+'</small>'
      +'</div>'
    +'</div>'
    +'<div class="ctr-gp-lcd">'
      +'<div class="ctr-gp-phase">'+phaseTitle+'</div>'
      +'<div class="ctr-gp-status">'+bgEsc(statusMain)+'</div>'
      +'<div class="ctr-gp-sub">'+bgEsc(statusSub)+'</div>'
      +deckExtra
    +'</div>'
    +'<div class="ctr-gp-util">'
      +'<button type="button" class="ctr-gp-ubtn" data-ctr="peek-toggle">👁️ Mirror TV</button>'
      +'<button type="button" class="ctr-gp-ubtn" data-ctr="bgm-toggle">'+(CTR_AUDIO.isMusicOff()?'🔇':'🎵')+'</button>'
    +'</div>';
}

function ctrGamepadOnlyHtml(st){
  const myR=st?.runners?.[H.uid];
  const mas=ctrMascot(myR?.mascot||ctrMeta?.mascots?.[H.uid]||ctrSetup.myMascot||"fox");
  const p=st?.phase||"treehouse",lb=ctrPadLabels(p);
  return '<div class="ctr-gamepad-shell" style="--gp-col:'+mas.col+'">'
    +'<div class="ctr-gp-led"></div>'
    +'<div class="ctr-gp-wing left">'
      +'<div id="ctr-joy" class="ctr-joy-zone"><div id="ctr-joy-knob" class="ctr-joy-knob"></div></div>'
    +'</div>'
    +'<div id="ctr-gp-deck" class="ctr-gp-deck">'+ctrGamepadDeckInnerHtml(st)+'</div>'
    +'<div class="ctr-gp-wing right">'
      +'<div class="ctr-diamond">'
        +'<button type="button" class="ctr-pad-btn btn-d" data-ctr-pad="d"><span class="p-row"><span class="p-ico">✨</span>D</span><small id="ctr-lbl-d">'+lb.d+'</small></button>'
        +'<button type="button" class="ctr-pad-btn btn-c" data-ctr-pad="c"><span class="p-row"><span class="p-ico">♪</span>C</span><small id="ctr-lbl-c">'+lb.c+'</small></button>'
        +'<button type="button" class="ctr-pad-btn btn-b" data-ctr-pad="b"><span class="p-row">B<span class="p-ico">⚡</span></span><small id="ctr-lbl-b">'+lb.b+'</small></button>'
        +'<button type="button" class="ctr-pad-btn btn-a" data-ctr-pad="a"><span class="p-row"><span class="p-ico">🪶</span>A</span><small id="ctr-lbl-a">'+lb.a+'</small></button>'
      +'</div>'
    +'</div>'
    +'<div id="ctr-ov-slot"></div>'
  +'</div>';
}

function ctrHudBarInnerHtml(st){
  const isTv=ctrIsMeTv(),isTh=(st?.phase==="treehouse"),isCre=(st?.mode==="creative"),canCtl=(ctrScreen==="off-play"||ctrHost||isTv);
  const scoresHtml=isTh
    ?('<div class="ctr-th-bar">'
        +(canCtl?'<button type="button" class="ctr-th-btn" data-ctr="th-launch">🏁 Launch '+(CTR_MAPS[st.mapId]?.ico||"")+'</button>':'')
        +(canCtl?'<button type="button" class="ctr-th-btn wood" data-ctr="th-rules">⚙️ Rules</button>':'')
        +(ctrRoom?'<button type="button" class="ctr-th-btn blue" data-ctr="th-qr">📺 Code: '+bgEsc(ctrRoom)+'</button>':'')
      +'</div>')
    :isCre
      ?(canCtl
        ?('<div class="ctr-sb-bar">'
            +(st.phase==="creative_build"
              ?'<button type="button" class="ctr-sb-btn" data-ctr="sb-run">🏁 Test Run</button>'
              :'<button type="button" class="ctr-sb-btn amber" data-ctr="sb-build">🛠️ Build</button>')
            +'<button type="button" class="ctr-sb-btn slate" data-ctr="sb-clear">🧹 Clear</button>'
            +'<button type="button" class="ctr-sb-btn slate" data-ctr="sb-stage">🗺️ Stage</button>'
          +'</div>')
        :'<span class="ctr-hscore">🛠️ Sandbox · '+(CTR_MAPS[st.mapId]?.ico||"")+' '+(CTR_MAPS[st.mapId]?.name||"")+'</span>')
      :(st?.order||[]).map(id=>{
        const r=st.runners[id];if(!r)return "";
        const m=ctrMascot(r.mascot);
        return '<span class="ctr-hscore '+(r.finished?'done':(!r.alive?'dead':''))+'">'+m.ico+' '+bgEsc(r.name.slice(0,7))+' <b>'+(st.scores[id]||0).toFixed(1)+'</b></span>';
      }).join("");
  return '<div class="ctr-hud-top">'
    +'<span class="ctr-hud-pill"><b id="ctr-hud-phase">'+(isTh?'🌳 TREEHOUSE':(isCre?'🛠️ SANDBOX':'📦 PARTY BOX'))+'</b><span>'+(isTh||isCre?(CTR_MAPS[st?.mapId]?.ico+' '+CTR_MAPS[st?.mapId]?.name):('R'+(st?.round||1)+' · Goal '+(st?.targetPts||5)))+'</span></span>'
    +'<div class="ctr-hud-scores">'+scoresHtml+'</div>'
    +(ctrPeekPhone?'<button type="button" class="chip on" style="pointer-events:auto;padding:5px 10px;font-size:11.5px" data-ctr="peek-toggle">🎮 Gamepad</button>':'')
    +(canCtl&&!isCre&&!isTh?'<button type="button" id="ctr-skip-bots" class="ctr-skip-btn" style="display:none" data-ctr="skip-bots">⏭️ Skip to Grading</button>':'')
    +'<button type="button" class="ctr-bgm-btn '+(CTR_AUDIO.isMusicOff()?'off':'')+'" data-ctr="bgm-toggle" title="Toggle Soundtrack">'+(CTR_AUDIO.isMusicOff()?'🔇':'🎵')+'</button>'
  +'</div>'
  +(isTh&&!isTv?'<div id="ctr-th-prompt" class="ctr-th-prompt">🌳 Jump around! Visit 👗 Wardrobe, 🖼️ Stage Paintings, or 🏁 Launch Arch!</div>':'');
}

function ctrArenaStageHtml(st){
  const isTv=ctrIsMeTv();
  return '<div class="ctr-stage">'
    +'<canvas id="ctr-canvas"></canvas>'
    +'<div id="ctr-hud-slot">'+ctrHudBarInnerHtml(st)+'</div>'
    +'<div id="ctr-wheel-slot">'+ctrCreativeWheelHtml(st)+'</div>'
    +(!isTv?ctrTouchControlsHtml(st?.phase||"run"):'')
    +'<div id="ctr-ov-slot">'+ctrGradeOverlayHtml(st)+ctrTreehouseDrawerHtml(st)+'</div>'
  +'</div>';
}

// Fast In-Place Play UI Updater (NEVER touches <canvas>, #ctr-joy, or A/B/C/D buttons!)
function ctrUpdatePlayUi(forceFull=false){
  if(ctrScreen!=="off-play"&&ctrScreen!=="on-play")return;
  const wantShell=ctrIsPhoneCtrlOnly()?"pad":"stage";
  if(forceFull||ctrMountedShell!==wantShell||(!document.getElementById("ctr-canvas")&&wantShell==="stage")||(!document.getElementById("ctr-gp-deck")&&wantShell==="pad")){
    ctrMountedShell="";
    ctrRender();
    return;
  }
  const st=ctrState;
  const lb=ctrPadLabels(st?.phase||"run");
  const la=document.getElementById("ctr-lbl-a"),lbb=document.getElementById("ctr-lbl-b"),lc=document.getElementById("ctr-lbl-c"),ld=document.getElementById("ctr-lbl-d");
  if(la)la.textContent=lb.a;if(lbb)lbb.textContent=lb.b;if(lc)lc.textContent=lb.c;if(ld)ld.textContent=lb.d;
  const tl=document.getElementById("ctr-touch-layer");
  if(tl)tl.className="ctr-touch-layer ctr-pad-"+ctrCtrlCfg.scale;

  if(wantShell==="pad"){
    const dk=document.getElementById("ctr-gp-deck");
    if(dk)dk.innerHTML=ctrGamepadDeckInnerHtml(st);
  }else{
    const hs=document.getElementById("ctr-hud-slot");
    if(hs)hs.innerHTML=ctrHudBarInnerHtml(st);
    const ws=document.getElementById("ctr-wheel-slot");
    if(ws)ws.innerHTML=ctrCreativeWheelHtml(st);
    const ov=document.getElementById("ctr-ov-slot");
    if(ov)ov.innerHTML=ctrGradeOverlayHtml(st)+ctrTreehouseDrawerHtml(st);
  }
  const ms=document.getElementById("ctr-modal-slot");
  if(ms)ms.innerHTML=(ctrRulesOpen?ctrRulesModalHtml():"")+chifGmRenderMenuModal();
}

function ctrRulesModalHtml(){
  const steps=[
    ["🗺️","8 Dynamic Stages","Surf Pier (wave + surfboard), Rooftop Rumble, Old Windmill (giant sails), Crumbling Falls (waterfall current + falling rafts), Volcano Crater (rising magma), Haunted Lift (dual elevators), Frostbite Berg (slippery ice + blizzards) & Low-Grav Orbit (moon physics + laser)!"],
    ["🐾","8 Mascots + Alt Hats","Play as Fox, Frog, Panda, Penguin, Goat, Duck, Red Panda, or Axolotl — and equip Crowns, Top Hats, Cowboy Hats, Shades, Ribbons, or Headphones!"],
    ["🛠️","Creative Sandbox Mode","Unlimited 21-item Builder Wheel! Stamp traps freely, attach hazards to Moving Tracks, switch stages live, and toggle between Build & Test Run anytime!"],
    ["⚙️","Custom Rules & Modifiers","Tune Gravity (Moon / Normal / Heavy), Run Speed (Chill / Normal / Turbo), Trap Kill Bonus (+0.4 / +0.8 / +1.2), and Party Box size!"],
    ["📺","TV Screen + Phone Gamepads","Host on a TV/laptop & enable TV Mode. Phones become pure landscape Gaming Controllers — or mirror the 60fps arena on phones anytime!"]
  ];
  return '<div class="idg-modal" data-ctr="rules-close"><div class="idg-modal-box" onclick="event.stopPropagation()">'
    +'<div class="row"><h2>🦊 Chif Traps Runs Guide</h2><span style="flex:1"></span><button type="button" class="chip" data-ctr="rules-close">Close</button></div>'
    +'<p class="idg-small" style="margin:4px 0 10px">Touch Joystick + A/B/C/D · Keyboard (WASD/Arrows + Space/Shift/E/R) · Bluetooth Gamepads!</p>'
    +steps.map(([i,t,d])=>'<div class="dx-rule-step"><div class="dx-rule-num" style="background:#0284c7;color:#fef08a">'+i+'</div><div><b style="display:block;font-size:13px">'+t+'</b><small style="color:#cbd5e1;font-size:11.5px">'+d+'</small></div></div>').join("")
    +'<button type="button" class="ctr-btn" style="width:100%;margin-top:10px" data-ctr="rules-close">Got It!</button>'
  +'</div></div>';
}

function ctrRenderOverlayOnly(){
  if(ctrScreen==="off-play"||ctrScreen==="on-play")ctrUpdatePlayUi(false);
}

function ctrRender(){
  if(!ctrScreen)return;
  const art=window.CHIF_ART?.srcFor("chiftrapsruns")||"";
  const heroArt=art?'<img class="ctr-hero-art" src="'+art+'" alt="Chif Traps Runs">':'';
  const inGame=(ctrScreen==="off-play"&&Boolean(ctrState))||(ctrScreen==="on-play");
  let body="";

  if(ctrScreen==="hub"){
    const rkRows=(typeof rkRowsFor==="function")?rkRowsFor("chiftrapsruns"):[];
    const champ=rkRows[0];
    const rankBarHtml='<div class="ctr-rank-bar"><div><b>🏆 Chif Traps Runs Champions</b><small>'
      +(champ?(bgEsc(champ.name)+' leads with '+champ.wins+' win'+(champ.wins===1?'':'s')+'!'):'Win a Party Match to claim #1 on the CHIFCHAF Rank Board!')
      +'</small></div><button type="button" class="chip on" style="padding:7px 12px;font-size:12px;flex:none" data-ctr="open-ranks">Rankings ↗</button></div>';
    body='<div class="ctr-hero">'+heroArt
        +'<div class="ctr-hero-copy"><small>TREEHOUSE HUB · 40 TRAPS · FULL EDITION</small><b>Chif Traps Runs</b><p>Playable Treehouse Hub, 8 dynamic stages, 8 mascots + hats, 40 Honey-welded traps, true UCH physics, Creative Sandbox, Ragdolls &amp; Ghosts, Parchment Grading &amp; TV + Phone Gamepads!</p></div>'
      +'</div>'
      +rankBarHtml
      +'<button type="button" class="cat-hub-btn" style="background:linear-gradient(135deg,#15803d 0%,#0284c7 100%);border-color:#fde047aa" data-ctr="go-treehouse">'
        +'<span class="cg-m-ico">🌳</span><div><b>Enter Treehouse Hub (Solo &amp; Sandbox)</b><small>Run, wall-jump, swap hats at the Wardrobe &amp; hop into 8 Stage Paintings!</small></div><span style="margin-left:auto;font-size:22px">↗</span>'
      +'</button>'
      +'<button type="button" class="cat-hub-btn" style="background:linear-gradient(135deg,#ea580c 0%,#7c2d12 100%);border-color:#fde04788" data-ctr="go-on-start">'
        +'<span class="cg-m-ico">📺</span><div><b>Online &amp; TV Controller Mode (2–4P)</b><small>Party Mode or Creative Sandbox on TV + Phone Gamepads or Mirrored Phones!</small></div><span style="margin-left:auto;font-size:22px">↗</span>'
      +'</button>';
  }else if(ctrScreen==="off-setup"){
    const isCre=(ctrSetup.mode==="creative");
    body='<div class="ctr-hero">'+heroArt
        +'<div class="ctr-hero-copy"><small>'+(isCre?'CREATIVE SANDBOX BUILDER':'SOLO PARTY + AI RUNNERS')+'</small><b>Match Setup</b><p>Pick your mode, stage, mascot + hat, and custom physics modifiers!</p></div>'
      +'</div>'
      +'<div class="sec"><h3><span>🎮 Game Mode</span></h3>'
        +'<div class="ctr-grid">'
          +'<button type="button" class="ctr-pick '+(!isCre?'on':'')+'" data-ctr="set-mode" data-v="party"><b>🎉 Party Mode</b><small>Party Box draft, Place, Run &amp; full UCH score bars!</small></button>'
          +'<button type="button" class="ctr-pick '+(isCre?'on':'')+'" data-ctr="set-mode" data-v="creative"><b>🛠️ Creative Sandbox</b><small>Unlimited 21-item builder wheel + instant Test Run!</small></button>'
        +'</div>'
      +'</div>'
      +'<div class="sec"><h3><span>🗺️ Stage (8 Dynamic Worlds)</span></h3>'
        +'<div class="ctr-grid">'+CTR_MAP_LIST.map(mid=>{const m=CTR_MAPS[mid];return '<button type="button" class="ctr-pick '+(ctrSetup.mapId===mid?'on':'')+'" data-ctr="set-map" data-v="'+mid+'"><b>'+m.ico+' '+m.name+'</b><small>'+m.desc+'</small></button>'}).join("")+'</div>'
      +'</div>'
      +'<div class="sec"><h3><span>🐾 Mascot (8) &amp; Alt Hat (7)</span></h3>'
        +'<div class="chips" style="margin-bottom:8px">'+ctrMascots().map(m=>'<button type="button" class="chip '+(ctrSetup.myMascot===m.id?'on':'')+'" data-ctr="set-mas" data-v="'+m.id+'">'+m.ico+' '+m.name+'</button>').join("")+'</div>'
        +'<div class="chips">'+CTR_HATS.map(h=>'<button type="button" class="chip '+(ctrSetup.myHat===h.id?'on':'')+'" data-ctr="set-hat" data-v="'+h.id+'">'+h.ico+' '+h.name+'</button>').join("")+'</div>'
      +'</div>'
      +'<div class="sec"><h3><span>⚙️ Custom Rules &amp; Modifiers</span></h3>'
        +'<div class="ctr-rule-row"><span class="ctr-rule-lbl">🪐 Gravity</span><div class="chips">'
          +[[0.58,"Moon"],[1.0,"Normal"],[1.42,"Heavy"]].map(([v,l])=>'<button type="button" class="chip '+(ctrSetup.gravMul===v?'on':'')+'" data-ctr="set-grav" data-v="'+v+'">'+l+'</button>').join("")
        +'</div></div>'
        +'<div class="ctr-rule-row"><span class="ctr-rule-lbl">⚡ Run Speed</span><div class="chips">'
          +[[0.8,"Chill"],[1.0,"Normal"],[1.35,"Turbo"]].map(([v,l])=>'<button type="button" class="chip '+(ctrSetup.spdMul===v?'on':'')+'" data-ctr="set-spd" data-v="'+v+'">'+l+'</button>').join("")
        +'</div></div>'
        +'<div class="ctr-rule-row"><span class="ctr-rule-lbl">🤕 Player Collision &amp; Head-Bounce</span><div class="chips">'
          +'<button type="button" class="chip '+(ctrSetup.pvpBump?'on':'')+'" data-ctr="set-pvp" data-v="1">ON (Bounce!)</button>'
          +'<button type="button" class="chip '+(!ctrSetup.pvpBump?'on':'')+'" data-ctr="set-pvp" data-v="0">OFF (Ghost)</button>'
        +'</div></div>'
        +(!isCre
          ?('<div class="ctr-rule-row"><span class="ctr-rule-lbl">💀 Trap Kill Bonus</span><div class="chips">'
              +[[0.4,"+0.4"],[0.8,"+0.8 Spicy"],[1.2,"+1.2 Brutal"]].map(([v,l])=>'<button type="button" class="chip '+(ctrSetup.trapPts===v?'on':'')+'" data-ctr="set-tpts" data-v="'+v+'">'+l+'</button>').join("")
            +'</div></div>'
            +'<div class="ctr-rule-row"><span class="ctr-rule-lbl">📦 Trap Deck</span><div class="chips">'
              +Object.values(CTR_DECKS).map(d=>'<button type="button" class="chip '+(ctrSetup.deckId===d.id?'on':'')+'" data-ctr="set-deck" data-v="'+d.id+'">'+d.name+'</button>').join("")
            +'</div></div>'
            +'<div class="ctr-rule-row"><span class="ctr-rule-lbl">🤖 Bots &amp; Target</span><div class="chips">'
              +[1,2,3].map(n=>'<button type="button" class="chip '+(ctrSetup.aiCount===n?'on':'')+'" data-ctr="set-ai" data-v="'+n+'">'+(n+1)+'P</button>').join("")
              +[3,5,7,10].map(p=>'<button type="button" class="chip '+(ctrSetup.targetPts===p?'on':'')+'" data-ctr="set-pts" data-v="'+p+'">'+p+'pt</button>').join("")
            +'</div></div>')
          :'')
      +'</div>'
      +'<button type="button" class="ctr-btn" style="width:100%;min-height:54px;font-size:17px" data-ctr="off-start">'+(isCre?'🛠️ Launch Creative Sandbox!':'🏁 Start Chif Traps Runs!')+'</button>';
  }else if(ctrScreen==="on-start"){
    body='<div class="ctr-hero">'+heroArt
        +'<div class="ctr-hero-copy"><small>ONLINE &amp; TV COUCH MODE</small><b>Host or Join a Room</b><p>Open on a TV/laptop for Big Screen + Phone Gamepad Controllers, or play phone-to-phone!</p></div>'
      +'</div>'
      +'<button type="button" class="ctr-btn" style="width:100%;min-height:54px;font-size:16.5px" data-ctr="on-create" '+(ctrBusy?'disabled':'')+'>'+(ctrBusy?'Creating Room…':'👑 Host New Room (TV or Phone)')+'</button>'
      +'<div class="sec idg-code-entry"><h3>Join with Room Code</h3><div class="row"><input id="ctr-join-code" maxlength="7" value="'+bgEsc(ctrJoinCode)+'" placeholder="7-CHAR CODE"><button type="button" class="chip on" style="padding:12px 16px" data-ctr="on-join" '+(ctrBusy?'disabled':'')+'>Join</button></div></div>';
  }else if(ctrScreen==="on-lobby"){
    const ids=ctrOnActiveIds(),masMap=ctrMeta.mascots||{},hatMap=ctrMeta.hats||{},masList=ctrMascots();
    const myMas=masMap[H.uid]||ctrSetup.myMascot||"fox",myHat=hatMap[H.uid]||ctrSetup.myHat||"none";
    const curMode=ctrMeta.mode||"party",curMap=ctrMeta.mapId||"pier",curDeck=ctrMeta.deckId||"full",curPts=+ctrMeta.targetPts||5;
    const rls=ctrMeta.rules||{gravMul:1,spdMul:1,trapPts:0.4};
    const tvUid=String(ctrMeta?.tvUid||""),isTv=ctrIsMeTv(),tvOn=ctrIsTvActive(),tvFocus=(ctrMeta.tvFocus==="both")?"both":"tv-only";
    const qrHtml=(typeof chifQrLobbyCardHtml==="function")?chifQrLobbyCardHtml(ctrRoom,"Chif Traps Runs"):('<div class="idg-code">'+bgEsc(ctrRoom)+'</div>');
    const tvRowHtml=tvOn
      ?('<div class="idg-player" style="border:2px solid #fde047;background:rgba(250,204,21,.12)">'
          +'<div class="idg-avatar" style="width:40px;height:40px;display:grid;place-items:center;font-size:22px;background:#0284c7">📺</div>'
          +'<b style="flex:1;min-width:0">'+bgEsc(ctrPlayers[tvUid]?.name||"TV Screen")+(tvUid===H.uid?' (This Screen)':'')+' <span class="tv-badge gold">TV SCREEN</span></b>'
          +(ctrHost?'<button type="button" class="tv-assign-btn is-tv" data-ctr="tv-set" data-v="">✕ Unassign</button>':'')
        +'</div>')
      :'';
    body=qrHtml
      +'<div class="sec" style="border-color:#38bdf888"><h3><span>📺 TV Screen &amp; Phone Gamepads</span></h3>'
        +'<p class="idg-small" style="margin:0 0 8px">'+(tvOn?(isTv?'<b>This device is the 📺 TV Screen!</b> Join on phones to turn them into wireless controllers.':('<b>'+bgEsc(ctrPlayers[tvUid]?.name||"TV")+'</b> is the dedicated 📺 TV Screen!')):'Tap <b>Make This Device TV</b> OR tap <b>📺 TV</b> next to any connected laptop/TV below!')+'</p>'
        +(ctrHost
          ?('<div class="chips" style="margin-bottom:8px">'
              +(isTv?'<button type="button" class="chip on" data-ctr="tv-set" data-v="">✕ Turn Off TV Screen</button>'
                :'<button type="button" class="chip" style="border-color:#38bdf8;color:#bae6fd" data-ctr="tv-set" data-v="'+bgEsc(H.uid)+'">📺 Make This Device the TV Screen</button>')
            +'</div>'
            +(tvOn?'<div class="tv-focus-grid">'
                +'<button type="button" class="tv-focus-btn '+(tvFocus==="tv-only"?'on':'')+'" data-ctr="tv-focus" data-v="tv-only"><b>🎮 Phone = Pro Gamepad</b><small>Look at the TV! Phones show a full console controller.</small></button>'
                +'<button type="button" class="tv-focus-btn '+(tvFocus==="both"?'on':'')+'" data-ctr="tv-focus" data-v="both"><b>📺📱 Mirror on Phones</b><small>Full 60fps arena visible on both TV and phones.</small></button>'
              +'</div>':''))
          :(tvOn?'<p class="idg-small" style="margin:0">Phone Mode: <b>'+(tvFocus==="tv-only"?'🎮 Pro Gaming Controller (Look at TV)':'📺📱 Mirrored Arena + Controls')+'</b></p>':''))
      +'</div>'
      +'<div class="sec"><h3><span>🐾 Connected Devices &amp; Runners</span><span>'+ids.length+' / 8</span></h3>'
        +tvRowHtml
        +(ids.length
          ?ids.map((id,i)=>{
            const p=ctrPlayers[id]||{},m=ctrMascot(masMap[id]||masList[i%masList.length].id);
            const hObj=CTR_HATS.find(x=>x.id===(hatMap[id]||"none"));
            const tvBtn=(ctrHost&&!tvOn)?'<button type="button" class="tv-assign-btn" data-ctr="tv-set" data-v="'+bgEsc(id)+'" title="Assign as TV Screen">📺 TV</button>':'';
            return '<div class="idg-player" style="gap:8px"><div class="idg-avatar" style="width:40px;height:40px;display:grid;place-items:center;font-size:22px;background:'+m.col+'">'+m.ico+'</div><b style="flex:1;min-width:0">'+bgEsc(p.name||"Runner")+(id===ctrMeta.hostUid?' 👑':'')+(id===H.uid?' (You)':'')+'</b><span style="font-size:11.5px;color:#fef08a;font-weight:900">'+m.name+(hObj&&hObj.id!=="none"?(' '+hObj.ico):'')+'</span>'+tvBtn+'</div>';
          }).join("")
          :'<p class="idg-small" style="margin:4px 0 0">Waiting for phones to scan the QR code or enter <b>'+bgEsc(ctrRoom)+'</b>… (You can open the Live Treehouse now and players will spawn in live!)</p>')
      +'</div>'
      +(!isTv?'<div class="sec"><h3><span>🦊 Pick Mascot &amp; Hat</span></h3>'
          +'<div class="chips" style="margin-bottom:7px">'+masList.map(m=>'<button type="button" class="chip '+(myMas===m.id?'on':'')+'" data-ctr="on-mas" data-v="'+m.id+'">'+m.ico+' '+m.name+'</button>').join("")+'</div>'
          +'<div class="chips">'+CTR_HATS.map(h=>'<button type="button" class="chip '+(myHat===h.id?'on':'')+'" data-ctr="on-hat" data-v="'+h.id+'">'+h.ico+' '+h.name+'</button>').join("")+'</div>'
        +'</div>':'')
      +(ctrHost||isTv
        ?('<div class="sec"><h3><span>🗺️ Mode, Stage &amp; Modifiers</span></h3>'
            +'<div class="chips" style="margin-bottom:8px">'
              +'<button type="button" class="chip '+(curMode==="party"?'on':'')+'" data-ctr="on-mode" data-v="party">🎉 Party Mode</button>'
              +'<button type="button" class="chip '+(curMode==="creative"?'on':'')+'" data-ctr="on-mode" data-v="creative">🛠️ Creative Sandbox</button>'
            +'</div>'
            +'<div class="chips" style="margin-bottom:8px">'+CTR_MAP_LIST.map(mid=>'<button type="button" class="chip '+(curMap===mid?'on':'')+'" data-ctr="on-map" data-v="'+mid+'">'+CTR_MAPS[mid].ico+' '+CTR_MAPS[mid].name+'</button>').join("")+'</div>'
            +'<div class="chips" style="margin-bottom:8px">'
              +[[0.58,"🪐 Moon"],[1.0,"🌍 Normal Grav"],[1.42,"⚓ Heavy"]].map(([v,l])=>'<button type="button" class="chip '+((+rls.gravMul||1)===v?'on':'')+'" data-ctr="on-grav" data-v="'+v+'">'+l+'</button>').join("")
              +[[1.0,"🏃 Normal Spd"],[1.35,"⚡ Turbo"]].map(([v,l])=>'<button type="button" class="chip '+((+rls.spdMul||1)===v?'on':'')+'" data-ctr="on-spd" data-v="'+v+'">'+l+'</button>').join("")
            +'</div>'
            +(curMode==="party"
              ?('<div class="chips" style="margin-bottom:8px">'+Object.values(CTR_DECKS).map(d=>'<button type="button" class="chip '+(curDeck===d.id?'on':'')+'" data-ctr="on-deck" data-v="'+d.id+'">'+d.name+'</button>').join("")+'</div>'
                +'<div class="chips">'+[3,5,7,10].map(p=>'<button type="button" class="chip '+(curPts===p?'on':'')+'" data-ctr="on-pts" data-v="'+p+'">Target: '+p+' pts</button>').join("")+'</div>')
              :'')
          +'</div>'
          +'<div style="display:grid;gap:8px">'
            +'<button type="button" class="ctr-btn blue" style="width:100%;min-height:50px;font-size:16px" data-ctr="on-treehouse">🌳 Enter Live Treehouse Lobby ('+ids.length+'P)</button>'
            +'<button type="button" class="ctr-btn" style="width:100%;min-height:54px;font-size:17px" data-ctr="on-start" '+(ids.length<1?'disabled':'')+'>'+(curMode==="creative"?'🛠️ Launch Sandbox Directly':'🏁 Launch Match Directly')+' ('+ids.length+'P)</button>'
          +'</div>')
        :'<div class="cg-wait-box">Mode: <b>'+(curMode==="creative"?'Creative Sandbox':'Party Mode')+'</b> · Stage: <b>'+CTR_MAPS[curMap].name+'</b><br>Waiting for host to launch…</div>')
      +'<button type="button" class="btn ghost" data-ctr="on-leave">🚪 Leave Room</button>';
  }else if(inGame){
    body=ctrIsPhoneCtrlOnly()?ctrGamepadOnlyHtml(ctrState):ctrArenaStageHtml(ctrState);
  }

  if(inGame){
    const isTvNow=ctrIsMeTv(),wantShell=ctrIsPhoneCtrlOnly()?"pad":"stage";
    H.chifGmCtx={kind:"ctr",title:"🦊 Chif Traps Runs",isOnline:Boolean(ctrRoom),isHost:ctrHost,isTv:isTvNow,isCtrl:ctrIsPhoneCtrlOnly(),hasScores:false,hasRules:true,meta:ctrMeta};
    document.body.classList.toggle("tv-screen-on",isTvNow);
    ctrSetLiveClasses(true);
    chifApplyGameModeClasses(true,isTvNow);
    // If the exact shell is ALREADY mounted, update ONLY HUD/overlays in place — NEVER rebuild canvas or controls!
    if(ctrMountedShell===wantShell&&((wantShell==="stage"&&document.getElementById("ctr-canvas"))||(wantShell==="pad"&&document.getElementById("ctr-gp-deck")))){
      ctrUpdatePlayUi(false);
      ctrBindControls();
      return;
    }
    ctrMountedShell=wantShell;
    renderToApp("ctr:play:"+wantShell,body+chifGmFabHtml(H.chifGmCtx)+'<div id="ctr-modal-slot">'+(ctrRulesOpen?ctrRulesModalHtml():"")+chifGmRenderMenuModal()+'</div>');
    requestAnimationFrame(()=>ctrBindControls());
    return;
  }

  ctrMountedShell="";
  ctrStopLoop();
  document.body.classList.remove("tv-screen-on");
  ctrSetLiveClasses(false);
  chifApplyGameModeClasses(false,false);

  renderToApp("ctr:"+ctrScreen,
    '<div class="row b-page-head"><button type="button" class="ib" data-ctr="back" aria-label="Back">‹</button><h2 style="white-space:nowrap">🦊 Chif Traps Runs</h2><span style="flex:1"></span>'
      +'<button type="button" class="chip" data-ctr="rules-open" style="padding:7px 10px;font-size:12.5px;white-space:nowrap;flex:none">? Rules</button>'
      +'<button type="button" class="chip" data-ctr="home" style="white-space:nowrap;flex:none">Home</button></div>'
      +'<div class="b-flow">'+(ctrErr?'<div class="idg-error">'+bgEsc(ctrErr)+'</div>':'')+body+'</div>'
      +'<p class="idg-small" style="text-align:center;margin-top:14px">Board &amp; Arcade · Chif Traps Runs v238 · '+BUILD+'</p>'
      +(ctrRulesOpen?ctrRulesModalHtml():"")
  );
}


// Register Chif Traps Runs with unified CHIF.viewport iOS zoom lock + gamepad touch shield
CHIF.viewport.registerTouchLockPredicate(()=>ctrScreen==="off-play"||ctrScreen==="on-play");
["contextmenu","selectstart","dragstart"].forEach(ev=>{
  document.addEventListener(ev,e=>{
    if(ctrScreen==="off-play"||ctrScreen==="on-play"){e.preventDefault();}
  },{passive:false});
});
document.addEventListener("touchstart",e=>{
  if(ctrScreen!=="off-play"&&ctrScreen!=="on-play")return;
  const t=e.target;
  if(t&&t.closest("button:not([data-ctr-pad]),[data-gm],[data-ctr],input,a"))return;
  if(t&&(t.id==="ctr-canvas"||t.closest("#ctr-joy,[data-ctr-pad],.ctr-gp-wing")))e.preventDefault();
},{passive:false,capture:true});
document.addEventListener("touchmove",e=>{
  if(ctrScreen!=="off-play"&&ctrScreen!=="on-play")return;
  if(e.touches&&e.touches.length>=2){e.preventDefault();return;}
  const t=e.target;
  if(t&&t.closest("button:not([data-ctr-pad]),[data-gm],[data-ctr],.ctr-grade-box,.ctr-drawer-box,.ctr-wheel,.ctr-wcat-row,.ctr-gp-wheel,.ctr-gp-boxgrid,.idg-modal-box,.gm-menu-box"))return;
  e.preventDefault();
},{passive:false,capture:true});

document.addEventListener("keydown",e=>{
  if(ctrScreen!=="off-play"&&ctrScreen!=="on-play")return;
  if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code))e.preventDefault();
  ctrKeys[e.code]=true;
});
document.addEventListener("keyup",e=>{ctrKeys[e.code]=false;});
CHIF.input.onInput(["#ctr-join-code"],e=>{if(e.target.id==="ctr-join-code")ctrJoinCode=e.target.value.toUpperCase();},false);

CHIF.input.onClick(["data-ctr"],async e=>{
  const btn=e.target.closest("[data-ctr]");
  if(!btn)return;
  const a=btn.dataset.ctr;
  if(a==="rules-close"&&btn.classList.contains("idg-modal")&&e.target!==btn)return;
  e.preventDefault();e.stopImmediatePropagation();
  ctrErr="";
  try{
    if(a==="home"){ctrStopAll();if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();return}
    if(a==="back"){
      if(ctrScreen==="hub"){ctrReturnHub();return}
      if(ctrScreen==="on-lobby"){await ctrOnLeave();return}
      ctrScreen="hub";ctrRender();return;
    }
    if(a==="rules-open"){ctrRulesOpen=true;ctrRender();return}
    if(a==="rules-close"){ctrRulesOpen=false;ctrRender();return}
    if(a==="go-ai"){ctrScreen="off-setup";ctrRender();return}
    if(a==="go-on-start"){ctrScreen="on-start";ctrRender();return}
    if(a==="off-setup"){ctrStopLoop();ctrState=null;ctrScreen="off-setup";ctrRender();return}
    if(a==="go-treehouse"){ctrStartTreehouseOffline();return}
    if(a==="on-treehouse"){await ctrEnterOnlineTreehouse();return}
    if(a==="th-launch"){await ctrLaunchFromTreehouse();return}
    if(a==="th-return"){if(ctrRoom){await ctrEnterOnlineTreehouse();}else ctrStartTreehouseOffline();return}
    if(a==="th-rules"){ctrThDrawerOpen="rules";ctrRender();return}
    if(a==="th-qr"){ctrThDrawerOpen="qr";ctrRender();return}
    if(a==="th-drawer-close"){ctrThDrawerOpen=false;ctrRender();return}
    if(a==="set-mode"){ctrSetup.mode=btn.dataset.v==="creative"?"creative":"party";if(ctrState&&ctrState.phase==="treehouse")ctrState.mode=ctrSetup.mode;ctrRender();return}
    if(a==="set-map"){ctrSetup.mapId=btn.dataset.v||"pier";if(ctrState&&ctrState.phase==="treehouse")ctrState.mapId=ctrSetup.mapId;ctrRender();return}
    if(a==="set-deck"){ctrSetup.deckId=btn.dataset.v||"full";if(ctrState&&ctrState.phase==="treehouse")ctrState.deckId=ctrSetup.deckId;ctrRender();return}
    if(a==="set-mas"){ctrSetup.myMascot=btn.dataset.v||"fox";if(ctrState?.runners?.me)ctrState.runners.me.mascot=ctrSetup.myMascot;ctrRender();return}
    if(a==="set-hat"){ctrSetup.myHat=btn.dataset.v||"none";if(ctrState?.runners?.me)ctrState.runners.me.hat=ctrSetup.myHat;ctrRender();return}
    if(a==="set-grav"){ctrSetup.gravMul=+btn.dataset.v||1.0;if(ctrState?.rules)ctrState.rules.gravMul=ctrSetup.gravMul;ctrRender();return}
    if(a==="set-spd"){ctrSetup.spdMul=+btn.dataset.v||1.0;if(ctrState?.rules)ctrState.rules.spdMul=ctrSetup.spdMul;ctrRender();return}
    if(a==="set-pvp"){ctrSetup.pvpBump=(btn.dataset.v==="1");if(ctrState?.rules)ctrState.rules.pvpBump=ctrSetup.pvpBump;ctrRender();return}
    if(a==="set-tpts"){ctrSetup.trapPts=+btn.dataset.v||0.4;if(ctrState?.rules)ctrState.rules.trapPts=ctrSetup.trapPts;ctrRender();return}
    if(a==="set-ai"){ctrSetup.aiCount=+btn.dataset.v||3;if(ctrState&&ctrState.phase==="treehouse")ctrStartTreehouseOffline();else ctrRender();return}
    if(a==="set-pts"){ctrSetup.targetPts=+btn.dataset.v||5;if(ctrState&&ctrState.phase==="treehouse")ctrState.targetPts=ctrSetup.targetPts;ctrRender();return}
    if(a==="off-start"){ctrStartOffline();return}
    if(a==="on-create"){ctrBusy=true;ctrRender();try{await ctrOnCreate()}finally{ctrBusy=false;ctrRender()}return}
    if(a==="on-join"){ctrBusy=true;ctrRender();try{await ctrOnJoin()}finally{ctrBusy=false;ctrRender()}return}
    if(a==="on-leave"){if(!(await CHIF.ui.confirm(ctrHost?"Close this Chif Traps Runs room for everyone?":"Leave this room?")))return;await ctrOnLeave();return}
    if(a==="tv-set"&&ctrRoom&&ctrHost){await update(ctrR("meta"),{tvUid:btn.dataset.v||""});return}
    if(a==="tv-focus"&&ctrRoom&&(ctrHost||ctrIsMeTv())){H.chifGmMenuOpen=false;await update(ctrR("meta"),{tvFocus:btn.dataset.v==="both"?"both":"tv-only"});return;}
    if(a==="on-mas"&&ctrRoom&&H.uid){await update(ctrR("meta/mascots"),{[H.uid]:btn.dataset.v||"fox"});return}
    if(a==="on-hat"&&ctrRoom&&H.uid){await update(ctrR("meta/hats"),{[H.uid]:btn.dataset.v||"none"});return}
    if(a==="on-mode"&&ctrRoom&&(ctrHost||ctrIsMeTv())){await ctrSendHostCmd("meta",{mode:btn.dataset.v==="creative"?"creative":"party"});return}
    if(a==="on-map"&&ctrRoom&&(ctrHost||ctrIsMeTv())){await ctrSendHostCmd("meta",{mapId:btn.dataset.v||"pier"});return}
    if(a==="on-deck"&&ctrRoom&&(ctrHost||ctrIsMeTv())){await ctrSendHostCmd("meta",{deckId:btn.dataset.v||"full"});return}
    if(a==="on-pts"&&ctrRoom&&(ctrHost||ctrIsMeTv())){await ctrSendHostCmd("meta",{targetPts:+btn.dataset.v||5});return}
    if(a==="on-grav"&&ctrRoom&&(ctrHost||ctrIsMeTv())){await ctrSendHostCmd("rules",{gravMul:+btn.dataset.v||1});return}
    if(a==="on-spd"&&ctrRoom&&(ctrHost||ctrIsMeTv())){await ctrSendHostCmd("rules",{spdMul:+btn.dataset.v||1});return}
    if(a==="on-pvp"&&ctrRoom&&(ctrHost||ctrIsMeTv())){await ctrSendHostCmd("rules",{pvpBump:(btn.dataset.v==="1")});return}
    if(a==="on-start"){await ctrHostStartMatch();return}
    if(a==="peek-toggle"){ctrPeekPhone=!ctrPeekPhone;ctrMountedShell="";ctrRender();return}
    if(a==="gp-next-mas"&&ctrRoom&&H.uid){
      const ml=ctrMascots(),cur=(ctrMeta.mascots?.[H.uid]||ctrState?.runners?.[H.uid]?.mascot||"fox");
      const nxt=ml[(ml.findIndex(m=>m.id===cur)+1)%ml.length];
      await update(ctrR("meta/mascots"),{[H.uid]:nxt.id});CTR_AUDIO.play("grab");return;
    }
    if(a==="gp-next-hat"&&ctrRoom&&H.uid){
      const cur=(ctrMeta.hats?.[H.uid]||ctrState?.runners?.[H.uid]?.hat||"none");
      const nxt=CTR_HATS[(CTR_HATS.findIndex(h=>h.id===cur)+1)%CTR_HATS.length];
      await update(ctrR("meta/hats"),{[H.uid]:nxt.id});CTR_AUDIO.play("grab");return;
    }
    if(a==="gp-box-pick"&&ctrRoom&&H.uid){
      ctrPendingTap={boxUid:btn.dataset.v||"",phase:"box",seq:Date.now()};
      CTR_AUDIO.play("grab");return;
    }
    if(a==="bgm-toggle"){CTR_AUDIO.toggleMusic();ctrRender();return}
    if(a==="open-ranks"){if(typeof rkOpenModal==="function")rkOpenModal("board");return}
    if(a==="pad-scale"){ctrCtrlCfg.scale=ctrCtrlCfg.scale==="md"?"lg":(ctrCtrlCfg.scale==="lg"?"sm":"md");ctrSaveCtrlCfg();ctrRender();return}
    if(a==="haptics-toggle"){ctrCtrlCfg.haptics=!ctrCtrlCfg.haptics;ctrSaveCtrlCfg();ctrRender();return}
    if(a==="grade-next"&&ctrState&&ctrState.phase==="grade"&&(ctrIsAuthority()||ctrHost)){if(ctrIsAuthority())ctrStartNextRound(ctrState);else ctrSendHostCmd("next-round");return}
    if(a==="skip-bots"&&ctrState&&ctrState.phase==="run"&&ctrIsAuthority()){ctrFinishRoundAndGrade(ctrState);return}

    // Creative Sandbox Live Controls!
    if(a==="sb-cat"){ctrWheelCat=btn.dataset.v||"all";ctrRender();return}
    if(a==="sb-pick"&&ctrState){
      const myId=(ctrScreen==="off-play")?"me":H.uid;
      if(ctrState.runners[myId])ctrState.runners[myId].pickedItem=btn.dataset.v||"wood";
      window.CHIF_SFX?.play("tap");
      ctrRender();return;
    }
    if(a==="sb-run"&&ctrState&&ctrIsAuthority()){ctrStartRunPhase(ctrState);ctrRender();return}
    if(a==="sb-build"&&ctrState&&ctrIsAuthority()){ctrEnterCreativeBuild(ctrState);return}
    if(a==="sb-clear"&&ctrState&&ctrIsAuthority()){ctrState.placed=[];ctrState.arrows=[];window.CHIF_SFX?.play("bbBoom");ctrRender();return}
    if(a==="sb-stage"&&ctrState&&ctrIsAuthority()){
      const idx=CTR_MAP_LIST.indexOf(ctrState.mapId);
      ctrState.mapId=CTR_MAP_LIST[(idx+1)%CTR_MAP_LIST.length];
      ctrState.placed=[];ctrState.arrows=[];
      if(ctrState.phase==="run")ctrStartRunPhase(ctrState);
      window.CHIF_SFX?.play("tap");ctrRender();return;
    }

    if(a==="rematch"){
      if(ctrRoom){if(ctrHost||ctrIsMeTv()){ctrState=null;await ctrHostStartMatch();}}
      else ctrStartOffline();
      return;
    }
  }catch(err){
    ctrErr=err?.message||String(err);
    ctrRender();
  }
},true);


  return {
    id: "chiftrapsruns",
    kind: "ctr",
    title: "Chif Traps Runs",
    open: ctrOpenGame,
    onSync: async (code, isHost) => { ctrRoom = code; ctrHost = isHost; return ctrOnSync(code, isHost); },
    stopAll: ctrStopAll,
    render: ctrRender,
    getScreen: () => ctrScreen,
    getRoom: () => ctrRoom,
    isHost: () => ctrHost,
    onOrientChange: () => { ctrRender(); },
    gmExtraButtons: (c) =>
      '<button type="button" class="gm-mbtn" data-ctr="bgm-toggle">' + (CTR_AUDIO.isMusicOff() ? '🎵 Music: OFF' : '🎵 Music: ON') + '</button>'
      + (!c.isTv ? '<button type="button" class="gm-mbtn" data-ctr="pad-scale">🎮 Pad: ' + (ctrCtrlCfg.scale === "sm" ? "Compact" : (ctrCtrlCfg.scale === "lg" ? "Large" : "Standard")) + '</button><button type="button" class="gm-mbtn" data-ctr="haptics-toggle">' + (ctrCtrlCfg.haptics ? '📳 Haptics: ON' : '📳 Haptics: OFF') + '</button>' : '')
      + (c.isOnline && (c.isHost || c.isTv) ? '<button type="button" class="gm-mbtn" data-gm="ctr-rematch">🔄 New Match</button><button type="button" class="gm-mbtn" data-gm="ctr-lobby">🌳 Treehouse Lobby</button>' : '')
      + (!c.isOnline ? '<button type="button" class="gm-mbtn full" data-gm="ctr-setup">🌳 Back to Treehouse</button>' : ''),
    gmAction: async (a) => {
      if(a === "open" || a === "close" || a === "toggle-sfx"){ ctrRender(); return true; }
      if(a === "rules"){ ctrRulesOpen = true; ctrRender(); return true; }
      if(a === "ctr-rematch"){ if(typeof ctrHostStartMatch === "function"){ ctrState = null; await ctrHostStartMatch(); } return true; }
      if(a === "ctr-lobby"){ if((ctrHost || ctrIsMeTv()) && ctrRoom){ await ctrEnterOnlineTreehouse(); } return true; }
      if(a === "ctr-setup"){ if(typeof ctrStartTreehouseOffline === "function") ctrStartTreehouseOffline(); else { ctrStopLoop(); chifApplyGameModeClasses(false, false); ctrState = null; ctrScreen = "off-setup"; ctrRender(); } return true; }
      if(a === "leave"){
        if(ctrRoom){
          if(!(await CHIF.ui.confirm(ctrHost ? "Close this Chif Traps Runs room for everyone?" : "Leave this room?"))) return true;
          await ctrOnLeave(); return true;
        }
        ctrStopLoop(); chifApplyGameModeClasses(false, false); ctrState = null; ctrScreen = "off-setup"; ctrRender(); return true;
      }
      if(a === "home"){
        if(ctrRoom && !(await CHIF.ui.confirm(ctrHost ? "Close this room for everyone?" : "Leave this room?"))) return true;
        if(ctrRoom){ await ctrOnLeave(); return true; }
        ctrStopAll(); if(window.CHIF_OPEN_HOME) window.CHIF_OPEN_HOME(); return true;
      }
      return false;
    }
  };

}
