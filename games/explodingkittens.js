/* ============================================================================
   CHIFCHAF Lazy Game Module — explodingkittens (Phase 12 · v243)
   Loaded on demand via CHIF.loader.load('explodingkittens')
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
    ek2TriggerFx, ekShuf, ekUid, fsButtonsHtml, fsExit, getProfile, indStopAll,
    jhStopAll, profileFieldHtml, qgAwardLocalQuickGame, queueDraw, renderToApp,
    rkAutoRecordNamedWinner, rkOpenModal, rkRowsFor, saveSession, stopPresence, trackPresence,
    tvGroupSeats, tvLiveToggleBtnHtml, tvLobbyControlsHtml, tvPartyApplyClasses,
    tvPartyClearClasses, tvPartyCtrlBarHtml, tvPartyLobbyCardHtml, tvPartyLobbyRowHtml,
    tvPartySlotCardHtml, tvPartyTopbarHtml, tvResolveSides} = H;

// ============================================================================
// EXPLODING KITTENS — FULL ORIGINAL + PARTY EXPANSION (AI · PASS · ONLINE)
// ============================================================================
const EK_CARDS={
  ek:{t:"ek",name:"Exploding Kitten",short:"KITTEN",ico:"💣",kind:"kitten",sub:"Play Defuse or KABOOM!",flavors:["Laser Beam Cat","Tummy Rub Bomb","Nuclear Hairball","Catnip Detonator","Microwave Kitty","Space Laser Cat","Exploding Loaf"]},
  defuse:{t:"defuse",name:"Defuse",short:"DEFUSE",ico:"🔧",kind:"defuse",sub:"Save yourself & hide the Kitten!",flavors:["Laser Pointer","Belly Rubs","Catnip Sandwiches","Kitten Yoga","Kitten Therapy","Participation Award"]},
  nope:{t:"nope",name:"Nope",short:"NOPE!",ico:"🚫",kind:"nope",sub:"Cancel any Action or Combo — anytime!",flavors:["Jackanope Bounds In","Nope Sandwich","Nopel Peace Prize","A Nopecorn Appears","Nope-stradamus"]},
  attack:{t:"attack",name:"Attack (2×)",short:"ATTACK",ico:"⚔️",kind:"action",sub:"Skip draw; next player takes +2 turns!",flavors:["Deploy Bear-o-Dactyl","Unleash Catterwocky","Awaken Crab-a-Pult","Release Back Hair"]},
  skip:{t:"skip",name:"Skip",short:"SKIP",ico:"⏭️",kind:"action",sub:"End 1 turn without drawing a card.",flavors:["Portable Cheetah Butt","Engage Hypergoat","Bunnyraptor Escape","Crab Walk Away"]},
  future:{t:"future",name:"See the Future",short:"FUTURE",ico:"🔮",kind:"action",sub:"Privately peek at top 3 deck cards.",flavors:["Pig-a-Corn Vision","Mantis Shrimp Gaze","All-Seeing Goat","Special-Ops Bunnies","Great Cat-Sphinxx"]},
  shuffle:{t:"shuffle",name:"Shuffle",short:"SHUFFLE",ico:"🔀",kind:"action",sub:"Thoroughly shuffle the Draw Pile.",flavors:["Plague of Bat Farts","Abracrab Lincoln","Transdimensional Box","Pomeranian Storm"]},
  favor:{t:"favor",name:"Favor",short:"FAVOR",ico:"🙏",kind:"action",sub:"Force any player to give you 1 card.",flavors:["Beard-Sailing Trip","Party Squirrels","Belly Button Peanut Butter","Back Hair Shampoo"]},
  cat_taco:{t:"cat_taco",name:"Tacocat",short:"TACOCAT",ico:"🌮",kind:"cat",sub:"Combo Cat (2× Blind Steal · 3× Named)",flavors:["I am a palindrome!"]},
  cat_melon:{t:"cat_melon",name:"Catermelon",short:"MELON",ico:"🍉",kind:"cat",sub:"Combo Cat (2× Blind Steal · 3× Named)",flavors:["Juicy & suspicious."]},
  cat_potato:{t:"cat_potato",name:"Hairy Potato",short:"POTATO",ico:"🥔",kind:"cat",sub:"Combo Cat (2× Blind Steal · 3× Named)",flavors:["Classic tuber feline."]},
  cat_beard:{t:"cat_beard",name:"Beard Cat",short:"BEARD",ico:"🧔",kind:"cat",sub:"Combo Cat (2× Blind Steal · 3× Named)",flavors:["Magnificent facial fur."]},
  cat_rainbow:{t:"cat_rainbow",name:"Rainbow Cat",short:"RAINBOW",ico:"🌈",kind:"cat",sub:"Combo Cat (2× Blind Steal · 3× Named)",flavors:["Taste the chaos."]},
  // Party Chaos Expansion Cards
  reverse:{t:"reverse",name:"Reverse",short:"REVERSE",ico:"🔄",kind:"action",sub:"Reverse turn order & skip your draw!",flavors:["Reverse Uno Cat","Spin the Litter Wheel","Backpedal Kitty"]},
  tattack:{t:"tattack",name:"Targeted Attack",short:"TARGET 2×",ico:"🎯",kind:"action",sub:"Pick ANY player to take +2 turns!",flavors:["Sniper Slap!","Laser-Guided Slap","Pick Your Victim!"]},
  alter:{t:"alter",name:"Alter the Future",short:"ALTER 3×",ico:"👁️",kind:"action",sub:"Peek AND reorder the top 3 cards!",flavors:["Rewrite Destiny","Time-Traveling Tabby","Bend Reality"]},
  bottom:{t:"bottom",name:"Draw Bottom",short:"BOTTOM",ico:"🧲",kind:"action",sub:"End turn by drawing the BOTTOM card!",flavors:["Dig Underneath!","Subterranean Claw","Sneaky Bottom Draw"]},
  cat_feral:{t:"cat_feral",name:"Feral Cat",short:"FERAL",ico:"🐾",kind:"cat",wildCat:true,sub:"Wild Cat! Pairs with ANY Cat card!",flavors:["Wild Chaos Kitty!"]}
};

const EK_NAMEABLE_TYPES=["defuse","nope","attack","skip","future","shuffle","favor","reverse","tattack","alter","bottom","cat_taco","cat_melon","cat_potato","cat_beard","cat_rainbow","cat_feral"];

var ekScreen="",ekErr="",ekRulesOpen=false;
let ekOffMode="ai",ekOffAiCount=3,ekOffNames=["Player 1","Player 2","Player 3"],ekOffExp="classic";
let ekOff=null,ekAiTimer=null,ekNopeTickTimer=null,ekNopeResolveTimer=null;
let ekSelIds=[]; // selected card ids in player's hand
let ekModal=null; // {type:"target"|"triple-name"|"scavenge"|"peek", ...}
let ekBuryIdx=0,ekBuryInitSeq=-1;
let ekAlterDraft=null,ekAlterSeq=-1;
let ekPassShield=false; // Pass & Play privacy shield

// Online state
let ekRoom="",ekHost=false,ekBusy=false,ekJoinCode="",ekSyncErr=false;
let ekMeta={},ekOnPlayers={},ekOnState={},ekOnMyHand=[],ekOnMyPeek=null,ekOnMyPeekType="",ekOnMyPeekSeq=0,ekSeenPeekSeq=0;
let ekOnDeck=[],ekOnHands={}; // host-only secret state
let ekUn=[],ekHostBusy=false,ekProcessedActs=new Set(),ekHostNopeTimer=null,ekLastEvSeq=0;

function ekR(p){return ref(db,"rooms/"+ekRoom+"/"+p)}
function ekAllIds(){return Object.keys(ekOnPlayers||{}).sort()}
function ekTvUid(){return String(ekMeta?.tvUid||"")}
function ekIsTvScreen(){return Boolean(ekRoom&&ekTvUid()&&H.uid===ekTvUid())}
function ekIsTvOnlyCtrl(){return Boolean(ekRoom&&ekTvUid()&&H.uid!==ekTvUid()&&(ekMeta?.tvFocus||"tv-only")==="tv-only")}
function ekOnIds(){
  const joined=ekAllIds().filter(id=>id!==ekTvUid());
  const setJ=new Set(joined);
  const saved=Array.isArray(ekMeta?.seatOrder)?ekMeta.seatOrder:[];
  const valid=saved.filter(id=>setJ.has(id));
  const missing=joined.filter(id=>!valid.includes(id));
  return [...valid,...missing];
}
function ekOnName(id){return ekOnPlayers[id]?.name||"Player"}
/* ekUid & ekShuf provided via H */
function ekMkCard(type){
  const def=EK_CARDS[type]||EK_CARDS.skip;
  const fl=def.flavors[Math.random()*def.flavors.length|0]||def.sub;
  return {id:ekUid(),t:type,fl};
}

function ekStopTimers(){
  if(ekAiTimer){clearTimeout(ekAiTimer);ekAiTimer=null}
  if(ekNopeTickTimer){clearInterval(ekNopeTickTimer);ekNopeTickTimer=null}
  if(ekNopeResolveTimer){clearTimeout(ekNopeResolveTimer);ekNopeResolveTimer=null}
  if(ekHostNopeTimer){clearTimeout(ekHostNopeTimer);ekHostNopeTimer=null}
}
function ekStopOnline(){ekUn.forEach(u=>{try{u()}catch(_){}});ekUn=[]}
function ekStopAll(){
  ekStopTimers();ekStopOnline();if(typeof cgHideRemoteDragDom==="function")cgHideRemoteDragDom();
  ek2ClearClasses();
  if(H.fsActive)fsExit(true);
  ekOff=null;ekSelIds=[];ekModal=null;ekBuryIdx=0;ekBuryInitSeq=-1;ekAlterDraft=null;ekAlterSeq=-1;ekPassShield=false;
  ekRoom="";ekHost=false;ekBusy=false;ekSyncErr=false;ekMeta={};ekOnPlayers={};ekOnState={};
  ekOnMyHand=[];ekOnMyPeek=null;ekOnMyPeekType="";ekOnMyPeekSeq=0;ekSeenPeekSeq=0;
  ekOnDeck=[];ekOnHands={};ekHostBusy=false;ekProcessedActs.clear();ekLastEvSeq=0;
  ekRulesOpen=false;ekErr="";ekScreen="";
}
function ekOpenGame(){
  H.clearCgState();
  if(typeof cahStopAll==="function")cahStopAll();
  if(typeof indStopAll==="function")indStopAll();
  ekStopAll();
  ekScreen="start";ekRender();
}
function ekReturnCardsHub(){
  ekStopAll();CHIF.nav.goHome();
}

// Build authentic Exploding Kittens deck & deal 7 + 1 Defuse to every player!
function ekBuildAndDeal(playerIds,expansion){
  const n=playerIds.length;
  const isParty=expansion==="party"||n>5;
  const mult=n>12?4:(n>8?3:(n>5?2:1));
  const pool=[];
  const add=(t,cnt)=>{for(let i=0;i<cnt;i++)pool.push(ekMkCard(t))};
  add("nope",5*mult);
  add("attack",4*mult);
  add("skip",4*mult);
  add("future",5*mult);
  add("shuffle",4*mult);
  add("favor",4*mult);
  ["cat_taco","cat_melon","cat_potato","cat_beard","cat_rainbow"].forEach(c=>add(c,4*mult));
  if(isParty){
    add("reverse",4*mult);
    add("tattack",3*mult);
    add("alter",4*mult);
    add("bottom",4*mult);
    add("cat_feral",4*mult);
  }
  const deck=ekShuf(pool);
  const hands={};
  playerIds.forEach(id=>{
    const h=[ekMkCard("defuse")];
    for(let i=0;i<7&&deck.length;i++)h.push(deck.pop());
    hands[id]=ekSortHand(h);
  });
  // Insert extra Defuses + exactly (n - 1) Exploding Kittens into Draw Pile
  const extraDefuses=n<=3?2:(n<=5?2:3);
  for(let i=0;i<extraDefuses;i++)deck.push(ekMkCard("defuse"));
  for(let i=0;i<Math.max(1,n-1);i++)deck.push(ekMkCard("ek"));
  return {deck:ekShuf(deck),hands};
}

function ekSortHand(cards){
  const ord={defuse:0,nope:1,attack:2,tattack:3,skip:4,reverse:5,future:6,alter:7,bottom:8,shuffle:9,favor:10,cat_feral:11,cat_taco:12,cat_melon:13,cat_potato:14,cat_beard:15,cat_rainbow:16,ek:99};
  return [...(cards||[])].sort((a,b)=>(ord[a.t]??50)-(ord[b.t]??50));
}

function ekNextAliveIdx(order,aliveMap,curIdx,dir){
  const n=order.length;if(!n)return 0;
  for(let step=1;step<=n;step++){
    const idx=(curIdx+dir*step+n*10)%n;
    if(aliveMap[order[idx]])return idx;
  }
  return curIdx;
}

function ekCountAlive(order,aliveMap){return order.filter(id=>aliveMap[id]).length}

function ekExplosionOdds(deck){
  if(!deck||!deck.length)return {kittens:0,pct:0,cls:"safe"};
  const kittens=deck.filter(c=>c.t==="ek").length;
  const pct=Math.min(100,Math.round((kittens/deck.length)*100));
  const cls=pct>=75?"crit":(pct>=45?"danger":(pct>=20?"warm":"safe"));
  return {kittens,pct,cls};
}

// Validate currently selected cards from hand -> returns playable action descriptor or null
function ekAnalyzeSelection(hand,selIds){
  const picked=selIds.map(id=>hand.find(c=>c.id===id)).filter(Boolean);
  if(!picked.length)return null;
  if(picked.some(c=>c.t==="defuse"||c.t==="nope"||c.t==="ek"))return null;
  if(picked.length===1){
    const c=picked[0];
    const def=EK_CARDS[c.t];
    if(def&&def.kind==="action"){
      const needsTarget=(c.t==="favor"||c.t==="tattack");
      return {kind:"single",cardType:c.t,cards:picked,needsTarget,label:"Play "+def.name};
    }
    return null;
  }
  if(picked.length===2){
    if(picked.every(c=>EK_CARDS[c.t]?.kind==="cat")){
      const nonWild=picked.filter(c=>c.t!=="cat_feral");
      if(nonWild.length<=1||nonWild[0].t===nonWild[1].t){
        return {kind:"pair",cardType:"pair",cards:picked,needsTarget:true,label:"🐱 Play Pair · Blind Steal!"};
      }
    }
    return null;
  }
  if(picked.length===3){
    if(picked.every(c=>EK_CARDS[c.t]?.kind==="cat")){
      const nonWild=picked.filter(c=>c.t!=="cat_feral");
      if(nonWild.length<=1||nonWild.every(c=>c.t===nonWild[0].t)){
        return {kind:"triple",cardType:"triple",cards:picked,needsTarget:true,label:"🐱 Play Triple · Name & Steal!"};
      }
    }
    return null;
  }
  if(picked.length===5){
    const uniq=new Set(picked.map(c=>c.t));
    if(uniq.size===5){
      return {kind:"five",cardType:"five",cards:picked,needsTarget:false,label:"♻️ 5-Card Combo · Take from Discard!"};
    }
  }
  return null;
}

// Describe a pending action cleanly for Nope banner & event log
function ekDescribePending(p,nameFn){
  if(!p)return "";
  const by=nameFn(p.byId);
  const tgt=p.targetId?nameFn(p.targetId):"";
  if(p.kind==="single"){
    const nm=EK_CARDS[p.cardType]?.name||p.cardType;
    if(p.cardType==="favor")return by+" demands a 🙏 Favor from "+tgt+"!";
    if(p.cardType==="tattack")return by+" 🎯 Targeted-Attacked "+tgt+" (+2 turns)!";
    return by+" played "+(EK_CARDS[p.cardType]?.ico||"")+" "+nm+"!";
  }
  if(p.kind==="pair")return by+" played a 🐱 Cat Pair to blind-steal from "+tgt+"!";
  if(p.kind==="triple")return by+" played a 🐱 Triple demanding "+(EK_CARDS[p.wantType]?.name||p.wantType)+" from "+tgt+"!";
  if(p.kind==="five")return by+" played a ♻️ 5-Card Combo to scavenge "+(EK_CARDS[p.scavengeType]?.name||"a card")+"!";
  return by+" played a card!";
}

// ============================================================================
// CORE GAME ENGINE (SHARED RULES FOR OFFLINE & ONLINE HOST)
// ============================================================================
function ekExecuteDraw(G,fromBottom,nameFn){
  const curId=G.order[G.turnIdx];
  if(!G.deck.length){
    G.log="Draw pile is empty!";G.logCls="";return {outcome:"empty"};
  }
  const card=fromBottom?G.deck.shift():G.deck.pop();
  if(card.t==="ek"){
    G.phase="kitten";
    G.kitten={victimId:curId,card,defused:false};
    G.log="💣 "+nameFn(curId)+" DREW AN EXPLODING KITTEN!!";
    G.logCls="boom";
    G.evSeq=(G.evSeq||0)+1;
    return {outcome:"kitten",card};
  }
  G.hands[curId]=ekSortHand([...(G.hands[curId]||[]),card]);
  G.lastDrawnBy=curId;
  G.turnsLeft=Math.max(0,(G.turnsLeft||1)-1);
  if(G.turnsLeft<=0){
    G.turnIdx=ekNextAliveIdx(G.order,G.alive,G.turnIdx,G.dir);
    G.turnsLeft=1;
    G.log=(fromBottom?"🧲 "+nameFn(curId)+" drew from the BOTTOM safely! ":"🃏 "+nameFn(curId)+" drew safely! ")+nameFn(G.order[G.turnIdx])+"’s turn.";
  }else{
    G.log=(fromBottom?"🧲 ":"🃏 ")+nameFn(curId)+" drew safely — "+G.turnsLeft+" turn"+(G.turnsLeft>1?"s":"")+" still left!";
  }
  G.logCls="";
  G.evSeq=(G.evSeq||0)+1;
  return {outcome:"safe",card};
}

function ekResolvePendingCore(G,nameFn){
  const p=G.pending;if(!p)return null;
  G.pending=null;
  G.evSeq=(G.evSeq||0)+1;
  const noped=(p.nopeCount||0)%2===1;
  if(noped){
    G.log="🚫 NOPED! "+nameFn(p.byId)+"’s play was cancelled!";
    G.logCls="nope";
    return {cancelled:true};
  }
  const byId=p.byId;
  const tgtId=p.targetId;
  if(p.kind==="single"){
    const ct=p.cardType;
    if(ct==="skip"){
      G.turnsLeft=Math.max(0,(G.turnsLeft||1)-1);
      if(G.turnsLeft<=0){
        G.turnIdx=ekNextAliveIdx(G.order,G.alive,G.turnIdx,G.dir);
        G.turnsLeft=1;
      }
      G.log="⏭️ "+nameFn(byId)+" skipped! "+nameFn(G.order[G.turnIdx])+"’s turn"+(G.turnsLeft>1?" ("+G.turnsLeft+" turns)":".");
      G.logCls="";return {sfx:"soft"};
    }
    if(ct==="reverse"){
      G.dir=(G.dir||1)*-1;
      G.turnsLeft=Math.max(0,(G.turnsLeft||1)-1);
      if(G.turnsLeft<=0){
        G.turnIdx=ekNextAliveIdx(G.order,G.alive,G.turnIdx,G.dir);
        G.turnsLeft=1;
      }
      G.log="🔄 "+nameFn(byId)+" reversed direction! "+nameFn(G.order[G.turnIdx])+"’s turn!";
      G.logCls="";return {sfx:"ekAttack"};
    }
    if(ct==="attack"){
      const bonus=G.turnsLeft>1?(G.turnsLeft+2):2;
      G.turnIdx=ekNextAliveIdx(G.order,G.alive,G.turnIdx,G.dir);
      G.turnsLeft=bonus;
      G.log="⚔️ "+nameFn(byId)+" attacked "+nameFn(G.order[G.turnIdx])+"! Must take "+bonus+" turns!";
      G.logCls="boom";return {sfx:"ekAttack"};
    }
    if(ct==="tattack"){
      const bonus=G.turnsLeft>1?(G.turnsLeft+2):2;
      const ti=G.order.indexOf(tgtId);
      if(ti>=0&&G.alive[tgtId])G.turnIdx=ti;
      else G.turnIdx=ekNextAliveIdx(G.order,G.alive,G.turnIdx,G.dir);
      G.turnsLeft=bonus;
      G.log="🎯 "+nameFn(byId)+" Targeted-Attacked "+nameFn(G.order[G.turnIdx])+" for "+bonus+" turns!";
      G.logCls="boom";return {sfx:"ekAttack"};
    }
    if(ct==="shuffle"){
      G.deck=ekShuf(G.deck);
      G.aiKnownTop={};
      G.log="🔀 "+nameFn(byId)+" shuffled the Draw Pile!";
      G.logCls="";return {sfx:"ekShuffle"};
    }
    if(ct==="future"||ct==="alter"){
      const top=[];
      for(let i=G.deck.length-1;i>=Math.max(0,G.deck.length-3);i--)top.push({...G.deck[i]});
      G.log=(ct==="alter"?"👁️ ":"🔮 ")+nameFn(byId)+(ct==="alter"?" is altering the future…":" peeked at the top "+top.length+" cards!");
      G.logCls="";
      return {sfx:"ekFuture",peek:{toId:byId,cards:top,peekType:ct==="alter"?"alter":"see"}};
    }
    if(ct==="bottom"){
      const dRes=ekExecuteDraw(G,true,nameFn);
      return {sfx:dRes.outcome==="kitten"?"ekFuse":"ekSteal",drew:dRes,moveFx:{kind:"draw-bottom",fromType:"deck",toUid:byId,count:1,byId}};
    }
    if(ct==="favor"){
      const tHand=G.hands[tgtId]||[];
      if(!G.alive[tgtId]||!tHand.length){
        G.log="🙏 "+nameFn(tgtId)+" has no cards to give!";G.logCls="";return {sfx:"soft"};
      }
      G.phase="favor";
      G.favor={fromId:tgtId,toId:byId};
      G.log="🙏 "+nameFn(tgtId)+" must choose 1 card to give "+nameFn(byId)+"!";
      G.logCls="";return {sfx:"ekSteal",favor:true};
    }
  }
  if(p.kind==="pair"){
    const tHand=G.hands[tgtId]||[];
    if(!G.alive[tgtId]||!tHand.length){
      G.log="🐱 "+nameFn(tgtId)+" had no cards to steal!";G.logCls="";return {sfx:"soft"};
    }
    const ri=Math.random()*tHand.length|0;
    const [stolen]=tHand.splice(ri,1);
    G.hands[tgtId]=tHand;
    G.hands[byId]=ekSortHand([...(G.hands[byId]||[]),stolen]);
    G.log="🐱 "+nameFn(byId)+" blind-stole a card from "+nameFn(tgtId)+"!";
    G.logCls="defuse";return {sfx:"ekSteal",stolen,moveFx:{kind:"steal",fromUid:tgtId,toUid:byId,count:1,byId,targetId:tgtId}};
  }
  if(p.kind==="triple"){
    const tHand=G.hands[tgtId]||[];
    const idx=tHand.findIndex(c=>c.t===p.wantType);
    if(idx>=0){
      const [stolen]=tHand.splice(idx,1);
      G.hands[tgtId]=tHand;
      G.hands[byId]=ekSortHand([...(G.hands[byId]||[]),stolen]);
      G.log="🐱 BULLSEYE! "+nameFn(byId)+" stole "+(EK_CARDS[stolen.t]?.name||stolen.t)+" from "+nameFn(tgtId)+"!";
      G.logCls="defuse";return {sfx:"ekSteal",stolen,moveFx:{kind:"steal",fromUid:tgtId,toUid:byId,count:1,byId,targetId:tgtId}};
    }
    G.log="🐱 "+nameFn(tgtId)+" didn’t have a "+(EK_CARDS[p.wantType]?.name||p.wantType)+"!";
    G.logCls="";return {sfx:"ekNope",moveFx:{kind:"steal-miss",byId,targetId:tgtId}};
  }
  if(p.kind==="five"){
    const idx=G.discard.findIndex(c=>c.id===p.scavengeId);
    if(idx>=0){
      const [got]=G.discard.splice(idx,1);
      G.hands[byId]=ekSortHand([...(G.hands[byId]||[]),got]);
      G.log="♻️ "+nameFn(byId)+" scavenged "+(EK_CARDS[got.t]?.name||got.t)+" from the Discard Pile!";
      G.logCls="defuse";return {sfx:"ekSteal",moveFx:{kind:"scavenge",fromType:"pile",toUid:byId,count:1,byId}};
    }
    G.log="♻️ Discard card was already gone!";G.logCls="";return {sfx:"soft"};
  }
  return null;
}

function ekExplodeVictim(G,nameFn){
  const k=G.kitten;if(!k)return;
  const vid=k.victimId;
  G.alive[vid]=false;
  G.elimOrder=[...(G.elimOrder||[]),vid];
  // Put kitten + victim's hand into discard
  G.discard.push(k.card,...(G.hands[vid]||[]));
  G.hands[vid]=[];
  G.kitten=null;
  G.evSeq=(G.evSeq||0)+1;
  const aliveList=G.order.filter(id=>G.alive[id]);
  if(aliveList.length<=1){
    G.phase="finished";
    G.winnerId=aliveList[0]||"";
    G.log="💥 "+nameFn(vid)+" EXPLODED! 🏆 "+nameFn(G.winnerId)+" IS THE SOLE SURVIVOR!";
    G.logCls="boom";
  }else{
    G.phase="playing";
    G.turnIdx=ekNextAliveIdx(G.order,G.alive,G.turnIdx,G.dir);
    G.turnsLeft=1;
    G.log="💥 KABOOM!! "+nameFn(vid)+" EXPLODED! "+aliveList.length+" cats left — "+nameFn(G.order[G.turnIdx])+"’s turn!";
    G.logCls="boom";
  }
}

function ekBuryKitten(G,depthFromTop,nameFn){
  const k=G.kitten;if(!k)return;
  const vid=k.victimId;
  const posFromTop=Math.max(0,Math.min(G.deck.length,Math.round(depthFromTop)));
  const insertAt=G.deck.length-posFromTop; // deck[deck.length-1] is TOP
  G.deck.splice(insertAt,0,k.card);
  G.kitten=null;
  G.phase="playing";
  G.turnsLeft=Math.max(0,(G.turnsLeft||1)-1);
  if(G.turnsLeft<=0){
    G.turnIdx=ekNextAliveIdx(G.order,G.alive,G.turnIdx,G.dir);
    G.turnsLeft=1;
  }
  G.evSeq=(G.evSeq||0)+1;
  G.log="🔧 "+nameFn(vid)+" DEFUSED the Kitten & secretly hid it back in the deck! "+nameFn(G.order[G.turnIdx])+"’s turn.";
  G.logCls="defuse";
}

// ============================================================================
// SMOOTH 60FPS NOPE COUNTDOWN BAR TICKER (NO DOM RE-RENDER FLICKER)
// ============================================================================
function ekSyncNopeTicker(){
  const pend=ekOff?ekOff.pending:ekOnState?.pending;
  if(!pend||!pend.endsAt){
    if(ekNopeTickTimer){clearInterval(ekNopeTickTimer);ekNopeTickTimer=null}
    return;
  }
  if(ekNopeTickTimer)return;
  const tick=()=>{
    const p=ekOff?ekOff.pending:ekOnState?.pending;
    if(!p||!p.endsAt){clearInterval(ekNopeTickTimer);ekNopeTickTimer=null;return}
    const total=Math.max(1000,(p.durMs||5000));
    const left=Math.max(0,p.endsAt-Date.now());
    const pct=Math.max(0,Math.min(100,(left/total)*100));
    const bar=document.getElementById("ek-nope-bar");
    const sec=document.getElementById("ek-nope-sec");
    if(bar)bar.style.width=pct.toFixed(1)+"%";
    if(sec)sec.textContent=(left/1000).toFixed(1)+"s";
  };
  tick();
  ekNopeTickTimer=setInterval(tick,65);
}

// ============================================================================
// OFFLINE MODE (SOLO VS SMART AI & PASS & PLAY)
// ============================================================================
const EK_BOT_NAMES=["Whiskers","Sir Paws","Chaos Cat","Mittens","Lord Floof"];

function ekOffStart(){
  ekStopTimers();
  ekSelIds=[];ekModal=null;ekBuryIdx=0;ekBuryInitSeq=-1;ekAlterDraft=null;ekAlterSeq=-1;ekPassShield=false;
  const players=[];
  if(ekOffMode==="ai"){
    const myNm=(H.savedProfile?.name||ekOffNames[0]||"You").trim()||"You";
    players.push({id:"p0",name:myNm,ai:false,photo:H.savedProfile?.photo||""});
    const bots=ekShuf(EK_BOT_NAMES).slice(0,Math.max(1,Math.min(4,ekOffAiCount)));
    bots.forEach((bn,i)=>players.push({id:"b"+(i+1),name:bn,ai:true,photo:""}));
  }else{
    ekOffNames.forEach((nm,i)=>players.push({id:"p"+i,name:String(nm||"").trim()||("Player "+(i+1)),ai:false,photo:""}));
  }
  const order=players.map(p=>p.id);
  const {deck,hands}=ekBuildAndDeal(order,ekOffExp);
  const alive={};order.forEach(id=>alive[id]=true);
  ekOff={
    mode:ekOffMode,expansion:ekOffExp,players,order,alive,elimOrder:[],
    hands,deck,discard:[],turnIdx:0,dir:1,turnsLeft:1,
    phase:"playing",pending:null,kitten:null,favor:null,winnerId:"",
    aiKnownTop:{},evSeq:1,
    log:"💣 "+players[0].name+" goes first — play action cards or tap the Draw Pile!",logCls:""
  };
  ekPassShield=(ekOffMode==="pass");
  ekScreen="off-game";
  window.CHIF_SFX?.play("ekShuffle");
  ekRender();
}

function ekOffName(id){return ekOff?.players.find(p=>p.id===id)?.name||"Player"}
function ekOffPlayer(id){return ekOff?.players.find(p=>p.id===id)||null}
function ekOffViewerId(){
  if(!ekOff)return "p0";
  if(ekOff.mode==="ai")return "p0";
  if(ekOff.phase==="favor"&&ekOff.favor)return ekOff.favor.fromId;
  if(ekOff.phase==="kitten"&&ekOff.kitten)return ekOff.kitten.victimId;
  return ekOff.order[ekOff.turnIdx];
}

function ekOffPlayCards(byId,selCards,extra={}){
  const G=ekOff;if(!G||G.phase!=="playing"||G.pending)return;
  if(G.order[G.turnIdx]!==byId)return;
  const hand=G.hands[byId]||[];
  const ids=selCards.map(c=>c.id);
  const analysis=ekAnalyzeSelection(hand,ids);
  if(!analysis)return;
  // Remove played cards from hand -> discard
  const idSet=new Set(ids);
  G.hands[byId]=hand.filter(c=>!idSet.has(c.id));
  G.discard.push(...analysis.cards);
  ekSelIds=[];

  // Check if anyone alive (other than player) has a Nope card in Offline mode
  const othersWithNope=G.order.filter(id=>id!==byId&&G.alive[id]&&(G.hands[id]||[]).some(c=>c.t==="nope"));
  const humanHasNope=G.mode==="ai"&&byId!=="p0"&&G.alive["p0"]&&(G.hands["p0"]||[]).some(c=>c.t==="nope");
  const durMs=G.mode==="pass"?(othersWithNope.length?4500:1200):(humanHasNope?4200:1650);

  G.pending={
    kind:analysis.kind,cardType:analysis.cardType,cards:analysis.cards,
    byId,targetId:extra.targetId||"",wantType:extra.wantType||"",
    scavengeId:extra.scavengeId||"",scavengeType:extra.scavengeType||"",
    nopeCount:0,lastNopeBy:"",durMs,endsAt:Date.now()+durMs
  };
  G.log=ekDescribePending(G.pending,ekOffName);
  G.logCls="";
  G.evSeq++;
  window.CHIF_SFX?.play(analysis.kind==="pair"||analysis.kind==="triple"?"ekMeow":"ekCardSlap");
  if(byId!==ekOffViewerId())cgQueueFlight({fromUid:byId,toType:"pile",count:analysis.cards.length||1,isEk:true});
  ekRender();
  ekOffScheduleNopeResolve();
}

function ekOffFireNope(byId){
  const G=ekOff;if(!G||!G.pending||!G.alive[byId])return;
  const hand=G.hands[byId]||[];
  const idx=hand.findIndex(c=>c.t==="nope");
  if(idx<0)return;
  const [card]=hand.splice(idx,1);
  G.hands[byId]=hand;
  G.discard.push(card);
  G.pending.nopeCount=(G.pending.nopeCount||0)+1;
  G.pending.lastNopeBy=byId;
  const isYup=G.pending.nopeCount%2===0;
  const dur=G.mode==="ai"?3600:4200;
  G.pending.durMs=dur;
  G.pending.endsAt=Date.now()+dur;
  G.log=(isYup?"✅ YUP! ":"🚫 NOPE! ")+ekOffName(byId)+(isYup?" counter-Noped it back ON!":" slapped a NOPE down!");
  G.logCls="nope";
  G.evSeq++;
  window.CHIF_SFX?.play(isYup?"ekYup":"ekNope");
  ek2TriggerFx(isYup?"✅":"🚫",isYup?"YUP!":"NOPE!",ekOffName(byId),isYup?"good":"wild");
  ekRender();
  ekOffScheduleNopeResolve();
}

function ekOffScheduleNopeResolve(){
  if(ekNopeResolveTimer){clearTimeout(ekNopeResolveTimer);ekNopeResolveTimer=null}
  const G=ekOff;if(!G||!G.pending)return;
  const p=G.pending;
  // In AI mode, check if a bot wants to Nope!
  if(G.mode==="ai"){
    const botNoper=G.order.find(id=>{
      if(id==="p0"||!G.alive[id]||id===p.byId||id===p.lastNopeBy)return false;
      if(!(G.hands[id]||[]).some(c=>c.t==="nope"))return false;
      const active=(p.nopeCount%2===0);
      if(!active)return false; // bots mainly Nope active threats
      const nextId=G.order[ekNextAliveIdx(G.order,G.alive,G.turnIdx,G.dir)];
      const threatensMe=(p.targetId===id)||(p.cardType==="attack"&&nextId===id);
      if(threatensMe&&Math.random()<0.62)return true;
      if((p.kind==="triple"||p.kind==="five")&&Math.random()<0.42)return true;
      return false;
    });
    if(botNoper){
      ekNopeResolveTimer=setTimeout(()=>ekOffFireNope(botNoper),520);
      return;
    }
  }
  const wait=Math.max(80,p.endsAt-Date.now());
  ekNopeResolveTimer=setTimeout(()=>ekOffResolvePendingNow(),wait);
}

function ekOffResolvePendingNow(){
  if(ekNopeResolveTimer){clearTimeout(ekNopeResolveTimer);ekNopeResolveTimer=null}
  const G=ekOff;if(!G||!G.pending)return;
  const res=ekResolvePendingCore(G,ekOffName);
  if(res?.sfx)window.CHIF_SFX?.play(res.sfx);
  if(res?.sfx==="ekShuffle"){ek2ShuffleAnimUntil=Date.now()+980;ek2TriggerFx("🔀","SHUFFLED!","Deck randomized","ice")}
  else if(res?.sfx==="ekAttack")ek2TriggerFx("⚔️","ATTACK ×2!","Next player takes double turns!","gold");
  else if(res?.sfx==="ekSkip")ek2TriggerFx("⏭️","SKIPPED!","Dodged the draw!","ice");
  else if(res?.sfx==="ekSteal")ek2TriggerFx("🐾","YOINK!","Card stolen!","wild");
  if(res?.peek){
    const pl=ekOffPlayer(res.peek.toId);
    if(pl&&!pl.ai){
      ekModal={type:"peek",peekType:res.peek.peekType,cards:res.peek.cards,byId:res.peek.toId};
      if(res.peek.peekType==="alter")ekAlterDraft=res.peek.cards.map(c=>({...c}));
    }else if(pl&&pl.ai){
      // AI remembers top card & if altering with a kitten on #1, pushes it to #2 (or leaves on #1 if skipping!)
      G.aiKnownTop[pl.id]=res.peek.cards[0]?.t||"";
      if(res.peek.peekType==="alter"&&res.peek.cards.length>=2&&res.peek.cards[0].t==="ek"){
        const reord=[...res.peek.cards];
        [reord[0],reord[1]]=[reord[1],reord[0]]; // move kitten to #2 so next player draws it!
        const start=G.deck.length-reord.length;
        for(let i=0;i<reord.length;i++)G.deck[start+reord.length-1-i]=reord[i];
        G.aiKnownTop[pl.id]=reord[0].t;
      }
    }
  }
  if(G.phase==="favor"&&G.favor){
    const giver=ekOffPlayer(G.favor.fromId);
    if(giver?.ai){
      ekRender();
      ekAiTimer=setTimeout(()=>ekOffAiGiveFavor(),1150);
      return;
    }
    if(G.mode==="pass")ekPassShield=true;
  }
  if(G.phase==="kitten"&&G.kitten){
    const vic=ekOffPlayer(G.kitten.victimId);
    if(vic?.ai){
      ekRender();
      ekAiTimer=setTimeout(()=>ekOffAiHandleKitten(),950);
      return;
    }
  }
  ekRender();
  ekOffCheckAiTurn();
}

function ekOffDrawCard(){
  const G=ekOff;if(!G||G.phase!=="playing"||G.pending)return;
  const prevTurnId=G.order[G.turnIdx];
  ekSelIds=[];
  const res=ekExecuteDraw(G,false,ekOffName);
  if(res.outcome==="kitten"){
    window.CHIF_SFX?.play("ekFuse");
    ek2TriggerFx("💣","EXPLODING KITTEN!",ekOffName(G.kitten.victimId)+" drew a bomb!","fire");
    const vic=ekOffPlayer(G.kitten.victimId);
    ekRender();
    if(vic?.ai){
      ekAiTimer=setTimeout(()=>ekOffAiHandleKitten(),950);
    }
    return;
  }
  ek2LastDrawnId=res.card?.id||"";
  window.CHIF_SFX?.play("ekDraw");
  cgQueueFlight({fromType:"deck",toUid:prevTurnId,count:1,isEk:true});
  if(G.mode==="pass"&&G.order[G.turnIdx]!==prevTurnId)ekPassShield=true;
  ekRender();
  ekOffCheckAiTurn();
}

function ekOffDefuseStart(){
  const G=ekOff;if(!G||G.phase!=="kitten"||!G.kitten||G.kitten.defused)return;
  const vid=G.kitten.victimId;
  const hand=G.hands[vid]||[];
  const idx=hand.findIndex(c=>c.t==="defuse");
  if(idx<0){ekOffKaboom();return}
  const [defCard]=hand.splice(idx,1);
  G.hands[vid]=hand;
  G.discard.push(defCard);
  G.kitten.defused=true;
  ekBuryIdx=0;
  window.CHIF_SFX?.play("ekDefuse");
  ekTriggerCardShowcase({whoName:ekOffName(vid),cards:[defCard],stamp:"🔧 DEFUSED!",tone:"good"});
  ekRender();
}

function ekOffFinishBury(pos){
  const G=ekOff;if(!G||G.phase!=="kitten"||!G.kitten||!G.kitten.defused)return;
  const prevId=G.kitten.victimId;
  ekBuryKitten(G,pos,ekOffName);
  window.CHIF_SFX?.play("lockIn");
  if(G.mode==="pass"&&G.order[G.turnIdx]!==prevId)ekPassShield=true;
  ekRender();
  ekOffCheckAiTurn();
}

function ekOffKaboom(){
  const G=ekOff;if(!G||G.phase!=="kitten"||!G.kitten)return;
  ekExplodeVictim(G,ekOffName);
  window.CHIF_SFX?.play(G.phase==="finished"?"win":"ekBoom");
  ekTriggerCardShowcase({whoName:ekOffName(G.elimOrder?.[G.elimOrder.length-1]||""),cards:[{id:"boom",t:"ek"}],stamp:"💥 KABOOM! ELIMINATED",tone:"danger"});
  if(G.mode==="pass"&&G.phase==="playing")ekPassShield=true;
  ekRender();
  if(G.phase==="playing")ekOffCheckAiTurn();
}

function ekOffGiveFavorCard(cardId){
  const G=ekOff;if(!G||G.phase!=="favor"||!G.favor)return;
  const {fromId,toId}=G.favor;
  const hand=G.hands[fromId]||[];
  const idx=hand.findIndex(c=>c.id===cardId);
  if(idx<0)return;
  const [card]=hand.splice(idx,1);
  G.hands[fromId]=hand;
  G.hands[toId]=ekSortHand([...(G.hands[toId]||[]),card]);
  G.favor=null;G.phase="playing";G.evSeq++;
  G.log="🙏 "+ekOffName(fromId)+" handed over a card to "+ekOffName(toId)+"!";
  G.logCls="defuse";
  window.CHIF_SFX?.play("ekSteal");
  if(G.mode==="pass")ekPassShield=true;
  ekRender();
  ekOffCheckAiTurn();
}

function ekOffAiGiveFavor(){
  const G=ekOff;if(!G||G.phase!=="favor"||!G.favor)return;
  const hand=G.hands[G.favor.fromId]||[];
  if(!hand.length){G.favor=null;G.phase="playing";ekRender();return}
  const val={cat_taco:1,cat_melon:1,cat_potato:1,cat_beard:1,cat_rainbow:1,shuffle:2,favor:3,future:4,bottom:4,cat_feral:5,skip:6,reverse:6,alter:7,attack:8,tattack:8,nope:9,defuse:10};
  const sorted=[...hand].sort((a,b)=>(val[a.t]||5)-(val[b.t]||5));
  ekOffGiveFavorCard(sorted[0].id);
}

function ekOffAiHandleKitten(){
  const G=ekOff;if(!G||G.phase!=="kitten"||!G.kitten)return;
  const vid=G.kitten.victimId;
  const hand=G.hands[vid]||[];
  const hasDef=hand.some(c=>c.t==="defuse");
  if(!hasDef){ekOffKaboom();return}
  ekOffDefuseStart();
  ekAiTimer=setTimeout(()=>{
    if(!ekOff||ekOff.phase!=="kitten"||!ekOff.kitten?.defused)return;
    // Smart bot hides kitten near top (0 or 1) to trap next player unless bot still has turns left!
    const pos=ekOff.turnsLeft>1?(Math.random()*(ekOff.deck.length+1)|0):(Math.random()<0.65?0:1);
    ekOffFinishBury(pos);
  },750);
}

function ekOffCheckAiTurn(){
  const G=ekOff;if(!G||G.mode!=="ai"||G.phase!=="playing"||G.pending)return;
  const curId=G.order[G.turnIdx];
  const cur=ekOffPlayer(curId);
  if(!cur||!cur.ai)return;
  if(ekAiTimer)clearTimeout(ekAiTimer);
  ekAiTimer=setTimeout(()=>ekOffAiTakeAction(),1350);
}

function ekOffAiTakeAction(){
  const G=ekOff;if(!G||G.phase!=="playing"||G.pending)return;
  const curId=G.order[G.turnIdx];
  const cur=ekOffPlayer(curId);
  if(!cur||!cur.ai)return;
  const hand=G.hands[curId]||[];
  const odds=ekExplosionOdds(G.deck);
  const topKnown=G.aiKnownTop?.[curId]||"";
  const aliveOthers=G.order.filter(id=>id!==curId&&G.alive[id]);
  const bestTarget=aliveOthers.sort((a,b)=>(G.hands[b]?.length||0)-(G.hands[a]?.length||0))[0]||aliveOthers[0];

  const findCard=t=>hand.find(c=>c.t===t);
  // 1. If bot knows a Kitten is right on top (or high odds + no Defuse), evade!
  const danger=topKnown==="ek"||(odds.pct>=34&&!findCard("defuse"));
  if(danger){
    for(const t of ["attack","tattack","skip","reverse","bottom","shuffle"]){
      const c=findCard(t);
      if(c){
        delete G.aiKnownTop[curId];
        ekOffPlayCards(curId,[c],{targetId:bestTarget});
        return;
      }
    }
  }
  // 2. Peek with Future / Alter if deck has kittens and we haven't peeked yet
  if(!topKnown&&odds.pct>=14){
    const c=findCard("alter")||findCard("future");
    if(c&&Math.random()<0.65){ekOffPlayCards(curId,[c]);return}
  }
  // 3. Play a Cat Pair to steal from a player with cards
  if(bestTarget&&(G.hands[bestTarget]?.length||0)>0&&Math.random()<0.55){
    const cats=hand.filter(c=>EK_CARDS[c.t]?.kind==="cat");
    const byT={};cats.forEach(c=>{if(c.t!=="cat_feral")(byT[c.t]=byT[c.t]||[]).push(c)});
    const ferals=cats.filter(c=>c.t==="cat_feral");
    for(const t in byT){
      if(byT[t].length>=3){ekOffPlayCards(curId,byT[t].slice(0,3),{targetId:bestTarget,wantType:"defuse"});return}
      if(byT[t].length>=2){ekOffPlayCards(curId,byT[t].slice(0,2),{targetId:bestTarget});return}
      if(byT[t].length===1&&ferals.length){ekOffPlayCards(curId,[byT[t][0],ferals[0]],{targetId:bestTarget});return}
    }
  }
  // 4. Play Favor if low on cards
  const fav=findCard("favor");
  if(fav&&bestTarget&&(G.hands[bestTarget]?.length||0)>0&&hand.length<=6&&Math.random()<0.45){
    ekOffPlayCards(curId,[fav],{targetId:bestTarget});return;
  }
  // 5. Occasional offensive Attack when odds are high
  if(odds.pct>=25&&Math.random()<0.35){
    const atk=findCard("tattack")||findCard("attack");
    if(atk){ekOffPlayCards(curId,[atk],{targetId:bestTarget});return}
  }
  // 6. Otherwise draw!
  delete G.aiKnownTop[curId];
  ekOffDrawCard();
}

// ============================================================================
// ONLINE MULTIPLAYER (HOST-AUTHORITATIVE · SECRET DECK & PRIVATE HANDS)
// ============================================================================
async function ekOnCreate(){
  if(ekBusy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  ekBusy=true;ekRender();
  try{
    const p=await getProfile();
    let code=CHIF.utils.roomCode();
    while((await get(ref(db,"rooms/"+code+"/meta"))).exists())code=CHIF.utils.roomCode();
    const autoTv=typeof chifIsTvDevice==="function"&&chifIsTvDevice();
    const meta={hostUid:H.uid,gameType:"explodingkittens",expansion:"classic",tvUid:autoTv?H.uid:"",tvFocus:"tv-only",tvPreset:"ring"};
    await set(ref(db,"rooms/"+code+"/meta"),meta);
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    await set(ref(db,"rooms/"+code+"/cgState"),{hostUid:H.uid,game:"explodingkittens",phase:"waiting",evSeq:0});
    ekHost=true;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("explodingkittens",code,true,p);
    await ekOnSync(code,true);
  }finally{ekBusy=false;if(ekScreen==="on-create")ekRender();}
}

async function ekOnJoin(){
  if(ekBusy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  ekBusy=true;ekRender();
  try{
    const p=await getProfile();
    const code=(document.getElementById("ek-code")?.value||ekJoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
    if(code.length!==7)throw Error("Enter the 7-character room code.");
    const m=await get(ref(db,"rooms/"+code+"/meta"));
    if(!m.exists()||m.val()?.gameType!=="explodingkittens")throw Error("That Exploding Kittens room was not found.");
    ekRoom=code;
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    let st,plSnap;
    try{[st,plSnap]=await Promise.all([get(ref(db,"rooms/"+code+"/cgState")),get(ref(db,"rooms/"+code+"/players"))])}
    catch(e){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));ekRoom="";throw e}
    if(st.val()?.phase==="closed"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));ekRoom="";throw Error("That room has closed.")}
    if(st.val()?.phase!=="waiting"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));ekRoom="";throw Error("That match has already started.")}
    const maxP=m.val()?.expansion==="party"?8:5;
    if(Object.keys(plSnap.val()||{}).length>maxP){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));ekRoom="";throw Error("This room is full (max "+maxP+" players).")}
    ekHost=false;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("explodingkittens",code,false,p);
    await ekOnSync(code,false);
  }finally{ekBusy=false;if(ekScreen==="on-join")ekRender();}
}

async function ekOnLeave(){
  const wasHost=ekHost,rCode=ekRoom;
  clearSession();stopPresence();ekStopAll();
  if(rCode){
    try{
      if(wasHost)await update(ref(db,"rooms/"+rCode+"/cgState"),{phase:"closed"});
      await remove(ref(db,"rooms/"+rCode+"/players/"+H.uid));
    }catch(_){}
  }
  ekReturnCardsHub();
}

async function ekOnSendAction(payload){
  if(!ekRoom||!H.uid)return;
  const actId=H.uid.slice(0,6)+"_"+Date.now()+"_"+(Math.random()*999|0);
  const act={...payload,byUid:H.uid,ts:Date.now()};
  if((!ekDirectWriteDenied||ekHost)&&!ekHostBusy&&ekOnState&&ekOnState.phase&&ekOnState.phase!=="waiting"&&Object.keys(ekOnHands||{}).length){
    try{await ekHostProcessQueue({[actId]:act},true);return}
    catch(e){if(chifIsPermErr(e))ekDirectWriteDenied=true;else throw e}
  }
  await update(ekR("cgAction"),{[actId]:act});
}

let ekAuthTimer=null,ekDirectWriteDenied=false;
function ekStopAuthTimer(){if(ekAuthTimer){clearTimeout(ekAuthTimer);ekAuthTimer=null}}
function ekScheduleAuthority(q){
  ekStopAuthTimer();
  if(!ekRoom||!q)return;
  const entries=Object.entries(q).filter(([k,v])=>v&&!ekProcessedActs.has(k));
  if(!entries.length)return;
  const tvActive=Boolean(ekTvUid()&&ekOnPlayers[ekTvUid()]);
  const isTv=ekIsTvScreen();
  const minePending=entries.some(([,v])=>v?.byUid===H.uid);
  let delay=0;
  if(ekHost||(minePending&&!ekDirectWriteDenied))delay=0;
  else if(isTv)delay=60;
  else delay=210+chifUidJitterMs();
  if(delay<=0){ekHostProcessQueue(q,true);return}
  ekAuthTimer=setTimeout(async()=>{
    ekAuthTimer=null;
    if(!ekRoom)return;
    const live=(await get(ekR("cgAction")).catch(()=>null))?.val();
    if(live)await ekHostProcessQueue(live,true);
  },delay);
}
function ekHostScheduleNopeTimer(){
  if(ekHostNopeTimer){clearTimeout(ekHostNopeTimer);ekHostNopeTimer=null}
  if(!ekRoom||!ekOnState?.pending?.endsAt)return;
  const tvActive=Boolean(ekTvUid()&&ekOnPlayers[ekTvUid()]);
  const isTv=ekIsTvScreen();
  const extra=isTv?40:(ekHost?(tvActive?160:40):340);
  const wait=Math.max(120,ekOnState.pending.endsAt-Date.now()+extra);
  ekHostNopeTimer=setTimeout(()=>ekHostResolvePending(true),wait);
}

function ekSetActivity(kind,targetId=""){
  const val=kind?{kind,byId:(ekOff?ekOffViewerId():H.uid),targetId:targetId||"",ts:Date.now()}:null;
  if(ekOff){ekOff.activity=val;return}
  if(!ekRoom||!H.uid)return;
  if(!val&&ekOnState?.activity&&ekOnState.activity.byId!==H.uid)return;
  set(ekR("cgState/activity"),val).catch(()=>{});
}
async function ekHostPersistState(G,sfxTag="",peekInfo=null,moveFx=null){
  const counts={};
  G.order.forEach(id=>counts[id]=(G.hands[id]||[]).length);
  const odds=ekExplosionOdds(G.deck);
  const nextAct=peekInfo
    ?{kind:peekInfo.peekType==="alter"?"peek-alter":"peek-see",byId:peekInfo.toId,targetId:"",ts:Date.now()}
    :(G.phase==="favor"&&G.favor?{kind:"favor-pick",byId:G.favor.fromId,targetId:G.favor.toId,ts:Date.now()}
      :(G.phase==="kitten"&&G.kitten&&G.kitten.defused?{kind:"burying",byId:G.kitten.victimId,targetId:"",ts:Date.now()}:null));
  const pub={
    hostUid:H.uid,game:"explodingkittens",phase:G.phase,expansion:G.expansion,
    order:G.order,alive:G.alive,elimOrder:G.elimOrder||[],counts,
    deckCount:G.deck.length,kittensLeft:odds.kittens,
    discard:G.discard.slice(-36),
    turnIdx:G.turnIdx,dir:G.dir,turnsLeft:G.turnsLeft,
    pending:G.pending||null,kitten:G.kitten||null,favor:G.favor||null,
    activity:nextAct,
    lastMove:moveFx?{...moveFx,seq:G.evSeq||1,ts:Date.now()}:null,
    winnerId:G.winnerId||"",log:G.log||"",logCls:G.logCls||"",
    evSeq:G.evSeq||1,sfx:sfxTag
  };
  ekOnDeck=[...G.deck];
  ekOnHands={};
  G.order.forEach(id=>ekOnHands[id]=[...(G.hands[id]||[])]);
  const multi={
    cgDeck:ekOnDeck,
    cgState:pub
  };
  G.order.forEach(id=>{
    const hObj={cards:ekOnHands[id]};
    if(peekInfo&&peekInfo.toId===id){
      hObj.peek=peekInfo.cards;
      hObj.peekType=peekInfo.peekType;
      hObj.peekSeq=G.evSeq;
    }
    multi["cgHands/"+id]=hObj;
  });
  await update(ref(db,"rooms/"+ekRoom),multi);
}

function ekHostBuildLiveG(){
  const st=ekOnState||{};
  return {
    expansion:st.expansion||ekMeta.expansion||"classic",
    order:Array.isArray(st.order)?[...st.order]:ekOnIds(),
    alive:{...(st.alive||{})},
    elimOrder:Array.isArray(st.elimOrder)?[...st.elimOrder]:[],
    hands:Object.fromEntries(Object.entries(ekOnHands||{}).map(([k,v])=>[k,Array.isArray(v)?[...v]:[]])),
    deck:Array.isArray(ekOnDeck)?[...ekOnDeck]:[],
    discard:Array.isArray(st.discard)?[...st.discard]:[],
    turnIdx:+st.turnIdx||0,dir:+st.dir||1,turnsLeft:+st.turnsLeft||1,
    phase:st.phase||"playing",
    pending:st.pending?JSON.parse(JSON.stringify(st.pending)):null,
    kitten:st.kitten?JSON.parse(JSON.stringify(st.kitten)):null,
    favor:st.favor?JSON.parse(JSON.stringify(st.favor)):null,
    winnerId:st.winnerId||"",log:st.log||"",logCls:st.logCls||"",
    evSeq:+st.evSeq||0
  };
}

async function ekHostStartMatch(){
  if(!ekHost||!ekRoom)return;
  const ids=ekOnIds();
  if(ids.length<2)throw Error("Need at least 2 players to start Exploding Kittens!");
  const exp=ekMeta.expansion==="party"||ids.length>5?"party":"classic";
  const order=(Array.isArray(ekMeta.seatOrder)&&ekMeta.seatOrder.length)?ids:ekShuf(ids);
  const {deck,hands}=ekBuildAndDeal(order,exp);
  const alive={};order.forEach(id=>alive[id]=true);
  ekProcessedActs.clear();
  await remove(ekR("cgAction")).catch(()=>{});
  const G={
    expansion:exp,order,alive,elimOrder:[],hands,deck,discard:[],
    turnIdx:0,dir:1,turnsLeft:1,phase:"playing",pending:null,kitten:null,favor:null,winnerId:"",
    evSeq:1,log:"💣 "+ekOnName(order[0])+" goes first — play cards or tap the Draw Pile!",logCls:""
  };
  await ekHostPersistState(G,"ekShuffle",null);
}

async function ekHostResolvePending(fromAuth=false){
  if(!ekRoom||ekHostBusy)return;
  if(!fromAuth&&!ekHost&&!ekIsTvScreen())return;
  if(!ekOnState?.pending)return;
  ekHostBusy=true;
  try{
    const G=ekHostBuildLiveG();
    if(!G.pending)return;
    const res=ekResolvePendingCore(G,ekOnName);
    await ekHostPersistState(G,res?.sfx||"soft",res?.peek||null,res?.moveFx||null);
  }finally{ekHostBusy=false}
}

async function ekHostProcessQueue(queueObj,fromAuth=false){
  if(!ekRoom||ekHostBusy||!queueObj)return;
  if(!fromAuth&&!ekHost&&!ekIsTvScreen())return;
  const entries=Object.entries(queueObj).filter(([k,v])=>v&&!ekProcessedActs.has(k)).sort((a,b)=>(a[1].ts||0)-(b[1].ts||0));
  if(!entries.length)return;
  ekHostBusy=true;
  try{
    for(const [actKey,act] of entries){
      ekProcessedActs.add(actKey);
      await remove(ekR("cgAction/"+actKey)).catch(()=>{});
      const G=ekHostBuildLiveG();
      const by=act.byUid;

      if(act.type==="play"&&G.phase==="playing"&&!G.pending&&G.order[G.turnIdx]===by){
        const hand=G.hands[by]||[];
        const analysis=ekAnalyzeSelection(hand,Array.isArray(act.cardIds)?act.cardIds:[]);
        if(!analysis)continue;
        const idSet=new Set(analysis.cards.map(c=>c.id));
        G.hands[by]=hand.filter(c=>!idSet.has(c.id));
        G.discard.push(...analysis.cards);
        const durMs=5000;
        G.pending={
          kind:analysis.kind,cardType:analysis.cardType,cards:analysis.cards,
          byId:by,targetId:act.targetId||"",wantType:act.wantType||"",
          scavengeId:act.scavengeId||"",scavengeType:act.scavengeType||"",
          nopeCount:0,lastNopeBy:"",durMs,endsAt:Date.now()+durMs
        };
        G.log=ekDescribePending(G.pending,ekOnName);G.logCls="";G.evSeq++;
        await ekHostPersistState(G,"card",null);
      }else if(act.type==="nope"&&G.pending&&G.alive[by]){
        const hand=G.hands[by]||[];
        const idx=hand.findIndex(c=>c.t==="nope");
        if(idx<0)continue;
        const [card]=hand.splice(idx,1);
        G.hands[by]=hand;G.discard.push(card);
        G.pending.nopeCount=(G.pending.nopeCount||0)+1;
        G.pending.lastNopeBy=by;
        const isYup=G.pending.nopeCount%2===0;
        G.pending.durMs=4500;G.pending.endsAt=Date.now()+4500;
        G.log=(isYup?"✅ YUP! ":"🚫 NOPE! ")+ekOnName(by)+(isYup?" counter-Noped it back ON!":" slapped a NOPE down!");
        G.logCls="nope";G.evSeq++;
        await ekHostPersistState(G,"ekNope",null);
      }else if(act.type==="resolve-now"&&G.pending&&(by===ekMeta.hostUid||by===ekTvUid()||by===G.pending.byId)){
        const res=ekResolvePendingCore(G,ekOnName);
        await ekHostPersistState(G,res?.sfx||"soft",res?.peek||null,res?.moveFx||null);
      }else if(act.type==="draw"&&G.phase==="playing"&&!G.pending&&G.order[G.turnIdx]===by){
        const res=ekExecuteDraw(G,false,ekOnName);
        await ekHostPersistState(G,res.outcome==="kitten"?"ekFuse":"card",null,{kind:res.outcome==="kitten"?"draw-kitten":"draw",fromType:"deck",toUid:by,count:1,byId:by});
      }else if(act.type==="defuse"&&G.phase==="kitten"&&G.kitten&&G.kitten.victimId===by&&!G.kitten.defused){
        const hand=G.hands[by]||[];
        const idx=hand.findIndex(c=>c.t==="defuse");
        if(idx<0){
          ekExplodeVictim(G,ekOnName);
          await ekHostPersistState(G,G.phase==="finished"?"win":"ekBoom",null);
        }else{
          const [defCard]=hand.splice(idx,1);
          G.hands[by]=hand;G.discard.push(defCard);
          G.kitten.defused=true;G.evSeq++;
          G.log="🔧 "+ekOnName(by)+" played DEFUSE! Secretly hiding the Kitten…";G.logCls="defuse";
          await ekHostPersistState(G,"ekDefuse",null);
        }
      }else if(act.type==="bury"&&G.phase==="kitten"&&G.kitten&&G.kitten.victimId===by&&G.kitten.defused){
        ekBuryKitten(G,+act.pos||0,ekOnName);
        await ekHostPersistState(G,"lockIn",null,{kind:"bury",fromUid:by,toType:"deck",count:1,byId:by});
      }else if(act.type==="explode"&&G.phase==="kitten"&&G.kitten&&G.kitten.victimId===by&&!G.kitten.defused){
        ekExplodeVictim(G,ekOnName);
        await ekHostPersistState(G,G.phase==="finished"?"win":"ekBoom",null);
      }else if(act.type==="favor-give"&&G.phase==="favor"&&G.favor&&G.favor.fromId===by){
        const hand=G.hands[by]||[];
        const idx=hand.findIndex(c=>c.id===act.cardId);
        if(idx<0)continue;
        const [card]=hand.splice(idx,1);
        G.hands[by]=hand;
        const toId=G.favor.toId;
        G.hands[toId]=ekSortHand([...(G.hands[toId]||[]),card]);
        G.favor=null;G.phase="playing";G.evSeq++;
        G.log="🙏 "+ekOnName(by)+" handed over a card to "+ekOnName(toId)+"!";G.logCls="defuse";
        await ekHostPersistState(G,"ekSteal",null,{kind:"favor",fromUid:by,toUid:toId,count:1,byId:by,targetId:toId});
      }else if(act.type==="alter-commit"&&G.phase==="playing"&&Array.isArray(act.ids)&&act.ids.length){
        // Reorder top N cards of deck matching ids
        const n=Math.min(3,G.deck.length,act.ids.length);
        const topSlice=G.deck.slice(G.deck.length-n);
        const byIdMap=Object.fromEntries(topSlice.map(c=>[c.id,c]));
        const reordered=act.ids.map(id=>byIdMap[id]).filter(Boolean);
        if(reordered.length===n){
          // reordered[0] is new TOP (end of deck array)
          for(let i=0;i<n;i++)G.deck[G.deck.length-1-i]=reordered[i];
          G.log="👁️ "+ekOnName(by)+" reordered the top "+n+" cards of the deck!";G.logCls="";G.evSeq++;
          await ekHostPersistState(G,"ekFuture",null,{kind:"alter-done",byId:by});
        }
      }
    }
  }finally{ekHostBusy=false}
}

async function ekOnSync(code,isHost){
  ekStopTimers();ekStopOnline();if(typeof cgHideRemoteDragDom==="function")cgHideRemoteDragDom();
  ekRoom=code;ekHost=isHost;ekSyncErr=false;ekErr="";
  ekSelIds=[];ekModal=null;ekOnMyHand=[];ekOnMyPeek=null;ekSeenPeekSeq=0;ekLastEvSeq=0;ekProcessedActs.clear();
  ekScreen="on-lobby";

  ekUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="explodingkittens"){ekReturnCardsHub();return}
    ekMeta=s.val()||{};
    if(ekScreen==="on-lobby"||ekScreen==="on-game")queueDraw("ek",ekRender);
  },e=>{ekErr="Room sync error: "+e.message;ekSyncErr=true;queueDraw("ek",ekRender)}));

  let ekDragInit=true;
  ekUn.push(onValue(ref(db,"rooms/"+code+"/scores/cgDrag"),s=>{
    const val=s.val()||null;
    if(ekDragInit){
      ekDragInit=false;
      if(val&&val.active&&Math.abs(Date.now()-(+val.ts||0))>25000){H.cgRemoteDrag=null;H.cgRemoteDragRecvAt=0;cgHideRemoteDragDom();return}
    }
    H.cgRemoteDrag=val;
    H.cgRemoteDragRecvAt=val&&val.active?Date.now():0;
    cgSyncRemoteDragDom();
  },e=>console.warn("ekDrag listener",e)));

  ekUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    ekOnPlayers=chifActivePlayersMap(s.val());
    if(ekScreen==="on-lobby"||ekScreen==="on-game")queueDraw("ek",ekRender);
  }));

  ekUn.push(onValue(ref(db,"rooms/"+code+"/cgHands/"+H.uid),s=>{
    const val=s.val();
    if(Array.isArray(val)){ekOnMyHand=val}
    else if(val&&typeof val==="object"){
      ekOnMyHand=Array.isArray(val.cards)?val.cards:[];
      if(Array.isArray(val.peek)&&(+val.peekSeq||0)>ekSeenPeekSeq){
        ekSeenPeekSeq=+val.peekSeq||0;
        ekOnMyPeek=val.peek;ekOnMyPeekType=val.peekType||"see";
        ekModal={type:"peek",peekType:ekOnMyPeekType,cards:ekOnMyPeek,byId:H.uid};
        if(ekOnMyPeekType==="alter")ekAlterDraft=ekOnMyPeek.map(c=>({...c}));
      }
    }else ekOnMyHand=[];
    // Prune any selected card ids no longer in hand
    const hSet=new Set(ekOnMyHand.map(c=>c.id));
    ekSelIds=ekSelIds.filter(id=>hSet.has(id));
    if(ekScreen==="on-game")queueDraw("ek",ekRender);
  }));

  ekUn.push(onValue(ref(db,"rooms/"+code+"/cgDeck"),s=>{
    ekOnDeck=Array.isArray(s.val())?s.val():[];
  }));
  ekUn.push(onValue(ref(db,"rooms/"+code+"/cgHands"),s=>{
    const all=s.val()||{};
    ekOnHands={};
    Object.entries(all).forEach(([k,v])=>{
      ekOnHands[k]=Array.isArray(v)?v:(Array.isArray(v?.cards)?v.cards:[]);
    });
  }));
  ekUn.push(onValue(ref(db,"rooms/"+code+"/cgAction"),s=>{
    const q=s.val();
    if(q&&ekRoom)ekScheduleAuthority(q);
  }));

  ekUn.push(onValue(ref(db,"rooms/"+code+"/cgState"),s=>{
    const prevEk=ekOnState||{};
    const st=s.val()||{};
    ekOnState=st;
    if(st.phase==="closed"){
      clearSession();stopPresence();ekStopAll();
      ekScreen="on-start";ekErr="The host closed the Exploding Kittens room.";ekRender();return;
    }
    if(st.phase==="waiting"){ekScreen="on-lobby";queueDraw("ek",ekRender);return}
    ekScreen="on-game";
    if((+st.evSeq||0)>ekLastEvSeq){
      ekLastEvSeq=+st.evSeq||0;
      const evLogAll=String(st.log||"");
      if(st.sfx==="ekShuffle")ek2ShuffleAnimUntil=Date.now()+980;
      if(st.sfx)window.CHIF_SFX?.play(st.sfx==="card"?"ekCardSlap":(st.sfx==="ekNope"&&/YUP/i.test(evLogAll)?"ekYup":st.sfx));
      const disc=Array.isArray(st.discard)?st.discard:[];
      const topD=disc.length?disc[disc.length-1]:null;
      if(st.sfx==="ekBoom"||/KABOOM|EXPLODED/i.test(evLogAll)){
        ekTriggerCardShowcase({whoName:ekOnName(st.elimOrder?.[st.elimOrder.length-1]||""),whoPhoto:ekOnPlayers[st.elimOrder?.[st.elimOrder.length-1]||""]?.photo||"",cards:[{id:"boom",t:"ek"}],stamp:"💥 KABOOM! ELIMINATED",tone:"danger"});
      }else if(st.sfx==="ekFuse"||/DREW AN EXPLODING/i.test(evLogAll)){
        const vid=st.kitten?.victimId||"";
        ekTriggerCardShowcase({whoName:ekOnName(vid),whoPhoto:ekOnPlayers[vid]?.photo||"",cards:[st.kitten?.card||{id:"ek",t:"ek"}],stamp:"💣 EXPLODING KITTEN!",tone:"danger"});
      }else if(st.sfx==="ekDefuse"){
        const vid=st.kitten?.victimId||"";
        ekTriggerCardShowcase({whoName:ekOnName(vid),whoPhoto:ekOnPlayers[vid]?.photo||"",cards:[topD||{id:"def",t:"defuse"}],stamp:"🔧 DEFUSED!",tone:"good"});
      }else if(st.sfx==="ekNope"){
        const nid=st.pending?.lastNopeBy||"";
        const isYup=/YUP/i.test(evLogAll);
        ekTriggerCardShowcase({whoName:ekOnName(nid),whoPhoto:ekOnPlayers[nid]?.photo||"",cards:[topD||{id:"np",t:"nope"}],stamp:isYup?"✅ YUP! BACK ON!":"🚫 NOPE! CANCELLED!",tone:isYup?"good":"nope"});
      }else if(!st.pending&&prevEk.pending){
        const pCard=prevEk.pending.cards?.[0]||topD;
        if(pCard)ekTriggerCardShowcase({whoName:ekOnName(prevEk.pending.byId),whoPhoto:ekOnPlayers[prevEk.pending.byId]?.photo||"",cards:prevEk.pending.cards||[pCard],stamp:ekVisualStampFor(prevEk.pending,ekOnName),tone:prevEk.pending.nopeCount%2===1?"nope":"gold"});
      }else if(st.sfx==="ekShuffle"){
        ekTriggerCardShowcase({whoName:"",whoPhoto:"",cards:[topD||{id:"sh",t:"shuffle"}],stamp:"🔀 DECK SHUFFLED!",tone:"gold"});
      }
      if(st.phase==="playing"&&!st.pending&&Array.isArray(st.order)&&st.order[+st.turnIdx||0]===H.uid&&(!Array.isArray(prevEk.order)||prevEk.order[+prevEk.turnIdx||0]!==H.uid)){
        setTimeout(()=>window.CHIF_SFX?.play("ekTurn"),180);
      }
      const mv=st.lastMove;
      if(mv&&+mv.seq===+st.evSeq&&(mv.fromType||mv.fromUid)&&(mv.toType||mv.toUid)){
        cgQueueFlight({fromType:mv.fromType,fromUid:mv.fromUid,toType:mv.toType,toUid:mv.toUid,count:mv.count||1,isEk:true});
        if(mv.kind==="steal"&&mv.byId&&mv.targetId){
          ek2TriggerFx("🐾","CARD STOLEN!",ekOnName(mv.byId)+" took a card from "+ekOnName(mv.targetId),"wild");
        }else if(mv.kind==="favor"&&mv.byId&&mv.targetId){
          ek2TriggerFx("🙏","FAVOR PASSED!",ekOnName(mv.byId)+" handed a card to "+ekOnName(mv.targetId),"good");
        }else if(mv.kind==="scavenge"&&mv.byId){
          ek2TriggerFx("♻️","SCAVENGED!",ekOnName(mv.byId)+" took a card from Discard","gold");
        }else if(mv.kind==="bury"&&mv.byId){
          ek2TriggerFx("🔧","BOMB HIDDEN!",ekOnName(mv.byId)+" secretly slid the Kitten back in","good");
        }
      }else if(mv&&+mv.seq===+st.evSeq&&mv.kind==="alter-done"&&mv.byId){
        ek2ShuffleAnimUntil=Date.now()+760;
        ek2TriggerFx("👁️","FUTURE ALTERED!",ekOnName(mv.byId)+" rearranged the top cards","ice");
      }else if(st.pending&&!prevEk.pending&&st.pending.byId&&(ekIsTvScreen()||st.pending.byId!==H.uid)){
        cgQueueFlight({fromUid:st.pending.byId,toType:"pile",count:(st.pending.cards||[]).length||1,isEk:true});
      }else if(st.deckCount<(+prevEk.deckCount||0)){
        const drawerId=Array.isArray(prevEk.order)?prevEk.order[+prevEk.turnIdx||0]:"";
        if(drawerId)cgQueueFlight({fromType:"deck",toUid:drawerId,count:1,isEk:true});
      }
      if(st.phase==="finished"&&st.winnerId&&typeof chifAwardMatchCoins==="function"){
        const elim=Array.isArray(st.elimOrder)?[...st.elimOrder].reverse():[];
        chifAwardMatchCoins("ek_"+code+"_"+st.evSeq,[st.winnerId,...elim],(st.order||[]).length||2,"Exploding Kittens");
      }
    }
    ekHostScheduleNopeTimer();
    if(ekIsTvScreen())ekRender();else queueDraw("ek",ekRender);
  }));

  ekRender();
}

// ============================================================================
// EXPLODING KITTENS 2 — ILLUSTRATED SVG CARDS, FX, HORIZONTAL TABLE & MODALS
// ============================================================================
const EK2_OR_KEY="chif_ek2_orient_v1";
let ek2Orient=(function(){try{return localStorage.getItem(EK2_OR_KEY)==="portrait"?"portrait":"landscape"}catch(_){return "landscape"}})();
let ek2FxTimer=null,ek2ShuffleAnimUntil=0,ek2LastDrawnId="";

function ek2SetOrient(o){
  ek2Orient=o==="portrait"?"portrait":"landscape";
  try{localStorage.setItem(EK2_OR_KEY,ek2Orient)}catch(_){}
  ekRender();
}
function ek2ApplyOrientClasses(inGame,isTvNow,isCtrlNow){
  CHIF.viewport.applyEk2(inGame,isTvNow,isCtrlNow,ek2Orient,H.fsActive);
}
function ek2ClearClasses(){
  CHIF.viewport.clearEk2();
}


let ek3ShowTimer=null;
function ekVisualStampFor(pending,nameOf){
  if(!pending)return "";
  if((pending.nopeCount||0)%2===1)return "🚫 NOPED! CANCELLED";
  if(pending.kind==="pair")return "🐱 PAIR · STEAL 1 FROM "+(nameOf(pending.targetId)||"TARGET");
  if(pending.kind==="triple")return "🐱 TRIPLE · DEMAND "+(EK_CARDS[pending.wantType]?.name||"CARD");
  if(pending.kind==="five")return "♻️ 5-CARD SCAVENGE!";
  const t=pending.cardType||pending.cards?.[0]?.t||"";
  if(t==="skip")return "🦘 SKIP · TURN ENDED";
  if(t==="attack")return "⚔️ ATTACK · NEXT ×2 TURNS";
  if(t==="tattack")return "🎯 TARGET ×2 → "+(nameOf(pending.targetId)||"TARGET");
  if(t==="shuffle")return "🔀 SHUFFLE · DECK MIXED";
  if(t==="future")return "🔮 SEE THE FUTURE (TOP 3)";
  if(t==="alter")return "👁️ ALTER THE FUTURE";
  if(t==="favor")return "🙏 FAVOR ← "+(nameOf(pending.targetId)||"TARGET");
  if(t==="reverse")return "🔄 REVERSE DIRECTION!";
  if(t==="bottom")return "⬇️ DRAW FROM BOTTOM";
  return (EK_CARDS[t]?.ico||"🃏")+" "+(EK_CARDS[t]?.name||"PLAYED").toUpperCase();
}
function ekTriggerCardShowcase(opts){
  if(ek3ShowTimer){clearTimeout(ek3ShowTimer);ek3ShowTimer=null}
  document.querySelectorAll(".ek3-showcase-layer").forEach(el=>el.remove());
  const host=document.querySelector(".ek3-arena,.tv-ctrl-stage")||document.getElementById("app")||document.body;
  const layer=document.createElement("div");
  layer.className="ek3-showcase-layer";
  const who=opts.whoName?('<div class="ek3-show-who">'+(opts.whoPhoto?'<img src="'+bgEsc(opts.whoPhoto)+'" alt="">':'<span class="ek3-show-who-av">'+bgEsc(opts.whoName[0].toUpperCase())+'</span>')+'<span>'+bgEsc(opts.whoName)+'</span></div>'):'';
  const cardsHtml=(opts.cards||[]).slice(0,3).map(c=>ekCardHtml(c,{size:"lg"})).join("");
  layer.innerHTML='<div class="ek3-showcase-stage">'
    +who
    +'<div class="ek3-show-cards">'+cardsHtml+'</div>'
    +'<div class="ek3-show-stamp '+(opts.tone||"")+'">'+bgEsc(opts.stamp||"")+'</div>'
  +'</div>';
  host.appendChild(layer);
  ek3ShowTimer=setTimeout(()=>{layer.remove();ek3ShowTimer=null},2060);
}

/* ek2TriggerFx provided via H */

// Custom Crisp Comic SVG Illustrations for Every Exploding Kittens 2 Card!
function ek2CardArtSvg(type){
  const s='<svg viewBox="0 0 100 84" xmlns="http://www.w3.org/2000/svg">';
  const e='</svg>';
  if(type==="ek")return s+'<defs><radialGradient id="ekbg" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="#fde047"/><stop offset="55%" stop-color="#ef4444"/><stop offset="100%" stop-color="#450a0a"/></radialGradient></defs><rect width="100" height="84" rx="8" fill="url(#ekbg)"/><polygon points="50,3 58,20 77,11 69,29 90,32 74,45 87,64 66,61 60,80 50,65 39,80 34,61 13,64 26,45 10,32 31,29 23,11 42,20" fill="#f97316" stroke="#140c10" stroke-width="2.5"/><circle cx="50" cy="47" r="21" fill="#1f1b24" stroke="#140c10" stroke-width="3"/><polygon points="34,32 41,20 47,30" fill="#1f1b24" stroke="#140c10" stroke-width="2.5"/><polygon points="66,32 59,20 53,30" fill="#1f1b24" stroke="#140c10" stroke-width="2.5"/><circle cx="42" cy="45" r="5" fill="#fde047"/><circle cx="58" cy="45" r="5" fill="#fde047"/><circle cx="42" cy="45" r="2.2" fill="#140c10"/><circle cx="58" cy="45" r="2.2" fill="#140c10"/><path d="M44 55 Q50 51 56 55" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M50 26 Q56 12 68 12" stroke="#fde047" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="70" cy="12" r="5.5" fill="#fff"/><circle cx="70" cy="12" r="3" fill="#ef4444"/>'+e;
  if(type==="defuse")return s+'<rect width="100" height="84" rx="8" fill="#d1fae5"/><circle cx="50" cy="42" r="32" fill="#34d399" opacity=".35"/><path d="M22 62 L58 26" stroke="#15803d" stroke-width="11" stroke-linecap="round"/><path d="M22 62 L58 26" stroke="#4ade80" stroke-width="5" stroke-linecap="round"/><circle cx="66" cy="18" r="7" fill="#ef4444" stroke="#140c10" stroke-width="2.5"/><line x1="66" y1="18" x2="88" y2="34" stroke="#ef4444" stroke-width="3" stroke-dasharray="4 3"/><circle cx="88" cy="34" r="5" fill="#ef4444"/><ellipse cx="44" cy="54" rx="16" ry="13" fill="#fff" stroke="#140c10" stroke-width="2.8"/><polygon points="31,45 35,34 42,42" fill="#fff" stroke="#140c10" stroke-width="2.5"/><polygon points="57,45 53,34 46,42" fill="#fff" stroke="#140c10" stroke-width="2.5"/><path d="M37 52 Q40 49 43 52 M47 52 Q50 49 53 52" stroke="#140c10" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M41 58 Q45 62 49 58" stroke="#15803d" stroke-width="2.2" fill="none" stroke-linecap="round"/>'+e;
  if(type==="nope")return s+'<rect width="100" height="84" rx="8" fill="#fce7f3"/><circle cx="50" cy="42" r="31" fill="#ec4899" stroke="#140c10" stroke-width="3.5"/><circle cx="50" cy="42" r="22" fill="#fff" stroke="#140c10" stroke-width="2.5"/><line x1="34" y1="26" x2="66" y2="58" stroke="#dc2626" stroke-width="7.5" stroke-linecap="round"/><text x="50" y="48" text-anchor="middle" font-size="16" font-weight="900" fill="#140c10">NOPE</text>'+e;
  if(type==="attack")return s+'<rect width="100" height="84" rx="8" fill="#fef3c7"/><polygon points="50,6 62,28 88,24 70,44 84,68 58,60 48,79 38,60 14,66 28,44 12,24 38,28" fill="#f59e0b" stroke="#140c10" stroke-width="2.5"/><path d="M26 56 L66 18 M60 18 L68 16 L66 24" stroke="#b91c1c" stroke-width="5.5" stroke-linecap="round" fill="none"/><path d="M74 56 L34 18 M40 18 L32 16 L34 24" stroke="#140c10" stroke-width="5.5" stroke-linecap="round" fill="none"/><rect x="34" y="48" width="32" height="20" rx="10" fill="#dc2626" stroke="#140c10" stroke-width="2.5"/><text x="50" y="62" text-anchor="middle" font-size="13" font-weight="900" fill="#fde047">2×!</text>'+e;
  if(type==="tattack")return s+'<rect width="100" height="84" rx="8" fill="#ffedd5"/><circle cx="50" cy="42" r="30" fill="#fff" stroke="#dc2626" stroke-width="5"/><circle cx="50" cy="42" r="19" fill="#fef08a" stroke="#dc2626" stroke-width="4"/><circle cx="50" cy="42" r="8" fill="#dc2626"/><line x1="50" y1="6" x2="50" y2="78" stroke="#140c10" stroke-width="2.5"/><line x1="14" y1="42" x2="86" y2="42" stroke="#140c10" stroke-width="2.5"/>'+e;
  if(type==="skip")return s+'<rect width="100" height="84" rx="8" fill="#e0f2fe"/><path d="M16 48 Q46 10 78 44" stroke="#0284c7" stroke-width="9" fill="none" stroke-linecap="round"/><polygon points="84,48 68,36 70,56" fill="#0284c7" stroke="#140c10" stroke-width="2.2"/><circle cx="48" cy="54" r="16" fill="#fbbf24" stroke="#140c10" stroke-width="2.5"/><polygon points="36,44 40,34 45,42" fill="#fbbf24" stroke="#140c10" stroke-width="2"/><polygon points="60,44 56,34 51,42" fill="#fbbf24" stroke="#140c10" stroke-width="2"/><circle cx="43" cy="52" r="2.3" fill="#140c10"/><circle cx="53" cy="52" r="2.3" fill="#140c10"/><path d="M44 59 Q48 62 52 59" stroke="#140c10" stroke-width="2" fill="none"/>'+e;
  if(type==="reverse")return s+'<rect width="100" height="84" rx="8" fill="#dbeafe"/><path d="M26 32 A26 26 0 0 1 76 34" stroke="#2563eb" stroke-width="8" fill="none" stroke-linecap="round"/><polygon points="80,40 67,33 78,24" fill="#2563eb" stroke="#140c10" stroke-width="2"/><path d="M74 52 A26 26 0 0 1 24 50" stroke="#0ea5e9" stroke-width="8" fill="none" stroke-linecap="round"/><polygon points="20,44 33,51 22,60" fill="#0ea5e9" stroke="#140c10" stroke-width="2"/>'+e;
  if(type==="future")return s+'<rect width="100" height="84" rx="8" fill="#f3e8ff"/><ellipse cx="50" cy="40" rx="34" ry="22" fill="#fff" stroke="#6b21a8" stroke-width="4"/><circle cx="50" cy="40" r="14" fill="#9333ea" stroke="#140c10" stroke-width="2.5"/><circle cx="50" cy="40" r="6" fill="#140c10"/><circle cx="45" cy="35" r="3" fill="#fff"/><text x="20" y="20" font-size="13">✨</text><text x="72" y="22" font-size="13">✨</text><text x="50" y="75" text-anchor="middle" font-size="11" font-weight="900" fill="#6b21a8">PEEK TOP 3</text>'+e;
  if(type==="alter")return s+'<rect width="100" height="84" rx="8" fill="#ede9fe"/><rect x="14" y="22" width="24" height="36" rx="5" fill="#c084fc" stroke="#140c10" stroke-width="2.5" transform="rotate(-10 26 40)"/><rect x="38" y="16" width="24" height="36" rx="5" fill="#fde047" stroke="#140c10" stroke-width="2.5"/><rect x="62" y="22" width="24" height="36" rx="5" fill="#38bdf8" stroke="#140c10" stroke-width="2.5" transform="rotate(10 74 40)"/><path d="M24 68 Q50 56 76 68" stroke="#7c3aed" stroke-width="4.5" fill="none" stroke-linecap="round"/><polygon points="79,69 68,61 70,74" fill="#7c3aed"/><polygon points="21,69 32,61 30,74" fill="#7c3aed"/>'+e;
  if(type==="shuffle")return s+'<rect width="100" height="84" rx="8" fill="#e2e8f0"/><rect x="16" y="18" width="32" height="44" rx="6" fill="#fff" stroke="#140c10" stroke-width="2.8" transform="rotate(-18 32 40)"/><rect x="52" y="20" width="32" height="44" rx="6" fill="#fef08a" stroke="#140c10" stroke-width="2.8" transform="rotate(18 68 42)"/><path d="M28 24 C45 24 55 58 72 58 M28 58 C45 58 55 24 72 24" stroke="#0f172a" stroke-width="4.5" fill="none" stroke-linecap="round"/>'+e;
  if(type==="bottom")return s+'<rect width="100" height="84" rx="8" fill="#e2e8f0"/><rect x="28" y="10" width="44" height="30" rx="6" fill="#cbd5e1" stroke="#140c10" stroke-width="2.5"/><rect x="24" y="48" width="52" height="24" rx="6" fill="#38bdf8" stroke="#140c10" stroke-width="3"/><path d="M50 34 L50 62 M40 52 L50 64 L60 52" stroke="#140c10" stroke-width="4.5" fill="none" stroke-linecap="round"/>'+e;
  if(type==="favor")return s+'<rect width="100" height="84" rx="8" fill="#ccfbf1"/><rect x="34" y="14" width="32" height="44" rx="6" fill="#fde047" stroke="#140c10" stroke-width="2.8" transform="rotate(-6 50 36)"/><path d="M18 64 Q50 50 82 64" stroke="#0f766e" stroke-width="9" stroke-linecap="round" fill="none"/><text x="50" y="42" text-anchor="middle" font-size="22">🙏</text>'+e;
  if(type==="cat_taco")return s+'<rect width="100" height="84" rx="8" fill="#fef9c3"/><path d="M14 58 A36 32 0 0 1 86 58 Z" fill="#fbbf24" stroke="#140c10" stroke-width="3"/><circle cx="50" cy="40" r="15" fill="#fff" stroke="#140c10" stroke-width="2.5"/><polygon points="38,31 41,20 47,29" fill="#fff" stroke="#140c10" stroke-width="2.2"/><polygon points="62,31 59,20 53,29" fill="#fff" stroke="#140c10" stroke-width="2.2"/><circle cx="45" cy="39" r="2.2" fill="#140c10"/><circle cx="55" cy="39" r="2.2" fill="#140c10"/><path d="M22 56 Q34 46 46 56 Q58 46 78 56" stroke="#22c55e" stroke-width="4" fill="none"/>'+e;
  if(type==="cat_melon")return s+'<rect width="100" height="84" rx="8" fill="#dcfce7"/><circle cx="50" cy="44" r="28" fill="#16a34a" stroke="#140c10" stroke-width="3"/><circle cx="50" cy="44" r="21" fill="#f43f5e"/><circle cx="42" cy="40" r="3" fill="#140c10"/><circle cx="58" cy="40" r="3" fill="#140c10"/><path d="M44 50 Q50 55 56 50" stroke="#140c10" stroke-width="2.5" fill="none"/><polygon points="34,20 41,10 46,22" fill="#16a34a" stroke="#140c10" stroke-width="2.2"/><polygon points="66,20 59,10 54,22" fill="#16a34a" stroke="#140c10" stroke-width="2.2"/>'+e;
  if(type==="cat_potato")return s+'<rect width="100" height="84" rx="8" fill="#fef3c7"/><ellipse cx="50" cy="46" rx="28" ry="23" fill="#b45309" stroke="#140c10" stroke-width="3"/><polygon points="32,27 36,15 44,25" fill="#b45309" stroke="#140c10" stroke-width="2.5"/><polygon points="68,27 64,15 56,25" fill="#b45309" stroke="#140c10" stroke-width="2.5"/><circle cx="42" cy="43" r="3.2" fill="#fff"/><circle cx="58" cy="43" r="3.2" fill="#fff"/><circle cx="42" cy="43" r="1.5" fill="#140c10"/><circle cx="58" cy="43" r="1.5" fill="#140c10"/><path d="M45 53 Q50 57 55 53" stroke="#fff" stroke-width="2.2" fill="none"/>'+e;
  if(type==="cat_beard")return s+'<rect width="100" height="84" rx="8" fill="#ffedd5"/><circle cx="50" cy="36" r="20" fill="#fed7aa" stroke="#140c10" stroke-width="2.8"/><polygon points="34,23 38,11 45,20" fill="#fed7aa" stroke="#140c10" stroke-width="2.2"/><polygon points="66,23 62,11 55,20" fill="#fed7aa" stroke="#140c10" stroke-width="2.2"/><path d="M28 42 Q50 82 72 42 Q50 52 28 42 Z" fill="#78350f" stroke="#140c10" stroke-width="2.5"/><circle cx="43" cy="33" r="2.6" fill="#140c10"/><circle cx="57" cy="33" r="2.6" fill="#140c10"/>'+e;
  if(type==="cat_rainbow")return s+'<rect width="100" height="84" rx="8" fill="#e0f2fe"/><path d="M12 68 A38 38 0 0 1 88 68" stroke="#ef4444" stroke-width="7" fill="none"/><path d="M19 68 A31 31 0 0 1 81 68" stroke="#facc15" stroke-width="7" fill="none"/><path d="M26 68 A24 24 0 0 1 74 68" stroke="#22c55e" stroke-width="7" fill="none"/><path d="M33 68 A17 17 0 0 1 67 68" stroke="#3b82f6" stroke-width="7" fill="none"/><circle cx="50" cy="56" r="14" fill="#fff" stroke="#140c10" stroke-width="2.5"/><circle cx="45" cy="54" r="2.2" fill="#140c10"/><circle cx="55" cy="54" r="2.2" fill="#140c10"/><path d="M47 60 Q50 63 53 60" stroke="#ec4899" stroke-width="2.2" fill="none"/>'+e;
  if(type==="cat_feral")return s+'<rect width="100" height="84" rx="8" fill="#ffe4e6"/><polygon points="50,6 92,42 50,78 8,42" fill="#fde047" stroke="#140c10" stroke-width="2.8"/><circle cx="50" cy="43" r="19" fill="#f43f5e" stroke="#140c10" stroke-width="2.8"/><polygon points="34,30 39,16 46,27" fill="#f43f5e" stroke="#140c10" stroke-width="2.5"/><polygon points="66,30 61,16 54,27" fill="#f43f5e" stroke="#140c10" stroke-width="2.5"/><circle cx="43" cy="41" r="3" fill="#fff"/><circle cx="57" cy="41" r="3" fill="#fff"/><text x="50" y="55" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">WILD</text>'+e;
  return s+'<text x="50" y="52" text-anchor="middle" font-size="38">'+(EK_CARDS[type]?.ico||"🐾")+'</text>'+e;
}

function ekCardHtml(card,opts={}){
  const def=EK_CARDS[card.t]||EK_CARDS.skip;
  const cls="ek-card ek2-card "+(def.kind==="cat"?"t-cat ":"")+"t-"+card.t
    +(opts.size?" "+opts.size:"")
    +(opts.sel?" sel":"")
    +(opts.comboMatch?" combo-match":"")
    +(opts.fresh?" fresh-draw":"")
    +(opts.dim?" dim":"");
  const tag=opts.clickable?"button":"div";
  const attrs=opts.clickable?(' type="button" data-ek="'+(opts.act||"sel")+'" data-ek-id="'+bgEsc(card.id)+'"'+(opts.disabled?' disabled':'')):"";
  const badge=opts.selOrd?'<span class="ek-sel-num">'+opts.selOrd+'</span>':"";
  const comboBadge=opts.comboMatch&&!opts.sel?'<span class="ek2-combo-tag">PAIR!</span>':"";
  return '<'+tag+' class="'+cls+'"'+attrs+'>'
    +badge+comboBadge
    +'<div class="ek2-card-in">'
      +'<div class="ek2-card-hdr"><span class="ek2-card-hdr-ico">'+def.ico+'</span><span class="ek2-card-hdr-txt">'+bgEsc(def.short)+'</span></div>'
      +'<div class="ek2-card-art">'+ek2CardArtSvg(card.t)+'</div>'
      +'<div class="ek2-card-rule">'+bgEsc(def.sub)+'</div>'
    +'</div></'+tag+'>';
}

function ekRulesModalHtml(){
  if(typeof H.chifLang!=="undefined"&&H.chifLang==="fa"){
    const faItems=[
      ["💣","گربه انفجاری","اگه این کارت رو بکشی منفجر میشی و حذف میشی، مگر اینکه کارت 🔧 خنثی‌سازی داشته باشی! آخرین نفر زنده برنده‌ست!"],
      ["🔧","خنثی‌سازی (Defuse)","جانت رو نجات میده و می‌تونی بمب رو یواشکی هر جای دسته کارت که دلت می‌خواد قایم کنی!"],
      ["🚫","نه خیر! (Nope)","هر لحظه — حتی خارج از نوبت — می‌تونی هر حرکت یا ترکیبی رو باطل کنی!"],
      ["⚔️","حمله (۲ نوبت)","بدون کشیدن کارت نوبتت تموم میشه و نفر بعدی باید ۲ نوبت پشت هم بره (قابل روی هم انداختن!)."],
      ["⏭️","رد کردن نوبت","نوبتت رو بدون کشیدن کارت از دسته تموم کن."],
      ["🔮","دیدن آینده","یواشکی ۳ کارت بالای دسته رو نگاه کن تا بدونی بمب نزدیکه یا نه!"],
      ["🔀","بُر زدن و 🙏 لطف","با بُر زدن ترتیب دسته عوض میشه و با کارت لطف از حریفت یک کارت می‌گیری."],
      ["🐱","ترکیب گربه‌ها","۲ گربه شبیه هم = دزدی شانسی ۱ کارت · ۳ گربه شبیه هم = درخواست کارت مشخص از حریف!"],
      ["🔥","کارت‌های نسخه توسعه‌یافته","شامل برعکس کردن جهت، حمله هدفمند به هر بازیکن، تغییر ترتیب ۳ کارت بالا، کشیدن از ته دسته و گربه وحشی (جوکر)!"]
    ];
    return '<div class="idg-modal" data-ek="rules-close" data-i18n-skip="1"><div class="idg-modal-box">'
      +'<div class="row"><h2>💣 قوانین گربه‌های انفجاری ۲</h2><span style="flex:1"></span><button type="button" class="chip" data-ek="rules-close">بستن</button></div>'
      +'<p class="idg-small" style="margin:6px 0 10px">هرچقدر می‌خوای کارت اکشن بازی کن و آخر نوبتت یک کارت از دسته بکش. فقط حواست باشه منفجر نشی!</p>'
      +faItems.map(([i,t,d])=>'<div class="dx-rule-step"><div class="dx-rule-num" style="background:#dc2626;color:#fde047">'+i+'</div><div><b style="display:block;font-size:14px">'+t+'</b><small style="color:#d6cefa;line-height:1.45">'+d+'</small></div></div>').join("")
      +'<button type="button" class="ek-btn-fire" style="margin-top:12px" data-ek="rules-close">فهمیدم — بزن بریم!</button>'
      +'</div></div>';
  }
  const items=[
    ["💣","Exploding Kitten","Draw one and you EXPLODE unless you play a 🔧 Defuse! Last survivor wins!"],
    ["🔧","Defuse","Neutralizes an Exploding Kitten and lets you secretly hide it back ANYWHERE in the Draw Pile!"],
    ["🚫","Nope (Instant Interrupt!)","Play ANYTIME — even out of turn — during the Nope Window to cancel any Action or Cat Combo! Nope a Nope to turn it into a YUP!"],
    ["⚔️","Attack (2×)","Skip drawing & force the next player to take 2 turns. Stacks (+2 → 4 → 6)!"],
    ["⏭️","Skip","End 1 turn immediately without drawing a card."],
    ["🔮","See the Future","Privately peek at the top 3 cards of the Draw Pile."],
    ["🔀","Shuffle & 🙏 Favor","Shuffle randomizes the deck. Favor forces any opponent to hand over 1 card of their choice."],
    ["🐱","Special Cat Combos","Play 2 matching Cats to blind-steal 1 card from their hand fan · 3 matching Cats to name & steal any specific card · 5 different cards to scavenge ANY card from Discard!"],
    ["🔥","Party Chaos Expansion","Adds 🔄 Reverse, 🎯 Targeted Attack (pick victim!), 👁️ Alter the Future (reorder top 3!), 🧲 Draw from Bottom, and 🐾 Feral Cat (wild Cat!)."]
  ];
  return '<div class="idg-modal" data-ek="rules-close"><div class="idg-modal-box">'
    +'<div class="row"><h2>💣 Exploding Kittens 2 Rules</h2><span style="flex:1"></span><button type="button" class="chip" data-ek="rules-close">Close</button></div>'
    +'<p class="idg-small" style="margin:6px 0 10px">Drag cards up or tap Play for actions &amp; Cat Combos, then tap the Draw Pile to end your turn. Don’t explode!</p>'
    +items.map(([i,t,d])=>'<div class="dx-rule-step"><div class="dx-rule-num" style="background:#dc2626;color:#fde047">'+i+'</div><div><b style="display:block;font-size:14px">'+t+'</b><small style="color:#d6cefa;font-size:12px">'+d+'</small></div></div>').join("")
    +'<button type="button" class="ek-btn-fire" style="margin-top:12px" data-ek="rules-close">Got it — Let’s Play!</button>'
    +'</div></div>';
}

function ekExtraModalHtml(players,order,alive,discard){
  if(!ekModal)return "";
  if(ekModal.type==="peek"){
    const isAlter=ekModal.peekType==="alter";
    const list=(isAlter&&ekAlterDraft)?ekAlterDraft:(ekModal.cards||[]);
    const labels=["#1 VERY TOP","#2 NEXT","#3 THIRD"];
    return '<div class="idg-modal" data-ek="modal-close"><div class="idg-modal-box" style="text-align:center;max-width:520px">'
      +'<div class="row"><h2>'+(isAlter?'👁️ Alter the Future':'🔮 See the Future')+'</h2><span style="flex:1"></span>'+(isAlter?'':'<button type="button" class="chip" data-ek="modal-close">Done</button>')+'</div>'
      +'<p class="idg-small" style="margin:4px 0 6px">'+(isAlter?'Tap ◀ / ▶ to reorder the top '+list.length+' cards of the Draw Pile, then lock!':'Private vision — top '+list.length+' cards waiting on the Draw Pile.')+'</p>'
      +'<div class="ek-peek-row">'
      +list.map((c,i)=>'<div class="ek-peek-slot ek2-peek-flip'+(c.t==="ek"?' is-ek':'')+'"><span class="ek-peek-pos">'+(labels[i]||("#"+(i+1)))+'</span>'+ekCardHtml(c,{size:"sm"})
        +(isAlter?'<div class="ek-peek-move"><button type="button" data-ek="alter-mv" data-i="'+i+'" data-d="-1" '+(i===0?'disabled':'')+'>◀</button><button type="button" data-ek="alter-mv" data-i="'+i+'" data-d="1" '+(i===list.length-1?'disabled':'')+'>▶</button></div>':'')
        +'</div>').join("")
      +'</div>'
      +(isAlter?'<button type="button" class="ek-btn-fire" style="margin-top:10px" data-ek="alter-lock">✓ Lock New Secret Deck Order</button>'
        :'<button type="button" class="ek-btn-fire" style="margin-top:10px" data-ek="modal-close">✓ Got It (Hide Vision)</button>')
      +'</div></div>';
  }
  if(ekModal.type==="target"){
    const myId=ekModal.byId;
    const targets=order.filter(id=>id!==myId&&alive[id]);
    const needCards=(ekModal.cardType==="favor"||ekModal.kind==="pair"||ekModal.kind==="triple");
    return '<div class="idg-modal" data-ek="modal-close"><div class="idg-modal-box">'
      +'<div class="row"><h2>🎯 Choose Target</h2><span style="flex:1"></span><button type="button" class="chip" data-ek="modal-close">Cancel</button></div>'
      +'<p class="idg-small" style="margin:4px 0 8px">'+bgEsc(ekModal.prompt||"Pick a player:")+'</p>'
      +'<div class="ek-pick-grid">'
      +targets.map(id=>{
        const pl=players.find(p=>p.id===id)||{name:"Player",count:0};
        const disabled=needCards&&pl.count<=0;
        const av=pl.photo?'<img class="ek-opp-av" src="'+bgEsc(pl.photo)+'" alt="">':'<div class="ek-opp-av">'+(pl.ai?'🤖':bgEsc((pl.name||"P")[0].toUpperCase()))+'</div>';
        return '<button type="button" class="ek-target-btn" data-ek="pick-target" data-ek-id="'+bgEsc(id)+'" '+(disabled?'disabled':'')+'>'+av+'<div><b>'+bgEsc(pl.name)+'</b><small>🃏 '+pl.count+' card'+(pl.count===1?'':'s')+'</small></div></button>';
      }).join("")
      +'</div></div></div>';
  }
  if(ekModal.type==="pair-steal"){
    const tgtPl=players.find(p=>p.id===ekModal.targetId)||{name:"Opponent",count:1};
    const cnt=Math.max(1,Math.min(10,+tgtPl.count||1));
    return '<div class="idg-modal" data-ek="modal-close"><div class="idg-modal-box" style="text-align:center">'
      +'<div class="row"><h2>🐾 Pick a Card to Steal!</h2><span style="flex:1"></span><button type="button" class="chip" data-ek="modal-close">Cancel</button></div>'
      +'<p class="idg-small" style="margin:4px 0 6px">Tap any face-down card from <b>'+bgEsc(tgtPl.name)+'</b>’s hand to snatch it!</p>'
      +'<div class="ek2-steal-fan">'
      +Array.from({length:cnt},(_,i)=>'<button type="button" class="ek2-steal-card" data-ek="pick-steal-slot" data-i="'+i+'"><span>💣</span><small>#'+(i+1)+'</small></button>').join('')
      +'</div></div></div>';
  }
  if(ekModal.type==="triple-name"){
    const tgtName=players.find(p=>p.id===ekModal.targetId)?.name||"Target";
    return '<div class="idg-modal" data-ek="modal-close"><div class="idg-modal-box">'
      +'<div class="row"><h2>🐱 Name a Card to Steal</h2><span style="flex:1"></span><button type="button" class="chip" data-ek="modal-close">Cancel</button></div>'
      +'<p class="idg-small" style="margin:4px 0 8px">If <b>'+bgEsc(tgtName)+'</b> holds this card, they MUST hand it over!</p>'
      +'<div class="ek-name-grid">'
      +EK_NAMEABLE_TYPES.map(t=>{
        const d=EK_CARDS[t];
        return '<button type="button" class="ek-name-btn" data-ek="pick-want" data-v="'+t+'"><span>'+d.ico+'</span><span>'+bgEsc(d.name)+'</span></button>';
      }).join("")
      +'</div></div></div>';
  }
  if(ekModal.type==="scavenge"){
    const avail=(discard||[]).filter(c=>c.t!=="ek");
    return '<div class="idg-modal" data-ek="modal-close"><div class="idg-modal-box">'
      +'<div class="row"><h2>♻️ 5-Card Scavenge</h2><span style="flex:1"></span><button type="button" class="chip" data-ek="modal-close">Cancel</button></div>'
      +'<p class="idg-small" style="margin:4px 0 8px">Pick ANY 1 card from the Discard Pile to take into your hand!</p>'
      +(avail.length
        ?'<div class="ek-name-grid">'+avail.slice().reverse().map(c=>{
            const d=EK_CARDS[c.t]||EK_CARDS.skip;
            return '<button type="button" class="ek-name-btn" data-ek="pick-scav" data-ek-id="'+bgEsc(c.id)+'" data-v="'+c.t+'"><span>'+d.ico+'</span><span>'+bgEsc(d.name)+'</span></button>';
          }).join("")+'</div>'
        :'<p class="idg-small">Discard pile has no playable cards yet!</p>')
      +'</div></div>';
  }
  return "";
}

function ekMount(body,extraModal=""){
  const inGame=(ekScreen==="off-game"||ekScreen==="on-game");
  const isTvNow=Boolean(ekRoom&&(ekScreen==="on-game"||ekScreen==="on-lobby")&&ekIsTvScreen());
  const isCtrlNow=Boolean(ekRoom&&ekScreen==="on-game"&&ekIsTvOnlyCtrl());
  document.body.classList.toggle("tv-screen-on",isTvNow);
  document.body.classList.toggle("tv-ctrl-on",isCtrlNow);
  document.body.classList.remove("uno-wide","tv-ctrl-land","ek2-land","ek2-wide");
  document.documentElement.classList.remove("tv-ctrl-land-html","ek2-land-html");
  if(inGame){
    H.chifGmCtx={kind:"ek",title:"💣 Exploding Kittens",isOnline:Boolean(ekRoom),isHost:ekHost,isTv:isTvNow,isCtrl:isCtrlNow,hasScores:false,hasRules:true,meta:ekMeta};
    chifApplyGameModeClasses(true,isTvNow);
  }else{
    chifApplyGameModeClasses(false,false);
  }
  renderToApp("ek:"+ekScreen,
    '<div class="row b-page-head"><button type="button" class="ib" data-ek="back" aria-label="Back">‹</button><h2 style="white-space:nowrap">💣 Exploding Kittens 2</h2><span style="flex:1"></span>'
    +'<button type="button" class="chip" data-ek="rules-open" style="padding:7px 10px;font-size:12.5px;white-space:nowrap;flex:none">? Rules</button>'
    +'<button type="button" class="chip" data-ek="home" style="white-space:nowrap;flex:none">Home</button></div>'
    +'<div class="b-flow">'
    +(ekErr?'<div class="idg-error">'+bgEsc(ekErr)+'</div>':'')
    +body
    +'</div>'
    +(inGame?chifGmFabHtml(H.chifGmCtx)+chifGmRenderMenuModal():'')
    +(ekRulesOpen?ekRulesModalHtml():"")
    +extraModal
    +'<p class="idg-small" style="text-align:center;margin-top:14px">Card Table · Exploding Kittens 2 · '+BUILD+'</p>'
  );
  if(inGame)requestAnimationFrame(()=>{cgSyncRemoteDragDom();cgFlushFlights()});
}

function ekBuildTableHtml(cfg){
  const {players,order,alive,turnIdx,dir,turnsLeft,deckCount,kittensLeft,discard,phase,pending,kitten,favor,activity,winnerId,log,logCls,myId,myHand,isOnline,isHost,isPass,passShield,evSeq}=cfg;
  const pct=deckCount?Math.min(100,Math.round((kittensLeft/deckCount)*100)):0;
  const oddsCls=pct>=75?"crit":(pct>=45?"danger":(pct>=20?"warm":"safe"));
  const curId=order[turnIdx];
  const isMyTurn=phase==="playing"&&!pending&&curId===myId&&alive[myId];
  const meAlive=Boolean(alive[myId]);
  const myDefuses=myHand.filter(c=>c.t==="defuse").length;
  const myNopes=myHand.filter(c=>c.t==="nope").length;
  const nameOf=id=>players.find(p=>p.id===id)?.name||"Player";
  const photoOf=id=>players.find(p=>p.id===id)?.photo||"";
  const isShuffling=Date.now()<ek2ShuffleAnimUntil;

  if(isPass&&passShield&&phase!=="finished"){
    const whoId=phase==="favor"&&favor?favor.fromId:(phase==="kitten"&&kitten?kitten.victimId:curId);
    const who=players.find(p=>p.id===whoId)||{name:"Player"};
    const why=phase==="favor"?"Pick 1 card for a 🙏 Favor":(phase==="kitten"?"💣 Exploding Kitten!":"Your Turn!");
    return '<div class="ek3-arena odds-'+oddsCls+'"><div class="uno-pass-shield" style="border-color:#fde047;margin:auto;z-index:5">'
      +'<div class="uno-pass-av" style="background:linear-gradient(145deg,#fde047,#f97316)">'+bgEsc(who.name[0].toUpperCase())+'</div>'
      +'<small style="letter-spacing:1.8px;color:#fde047;font-weight:950">PASS DEVICE</small>'
      +'<h2 style="margin:0;font-size:28px">'+bgEsc(who.name)+'</h2>'
      +'<p class="idg-small" style="margin:0;color:#fef3c7">'+why+'</p>'
      +'<button type="button" class="ek-btn-fire" style="margin-top:8px" data-ek="reveal-pass">👀 Show My Hand</button>'
      +'</div></div>';
  }

  if(phase==="finished"){
    const winPl=players.find(p=>p.id===winnerId)||{name:"Winner"};
    const av=winPl.photo?'<img class="idg-avatar" style="width:82px;height:82px;border-radius:20px;border:3px solid #fde047" src="'+bgEsc(winPl.photo)+'" alt="">':'<div class="uno-pass-av" style="background:linear-gradient(145deg,#fde047,#f97316)">🏆</div>';
    return '<div class="ek3-arena odds-crit"><div class="ek-bomb-stage" style="margin:auto;z-index:5;background:radial-gradient(circle at 50% 0%,#78350f 0%,#2b090e 70%)">'
      +av
      +'<span class="ek-nope-status">🏆 SOLE SURVIVOR</span>'
      +'<h3 style="font-size:28px">'+bgEsc(winPl.name)+' WINS!</h3>'
      +((!isOnline||isHost)?'<button type="button" class="ek-btn-fire" data-ek="'+(isOnline?'on-start':'off-start')+'">↻ Play Again</button>':'<p class="idg-small">Waiting for host…</p>')
      +(isOnline&&isHost?'<button type="button" class="ek-btn-dark" data-ek="on-tolobby">Return to Lobby</button>':'')
      +'</div></div>';
  }

  const gaugeHtml='<div class="ek3-gauge" title="Explosion Odds & Cards Left">'
    +'<div class="ek3-gauge-pct">'+pct+'%</div>'
    +'<div class="ek3-gauge-bar"><div class="ek3-gauge-fill" style="width:'+Math.max(6,pct)+'%"></div></div>'
    +'<div class="ek3-gauge-left">'+deckCount+' <span class="ek3-gauge-mini"></span></div>'
  +'</div>';

  const freshAct=(activity&&activity.kind&&(Date.now()-(+activity.ts||0)<45000))?activity:null;
  const liveAct=(phase==="kitten"&&kitten&&kitten.defused)
    ?{kind:"burying",byId:kitten.victimId,targetId:""}
    :(phase==="favor"&&favor?{kind:"favor-pick",byId:favor.fromId,targetId:favor.toId}:freshAct);
  const actMetaMap={
    "peek-see":{ico:"🔮",seat:"Peeking top 3…",bar:nm=>nm+" is secretly peeking at the top 3 cards…",tone:"ice"},
    "peek-alter":{ico:"👁️",seat:"Reordering top 3…",bar:nm=>nm+" is secretly rearranging the top 3 cards…",tone:"ice"},
    "picking-target":{ico:"🎯",seat:"Picking target…",bar:nm=>nm+" is choosing a player to target…",tone:"gold"},
    "stealing-card":{ico:"🐾",seat:"Taking a card…",bar:(nm,tn)=>nm+" is picking a secret card from "+(tn||"a player")+"…",tone:"wild"},
    "naming-card":{ico:"🐱",seat:"Naming a card…",bar:(nm,tn)=>nm+" is naming a card to demand from "+(tn||"a player")+"…",tone:"wild"},
    "scavenging":{ico:"♻️",seat:"Searching discard…",bar:nm=>nm+" is searching through the Discard Pile…",tone:"gold"},
    "favor-pick":{ico:"🙏",seat:"Picking a card…",bar:(nm,tn)=>nm+" is picking a card to hand over to "+(tn||"a player")+"…",tone:"good"},
    "burying":{ico:"🔧",seat:"Hiding bomb…",bar:nm=>nm+" is secretly hiding the Exploding Kitten back in the deck…",tone:"danger"}
  };
  const actInfo=liveAct?actMetaMap[liveAct.kind]:null;
  const showDeckPeekAnim=Boolean(liveAct&&(liveAct.kind==="peek-see"||liveAct.kind==="peek-alter")&&(ekIsTvScreen()||liveAct.byId!==myId));
  const showDeckBuryAnim=Boolean(liveAct&&liveAct.kind==="burying"&&(ekIsTvScreen()||liveAct.byId!==myId));
  const showDiscScavAnim=Boolean(liveAct&&liveAct.kind==="scavenging"&&(ekIsTvScreen()||liveAct.byId!==myId));
  const deckActFxHtml=showDeckPeekAnim
    ?('<div class="ek3-secret-fx '+(liveAct.kind==="peek-alter"?'alter':'peek')+'" aria-hidden="true"><i></i><i></i><i></i><span>'+(liveAct.kind==="peek-alter"?'👁️':'🔮')+'</span></div>')
    :(showDeckBuryAnim?'<div class="ek3-secret-fx bury" aria-hidden="true"><span class="ek3-bury-bob">💣</span></div>':'');
  const discActFxHtml=showDiscScavAnim
    ?'<div class="ek3-secret-fx scav" aria-hidden="true"><i></i><i></i><i></i><span>♻️</span></div>'
    :'';
  const liveTickerTxt=(actInfo&&liveAct)
    ?(actInfo.ico+" "+actInfo.bar(nameOf(liveAct.byId),liveAct.targetId?nameOf(liveAct.targetId):""))
    :(log||("🐾 "+nameOf(curId)+"’s turn"));
  const liveTickerHtml='<div class="ek3-live-ticker '+(actInfo?('is-act tone-'+actInfo.tone):(logCls||''))+'">'+bgEsc(liveTickerTxt)+'</div>';

  const topDisc=discard.length?discard[discard.length-1]:null;
  const prevDisc=discard.length>1?discard[discard.length-2]:null;
  const deckBtnHtml='<button type="button" class="ek3-deck-btn'+(isMyTurn?' can-draw':'')+(isShuffling?' shuffling':'')+(showDeckPeekAnim||showDeckBuryAnim?' has-secret':'')+'" data-ek="draw" '+(isMyTurn?'':'disabled')+'>'
    +(deckCount>4?'<span class="ek3-deck-layer l1"></span>':'')
    +(deckCount>1?'<span class="ek3-deck-layer l2"></span>':'')
    +'<div class="ek3-deck-face"><div class="ek3-deck-title">EXPLODING<br>KITTENS 2</div></div>'
    +deckActFxHtml
    +(isMyTurn?'<span class="ek3-draw-tag">TAP TO DRAW'+(turnsLeft>1?' (×'+turnsLeft+')':'')+'</span>':'')
  +'</button>';

  const discardHtml='<div class="ek3-discard-wrap ek2-discard-zone'+(showDiscScavAnim?' has-secret':'')+'" data-cg-drop="1">'
    +(prevDisc?'<div class="ek2-discard-ghost" style="--rot:-12deg;--tx:-8px;--ty:4px;opacity:.55">'+ekCardHtml(prevDisc,{size:"lg"})+'</div>':'')
    +(topDisc?'<div class="ek2-discard-top" style="width:100%;height:100%" data-anim-key="ekd:'+evSeq+':'+bgEsc(topDisc.id)+'">'+ekCardHtml(topDisc,{size:"lg"})+'</div>':'<div class="ek3-discard-empty"><span style="font-size:28px">🐾</span><span>Play Here</span></div>')
    +discActFxHtml
  +'</div>';

  const centerPilesHtml=gaugeHtml+deckBtnHtml+discardHtml;

  let stageOverlayHtml="";
  const canNopeLive=Boolean(pending&&meAlive&&myNopes>0&&pending.lastNopeBy!==myId&&(pending.nopeCount>0||pending.byId!==myId));
  if(pending){
    const noped=(pending.nopeCount||0)%2===1;
    const canPassNope=(!isOnline)||(isHost||ekIsTvScreen()||pending.byId===myId);
    const showCards=(pending.cards||[]).slice(0,3).map(c=>ekCardHtml(c,{size:"lg"})).join("");
    const whoPh=photoOf(pending.byId),whoNm=nameOf(pending.byId);
    stageOverlayHtml='<div class="ek3-showcase-layer" style="pointer-events:auto">'
      +'<div class="ek3-showcase-stage hold">'
        +'<div class="ek3-show-who">'+(whoPh?'<img src="'+bgEsc(whoPh)+'" alt="">':'<span class="ek3-show-who-av">'+bgEsc(whoNm[0].toUpperCase())+'</span>')+'<span>'+bgEsc(whoNm)+'</span></div>'
        +'<div class="ek3-show-cards">'+showCards+'</div>'
        +'<div class="ek3-show-stamp '+(noped?'nope':'')+'">'+bgEsc(ekVisualStampFor(pending,nameOf))+'</div>'
        +'<div style="width:min(320px,80vw);display:flex;flex-direction:column;gap:7px;align-items:center">'
          +'<div class="ek-nope-track" style="width:100%"><div id="ek-nope-bar" class="ek-nope-fill" style="width:100%"></div></div>'
          +'<div style="display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap">'
            +'<span id="ek-nope-sec" style="font-size:13px;font-weight:1000;color:#fde047;font-variant-numeric:tabular-nums">…</span>'
            +(canNopeLive?'<button type="button" class="ek-nope-btn" style="padding:10px 22px;font-size:16px" data-ek="fire-nope">🚫 SLAP NOPE!</button>':'')
            +(canPassNope?'<button type="button" class="ek-nope-pass" style="padding:8px 16px" data-ek="resolve-now">✓ Continue</button>':'')
          +'</div>'
        +'</div>'
      +'</div></div>';
  }else if(phase==="kitten"&&kitten){
    const isVictim=kitten.victimId===myId;
    if(isVictim&&!kitten.defused){
      stageOverlayHtml='<div class="ek3-showcase-layer" style="pointer-events:auto">'
        +'<div class="ek3-showcase-stage hold">'
          +'<div class="ek3-show-cards">'+ekCardHtml(kitten.card||{id:"k",t:"ek"},{size:"lg"})+'</div>'
          +'<div class="ek3-show-stamp danger">💣 EXPLODING KITTEN!</div>'
          +(myDefuses>0
            ?'<button type="button" class="ek-btn-defuse" style="max-width:280px" data-ek="defuse">🔧 DEFUSE! ('+myDefuses+')</button>'
            :'<button type="button" class="ek-nope-btn" style="max-width:260px" data-ek="explode">💥 KABOOM!</button>')
        +'</div></div>';
    }else if(isVictim&&kitten.defused){
      if(ekBuryInitSeq!==evSeq){ekBuryInitSeq=evSeq;ekBuryIdx=0}
      const maxPos=Math.max(0,deckCount);
      const curPos=Math.max(0,Math.min(maxPos,ekBuryIdx));
      stageOverlayHtml='<div class="ek3-bury-stage">'
        +gaugeHtml
        +deckBtnHtml
        +'<div class="ek3-bury-rail">'
          +'<div class="ek3-bury-pos">'+(curPos+1)+'/'+(maxPos+1)+'</div>'
          +'<div class="ek3-bury-slider-col">'
            +'<button type="button" class="ek3-bury-step" data-ek="bury-set" data-v="'+Math.max(0,curPos-1)+'" title="Closer to Top">▲</button>'
            +'<input type="range" class="ek3-bury-range" min="0" max="'+maxPos+'" value="'+curPos+'" oninput="ekBuryIdx=+this.value;ekRender()">'
            +'<button type="button" class="ek3-bury-step" data-ek="bury-set" data-v="'+Math.min(maxPos,curPos+1)+'" title="Closer to Bottom">▼</button>'
          +'</div>'
        +'</div>'
        +'<div style="display:flex;flex-direction:column;align-items:center;gap:8px">'
          +'<div style="display:flex;align-items:center;gap:12px">'
            +'<div style="width:clamp(108px,18vmin,165px);height:clamp(150px,25vmin,228px)">'+ekCardHtml(kitten.card||{id:"k",t:"ek"},{size:"lg"})+'</div>'
            +'<button type="button" class="ek3-bury-confirm" data-ek="bury-commit" title="Hide Kitten Here">✓</button>'
          +'</div>'
          +'<div class="ek3-bury-banner">PLACE THE EXPLODING KITTEN BACK IN THE DECK</div>'
        +'</div>'
      +'</div>';
    }else{
      stageOverlayHtml='<div class="ek3-showcase-layer">'
        +'<div class="ek3-showcase-stage hold">'
          +'<div class="ek3-show-cards">'+ekCardHtml(kitten.card||{id:"k",t:"ek"},{size:"lg"})+'</div>'
          +'<div class="ek3-show-stamp '+(kitten.defused?'good':'danger')+'">'+bgEsc(nameOf(kitten.victimId))+(kitten.defused?' 🔧 DEFUSED — HIDING IT…':' 💣 DREW A KITTEN!')+'</div>'
        +'</div></div>';
    }
  }else if(phase==="favor"&&favor){
    const isGiver=favor.fromId===myId;
    stageOverlayHtml='<div class="ek-nope-bar" style="border-color:#14b8a6;max-width:420px;z-index:8">'
      +'<div class="ek-nope-top"><span class="ek-nope-status" style="background:#14b8a6;color:#042f2e">🙏 FAVOR</span></div>'
      +'<div class="ek-nope-desc">'+(isGiver?('Tap 1 card below → '+bgEsc(nameOf(favor.toId))):('Waiting on '+bgEsc(nameOf(favor.fromId))+'…'))+'</div>'
    +'</div>';
  }

  const seatCardHtml=(p,i)=>{
    const isTurn=phase==="playing"&&curId===p.id;
    const isDead=!alive[p.id];
    const col=UNO_AV_COLORS[i%UNO_AV_COLORS.length];
    const avInner=isDead?'<span class="ek3-dead-face">✕ ✕</span>':(p.photo?'<img src="'+bgEsc(p.photo)+'" alt="">':(p.ai?'🤖':bgEsc((p.name||"P")[0].toUpperCase())));
    const isActor=Boolean(liveAct&&liveAct.byId===p.id);
    const isTarget=Boolean(liveAct&&liveAct.targetId===p.id);
    const seatBubble=isActor&&actInfo
      ?('<div class="ek3-act-bubble tone-'+actInfo.tone+'">'+actInfo.ico+' '+bgEsc(actInfo.seat)+'</div>')
      :(isTarget&&liveAct.kind==="stealing-card"
        ?'<div class="ek3-act-bubble tone-wild">🎯 Card being picked…</div>'
        :(isTarget&&liveAct.kind==="favor-pick"?'<div class="ek3-act-bubble tone-good">🙏 Waiting…</div>':''));
    const fanCnt=Math.min(5,Math.max(0,+p.count||0));
    const fanHtml=isDead?'':'<div class="ek3-red-fan'+(isTarget&&liveAct.kind==="stealing-card"?' rustle':'')+'">'+Array.from({length:fanCnt},()=>'<i></i>').join('')+'</div>';
    return '<div class="ek3-seat'+(isTurn?' turn':'')+(isDead?' dead':'')+(isActor?' acting':'')+(isTarget?' targeted':'')+'" data-cg-seat="'+bgEsc(p.id)+'">'
      +seatBubble
      +'<div class="ek3-seat-name">'+bgEsc(p.name)+'</div>'
      +'<div class="ek3-seat-wrap">'
        +'<div class="ek3-seat-halo"></div>'
        +'<div class="ek3-seat-av" style="background:'+col+'">'+avInner+'</div>'
        +fanHtml
        +'<span class="ek3-cnt-dot">'+(isDead?0:(+p.count||0))+'</span>'
        +(isTurn&&turnsLeft>1?'<span class="ek3-atk-pip">×'+turnsLeft+'</span>':'')
      +'</div>'
    +'</div>';
  };

  if(isOnline&&ekIsTvScreen()){
    const half=Math.ceil(players.length/2);
    const topPls=players.slice(0,half);
    const botPls=players.slice(half);
    return '<div class="ek3-arena tv-table-arena odds-'+oddsCls+(logCls==="boom"?' boom-shake':'')+'">'
      +'<div class="ek3-opps-arc">'+topPls.map((p,i)=>seatCardHtml(p,i)).join("")+'</div>'
      +liveTickerHtml
      +'<div class="ek3-center">'+(phase==="kitten"&&kitten&&!kitten.defused?"":centerPilesHtml)+'</div>'
      +(botPls.length?'<div class="ek3-opps-arc" style="padding-bottom:8px">'+botPls.map((p,i)=>seatCardHtml(p,half+i)).join("")+'</div>':'')
      +stageOverlayHtml
    +'</div>';
  }

  const isFavorGiver=phase==="favor"&&favor&&favor.fromId===myId;
  const analysis=isMyTurn?ekAnalyzeSelection(myHand,ekSelIds):null;
  const firstSelCard=ekSelIds.length===1?myHand.find(c=>c.id===ekSelIds[0]):null;
  const selIsCat=Boolean(firstSelCard&&EK_CARDS[firstSelCard.t]?.kind==="cat");
  const matchingCatIds=(isMyTurn&&selIsCat)?myHand.filter(c=>c.id!==firstSelCard.id&&EK_CARDS[c.t]?.kind==="cat"&&(c.t===firstSelCard.t||c.t==="cat_feral"||firstSelCard.t==="cat_feral")).map(c=>c.id):[];

  const handCardsHtml=myHand.length
    ?myHand.map(c=>{
      const si=ekSelIds.indexOf(c.id);
      const clickable=isFavorGiver||(isMyTurn&&c.t!=="nope"&&c.t!=="defuse");
      return ekCardHtml(c,{
        size:"hand",sel:si>=0,selOrd:si>=0?(ekSelIds.length>1?(si+1):"✓"):0,
        comboMatch:matchingCatIds.includes(c.id),fresh:Boolean(ek2LastDrawnId&&c.id===ek2LastDrawnId),
        dim:!clickable&&!isFavorGiver,clickable,act:isFavorGiver?"favor-pick":"sel"
      });
    }).join("")
    :'<p class="idg-small" style="margin:auto;color:#fef3c7">'+(meAlive?'0 cards':'💀 Exploded — spectating!')+'</p>';

  let floatActs="";
  if(canNopeLive&&!pending)floatActs+='<button type="button" class="ek2-play-btn nope-float" data-ek="fire-nope">🚫 NOPE!</button>';
  if(isMyTurn){
    if(selIsCat&&matchingCatIds.length)floatActs+='<button type="button" class="ek2-play-btn pair-auto" data-ek="auto-pair">✨ Pair</button>';
    if(analysis)floatActs+='<button type="button" class="ek2-play-btn" data-ek="play-sel">▶ '+bgEsc(analysis.label)+'</button>';
    if(ekSelIds.length)floatActs+='<button type="button" class="ek2-hud-btn" data-ek="clear-sel">✕</button>';
  }else if(isPass&&pending){
    const nopers=players.filter(p=>p.id!==pending.byId&&alive[p.id]&&(ekOff?.hands[p.id]||[]).some(c=>c.t==="nope")&&p.id!==pending.lastNopeBy);
    floatActs+=nopers.map(p=>'<button type="button" class="ek2-play-btn nope-float" data-ek="pass-nope" data-ek-id="'+bgEsc(p.id)+'">🚫 '+bgEsc(p.name)+'</button>').join('');
  }

  if(isOnline&&ekIsTvOnlyCtrl()){
    const needPhoneOverlay=Boolean(pending||(phase==="kitten"&&kitten&&kitten.victimId===myId)||(phase==="favor"&&favor&&favor.fromId===myId));
    return '<div class="tv-ctrl-stage mode-ek">'
      +'<div class="tv-ctrl-head">'
        +'<span class="ek2-turn-pill'+(curId===myId&&phase==="playing"?' mine':'')+'">'+(curId===myId&&phase==="playing"?'★ YOUR TURN':('🐾 '+bgEsc(nameOf(curId))))+(turnsLeft>1?' ×'+turnsLeft:'')+'</span>'
        +'<div style="display:flex;align-items:center;gap:6px"><span class="ek2-odds-chip '+oddsCls+'">💣 '+pct+'% · '+deckCount+'</span>'+(isMyTurn?'<button type="button" class="gm-pill-btn sm gold" data-ek="draw">💣 Draw</button>':'')+'</div>'
      +'</div>'
      +(needPhoneOverlay?'<div class="ek3-center" style="min-height:0">'+stageOverlayHtml+'</div>':('<div class="tv-launch-zone'+(isMyTurn?' my-turn':'')+'" data-cg-drop="1" style="min-height:54px">'
        +'<div class="tv-launch-arrow">'+(isMyTurn?'⬆️':'📺')+'</div>'
        +'<div class="tv-launch-title">'+(isMyTurn?'Swipe Card Up to Throw to TV!':('📺 Eyes on TV · '+bgEsc(nameOf(curId))))+'</div>'
      +'</div>'))
      +'<div class="ek3-hand-wrap">'
        +(floatActs?'<div class="ek3-float-acts">'+floatActs+'</div>':'')
        +'<div class="ek3-hand-rail">'+handCardsHtml+'</div>'
      +'</div>'
    +'</div>';
  }

  const mePl=players.find(p=>p.id===myId)||{name:"You",photo:""};
  const opps=players.filter(p=>p.id!==myId);
  const meAvInner=!meAlive?'<span class="ek3-dead-face">✕ ✕</span>':(mePl.photo?'<img src="'+bgEsc(mePl.photo)+'" alt="">':bgEsc((mePl.name||"Y")[0].toUpperCase()));
  const isBurying=(phase==="kitten"&&kitten&&kitten.victimId===myId&&kitten.defused);

  return '<div class="ek3-arena odds-'+oddsCls+(logCls==="boom"?' boom-shake':'')+'">'
    +'<div class="ek3-opps-arc">'+opps.map((p,i)=>seatCardHtml(p,i)).join("")+'</div>'
    +liveTickerHtml
    +'<div class="ek3-center">'+(isBurying?stageOverlayHtml:centerPilesHtml)+'</div>'
    +'<div class="ek3-bottom">'
      +'<div class="ek3-me-badge">'
        +'<div class="ek3-me-av'+(isMyTurn?' my-turn':'')+'">'+meAvInner+'</div>'
        +'<div class="ek3-me-plate">'+bgEsc(mePl.name)+'</div>'
        +'<div class="ek3-me-shields">'+(myDefuses?'🔧'+myDefuses:'')+(myNopes?' 🚫'+myNopes:'')+'</div>'
      +'</div>'
      +'<div class="ek3-hand-wrap">'
        +(floatActs?'<div class="ek3-float-acts">'+floatActs+'</div>':'')
        +'<div class="ek3-hand-rail">'+handCardsHtml+'</div>'
      +'</div>'
    +'</div>'
    +(!isBurying?stageOverlayHtml:'')
  +'</div>';
}

function ekRender(){
  if(!ekScreen)return;
  if(ekScreen==="start"){
    const art=window.CHIF_ART&&window.CHIF_ART.isReady("explodingkittens")
      ?('<div class="ek-hero-thumb">'+window.CHIF_ART.imgHtml("explodingkittens","","Exploding Kittens")+'</div>')
      :'<div class="ek-hero-thumb" style="display:grid;place-items:center;font-size:38px">💣</div>';
    ekMount(
      '<div class="ek-hero">'+art+'<div class="ek-hero-copy"><small>CARD GAME · 2–8 PLAYERS</small><b>Exploding Kittens 2</b><p>Full horizontal tabletop edition! Illustrated comic cards, riffle-shuffles, live Nope chains, visual Defuse burying &amp; Cat Combos. Play Actions &amp; Cat Combos, interrupt rivals with live Nope chains, Defuse bombs &amp; be the last cat standing.</p></div></div>'
      +'<button type="button" class="ek-mode-btn m-ai" data-ek="go-ai"><div class="cg-m-ico">🤖</div><div><b>Solo vs Smart AI Bots</b><small>2–5 players · Instant match against tactical bots that peek the future, Nope threats &amp; set traps!</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'<button type="button" class="ek-mode-btn m-pass" data-ek="go-pass"><div class="cg-m-ico">📱</div><div><b>Offline Pass &amp; Play</b><small>2–5 players on 1 phone · Privacy handoff shields, secret Kitten burying &amp; Nope interrupts.</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'<button type="button" class="ek-mode-btn m-on" data-ek="go-on"><div class="cg-m-ico">🌐</div><div><b>Online Multiplayer (Own Phones)</b><small>2–8 players · Private hands, live 5-second Nope Window, secret See/Alter the Future &amp; Quick Join!</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
    );
    return;
  }

  if(ekScreen==="off-setup"){
    const isAi=ekOffMode==="ai";
    ekMount(
      '<div class="sec"><h3>Deck Style</h3><div class="chips">'
      +'<button type="button" class="chip '+(ekOffExp==="classic"?'on':'')+'" data-ek="off-exp" data-v="classic">💣 Classic Original</button>'
      +'<button type="button" class="chip '+(ekOffExp==="party"?'on':'')+'" data-ek="off-exp" data-v="party">🔥 Party Chaos Expansion (+Reverse, Target 2×, Alter, Bottom, Feral)</button>'
      +'</div></div>'
      +(isAi
        ?('<div class="sec"><h3>Number of AI Bots</h3><div class="chips">'
          +[1,2,3,4].map(n=>'<button type="button" class="chip '+(ekOffAiCount===n?'on':'')+'" data-ek="ai-cnt" data-v="'+n+'">'+n+' Bot'+(n>1?'s':'')+' ('+(n+1)+'P)</button>').join("")
          +'</div></div>')
        :('<div class="sec"><h3><span>Players ('+ekOffNames.length+'/5)</span></h3>'
          +ekOffNames.map((n,i)=>'<div class="row"><input data-ek-pl="'+i+'" value="'+bgEsc(n)+'" placeholder="Player '+(i+1)+'" maxlength="16"><button type="button" class="ib" data-ek="del-pl" data-i="'+i+'" '+(ekOffNames.length<=2?'disabled':'')+'>✕</button></div>').join("")
          +(ekOffNames.length<5?'<button type="button" class="btn ghost" style="margin:6px 0 0;padding:10px" data-ek="add-pl">+ Add Player</button>':'')
          +'</div>'))
      +'<button type="button" class="ek-btn-fire" data-ek="off-start">💣 Shuffle Deck &amp; Deal!</button>'
    );
    return;
  }

  if(ekScreen==="off-game"&&ekOff){
    const G=ekOff;
    const myId=ekOffViewerId();
    const players=G.order.map(id=>{
      const p=ekOffPlayer(id)||{id,name:"Player"};
      return {...p,count:(G.hands[id]||[]).length};
    });
    const odds=ekExplosionOdds(G.deck);
    const body=ekBuildTableHtml({
      players,order:G.order,alive:G.alive,turnIdx:G.turnIdx,dir:G.dir,turnsLeft:G.turnsLeft,
      deckCount:G.deck.length,kittensLeft:odds.kittens,discard:G.discard,
      phase:G.phase,pending:G.pending,kitten:G.kitten,favor:G.favor,activity:G.activity||null,winnerId:G.winnerId,
      log:G.log,logCls:G.logCls,myId,myHand:G.hands[myId]||[],
      isOnline:false,isHost:true,isPass:G.mode==="pass",passShield:ekPassShield,evSeq:G.evSeq
    });
    ekMount(body,ekExtraModalHtml(players,G.order,G.alive,G.discard));
    ekSyncNopeTicker();
    return;
  }

  if(ekScreen==="on-start"){
    ekMount(
      '<div class="idg-intro"><b>🌐 Exploding Kittens Online</b><p>Host a 2–8 player room where every player gets secret hands, private See/Alter the Future peeks, and a real-time 5-second Nope interrupt window!</p></div>'
      +'<button type="button" class="ek-btn-fire" data-ek="hostform">💣 Host Exploding Kittens Room</button>'
      +'<button type="button" class="btn ghost" data-ek="joinform">Join Room with Code</button>'
    );
    return;
  }

  if(ekScreen==="on-create"||ekScreen==="on-join"){
    const isCreate=ekScreen==="on-create";
    ekMount(
      '<div class="idg-entry-hero"><span>'+(isCreate?'HOST EXPLODING KITTENS':'JOIN EXPLODING KITTENS')+'</span><b>'+(isCreate?'Open a kitten-proof room':'Enter the room code')+'</b><p>'+(isCreate?'Create a 2–8 player room and share the 7-character code.':'Enter the 7-character room code shown on the host’s screen.')+'</p></div>'
      +profileFieldHtml()
      +(isCreate?'':'<div class="sec idg-code-entry"><h3>Room code</h3><input id="ek-code" maxlength="7" autocomplete="off" autocapitalize="characters" value="'+bgEsc(ekJoinCode)+'" placeholder="7-character code"></div>')
      +'<button type="button" class="ek-btn-fire" data-ek="'+(isCreate?'make':'join')+'" '+(ekBusy?'disabled':'')+'>'+(ekBusy?(isCreate?'Creating room…':'Joining room…'):(isCreate?'Create Room':'Join Room'))+'</button>'
    );
    return;
  }

  if(ekScreen==="on-lobby"&&ekRoom){
    const ids=ekOnIds();
    const exp=ekMeta.expansion==="party"?"party":"classic";
    const maxP=(exp==="party"||ekTvUid())?16:5;
    const tvUid=ekTvUid(),tvOn=Boolean(tvUid&&ekOnPlayers[tvUid]),isMeTv=tvOn&&tvUid===H.uid;
    const sideMap=tvResolveSides(ids,ekMeta);
    const tvCard=tvLobbyControlsHtml({prefix:"ek",isHost:ekHost,allIds:ekAllIds(),activeOrder:ids,meta:ekMeta,playersMap:ekOnPlayers,nameFn:ekOnName});
    const tvRow=tvOn?'<div class="idg-player" style="border:1.5px solid #fde047;background:rgba(250,204,21,.08)"><span class="rof-seat-num" style="background:#fde047;color:#1f1300">📺</span><b style="flex:1">'+bgEsc(ekOnName(tvUid))+(tvUid===H.uid?' (This Screen)':'')+' <span class="tv-badge gold">TV SCREEN</span></b>'+(ekHost?'<button type="button" class="tv-assign-btn is-tv" data-ek="tv-set" data-v="">✕ Unassign</button>':'')+'</div>':'';
    const plHtml=tvRow+ids.map((id,idx)=>{
      const pl=ekOnPlayers[id]||{};
      const av=pl.photo?'<img class="idg-avatar" style="width:40px;height:40px;border-radius:10px" src="'+bgEsc(pl.photo)+'" alt="">':'<div class="idg-avatar" style="width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:#dc2626;color:#fde047;font-weight:950">'+bgEsc((pl.name||"P")[0].toUpperCase())+'</div>';
      const curSide=sideMap[id]||"bottom";
      const sideBtns=tvOn&&ekHost?('<div class="tv-side-pills">'+["top","left","bottom","right"].map(sk=>'<button type="button" class="tv-side-btn'+(curSide===sk?' on':'')+'" data-ek="tv-side" data-ek-id="'+bgEsc(id)+'" data-v="'+sk+'">'+TV_SIDE_META[sk].ico+'</button>').join('')+'</div>'):(tvOn?'<span class="uno-seat-loc">'+TV_SIDE_META[curSide].ico+' '+TV_SIDE_META[curSide].lbl+'</span>':'');
      const mvHtml=ekHost&&ids.length>1?('<div class="rof-seat-move"><button type="button" data-ek="seat-up" data-i="'+idx+'" '+(idx===0?'disabled':'')+'>▲</button><button type="button" data-ek="seat-dn" data-i="'+idx+'" '+(idx===ids.length-1?'disabled':'')+'>▼</button></div>'):'';
      const tvBtn=ekHost&&!tvOn?'<button type="button" class="tv-assign-btn" data-ek="tv-set" data-v="'+bgEsc(id)+'">📺 TV</button>':'';
      return '<div class="idg-player" style="flex-wrap:wrap;gap:8px"><span class="rof-seat-num">#'+(idx+1)+'</span>'+av+'<b style="flex:1;min-width:0">'+bgEsc(pl.name||"Player")+(id===ekMeta.hostUid?' 👑':'')+(id===H.uid?' (You)':'')+'</b>'+tvBtn+sideBtns+mvHtml+'</div>';
    }).join("");
    const setHtml=ekHost
      ?('<div class="sec"><h3>Deck Style</h3><div class="chips">'
        +'<button type="button" class="chip '+(exp==="classic"?'on':'')+'" data-ek="on-exp" data-v="classic">💣 Classic (2–5P)</button>'
        +'<button type="button" class="chip '+(exp==="party"?'on':'')+'" data-ek="on-exp" data-v="party">🔥 Party Chaos Expansion (2–12P)</button>'
        +'</div></div>')
      :('<div class="sec"><h3>Deck Style</h3><p class="idg-small" style="margin:0">'+(exp==="party"?'🔥 <b>Party Chaos Expansion</b> (Reverse, Target 2×, Alter, Bottom, Feral Cat)':'💣 <b>Classic Original Deck</b>')+'</p></div>');

    ekMount(
      '<div class="'+(isMeTv?'tv-big-code-hero':'idg-intro')+'"><p style="margin:0;text-align:center">ROOM CODE</p><div class="idg-code">'+bgEsc(ekRoom)+'</div><p style="text-align:center">Exploding Kittens · Share with friends (Quick Join ready!)</p></div>'
      +tvCard
      +'<div class="sec"><h3><span>🪑 Players · '+ids.length+'/'+maxP+'</span>'+(ekHost&&ids.length>1?'<button type="button" class="chip" style="padding:4px 10px;font-size:12px" data-ek="seat-shuf">🔀 Shuffle</button>':'')+'</h3>'+plHtml+'</div>'
      +setHtml
      +(ekHost
        ?'<button type="button" class="ek-btn-fire" data-ek="on-start" '+(ids.length<2?'disabled':'')+'>'+(ids.length<2?'Need 2+ Players ('+ids.length+'/2)':'💣 Deal Cards &amp; Start!')+'</button>'
        :'<div class="cg-wait-box">Waiting for '+bgEsc(ekOnName(ekMeta.hostUid))+' to deal the cards…</div>')
      +'<button type="button" class="btn ghost" data-ek="on-leave">'+(ekHost?'Close Room':'Leave Room')+'</button>'
    );
    return;
  }

  if(ekScreen==="on-game"&&ekRoom){
    const st=ekOnState||{};
    const order=Array.isArray(st.order)?st.order:ekOnIds();
    const alive=st.alive||{};
    const counts=st.counts||{};
    const discard=Array.isArray(st.discard)?st.discard:[];
    const players=order.map(id=>({id,name:ekOnName(id),photo:ekOnPlayers[id]?.photo||"",ai:false,count:+counts[id]||0}));
    const body=ekBuildTableHtml({
      players,order,alive,turnIdx:+st.turnIdx||0,dir:+st.dir||1,turnsLeft:+st.turnsLeft||1,
      deckCount:+st.deckCount||0,kittensLeft:+st.kittensLeft||0,discard,
      phase:st.phase||"playing",pending:st.pending||null,kitten:st.kitten||null,favor:st.favor||null,activity:st.activity||null,
      winnerId:st.winnerId||"",log:st.log||"",logCls:st.logCls||"",
      myId:H.uid,myHand:ekOnMyHand,isOnline:true,isHost:ekHost,isPass:false,passShield:false,evSeq:+st.evSeq||0
    });
    ekMount(body,ekExtraModalHtml(players,order,alive,discard));
    ekSyncNopeTicker();
    return;
  }
}

// ============================================================================
// EXPLODING KITTENS EVENT LISTENERS (INPUT + CLICK)
// ============================================================================
CHIF.input.onInput(["#ek-code", "data-ek-bury-range", "data-ek-pl"],e=>{
  const t=e.target;
  if(t.id==="ek-code"){ekJoinCode=t.value.toUpperCase().replace(/[^A-Z0-9]/g,"");return}
  if(t.dataset&&t.dataset.ekPl!=null){
    const i=+t.dataset.ekPl;
    if(i>=0&&i<ekOffNames.length)ekOffNames[i]=t.value;
    return;
  }
  if(t.dataset&&t.dataset.ekBuryRange){
    ekBuryIdx=+t.value||0;
    ekRender();
  }
},false);

CHIF.input.onClick(["data-ek"],async e=>{
  const btn=e.target.closest("[data-ek]");
  if(!btn)return;
  const a=btn.dataset.ek;
  if((a==="rules-close"||a==="modal-close")&&btn.classList.contains("idg-modal")&&e.target!==btn)return;
  e.preventDefault();e.stopImmediatePropagation();
  ekErr="";
  try{
    if(a==="rules-open"){ekRulesOpen=true;window.CHIF_SFX?.play("modal");ekRender();return}
    if(a==="rules-close"){ekRulesOpen=false;ekRender();return}
    if(a==="modal-close"){ekModal=null;ekAlterDraft=null;ekSetActivity(null);ekRender();return}
    if(a==="home"){
      if((ekOff&&ekOff.phase!=="finished")||ekRoom){
        if(!(await CHIF.ui.confirm(ekRoom?(ekHost?"Close this Exploding Kittens room for everyone?":"Leave this room?"):"Exit this Exploding Kittens game?")))return;
      }
      if(ekRoom){await ekOnLeave();return}
      ekStopAll();
      if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();else location.reload();
      return;
    }
    if(a==="back"){
      if(ekScreen==="off-setup"||ekScreen==="on-start"){ekScreen="start";ekRender();return}
      if(ekScreen==="on-create"||ekScreen==="on-join"){ekScreen="on-start";ekRender();return}
      if(ekScreen==="off-game"){
        if(ekOff&&ekOff.phase!=="finished"&&!(await CHIF.ui.confirm("Exit this Exploding Kittens match?")))return;
        ekStopTimers();ek2ClearClasses();if(H.fsActive)fsExit(true);
        ekOff=null;ekModal=null;ekScreen="off-setup";ekRender();return;
      }
      if(ekRoom){
        if(!(await CHIF.ui.confirm(ekHost?"Close this Exploding Kittens room for everyone?":"Leave this room?")))return;
        await ekOnLeave();return;
      }
      ekReturnCardsHub();return;
    }
    if(a==="go-ai"){ekOffMode="ai";ekScreen="off-setup";ekRender();return}
    if(a==="go-pass"){ekOffMode="pass";ekScreen="off-setup";ekRender();return}
    if(a==="go-on"){ekScreen="on-start";ekRender();return}
    if(a==="go-setup"){ekStopTimers();ek2ClearClasses();if(H.fsActive)fsExit(true);ekOff=null;ekModal=null;ekScreen="off-setup";ekRender();return}
    if(a==="off-exp"){ekOffExp=btn.dataset.v==="party"?"party":"classic";ekRender();return}
    if(a==="ai-cnt"){ekOffAiCount=Math.max(1,Math.min(4,+btn.dataset.v||3));ekRender();return}
    if(a==="add-pl"){if(ekOffNames.length<5){ekOffNames.push("Player "+(ekOffNames.length+1));ekRender()}return}
    if(a==="del-pl"){const i=+btn.dataset.i;if(ekOffNames.length>2&&i>=0){ekOffNames.splice(i,1);ekRender()}return}
    if(a==="off-start"){ekOffStart();return}
    if(a==="reveal-pass"){ekPassShield=false;window.CHIF_SFX?.play("soft");ekRender();return}

    // Online lobby & room flows
    if(a==="hostform"){H.resetInlineProfile();ekScreen="on-create";ekRender();return}
    if(a==="joinform"){H.resetInlineProfile();ekJoinCode="";ekScreen="on-join";ekRender();return}
    if(a==="make"){await ekOnCreate();return}
    if(a==="join"){await ekOnJoin();return}
    if(a==="on-leave"){await ekOnLeave();return}
    if(a==="on-exp"){if(ekHost&&ekRoom)await update(ekR("meta"),{expansion:btn.dataset.v==="party"?"party":"classic"});return}
    if(a==="tv-set"&&ekHost&&ekRoom){
      const v=String(btn.dataset.v||"");
      await update(ekR("meta"),{tvUid:v,tvFocus:ekMeta.tvFocus||"tv-only"});
      if(typeof catShowToast==="function")catShowToast(v?("📺 TV Screen: "+ekOnName(v)):"📺 TV Screen turned off");
      return;
    }
    if(a==="tv-focus"&&(ekHost||ekIsTvScreen())&&ekRoom){await update(ekR("meta"),{tvFocus:btn.dataset.v==="both"?"both":"tv-only"});return}
    if(a==="tv-preset"&&ekHost&&ekRoom){const v=(btn.dataset.v==="u"||btn.dataset.v==="split")?btn.dataset.v:"ring";await update(ekR("meta"),{tvPreset:v,tvSides:null});return}
    if(a==="tv-rotate"&&ekHost&&ekRoom){const cur=ekOnIds();if(cur.length>1){cur.push(cur.shift());await update(ekR("meta"),{seatOrder:cur})}return}
    if(a==="tv-side"&&ekHost&&ekRoom){
      const pid=btn.dataset.ekId||"",side=btn.dataset.v||"bottom";
      if(pid&&["top","right","bottom","left"].includes(side))await update(ekR("meta"),{tvSides:{...(ekMeta.tvSides||{}),[pid]:side}});
      return;
    }
    if((a==="seat-up"||a==="seat-dn")&&ekHost&&ekRoom){
      const cur=ekOnIds(),i=+btn.dataset.i,j=a==="seat-up"?i-1:i+1;
      if(i>=0&&j>=0&&i<cur.length&&j<cur.length){[cur[i],cur[j]]=[cur[j],cur[i]];await update(ekR("meta"),{seatOrder:cur})}
      return;
    }
    if(a==="seat-shuf"&&ekHost&&ekRoom){await update(ekR("meta"),{seatOrder:ekShuf(ekOnIds())});return}

    if(a==="on-start"){await ekHostStartMatch();return}
    if(a==="on-tolobby"){if(ekHost&&ekRoom)await update(ekR("cgState"),{phase:"waiting",pending:null,kitten:null,favor:null});return}

    // Card selection & play
    if(a==="sel"){
      const id=btn.dataset.ekId;if(!id)return;
      const i=ekSelIds.indexOf(id);
      if(i>=0)ekSelIds.splice(i,1);
      else{
        const hand=ekOff?(ekOff.hands[ekOffViewerId()]||[]):ekOnMyHand;
        const c=hand.find(x=>x.id===id);
        if(!c)return;
        // If picking a single non-cat action while another single action is selected, swap cleanly unless building a 5-card combo
        if(ekSelIds.length===1){
          const prev=hand.find(x=>x.id===ekSelIds[0]);
          if(prev&&EK_CARDS[prev.t]?.kind==="action"&&EK_CARDS[c.t]?.kind==="action"&&prev.t===c.t){
            ekSelIds=[id];
          }else if(ekSelIds.length<5){ekSelIds.push(id)}
        }else if(ekSelIds.length<5){ekSelIds.push(id)}
      }
      window.CHIF_SFX?.play("soft");
      ekRender();return;
    }
    if(a==="clear-sel"){ekSelIds=[];ekRender();return}

    if(a==="play-sel"){
      const isOff=ekScreen==="off-game"&&ekOff;
      const myId=isOff?ekOffViewerId():H.uid;
      const hand=isOff?(ekOff.hands[myId]||[]):ekOnMyHand;
      const analysis=ekAnalyzeSelection(hand,ekSelIds);
      if(!analysis)return;
      if(analysis.kind==="five"){
        ekModal={type:"scavenge",byId:myId,cards:analysis.cards};
        ekSetActivity("scavenging");
        ekRender();return;
      }
      if(analysis.needsTarget){
        const prompt=analysis.cardType==="favor"?"Force which player to give you a card?"
          :(analysis.cardType==="tattack"?"Slap which player with +2 turns?"
          :(analysis.kind==="triple"?"Steal a named card from which player?":"Blind-steal a random card from which player?"));
        ekModal={type:"target",byId:myId,kind:analysis.kind,cardType:analysis.cardType,cards:analysis.cards,prompt};
        ekSetActivity("picking-target");
        ekRender();return;
      }
      if(isOff)ekOffPlayCards(myId,analysis.cards);
      else{ekSelIds=[];await ekOnSendAction({type:"play",cardIds:analysis.cards.map(c=>c.id)})}
      return;
    }

    if(a==="toggle-orient"){ek2SetOrient(ek2Orient==="landscape"?"portrait":"landscape");return}
    if(a==="auto-pair"){
      const isOff=(ekScreen==="off-game"&&ekOff);
      const hand=isOff?(ekOff.hands[ekOffViewerId()]||[]):ekOnMyHand;
      if(ekSelIds.length===1){
        const c1=hand.find(x=>x.id===ekSelIds[0]);
        const c2=c1&&hand.find(x=>x.id!==c1.id&&EK_CARDS[x.t]?.kind==="cat"&&(x.t===c1.t||x.t==="cat_feral"||c1.t==="cat_feral"));
        if(c2){ekSelIds=[c1.id,c2.id];window.CHIF_SFX?.play("ekMeow");ekRender()}
      }
      return;
    }
    if(a==="pick-target"&&ekModal&&ekModal.type==="target"){
      const tid=btn.dataset.ekId;if(!tid)return;
      if(ekModal.kind==="triple"){
        ekModal={...ekModal,type:"triple-name",targetId:tid};
        ekSetActivity("naming-card",tid);
        ekRender();return;
      }
      if(ekModal.kind==="pair"){
        ekModal={...ekModal,type:"pair-steal",targetId:tid};
        ekSetActivity("stealing-card",tid);
        window.CHIF_SFX?.play("soft");
        ekRender();return;
      }
      const m=ekModal;ekModal=null;ekSelIds=[];ekSetActivity(null);
      if(ekScreen==="off-game"&&ekOff)ekOffPlayCards(m.byId,m.cards,{targetId:tid});
      else await ekOnSendAction({type:"play",cardIds:m.cards.map(c=>c.id),targetId:tid});
      return;
    }
    if(a==="pick-steal-slot"&&ekModal&&ekModal.type==="pair-steal"){
      const m=ekModal;ekModal=null;ekSelIds=[];ekSetActivity(null);
      if(ekScreen==="off-game"&&ekOff)ekOffPlayCards(m.byId,m.cards,{targetId:m.targetId});
      else await ekOnSendAction({type:"play",cardIds:m.cards.map(c=>c.id),targetId:m.targetId});
      return;
    }

    if(a==="pick-want"&&ekModal&&ekModal.type==="triple-name"){
      const wt=btn.dataset.v;if(!wt)return;
      const m=ekModal;ekModal=null;ekSelIds=[];ekSetActivity(null);
      if(ekScreen==="off-game"&&ekOff)ekOffPlayCards(m.byId,m.cards,{targetId:m.targetId,wantType:wt});
      else await ekOnSendAction({type:"play",cardIds:m.cards.map(c=>c.id),targetId:m.targetId,wantType:wt});
      return;
    }

    if(a==="pick-scav"&&ekModal&&ekModal.type==="scavenge"){
      const sid=btn.dataset.ekId,st=btn.dataset.v;if(!sid)return;
      const m=ekModal;ekModal=null;ekSelIds=[];ekSetActivity(null);
      if(ekScreen==="off-game"&&ekOff)ekOffPlayCards(m.byId,m.cards,{scavengeId:sid,scavengeType:st});
      else await ekOnSendAction({type:"play",cardIds:m.cards.map(c=>c.id),scavengeId:sid,scavengeType:st});
      return;
    }

    if(a==="draw"){
      if(ekScreen==="off-game"&&ekOff){ekOffDrawCard();return}
      if(ekScreen==="on-game"&&ekRoom){ekSelIds=[];await ekOnSendAction({type:"draw"});return}
    }

    if(a==="fire-nope"){
      if(ekScreen==="off-game"&&ekOff){ekOffFireNope(ekOffViewerId());return}
      if(ekScreen==="on-game"&&ekRoom){await ekOnSendAction({type:"nope"});return}
    }
    if(a==="pass-nope"){
      if(ekScreen==="off-game"&&ekOff&&btn.dataset.ekId){ekOffFireNope(btn.dataset.ekId);return}
    }
    if(a==="resolve-now"){
      if(ekScreen==="off-game"&&ekOff){ekOffResolvePendingNow();return}
      if(ekScreen==="on-game"&&ekRoom&&ekHost){await ekHostResolvePending();return}
    }

    if(a==="defuse"){
      if(ekScreen==="off-game"&&ekOff){ekOffDefuseStart();return}
      if(ekScreen==="on-game"&&ekRoom){await ekOnSendAction({type:"defuse"});return}
    }
    if(a==="explode"){
      if(ekScreen==="off-game"&&ekOff){ekOffKaboom();return}
      if(ekScreen==="on-game"&&ekRoom){await ekOnSendAction({type:"explode"});return}
    }
    if(a==="bury-set"){
      const maxPos=ekOff?ekOff.deck.length:(+ekOnState.deckCount||0);
      const v=+btn.dataset.v;
      ekBuryIdx=(v<0)?(Math.random()*(maxPos+1)|0):Math.max(0,Math.min(maxPos,v));
      window.CHIF_SFX?.play("soft");
      ekRender();return;
    }
    if(a==="bury-commit"){
      if(ekScreen==="off-game"&&ekOff){ekOffFinishBury(ekBuryIdx);return}
      if(ekScreen==="on-game"&&ekRoom){await ekOnSendAction({type:"bury",pos:ekBuryIdx});return}
    }

    if(a==="favor-pick"){
      const cid=btn.dataset.ekId;if(!cid)return;
      if(ekScreen==="off-game"&&ekOff){ekOffGiveFavorCard(cid);return}
      if(ekScreen==="on-game"&&ekRoom){await ekOnSendAction({type:"favor-give",cardId:cid});return}
    }

    if(a==="alter-mv"&&ekAlterDraft){
      const i=+btn.dataset.i,d=+btn.dataset.d,j=i+d;
      if(i>=0&&j>=0&&j<ekAlterDraft.length){
        [ekAlterDraft[i],ekAlterDraft[j]]=[ekAlterDraft[j],ekAlterDraft[i]];
        window.CHIF_SFX?.play("soft");
        ekRender();
      }
      return;
    }
    if(a==="alter-lock"&&ekAlterDraft){
      const ids=ekAlterDraft.map(c=>c.id);
      const draft=[...ekAlterDraft];
      ekModal=null;ekAlterDraft=null;
      if(ekScreen==="off-game"&&ekOff){
        const n=Math.min(draft.length,ekOff.deck.length);
        for(let i=0;i<n;i++)ekOff.deck[ekOff.deck.length-1-i]=draft[i];
        ekOff.log="👁️ "+ekOffName(ekOffViewerId())+" altered the top "+n+" cards of the deck!";
        ekOff.evSeq++;
        window.CHIF_SFX?.play("ekFuture");
        ekRender();
      }else if(ekScreen==="on-game"&&ekRoom){
        await ekOnSendAction({type:"alter-commit",ids});
        ekRender();
      }
      return;
    }
  }catch(err){
    ekErr=err?.message||String(err);
    ekRender();
  }
},true);



  return {
    id: "explodingkittens",
    kind: "ek",
    title: "Exploding Kittens",
    open: ekOpenGame,
    onSync: async (code, isHost) => { ekRoom = code; ekHost = isHost; return ekOnSync(code, isHost); },
    stopAll: ekStopAll,
    render: ekRender,
    getScreen: () => ekScreen,
    getRoom: () => ekRoom,
    isHost: () => ekHost,
    isTvScreen: () => ekIsTvScreen(),
    getViewerId: () => ekScreen === "off-game" ? ekOffViewerId() : "",
    getOfflineActivity: () => (ekScreen && ekScreen !== "hub") ? { status: "offline_game", gameName: "Exploding Kittens", room: "" } : null,
    onOrientChange: (orient) => {
      ek2Orient = orient === "portrait" ? "portrait" : "landscape";
      ekRender();
    },
    onTvCtrlOrient: () => { if(ekScreen === "on-game"){ ekRender(); return true; } return false; },
    getActiveTableEl: () => (ekScreen === "on-game" || ekScreen === "off-game") ? (app.querySelector(".ek3-arena") || app.querySelector(".ek2-stage") || app.querySelector(".ek-arena")) : null,
    getActiveOnlineRoom: () => (ekRoom && ekScreen === "on-game") ? ekRoom : "",
    setDragError: (msg) => { ekErr = msg; ekRender(); },
    getRemoteDragInfo: (byUid) => {
      if(!ekRoom || ekScreen !== "on-game") return null;
      return { name: ekOnName(byUid), photo: ekOnPlayers[byUid]?.photo || "" };
    },
    pickDragCard: (ekCard) => {
      if(!ekCard || ekCard.disabled || (ekScreen !== "on-game" && ekScreen !== "off-game")) return null;
      const isOff = (ekScreen === "off-game" && ekOff);
      const myId = isOff ? ekOffViewerId() : H.uid;
      const st = isOff ? ekOff : (ekOnState || {});
      const curId = (Array.isArray(st.order) ? st.order : [])[+st.turnIdx || 0];
      const hand = isOff ? (ekOff.hands[myId] || []) : ekOnMyHand;
      if(st.phase === "playing" && !st.pending && curId === myId){
        const cid = ekCard.dataset.ekId || "";
        const ids = (ekSelIds.includes(cid) && ekSelIds.length > 1) ? [...ekSelIds] : [cid];
        const analysis = ekAnalyzeSelection(hand, ids);
        if(analysis){
          const rail = ekCard.closest(".ek3-hand-rail,.ek2-hand-rail,.ek-hand-rail") || document;
          const els = ids.length > 1 ? [...rail.querySelectorAll("[data-ek='sel']")].filter(b => ids.includes(b.dataset.ekId || "")) : [ekCard];
          return { game: "ek", el: ekCard, els: els.length ? els : [ekCard], cardId: cid, cards: ids, count: ids.length, ekOffMode: Boolean(isOff) };
        }
      }
      return null;
    },
    dropDragCards: async (cards) => {
      const isOff = (ekScreen === "off-game" && ekOff);
      const myId = isOff ? ekOffViewerId() : H.uid;
      const hand = isOff ? (ekOff.hands[myId] || []) : ekOnMyHand;
      ekSelIds = [...cards];
      const analysis = ekAnalyzeSelection(hand, ekSelIds);
      if(analysis){
        if(analysis.kind === "five"){ ekModal = { type: "scavenge", byId: myId, cards: analysis.cards }; ekRender(); }
        else if(analysis.needsTarget){
          const prompt = analysis.cardType === "favor" ? "Force which player to give you a card?"
            : (analysis.cardType === "tattack" ? "Slap which player with +2 turns?"
            : (analysis.kind === "triple" ? "Steal a named card from which player?" : "Blind-steal a random card from which player?"));
          ekModal = { type: "target", byId: myId, kind: analysis.kind, cardType: analysis.cardType, cards: analysis.cards, prompt };
          ekRender();
        } else if(isOff){
          ekOffPlayCards(myId, analysis.cards);
        } else {
          ekSelIds = [];
          await ekOnSendAction({ type: "play", cardIds: analysis.cards.map(c => c.id) });
        }
      }
    },
    gmExtraButtons: (c) =>
      (c.isOnline && c.isHost ? '<button type="button" class="gm-mbtn" data-gm="ek-rematch">🔄 Redo Deal</button><button type="button" class="gm-mbtn" data-gm="ek-lobby">🏠 Return to Lobby</button>' : '')
      + (!c.isOnline ? '<button type="button" class="gm-mbtn full" data-gm="ek-setup">⚙️ Change Settings</button>' : ''),
    gmAction: async (a) => {
      if(a === "open" || a === "close" || a === "toggle-sfx"){ ekRender(); return true; }
      if(a === "rules"){ ekRulesOpen = true; ekRender(); return true; }
      if(a === "ek-rematch"){ if(typeof ekHostStartMatch === "function") await ekHostStartMatch(); return true; }
      if(a === "ek-lobby"){ if(ekHost && ekRoom) await update(ekR("cgState"), { phase: "waiting", pending: null, kitten: null, favor: null }); return true; }
      if(a === "ek-setup"){ ekStopTimers(); ek2ClearClasses(); chifApplyGameModeClasses(false, false); ekOff = null; ekModal = null; ekScreen = "off-setup"; ekRender(); return true; }
      if(a === "leave"){
        if(ekRoom){
          if(!(await CHIF.ui.confirm(ekHost ? "Close this Exploding Kittens room for everyone?" : "Leave this room?"))) return true;
          await ekOnLeave(); return true;
        }
        ekStopTimers(); ek2ClearClasses(); chifApplyGameModeClasses(false, false); ekOff = null; ekModal = null; ekScreen = "off-setup"; ekRender(); return true;
      }
      if(a === "home"){
        if(ekRoom && !(await CHIF.ui.confirm(ekHost ? "Close this room for everyone?" : "Leave this room?"))) return true;
        if(ekRoom){ await ekOnLeave(); return true; }
        ekStopAll(); if(window.CHIF_OPEN_HOME) window.CHIF_OPEN_HOME(); return true;
      }
      return false;
    },
    extractTournamentResult: (ctx, h) => {
      if(ekRoom && ekOnState?.phase === "finished"){
        const sig = "ek:" + ekRoom + ":" + (ekOnState.evSeq || 0);
        const elim = Array.isArray(ekOnState.elimOrder) ? [...ekOnState.elimOrder].reverse() : [];
        const ord = h.normL([ekOnState.winnerId, ...elim, ...(ekOnState.order || [])]).map(id => ekOnName(id));
        return { sig, rankedNames: ord, winnerName: ord[0] || "", winTeam: h.eval2v2W(ord[0]), draw: false };
      }
      if(ekOff?.phase === "finished"){
        const sig = "ekoff:" + (ekOff.evSeq || 0);
        const elim = Array.isArray(ekOff.elimOrder) ? [...ekOff.elimOrder].reverse() : [];
        const ord = h.normL([ekOff.winnerId, ...elim, ...(ekOff.order || [])]).map(id => ekOff.names?.[id] || id);
        return { sig, rankedNames: ord, winnerName: ord[0] || "", winTeam: h.eval2v2W(ord[0]), draw: false };
      }
      return null;
    }
  };

}
