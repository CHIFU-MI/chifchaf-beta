/* ============================================================================
   CHIFCHAF Lazy Game Module — boardgames (Phase 14 · v241)
   Loaded on demand via CHIF.loader.load('boardgames')
   ============================================================================ */
export function initGame(H){
  const CHIF = window.CHIF;
  const {
    db, ref, get, set, update, remove, onValue, BUILD,
    app, esc, BG_GAMES, BG_GAME_LIST, CG_RANKS, CHIF_AVATARS, CHIF_CHAT_ROOT, CHIF_HM_FA,
    CHIF_HM_FR, ChifChat, UNO_AV_COLORS, admGetVisibleSectionItems, admRenderHubButtonsHtml, admRenderModal, bgChessRankRows, bgEnsureRanksSync,
    bgEsc, bgGameMeta, bgRankKey, bgRankRows, bgRecordWin, bgSaveLocalRanks, cahStopAll, catApplyHomeUi,
    catShowToast, cgBuildDeck, cgCardRank, cgCardSuit, cgFlushFlights, cgHideRemoteDragDom, cgQueueFlight, cgStop,
    cgSyncRemoteDragDom, chEloTitle, chifAcctAddCoins, chifAcctPersist, chifActivePlayersMap, chifApplyGameModeClasses, chifAvatarDataUrl, chifAwardMatchCoins,
    chifCoinSvg, chifCountLabel, chifFailoverCancel, chifFailoverRun, chifGetEcon, chifGetPackCost, chifGmFabHtml, chifGmRenderMenuModal,
    chifIsFamilySafe, chifIsPermErr, chifIsTvDevice, chifLaunchGameKey, chifMergeLocalClaims, chifNormId, chifNovaHubHeroHtml, chifPreferTranslated,
    chifPushPresenceNow, chifQrLobbyCardHtml, chifRewardFromB20, chifRewardFromIndexedScores, chifRewardFromMafia, chifRewardFromScoreMap, chifRewardFromScores, chifSaveLocalAcct,
    chifSaveLocalClaims, chifSetGameOrient, chifShowFamilyBlockedToast, chifSmartDirectJoin, chifStatsTrackRoom, chifTr, chifUidJitterMs, clearSession,
    doStopAll, ek2TriggerFx, ekShuf, ekStopAll, ekUid, fsButtonsHtml, fsEnter, fsExit,
    getProfile, indStopAll, jhStopAll, profileFieldHtml, qgAwardLocalQuickGame, queueDraw, renderToApp, rkAutoRecordNamedWinner,
    rkOpenModal, rkRowsFor, saveSession, stopPresence, trackPresence, trFinishPillHtml, trSeatOppositeOrder, trTeamNumOf,
    trTeamPillHtml, tvGroupSeats, tvLiveToggleBtnHtml, tvLobbyControlsHtml, tvPartyApplyClasses, tvPartyClearClasses, tvPartyCtrlBarHtml, tvPartyLobbyCardHtml,
    tvPartyLobbyRowHtml, tvPartySlotCardHtml, tvPartyTopbarHtml, tvResolveSides, uiOpenHub, unoNextActiveIdx
  } = H;

let bgSyncErr=false;
const BG_TOKEN_COLORS=[
  {bg:"#ffd54a",txt:"#211800",lbl:"Gold"},
  {bg:"#ff5c76",txt:"#fff",lbl:"Red"},
  {bg:"#5cd1ff",txt:"#092030",lbl:"Blue"},
  {bg:"#55f7a0",txt:"#0b2b1d",lbl:"Green"}
];
const BG_LUDO_COLORS=[
  {bg:"#e52437",txt:"#fff",lbl:"Red"},
  {bg:"#05a84e",txt:"#fff",lbl:"Green"},
  {bg:"#ffd014",txt:"#261800",lbl:"Yellow"},
  {bg:"#1084e8",txt:"#fff",lbl:"Blue"}
];
const BG_SNAKE_PALETTE=[
  {body:"#ef476f",stripe:"#ffd166",belly:"#8f1836"},
  {body:"#9b5de5",stripe:"#f15bb5",belly:"#481d7a"},
  {body:"#00bbf9",stripe:"#00f5d4",belly:"#0a4e78"},
  {body:"#fb8500",stripe:"#ffb703",belly:"#803800"},
  {body:"#2ec4b6",stripe:"#cbf3f0",belly:"#105750"},
  {body:"#e63946",stripe:"#f4a261",belly:"#78101a"},
  {body:"#7209b7",stripe:"#4cc9f0",belly:"#33055c"},
  {body:"#38b000",stripe:"#ccff33",belly:"#164a00"}
];
// Add future custom Snakes & Ladders maps right here!
const BG_SL_MAPS=[
  {
    id:"classic10",
    name:"Classic 10×10",
    badge:"100 TILES",
    desc:"Traditional 100-square board with 8 ladders & 8 snakes.",
    size:10,
    theme:"jungle",
    ladders:[[4,25],[13,46],[33,49],[42,63],[50,69],[62,81],[74,92],[85,95]],
    snakes:[[27,5],[40,3],[43,18],[54,31],[66,45],[76,58],[89,53],[99,41]]
  },
  {
    id:"quick8",
    name:"Quick 8×8",
    badge:"64 TILES",
    desc:"Fast 64-square party board with 6 ladders & 6 snakes.",
    size:8,
    theme:"sunset",
    ladders:[[3,18],[11,29],[20,38],[28,46],[36,54],[44,61]],
    snakes:[[17,6],[31,12],[42,22],[51,33],[58,39],[63,25]]
  },
  {
    id:"modular",
    name:"Modular Random",
    badge:"PROCEDURAL",
    desc:"Fresh randomly generated snakes & ladders every game.",
    size:10,
    theme:"neon",
    modular:true
  }
];
const BG_DIE_PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
// Exact 52-square clockwise Ludo outer track on a 15x15 grid
const LUDO_TRACK=[
  [6,1],[6,2],[6,3],[6,4],[6,5],
  [5,6],[4,6],[3,6],[2,6],[1,6],[0,6],
  [0,7],
  [0,8],[1,8],[2,8],[3,8],[4,8],[5,8],
  [6,9],[6,10],[6,11],[6,12],[6,13],[6,14],
  [7,14],
  [8,14],[8,13],[8,12],[8,11],[8,10],[8,9],
  [9,8],[10,8],[11,8],[12,8],[13,8],[14,8],
  [14,7],
  [14,6],[13,6],[12,6],[11,6],[10,6],[9,6],
  [8,5],[8,4],[8,3],[8,2],[8,1],[8,0],
  [7,0],[6,0]
];
const LUDO_STARTS=[0,13,26,39];
const LUDO_SAFE=new Set([0,8,13,21,26,34,39,47]);
const LUDO_HOME_STRETCH=[
  [[7,1],[7,2],[7,3],[7,4],[7,5]],
  [[1,7],[2,7],[3,7],[4,7],[5,7]],
  [[7,13],[7,12],[7,11],[7,10],[7,9]],
  [[13,7],[12,7],[11,7],[10,7],[9,7]]
];
const LUDO_YARD_POS=[
  [[1.85,1.85],[1.85,4.15],[4.15,1.85],[4.15,4.15]],
  [[1.85,10.85],[1.85,13.15],[4.15,10.85],[4.15,13.15]],
  [[10.85,10.85],[10.85,13.15],[13.15,10.85],[13.15,13.15]],
  [[10.85,1.85],[10.85,4.15],[13.15,1.85],[13.15,4.15]]
];
const LUDO_FINISH_POS=[[7.5,6.45],[6.45,7.5],[7.5,8.55],[8.55,7.5]];
const TTT_LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

let bgScreen="",bgGame="snakes",bgErr="",bgRoom="",bgHost=false,bgMeta={},bgState={},bgPlayers={},bgJoinCode="",bgRankOpen=false,bgBusy=false,bgUn=[],bgProcessingSeq=0,bgLastAction=null;
let bgWinRecordedKey="";
// Offline setup & game state
let bgOffSetup={players:["Player 1","Player 2"],mapId:"classic10",modSize:10,crazyMode:false,previewMap:null,ludoTokens:4,tttInfinity:false,chessAi:false,chessAiLevel:"medium",chessHumanSide:"white",chessAutoFlip:false,chessAiPlayer:""};
let bgOff=null;
// Shared animation & selection state (offline + online)
let bgAnimPos={},bgAnimGlide={},bgAnimMoveId=0,bgAnimBusy=false,bgAnimTimers=[],bgDieVal=1,bgDieRolling=false,bgDieLanded=false,bgDieAnimSeq=0,bgSlHopKey="",bgSlHopSeq=0,bgShiftBanner=0;
let bgLudoAnimToks=null,bgLudoHopKey="",bgLudoHopSeq=0,bgLudoMoveId=0,bgLudoCapKeys=new Set(),bgLudoDieOwner="";
let bgDrSel=-1,bgLudoLastRollId=0,bgChSel=-1,bgChPromo=null,bgChEndAckDealId=0,bgChEndReadyDealId=0,bgChPeekBoard=false,bgChEndTimer=null,bgAiTimer=null,bgAiThinking=false,bgRankTab="all",bgResetPromptOpen=false,bgResetPwDraft="",bgResetErr="";
const bgR=p=>ref(db,"rooms/"+bgRoom+"/"+p);
const bgIds=()=>Object.keys(bgPlayers).sort((a,b)=>(bgPlayers[a]?.joined||0)-(bgPlayers[b]?.joined||0));
const bgName=id=>(bgPlayers[id]&&bgPlayers[id].name)||"Player";


async function bgResetRanks(){
  if(!CHIF.auth?.isAdmin?.()){
    const em=String(document.getElementById("bg-reset-email")?.value||"").trim();
    const pw=String(document.getElementById("bg-reset-pw")?.value??bgResetPwDraft??"");
    try{await CHIF.auth.signInAdmin(em,pw);}
    catch(err){bgResetErr=CHIF.auth.friendlyErr(err);bgRender();return;}
  }
  if(!(await CHIF.ui.confirm("Reset all Board Games & Chess ELO ranks permanently?")))return;
  H.bgRanks={};
  bgSaveLocalRanks({});
  bgResetPromptOpen=false;bgResetPwDraft="";bgResetErr="";
  if(H.uid){
    try{await remove(ref(db,"boardGameRanks"))}
    catch(e){bgErr="Could not reset online rank board: "+e.message}
  }
  queueDraw("bg",bgRender);
}

function bgRankModalHtml(){
  const isCh=bgRankTab==="chess",medals=["🥇","🥈","🥉"];
  const allRows=bgRankRows(),chRows=bgChessRankRows();
  let listHtml="";
  if(isCh){
    listHtml=chRows.length
      ? chRows.map((r,i)=>'<div class="bg-rank-row '+(i===0?'top1':'')+'">'
          +'<span class="bg-rank-medal">'+(medals[i]||((i+1)+"."))+'</span>'
          +'<div class="bg-rank-av">'+(r.photo?'<img src="'+bgEsc(r.photo)+'" alt="">':bgEsc(r.name.charAt(0).toUpperCase()))+'</div>'
          +'<div style="min-width:0;flex:1"><b>'+bgEsc(r.name)+'</b><div class="idg-small">'+bgEsc(chEloTitle(r.elo))+' · '+r.w+'W '+r.d+'D '+r.l+'L</div></div>'
          +'<span class="idg-score-num">'+r.elo+'</span>'
          +'</div>').join('')
      : '<div class="b-card-loading">No Chess matches recorded yet. Finish a Chess match (Offline, vs AI, or Online) to earn your Chess ELO rating!</div>';
  }else{
    listHtml=allRows.length
      ? allRows.map((r,i)=>{
          const gParts=Object.entries(r.games||{}).filter(([,c])=>+c>0).map(([gk,c])=>{
            const gm=BG_GAMES[gk];
            return (gm?(gm.emoji+" "+gm.name):gk)+": "+c;
          }).join(" · ");
          return '<div class="bg-rank-row '+(i===0?'top1':'')+'">'
            +'<span class="bg-rank-medal">'+(medals[i]||((i+1)+"."))+'</span>'
            +'<div class="bg-rank-av">'+(r.photo?'<img src="'+bgEsc(r.photo)+'" alt="">':bgEsc(r.name.charAt(0).toUpperCase()))+'</div>'
            +'<div style="min-width:0;flex:1"><b>'+bgEsc(r.name)+'</b><div class="idg-small">'+(gParts||'Board game wins')+'</div></div>'
            +'<span class="idg-score-num">'+r.wins+' '+(r.wins===1?'win':'wins')+'</span>'
            +'</div>';
        }).join('')
      : '<div class="b-card-loading">No wins recorded yet. Finish any Board Game (offline, vs AI, or online) to get on the all-time leaderboard!</div>';
  }
  const hasAny=allRows.length>0||chRows.length>0;
  return '<div class="idg-modal" data-bg="ranks-close"><div class="idg-modal-box">'
    +'<div class="row"><h2>'+(isCh?'♟️ Chess ELO Ranks':'🏆 All-Time Rank Board')+'</h2><button class="chip" data-bg="ranks-close">Close</button></div>'
    +'<div class="bg-rank-tabs"><button type="button" class="chip '+(!isCh?'on':'')+'" data-bg="rank-tab" data-v="all">🏆 All Games</button><button type="button" class="chip '+(isCh?'on':'')+'" data-bg="rank-tab" data-v="chess">♟️ Chess ELO</button></div>'
    +'<p class="idg-small" style="margin:0 0 10px">'+(isCh?'Chess ELO starts at 1000 and updates after Offline, vs AI, and Online matches. Chess wins also count in All Games!':'Saved permanently across sessions. Every Board Game win (including Chess) adds to your overall rank.')+'</p>'
    +listHtml
    +(hasAny?(bgResetPromptOpen
      ? '<div class="bg-reset-box">'+(CHIF.auth?.isAdmin?.()?'<p class="idg-small" style="margin:0 0 6px;color:#86efac">✓ Verified Admin — confirm to reset all ranks.</p>':'<label for="bg-reset-email">🔐 Admin sign-in required to reset all ranks</label><input id="bg-reset-email" type="email" placeholder="Admin email" autocomplete="username" style="margin-bottom:6px"><input id="bg-reset-pw" type="password" value="'+bgEsc(bgResetPwDraft)+'" placeholder="Admin password" autocomplete="current-password">')+(bgResetErr?'<div class="idg-error" style="margin:8px 0 0;padding:9px;font-size:13px">'+bgEsc(bgResetErr)+'</div>':'')+'<div class="row" style="margin-top:10px"><button class="btn red" style="margin:0;padding:11px;font-size:15px" data-bg="reset-ranks-confirm">Confirm Reset</button><button class="btn ghost" style="margin:0;padding:11px;font-size:15px" data-bg="reset-ranks-cancel">Cancel</button></div></div>'
      : '<button class="btn red" style="margin-top:14px;padding:13px;font-size:15px" data-bg="reset-ranks-open">🔒 Reset rank board (Host password)</button>'
    ):'')
    +'</div></div>';
}

// =========================================================================
// 1. SNAKES & LADDERS ENGINE & RENDERER
// =========================================================================
function bgGenerateModularMap(size=10,theme="neon",name="Modular Random"){
  const n=size===8?8:10,max=n*n,numLadders=n===8?6:8,numSnakes=n===8?6:8;
  const used=new Set([1,max]),ladders=[],snakes=[],rowOf=t=>Math.floor((t-1)/n);
  for(let k=0;k<numLadders;k++){
    for(let tries=0;tries<120;tries++){
      const minStart=Math.max(2,Math.floor((k/numLadders)*(max-n*2))+2);
      const maxStart=Math.min(max-n-1,minStart+n*2);
      const from=minStart+Math.floor(Math.random()*Math.max(1,maxStart-minStart+1));
      if(used.has(from)||from<=1||from>=max-n)continue;
      const minJump=n+1,maxJump=Math.min(max-1-from,Math.floor(max*0.38));
      if(maxJump<minJump)continue;
      const to=from+minJump+Math.floor(Math.random()*(maxJump-minJump+1));
      if(used.has(to)||to>=max||rowOf(to)<=rowOf(from))continue;
      used.add(from);used.add(to);ladders.push([from,to]);break;
    }
  }
  for(let k=0;k<numSnakes;k++){
    for(let tries=0;tries<120;tries++){
      const bandTop=Math.min(max-1,Math.floor(((k+1)/numSnakes)*(max-n-2))+n+2);
      const bandLow=Math.max(n+2,bandTop-n*2);
      const from=bandLow+Math.floor(Math.random()*Math.max(1,bandTop-bandLow+1));
      if(used.has(from)||from<=n||from>=max)continue;
      const minDrop=n+1,maxDrop=Math.min(from-2,Math.floor(max*0.42));
      if(maxDrop<minDrop)continue;
      const to=from-minDrop-Math.floor(Math.random()*(maxDrop-minDrop+1));
      if(used.has(to)||to<=1||rowOf(from)<=rowOf(to))continue;
      used.add(from);used.add(to);snakes.push([from,to]);break;
    }
  }
  ladders.sort((a,b)=>a[0]-b[0]);snakes.sort((a,b)=>a[0]-b[0]);
  return {id:"modular",name,size:n,theme,ladders,snakes,modular:true};
}
function bgResolveMap(mapId,modSize,customMap){
  if(mapId==="modular"){
    if(customMap&&customMap.size===(modSize===8?8:10)&&Array.isArray(customMap.ladders)&&Array.isArray(customMap.snakes))return customMap;
    return bgGenerateModularMap(modSize===8?8:10,"neon","Modular Random");
  }
  const preset=BG_SL_MAPS.find(m=>m.id===mapId)||BG_SL_MAPS[0];
  return {id:preset.id,name:preset.name,size:preset.size,theme:preset.theme,ladders:preset.ladders.map(x=>[...x]),snakes:preset.snakes.map(x=>[...x])};
}
function slTilePos(tile,size){
  const n=size||10,t=Math.max(1,Math.min(n*n,tile|0));
  const rowFromBottom=Math.floor((t-1)/n),idxInRow=(t-1)%n;
  const col=rowFromBottom%2===0?idxInRow:(n-1-idxInRow),rowFromTop=n-1-rowFromBottom,step=1000/n;
  return {col,rowFromTop,x:(col+0.5)*step,y:(rowFromTop+0.5)*step,leftPct:((col+0.5)/n)*100,topPct:((rowFromTop+0.5)/n)*100};
}
function slBoardSvgHtml(map,animKey){
  const n=map.size||10,ladders=Array.isArray(map.ladders)?map.ladders:[],snakes=Array.isArray(map.snakes)?map.snakes:[];
  const cell=1000/n,railHalf=Math.max(9,cell*0.14);
  let out="";
  ladders.forEach(([a,b])=>{
    const p1=slTilePos(a,n),p2=slTilePos(b,n);
    const dx=p2.x-p1.x,dy=p2.y-p1.y,len=Math.hypot(dx,dy)||1;
    const nx=-dy/len*railHalf,ny=dx/len*railHalf;
    const rungs=Math.max(3,Math.min(12,Math.round(len/(cell*0.42))));
    let rungSvg="";
    for(let i=1;i<rungs;i++){
      const t=i/rungs,rx=p1.x+dx*t,ry=p1.y+dy*t;
      rungSvg+='<line x1="'+(rx-nx).toFixed(1)+'" y1="'+(ry-ny).toFixed(1)+'" x2="'+(rx+nx).toFixed(1)+'" y2="'+(ry+ny).toFixed(1)+'" stroke="#8a4f1b" stroke-width="'+(railHalf*0.58).toFixed(1)+'" stroke-linecap="round"/>'
        +'<line x1="'+(rx-nx).toFixed(1)+'" y1="'+(ry-ny).toFixed(1)+'" x2="'+(rx+nx).toFixed(1)+'" y2="'+(ry+ny).toFixed(1)+'" stroke="#f6c46b" stroke-width="'+(railHalf*0.32).toFixed(1)+'" stroke-linecap="round"/>';
    }
    const rail=s=>'<line x1="'+(p1.x+s*nx).toFixed(1)+'" y1="'+(p1.y+s*ny).toFixed(1)+'" x2="'+(p2.x+s*nx).toFixed(1)+'" y2="'+(p2.y+s*ny).toFixed(1)+'" stroke="#6e3a10" stroke-width="'+(railHalf*0.66).toFixed(1)+'" stroke-linecap="round"/>'
      +'<line x1="'+(p1.x+s*nx).toFixed(1)+'" y1="'+(p1.y+s*ny).toFixed(1)+'" x2="'+(p2.x+s*nx).toFixed(1)+'" y2="'+(p2.y+s*ny).toFixed(1)+'" stroke="#f0b654" stroke-width="'+(railHalf*0.34).toFixed(1)+'" stroke-linecap="round"/>';
    out+='<g opacity="0.95">'+rungSvg+rail(-1)+rail(1)+'</g>';
  });
  snakes.forEach(([head,tail],si)=>{
    const p1=slTilePos(head,n),p2=slTilePos(tail,n),pal=BG_SNAKE_PALETTE[si%BG_SNAKE_PALETTE.length];
    const dx=p2.x-p1.x,dy=p2.y-p1.y,len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len,px=-uy,py=ux;
    const wave=Math.min(cell*0.85,Math.max(cell*0.36,len*0.2))*(si%2===0?1:-1);
    const c1x=p1.x+dx*0.33+px*wave,c1y=p1.y+dy*0.33+py*wave,c2x=p1.x+dx*0.67-px*wave,c2y=p1.y+dy*0.67-py*wave;
    const dPath="M "+p1.x.toFixed(1)+" "+p1.y.toFixed(1)+" C "+c1x.toFixed(1)+" "+c1y.toFixed(1)+", "+c2x.toFixed(1)+" "+c2y.toFixed(1)+", "+p2.x.toFixed(1)+" "+p2.y.toFixed(1);
    const bodyW=Math.max(10,cell*0.18),headR=Math.max(11,cell*0.19);
    const ang=Math.atan2(c1y-p1.y,c1x-p1.x)*180/Math.PI+180;
    const ex1=p1.x+Math.cos((ang+32)*Math.PI/180)*(headR*0.42),ey1=p1.y+Math.sin((ang+32)*Math.PI/180)*(headR*0.42);
    const ex2=p1.x+Math.cos((ang-32)*Math.PI/180)*(headR*0.42),ey2=p1.y+Math.sin((ang-32)*Math.PI/180)*(headR*0.42);
    const tx=p1.x+Math.cos(ang*Math.PI/180)*(headR*1.55),ty=p1.y+Math.sin(ang*Math.PI/180)*(headR*1.55);
    out+='<g opacity="0.94">'
      +'<path d="'+dPath+'" fill="none" stroke="#120c1d99" stroke-width="'+(bodyW+5).toFixed(1)+'" stroke-linecap="round"/>'
      +'<path d="'+dPath+'" fill="none" stroke="'+pal.body+'" stroke-width="'+bodyW.toFixed(1)+'" stroke-linecap="round"/>'
      +'<path d="'+dPath+'" fill="none" stroke="'+pal.stripe+'" stroke-width="'+(bodyW*0.56).toFixed(1)+'" stroke-dasharray="'+(bodyW*0.9).toFixed(1)+' '+(bodyW*1.1).toFixed(1)+'" stroke-linecap="round"/>'
      +'<line x1="'+p1.x.toFixed(1)+'" y1="'+p1.y.toFixed(1)+'" x2="'+tx.toFixed(1)+'" y2="'+ty.toFixed(1)+'" stroke="#ff3b5c" stroke-width="3.2" stroke-linecap="round"/>'
      +'<circle cx="'+p1.x.toFixed(1)+'" cy="'+p1.y.toFixed(1)+'" r="'+headR.toFixed(1)+'" fill="'+pal.body+'" stroke="'+pal.belly+'" stroke-width="3"/>'
      +'<circle cx="'+ex1.toFixed(1)+'" cy="'+ey1.toFixed(1)+'" r="'+(headR*0.26).toFixed(1)+'" fill="#fff"/><circle cx="'+ex1.toFixed(1)+'" cy="'+ey1.toFixed(1)+'" r="'+(headR*0.13).toFixed(1)+'" fill="#111"/>'
      +'<circle cx="'+ex2.toFixed(1)+'" cy="'+ey2.toFixed(1)+'" r="'+(headR*0.26).toFixed(1)+'" fill="#fff"/><circle cx="'+ex2.toFixed(1)+'" cy="'+ey2.toFixed(1)+'" r="'+(headR*0.13).toFixed(1)+'" fill="#111"/>'
      +'</g>';
  });
  return '<svg class="sl-svg" viewBox="0 0 1000 1000" preserveAspectRatio="none" data-anim-key="'+bgEsc(animKey)+'">'+out+'</svg>';
}
function slBoardHtml(map,pawns,activeKey,svgKey){
  const n=map.size||10,max=n*n,theme=map.theme||"jungle";
  const ladderStarts=new Set((map.ladders||[]).map(x=>x[0])),snakeHeads=new Set((map.snakes||[]).map(x=>x[0]));
  let cellsHtml="";
  for(let rTop=0;rTop<n;rTop++){
    const rBot=n-1-rTop;
    for(let col=0;col<n;col++){
      const num=rBot%2===0?(rBot*n+col+1):(rBot*n+(n-col));
      const tone=(rTop+col)%4,cls="sl-cell t"+tone+(num===1?" is-start":num===max?" is-finish":"");
      const tag=num===max?"🏆":num===1?"▶":ladderStarts.has(num)?"🪜":snakeHeads.has(num)?"🐍":"";
      cellsHtml+='<div class="'+cls+'"><span>'+num+'</span>'+(tag?'<span class="sl-cell-tag">'+tag+'</span>':'')+'</div>';
    }
  }
  const groups={};
  (pawns||[]).forEach(p=>{if(p.tile>0)(groups[p.tile]||(groups[p.tile]=[])).push(p.key)});
  const offsets=[[-1.9,-1.7],[1.9,-1.7],[-1.9,1.7],[1.9,1.7]];
  const pawnsHtml=(pawns||[]).map(p=>{
    if(!p.tile||p.tile<=0)return '<div class="sl-pawn" style="left:-10%;top:105%;opacity:0"><div class="sl-pawn-body" style="background:'+p.color+'"></div></div>';
    const pos=slTilePos(p.tile,n),grp=groups[p.tile]||[p.key],gi=grp.indexOf(p.key);
    const off=grp.length>1?(offsets[gi%4]||[0,0]):[0,0];
    const isHop=bgSlHopKey===p.key&&bgSlHopSeq>0&&!p.glide;
    const bodyCls="sl-pawn-body"+(isHop?" hop":p.glide==="ladder"?" climb":p.glide==="snake"?" slide":"");
    const animAttr=isHop?(' data-anim-key="slhop:'+p.key+':'+bgSlHopSeq+'"'):p.glide?(' data-anim-key="slg:'+p.key+':'+p.tile+'"'):'';
    return '<div class="sl-pawn '+(p.key===activeKey?'active ':'')+(p.glide?'glide ':'')+'" style="left:'+(pos.leftPct+off[0]).toFixed(2)+'%;top:'+(pos.topPct+off[1]).toFixed(2)+'%">'
      +'<div class="'+bodyCls+'" style="background:'+p.color+';color:'+p.txtColor+'"'+animAttr+'>'
      +(p.photo?'<img src="'+bgEsc(p.photo)+'" alt="">':bgEsc(p.short))+'</div></div>';
  }).join('');
  return '<div class="sl-board-box sl-theme-'+bgEsc(theme)+'"><div class="sl-grid" style="--n:'+n+'">'+cellsHtml+'</div>'+slBoardSvgHtml(map,svgKey)+'<div class="sl-pawns-layer">'+pawnsHtml+'</div></div>';
}
function slDieHtml(val,rolling,landed){
  const v=Math.max(1,Math.min(6,+val||1)),on=new Set(BG_DIE_PIPS[v]||BG_DIE_PIPS[1]);
  const landAttr=landed?(' data-anim-key="dieland:'+bgDieAnimSeq+'"'):'';
  return '<div class="sl-die-stage '+(rolling?'rolling ':landed?'landed ':'')+'"><div class="sl-die-shadow"></div>'
    +'<div class="sl-die '+(rolling?'rolling ':landed?'landed ':'')+(v===6?'six':'')+'"'+landAttr+' aria-label="Die showing '+v+'">'
    +Array.from({length:9},(_,i)=>'<span class="sl-pip '+(on.has(i)?'on':'')+'"></span>').join('')+'</div></div>';
}
function bgClearAnim(){
  bgAnimTimers.forEach(t=>clearTimeout(t));
  bgAnimTimers=[];bgAnimBusy=false;bgDieRolling=false;bgDieLanded=false;bgAnimGlide={};bgSlHopKey="";bgLudoAnimToks=null;bgLudoHopKey="";bgLudoCapKeys=new Set();bgLudoDieOwner="";
}
function bgSpinDieOnly(targetVal,onDone){
  bgClearAnim();
  bgAnimBusy=true;bgDieRolling=true;bgDieLanded=false;
  const delays=[45,52,62,76,94,118];
  let tick=0;
  const step=()=>{
    if(tick>=delays.length){
      bgDieRolling=false;bgDieVal=targetVal||1;bgDieLanded=true;bgDieAnimSeq++;bgAnimBusy=false;
      window.CHIF_SFX.play("diceLand",bgDieVal);
      if(navigator.vibrate)try{navigator.vibrate(targetVal===6?[24,20,38]:22)}catch(_){}
      queueDraw("bg",bgRender);
      if(onDone)bgAnimTimers.push(setTimeout(onDone,130));
      return;
    }
    let nextFace=(Math.random()*6|0)+1;
    if(nextFace===bgDieVal)nextFace=(nextFace%6)+1;
    bgDieVal=nextFace;
    window.CHIF_SFX.play("diceTick");
    queueDraw("bg",bgRender);
    bgAnimTimers.push(setTimeout(step,delays[tick++]));
  };
  step();
}
function bgPlayMoveAnim(move,truePositions,onDone){
  bgClearAnim();
  if(!move||!move.id){bgAnimPos={...(truePositions||{})};if(onDone)onDone();return}
  bgAnimMoveId=move.id;bgAnimBusy=true;bgDieRolling=true;bgDieLanded=false;bgSlHopKey="";
  bgAnimPos={...(truePositions||{})};bgAnimPos[move.actorKey]=move.from||0;
  const delays=[45,52,62,76,94,118];
  let rollTick=0;
  const rollSpin=()=>{
    if(rollTick>=delays.length){
      bgDieRolling=false;bgDieVal=move.roll||1;bgDieLanded=true;bgDieAnimSeq++;
      window.CHIF_SFX.play("diceLand",bgDieVal);
      if(navigator.vibrate)try{navigator.vibrate(move.roll===6?[24,20,38]:24)}catch(_){}
      queueDraw("bg",bgRender);startHops();return;
    }
    let nf=(Math.random()*6|0)+1;if(nf===bgDieVal)nf=(nf%6)+1;
    bgDieVal=nf;window.CHIF_SFX.play("diceTick");queueDraw("bg",bgRender);
    bgAnimTimers.push(setTimeout(rollSpin,delays[rollTick++]));
  };
  const path=Array.isArray(move.path)?move.path:[];
  const startHops=()=>{
    let idx=0;
    const nextHop=()=>{
      if(idx>=path.length){
        bgSlHopKey="";
        if(move.jumpTo&&move.jumpTo!==bgAnimPos[move.actorKey]){
          bgAnimTimers.push(setTimeout(()=>{
            bgAnimGlide={[move.actorKey]:move.jumpType||"ladder"};bgAnimPos={...bgAnimPos,[move.actorKey]:move.jumpTo};
            window.CHIF_SFX.play(move.jumpType==="ladder"?"ladder":"snake");
            if(navigator.vibrate)try{navigator.vibrate(move.jumpType==="ladder"?[30,30,50]:[90,40,90])}catch(_){}
            queueDraw("bg",bgRender);bgAnimTimers.push(setTimeout(finishAnim,580));
          },210));
        }else bgAnimTimers.push(setTimeout(finishAnim,220));
        return;
      }
      bgAnimGlide={};bgSlHopKey=move.actorKey;bgSlHopSeq++;
      bgAnimPos={...bgAnimPos,[move.actorKey]:path[idx]};
      window.CHIF_SFX.play("hop");
      if(navigator.vibrate)try{navigator.vibrate(10)}catch(_){}
      idx++;queueDraw("bg",bgRender);bgAnimTimers.push(setTimeout(nextHop,160));
    };
    bgAnimTimers.push(setTimeout(nextHop,170));
  };
  const finishAnim=()=>{
    bgAnimGlide={};bgSlHopKey="";bgAnimPos={...(truePositions||{})};bgAnimBusy=false;bgDieLanded=false;
    if(move.shifted)bgShiftBanner=Date.now();
    queueDraw("bg",bgRender);if(onDone)onDone();
  };
  rollSpin();
}
function bgPlayLudoAnim(move,trueTokens,nTok,onDone){
  bgClearAnim();
  if(!move||!move.id){bgLudoAnimToks=null;if(onDone)onDone();return}
  bgLudoMoveId=move.id;bgAnimBusy=true;bgLudoHopKey="";bgLudoCapKeys=new Set();bgLudoDieOwner=move.actorKey||"";
  const cloneMap=src=>{
    const out={};
    Object.keys(src||{}).forEach(k=>out[k]=ludoNormTokens(src[k],nTok));
    return out;
  };
  const work=cloneMap(move.prevTokens||trueTokens);
  if(!work[move.actorKey])work[move.actorKey]=ludoNormTokens(trueTokens?.[move.actorKey],nTok);
  work[move.actorKey][move.tokIdx]=move.from;
  bgLudoAnimToks=work;
  const path=Array.isArray(move.path)&&move.path.length?move.path:[move.to];
  const startWalk=()=>{
    let idx=0;
    const stepWalk=()=>{
      if(idx>=path.length){
        bgLudoHopKey="";
        const caps=Array.isArray(move.capturedList)?move.capturedList:[];
        if(caps.length){
          bgAnimTimers.push(setTimeout(()=>{
            const nextMap=cloneMap(bgLudoAnimToks);
            bgLudoCapKeys=new Set();
            caps.forEach(c=>{
              if(nextMap[c.key])nextMap[c.key][c.tokIdx]=-1;
              bgLudoCapKeys.add(c.key+":"+c.tokIdx);
            });
            bgLudoAnimToks=nextMap;
            window.CHIF_SFX.play("capture");
            if(navigator.vibrate)try{navigator.vibrate([40,25,65])}catch(_){}
            queueDraw("bg",bgRender);
            bgAnimTimers.push(setTimeout(finishLudo,400));
          },120));
        }else{
          bgAnimTimers.push(setTimeout(finishLudo,200));
        }
        return;
      }
      const nextMap=cloneMap(bgLudoAnimToks);
      nextMap[move.actorKey][move.tokIdx]=path[idx];
      bgLudoAnimToks=nextMap;
      bgLudoHopKey=move.actorKey+":"+move.tokIdx;
      bgLudoHopSeq++;
      window.CHIF_SFX.play("hop");
      if(navigator.vibrate)try{navigator.vibrate(10)}catch(_){}
      idx++;
      queueDraw("bg",bgRender);
      bgAnimTimers.push(setTimeout(stepWalk,158));
    };
    bgAnimTimers.push(setTimeout(stepWalk,move.spinDie?150:40));
  };
  const finishLudo=()=>{
    bgLudoAnimToks=null;bgLudoHopKey="";bgLudoCapKeys=new Set();bgLudoDieOwner="";bgAnimBusy=false;bgDieLanded=false;
    queueDraw("bg",bgRender);
    if(onDone)onDone();
  };
  if(move.spinDie){
    bgDieRolling=true;bgDieLanded=false;
    const delays=[45,52,62,76,94,118];
    let rt=0;
    const spin=()=>{
      if(rt>=delays.length){
        bgDieRolling=false;bgDieVal=move.roll||1;bgDieLanded=true;bgDieAnimSeq++;
        window.CHIF_SFX.play("diceLand",bgDieVal);
        if(navigator.vibrate)try{navigator.vibrate(move.roll===6?[24,20,38]:22)}catch(_){}
        queueDraw("bg",bgRender);startWalk();return;
      }
      let nf=(Math.random()*6|0)+1;if(nf===bgDieVal)nf=(nf%6)+1;
      bgDieVal=nf;window.CHIF_SFX.play("diceTick");queueDraw("bg",bgRender);
      bgAnimTimers.push(setTimeout(spin,delays[rt++]));
    };
    spin();
  }else{
    queueDraw("bg",bgRender);
    startWalk();
  }
}
function slComputeMove(startPos,roll,map){
  const max=(map.size||10)*(map.size||10),path=[];
  let cur=startPos||0,dir=1;
  for(let s=0;s<roll;s++){cur+=dir;if(cur>max){cur=max-1;dir=-1}path.push(cur)}
  const landed=path.length?path[path.length-1]:cur;
  let finalPos=landed,jumpType="",jumpTo=0;
  if(landed<max){
    const lad=(map.ladders||[]).find(x=>x[0]===landed),snk=(map.snakes||[]).find(x=>x[0]===landed);
    if(lad){finalPos=lad[1];jumpType="ladder";jumpTo=lad[1]}
    else if(snk){finalPos=snk[1];jumpType="snake";jumpTo=snk[1]}
  }
  return {from:startPos||0,roll,path,landed,finalPos,jumpType,jumpTo,won:finalPos===max};
}

// =========================================================================
// 2. LUDO ENGINE & RENDERER (2–4 PLAYERS)
// =========================================================================
function ludoSeatList(n){return n===2?[0,2]:n===3?[0,1,2]:[0,1,2,3]}
function ludoNormTokens(raw,nTok){
  return Array.from({length:nTok},(_,i)=>{const v=raw&&raw[i];return v===undefined||v===null?-1:+v});
}
function ludoValidMoves(tokArr,roll){
  const out=[];
  tokArr.forEach((p,i)=>{
    if(p===-1&&roll===6)out.push(i);
    else if(p>=0&&p<56&&p+roll<=56)out.push(i);
  });
  return out;
}
function ludoDistinctChoices(tokArr,valid){
  const seen=new Set();
  valid.forEach(i=>seen.add(tokArr[i]));
  return seen.size;
}
function ludoTokenXY(seat,prog,tokIdx){
  if(prog===-1){
    const [r,c]=LUDO_YARD_POS[seat][tokIdx%4];
    return {r,c,key:"y:"+seat+":"+tokIdx};
  }
  if(prog>=56){
    const [r,c]=LUDO_FINISH_POS[seat];
    return {r,c,key:"f:"+seat};
  }
  if(prog>=51){
    const [r,c]=LUDO_HOME_STRETCH[seat][prog-51];
    return {r:r+0.5,c:c+0.5,key:"h:"+seat+":"+prog};
  }
  const tIdx=(LUDO_STARTS[seat]+prog)%52;
  const [r,c]=LUDO_TRACK[tIdx];
  return {r:r+0.5,c:c+0.5,key:"t:"+tIdx};
}
function ludoApplyMove(allTokens,seatsMap,actorKey,tokIdx,roll,nTok,teams=null){
  const tokens={};
  Object.keys(seatsMap).forEach(k=>tokens[k]=ludoNormTokens(allTokens[k],nTok));
  const arr=tokens[actorKey],seat=seatsMap[actorKey],cur=arr[tokIdx];
  let nextPos=cur===-1?0:(cur+roll),captured=[],capturedList=[];
  const path=cur===-1?[0]:Array.from({length:Math.max(1,nextPos-cur)},(_,i)=>cur+1+i);
  arr[tokIdx]=nextPos;const myTeam=teams?trTeamNumOf(actorKey,teams):0;
  if(nextPos>=0&&nextPos<=50){
    const tIdx=(LUDO_STARTS[seat]+nextPos)%52;
    if(!LUDO_SAFE.has(tIdx)){
      Object.keys(seatsMap).forEach(otherKey=>{
        if(otherKey===actorKey)return;
        if(myTeam&&trTeamNumOf(otherKey,teams)===myTeam)return;
        const oSeat=seatsMap[otherKey],oArr=tokens[otherKey];
        oArr.forEach((op,oi)=>{
          if(op>=0&&op<=50&&((LUDO_STARTS[oSeat]+op)%52)===tIdx){
            oArr[oi]=-1;
            captured.push(otherKey);
            capturedList.push({key:otherKey,tokIdx:oi,fromProg:op});
          }
        });
      });
    }
  }
  const reachedHome=nextPos===56;
  const won=arr.every(p=>p===56);
  return {tokens,from:cur,to:nextPos,path,captured,capturedList,reachedHome,won};
}
function ludoBoardHtml(playerMeta,tokensMap,seatsMap,nTok,activeKey,movableSet,highlightKey){
  // Build 15x15 cells (skipping 4 yards & center 3x3)
  const isYard=(r,c)=>(r<6&&c<6)||(r<6&&c>8)||(r>8&&c<6)||(r>8&&c>8);
  const isCenter=(r,c)=>r>=6&&r<=8&&c>=6&&c<=8;
  const homeCellColor=(r,c)=>{
    if(r===7&&c>=1&&c<=5)return "c0";
    if(c===7&&r>=1&&r<=5)return "c1";
    if(r===7&&c>=9&&c<=13)return "c2";
    if(c===7&&r>=9&&r<=13)return "c3";
    return "";
  };
  const startCell=(r,c)=>r===6&&c===1?"c0":r===1&&c===8?"c1":r===8&&c===13?"c2":r===13&&c===6?"c3":"";
  const starCell=(r,c)=>(r===2&&c===6)||(r===6&&c===12)||(r===12&&c===8)||(r===8&&c===2);
  const entryArrow=(r,c)=>r===7&&c===0?{cls:"entry-c0",ch:"→"}:r===0&&c===7?{cls:"entry-c1",ch:"↓"}:r===7&&c===14?{cls:"entry-c2",ch:"←"}:r===14&&c===7?{cls:"entry-c3",ch:"↑"}:null;
  const seatOwner={};
  playerMeta.forEach(pm=>{seatOwner[seatsMap[pm.key]]=pm});
  const choosing=movableSet&&movableSet.size>0;
  let gridHtml="";
  // 4 corner yards
  for(let s=0;s<4;s++){
    const owner=seatOwner[s];
    const isAct=owner&&owner.key===activeKey;
    const isMineYard=owner&&owner.key===highlightKey;
    gridHtml+='<div class="ld-yard c'+s+(owner?'':' inactive')+(isAct?' active-yard':'')+(isMineYard?' my-yard':'')+'">'
      +'<div class="ld-yard-inner"><span class="ld-yard-dot"></span><span class="ld-yard-dot"></span><span class="ld-yard-dot"></span><span class="ld-yard-dot"></span></div></div>';
  }
  // Center 3x3 finish triangles (matching vibrant Ludo King colors)
  gridHtml+='<div class="ld-center"><svg viewBox="0 0 100 100" preserveAspectRatio="none">'
    +'<polygon points="0,0 50,50 0,100" fill="#e52437"/>'
    +'<polygon points="0,0 100,0 50,50" fill="#05a84e"/>'
    +'<polygon points="100,0 100,100 50,50" fill="#ffd014"/>'
    +'<polygon points="0,100 100,100 50,50" fill="#1084e8"/>'
    +'<line x1="0" y1="0" x2="100" y2="100" stroke="#ffffffaa" stroke-width="1.5"/>'
    +'<line x1="100" y1="0" x2="0" y2="100" stroke="#ffffffaa" stroke-width="1.5"/>'
    +'</svg><span class="ld-center-ico">🏆</span></div>';
  // Path & home-stretch cells
  for(let r=0;r<15;r++){
    for(let c=0;c<15;c++){
      if(isYard(r,c)||isCenter(r,c))continue;
      const sc=startCell(r,c),hc=homeCellColor(r,c),st=starCell(r,c),ea=entryArrow(r,c);
      const cls="ld-cell "+(sc||hc||(st?"safe":""))+(ea?" "+ea.cls:"");
      const txt=sc?"★":st?"☆":ea?ea.ch:"";
      gridHtml+='<div class="'+cls+'" style="grid-row:'+(r+1)+';grid-column:'+(c+1)+'">'+txt+'</div>';
    }
  }
  // Collect token placements & stack offsets
  const allToks=[],groups={};
  playerMeta.forEach(pm=>{
    const seat=seatsMap[pm.key],arr=ludoNormTokens(tokensMap[pm.key],nTok);
    arr.forEach((prog,ti)=>{
      const pos=ludoTokenXY(seat,prog,ti);
      const item={key:pm.key,seat,ti,prog,r:pos.r,c:pos.c,gkey:pos.key,isMine:pm.key===highlightKey,movable:pm.key===activeKey&&movableSet.has(ti)};
      allToks.push(item);
      (groups[pos.key]||(groups[pos.key]=[])).push(item);
    });
  });
  const offs=[[-1.25,-1.1],[1.25,-1.1],[-1.25,1.1],[1.25,1.1]];
  const toksHtml=allToks.map(t=>{
    const grp=groups[t.gkey]||[t],gi=grp.indexOf(t);
    const off=grp.length>1?(offs[gi%4]||[0,0]):[0,0];
    const lp=(t.c/15*100+off[0]).toFixed(2),tp=(t.r/15*100+off[1]).toFixed(2);
    const tId=t.key+":"+t.ti;
    const isHop=bgLudoHopKey===tId&&bgLudoHopSeq>0;
    const isCapRet=bgLudoCapKeys.has(tId);
    const dimCls=choosing&&!t.movable?" dimmed":"";
    const bodyAnim=isHop?(' data-anim-key="ldhop:'+tId+':'+bgLudoHopSeq+'"'):'';
    return '<button type="button" class="ld-tok c'+t.seat+(t.prog===56?' done':'')+(t.isMine?' mine':'')+(isHop?' hopping':'')+(isCapRet?' cap-return':'')+(t.movable?' movable':'')+dimCls+'" style="left:'+lp+'%;top:'+tp+'%" '
      +(t.movable?'data-bg="ludo-tok" data-v="'+t.ti+'"':'disabled')+' aria-label="Token '+(t.ti+1)+'">'
      +'<span class="ld-tok-body'+(isHop?' hop':'')+'"'+bodyAnim+'>'+(t.ti+1)+'</span></button>';
  }).join('');
  return '<div class="ld-board"><div class="ld-grid">'+gridHtml+'</div><div class="ld-tokens-layer">'+toksHtml+'</div></div>';
}

// =========================================================================
// 3. CONNECT 4 ENGINE & RENDERER (2 PLAYERS)
// =========================================================================
function c4Drop(boardStr,col,pieceChar){
  const arr=boardStr.split("");
  let row=-1;
  for(let r=5;r>=0;r--){
    if(arr[r*7+col]==="0"){row=r;break}
  }
  if(row<0)return null;
  const idx=row*7+col;
  arr[idx]=pieceChar;
  const nextBoard=arr.join("");
  // Check 4-in-a-row from (row, col)
  const dirs=[[0,1],[1,0],[1,1],[1,-1]];
  let winCells=null;
  for(const [dr,dc] of dirs){
    const line=[idx];
    for(const s of [-1,1]){
      let rr=row+dr*s,cc=col+dc*s;
      while(rr>=0&&rr<6&&cc>=0&&cc<7&&arr[rr*7+cc]===pieceChar){
        line.push(rr*7+cc);rr+=dr*s;cc+=dc*s;
      }
    }
    if(line.length>=4){winCells=line;break}
  }
  const draw=!winCells&&!nextBoard.includes("0");
  return {board:nextBoard,row,col,idx,winCells,draw};
}
function c4WinDirLabel(winCells){
  if(!Array.isArray(winCells)||winCells.length<2)return "4 in a Row";
  const sorted=[...winCells].sort((a,b)=>(a%7)-(b%7)||(Math.floor(a/7)-Math.floor(b/7)));
  const r0=Math.floor(sorted[0]/7),c0=sorted[0]%7;
  const r1=Math.floor(sorted[sorted.length-1]/7),c1=sorted[sorted.length-1]%7;
  const cnt=winCells.length;
  if(r0===r1)return cnt+" in a Row (Horizontal)";
  if(c0===c1)return cnt+" in a Row (Vertical)";
  return cnt+" in a Row (Diagonal)";
}
function c4BoardHtml(boardStr,canPlay,activeSeat,lastIdx,winCells,dealId){
  const hasWin=Array.isArray(winCells)&&winCells.length>=4;
  const winSet=new Set(hasWin?winCells:[]);
  const arrows=Array.from({length:7},(_,c)=>{
    const open=boardStr[c]==="0";
    return '<button type="button" class="c4-arrow '+(activeSeat===0?'p1':'p2')+'" data-bg="c4-col" data-v="'+c+'" '+(!canPlay||!open?'disabled':'')+' aria-label="Drop column '+(c+1)+'">▼</button>';
  }).join('');
  const cells=Array.from({length:42},(_,i)=>{
    const col=i%7,v=boardStr[i]||"0",openCol=boardStr[col]==="0";
    const row=Math.floor(i/7),isW=winSet.has(i);
    const disc=v==="0"?'':'<span class="c4-disc '+(v==="1"?'p1':'p2')+(i===lastIdx?' drop':'')+(isW?' win':(hasWin?' dim':''))+'" style="--drop-rows:'+(row+1)+'" data-anim-key="c4:'+dealId+':'+i+':'+v+'"></span>';
    return '<button type="button" class="c4-slot" data-bg="c4-col" data-v="'+col+'" '+(!canPlay||!openCol?'disabled':'')+' aria-label="Column '+(col+1)+'">'+disc+'</button>';
  }).join('');
  let winSvg="";
  if(hasWin){
    const sorted=[...winCells].sort((a,b)=>(a%7)-(b%7)||(Math.floor(a/7)-Math.floor(b/7)));
    const a=sorted[0],b=sorted[sorted.length-1];
    const x1=(a%7)*100+50,y1=Math.floor(a/7)*100+50;
    const x2=(b%7)*100+50,y2=Math.floor(b/7)*100+50;
    winSvg='<svg class="c4-win-svg" viewBox="0 0 700 600" preserveAspectRatio="none" aria-hidden="true">'
      +'<line class="bg-win-beam-glow" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke-width="24" data-anim-key="c4line:'+dealId+'"/>'
      +'<line class="bg-win-beam-core" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke-width="10" data-anim-key="c4linec:'+dealId+'"/>'
      +'</svg>';
  }
  return '<div class="c4-arrows">'+arrows+'</div><div class="c4-board"><div class="c4-grid-wrap"><div class="c4-grid">'+cells+'</div>'+winSvg+'</div></div>';
}

// =========================================================================
// 4. TIC-TAC-TOE ENGINE & RENDERER (2 PLAYERS · CLASSIC OR INFINITY)
// =========================================================================
function tttCheckWin(boardStr){
  for(const line of TTT_LINES){
    const a=boardStr[line[0]];
    if(a!=="0"&&a===boardStr[line[1]]&&a===boardStr[line[2]])return {winner:a==="1"?0:1,line};
  }
  return null;
}
function tttApplyMove(boardStr,queues,seat,idx,infinity){
  if(idx<0||idx>8||boardStr[idx]!=="0")return null;
  const arr=boardStr.split("");
  const q0=Array.isArray(queues?.[0])?[...queues[0]]:[],q1=Array.isArray(queues?.[1])?[...queues[1]]:[];
  const myQ=seat===0?q0:q1;
  let removedIdx=-1;
  if(infinity&&myQ.length>=3){
    removedIdx=myQ.shift();
    arr[removedIdx]="0";
  }
  arr[idx]=seat===0?"1":"2";
  myQ.push(idx);
  const nextBoard=arr.join("");
  const w=tttCheckWin(nextBoard);
  const draw=!w&&!infinity&&!nextBoard.includes("0");
  return {board:nextBoard,queues:{0:q0,1:q1},removedIdx,winLine:w?w.line:null,won:Boolean(w),draw};
}
function tttWinDirLabel(winLine){
  if(!Array.isArray(winLine)||winLine.length<3)return "3 in a Row";
  const r0=Math.floor(winLine[0]/3),c0=winLine[0]%3;
  const r2=Math.floor(winLine[2]/3),c2=winLine[2]%3;
  if(r0===r2)return "3 in a Row (Horizontal)";
  if(c0===c2)return "3 in a Row (Vertical)";
  return "3 in a Row (Diagonal)";
}
function tttBoardHtml(boardStr,canPlay,winLine,fadingIdx,dealId){
  const hasWin=Array.isArray(winLine)&&winLine.length>=3;
  const winSet=new Set(hasWin?winLine:[]);
  let winSvg="";
  if(hasWin){
    const a=winLine[0],b=winLine[winLine.length-1];
    const x1=(a%3)*100+50,y1=Math.floor(a/3)*100+50;
    const x2=(b%3)*100+50,y2=Math.floor(b/3)*100+50;
    winSvg='<svg class="ttt-win-svg" viewBox="0 0 300 300" preserveAspectRatio="none" aria-hidden="true">'
      +'<line class="bg-win-beam-glow" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke-width="18" data-anim-key="tttline:'+dealId+'"/>'
      +'<line class="bg-win-beam-core" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke-width="7" data-anim-key="tttlinec:'+dealId+'"/>'
      +'</svg>';
  }
  return '<div class="ttt-board">'+Array.from({length:9},(_,i)=>{
    const v=boardStr[i]||"0",isFade=fadingIdx===i&&v!=="0",isWin=winSet.has(i);
    const mark=v==="1"?'<span class="ttt-mark x" data-anim-key="ttt:'+dealId+':'+i+':1">✕</span>':v==="2"?'<span class="ttt-mark o" data-anim-key="ttt:'+dealId+':'+i+':2">◯</span>':'';
    return '<button type="button" class="ttt-cell '+(isWin?'win ':(hasWin?'dim ':''))+(isFade?'fading ':'')+'" data-bg="ttt-cell" data-v="'+i+'" '+(!canPlay||v!=="0"?'disabled':'')+' aria-label="Square '+(i+1)+'">'
      +mark+(isFade?'<span class="ttt-fade-tag">NEXT OUT</span>':'')+'</button>';
  }).join('')+winSvg+'</div>';
}

// =========================================================================
// 5. DRAUGHTS / CHECKERS ENGINE & RENDERER (2 PLAYERS · 8x8)
// =========================================================================
function drInitialBoard(){
  const a=Array(64).fill(".");
  for(let r=0;r<8;r++){
    for(let c=0;c<8;c++){
      if((r+c)%2===1){
        if(r<3)a[r*8+c]="w";
        else if(r>4)a[r*8+c]="r";
      }
    }
  }
  return a.join("");
}
function drOwner(ch){return ch==="r"||ch==="R"?0:(ch==="w"||ch==="W"?1:-1)}
function drIsKing(ch){return ch==="R"||ch==="W"}
function drDirs(ch){
  if(ch==="r")return [[-1,-1],[-1,1]];
  if(ch==="w")return [[1,-1],[1,1]];
  if(ch==="R"||ch==="W")return [[-1,-1],[-1,1],[1,-1],[1,1]];
  return [];
}
function drCapturesFrom(b,idx,side){
  const ch=b[idx];if(drOwner(ch)!==side)return [];
  const r=Math.floor(idx/8),c=idx%8,out=[];
  for(const [dr,dc] of drDirs(ch)){
    const mr=r+dr,mc=c+dc,tr=r+dr*2,tc=c+dc*2;
    if(tr>=0&&tr<8&&tc>=0&&tc<8){
      const mid=mr*8+mc,to=tr*8+tc;
      if(drOwner(b[mid])===(1-side)&&b[to]===".")out.push({from:idx,to,cap:mid});
    }
  }
  return out;
}
function drSimpleFrom(b,idx,side){
  const ch=b[idx];if(drOwner(ch)!==side)return [];
  const r=Math.floor(idx/8),c=idx%8,out=[];
  for(const [dr,dc] of drDirs(ch)){
    const tr=r+dr,tc=c+dc;
    if(tr>=0&&tr<8&&tc>=0&&tc<8&&b[tr*8+tc]===".")out.push({from:idx,to:tr*8+tc,cap:-1});
  }
  return out;
}
function drLegalMoves(b,side,chainIdx=-1){
  if(chainIdx>=0)return drCapturesFrom(b,chainIdx,side);
  const caps=[];
  for(let i=0;i<64;i++)if(drOwner(b[i])===side)caps.push(...drCapturesFrom(b,i,side));
  if(caps.length)return caps;
  const moves=[];
  for(let i=0;i<64;i++)if(drOwner(b[i])===side)moves.push(...drSimpleFrom(b,i,side));
  return moves;
}
function drApplyMove(b,side,from,to,chainIdx=-1){
  const legal=drLegalMoves(b,side,chainIdx);
  const mv=legal.find(m=>m.from===from&&m.to===to);
  if(!mv)return null;
  const arr=b.split(""),piece=arr[mv.from];
  arr[mv.from]=".";arr[mv.to]=piece;
  if(mv.cap>=0)arr[mv.cap]=".";
  const toRow=Math.floor(mv.to/8);
  let promoted=false;
  if(piece==="r"&&toRow===0){arr[mv.to]="R";promoted=true}
  if(piece==="w"&&toRow===7){arr[mv.to]="W";promoted=true}
  const nextBoard=arr.join("");
  let nextSide=1-side,nextChain=-1,moreJump=false;
  if(mv.cap>=0&&!promoted){
    const follow=drCapturesFrom(nextBoard,mv.to,side);
    if(follow.length>0){nextSide=side;nextChain=mv.to;moreJump=true}
  }
  let won=false;
  if(!moreJump){
    const oppMoves=drLegalMoves(nextBoard,nextSide,-1);
    if(oppMoves.length===0)won=true;
  }
  return {board:nextBoard,captured:mv.cap>=0,promoted,moreJump,nextSide,nextChain,won,from:mv.from,to:mv.to};
}
function drCountPieces(b){
  let p0=0,p1=0;
  for(let i=0;i<64;i++){const o=drOwner(b[i]);if(o===0)p0++;else if(o===1)p1++}
  return [p0,p1];
}
function drBoardHtml(boardStr,canPlay,activeSide,chainIdx,lastMove,flipped,dealId,moveNo){
  const legal=canPlay?drLegalMoves(boardStr,activeSide,chainIdx):[];
  const movableFrom=new Set(legal.map(m=>m.from));
  const sel=(canPlay&&chainIdx>=0)?chainIdx:(canPlay&&movableFrom.has(bgDrSel)?bgDrSel:-1);
  const targets=new Map();
  if(sel>=0)legal.filter(m=>m.from===sel).forEach(m=>targets.set(m.to,m.cap>=0));
  const lastSet=new Set(lastMove?[lastMove.from,lastMove.to]:[]);
  let glideTo=-1,glideDx=0,glideDy=0,isJump=false;
  if(lastMove&&lastMove.to>=0&&lastMove.from>=0){
    glideTo=lastMove.to;
    const fr=Math.floor(lastMove.from/8),fc=lastMove.from%8,tr=Math.floor(lastMove.to/8),tc=lastMove.to%8;
    const vfr=flipped?(7-fr):fr,vfc=flipped?(7-fc):fc,vtr=flipped?(7-tr):tr,vtc=flipped?(7-tc):tc;
    glideDx=(vfc-vtc)*100;glideDy=(vfr-vtr)*100;
    isJump=Math.abs(fr-tr)>=2;
  }
  let html="";
  for(let vr=0;vr<8;vr++){
    for(let vc=0;vc<8;vc++){
      const r=flipped?(7-vr):vr,c=flipped?(7-vc):vc,idx=r*8+c;
      const dark=(r+c)%2===1,ch=boardStr[idx]||".",ow=drOwner(ch);
      const isTarget=targets.has(idx),isCapTarget=targets.get(idx)===true;
      const isSelectable=canPlay&&movableFrom.has(idx);
      const clickable=isTarget||isSelectable;
      const isWinSq=!canPlay&&lastMove&&idx===lastMove.to;
      const sqCls="dr-sq "+(dark?"dark ":"light ")+(isWinSq?"win-sq ":(lastSet.has(idx)?"last ":""))+(isTarget?(isCapTarget?"cap-target target ":"target "):"")+(clickable?"clickable":"");
      const isGlide=idx===glideTo&&ow>=0;
      const glideAttr=isGlide?(' style="--dx:'+glideDx+'%;--dy:'+glideDy+'%" data-anim-key="drmv:'+(dealId||0)+':'+(moveNo||0)+'"'):'';
      const pieceHtml=ow>=0?'<span class="dr-piece p'+ow+(drIsKing(ch)?' king':'')+(idx===sel?' sel':isSelectable?' can-move':'')+(isGlide?(isJump?' dr-jump':' dr-glide'):'')+'"'+glideAttr+'>'+(drIsKing(ch)?'👑':'')+'</span>':'';
      html+='<button type="button" class="'+sqCls+'" '+(clickable?'data-bg="dr-sq" data-v="'+idx+'"':'disabled')+' aria-label="Square '+r+','+c+'">'+pieceHtml+'</button>';
    }
  }
  return '<div class="dr-board">'+html+'</div>';
}


// =========================================================================
// 6. CHESS ENGINE, STAUNTON SVG RENDERER, AI OPPONENT & ELO RANKS
// =========================================================================
const CH_INIT="rnbqkbnrpppppppp................................PPPPPPPPRNBQKBNR";
const CH_VAL={p:100,n:320,b:330,r:500,q:900,k:20000};
const CH_CAP_GLYPH={p:"♟",n:"♞",b:"♝",r:"♜",q:"♛",k:"♚"};
const CH_AI_LEVELS={
  easy:{id:"easy",name:"Easy AI",elo:800,depth:1,noise:95,desc:"Relaxed · Good for casual games"},
  medium:{id:"medium",name:"Medium AI",elo:1150,depth:2,noise:24,desc:"Balanced · Punishes blunders"},
  hard:{id:"hard",name:"Hard AI",elo:1450,depth:3,noise:4,desc:"Sharp · Tactical & solid"}
};
const CH_PST={
  p:[0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,27,27,10,5,5,0,0,0,24,24,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-22,-22,10,10,5,0,0,0,0,0,0,0,0],
  n:[-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,5,5,0,-20,-40,-30,5,12,16,16,12,5,-30,-30,5,16,22,22,16,5,-30,-30,0,16,22,22,16,0,-30,-30,5,12,16,16,12,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
  b:[-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,8,12,12,8,0,-10,-10,5,8,12,12,8,5,-10,-10,0,12,12,12,12,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
  r:[0,0,0,0,0,0,0,0,6,10,10,10,10,10,10,6,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,2,8,8,2,0,0],
  q:[-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
  k:[-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,32,12,0,0,12,32,20]
};
function chPieceSvg(ch){
  if(!ch||ch===".")return "";
  const isW=ch>="A"&&ch<="Z",t=ch.toLowerCase();
  const fill=isW?"#fffdf7":"#1c1a29",str=isW?"#221c35":"#f3e3b8",det=isW?"#221c35":"#e9d294";
  const shapes={
    p:'<circle cx="22.5" cy="14" r="5.5"/><path d="M16 23c1.5-2.5 3-3.5 6.5-3.5s5 1 6.5 3.5c-2 2-3.5 4.5-3.5 8h-6c0-3.5-1.5-6-3.5-8z"/><path d="M12 36c0-3 4.5-5 10.5-5s10.5 2 10.5 5v2.5H12V36z"/>',
    r:'<path d="M11 36h23v3H11zm2-3h19v3H13zm2-17h15v17H15zm-3-6h4v3h3v-3h7v3h3v-3h4v6H12z"/>',
    n:'<path d="M12 36h21v3H12zm2-3c1-6 4-9 6-12-3 1-6 2-8 1-1.5-.8-1-3 .5-4.5l4.5-4.5c-.5-2 .5-4 2-5 1.5 1 2.5 2.5 3 4 4.5.5 8 4 9.5 9.5 1.5 5 .5 8.5-.5 11.5H14z"/><circle cx="19" cy="15.5" r="1.4" fill="'+det+'" stroke="none"/>',
    b:'<circle cx="22.5" cy="8.5" r="2.7"/><path d="M16 28c-1.5-5 1.5-11.5 6.5-16.5 5 5 8 11.5 6.5 16.5H16z"/><path d="M14 32h17v3H14zm-2 4h21v3H12z"/><path d="M22.5 16v6M19.5 19h6" fill="none" stroke="'+det+'" stroke-width="2" stroke-linecap="round"/>',
    q:'<circle cx="8" cy="13" r="2.2"/><circle cx="15" cy="9.5" r="2.2"/><circle cx="22.5" cy="8" r="2.4"/><circle cx="30" cy="9.5" r="2.2"/><circle cx="37" cy="13" r="2.2"/><path d="M10 16l5 14h15l5-14-6 9-6.5-12-6.5 12-6-9z"/><path d="M13 31h19v3H13zm-1.5 4.5h22v3h-22z"/>',
    k:'<path d="M22.5 6v8M18.5 9.5h8" fill="none" stroke="'+str+'" stroke-width="2.6" stroke-linecap="round"/><path d="M12 24c-2-5 1-9.5 5.5-9.5 2.5 0 4 1.5 5 3.5 1-2 2.5-3.5 5-3.5 4.5 0 7.5 4.5 5.5 9.5l-3 7H15l-3-7z"/><path d="M13 32h19v3H13zm-1.5 4h22v3h-22z"/>'
  };
  return '<svg viewBox="0 0 45 45" aria-hidden="true"><g fill="'+fill+'" stroke="'+str+'" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round">'+(shapes[t]||"")+'</g></svg>';
}
const chSide=ch=>!ch||ch==="."?-1:(ch>="A"&&ch<="Z"?0:1);
const chSqName=sq=>"abcdefgh"[sq%8]+(8-Math.floor(sq/8));
function chAttacked(b,sq,bySide){
  const r=Math.floor(sq/8),c=sq%8;
  // Pawns attacking sq
  const pr=bySide===0?r+1:r-1,pawnCh=bySide===0?"P":"p";
  if(pr>=0&&pr<8){
    if(c>0&&b[pr*8+c-1]===pawnCh)return true;
    if(c<7&&b[pr*8+c+1]===pawnCh)return true;
  }
  // Knights
  const knCh=bySide===0?"N":"n";
  for(const [dr,dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]){
    const nr=r+dr,nc=c+dc;
    if(nr>=0&&nr<8&&nc>=0&&nc<8&&b[nr*8+nc]===knCh)return true;
  }
  // King
  const kgCh=bySide===0?"K":"k";
  for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){
    if(!dr&&!dc)continue;
    const nr=r+dr,nc=c+dc;
    if(nr>=0&&nr<8&&nc>=0&&nc<8&&b[nr*8+nc]===kgCh)return true;
  }
  // Sliding: Bishops / Queens
  const bCh=bySide===0?"B":"b",qCh=bySide===0?"Q":"q",rCh=bySide===0?"R":"r";
  for(const [dr,dc] of [[-1,-1],[-1,1],[1,-1],[1,1]]){
    let nr=r+dr,nc=c+dc;
    while(nr>=0&&nr<8&&nc>=0&&nc<8){
      const ch=b[nr*8+nc];
      if(ch!=="."){if(ch===bCh||ch===qCh)return true;break}
      nr+=dr;nc+=dc;
    }
  }
  // Sliding: Rooks / Queens
  for(const [dr,dc] of [[-1,0],[1,0],[0,-1],[0,1]]){
    let nr=r+dr,nc=c+dc;
    while(nr>=0&&nr<8&&nc>=0&&nc<8){
      const ch=b[nr*8+nc];
      if(ch!=="."){if(ch===rCh||ch===qCh)return true;break}
      nr+=dr;nc+=dc;
    }
  }
  return false;
}
function chKingSq(b,side){return b.indexOf(side===0?"K":"k")}
function chInCheck(b,side){const k=chKingSq(b,side);return k>=0&&chAttacked(b,k,1-side)}
function chSimBoard(b,mv){
  const arr=b.split(""),piece=arr[mv.from];
  arr[mv.from]=".";
  if(mv.special==="ep"){
    const capSq=(Math.floor(mv.from/8))*8+(mv.to%8);
    arr[capSq]=".";
  }else if(mv.special==="cK"){
    const row=Math.floor(mv.from/8);
    arr[row*8+5]=arr[row*8+7];arr[row*8+7]=".";
  }else if(mv.special==="cQ"){
    const row=Math.floor(mv.from/8);
    arr[row*8+3]=arr[row*8+0];arr[row*8+0]=".";
  }
  arr[mv.to]=mv.promo?mv.promo:piece;
  return arr.join("");
}
function chLegalMoves(b,side,castling="",ep=-1){
  const out=[],opp=1-side;
  const addIfLegal=mv=>{
    const nb=chSimBoard(b,mv);
    if(!chInCheck(nb,side))out.push(mv);
  };
  for(let i=0;i<64;i++){
    const ch=b[i];if(chSide(ch)!==side)continue;
    const t=ch.toLowerCase(),r=Math.floor(i/8),c=i%8;
    if(t==="p"){
      const dir=side===0?-1:1,startR=side===0?6:1,promoR=side===0?0:7;
      const r1=r+dir;
      if(r1>=0&&r1<8){
        const to1=r1*8+c;
        if(b[to1]==="."){
          if(r1===promoR)addIfLegal({from:i,to:to1,cap:false,promo:side===0?"Q":"q",isPromo:true});
          else{
            addIfLegal({from:i,to:to1,cap:false});
            const r2=r+dir*2,to2=r2*8+c;
            if(r===startR&&b[to2]===".")addIfLegal({from:i,to:to2,cap:false,special:"dp"});
          }
        }
        for(const dc of [-1,1]){
          const nc=c+dc;if(nc<0||nc>7)continue;
          const toC=r1*8+nc;
          if(chSide(b[toC])===opp){
            if(r1===promoR)addIfLegal({from:i,to:toC,cap:true,promo:side===0?"Q":"q",isPromo:true});
            else addIfLegal({from:i,to:toC,cap:true});
          }else if(toC===ep){
            addIfLegal({from:i,to:toC,cap:true,special:"ep"});
          }
        }
      }
    }else if(t==="n"){
      for(const [dr,dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]){
        const nr=r+dr,nc=c+dc;if(nr<0||nr>7||nc<0||nc>7)continue;
        const to=nr*8+nc,s=chSide(b[to]);
        if(s!==side)addIfLegal({from:i,to,cap:s===opp});
      }
    }else if(t==="b"||t==="r"||t==="q"){
      const dirs=t==="b"?[[-1,-1],[-1,1],[1,-1],[1,1]]:t==="r"?[[-1,0],[1,0],[0,-1],[0,1]]:[[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]];
      for(const [dr,dc] of dirs){
        let nr=r+dr,nc=c+dc;
        while(nr>=0&&nr<8&&nc>=0&&nc<8){
          const to=nr*8+nc,s=chSide(b[to]);
          if(s===side)break;
          addIfLegal({from:i,to,cap:s===opp});
          if(s===opp)break;
          nr+=dr;nc+=dc;
        }
      }
    }else if(t==="k"){
      for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){
        if(!dr&&!dc)continue;
        const nr=r+dr,nc=c+dc;if(nr<0||nr>7||nc<0||nc>7)continue;
        const to=nr*8+nc,s=chSide(b[to]);
        if(s!==side)addIfLegal({from:i,to,cap:s===opp});
      }
      // Castling
      const base=side===0?56:0;
      if(i===base+4&&!chInCheck(b,side)){
        if(castling.includes(side===0?"K":"k")&&b[base+5]==="."&&b[base+6]==="."&&b[base+7]===(side===0?"R":"r")&&!chAttacked(b,base+5,opp)&&!chAttacked(b,base+6,opp)){
          addIfLegal({from:i,to:base+6,cap:false,special:"cK"});
        }
        if(castling.includes(side===0?"Q":"q")&&b[base+1]==="."&&b[base+2]==="."&&b[base+3]==="."&&b[base+0]===(side===0?"R":"r")&&!chAttacked(b,base+3,opp)&&!chAttacked(b,base+2,opp)){
          addIfLegal({from:i,to:base+2,cap:false,special:"cQ"});
        }
      }
    }
  }
  return out;
}
function chInsufficient(b){
  const pieces=[];
  for(let i=0;i<64;i++){const ch=b[i];if(ch!=="."&&ch!=="K"&&ch!=="k")pieces.push(ch.toLowerCase())}
  if(pieces.length===0)return true;
  if(pieces.length===1&&(pieces[0]==="b"||pieces[0]==="n"))return true;
  return false;
}
function chApplyMove(stateObj,from,to,promoChoice="q"){
  const b=stateObj.board||CH_INIT,side=stateObj.turnIdx|0,castling=stateObj.castling||"",ep=stateObj.ep==null?-1:+stateObj.ep;
  const legal=chLegalMoves(b,side,castling,ep);
  const mv=legal.find(m=>m.from===from&&m.to===to);
  if(!mv)return null;
  const piece=b[from];
  let promoChar=null;
  if(mv.isPromo){
    const clean=["q","r","b","n"].includes(String(promoChoice||"q").toLowerCase())?String(promoChoice).toLowerCase():"q";
    promoChar=side===0?clean.toUpperCase():clean;
  }
  const execMv={...mv,promo:promoChar};
  const nextBoard=chSimBoard(b,execMv);
  let capPiece=mv.special==="ep"?(side===0?"p":"P"):(b[to]!=="."?b[to]:"");
  // Update castling rights
  let nextCast=castling;
  if(piece==="K")nextCast=nextCast.replace(/[KQ]/g,"");
  if(piece==="k")nextCast=nextCast.replace(/[kq]/g,"");
  if(from===63||to===63)nextCast=nextCast.replace("K","");
  if(from===56||to===56)nextCast=nextCast.replace("Q","");
  if(from===7||to===7)nextCast=nextCast.replace("k","");
  if(from===0||to===0)nextCast=nextCast.replace("q","");
  const nextEp=mv.special==="dp"?((from+to)>>1):-1;
  const halfMove=(piece.toLowerCase()==="p"||capPiece)?0:((+stateObj.halfMove||0)+1);
  const captured={0:[...(stateObj.captured?.[0]||[])],1:[...(stateObj.captured?.[1]||[])]};
  if(capPiece)captured[side].push(capPiece.toLowerCase());
  const nextSide=1-side;
  const inCheck=chInCheck(nextBoard,nextSide);
  const oppMoves=chLegalMoves(nextBoard,nextSide,nextCast,nextEp);
  let status="playing",winnerSide=null,drawReason="";
  if(oppMoves.length===0){
    if(inCheck){status="checkmate";winnerSide=side}
    else{status="draw";drawReason="Stalemate"}
  }else if(chInsufficient(nextBoard)){
    status="draw";drawReason="Insufficient material";
  }else if(halfMove>=100){
    status="draw";drawReason="50-move rule";
  }
  return {
    board:nextBoard,castling:nextCast,ep:nextEp,halfMove,captured,
    nextSide,inCheck,status,winnerSide,drawReason,capPiece,promoChar,
    lastMove:{from,to,piece,cap:capPiece,special:mv.special||"",promo:promoChar||"",moveNo:(+stateObj.moveNo||0)+1}
  };
}
function chEvalBoard(b){
  let score=0;
  for(let i=0;i<64;i++){
    const ch=b[i];if(ch===".")continue;
    const isW=ch>="A"&&ch<="Z",t=ch.toLowerCase();
    const pstIdx=isW?i:((7-Math.floor(i/8))*8+(i%8));
    const v=(CH_VAL[t]||0)+(CH_PST[t]?.[pstIdx]||0);
    score+=isW?v:-v;
  }
  return score;
}
function chPickAiMove(stateObj,levelId="medium"){
  const lvl=CH_AI_LEVELS[levelId]||CH_AI_LEVELS.medium;
  const b=stateObj.board||CH_INIT,side=stateObj.turnIdx|0,castling=stateObj.castling||"",ep=stateObj.ep==null?-1:+stateObj.ep;
  const moves=chLegalMoves(b,side,castling,ep);
  if(!moves.length)return null;
  const scoreMvOrder=mv=>(mv.cap?10*(CH_VAL[b[mv.to]?.toLowerCase()]||100)-(CH_VAL[b[mv.from]?.toLowerCase()]||0):0)+(mv.isPromo?800:0);
  moves.sort((a,b2)=>scoreMvOrder(b2)-scoreMvOrder(a));
  const nextCastOf=(cStr,board,mv)=>{
    let nc=cStr,p=board[mv.from];
    if(p==="K")nc=nc.replace(/[KQ]/g,"");if(p==="k")nc=nc.replace(/[kq]/g,"");
    if(mv.from===63||mv.to===63)nc=nc.replace("K","");if(mv.from===56||mv.to===56)nc=nc.replace("Q","");
    if(mv.from===7||mv.to===7)nc=nc.replace("k","");if(mv.from===0||mv.to===0)nc=nc.replace("q","");
    return nc;
  };
  let nodes=0;
  const ab=(board,s,cStr,epSq,depth,alpha,beta)=>{
    nodes++;
    if(depth<=0||nodes>22000)return chEvalBoard(board)*(s===0?1:-1);
    const ms=chLegalMoves(board,s,cStr,epSq);
    if(!ms.length)return chInCheck(board,s)?(-19000-depth*10):0;
    ms.sort((x,y)=>(y.cap?1:0)-(x.cap?1:0)||(y.isPromo?1:0)-(x.isPromo?1:0));
    let best=-999999;
    for(const mv of ms){
      const nb=chSimBoard(board,mv);
      const val=-ab(nb,1-s,nextCastOf(cStr,board,mv),mv.special==="dp"?((mv.from+mv.to)>>1):-1,depth-1,-beta,-alpha);
      if(val>best)best=val;
      if(val>alpha)alpha=val;
      if(alpha>=beta)break;
    }
    return best;
  };
  let scored=moves.map(mv=>{
    const nb=chSimBoard(b,mv);
    const val=-ab(nb,1-side,nextCastOf(castling,b,mv),mv.special==="dp"?((mv.from+mv.to)>>1):-1,Math.max(0,lvl.depth-1),-999999,999999);
    const jitter=lvl.noise?(Math.random()*lvl.noise*2-lvl.noise):0;
    return {mv,score:val+jitter};
  });
  scored.sort((a,b2)=>b2.score-a.score);
  return scored[0].mv;
}
function chMaterialDiff(board){
  let w=0,bl=0;
  const map={p:1,n:3,b:3,r:5,q:9};
  for(let i=0;i<64;i++){
    const ch=board[i];if(ch==="."||ch==="K"||ch==="k")continue;
    const v=map[ch.toLowerCase()]||0;
    if(ch>="A"&&ch<="Z")w+=v;else bl+=v;
  }
  return w-bl;
}
function chBoardHtml(boardStr,canPlay,activeSide,castling,ep,lastMove,flipped,dealId){
  const legal=canPlay?chLegalMoves(boardStr,activeSide,castling,ep):[];
  const movableFrom=new Set(legal.map(m=>m.from));
  const sel=canPlay&&movableFrom.has(bgChSel)?bgChSel:-1;
  const targets=new Map();
  if(sel>=0)legal.filter(m=>m.from===sel).forEach(m=>targets.set(m.to,Boolean(m.cap)));
  const lastSet=new Set(lastMove?[lastMove.from,lastMove.to]:[]);
  const chkSq=chInCheck(boardStr,0)?chKingSq(boardStr,0):(chInCheck(boardStr,1)?chKingSq(boardStr,1):-1);
  // Precompute visual glide delta(s) for the moved piece (plus castling rook)
  const glides=new Map();
  const addGlide=(fSq,tSq)=>{
    const fr=Math.floor(fSq/8),fc=fSq%8,tr=Math.floor(tSq/8),tc=tSq%8;
    const vfr=flipped?(7-fr):fr,vfc=flipped?(7-fc):fc,vtr=flipped?(7-tr):tr,vtc=flipped?(7-tc):tc;
    glides.set(tSq,{dx:(vfc-vtc)*100,dy:(vfr-vtr)*100});
  };
  if(lastMove&&lastMove.to>=0&&lastMove.from>=0){
    addGlide(lastMove.from,lastMove.to);
    const row=Math.floor(lastMove.from/8);
    if(lastMove.special==="cK")addGlide(row*8+7,row*8+5);
    else if(lastMove.special==="cQ")addGlide(row*8+0,row*8+3);
  }
  let html="";
  for(let vr=0;vr<8;vr++){
    for(let vc=0;vc<8;vc++){
      const r=flipped?(7-vr):vr,c=flipped?(7-vc):vc,idx=r*8+c;
      const light=(r+c)%2===0,ch=boardStr[idx]||".",ow=chSide(ch);
      const isTarget=targets.has(idx),isCap=targets.get(idx)===true;
      const isSelectable=canPlay&&movableFrom.has(idx);
      const clickable=isTarget||isSelectable;
      const sqCls="ch-sq "+(light?"light ":"dark ")+(lastSet.has(idx)?"last ":"")+(idx===sel?"sel ":"")+(idx===chkSq?"incheck ":"")+(isTarget?(isCap?"cap-target ":"target "):"")+(clickable?"clickable":"");
      const rLbl=vc===0?'<span class="ch-coord-r">'+(8-r)+'</span>':'';
      const fLbl=vr===7?'<span class="ch-coord-f">'+"abcdefgh"[c]+'</span>':'';
      const gl=ch!=="."?glides.get(idx):null;
      const pieceHtml=ch!=="."?'<span class="ch-piece '+(gl?'ch-glide':'')+'" '+(gl?'style="--dx:'+gl.dx+'%;--dy:'+gl.dy+'%" data-anim-key="chmv:'+dealId+':'+(lastMove?.moveNo||0)+':'+idx+'"':'')+'>'+chPieceSvg(ch)+'</span>':'';
      html+='<button type="button" class="'+sqCls+'" '+(clickable?'data-bg="ch-sq" data-v="'+idx+'"':'disabled')+' aria-label="'+chSqName(idx)+'">'+rLbl+fLbl+pieceHtml+'</button>';
    }
  }
  return '<div class="ch-board">'+html+'</div>';
}
function chPromoModalHtml(side){
  const opts=side===0?["Q","R","B","N"]:["q","r","b","n"];
  const names=["Queen","Rook","Bishop","Knight"];
  return '<div class="idg-modal"><div class="idg-modal-box" style="text-align:center"><h2 style="margin:0 0 6px">👑 Pawn Promotion!</h2><p class="idg-small" style="margin:0">Choose which piece to promote your pawn into:</p><div class="ch-promo-grid">'
    +opts.map((p,i)=>'<button type="button" class="ch-promo-btn" data-bg="ch-promo" data-v="'+p.toLowerCase()+'" aria-label="'+names[i]+'">'+chPieceSvg(p)+'</button>').join('')
    +'</div></div></div>';
}
function chEndPopModalHtml(info){
  const isDraw=Boolean(info.isDraw);
  const title=info.title||(info.endReason==="checkmate"?"CHECKMATE!":info.endReason==="stalemate"?"STALEMATE!":info.endReason==="resign"?"RESIGNED!":(isDraw?"IT’S A DRAW!":"WINNER!"));
  const ico=info.ico||(info.endReason==="checkmate"?"👑":isDraw?"🤝":info.endReason==="resign"?"🏳️":"🏆");
  const kicker=info.kicker||(info.endReason==="checkmate"?"FINAL MOVE · CHECKMATE":info.endReason==="stalemate"?"NO LEGAL MOVES · STALEMATE":info.endReason==="resign"?"MATCH RESIGNED":(isDraw?"MATCH DRAWN":"VICTORY"));
  const mvStr=info.moveNote||(info.lastMove&&info.lastMove.from>=0&&info.game==="chess"?("Last move: "+chSqName(info.lastMove.from)+" → "+chSqName(info.lastMove.to)+(info.endReason==="checkmate"?" #":"")):"");
  const rematchAction=info.rematchAction||"";
  return '<div class="ch-end-modal"><div class="ch-end-box '+(isDraw?'draw':'')+'">'
    +'<div class="ch-end-ico">'+ico+'</div>'
    +(info.winnerPhoto?'<div class="nhie-winner-avatars" style="margin:4px 0 8px"><img style="width:74px;height:74px;border-radius:18px" src="'+bgEsc(info.winnerPhoto)+'" alt=""></div>':'')
    +'<span class="ch-end-kicker">'+bgEsc(kicker)+'</span>'
    +'<h2>'+bgEsc(title)+'</h2>'
    +'<p class="ch-end-sub">'+bgEsc(info.subtitle||"")+'</p>'
    +(mvStr?'<p class="idg-small" style="margin:0 0 8px">'+bgEsc(mvStr)+'</p>':'')
    +(info.eloNote?'<div class="ch-end-elo">♟️ '+bgEsc(info.eloNote)+'</div>':'')
    +'<button class="btn" style="margin:6px 0 8px" data-bg="ch-end-peek">👀 View Winning Board</button>'
    +(rematchAction?'<button class="btn ghost" style="margin:0 0 8px;padding:12px;font-size:15px" data-bg="'+rematchAction+'">↻ Play Again</button>':'')
    +'<button class="btn ghost" style="margin:0;padding:11px;font-size:14px" data-bg="ch-end-next">🏆 Full Results &amp; Ranks →</button>'
    +'</div></div>';
}
function bgResetChEnd(){
  if(bgChEndTimer){clearTimeout(bgChEndTimer);bgChEndTimer=null}
  bgChEndAckDealId=0;bgChEndReadyDealId=0;bgChPeekBoard=false;
}
function bgScheduleChEndPop(dealId,immediate=false,delayMs=820){
  if(!dealId||bgChEndReadyDealId===dealId)return;
  if(bgChEndTimer){clearTimeout(bgChEndTimer);bgChEndTimer=null}
  if(immediate){bgChEndReadyDealId=dealId;return}
  bgChEndTimer=setTimeout(()=>{
    bgChEndTimer=null;
    bgChEndReadyDealId=dealId;
    queueDraw("bg",bgRender);
  },delayMs);
}
function bgBuildEndMeta(gType,isDraw,winnerName,winnerPhoto,opts={}){
  const gm=bgGameMeta(gType);
  if(gType==="chess"){
    const er=opts.endReason||(isDraw?"draw":"checkmate");
    return {
      game:"chess",isDraw,endReason:er,winnerPhoto:isDraw?"":winnerPhoto,
      title:er==="checkmate"?"CHECKMATE!":er==="stalemate"?"STALEMATE!":er==="resign"?"RESIGNED!":"DRAW!",
      ico:er==="checkmate"?"👑":isDraw?"🤝":"🏳️",
      kicker:er==="checkmate"?"FINAL MOVE · CHECKMATE":er==="stalemate"?"NO LEGAL MOVES · STALEMATE":er==="resign"?"MATCH RESIGNED":"MATCH DRAWN",
      subtitle:isDraw?("Draw by "+(opts.drawReason||"agreement")):(winnerName+" wins the match!"),
      lastMove:opts.lastMove||null,
      eloNote:opts.eloNote||"",
      rematchAction:opts.rematchAction||""
    };
  }
  let kicker=gm.name.toUpperCase()+(isDraw?" · DRAW":" · VICTORY");
  let moveNote="";
  if(gType==="connect4"){
    if(!isDraw){kicker=c4WinDirLabel(opts.winCells).toUpperCase();moveNote="Highlighted winning line stays visible on the board!"}
    else moveNote="Board completely filled with no 4-in-a-row.";
  }else if(gType==="ttt"){
    if(!isDraw){kicker=tttWinDirLabel(opts.winLine).toUpperCase();moveNote="Highlighted winning line stays visible on the board!"}
    else moveNote="All 9 squares filled — dead heat!";
  }else if(gType==="draughts"){
    kicker="DRAUGHTS · VICTORY";
    moveNote="Inspect the final capture & board position anytime.";
  }else if(gType==="snakes"){
    kicker="REACHED FINISH SQUARE!";
    moveNote="All pawns remain in their final positions on the board.";
  }else if(gType==="ludo"){
    kicker="ALL TOKENS HOME!";
    moveNote="Inspect the final Ludo board positions anytime.";
  }
  return {
    game:gType,isDraw,winnerPhoto:isDraw?"":winnerPhoto,
    title:isDraw?"IT’S A DRAW!":(winnerName+" Wins!"),
    ico:isDraw?"🤝":gm.emoji,
    kicker,
    subtitle:isDraw?"Nobody blinked — run it back!":(gm.name+" Champion · +1 win saved to Ranks!"),
    moveNote,
    rematchAction:opts.rematchAction||""
  };
}
/* chEloTitle provided via H */
async function bgRecordChessResult(whiteName,blackName,outcome,whitePhoto="",blackPhoto="",aiOpts=null){
  // outcome: "white" | "black" | "draw"
  const scoreW=outcome==="white"?1:outcome==="black"?0:0.5;
  const scoreB=1-scoreW;
  const getElo=(name,isAi,aiElo)=>{
    if(isAi)return aiElo||1150;
    const cur=H.bgRanks[bgRankKey(name)];
    return cur&&cur.chessElo?+cur.chessElo:1000;
  };
  const isAiW=Boolean(aiOpts&&aiOpts.aiSide===0),isAiB=Boolean(aiOpts&&aiOpts.aiSide===1);
  const rW=getElo(whiteName,isAiW,aiOpts?.aiElo),rB=getElo(blackName,isAiB,aiOpts?.aiElo);
  const expW=1/(1+Math.pow(10,(rB-rW)/400));
  const dW=Math.round(32*(scoreW-expW)),dB=Math.round(32*(scoreB-(1-expW)));
  const applyPlayer=async(name,photo,delta,sc,won)=>{
    const cleanName=String(name||"Player").trim().slice(0,20)||"Player";
    const k=bgRankKey(cleanName);
    const cur=H.bgRanks[k]||{name:cleanName,wins:0,games:{},chessElo:1000,chessW:0,chessD:0,chessL:0};
    const nextGames={...(cur.games||{})};
    if(won)nextGames.chess=(+nextGames.chess||0)+1;
    const nextEntry={
      name:cleanName,
      wins:(+cur.wins||0)+(won?1:0),
      games:nextGames,
      photo:photo||cur.photo||"",
      lastWon:won?Date.now():(+cur.lastWon||0),
      chessElo:Math.max(400,(+cur.chessElo||1000)+delta),
      chessW:(+cur.chessW||0)+(sc===1?1:0),
      chessD:(+cur.chessD||0)+(sc===0.5?1:0),
      chessL:(+cur.chessL||0)+(sc===0?1:0),
      chessLast:Date.now()
    };
    H.bgRanks={...bgRanks,[k]:nextEntry};
    bgSaveLocalRanks(H.bgRanks);
    if(H.uid){
      try{
        const r=ref(db,"boardGameRanks/"+k);
        const snap=await get(r);
        const live=snap.val()||{name:cleanName,wins:0,games:{},chessElo:1000,chessW:0,chessD:0,chessL:0};
        const lg={...(live.games||{})};
        if(won)lg.chess=(+lg.chess||0)+1;
        await set(r,{
          name:cleanName,
          wins:(+live.wins||0)+(won?1:0),
          games:lg,
          photo:photo||live.photo||"",
          lastWon:won?Date.now():(+live.lastWon||0),
          chessElo:Math.max(400,(+live.chessElo||1000)+delta),
          chessW:(+live.chessW||0)+(sc===1?1:0),
          chessD:(+live.chessD||0)+(sc===0.5?1:0),
          chessL:(+live.chessL||0)+(sc===0?1:0),
          chessLast:Date.now()
        });
      }catch(e){console.warn("Could not save chess rank",e)}
    }
  };
  if(!isAiW)await applyPlayer(whiteName,whitePhoto,dW,scoreW,outcome==="white");
  if(!isAiB)await applyPlayer(blackName,blackPhoto,dB,scoreB,outcome==="black");
  return {dW,dB,newW:Math.max(400,rW+dW),newB:Math.max(400,rB+dB)};
}

// =========================================================================
// LIFECYCLE, NAVIGATION & SHARED UI
// =========================================================================
function bgStopAi(){if(bgAiTimer){clearTimeout(bgAiTimer);bgAiTimer=null}bgAiThinking=false}
function bgStop(){bgClearAnim();bgStopAi();bgResetChEnd();bgDrSel=-1;bgChSel=-1;bgChPromo=null;bgLudoLastRollId=0;bgLudoMoveId=0;bgUn.forEach(f=>f&&f());if(bgUn.action)bgUn.action();bgUn=[];bgProcessingSeq=0;bgLastAction=null}
function bgMain(){fsExit(true);clearSession();stopPresence();bgStop();bgRoom="";bgHost=false;bgMeta={};bgState={};bgPlayers={};bgOff=null;bgRankOpen=false;bgScreen="";bgErr="";CHIF.nav.goHome()}
function bgHomeCard(){
  if(!app.querySelector("h1")||app.querySelector("[data-bghome]"))return;
  const b=document.createElement("button");
  b.className="card game-tile bg-tile";
  b.dataset.bghome="1";
  b.innerHTML='<span class="tile-icon">🎲</span><span class="tile-copy"><b>Board Games</b><small>Dixit, Chess (vs AI), Ludo, Snakes &amp; Ladders, Connect 4, Tic-Tac-Toe &amp; Draughts.</small></span><span class="tile-tag">'+chifCountLabel("boardGames",true)+' · VS AI · RANKS</span><span class="tile-arrow">↗</span>';
  const old=app.querySelector(".bg-placeholder"),grid=app.querySelector(".game-grid");
  old?old.replaceWith(b):grid?grid.appendChild(b):app.appendChild(b);
}
/* Phase 5: Classic Grid bgHomeCard observer removed */

function bgMount(body,extraModal=""){
  bgEnsureRanksSync();
  const gm=bgGameMeta(bgGame);
  const inBoard=Boolean(bgScreen==="off-play"||(bgRoom&&(bgScreen==="game"||bgScreen==="finished")));
  const chHoldOff=bgScreen==="off-play"&&bgOff&&(bgOff.winnerIdx!=null||bgOff.draw)&&bgChEndAckDealId!==bgOff.dealId;
  const chHoldOn=Boolean(bgRoom&&(bgScreen==="finished"||bgState.phase==="finished")&&bgChEndAckDealId!==(+bgState.dealId||0));
  const showingWin=Boolean((bgScreen==="finished"||bgState.phase==="finished"||(bgScreen==="off-play"&&bgOff&&(bgOff.winnerIdx!=null||bgOff.draw)))&&!bgAnimBusy&&!chHoldOff&&!chHoldOn);
  const canFs=inBoard&&!showingWin;
  if(!canFs&&H.fsActive)fsExit(true);
  const defOrient=(bgGame==="connect4")?"landscape":"portrait";
  const title=bgScreen==="hub"?"🎲 Board Games":(gm.emoji+" "+gm.name);
  renderToApp("bg:"+bgGame+":"+(inBoard?(showingWin?"win":"board"):bgScreen),
    '<div class="row b-page-head"><button class="ib" data-bg="back" aria-label="Back">‹</button><h2>'+title+'</h2><span style="flex:1"></span>'
    +(canFs?fsButtonsHtml(defOrient):'')
    +(H.fsActive?'<button class="chip" data-bg="ranks">🏆</button>':'<button class="chip" data-bg="ranks">🏆 Ranks</button><button class="chip" data-bg="main">⌂ Main menu</button>')+'</div>'
    +'<main class="b-flow">'+body+'</main>'
    +(extraModal||'')
    +(bgChPromo?chPromoModalHtml(bgChPromo.side):'')
    +(bgRankOpen?bgRankModalHtml():'')
    +(bgErr?'<div class="idg-error">'+bgEsc(bgErr)+'</div>':'')
    +'<p class="idg-small" style="text-align:center">Board Games · '+BUILD+'</p>'
  );
}

// =========================================================================
// OFFLINE ENGINE (ALL 5 GAMES)
// =========================================================================
function bgStartOffline(swapStarter=false){
  bgClearAnim();bgResetChEnd();bgDrSel=-1;bgLudoMoveId=0;
  const gm=bgGameMeta(bgGame);
  const rawNames=bgOffSetup.players.slice(0,gm.maxP);
  while(rawNames.length<gm.minP)rawNames.push("Player "+(rawNames.length+1));
  const names=rawNames.map((p,i)=>String(p||"").trim()||("Player "+(i+1)));
  const startIdx=swapStarter&&bgOff&&typeof bgOff.startIdx==="number"?((bgOff.startIdx+1)%names.length):0;
  const now=Date.now();
  if(bgGame==="snakes"){
    const map=bgResolveMap(bgOffSetup.mapId,bgOffSetup.modSize,bgOffSetup.previewMap);
    const positions={};names.forEach((_,i)=>positions["p"+i]=0);
    bgAnimPos={...positions};bgAnimMoveId=0;bgDieVal=1;bgShiftBanner=0;
    bgOff={
      game:"snakes",dealId:now,startIdx,
      players:names.map((name,i)=>({key:"p"+i,name,color:BG_TOKEN_COLORS[i%4].bg,txtColor:BG_TOKEN_COLORS[i%4].txt,short:name.slice(0,2).toUpperCase()})),
      map,crazyMode:Boolean(bgOffSetup.crazyMode),shiftEvery:3,turnsUntilShift:3,shiftSeq:0,
      positions,turnIdx:startIdx,sixStreak:0,lastMove:null,winnerIdx:null,draw:false,
      lastEvent:{type:"info",text:names[startIdx]+" rolls first! Tap Roll Dice below.",ts:now}
    };
  }else if(bgGame==="ludo"){
    const nTok=bgOffSetup.ludoTokens===2?2:4;
    const seats=ludoSeatList(names.length),seatsMap={},tokens={};
    names.forEach((_,i)=>{const k="p"+i;seatsMap[k]=seats[i];tokens[k]=Array(nTok).fill(-1)});
    bgDieVal=1;
    bgOff={
      game:"ludo",dealId:now,startIdx,nTok,seatsMap,tokens,
      players:names.map((name,i)=>({key:"p"+i,name,seat:seats[i],color:BG_LUDO_COLORS[seats[i]].bg,txtColor:BG_LUDO_COLORS[seats[i]].txt,short:name.slice(0,2).toUpperCase()})),
      turnIdx:startIdx,subPhase:"roll",pendingRoll:0,validTokens:[],sixStreak:0,winnerIdx:null,draw:false,
      lastEvent:{type:"info",text:names[startIdx]+" rolls first! Roll a 6 to bring a token out.",ts:now}
    };
  }else if(bgGame==="connect4"){
    bgOff={
      game:"connect4",dealId:now,startIdx,
      players:[
        {key:"p0",name:names[0],color:"#ff4769",txtColor:"#fff",short:"R"},
        {key:"p1",name:names[1],color:"#ffd54a",txtColor:"#241500",short:"Y"}
      ],
      board:"0".repeat(42),turnIdx:startIdx,lastIdx:-1,winCells:null,winnerIdx:null,draw:false,
      lastEvent:{type:"info",text:names[startIdx]+" goes first! Tap a column to drop a disc.",ts:now}
    };
  }else if(bgGame==="ttt"){
    const inf=Boolean(bgOffSetup.tttInfinity);
    bgOff={
      game:"ttt",dealId:now,startIdx,infinity:inf,
      players:[
        {key:"p0",name:names[0],color:"#ff5c76",txtColor:"#fff",short:"✕"},
        {key:"p1",name:names[1],color:"#5cd1ff",txtColor:"#092030",short:"◯"}
      ],
      board:"0".repeat(9),queues:{0:[],1:[]},turnIdx:startIdx,winLine:null,winnerIdx:null,draw:false,
      lastEvent:{type:"info",text:names[startIdx]+" ("+(startIdx===0?"✕":"◯")+") starts!"+(inf?" Infinity Mode: max 3 marks each!":""),ts:now}
    };
  }else if(bgGame==="draughts"){
    bgOff={
      game:"draughts",dealId:now,startIdx:0,
      players:[
        {key:"p0",name:names[0],color:"#ff5c76",txtColor:"#fff",short:"R"},
        {key:"p1",name:names[1],color:"#ffd54a",txtColor:"#241500",short:"G"}
      ],
      board:drInitialBoard(),turnIdx:0,chainIdx:-1,moveNo:0,lastMove:null,winnerIdx:null,draw:false,
      lastEvent:{type:"info",text:names[0]+" (Red, bottom) moves first! Tap a piece to move.",ts:now}
    };
  }else if(bgGame==="chess"){
    bgStopAi();bgChSel=-1;bgChPromo=null;
    const isAi=Boolean(bgOffSetup.chessAi);
    const lvl=CH_AI_LEVELS[bgOffSetup.chessAiLevel]||CH_AI_LEVELS.medium;
    let pWhiteName,pBlackName,aiSide=-1;
    if(isAi){
      const humanName=String(bgOffSetup.chessAiPlayer||H.savedProfile?.name||"Player 1").trim()||"Player 1";
      const aiName="🤖 "+lvl.name;
      let hSide=bgOffSetup.chessHumanSide==="black"?1:bgOffSetup.chessHumanSide==="random"?(Math.random()*2|0):0;
      if(swapStarter&&bgOff&&bgOff.isAi)hSide=1-bgOff.humanSide;
      aiSide=1-hSide;
      pWhiteName=hSide===0?humanName:aiName;
      pBlackName=hSide===1?humanName:aiName;
    }else{
      const swapped=swapStarter&&bgOff&&bgOff.game==="chess"&&!bgOff.isAi;
      pWhiteName=swapped?bgOff.players[1].name:names[0];
      pBlackName=swapped?bgOff.players[0].name:names[1];
    }
    bgOff={
      game:"chess",dealId:now,startIdx:0,isAi,aiSide,humanSide:isAi?(1-aiSide):-1,aiLevel:lvl.id,aiElo:lvl.elo,
      autoFlip:Boolean(!isAi&&bgOffSetup.chessAutoFlip),
      players:[
        {key:"p0",name:pWhiteName,color:"#fffdf7",txtColor:"#1c1a29",short:"♔"},
        {key:"p1",name:pBlackName,color:"#262338",txtColor:"#ffe36a",short:"♚"}
      ],
      board:CH_INIT,castling:"KQkq",ep:-1,halfMove:0,moveNo:0,captured:{0:[],1:[]},
      turnIdx:0,lastMove:null,winnerIdx:null,draw:false,endReason:"",drawReason:"",eloNote:"",
      lastEvent:{type:"info",text:pWhiteName+" (White) moves first! Tap any White piece.",ts:now}
    };
  }
  bgScreen="off-play";
  bgRender();
  if(bgOff&&bgOff.game==="chess"&&bgOff.isAi&&bgOff.turnIdx===bgOff.aiSide)bgScheduleChessAi();
}
function bgScheduleChessAi(){
  bgStopAi();
  const g=bgOff;
  if(!g||g.game!=="chess"||!g.isAi||g.winnerIdx!=null||g.draw||g.turnIdx!==g.aiSide)return;
  bgAiThinking=true;
  queueDraw("bg",bgRender);
  bgAiTimer=setTimeout(()=>{
    bgAiTimer=null;
    const cur=bgOff;
    if(!cur||cur.game!=="chess"||!cur.isAi||cur.winnerIdx!=null||cur.draw||cur.turnIdx!==cur.aiSide){bgAiThinking=false;return}
    const mv=chPickAiMove(cur,cur.aiLevel);
    bgAiThinking=false;
    if(mv)bgChExecuteOffline(mv.from,mv.to,"q");
    else queueDraw("bg",bgRender);
  },440);
}
function bgChExecuteOffline(from,to,promoChoice="q"){
  const g=bgOff;if(!g||g.game!=="chess"||g.winnerIdx!=null||g.draw)return;
  const actor=g.players[g.turnIdx];
  const res=chApplyMove(g,from,to,promoChoice);
  if(!res)return;
  g.board=res.board;g.castling=res.castling;g.ep=res.ep;g.halfMove=res.halfMove;g.captured=res.captured;
  g.lastMove=res.lastMove;g.moveNo=res.lastMove.moveNo;
  window.CHIF_SFX.play(res.status==="checkmate"?"win":res.lastMove?.cap?"capture":"woodMove");
  bgChSel=-1;bgChPromo=null;
  const aiOpts=g.isAi?{aiSide:g.aiSide,aiElo:g.aiElo}:null;
  if(res.status==="checkmate"){
    g.winnerIdx=g.turnIdx;g.endReason="checkmate";
    bgScheduleChEndPop(g.dealId,false);
    g.lastEvent={type:"book",text:"🏆 CHECKMATE! "+actor.name+" wins!",ts:Date.now()};
    const outcome=g.turnIdx===0?"white":"black";
    bgRecordChessResult(g.players[0].name,g.players[1].name,outcome,"","",aiOpts).then(elo=>{
      if(bgOff&&bgOff.dealId===g.dealId){
        const fmtD=d=>(d>=0?"+"+d:String(d));
        g.eloNote=g.isAi?("Your Chess ELO: "+(g.humanSide===0?elo.newW+" ("+fmtD(elo.dW)+")":elo.newB+" ("+fmtD(elo.dB)+")")):(g.players[0].name+" "+elo.newW+" ("+fmtD(elo.dW)+") · "+g.players[1].name+" "+elo.newB+" ("+fmtD(elo.dB)+")");
        queueDraw("bg",bgRender);
      }
    }).catch(()=>{});
    if(navigator.vibrate)try{navigator.vibrate([80,40,120])}catch(_){}
  }else if(res.status==="draw"){
    g.draw=true;g.drawReason=res.drawReason;g.endReason=res.drawReason==="Stalemate"?"stalemate":"draw";
    bgScheduleChEndPop(g.dealId,false);
    g.lastEvent={type:"fish",text:"🤝 Draw by "+res.drawReason+"!",ts:Date.now()};
    bgRecordChessResult(g.players[0].name,g.players[1].name,"draw","","",aiOpts).then(elo=>{
      if(bgOff&&bgOff.dealId===g.dealId){
        const fmtD=d=>(d>=0?"+"+d:String(d));
        g.eloNote=g.isAi?("Your Chess ELO: "+(g.humanSide===0?elo.newW+" ("+fmtD(elo.dW)+")":elo.newB+" ("+fmtD(elo.dB)+")")):(g.players[0].name+" "+elo.newW+" ("+fmtD(elo.dW)+") · "+g.players[1].name+" "+elo.newB+" ("+fmtD(elo.dB)+")");
        queueDraw("bg",bgRender);
      }
    }).catch(()=>{});
  }else{
    g.turnIdx=res.nextSide;
    const nextP=g.players[g.turnIdx];
    let txt=actor.name+" moved "+chSqName(from)+" → "+chSqName(to);
    if(res.lastMove.special==="cK")txt=actor.name+" castled kingside (O-O)";
    else if(res.lastMove.special==="cQ")txt=actor.name+" castled queenside (O-O-O)";
    else if(res.capPiece)txt=actor.name+" captured on "+chSqName(to)+"!";
    if(res.promoChar)txt+=" & promoted!";
    if(res.inCheck)txt+=" ⚠️ CHECK!";
    else txt+=". "+nextP.name+"’s turn.";
    g.lastEvent={type:res.inCheck?"bust":res.capPiece?"hit":"info",text:txt,ts:Date.now()};
    if(navigator.vibrate)try{navigator.vibrate(res.inCheck?[35,25,35]:res.capPiece?28:12)}catch(_){}
  }
  bgRender();
  if(g.isAi&&g.winnerIdx==null&&!g.draw&&g.turnIdx===g.aiSide)bgScheduleChessAi();
}
function bgChClickOffline(sqIdx){
  const g=bgOff;if(!g||g.game!=="chess"||g.winnerIdx!=null||g.draw||bgAiThinking)return;
  if(g.isAi&&g.turnIdx===g.aiSide)return;
  const legal=chLegalMoves(g.board,g.turnIdx,g.castling,g.ep);
  if(bgChSel>=0){
    const mv=legal.find(m=>m.from===bgChSel&&m.to===sqIdx);
    if(mv){
      if(mv.isPromo){bgChPromo={mode:"offline",from:mv.from,to:mv.to,side:g.turnIdx};bgRender();return}
      bgChExecuteOffline(mv.from,mv.to,"q");return;
    }
  }
  if(legal.some(m=>m.from===sqIdx)){bgChSel=bgChSel===sqIdx?-1:sqIdx;bgRender()}
}
async function bgChResignOffline(){
  const g=bgOff;if(!g||g.game!=="chess"||g.winnerIdx!=null||g.draw)return;
  const resignSide=g.isAi?g.humanSide:g.turnIdx;
  if(!(await CHIF.ui.confirm(g.players[resignSide].name+", resign this Chess game?")))return;
  bgStopAi();
  const winSide=1-resignSide;
  g.winnerIdx=winSide;g.endReason="resign";
  bgScheduleChEndPop(g.dealId,true);
  g.lastEvent={type:"bust",text:"🏳️ "+g.players[resignSide].name+" resigned. "+g.players[winSide].name+" wins!",ts:Date.now()};
  const aiOpts=g.isAi?{aiSide:g.aiSide,aiElo:g.aiElo}:null;
  bgRecordChessResult(g.players[0].name,g.players[1].name,winSide===0?"white":"black","","",aiOpts).then(elo=>{
    if(bgOff&&bgOff.dealId===g.dealId){
      const fmtD=d=>(d>=0?"+"+d:String(d));
      g.eloNote=g.isAi?("Your Chess ELO: "+(g.humanSide===0?elo.newW+" ("+fmtD(elo.dW)+")":elo.newB+" ("+fmtD(elo.dB)+")")):(g.players[0].name+" "+elo.newW+" ("+fmtD(elo.dW)+") · "+g.players[1].name+" "+elo.newB+" ("+fmtD(elo.dB)+")");
      queueDraw("bg",bgRender);
    }
  }).catch(()=>{});
  bgRender();
}

function bgRollOffline(){
  if(!bgOff||bgOff.winnerIdx!=null||bgOff.draw||bgAnimBusy)return;
  const g=bgOff;
  if(g.game==="snakes"){
    const actor=g.players[g.turnIdx],roll=(Math.random()*6|0)+1;
    const res=slComputeMove(g.positions[actor.key],roll,g.map);
    g.positions[actor.key]=res.finalPos;
    let shifted=false;
    if(g.crazyMode&&!res.won){
      g.turnsUntilShift--;
      if(g.turnsUntilShift<=0){g.turnsUntilShift=g.shiftEvery;g.shiftSeq++;g.map=bgGenerateModularMap(g.map.size,g.map.theme,g.map.name);shifted=true}
    }
    if(!Array.isArray(g.finishOrder))g.finishOrder=[];
    const offTeams=(g.teams&&g.teams.t1&&g.teams.t2)?g.teams:null;
    const offPtf=Boolean(g.playToFinish&&!offTeams&&g.players.length>=3);
    const nextOffActiveIdx=cur=>{
      const fin=new Set(g.finishOrder);let idx=cur,guard=0;
      while(guard<g.players.length*3){idx=(idx+1)%g.players.length;guard++;if(!fin.has(g.players[idx].name)&&!fin.has(g.players[idx].key))return idx;}
      return (cur+1)%g.players.length;
    };
    let bonus=false,matchDone=false;
    if(res.won){
      if(offTeams){
        const wt=trTeamNumOf(actor.name,offTeams);
        g.winningTeam=wt;g.winnerIdx=g.turnIdx;matchDone=true;
        const duo=wt===1?(offTeams.t1||[]):(offTeams.t2||[]);
        g.finishOrder=[actor.name,...duo.filter(n=>n!==actor.name),...g.players.map(p=>p.name).filter(n=>!duo.includes(n))];
        g.lastEvent={type:"book",text:"🏆 "+(wt===1?"🔵 BLUE":"🔴 RED")+" TEAM WINS! "+actor.name+" reached square "+(g.map.size*g.map.size)+"!",ts:Date.now()};
        bgRecordWin(actor.name,"snakes","");
      }else{
        if(!g.finishOrder.includes(actor.name))g.finishOrder.push(actor.name);
        if(g.finishOrder.length===1)bgRecordWin(actor.name,"snakes","");
        const rem=g.players.filter(p=>!g.finishOrder.includes(p.name));
        if(offPtf&&rem.length>=2){
          g.sixStreak=0;g.turnIdx=nextOffActiveIdx(g.turnIdx);
          const pl=g.finishOrder.length;
          g.lastEvent={type:"book",text:(pl===1?"🥇 1st":pl===2?"🥈 2nd":"🥉 3rd")+"! "+actor.name+" reached the finish! Race continues for #"+(pl+1)+"!",ts:Date.now()};
        }else{
          rem.sort((a,b)=>(+g.positions[b.key]||0)-(+g.positions[a.key]||0));
          rem.forEach(p=>g.finishOrder.push(p.name));
          const firstName=g.finishOrder[0]||actor.name;
          g.winnerIdx=Math.max(0,g.players.findIndex(p=>p.name===firstName));
          matchDone=true;
          g.lastEvent={type:"book",text:"🏆 "+firstName+" WINS! Order: "+g.finishOrder.map((n,i)=>(i+1)+". "+n).join(" · "),ts:Date.now()};
        }
      }
    }else{
      if(roll===6&&g.sixStreak<2){bonus=true;g.sixStreak++}
      else{g.sixStreak=0;g.turnIdx=nextOffActiveIdx(g.turnIdx)}
      let txt=actor.name+" rolled "+roll,evType="info";
      if(res.jumpType==="ladder"){txt+=" and climbed a ladder "+res.landed+" → "+res.finalPos+"! 🪜";evType="hit"}
      else if(res.jumpType==="snake"){txt+=" and slid down a snake "+res.landed+" → "+res.finalPos+"! 🐍";evType="bust"}
      else txt+=" → square "+res.finalPos+".";
      if(bonus)txt+=" Rolled a 6 — bonus roll! 🎲";else txt+=" "+g.players[g.turnIdx].name+"’s turn.";
      if(shifted)txt+=" 🌀 CRAZY SHIFT! Snakes & ladders relocated!";
      g.lastEvent={type:shifted?"fish":evType,text:txt,ts:Date.now()};
    }
    const move={id:Date.now(),actorKey:actor.key,from:res.from,roll,path:res.path,jumpTo:res.jumpTo,jumpType:res.jumpType,shifted,ts:Date.now()};
    g.lastMove=move;
    bgPlayMoveAnim(move,g.positions,()=>{if(matchDone&&bgOff&&bgOff.dealId===g.dealId)bgScheduleChEndPop(g.dealId,false,550);queueDraw("bg",bgRender)});
  }else if(g.game==="ludo"&&g.subPhase==="roll"){
    const actor=g.players[g.turnIdx],roll=(Math.random()*6|0)+1;
    const myToks=ludoNormTokens(g.tokens[actor.key],g.nTok);
    const valid=ludoValidMoves(myToks,roll);
    bgSpinDieOnly(roll,()=>{
      if(!bgOff||bgOff.game!=="ludo")return;
      if(valid.length===0){
        bgLudoDieOwner="";
        const fin=new Set(Array.isArray(g.finishOrder)?g.finishOrder:[]);
        let nxt=g.turnIdx,guard=0;
        while(guard<g.players.length*3){nxt=(nxt+1)%g.players.length;guard++;if(!fin.has(g.players[nxt].name))break;}
        g.sixStreak=0;g.turnIdx=nxt;
        g.lastEvent={type:"info",text:actor.name+" rolled "+roll+" — no valid moves. "+g.players[g.turnIdx].name+"’s turn!",ts:Date.now()};
        queueDraw("bg",bgRender);
      }else if(ludoDistinctChoices(myToks,valid)===1){
        bgLudoMoveOffline(valid[0],roll);
      }else{
        bgLudoDieOwner=actor.key;
        g.subPhase="choose";g.pendingRoll=roll;g.validTokens=valid;
        g.lastEvent={type:"fish",text:actor.name+" rolled "+roll+"! Tap a glowing token to move.",ts:Date.now()};
        queueDraw("bg",bgRender);
      }
    });
    bgLudoDieOwner=actor.key;
  }
}
function bgLudoMoveOffline(tokIdx,overrideRoll){
  const g=bgOff;if(!g||g.game!=="ludo"||g.winnerIdx!=null||bgAnimBusy)return;
  if(!Array.isArray(g.finishOrder))g.finishOrder=[];
  const actor=g.players[g.turnIdx],roll=overrideRoll||g.pendingRoll;
  const prevTokens={};
  Object.keys(g.tokens).forEach(k=>prevTokens[k]=ludoNormTokens(g.tokens[k],g.nTok));
  const offTeams=(g.teams&&g.teams.t1&&g.teams.t2)?g.teams:null;
  const keyTeams=offTeams?{t1:g.players.filter(p=>(offTeams.t1||[]).includes(p.name)).map(p=>p.key),t2:g.players.filter(p=>(offTeams.t2||[]).includes(p.name)).map(p=>p.key)}:null;
  const offPtf=Boolean(g.playToFinish&&!offTeams&&g.players.length>=3);
  const nextOffActiveIdx=cur=>{
    const fin=new Set(g.finishOrder);let idx=cur,guard=0;
    while(guard<g.players.length*3){idx=(idx+1)%g.players.length;guard++;if(!fin.has(g.players[idx].name))return idx;}
    return (cur+1)%g.players.length;
  };
  const ludoOffScore=p=>{const a=g.tokens[p.key]||[];return a.filter(x=>x===56).length*100+a.reduce((s,x)=>s+Math.max(0,x),0)};
  const res=ludoApplyMove(g.tokens,g.seatsMap,actor.key,tokIdx,roll,g.nTok,keyTeams);
  g.tokens=res.tokens;g.subPhase="roll";g.pendingRoll=0;g.validTokens=[];
  let matchDone=false;
  if(res.won){
    if(!g.finishOrder.includes(actor.name))g.finishOrder.push(actor.name);
    if(offTeams){
      const myT=trTeamNumOf(actor.name,offTeams);
      const duoNames=myT===1?(offTeams.t1||[]):(offTeams.t2||[]);
      const duoPl=g.players.filter(p=>duoNames.includes(p.name));
      if(duoPl.every(p=>g.tokens[p.key]&&g.tokens[p.key].every(x=>x===56))){
        g.winningTeam=myT;g.winnerIdx=g.turnIdx;matchDone=true;
        g.lastEvent={type:"book",text:"🏆 "+(myT===1?"🔵 BLUE":"🔴 RED")+" TEAM GOT ALL "+(g.nTok*2)+" TOKENS HOME AND WON!",ts:Date.now()};
        bgRecordWin(actor.name,"ludo","");
      }else{
        g.sixStreak=0;g.turnIdx=nextOffActiveIdx(g.turnIdx);
        g.lastEvent={type:"book",text:"✅ "+actor.name+" got all tokens HOME! Partner keeps racing!",ts:Date.now()};
      }
    }else{
      if(g.finishOrder.length===1)bgRecordWin(actor.name,"ludo","");
      const rem=g.players.filter(p=>!g.finishOrder.includes(p.name));
      if(offPtf&&rem.length>=2){
        g.sixStreak=0;g.turnIdx=nextOffActiveIdx(g.turnIdx);
        const pl=g.finishOrder.length;
        g.lastEvent={type:"book",text:(pl===1?"🥇 1st":pl===2?"🥈 2nd":"🥉 3rd")+"! "+actor.name+" finished Ludo! Race continues for #"+(pl+1)+"!",ts:Date.now()};
      }else{
        rem.sort((a,b)=>ludoOffScore(b)-ludoOffScore(a));
        rem.forEach(p=>g.finishOrder.push(p.name));
        const firstName=g.finishOrder[0]||actor.name;
        g.winnerIdx=Math.max(0,g.players.findIndex(p=>p.name===firstName));
        matchDone=true;
        g.lastEvent={type:"book",text:"🏆 "+firstName+" wins Ludo! Order: "+g.finishOrder.map((n,i)=>(i+1)+". "+n).join(" · "),ts:Date.now()};
      }
    }
    if(matchDone&&navigator.vibrate)try{navigator.vibrate([80,40,120])}catch(_){}
  }else{
    const capNames=res.captured.map(k=>g.players.find(p=>p.key===k)?.name||"rival");
    const gotBonus=res.captured.length>0||res.reachedHome||(roll===6&&g.sixStreak<2);
    if(roll===6&&!res.captured.length&&!res.reachedHome)g.sixStreak++;else if(roll!==6)g.sixStreak=0;
    if(!gotBonus){g.sixStreak=0;g.turnIdx=nextOffActiveIdx(g.turnIdx)}
    let txt=actor.name+" rolled "+roll+" and "+(res.from===-1?"brought Token #"+(tokIdx+1)+" out!":res.reachedHome?"brought Token #"+(tokIdx+1)+" HOME! 🏁":"moved Token #"+(tokIdx+1)+".");
    let evType=res.reachedHome?"book":"info";
    if(capNames.length){txt+=" 💥 Captured "+capNames.join(", ")+"!";evType="hit"}
    txt+=gotBonus?" Bonus roll! 🎲":(" "+g.players[g.turnIdx].name+"’s turn.");
    g.lastEvent={type:evType,text:txt,ts:Date.now()};
  }
  const mv={id:Date.now(),actorKey:actor.key,tokIdx,from:res.from,to:res.to,path:res.path,roll,capturedList:res.capturedList,prevTokens,spinDie:false,ts:Date.now()};
  bgPlayLudoAnim(mv,g.tokens,g.nTok,()=>{if(matchDone&&bgOff&&bgOff.dealId===g.dealId)bgScheduleChEndPop(g.dealId,false,550);queueDraw("bg",bgRender)});
}
function bgC4MoveOffline(col){
  const g=bgOff;if(!g||g.game!=="connect4"||g.winnerIdx!=null||g.draw)return;
  const actor=g.players[g.turnIdx],res=c4Drop(g.board,col,g.turnIdx===0?"1":"2");
  if(!res)return;
  g.board=res.board;g.lastIdx=res.idx;
  window.CHIF_SFX.play(res.winCells?"win":"c4Drop");
  if(res.winCells){
    g.winCells=res.winCells;g.winnerIdx=g.turnIdx;
    g.lastEvent={type:"book",text:"🏆 "+actor.name+" connected 4 in a row and WON!",ts:Date.now()};
    bgRecordWin(actor.name,"connect4","");
    bgScheduleChEndPop(g.dealId,false,1050);
    if(navigator.vibrate)try{navigator.vibrate([70,40,110])}catch(_){}
  }else if(res.draw){
    g.draw=true;g.lastEvent={type:"fish",text:"🤝 Board full — it’s a Draw!",ts:Date.now()};
    bgScheduleChEndPop(g.dealId,false,750);
  }else{
    g.turnIdx=1-g.turnIdx;
    g.lastEvent={type:"info",text:actor.name+" dropped in column "+(col+1)+". "+g.players[g.turnIdx].name+"’s turn!",ts:Date.now()};
    if(navigator.vibrate)try{navigator.vibrate(14)}catch(_){}
  }
  bgRender();
}
function bgTttMoveOffline(idx){
  const g=bgOff;if(!g||g.game!=="ttt"||g.winnerIdx!=null||g.draw)return;
  const actor=g.players[g.turnIdx],res=tttApplyMove(g.board,g.queues,g.turnIdx,idx,g.infinity);
  if(!res)return;
  g.board=res.board;g.queues=res.queues;
  window.CHIF_SFX.play(res.won?"win":"tttMark",g.turnIdx);
  if(res.won){
    g.winLine=res.winLine;g.winnerIdx=g.turnIdx;
    g.lastEvent={type:"book",text:"🏆 "+actor.name+" ("+actor.short+") wins Tic-Tac-Toe!",ts:Date.now()};
    bgRecordWin(actor.name,"ttt","");
    bgScheduleChEndPop(g.dealId,false,980);
    if(navigator.vibrate)try{navigator.vibrate([70,40,110])}catch(_){}
  }else if(res.draw){
    g.draw=true;g.lastEvent={type:"fish",text:"🤝 It’s a Draw!",ts:Date.now()};
    bgScheduleChEndPop(g.dealId,false,700);
  }else{
    g.turnIdx=1-g.turnIdx;
    g.lastEvent={type:"info",text:actor.name+" placed "+actor.short+(res.removedIdx>=0?" (oldest mark vanished!)":"")+". "+g.players[g.turnIdx].name+"’s turn!",ts:Date.now()};
    if(navigator.vibrate)try{navigator.vibrate(14)}catch(_){}
  }
  bgRender();
}
function bgDrClickOffline(sqIdx){
  const g=bgOff;if(!g||g.game!=="draughts"||g.winnerIdx!=null)return;
  const legal=drLegalMoves(g.board,g.turnIdx,g.chainIdx);
  const sel=g.chainIdx>=0?g.chainIdx:bgDrSel;
  if(sel>=0){
    const chosen=legal.find(m=>m.from===sel&&m.to===sqIdx);
    if(chosen){
      const actor=g.players[g.turnIdx],res=drApplyMove(g.board,g.turnIdx,sel,sqIdx,g.chainIdx);
      if(!res)return;
      g.board=res.board;g.moveNo=(+g.moveNo||0)+1;g.lastMove={from:res.from,to:res.to,cap:res.captured,promoted:res.promoted};g.chainIdx=res.nextChain;
      window.CHIF_SFX.play(res.won?"win":res.captured>=0?"capture":"woodMove");
      bgDrSel=res.moreJump?res.nextChain:-1;
      if(res.won){
        g.winnerIdx=g.turnIdx;
        g.lastEvent={type:"book",text:"🏆 "+actor.name+" wins Draughts!",ts:Date.now()};
        bgRecordWin(actor.name,"draughts","");
        bgScheduleChEndPop(g.dealId,false,820);
        if(navigator.vibrate)try{navigator.vibrate([80,40,120])}catch(_){}
      }else{
        g.turnIdx=res.nextSide;
        let txt=actor.name+(res.captured?" captured a piece! ⚔️":" moved.");
        if(res.promoted)txt+=" Promoted to 👑 King!";
        if(res.moreJump)txt+=" Multi-jump! Keep jumping with that piece!";
        else txt+=" "+g.players[g.turnIdx].name+"’s turn.";
        g.lastEvent={type:res.captured?"hit":"info",text:txt,ts:Date.now()};
        if(navigator.vibrate)try{navigator.vibrate(res.captured?35:14)}catch(_){}
      }
      bgRender();return;
    }
  }
  if(g.chainIdx<0&&legal.some(m=>m.from===sqIdx)){bgDrSel=bgDrSel===sqIdx?-1:sqIdx;bgRender()}
}

// =========================================================================
// UNIFIED SCREEN RENDERERS (ALL 5 GAMES · OFFLINE & ONLINE)
// =========================================================================
function bgRenderSlBoardScreen(cfg){
  const {map,crazyMode,turnsUntilShift,shiftSeq,pawns,activeKey,turnBannerHtml,eventObj,canRoll,rollBtnText,waitText,extraButtons}=cfg;
  const max=(map.size||10)*(map.size||10);
  const svgKey="sl:"+map.id+":"+map.size+":"+shiftSeq+":"+(map.ladders?.[0]?.[0]||0);
  const statusBar='<div class="sl-status-bar"><span>🗺️ '+bgEsc(map.name)+' ('+max+' tiles)</span>'
    +(crazyMode?'<span class="sl-crazy-pill '+(turnsUntilShift<=1?'imminent':'')+'" data-anim-key="cz:'+turnsUntilShift+':'+shiftSeq+'">🌀 Crazy Shift in '+turnsUntilShift+'</span>':'<span>Classic rules · 6 = bonus roll</span>')+'</div>';
  const stripHtml='<div class="sl-players-strip">'+pawns.map(p=>'<div class="sl-pchip '+(p.key===activeKey?'turn':'')+'"><span class="sl-pdot" style="background:'+p.color+';color:'+p.txtColor+'">'+(p.photo?'<img src="'+bgEsc(p.photo)+'" alt="">':bgEsc(p.short))+'</span><div class="sl-pchip-info"><b>'+bgEsc(p.name)+(p.isMe?' (You)':'')+'</b><small>'+(p.tile>0?'Square '+p.tile+' / '+max:'At Start')+'</small></div></div>').join('')+'</div>';
  const evHtml=eventObj&&eventObj.text?'<div class="cg-event '+bgEsc(eventObj.type||"")+'" data-anim-key="bgev:'+bgEsc(eventObj.ts||0)+'">'+bgEsc(eventObj.text)+'</div>':'';
  const dicePanel='<div class="sl-dice-panel">'+slDieHtml(bgDieVal,bgDieRolling,bgDieLanded)+'<div class="sl-roll-area">'
    +(canRoll?'<button class="btn" data-bg="roll" '+(bgAnimBusy||bgBusy?'disabled':'')+'>'+bgEsc(rollBtnText)+'</button>':'<div class="cg-wait-box" style="padding:10px">'+bgEsc(waitText)+'</div>')+'</div></div>';
  const boardHtml=slBoardHtml(map,pawns,activeKey,svgKey);
  if(H.fsActive&&H.fsOrient==="landscape"){
    return '<div class="bg-fs-split"><div class="bg-fs-board-col">'+boardHtml+'</div><div class="bg-fs-side">'+turnBannerHtml+statusBar+dicePanel+evHtml+stripHtml+'<div class="bg-fs-extra">'+(extraButtons||"")+'</div></div></div>';
  }
  return '<div class="bg-fs-split"><section class="sl-wrap '+(crazyMode?'crazy-on':'')+'">'+turnBannerHtml+statusBar+boardHtml+evHtml+stripHtml+'</section>'+dicePanel+'<div class="bg-fs-extra">'+(extraButtons||"")+'</div></div>';
}
function bgRenderLudoScreen(cfg){
  const {playerMeta,tokensMap,seatsMap,nTok,activeKey,myKey,subPhase,pendingRoll,validTokens,eventObj,canAct,extraButtons}=cfg;
  const dispTokens=bgLudoAnimToks||tokensMap;
  const dieOwner=bgLudoDieOwner||activeKey;
  const highlightKey=myKey||activeKey;
  const hlPlayer=playerMeta.find(p=>p.key===highlightKey)||playerMeta[0];
  const hlSeat=hlPlayer?seatsMap[hlPlayer.key]:0;
  const hlColor=BG_LUDO_COLORS[hlSeat]||BG_LUDO_COLORS[0];
  const movableSet=new Set(canAct&&subPhase==="choose"&&!bgAnimBusy?validTokens:[]);
  const seatOwner={};
  playerMeta.forEach(pm=>{seatOwner[seatsMap[pm.key]]=pm});
  const podHtml=(seat,side)=>{
    const pm=seatOwner[seat];
    if(!pm){
      return '<div class="ld-pod c'+seat+' '+side+' empty"><div class="ld-pod-user"><div class="ld-pod-av">—</div><div class="ld-pod-name">Empty</div><div class="ld-pod-dots">'+Array.from({length:nTok},()=>'<span class="ld-pod-dot"></span>').join('')+'</div></div><div class="ld-pod-die-wrap"><div class="ld-pod-die"><span class="ld-pod-die-idle">🎲</span></div></div></div>';
    }
    const arr=ludoNormTokens(dispTokens[pm.key],nTok),homeCnt=arr.filter(x=>x===56).length;
    const isTurn=pm.key===dieOwner;
    const isMine=pm.key===highlightKey;
    const canRollHere=isTurn&&canAct&&subPhase==="roll"&&!bgAnimBusy&&!bgBusy;
    const showDieHere=isTurn;
    const dotsHtml=Array.from({length:nTok},(_,di)=>'<span class="ld-pod-dot'+(di<homeCnt?' home':'')+'"></span>').join('');
    const dieBtn=canRollHere
      ? '<button type="button" class="ld-pod-die active-slot can-roll" data-bg="roll" aria-label="Roll dice">'+slDieHtml(bgDieVal,bgDieRolling,bgDieLanded)+'</button>'
      : '<div class="ld-pod-die'+(showDieHere?' active-slot':'')+'">'+(showDieHere?slDieHtml(bgDieVal,bgDieRolling,bgDieLanded):'<span class="ld-pod-die-idle">🎲</span>')+'</div>';
    const arrowHtml=canRollHere?('<span class="ld-pod-roll-arrow">'+(side==="left"?'◀':'▶')+'</span>'):'';
    return '<div class="ld-pod c'+seat+' '+side+(isTurn?' turn':'')+(isMine?' mine':'')+'">'
      +(pm.isMe?'<span class="ld-pod-you">★ YOU</span>':'')
      +'<div class="ld-pod-user"><div class="ld-pod-av">'+(pm.photo?'<img src="'+bgEsc(pm.photo)+'" alt="">':bgEsc(pm.short))+'</div><div class="ld-pod-name">'+bgEsc(pm.name)+'</div>'+(trTeamPillHtml(pm.key,bgState?.teams)||trTeamPillHtml(pm.name,bgOff?.teams))+(trFinishPillHtml(pm.key,bgState?.finishOrder)||trFinishPillHtml(pm.name,bgOff?.finishOrder))+'<div class="ld-pod-dots">'+dotsHtml+'</div></div>'
      +'<div class="ld-pod-die-wrap">'+dieBtn+arrowHtml+'</div>'
      +'</div>';
  };
  const turnHint=canAct&&subPhase==="roll"&&!bgAnimBusy?"🎲 Tap your corner dice!":(canAct&&subPhase==="choose"&&!bgAnimBusy?("Rolled "+pendingRoll+"! Tap a bouncing token"):bgAnimBusy?"✨ Walking…":("⏳ "+bgEsc((playerMeta.find(p=>p.key===activeKey)?.name||"Player"))+"’s turn"));
  const topStrip='<div class="ld-top-strip"><span class="ld-owner-pill"><span class="ld-owner-swatch" style="background:'+hlColor.bg+'"></span>'+(myKey?('You: '+bgEsc(hlColor.lbl)):(bgEsc(hlPlayer?.name||"")+' · '+bgEsc(hlColor.lbl)))+'</span><span style="font-size:11.5px;font-weight:900;color:#ffe36a">'+turnHint+'</span></div>';
  const pickBar=canAct&&subPhase==="choose"&&!bgAnimBusy&&validTokens.length
    ? '<div class="ld-pick-bar">'+validTokens.map(ti=>{
        const p=ludoNormTokens(dispTokens[activeKey],nTok)[ti];
        const lbl=p===-1?"Yard → Start":(p+pendingRoll===56?"#"+(ti+1)+" → HOME 🏁":"#"+(ti+1)+" (+"+pendingRoll+")");
        return '<button type="button" class="chip" data-bg="ludo-tok" data-v="'+ti+'">🎯 '+bgEsc(lbl)+'</button>';
      }).join('')+'</div>'
    : '';
  const evHtml=eventObj&&eventObj.text?'<div class="ld-ev-bar '+bgEsc(eventObj.type||"")+'" data-anim-key="bgev:'+bgEsc(eventObj.ts||0)+'">'+bgEsc(eventObj.text)+'</div>':'';
  return '<section class="ld-arena">'
    +topStrip
    +'<div class="ld-pods-row top">'+podHtml(0,"left")+podHtml(1,"right")+'</div>'
    +'<div class="ld-board-stage">'+ludoBoardHtml(playerMeta,dispTokens,seatsMap,nTok,activeKey,movableSet,highlightKey)+'</div>'
    +'<div class="ld-pods-row bot">'+podHtml(3,"left")+podHtml(2,"right")+'</div>'
    +pickBar
    +evHtml
    +'</section>'
    +'<div class="bg-fs-extra">'+(extraButtons||"")+'</div>';
}
function bgRenderC4Screen(cfg){
  const {players,board,activeSeat,canPlay,lastIdx,winCells,dealId,turnBannerHtml,eventObj,extraButtons}=cfg;
  const stripHtml='<div class="sl-players-strip">'+players.map((p,i)=>'<div class="sl-pchip '+(i===activeSeat?'turn':'')+'"><span class="sl-pdot" style="background:'+p.color+';color:'+p.txtColor+'">'+(p.photo?'<img src="'+bgEsc(p.photo)+'" alt="">':bgEsc(p.short))+'</span><div class="sl-pchip-info"><b>'+bgEsc(p.name)+(p.isMe?' (You)':'')+'</b><small>'+(i===0?'🔴 Red discs':'🟡 Gold discs')+'</small></div></div>').join('')+'</div>';
  const evHtml=eventObj&&eventObj.text?'<div class="cg-event '+bgEsc(eventObj.type||"")+'" data-anim-key="bgev:'+bgEsc(eventObj.ts||0)+'">'+bgEsc(eventObj.text)+'</div>':'';
  const boardHtml=c4BoardHtml(board,canPlay&&!bgBusy,activeSeat,lastIdx,winCells,dealId);
  if(H.fsActive&&H.fsOrient==="landscape"){
    return '<div class="bg-fs-split"><div class="bg-fs-board-col is-c4">'+boardHtml+'</div><div class="bg-fs-side">'+turnBannerHtml+stripHtml+evHtml+'<div class="bg-fs-extra">'+(extraButtons||"")+'</div></div></div>';
  }
  return '<div class="bg-fs-split"><section class="c4-wrap">'+turnBannerHtml+boardHtml+evHtml+stripHtml+'</section><div class="bg-fs-extra">'+(extraButtons||"")+'</div></div>';
}
function bgRenderTttScreen(cfg){
  const {players,board,activeSeat,canPlay,winLine,infinity,queues,dealId,turnBannerHtml,eventObj,extraButtons}=cfg;
  const myQ=Array.isArray(queues?.[activeSeat])?queues[activeSeat]:[];
  const fadingIdx=infinity&&!winLine&&myQ.length>=3?myQ[0]:-1;
  const stripHtml='<div class="sl-players-strip">'+players.map((p,i)=>'<div class="sl-pchip '+(i===activeSeat?'turn':'')+'"><span class="sl-pdot" style="background:'+p.color+';color:'+p.txtColor+'">'+(p.photo?'<img src="'+bgEsc(p.photo)+'" alt="">':bgEsc(p.short))+'</span><div class="sl-pchip-info"><b>'+bgEsc(p.name)+(p.isMe?' (You)':'')+'</b><small>'+(i===0?'✕ Crosses':'◯ Noughts')+'</small></div></div>').join('')+'</div>';
  const evHtml=eventObj&&eventObj.text?'<div class="cg-event '+bgEsc(eventObj.type||"")+'" data-anim-key="bgev:'+bgEsc(eventObj.ts||0)+'">'+bgEsc(eventObj.text)+'</div>':'';
  const statusBar='<div class="sl-status-bar"><span>'+(infinity?'♾️ Infinity Mode · Max 3 marks each (no draws!)':'Classic 3×3 Tic-Tac-Toe')+'</span></div>';
  const boardHtml=tttBoardHtml(board,canPlay&&!bgBusy,winLine,fadingIdx,dealId);
  if(H.fsActive&&H.fsOrient==="landscape"){
    return '<div class="bg-fs-split"><div class="bg-fs-board-col is-ttt">'+boardHtml+'</div><div class="bg-fs-side">'+turnBannerHtml+statusBar+stripHtml+evHtml+'<div class="bg-fs-extra">'+(extraButtons||"")+'</div></div></div>';
  }
  return '<div class="bg-fs-split"><section class="ttt-wrap">'+turnBannerHtml+statusBar+boardHtml+evHtml+stripHtml+'</section><div class="bg-fs-extra">'+(extraButtons||"")+'</div></div>';
}
function bgRenderDraughtsScreen(cfg){
  const {players,board,activeSide,chainIdx,lastMove,canPlay,flipped,dealId,moveNo,turnBannerHtml,eventObj,extraButtons}=cfg;
  const [c0,c1]=drCountPieces(board);
  const legal=canPlay?drLegalMoves(board,activeSide,chainIdx):[];
  const mustCap=legal.length>0&&legal[0].cap>=0;
  const stripHtml='<div class="sl-players-strip">'+players.map((p,i)=>'<div class="sl-pchip '+(i===activeSide?'turn':'')+'"><span class="sl-pdot" style="background:'+p.color+';color:'+p.txtColor+'">'+(p.photo?'<img src="'+bgEsc(p.photo)+'" alt="">':bgEsc(p.short))+'</span><div class="sl-pchip-info"><b>'+bgEsc(p.name)+(p.isMe?' (You)':'')+'</b><small>'+(i===0?'🔴 Red · '+c0:'🟡 Gold · '+c1)+' left</small></div></div>').join('')+'</div>';
  const statusBar='<div class="sl-status-bar"><span>⚫ English Draughts (8×8)</span>'+(mustCap?'<span class="sl-crazy-pill imminent">⚔️ Capture mandatory!</span>':'<span>👑 Reach far row to King</span>')+'</div>';
  const evHtml=eventObj&&eventObj.text?'<div class="cg-event '+bgEsc(eventObj.type||"")+'" data-anim-key="bgev:'+bgEsc(eventObj.ts||0)+'">'+bgEsc(eventObj.text)+'</div>':'';
  const boardHtml=drBoardHtml(board,canPlay&&!bgBusy,activeSide,chainIdx,lastMove,flipped,dealId,moveNo);
  if(H.fsActive&&H.fsOrient==="landscape"){
    return '<div class="bg-fs-split"><div class="bg-fs-board-col">'+boardHtml+'</div><div class="bg-fs-side">'+turnBannerHtml+statusBar+stripHtml+evHtml+'<div class="bg-fs-extra">'+(extraButtons||"")+'</div></div></div>';
  }
  return '<div class="bg-fs-split"><section class="dr-wrap">'+turnBannerHtml+statusBar+boardHtml+evHtml+stripHtml+'</section><div class="bg-fs-extra">'+(extraButtons||"")+'</div></div>';
}
function bgRenderChessScreen(cfg){
  const {players,board,activeSide,castling,ep,lastMove,captured,canPlay,flipped,dealId,turnBannerHtml,eventObj,statusExtra,extraButtons}=cfg;
  const inCheck=chInCheck(board,activeSide);
  const mat=chMaterialDiff(board);
  const capOrder={q:5,r:4,b:3,n:2,p:1};
  const capStr=side=>(captured?.[side]||[]).slice().sort((a,b)=>(capOrder[b]||0)-(capOrder[a]||0)).map(x=>CH_CAP_GLYPH[x]||"").join("");
  const topSide=flipped?0:1,botSide=flipped?1:0;
  const topAdv=topSide===0?(mat>0?"+"+mat:""):(mat<0?"+"+(-mat):"");
  const botAdv=botSide===0?(mat>0?"+"+mat:""):(mat<0?"+"+(-mat):"");
  const capRow=(side,adv)=>'<div class="ch-cap-bar"><span style="font-weight:800;font-size:12px">'+(side===0?'♔ ':'♚ ')+bgEsc(players[side]?.name||"")+'</span><span class="ch-cap-pieces">'+(capStr(side)||'<span style="opacity:.35;font-size:11px">—</span>')+'</span>'+(adv?'<span class="ch-mat-adv">'+adv+'</span>':'')+'</div>';
  const stripHtml='<div class="sl-players-strip">'+players.map((p,i)=>{
    const elo=p.elo!=null?p.elo:(H.bgRanks[bgRankKey(p.name)]?.chessElo||1000);
    return '<div class="sl-pchip '+(i===activeSide?'turn':'')+'"><span class="sl-pdot" style="background:'+p.color+';color:'+p.txtColor+'">'+(p.photo?'<img src="'+bgEsc(p.photo)+'" alt="">':bgEsc(p.short))+'</span><div class="sl-pchip-info"><b>'+bgEsc(p.name)+(p.isMe?' (You)':'')+'</b><small>'+(i===0?'White':'Black')+' · ELO '+elo+'</small></div></div>';
  }).join('')+'</div>';
  const statusBar='<div class="sl-status-bar"><span>'+(statusExtra||'♟️ Standard Chess')+'</span>'+(inCheck?'<span class="sl-crazy-pill imminent">⚠️ CHECK!</span>':'<span>Tap a piece to see legal moves</span>')+'</div>';
  const evHtml=eventObj&&eventObj.text?'<div class="cg-event '+bgEsc(eventObj.type||"")+'" data-anim-key="bgev:'+bgEsc(eventObj.ts||0)+'">'+bgEsc(eventObj.text)+'</div>':'';
  const boardHtml=chBoardHtml(board,canPlay&&!bgBusy&&!bgAiThinking,activeSide,castling,ep,lastMove,flipped,dealId);
  if(H.fsActive&&H.fsOrient==="landscape"){
    return '<div class="bg-fs-split"><div class="bg-fs-board-col is-ch">'+capRow(topSide,topAdv)+boardHtml+capRow(botSide,botAdv)+'</div><div class="bg-fs-side">'+turnBannerHtml+statusBar+stripHtml+evHtml+'<div class="bg-fs-extra">'+(extraButtons||"")+'</div></div></div>';
  }
  return '<div class="bg-fs-split"><section class="ch-wrap">'+turnBannerHtml+statusBar+capRow(topSide,topAdv)+boardHtml+capRow(botSide,botAdv)+evHtml+stripHtml+'</section><div class="bg-fs-extra">'+(extraButtons||"")+'</div></div>';
}

function bgRender(){
  if(!bgScreen)return;
  const gm=bgGameMeta(bgGame);
  if(bgScreen==="hub"){
    const rows=(typeof rkRowsFor==="function")?rkRowsFor("board"):bgRankRows(),leader=rows[0];
    const qRows=(typeof rkRowsFor==="function")?rkRowsFor("quick"):[];
    const bItems=admGetVisibleSectionItems("boardGames");
    const heroHtml=chifNovaHubHeroHtml({artKey:"boardGames",fallbackIco:"♟️",kicker:"TABLETOP CLASSICS · RANKED",title:"Board Games",sub:"Play Offline (Pass &amp; Play), vs AI, or Online — every win saves to the Rank Board.",accent:"#a78bfa",count:bItems.length});
    const rankBar='<div class="nvh-rank-bar"><span class="nvh-rank-ico">🏆</span><div class="nvh-rank-copy"><b>All-Time Board Games Ranks</b><small>'+(leader?('Current #1: '+bgEsc(leader.name)+' · '+leader.wins+' '+(leader.wins===1?'win':'wins')):'No board game wins yet — play to claim #1!')+(qRows.length?(' · ⚡ Quick #1: '+bgEsc(qRows[0].name)):(''))+'</small></div><button type="button" class="nvh-rank-btn" data-rk-open="board">View</button></div>';
    const gameBtns=admRenderHubButtonsHtml("boardGames","hub");
    bgMount(heroHtml+rankBar+'<div class="nvh-grid">'+gameBtns+'</div>');
    return;
  }
  if(bgScreen==="game-mode"){
    const pText=gm.minP===gm.maxP?(gm.maxP+" players"):(gm.minP+"–"+gm.maxP+" players");
    let chessRankBanner="",aiModeBtn="";
    if(bgGame==="chess"){
      const chRows=bgChessRankRows(),topCh=chRows[0];
      chessRankBanner='<div class="bg-rank-banner"><div><b>♟️ Chess ELO Ranks</b><small>'+(topCh?('#1: '+topCh.name+' · '+topCh.elo+' ELO ('+topCh.w+'W-'+topCh.d+'D-'+topCh.l+'L)'):'No Chess ratings yet — play a match to get ranked!')+'</small></div><button class="chip on" data-bg="chess-ranks">View</button></div>';
      aiModeBtn='<button type="button" class="bg-mode-btn" style="background:linear-gradient(145deg,#7c3aed,#3b1d78)" data-bg="ai-setup"><span class="cg-m-ico">🤖</span><div><b>Play vs AI</b><small>Solo vs CHIFCHAF Chess AI · Easy (800), Medium (1150) &amp; Hard (1450).</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>';
    }
    bgMount('<div class="idg-intro"><b>'+gm.emoji+' '+bgEsc(gm.name)+'</b><p>'+bgEsc(gm.desc)+'</p></div>'
      +chessRankBanner
      +'<div class="cg-mode-grid">'
      +aiModeBtn
      +'<button type="button" class="bg-mode-btn '+gm.btnCls+'" data-bg="off-setup"><span class="cg-m-ico">📱</span><div><b>Offline (Pass &amp; Play)</b><small>'+pText+' on one phone · Instant play &amp; saves to Rank Board.</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'<button type="button" class="bg-mode-btn" style="background:linear-gradient(145deg,#3b52a8,#20285e)" data-bg="on-start"><span class="cg-m-ico">🌐</span><div><b>Online (Multiplayer)</b><small>'+pText+' on separate phones · Live synced board &amp; avatars.</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'</div>');
    return;
  }
  if(bgScreen==="off-setup"){
    const s=bgOffSetup;
    while(s.players.length<gm.minP)s.players.push("Player "+(s.players.length+1));
    if(s.players.length>gm.maxP)s.players=s.players.slice(0,gm.maxP);
    const n=s.players.length;
    if(bgGame==="chess"&&s.chessAi){
      const pName=s.chessAiPlayer||H.savedProfile?.name||"Player 1";
      const curLvl=CH_AI_LEVELS[s.chessAiLevel]||CH_AI_LEVELS.medium;
      bgMount('<div class="idg-intro"><b>🤖 Chess vs AI</b><p>Play solo against CHIFCHAF AI. Wins, draws, and losses update your Chess ELO rating and add wins to the All-Time Rank Board.</p></div>'
        +'<div class="sec"><h3>Your Name (for Chess ELO &amp; Ranks)</h3><input id="bg-ai-player" value="'+bgEsc(pName)+'" placeholder="Your name" maxlength="18" autocomplete="off"></div>'
        +'<div class="sec"><h3><span>AI Difficulty</span><span>'+curLvl.elo+' ELO</span></h3><div class="chips">'
        +Object.values(CH_AI_LEVELS).map(l=>'<button type="button" class="chip '+(s.chessAiLevel===l.id?'on':'')+'" data-bg="ch-ailvl" data-v="'+l.id+'">'+bgEsc(l.name)+' ('+l.elo+')</button>').join('')
        +'</div><p class="idg-small" style="margin:8px 0 0">'+bgEsc(curLvl.desc)+'</p></div>'
        +'<div class="sec"><h3>Play as</h3><div class="chips">'
        +'<button type="button" class="chip '+(s.chessHumanSide==="white"?'on':'')+'" data-bg="ch-side" data-v="white">♔ White (First)</button>'
        +'<button type="button" class="chip '+(s.chessHumanSide==="black"?'on':'')+'" data-bg="ch-side" data-v="black">♚ Black</button>'
        +'<button type="button" class="chip '+(s.chessHumanSide==="random"?'on':'')+'" data-bg="ch-side" data-v="random">🎲 Random</button>'
        +'</div></div>'
        +'<button class="btn" data-bg="off-start">Start Chess vs '+bgEsc(curLvl.name)+'</button>');
      return;
    }
    const badgeFor=i=>{
      if(bgGame==="ludo"){const st=ludoSeatList(n)[i];return {bg:BG_LUDO_COLORS[st].bg,txt:BG_LUDO_COLORS[st].txt,lbl:"P"+(i+1)}}
      if(bgGame==="connect4")return i===0?{bg:"#ff4769",txt:"#fff",lbl:"🔴"}:{bg:"#ffd54a",txt:"#241500",lbl:"🟡"};
      if(bgGame==="ttt")return i===0?{bg:"#ff5c76",txt:"#fff",lbl:"✕"}:{bg:"#5cd1ff",txt:"#092030",lbl:"◯"};
      if(bgGame==="draughts")return i===0?{bg:"#ff5c76",txt:"#fff",lbl:"🔴"}:{bg:"#ffd54a",txt:"#241500",lbl:"🟡"};
      if(bgGame==="chess")return i===0?{bg:"#fffdf7",txt:"#1c1a29",lbl:"♔"}:{bg:"#262338",txt:"#ffe36a",lbl:"♚"};
      return {bg:BG_TOKEN_COLORS[i%4].bg,txt:BG_TOKEN_COLORS[i%4].txt,lbl:"P"+(i+1)};
    };
    let optionsHtml="";
    if(bgGame==="snakes"){
      if(s.mapId==="modular"&&!s.previewMap)s.previewMap=bgGenerateModularMap(s.modSize,"neon","Modular Random");
      const previewMap=bgResolveMap(s.mapId,s.modSize,s.previewMap);
      const mapChips=BG_SL_MAPS.map(m=>'<button type="button" class="chip '+(s.mapId===m.id?'on':'')+'" data-bg="off-map" data-v="'+m.id+'">'+bgEsc(m.name)+'</button>').join('');
      const modSizeRow=s.mapId==="modular"?'<div class="row" style="margin-top:10px;justify-content:space-between;flex-wrap:wrap"><div class="chips"><button type="button" class="chip '+(s.modSize===8?'on':'')+'" data-bg="off-modsize" data-v="8">8×8 (64)</button><button type="button" class="chip '+(s.modSize===10?'on':'')+'" data-bg="off-modsize" data-v="10">10×10 (100)</button></div><button type="button" class="chip" data-bg="off-reroll">🎲 Re-roll map</button></div>':'';
      optionsHtml='<div class="sec"><h3><span>Board Map</span><span>'+previewMap.size+'×'+previewMap.size+'</span></h3><div class="chips">'+mapChips+'</div>'+modSizeRow
        +'<div class="sl-preview-wrap">'+slBoardHtml(previewMap,[],"","prev:"+previewMap.id+":"+(previewMap.ladders?.[0]?.[0]||0)+":"+(previewMap.snakes?.[0]?.[0]||0))+'</div>'
        +'<div class="chips" style="margin-top:10px"><button type="button" class="chip '+(s.crazyMode?'on':'')+'" data-bg="off-crazy">🌀 Crazy Shifting Snakes &amp; Ladders: '+(s.crazyMode?'On':'Off')+'</button></div>'
        +(s.crazyMode?'<p class="idg-small" style="margin:8px 0 0">Every 3 turns, all snakes &amp; ladders randomly relocate across the board!</p>':'')+'</div>';
    }else if(bgGame==="ludo"){
      optionsHtml='<div class="sec"><h3>Game length</h3><div class="chips"><button type="button" class="chip '+(s.ludoTokens===4?'on':'')+'" data-bg="off-ldtok" data-v="4">🎯 Classic (4 tokens)</button><button type="button" class="chip '+(s.ludoTokens===2?'on':'')+'" data-bg="off-ldtok" data-v="2">⚡ Quick (2 tokens)</button></div><p class="idg-small" style="margin:8px 0 0">Roll a 6 to leave the yard. Safe ★ squares protect tokens from capture.</p></div>';
    }else if(bgGame==="ttt"){
      optionsHtml='<div class="sec"><h3>Mode</h3><div class="chips"><button type="button" class="chip '+(!s.tttInfinity?'on':'')+'" data-bg="off-tttmode" data-v="0">❌ Classic 3×3</button><button type="button" class="chip '+(s.tttInfinity?'on':'')+'" data-bg="off-tttmode" data-v="1">♾️ Infinity Mode (No draws)</button></div><p class="idg-small" style="margin:8px 0 0">'+(s.tttInfinity?'Each player keeps at most 3 marks on the board — placing a 4th removes your oldest mark!':'Classic 3-in-a-row rules.')+'</p></div>';
    }else if(bgGame==="chess"){
      optionsHtml='<div class="sec"><h3>Board view</h3><div class="chips"><button type="button" class="chip '+(s.chessAutoFlip?'on':'')+'" data-bg="ch-autoflip">🔄 Auto-flip board each turn: '+(s.chessAutoFlip?'On':'Off')+'</button></div><p class="idg-small" style="margin:8px 0 0">Player 1 starts as ♔ White, Player 2 as ♚ Black. ELO updates after every game!</p></div>';
    }
    bgMount('<div class="idg-intro"><b>📱 Offline '+bgEsc(gm.name)+'</b><p>Pass one phone around ('+(gm.minP===gm.maxP?gm.maxP:gm.minP+'–'+gm.maxP)+' players). Wins save straight to the All-Time Rank Board.</p></div>'
      +'<div class="sec"><h3><span>Players</span><span>'+n+'/'+gm.maxP+'</span></h3>'
      +s.players.map((p,i)=>{const bd=badgeFor(i);return '<div class="row"><span class="sl-pdot" style="background:'+bd.bg+';color:'+bd.txt+'">'+bd.lbl+'</span><input data-bg-offp="'+i+'" value="'+bgEsc(p)+'" placeholder="Player '+(i+1)+'" maxlength="18" autocomplete="off">'+(gm.maxP>gm.minP?'<button type="button" class="ib" data-bg="off-delp" data-v="'+i+'" '+(n<=gm.minP?'disabled':'')+'>✕</button>':'')+'</div>'}).join('')
      +(gm.maxP>gm.minP?'<button type="button" class="btn ghost" style="margin:8px 0 0;padding:12px" data-bg="off-addp" '+(n>=gm.maxP?'disabled':'')+'>+ Add player</button>':'')+'</div>'
      +optionsHtml+'<button class="btn" data-bg="off-start">Start '+bgEsc(gm.name)+'</button>');
    return;
  }
  if(bgScreen==="off-play"){
    const g=bgOff;if(!g){bgScreen="off-setup";bgRender();return}
    const isOver=g.winnerIdx!=null||g.draw;
    const holdBoard=isOver&&bgChEndAckDealId!==g.dealId;
    if(isOver&&!bgAnimBusy&&!holdBoard){
      const eloLine=g.eloNote?'<p class="b-winner-caption" style="margin-top:6px">♟️ '+bgEsc(g.eloNote)+'</p>':'';
      if(g.draw){
        bgMount('<div class="b-winner" style="background:linear-gradient(145deg,#c9b8ff,#7d6ae0);color:#171130"><div>🤝</div><p>'+bgEsc(gm.name.toUpperCase())+'</p><h1>It’s a Draw!</h1><p class="b-winner-caption" style="color:#1c1438">'+(g.drawReason?bgEsc(g.drawReason):'Nobody blinked. Run it back!')+'</p>'+eloLine+'</div>'
          +'<button class="btn" data-bg="off-rematch">Play again (swap sides)</button><button class="btn ghost" data-bg="view-win-board">👀 View Final Board</button><button class="btn ghost" data-bg="'+(g.isAi?'ai-setup':'off-setup')+'">Change settings</button>'+(g.game==="chess"?'<button class="btn ghost" data-bg="chess-ranks">♟️ View Chess ELO Ranks</button>':''));
      }else{
        const w=g.players[g.winnerIdx];
        bgMount('<div class="b-winner"><div>🏆</div><p>'+bgEsc(gm.name.toUpperCase())+' WINNER</p><h1>'+bgEsc(w.name)+'</h1><p class="b-winner-caption">'+(g.game==="chess"&&g.isAi&&g.winnerIdx===g.aiSide?'AI takes this match — rematch to win your ELO back!':'+1 win saved to the All-Time Rank Board!')+'</p>'+eloLine+'</div>'
          +'<button class="btn" data-bg="off-rematch">Play again (swap sides)</button><button class="btn ghost" data-bg="view-win-board">👀 View Winning Board</button><button class="btn ghost" data-bg="'+(g.isAi?'ai-setup':'off-setup')+'">Change players / settings</button>'+(g.game==="chess"?'<button class="btn ghost" data-bg="chess-ranks">♟️ View Chess ELO Ranks</button>':'<button class="btn ghost" data-bg="ranks">🏆 View All-Time Rank Board</button>'));
      }
      return;
    }
    const cur=g.players[g.turnIdx];
    const winName=!g.draw&&g.winnerIdx!=null?(g.players[g.winnerIdx]?.name||"Winner"):"";
    const endMeta=isOver?bgBuildEndMeta(g.game,Boolean(g.draw),winName,"",{endReason:g.endReason,drawReason:g.drawReason,lastMove:g.lastMove,eloNote:g.eloNote,winCells:g.winCells,winLine:g.winLine,rematchAction:"off-rematch"}):null;
    const overBanner=isOver
      ? '<div class="cg-turn-banner settled" data-anim-key="bgover:'+g.dealId+'"><span class="sl-pdot" style="background:#ffe36a;color:#211600">'+endMeta.ico+'</span><div class="cg-turn-banner-txt"><strong>'+bgEsc(endMeta.title)+'</strong><span>'+bgEsc(endMeta.kicker)+'</span></div></div>'
      : '';
    const peekBar=isOver&&bgChPeekBoard
      ? '<div class="ch-peek-bar"><div><b>'+endMeta.ico+' '+bgEsc(endMeta.title)+'</b><small>'+bgEsc(endMeta.kicker)+'</small></div><div class="ch-peek-acts"><button type="button" class="chip on" data-bg="off-rematch">↻ Play Again</button><button type="button" class="chip" data-bg="ch-end-next">Results →</button></div></div>'
      : '';
    const endModal=isOver&&!bgAnimBusy&&bgChEndReadyDealId===g.dealId&&!bgChPeekBoard?chEndPopModalHtml(endMeta):"";
    const banner=isOver?overBanner:'<div class="cg-turn-banner mine" data-anim-key="ot:'+g.game+':'+g.turnIdx+':'+(g.lastEvent?.ts||0)+'"><span class="sl-pdot" style="background:'+cur.color+';color:'+cur.txtColor+'">'+bgEsc(cur.short)+'</span><div class="cg-turn-banner-txt"><strong>'+gm.emoji+' '+bgEsc(cur.name)+'’s Turn</strong><span>'+(g.game==="snakes"||g.game==="ludo"?"Tap Roll Dice below":g.game==="connect4"?"Tap a column to drop your disc":g.game==="ttt"?"Tap an empty square":"Tap a piece, then a highlighted square")+'</span></div></div>';
    const extra=isOver?peekBar:'<button class="btn ghost" data-bg="off-setup">Restart / Settings</button>';
    if(g.game==="snakes"){
      const pawns=g.players.map(p=>({...p,tile:bgAnimPos[p.key]??g.positions[p.key]??0,glide:bgAnimGlide[p.key]||"",isMe:false}));
      bgMount(bgRenderSlBoardScreen({map:g.map,crazyMode:g.crazyMode,turnsUntilShift:g.turnsUntilShift,shiftSeq:g.shiftSeq,pawns,activeKey:bgAnimBusy&&g.lastMove?g.lastMove.actorKey:cur.key,turnBannerHtml:banner,eventObj:g.lastEvent,canRoll:!isOver,rollBtnText:"🎲 Roll Dice ("+cur.name+")",waitText:isOver?("🏆 "+winName+" reached the finish!"):(""),extraButtons:extra}),endModal);
    }else if(g.game==="ludo"){
      bgMount(bgRenderLudoScreen({playerMeta:g.players,tokensMap:g.tokens,seatsMap:g.seatsMap,nTok:g.nTok,activeKey:cur.key,myKey:"",subPhase:g.subPhase,pendingRoll:g.pendingRoll,validTokens:g.validTokens,turnBannerHtml:banner,eventObj:g.lastEvent,canAct:!isOver,rollBtnText:"🎲 Roll Dice ("+cur.name+")",waitText:"",extraButtons:extra}),endModal);
    }else if(g.game==="connect4"){
      bgMount(bgRenderC4Screen({players:g.players,board:g.board,activeSeat:g.turnIdx,canPlay:!isOver,lastIdx:g.lastIdx,winCells:g.winCells,dealId:g.dealId,turnBannerHtml:banner,eventObj:g.lastEvent,extraButtons:extra}),endModal);
    }else if(g.game==="ttt"){
      bgMount(bgRenderTttScreen({players:g.players,board:g.board,activeSeat:g.turnIdx,canPlay:!isOver,winLine:g.winLine,infinity:g.infinity,queues:g.queues,dealId:g.dealId,turnBannerHtml:banner,eventObj:g.lastEvent,extraButtons:extra}),endModal);
    }else if(g.game==="draughts"){
      bgMount(bgRenderDraughtsScreen({players:g.players,board:g.board,activeSide:g.turnIdx,chainIdx:g.chainIdx,lastMove:g.lastMove,canPlay:!isOver,flipped:false,dealId:g.dealId,moveNo:g.moveNo||0,turnBannerHtml:banner,eventObj:g.lastEvent,extraButtons:extra}),endModal);
    }else if(g.game==="chess"){
      const isAiTurn=!isOver&&g.isAi&&g.turnIdx===g.aiSide;
      const flipped=g.isAi?(g.humanSide===1):(g.autoFlip&&g.turnIdx===1);
      const chBanner=isOver
        ? overBanner
        : isAiTurn
        ? '<div class="cg-turn-banner dealer-act" data-anim-key="ai:'+g.moveNo+'"><span class="sl-pdot" style="background:'+cur.color+';color:'+cur.txtColor+'">🤖</span><div class="cg-turn-banner-txt"><strong>🤖 '+bgEsc(cur.name)+' is thinking…</strong><span>Calculating best move</span></div></div>'
        : '<div class="cg-turn-banner mine" data-anim-key="cht:'+g.turnIdx+':'+g.moveNo+'"><span class="sl-pdot" style="background:'+cur.color+';color:'+cur.txtColor+'">'+bgEsc(cur.short)+'</span><div class="cg-turn-banner-txt"><strong>♟️ '+bgEsc(cur.name)+'’s Turn ('+(g.turnIdx===0?'White':'Black')+')</strong><span>Tap a piece, then tap a glowing target square</span></div></div>';
      const pRender=g.players.map((p,i)=>({...p,elo:g.isAi&&i===g.aiSide?g.aiElo:null}));
      const chExtra=isOver
        ? peekBar
        : '<div class="row" style="gap:8px"><button class="btn ghost" style="margin:0;padding:13px;font-size:15px" data-bg="ch-resign">🏳️ Resign</button><button class="btn ghost" style="margin:0;padding:13px;font-size:15px" data-bg="'+(g.isAi?'ai-setup':'off-setup')+'">Restart / Settings</button></div>';
      bgMount(bgRenderChessScreen({players:pRender,board:g.board,activeSide:g.turnIdx,castling:g.castling,ep:g.ep,lastMove:g.lastMove,captured:g.captured,canPlay:!isOver&&!isAiTurn,flipped,dealId:g.dealId,turnBannerHtml:chBanner,eventObj:g.lastEvent,statusExtra:g.isAi?('🤖 vs '+CH_AI_LEVELS[g.aiLevel].name+' ('+g.aiElo+' ELO)'):'♟️ Standard Chess (8×8)',extraButtons:chExtra}),endModal);
    }
    return;
  }
  if(bgScreen==="on-start"){
    bgMount('<div class="idg-intro"><b>🌐 Online '+bgEsc(gm.name)+'</b><p>Host a room and share the 7-character code ('+(gm.minP===gm.maxP?gm.maxP:'up to '+gm.maxP)+' players). Every win saves to the All-Time Rank Board.</p></div>'
      +'<button class="btn" data-bg="hostform">Create a room</button><button class="btn ghost" data-bg="joinform">Join a room</button>');
    return;
  }
  if(bgScreen==="create"||bgScreen==="join"){
    const c=bgScreen==="create";
    bgMount('<div class="idg-entry-hero"><span>'+(c?'HOST ':'JOIN ')+bgEsc(gm.name.toUpperCase())+'</span><b>'+(c?'Open a board game room':'Enter the room code')+'</b><p>'+(c?'Up to '+gm.maxP+' players can join this room.':'Use the 7-character code shown on the host’s screen.')+'</p></div>'
      +profileFieldHtml()+(c?'':'<div class="sec idg-code-entry"><h3>Room code</h3><input id="bg-code" maxlength="7" value="'+bgEsc(bgJoinCode)+'" placeholder="7-character code" autocapitalize="characters"></div>')
      +'<button class="btn" data-bg="'+(c?'make':'join')+'">'+(c?'Create room':'Join room')+'</button>');
    return;
  }
  if(!bgRoom){bgScreen="on-start";bgRender();return}
  const ps=bgIds();
  if(bgScreen==="lobby"){
    let hostSettings="";
    const startBtn='<button class="btn" data-bg="start" '+(ps.length<gm.minP||ps.length>gm.maxP?'disabled':'')+'>'+(ps.length<gm.minP?'Need '+gm.minP+' players ('+ps.length+'/'+gm.minP+')':ps.length>gm.maxP?'Max '+gm.maxP+' players':'Start '+bgEsc(gm.name))+'</button>';
    if(bgGame==="snakes"){
      const mapId=bgMeta.mapId||"classic10",modSize=+bgMeta.modSize===8?8:10,crazyOn=Boolean(bgMeta.crazyMode);
      const previewMap=bgResolveMap(mapId,modSize,bgMeta.customMap);
      const mapChips=BG_SL_MAPS.map(m=>'<button type="button" class="chip '+(mapId===m.id?'on':'')+'" data-bg="set-map" data-v="'+m.id+'">'+bgEsc(m.name)+'</button>').join('');
      hostSettings=bgHost
        ? '<div class="sec"><h3><span>Board Map</span><span>'+previewMap.size+'×'+previewMap.size+'</span></h3><div class="chips">'+mapChips+'</div>'
          +(mapId==="modular"?'<div class="row" style="margin-top:10px;justify-content:space-between;flex-wrap:wrap"><div class="chips"><button type="button" class="chip '+(modSize===8?'on':'')+'" data-bg="set-modsize" data-v="8">8×8 (64)</button><button type="button" class="chip '+(modSize===10?'on':'')+'" data-bg="set-modsize" data-v="10">10×10 (100)</button></div><button type="button" class="chip" data-bg="reroll-map">🎲 Re-roll map</button></div>':'')
          +'<div class="sl-preview-wrap">'+slBoardHtml(previewMap,[],"","lprev:"+previewMap.id+":"+(previewMap.ladders?.[0]?.[0]||0)+":"+(previewMap.snakes?.[0]?.[0]||0))+'</div>'
          +'<div class="chips" style="margin-top:10px"><button type="button" class="chip '+(crazyOn?'on':'')+'" data-bg="toggle-crazy">🌀 Crazy Shifting: '+(crazyOn?'On':'Off')+'</button></div>'+startBtn+'</div>'
        : '<div class="sec"><h3><span>Table settings (host)</span><span>'+previewMap.size+'×'+previewMap.size+'</span></h3><p class="idg-small" style="margin:0 0 8px">🗺️ '+bgEsc(previewMap.name)+' · 🌀 Crazy Mode: '+(crazyOn?'On':'Off')+'</p><div class="sl-preview-wrap">'+slBoardHtml(previewMap,[],"","gprev:"+previewMap.id+":"+(previewMap.ladders?.[0]?.[0]||0))+'</div></div><p class="idg-intro">Waiting for the host to start…</p>';
    }else if(bgGame==="ludo"){
      const nTok=+bgMeta.ludoTokens===2?2:4;
      hostSettings=bgHost
        ? '<div class="sec"><h3>Ludo settings</h3><div class="chips"><button type="button" class="chip '+(nTok===4?'on':'')+'" data-bg="set-ldtok" data-v="4">🎯 Classic (4 tokens)</button><button type="button" class="chip '+(nTok===2?'on':'')+'" data-bg="set-ldtok" data-v="2">⚡ Quick (2 tokens)</button></div>'+startBtn+'</div>'
        : '<div class="sec"><h3>Table settings (host)</h3><p class="idg-small" style="margin:0">🎯 '+(nTok===2?'Quick Mode (2 tokens each)':'Classic Mode (4 tokens each)')+'</p></div><p class="idg-intro">Waiting for the host to start…</p>';
    }else if(bgGame==="ttt"){
      const inf=Boolean(bgMeta.tttInfinity);
      hostSettings=bgHost
        ? '<div class="sec"><h3>Tic-Tac-Toe mode</h3><div class="chips"><button type="button" class="chip '+(!inf?'on':'')+'" data-bg="set-tttinf" data-v="0">❌ Classic 3×3</button><button type="button" class="chip '+(inf?'on':'')+'" data-bg="set-tttinf" data-v="1">♾️ Infinity Mode (No draws)</button></div>'+startBtn+'</div>'
        : '<div class="sec"><h3>Table settings (host)</h3><p class="idg-small" style="margin:0">'+(inf?'♾️ Infinity Mode (max 3 marks each)':'❌ Classic 3×3')+'</p></div><p class="idg-intro">Waiting for the host to start…</p>';
    }else{
      hostSettings=bgHost?('<div class="sec"><h3>Ready to play?</h3>'+startBtn+'</div>'):'<p class="idg-intro">Waiting for the host to start…</p>';
    }
    bgMount('<div class="idg-intro"><p>ROOM CODE</p><div class="idg-code">'+bgRoom+'</div><p style="text-align:center">'+gm.emoji+' '+bgEsc(gm.name)+' Online · '+(gm.minP===gm.maxP?gm.maxP:gm.minP+'–'+gm.maxP)+' players</p></div>'
      +'<div class="sec"><h3>Players · '+ps.length+'/'+gm.maxP+'</h3>'+ps.map((id,i)=>'<div class="idg-player"><span class="sl-pdot" style="background:'+BG_TOKEN_COLORS[i%4].bg+';color:'+BG_TOKEN_COLORS[i%4].txt+'">'+(bgPlayers[id]?.photo?'<img src="'+bgEsc(bgPlayers[id].photo)+'" alt="">':'P'+(i+1))+'</span><b>'+bgEsc(bgName(id))+'</b>'+(id===H.uid?' · You':'')+(id===bgMeta.hostUid?' · Host':'')+'</div>').join('')+'</div>'
      +hostSettings+'<button class="btn ghost" data-bg="leave">Leave room</button>');
    return;
  }
  const isOverOn=Boolean(bgScreen==="finished"||bgState.phase==="finished");
  const dIdOn=+bgState.dealId||0;
  const chOnlinePendingEnd=isOverOn&&bgChEndAckDealId!==dIdOn;
  if(isOverOn&&!bgAnimBusy&&!chOnlinePendingEnd){
    const isDraw=Boolean(bgState.isDraw),wUid=bgState.winnerUid||"";
    if(isDraw){
      bgMount('<div class="b-winner" style="background:linear-gradient(145deg,#c9b8ff,#7d6ae0);color:#171130"><div>🤝</div><p>'+bgEsc(gm.name.toUpperCase())+'</p><h1>It’s a Draw!</h1><p class="b-winner-caption" style="color:#1c1438">Dead heat — ready for a rematch?</p></div>'
        +'<button class="btn ghost" data-bg="view-win-board">👀 View Final Board</button>'
        +(bgHost?'<button class="btn" data-bg="start">Play rematch</button><button class="btn ghost" data-bg="returnlobby">Return everyone to lobby</button><button class="btn ghost" data-bg="close">Close room</button>':'<p class="idg-small" style="text-align:center">Waiting for the host…</p><button class="btn ghost" data-bg="leave">Leave room</button>'));
    }else{
      const eloLine=bgState.eloNote?'<p class="b-winner-caption" style="margin-top:6px">♟️ '+bgEsc(bgState.eloNote)+'</p>':'';
      bgMount('<div class="b-winner"><div>🏆</div><p>'+bgEsc(gm.name.toUpperCase())+' WINNER</p><h1>'+bgEsc(bgName(wUid))+'</h1>'
        +(bgPlayers[wUid]?.photo?'<div class="nhie-winner-avatars"><img src="'+bgEsc(bgPlayers[wUid].photo)+'" alt=""></div>':'')
        +'<p class="b-winner-caption">+1 win saved to the All-Time Rank Board!</p>'+eloLine+'</div>'
        +'<button class="btn ghost" data-bg="view-win-board">👀 View Winning Board</button>'
        +(bgGame==="chess"?'<button class="btn ghost" data-bg="chess-ranks">♟️ View Chess ELO Ranks</button>':'')
        +(bgHost?'<button class="btn" data-bg="start">Play another match</button><button class="btn ghost" data-bg="returnlobby">Return everyone to lobby</button><button class="btn ghost" data-bg="close">Close room</button>':'<p class="idg-small" style="text-align:center">Waiting for the host…</p><button class="btn ghost" data-bg="leave">Leave room</button>'));
    }
    return;
  }
  // Active Online Board (also stays rendered when inspecting a finished game!)
  const order=Array.isArray(bgState.order)&&bgState.order.length?bgState.order.filter(id=>bgPlayers[id]):ps;
  const gType=bgState.game||bgGame;
  const myTurn=!isOverOn&&bgState.turnUid===H.uid&&bgState.phase==="playing";
  const hostBtns=bgHost?'<div class="row" style="gap:8px"><button class="btn ghost" style="margin:0;padding:13px;font-size:15px" data-bg="returnlobby">Lobby</button><button class="btn ghost" style="margin:0;padding:13px;font-size:15px" data-bg="close">Close room</button></div>':'';
  const wUidOn=bgState.winnerUid||"";
  const endMetaOn=isOverOn?bgBuildEndMeta(gType,Boolean(bgState.isDraw),bgName(wUidOn),bgPlayers[wUidOn]?.photo||"",{endReason:bgState.endReason,drawReason:bgState.drawReason,lastMove:bgState.lastMove||null,eloNote:bgState.eloNote||"",winCells:bgState.winCells||null,winLine:bgState.winLine||null,rematchAction:bgHost?"start":""}):null;
  const overBannerOn=isOverOn
    ? '<div class="cg-turn-banner settled" data-anim-key="bgoveron:'+dIdOn+'"><span class="sl-pdot" style="background:#ffe36a;color:#211600">'+endMetaOn.ico+'</span><div class="cg-turn-banner-txt"><strong>'+bgEsc(endMetaOn.title)+'</strong><span>'+bgEsc(endMetaOn.kicker)+'</span></div></div>'
    : '';
  const peekBarOn=isOverOn&&bgChPeekBoard
    ? '<div class="ch-peek-bar"><div><b>'+endMetaOn.ico+' '+bgEsc(endMetaOn.title)+'</b><small>'+bgEsc(endMetaOn.kicker)+'</small></div><div class="ch-peek-acts">'+(bgHost?'<button type="button" class="chip on" data-bg="start">↻ Rematch</button>':'')+'<button type="button" class="chip'+(bgHost?'':' on')+'" data-bg="ch-end-next">Results →</button></div></div>'
    : '';
  const endModalOn=isOverOn&&!bgAnimBusy&&bgChEndReadyDealId===dIdOn&&!bgChPeekBoard?chEndPopModalHtml(endMetaOn):"";
  const mkBanner=(myMsg,mySub,waitSub)=>isOverOn?overBannerOn:(myTurn
    ? '<div class="cg-turn-banner mine" data-anim-key="bgt:'+H.uid+':'+(bgState.actionSeq||0)+'"><div class="cg-turn-banner-txt"><strong>'+bgEsc(myMsg)+'</strong><span>'+bgEsc(mySub)+'</span></div></div>'
    : '<div class="cg-turn-banner" data-anim-key="bgt:'+bgEsc(bgState.turnUid)+':'+(bgState.actionSeq||0)+'">'+(bgPlayers[bgState.turnUid]?.photo?'<img src="'+bgEsc(bgPlayers[bgState.turnUid].photo)+'" alt="">':'')+'<div class="cg-turn-banner-txt"><strong>⏳ '+bgEsc(bgName(bgState.turnUid))+'’s turn</strong><span>'+bgEsc(waitSub)+'</span></div></div>');
  const onExtra=(isOverOn?peekBarOn:'')+hostBtns;

  if(gType==="snakes"){
    const map=bgState.map||bgResolveMap("classic10",10,null),truePos=bgState.positions||{};
    const pawns=order.map((id,i)=>({key:id,name:bgName(id),photo:bgPlayers[id]?.photo||"",color:BG_TOKEN_COLORS[i%4].bg,txtColor:BG_TOKEN_COLORS[i%4].txt,short:bgName(id).slice(0,2).toUpperCase(),tile:bgAnimPos[id]??truePos[id]??0,glide:bgAnimGlide[id]||"",isMe:id===H.uid}));
    bgMount(bgRenderSlBoardScreen({map,crazyMode:Boolean(bgState.crazyMode),turnsUntilShift:+bgState.turnsUntilShift||3,shiftSeq:+bgState.shiftSeq||0,pawns,activeKey:bgAnimBusy&&bgState.lastMove?bgState.lastMove.actorKey:bgState.turnUid,turnBannerHtml:mkBanner("⭐ YOUR TURN — ROLL THE DICE!","Climb ladders, dodge snakes!","Waiting for "+bgName(bgState.turnUid)+" to roll…"),eventObj:bgState.lastEvent,canRoll:myTurn,rollBtnText:"🎲 Roll Dice",waitText:isOverOn?("🏆 "+bgName(wUidOn)+" won!"):("⏳ Waiting for "+bgName(bgState.turnUid)+" to roll…"),extraButtons:onExtra}),endModalOn);
  }else if(gType==="ludo"){
    const nTok=+bgState.nTok===2?2:4,seatsMap=bgState.seatsMap||{},tokensMap=bgState.tokens||{};
    const pMeta=order.map((id,i)=>{const s=seatsMap[id]??ludoSeatList(order.length)[i]??i;return {key:id,name:bgName(id),photo:bgPlayers[id]?.photo||"",seat:s,color:BG_LUDO_COLORS[s].bg,txtColor:BG_LUDO_COLORS[s].txt,short:bgName(id).slice(0,2).toUpperCase(),isMe:id===H.uid}});
    const sub=bgState.subPhase||"roll",valid=Array.isArray(bgState.validTokens)?bgState.validTokens:[];
    const myColorLbl=seatsMap[H.uid]!=null?BG_LUDO_COLORS[seatsMap[H.uid]].lbl:"";
    bgMount(bgRenderLudoScreen({playerMeta:pMeta,tokensMap,seatsMap,nTok,activeKey:bgState.turnUid,myKey:H.uid,subPhase:sub,pendingRoll:+bgState.pendingRoll||0,validTokens:valid,turnBannerHtml:mkBanner(sub==="choose"?"⭐ PICK YOUR "+myColorLbl.toUpperCase()+" TOKEN!":"⭐ YOUR TURN ("+myColorLbl+") — ROLL!",sub==="choose"?"Tap a bouncing token with ▼ on the board or below":"Roll a 6 to bring a token out of your yard","Waiting for "+bgName(bgState.turnUid)+"…"),eventObj:bgState.lastEvent,canAct:myTurn,rollBtnText:"🎲 Roll Dice",waitText:"⏳ Waiting for "+bgName(bgState.turnUid)+"…",extraButtons:onExtra}),endModalOn);
  }else if(gType==="connect4"){
    const activeSeat=Math.max(0,order.indexOf(bgState.turnUid));
    const pList=order.slice(0,2).map((id,i)=>({key:id,name:bgName(id),photo:bgPlayers[id]?.photo||"",color:i===0?"#ff4769":"#ffd54a",txtColor:i===0?"#fff":"#241500",short:i===0?"R":"Y",isMe:id===H.uid}));
    bgMount(bgRenderC4Screen({players:pList,board:bgState.board||"0".repeat(42),activeSeat,canPlay:myTurn,lastIdx:bgState.lastIdx==null?-1:+bgState.lastIdx,winCells:bgState.winCells||null,dealId:dIdOn,turnBannerHtml:mkBanner("⭐ YOUR TURN — DROP A DISC!","Tap any column arrow or slot","Waiting for "+bgName(bgState.turnUid)+" to drop a disc…"),eventObj:bgState.lastEvent,extraButtons:onExtra}),endModalOn);
  }else if(gType==="ttt"){
    const activeSeat=Math.max(0,order.indexOf(bgState.turnUid));
    const pList=order.slice(0,2).map((id,i)=>({key:id,name:bgName(id),photo:bgPlayers[id]?.photo||"",color:i===0?"#ff5c76":"#5cd1ff",txtColor:i===0?"#fff":"#092030",short:i===0?"✕":"◯",isMe:id===H.uid}));
    bgMount(bgRenderTttScreen({players:pList,board:bgState.board||"0".repeat(9),activeSeat,canPlay:myTurn,winLine:bgState.winLine||null,infinity:Boolean(bgState.infinity),queues:bgState.queues||{0:[],1:[]},dealId:dIdOn,turnBannerHtml:mkBanner("⭐ YOUR TURN ("+(activeSeat===0?"✕":"◯")+")","Tap any open square","Waiting for "+bgName(bgState.turnUid)+"…"),eventObj:bgState.lastEvent,extraButtons:onExtra}),endModalOn);
  }else if(gType==="draughts"){
    const activeSide=Math.max(0,order.indexOf(bgState.turnUid));
    const mySeat=order.indexOf(H.uid),flipped=mySeat===1;
    const pList=order.slice(0,2).map((id,i)=>({key:id,name:bgName(id),photo:bgPlayers[id]?.photo||"",color:i===0?"#ff5c76":"#ffd54a",txtColor:i===0?"#fff":"#241500",short:i===0?"R":"G",isMe:id===H.uid}));
    bgMount(bgRenderDraughtsScreen({players:pList,board:bgState.board||drInitialBoard(),activeSide,chainIdx:bgState.chainIdx==null?-1:+bgState.chainIdx,lastMove:bgState.lastMove||null,canPlay:myTurn,flipped,dealId:dIdOn,moveNo:+bgState.moveNo||0,turnBannerHtml:mkBanner("⭐ YOUR TURN ("+(activeSide===0?"Red":"Gold")+")","Tap your piece, then tap a glowing target","Waiting for "+bgName(bgState.turnUid)+" to move…"),eventObj:bgState.lastEvent,extraButtons:onExtra}),endModalOn);
  }else if(gType==="chess"){
    const activeSide=Math.max(0,order.indexOf(bgState.turnUid));
    const mySeat=order.indexOf(H.uid),flipped=mySeat===1;
    const pList=order.slice(0,2).map((id,i)=>({key:id,name:bgName(id),photo:bgPlayers[id]?.photo||"",color:i===0?"#fffdf7":"#262338",txtColor:i===0?"#1c1a29":"#ffe36a",short:i===0?"♔":"♚",isMe:id===H.uid}));
    const chExtra=(isOverOn?peekBarOn:(myTurn?'<button class="btn ghost" style="margin:0;padding:13px;font-size:15px" data-bg="ch-resign">🏳️ Resign match</button>':''))+hostBtns;
    bgMount(bgRenderChessScreen({players:pList,board:bgState.board||CH_INIT,activeSide,castling:bgState.castling||"",ep:bgState.ep==null?-1:+bgState.ep,lastMove:bgState.lastMove||null,captured:bgState.captured||{0:[],1:[]},canPlay:myTurn,flipped,dealId:dIdOn,turnBannerHtml:mkBanner("⭐ YOUR TURN ("+(activeSide===0?"White":"Black")+")","Tap your piece, then tap a glowing square","Waiting for "+bgName(bgState.turnUid)+" to move…"),eventObj:bgState.lastEvent,statusExtra:"🌐 Online Chess · ELO Ranked",extraButtons:chExtra}),endModalOn);
  }
}

// =========================================================================
// ONLINE FIREBASE ENGINE (HOST AUTHORITY FOR ALL 5 GAMES)
// =========================================================================
async function bgStartOnline(){
  if(!bgHost)throw Error("Only the host can start the game.");
  const gType=bgMeta.boardGame||bgGame||"snakes",gm=bgGameMeta(gType);
  const ps=bgIds();
  if(ps.length<gm.minP)throw Error("At least "+gm.minP+" players must join.");
  if(ps.length>gm.maxP)throw Error(gm.name+" supports up to "+gm.maxP+" players.");
  const now=Date.now();
  await remove(bgR("bgAction"));
  const bgTeams=(bgMeta.trTeams&&bgMeta.trTeams.t1&&bgMeta.trTeams.t2)?bgMeta.trTeams:null;
  const bgPtf=Boolean(!bgTeams&&ps.length>=3&&bgMeta.trMatch?.type==="4p");
  if(gType==="snakes"){
    const ord=bgTeams?trSeatOppositeOrder(ps,bgTeams):ps;
    const map=bgResolveMap(bgMeta.mapId||"classic10",+bgMeta.modSize===8?8:10,bgMeta.customMap);
    const positions={};ord.forEach(id=>positions[id]=0);const firstIdx=Math.random()*ord.length|0;
    await set(bgR("bgState"),{hostUid:H.uid,game:"snakes",phase:"playing",dealId:now,map,crazyMode:Boolean(bgMeta.crazyMode),shiftEvery:3,turnsUntilShift:3,shiftSeq:0,order:ord,turnIdx:firstIdx,turnUid:ord[firstIdx],positions,sixStreak:0,playToFinish:bgPtf,finishOrder:[],teams:bgTeams,winningTeam:0,actionSeq:1,lastMove:null,winnerUid:null,isDraw:false,lastEvent:{type:"info",text:bgName(ord[firstIdx])+" goes first! Tap Roll Dice.",ts:now}});
  }else if(gType==="ludo"){
    const ord=bgTeams?trSeatOppositeOrder(ps,bgTeams):ps;
    const nTok=+bgMeta.ludoTokens===2?2:4,seats=ludoSeatList(ord.length),seatsMap={},tokens={};
    ord.forEach((id,i)=>{seatsMap[id]=seats[i];tokens[id]=Array(nTok).fill(-1)});const firstIdx=Math.random()*ord.length|0;
    await set(bgR("bgState"),{hostUid:H.uid,game:"ludo",phase:"playing",dealId:now,nTok,seatsMap,tokens,order:ord,turnIdx:firstIdx,turnUid:ord[firstIdx],subPhase:"roll",pendingRoll:0,validTokens:[],sixStreak:0,playToFinish:bgPtf,finishOrder:[],teams:bgTeams,winningTeam:0,lastRoll:null,lastMove:null,winnerUid:null,isDraw:false,actionSeq:1,lastEvent:{type:"info",text:bgName(ord[firstIdx])+" rolls first!"+(bgTeams?" 🤝 Partner Ludo 2v2: opposite corners team up (no friendly captures)!":" Roll a 6 to exit the yard."),ts:now}});
  }else if(gType==="connect4"){
    const order=ps.slice(0,2);
    const prevStart=bgState.game==="connect4"&&typeof bgState.startIdx==="number"?bgState.startIdx:-1;
    const firstIdx=prevStart>=0?(1-prevStart):(Math.random()*2|0);
    await set(bgR("bgState"),{hostUid:H.uid,game:"connect4",phase:"playing",dealId:now,order,startIdx:firstIdx,turnIdx:firstIdx,turnUid:order[firstIdx],board:"0".repeat(42),lastIdx:-1,winCells:null,winnerUid:null,isDraw:false,actionSeq:1,lastEvent:{type:"info",text:bgName(order[firstIdx])+" goes first! Tap a column to drop a disc.",ts:now}});
  }else if(gType==="ttt"){
    const order=ps.slice(0,2),inf=Boolean(bgMeta.tttInfinity);
    const prevStart=bgState.game==="ttt"&&typeof bgState.startIdx==="number"?bgState.startIdx:-1;
    const firstIdx=prevStart>=0?(1-prevStart):(Math.random()*2|0);
    await set(bgR("bgState"),{hostUid:H.uid,game:"ttt",phase:"playing",dealId:now,order,startIdx:firstIdx,turnIdx:firstIdx,turnUid:order[firstIdx],infinity:inf,board:"0".repeat(9),queues:{0:[],1:[]},winLine:null,winnerUid:null,isDraw:false,actionSeq:1,lastEvent:{type:"info",text:bgName(order[firstIdx])+" starts!"+(inf?" Infinity Mode active!":""),ts:now}});
  }else if(gType==="draughts"){
    const prevFirst=bgState.game==="draughts"&&Array.isArray(bgState.order)?bgState.order[0]:"";
    const order=prevFirst===ps[0]?[ps[1],ps[0]]:[ps[0],ps[1]];
    await set(bgR("bgState"),{hostUid:H.uid,game:"draughts",phase:"playing",dealId:now,order,turnIdx:0,turnUid:order[0],board:drInitialBoard(),chainIdx:-1,moveNo:0,lastMove:null,winnerUid:null,isDraw:false,actionSeq:1,lastEvent:{type:"info",text:bgName(order[0])+" (Red) moves first!",ts:now}});
  }else if(gType==="chess"){
    const prevWhite=bgState.game==="chess"&&Array.isArray(bgState.order)?bgState.order[0]:"";
    const order=prevWhite===ps[0]?[ps[1],ps[0]]:[ps[0],ps[1]];
    await set(bgR("bgState"),{hostUid:H.uid,game:"chess",phase:"playing",dealId:now,order,turnIdx:0,turnUid:order[0],board:CH_INIT,castling:"KQkq",ep:-1,halfMove:0,moveNo:0,captured:{0:[],1:[]},lastMove:null,winnerUid:null,isDraw:false,endReason:"",drawReason:"",eloNote:"",actionSeq:1,lastEvent:{type:"info",text:bgName(order[0])+" (♔ White) moves first!",ts:now}});
  }
}

let bgDirectWriteDenied=false;
async function bgCheckHostAction(failover=false,directAct=null){
  const act=directAct||bgLastAction;
  if((!bgHost&&!failover)||!bgRoom||bgState.phase!=="playing"||!act)return false;
  const seq=+bgState.actionSeq||1;
  if(+act.seq!==seq||act.byUid!==bgState.turnUid)return false;
  if(bgProcessingSeq===seq)return false;
  bgProcessingSeq=seq;
  try{
    let st=bgState;
    if(!st||st.phase!=="playing"||+st.actionSeq!==seq){
      st=(await get(bgR("bgState"))).val()||{};
    }
    if(st.phase!=="playing"||+st.actionSeq!==seq||act.byUid!==st.turnUid)return false;
    const order=(Array.isArray(st.order)?st.order:bgIds()).filter(id=>bgPlayers[id]);
    const actor=st.turnUid,gType=st.game||"snakes";
    const recordOnlineWin=winUid=>{
      const winKey=bgRoom+":"+st.dealId;
      if(bgWinRecordedKey!==winKey){bgWinRecordedKey=winKey;bgRecordWin(bgName(winUid),gType,bgPlayers[winUid]?.photo||"").catch(()=>{})}
    };

    if(gType==="snakes"&&act.type==="roll"){
      let map=st.map||bgResolveMap("classic10",10,null);
      const positions={...(st.positions||{})},roll=(Math.random()*6|0)+1;
      const res=slComputeMove(positions[actor]||0,roll,map);
      positions[actor]=res.finalPos;
      let turnsUntilShift=+st.turnsUntilShift||3,shiftSeq=+st.shiftSeq||0,shifted=false;
      if(st.crazyMode&&!res.won){
        turnsUntilShift--;
        if(turnsUntilShift<=0){turnsUntilShift=+st.shiftEvery||3;shiftSeq++;map=bgGenerateModularMap(map.size,map.theme,map.name);shifted=true}
      }
      const finOrd=Array.isArray(st.finishOrder)?st.finishOrder.filter(id=>order.includes(id)):[];
      const bgTeams=(st.teams&&st.teams.t1&&st.teams.t2)?st.teams:null;const ptf=Boolean(st.playToFinish&&!bgTeams);
      let nextTurnUid=actor,nextTurnIdx=Math.max(0,order.indexOf(actor)),sixStreak=+st.sixStreak||0,ev={type:"info",text:"",ts:Date.now()},matchOver=false,finalWinUid=null,winTeam=0;
      if(res.won){
        if(bgTeams){winTeam=trTeamNumOf(actor,bgTeams);const duo=winTeam===1?(bgTeams.t1||[]):(bgTeams.t2||[]);finOrd.splice(0,finOrd.length,actor,...duo.filter(id=>id!==actor),...order.filter(id=>!duo.includes(id)));matchOver=true;finalWinUid=actor;ev={type:"book",text:"🏆 "+(winTeam===1?"🔵 BLUE":"🔴 RED")+" TEAM WINS! "+bgName(actor)+" reached square "+(map.size*map.size)+"!",ts:Date.now()};recordOnlineWin(actor);}
        else{if(!finOrd.includes(actor))finOrd.push(actor);if(finOrd.length===1)recordOnlineWin(actor);const rem=order.filter(id=>!finOrd.includes(id));if(ptf&&rem.length>=2){sixStreak=0;nextTurnIdx=unoNextActiveIdx(order,nextTurnIdx,1,1,finOrd);nextTurnUid=order[nextTurnIdx]||actor;const pl=finOrd.length;ev={type:"book",text:(pl===1?"🥇 1st":pl===2?"🥈 2nd":"🥉 3rd")+"! "+bgName(actor)+" reached finish! Race continues for #"+(pl+1)+"!",ts:Date.now()};}else{rem.sort((a,b)=>(+positions[b]||0)-(+positions[a]||0));rem.forEach(id=>finOrd.push(id));matchOver=true;finalWinUid=finOrd[0]||actor;ev={type:"book",text:"🏆 "+bgName(finalWinUid)+" wins! Order: "+finOrd.map((id,i)=>(i+1)+". "+bgName(id)).join(" · "),ts:Date.now()};}}
      }else{
        let bonus=false;if(roll===6&&sixStreak<2){bonus=true;sixStreak++}else{sixStreak=0;nextTurnIdx=unoNextActiveIdx(order,nextTurnIdx,1,1,finOrd);nextTurnUid=order[nextTurnIdx]||actor}
        let txt=bgName(actor)+" rolled "+roll,evType="info";
        if(res.jumpType==="ladder"){txt+=" and climbed a ladder "+res.landed+" → "+res.finalPos+"! 🪜";evType="hit"}
        else if(res.jumpType==="snake"){txt+=" and slid down a snake "+res.landed+" → "+res.finalPos+"! 🐍";evType="bust"}
        else txt+=" → square "+res.finalPos+".";
        if(bonus)txt+=" Rolled a 6 — bonus roll! 🎲";else txt+=" "+bgName(nextTurnUid)+"’s turn.";
        if(shifted)txt+=" 🌀 CRAZY SHIFT! Snakes & ladders moved!";
        ev={type:shifted?"fish":evType,text:txt,ts:Date.now()};
      }
      const move={id:Date.now(),actorKey:actor,from:res.from,roll,path:res.path,jumpTo:res.jumpTo,jumpType:res.jumpType,shifted,ts:Date.now()};
      await update(bgR("bgState"),{phase:matchOver?"finished":"playing",winnerUid:finalWinUid,winningTeam:winTeam,finishOrder:finOrd,isDraw:false,map,turnsUntilShift,shiftSeq,positions,turnIdx:nextTurnIdx,turnUid:nextTurnUid,sixStreak,lastMove:move,lastEvent:ev,actionSeq:seq+1});
    }else if(gType==="ludo"){
      const nTok=+st.nTok===2?2:4,seatsMap=st.seatsMap||{},tokens={};order.forEach(id=>tokens[id]=ludoNormTokens(st.tokens?.[id],nTok));
      const finOrd=Array.isArray(st.finishOrder)?st.finishOrder.filter(id=>order.includes(id)):[];
      const bgTeams=(st.teams&&st.teams.t1&&st.teams.t2)?st.teams:null;const ptf=Boolean(st.playToFinish&&!bgTeams);
      const ludoScoreOf=id=>{const a=tokens[id]||[];return a.filter(x=>x===56).length*100+a.reduce((s,x)=>s+Math.max(0,x),0)};
      const commitLudoMove=async(tokIdx,roll,spinDie)=>{
        const prevTokens={};order.forEach(id=>prevTokens[id]=[...tokens[id]]);
        const res=ludoApplyMove(tokens,seatsMap,actor,tokIdx,roll,nTok,bgTeams);
        let nextIdx=Math.max(0,order.indexOf(actor)),nextUid=actor,sixStreak=+st.sixStreak||0,matchOver=false,finalWinUid=null,winTeam=0;
        const nowTs=Date.now();let ev={type:"info",text:"",ts:nowTs};
        if(res.won){
          if(!finOrd.includes(actor))finOrd.push(actor);
          if(bgTeams){const myT=trTeamNumOf(actor,bgTeams);const duo=myT===1?(bgTeams.t1||[]):(bgTeams.t2||[]);if(duo.every(id=>res.tokens[id]&&res.tokens[id].every(x=>x===56))){winTeam=myT;matchOver=true;finalWinUid=actor;ev={type:"book",text:"🏆 "+(myT===1?"🔵 BLUE":"🔴 RED")+" TEAM GOT ALL "+(nTok*2)+" TOKENS HOME AND WON!",ts:nowTs};recordOnlineWin(actor);}else{sixStreak=0;nextIdx=unoNextActiveIdx(order,nextIdx,1,1,finOrd);nextUid=order[nextIdx]||actor;ev={type:"book",text:"✅ "+bgName(actor)+" got all tokens HOME! Partner keeps racing!",ts:nowTs};}}
          else{if(finOrd.length===1)recordOnlineWin(actor);const rem=order.filter(id=>!finOrd.includes(id));if(ptf&&rem.length>=2){sixStreak=0;nextIdx=unoNextActiveIdx(order,nextIdx,1,1,finOrd);nextUid=order[nextIdx]||actor;const pl=finOrd.length;ev={type:"book",text:(pl===1?"🥇 1st":pl===2?"🥈 2nd":"🥉 3rd")+"! "+bgName(actor)+" finished Ludo! Race continues for #"+(pl+1)+"!",ts:nowTs};}else{rem.sort((a,b)=>ludoScoreOf(b)-ludoScoreOf(a));rem.forEach(id=>finOrd.push(id));matchOver=true;finalWinUid=finOrd[0]||actor;ev={type:"book",text:"🏆 "+bgName(finalWinUid)+" wins Ludo! Order: "+finOrd.map((id,i)=>(i+1)+". "+bgName(id)).join(" · "),ts:nowTs};}}
        }else{
          const capNames=res.captured.map(k=>bgName(k));const gotBonus=res.captured.length>0||res.reachedHome||(roll===6&&sixStreak<2);
          if(roll===6&&!res.captured.length&&!res.reachedHome)sixStreak++;else if(roll!==6)sixStreak=0;
          if(!gotBonus){sixStreak=0;nextIdx=unoNextActiveIdx(order,nextIdx,1,1,finOrd);nextUid=order[nextIdx]||actor}
          let txt=bgName(actor)+" rolled "+roll+" and "+(res.from===-1?"brought Token #"+(tokIdx+1)+" out!":res.reachedHome?"brought Token #"+(tokIdx+1)+" HOME! 🏁":"moved Token #"+(tokIdx+1)+".");
          let evType=res.reachedHome?"book":"info";if(capNames.length){txt+=" 💥 Captured "+capNames.join(", ")+"!";evType="hit"}txt+=gotBonus?" Bonus roll! 🎲":(" "+bgName(nextUid)+"’s turn.");ev={type:evType,text:txt,ts:nowTs};
        }
        const move={id:nowTs,actorKey:actor,tokIdx,from:res.from,to:res.to,path:res.path,roll,capturedList:res.capturedList,prevTokens,spinDie:Boolean(spinDie),ts:nowTs};
        await update(bgR("bgState"),{phase:matchOver?"finished":"playing",winnerUid:finalWinUid,winningTeam:winTeam,finishOrder:finOrd,isDraw:false,tokens:res.tokens,subPhase:"roll",pendingRoll:0,validTokens:[],turnIdx:nextIdx,turnUid:nextUid,sixStreak,lastRoll:{id:nowTs,roll,byUid:actor,ts:nowTs},lastMove:move,lastEvent:ev,actionSeq:seq+1});
      };
      if(act.type==="roll"&&st.subPhase==="roll"){
        const roll=(Math.random()*6|0)+1,myToks=tokens[actor],valid=ludoValidMoves(myToks,roll);
        if(valid.length===0){
          const nextIdx=unoNextActiveIdx(order,Math.max(0,order.indexOf(actor)),1,1,finOrd),nextUid=order[nextIdx]||actor;
          await update(bgR("bgState"),{subPhase:"roll",pendingRoll:0,validTokens:[],turnIdx:nextIdx,turnUid:nextUid,sixStreak:0,lastRoll:{id:Date.now(),roll,byUid:actor,ts:Date.now()},lastEvent:{type:"info",text:bgName(actor)+" rolled "+roll+" — no moves! "+bgName(nextUid)+"’s turn.",ts:Date.now()},actionSeq:seq+1});
        }else if(ludoDistinctChoices(myToks,valid)===1){
          await commitLudoMove(valid[0],roll,true);
        }else{
          await update(bgR("bgState"),{subPhase:"choose",pendingRoll:roll,validTokens:valid,lastRoll:{id:Date.now(),roll,byUid:actor,ts:Date.now()},lastEvent:{type:"fish",text:bgName(actor)+" rolled "+roll+" — choosing a token…",ts:Date.now()},actionSeq:seq+1});
        }
      }else if(act.type==="ludoMove"&&st.subPhase==="choose"){
        const tokIdx=+act.tokenIdx,valid=Array.isArray(st.validTokens)?st.validTokens:[];
        if(!valid.includes(tokIdx))return;
        await commitLudoMove(tokIdx,+st.pendingRoll||1,false);
      }
    }else if(gType==="connect4"&&act.type==="c4Col"){
      const col=+act.col,seat=Math.max(0,order.indexOf(actor));
      if(!Number.isInteger(col)||col<0||col>6)return;
      const res=c4Drop(st.board||"0".repeat(42),col,seat===0?"1":"2");
      if(!res)return;
      const nextSeat=1-seat,nextUid=order[nextSeat]||actor;
      let ev={type:"info",text:bgName(actor)+" dropped in column "+(col+1)+". "+bgName(nextUid)+"’s turn!",ts:Date.now()};
      if(res.winCells){ev={type:"book",text:"🏆 "+bgName(actor)+" connected 4 in a row and WON!",ts:Date.now()};recordOnlineWin(actor)}
      else if(res.draw){ev={type:"fish",text:"🤝 Board full — it’s a Draw!",ts:Date.now()}}
      await update(bgR("bgState"),{phase:(res.winCells||res.draw)?"finished":"playing",winnerUid:res.winCells?actor:null,isDraw:Boolean(res.draw),board:res.board,lastIdx:res.idx,winCells:res.winCells||null,turnIdx:nextSeat,turnUid:nextUid,lastEvent:ev,actionSeq:seq+1});
    }else if(gType==="ttt"&&act.type==="tttCell"){
      const idx=+act.idx,seat=Math.max(0,order.indexOf(actor));
      if(!Number.isInteger(idx)||idx<0||idx>8)return;
      const res=tttApplyMove(st.board||"0".repeat(9),st.queues||{0:[],1:[]},seat,idx,Boolean(st.infinity));
      if(!res)return;
      const nextSeat=1-seat,nextUid=order[nextSeat]||actor;
      let ev={type:"info",text:bgName(actor)+" placed "+(seat===0?"✕":"◯")+(res.removedIdx>=0?" (oldest mark vanished!)":"")+". "+bgName(nextUid)+"’s turn!",ts:Date.now()};
      if(res.won){ev={type:"book",text:"🏆 "+bgName(actor)+" wins Tic-Tac-Toe!",ts:Date.now()};recordOnlineWin(actor)}
      else if(res.draw){ev={type:"fish",text:"🤝 It’s a Draw!",ts:Date.now()}}
      await update(bgR("bgState"),{phase:(res.won||res.draw)?"finished":"playing",winnerUid:res.won?actor:null,isDraw:Boolean(res.draw),board:res.board,queues:res.queues,winLine:res.winLine||null,turnIdx:nextSeat,turnUid:nextUid,lastEvent:ev,actionSeq:seq+1});
    }else if(gType==="draughts"&&act.type==="drMove"){
      const side=Math.max(0,order.indexOf(actor)),from=+act.from,to=+act.to;
      const res=drApplyMove(st.board||drInitialBoard(),side,from,to,st.chainIdx==null?-1:+st.chainIdx);
      if(!res)return;
      const nextUid=order[res.nextSide]||actor;
      let txt=bgName(actor)+(res.captured?" captured a piece! ⚔️":" moved.");
      if(res.promoted)txt+=" Promoted to 👑 King!";
      if(res.won){txt="🏆 "+bgName(actor)+" wins Draughts!";recordOnlineWin(actor)}
      else if(res.moreJump)txt+=" Multi-jump! Keep going!";
      else txt+=" "+bgName(nextUid)+"’s turn.";
      await update(bgR("bgState"),{phase:res.won?"finished":"playing",winnerUid:res.won?actor:null,isDraw:false,board:res.board,chainIdx:res.nextChain,moveNo:(+st.moveNo||0)+1,lastMove:{from:res.from,to:res.to,cap:res.captured,promoted:res.promoted},turnIdx:res.nextSide,turnUid:nextUid,lastEvent:{type:res.won?"book":res.captured?"hit":"info",text:txt,ts:Date.now()},actionSeq:seq+1});
    }else if(gType==="chess"&&(act.type==="chMove"||act.type==="chResign")){
      const side=Math.max(0,order.indexOf(actor)),wUid=order[0],bUid=order[1];
      const fmtD=d=>(d>=0?"+"+d:String(d));
      const recordChessOnline=async outcome=>{
        const winKey=bgRoom+":"+st.dealId;
        if(bgWinRecordedKey===winKey)return "";
        bgWinRecordedKey=winKey;
        try{
          const elo=await bgRecordChessResult(bgName(wUid),bgName(bUid),outcome,bgPlayers[wUid]?.photo||"",bgPlayers[bUid]?.photo||"",null);
          return bgName(wUid)+" "+elo.newW+" ("+fmtD(elo.dW)+") · "+bgName(bUid)+" "+elo.newB+" ("+fmtD(elo.dB)+")";
        }catch(_){return ""}
      };
      if(act.type==="chResign"){
        const winSide=1-side,winUid=order[winSide];
        const eloNote=await recordChessOnline(winSide===0?"white":"black");
        await update(bgR("bgState"),{phase:"finished",winnerUid:winUid,isDraw:false,endReason:"resign",drawReason:"",eloNote,lastEvent:{type:"bust",text:"🏳️ "+bgName(actor)+" resigned. "+bgName(winUid)+" wins!",ts:Date.now()},actionSeq:seq+1});
        return;
      }
      const res=chApplyMove({board:st.board||CH_INIT,turnIdx:side,castling:st.castling||"",ep:st.ep==null?-1:+st.ep,halfMove:+st.halfMove||0,moveNo:+st.moveNo||0,captured:st.captured||{0:[],1:[]}},+act.from,+act.to,act.promo||"q");
      if(!res)return;
      const nextUid=order[res.nextSide]||actor;
      let eloNote="",ev={type:res.inCheck?"bust":res.capPiece?"hit":"info",text:"",ts:Date.now()};
      if(res.status==="checkmate"){
        eloNote=await recordChessOnline(side===0?"white":"black");
        ev={type:"book",text:"🏆 CHECKMATE! "+bgName(actor)+" wins!",ts:Date.now()};
      }else if(res.status==="draw"){
        eloNote=await recordChessOnline("draw");
        ev={type:"fish",text:"🤝 Draw by "+res.drawReason+"!",ts:Date.now()};
      }else{
        let txt=bgName(actor)+" moved "+chSqName(+act.from)+" → "+chSqName(+act.to);
        if(res.lastMove.special==="cK")txt=bgName(actor)+" castled kingside (O-O)";
        else if(res.lastMove.special==="cQ")txt=bgName(actor)+" castled queenside (O-O-O)";
        else if(res.capPiece)txt=bgName(actor)+" captured on "+chSqName(+act.to)+"!";
        if(res.promoChar)txt+=" & promoted!";
        if(res.inCheck)txt+=" ⚠️ CHECK!";
        else txt+=". "+bgName(nextUid)+"’s turn.";
        ev.text=txt;
      }
      const endReason=res.status==="checkmate"?"checkmate":res.status==="draw"?(res.drawReason==="Stalemate"?"stalemate":"draw"):"";
      await update(bgR("bgState"),{phase:res.status==="playing"?"playing":"finished",winnerUid:res.status==="checkmate"?actor:null,isDraw:res.status==="draw",endReason,drawReason:res.drawReason||"",eloNote,board:res.board,castling:res.castling,ep:res.ep,halfMove:res.halfMove,moveNo:res.lastMove.moveNo,captured:res.captured,lastMove:res.lastMove,turnIdx:res.nextSide,turnUid:nextUid,lastEvent:ev,actionSeq:seq+1});
    }
    return true;
  }catch(e){
    if(directAct&&chifIsPermErr(e)){bgDirectWriteDenied=true;return false}
    if(failover&&!bgHost&&chifIsPermErr(e)){bgDirectWriteDenied=true;return false}
    console.error("Board game action error",e);
    bgErr=e.message||"Could not process move.";
    queueDraw("bg",bgRender);
    return false;
  }finally{
    if(bgProcessingSeq===seq)bgProcessingSeq=0;
  }
}

async function bgSendAction(payload){
  if(bgBusy||bgAnimBusy||bgState.phase!=="playing"||bgState.turnUid!==H.uid)return;
  bgBusy=true;
  const seq=+bgState.actionSeq||1;
  const act={...payload,seq,byUid:H.uid,ts:Date.now()};
  try{
    if(!bgDirectWriteDenied||bgHost){
      const ok=await bgCheckHostAction(true,act);
      if(ok)return;
    }
    await set(bgR("bgAction"),act);
  }finally{
    bgBusy=false;queueDraw("bg",bgRender);
  }
}
async function bgDrClickOnline(sqIdx){
  if(bgBusy||bgState.phase!=="playing"||bgState.turnUid!==H.uid)return;
  const order=Array.isArray(bgState.order)?bgState.order:bgIds();
  const side=Math.max(0,order.indexOf(H.uid));
  const chainIdx=bgState.chainIdx==null?-1:+bgState.chainIdx;
  const board=bgState.board||drInitialBoard();
  const legal=drLegalMoves(board,side,chainIdx);
  const sel=chainIdx>=0?chainIdx:bgDrSel;
  if(sel>=0&&legal.some(m=>m.from===sel&&m.to===sqIdx)){
    bgDrSel=-1;
    await bgSendAction({type:"drMove",from:sel,to:sqIdx});
    return;
  }
  if(chainIdx<0&&legal.some(m=>m.from===sqIdx)){bgDrSel=bgDrSel===sqIdx?-1:sqIdx;bgRender()}
}
async function bgChClickOnline(sqIdx){
  if(bgBusy||bgState.phase!=="playing"||bgState.turnUid!==H.uid)return;
  const order=Array.isArray(bgState.order)?bgState.order:bgIds();
  const side=Math.max(0,order.indexOf(H.uid));
  const legal=chLegalMoves(bgState.board||CH_INIT,side,bgState.castling||"",bgState.ep==null?-1:+bgState.ep);
  if(bgChSel>=0){
    const mv=legal.find(m=>m.from===bgChSel&&m.to===sqIdx);
    if(mv){
      bgChSel=-1;
      if(mv.isPromo){bgChPromo={mode:"online",from:mv.from,to:mv.to,side};bgRender();return}
      await bgSendAction({type:"chMove",from:mv.from,to:mv.to,promo:"q"});
      return;
    }
  }
  if(legal.some(m=>m.from===sqIdx)){bgChSel=bgChSel===sqIdx?-1:sqIdx;bgRender()}
}

async function bgSync(code,isHost){
  bgStop();bgSyncErr=false;bgDirectWriteDenied=false;bgRoom=code;bgHost=isHost;bgScreen="lobby";bgErr="";bgLastAction=null;bgAnimPos={};bgAnimMoveId=0;bgWinRecordedKey="";bgDrSel=-1;bgLudoLastRollId=0;
  bgUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{if(!s.exists()||s.val()?.gameType!=="boardgames"){bgMain();return}bgMeta=s.val()||{};bgGame=bgMeta.boardGame||"snakes";queueDraw("bg",bgRender)},e=>{bgErr="Room settings sync failed: "+e.message;queueDraw("bg",bgRender)}));
  bgUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{bgPlayers=chifActivePlayersMap(s.val());queueDraw("bg",bgRender)},e=>{bgErr="Player list sync failed: "+e.message;queueDraw("bg",bgRender)}));
  bgUn.action=onValue(ref(db,"rooms/"+code+"/bgAction"),s=>{
    bgLastAction=s.val()||null;
    if(!bgLastAction||+bgLastAction.seq!==(+bgState.actionSeq||1))return;
    const isPrim=bgHost||(bgLastAction.byUid===H.uid&&!bgDirectWriteDenied);
    chifFailoverRun("bg:"+code,isPrim,bgHost,()=>{if(bgRoom&&bgLastAction)bgCheckHostAction(true)});
  },e=>console.warn("bgAction listener",e));
  bgUn.push(onValue(ref(db,"rooms/"+code+"/bgState"),s=>{
    if(!s.exists()){bgScreen="lobby";queueDraw("bg",bgRender);return}
    const prevBg=bgState||{};
    const st=s.val()||{};
    const prevEvTs=prevBg.lastEvent?.ts||0,nextEvTs=st.lastEvent?.ts||0;
    if(nextEvTs&&nextEvTs!==prevEvTs&&st.phase!=="waiting"){
      if(st.phase==="finished"&&!st.draw){window.CHIF_SFX.play("win");if(typeof chifAwardMatchCoins==="function"&&st.winnerUid)chifAwardMatchCoins("bg_"+code+"_"+(st.dealId||st.actionSeq||1),[st.winnerUid],(st.order||Object.keys(bgPlayers||{})).length||2,st.game||"Board Game");}
      else if(st.game==="connect4")window.CHIF_SFX.play("c4Drop");
      else if(st.game==="ttt")window.CHIF_SFX.play("tttMark",st.turnIdx);
      else if(st.game==="draughts")window.CHIF_SFX.play(st.lastMove?.cap>=0?"capture":"woodMove");
      else if(st.game==="chess")window.CHIF_SFX.play(st.lastMove?.cap?"capture":"woodMove");
    }
    if(+st.actionSeq!==(+prevBg.actionSeq||0))chifFailoverCancel("bg:"+code);
    bgState=st;
    if(st.game)bgGame=st.game;
    if(st.phase==="closed"){remove(ref(db,"rooms/"+code+"/players/"+H.uid)).catch(()=>{}).finally(()=>{if(bgRoom===code)bgMain()});return}
    if(st.phase==="waiting"){bgClearAnim();bgResetChEnd();bgAnimPos={};bgAnimMoveId=0;bgDrSel=-1;bgLudoLastRollId=0;bgLudoMoveId=0;bgScreen="lobby"}
    else{
      bgScreen=st.phase==="finished"?"finished":"game";
      const dId=+st.dealId||0;
      if(st.phase==="playing"&&dId&&(bgChEndAckDealId===dId||bgChEndReadyDealId===dId||bgChPeekBoard))bgResetChEnd();
      let animHandlesEnd=false;
      if(st.game==="snakes"){
        const mv=st.lastMove;
        if(mv&&mv.id&&mv.id!==bgAnimMoveId&&Date.now()-(+mv.ts||0)<9000){
          animHandlesEnd=true;
          bgPlayMoveAnim(mv,st.positions||{},()=>{if(st.phase==="finished"&&dId&&bgChEndAckDealId!==dId)bgScheduleChEndPop(dId,false,550);queueDraw("bg",bgRender)});
        }else if(!bgAnimBusy){
          bgAnimPos={...(st.positions||{})};
          if(mv&&mv.roll)bgDieVal=mv.roll;
        }
      }else if(st.game==="ludo"){
        const mv=st.lastMove,lr=st.lastRoll;
        if(mv&&mv.id&&mv.id!==bgLudoMoveId&&Date.now()-(+mv.ts||0)<9000){
          animHandlesEnd=true;
          if(lr&&lr.id)bgLudoLastRollId=lr.id;
          bgPlayLudoAnim(mv,st.tokens||{},+st.nTok===2?2:4,()=>{if(st.phase==="finished"&&dId&&bgChEndAckDealId!==dId)bgScheduleChEndPop(dId,false,550);queueDraw("bg",bgRender)});
        }else if(lr&&lr.id&&lr.id!==bgLudoLastRollId){
          bgLudoLastRollId=lr.id;
          if(Date.now()-(+lr.ts||0)<5000){
            bgSpinDieOnly(lr.roll,()=>{bgLudoDieOwner="";queueDraw("bg",bgRender)});
            bgLudoDieOwner=lr.byUid||st.turnUid||"";
          }else bgDieVal=lr.roll||1;
        }
      }else if(st.game==="draughts"){
        if(st.turnUid!==H.uid)bgDrSel=-1;
        else if(st.chainIdx!=null&&+st.chainIdx>=0)bgDrSel=+st.chainIdx;
      }else if(st.game==="chess"){
        if(st.turnUid!==H.uid){bgChSel=-1;bgChPromo=null}
      }
      if(st.phase==="finished"&&dId&&bgChEndAckDealId!==dId&&!animHandlesEnd){
        const stale=Date.now()-(+st.lastEvent?.ts||0)>6000||st.endReason==="resign";
        const delayMs=(st.game==="connect4"||st.game==="ttt")?1050:780;
        bgScheduleChEndPop(dId,stale,delayMs);
      }
      if(isHost)bgCheckHostAction();
    }
    queueDraw("bg",bgRender);
  },e=>{bgSyncErr=true;bgErr="Game sync failed: "+e.message;queueDraw("bg",bgRender)}));
}
async function bgCreate(){
  if(!H.uid)throw Error("Firebase is still signing in.");
  let p=await getProfile(),code=CHIF.utils.roomCode();
  while((await get(ref(db,"rooms/"+code+"/meta"))).exists())code=CHIF.utils.roomCode();
  bgRoom=code;bgHost=true;
  bgMeta={hostUid:H.uid,gameType:"boardgames",boardGame:bgGame||"snakes",mapId:"classic10",modSize:10,crazyMode:false,customMap:null,ludoTokens:4,tttInfinity:false};
  await set(ref(db,"rooms/"+code+"/meta"),bgMeta);
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  await set(ref(db,"rooms/"+code+"/bgState"),{hostUid:H.uid,game:bgGame||"snakes",phase:"waiting",actionSeq:0});
  saveSession("boardgames",code,true,p);
  await bgSync(code,true);
}
async function bgJoin(){
  const code=(document.getElementById("bg-code")?.value||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  return await chifSmartDirectJoin(code,"boardgames");
  let p=await getProfile();
  if(code.length!==7)throw Error("Enter the 7-character room code.");
  let m=await get(ref(db,"rooms/"+code+"/meta"));
  if(!m.exists()||m.val()?.gameType!=="boardgames")throw Error("That Board Game room was not found.");
  bgRoom=code;bgGame=m.val()?.boardGame||"snakes";
  const gm=bgGameMeta(bgGame);
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  let st,plSnap;
  try{[st,plSnap]=await Promise.all([get(ref(db,"rooms/"+code+"/bgState")),get(ref(db,"rooms/"+code+"/players"))])}
  catch(e){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));bgRoom="";throw e}
  const count=Object.keys(plSnap.val()||{}).length;
  if(st.val()?.phase!=="waiting"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));bgRoom="";throw Error("This board game has already started.")}
  if(count>gm.maxP){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));bgRoom="";throw Error("This "+gm.name+" room is full (max "+gm.maxP+" players).")}
  bgHost=false;
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("boardgames",code,false,p);
  await bgSync(code,false);
}
async function bgReturnLobby(){
  if(!bgHost)throw Error("Only the host can return everyone to the lobby.");
  bgClearAnim();bgResetChEnd();bgDrSel=-1;bgLudoMoveId=0;
  await remove(bgR("bgAction"));
  await set(bgR("bgState"),{hostUid:H.uid,game:bgMeta.boardGame||bgGame||"snakes",phase:"waiting",actionSeq:0});
}
async function bgLeave(){
  if(bgRoom){
    bgClearAnim();
    if(bgHost)await update(bgR("bgState"),{phase:"closed"});
    stopPresence();
    await remove(ref(db,"rooms/"+bgRoom+"/players/"+H.uid));
  }
  bgMain();
}

CHIF.input.onClick(["data-bg", "data-bghome"],async e=>{
  let home=e.target.closest("[data-bghome]");
  if(home){e.preventDefault();e.stopImmediatePropagation();bgScreen="hub";bgErr="";bgRankOpen=false;bgEnsureRanksSync();bgRender();return}
  let x=e.target.closest("[data-bg]");
  if(!x)return;
  e.preventDefault();e.stopImmediatePropagation();
  let a=x.dataset.bg;bgErr="";
  try{
    if(a==="main"){if(bgRoom&&!(await CHIF.ui.confirm(bgHost?"Leave and close this board game room for everyone?":"Leave this room?")))return;await bgLeave();return}
    if(a==="back"){
      if(bgScreen==="create"||bgScreen==="join"){bgScreen="on-start";bgRender();return}
      if(bgScreen==="on-start"||bgScreen==="off-setup"){bgScreen="game-mode";bgRender();return}
      if(bgScreen==="off-play"){if((await CHIF.ui.confirm("Exit this game?"))){bgScreen="off-setup";bgClearAnim();bgStopAi();bgResetChEnd();bgChSel=-1;bgChPromo=null;bgRender()}return}
      if(bgScreen==="game-mode"){bgMain();return}
      if(bgRoom){if((await CHIF.ui.confirm(bgHost?"Leave and close this room for everyone?":"Leave this room?")))await bgLeave();return}
      bgMain();return;
    }
    if(a==="pick-game"){if(["monopoly","chiftrapsruns","trapquest","bombbusters"].includes(x.dataset.v)){CHIF.loader.open(x.dataset.v);return}if(["liarsdice","codenames","huescues","guesswho","dixit","drunkopoly"].includes(x.dataset.v)){CHIF.loader.open(x.dataset.v);return}bgGame=x.dataset.v||"snakes";bgScreen="game-mode";bgRender();return}
    if(a==="off-setup"){bgClearAnim();bgStopAi();bgResetChEnd();bgDrSel=-1;bgChSel=-1;bgChPromo=null;bgOffSetup.chessAi=false;bgScreen="off-setup";bgRender();return}
    if(a==="ai-setup"){bgClearAnim();bgStopAi();bgResetChEnd();bgDrSel=-1;bgChSel=-1;bgChPromo=null;bgOffSetup.chessAi=true;if(!bgOffSetup.chessAiPlayer)bgOffSetup.chessAiPlayer=H.savedProfile?.name||"Player 1";bgScreen="off-setup";bgRender();return}
    if(a==="ch-ailvl"){bgOffSetup.chessAiLevel=x.dataset.v||"medium";bgRender();return}
    if(a==="ch-side"){bgOffSetup.chessHumanSide=x.dataset.v||"white";bgRender();return}
    if(a==="ch-autoflip"){bgOffSetup.chessAutoFlip=!bgOffSetup.chessAutoFlip;bgRender();return}
    if(a==="on-start"){bgScreen="on-start";bgRender();return}
    if(a==="off-addp"){const gm=bgGameMeta(bgGame);if(bgOffSetup.players.length<gm.maxP){bgOffSetup.players.push("Player "+(bgOffSetup.players.length+1));bgRender()}return}
    if(a==="off-delp"){const gm=bgGameMeta(bgGame);if(bgOffSetup.players.length>gm.minP){bgOffSetup.players.splice(+x.dataset.v,1);bgRender()}return}
    if(a==="off-map"){bgOffSetup.mapId=x.dataset.v||"classic10";if(bgOffSetup.mapId==="modular")bgOffSetup.previewMap=bgGenerateModularMap(bgOffSetup.modSize,"neon","Modular Random");bgRender();return}
    if(a==="off-modsize"){bgOffSetup.modSize=+x.dataset.v===8?8:10;bgOffSetup.previewMap=bgGenerateModularMap(bgOffSetup.modSize,"neon","Modular Random");bgRender();return}
    if(a==="off-reroll"){bgOffSetup.previewMap=bgGenerateModularMap(bgOffSetup.modSize,"neon","Modular Random");bgRender();return}
    if(a==="off-crazy"){bgOffSetup.crazyMode=!bgOffSetup.crazyMode;bgRender();return}
    if(a==="off-ldtok"){bgOffSetup.ludoTokens=+x.dataset.v===2?2:4;bgRender();return}
    if(a==="off-tttmode"){bgOffSetup.tttInfinity=x.dataset.v==="1";bgRender();return}
    if(a==="off-start"){bgStartOffline(false);return}
    if(a==="off-rematch"){bgStartOffline(true);return}
    if(a==="hostform"){H.resetInlineProfile();bgScreen="create";bgRender();return}
    if(a==="joinform"){H.resetInlineProfile();bgJoinCode="";bgScreen="join";bgRender();return}
    if(a==="make"){await bgCreate();return}
    if(a==="join"){await bgJoin();return}
    if(a==="set-map"){if(!bgHost)return;const mid=x.dataset.v||"classic10",sz=+bgMeta.modSize===8?8:10;await update(bgR("meta"),{mapId:mid,customMap:mid==="modular"?bgGenerateModularMap(sz,"neon","Modular Random"):null});return}
    if(a==="set-modsize"){if(!bgHost)return;const sz=+x.dataset.v===8?8:10;await update(bgR("meta"),{modSize:sz,customMap:bgGenerateModularMap(sz,"neon","Modular Random")});return}
    if(a==="reroll-map"){if(!bgHost)return;const sz=+bgMeta.modSize===8?8:10;await update(bgR("meta"),{customMap:bgGenerateModularMap(sz,"neon","Modular Random")});return}
    if(a==="toggle-crazy"){if(!bgHost)return;await update(bgR("meta"),{crazyMode:!bgMeta.crazyMode});return}
    if(a==="set-ldtok"){if(!bgHost)return;await update(bgR("meta"),{ludoTokens:+x.dataset.v===2?2:4});return}
    if(a==="set-tttinf"){if(!bgHost)return;await update(bgR("meta"),{tttInfinity:x.dataset.v==="1"});return}
    if(a==="start"){await bgStartOnline();return}
    if(a==="roll"){if(bgScreen==="off-play")bgRollOffline();else await bgSendAction({type:"roll"});return}
    if(a==="ludo-tok"){const ti=+x.dataset.v;if(bgScreen==="off-play")bgLudoMoveOffline(ti);else await bgSendAction({type:"ludoMove",tokenIdx:ti});return}
    if(a==="c4-col"){const col=+x.dataset.v;if(bgScreen==="off-play")bgC4MoveOffline(col);else await bgSendAction({type:"c4Col",col});return}
    if(a==="ttt-cell"){const idx=+x.dataset.v;if(bgScreen==="off-play")bgTttMoveOffline(idx);else await bgSendAction({type:"tttCell",idx});return}
    if(a==="dr-sq"){const sq=+x.dataset.v;if(bgScreen==="off-play")bgDrClickOffline(sq);else await bgDrClickOnline(sq);return}
    if(a==="ch-sq"){const sq=+x.dataset.v;if(bgScreen==="off-play")bgChClickOffline(sq);else await bgChClickOnline(sq);return}
    if(a==="ch-promo"){
      const p=bgChPromo,choice=x.dataset.v||"q";
      bgChPromo=null;
      if(p&&p.mode==="offline")bgChExecuteOffline(p.from,p.to,choice);
      else if(p&&p.mode==="online")await bgSendAction({type:"chMove",from:p.from,to:p.to,promo:choice});
      return;
    }
    if(a==="ch-resign"){
      if(bgScreen==="off-play")await bgChResignOffline();
      else if(bgState.turnUid===H.uid&&(await CHIF.ui.confirm("Resign this online Chess match?")))await bgSendAction({type:"chResign"});
      return;
    }
    if(a==="ch-end-next"){
      const dId=bgScreen==="off-play"?(bgOff?.dealId||0):(+bgState.dealId||0);
      bgChEndAckDealId=dId;bgChPeekBoard=false;bgRender();return;
    }
    if(a==="ch-end-peek"){bgChPeekBoard=true;bgRender();return}
    if(a==="view-win-board"){bgChEndAckDealId=0;bgChPeekBoard=true;bgRender();return}
    if(a==="ranks"){if(typeof rkOpenModal==="function"){rkOpenModal(bgGame==="chess"&&bgScreen!=="hub"?"chess":"board");return}bgEnsureRanksSync();bgRankTab=bgGame==="chess"&&bgScreen!=="hub"?"chess":"all";bgRankOpen=true;bgRender();return}
    if(a==="chess-ranks"){if(typeof rkOpenModal==="function"){rkOpenModal("chess");return}bgEnsureRanksSync();bgRankTab="chess";bgRankOpen=true;bgRender();return}
    if(a==="rank-tab"){bgRankTab=x.dataset.v==="chess"?"chess":"all";bgRender();return}
    if(a==="ranks-close"){if(e.target===x){bgRankOpen=false;bgResetPromptOpen=false;bgResetPwDraft="";bgResetErr="";bgRender()}return}
    if(a==="reset-ranks-open"){bgResetPromptOpen=true;bgResetPwDraft="";bgResetErr="";bgRender();setTimeout(()=>{document.getElementById("bg-reset-pw")?.focus()},40);return}
    if(a==="reset-ranks-cancel"){bgResetPromptOpen=false;bgResetPwDraft="";bgResetErr="";bgRender();return}
    if(a==="reset-ranks-confirm"||a==="reset-ranks"){await bgResetRanks();return}
    if(a==="returnlobby"){await bgReturnLobby();return}
    if(a==="close"){if(bgHost&&(await CHIF.ui.confirm("Close this room for everyone?")))await bgLeave();return}
    if(a==="leave"){if(!bgRoom||(await CHIF.ui.confirm(bgHost?"Leave and close this room for everyone?":"Leave this room?")))await bgLeave();return}
  }catch(q){
    bgErr=q.message||"Board game could not be updated.";
    bgRender();
  }
},true);
CHIF.input.onInput(["#bg-ai-player", "#bg-code", "#bg-reset-pw", "data-bg-offp"],e=>{
  if(e.target.id==="bg-code"&&bgScreen==="join")bgJoinCode=e.target.value;
  if(e.target.id==="bg-ai-player")bgOffSetup.chessAiPlayer=e.target.value;
  if(e.target.id==="bg-reset-pw"){bgResetPwDraft=e.target.value;bgResetErr=""}
  if(e.target.dataset.bgOffp!==undefined){
    const idx=+e.target.dataset.bgOffp;
    if(idx>=0&&idx<bgOffSetup.players.length)bgOffSetup.players[idx]=e.target.value;
  }
},true);

  return {
    id: "boardgames",
    kind: "bg",
    title: "Board Games",
    open: (key) => {
      const k = key === "c4" ? "connect4" : (key || "snakes");
      bgGame = BG_GAMES[k] ? k : "snakes";
      bgErr = ""; bgRankOpen = false; bgEnsureRanksSync();
      bgScreen = "game-mode";
      bgRender();
    },
    onSync: async (code, isHost, extra) => {
      bgRoom = code; bgHost = isHost;
      if(extra && extra.boardGame) bgGame = extra.boardGame;
      return bgSync(code, isHost);
    },
    stopAll: () => { bgStop(); bgStopAi(); bgClearAnim(); bgOff = null; bgRoom = ""; bgHost = false; bgScreen = ""; bgErr = ""; },
    clearAnim: bgClearAnim,
    stopAi: bgStopAi,
    render: bgRender,
    getScreen: () => bgScreen,
    getRoom: () => bgRoom,
    isHost: () => bgHost,
    setError: (msg) => { bgErr = msg; bgRender(); },
    shouldRefreshOnRanks: () => Boolean(bgScreen === "hub" || bgRankOpen),
    retrySync: () => {
      if(!bgRoom) return false;
      if(bgSyncErr){ bgSyncErr = false; bgSync(bgRoom, bgHost); return true; }
      bgCheckHostAction();
      return true;
    },
    getOnlineTitle: () => BG_GAMES?.[bgGame]?.name || "Board Games",
    isLobbyScreen: (scr) => scr === "lobby",
    getOfflineActivity: () => (bgScreen === "off-game" || bgScreen === "ai-game" || bgScreen === "off-play") ? { status: "offline_game", gameName: BG_GAMES?.[bgGame]?.name || "Board Games", room: "" } : null,
    startTournamentOffline: (ps, opts) => {
      const lk = opts?.lk || "snakes";
      const ctx = opts?.ctx || {};
      const offTeams = opts?.offTeams || null;
      bgGame = lk === "c4" ? "connect4" : lk;
      bgOffSetup.players = offTeams && ctx.t1?.length >= 2 && ctx.t2?.length >= 2 ? [ctx.t1[0], ctx.t2[0], ctx.t1[1], ctx.t2[1]] : ps.slice(0, 4);
      bgOffSetup.chessAi = false;
      bgStartOffline(false);
      if(bgOff){ bgOff.teams = offTeams; bgOff.playToFinish = (ctx.type === "4p" && !offTeams); bgOff.finishOrder = []; bgRender(); }
    },
    extractTournamentResult: (ctx, h) => {
      if(bgScreen === "finished" && bgRoom && bgState?.phase === "finished"){
        const sig = "bg:" + bgRoom + ":" + (bgState.dealId || 1) + ":" + (bgState.actionSeq || 0);
        const ord = Array.isArray(bgState.finishOrder) && bgState.finishOrder.length ? h.mapU(bgState.finishOrder, bgPlayers) : (bgState.winnerUid ? [bgName(bgState.winnerUid), ...(bgState.order || []).filter(id => id !== bgState.winnerUid).map(bgName)] : h.mapU(bgState.order || [], bgPlayers));
        return { sig, rankedNames: ord, winnerName: bgState.isDraw ? "" : (bgState.winnerUid ? bgName(bgState.winnerUid) : ord[0] || ""), winTeam: bgState.isDraw ? 3 : (+bgState.winningTeam || h.eval2v2W(ord[0])), draw: Boolean(bgState.isDraw) };
      }
      if(bgScreen === "off-play" && bgOff && (bgOff.winnerIdx != null || bgOff.draw)){
        const sig = "bgoff:" + bgOff.dealId + ":" + (bgOff.winnerIdx ?? "d");
        const wNm = bgOff.winnerIdx != null ? (bgOff.players[bgOff.winnerIdx]?.name || "") : "";
        const ord = Array.isArray(bgOff.finishOrder) && bgOff.finishOrder.length ? h.normL(bgOff.finishOrder) : (wNm ? [wNm, ...bgOff.players.filter((_, i) => i !== bgOff.winnerIdx).map(p => p.name)] : bgOff.players.map(p => p.name));
        return { sig, rankedNames: ord, winnerName: bgOff.draw ? "" : (ord[0] || wNm), winTeam: bgOff.draw ? 3 : (+bgOff.winningTeam || h.eval2v2W(ord[0] || wNm)), draw: Boolean(bgOff.draw) };
      }
      return null;
    }
  };

}
