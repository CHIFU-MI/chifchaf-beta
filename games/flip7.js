/* ============================================================================
   CHIFCHAF Lazy Game Module — flip7 (Phase 10 · v239)
   Loaded on demand via CHIF.loader.load('flip7')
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
// v194: FLIP 7 — ARCADE CASINO ENGINE · CINEMATIC FX · HORIZONTAL FS · TV MODE
// ============================================================================
const F7_AI_NAMES=["Nova","Leo","Mila","Zane","Ruby","Kai","Cleo","Jax","Aria","Finn"];
const F7_AI_STYLES=["cautious","balanced","bold","shark"];
let f7Screen="",f7Mode="ai",f7Err="",f7Busy=false,f7RulesOpen=false,f7ScoresOpen=false,f7InspectUid="";
let f7Cfg={aiCount:3,targetScore:200,passPlayers:["",""]};
let f7Off=null,f7AiTimer=null,f7Fx=null,f7FxTimer=null,f7CinemaTimer=null,f7MoodFx="",f7MoodTimer=null,f7JustFrozeUid="",f7JustBustUid="",f7JustShieldUid="";
let f7Room="",f7Host=false,f7JoinCode="",f7Meta={},f7OnPlayers={},f7OnState={},f7OnDeck=[],f7Un=[];
let f7HostBusy=false,f7AuthTimer=null,f7DirectDenied=false,f7LastEvSeq=0,f7LastMatchId="",f7FollowFxTimer=null;
const f7ProcessedActs=new Set();

const f7R=p=>ref(db,"rooms/"+f7Room+"/"+p);
function f7AllIds(){
  return Object.keys(f7OnPlayers||{}).sort((a,b)=>(f7OnPlayers[a]?.joined||0)-(f7OnPlayers[b]?.joined||0));
}
function f7TvUid(){return String(f7Meta?.tvUid||"")}
function f7IsTvScreen(){return Boolean(f7Room&&f7TvUid()&&H.uid===f7TvUid())}
function f7IsTvOnlyCtrl(){return Boolean(f7Room&&f7TvUid()&&H.uid!==f7TvUid()&&(f7Meta?.tvFocus||"tv-only")==="tv-only")}
function f7OnIds(){
  const raw=f7AllIds().filter(id=>id!==f7TvUid());
  const ord=Array.isArray(f7Meta?.seatOrder)?f7Meta.seatOrder.filter(id=>f7OnPlayers[id]&&id!==f7TvUid()):[];
  return [...ord,...raw.filter(id=>!ord.includes(id))];
}
function f7OnName(id){return f7OnPlayers[id]?.name||"Player"}
function f7PreferredOrient(){
  try{
    const saved=localStorage.getItem("chif_f7_orient_v1");
    if(saved==="portrait"||saved==="landscape")return saved;
  }catch(_){}
  return (window.innerWidth>=720)?"landscape":"portrait";
}

function f7ClearCinemaDom(){
  if(f7CinemaTimer){clearTimeout(f7CinemaTimer);f7CinemaTimer=null}
  if(f7FollowFxTimer){clearTimeout(f7FollowFxTimer);f7FollowFxTimer=null}
  document.querySelectorAll(".f7-cinema-layer,.f7-fly-card").forEach(el=>el.remove());
}
function f7StopTimers(){
  if(f7AiTimer){clearTimeout(f7AiTimer);f7AiTimer=null}
  if(f7AuthTimer){clearTimeout(f7AuthTimer);f7AuthTimer=null}
  if(f7FxTimer){clearTimeout(f7FxTimer);f7FxTimer=null}
  if(f7MoodTimer){clearTimeout(f7MoodTimer);f7MoodTimer=null}
  f7ClearCinemaDom();
}
function f7ResetFxTrackers(){
  f7LastEvSeq=0;f7LastMatchId="";f7Fx=null;f7MoodFx="";
  f7JustFrozeUid="";f7JustBustUid="";f7JustShieldUid="";
  f7ClearCinemaDom();
}
function f7StopOnline(){f7Un.forEach(u=>{try{u()}catch(_){}});f7Un=[]}
function f7StopAll(){
  f7StopTimers();f7StopOnline();
  document.body.classList.remove("tv-screen-on","tv-ctrl-on","tv-ctrl-land");
  document.documentElement.classList.remove("tv-ctrl-land-html");
  chifApplyGameModeClasses(false,false);
  if(H.fsActive)fsExit(true);
  f7Off=null;f7ResetFxTrackers();
  f7RulesOpen=false;f7ScoresOpen=false;f7InspectUid="";
  f7Room="";f7Host=false;f7Busy=false;f7Meta={};f7OnPlayers={};f7OnState={};f7OnDeck=[];
  f7HostBusy=false;f7DirectDenied=false;f7ProcessedActs.clear();
  f7Err="";f7Screen="";
}
function f7OpenGame(){
  H.clearCgState();
  if(typeof ekStopAll==="function")ekStopAll();
  if(typeof cahStopAll==="function")cahStopAll();
  if(typeof indStopAll==="function")indStopAll();
  f7StopAll();
  f7Screen="start";f7Render();
}
function f7ReturnCardsHub(){
  f7StopAll();CHIF.nav.goHome();
}

// --- Cinematic Pop-Out Engine (Freeze Shards, Flip 3 Surge, Shield Ripple, Bust Shake, Bank Vault, Jackpot) ---
function f7TriggerCinemaFx(fx){
  if(!fx||!fx.title)return;
  f7ClearCinemaDom();
  const kind=fx.kind||fx.tone||"gold";
  const presets={
    freeze:{cls:"t-freeze",ico:fx.ico||"❄️",kicker:"FREEZE ACTION",bg1:"#0369a1",bg2:"#082f49",bd:"#7dd3fc",glow:"rgba(56,189,248,.78)",shards:["❄️","✦","❄️","✧","❄️","✦","❄️","✧"],ms:1750},
    flip3:{cls:"t-flip3",ico:fx.ico||"⚡",kicker:"FLIP THREE!",bg1:"#c2410c",bg2:"#431407",bd:"#fde047",glow:"rgba(249,115,22,.78)",shards:["⚡","🔥","⚡","✦","⚡","🔥"],ms:1700},
    shield:{cls:"t-shield",ico:fx.ico||"🛡️",kicker:"SECOND CHANCE",bg1:"#15803d",bg2:"#052e16",bd:"#86efac",glow:"rgba(34,197,94,.74)",shards:["🛡️","✨","✦","✨","🛡️","✦"],ms:1680},
    shield_break:{cls:"t-shield-break",ico:fx.ico||"🛡️💥",kicker:"SHIELD SHATTERED!",bg1:"#b45309",bg2:"#451a03",bd:"#fde047",glow:"rgba(245,158,11,.88)",shards:["💔","🛡️","💥","⚡","✨","💔","💥"],ms:1950},
    bust:{cls:"t-bust",ico:fx.ico||"💥",kicker:"DUPLICATE BUST!",bg1:"#b91c1c",bg2:"#450a0a",bd:"#fca5a5",glow:"rgba(239,68,68,.82)",shards:["💥","🔥","✕","💥","⚡","✕"],ms:1850},
    mod:{cls:"t-mod",ico:fx.ico||"✨",kicker:"SCORE BOOST",bg1:"#6d28d9",bg2:"#1e1b4b",bd:"#fde047",glow:"rgba(168,85,247,.72)",shards:["✨","★","✨","✦","★","✨"],ms:1420},
    bank:{cls:"t-bank",ico:fx.ico||"🏦",kicker:"POINTS BANKED",bg1:"#047857",bg2:"#022c22",bd:"#fde047",glow:"rgba(16,185,129,.65)",shards:["🪙","✨","★","🪙","✨"],ms:1350},
    jackpot:{cls:"t-jackpot",ico:fx.ico||"🎉",kicker:"FLIP 7 JACKPOT!",bg1:"#ca8a04",bg2:"#422006",bd:"#fef08a",glow:"rgba(253,224,71,.88)",shards:["🎉","7️⃣","⭐","✨","🏆","🎉","⭐","✨"],ms:2100},
    gold:{cls:"t-jackpot",ico:fx.ico||"✨",kicker:"FLIP 7",bg1:"#0f766e",bg2:"#0b172c",bd:"#fde047",glow:"rgba(253,224,71,.62)",shards:["✨","★","✨","★"],ms:1450}
  };
  const p=presets[kind]||presets.gold;
  const layer=document.createElement("div");
  layer.className="f7-cinema-layer "+p.cls;
  const shardsHtml=p.shards.map((ch,idx)=>{
    const ang=(idx/p.shards.length)*Math.PI*2+(Math.random()*0.35-0.17);
    const dist=115+Math.random()*75;
    const sx=Math.round(Math.cos(ang)*dist)+"px";
    const sy=Math.round(Math.sin(ang)*dist)+"px";
    const sr=Math.round(Math.random()*140-70)+"deg";
    return '<span class="f7-cinema-shard" style="--sx:'+sx+';--sy:'+sy+';--sr:'+sr+';animation-delay:'+(idx*0.03)+'s">'+ch+'</span>';
  }).join("");
  layer.innerHTML='<div class="f7-cinema-vignette"></div>'
    +'<div class="f7-cinema-ring" style="--c-bd:'+p.bd+'"></div>'
    +'<div class="f7-cinema-ring r2" style="--c-bd:'+p.bd+'"></div>'
    +shardsHtml
    +'<div class="f7-cinema-card" style="--c-bg1:'+p.bg1+';--c-bg2:'+p.bg2+';--c-bd:'+p.bd+';--c-glow:'+p.glow+'">'
      +'<div class="f7-cinema-ico">'+p.ico+'</div>'
      +'<span class="f7-cinema-kicker">'+bgEsc(fx.kicker||p.kicker)+'</span>'
      +'<div class="f7-cinema-title">'+bgEsc(fx.title)+'</div>'
      +(fx.sub?'<div class="f7-cinema-sub">'+bgEsc(fx.sub)+'</div>':'')
    +'</div>';
  const hostEl=(document.body.classList.contains("gm-on")&&typeof app!=="undefined"&&app)?app:document.body;
  hostEl.appendChild(layer);
  f7CinemaTimer=setTimeout(()=>{layer.remove();f7CinemaTimer=null},p.ms);

  if(kind==="freeze"||kind==="bust"||kind==="jackpot"||kind==="flip3"||kind==="shield_break"){
    f7MoodFx=kind==="freeze"?"mood-ice":(kind==="bust"?"mood-bust":(kind==="shield_break"?"mood-shield-break":(kind==="jackpot"?"mood-jackpot":"mood-flip3")));
    if(f7MoodTimer)clearTimeout(f7MoodTimer);
    f7MoodTimer=setTimeout(()=>{f7MoodFx="";f7MoodTimer=null;if(f7Screen==="off-game"||f7Screen==="on-game")f7Render()},1350);
  }
}

function f7SpawnCardFlight(targetUid,cardLbl){
  const deckEl=document.querySelector(".f7-deck-btn");
  if(!deckEl)return;
  const seatEl=targetUid?(document.querySelector('[data-f7-seat="'+CSS.escape(targetUid)+'"]')||document.querySelector(".f7-board-panel")):document.querySelector(".f7-spot-wrap");
  if(!seatEl)return;
  const r1=deckEl.getBoundingClientRect(),r2=seatEl.getBoundingClientRect();
  if(!r1.width||!r2.width)return;
  const fly=document.createElement("div");
  fly.className="f7-fly-card";
  fly.textContent=cardLbl||"7";
  const x1=r1.left+r1.width/2-24,y1=r1.top+r1.height/2-34;
  const x2=r2.left+r2.width/2-24,y2=r2.top+r2.height/2-34;
  fly.style.transform="translate3d("+x1+"px,"+y1+"px,0) scale(1.05) rotate(-8deg)";
  document.body.appendChild(fly);
  requestAnimationFrame(()=>{
    fly.style.transition="transform .34s cubic-bezier(.18,.88,.28,1.06),opacity .34s ease";
    fly.style.transform="translate3d("+x2+"px,"+y2+"px,0) scale(.62) rotate(12deg)";
    fly.style.opacity="0.15";
  });
  setTimeout(()=>fly.remove(),370);
}

// --- Official 94-Card Deck Builder & Shuffler ---
function f7Shuf(arr){return CHIF.utils.shuffle(arr);}
function f7BuildDeck94(){
  const d=[];let id=1;
  const push=(k,v,lbl)=>d.push({id:"c"+(id++),k,v,lbl});
  push("num",0,"0");
  for(let n=1;n<=12;n++){
    for(let c=0;c<n;c++)push("num",n,String(n));
  }
  [2,4,6,8,10].forEach(m=>push("mod",m,"+"+m));
  push("x2",2,"×2");
  for(let i=0;i<3;i++)push("freeze",0,"FREEZE");
  for(let i=0;i<3;i++)push("flip3",0,"FLIP 3");
  for(let i=0;i<3;i++)push("second",0,"2ND CHANCE");
  return f7Shuf(d);
}

// --- Official Flip 7 Scoring Engine ---
function f7CalcHand(h){
  if(!h)return {numSum:0,base:0,modSum:0,flip7:false,total:0,formula:"0"};
  if(h.status==="busted")return {numSum:0,base:0,modSum:0,flip7:false,total:0,formula:"BUST (0)"};
  const nums=Array.isArray(h.nums)?h.nums:[];
  const mods=Array.isArray(h.mods)?h.mods:[];
  const numSum=nums.reduce((s,c)=>s+(+c.v||0),0);
  const hasX2=mods.some(c=>c.k==="x2");
  const base=hasX2?(numSum*2):numSum;
  const modSum=mods.filter(c=>c.k==="mod").reduce((s,c)=>s+(+c.v||0),0);
  const flip7=nums.length>=7;
  const total=base+modSum+(flip7?15:0);
  let formula=String(numSum);
  if(hasX2)formula+=" ×2";
  if(modSum>0)formula+=" +"+modSum;
  if(flip7)formula+=" +15";
  return {numSum,base,modSum,flip7,total,formula:(hasX2||modSum>0||flip7)?(formula+" = "+total):String(total)};
}

function f7DeckCounts(deck){
  const cnt={};
  (deck||[]).forEach(c=>{if(c.k==="num")cnt[c.v]=(cnt[c.v]||0)+1});
  return cnt;
}
function f7CalcBustPct(h,deckCounts,deckLen){
  if(!h||h.status!=="playing"||!deckLen)return 0;
  const nums=Array.isArray(h.nums)?h.nums:[];
  if(!nums.length)return 0;
  let bad=0;
  nums.forEach(c=>{bad+=(+deckCounts?.[c.v]||0)});
  return Math.max(0,Math.min(100,Math.round((bad/deckLen)*100)));
}

// --- Core Pure State Machine (Solo AI · Pass & Play · Online · TV Mode) ---
function f7CreateMatchState(players,targetScore){
  const order=players.map(p=>p.id);
  const totals={};
  order.forEach(id=>{totals[id]=0});
  const deck=f7BuildDeck94();
  const st={
    players,order,totals,targetScore:Math.max(50,+targetScore||200),
    roundNum:0,dealerIdx:0,turnIdx:0,phase:"playing",
    hands:{},discard:[],deckCount:deck.length,deckNumCounts:f7DeckCounts(deck),
    lastCard:null,lastActor:"",lastLog:"Let’s Flip 7!",lastTone:"gold",
    matchId:Date.now()+"_"+((Math.random()*9999)|0),
    lastAction:null,pendingAction:null,flip3:null,roundSummary:null,winnerIds:[],overtime:false,evSeq:1,lastFx:null
  };
  f7StartNewRound(st,deck);
  return {state:st,deck};
}

function f7DrawFromDeck(st,deck){
  if(!deck.length&&st.discard&&st.discard.length){
    const fresh=f7Shuf(st.discard);
    deck.push(...fresh);
    st.discard=[];
    st.lastLog="🔀 Deck emptied — Discard pile reshuffled ("+deck.length+" cards)!";
    st.lastTone="ice";
  }
  if(!deck.length){
    const fresh=f7BuildDeck94();
    deck.push(...fresh);
  }
  const card=deck.pop();
  st.deckCount=deck.length;
  st.deckNumCounts=f7DeckCounts(deck);
  return card;
}

function f7StartNewRound(st,deck){
  if(st.roundNum>0){
    st.order.forEach(id=>{
      const h=st.hands[id];
      if(!h)return;
      (h.nums||[]).forEach(c=>st.discard.push(c));
      (h.mods||[]).forEach(c=>st.discard.push(c));
      if(h.secondChance)st.discard.push(h.secondChance);
    });
    st.dealerIdx=(st.dealerIdx+1)%st.order.length;
  }
  st.roundNum=(+st.roundNum||0)+1;
  st.phase="playing";
  st.pendingAction=null;
  st.flip3=null;
  st.roundSummary=null;
  st.lastCard=null;
  st.lastAction=null;
  st.hands={};
  st.order.forEach(id=>{
    st.hands[id]={nums:[],mods:[],secondChance:null,status:"playing"};
  });
  const heldActions=[];
  for(let k=0;k<st.order.length;k++){
    const pid=st.order[(st.dealerIdx+k)%st.order.length];
    let card=null,guard=0;
    while(guard<40){
      guard++;
      const draw=f7DrawFromDeck(st,deck);
      if(draw.k==="freeze"||draw.k==="flip3"){heldActions.push(draw);continue}
      card=draw;break;
    }
    if(card){
      if(card.k==="num")st.hands[pid].nums.push(card);
      else if(card.k==="mod"||card.k==="x2")st.hands[pid].mods.push(card);
      else if(card.k==="second")st.hands[pid].secondChance=card;
      st.lastCard=card;
    }
  }
  if(heldActions.length){
    deck.push(...heldActions);
    const sh=f7Shuf(deck);
    deck.length=0;deck.push(...sh);
  }
  st.deckCount=deck.length;
  st.deckNumCounts=f7DeckCounts(deck);
  st.turnIdx=st.dealerIdx%st.order.length;
  const starter=st.players.find(p=>p.id===st.order[st.turnIdx])?.name||"Player";
  st.lastActor=st.order[st.turnIdx];
  st.lastLog=(st.overtime?"🔥 OVERTIME — ":"")+starter+"’s turn! Hit or Stay?";
  st.lastTone="gold";
  st.evSeq=(+st.evSeq||0)+1;
  if(st.roundNum>1){
    st.lastFx={seq:st.evSeq,sfx:"f7Flip",kind:st.overtime?"flip3":"gold",ico:st.overtime?"🔥":"🃏",kicker:st.overtime?"OVERTIME!":"NEW ROUND",title:"ROUND "+st.roundNum,sub:starter+" goes first!",tone:"gold"};
  }
}

function f7ActivePlayerIds(st){
  return st.order.filter(id=>st.hands[id]?.status==="playing");
}

function f7AdvanceTurn(st){
  const active=f7ActivePlayerIds(st);
  if(!active.length){f7FinishRound(st,"all_done","");return}
  const n=st.order.length;
  for(let step=1;step<=n;step++){
    const idx=(st.turnIdx+step)%n;
    if(st.hands[st.order[idx]]?.status==="playing"){
      st.turnIdx=idx;
      return;
    }
  }
  f7FinishRound(st,"all_done","");
}

function f7FinishRound(st,reason,flip7Uid){
  const rows=[];
  st.order.forEach(id=>{
    const h=st.hands[id];
    const calc=f7CalcHand(h);
    const prev=+st.totals[id]||0;
    const next=prev+calc.total;
    st.totals[id]=next;
    rows.push({
      id,name:st.players.find(p=>p.id===id)?.name||"Player",
      photo:st.players.find(p=>p.id===id)?.photo||"",
      ai:Boolean(st.players.find(p=>p.id===id)?.ai),
      status:h.status,delta:calc.total,total:next,
      flip7:calc.flip7,formula:calc.formula
    });
  });
  rows.sort((a,b)=>b.total-a.total||b.delta-a.delta);
  const prevEndLog=st.lastLog||"";
  const prevFx=(st.lastFx&&st.lastFx.kind==="bust")?{...st.lastFx}:null;
  st.roundSummary={round:st.roundNum,reason,flip7Uid,rows,endNote:prevEndLog};
  st.pendingAction=null;
  st.flip3=null;

  const topScore=rows[0]?.total||0;
  if(topScore>=st.targetScore){
    const tiedTop=rows.filter(r=>r.total===topScore);
    if(tiedTop.length===1){
      st.phase="finished";
      st.winnerIds=[tiedTop[0].id];
      st.lastLog="🏆 "+tiedTop[0].name+" wins Flip 7 with "+topScore+" pts!";
      st.lastTone="gold";
      const winFx={seq:st.evSeq+1,sfx:"f7Jackpot",kind:"jackpot",ico:"🏆",kicker:"FLIP 7 CHAMPION",title:tiedTop[0].name.toUpperCase()+" WINS!",sub:topScore+" points!",tone:"gold"};
      st.lastFx=prevFx?{...prevFx,seq:st.evSeq+1,followFx:winFx}:winFx;
    }else{
      st.phase="round_end";
      st.overtime=true;
      st.lastLog="⚡ TIE AT "+topScore+" PTS! Play an Overtime round to break the tie!";
      st.lastTone="gold";
    }
  }else{
    st.phase="round_end";
    if(reason==="flip7"){
      const nm=st.players.find(p=>p.id===flip7Uid)?.name||"Player";
      st.lastLog="🎉 "+nm+" hit FLIP 7 (+15 BONUS)! Round "+st.roundNum+" complete!";
      st.lastTone="gold";
    }else if(prevFx){
      st.lastLog=prevEndLog+" — Round "+st.roundNum+" complete!";
      st.lastTone="danger";
    }else{
      st.lastLog="🏁 Round "+st.roundNum+" complete! Check scores and deal the next round.";
      st.lastTone="good";
    }
  }
  st.evSeq=(+st.evSeq||0)+1;
}

function f7ResolveFlippedCard(st,deck,pid,card,inFlip3){
  const h=st.hands[pid];
  const pName=st.players.find(p=>p.id===pid)?.name||"Player";
  st.lastCard=card;
  st.lastActor=pid;
  st.evSeq=(+st.evSeq||0)+1;

  if(card.k==="num"){
    const dup=h.nums.some(c=>c.v===card.v);
    if(dup){
      if(h.secondChance){
        st.discard.push(h.secondChance,card);
        h.secondChance=null;
        st.lastLog="🛡️💔 "+pName+" flipped duplicate "+card.v+" — SHIELD BROKEN! Saved from busting!";
        st.lastTone="shield_break";
        st.lastAction={seq:st.evSeq,type:"shield-save",byId:pid,bubble:"🛡️💔 SAVED "+card.v+"!",tone:"danger",cardLbl:String(card.v)};
        st.lastFx={seq:st.evSeq,sfx:"f7ShieldBreak",kind:"shield_break",ico:"🛡️💥",kicker:"DUPLICATE "+card.v+" · SHIELD BROKEN!",title:"SECOND CHANCE SHATTERED!",sub:pName+"’s shield broke blocking duplicate "+card.v+" — still alive!",tone:"shield_break",shieldUid:pid,flyTo:pid,cardLbl:String(card.v)};
        return {ended:"saved"};
      }
      const lostPts=f7CalcHand(h).total;
      st.discard.push(card);
      h.status="busted";
      st.lastLog="💥 "+pName+" flipped another "+card.v+" and BUSTED (lost "+lostPts+" pts)!";
      st.lastTone="danger";
      st.lastAction={seq:st.evSeq,type:"bust",byId:pid,bubble:"💥 BUST "+card.v+"!",tone:"danger",cardLbl:String(card.v)};
      st.lastFx={seq:st.evSeq,sfx:"f7Bust",kind:"bust",ico:"💥",kicker:"DUPLICATE "+card.v,title:pName.toUpperCase()+" BUSTED!",sub:"Lost "+lostPts+" round pts — score is 0!",tone:"bust",bustUid:pid,flyTo:pid,cardLbl:String(card.v)};
      return {ended:"busted"};
    }
    h.nums.push(card);
    h.nums.sort((a,b)=>a.v-b.v);
    if(h.nums.length>=7){
      h.status="flip7";
      st.lastAction={seq:st.evSeq,type:"flip7",byId:pid,bubble:"🎉 FLIP 7! +15",tone:"gold",cardLbl:String(card.v)};
      st.lastFx={seq:st.evSeq,sfx:"f7Jackpot",kind:"jackpot",ico:"🎉",kicker:"+15 BONUS!",title:"FLIP 7 BY "+pName.toUpperCase()+"!",sub:"7 unique numbers collected — round ends instantly!",tone:"gold",flyTo:pid,cardLbl:String(card.v)};
      f7FinishRound(st,"flip7",pid);
      return {ended:"flip7"};
    }
    const near=(h.nums.length===6);
    st.lastLog="🃏 "+pName+" flipped a "+card.v+" ("+h.nums.length+"/7 unique"+(near?" — 1 AWAY FROM FLIP 7!":"")+")!";
    st.lastTone=near?"gold":"good";
    st.lastAction={seq:st.evSeq,type:"num",byId:pid,bubble:(near?"🔥 ":"🃏 ")+card.v+(near?" (6/7!)":""),tone:near?"gold":"good",cardLbl:String(card.v)};
    st.lastFx={seq:st.evSeq,sfx:near?"f7Mod":"f7Flip",kind:near?"gold":"",ico:near?"🔥":"",kicker:near?"ONE CARD AWAY!":"",title:near?(pName.toUpperCase()+" AT 6/7!"):"" ,sub:near?("Flipped "+card.v+" — 1 more unique card for FLIP 7!"):"" ,tone:"gold",flyTo:pid,cardLbl:String(card.v)};
    return {ended:"ok"};
  }

  if(card.k==="mod"||card.k==="x2"){
    h.mods.push(card);
    const isX2=(card.k==="x2");
    st.lastLog="✨ "+pName+" flipped "+card.lbl+" Modifier!";
    st.lastTone="gold";
    st.lastAction={seq:st.evSeq,type:"mod",byId:pid,bubble:"✨ "+card.lbl,tone:"gold",cardLbl:card.lbl};
    st.lastFx={seq:st.evSeq,sfx:"f7Mod",kind:"mod",ico:isX2?"💎":"✨",kicker:isX2?"DOUBLE NUMBERS!":"BONUS MODIFIER",title:card.lbl+" FOR "+pName.toUpperCase()+"!",sub:isX2?"All number cards are DOUBLED!":("+"+card.v+" added on top of round score!"),tone:"gold",flyTo:pid,cardLbl:card.lbl};
    return {ended:"ok"};
  }

  if(card.k==="second"){
    if(!h.secondChance){
      h.secondChance=card;
      st.lastLog="🛡️ "+pName+" drew Second Chance! Protected from 1 duplicate!";
      st.lastTone="good";
      st.lastAction={seq:st.evSeq,type:"second",byId:pid,bubble:"🛡️ SHIELDED!",tone:"good",cardLbl:"🛡️"};
      st.lastFx={seq:st.evSeq,sfx:"f7Shield",kind:"shield",ico:"🛡️",kicker:"BUST PROTECTION",title:"SECOND CHANCE!",sub:pName+" is now shielded from 1 duplicate bust!",tone:"shield",flyTo:pid,cardLbl:"🛡️"};
      return {ended:"ok"};
    }
    const eligible=f7ActivePlayerIds(st).filter(id=>id!==pid&&!st.hands[id]?.secondChance);
    if(!eligible.length){
      st.discard.push(card);
      st.lastLog="🛡️ "+pName+" drew a spare Second Chance (everyone already shielded — discarded).";
      st.lastTone="ice";
      st.lastAction={seq:st.evSeq,type:"second-dup",byId:pid,bubble:"🛡️ Spare",tone:"ice",cardLbl:"🛡️"};
      st.lastFx={seq:st.evSeq,sfx:"f7Flip",kind:"",title:"",sub:"",flyTo:pid,cardLbl:"🛡️"};
      return {ended:"ok"};
    }
    if(eligible.length===1){
      const tid=eligible[0];
      st.hands[tid].secondChance=card;
      const tName=st.players.find(p=>p.id===tid)?.name||"Player";
      st.lastLog="🎁 "+pName+" gifted spare Second Chance to "+tName+"!";
      st.lastTone="good";
      st.lastAction={seq:st.evSeq,type:"give-second",byId:pid,targetId:tid,bubble:"🎁 Shield → "+tName,targetBubble:"🛡️ +Shield!",tone:"good",cardLbl:"🛡️"};
      st.lastFx={seq:st.evSeq,sfx:"f7Shield",kind:"shield",ico:"🎁",kicker:"SPARE SHIELD GIFTED",title:tName.toUpperCase()+" GOT SHIELDED!",sub:pName+" passed a Second Chance to "+tName+"!",tone:"shield",flyTo:tid,cardLbl:"🛡️"};
      return {ended:"ok"};
    }
    if(inFlip3){
      st.flip3.queued.push({type:"give-second",byId:pid,card});
      st.lastLog="🛡️ "+pName+" drew spare Second Chance (will gift after Flip Three)!";
      st.lastAction={seq:st.evSeq,type:"second-q",byId:pid,bubble:"🎁 Queued",tone:"good",cardLbl:"🛡️"};
      return {ended:"ok"};
    }
    st.pendingAction={type:"give-second",byId:pid,card,targets:eligible};
    st.lastLog="🎁 "+pName+" already has Second Chance — picking who to gift it to!";
    st.lastTone="good";
    st.lastAction={seq:st.evSeq,type:"pick-second",byId:pid,bubble:"🎁 Gifting…",tone:"good",cardLbl:"🛡️"};
    st.lastFx={seq:st.evSeq,sfx:"f7Shield",kind:"shield",ico:"🎁",kicker:"SPARE SHIELD",title:"GIFT SECOND CHANCE!",sub:pName+" is choosing who gets the shield…",tone:"shield",flyTo:pid,cardLbl:"🛡️"};
    return {ended:"pending"};
  }

  if(card.k==="freeze"||card.k==="flip3"){
    const isFr=(card.k==="freeze");
    if(inFlip3){
      st.flip3.queued.push({type:card.k,byId:pid,card});
      st.lastLog=(isFr?"❄️ Freeze":"⚡ Flip Three")+" queued until "+pName+" finishes Flip Three!";
      st.lastTone=isFr?"ice":"gold";
      st.lastAction={seq:st.evSeq,type:"queued",byId:pid,bubble:isFr?"❄️ Queued":"⚡ Queued",tone:isFr?"ice":"flip3",cardLbl:isFr?"❄️":"⚡3"};
      return {ended:"ok"};
    }
    const targets=f7ActivePlayerIds(st);
    if(targets.length<=1){
      return f7ApplyTargetAction(st,deck,card.k,pid,pid,card);
    }
    st.pendingAction={type:card.k,byId:pid,card,targets};
    st.lastLog=(isFr?"❄️ "+pName+" flipped FREEZE! Picking who to ice out…":"⚡ "+pName+" flipped FLIP THREE! Picking who must flip 3 cards…");
    st.lastTone=isFr?"ice":"gold";
    st.lastAction={seq:st.evSeq,type:isFr?"pick-freeze":"pick-flip3",byId:pid,bubble:isFr?"❄️ Aiming…":"⚡ Aiming…",tone:isFr?"ice":"flip3",cardLbl:isFr?"❄️":"⚡3"};
    st.lastFx={seq:st.evSeq,sfx:isFr?"f7Freeze":"f7Mod",kind:isFr?"freeze":"flip3",ico:isFr?"❄️":"⚡",kicker:isFr?"ACTION CARD":"ACTION CARD",title:isFr?"FREEZE DRAWN!":"FLIP THREE DRAWN!",sub:pName+" is choosing a target…",tone:isFr?"ice":"gold",flyTo:pid,cardLbl:isFr?"❄️":"⚡3"};
    return {ended:"pending"};
  }
  return {ended:"ok"};
}

function f7PopQueuedOrAdvance(st,deck){
  if(st.phase!=="playing")return;
  if(st.flip3&&st.flip3.queued&&st.flip3.queued.length){
    const nextQ=st.flip3.queued.shift();
    const targets=nextQ.type==="give-second"
      ?f7ActivePlayerIds(st).filter(id=>id!==nextQ.byId&&!st.hands[id]?.secondChance)
      :f7ActivePlayerIds(st);
    if(!targets.length){
      st.discard.push(nextQ.card);
      f7PopQueuedOrAdvance(st,deck);
      return;
    }
    if(targets.length===1){
      const tid=targets[0];
      const keepQ=st.flip3.queued;
      st.flip3=null;
      f7ApplyTargetAction(st,deck,nextQ.type,nextQ.byId,tid,nextQ.card,keepQ);
      return;
    }
    const keepQ=st.flip3.queued;
    st.flip3=null;
    st.pendingAction={type:nextQ.type,byId:nextQ.byId,card:nextQ.card,targets,queued:keepQ};
    return;
  }
  st.flip3=null;
  f7AdvanceTurn(st);
}

function f7ApplyTargetAction(st,deck,type,byId,targetId,card,carryQueued=[]){
  const byName=st.players.find(p=>p.id===byId)?.name||"Player";
  const tName=st.players.find(p=>p.id===targetId)?.name||"Player";
  const th=st.hands[targetId];
  st.pendingAction=null;
  st.evSeq=(+st.evSeq||0)+1;

  if(type==="give-second"){
    if(th&&th.status==="playing"&&!th.secondChance){
      th.secondChance=card;
      st.lastLog="🎁 "+byName+" gifted Second Chance to "+tName+"!";
      st.lastTone="good";
      st.lastAction={seq:st.evSeq,type:"give-second",byId,targetId,bubble:"🎁 → "+tName,targetBubble:"🛡️ +Shield!",tone:"good"};
      st.lastFx={seq:st.evSeq,sfx:"f7Shield",kind:"shield",ico:"🎁",kicker:"SECOND CHANCE GIFTED",title:tName.toUpperCase()+" SHIELDED!",sub:byName+" passed Second Chance to "+tName+"!",tone:"shield"};
    }else{
      st.discard.push(card);
    }
    if(carryQueued.length){st.flip3={targetId:byId,left:0,queued:carryQueued};f7PopQueuedOrAdvance(st,deck);return {ended:"pending"}}
    f7AdvanceTurn(st);
    return {ended:"done"};
  }

  if(type==="freeze"){
    st.discard.push(card);
    if(th&&th.status==="playing"){
      th.status="frozen";
      const pts=f7CalcHand(th).total;
      st.lastLog="❄️ "+byName+" FROZE "+tName+"! Banked +"+pts+" pts & locked out for the round!";
      st.lastTone="ice";
      st.lastAction={seq:st.evSeq,type:"freeze",byId,targetId,bubble:"❄️ Froze "+tName,targetBubble:"❄️ FROZEN! +"+pts,tone:"ice"};
      st.lastFx={seq:st.evSeq,sfx:"f7Freeze",kind:"freeze",ico:"❄️",kicker:byName.toUpperCase()+" USED FREEZE!",title:tName.toUpperCase()+" FROZEN!",sub:"Locked out of the round — banked +"+pts+" pts!",tone:"ice",frozeUid:targetId};
    }
    if(!f7ActivePlayerIds(st).length){f7FinishRound(st,"all_done","");return {ended:"round_end"}}
    if(carryQueued.length){st.flip3={targetId:byId,left:0,queued:carryQueued};f7PopQueuedOrAdvance(st,deck);return {ended:"pending"}}
    f7AdvanceTurn(st);
    return {ended:"done"};
  }

  if(type==="flip3"){
    st.discard.push(card);
    if(th&&th.status==="playing"){
      st.flip3={targetId,byId,left:3,queued:[...carryQueued]};
      st.lastLog="⚡ "+byName+" hit "+tName+" with FLIP THREE! "+tName+" MUST flip 3 cards in a row!";
      st.lastTone="gold";
      st.lastAction={seq:st.evSeq,type:"flip3",byId,targetId,bubble:"⚡ → "+tName,targetBubble:"⚡ FLIP 3!",tone:"flip3"};
      st.lastFx={seq:st.evSeq,sfx:"f7Mod",kind:"flip3",ico:"⚡",kicker:byName.toUpperCase()+" USED FLIP THREE!",title:"FLIP 3 ON "+tName.toUpperCase()+"!",sub:tName+" MUST draw 3 cards in a row — survive or bust!",tone:"gold"};
      return {ended:"flip3"};
    }
    f7AdvanceTurn(st);
    return {ended:"done"};
  }
  return {ended:"done"};
}

// Unified Action Executor (Hit / Stay / Target / Flip3-Step / Next-Round)
function f7ExecuteAction(st,deck,act){
  if(!st||!act)return false;
  if(act.type==="next-round"){
    if(st.phase!=="round_end")return false;
    f7StartNewRound(st,deck);
    return true;
  }
  if(st.phase!=="playing")return false;

  if(act.type==="pick-target"){
    if(!st.pendingAction||st.pendingAction.byId!==act.byId)return false;
    if(!st.pendingAction.targets.includes(act.targetId))return false;
    const pa=st.pendingAction;
    f7ApplyTargetAction(st,deck,pa.type,pa.byId,act.targetId,pa.card,pa.queued||[]);
    return true;
  }

  if(act.type==="flip3-step"){
    if(!st.flip3||st.flip3.targetId!==act.byId||st.flip3.left<=0)return false;
    const tid=st.flip3.targetId;
    st.flip3.left--;
    const card=f7DrawFromDeck(st,deck);
    const res=f7ResolveFlippedCard(st,deck,tid,card,true);
    if(st.phase!=="playing")return true;
    if(res.ended==="busted"){
      if(st.flip3?.queued)st.flip3.queued.forEach(q=>st.discard.push(q.card));
      st.flip3=null;
      if(!f7ActivePlayerIds(st).length)f7FinishRound(st,"all_done","");
      else f7AdvanceTurn(st);
      return true;
    }
    if(st.flip3.left<=0){
      f7PopQueuedOrAdvance(st,deck);
    }
    return true;
  }

  if(st.pendingAction||st.flip3)return false;
  const curId=st.order[st.turnIdx];
  if(act.byId!==curId||st.hands[curId]?.status!=="playing")return false;

  if(act.type==="stay"){
    const h=st.hands[curId];
    h.status="stayed";
    const pts=f7CalcHand(h).total;
    const nm=st.players.find(p=>p.id===curId)?.name||"Player";
    st.lastActor=curId;
    st.evSeq=(+st.evSeq||0)+1;
    st.lastLog="🏦 "+nm+" STAYED and banked +"+pts+" points!";
    st.lastTone="good";
    st.lastAction={seq:st.evSeq,type:"stay",byId:curId,bubble:"🏦 +"+pts,tone:"good"};
    st.lastFx={seq:st.evSeq,sfx:"f7Bank",kind:"bank",ico:"🏦",kicker:"SAFE LOCK-IN",title:"BANKED +"+pts+" PTS!",sub:nm+" stayed and secured their round score!",tone:"gold"};
    f7AdvanceTurn(st);
    return true;
  }

  if(act.type==="hit"){
    const card=f7DrawFromDeck(st,deck);
    const res=f7ResolveFlippedCard(st,deck,curId,card,false);
    if(st.phase!=="playing")return true;
    if(res.ended==="pending"||res.ended==="flip3"||res.ended==="round_end"||res.ended==="done")return true;
    if(!f7ActivePlayerIds(st).length){f7FinishRound(st,"all_done","");return true}
    f7AdvanceTurn(st);
    return true;
  }
  return false;
}

// --- Smart AI Decision Brain (Solo Mode) ---
function f7ScheduleAiIfNeeded(){
  if(f7AiTimer){clearTimeout(f7AiTimer);f7AiTimer=null}
  if(f7Screen!=="off-game"||!f7Off||f7Off.state.phase!=="playing")return;
  const st=f7Off.state;

  let actorId="",kind="";
  if(st.pendingAction){actorId=st.pendingAction.byId;kind="pick"}
  else if(st.flip3){actorId=st.flip3.targetId;kind="flip3"}
  else{actorId=st.order[st.turnIdx];kind="turn"}

  const pl=st.players.find(p=>p.id===actorId);
  if(!pl||!pl.ai)return;

  const bigFx=Boolean(st.lastFx&&st.lastFx.title&&st.lastFx.seq===st.evSeq);
  const delay=(kind==="flip3"?1320:(kind==="pick"?1380:1360))+(bigFx?1050:0);
  f7AiTimer=setTimeout(()=>{
    f7AiTimer=null;
    if(f7Screen!=="off-game"||!f7Off||f7Off.state.phase!=="playing")return;
    const s=f7Off.state,d=f7Off.deck;
    if(s.pendingAction&&s.pendingAction.byId===actorId){
      const pa=s.pendingAction;
      const others=pa.targets.filter(id=>id!==actorId);
      let pick=pa.targets[0];
      if(pa.type==="give-second"){
        pick=[...pa.targets].sort((a,b)=>(+s.totals[a]||0)-(+s.totals[b]||0))[0];
      }else if(pa.type==="freeze"){
        if(others.length){
          pick=[...others].sort((a,b)=>((+s.totals[b]||0)+f7CalcHand(s.hands[b]).total*2)-((+s.totals[a]||0)+f7CalcHand(s.hands[a]).total*2))[0];
        }else pick=actorId;
      }else if(pa.type==="flip3"){
        if(others.length){
          pick=[...others].sort((a,b)=>(s.hands[b]?.nums?.length||0)-(s.hands[a]?.nums?.length||0))[0];
        }else pick=actorId;
      }
      f7ExecuteAction(s,d,{type:"pick-target",byId:actorId,targetId:pick});
    }else if(s.flip3&&s.flip3.targetId===actorId){
      f7ExecuteAction(s,d,{type:"flip3-step",byId:actorId});
    }else if(s.order[s.turnIdx]===actorId){
      const h=s.hands[actorId];
      const calc=f7CalcHand(h);
      const risk=f7CalcBustPct(h,s.deckNumCounts,s.deckCount);
      const style=pl.style||"balanced";
      const myTot=(+s.totals[actorId]||0)+calc.total;
      let shouldHit=true;
      if(myTot>=s.targetScore&&calc.total>=12){
        shouldHit=false;
      }else if(h.secondChance){
        shouldHit=true;
      }else if(h.nums.length===6&&risk<56){
        shouldHit=true;
      }else{
        const maxRisk=style==="cautious"?22:(style==="bold"?42:(style==="shark"?34:30));
        const minBank=style==="cautious"?18:(style==="bold"?34:(style==="shark"?28:24));
        if(risk>=maxRisk&&calc.total>=minBank)shouldHit=false;
        if(calc.total>=48&&risk>=20)shouldHit=false;
      }
      f7ExecuteAction(s,d,{type:shouldHit?"hit":"stay",byId:actorId});
    }
    f7TriggerLocalFxFromState(s);
    f7Render();
    f7ScheduleAiIfNeeded();
  },delay);
}

function f7PlayFxPacket(fx){
  if(!fx)return;
  if(fx.sfx)window.CHIF_SFX?.play(fx.sfx);
  if(fx.frozeUid){f7JustFrozeUid=fx.frozeUid;setTimeout(()=>{f7JustFrozeUid=""},1150)}
  if(fx.bustUid){f7JustBustUid=fx.bustUid;setTimeout(()=>{f7JustBustUid=""},1100)}
  if(fx.shieldUid){f7JustShieldUid=fx.shieldUid;setTimeout(()=>{f7JustShieldUid=""},1200)}
  if(fx.flyTo)requestAnimationFrame(()=>f7SpawnCardFlight(fx.flyTo,fx.cardLbl||"7"));
  if(fx.title)requestAnimationFrame(()=>f7TriggerCinemaFx(fx));
  if(fx.followFx){
    const nextFx=fx.followFx;
    if(f7FollowFxTimer)clearTimeout(f7FollowFxTimer);
    f7FollowFxTimer=setTimeout(()=>{f7FollowFxTimer=null;f7PlayFxPacket(nextFx);},1450);
  }
}

function f7TriggerLocalFxFromState(st){
  if(!st)return;
  if(st.matchId&&st.matchId!==f7LastMatchId){
    f7LastMatchId=st.matchId;f7LastEvSeq=0;
  }
  const fx=st.lastFx;
  if(!fx)return;
  const seq=+fx.seq||0;
  if(seq<f7LastEvSeq)f7LastEvSeq=0;
  if(seq<=f7LastEvSeq)return;
  f7LastEvSeq=seq;
  f7PlayFxPacket(fx);
  if(st.phase==="finished"&&st.winnerIds&&st.winnerIds.length){
    const wId=st.winnerIds[0];
    const wPl=(st.players||[]).find(p=>p.id===wId);
    if(wPl&&!wPl.ai&&typeof rkAutoRecordNamedWinner==="function"){
      rkAutoRecordNamedWinner("f7_off_"+(st.matchId||st.roundNum)+"_"+wPl.name,"flip7",wPl.name,wPl.photo||"");
    }
  }
}

function f7StartOffline(){
  f7StopTimers();
  f7Err="";f7ResetFxTrackers();
  let players=[];
  if(f7Mode==="ai"){
    const meName=(H.savedProfile?.name||"You").trim()||"You";
    players.push({id:"p0",name:meName,photo:H.savedProfile?.photo||"",ai:false});
    const names=f7Shuf(F7_AI_NAMES);
    const cnt=Math.max(1,Math.min(5,+f7Cfg.aiCount||3));
    for(let i=0;i<cnt;i++){
      players.push({id:"ai"+(i+1),name:names[i]||("Bot "+(i+1)),photo:"",ai:true,style:F7_AI_STYLES[i%F7_AI_STYLES.length]});
    }
  }else{
    const clean=f7Cfg.passPlayers.map((n,i)=>(n||"").trim()||("Player "+(i+1)));
    if(clean.length<2){f7Err="Add at least 2 players for Pass & Play.";f7Render();return}
    clean.forEach((nm,i)=>{
      players.push({id:"p"+i,name:nm,photo:(i===0&&H.savedProfile?.photo)?H.savedProfile.photo:"",ai:false});
    });
  }
  f7Off=f7CreateMatchState(players,f7Cfg.targetScore);
  H.chifGameOrient=f7PreferredOrient();
  f7Screen="off-game";
  window.CHIF_SFX?.play("f7Flip");
  f7Render();
  f7ScheduleAiIfNeeded();
}

// ============================================================================
// FLIP 7 LIVE ONLINE MULTIPLAYER + JACKBOX TV SCREEN SUPPORT
// ============================================================================
async function f7OnCreate(){
  if(f7Busy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  f7Busy=true;f7Render();
  try{
    const p=await getProfile();
    let code=CHIF.utils.roomCode();
    while((await get(ref(db,"rooms/"+code+"/meta"))).exists())code=CHIF.utils.roomCode();
    const autoTv=typeof chifIsTvDevice==="function"&&chifIsTvDevice();
    await set(ref(db,"rooms/"+code+"/meta"),{hostUid:H.uid,gameType:"flip7",targetScore:200,tvUid:autoTv?H.uid:"",tvFocus:"tv-only",tvPreset:"ring"});
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    await set(ref(db,"rooms/"+code+"/cgState"),{hostUid:H.uid,game:"flip7",phase:"waiting",evSeq:0});
    f7Host=true;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("flip7",code,true,p);
    await f7OnSync(code,true);
  }finally{f7Busy=false;if(f7Screen==="on-create")f7Render()}
}

async function f7OnJoin(){
  if(f7Busy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  f7Busy=true;f7Render();
  try{
    const p=await getProfile();
    const code=(document.getElementById("f7-code")?.value||f7JoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
    if(code.length!==7)throw Error("Enter the 7-character room code.");
    const m=await get(ref(db,"rooms/"+code+"/meta"));
    if(!m.exists()||m.val()?.gameType!=="flip7")throw Error("That Flip 7 room was not found.");
    f7Room=code;
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    let st,plSnap;
    try{[st,plSnap]=await Promise.all([get(ref(db,"rooms/"+code+"/cgState")),get(ref(db,"rooms/"+code+"/players"))])}
    catch(e){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));f7Room="";throw e}
    if(st.val()?.phase==="closed"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));f7Room="";throw Error("That room has closed.")}
    if(st.val()?.phase!=="waiting"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));f7Room="";throw Error("That match has already started.")}
    const maxConn=m.val()?.tvUid?13:12;
    if(Object.keys(plSnap.val()||{}).length>maxConn){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));f7Room="";throw Error("This Flip 7 room is full (max 12 players).")}
    f7Host=false;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("flip7",code,false,p);
    await f7OnSync(code,false);
  }finally{f7Busy=false;if(f7Screen==="on-join")f7Render()}
}

async function f7OnLeave(){
  const wasHost=f7Host,rCode=f7Room;
  clearSession();stopPresence();f7StopAll();
  if(rCode){
    try{
      if(wasHost)await update(ref(db,"rooms/"+rCode+"/cgState"),{phase:"closed"});
      await remove(ref(db,"rooms/"+rCode+"/players/"+H.uid));
    }catch(_){}
  }
  f7ReturnCardsHub();
}

async function f7HostStartMatch(){
  if(!f7Room||!f7Host)return;
  const ids=f7OnIds();
  if(ids.length<2){f7Err="Need at least 2 active players (besides any TV Screen) to start Flip 7.";f7Render();return}
  const players=ids.map(id=>({id,name:f7OnName(id),photo:f7OnPlayers[id]?.photo||"",ai:false}));
  const target=+f7Meta.targetScore||200;
  const {state,deck}=f7CreateMatchState(players,target);
  state.hostUid=H.uid;state.game="flip7";
  f7ProcessedActs.clear();
  f7ResetFxTrackers();
  await set(f7R("cgDeck"),deck);
  await set(f7R("cgAction"),null);
  await set(f7R("cgState"),state);
}

async function f7OnSendAction(payload){
  if(!f7Room||!H.uid)return;
  const actId=H.uid.slice(0,6)+"_"+Date.now()+"_"+(Math.random()*999|0);
  const act={...payload,byId:H.uid,ts:Date.now()};
  if((!f7DirectDenied||f7Host)&&!f7HostBusy&&f7OnState&&f7OnState.phase&&f7OnState.phase!=="waiting"){
    try{await f7HostProcessQueue({[actId]:act},true);return}
    catch(e){if(chifIsPermErr(e))f7DirectDenied=true;else throw e}
  }
  await update(f7R("cgAction"),{[actId]:act});
}

function f7ScheduleAuthority(q){
  if(f7AuthTimer){clearTimeout(f7AuthTimer);f7AuthTimer=null}
  if(!f7Room||!q)return;
  const entries=Object.entries(q).filter(([k,v])=>v&&!f7ProcessedActs.has(k));
  if(!entries.length)return;
  const minePending=entries.some(([,v])=>v?.byId===H.uid);
  const delay=f7Host?0:(minePending?350:(750+chifUidJitterMs()));
  f7AuthTimer=setTimeout(()=>{
    f7AuthTimer=null;
    f7HostProcessQueue(q,false).catch(e=>{if(!chifIsPermErr(e))console.warn("f7 auth",e)});
  },delay);
}

async function f7HostProcessQueue(q,isDirect){
  if(!f7Room||!q||f7HostBusy)return;
  const entries=Object.entries(q).filter(([k,v])=>v&&!f7ProcessedActs.has(k)).sort((a,b)=>(a[1].ts||0)-(b[1].ts||0));
  if(!entries.length)return;
  f7HostBusy=true;
  try{
    const st=JSON.parse(JSON.stringify(f7OnState||{}));
    const deck=Array.isArray(f7OnDeck)?JSON.parse(JSON.stringify(f7OnDeck)):[];
    if(!st.phase||st.phase==="waiting"||st.phase==="closed")return;
    st.order=Array.isArray(st.order)?st.order:f7OnIds();
    st.discard=Array.isArray(st.discard)?st.discard:[];
    st.totals=st.totals||{};
    st.hands=st.hands||{};
    st.order.forEach(id=>{
      if(!st.hands[id])st.hands[id]={nums:[],mods:[],secondChance:null,status:"playing"};
      if(!Array.isArray(st.hands[id].nums))st.hands[id].nums=[];
      if(!Array.isArray(st.hands[id].mods))st.hands[id].mods=[];
    });
    if(st.flip3&&!Array.isArray(st.flip3.queued))st.flip3.queued=[];
    if(st.pendingAction&&!Array.isArray(st.pendingAction.queued))st.pendingAction.queued=[];

    let changed=false;
    for(const [actId,act] of entries){
      f7ProcessedActs.add(actId);
      if(!isDirect){try{await remove(f7R("cgAction/"+actId))}catch(_){}}
      if(f7ExecuteAction(st,deck,act))changed=true;
    }
    if(changed){
      await set(f7R("cgDeck"),deck);
      await set(f7R("cgState"),st);
    }
  }finally{f7HostBusy=false}
}

async function f7OnSync(code,isHost){
  f7StopTimers();f7StopOnline();
  f7Room=code;f7Host=isHost;f7Err="";f7ResetFxTrackers();f7ProcessedActs.clear();
  f7Screen="on-lobby";

  f7Un.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="flip7"){f7ReturnCardsHub();return}
    f7Meta=s.val()||{};
    if(f7Screen==="on-lobby"||f7Screen==="on-game")queueDraw("f7",f7Render);
  }));
  f7Un.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    f7OnPlayers=chifActivePlayersMap(s.val());
    if(f7Screen==="on-lobby"||f7Screen==="on-game")queueDraw("f7",f7Render);
  }));
  f7Un.push(onValue(ref(db,"rooms/"+code+"/cgDeck"),s=>{
    f7OnDeck=Array.isArray(s.val())?s.val():[];
  }));
  f7Un.push(onValue(ref(db,"rooms/"+code+"/cgAction"),s=>{
    const q=s.val();
    if(q&&f7Room)f7ScheduleAuthority(q);
  }));
  f7Un.push(onValue(ref(db,"rooms/"+code+"/cgState"),s=>{
    if(!s.exists())return;
    const st=s.val()||{};
    if(st.phase==="closed"){
      f7StopAll();clearSession();stopPresence();
      f7Err="Host closed the Flip 7 room.";f7Screen="start";f7Render();return;
    }
    f7OnState=st;
    if(st.phase==="waiting"){
      f7ResetFxTrackers();
      f7Screen="on-lobby";
      chifApplyGameModeClasses(false,false);
    }else{
      if(f7Screen!=="on-game")H.chifGameOrient=f7PreferredOrient();
      f7Screen="on-game";
      const isNewMatch=Boolean((st.matchId&&st.matchId!==f7LastMatchId)||((+st.evSeq||0)<f7LastEvSeq));
      if(isNewMatch){
        f7LastMatchId=st.matchId||"";
        f7LastEvSeq=0;
        f7MoodFx="";f7JustFrozeUid="";f7JustBustUid="";f7JustShieldUid="";
        f7ClearCinemaDom();
        if(!st.lastFx)window.CHIF_SFX?.play("f7Flip");
      }
      const fx=st.lastFx;
      const fxSeq=+(fx?.seq||0);
      if(fx&&fxSeq>0&&fxSeq!==f7LastEvSeq){
        f7LastEvSeq=fxSeq;
        f7PlayFxPacket(fx);
      }
      if(st.phase==="finished"&&Array.isArray(st.winnerIds)&&st.winnerIds.length){
        const wId=st.winnerIds[0];
        const mKey="f7_"+code+"_"+(st.matchId||st.evSeq);
        if(typeof chifAwardMatchCoins==="function"){
          const sorted=[...(st.order||[])].sort((a,b)=>(+st.totals?.[b]||0)-(+st.totals?.[a]||0));
          chifAwardMatchCoins(mKey,sorted,(st.order||[]).length||2,"Flip 7");
        }
        if(typeof rkAutoRecordNamedWinner==="function"){
          rkAutoRecordNamedWinner(mKey,"flip7",f7OnName(wId),f7OnPlayers[wId]?.photo||"");
        }
      }
    }
    queueDraw("f7",f7Render);
  }));
  f7Render();
}

// ============================================================================
// FLIP 7 RENDERERS (CARDS, PORTRAIT/HORIZONTAL ARENA, TV BIG SCREEN, PHONE CTRL)
// ============================================================================
function f7CardSvgArt(card){
  if(card.k==="freeze"){
    return '<span class="f7-card-art"><svg viewBox="0 0 80 80"><g stroke="#e0f2fe" stroke-width="4.5" stroke-linecap="round"><line x1="40" y1="10" x2="40" y2="70"/><line x1="14" y1="25" x2="66" y2="55"/><line x1="66" y1="25" x2="14" y2="55"/><path d="M32 18 L40 25 L48 18 M32 62 L40 55 L48 62 M20 35 L27 32 L25 24 M60 45 L53 48 L55 56 M60 35 L53 32 L55 24 M20 45 L27 48 L25 56" fill="none" stroke-width="3.2"/></g><circle cx="40" cy="40" r="8" fill="#7dd3fc" stroke="#fff" stroke-width="2.5"/></svg></span>';
  }
  if(card.k==="flip3"){
    return '<span class="f7-card-art"><svg viewBox="0 0 80 80"><rect x="12" y="20" width="26" height="38" rx="5" fill="#fff7ed" stroke="#431407" stroke-width="2.8" transform="rotate(-18 25 39)"/><rect x="27" y="14" width="26" height="38" rx="5" fill="#fde047" stroke="#431407" stroke-width="2.8"/><rect x="42" y="20" width="26" height="38" rx="5" fill="#fff7ed" stroke="#431407" stroke-width="2.8" transform="rotate(18 55 39)"/><polygon points="43,18 29,42 39,42 35,64 53,37 42,37" fill="#dc2626" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/></svg></span>';
  }
  if(card.k==="second"){
    return '<span class="f7-card-art"><svg viewBox="0 0 80 80"><path d="M40 10 L66 20 L62 46 C60 60 40 72 40 72 C40 72 20 60 18 46 L14 20 Z" fill="#4ade80" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/><path d="M40 18 L58 25 L55 45 C53 54 40 63 40 63 C40 63 27 54 25 45 L22 25 Z" fill="#14532d"/><path d="M29 41 L37 50 L53 31" fill="none" stroke="#fde047" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
  }
  return "";
}
function f7CardHtml(card,size="md",extraCls=""){
  if(!card)return "";
  let cls="",val="",tag="",corner="";
  if(card.k==="num"){cls="n-"+card.v;val=String(card.v);corner=val;tag=card.v===7?"★ LUCKY 7":"NUMBER"}
  else if(card.k==="mod"){cls="k-mod";val="+"+card.v;corner=val;tag="BONUS"}
  else if(card.k==="x2"){cls="k-x2";val="×2";corner="×2";tag="DOUBLE"}
  else if(card.k==="freeze"){cls="k-freeze";val="❄️";corner="❄️";tag="FREEZE"}
  else if(card.k==="flip3"){cls="k-flip3";val="⚡3";corner="×3";tag="FLIP 3"}
  else if(card.k==="second"){cls="k-second";val="🛡️";corner="🛡️";tag="2ND CHANCE"}
  const art=f7CardSvgArt(card);
  return '<div class="f7-card '+size+' '+cls+(extraCls?' '+extraCls:'')+'">'
    +'<div class="f7-card-in">'
      +'<span class="f7-card-tl">'+bgEsc(corner)+'</span>'
      +(art||('<span class="f7-card-val">'+val+'</span>'))
      +'<span class="f7-card-tag">'+tag+'</span>'
      +'<span class="f7-card-br">'+bgEsc(corner)+'</span>'
    +'</div></div>';
}

function f7PodBubbleFor(st,id){
  const la=st?.lastAction;
  if(!la)return null;
  if(la.targetId&&la.targetId===id&&la.targetBubble)return {txt:la.targetBubble,tone:la.tone||"gold"};
  if(la.byId===id&&la.bubble)return {txt:la.bubble,tone:la.tone||"gold"};
  return null;
}

function f7RulesModalHtml(){
  const items=[
    ["7️⃣","Chase Flip 7 (+15 Bonus!)","Flip cards one by one to rack up points. Collect 7 DIFFERENT number cards (0–12) to instantly end the round and score +15 BONUS points!"],
    ["💥","Avoid Duplicate Numbers","Deck has twelve 12s, eleven 11s, ten 10s… down to one 1 and one 0. Higher cards score more, but appear way more often! Flip a duplicate number and you BUST for 0 points."],
    ["🏦","Stay Anytime","Tap STAY on your turn to bank your current cards safely for the round. First player to 200 points (at the end of a round) wins!"],
    ["✨","Modifier Cards (+2 to +10 & ×2)","Modifiers NEVER cause a bust! ×2 doubles your Number cards total first, then +2/+4/+6/+8/+10 and any +15 Flip 7 bonus are added on top."],
    ["❄️","Freeze Action","Choose any active player (even yourself!). They immediately bank their current points and are frozen out for the rest of the round."],
    ["⚡","Flip Three Action","Choose any active player — they MUST flip 3 cards in a row (stopping early only if they Bust or hit Flip 7)!"],
    ["🛡️","Second Chance","Hold 1 Second Chance as a shield: if you flip a duplicate number, discard both and stay alive! Draw a spare? Gift it to another player!"]
  ];
  return '<div class="idg-modal" data-f7="rules-close"><div class="idg-modal-box" onclick="event.stopPropagation()">'
    +'<div class="row"><h2>7️⃣ Flip 7 Official Rules</h2><span style="flex:1"></span><button type="button" class="chip" data-f7="rules-close">Close</button></div>'
    +'<p class="idg-small" style="margin:6px 0 10px">Official 94-card push-your-luck deck! Deck persists between rounds and reshuffles discards automatically.</p>'
    +items.map(([i,t,d])=>'<div class="dx-rule-step"><div class="dx-rule-num" style="background:#0f766e;color:#fde047">'+i+'</div><div><b style="display:block;font-size:14px">'+t+'</b><small style="color:#d6cefa;font-size:12px">'+d+'</small></div></div>').join("")
    +'<button type="button" class="btn" style="margin-top:12px" data-f7="rules-close">Got it — Let’s Flip!</button>'
  +'</div></div>';
}

function f7ScoresModalHtml(st){
  const rows=st.order.map(id=>{
    const pl=(st.players||[]).find(p=>p.id===id)||{name:"Player"};
    const h=st.hands?.[id]||{nums:[],mods:[],status:"playing"};
    const c=f7CalcHand(h);
    return {id,name:pl.name,photo:pl.photo,ai:pl.ai,tot:+st.totals?.[id]||0,cur:c.total,status:h.status};
  }).sort((a,b)=>b.tot-a.tot||b.cur-a.cur);
  return '<div class="idg-modal" data-f7="scores-close"><div class="idg-modal-box" onclick="event.stopPropagation()">'
    +'<div class="row"><h2>🏆 Standings · Target '+st.targetScore+'</h2><span style="flex:1"></span><button type="button" class="chip" data-f7="scores-close">Close</button></div>'
    +rows.map((r,i)=>{
      const av=r.photo?'<img class="idg-avatar" style="width:36px;height:36px;border-radius:10px" src="'+bgEsc(r.photo)+'" alt="">':'<div class="idg-avatar" style="width:36px;height:36px;border-radius:10px;display:grid;place-items:center;background:#0f766e;color:#fde047;font-weight:950">'+(r.ai?'🤖':bgEsc((r.name||"P")[0].toUpperCase()))+'</div>';
      return '<div class="f7-sum-row'+(i===0?' top1':'')+'"><span style="font-weight:1000;color:#fde047;min-width:22px">#'+(i+1)+'</span>'+av
        +'<div style="flex:1;min-width:0"><b style="display:block;font-size:14px">'+bgEsc(r.name)+'</b><small style="color:#94a3b8;font-size:11.5px">This round: '+(r.status==="busted"?"💥 BUST (0)":("+"+r.cur+" · "+r.status.toUpperCase()))+'</small></div>'
        +'<b style="font-size:19px;color:#fde047;font-variant-numeric:tabular-nums">'+r.tot+'</b></div>';
    }).join("")
    +'<button type="button" class="btn ghost" style="margin-top:10px" data-f7="scores-close">Close</button>'
  +'</div></div>';
}

function f7InspectModalHtml(st){
  if(!f7InspectUid||!st?.hands?.[f7InspectUid])return "";
  const pl=(st.players||[]).find(p=>p.id===f7InspectUid)||{name:"Player"};
  const h=st.hands[f7InspectUid];
  const calc=f7CalcHand(h);
  const tot=+st.totals?.[f7InspectUid]||0;
  return '<div class="idg-modal" data-f7="inspect-close"><div class="idg-modal-box" onclick="event.stopPropagation()">'
    +'<div class="row"><h2>🃏 '+bgEsc(pl.name)+'’s Table</h2><span style="flex:1"></span><button type="button" class="chip" data-f7="inspect-close">Close</button></div>'
    +'<p class="idg-small" style="margin:4px 0 10px">Total Score: <b style="color:#fde047">'+tot+' / '+st.targetScore+'</b> · Round: <b>'+calc.formula+'</b> ('+h.status.toUpperCase()+')</p>'
    +'<div class="f7-slots-7" style="margin-bottom:10px">'
      +[0,1,2,3,4,5,6].map(i=>h.nums[i]?('<div class="f7-slot filled">'+f7CardHtml(h.nums[i],"md")+'</div>'):('<div class="f7-slot'+(i===6?' slot-7':'')+'">'+(i===6?'7️⃣':(i+1))+'</div>')).join("")
    +'</div>'
    +'<div class="f7-mod-chips" style="margin-bottom:10px">'
      +(h.secondChance?'<span class="f7-mchip sc">🛡️ Second Chance Active</span>':'')
      +(h.mods||[]).map(m=>'<span class="f7-mchip '+(m.k==="x2"?"x2":"plus")+'">'+bgEsc(m.lbl)+'</span>').join("")
      +(!h.secondChance&&!(h.mods||[]).length?'<span class="idg-small">No modifiers or shields yet.</span>':'')
    +'</div>'
    +'<button type="button" class="btn ghost" data-f7="inspect-close">Back to Table</button>'
  +'</div></div>';
}

function f7SharedModalsHtml(st,myId,isOnline,isMyPick){
  if(isMyPick&&st.pendingAction){
    const pa=st.pendingAction;
    const title=pa.type==="freeze"?"❄️ Choose Who to FREEZE!":(pa.type==="flip3"?"⚡ Choose Who Gets FLIP THREE!":"🎁 Gift Spare Second Chance");
    const desc=pa.type==="freeze"
      ?"They immediately bank their current points and are frozen out for the rest of the round!"
      :(pa.type==="flip3"?"They MUST immediately flip 3 cards in a row!":"You already hold a Second Chance — pass this spare shield to another active player.");
    return '<div class="idg-modal"><div class="idg-modal-box">'
      +'<h2 style="margin:0 0 4px">'+title+'</h2>'
      +'<p class="idg-small" style="margin:0 0 10px">'+desc+'</p>'
      +pa.targets.map(tid=>{
        const pl=(st.players||[]).find(p=>p.id===tid)||{name:"Player"};
        const th=st.hands?.[tid]||{nums:[],mods:[],secondChance:null};
        const tc=f7CalcHand(th);
        const av=pl.photo?'<img class="idg-avatar" style="width:38px;height:38px;border-radius:10px" src="'+bgEsc(pl.photo)+'" alt="">':'<div class="idg-avatar" style="width:38px;height:38px;border-radius:10px;display:grid;place-items:center;background:#0f766e;color:#fde047;font-weight:950">'+(pl.ai?'🤖':bgEsc((pl.name||"P")[0].toUpperCase()))+'</div>';
        return '<button type="button" class="f7-target-btn" data-f7="pick-target" data-v="'+bgEsc(tid)+'">'+av
          +'<div style="flex:1;min-width:0"><b style="display:block;font-size:15px">'+bgEsc(pl.name)+(tid===myId?' (You)':'')+'</b>'
          +'<small style="color:#94a3b8;font-size:12px">Total '+(+st.totals?.[tid]||0)+' · Round +'+tc.total+' ('+(th.nums?.length||0)+'/7 nums'+(th.secondChance?' · 🛡️':'')+')</small></div>'
          +'<span style="font-size:20px">'+(pa.type==="freeze"?'❄️':(pa.type==="flip3"?'⚡':'🎁'))+'</span></button>';
      }).join("")
    +'</div></div>';
  }
  if(st.phase==="round_end"&&st.roundSummary){
    const rs=st.roundSummary;
    const canNext=!isOnline||f7Host;
    return '<div class="idg-modal"><div class="idg-modal-box">'
      +'<div style="text-align:center;margin-bottom:10px">'
        +'<span class="f7-pill '+(st.overtime?'ot':'gold')+'">'+(st.overtime?'🔥 OVERTIME TIEBREAKER':'ROUND '+rs.round+' COMPLETE')+'</span>'
        +'<h2 style="margin:6px 0 2px">'+(rs.reason==="flip7"?'🎉 FLIP 7 BONUS ROUND!':'🏁 Round '+rs.round+' Scores')+'</h2>'
        +(rs.endNote&&rs.endNote.includes('BUST')?'<p style="margin:4px 0;font-size:12.5px;font-weight:900;color:#fca5a5">'+bgEsc(rs.endNote)+'</p>':'')+'<p class="idg-small" style="margin:0">First to <b>'+st.targetScore+'</b> points wins · Deck has <b>'+st.deckCount+'</b> cards left</p>'
      +'</div>'
      +rs.rows.map((r,i)=>{
        const dCls=r.flip7?"f7":(r.delta>0?"pos":"zero");
        const dTxt=r.flip7?("🎉 +"+r.delta+" (FLIP 7)"):(r.delta>0?("+"+r.delta):"💥 BUST 0");
        return '<div class="f7-sum-row'+(i===0?' top1':'')+'"><span style="font-weight:1000;color:#fde047;min-width:22px">#'+(i+1)+'</span>'
          +'<div style="flex:1;min-width:0"><b style="display:block;font-size:14.5px">'+bgEsc(r.name)+'</b><small style="color:#94a3b8;font-size:11px">'+bgEsc(r.formula)+'</small></div>'
          +'<span class="f7-sum-delta '+dCls+'">'+dTxt+'</span>'
          +'<b style="font-size:19px;color:#fde047;min-width:38px;text-align:right;font-variant-numeric:tabular-nums">'+r.total+'</b></div>';
      }).join("")
      +(canNext
        ?'<button type="button" class="f7-btn hit" style="width:100%;margin-top:12px" data-f7="next-round"><b>'+(st.overtime?'🔥 Deal Overtime Round!':'🃏 Deal Round '+(rs.round+1))+'</b></button>'
        :'<div class="cg-wait-box" style="margin-top:12px">Waiting for host to deal Round '+(rs.round+1)+'…</div>')
    +'</div></div>';
  }
  if(st.phase==="finished"){
    const rs=st.roundSummary||{rows:[]};
    const champ=rs.rows[0]||{name:"Winner",total:st.targetScore};
    return '<div class="idg-modal"><div class="idg-modal-box" style="text-align:center">'
      +'<div style="font-size:54px;line-height:1;margin-bottom:4px">🏆</div>'
      +'<span class="f7-pill gold">FLIP 7 CHAMPION</span>'
      +'<h2 style="font-size:28px;color:#fde047;margin:6px 0 4px">'+bgEsc(champ.name)+'</h2>'
      +'<p class="idg-small" style="margin:0 0 12px">Won in '+st.roundNum+' rounds with <b>'+champ.total+' points</b>!</p>'
      +'<div style="text-align:left;margin-bottom:12px">'
      +rs.rows.map((r,i)=>'<div class="f7-sum-row'+(i===0?' top1':'')+'"><span style="font-weight:1000;color:#fde047;min-width:22px">#'+(i+1)+'</span><b style="flex:1;font-size:14.5px">'+bgEsc(r.name)+'</b><b style="font-size:18px;color:#fde047">'+r.total+' pts</b></div>').join("")
      +'</div>'
      +(isOnline
        ?(f7Host?'<button type="button" class="f7-btn hit" style="width:100%" data-f7="on-start"><b>↻ Rematch</b></button><button type="button" class="f7-btn ghost" style="width:100%;margin-top:8px" data-f7="on-tolobby"><b>Return to Lobby</b></button>':'<div class="cg-wait-box">Waiting for host to start a rematch…</div>')
        :'<button type="button" class="f7-btn hit" style="width:100%" data-f7="off-start"><b>↻ Play Again</b></button><button type="button" class="f7-btn ghost" style="width:100%;margin-top:8px" data-f7="off-tosetup"><b>Change Settings</b></button>')
    +'</div></div>';
  }
  if(f7ScoresOpen)return f7ScoresModalHtml(st);
  if(f7InspectUid)return f7InspectModalHtml(st);
  return "";
}

function f7Mount(body,extraModal=""){
  const inGame=(f7Screen==="off-game"||f7Screen==="on-game");
  const isTvNow=Boolean(f7Room&&(f7Screen==="on-game"||f7Screen==="on-lobby")&&f7IsTvScreen());
  const isCtrlNow=Boolean(f7Room&&f7Screen==="on-game"&&f7IsTvOnlyCtrl());
  document.body.classList.toggle("tv-screen-on",isTvNow);
  document.body.classList.toggle("tv-ctrl-on",isCtrlNow);
  document.body.classList.remove("tv-ctrl-land");
  document.documentElement.classList.remove("tv-ctrl-land-html");
  if(inGame){
    H.chifGmCtx={kind:"f7",title:"7️⃣ Flip 7",isOnline:Boolean(f7Room),isHost:f7Host,isTv:isTvNow,isCtrl:isCtrlNow,hasScores:true,hasRules:true,meta:f7Meta};
    chifApplyGameModeClasses(true,isTvNow);
  }else{
    chifApplyGameModeClasses(false,false);
  }
  renderToApp("f7:"+f7Screen+(isTvNow?":tv":(isCtrlNow?":ctrl":"")),
    (!inGame
      ?'<div class="row b-page-head"><button type="button" class="ib" data-f7="back" aria-label="Back">‹</button><h2 style="white-space:nowrap">7️⃣ Flip 7</h2><span style="flex:1"></span>'
        +'<button type="button" class="chip" data-f7="rules-open" style="padding:7px 10px;font-size:12.5px;white-space:nowrap;flex:none">? Rules</button>'
        +'<button type="button" class="chip" data-f7="home" style="white-space:nowrap;flex:none">Home</button></div>'
        +'<div class="b-flow">'+(f7Err?'<div class="idg-error">'+bgEsc(f7Err)+'</div>':'')+body+'</div>'
        +'<p class="idg-small" style="text-align:center;margin-top:14px">Card Table · Flip 7 <b style="color:#fde047">v239</b> · '+BUILD+'</p>'
      :body+chifGmFabHtml(H.chifGmCtx)+chifGmRenderMenuModal()
    )
    +(f7RulesOpen?f7RulesModalHtml():"")
    +extraModal
  );
  if(inGame&&!isTvNow){
    requestAnimationFrame(()=>{
      const actPod=document.querySelector(".f7-pod.turn");
      if(actPod&&typeof actPod.scrollIntoView==="function"){
        actPod.scrollIntoView({behavior:"smooth",block:"nearest",inline:"center"});
      }
    });
  }
}

// --- BESPOKE BRUSHED-BRASS BUST RISK SPEEDOMETER & CASINO PADDLE SVG ICONS ---
function f7RiskGaugeHtml(riskPct,hasShield,extraCls=""){
  const pct=Math.max(0,Math.min(100,Math.round(+riskPct||0)));
  const stCls=hasShield?"st-shield":(pct>=42?"st-danger":(pct>=24?"st-warm":"st-safe"));
  const badge=hasShield?"🛡️ SHIELD":(pct>=42?"DANGER":(pct>=24?"WARM":"SAFE"));
  // 240-deg sweep: -120deg (0%) -> +120deg (100%)
  const deg=(-120+(pct/100)*240).toFixed(1);
  // Generate 21 precision radial ticks around the 240deg arc
  let ticks="";
  for(let i=0;i<=20;i++){
    const a=(-210+i*12)*Math.PI/180;
    const major=(i%5===0);
    const r1=major?34.5:37,r2=41.5;
    const x1=(60+Math.cos(a)*r1).toFixed(1),y1=(60+Math.sin(a)*r1).toFixed(1);
    const x2=(60+Math.cos(a)*r2).toFixed(1),y2=(60+Math.sin(a)*r2).toFixed(1);
    ticks+='<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(major?'#f5d57a':'rgba(226,232,240,.55)')+'" stroke-width="'+(major?1.8:1)+'" stroke-linecap="round"/>';
  }
  const uidS="f7g"+(Math.random()*1e5|0);
  const arcStroke=hasShield?"#22c55e":"url(#"+uidS+"_arc)";
  return '<div class="f7-gauge '+stCls+(extraCls?' '+extraCls:'')+'" aria-label="Bust risk '+pct+' percent">'
    +'<svg viewBox="0 0 120 120">'
      +'<defs>'
        +'<linearGradient id="'+uidS+'_brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f7df96"/><stop offset="45%" stop-color="#b88934"/><stop offset="100%" stop-color="#5c4014"/></linearGradient>'
        +'<linearGradient id="'+uidS+'_arc" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stop-color="#22c55e"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#ef4444"/></linearGradient>'
        +'<radialGradient id="'+uidS+'_face" cx="50%" cy="42%" r="56%"><stop offset="0%" stop-color="#243347"/><stop offset="72%" stop-color="#101926"/><stop offset="100%" stop-color="#070c14"/></radialGradient>'
      +'</defs>'
      +'<circle cx="60" cy="60" r="56" fill="url(#'+uidS+'_brass)" stroke="#2b1e0a" stroke-width="2"/>'
      +'<circle cx="60" cy="60" r="50.5" fill="url(#'+uidS+'_face)" stroke="#fde68a" stroke-opacity=".45" stroke-width="1.2"/>'
      // Background dark track (240deg arc from 150deg to 390deg)
      +'<path d="M 22.8 81.5 A 43 43 0 1 1 97.2 81.5" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="7.5" stroke-linecap="round"/>'
      // Glowing color arc
      +'<path d="M 22.8 81.5 A 43 43 0 1 1 97.2 81.5" fill="none" stroke="'+arcStroke+'" stroke-width="6.5" stroke-linecap="round" opacity=".95"/>'
      +ticks
      // 0% and 100% micro labels
      +'<text x="27" y="88" font-size="7.5" font-weight="900" fill="#86efac" text-anchor="middle">0%</text>'
      +'<text x="92" y="88" font-size="7.5" font-weight="900" fill="#fca5a5" text-anchor="middle">100%</text>'
      // Animated Pointer Needle (points UP at 0deg, rotated -120..+120)
      +'<g class="f7-gauge-needle" style="transform:rotate('+deg+'deg)">'
        +'<polygon points="60,17 56.5,60 63.5,60" fill="'+(hasShield?'#4ade80':'#fef08a')+'" stroke="#18120a" stroke-width="1.2" stroke-linejoin="round" opacity=".92"/>'
      +'</g>'
      +'<circle cx="60" cy="60" r="6" fill="url(#'+uidS+'_brass)" stroke="#18120a" stroke-width="1.5"/>'
    +'</svg>'
    +'<div class="f7-gauge-readout">'
      +'<span class="f7-gauge-lbl">'+(hasShield?'SHIELDED':'BUST RISK')+'</span>'
      +'<span class="f7-gauge-pct">'+pct+'%</span>'
      +'<span class="f7-gauge-pill">'+badge+'</span>'
    +'</div>'
  +'</div>';
}

function f7BtnIconSvg(kind){
  if(kind==="hit"){
    return '<span class="f7-btn-ico"><svg viewBox="0 0 40 40"><rect x="6" y="10" width="17" height="23" rx="3.5" fill="#fef3c7" stroke="#5c1f06" stroke-width="2" transform="rotate(-14 14 21)"/><rect x="16" y="7" width="17" height="23" rx="3.5" fill="#fde047" stroke="#5c1f06" stroke-width="2" transform="rotate(11 24 18)"/><path d="M24 13 L26 17 L30 18 L26 19.5 L24 24 L22 19.5 L18 18 L22 17 Z" fill="#dc2626"/></svg></span>';
  }
  if(kind==="stay"){
    return '<span class="f7-btn-ico"><svg viewBox="0 0 40 40"><rect x="4" y="8" width="24" height="22" rx="4" fill="#e2b860" stroke="#062c20" stroke-width="2"/><rect x="7" y="11" width="18" height="16" rx="2.5" fill="#0d4f3a" stroke="#fef08a" stroke-width="1.2"/><circle cx="16" cy="19" r="5" fill="none" stroke="#fde047" stroke-width="2"/><line x1="16" y1="14" x2="16" y2="24" stroke="#fde047" stroke-width="1.5"/><line x1="11" y1="19" x2="21" y2="19" stroke="#fde047" stroke-width="1.5"/><ellipse cx="30" cy="28" rx="6.5" ry="3.2" fill="#f59e0b" stroke="#062c20" stroke-width="1.5"/><ellipse cx="30" cy="24.5" rx="6.5" ry="3.2" fill="#fde047" stroke="#062c20" stroke-width="1.5"/><ellipse cx="30" cy="21" rx="6.5" ry="3.2" fill="#fef08a" stroke="#062c20" stroke-width="1.5"/></svg></span>';
  }
  return '<span class="f7-btn-ico"><svg viewBox="0 0 40 40"><rect x="4" y="10" width="14" height="20" rx="3" fill="#fff7ed" stroke="#450a0a" stroke-width="1.8" transform="rotate(-18 11 20)"/><rect x="13" y="7" width="14" height="20" rx="3" fill="#fde047" stroke="#450a0a" stroke-width="1.8"/><rect x="22" y="10" width="14" height="20" rx="3" fill="#fff7ed" stroke="#450a0a" stroke-width="1.8" transform="rotate(18 29 20)"/><polygon points="22,8 13,22 20,22 17,34 28,19 21,19" fill="#dc2626" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg></span>';
}

function f7CleanTurnHeadline(st){
  const raw=String(st?.lastLog||"Flip 7").replace(/^[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F\s]+/u,"");
  return raw||"Flip 7";
}

// --- TV BIG-SCREEN 4-SIDE GAME-SHOW TABLETOP ---
function f7BuildTvArenaHtml(st){
  const curId=st.order[st.turnIdx];
  const actId=st.pendingAction?st.pendingAction.byId:(st.flip3?st.flip3.targetId:curId);
  const actPl=(st.players||[]).find(p=>p.id===actId)||{name:"Player"};
  const actHand=st.hands?.[actId]||{nums:[],mods:[],secondChance:null,status:"playing"};
  const riskPct=f7CalcBustPct(actHand,st.deckNumCounts,st.deckCount);
  const topLeaderId=[...st.order].sort((a,b)=>(+st.totals?.[b]||0)-(+st.totals?.[a]||0))[0]||"";
  const topLeaderScore=+st.totals?.[topLeaderId]||0;

  const items=st.order.map(id=>{
    const pl=(st.players||[]).find(p=>p.id===id)||{name:"Player"};
    const h=st.hands?.[id]||{nums:[],mods:[],secondChance:null,status:"playing"};
    const calc=f7CalcHand(h);
    const tot=+st.totals?.[id]||0;
    const pct=Math.max(0,Math.min(100,Math.round((tot/st.targetScore)*100)));
    const isAct=(st.phase==="playing"&&actId===id);
    const isF3=(st.phase==="playing"&&st.flip3&&st.flip3.targetId===id);
    return {id,pl,h,calc,tot,pct,isAct,isF3,isLead:(topLeaderScore>0&&id===topLeaderId)};
  });

  const groups=tvGroupSeats(items,f7Meta);
  const renderTvSeat=o=>{
    const av=o.pl.photo?'<img src="'+bgEsc(o.pl.photo)+'" alt="">':bgEsc((o.pl.name||"P")[0].toUpperCase());
    const say=f7PodBubbleFor(st,o.id);
    const stLbl=o.isF3?("⚡ FLIP "+st.flip3.left):(o.h.status==="flip7"?"🎉 FLIP 7":(o.h.status==="busted"?"💥 BUST":(o.h.status==="frozen"?"❄️ FROZEN":(o.h.status==="stayed"?"🏦 +"+o.calc.total:"+"+o.calc.total))));
    const rack=[0,1,2,3,4,5,6].map(i=>{
      const c=o.h.nums?.[i];
      if(c)return '<span class="f7-tv-slot filled n-'+c.v+'">'+c.v+'</span>';
      return '<span class="f7-tv-slot">'+(i===6?'★':'')+'</span>';
    }).join("");
    const extras=(o.h.secondChance?'<span class="f7-pod-chip sc">🛡️</span>':'')
      +(o.h.mods||[]).map(m=>'<span class="f7-pod-chip '+(m.k==="x2"?"x2":"mod")+'">'+bgEsc(m.lbl)+'</span>').join("");
    return '<div class="f7-tv-seat st-'+o.h.status+(o.isAct?' turn':'')+(o.isF3?' is-flip3-tgt':'')+(f7JustFrozeUid===o.id?' just-froze':'')+(f7JustBustUid===o.id?' just-busted':'')+(f7JustShieldUid===o.id?' just-shield':'')+'" data-f7-seat="'+bgEsc(o.id)+'">'
      +(say?'<span class="f7-pod-say '+bgEsc(say.tone)+'">'+bgEsc(say.txt)+'</span>':'')
      +'<div class="f7-tv-seat-hd"><span class="f7-tv-av">'+av+'</span><span class="f7-tv-name">'+(o.isLead?'👑 ':'')+bgEsc(o.pl.name)+'</span><span class="f7-tv-score">'+o.tot+'</span></div>'
      +'<div class="f7-pod-bar"><i style="width:'+o.pct+'%"></i></div>'
      +'<div class="f7-tv-rack">'+rack+'</div>'
      +'<div class="f7-tv-seat-ft"><span class="f7-pod-st '+o.h.status+'">'+stLbl+'</span><div class="f7-pod-mini">'+extras+'</div></div>'
    +'</div>';
  };

  const hasSides=groups.left.length>0||groups.right.length>0;
  const topHtml=groups.top.length?'<div class="f7-tv-rail">'+groups.top.map(renderTvSeat).join("")+'</div>':'';
  const botHtml=groups.bottom.length?'<div class="f7-tv-rail">'+groups.bottom.map(renderTvSeat).join("")+'</div>':'';
  const leftHtml=hasSides?'<div class="f7-tv-sidecol">'+groups.left.map(renderTvSeat).join("")+'</div>':'';
  const rightHtml=hasSides?'<div class="f7-tv-sidecol">'+groups.right.map(renderTvSeat).join("")+'</div>':'';

  const lastActorName=st.lastActor?((st.players||[]).find(p=>p.id===st.lastActor)?.name||""):"";
  const flip3Banner=(st.phase==="playing"&&st.flip3&&st.flip3.left>0)
    ?('<div class="f7-flip3-bar"><span>⚡ FLIP THREE ON '+bgEsc(actPl.name.toUpperCase())+'</span><span class="f7-flip3-pips">'
      +[1,2,3].map(n=>'<i class="'+(n<=st.flip3.left?'on':'')+'"></i>').join("")
    +'</span></div>'):'';
  const pickBanner=(st.phase==="playing"&&st.pendingAction)
    ?('<div class="f7-flip3-bar" style="background:linear-gradient(135deg,#0284c7,#1d4ed8)"><span>'+(st.pendingAction.type==="freeze"?'❄️':(st.pendingAction.type==="flip3"?'⚡':'🎁'))+' '+bgEsc(actPl.name)+' is choosing a target on their phone…</span></div>'):'';

  const tvMood=f7MoodFx||(st.flip3?"mood-flip3":"");
  const modalHtml=f7SharedModalsHtml(st,"",true,false);

  return '<div class="f7-tv-arena '+tvMood+'">'
    +'<div class="f7-tv-top" style="padding:6px 56px">'
      +'<div class="f7-tv-brand"><b>7️⃣ FLIP 7</b><small>📺 '+bgEsc(actPl.name)+'’s Turn · Goal '+st.targetScore+' pts</small></div>'
      +'<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">'
        +'<span class="f7-c-pill '+(st.overtime?'ot':'gold')+'">'+(st.overtime?'🔥 OVERTIME':'ROUND '+st.roundNum)+'</span>'
        +'<span class="f7-c-pill deck">🃏 '+st.deckCount+' LEFT</span>'
        +'<span class="f7-c-pill room">🌐 '+bgEsc(f7Room)+'</span>'
        +tvLiveToggleBtnHtml("f7",f7Meta,f7Host||f7IsTvScreen())
      +'</div>'
    +'</div>'
    +topHtml
    +'<div class="f7-tv-mid'+(hasSides?'':' no-sides')+'">'
      +leftHtml
      +'<div class="f7-tv-center">'
        +flip3Banner+pickBanner
        +'<div class="f7-ticker '+bgEsc(st.lastTone||"")+'" data-anim-key="f7tv:'+st.evSeq+'">'+bgEsc(st.lastLog||"")+'</div>'
        +'<div class="f7-tv-piles">'
          +'<div class="f7-dealer-unit">'
            +'<div class="f7-gauge-bracket">'+f7RiskGaugeHtml(riskPct,Boolean(actHand.secondChance))+'</div>'
            +'<div class="f7-deck-btn">'
              +(st.deckCount>10?'<span class="f7-deck-layer l1"></span>':'')
              +(st.deckCount>2?'<span class="f7-deck-layer l2"></span>':'')
              +'<div class="f7-deck-top"><b>7</b><small>FLIP 7</small></div>'
              +'<span class="f7-deck-cnt">'+st.deckCount+' left</span>'
            +'</div>'
          +'</div>'
          +'<div class="f7-spot-wrap">'
            +'<span class="f7-spot-lbl">'+(lastActorName?('LAST · '+bgEsc(lastActorName)):'LAST FLIP')+'</span>'
            +(st.lastCard
              ?f7CardHtml(st.lastCard,"lg","pop")
              :'<div class="f7-card lg n-0" style="opacity:.45"><div class="f7-card-in"><span class="f7-card-val">?</span><span class="f7-card-tag">READY</span></div></div>')
          +'</div>'
        +'</div>'
      +'</div>'
      +rightHtml
    +'</div>'
    +botHtml
  +'</div>'+modalHtml;
}

// --- TV MODE PHONE CONTROLLER (`tv-only`) ---
function f7BuildTvCtrlHtml(st){
  const myId=H.uid;
  const curId=st.order[st.turnIdx];
  const myHand=st.hands?.[myId]||{nums:[],mods:[],secondChance:null,status:"playing"};
  const myCalc=f7CalcHand(myHand);
  const myTot=+st.totals?.[myId]||0;
  const riskPct=f7CalcBustPct(myHand,st.deckNumCounts,st.deckCount);
  const isMyTurn=(st.phase==="playing"&&!st.pendingAction&&!st.flip3&&curId===myId&&myHand.status==="playing");
  const isMyFlip3=(st.phase==="playing"&&st.flip3&&st.flip3.targetId===myId&&st.flip3.left>0);
  const isMyPick=(st.phase==="playing"&&st.pendingAction&&st.pendingAction.byId===myId);
  const actId=st.pendingAction?st.pendingAction.byId:(st.flip3?st.flip3.targetId:curId);
  const actName=(st.players||[]).find(p=>p.id===actId)?.name||"Player";
  const isLand=(H.chifGameOrient==="landscape");

  const slotsHtml='<div class="f7-slots-7">'+[0,1,2,3,4,5,6].map(i=>{
    const c=myHand.nums?.[i];
    if(c)return '<div class="f7-slot filled">'+f7CardHtml(c,"md",(st.lastCard&&st.lastCard.id===c.id)?"pop":"")+'</div>';
    return '<div class="f7-slot'+(i===6?' slot-7'+(myHand.nums?.length>=5?' hot-chase':''):'')+'">'+(i===6?'+15':(i+1))+'</div>';
  }).join("")+'</div>';

  let dockHtml="";
  if(isMyFlip3){
    dockHtml='<div class="f7-dock single"><button type="button" class="f7-btn flip3 f7-ctrl-big-btn" data-f7="flip3-step">'+f7BtnIconSvg("flip3")+'<span class="f7-btn-copy"><b>FLIP CARD ('+st.flip3.left+' LEFT!)</b><small>Forced by Flip Three — tap to flip on TV</small></span></button></div>';
  }else if(isMyTurn){
    dockHtml='<div class="f7-dock">'
      +'<button type="button" class="f7-btn hit f7-ctrl-big-btn" data-f7="hit">'+f7BtnIconSvg("hit")+'<span class="f7-btn-copy"><b>HIT · FLIP</b><small>'+(myHand.secondChance?'SHIELDED · SAFE FLIP':(riskPct+'% BUST RISK'))+'</small></span></button>'
      +'<button type="button" class="f7-btn stay f7-ctrl-big-btn" data-f7="stay">'+f7BtnIconSvg("stay")+'<span class="f7-btn-copy"><b>STAY &amp; BANK</b><small>+'+myCalc.total+' PTS TO BANK</small></span></button>'
    +'</div>';
  }else{
    dockHtml='<div class="f7-dock single"><div class="gm-wait-pill" style="min-height:52px;width:100%;font-size:13.5px">📺 Eyes on TV · '+(st.pendingAction?(bgEsc(actName)+' is choosing a target…'):(st.flip3?(bgEsc(actName)+' is flipping ('+st.flip3.left+' left)…'):(bgEsc(actName)+'’s turn')))+'</div></div>';
  }

  const ctrlMood=f7MoodFx||(st.flip3?"mood-flip3":"");
  const lastCardTag=st.lastCard?('<span class="f7-ctrl-lastchip">LAST: '+bgEsc(st.lastCard.lbl||String(st.lastCard.v??""))+'</span>'):'';
  return '<div class="f7-ctrl-arena '+ctrlMood+'">'
    +'<div class="f7-top-console">'
      +'<div class="f7-console-bar tone-'+bgEsc(st.lastTone||"gold")+'" data-anim-key="f7c:'+st.evSeq+'">'
        +'<span class="f7-c-pill gold">🏆 '+myTot+'/'+st.targetScore+'</span>'
        +'<span class="f7-c-turn">'+(isMyFlip3?'⚡ YOUR FLIP 3!':(isMyTurn?'YOUR TURN! HIT OR STAY?':('📺 '+bgEsc(actName)+'’S TURN')))+'</span>'
        +lastCardTag
        +'<button type="button" class="f7-c-orient" data-f7="toggle-orient"><svg viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="2"/></svg>'+(isLand?'VERTICAL':'HORIZONTAL')+'</button>'
      +'</div>'
    +'</div>'
    +(st.lastLog?'<div class="f7-ctrl-ticker '+bgEsc(st.lastTone||"")+'" data-anim-key="f7cl:'+st.evSeq+'">'+bgEsc(st.lastLog)+'</div>':'')
    +'<div class="f7-ctrl-hero'+(isMyTurn||isMyFlip3?' my-turn':'')+'">'
      +'<div style="display:flex;align-items:center;justify-content:center;gap:14px;width:100%;flex-wrap:wrap">'
        +f7RiskGaugeHtml(riskPct,Boolean(myHand.secondChance))
        +'<div style="flex:1;min-width:200px">'
          +'<div class="f7-board-head" style="margin-bottom:7px"><b>🎯 Your Cards ('+(myHand.nums?.length||0)+'/7)</b><span class="f7-score-calc">'+(myHand.status==="busted"?'💥 BUST (0)':('Round: '+myCalc.formula))+'</span></div>'
          +slotsHtml
          +'<div class="f7-mod-chips" style="justify-content:center;margin-top:8px">'
            +(myHand.secondChance?'<span class="f7-mchip sc">🛡️ Second Chance</span>':'')
            +(myHand.mods||[]).map(m=>'<span class="f7-mchip '+(m.k==="x2"?"x2":"plus")+'">'+bgEsc(m.lbl)+'</span>').join("")
          +'</div>'
        +'</div>'
      +'</div>'
    +'</div>'
    +dockHtml
  +'</div>'+f7SharedModalsHtml(st,myId,true,isMyPick);
}

// --- MAIN FULLSCREEN TABLETOP (VERTICAL + HORIZONTAL CASINO LOUNGE) ---
function f7BuildArenaHtml(st,isOnline){
  if(isOnline&&f7IsTvScreen())return f7BuildTvArenaHtml(st);
  if(isOnline&&f7IsTvOnlyCtrl())return f7BuildTvCtrlHtml(st);

  const myId=isOnline?H.uid:(f7Mode==="ai"?"p0":(st.pendingAction?.byId||st.flip3?.targetId||st.order[st.turnIdx]));
  const curId=st.order[st.turnIdx];
  const focusId=isOnline
    ?(st.hands?.[myId]?myId:curId)
    :(f7Mode==="ai"?"p0":(st.pendingAction?.byId||st.flip3?.targetId||curId));

  const focusPl=(st.players||[]).find(p=>p.id===focusId)||{name:"Player"};
  const focusHand=st.hands?.[focusId]||{nums:[],mods:[],secondChance:null,status:"playing"};
  const focusCalc=f7CalcHand(focusHand);
  const focusTot=+st.totals?.[focusId]||0;
  const riskPct=f7CalcBustPct(focusHand,st.deckNumCounts,st.deckCount);

  const isMyTurn=(st.phase==="playing"&&!st.pendingAction&&!st.flip3&&curId===myId&&st.hands[myId]?.status==="playing");
  const isMyFlip3=(st.phase==="playing"&&st.flip3&&st.flip3.targetId===myId&&st.flip3.left>0);
  const isMyPick=(st.phase==="playing"&&st.pendingAction&&st.pendingAction.byId===myId);
  const isLand=(H.chifGameOrient==="landscape");

  const topLeaderId=[...st.order].sort((a,b)=>(+st.totals?.[b]||0)-(+st.totals?.[a]||0))[0]||"";
  const topLeaderScore=+st.totals?.[topLeaderId]||0;

  const rivalsHtml='<div class="f7-rivals">'+st.order.map(id=>{
    const pl=(st.players||[]).find(p=>p.id===id)||{name:"Player"};
    const h=st.hands?.[id]||{nums:[],mods:[],secondChance:null,status:"playing"};
    const calc=f7CalcHand(h);
    const tot=+st.totals?.[id]||0;
    const pct=Math.max(0,Math.min(100,Math.round((tot/st.targetScore)*100)));
    const isAct=(st.phase==="playing"&&((st.flip3&&st.flip3.targetId===id)||(!st.flip3&&curId===id)));
    const isF3=(st.phase==="playing"&&st.flip3&&st.flip3.targetId===id);
    const isLead=(topLeaderScore>0&&id===topLeaderId);
    const av=pl.photo?'<img src="'+bgEsc(pl.photo)+'" alt="">':(pl.ai?'🤖':bgEsc((pl.name||"P")[0].toUpperCase()));
    const stLbl=isF3?("⚡ FLIP "+st.flip3.left):(h.status==="flip7"?"🎉 FLIP 7":(h.status==="busted"?"💥 BUST":(h.status==="frozen"?"❄️ FROZEN":(h.status==="stayed"?"🏦 +"+calc.total:"+"+calc.total))));
    const miniHtml=(h.nums||[]).slice(0,7).map(c=>'<span class="f7-pod-chip n-'+c.v+'">'+c.v+'</span>').join("")
      +(h.mods||[]).map(m=>'<span class="f7-pod-chip '+(m.k==="x2"?"x2":"mod")+'">'+bgEsc(m.lbl)+'</span>').join("")
      +(h.secondChance?'<span class="f7-pod-chip sc">🛡️</span>':'');
    const say=f7PodBubbleFor(st,id);
    return '<button type="button" class="f7-pod st-'+h.status+(isAct?' turn':'')+(isF3?' is-flip3-tgt':'')+(f7JustFrozeUid===id?' just-froze':'')+(f7JustBustUid===id?' just-busted':'')+(f7JustShieldUid===id?' just-shield':'')+'" data-f7="inspect" data-v="'+bgEsc(id)+'" data-f7-seat="'+bgEsc(id)+'">'
      +(say?'<span class="f7-pod-say '+bgEsc(say.tone)+'">'+bgEsc(say.txt)+'</span>':'')
      +'<div class="f7-pod-top"><span class="f7-pod-av">'+av+'</span><span class="f7-pod-name">'+(isLead?'👑 ':'')+bgEsc(pl.name)+(id===myId&&isOnline?' (You)':'')+'</span><span class="f7-pod-tot">'+tot+'</span></div>'
      +'<div class="f7-pod-bar"><i style="width:'+pct+'%"></i></div>'
      +'<div class="f7-pod-sub"><span class="f7-pod-st '+h.status+'">'+stLbl+'</span><span class="f7-pod-mini">'+(miniHtml||'<span style="opacity:.45">—</span>')+'</span></div>'
    +'</button>';
  }).join("")+'</div>';

  const slotsHtml='<div class="f7-slots-7">'+[0,1,2,3,4,5,6].map(i=>{
    const c=focusHand.nums?.[i];
    if(c){
      const isFresh=(st.lastCard&&st.lastCard.id===c.id);
      return '<div class="f7-slot filled">'+f7CardHtml(c,"md",isFresh?"pop":"")+'</div>';
    }
    const hotChase=(i===6&&(focusHand.nums?.length||0)>=5&&focusHand.status==="playing");
    return '<div class="f7-slot'+(i===6?' slot-7'+(hotChase?' hot-chase':''):'')+'">'+(i===6?'+15':(i+1))+'</div>';
  }).join("")+'</div>';

  const modsHtml='<div class="f7-mods-row"><div class="f7-mod-chips">'
    +(focusHand.secondChance?'<span class="f7-mchip sc">🛡️ Second Chance</span>':'')
    +(focusHand.mods||[]).map(m=>'<span class="f7-mchip '+(m.k==="x2"?"x2":"plus")+'">'+bgEsc(m.lbl)+'</span>').join("")
    +(focusCalc.flip7?'<span class="f7-mchip f7">🎉 FLIP 7 (+15)</span>':'')
    +(!focusHand.secondChance&&!(focusHand.mods||[]).length&&!focusCalc.flip7?'<span style="font-size:11px;color:#94a3b8;font-weight:750">Collect 7 unique numbers for +15 bonus!</span>':'')
  +'</div><span style="font-size:11px;font-weight:950;color:#bae6fd">'+(focusHand.nums?.length||0)+'/7 Numbers</span></div>';

  const boardPanelHtml='<div class="f7-board-panel'+(isMyTurn||isMyFlip3?' my-turn':'')+(focusHand.status==="frozen"?' is-frozen':'')+(focusHand.status==="busted"?' is-busted':'')+(focusCalc.flip7?' is-flip7':'')+'">'
    +'<div class="f7-board-head">'
      +'<div class="f7-board-who"><b>'+(focusId===myId&&f7Mode!=="pass"?'🎯 Your Table':('🎯 '+bgEsc(focusPl.name)+'’s Table'))+'</b><span style="font-size:11.5px;color:#94a3b8;font-weight:850">Total '+focusTot+'/'+st.targetScore+'</span></div>'
      +'<span class="f7-score-calc">'+(focusHand.status==="busted"?'💥 BUST (0)':(focusHand.status==="frozen"?'❄️ FROZEN · +'+focusCalc.total:('Round: '+focusCalc.formula)))+'</span>'
    +'</div>'
    +slotsHtml+modsHtml
  +'</div>';

  const deckBtn='<button type="button" class="f7-deck-btn'+(isMyTurn||isMyFlip3?' can-hit':'')+'" data-f7="'+(isMyFlip3?'flip3-step':'hit')+'" '+(isMyTurn||isMyFlip3?'':'disabled')+'>'
    +(st.deckCount>10?'<span class="f7-deck-layer l1"></span>':'')
    +(st.deckCount>2?'<span class="f7-deck-layer l2"></span>':'')
    +'<div class="f7-deck-top"><b>7</b><small>FLIP 7</small></div>'
    +'<span class="f7-deck-cnt">'+st.deckCount+' left</span>'
  +'</button>';

  const dealerUnitHtml='<div class="f7-dealer-unit">'
    +'<div class="f7-gauge-bracket">'+f7RiskGaugeHtml(riskPct,Boolean(focusHand.secondChance))+'</div>'
    +deckBtn
  +'</div>';

  const lastActorName=st.lastActor?((st.players||[]).find(p=>p.id===st.lastActor)?.name||""):"";
  const spotHtml='<div class="f7-spot-wrap"><span class="f7-spot-lbl">'+(lastActorName?('LAST · '+bgEsc(lastActorName)):'LAST FLIP')+'</span>'
    +(st.lastCard
      ?f7CardHtml(st.lastCard,"lg","pop"+(focusHand.status==="busted"&&st.lastActor===focusId?" is-bust":""))
      :'<div class="f7-card lg n-0" style="opacity:.45"><div class="f7-card-in"><span class="f7-card-val">?</span><span class="f7-card-tag">READY</span></div></div>')
  +'</div>';

  const flip3Banner=(st.phase==="playing"&&st.flip3&&st.flip3.left>0)
    ?('<div class="f7-flip3-bar"><span>⚡ FLIP THREE · '+bgEsc((st.players||[]).find(p=>p.id===st.flip3.targetId)?.name||"Player")+'</span><span class="f7-flip3-pips">'
      +[1,2,3].map(n=>'<i class="'+(n<=st.flip3.left?'on':'')+'"></i>').join("")
    +'</span></div>'):'';

  let dockHtml="";
  if(isMyFlip3){
    dockHtml='<div class="f7-dock single"><button type="button" class="f7-btn flip3" data-f7="flip3-step">'+f7BtnIconSvg("flip3")+'<span class="f7-btn-copy"><b>FLIP CARD ('+st.flip3.left+' LEFT!)</b><small>Forced by Flip Three — good luck!</small></span></button></div>';
  }else if(isMyTurn){
    dockHtml='<div class="f7-dock">'
      +'<button type="button" class="f7-btn hit" data-f7="hit">'+f7BtnIconSvg("hit")+'<span class="f7-btn-copy"><b>HIT · FLIP</b><small>'+(focusHand.secondChance?'SHIELDED · SAFE FLIP':(riskPct+'% BUST RISK'))+'</small></span></button>'
      +'<button type="button" class="f7-btn stay" data-f7="stay">'+f7BtnIconSvg("stay")+'<span class="f7-btn-copy"><b>STAY &amp; BANK</b><small>+'+focusCalc.total+' PTS TO BANK</small></span></button>'
    +'</div>';
  }else if(st.phase==="playing"){
    const waitActor=st.pendingAction?st.pendingAction.byId:(st.flip3?st.flip3.targetId:curId);
    const wName=(st.players||[]).find(p=>p.id===waitActor)?.name||"Player";
    const wMsg=st.pendingAction
      ?(wName+' is choosing a target…')
      :(st.flip3?(wName+' is flipping '+st.flip3.left+' forced card'+(st.flip3.left===1?'':'s')+'…'):('Waiting for '+wName+'…'));
    dockHtml='<div class="f7-dock single"><div class="gm-wait-pill" style="min-height:48px;width:100%;font-size:13.5px">⏳ '+bgEsc(wMsg)+'</div></div>';
  }

  const ambientMood=f7MoodFx||(st.flip3?"mood-flip3":((!focusHand.secondChance&&riskPct>=42)||(focusHand.nums?.length>=6)?"mood-hot":((!focusHand.secondChance&&riskPct>=24)?"mood-warm":"")));
  const modalHtml=f7SharedModalsHtml(st,myId,isOnline,isMyPick);
  const consoleHeadline=f7CleanTurnHeadline(st);

  return '<div class="f7-arena '+ambientMood+'">'
    +'<div class="f7-top-console">'
      +'<div class="f7-console-bar tone-'+bgEsc(st.lastTone||"gold")+'" data-anim-key="f7t:'+st.evSeq+'">'
        +'<span class="f7-c-pill '+(st.overtime?'ot':'gold')+'">'+(st.overtime?'🔥 OVERTIME':'ROUND '+st.roundNum)+' · GOAL '+st.targetScore+'</span>'
        +'<span class="f7-c-turn">'+bgEsc(consoleHeadline)+'</span>'
        +'<span class="f7-c-pill deck">'+st.deckCount+' CARDS LEFT</span>'
        +(isOnline?'<span class="f7-c-pill room">🌐 '+bgEsc(f7Room)+'</span>':'')
        +'<button type="button" class="f7-c-orient" data-f7="toggle-orient" title="Switch Vertical / Horizontal Fullscreen">'
          +'<svg viewBox="0 0 24 24">'+(isLand?'<rect x="6" y="2" width="12" height="20" rx="2"/>':'<rect x="2" y="6" width="20" height="12" rx="2"/>')+'</svg>'
          +(isLand?'VERTICAL':'HORIZONTAL')
        +'</button>'
      +'</div>'
    +'</div>'
    +'<div class="f7-main-grid">'
      +'<div class="f7-roster-col">'
        +'<div class="f7-roster-hdr"><span>🪑 Players ('+st.order.length+')</span><span>Goal '+st.targetScore+'</span></div>'
        +rivalsHtml
      +'</div>'
      +'<div class="f7-play-col">'
        +'<div class="f7-center-stage">'
          +flip3Banner
          +'<div class="f7-table-mid">'+dealerUnitHtml+spotHtml+'</div>'
        +'</div>'
        +boardPanelHtml
        +dockHtml
      +'</div>'
    +'</div>'
  +'</div>'+modalHtml;
}

function f7Render(){
  if(!f7Screen)return;

  if(f7Screen==="start"){
    const thumb=window.CHIF_ART&&window.CHIF_ART.isReady("flip7")
      ?('<div class="f7-hero-thumb">'+window.CHIF_ART.imgHtml("flip7","","Flip 7")+'</div>')
      :'<div class="f7-hero-thumb" style="display:grid;place-items:center;font-size:38px">7️⃣</div>';
    f7Mount(
      '<div class="f7-hero">'+thumb+'<div class="f7-hero-copy"><small>OFFICIAL 94-CARD DECK · TV MODE &amp; HORIZONTAL FS</small><b>FLIP 7</b><p>Flip numbers 0–12, stack +2/+10 &amp; ×2 modifiers, unleash Freeze &amp; Flip Three with cinematic pop-outs, dodge duplicates with Second Chance, and chase 7 unique numbers!</p></div></div>'
      +'<div class="cg-mode-grid">'
        +'<button type="button" class="f7-mode-card m-ai" data-f7="open-ai"><span class="cg-m-ico">🤖</span><div><b>Offline · Solo vs Smart AI</b><small>Play instantly against 1–5 clever bots in Vertical or Horizontal Fullscreen.</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
        +'<button type="button" class="f7-mode-card m-pass" data-f7="open-pass"><span class="cg-m-ico">📱</span><div><b>Offline · Pass &amp; Play</b><small>2–10 players on one screen — instant face-up rounds to 200 points!</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
        +'<button type="button" class="f7-mode-card m-on" data-f7="open-online"><span class="cg-m-ico">📺</span><div><b>Online Multiplayer &amp; TV Mode</b><small>2–12 players on phones + optional Jackbox-style TV Big Screen tabletop!</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'</div>'
    );
    return;
  }

  if(f7Screen==="off-setup"){
    const isAi=(f7Mode==="ai");
    const targetChips=[100,150,200,300].map(t=>'<button type="button" class="chip'+(f7Cfg.targetScore===t?' on':'')+'" data-f7="cfg-target" data-v="'+t+'">'+t+' pts'+(t===200?' ★':'')+'</button>').join("");
    let body='<div class="idg-intro"><b>'+(isAi?'🤖 Flip 7 · Solo vs Smart AI':'📱 Flip 7 · Pass &amp; Play')+'</b><p>'+(isAi?'Pick how many bots to battle and your target score.':'Add 2–10 players around the table. All Flip 7 cards are face-up!')+'</p></div>';
    if(isAi){
      body+='<div class="sec"><h3>Opponents (Smart AI Bots)</h3><div class="chips">'
        +[1,2,3,4,5].map(n=>'<button type="button" class="chip'+(f7Cfg.aiCount===n?' on':'')+'" data-f7="cfg-ai" data-v="'+n+'">'+n+' Bot'+(n===1?'':'s')+' ('+(n+1)+'P)</button>').join("")
      +'</div></div>';
    }else{
      body+='<div class="sec"><h3><span>Players ('+f7Cfg.passPlayers.length+'/10)</span>'
        +(f7Cfg.passPlayers.length<10?'<button type="button" class="chip on" style="padding:4px 10px;font-size:12px" data-f7="pass-add">+ Add Player</button>':'')
      +'</h3>'
      +f7Cfg.passPlayers.map((nm,i)=>'<div class="row"><input type="text" maxlength="18" value="'+bgEsc(nm)+'" placeholder="Player '+(i+1)+'" data-f7-pname="'+i+'">'
        +(f7Cfg.passPlayers.length>2?'<button type="button" class="ib" data-f7="pass-del" data-i="'+i+'" aria-label="Remove">✕</button>':'')
      +'</div>').join("")+'</div>';
    }
    body+='<div class="sec"><h3>Target Score to Win</h3><div class="chips">'+targetChips+'</div></div>'
      +'<button type="button" class="f7-btn hit" style="width:100%" data-f7="off-start"><b>7️⃣ Deal Cards &amp; Play!</b><small>Vertical &amp; Horizontal Fullscreen ready</small></button>';
    f7Mount(body);
    return;
  }

  if(f7Screen==="off-game"&&f7Off){
    f7Mount(f7BuildArenaHtml(f7Off.state,false));
    return;
  }

  if(f7Screen==="on-start"){
    f7Mount('<div class="idg-intro"><b>📺 Flip 7 Online &amp; TV Mode</b><p>Host a live Flip 7 table for 2–12 players! Put a TV or laptop on the big screen and play from phones like a live game show.</p></div>'
      +'<button type="button" class="btn" data-f7="on-create-form">Create a room</button>'
      +'<button type="button" class="btn ghost" data-f7="on-join-form">Join a room</button>');
    return;
  }

  if(f7Screen==="on-create"||f7Screen==="on-join"){
    const c=(f7Screen==="on-create");
    f7Mount('<div class="idg-entry-hero"><span>'+(c?'HOST ':'JOIN ')+'FLIP 7</span><b>'+(c?'Open a Flip 7 table':'Enter the room code')+'</b><p>'+(c?'Create a live room for 2–12 players (optional TV Big Screen inside lobby).':'Enter the 7-character code shown on the host or TV screen.')+'</p></div>'
      +profileFieldHtml()
      +(c?'':'<div class="sec idg-code-entry"><h3>Room code</h3><input id="f7-code" maxlength="7" value="'+bgEsc(f7JoinCode)+'" placeholder="7-character code" autocapitalize="characters"></div>')
      +'<button type="button" class="btn" data-f7="'+(c?'on-make':'on-dojoin')+'" '+(f7Busy?'disabled':'')+'>'+(f7Busy?'Connecting…':(c?'Create room':'Join room'))+'</button>');
    return;
  }

  if(f7Screen==="on-lobby"&&f7Room){
    const ids=f7OnIds();
    const tgt=+f7Meta.targetScore||200;
    const tvUid=f7TvUid(),tvOn=Boolean(tvUid&&f7OnPlayers[tvUid]),isMeTv=tvOn&&tvUid===H.uid;
    const sideMap=tvResolveSides(ids,f7Meta);
    const tvCard=tvLobbyControlsHtml({prefix:"f7",isHost:f7Host,allIds:f7AllIds(),activeOrder:ids,meta:f7Meta,playersMap:f7OnPlayers,nameFn:f7OnName});
    const tvRow=tvOn?'<div class="idg-player" style="border:1.5px solid #fde047;background:rgba(250,204,21,.08)"><span class="rof-seat-num" style="background:#fde047;color:#1f1300">📺</span><b style="flex:1">'+bgEsc(f7OnName(tvUid))+(tvUid===H.uid?' (This Screen)':'')+' <span class="tv-badge gold">TV TABLETOP</span></b>'+(f7Host?'<button type="button" class="tv-assign-btn is-tv" data-f7="tv-set" data-v="">✕ Unassign</button>':'')+'</div>':'';
    const plHtml=tvRow+ids.map((id,idx)=>{
      const pl=f7OnPlayers[id]||{};
      const av=pl.photo?'<img class="idg-avatar" style="width:40px;height:40px;border-radius:10px" src="'+bgEsc(pl.photo)+'" alt="">':'<div class="idg-avatar" style="width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:#0f766e;color:#fde047;font-weight:950">'+bgEsc((pl.name||"P")[0].toUpperCase())+'</div>';
      const curSide=sideMap[id]||"bottom";
      const sideBtns=tvOn&&f7Host?('<div class="tv-side-pills">'+["top","left","bottom","right"].map(sk=>'<button type="button" class="tv-side-btn'+(curSide===sk?' on':'')+'" data-f7="tv-side" data-f7-id="'+bgEsc(id)+'" data-v="'+sk+'">'+TV_SIDE_META[sk].ico+'</button>').join('')+'</div>'):(tvOn?'<span class="uno-seat-loc">'+TV_SIDE_META[curSide].ico+' '+TV_SIDE_META[curSide].lbl+'</span>':'');
      const mv=f7Host&&ids.length>1?('<div class="rof-seat-move"><button type="button" data-f7="seat-up" data-i="'+idx+'" '+(idx===0?'disabled':'')+'>▲</button><button type="button" data-f7="seat-dn" data-i="'+idx+'" '+(idx===ids.length-1?'disabled':'')+'>▼</button></div>'):'';
      const tvBtn=f7Host&&!tvOn?'<button type="button" class="tv-assign-btn" data-f7="tv-set" data-v="'+bgEsc(id)+'">📺 TV</button>':'';
      return '<div class="idg-player" style="flex-wrap:wrap;gap:8px"><span class="rof-seat-num">#'+(idx+1)+'</span>'+av+'<b style="flex:1;min-width:0">'+bgEsc(pl.name||"Player")+(id===f7Meta.hostUid?' 👑':'')+(id===H.uid?' (You)':'')+'</b>'+tvBtn+sideBtns+mv+'</div>';
    }).join("");
    const tgtHtml=f7Host
      ?('<div class="sec"><h3>Target Score</h3><div class="chips">'+[100,150,200,300].map(t=>'<button type="button" class="chip'+(tgt===t?' on':'')+'" data-f7="on-target" data-v="'+t+'">'+t+' pts'+(t===200?' ★':'')+'</button>').join("")+'</div></div>')
      :('<div class="sec"><h3>Target Score</h3><p class="idg-small" style="margin:0">First to <b style="color:#fde047">'+tgt+' points</b> wins!</p></div>');
    f7Mount(
      '<div class="'+(isMeTv?'tv-big-code-hero':'idg-intro')+'"><p style="margin:0;text-align:center">ROOM CODE</p><div class="idg-code">'+bgEsc(f7Room)+'</div><p style="text-align:center">Flip 7 · Share with friends (Quick Join &amp; QR ready!)</p></div>'
      +tvCard
      +'<div class="sec"><h3><span>🪑 Players · '+ids.length+'/12</span>'+(f7Host&&ids.length>1?'<button type="button" class="chip" style="padding:4px 10px;font-size:12px" data-f7="seat-shuf">🔀 Shuffle</button>':'')+'</h3>'+plHtml+'</div>'
      +tgtHtml
      +(f7Host
        ?'<button type="button" class="f7-btn hit" style="width:100%" data-f7="on-start" '+(ids.length<2?'disabled':'')+'><b>'+(ids.length<2?'Need 2+ Players ('+ids.length+'/2)':'7️⃣ Deal Cards &amp; Start!')+'</b></button>'
        :'<div class="cg-wait-box">Waiting for '+bgEsc(f7OnName(f7Meta.hostUid))+' to start the match…</div>')
      +'<button type="button" class="btn ghost" data-f7="on-leave">'+(f7Host?'Close Room':'Leave Room')+'</button>'
    );
    return;
  }

  if(f7Screen==="on-game"&&f7Room&&f7OnState?.order){
    f7Mount(f7BuildArenaHtml(f7OnState,true));
    return;
  }
}

// --- Flip 7 Input & Click Listeners (Zero Dead Buttons!) ---
CHIF.input.onInput(["#f7-code", "data-f7-pname"],e=>{
  const pInp=e.target.closest("[data-f7-pname]");
  if(pInp){
    const i=+pInp.dataset.f7Pname;
    if(f7Cfg.passPlayers[i]!==undefined)f7Cfg.passPlayers[i]=pInp.value;
    return;
  }
  if(e.target?.id==="f7-code"){
    f7JoinCode=e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,"");
  }
},false);

CHIF.input.onClick(["data-f7"],async e=>{
  const btn=e.target.closest("[data-f7]");
  if(!btn)return;
  const a=btn.dataset.f7;
  if((a==="rules-close"||a==="scores-close"||a==="inspect-close")&&btn.classList.contains("idg-modal")&&e.target!==btn)return;
  e.preventDefault();e.stopImmediatePropagation();
  f7Err="";
  try{
    if(a==="rules-open"){f7RulesOpen=true;f7Render();return}
    if(a==="rules-close"){f7RulesOpen=false;f7Render();return}
    if(a==="scores-close"){f7ScoresOpen=false;f7Render();return}
    if(a==="inspect"){f7InspectUid=btn.dataset.v||"";window.CHIF_SFX?.play("soft");f7Render();return}
    if(a==="inspect-close"){f7InspectUid="";f7Render();return}
    if(a==="toggle-orient"){
      chifSetGameOrient(H.chifGameOrient==="landscape"?"portrait":"landscape");
      window.CHIF_SFX?.play("swoosh");
      return;
    }
    if(a==="home"){
      if(f7Room&&!(await CHIF.ui.confirm(f7Host?"Close this Flip 7 room for everyone?":"Leave this room?")))return;
      if(f7Room){await f7OnLeave();return}
      f7StopAll();
      if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();else location.reload();
      return;
    }
    if(a==="back"){
      if(f7Screen==="start"){f7ReturnCardsHub();return}
      if(f7Screen==="off-setup"||f7Screen==="on-start"){f7Screen="start";f7Render();return}
      if(f7Screen==="on-create"||f7Screen==="on-join"){f7Screen="on-start";f7Render();return}
      if(f7Screen==="on-lobby"){
        if((await CHIF.ui.confirm(f7Host?"Close this Flip 7 room for everyone?":"Leave this room?")))await f7OnLeave();
        return;
      }
      f7ReturnCardsHub();return;
    }
    if(a==="open-ai"){f7Mode="ai";f7Screen="off-setup";f7Render();return}
    if(a==="open-pass"){
      f7Mode="pass";
      if(f7Cfg.passPlayers.length<2)f7Cfg.passPlayers=[H.savedProfile?.name||"",""];
      if(!f7Cfg.passPlayers[0]&&H.savedProfile?.name)f7Cfg.passPlayers[0]=H.savedProfile.name;
      f7Screen="off-setup";f7Render();return;
    }
    if(a==="open-online"){f7Mode="online";f7Screen="on-start";f7Render();return}
    if(a==="cfg-ai"){f7Cfg.aiCount=+btn.dataset.v||3;window.CHIF_SFX?.play("soft");f7Render();return}
    if(a==="cfg-target"){f7Cfg.targetScore=+btn.dataset.v||200;window.CHIF_SFX?.play("soft");f7Render();return}
    if(a==="pass-add"){if(f7Cfg.passPlayers.length<10)f7Cfg.passPlayers.push("");f7Render();return}
    if(a==="pass-del"){if(f7Cfg.passPlayers.length>2)f7Cfg.passPlayers.splice(+btn.dataset.i,1);f7Render();return}
    if(a==="off-start"){f7StartOffline();return}
    if(a==="off-tosetup"){f7StopTimers();chifApplyGameModeClasses(false,false);f7Off=null;f7Screen="off-setup";f7Render();return}

    if(a==="on-create-form"){H.resetInlineProfile();f7Screen="on-create";f7Render();return}
    if(a==="on-join-form"){H.resetInlineProfile();f7JoinCode="";f7Screen="on-join";f7Render();return}
    if(a==="on-make"){await f7OnCreate();return}
    if(a==="on-dojoin"){await f7OnJoin();return}
    if(a==="on-leave"){
      if((await CHIF.ui.confirm(f7Host?"Close this Flip 7 room for everyone?":"Leave this room?")))await f7OnLeave();
      return;
    }
    if(a==="on-target"&&f7Host&&f7Room){await update(f7R("meta"),{targetScore:+btn.dataset.v||200});return}
    if(a==="on-tolobby"&&f7Host&&f7Room){await update(f7R("cgState"),{phase:"waiting",pendingAction:null,flip3:null});return}
    if(a==="tv-set"&&f7Host&&f7Room){
      const v=String(btn.dataset.v||"");
      await update(f7R("meta"),{tvUid:v,tvFocus:f7Meta.tvFocus||"tv-only"});
      if(typeof catShowToast==="function")catShowToast(v?("📺 TV Screen: "+f7OnName(v)):"📺 TV Screen turned off");
      return;
    }
    if(a==="tv-focus"&&(f7Host||f7IsTvScreen())&&f7Room){await update(f7R("meta"),{tvFocus:btn.dataset.v==="both"?"both":"tv-only"});return}
    if(a==="tv-preset"&&f7Host&&f7Room){const v=(btn.dataset.v==="u"||btn.dataset.v==="split")?btn.dataset.v:"ring";await update(f7R("meta"),{tvPreset:v,tvSides:null});return}
    if(a==="tv-rotate"&&f7Host&&f7Room){const cur=f7OnIds();if(cur.length>1){cur.push(cur.shift());await update(f7R("meta"),{seatOrder:cur})}return}
    if(a==="tv-side"&&f7Host&&f7Room){
      const pid=btn.dataset.f7Id||"",side=btn.dataset.v||"bottom";
      if(pid&&["top","right","bottom","left"].includes(side))await update(f7R("meta"),{tvSides:{...(f7Meta.tvSides||{}),[pid]:side}});
      return;
    }
    if((a==="seat-up"||a==="seat-dn"||a==="seat-shuf")&&f7Host&&f7Room){
      const cur=f7OnIds();
      if(a==="seat-shuf"){await update(f7R("meta"),{seatOrder:f7Shuf(cur)});return}
      const i=+btn.dataset.i,j=a==="seat-up"?i-1:i+1;
      if(j>=0&&j<cur.length){[cur[i],cur[j]]=[cur[j],cur[i]];await update(f7R("meta"),{seatOrder:cur})}
      return;
    }
    if(a==="on-start"&&f7Host&&f7Room){await f7HostStartMatch();return}

    const isOn=(f7Screen==="on-game"&&Boolean(f7Room));
    if(a==="hit"||a==="stay"||a==="flip3-step"||a==="pick-target"||a==="next-round"){
      if(isOn){
        const payload={type:a};
        if(a==="pick-target")payload.targetId=btn.dataset.v||"";
        await f7OnSendAction(payload);
        return;
      }
      if(f7Off){
        const st=f7Off.state;
        const actorId=a==="pick-target"?(st.pendingAction?.byId||""):(a==="flip3-step"?(st.flip3?.targetId||""):st.order[st.turnIdx]);
        const act={type:a,byId:actorId};
        if(a==="pick-target")act.targetId=btn.dataset.v||"";
        f7ExecuteAction(st,f7Off.deck,act);
        f7TriggerLocalFxFromState(st);
        f7Render();
        f7ScheduleAiIfNeeded();
      }
      return;
    }
  }catch(err){
    f7Err=err?.message||String(err);
    f7Render();
  }
},true);


  return {
    id: "flip7",
    kind: "f7",
    title: "Flip 7",
    open: f7OpenGame,
    onSync: async (code, isHost) => { f7Room = code; f7Host = isHost; return f7OnSync(code, isHost); },
    stopAll: f7StopAll,
    render: f7Render,
    getScreen: () => f7Screen,
    getRoom: () => f7Room,
    isHost: () => f7Host,
    onOrientChange: (orient) => {
      try { localStorage.setItem("chif_f7_orient_v1", orient); } catch(_){}
      f7Render();
    },
    gmExtraButtons: (c) =>
      (c.isOnline && c.isHost ? '<button type="button" class="gm-mbtn" data-gm="f7-rematch">🔄 New Match</button><button type="button" class="gm-mbtn" data-gm="f7-lobby">🏠 Return to Lobby</button>' : '')
      + (!c.isOnline ? '<button type="button" class="gm-mbtn full" data-gm="f7-setup">⚙️ Change Settings</button>' : ''),
    gmAction: async (a) => {
      if(a === "open" || a === "close" || a === "toggle-sfx"){ f7Render(); return true; }
      if(a === "rules"){ f7RulesOpen = true; f7Render(); return true; }
      if(a === "scores"){ f7ScoresOpen = true; f7Render(); return true; }
      if(a === "f7-rematch"){ if(typeof f7HostStartMatch === "function") await f7HostStartMatch(); return true; }
      if(a === "f7-lobby"){ if(f7Host && f7Room) await update(f7R("cgState"), { phase: "waiting", pendingAction: null, flip3: null }); return true; }
      if(a === "f7-setup"){ f7StopTimers(); chifApplyGameModeClasses(false, false); f7Off = null; f7Screen = "off-setup"; f7Render(); return true; }
      if(a === "leave"){
        if(f7Room){
          if(!(await CHIF.ui.confirm(f7Host ? "Close this Flip 7 room for everyone?" : "Leave this room?"))) return true;
          await f7OnLeave(); return true;
        }
        f7StopTimers(); chifApplyGameModeClasses(false, false); f7Off = null; f7Screen = "off-setup"; f7Render(); return true;
      }
      if(a === "home"){
        if(f7Room && !(await CHIF.ui.confirm(f7Host ? "Close this room for everyone?" : "Leave this room?"))) return true;
        if(f7Room){ await f7OnLeave(); return true; }
        f7StopAll(); if(window.CHIF_OPEN_HOME) window.CHIF_OPEN_HOME(); return true;
      }
      return false;
    }
  };

}
