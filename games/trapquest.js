/* ============================================================================
   CHIFCHAF Lazy Game Module — trapquest (Phase 10 · v238)
   Loaded on demand via CHIF.loader.load('trapquest')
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
// v238: TRAP QUEST — 3D ISOMETRIC TACTICAL ARENA x ULTIMATE CHICKEN HORSE TRAPS
// ============================================================================
const TRQ_GRID=9;
const TRQ_DIRS=[
  {dr:-1,dc:0,lbl:"NE ↗"},
  {dr:0,dc:1,lbl:"SE ↘"},
  {dr:1,dc:0,lbl:"SW ↙"},
  {dr:0,dc:-1,lbl:"NW ↖"}
];
const TRQ_CLASSES={
  knight:{id:"knight",name:"Crimson Knight",short:"Knight",ico:"🛡️",col:"#dc2626",ring:"#fca5a5",hp:48,move:2,range:1,atkDmg:14,shoveDist:2,shoveRng:1,specName:"Bastion",specIco:"🔰",specCost:2,specDesc:"+14 Shield & Fortify"},
  archer:{id:"archer",name:"Emerald Archer",short:"Archer",ico:"🏹",col:"#16a34a",ring:"#86efac",hp:34,move:2,range:4,atkDmg:13,shoveDist:1,shoveRng:1,specName:"Overwatch",specIco:"👁️",specCost:2,specDesc:"Auto-shoot rivals within 3 tiles"},
  mage:{id:"mage",name:"Sapphire Mage",short:"Mage",ico:"🧙",col:"#2563eb",ring:"#93c5fd",hp:30,move:2,range:3,atkDmg:13,shoveDist:2,shoveRng:3,specName:"Fireball",specIco:"🔥",specCost:2,specDesc:"3x3 blast · breaks walls & TNT"},
  rogue:{id:"rogue",name:"Golden Rogue",short:"Rogue",ico:"🗡️",col:"#ca8a04",ring:"#fde047",hp:32,move:3,range:1,atkDmg:13,shoveDist:1,shoveRng:1,specName:"Blink",specIco:"⚡",specCost:2,specDesc:"Teleport up to 3 tiles over traps"}
};
const TRQ_CLASS_LIST=["knight","archer","mage","rogue"];

const TRQ_TRAPS={
  spring:{id:"spring",name:"Spring Pad",ico:"🌀",dir:true,desc:"Launches heroes/TNT 3 tiles!",pocket:true},
  crossbow:{id:"crossbow",name:"Auto-Crossbow",ico:"🏹",dir:true,desc:"Red laser lane · fires each round!",pocket:false},
  saw:{id:"saw",name:"Track Sawblade",ico:"⚙️",dir:true,desc:"Patrols rail · 15 DMG + knockback!",pocket:false},
  portal:{id:"portal",name:"Linked Portals",ico:"🔵",dir:false,pair:true,desc:"Place Blue & Orange warp pads!",pocket:false},
  spikes:{id:"spikes",name:"Spike Plate",ico:"🔺",dir:false,desc:"14 DMG & stops movement!",pocket:true},
  tnt:{id:"tnt",name:"TNT Barrel",ico:"🧨",dir:false,blocking:true,desc:"Push or shoot for 3x3 18 DMG blast!",pocket:true},
  wall:{id:"wall",name:"Spike Barricade",ico:"🪵",dir:false,blocking:true,desc:"Blocks shots · +8 shove crash DMG!",pocket:true},
  ice:{id:"ice",name:"Ice Patch",ico:"🧊",dir:false,desc:"Slides heroes 1 extra tile!",pocket:false},
  bomb:{id:"bomb",name:"Demolition Bomb",ico:"💣",dir:false,demo:true,desc:"Clears traps in a 2x2 area!",pocket:false}
};

const TRQ_MAPS={
  meadow:{
    id:"meadow",name:"Meadow Clearing",ico:"🌿",
    desc:"Classic sunlit grass arena with 2 stepped hills & open center.",
    hills:[[1,2],[1,3],[2,2],[2,3],[6,5],[6,6],[7,5],[7,6]],
    grass:[[3,4],[4,3],[4,5],[5,4]],
    initTraps:[
      {type:"wall",r:3,c:2,hp:24},{type:"wall",r:5,c:6,hp:24},
      {type:"tnt",r:4,c:4,hp:10}
    ]
  },
  peaks:{
    id:"peaks",name:"Twin Peaks",ico:"⛰️",
    desc:"Opposing hilltop fortresses flanking a narrow ambush valley.",
    hills:[[1,1],[1,2],[2,1],[2,2],[6,6],[6,7],[7,6],[7,7],[1,6],[2,6],[6,2],[7,2]],
    grass:[[4,2],[4,6],[2,4],[6,4]],
    initTraps:[
      {type:"wall",r:3,c:4,hp:24},{type:"wall",r:5,c:4,hp:24}
    ]
  },
  plateau:{
    id:"plateau",name:"King's Plateau",ico:"👑",
    desc:"Giant raised central hill — fight for high-ground domination!",
    hills:[[3,3],[3,4],[3,5],[4,3],[4,4],[4,5],[5,3],[5,4],[5,5]],
    grass:[[1,4],[7,4],[4,1],[4,7]],
    initTraps:[
      {type:"tnt",r:2,c:4,hp:10},{type:"tnt",r:6,c:4,hp:10}
    ]
  }
};
const TRQ_MAP_LIST=["meadow","peaks","plateau"];
const TRQ_SPAWNS=[[7,1],[1,1],[1,7],[7,7]];

let trqScreen="";
let trqOff=null;
let trqRoom="",trqHost=false,trqMeta={},trqPlayers={},trqState=null,trqUn=[];
let trqHostBusy=false,trqDirectDenied=false,trqProcessedActs=new Set();
let trqBusy=false,trqErr="",trqJoinCode="",trqRulesOpen=false;
let trqAiTimer=null,trqAuthTimer=null,trqRaf=0;
let trqLastEvSeq=0;

let trqActMode="move";
let trqSelDraftIdx=0;
let trqPlaceDir=1;
let trqPocketType="spikes";
let trqPortalFirst=null;
let trqHoverTile=null;

let trqCam={x:0,y:0,zoom:1,dragging:false,dragMoved:false,sx:0,sy:0,cx:0,cy:0,pinchDist:0,pinchZoom:1};
let trqVisPos={};
let trqFx={floats:[],parts:[],beams:[],shake:0,t:0};
let trqTilePolys=[];
let trqCanvasBound=null;
let trqDecorCache=null;

let trqSetup={
  mode:"ai",
  gameMode:"lms",
  mapId:"meadow",
  targetPts:6,
  aiCount:3,
  myClass:"archer",
  passNames:["Player 1","Player 2","Player 3","Player 4"],
  passClasses:["archer","knight","mage","rogue"],
  passCount:4
};

function trqR(sub){return ref(db,"rooms/"+trqRoom+"/"+sub)}
function trqShuf(arr){return CHIF.utils.shuffle(arr);}
function trqInBounds(r,c){return r>=0&&r<TRQ_GRID&&c>=0&&c<TRQ_GRID}
function trqDist(r1,c1,r2,c2){return Math.abs(r1-r2)+Math.abs(c1-c2)}
function trqCheb(r1,c1,r2,c2){return Math.max(Math.abs(r1-r2),Math.abs(c1-c2))}
function trqArr(v){return Array.isArray(v)?v:(v&&typeof v==="object"?Object.values(v):[])}

function trqNormState(st){
  if(!st||typeof st!=="object")return st;
  st.order=trqArr(st.order);
  st.traps=trqArr(st.traps);
  st.chests=trqArr(st.chests);
  st.draftBox=trqArr(st.draftBox);
  st.draftOrder=trqArr(st.draftOrder);
  st.log=trqArr(st.log);
  st.heroes=st.heroes||{};
  st.scores=st.scores||{};
  return st;
}

function trqMapElev(mapId,r,c){
  const m=TRQ_MAPS[mapId]||TRQ_MAPS.meadow;
  for(const [hr,hc] of m.hills)if(hr===r&&hc===c)return 1;
  return 0;
}
function trqIsTallGrass(mapId,r,c){
  const m=TRQ_MAPS[mapId]||TRQ_MAPS.meadow;
  for(const [gr,gc] of (m.grass||[]))if(gr===r&&gc===c)return true;
  return false;
}
function trqIsStormTile(st,r,c){
  const ring=st.stormRing||0;
  if(ring<=0)return false;
  return r<ring||c<ring||r>=TRQ_GRID-ring||c>=TRQ_GRID-ring;
}
function trqHeroAt(st,r,c,ignoreId=""){
  for(const id of st.order){
    if(id===ignoreId)continue;
    const h=st.heroes[id];
    if(h&&h.alive&&h.r===r&&h.c===c)return h;
  }
  return null;
}
function trqTrapAt(st,r,c){
  return (st.traps||[]).find(t=>t&&t.r===r&&t.c===c&&!t.dead)||null;
}
function trqChestAt(st,r,c){
  return (st.chests||[]).find(ch=>ch&&ch.r===r&&ch.c===c&&!ch.taken)||null;
}
function trqIsBlocking(st,r,c,ignoreHeroId=""){
  if(!trqInBounds(r,c))return true;
  if(trqHeroAt(st,r,c,ignoreHeroId))return true;
  const t=trqTrapAt(st,r,c);
  if(t&&(t.type==="wall"||t.type==="tnt"))return true;
  return false;
}

function trqStopTimers(){
  if(trqAiTimer){clearTimeout(trqAiTimer);trqAiTimer=null}
  if(trqAuthTimer){clearTimeout(trqAuthTimer);trqAuthTimer=null}
}
function trqStopCanvas(){
  CHIF.fx.stopLoop("trq");trqRaf=0;
  trqCanvasBound=null;
}
function trqStopOnline(){
  trqUn.forEach(u=>{try{u()}catch(_){}});trqUn=[];
  trqRoom="";trqHost=false;trqMeta={};trqPlayers={};trqState=null;
  trqHostBusy=false;trqDirectDenied=false;trqProcessedActs.clear();
}
function trqStopAll(){
  trqStopTimers();trqStopCanvas();trqStopOnline();
  trqScreen="";trqOff=null;trqErr="";trqRulesOpen=false;trqPortalFirst=null;
  trqHoverTile=null;trqVisPos={};trqFx={floats:[],parts:[],beams:[],shake:0,t:0};
  chifApplyGameModeClasses(false,false);
}
function trqReturnBoardHub(){
  trqStopAll();CHIF.nav.goHome();
}
function trqOpenGame(){
  trqStopAll();
  trqScreen="hub";
  trqRender();
}

function trqRollPartyBox(roundNum,nPlayers,isMatchPoint){
  const pool=["spring","crossbow","saw","portal","spikes","tnt","wall","ice","spring","crossbow","tnt","spikes"];
  const want=Math.min(7,nPlayers+2);
  const picks=[];
  if(roundNum>=2)picks.push("bomb");
  if(isMatchPoint)picks.push("tnt","crossbow");
  const sh=trqShuf(pool);
  for(const id of sh){
    if(picks.length>=want)break;
    picks.push(id);
  }
  return picks.map((type,i)=>({uid:"d"+roundNum+"_"+i+"_"+((Math.random()*999)|0),type,taken:false}));
}

function trqSpawnChests(st,count){
  const spots=[[4,4],[2,6],[6,2],[2,2],[6,6],[4,1],[4,7],[1,4],[7,4],[3,4],[5,4]];
  const sh=trqShuf(spots);
  let placed=0;
  for(const [r,c] of sh){
    if(placed>=count)break;
    if(trqHeroAt(st,r,c))continue;
    if(trqChestAt(st,r,c))continue;
    const t=trqTrapAt(st,r,c);
    if(t&&(t.type==="wall"||t.type==="tnt"))continue;
    st.chests.push({id:"ch"+(st.evSeq++)+"_"+placed,r,c,taken:false});
    placed++;
  }
}

function trqCreateMatchState(players,opts){
  const mapId=TRQ_MAPS[opts.mapId]?opts.mapId:"meadow";
  const m=TRQ_MAPS[mapId];
  const order=players.map(p=>p.id);
  const heroes={};
  const scores={};
  players.forEach((p,i)=>{
    const cls=TRQ_CLASSES[p.cls]?p.cls:TRQ_CLASS_LIST[i%4];
    const cDef=TRQ_CLASSES[cls];
    const sp=TRQ_SPAWNS[i%4];
    heroes[p.id]={
      id:p.id,name:p.name||("Hero "+(i+1)),photo:p.photo||"",ai:Boolean(p.ai),
      cls,r:sp[0],c:sp[1],hp:cDef.hp,maxHp:cDef.hp,shield:0,ap:3,maxAp:3,
      alive:true,overwatch:false,pocketUsed:false,chests:0,kills:0,trapKills:0
    };
    scores[p.id]=0;
  });
  const initTraps=(m.initTraps||[]).map((t,i)=>({
    id:"t0_"+i,type:t.type,r:t.r,c:t.c,dir:t.dir||0,owner:"",hp:t.hp||24,armed:true,dead:false
  }));
  const st={
    game:"trapquest",
    mapId,
    gameMode:opts.gameMode==="treasure"?"treasure":"lms",
    targetPts:+opts.targetPts||6,
    isPass:Boolean(opts.isPass),
    round:1,
    turnNum:1,
    stormRing:0,
    phase:"draft",
    order,
    heroes,
    scores,
    traps:initTraps,
    chests:[],
    draftBox:trqRollPartyBox(1,order.length,false),
    draftOrder:[...order],
    draftIdx:0,
    turnIdx:0,
    firstBlood:false,
    roundSummary:null,
    winnerId:"",
    evSeq:1,
    lastEv:{seq:1,type:"start",txt:"📦 Round 1 Party Box! Pick & place a contraption!"},
    log:["📦 Round 1 Party Box opened!"],
    matchId:Date.now()
  };
  if(st.gameMode==="treasure")trqSpawnChests(st,3);
  return st;
}

function trqStartNextRound(st){
  trqNormState(st);
  st.round=(st.round||1)+1;
  st.turnNum=1;
  st.stormRing=0;
  st.firstBlood=false;
  st.roundSummary=null;
  st.traps=st.traps.filter(t=>t&&!t.dead).map(t=>({...t,armed:true}));
  st.order.forEach((id,i)=>{
    const h=st.heroes[id];
    if(!h)return;
    const cDef=TRQ_CLASSES[h.cls]||TRQ_CLASSES.knight;
    const sp=TRQ_SPAWNS[(i+st.round-1)%4];
    h.r=sp[0];h.c=sp[1];h.hp=cDef.hp;h.maxHp=cDef.hp;h.shield=0;
    h.ap=3;h.alive=true;h.overwatch=false;h.pocketUsed=false;h.chests=0;
    st.traps.forEach(t=>{if(t.r===sp[0]&&t.c===sp[1]&&(t.type==="wall"||t.type==="tnt"))t.dead=true});
  });
  st.traps=st.traps.filter(t=>!t.dead);
  st.chests=[];
  if(st.gameMode==="treasure")trqSpawnChests(st,3);
  const maxSc=Math.max(0,...st.order.map(id=>st.scores[id]||0));
  const isMP=(maxSc>=st.targetPts-3);
  const rot=st.order.slice();
  const shift=(st.round-1)%rot.length;
  st.draftOrder=rot.slice(shift).concat(rot.slice(0,shift));
  st.draftIdx=0;
  st.draftBox=trqRollPartyBox(st.round,st.order.length,isMP);
  st.phase="draft";
  st.turnIdx=0;
  trqPushEv(st,"draft","📦 Round "+st.round+" Party Box!"+(isMP?" ⚡ MATCH POINT CHAOS!":""));
}

function trqPushEv(st,type,txt,extra={}){
  st.evSeq=(st.evSeq||0)+1;
  st.lastEv={seq:st.evSeq,type,txt,...extra};
  st.log=trqArr(st.log);
  st.log.unshift(txt);
  if(st.log.length>24)st.log.length=24;
}

function trqGetReachable(st,h){
  if(!h||!h.alive||h.ap<1)return new Map();
  const cDef=TRQ_CLASSES[h.cls]||TRQ_CLASSES.knight;
  const maxSteps=cDef.move;
  const dist=new Map();
  const q=[[h.r,h.c,0]];
  dist.set(h.r+","+h.c,0);
  while(q.length){
    const [r,c,d]=q.shift();
    if(d>=maxSteps)continue;
    for(const dir of TRQ_DIRS){
      const nr=r+dir.dr,nc=c+dir.dc;
      if(!trqInBounds(nr,nc))continue;
      const key=nr+","+nc;
      if(dist.has(key))continue;
      if(trqIsBlocking(st,nr,nc,h.id))continue;
      dist.set(key,d+1);
      q.push([nr,nc,d+1]);
    }
  }
  dist.delete(h.r+","+h.c);
  return dist;
}

function trqGetAttackRange(st,h){
  const cDef=TRQ_CLASSES[h.cls]||TRQ_CLASSES.knight;
  let rng=cDef.range;
  if(rng>1&&trqMapElev(st.mapId,h.r,h.c)>0)rng+=1;
  return rng;
}

function trqHasLineOfSight(st,r1,c1,r2,c2){
  const h1=trqMapElev(st.mapId,r1,c1);
  const steps=Math.max(Math.abs(r2-r1),Math.abs(c2-c1))*2;
  if(steps<=1)return true;
  for(let i=1;i<steps;i++){
    const mr=Math.round(r1+(r2-r1)*(i/steps));
    const mc=Math.round(c1+(c2-c1)*(i/steps));
    if((mr===r1&&mc===c1)||(mr===r2&&mc===c2))continue;
    const t=trqTrapAt(st,mr,mc);
    if(t&&t.type==="wall"&&h1<=trqMapElev(st.mapId,mr,mc))return false;
  }
  return true;
}

function trqCalcAttackDmg(st,att,tgt){
  const cDef=TRQ_CLASSES[att.cls]||TRQ_CLASSES.knight;
  let dmg=cDef.atkDmg;
  const eAtt=trqMapElev(st.mapId,att.r,att.c);
  const eTgt=trqMapElev(st.mapId,tgt.r,tgt.c);
  let tag="";
  if(eAtt>eTgt){dmg=Math.round(dmg*1.25);tag="⛰️ High Ground"}
  else if(eAtt<eTgt&&cDef.range>1){dmg=Math.max(6,Math.round(dmg*0.85));tag="Uphill"}
  if(att.cls==="rogue"&&(trqIsTallGrass(st.mapId,att.r,att.c)||(trqDist(att.r,att.c,tgt.r,tgt.c)===1&&tgt.hp<tgt.maxHp))){
    dmg+=5;tag=(tag?tag+" · ":"")+"🗡️ Backstab";
  }
  return {dmg,tag};
}

function trqDamageHero(st,h,rawDmg,sourceId,isTrap,reason){
  if(!h||!h.alive)return 0;
  let dmg=Math.max(1,Math.round(rawDmg));
  if(h.shield>0){
    const abs=Math.min(h.shield,dmg);
    h.shield-=abs;
    dmg-=abs;
  }
  h.hp=Math.max(0,h.hp-dmg);
  if(h.hp<=0){
    h.alive=false;
    h.overwatch=false;
    const killer=(sourceId&&sourceId!==h.id&&st.heroes[sourceId])?st.heroes[sourceId]:null;
    if(killer){
      killer.kills=(killer.kills||0)+1;
      if(!st.firstBlood){
        st.firstBlood=true;
        st.scores[killer.id]=(st.scores[killer.id]||0)+1;
      }
      if(isTrap){
        killer.trapKills=(killer.trapKills||0)+1;
        st.scores[killer.id]=(st.scores[killer.id]||0)+1;
      }
    }
    trqPushEv(st,"ko","💀 "+h.name+" KO'd by "+(reason||"trap")+(killer&&isTrap?(" (+1 Trap Kill for "+killer.name+"!)"):""),{r:h.r,c:h.c,dmg:rawDmg});
  }
  return rawDmg;
}

function trqDetonateTNT(st,tntTrap,triggerById,depth=0){
  if(!tntTrap||tntTrap.dead||depth>6)return;
  tntTrap.dead=true;
  const {r,c}=tntTrap;
  const ownerId=triggerById||tntTrap.owner||"";
  trqPushEv(st,"boom","💥 BOOM! TNT exploded at ("+r+","+c+")!",{r,c,boom:true});
  for(const id of st.order){
    const h=st.heroes[id];
    if(h&&h.alive&&trqCheb(h.r,h.c,r,c)<=1){
      trqDamageHero(st,h,18,ownerId,true,"TNT Blast");
    }
  }
  const nearby=st.traps.filter(t=>t&&!t.dead&&trqCheb(t.r,t.c,r,c)<=1);
  for(const nt of nearby){
    if(nt.type==="wall"){nt.dead=true;}
    else if(nt.type==="tnt"){trqDetonateTNT(st,nt,ownerId,depth+1);}
  }
}

function trqCheckChestPickup(st,h){
  if(!h||!h.alive)return false;
  const ch=trqChestAt(st,h.r,h.c);
  if(!ch)return false;
  ch.taken=true;
  h.chests=(h.chests||0)+1;
  st.scores[h.id]=(st.scores[h.id]||0)+1;
  h.hp=Math.min(h.maxHp,h.hp+6);
  trqPushEv(st,"chest","💰 "+h.name+" grabbed a Treasure Chest! ("+h.chests+"/3 · +6 HP)",{r:h.r,c:h.c});
  if(st.chests.filter(x=>!x.taken).length<2&&h.chests<3){
    trqSpawnChests(st,1);
  }
  return true;
}

function trqTriggerOverwatch(st,mover){
  if(!mover||!mover.alive)return;
  for(const id of st.order){
    if(id===mover.id)continue;
    const w=st.heroes[id];
    if(!w||!w.alive||!w.overwatch)continue;
    if(trqDist(w.r,w.c,mover.r,mover.c)<=3&&trqHasLineOfSight(st,w.r,w.c,mover.r,mover.c)){
      w.overwatch=false;
      const dmg=12+(trqMapElev(st.mapId,w.r,w.c)>trqMapElev(st.mapId,mover.r,mover.c)?3:0);
      trqPushEv(st,"beam","👁️ "+w.name+"'s Overwatch ambushed "+mover.name+" for "+dmg+"!",{r1:w.r,c1:w.c,r2:mover.r,c2:mover.c,col:"#86efac",r:mover.r,c:mover.c,dmg});
      trqDamageHero(st,mover,dmg,w.id,false,"Overwatch Ambush");
      if(!mover.alive)break;
    }
  }
}

function trqResolveTileEntry(st,h,moveDr,moveDc,causeId,depth=0){
  if(!h||!h.alive||depth>8)return;
  trqCheckChestPickup(st,h);
  const t=trqTrapAt(st,h.r,h.c);
  if(!t)return;
  const culprit=causeId||t.owner||"";
  if(t.type==="spikes"&&t.armed){
    trqPushEv(st,"trap","🔺 "+h.name+" hit Spike Plate (-14 HP)!",{r:h.r,c:h.c,dmg:14});
    trqDamageHero(st,h,14,culprit,true,"Spike Plate");
    return;
  }
  if(t.type==="saw"){
    trqPushEv(st,"trap","⚙️ "+h.name+" sliced by Sawblade (-15 HP)!",{r:h.r,c:h.c,dmg:15});
    trqDamageHero(st,h,15,culprit,true,"Track Sawblade");
    return;
  }
  if(t.type==="spring"){
    const d=TRQ_DIRS[t.dir||0];
    let tr=h.r,tc=h.c;
    for(let s=1;s<=3;s++){
      const nr=h.r+d.dr*s,nc=h.c+d.dc*s;
      if(!trqInBounds(nr,nc))break;
      if(!trqIsBlocking(st,nr,nc,h.id)){tr=nr;tc=nc;}
    }
    if(tr!==h.r||tc!==h.c){
      const fr=h.r,fc=h.c;
      h.r=tr;h.c=tc;
      trqPushEv(st,"spring","🌀 BOING! "+h.name+" launched across the arena!",{r1:fr,c1:fc,r2:tr,c2:tc,col:"#38bdf8"});
      trqResolveTileEntry(st,h,d.dr,d.dc,culprit,depth+1);
    }
    return;
  }
  if((t.type==="portalB"||t.type==="portalO")&&depth<4){
    const otherType=(t.type==="portalB"?"portalO":"portalB");
    const partner=st.traps.find(x=>x&&!x.dead&&x.pairId===t.pairId&&x.type===otherType);
    if(partner&&!trqIsBlocking(st,partner.r,partner.c,h.id)){
      const fr=h.r,fc=h.c;
      h.r=partner.r;h.c=partner.c;
      trqPushEv(st,"portal","🔵 "+h.name+" warped through Linked Portal!",{r1:fr,c1:fc,r2:partner.r,c2:partner.c,col:"#38bdf8"});
      trqCheckChestPickup(st,h);
    }
    return;
  }
  if(t.type==="ice"&&(moveDr||moveDc)){
    const nr=h.r+moveDr,nc=h.c+moveDc;
    if(trqInBounds(nr,nc)&&!trqIsBlocking(st,nr,nc,h.id)){
      h.r=nr;h.c=nc;
      trqPushEv(st,"slide","🧊 "+h.name+" slipped across the Ice!",{r:nr,c:nc});
      trqResolveTileEntry(st,h,moveDr,moveDc,culprit,depth+1);
    }
  }
}

function trqShoveUnit(st,pusher,target,dr,dc,steps){
  let moved=false;
  for(let s=0;s<steps;s++){
    if(!target.alive)break;
    const nr=target.r+dr,nc=target.c+dc;
    if(!trqInBounds(nr,nc)){
      trqPushEv(st,"hit","💥 "+target.name+" slammed into arena cliff (-8 HP)!",{r:target.r,c:target.c,dmg:8});
      trqDamageHero(st,target,8,pusher.id,false,"Cliff Slam");
      break;
    }
    const bt=trqTrapAt(st,nr,nc);
    if(bt&&bt.type==="wall"){
      trqPushEv(st,"hit","🪵 "+target.name+" slammed into Spiked Barricade (-10 HP)!",{r:nr,c:nc,dmg:10});
      trqDamageHero(st,target,10,pusher.id,true,"Spiked Barricade");
      bt.hp=(bt.hp||24)-10;if(bt.hp<=0)bt.dead=true;
      break;
    }
    if(bt&&bt.type==="tnt"){
      trqDetonateTNT(st,bt,pusher.id,0);
      break;
    }
    const otherH=trqHeroAt(st,nr,nc,target.id);
    if(otherH){
      trqPushEv(st,"hit","💥 "+target.name+" crashed into "+otherH.name+" (-6 HP each)!",{r:nr,c:nc,dmg:6});
      trqDamageHero(st,target,6,pusher.id,false,"Collision");
      trqDamageHero(st,otherH,6,pusher.id,false,"Collision");
      break;
    }
    target.r=nr;target.c=nc;moved=true;
    trqResolveTileEntry(st,target,dr,dc,pusher.id,0);
    if(target.r!==nr||target.c!==nc)break;
  }
  if(moved&&target.alive)trqTriggerOverwatch(st,target);
}

function trqShoveBarrel(st,pusher,barrel,dr,dc,steps){
  for(let s=0;s<steps;s++){
    if(barrel.dead)break;
    const nr=barrel.r+dr,nc=barrel.c+dc;
    if(!trqInBounds(nr,nc)){trqDetonateTNT(st,barrel,pusher.id,0);return}
    const hitH=trqHeroAt(st,nr,nc);
    const hitT=trqTrapAt(st,nr,nc);
    if(hitH||(hitT&&(hitT.type==="wall"||hitT.type==="tnt"||hitT.type==="spikes"||hitT.type==="saw"))){
      barrel.r=nr;barrel.c=nc;
      trqDetonateTNT(st,barrel,pusher.id,0);
      return;
    }
    barrel.r=nr;barrel.c=nc;
    if(hitT&&hitT.type==="spring"){
      const sd=TRQ_DIRS[hitT.dir||0];
      const lr=Math.max(0,Math.min(TRQ_GRID-1,nr+sd.dr*3));
      const lc=Math.max(0,Math.min(TRQ_GRID-1,nc+sd.dc*3));
      barrel.r=lr;barrel.c=lc;
      trqPushEv(st,"spring","🧨🌀 "+pusher.name+" catapulted a TNT Barrel!",{r1:nr,c1:nc,r2:lr,c2:lc,col:"#ef4444"});
      trqDetonateTNT(st,barrel,pusher.id,0);
      return;
    }
  }
  trqPushEv(st,"shove","🧨 "+pusher.name+" shoved a TNT Barrel!",{r:barrel.r,c:barrel.c});
}

function trqRunMechanicalHazards(st){
  const isOver=(st.turnNum>=5);
  const bows=st.traps.filter(t=>t&&!t.dead&&t.type==="crossbow");
  for(const bow of bows){
    const d=TRQ_DIRS[bow.dir||0];
    for(let s=1;s<TRQ_GRID;s++){
      const nr=bow.r+d.dr*s,nc=bow.c+d.dc*s;
      if(!trqInBounds(nr,nc))break;
      const h=trqHeroAt(st,nr,nc);
      if(h){
        trqPushEv(st,"beam","🏹 Crossbow Turret sniped "+h.name+" (-14 HP)!",{r1:bow.r,c1:bow.c,r2:nr,c2:nc,col:"#ef4444",r:nr,c:nc,dmg:14});
        trqDamageHero(st,h,14,bow.owner||"",true,"Auto-Crossbow");
        if(h.alive)trqShoveUnit(st,{id:bow.owner||""},h,d.dr,d.dc,1);
        break;
      }
      const ht=trqTrapAt(st,nr,nc);
      if(ht&&ht.type==="wall"){ht.hp=(ht.hp||24)-12;if(ht.hp<=0)ht.dead=true;break;}
      if(ht&&ht.type==="tnt"){trqDetonateTNT(st,ht,bow.owner||"",0);break;}
    }
  }
  const saws=st.traps.filter(t=>t&&!t.dead&&t.type==="saw");
  const sawSteps=isOver?2:1;
  for(const saw of saws){
    for(let step=0;step<sawSteps;step++){
      let d=TRQ_DIRS[saw.dir||0];
      let nr=saw.r+d.dr,nc=saw.c+d.dc;
      const blocked=!trqInBounds(nr,nc)||(trqTrapAt(st,nr,nc)?.type==="wall");
      if(blocked){
        saw.dir=((saw.dir||0)+2)%4;
        d=TRQ_DIRS[saw.dir];
        nr=saw.r+d.dr;nc=saw.c+d.dc;
      }
      if(trqInBounds(nr,nc)&&trqTrapAt(st,nr,nc)?.type!=="wall"){
        const hitT=trqTrapAt(st,nr,nc);
        if(hitT&&hitT.type==="tnt"){trqDetonateTNT(st,hitT,saw.owner||"",0);}
        if(!trqTrapAt(st,nr,nc)){saw.r=nr;saw.c=nc;}
        const h=trqHeroAt(st,saw.r,saw.c);
        if(h){
          trqPushEv(st,"trap","⚙️ Sawblade shredded "+h.name+" (-15 HP)!",{r:h.r,c:h.c,dmg:15});
          trqDamageHero(st,h,15,saw.owner||"",true,"Track Sawblade");
        }
      }
    }
  }
  if(st.turnNum>=5){
    st.stormRing=Math.min(3,Math.floor((st.turnNum-3)/2));
    for(const id of st.order){
      const h=st.heroes[id];
      if(h&&h.alive&&trqIsStormTile(st,h.r,h.c)){
        trqPushEv(st,"storm","🌩️ Storm burned "+h.name+" (-12 HP)!",{r:h.r,c:h.c,dmg:12});
        trqDamageHero(st,h,12,"",true,"Overdrive Storm");
      }
    }
  }
  st.traps=st.traps.filter(t=>t&&!t.dead);
}

function trqCheckRoundEnd(st){
  if(st.phase!=="battle")return false;
  const alive=st.order.map(id=>st.heroes[id]).filter(h=>h&&h.alive);
  let winner=null,reason="",tooHard=false;
  if(st.gameMode==="treasure"){
    const rich=alive.find(h=>(h.chests||0)>=3);
    if(rich){winner=rich;reason="💰 Collected 3 Golden Treasure Chests!";}
  }
  if(!winner){
    if(alive.length===1){winner=alive[0];reason="🏆 Last Hero Standing!";}
    else if(alive.length===0){tooHard=true;reason="💀 TOO HARD! Traps wiped everyone out — 0 Round Pts!";}
  }
  if(!winner&&!tooHard)return false;
  if(winner)st.scores[winner.id]=(st.scores[winner.id]||0)+3;
  const sorted=[...st.order].sort((a,b)=>(st.scores[b]||0)-(st.scores[a]||0));
  const topId=sorted[0];
  const topPts=st.scores[topId]||0;
  st.roundSummary={round:st.round,winnerId:winner?winner.id:"",winnerName:winner?winner.name:"",tooHard,reason};
  if(topPts>=st.targetPts&&winner){
    st.phase="match_end";
    st.winnerId=topId;
    trqPushEv(st,"win","👑 "+st.heroes[topId].name+" WINS TRAP QUEST ("+topPts+" pts)!");
  }else{
    st.phase="round_end";
    trqPushEv(st,"round_end",tooHard?reason:("🏆 "+winner.name+" wins Round "+st.round+" (+3 pts)!"));
  }
  return true;
}

function trqAdvanceBattleTurn(st){
  if(trqCheckRoundEnd(st))return;
  const n=st.order.length;
  const prevIdx=st.turnIdx;
  let wrapped=false;
  for(let step=1;step<=n;step++){
    const idx=(prevIdx+step)%n;
    if(idx<=prevIdx)wrapped=true;
    const h=st.heroes[st.order[idx]];
    if(h&&h.alive){
      if(wrapped){
        st.turnNum=(st.turnNum||1)+1;
        trqRunMechanicalHazards(st);
        if(trqCheckRoundEnd(st))return;
        if(!h.alive){trqAdvanceBattleTurn(st);return;}
      }else if(st.turnNum>=5){
        trqRunMechanicalHazards(st);
        if(trqCheckRoundEnd(st))return;
        if(!h.alive){trqAdvanceBattleTurn(st);return;}
      }
      st.turnIdx=idx;
      h.ap=h.maxAp||3;
      h.shield=Math.floor((h.shield||0)*0.5);
      trqPushEv(st,"turn","⚔️ "+h.name+"'s Turn ("+h.ap+" AP)");
      return;
    }
  }
  trqCheckRoundEnd(st);
}

function trqExecuteAction(st,act){
  trqNormState(st);
  if(!st||!act||!act.type)return false;
  if(act.type==="next-round"&&st.phase==="round_end"){
    trqStartNextRound(st);
    return true;
  }
  if(st.phase==="draft"){
    const curId=st.draftOrder[st.draftIdx];
    if(act.byId&&act.byId!==curId)return false;
    const h=st.heroes[curId];
    if(!h)return false;
    if(act.type==="draft-skip"){
      trqPushEv(st,"draft","⏭️ "+h.name+" skipped the Party Box.");
    }else if(act.type==="draft-place"){
      const item=st.draftBox[act.boxIdx];
      if(!item||item.taken)return false;
      const r=+act.r,c=+act.c;
      if(!trqInBounds(r,c))return false;
      const tDef=TRQ_TRAPS[item.type];
      if(!tDef)return false;
      if(tDef.demo){
        let cleared=0;
        st.traps.forEach(t=>{if(t&&!t.dead&&t.r>=r&&t.r<=r+1&&t.c>=c&&t.c<=c+1){t.dead=true;cleared++;}});
        st.traps=st.traps.filter(t=>!t.dead);
        item.taken=true;
        trqPushEv(st,"boom","💣 "+h.name+" blasted "+cleared+" contraption(s) away!",{r,c,boom:true});
      }else if(tDef.pair){
        const r2=+act.r2,c2=+act.c2;
        if(!trqInBounds(r2,c2)||(r===r2&&c===c2))return false;
        if(trqHeroAt(st,r,c)||trqHeroAt(st,r2,c2)||trqTrapAt(st,r,c)||trqTrapAt(st,r2,c2))return false;
        const pid="p"+st.round+"_"+st.evSeq;
        st.traps.push({id:pid+"B",type:"portalB",pairId:pid,r,c,dir:0,owner:h.id,hp:99,armed:true,dead:false});
        st.traps.push({id:pid+"O",type:"portalO",pairId:pid,r:r2,c:c2,dir:0,owner:h.id,hp:99,armed:true,dead:false});
        item.taken=true;
        trqPushEv(st,"draft","🔵🟠 "+h.name+" placed Linked Portals!",{r,c});
      }else{
        if(trqHeroAt(st,r,c)||trqTrapAt(st,r,c)||trqChestAt(st,r,c))return false;
        st.traps.push({
          id:"t"+st.round+"_"+st.evSeq,
          type:item.type,r,c,dir:((+act.dir||0)%4+4)%4,owner:h.id,
          hp:item.type==="wall"?24:10,armed:true,dead:false
        });
        item.taken=true;
        trqPushEv(st,"draft",tDef.ico+" "+h.name+" placed "+tDef.name+"!",{r,c});
      }
    }else return false;

    st.draftIdx++;
    if(st.draftIdx>=st.draftOrder.length){
      st.phase="battle";
      st.turnIdx=0;
      const firstH=st.heroes[st.order[0]];
      if(firstH)firstH.ap=firstH.maxAp||3;
      trqPushEv(st,"battle","⚔️ Round "+st.round+" FIGHT! "+firstH.name+" leads off!");
    }
    return true;
  }

  if(st.phase!=="battle")return false;
  const curId=st.order[st.turnIdx];
  if(act.byId&&act.byId!==curId)return false;
  const h=st.heroes[curId];
  if(!h||!h.alive)return false;
  const cDef=TRQ_CLASSES[h.cls]||TRQ_CLASSES.knight;

  if(act.type==="end-turn"){trqAdvanceBattleTurn(st);return true;}

  if(act.type==="move"){
    if(h.ap<1)return false;
    const r=+act.r,c=+act.c;
    const reach=trqGetReachable(st,h);
    if(!reach.has(r+","+c))return false;
    const dr=Math.sign(r-h.r),dc=Math.sign(c-h.c);
    h.r=r;h.c=c;h.ap-=1;
    trqPushEv(st,"move","👣 "+h.name+" moved.",{r,c});
    trqResolveTileEntry(st,h,dr,dc,h.id,0);
    if(h.alive)trqTriggerOverwatch(st,h);
    if(trqCheckRoundEnd(st))return true;
    if(!h.alive||h.ap<=0)trqAdvanceBattleTurn(st);
    return true;
  }

  if(act.type==="attack"){
    if(h.ap<1)return false;
    const r=+act.r,c=+act.c;
    const rng=trqGetAttackRange(st,h);
    if(trqDist(h.r,h.c,r,c)>rng||trqDist(h.r,h.c,r,c)<1)return false;
    if(rng>1&&!trqHasLineOfSight(st,h.r,h.c,r,c))return false;
    const tgtH=trqHeroAt(st,r,c,h.id);
    const tgtT=trqTrapAt(st,r,c);
    if(tgtH){
      const {dmg,tag}=trqCalcAttackDmg(st,h,tgtH);
      h.ap-=1;
      trqPushEv(st,"beam",cDef.ico+" "+h.name+" hit "+tgtH.name+" for "+dmg+(tag?(" ("+tag+")"):""),{r1:h.r,c1:h.c,r2:r,c2:c,col:cDef.ring,r,c,dmg});
      trqDamageHero(st,tgtH,dmg,h.id,false,h.name);
      if(trqCheckRoundEnd(st))return true;
      if(h.ap<=0)trqAdvanceBattleTurn(st);
      return true;
    }
    if(tgtT&&(tgtT.type==="tnt"||tgtT.type==="wall")){
      h.ap-=1;
      if(tgtT.type==="tnt"){
        trqPushEv(st,"beam",cDef.ico+" "+h.name+" shot a TNT Barrel!",{r1:h.r,c1:h.c,r2:r,c2:c,col:"#facc15"});
        trqDetonateTNT(st,tgtT,h.id,0);
      }else{
        tgtT.hp=(tgtT.hp||24)-cDef.atkDmg;
        if(tgtT.hp<=0){tgtT.dead=true;trqPushEv(st,"hit","🪵 "+h.name+" shattered a Barricade!",{r,c,dmg:cDef.atkDmg});}
        else trqPushEv(st,"hit","🪵 "+h.name+" damaged Barricade ("+tgtT.hp+" HP left)",{r,c,dmg:cDef.atkDmg});
      }
      st.traps=st.traps.filter(t=>!t.dead);
      if(trqCheckRoundEnd(st))return true;
      if(h.ap<=0)trqAdvanceBattleTurn(st);
      return true;
    }
    return false;
  }

  if(act.type==="shove"){
    if(h.ap<1)return false;
    const r=+act.r,c=+act.c;
    const d=trqDist(h.r,h.c,r,c);
    if(d<1||d>cDef.shoveRng)return false;
    const tgtH=trqHeroAt(st,r,c,h.id);
    const tgtT=trqTrapAt(st,r,c);
    const dr=Math.abs(r-h.r)>=Math.abs(c-h.c)?Math.sign(r-h.r):0;
    const dc=dr===0?Math.sign(c-h.c):0;
    if(tgtH){
      h.ap-=1;
      trqPushEv(st,"shove","✋ "+h.name+" SHOVED "+tgtH.name+"!",{r1:h.r,c1:h.c,r2:r,c2:c,col:"#fde047"});
      trqShoveUnit(st,h,tgtH,dr,dc,cDef.shoveDist);
      st.traps=st.traps.filter(t=>!t.dead);
      if(trqCheckRoundEnd(st))return true;
      if(h.ap<=0)trqAdvanceBattleTurn(st);
      return true;
    }
    if(tgtT&&tgtT.type==="tnt"){
      h.ap-=1;
      trqShoveBarrel(st,h,tgtT,dr,dc,cDef.shoveDist);
      st.traps=st.traps.filter(t=>!t.dead);
      if(trqCheckRoundEnd(st))return true;
      if(h.ap<=0)trqAdvanceBattleTurn(st);
      return true;
    }
    return false;
  }

  if(act.type==="special"){
    if(h.ap<cDef.specCost)return false;
    const r=+act.r,c=+act.c;
    if(h.cls==="knight"){
      h.ap-=cDef.specCost;
      h.shield=(h.shield||0)+14;
      trqPushEv(st,"buff","🔰 "+h.name+" raised Iron Bastion (+14 Shield)!",{r:h.r,c:h.c});
      if(h.ap<=0)trqAdvanceBattleTurn(st);
      return true;
    }
    if(h.cls==="archer"){
      h.ap-=cDef.specCost;
      h.overwatch=true;
      trqPushEv(st,"buff","👁️ "+h.name+" set an Overwatch Ambush (3-tile zone)!",{r:h.r,c:h.c});
      if(h.ap<=0)trqAdvanceBattleTurn(st);
      return true;
    }
    if(h.cls==="mage"){
      if(!trqInBounds(r,c)||trqDist(h.r,h.c,r,c)>4)return false;
      h.ap-=cDef.specCost;
      trqPushEv(st,"boom","🔥 "+h.name+" cast FIREBALL at ("+r+","+c+")!",{r1:h.r,c1:h.c,r2:r,c2:c,col:"#f97316",r,c,boom:true});
      for(const id of st.order){
        const th=st.heroes[id];
        if(th&&th.alive&&trqCheb(th.r,th.c,r,c)<=1)trqDamageHero(st,th,14,h.id,false,"Fireball");
      }
      st.traps.filter(t=>t&&!t.dead&&trqCheb(t.r,t.c,r,c)<=1).forEach(nt=>{
        if(nt.type==="wall")nt.dead=true;
        else if(nt.type==="tnt")trqDetonateTNT(st,nt,h.id,0);
      });
      st.traps=st.traps.filter(t=>!t.dead);
      if(trqCheckRoundEnd(st))return true;
      if(h.ap<=0)trqAdvanceBattleTurn(st);
      return true;
    }
    if(h.cls==="rogue"){
      if(!trqInBounds(r,c)||trqDist(h.r,h.c,r,c)>3||trqDist(h.r,h.c,r,c)<1)return false;
      if(trqIsBlocking(st,r,c,h.id))return false;
      const fr=h.r,fc=h.c;
      h.r=r;h.c=c;h.ap-=cDef.specCost;
      trqPushEv(st,"portal","⚡ "+h.name+" Shadow-Blinked!",{r1:fr,c1:fc,r2:r,c2:c,col:"#fde047"});
      trqResolveTileEntry(st,h,0,0,h.id,0);
      if(trqCheckRoundEnd(st))return true;
      if(!h.alive||h.ap<=0)trqAdvanceBattleTurn(st);
      return true;
    }
    return false;
  }

  if(act.type==="pocket"){
    if(h.ap<2||h.pocketUsed)return false;
    const r=+act.r,c=+act.c;
    const pType=act.trapType||"spikes";
    if(!TRQ_TRAPS[pType]||!TRQ_TRAPS[pType].pocket)return false;
    if(!trqInBounds(r,c)||trqDist(h.r,h.c,r,c)>2||trqDist(h.r,h.c,r,c)<1)return false;
    if(trqHeroAt(st,r,c)||trqTrapAt(st,r,c)||trqChestAt(st,r,c))return false;
    h.ap-=2;h.pocketUsed=true;
    st.traps.push({
      id:"pt"+st.round+"_"+st.evSeq,type:pType,r,c,dir:((+act.dir||0)%4+4)%4,
      owner:h.id,hp:pType==="wall"?24:10,armed:true,dead:false
    });
    trqPushEv(st,"trap",TRQ_TRAPS[pType].ico+" "+h.name+" dropped Pocket "+TRQ_TRAPS[pType].name+"!",{r,c});
    if(h.ap<=0)trqAdvanceBattleTurn(st);
    return true;
  }
  return false;
}

function trqAiPickAction(st){
  trqNormState(st);
  if(st.phase==="draft"){
    const curId=st.draftOrder[st.draftIdx];
    const h=st.heroes[curId];
    if(!h||!h.ai)return null;
    const avail=st.draftBox.map((x,i)=>({x,i})).filter(o=>!o.x.taken);
    if(!avail.length)return {type:"draft-skip",byId:curId};
    const prio=["crossbow","spring","tnt","saw","spikes","wall","portal","ice","bomb"];
    avail.sort((a,b)=>prio.indexOf(a.x.type)-prio.indexOf(b.x.type));
    const pick=avail[0];
    const tDef=TRQ_TRAPS[pick.x.type];
    if(tDef.demo){
      const existing=st.traps.find(t=>t&&!t.dead&&t.owner!==curId);
      if(existing)return {type:"draft-place",byId:curId,boxIdx:pick.i,r:Math.min(7,existing.r),c:Math.min(7,existing.c)};
      return {type:"draft-skip",byId:curId};
    }
    const open=[];
    for(let r=1;r<TRQ_GRID-1;r++){
      for(let c=1;c<TRQ_GRID-1;c++){
        if(!trqHeroAt(st,r,c)&&!trqTrapAt(st,r,c)&&!trqChestAt(st,r,c))open.push({r,c});
      }
    }
    if(open.length<2)return {type:"draft-skip",byId:curId};
    const sh=trqShuf(open);
    if(tDef.pair)return {type:"draft-place",byId:curId,boxIdx:pick.i,r:sh[0].r,c:sh[0].c,r2:sh[1].r,c2:sh[1].c};
    const spot=sh[0];
    let dir=(Math.random()*4)|0;
    if(pick.x.type==="crossbow"||pick.x.type==="spring"){
      const dr=4-spot.r,dc=4-spot.c;
      if(Math.abs(dr)>=Math.abs(dc))dir=dr<0?0:2;
      else dir=dc>0?1:3;
    }
    return {type:"draft-place",byId:curId,boxIdx:pick.i,r:spot.r,c:spot.c,dir};
  }

  if(st.phase==="battle"){
    const curId=st.order[st.turnIdx];
    const h=st.heroes[curId];
    if(!h||!h.ai||!h.alive)return null;
    const cDef=TRQ_CLASSES[h.cls]||TRQ_CLASSES.knight;
    const enemies=st.order.map(id=>st.heroes[id]).filter(x=>x&&x.alive&&x.id!==h.id);
    if(!enemies.length)return {type:"end-turn",byId:curId};

    if(trqIsStormTile(st,h.r,h.c)&&h.ap>=1){
      const reach=[...trqGetReachable(st,h).keys()].map(k=>k.split(",").map(Number));
      const safe=reach.filter(([r,c])=>!trqIsStormTile(st,r,c)&&!trqTrapAt(st,r,c));
      if(safe.length){
        safe.sort((a,b)=>trqDist(a[0],a[1],4,4)-trqDist(b[0],b[1],4,4));
        return {type:"move",byId:curId,r:safe[0][0],c:safe[0][1]};
      }
    }
    if(st.gameMode==="treasure"&&h.ap>=1){
      const reach=trqGetReachable(st,h);
      for(const ch of st.chests){
        if(!ch.taken&&reach.has(ch.r+","+ch.c))return {type:"move",byId:curId,r:ch.r,c:ch.c};
      }
    }
    const atkRng=trqGetAttackRange(st,h);
    if(h.ap>=1){
      for(const t of st.traps){
        if(t&&!t.dead&&t.type==="tnt"&&trqDist(h.r,h.c,t.r,t.c)<=atkRng&&trqCheb(h.r,h.c,t.r,t.c)>1){
          if(enemies.some(e=>trqCheb(e.r,e.c,t.r,t.c)<=1))return {type:"attack",byId:curId,r:t.r,c:t.c};
        }
      }
    }
    if(h.ap>=1){
      for(const e of enemies){
        if(trqDist(h.r,h.c,e.r,e.c)<=cDef.shoveRng){
          const dr=Math.abs(e.r-h.r)>=Math.abs(e.c-h.c)?Math.sign(e.r-h.r):0;
          const dc=dr===0?Math.sign(e.c-h.c):0;
          const nr=e.r+dr,nc=e.c+dc;
          if(!trqInBounds(nr,nc)||Boolean(trqTrapAt(st,nr,nc)))return {type:"shove",byId:curId,r:e.r,c:e.c};
        }
      }
    }
    if(h.ap>=cDef.specCost){
      if(h.cls==="knight"&&h.hp<h.maxHp*0.65&&h.shield<6)return {type:"special",byId:curId,r:h.r,c:h.c};
      if(h.cls==="mage"){
        let best=null,bestCnt=0;
        for(const e of enemies){
          if(trqDist(h.r,h.c,e.r,e.c)<=4&&trqCheb(h.r,h.c,e.r,e.c)>1){
            const cnt=enemies.filter(o=>trqCheb(o.r,o.c,e.r,e.c)<=1).length;
            if(cnt>bestCnt){bestCnt=cnt;best={r:e.r,c:e.c}}
          }
        }
        if(best)return {type:"special",byId:curId,r:best.r,c:best.c};
      }
      if(h.cls==="archer"&&!h.overwatch&&enemies.every(e=>trqDist(h.r,h.c,e.r,e.c)>atkRng)){
        return {type:"special",byId:curId,r:h.r,c:h.c};
      }
    }
    if(h.ap>=1){
      const inRng=enemies.filter(e=>trqDist(h.r,h.c,e.r,e.c)<=atkRng&&(atkRng===1||trqHasLineOfSight(st,h.r,h.c,e.r,e.c)));
      if(inRng.length){
        inRng.sort((a,b)=>a.hp-b.hp);
        return {type:"attack",byId:curId,r:inRng[0].r,c:inRng[0].c};
      }
    }
    if(h.ap>=1){
      const reach=[...trqGetReachable(st,h).keys()].map(k=>k.split(",").map(Number));
      const safe=reach.filter(([r,c])=>{
        if(trqIsStormTile(st,r,c))return false;
        const t=trqTrapAt(st,r,c);
        return !t||(t.type==="ice");
      });
      if(safe.length){
        const liveChests=st.chests.filter(ch=>!ch.taken);
        const goal=(st.gameMode==="treasure"&&liveChests.length)
          ?liveChests.sort((a,b)=>trqDist(h.r,h.c,a.r,a.c)-trqDist(h.r,h.c,b.r,b.c))[0]
          :enemies.sort((a,b)=>trqDist(h.r,h.c,a.r,a.c)-trqDist(h.r,h.c,b.r,b.c))[0];
        safe.sort((a,b)=>{
          const da=trqDist(a[0],a[1],goal.r,goal.c)-(cDef.range>1?trqMapElev(st.mapId,a[0],a[1])*1.2:0);
          const db=trqDist(b[0],b[1],goal.r,goal.c)-(cDef.range>1?trqMapElev(st.mapId,b[0],b[1])*1.2:0);
          return da-db;
        });
        return {type:"move",byId:curId,r:safe[0][0],c:safe[0][1]};
      }
    }
    return {type:"end-turn",byId:curId};
  }
  return null;
}

function trqScheduleAiIfNeeded(){
  if(trqAiTimer){clearTimeout(trqAiTimer);trqAiTimer=null}
  if(trqScreen!=="off-play"||!trqOff)return;
  const st=trqOff;
  if(st.phase!=="draft"&&st.phase!=="battle")return;
  const curId=(st.phase==="draft")?st.draftOrder[st.draftIdx]:st.order[st.turnIdx];
  const h=st.heroes[curId];
  if(!h||!h.ai)return;
  trqAiTimer=setTimeout(()=>{
    trqAiTimer=null;
    if(trqScreen!=="off-play"||!trqOff)return;
    const act=trqAiPickAction(trqOff);
    if(act&&trqExecuteAction(trqOff,act)){
      trqTriggerFxFromState(trqOff);
      trqRender();
      trqScheduleAiIfNeeded();
    }
  },520);
}

function trqTriggerFxFromState(st){
  if(!st||!st.lastEv||st.lastEv.seq<=trqLastEvSeq)return;
  trqLastEvSeq=st.lastEv.seq;
  const ev=st.lastEv;
  if(ev.type==="boom"){
    window.CHIF_SFX?.play("bbBoom");
    trqFx.shake=14;
    if(ev.r!=null)trqSpawnParticles(ev.r,ev.c,"#f97316",26);
    if(ev.r!=null)trqSpawnParticles(ev.r,ev.c,"#fde047",16);
  }else if(ev.type==="ko"){
    window.CHIF_SFX?.play("pkKo");
    trqFx.shake=10;
    if(ev.r!=null)trqSpawnParticles(ev.r,ev.c,"#ef4444",22);
    if(ev.r!=null)trqFx.floats.push({r:ev.r,c:ev.c,txt:"💀 KO!",col:"#fca5a5",life:1.3});
  }else if(ev.type==="beam"||ev.type==="hit"){
    window.CHIF_SFX?.play("pkHit");
    trqFx.shake=5;
    if(ev.r1!=null&&ev.r2!=null)trqFx.beams.push({r1:ev.r1,c1:ev.c1,r2:ev.r2,c2:ev.c2,col:ev.col||"#fde047",life:0.45});
    if(ev.r!=null&&ev.dmg)trqFx.floats.push({r:ev.r,c:ev.c,txt:"-"+ev.dmg,col:"#fecaca",life:1.05});
    if(ev.r!=null)trqSpawnParticles(ev.r,ev.c,ev.col||"#fde047",12);
  }else if(ev.type==="spring"||ev.type==="portal"){
    window.CHIF_SFX?.play("swoosh");
    if(ev.r1!=null&&ev.r2!=null)trqFx.beams.push({r1:ev.r1,c1:ev.c1,r2:ev.r2,c2:ev.c2,col:ev.col||"#38bdf8",arc:true,life:0.55});
    if(ev.r2!=null)trqSpawnParticles(ev.r2,ev.c2,ev.col||"#38bdf8",14);
  }else if(ev.type==="trap"||ev.type==="storm"){
    window.CHIF_SFX?.play("wsHit");
    trqFx.shake=7;
    if(ev.r!=null&&ev.dmg)trqFx.floats.push({r:ev.r,c:ev.c,txt:"-"+ev.dmg,col:"#f87171",life:1.1});
    if(ev.r!=null)trqSpawnParticles(ev.r,ev.c,"#ef4444",14);
  }else if(ev.type==="chest"){
    window.CHIF_SFX?.play("coin");
    if(ev.r!=null)trqFx.floats.push({r:ev.r,c:ev.c,txt:"💰 +1!",col:"#fef08a",life:1.2});
    if(ev.r!=null)trqSpawnParticles(ev.r,ev.c,"#facc15",18);
  }else if(ev.type==="buff"){
    window.CHIF_SFX?.play("pkHeal");
    if(ev.r!=null)trqSpawnParticles(ev.r,ev.c,"#7dd3fc",14);
  }else if(ev.type==="move"||ev.type==="slide"){
    window.CHIF_SFX?.play("hop");
  }else if(ev.type==="draft"){
    window.CHIF_SFX?.play("woodMove");
    if(ev.r!=null)trqSpawnParticles(ev.r,ev.c,"#fde047",10);
  }else if(ev.type==="win"||ev.type==="round_end"){
    window.CHIF_SFX?.play("fanfare");
  }
}

function trqSpawnParticles(r,c,col,count){
  for(let i=0;i<count;i++){
    const a=Math.random()*Math.PI*2;
    const sp=0.4+Math.random()*2.2;
    trqFx.parts.push({r,c,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-1.2,vz:1+Math.random()*2.5,col,sz:2.5+Math.random()*3.5,life:0.55+Math.random()*0.4});
  }
}

function trqStartOffline(){
  trqStopTimers();
  const isPass=(trqSetup.mode==="pass");
  const meName=(typeof H.savedProfile!=="undefined"&&H.savedProfile?.name)?H.savedProfile.name:"You";
  const mePhoto=(typeof H.savedProfile!=="undefined"&&H.savedProfile?.photo)?H.savedProfile.photo:"";
  let players=[];
  if(isPass){
    const cnt=Math.max(2,Math.min(4,+trqSetup.passCount||4));
    for(let i=0;i<cnt;i++){
      const nm=String(trqSetup.passNames[i]||"").trim()||("Player "+(i+1));
      players.push({id:"p"+i,name:nm,photo:i===0?mePhoto:"",cls:trqSetup.passClasses[i]||TRQ_CLASS_LIST[i%4],ai:false});
    }
  }else{
    const aiNames=["Nova","Milo","Kira"];
    const remCls=TRQ_CLASS_LIST.filter(x=>x!==trqSetup.myClass);
    players=[{id:"me",name:meName,photo:mePhoto,cls:trqSetup.myClass||"archer",ai:false}];
    const cnt=Math.max(1,Math.min(3,+trqSetup.aiCount||3));
    for(let i=0;i<cnt;i++){
      players.push({id:"ai"+i,name:aiNames[i],photo:"",cls:remCls[i%remCls.length],ai:true});
    }
  }
  trqOff=trqCreateMatchState(players,{
    mapId:trqSetup.mapId,gameMode:trqSetup.gameMode,targetPts:trqSetup.targetPts,isPass
  });
  trqLastEvSeq=0;trqActMode="move";trqSelDraftIdx=0;trqPortalFirst=null;trqErr="";
  trqCam={x:0,y:0,zoom:1,dragging:false,dragMoved:false,sx:0,sy:0,cx:0,cy:0,pinchDist:0,pinchZoom:1};
  trqVisPos={};
  trqScreen="off-play";
  window.CHIF_SFX?.play("start");
  trqRender();
  trqScheduleAiIfNeeded();
}

async function trqOnCreate(){
  if(!H.uid)throw Error("Signing in — wait 1 second and tap again.");
  const p=await getProfile();
  let code=CHIF.utils.roomCode();
  while((await get(ref(db,"rooms/"+code+"/meta"))).exists()){
    code=CHIF.utils.roomCode();
  }
  await set(ref(db,"rooms/"+code+"/meta"),{
    gameType:"trapquest",hostUid:H.uid,mapId:trqSetup.mapId||"meadow",
    gameMode:trqSetup.gameMode||"lms",targetPts:trqSetup.targetPts||6,
    classes:{[H.uid]:trqSetup.myClass||"archer"},createdAt:Date.now()
  });
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  await set(ref(db,"rooms/"+code+"/bgState"),{
    hostUid:H.uid,game:"trapquest",phase:"waiting",matchId:Date.now()
  });
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("trapquest",code,true,p);
  try{if(typeof chifStatsTrackRoom==="function")chifStatsTrackRoom("trapquest","create")}catch(_){}
  await trqOnSync(code,true);
}

async function trqOnJoin(rawCode){
  const domVal=document.getElementById("trq-join-code")?.value||"";
  const code=String(rawCode||domVal||trqJoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  return await chifSmartDirectJoin(code,"trapquest");
}

function trqOnActiveIds(){
  return Object.keys(trqPlayers||{}).filter(id=>trqPlayers[id]&&!trqPlayers[id].spectator);
}

async function trqHostStartMatch(){
  if(!trqRoom||!trqHost)return;
  const ids=trqOnActiveIds();
  if(ids.length<2){trqErr="Need at least 2 heroes in the room to start Trap Quest.";trqRender();return}
  if(ids.length>4){trqErr="Max 4 players in Trap Quest.";trqRender();return}
  const clsMap=trqMeta.classes||{};
  const pls=ids.map((id,i)=>({
    id,name:trqPlayers[id]?.name||("Hero "+(i+1)),photo:trqPlayers[id]?.photo||"",
    cls:clsMap[id]||TRQ_CLASS_LIST[i%4],ai:false
  }));
  const st=trqCreateMatchState(pls,{
    mapId:trqMeta.mapId||"meadow",
    gameMode:trqMeta.gameMode||"lms",
    targetPts:+trqMeta.targetPts||6,
    isPass:false
  });
  st.hostUid=H.uid;
  trqProcessedActs.clear();
  await set(trqR("trqAction"),null);
  await set(trqR("bgState"),st);
}

async function trqOnSendAction(payload){
  if(!trqRoom||!H.uid)return;
  const actId=H.uid.slice(0,6)+"_"+Date.now()+"_"+(Math.random()*999|0);
  const act={...payload,byId:H.uid,ts:Date.now()};
  if((!trqDirectDenied||trqHost)&&!trqHostBusy&&trqState&&trqState.phase&&trqState.phase!=="waiting"){
    try{await trqHostProcessQueue({[actId]:act},true);return}
    catch(e){if(chifIsPermErr(e))trqDirectDenied=true;else throw e}
  }
  await update(trqR("trqAction"),{[actId]:act});
}

function trqScheduleAuthority(q){
  if(trqAuthTimer){clearTimeout(trqAuthTimer);trqAuthTimer=null}
  if(!trqRoom||!q)return;
  const entries=Object.entries(q).filter(([k,v])=>v&&!trqProcessedActs.has(k));
  if(!entries.length)return;
  const minePending=entries.some(([,v])=>v?.byId===H.uid);
  const delay=trqHost?0:(minePending?300:(680+chifUidJitterMs()));
  trqAuthTimer=setTimeout(()=>{
    trqAuthTimer=null;
    trqHostProcessQueue(q,false).catch(e=>{if(!chifIsPermErr(e))console.warn("trq auth",e)});
  },delay);
}

async function trqHostProcessQueue(q,isDirect){
  if(!trqRoom||!q||trqHostBusy)return;
  const entries=Object.entries(q).filter(([k,v])=>v&&!trqProcessedActs.has(k)).sort((a,b)=>(a[1].ts||0)-(b[1].ts||0));
  if(!entries.length)return;
  trqHostBusy=true;
  try{
    const st=trqNormState(JSON.parse(JSON.stringify(trqState||{})));
    if(!st.phase||st.phase==="waiting"||st.phase==="closed")return;
    let changed=false;
    for(const [actId,act] of entries){
      trqProcessedActs.add(actId);
      if(!isDirect){try{await remove(trqR("trqAction/"+actId))}catch(_){}}
      if(trqExecuteAction(st,act))changed=true;
    }
    if(changed)await set(trqR("bgState"),st);
  }finally{trqHostBusy=false}
}

async function trqOnSync(code,isHost){
  trqStopTimers();trqStopOnline();
  trqRoom=code;trqHost=isHost;trqErr="";trqLastEvSeq=0;trqPortalFirst=null;trqProcessedActs.clear();
  trqScreen="on-lobby";
  trqUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="trapquest"){trqOpenGame();return}
    trqMeta=s.val()||{};trqHost=(trqMeta.hostUid===H.uid);
    queueDraw("trq",trqRender);
  }));
  trqUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    trqPlayers=chifActivePlayersMap(s.val());
    queueDraw("trq",trqRender);
  }));
  trqUn.push(onValue(ref(db,"rooms/"+code+"/trqAction"),s=>{
    const q=s.val();
    if(q&&trqRoom)trqScheduleAuthority(q);
  }));
  trqUn.push(onValue(ref(db,"rooms/"+code+"/bgState"),s=>{
    if(!s.exists()){trqScreen="on-lobby";queueDraw("trq",trqRender);return}
    const st=trqNormState(s.val()||{});
    trqState=st;
    if(st.phase==="closed"){
      clearSession();trqStopOnline();trqOpenGame();trqErr="Host closed the Trap Quest room.";trqRender();return;
    }
    if(st.phase==="waiting"){
      trqScreen="on-lobby";
    }else{
      trqScreen="on-play";
      trqPortalFirst=null;
      trqTriggerFxFromState(st);
    }
    queueDraw("trq",trqRender);
  }));
}

async function trqOnLeave(){
  const wasHost=trqHost,rCode=trqRoom;
  clearSession();stopPresence();trqStopAll();
  if(rCode){
    try{
      if(wasHost)await update(ref(db,"rooms/"+rCode+"/bgState"),{phase:"closed"});
      await remove(ref(db,"rooms/"+rCode+"/players/"+H.uid));
    }catch(_){}
  }
  trqReturnBoardHub();
}

function trqActiveState(){
  if(trqScreen==="off-play"&&trqOff)return {st:trqOff,online:false};
  if(trqScreen==="on-play"&&trqState)return {st:trqState,online:true};
  return null;
}

function trqMyHeroId(st,online){
  if(!st)return "";
  if(online)return H.uid;
  if(st.isPass)return st.phase==="draft"?st.draftOrder[st.draftIdx]:st.order[st.turnIdx];
  return "me";
}

async function trqDispatch(act){
  const ctx=trqActiveState();
  if(!ctx)return;
  const {st,online}=ctx;
  if(online){
    await trqOnSendAction(act);
  }else{
    if(trqExecuteAction(st,act)){
      trqPortalFirst=null;
      trqTriggerFxFromState(st);
      if(st.phase==="draft"){
        const nxt=st.draftBox.findIndex(x=>x&&!x.taken);
        if(nxt>=0)trqSelDraftIdx=nxt;
      }
      trqRender();
      trqScheduleAiIfNeeded();
    }
  }
}

function trqGetDecor(){
  if(trqDecorCache)return trqDecorCache;
  const items=[];
  const ring=[
    [-2.4,1.2,"tree",1.1],[-2.2,4.1,"tree",1.25],[-2.3,7.0,"tree",1.05],
    [-1.4,-1.2,"tree",1.15],[1.1,-2.2,"tree",1.2],[4.2,-2.3,"tree",1.05],[7.3,-2.1,"tree",1.15],
    [10.2,1.4,"tree",1.1],[10.4,4.6,"tree",1.2],[10.1,7.5,"tree",1.0],
    [1.3,10.2,"tree",1.15],[4.4,10.4,"tree",1.25],[7.4,10.1,"tree",1.1],
    [-1.4,3.0,"rock",0.9],[-1.3,6.2,"rock",1.1],[3.0,-1.4,"rock",1.0],[6.4,-1.3,"rock",0.85],
    [9.3,2.8,"rock",1.0],[9.4,6.4,"rock",0.9],[2.6,9.5,"rock",1.1],[6.1,9.4,"rock",0.95],
    [-1.2,8.1,"tree",0.95],[8.8,-1.2,"tree",1.0],[9.1,8.8,"tree",1.05],[-1.1,-0.1,"rock",0.8]
  ];
  ring.forEach(([r,c,k,s])=>items.push({r,c,k,s}));
  trqDecorCache=items;
  return items;
}

function trqIsoProject(r,c,elev,W,H){
  const baseTile=Math.min(W/12.8,H/8.2)*trqCam.zoom;
  const tw=baseTile*1.12;
  const th=baseTile*0.58;
  const eh=baseTile*0.30;
  const cx=W*0.5+trqCam.x;
  const cy=H*0.51+trqCam.y-(TRQ_GRID-1)*th*0.5;
  const x=cx+(c-r)*(tw*0.5);
  const y=cy+(c+r)*(th*0.5)-(elev||0)*eh;
  return {x,y,tw,th,eh};
}

function trqPtInDiamond(px,py,cx,cy,hw,hh){
  return (Math.abs(px-cx)/hw + Math.abs(py-cy)/hh) <= 1.02;
}

function trqPickTileAt(px,py){
  for(let i=0;i<trqTilePolys.length;i++){
    const p=trqTilePolys[i];
    if(trqPtInDiamond(px,py,p.x,p.y,p.tw*0.5,p.th*0.5))return {r:p.r,c:p.c};
  }
  return null;
}

function trqDrawPine(ctx,x,y,tw,sc){
  const r=tw*0.36*sc;
  ctx.fillStyle="rgba(8,22,12,.38)";
  ctx.beginPath();ctx.ellipse(x+r*0.18,y+r*0.12,r*0.9,r*0.46,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="#6b3e1f";
  ctx.fillRect(x-r*0.18,y-r*0.45,r*0.36,r*0.55);
  const layers=[[0,-0.35,1.0,"#166534","#22c55e"],[0,-0.95,0.8,"#15803d","#4ade80"],[0,-1.48,0.55,"#16a34a","#86efac"]];
  layers.forEach(([ox,oy,m,dark,lit])=>{
    const ly=y+oy*r,lw=r*m,lh=r*0.9*m;
    ctx.fillStyle=dark;
    ctx.beginPath();ctx.moveTo(x,ly-lh);ctx.lineTo(x+lw,ly+lh*0.2);ctx.lineTo(x-lw,ly+lh*0.2);ctx.closePath();ctx.fill();
    ctx.fillStyle=lit;
    ctx.beginPath();ctx.moveTo(x,ly-lh);ctx.lineTo(x,ly+lh*0.2);ctx.lineTo(x-lw,ly+lh*0.2);ctx.closePath();ctx.fill();
  });
}

function trqDrawRock(ctx,x,y,tw,sc){
  const r=tw*0.28*sc;
  ctx.fillStyle="rgba(8,22,12,.32)";
  ctx.beginPath();ctx.ellipse(x+r*0.1,y+r*0.12,r*1.05,r*0.5,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="#64748b";
  ctx.beginPath();ctx.moveTo(x-r,y+r*0.1);ctx.lineTo(x-r*0.55,y-r*0.65);ctx.lineTo(x+r*0.45,y-r*0.55);ctx.lineTo(x+r,y+r*0.15);ctx.closePath();ctx.fill();
  ctx.fillStyle="#94a3b8";
  ctx.beginPath();ctx.moveTo(x-r,y+r*0.1);ctx.lineTo(x-r*0.55,y-r*0.65);ctx.lineTo(x+r*0.1,y-r*0.2);ctx.lineTo(x-r*0.1,y+r*0.18);ctx.closePath();ctx.fill();
}

function trqDrawTileBlock(ctx,x,y,tw,th,eh,elev,checker,isGrass,isStorm,t){
  const hw=tw*0.5,hh=th*0.5;
  const depth=(elev>0?eh*1.75:eh*0.72);
  ctx.fillStyle=isStorm?"#4c1d95":(elev>0?"#8c582b":"#7c4a21");
  ctx.beginPath();
  ctx.moveTo(x-hw,y);ctx.lineTo(x,y+hh);ctx.lineTo(x,y+hh+depth);ctx.lineTo(x-hw,y+depth);ctx.closePath();ctx.fill();
  ctx.fillStyle=isStorm?"#3b0764":(elev>0?"#663d1b":"#5a3415");
  ctx.beginPath();
  ctx.moveTo(x+hw,y);ctx.lineTo(x,y+hh);ctx.lineTo(x,y+hh+depth);ctx.lineTo(x+hw,y+depth);ctx.closePath();ctx.fill();
  let topCol=checker?"#86cc35":"#73ba2c";
  if(elev>0)topCol=checker?"#a3e635":"#8ed629";
  if(isStorm){const p=0.5+0.5*Math.sin(t*5);topCol=p>0.5?"#991b1b":"#7e22ce";}
  ctx.fillStyle=topCol;
  ctx.beginPath();
  ctx.moveTo(x,y-hh);ctx.lineTo(x+hw,y);ctx.lineTo(x,y+hh);ctx.lineTo(x-hw,y);ctx.closePath();ctx.fill();
  ctx.strokeStyle=isStorm?"rgba(248,113,113,.65)":(elev>0?"rgba(236,252,203,.55)":"rgba(22,64,20,.28)");
  ctx.lineWidth=elev>0?1.6:1;
  ctx.stroke();
  if(isGrass&&!isStorm){
    ctx.strokeStyle="#166534";ctx.lineWidth=2;
    for(let i=-1;i<=1;i++){
      const gx=x+i*tw*0.13,gy=y+(i%2)*th*0.08;
      ctx.beginPath();ctx.moveTo(gx,gy+4);ctx.lineTo(gx-4,gy-7);ctx.moveTo(gx,gy+4);ctx.lineTo(gx+3,gy-8);ctx.stroke();
    }
  }
}

function trqDrawTileHighlight(ctx,x,y,tw,th,fill,stroke,lw=2.2){
  const hw=tw*0.47,hh=th*0.47;
  ctx.fillStyle=fill;ctx.strokeStyle=stroke;ctx.lineWidth=lw;
  ctx.beginPath();
  ctx.moveTo(x,y-hh);ctx.lineTo(x+hw,y);ctx.lineTo(x,y+hh);ctx.lineTo(x-hw,y);ctx.closePath();
  ctx.fill();ctx.stroke();
}

function trqDrawTrap3D(ctx,trap,x,y,tw,th,t,alpha=1){
  ctx.save();
  ctx.globalAlpha=alpha;
  const s=tw*0.36;
  const type=trap.type;

  if(type==="spikes"){
    ctx.fillStyle="#475569";ctx.strokeStyle="#1e293b";ctx.lineWidth=1.8;
    ctx.beginPath();
    ctx.moveTo(x,y-th*0.34);ctx.lineTo(x+tw*0.34,y);ctx.lineTo(x,y+th*0.34);ctx.lineTo(x-tw*0.34,y);ctx.closePath();
    ctx.fill();ctx.stroke();
    const pts=[[0,-th*0.12],[-tw*0.14,0],[tw*0.14,0],[0,th*0.12],[0,0]];
    pts.forEach(([ox,oy])=>{
      ctx.fillStyle="#e2e8f0";ctx.strokeStyle="#334155";ctx.lineWidth=1.2;
      ctx.beginPath();ctx.moveTo(x+ox-4,y+oy+2);ctx.lineTo(x+ox,y+oy-11);ctx.lineTo(x+ox+4,y+oy+2);ctx.closePath();
      ctx.fill();ctx.stroke();
    });
  }else if(type==="ice"){
    ctx.fillStyle="rgba(56,189,248,.68)";ctx.strokeStyle="#e0f2fe";ctx.lineWidth=2;
    ctx.beginPath();
    ctx.moveTo(x,y-th*0.42);ctx.lineTo(x+tw*0.42,y);ctx.lineTo(x,y+th*0.42);ctx.lineTo(x-tw*0.42,y);ctx.closePath();
    ctx.fill();ctx.stroke();
    ctx.strokeStyle="rgba(255,255,255,.75)";ctx.lineWidth=1.6;
    ctx.beginPath();ctx.moveTo(x-tw*0.14,y-4);ctx.lineTo(x+tw*0.08,y-th*0.18);ctx.moveTo(x-tw*0.04,y+th*0.14);ctx.lineTo(x+tw*0.18,y-2);ctx.stroke();
  }else if(type==="portalB"||type==="portalO"||type==="portal"){
    const isO=(type==="portalO");
    const c1=isO?"#f97316":"#0ea5e9",c2=isO?"#fef08a":"#bae6fd";
    const pulse=1+0.08*Math.sin(t*6);
    ctx.fillStyle=c1;ctx.strokeStyle=c2;ctx.lineWidth=2.5;
    ctx.beginPath();ctx.ellipse(x,y,tw*0.32*pulse,th*0.34*pulse,0,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.strokeStyle="#fff";ctx.lineWidth=1.8;
    ctx.beginPath();ctx.ellipse(x,y,tw*0.16,th*0.17,t*2,0,Math.PI*1.5);ctx.stroke();
  }else if(type==="spring"){
    ctx.fillStyle="#1e293b";ctx.strokeStyle="#facc15";ctx.lineWidth=2;
    ctx.beginPath();ctx.ellipse(x,y+2,tw*0.28,th*0.28,0,0,Math.PI*2);ctx.fill();ctx.stroke();
    const bob=Math.sin(t*5)*1.8;
    ctx.strokeStyle="#cbd5e1";ctx.lineWidth=3;
    for(let i=0;i<3;i++){
      ctx.beginPath();ctx.ellipse(x,y-3-i*4.5+bob*0.4,tw*0.16,th*0.14,0,0,Math.PI*2);ctx.stroke();
    }
    ctx.fillStyle="#b45309";ctx.strokeStyle="#fef3c7";ctx.lineWidth=1.8;
    ctx.beginPath();
    const py=y-17+bob;
    ctx.moveTo(x,py-th*0.24);ctx.lineTo(x+tw*0.26,py);ctx.lineTo(x,py+th*0.24);ctx.lineTo(x-tw*0.26,py);ctx.closePath();
    ctx.fill();ctx.stroke();
    const d=TRQ_DIRS[trap.dir||0];
    const ax=(d.dc-d.dr)*tw*0.24,ay=(d.dc+d.dr)*th*0.24;
    ctx.strokeStyle="#38bdf8";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,py);ctx.lineTo(x+ax,py+ay);ctx.stroke();
    ctx.fillStyle="#e0f2fe";ctx.beginPath();ctx.arc(x+ax,py+ay,3.5,0,Math.PI*2);ctx.fill();
  }else if(type==="crossbow"){
    ctx.fillStyle="#334155";ctx.strokeStyle="#94a3b8";ctx.lineWidth=2;
    ctx.beginPath();ctx.ellipse(x,y+2,tw*0.27,th*0.27,0,0,Math.PI*2);ctx.fill();ctx.stroke();
    const d=TRQ_DIRS[trap.dir||0];
    const ang=Math.atan2((d.dc+d.dr)*th*0.5,(d.dc-d.dr)*tw*0.5);
    ctx.save();ctx.translate(x,y-10);ctx.rotate(ang);
    ctx.fillStyle="#92400e";ctx.strokeStyle="#451a03";ctx.lineWidth=2;
    ctx.fillRect(-10,-4,22,8);ctx.strokeRect(-10,-4,22,8);
    ctx.strokeStyle="#d97706";ctx.lineWidth=4.5;
    ctx.beginPath();ctx.moveTo(6,-14);ctx.quadraticCurveTo(15,0,6,14);ctx.stroke();
    ctx.strokeStyle="#fef08a";ctx.lineWidth=1.5;
    ctx.beginPath();ctx.moveTo(6,-13);ctx.lineTo(-4,0);ctx.lineTo(6,13);ctx.stroke();
    ctx.fillStyle="#ef4444";ctx.beginPath();ctx.arc(12,0,3.2,0,Math.PI*2);ctx.fill();
    ctx.restore();
  }else if(type==="saw"){
    const d=TRQ_DIRS[trap.dir||0];
    const rx=(d.dc-d.dr)*tw*0.36,ry=(d.dc+d.dr)*th*0.36;
    ctx.strokeStyle="#334155";ctx.lineWidth=7;ctx.lineCap="round";
    ctx.beginPath();ctx.moveTo(x-rx,y-ry);ctx.lineTo(x+rx,y+ry);ctx.stroke();
    ctx.strokeStyle="#94a3b8";ctx.lineWidth=2.5;
    ctx.beginPath();ctx.moveTo(x-rx,y-ry);ctx.lineTo(x+rx,y+ry);ctx.stroke();
    ctx.save();ctx.translate(x,y-8);ctx.rotate(t*9);
    ctx.fillStyle="#e2e8f0";ctx.strokeStyle="#1e293b";ctx.lineWidth=2;
    ctx.beginPath();
    const teeth=10,ro=s*0.56,ri=s*0.38;
    for(let i=0;i<teeth*2;i++){
      const a=i*Math.PI/teeth,rad=(i%2===0)?ro:ri;
      if(i===0)ctx.moveTo(Math.cos(a)*rad,Math.sin(a)*rad);
      else ctx.lineTo(Math.cos(a)*rad,Math.sin(a)*rad);
    }
    ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle="#f59e0b";ctx.beginPath();ctx.arc(0,0,4.5,0,Math.PI*2);ctx.fill();
    ctx.restore();
  }else if(type==="tnt"){
    const bw=tw*0.26,bh=tw*0.30;
    ctx.fillStyle="rgba(0,0,0,.35)";ctx.beginPath();ctx.ellipse(x,y+4,bw*1.1,bh*0.42,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#dc2626";ctx.strokeStyle="#450a0a";ctx.lineWidth=2.2;
    ctx.beginPath();ctx.roundRect(x-bw,y-bh+3,bw*2,bh,6);ctx.fill();ctx.stroke();
    ctx.fillStyle="#fef08a";ctx.fillRect(x-bw+1,y-bh*0.58,bw*2-2,bh*0.38);
    ctx.fillStyle="#7f1d1d";ctx.font="900 "+Math.max(8,Math.round(tw*0.14))+"px sans-serif";
    ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("TNT",x,y-bh*0.38);
    const sp=3.5+Math.sin(t*18)*1.5;
    ctx.fillStyle="#fde047";ctx.beginPath();ctx.arc(x+bw*0.3,y-bh-2,sp,0,Math.PI*2);ctx.fill();
  }else if(type==="wall"){
    ctx.fillStyle="rgba(0,0,0,.32)";ctx.beginPath();ctx.ellipse(x,y+4,tw*0.34,th*0.28,0,0,Math.PI*2);ctx.fill();
    const posts=[-0.22,-0.07,0.08,0.23];
    posts.forEach((p,idx)=>{
      const px=x+p*tw,py=y+(idx%2===0?-2:2);
      ctx.fillStyle=idx%2===0?"#92400e":"#78350f";ctx.strokeStyle="#451a03";ctx.lineWidth=1.8;
      ctx.beginPath();ctx.moveTo(px-4,py+4);ctx.lineTo(px-4,py-16);ctx.lineTo(px,py-24);ctx.lineTo(px+4,py-16);ctx.lineTo(px+4,py+4);ctx.closePath();
      ctx.fill();ctx.stroke();
    });
    ctx.fillStyle="#b45309";ctx.strokeStyle="#451a03";ctx.lineWidth=1.5;
    ctx.fillRect(x-tw*0.28,y-12,tw*0.56,6);ctx.strokeRect(x-tw*0.28,y-12,tw*0.56,6);
  }
  ctx.restore();
}

function trqDrawChest3D(ctx,x,y,tw,t){
  const bob=Math.sin(t*4)*2.2;
  const bw=tw*0.24,bh=tw*0.18;
  ctx.fillStyle="rgba(250,204,21,.28)";
  ctx.beginPath();ctx.ellipse(x,y+2,bw*1.35,bh*0.95,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="#b45309";ctx.strokeStyle="#451a03";ctx.lineWidth=2;
  ctx.beginPath();ctx.roundRect(x-bw,y-bh-4+bob,bw*2,bh*1.45,4);ctx.fill();ctx.stroke();
  ctx.fillStyle="#facc15";ctx.fillRect(x-bw,y-bh*0.35+bob,bw*2,4);
  ctx.fillStyle="#fef08a";ctx.fillRect(x-3.5,y-bh*0.5+bob,7,8);
  ctx.fillStyle="#fff";
  ctx.beginPath();ctx.arc(x+bw*0.75,y-bh-5+bob,2.2+Math.sin(t*7),0,Math.PI*2);ctx.fill();
}

function trqDrawHero3D(ctx,h,x,y,tw,th,isActive,t){
  const cDef=TRQ_CLASSES[h.cls]||TRQ_CLASSES.knight;
  const sc=tw/68;
  const bob=Math.sin(t*4.2+(h.r+h.c))*2.2*sc;
  ctx.save();
  ctx.fillStyle=isActive?"rgba(253,224,71,.34)":"rgba(0,0,0,.28)";
  ctx.strokeStyle=isActive?"#fef08a":cDef.ring;
  ctx.lineWidth=isActive?3.2:2.2;
  ctx.beginPath();ctx.ellipse(x,y+2*sc,tw*0.32,th*0.30,0,0,Math.PI*2);ctx.fill();ctx.stroke();

  const by=y-2*sc+bob;
  ctx.fillStyle=cDef.col;ctx.strokeStyle="#0f172a";ctx.lineWidth=2.2;
  ctx.beginPath();ctx.roundRect(x-12*sc,by-24*sc,24*sc,24*sc,7*sc);ctx.fill();ctx.stroke();
  ctx.fillStyle=(h.cls==="knight"||h.cls==="rogue")?cDef.col:"#fde68a";
  ctx.beginPath();ctx.arc(x,by-32*sc,10.5*sc,0,Math.PI*2);ctx.fill();ctx.stroke();

  if(h.cls==="knight"){
    ctx.fillStyle="#fde047";ctx.fillRect(x-6*sc,by-34*sc,12*sc,3.5*sc);
    ctx.fillStyle="#f8fafc";
    ctx.beginPath();ctx.moveTo(x-9*sc,by-38*sc);ctx.lineTo(x-14*sc,by-46*sc);ctx.lineTo(x-5*sc,by-41*sc);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.moveTo(x+9*sc,by-38*sc);ctx.lineTo(x+14*sc,by-46*sc);ctx.lineTo(x+5*sc,by-41*sc);ctx.closePath();ctx.fill();
    ctx.fillStyle="#facc15";ctx.beginPath();ctx.roundRect(x-18*sc,by-20*sc,9*sc,14*sc,3*sc);ctx.fill();ctx.stroke();
    ctx.fillStyle="#e2e8f0";ctx.beginPath();ctx.moveTo(x+12*sc,by-14*sc);ctx.lineTo(x+23*sc,by-30*sc);ctx.lineTo(x+17*sc,by-11*sc);ctx.closePath();ctx.fill();ctx.stroke();
  }else if(h.cls==="archer"){
    ctx.fillStyle="#15803d";
    ctx.beginPath();ctx.arc(x,by-34*sc,11*sc,Math.PI,0);ctx.lineTo(x+11*sc,by-28*sc);ctx.lineTo(x-11*sc,by-28*sc);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.strokeStyle="#d97706";ctx.lineWidth=3.2*sc;
    ctx.beginPath();ctx.arc(x+12*sc,by-16*sc,12*sc,-Math.PI*0.45,Math.PI*0.45);ctx.stroke();
    ctx.strokeStyle="#fef3c7";ctx.lineWidth=1.2*sc;
    ctx.beginPath();ctx.moveTo(x+13*sc,by-27*sc);ctx.lineTo(x+13*sc,by-5*sc);ctx.stroke();
  }else if(h.cls==="mage"){
    ctx.fillStyle="#1d4ed8";
    ctx.beginPath();ctx.moveTo(x-14*sc,by-36*sc);ctx.lineTo(x,by-54*sc);ctx.lineTo(x+14*sc,by-36*sc);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.strokeStyle="#92400e";ctx.lineWidth=3*sc;
    ctx.beginPath();ctx.moveTo(x+14*sc,by);ctx.lineTo(x+16*sc,by-34*sc);ctx.stroke();
    ctx.fillStyle="#38bdf8";ctx.beginPath();ctx.arc(x+16*sc,by-37*sc,5*sc,0,Math.PI*2);ctx.fill();
  }else if(h.cls==="rogue"){
    ctx.fillStyle="#1c1917";ctx.fillRect(x-7*sc,by-35*sc,14*sc,6*sc);
    ctx.fillStyle="#fef08a";ctx.fillRect(x-5*sc,by-33*sc,3*sc,2.2*sc);ctx.fillRect(x+2*sc,by-33*sc,3*sc,2.2*sc);
    ctx.fillStyle="#cbd5e1";
    ctx.beginPath();ctx.moveTo(x+12*sc,by-14*sc);ctx.lineTo(x+22*sc,by-20*sc);ctx.lineTo(x+14*sc,by-10*sc);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.moveTo(x-12*sc,by-14*sc);ctx.lineTo(x-22*sc,by-20*sc);ctx.lineTo(x-14*sc,by-10*sc);ctx.closePath();ctx.fill();
  }

  if(h.shield>0){
    ctx.strokeStyle="#38bdf8";ctx.fillStyle="rgba(56,189,248,.16)";ctx.lineWidth=2;
    ctx.beginPath();ctx.arc(x,by-20*sc,22*sc,0,Math.PI*2);ctx.fill();ctx.stroke();
  }

  const barY=by-52*sc;
  if(isActive){
    const ay=barY-16*sc+Math.sin(t*7)*3*sc;
    ctx.fillStyle="#4ade80";ctx.strokeStyle="#052e16";ctx.lineWidth=1.8;
    ctx.beginPath();ctx.moveTo(x-6*sc,ay-7*sc);ctx.lineTo(x+6*sc,ay-7*sc);ctx.lineTo(x,ay);ctx.closePath();ctx.fill();ctx.stroke();
  }

  const bw=Math.max(38,44*sc),bh=6.5;
  ctx.fillStyle="rgba(15,23,42,.88)";
  ctx.beginPath();ctx.roundRect(x-bw*0.5-1,barY-1,bw+2,bh+2,4);ctx.fill();
  const pct=Math.max(0,Math.min(1,h.hp/Math.max(1,h.maxHp)));
  ctx.fillStyle=pct>0.5?"#22c55e":(pct>0.25?"#facc15":"#ef4444");
  ctx.beginPath();ctx.roundRect(x-bw*0.5,barY,bw*pct,bh,3);ctx.fill();

  ctx.font="900 "+Math.max(9.5,Math.round(10.5*sc))+"px system-ui,sans-serif";
  ctx.textAlign="center";ctx.textBaseline="bottom";
  ctx.lineWidth=3;ctx.strokeStyle="rgba(15,23,42,.95)";
  const hpTxt=h.hp+"/"+h.maxHp+(h.shield>0?(" +"+h.shield):"")+(h.overwatch?" 👁️":"");
  ctx.strokeText(hpTxt,x,barY-2);
  ctx.fillStyle="#fff";ctx.fillText(hpTxt,x,barY-2);
  ctx.restore();
}

function trqDrawCanvasFrame(){
  const ctxObj=trqActiveState();
  const cv=document.getElementById("trq-canvas");
  if(!ctxObj||!cv){trqRaf=0;return false;}
  const {st,online}=ctxObj;
  trqNormState(st);
  const myId=trqMyHeroId(st,online);
  const activeId=(st.phase==="draft")?st.draftOrder[st.draftIdx]:st.order[st.turnIdx];
  const myTurn=(myId===activeId)&&!(st.heroes[activeId]?.ai);
  const actH=st.heroes[activeId];

  const dpr=Math.min(2,window.devicePixelRatio||1);
  const W=cv.clientWidth||window.innerWidth;
  const H=cv.clientHeight||window.innerHeight;
  if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){
    cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
  }
  const ctx=cv.getContext("2d");
  ctx.save();
  ctx.scale(dpr,dpr);

  trqFx.t+=0.016;
  const t=trqFx.t;
  if(trqFx.shake>0.2){
    ctx.translate((Math.random()-0.5)*trqFx.shake,(Math.random()-0.5)*trqFx.shake);
    trqFx.shake*=0.86;
  }else trqFx.shake=0;

  const bg=ctx.createRadialGradient(W*0.5,H*0.44,30,W*0.5,H*0.5,Math.max(W,H)*0.72);
  bg.addColorStop(0,"#5b9436");
  bg.addColorStop(0.55,"#3b6e28");
  bg.addColorStop(1,"#1d3b1b");
  ctx.fillStyle=bg;
  ctx.fillRect(0,0,W,H);

  const mid=trqIsoProject(4,4,0,W,H);
  const halo=ctx.createRadialGradient(mid.x,mid.y,mid.tw*1.5,mid.x,mid.y,mid.tw*6.2);
  halo.addColorStop(0,"rgba(190,242,100,.24)");
  halo.addColorStop(1,"rgba(190,242,100,0)");
  ctx.fillStyle=halo;ctx.fillRect(0,0,W,H);

  for(const id of st.order){
    const h=st.heroes[id];
    if(!h)continue;
    if(!trqVisPos[id])trqVisPos[id]={r:h.r,c:h.c};
    trqVisPos[id].r+=(h.r-trqVisPos[id].r)*0.24;
    trqVisPos[id].c+=(h.c-trqVisPos[id].c)*0.24;
  }

  const reachMap=(st.phase==="battle"&&myTurn&&trqActMode==="move"&&actH)?trqGetReachable(st,actH):new Map();
  const atkRng=(st.phase==="battle"&&actH)?trqGetAttackRange(st,actH):0;
  const cDef=actH?(TRQ_CLASSES[actH.cls]||TRQ_CLASSES.knight):TRQ_CLASSES.knight;

  const decor=trqGetDecor();
  decor.filter(d=>d.r+d.c<4).forEach(d=>{
    const p=trqIsoProject(d.r,d.c,0,W,H);
    if(d.k==="tree")trqDrawPine(ctx,p.x,p.y,p.tw,d.s);
    else trqDrawRock(ctx,p.x,p.y,p.tw,d.s);
  });

  const hitList=[];
  for(let sum=0;sum<=(TRQ_GRID-1)*2;sum++){
    for(let r=0;r<TRQ_GRID;r++){
      const c=sum-r;
      if(c<0||c>=TRQ_GRID)continue;
      const elev=trqMapElev(st.mapId,r,c);
      const p=trqIsoProject(r,c,elev,W,H);
      const storm=trqIsStormTile(st,r,c);
      trqDrawTileBlock(ctx,p.x,p.y,p.tw,p.th,p.eh,elev,(r+c)%2===0,trqIsTallGrass(st.mapId,r,c),storm,t);
      hitList.push({r,c,x:p.x,y:p.y,tw:p.tw,th:p.th});

      const key=r+","+c;
      if(st.phase==="battle"&&myTurn&&actH&&actH.alive){
        if(trqActMode==="move"&&reachMap.has(key)){
          trqDrawTileHighlight(ctx,p.x,p.y,p.tw,p.th,"rgba(56,189,248,.34)","#7dd3fc",2);
        }else if(trqActMode==="attack"&&actH.ap>=1&&trqDist(actH.r,actH.c,r,c)<=atkRng&&trqDist(actH.r,actH.c,r,c)>=1){
          const th=trqHeroAt(st,r,c,actH.id);
          const tt=trqTrapAt(st,r,c);
          if((th||(tt&&(tt.type==="tnt"||tt.type==="wall")))&&(atkRng===1||trqHasLineOfSight(st,actH.r,actH.c,r,c))){
            trqDrawTileHighlight(ctx,p.x,p.y,p.tw,p.th,"rgba(239,68,68,.38)","#fca5a5",2.4);
          }
        }else if(trqActMode==="shove"&&actH.ap>=1&&trqDist(actH.r,actH.c,r,c)<=cDef.shoveRng&&trqDist(actH.r,actH.c,r,c)>=1){
          const th=trqHeroAt(st,r,c,actH.id);
          const tt=trqTrapAt(st,r,c);
          if(th||(tt&&tt.type==="tnt")){
            trqDrawTileHighlight(ctx,p.x,p.y,p.tw,p.th,"rgba(250,204,21,.4)","#fef08a",2.4);
          }
        }else if(trqActMode==="special"&&actH.ap>=cDef.specCost){
          if(actH.cls==="mage"&&trqDist(actH.r,actH.c,r,c)<=4){
            trqDrawTileHighlight(ctx,p.x,p.y,p.tw,p.th,"rgba(249,115,22,.22)","rgba(253,186,116,.55)",1.4);
          }else if(actH.cls==="rogue"&&trqDist(actH.r,actH.c,r,c)<=3&&trqDist(actH.r,actH.c,r,c)>=1&&!trqIsBlocking(st,r,c,actH.id)){
            trqDrawTileHighlight(ctx,p.x,p.y,p.tw,p.th,"rgba(250,204,21,.34)","#fde047",2);
          }
        }else if(trqActMode==="pocket"&&actH.ap>=2&&!actH.pocketUsed&&trqDist(actH.r,actH.c,r,c)<=2&&trqDist(actH.r,actH.c,r,c)>=1&&!trqHeroAt(st,r,c)&&!trqTrapAt(st,r,c)&&!trqChestAt(st,r,c)){
          trqDrawTileHighlight(ctx,p.x,p.y,p.tw,p.th,"rgba(168,85,247,.34)","#e9d5ff",2);
        }
      }

      if(trqHoverTile&&trqHoverTile.r===r&&trqHoverTile.c===c){
        trqDrawTileHighlight(ctx,p.x,p.y,p.tw,p.th,"rgba(254,240,138,.28)","#fef08a",2.6);
      }
      if(trqPortalFirst&&trqPortalFirst.r===r&&trqPortalFirst.c===c){
        trqDrawTrap3D(ctx,{type:"portalB"},p.x,p.y,p.tw,p.th,t,0.85);
      }
    }
  }
  trqTilePolys=hitList.reverse();

  st.traps.filter(tr=>tr&&!tr.dead&&tr.type==="crossbow").forEach(bow=>{
    const d=TRQ_DIRS[bow.dir||0];
    const p1=trqIsoProject(bow.r,bow.c,trqMapElev(st.mapId,bow.r,bow.c),W,H);
    let er=bow.r,ec=bow.c;
    for(let s=1;s<TRQ_GRID;s++){
      const nr=bow.r+d.dr*s,nc=bow.c+d.dc*s;
      if(!trqInBounds(nr,nc))break;
      er=nr;ec=nc;
      const bt=trqTrapAt(st,nr,nc);
      if(bt&&(bt.type==="wall"||bt.type==="tnt"))break;
    }
    const p2=trqIsoProject(er,ec,trqMapElev(st.mapId,er,ec),W,H);
    ctx.save();
    ctx.strokeStyle="rgba(239,68,68,"+(0.62+0.25*Math.sin(t*7))+")";
    ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(p1.x,p1.y-10);ctx.lineTo(p2.x,p2.y-4);ctx.stroke();
    ctx.strokeStyle="#fecaca";ctx.lineWidth=1.2;ctx.stroke();
    ctx.restore();
  });

  const entities=[];
  st.traps.forEach(tr=>{if(tr&&!tr.dead)entities.push({kind:"trap",depth:tr.r+tr.c-0.1,obj:tr});});
  st.chests.forEach(ch=>{if(ch&&!ch.taken)entities.push({kind:"chest",depth:ch.r+ch.c,obj:ch});});
  st.order.forEach(id=>{
    const h=st.heroes[id];
    if(h&&h.alive){
      const vp=trqVisPos[id]||{r:h.r,c:h.c};
      entities.push({kind:"hero",depth:vp.r+vp.c+0.25,obj:h,vp});
    }
  });
  entities.sort((a,b)=>a.depth-b.depth);

  entities.forEach(e=>{
    if(e.kind==="trap"){
      const p=trqIsoProject(e.obj.r,e.obj.c,trqMapElev(st.mapId,e.obj.r,e.obj.c),W,H);
      trqDrawTrap3D(ctx,e.obj,p.x,p.y,p.tw,p.th,t,1);
    }else if(e.kind==="chest"){
      const p=trqIsoProject(e.obj.r,e.obj.c,trqMapElev(st.mapId,e.obj.r,e.obj.c),W,H);
      trqDrawChest3D(ctx,p.x,p.y,p.tw,t);
    }else if(e.kind==="hero"){
      const elev=trqMapElev(st.mapId,Math.round(e.vp.r),Math.round(e.vp.c));
      const p=trqIsoProject(e.vp.r,e.vp.c,elev,W,H);
      trqDrawHero3D(ctx,e.obj,p.x,p.y,p.tw,p.th,e.obj.id===activeId,t);
    }
  });

  if(trqHoverTile&&myTurn){
    const hr=trqHoverTile.r,hc=trqHoverTile.c;
    const hp=trqIsoProject(hr,hc,trqMapElev(st.mapId,hr,hc),W,H);
    if(st.phase==="draft"){
      const item=st.draftBox[trqSelDraftIdx];
      if(item&&!item.taken){
        if(item.type==="bomb"){
          for(let dr=0;dr<=1;dr++)for(let dc=0;dc<=1;dc++){
            if(trqInBounds(hr+dr,hc+dc)){
              const bp=trqIsoProject(hr+dr,hc+dc,trqMapElev(st.mapId,hr+dr,hc+dc),W,H);
              trqDrawTileHighlight(ctx,bp.x,bp.y,bp.tw,bp.th,"rgba(239,68,68,.42)","#fca5a5",2.4);
            }
          }
        }else{
          const gType=(item.type==="portal"?(trqPortalFirst?"portalO":"portalB"):item.type);
          trqDrawTrap3D(ctx,{type:gType,dir:trqPlaceDir},hp.x,hp.y,hp.tw,hp.th,t,0.72);
          if(item.type==="spring"){
            const d=TRQ_DIRS[trqPlaceDir];
            const lr=Math.max(0,Math.min(TRQ_GRID-1,hr+d.dr*3)),lc=Math.max(0,Math.min(TRQ_GRID-1,hc+d.dc*3));
            const lp=trqIsoProject(lr,lc,trqMapElev(st.mapId,lr,lc),W,H);
            ctx.save();ctx.strokeStyle="#38bdf8";ctx.lineWidth=3;ctx.setLineDash([6,5]);
            ctx.beginPath();ctx.moveTo(hp.x,hp.y-14);ctx.quadraticCurveTo((hp.x+lp.x)*0.5,Math.min(hp.y,lp.y)-54,lp.x,lp.y);ctx.stroke();ctx.restore();
          }else if(item.type==="crossbow"){
            const d=TRQ_DIRS[trqPlaceDir];
            const lr=Math.max(0,Math.min(TRQ_GRID-1,hr+d.dr*8)),lc=Math.max(0,Math.min(TRQ_GRID-1,hc+d.dc*8));
            const lp=trqIsoProject(lr,lc,trqMapElev(st.mapId,lr,lc),W,H);
            ctx.save();ctx.strokeStyle="rgba(239,68,68,.75)";ctx.lineWidth=3;ctx.setLineDash([7,5]);
            ctx.beginPath();ctx.moveTo(hp.x,hp.y-10);ctx.lineTo(lp.x,lp.y-4);ctx.stroke();ctx.restore();
          }
        }
      }
    }else if(st.phase==="battle"&&actH&&actH.alive){
      if(trqActMode==="pocket"){
        trqDrawTrap3D(ctx,{type:trqPocketType,dir:trqPlaceDir},hp.x,hp.y,hp.tw,hp.th,t,0.72);
      }else if(trqActMode==="attack"){
        const tgt=trqHeroAt(st,hr,hc,actH.id);
        if(tgt&&trqDist(actH.r,actH.c,hr,hc)<=atkRng){
          const ap=trqIsoProject(actH.r,actH.c,trqMapElev(st.mapId,actH.r,actH.c),W,H);
          ctx.save();ctx.strokeStyle="#fde047";ctx.lineWidth=3.2;ctx.setLineDash([7,5]);
          ctx.beginPath();ctx.moveTo(ap.x,ap.y-22);ctx.quadraticCurveTo((ap.x+hp.x)*0.5,Math.min(ap.y,hp.y)-64,hp.x,hp.y-18);ctx.stroke();
          const {dmg,tag}=trqCalcAttackDmg(st,actH,tgt);
          const lx=(ap.x+hp.x)*0.5,ly=Math.min(ap.y,hp.y)-46;
          ctx.fillStyle="rgba(15,23,42,.92)";ctx.beginPath();ctx.roundRect(lx-54,ly-13,108,24,8);ctx.fill();
          ctx.strokeStyle="#facc15";ctx.setLineDash([]);ctx.lineWidth=1.5;ctx.stroke();
          ctx.fillStyle="#fef08a";ctx.font="900 11px system-ui,sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";
          ctx.fillText(dmg+" DMG"+(tag?" · "+tag.split(" ")[0]:""),lx,ly-1);
          ctx.restore();
        }
      }else if(trqActMode==="special"&&actH.cls==="mage"&&trqDist(actH.r,actH.c,hr,hc)<=4){
        for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){
          if(trqInBounds(hr+dr,hc+dc)){
            const fp=trqIsoProject(hr+dr,hc+dc,trqMapElev(st.mapId,hr+dr,hc+dc),W,H);
            trqDrawTileHighlight(ctx,fp.x,fp.y,fp.tw,fp.th,"rgba(249,115,22,.46)","#fde047",2);
          }
        }
      }
    }
  }

  decor.filter(d=>d.r+d.c>=4).forEach(d=>{
    const p=trqIsoProject(d.r,d.c,0,W,H);
    if(d.k==="tree")trqDrawPine(ctx,p.x,p.y,p.tw,d.s);
    else trqDrawRock(ctx,p.x,p.y,p.tw,d.s);
  });

  trqFx.beams=trqFx.beams.filter(b=>{
    b.life-=0.016;
    if(b.life<=0)return false;
    const p1=trqIsoProject(b.r1,b.c1,trqMapElev(st.mapId,b.r1,b.c1),W,H);
    const p2=trqIsoProject(b.r2,b.c2,trqMapElev(st.mapId,b.r2,b.c2),W,H);
    ctx.save();ctx.globalAlpha=Math.min(1,b.life*2.4);
    ctx.strokeStyle=b.col;ctx.lineWidth=4.5;ctx.lineCap="round";
    ctx.beginPath();ctx.moveTo(p1.x,p1.y-16);
    if(b.arc)ctx.quadraticCurveTo((p1.x+p2.x)*0.5,Math.min(p1.y,p2.y)-68,p2.x,p2.y-12);
    else ctx.lineTo(p2.x,p2.y-14);
    ctx.stroke();ctx.restore();
    return true;
  });

  trqFx.parts=trqFx.parts.filter(pt=>{
    pt.life-=0.016;
    if(pt.life<=0)return false;
    pt.r+=pt.vx*0.025;pt.c+=pt.vy*0.025;
    const p=trqIsoProject(pt.r,pt.c,0,W,H);
    ctx.save();ctx.globalAlpha=Math.min(1,pt.life*2);
    ctx.fillStyle=pt.col;
    ctx.beginPath();ctx.arc(p.x,p.y-14-pt.vz*14*(1-pt.life),pt.sz,0,Math.PI*2);ctx.fill();
    ctx.restore();
    return true;
  });

  trqFx.floats=trqFx.floats.filter(fl=>{
    fl.life-=0.016;
    if(fl.life<=0)return false;
    const p=trqIsoProject(fl.r,fl.c,trqMapElev(st.mapId,fl.r,fl.c),W,H);
    ctx.save();ctx.globalAlpha=Math.min(1,fl.life*1.6);
    ctx.font="950 18px system-ui,sans-serif";ctx.textAlign="center";
    const fy=p.y-46-(1.3-fl.life)*28;
    ctx.lineWidth=4;ctx.strokeStyle="#0f172a";ctx.strokeText(fl.txt,p.x,fy);
    ctx.fillStyle=fl.col;ctx.fillText(fl.txt,p.x,fy);
    ctx.restore();
    return true;
  });

  ctx.restore();
}

function trqBindCanvasEvents(){
  const cv=document.getElementById("trq-canvas");
  if(!cv||trqCanvasBound===cv)return;
  trqCanvasBound=cv;
  const activePtrs=new Map();

  cv.addEventListener("pointerdown",e=>{
    cv.setPointerCapture(e.pointerId);
    activePtrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(activePtrs.size===2){
      const pts=[...activePtrs.values()];
      trqCam.pinchDist=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y);
      trqCam.pinchZoom=trqCam.zoom;
      trqCam.dragging=false;
      return;
    }
    trqCam.dragging=true;trqCam.dragMoved=false;
    trqCam.sx=e.clientX;trqCam.sy=e.clientY;
    trqCam.cx=trqCam.x;trqCam.cy=trqCam.y;
  });

  cv.addEventListener("pointermove",e=>{
    const rect=cv.getBoundingClientRect();
    const px=e.clientX-rect.left,py=e.clientY-rect.top;
    if(activePtrs.has(e.pointerId))activePtrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(activePtrs.size===2&&trqCam.pinchDist>10){
      const pts=[...activePtrs.values()];
      const nd=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y);
      trqCam.zoom=Math.max(0.62,Math.min(2.1,trqCam.pinchZoom*(nd/trqCam.pinchDist)));
      return;
    }
    if(trqCam.dragging){
      const dx=e.clientX-trqCam.sx,dy=e.clientY-trqCam.sy;
      if(Math.hypot(dx,dy)>7){trqCam.dragMoved=true;cv.classList.add("dragging");}
      if(trqCam.dragMoved){
        trqCam.x=Math.max(-340,Math.min(340,trqCam.cx+dx));
        trqCam.y=Math.max(-240,Math.min(240,trqCam.cy+dy));
      }
    }else{
      trqHoverTile=trqPickTileAt(px,py);
    }
  });

  const endPtr=e=>{
    activePtrs.delete(e.pointerId);
    const wasDrag=trqCam.dragMoved;
    trqCam.dragging=false;trqCam.dragMoved=false;cv.classList.remove("dragging");
    if(!wasDrag&&e.type==="pointerup"){
      const rect=cv.getBoundingClientRect();
      const tile=trqPickTileAt(e.clientX-rect.left,e.clientY-rect.top);
      if(tile)trqOnTileTap(tile.r,tile.c);
    }
  };
  cv.addEventListener("pointerup",endPtr);
  cv.addEventListener("pointercancel",endPtr);
  cv.addEventListener("wheel",e=>{
    e.preventDefault();
    const fac=e.deltaY>0?0.9:1.1;
    trqCam.zoom=Math.max(0.62,Math.min(2.1,trqCam.zoom*fac));
  },{passive:false});

  if(!CHIF.fx.hasLoop("trq")){trqRaf=1;CHIF.fx.loop("trq",trqDrawCanvasFrame);}
}

async function trqOnTileTap(r,c){
  const ctxObj=trqActiveState();
  if(!ctxObj)return;
  const {st,online}=ctxObj;
  const myId=trqMyHeroId(st,online);
  const activeId=(st.phase==="draft")?st.draftOrder[st.draftIdx]:st.order[st.turnIdx];
  if(myId!==activeId||st.heroes[activeId]?.ai)return;

  if(st.phase==="draft"){
    const item=st.draftBox[trqSelDraftIdx];
    if(!item||item.taken){
      const first=st.draftBox.findIndex(x=>x&&!x.taken);
      if(first<0)return;
      trqSelDraftIdx=first;
    }
    const sel=st.draftBox[trqSelDraftIdx];
    if(!sel||sel.taken)return;
    if(sel.type==="portal"){
      if(trqHeroAt(st,r,c)||trqTrapAt(st,r,c)||trqChestAt(st,r,c)){window.CHIF_SFX?.play("error");return}
      if(!trqPortalFirst){
        trqPortalFirst={r,c};
        window.CHIF_SFX?.play("tap");
        trqRender();
        return;
      }
      if(trqPortalFirst.r===r&&trqPortalFirst.c===c){trqPortalFirst=null;trqRender();return}
      await trqDispatch({type:"draft-place",boxIdx:trqSelDraftIdx,r:trqPortalFirst.r,c:trqPortalFirst.c,r2:r,c2:c});
      return;
    }
    await trqDispatch({type:"draft-place",boxIdx:trqSelDraftIdx,r,c,dir:trqPlaceDir});
    return;
  }

  if(st.phase==="battle"){
    if(trqActMode==="move")await trqDispatch({type:"move",r,c});
    else if(trqActMode==="attack")await trqDispatch({type:"attack",r,c});
    else if(trqActMode==="shove")await trqDispatch({type:"shove",r,c});
    else if(trqActMode==="special")await trqDispatch({type:"special",r,c});
    else if(trqActMode==="pocket")await trqDispatch({type:"pocket",r,c,trapType:trqPocketType,dir:trqPlaceDir});
  }
}

function trqRulesModalHtml(){
  const steps=[
    ["📦","1. Pre-Round Party Box (Ultimate Chicken Horse Style)","Before every round, each hero drafts 1 deadly contraption — Spring Catapult, Auto-Crossbow, Track Sawblade, Linked Portals, Spike Plate, TNT Barrel, Spiked Barricade, or Ice Patch — and places it onto the 3D grass grid!"],
    ["⚔️","2. 3 AP Tactical Turns (BG3 Style)","Spend 3 Action Points freely each turn: Move (1 AP), Attack (1 AP), Shove (1 AP), Class Special (2 AP), or drop a mid-battle Pocket Trap (2 AP, once per round)."],
    ["⛰️","3. High Ground & Shove Combos","Standing on a grassy hill grants +1 Range & +25% Damage! Use Shove to knock enemies or TNT Barrels onto Springs, through Portals, into Spikes, or straight into Crossbow laser lanes!"],
    ["🔄","4. Persistent Chaos & Overdrive","All traps STAY on the board between rounds! From Round 2+, Demolition Bombs appear to clear old traps. On Turn 5+, Overdrive triggers: a shrinking Storm Ring closes in and traps run at 2x speed!"],
    ["🏆","5. Modes & Scoring","Last Man Standing (+3 pts per round win) or Treasure Rush (first to 3 Golden Chests!). Bonus +1 pt for First Blood and +1 pt every time a rival dies to YOUR trap!"]
  ];
  return '<div class="idg-modal" data-trq="rules-close"><div class="idg-modal-box" onclick="event.stopPropagation()">'
    +'<div class="row"><h2>⚔️ Trap Quest Guide</h2><span style="flex:1"></span><button type="button" class="chip" data-trq="rules-close">Close</button></div>'
    +'<p class="idg-small" style="margin:4px 0 10px">Pinch or scroll to zoom, drag to pan, and tap any 3D grass square to act!</p>'
    +steps.map(([i,t,d])=>'<div class="dx-rule-step"><div class="dx-rule-num" style="background:#15803d;color:#fef08a">'+i+'</div><div><b style="display:block;font-size:13px">'+t+'</b><small style="color:#cbd5e1;font-size:11.5px">'+d+'</small></div></div>').join("")
    +'<button type="button" class="trq-btn emerald" style="width:100%;margin-top:10px" data-trq="rules-close">Back to Arena!</button>'
  +'</div></div>';
}

function trqBuildArenaHtml(st,myId,online,isHost){
  trqNormState(st);
  const activeId=(st.phase==="draft")?st.draftOrder[st.draftIdx]:st.order[st.turnIdx];
  const actH=st.heroes[activeId]||st.heroes[st.order[0]];
  const myH=st.heroes[myId]||actH;
  const myTurn=(myId===activeId)&&!(actH?.ai);
  const cDef=TRQ_CLASSES[myH?.cls]||TRQ_CLASSES.knight;
  const isOver=(st.turnNum>=5);
  const modeLbl=(st.gameMode==="treasure"?"💰 TREASURE RUSH":"⚔️ LAST MAN STANDING");

  const turnStrip='<div class="trq-turn-strip">'
    +st.order.map(id=>{
      const h=st.heroes[id];if(!h)return "";
      const cd=TRQ_CLASSES[h.cls]||TRQ_CLASSES.knight;
      const isA=(id===activeId);
      return '<div class="trq-pchip '+(isA?'act':'')+' '+(!h.alive?'dead':'')+'">'
        +'<span class="trq-pdot" style="background:'+cd.col+'">'+cd.ico+'</span>'
        +'<div><span>'+bgEsc(h.name.slice(0,9))+'</span><small>'+(st.scores[id]||0)+' pts'+(st.gameMode==="treasure"?(' · 💰'+(h.chests||0)):'')+'</small></div>'
      +'</div>';
    }).join("")
  +'</div>';

  const phaseTxt=st.phase==="draft"
    ?('📦 PARTY BOX · ROUND '+st.round)
    :(isOver?('🌩️ OVERDRIVE · TURN '+st.turnNum):('ROUND '+st.round+' · TURN '+st.turnNum));
  const phaseSub=st.phase==="draft"
    ?(myTurn?(trqPortalFirst?'Tap tile for 🟠 ORANGE Portal':'Pick trap & tap grass tile'):('Waiting for '+bgEsc(actH?.name||"Hero")+'…'))
    :(myTurn?('YOUR TURN · '+myH.ap+' AP LEFT'):(bgEsc(actH?.name||"Hero")+"'s Turn"));

  let bottomUi="";
  if(st.phase==="draft"){
    if(st.draftBox[trqSelDraftIdx]?.taken){
      const nf=st.draftBox.findIndex(x=>x&&!x.taken);
      if(nf>=0)trqSelDraftIdx=nf;
    }
    const selItem=st.draftBox[trqSelDraftIdx];
    const selDef=selItem?TRQ_TRAPS[selItem.type]:null;
    bottomUi='<div class="trq-draft-tray">'
      +'<div class="trq-draft-head">'
        +'<b>📦 Party Box — '+(myTurn?'Your Pick!':(bgEsc(actH?.name||"Hero")+' is picking…'))+'</b>'
        +'<div style="display:flex;gap:6px;align-items:center">'
          +(myTurn&&selDef?.dir?'<button type="button" class="trq-subchip on" data-trq="rotate">↻ '+TRQ_DIRS[trqPlaceDir].lbl+'</button>':'')
          +(myTurn&&trqPortalFirst?'<button type="button" class="trq-subchip" data-trq="cancel-portal">✕ Cancel Blue</button>':'')
          +(myTurn?'<button type="button" class="trq-subchip" data-trq="draft-skip">Skip</button>':'')
        +'</div>'
      +'</div>'
      +'<div class="trq-draft-items">'
        +st.draftBox.map((it,idx)=>{
          if(!it||it.taken)return "";
          const td=TRQ_TRAPS[it.type];if(!td)return "";
          return '<button type="button" class="trq-trap-card '+(idx===trqSelDraftIdx?'on':'')+'" data-trq="draft-sel" data-i="'+idx+'" '+(!myTurn?'disabled':'')+'>'
            +'<div class="tico">'+td.ico+'</div><b>'+td.name+'</b><small>'+td.desc+'</small>'
          +'</button>';
        }).join("")
      +'</div>'
    +'</div>';
  }else if(st.phase==="battle"&&myH){
    const hpPct=Math.max(0,Math.min(100,Math.round((myH.hp/Math.max(1,myH.maxHp))*100)));
    const apOrbs=[0,1,2].map(i=>'<span class="trq-ap-orb '+(i<myH.ap?'':'off')+'"></span>').join("");
    const selfSpec=(myH.cls==="knight"||myH.cls==="archer");
    const pocketBar=(myTurn&&trqActMode==="pocket")
      ?('<div class="trq-subbar">'
          +["spikes","spring","wall","tnt"].map(pt=>'<button type="button" class="trq-subchip '+(trqPocketType===pt?'on':'')+'" data-trq="pocket-type" data-v="'+pt+'">'+TRQ_TRAPS[pt].ico+' '+TRQ_TRAPS[pt].name+'</button>').join("")
          +(TRQ_TRAPS[trqPocketType]?.dir?'<button type="button" class="trq-subchip on" data-trq="rotate">↻ '+TRQ_DIRS[trqPlaceDir].lbl+'</button>':'')
        +'</div>')
      :"";
    bottomUi=pocketBar+'<div class="trq-bottom">'
      +'<div class="trq-hero-card">'
        +'<div class="trq-hero-ico" style="background:'+cDef.col+'">'+cDef.ico+'</div>'
        +'<div class="trq-hero-stat">'
          +'<b>'+bgEsc(myH.name)+' · '+cDef.short+'</b>'
          +'<div class="trq-hpbar"><i style="width:'+hpPct+'%"></i></div>'
          +'<div class="trq-ap-row"><span>'+myH.hp+'/'+myH.maxHp+(myH.shield?' +'+myH.shield+'🛡️':'')+'</span><span style="flex:1"></span>'+apOrbs+'</div>'
        +'</div>'
      +'</div>'
      +'<div class="trq-actions">'
        +'<button type="button" class="trq-abtn '+(trqActMode==="move"?'on':'')+'" data-trq="mode" data-v="move" '+(!myTurn||myH.ap<1?'disabled':'')+'><span class="ico">🥾</span><span class="lbl">Move</span><span class="cost">1 AP</span></button>'
        +'<button type="button" class="trq-abtn '+(trqActMode==="attack"?'on':'')+'" data-trq="mode" data-v="attack" '+(!myTurn||myH.ap<1?'disabled':'')+'><span class="ico">'+cDef.ico+'</span><span class="lbl">Attack</span><span class="cost">1 AP</span></button>'
        +'<button type="button" class="trq-abtn '+(trqActMode==="shove"?'on':'')+'" data-trq="mode" data-v="shove" '+(!myTurn||myH.ap<1?'disabled':'')+'><span class="ico">✋</span><span class="lbl">Shove</span><span class="cost">1 AP</span></button>'
        +'<button type="button" class="trq-abtn '+(trqActMode==="special"?'on':'')+'" data-trq="'+(selfSpec?'cast-self':'mode')+'" data-v="special" '+(!myTurn||myH.ap<cDef.specCost?'disabled':'')+'><span class="ico">'+cDef.specIco+'</span><span class="lbl">'+cDef.specName+'</span><span class="cost">'+cDef.specCost+' AP</span></button>'
        +'<button type="button" class="trq-abtn '+(trqActMode==="pocket"?'on':'')+'" data-trq="mode" data-v="pocket" '+(!myTurn||myH.ap<2||myH.pocketUsed?'disabled':'')+'><span class="ico">🧰</span><span class="lbl">'+(myH.pocketUsed?'Used':'Trap')+'</span><span class="cost">2 AP</span></button>'
        +'<button type="button" class="trq-abtn end" data-trq="end-turn" '+(!myTurn?'disabled':'')+'><span class="ico">⏳</span><span class="lbl">End</span><span class="cost">Turn</span></button>'
      +'</div>'
    +'</div>';
  }

  let ovHtml="";
  if(st.phase==="round_end"||st.phase==="match_end"){
    const sum=st.roundSummary||{};
    const isMatch=(st.phase==="match_end");
    const sorted=[...st.order].sort((a,b)=>(st.scores[b]||0)-(st.scores[a]||0));
    const canNext=(!online||isHost);
    ovHtml='<div class="trq-overlay"><div class="trq-ov-box">'
      +'<h2>'+(isMatch?('👑 '+bgEsc(st.heroes[st.winnerId]?.name||"Champion")+' Wins!'):(sum.tooHard?'💀 TOO HARD!':('🏆 '+bgEsc(sum.winnerName)+' Wins Round '+sum.round+'!')))+'</h2>'
      +'<p>'+bgEsc(sum.reason||"")+(isMatch?'':' · Traps stay on the map & the Party Box reopens!')+'</p>'
      +sorted.map((id,idx)=>{
        const h=st.heroes[id];const cd=TRQ_CLASSES[h?.cls]||TRQ_CLASSES.knight;
        return '<div class="trq-score-row '+(idx===0?'win':'')+'"><span>'+(idx===0?'👑 ':((idx+1)+'. '))+cd.ico+' '+bgEsc(h?.name||"Hero")+'</span><span>'+(st.scores[id]||0)+' / '+st.targetPts+' pts</span></div>';
      }).join("")
      +'<div style="display:grid;gap:8px;margin-top:12px">'
        +(isMatch
          ?(canNext?'<button type="button" class="trq-btn emerald" data-trq="rematch">🔄 Play New Match</button>':'<p style="margin:4px 0">Waiting for host to start a rematch…</p>')
          :(canNext?'<button type="button" class="trq-btn" data-trq="next-round">📦 Open Round '+(st.round+1)+' Party Box!</button>':'<p style="margin:4px 0">Waiting for host to open Round '+(st.round+1)+' Party Box…</p>'))
        +'<button type="button" class="trq-btn slate" data-trq="'+(online?'on-leave':'off-setup')+'">'+(online?'🚪 Leave Room':'⚙️ Setup / Menu')+'</button>'
      +'</div>'
    +'</div></div>';
  }

  return '<div class="trq-arena">'
    +'<canvas id="trq-canvas"></canvas>'
    +'<div class="trq-top">'
      +turnStrip
      +'<div class="trq-phase-banner '+(isOver?'overdrive':'')+'"><b>'+phaseTxt+'</b><span>'+phaseSub+'</span></div>'
      +'<div class="trq-mode-pill">'+modeLbl+'<small>FIRST TO '+st.targetPts+' PTS</small></div>'
    +'</div>'
    +(st.lastEv?.txt?'<div class="trq-ticker">'+bgEsc(st.lastEv.txt)+'</div>':'')
    +'<div class="trq-cam-ctrl">'
      +'<button type="button" class="trq-cam-btn" data-trq="cam-in" title="Zoom In">+</button>'
      +'<button type="button" class="trq-cam-btn" data-trq="cam-out" title="Zoom Out">−</button>'
      +'<button type="button" class="trq-cam-btn" data-trq="cam-reset" title="Center Camera">🎯</button>'
    +'</div>'
    +bottomUi
    +ovHtml
  +'</div>';
}

function trqRender(){
  if(!trqScreen)return;
  const art=window.CHIF_ART?.srcFor("trapquest")||"";
  const heroArt=art?'<img class="trq-hero-art" src="'+art+'" alt="Trap Quest">':'';
  const inGame=(trqScreen==="off-play"&&Boolean(trqOff))||(trqScreen==="on-play"&&Boolean(trqState));
  let body="";

  if(trqScreen==="hub"){
    body='<div class="trq-hero">'+heroArt
        +'<div class="trq-hero-copy"><small>3D ISOMETRIC · BG3 × PARTY BOX</small><b>Trap Quest</b><p>Build deadly Ultimate Chicken Horse contraptions onto a 3D grassy battlefield, then battle with 3-AP tactical turns, hills &amp; shove combos!</p></div>'
      +'</div>'
      +'<button type="button" class="cat-hub-btn" style="background:linear-gradient(135deg,#15803d 0%,#713f12 100%);border-color:#fde04788" data-trq="go-ai">'
        +'<span class="cg-m-ico">🤖</span><div><b>Solo vs Smart AI Arena (2–4P)</b><small>Pick your hero class, map &amp; mode — fight tactical AI trap-builders!</small></div><span style="margin-left:auto;font-size:22px">↗</span>'
      +'</button>'
      +'<button type="button" class="cat-hub-btn" style="background:linear-gradient(135deg,#b45309 0%,#7f1d1d 100%);border-color:#fde04788" data-trq="go-on-start">'
        +'<span class="cg-m-ico">🌐</span><div><b>Online 4-Player PvP (2–4P)</b><small>Live Firebase sync · Party Box drafts, 3D hills &amp; chain reactions!</small></div><span style="margin-left:auto;font-size:22px">↗</span>'
      +'</button>'
      +'<button type="button" class="cat-hub-btn" style="background:linear-gradient(135deg,#334155 0%,#1e1b4b 100%);border-color:#93c5fd66" data-trq="go-pass">'
        +'<span class="cg-m-ico">📱</span><div><b>Pass &amp; Play on 1 Device (2–4P)</b><small>Local couch tactical showdown with escalating traps every round!</small></div><span style="margin-left:auto;font-size:22px">↗</span>'
      +'</button>';
  }else if(trqScreen==="off-setup"){
    const isPass=(trqSetup.mode==="pass");
    body='<div class="trq-hero">'+heroArt
        +'<div class="trq-hero-copy"><small>'+(isPass?'PASS & PLAY ARENA':'SOLO + SMART AI ARENA')+'</small><b>Battlefield Setup</b><p>Pick your game mode, 3D terrain map, hero class &amp; rivals!</p></div>'
      +'</div>'
      +'<div class="sec"><h3><span>🏆 Game Mode</span><span>First to '+trqSetup.targetPts+' pts</span></h3>'
        +'<div class="trq-grid-cards">'
          +'<button type="button" class="trq-card-pick '+(trqSetup.gameMode==="lms"?'on':'')+'" data-trq="set-gmode" data-v="lms"><b>⚔️ Last Man Standing</b><small>Outlast rivals as traps pile up &amp; Overdrive Storm shrinks!</small></button>'
          +'<button type="button" class="trq-card-pick '+(trqSetup.gameMode==="treasure"?'on':'')+'" data-trq="set-gmode" data-v="treasure"><b>💰 Treasure Rush</b><small>Race to collect 3 Golden Chests while rigging ambush traps!</small></button>'
        +'</div>'
        +'<div class="chips" style="margin-top:8px">'
          +[4,6,9].map(p=>'<button type="button" class="chip '+(trqSetup.targetPts===p?'on':'')+'" data-trq="set-pts" data-v="'+p+'">Target: '+p+' pts</button>').join("")
        +'</div>'
      +'</div>'
      +'<div class="sec"><h3><span>🗺️ 3D Map</span></h3>'
        +'<div class="trq-grid-cards">'
          +TRQ_MAP_LIST.map(mid=>{const m=TRQ_MAPS[mid];return '<button type="button" class="trq-card-pick '+(trqSetup.mapId===mid?'on':'')+'" data-trq="set-map" data-v="'+mid+'"><b>'+m.ico+' '+m.name+'</b><small>'+m.desc+'</small></button>'}).join("")
        +'</div>'
      +'</div>'
      +(isPass
        ?('<div class="sec"><h3><span>👥 Heroes (2–4P)</span></h3>'
            +'<div class="chips" style="margin-bottom:8px">'+[2,3,4].map(n=>'<button type="button" class="chip '+(trqSetup.passCount===n?'on':'')+'" data-trq="set-pcnt" data-v="'+n+'">'+n+' Players</button>').join("")+'</div>'
            +Array.from({length:trqSetup.passCount},(_,i)=>{
              const cId=trqSetup.passClasses[i]||TRQ_CLASS_LIST[i%4];
              return '<div class="row" style="margin-bottom:6px"><input data-trq-pname="'+i+'" value="'+bgEsc(trqSetup.passNames[i]||("Player "+(i+1)))+'" placeholder="Hero '+(i+1)+'">'
                +'<button type="button" class="chip on" data-trq="cycle-pcls" data-i="'+i+'">'+TRQ_CLASSES[cId].ico+' '+TRQ_CLASSES[cId].short+'</button></div>';
            }).join("")
          +'</div>')
        :('<div class="sec"><h3><span>🦸 Your Hero Class</span></h3>'
            +'<div class="trq-grid-cards">'
              +TRQ_CLASS_LIST.map(cid=>{const c=TRQ_CLASSES[cid];return '<button type="button" class="trq-card-pick '+(trqSetup.myClass===cid?'on':'')+'" data-trq="set-cls" data-v="'+cid+'"><b>'+c.ico+' '+c.name+'</b><small>'+c.hp+' HP · '+c.move+' Move · '+c.specIco+' '+c.specName+'</small></button>'}).join("")
            +'</div>'
            +'<div class="chips" style="margin-top:8px">'+[1,2,3].map(n=>'<button type="button" class="chip '+(trqSetup.aiCount===n?'on':'')+'" data-trq="set-ai" data-v="'+n+'">'+(n+1)+'P (You + '+n+' AI)</button>').join("")+'</div>'
          +'</div>'))
      +'<button type="button" class="trq-btn emerald" style="width:100%;min-height:52px;font-size:17px" data-trq="off-start">⚔️ Launch 3D Arena!</button>';
  }else if(trqScreen==="on-start"){
    body='<div class="trq-hero">'+heroArt
        +'<div class="trq-hero-copy"><small>ONLINE 4-PLAYER PvP</small><b>Host or Join an Arena</b><p>Draft traps together from the Party Box and battle live across phones!</p></div>'
      +'</div>'
      +'<button type="button" class="trq-btn emerald" style="width:100%;min-height:52px;font-size:16.5px" data-trq="on-create" '+(trqBusy?'disabled':'')+'>'+(trqBusy?'Creating Arena…':'👑 Host New Trap Quest Room')+'</button>'
      +'<div class="sec idg-code-entry"><h3>Join a Friend’s Arena</h3><div class="row"><input id="trq-join-code" maxlength="7" value="'+bgEsc(trqJoinCode)+'" placeholder="7-CHAR CODE"><button type="button" class="chip on" style="padding:12px 16px" data-trq="on-join" '+(trqBusy?'disabled':'')+'>Join</button></div></div>';
  }else if(trqScreen==="on-lobby"){
    const ids=trqOnActiveIds();
    const clsMap=trqMeta.classes||{};
    const myCls=clsMap[H.uid]||trqSetup.myClass||"archer";
    const curMap=trqMeta.mapId||"meadow";
    const curMode=trqMeta.gameMode||"lms";
    const qrHtml=(typeof chifQrLobbyCardHtml==="function")?chifQrLobbyCardHtml(trqRoom,"Trap Quest"):('<div class="idg-code">'+bgEsc(trqRoom)+'</div>');
    body=qrHtml
      +'<div class="sec"><h3><span>👥 Arena Fighters</span><span>'+ids.length+' / 4</span></h3>'
        +ids.map((id,i)=>{
          const p=trqPlayers[id]||{};
          const c=TRQ_CLASSES[clsMap[id]||TRQ_CLASS_LIST[i%4]];
          const av=p.photo?'<img class="idg-avatar" style="width:40px;height:40px" src="'+bgEsc(p.photo)+'" alt="">':'<div class="idg-avatar" style="width:40px;height:40px;display:grid;place-items:center;font-weight:950;background:'+c.col+';color:#fff">'+c.ico+'</div>';
          return '<div class="idg-player">'+av+'<b>'+bgEsc(p.name||"Hero")+(id===trqMeta.hostUid?' 👑':'')+(id===H.uid?' (You)':'')+'</b><span style="margin-left:auto;font-size:12px;color:#fde047;font-weight:900">'+c.ico+' '+c.short+'</span></div>';
        }).join("")
      +'</div>'
      +'<div class="sec"><h3><span>🦸 Pick Your Class</span></h3>'
        +'<div class="chips">'+TRQ_CLASS_LIST.map(cid=>{const c=TRQ_CLASSES[cid];return '<button type="button" class="chip '+(myCls===cid?'on':'')+'" data-trq="on-cls" data-v="'+cid+'">'+c.ico+' '+c.short+'</button>'}).join("")+'</div>'
      +'</div>'
      +(trqHost
        ?('<div class="sec"><h3><span>🗺️ Map &amp; Mode (Host)</span></h3>'
            +'<div class="chips" style="margin-bottom:8px">'
              +'<button type="button" class="chip '+(curMode==="lms"?'on':'')+'" data-trq="on-gmode" data-v="lms">⚔️ Last Man Standing</button>'
              +'<button type="button" class="chip '+(curMode==="treasure"?'on':'')+'" data-trq="on-gmode" data-v="treasure">💰 Treasure Rush</button>'
            +'</div>'
            +'<div class="chips">'+TRQ_MAP_LIST.map(mid=>'<button type="button" class="chip '+(curMap===mid?'on':'')+'" data-trq="on-map" data-v="'+mid+'">'+TRQ_MAPS[mid].ico+' '+TRQ_MAPS[mid].name+'</button>').join("")+'</div>'
          +'</div>'
          +'<button type="button" class="trq-btn emerald" style="width:100%;min-height:52px;font-size:16.5px" data-trq="on-start" '+(ids.length<2?'disabled':'')+'>⚔️ Launch Battle ('+ids.length+'P)</button>')
        :'<div class="cg-wait-box">Map: <b>'+TRQ_MAPS[curMap].name+'</b> · Mode: <b>'+(curMode==="treasure"?'Treasure Rush':'Last Man Standing')+'</b><br>Waiting for host to launch…</div>')
      +'<button type="button" class="btn ghost" data-trq="on-leave">🚪 Leave Room</button>';
  }else if(trqScreen==="off-play"&&trqOff){
    body=trqBuildArenaHtml(trqOff,trqMyHeroId(trqOff,false),false,true);
  }else if(trqScreen==="on-play"&&trqState){
    body=trqBuildArenaHtml(trqState,H.uid,true,trqHost);
  }

  if(inGame){
    H.chifGmCtx={kind:"trq",title:"⚔️ Trap Quest",isOnline:Boolean(trqRoom),isHost:trqHost,isTv:false,isCtrl:false,hasScores:false,hasRules:true,meta:trqMeta};
    chifApplyGameModeClasses(true,false);
  }else{
    trqStopCanvas();
    chifApplyGameModeClasses(false,false);
  }

  renderToApp("trq:"+trqScreen,
    (!inGame
      ?'<div class="row b-page-head"><button type="button" class="ib" data-trq="back" aria-label="Back">‹</button><h2 style="white-space:nowrap">⚔️ Trap Quest</h2><span style="flex:1"></span>'
        +'<button type="button" class="chip" data-trq="rules-open" style="padding:7px 10px;font-size:12.5px;white-space:nowrap;flex:none">? Guide</button>'
        +'<button type="button" class="chip" data-trq="home" style="white-space:nowrap;flex:none">Home</button></div>'
        +'<div class="b-flow">'+(trqErr?'<div class="idg-error">'+bgEsc(trqErr)+'</div>':'')+body+'</div>'
        +'<p class="idg-small" style="text-align:center;margin-top:14px">Board Games · Trap Quest · '+BUILD+'</p>'
      :body+chifGmFabHtml(H.chifGmCtx)+chifGmRenderMenuModal()
    )
    +(trqRulesOpen?trqRulesModalHtml():"")
  );

  if(inGame)requestAnimationFrame(()=>trqBindCanvasEvents());
}

document.addEventListener("keydown",e=>{
  if((trqScreen==="off-play"||trqScreen==="on-play")&&(e.key==="r"||e.key==="R")){
    trqPlaceDir=(trqPlaceDir+1)%4;
    window.CHIF_SFX?.play("tap");
    trqRender();
  }
});

CHIF.input.onInput(["#trq-join-code", "data-trq-pname"],e=>{
  if(e.target.id==="trq-join-code"){trqJoinCode=e.target.value.toUpperCase();return}
  if(e.target.dataset&&e.target.dataset.trqPname!==undefined){
    trqSetup.passNames[+e.target.dataset.trqPname]=e.target.value;
  }
},false);

CHIF.input.onClick(["data-trq"],async e=>{
  const btn=e.target.closest("[data-trq]");
  if(!btn)return;
  const a=btn.dataset.trq;
  if(a==="rules-close"&&btn.classList.contains("idg-modal")&&e.target!==btn)return;
  e.preventDefault();e.stopImmediatePropagation();
  trqErr="";
  try{
    if(a==="home"){trqStopAll();if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();return}
    if(a==="back"){
      if(trqScreen==="hub"){trqReturnBoardHub();return}
      if(trqScreen==="on-lobby"){await trqOnLeave();return}
      trqScreen="hub";trqRender();return;
    }
    if(a==="rules-open"){trqRulesOpen=true;trqRender();return}
    if(a==="rules-close"){trqRulesOpen=false;trqRender();return}
    if(a==="go-ai"){trqSetup.mode="ai";trqScreen="off-setup";trqRender();return}
    if(a==="go-pass"){trqSetup.mode="pass";trqScreen="off-setup";trqRender();return}
    if(a==="go-on-start"){trqScreen="on-start";trqRender();return}
    if(a==="off-setup"){trqStopTimers();trqStopCanvas();trqOff=null;trqScreen="off-setup";trqRender();return}
    if(a==="set-gmode"){trqSetup.gameMode=btn.dataset.v||"lms";trqRender();return}
    if(a==="set-pts"){trqSetup.targetPts=+btn.dataset.v||6;trqRender();return}
    if(a==="set-map"){trqSetup.mapId=btn.dataset.v||"meadow";trqRender();return}
    if(a==="set-cls"){trqSetup.myClass=btn.dataset.v||"archer";trqRender();return}
    if(a==="set-ai"){trqSetup.aiCount=+btn.dataset.v||3;trqRender();return}
    if(a==="set-pcnt"){trqSetup.passCount=+btn.dataset.v||4;trqRender();return}
    if(a==="cycle-pcls"){
      const i=+btn.dataset.i||0;
      const cur=trqSetup.passClasses[i]||TRQ_CLASS_LIST[i%4];
      trqSetup.passClasses[i]=TRQ_CLASS_LIST[(TRQ_CLASS_LIST.indexOf(cur)+1)%4];
      trqRender();return;
    }
    if(a==="off-start"){trqStartOffline();return}
    if(a==="on-create"){trqBusy=true;trqRender();try{await trqOnCreate()}finally{trqBusy=false;trqRender()}return}
    if(a==="on-join"){trqBusy=true;trqRender();try{await trqOnJoin()}finally{trqBusy=false;trqRender()}return}
    if(a==="on-leave"){if(!(await CHIF.ui.confirm(trqHost?"Close this Trap Quest room for everyone?":"Leave this room?")))return;await trqOnLeave();return}
    if(a==="on-cls"&&trqRoom&&H.uid){await update(trqR("meta/classes"),{[H.uid]:btn.dataset.v||"archer"});return}
    if(a==="on-map"&&trqRoom&&trqHost){await update(trqR("meta"),{mapId:btn.dataset.v||"meadow"});return}
    if(a==="on-gmode"&&trqRoom&&trqHost){await update(trqR("meta"),{gameMode:btn.dataset.v||"lms"});return}
    if(a==="on-start"){await trqHostStartMatch();return}

    if(a==="cam-in"){trqCam.zoom=Math.min(2.1,trqCam.zoom*1.18);return}
    if(a==="cam-out"){trqCam.zoom=Math.max(0.62,trqCam.zoom*0.84);return}
    if(a==="cam-reset"){trqCam.x=0;trqCam.y=0;trqCam.zoom=1;return}
    if(a==="rotate"){trqPlaceDir=(trqPlaceDir+1)%4;window.CHIF_SFX?.play("tap");trqRender();return}
    if(a==="cancel-portal"){trqPortalFirst=null;trqRender();return}
    if(a==="draft-sel"){trqSelDraftIdx=+btn.dataset.i||0;trqPortalFirst=null;window.CHIF_SFX?.play("tap");trqRender();return}
    if(a==="draft-skip"){await trqDispatch({type:"draft-skip"});return}
    if(a==="mode"){trqActMode=btn.dataset.v||"move";window.CHIF_SFX?.play("tap");trqRender();return}
    if(a==="pocket-type"){trqPocketType=btn.dataset.v||"spikes";window.CHIF_SFX?.play("tap");trqRender();return}
    if(a==="cast-self"){await trqDispatch({type:"special",r:0,c:0});return}
    if(a==="end-turn"){await trqDispatch({type:"end-turn"});return}
    if(a==="next-round"){await trqDispatch({type:"next-round"});return}
    if(a==="rematch"){
      if(trqRoom){if(trqHost)await trqHostStartMatch()}
      else trqStartOffline();
      return;
    }
  }catch(err){
    trqErr=err?.message||String(err);
    trqRender();
  }
},true);


  return {
    id: "trapquest",
    kind: "trq",
    title: "Trap Quest",
    open: trqOpenGame,
    onSync: async (code, isHost) => { trqRoom = code; trqHost = isHost; return trqOnSync(code, isHost); },
    stopAll: trqStopAll,
    render: trqRender,
    getScreen: () => trqScreen,
    getRoom: () => trqRoom,
    isHost: () => trqHost,
    onOrientChange: () => { trqRender(); },
    gmExtraButtons: (c) =>
      (c.isOnline && c.isHost ? '<button type="button" class="gm-mbtn" data-gm="trq-rematch">🔄 New Match</button><button type="button" class="gm-mbtn" data-gm="trq-lobby">🏠 Return to Lobby</button>' : '')
      + (!c.isOnline ? '<button type="button" class="gm-mbtn full" data-gm="trq-setup">⚙️ Change Setup</button>' : ''),
    gmAction: async (a) => {
      if(a === "open" || a === "close" || a === "toggle-sfx"){ trqRender(); return true; }
      if(a === "rules"){ trqRulesOpen = true; trqRender(); return true; }
      if(a === "trq-rematch"){ if(typeof trqHostStartMatch === "function") await trqHostStartMatch(); return true; }
      if(a === "trq-lobby"){ if(trqHost && trqRoom) await update(trqR("bgState"), { phase: "waiting" }); return true; }
      if(a === "trq-setup"){ trqStopTimers(); trqStopCanvas(); chifApplyGameModeClasses(false, false); trqOff = null; trqScreen = "off-setup"; trqRender(); return true; }
      if(a === "leave"){
        if(trqRoom){
          if(!(await CHIF.ui.confirm(trqHost ? "Close this Trap Quest room for everyone?" : "Leave this room?"))) return true;
          await trqOnLeave(); return true;
        }
        trqStopTimers(); trqStopCanvas(); chifApplyGameModeClasses(false, false); trqOff = null; trqScreen = "off-setup"; trqRender(); return true;
      }
      if(a === "home"){
        if(trqRoom && !(await CHIF.ui.confirm(trqHost ? "Close this room for everyone?" : "Leave this room?"))) return true;
        if(trqRoom){ await trqOnLeave(); return true; }
        trqStopAll(); if(window.CHIF_OPEN_HOME) window.CHIF_OPEN_HOME(); return true;
      }
      return false;
    }
  };

}
