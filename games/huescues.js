/* ============================================================================
   CHIFCHAF Lazy Game Module — huescues (Phase 13 · v243)
   Loaded on demand via CHIF.loader.load('huescues')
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
    clearSession, doStopAll, ek2TriggerFx, ekShuf, ekStopAll, ekUid, fsButtonsHtml, fsEnter,
    fsExit, getProfile, indStopAll, jhStopAll, profileFieldHtml, qgAwardLocalQuickGame, queueDraw, renderToApp,
    rkAutoRecordNamedWinner, rkOpenModal, rkRowsFor, saveSession, stopPresence, trackPresence, tvGroupSeats, tvLiveToggleBtnHtml,
    tvLobbyControlsHtml, tvPartyApplyClasses, tvPartyClearClasses, tvPartyCtrlBarHtml, tvPartyLobbyCardHtml, tvPartyLobbyRowHtml, tvPartySlotCardHtml, tvPartyTopbarHtml,
    tvResolveSides
  } = H;

// ============================================================================
// v174: HUES & CUES — PRO STUDIO 480-COLOUR SPECTRUM BOARD (OFFLINE & ONLINE)
// ============================================================================
const HC_ROWS="ABCDEFGHIJKLMNOP";
const HC_TOP_STOPS=[[0,[218,42,34]],[0.18,[226,48,72]],[0.36,[218,52,126]],[0.56,[176,48,174]],[0.78,[112,46,178]],[1,[54,42,148]]];
const HC_MID_STOPS=[[0,[246,152,32]],[0.20,[245,148,114]],[0.38,[232,154,178]],[0.56,[182,156,214]],[0.78,[110,166,224]],[1,[44,116,206]]];
const HC_BOT_STOPS=[[0,[238,232,36]],[0.20,[162,216,48]],[0.40,[74,190,78]],[0.60,[26,168,124]],[0.80,[20,136,160]],[1,[22,84,148]]];
const HC_PAWN_PAL=[
  {bg:"#ff4769",tx:"#ffffff",nm:"Crimson"},
  {bg:"#fde047",tx:"#1f1200",nm:"Gold"},
  {bg:"#38bdf8",tx:"#062238",nm:"Sky"},
  {bg:"#4ade80",tx:"#052e16",nm:"Emerald"},
  {bg:"#c084fc",tx:"#220b3d",nm:"Violet"},
  {bg:"#fb923c",tx:"#291100",nm:"Tangerine"},
  {bg:"#f472b6",tx:"#33071d",nm:"Rose"},
  {bg:"#2dd4bf",tx:"#042f2e",nm:"Teal"},
  {bg:"#a3e635",tx:"#1a2e05",nm:"Lime"},
  {bg:"#f8fafc",tx:"#0f172a",nm:"Ivory"}
];
const HC_BANNED_WORDS=new Set([
  "red","blue","green","yellow","orange","purple","pink","brown","black","white","grey","gray",
  "light","lighter","dark","darker","bright","brighter","pale","paler","deep","deeper",
  "top","bottom","left","right","corner","middle","center","centre","row","column","col","board","square","tile"
]);

function hcSampleStops(stops,t){
  for(let i=0;i<stops.length-1;i++){
    const [t0,c0]=stops[i],[t1,c1]=stops[i+1];
    if(t<=t1||i===stops.length-2){
      const u=Math.max(0,Math.min(1,(t-t0)/(t1-t0)));
      return [c0[0]+(c1[0]-c0[0])*u,c0[1]+(c1[1]-c0[1])*u,c0[2]+(c1[2]-c0[2])*u];
    }
  }
  return [128,128,128];
}
const HC_COLORS=(function(){
  const grid=[];
  for(let r=0;r<16;r++){
    const row=[];
    const v=r/15;
    for(let c=0;c<30;c++){
      const u=c/29;
      const top=hcSampleStops(HC_TOP_STOPS,u);
      const mid=hcSampleStops(HC_MID_STOPS,u);
      const bot=hcSampleStops(HC_BOT_STOPS,u);
      const rgb=v<=0.5
        ?top.map((x,i)=>x+(mid[i]-x)*(v*2))
        :mid.map((x,i)=>x+(bot[i]-x)*((v-0.5)*2));
      const cx=Math.max(0,1-Math.abs(u-0.48)*1.4);
      const cy=Math.max(0,1-Math.abs(v-0.48)*1.6);
      const lift=cx*cy*0.24;
      const deep=Math.max(0,Math.abs(v-0.5)-0.34)*0.45;
      const hex="#"+rgb.map(ch=>{
        let x=ch+(255-ch)*lift;
        x=x*(1-deep*0.35);
        return Math.max(0,Math.min(255,Math.round(x))).toString(16).padStart(2,"0");
      }).join("");
      row.push(hex);
    }
    grid.push(row);
  }
  return grid;
})();
function hcCoord(r,c){return HC_ROWS[r]+String(c+1)}
function hcHex(r,c){return (HC_COLORS[r]&&HC_COLORS[r][c])||"#888888"}

// Smart distinct 1-2 char badges so Player 1 / Player 2 / Player 3 show P1, P2, P3 (never identical "P"!)
function hcBuildPlayerTags(order,players){
  const tags={};
  const used=new Set();
  const firstCounts={};
  order.forEach(id=>{
    const nm=String(players?.[id]?.name||"P").trim();
    const f=(nm[0]||"P").toUpperCase();
    firstCounts[f]=(firstCounts[f]||0)+1;
  });
  order.forEach((id,idx)=>{
    const nm=String(players?.[id]?.name||("P"+(idx+1))).trim();
    const pm=nm.match(/^([a-zA-Z])\S*\s+(\d+)$/);
    let cand="";
    if(pm)cand=(pm[1]+pm[2]).toUpperCase().slice(0,2);
    else{
      const f=(nm[0]||"P").toUpperCase();
      if(firstCounts[f]===1)cand=f;
      else{
        const clean=nm.replace(/[^a-zA-Z0-9]/g,"").toUpperCase();
        cand=clean.slice(0,2)||(f+String(idx+1));
      }
    }
    if(used.has(cand))cand=((nm[0]||"P").toUpperCase()+String(idx+1)).slice(0,2);
    used.add(cand);
    tags[id]=cand;
  });
  return tags;
}

function hcDrawFourCard(usedKeys){
  const quads=[[0,7,0,14],[0,7,15,29],[8,15,0,14],[8,15,15,29]];
  const used=new Set(Array.isArray(usedKeys)?usedKeys:[]);
  const picks=[];
  for(const [r0,r1,c0,c1] of quads){
    let r=r0,c=c0;
    for(let tries=0;tries<25;tries++){
      r=r0+(Math.random()*(r1-r0+1)|0);
      c=c0+(Math.random()*(c1-c0+1)|0);
      if(!used.has(r+"_"+c))break;
    }
    picks.push({r,c,coord:hcCoord(r,c),hex:hcHex(r,c)});
  }
  return picks;
}
function hcCheckClueWarning(text,maxWords){
  const clean=String(text||"").trim();
  if(!clean)return "";
  const words=clean.split(/\s+/).filter(Boolean);
  if(words.length>maxWords)return "Official rule: Clue #"+(maxWords===1?"1 should be 1 word":"2 can be up to 2 words")+" (you have "+words.length+").";
  const warns=[];
  words.forEach(w=>{
    const lw=w.toLowerCase().replace(/[^a-z0-9]/g,"");
    if(HC_BANNED_WORDS.has(lw))warns.push('"'+w+'"');
    else if(/^[a-p](?:[1-9]|[12][0-9]|30)$/i.test(lw)||/^\d+$/.test(lw))warns.push('"'+w+'" (coord/num)');
  });
  if(warns.length)return "Heads up: official rules avoid "+warns.join(", ")+". You can still send or tweak it!";
  return "";
}
function hcComputeRoundScores(order,giverId,secret,guesses){
  const roundPts={};
  order.forEach(id=>roundPts[id]=0);
  const tr=+secret.r,tc=+secret.c;
  const isSmall=(order.length<=3);
  const giverPerPiece=isSmall?2:1;
  let inFrameCount=0;
  const breakdown={};
  order.forEach(id=>{
    if(id===giverId)return;
    const list=Array.isArray(guesses?.[id])?guesses[id]:[];
    let tot=0;
    const details=[];
    list.forEach((g,idx)=>{
      if(!g||g.r==null||g.c==null)return;
      const dist=Math.max(Math.abs(+g.r-tr),Math.abs(+g.c-tc));
      let pts=0;
      if(dist===0){pts=3;inFrameCount++}
      else if(dist===1){pts=2;inFrameCount++}
      else if(dist===2){pts=1}
      tot+=pts;
      details.push({piece:idx+1,r:+g.r,c:+g.c,coord:hcCoord(+g.r,+g.c),pts,dist});
    });
    roundPts[id]=tot;
    breakdown[id]={pts:tot,details};
  });
  const giverPts=Math.min(9*giverPerPiece,inFrameCount*giverPerPiece);
  roundPts[giverId]=giverPts;
  breakdown[giverId]={pts:giverPts,inFrameCount,perPiece:giverPerPiece,isGiver:true};
  return {roundPts,breakdown,inFrameCount,giverPts};
}
function hcOfficialTurnsEach(nPlayers,mode){
  if(mode==="1each")return 1;
  if(mode==="2each")return 2;
  if(mode==="race30")return 0;
  return nPlayers>=7?1:2;
}

// --- HUES & CUES STATE ---
var hcScreen="",hcErr="",hcRulesOpen=false,hcZoom=1,hcAutoFsDone=false,hcInspectCell=null;
var hcOff=null,hcOffNames=["Player 1","Player 2","Player 3"];
var hcOffHintMode="typed",hcOffPickMode="card",hcOffLenMode="auto",hcOffOrderMode="turn",hcOffStackMode="allow";
var hcOffDraftCell=null,hcOffClueDraft="",hcOffShield=false;
var hcRoom="",hcHost=false,hcMeta={},hcPlayers={},hcState={},hcUn=[];
var hcOnJoinCode="",hcOnBusy=false,hcOnDraftCell=null,hcOnClueDraft="";
var hcSecretCache=null,hcDirectDenied=false,hcProcessingSeq=0,hcWinRecKey="",hcLastAction=null;

function hcR(p){return ref(db,"rooms/"+hcRoom+"/"+p)}
function hcStopOnline(){
  hcUn.forEach(f=>{try{f&&f()}catch(_){}});
  hcUn=[];
  hcRoom="";hcHost=false;hcMeta={};hcPlayers={};hcState={};
  hcSecretCache=null;hcDirectDenied=false;hcProcessingSeq=0;hcLastAction=null;hcOnDraftCell=null;hcOnClueDraft="";hcWinRecKey="";hcInspectCell=null;
}
function hcOnIds(){
  const raw=Object.keys(hcPlayers||{}).sort();
  if(Array.isArray(hcMeta.seatOrder)&&hcMeta.seatOrder.length){
    const ordered=hcMeta.seatOrder.filter(id=>hcPlayers[id]);
    raw.forEach(id=>{if(!ordered.includes(id))ordered.push(id)});
    return ordered;
  }
  return raw;
}
function hcOnName(id){return hcPlayers[id]?.name||"Player"}
function hcOnPhoto(id){return hcPlayers[id]?.photo||""}

function hcOpenGame(){
  hcStopOnline();
  hcOff=null;hcErr="";hcRulesOpen=false;hcZoom=1;hcAutoFsDone=false;hcInspectCell=null;
  hcScreen="hub";
  window.CHIF_SFX?.play("modal");
  hcRender();
}
function hcCloseToBoards(){
  hcCloseToHome();
}
function hcCloseToHome(){
  if(H.fsActive)fsExit(true);
  document.body.classList.remove("hc-wide","hc-fs-studio");
  hcStopOnline();hcOff=null;hcScreen="";hcErr="";hcAutoFsDone=false;
  clearSession();stopPresence();
  CHIF.nav.goHome();
}

function hcMount(body){
  const inPlay=(hcScreen==="off-play"||(hcRoom&&hcScreen==="on-play"));
  document.body.classList.toggle("hc-wide",inPlay);
  // Auto-enter Landscape Fullscreen Studio by default when a match starts!
  if(inPlay&&!H.fsActive&&!hcAutoFsDone){
    hcAutoFsDone=true;
    fsEnter("landscape");
    return;
  }
  if(!inPlay&&H.fsActive)fsExit(true);
  const isStudio=(inPlay&&H.fsActive&&H.fsOrient==="landscape");
  document.body.classList.toggle("hc-fs-studio",isStudio);

  renderToApp("hc:"+hcScreen+(H.fsActive?":fs:"+H.fsOrient:""),
    '<div class="row b-page-head">'
    +'<button type="button" class="hc-hdr-btn" style="width:36px;padding:0;font-size:18px" data-hc="back" aria-label="Back">‹</button>'
    +'<h2>🎨 Hues &amp; Cues</h2><span style="flex:1"></span>'
    +(inPlay?fsButtonsHtml("landscape"):'')
    +'<button type="button" class="hc-hdr-btn" data-hc="rules-open">? Rules</button>'
    +(H.fsActive?'':'<button type="button" class="hc-hdr-btn" data-rk-open="board">🏆</button><button type="button" class="hc-hdr-btn" data-hc="home">⌂</button>')
    +'</div>'
    +'<main class="b-flow">'
    +(hcErr?'<div class="idg-error">'+bgEsc(hcErr)+'</div>':'')
    +body
    +'</main>'
    +(hcRulesOpen?hcRulesModalHtml():'')
    +'<p class="idg-small" style="text-align:center">Board Games · Hues &amp; Cues · '+BUILD+'</p>'
  );
}

function hcRulesModalHtml(){
  return '<div class="idg-modal" data-hc="rules-close"><div class="idg-modal-box">'
    +'<div class="row"><h2>🎨 How to Play Hues &amp; Cues</h2><span style="flex:1"></span><button type="button" class="hc-hdr-btn" data-hc="rules-close">Close</button></div>'
    +'<div class="dx-rules-grid">'
      +'<div class="dx-rule-step"><div class="dx-rule-num">1</div><div><b>Pick a Secret Shade</b><br><small>The Cue Giver draws a 4-Hue Card (or picks any square in Free-Pick mode) and secretly chooses 1 shade. Other players never see the secret!</small></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">2</div><div><b>Give Clue #1 (1 Word)</b><br><small>Give a <b>1-word clue</b> (e.g. <em>“Flamingo”</em> or <em>“Moss”</em>) — Typed on screen OR spoken out loud in In-Person Talk mode.</small></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">3</div><div><b>First Guesses (Clockwise)</b><br><small>Everyone else places Piece #1 on the board. Multiple players can share a square (or toggle Strict 1-Pin-Per-Square in setup!). Tap any pinned tile to see everyone on it.</small></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">4</div><div><b>Optional Clue #2 (Up to 2 Words)</b><br><small>Give a 2nd clue for Piece #2 (Counterclockwise) — OR <b>Skip Clue #2</b> to score right away!</small></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">5</div><div><b>3×3 Scoring Frame</b><br><small><b>Guessers:</b> Exact shade = <b>+3 pts</b> · Inside 3×3 Frame = <b>+2 pts</b> · Adjacent outside frame = <b>+1 pt</b>.<br><b>Cue Giver:</b> <b>+1 pt</b> per marker inside the 3×3 Frame (<b>+2 pts</b> each in 2–3 player games!).</small></div></div>'
    +'</div>'
    +'<button type="button" class="hc-btn prism" data-hc="rules-close">Got It — Let’s Play!</button>'
  +'</div></div>';
}

// --- BOARD HTML BUILDER (480 SQUARES + MULTI-PIN SHARED SQUARES + FIXED 3x3 FRAME) ---
function hcBoardHtml(cfg){
  const {order,players,tags,guesses,canPick,draftCell,inspectCell,mySecret,revealSecret,showSecret,stackMode,activeGuesserId}=cfg;
  const occ={};
  order.forEach((pid,pIdx)=>{
    const list=Array.isArray(guesses?.[pid])?guesses[pid]:[];
    const pal=HC_PAWN_PAL[pIdx%HC_PAWN_PAL.length];
    const tag=tags[pid]||((players[pid]?.name||"P")[0].toUpperCase());
    list.forEach((g,gi)=>{
      if(g&&g.r!=null&&g.c!=null){
        const k=g.r+"_"+g.c;
        (occ[k]||(occ[k]=[])).push({pid,pIdx,gi,pal,tag,name:players[pid]?.name||"Player"});
      }
    });
  });
  const rev=revealSecret;
  const allowShared=(stackMode!=="unique");

  let cells='';
  cells+='<span class="hc-ax"></span>';
  for(let c=0;c<30;c++)cells+='<span class="hc-ax">'+(c+1)+'</span>';
  cells+='<span class="hc-ax"></span>';

  for(let r=0;r<16;r++){
    const rl=HC_ROWS[r];
    cells+='<span class="hc-ax">'+rl+'</span>';
    for(let c=0;c<30;c++){
      const key=r+"_"+c;
      const pins=occ[key]||[];
      const isDraft=Boolean(draftCell&&draftCell.r===r&&draftCell.c===c);
      const isInsp=Boolean(!isDraft&&inspectCell&&inspectCell.r===r&&inspectCell.c===c);
      // STRICT SECRET GUARD: ONLY show ★ when showSecret is explicitly true!
      const isMySec=Boolean(!rev&&showSecret&&mySecret&&+mySecret.r===r&&+mySecret.c===c);
      let fCls="";
      if(rev){
        const d=Math.max(Math.abs(r-+rev.r),Math.abs(c-+rev.c));
        if(d===0)fCls=" f-center";
        else if(d===1)fCls=" f-inner";
        else if(d===2)fCls=" f-outer";
      }
      const alreadyMine=Boolean(activeGuesserId&&pins.some(p=>p.pid===activeGuesserId));
      const blockedByOther=Boolean(!allowShared&&!cfg.allowOccupied&&pins.length>0);
      const canSelectTile=Boolean(canPick&&!alreadyMine&&!blockedByOther);
      const canTapInspect=Boolean(pins.length>0);
      const interactive=canSelectTile||canTapInspect;
      const cls="hc-tile"+(canSelectTile?" can-pick":"")+(isDraft?" is-draft":"")+(isInsp?" is-inspect":"")+(isMySec?" is-secret-giver":"")+fCls;

      let pinHtml='';
      if(pins.length===1){
        const p=pins[0];
        pinHtml='<span class="hc-pin'+(p.gi===1?' p2':'')+'" style="background:'+p.pal.bg+';color:'+p.pal.tx+'">'+bgEsc(p.tag)+'</span>';
      }else if(pins.length>1){
        // Build vivid multi-colour conic-gradient ring showing EVERY player sharing this square!
        const step=360/pins.length;
        const stops=pins.map((p,i)=>p.pal.bg+' '+(i*step).toFixed(1)+'deg '+((i+1)*step).toFixed(1)+'deg').join(',');
        pinHtml='<span class="hc-pin-multi" style="background:conic-gradient('+stops+')"><span>×'+pins.length+'</span></span>';
      }

      cells+='<button type="button" class="'+cls+'" style="background:'+HC_COLORS[r][c]+'"'
        +(interactive?(' data-hc="'+(canSelectTile?'tile':'inspect')+'" data-r="'+r+'" data-c="'+c+'"'):' disabled')
        +' aria-label="'+rl+(c+1)+'">'
        +pinHtml
        +'</button>';
    }
    cells+='<span class="hc-ax">'+rl+'</span>';
  }
  cells+='<span class="hc-ax"></span>';
  for(let c=0;c<30;c++)cells+='<span class="hc-ax">'+(c+1)+'</span>';
  cells+='<span class="hc-ax"></span>';

  let frameOverlays='';
  if(rev){
    const r0=Math.max(0,+rev.r-1)+2,r1=Math.min(15,+rev.r+1)+3;
    const c0=Math.max(0,+rev.c-1)+2,c1=Math.min(29,+rev.c+1)+3;
    const or0=Math.max(0,+rev.r-2)+2,or1=Math.min(15,+rev.r+2)+3;
    const oc0=Math.max(0,+rev.c-2)+2,oc1=Math.min(29,+rev.c+2)+3;
    frameOverlays+='<div class="hc-frame-outer" style="grid-row:'+or0+'/'+or1+';grid-column:'+oc0+'/'+oc1+'"></div>';
    frameOverlays+='<div class="hc-frame-box" style="grid-row:'+r0+'/'+r1+';grid-column:'+c0+'/'+c1+'"></div>';
  }

  const zCls=hcZoom===2?" z2":(hcZoom===3?" z3":"");
  return '<div class="hc-board-card">'
    +'<div class="hc-board-tools">'
      +'<span style="font-size:11px;font-weight:950;color:#e2e8f0">🎨 480 Shades · '+(hcZoom===1?'Full Board':(hcZoom===2?'2× Zoom':'3× Macro'))+'</span>'
      +'<div class="hc-zoom-group">'
        +'<button type="button" class="hc-zbtn'+(hcZoom===1?' on':'')+'" data-hc="zoom" data-v="1">1× Fit</button>'
        +'<button type="button" class="hc-zbtn'+(hcZoom===2?' on':'')+'" data-hc="zoom" data-v="2">2×</button>'
        +'<button type="button" class="hc-zbtn'+(hcZoom===3?' on':'')+'" data-hc="zoom" data-v="3">3×</button>'
      +'</div>'
    +'</div>'
    +'<div class="hc-board-scroll'+(hcZoom>1?' is-zoomed':'')+'"><div class="hc-board-canvas'+zCls+'">'+cells+frameOverlays+'</div></div>'
  +'</div>';
}

// --- OFFLINE PASS & PLAY ENGINE ---
function hcOffStart(){
  const clean=hcOffNames.map((n,i)=>String(n||"").trim()||("Player "+(i+1))).slice(0,10);
  if(clean.length<2){hcErr="Add at least 2 players to play Hues & Cues!";hcRender();return}
  const order=clean.map((_,i)=>"p"+i);
  const players={},scores={};
  order.forEach((id,i)=>{players[id]={name:clean[i],photo:""};scores[id]=0});
  const turnsEach=hcOfficialTurnsEach(order.length,hcOffLenMode);
  const maxRounds=turnsEach>0?(order.length*turnsEach):0;
  hcOff={
    order,players,scores,
    hintMode:hcOffHintMode,pickMode:hcOffPickMode,lenMode:hcOffLenMode,orderMode:hcOffOrderMode,stackMode:hcOffStackMode,
    maxRounds,round:1,giverIdx:0,lastGiverOrder:[],usedHues:[],
    phase:"pick-hue",card:hcDrawFourCard([]),secret:null,
    clue1:"",clue2:"",guesses:{},turnQueue:[],turnPos:0,
    reveal:null,winnerId:""
  };
  hcOffDraftCell=null;hcOffClueDraft="";hcOffShield=true;hcInspectCell=null;hcAutoFsDone=false;
  hcScreen="off-play";
  hcRender();
}
function hcOffBuildGuessQueue(G,passNum){
  const others=[];
  for(let step=1;step<G.order.length;step++){
    others.push(G.order[(G.giverIdx+step)%G.order.length]);
  }
  return passNum===2?others.reverse():others;
}
function hcOffScoreRound(){
  const G=hcOff;if(!G||!G.secret)return;
  const giverId=G.order[G.giverIdx];
  const res=hcComputeRoundScores(G.order,giverId,G.secret,G.guesses);
  G.order.forEach(id=>{G.scores[id]=(+G.scores[id]||0)+(+res.roundPts[id]||0)});
  G.lastGiverOrder=[...G.lastGiverOrder.filter(x=>x!==giverId),giverId];
  G.usedHues.push(G.secret.r+"_"+G.secret.c);
  G.reveal={secret:G.secret,...res};
  G.phase="reveal";
  hcOffDraftCell=null;hcOffShield=false;hcInspectCell=null;
  window.CHIF_SFX?.play("dramaticReveal");
  hcRender();
}
function hcOffNextOrFinish(){
  const G=hcOff;if(!G)return;
  const topScore=Math.max(...G.order.map(id=>+G.scores[id]||0));
  const hitRace=(G.lenMode==="race30"&&topScore>=30);
  const hitMax=(G.maxRounds>0&&G.round>=G.maxRounds);
  if(hitRace||hitMax){
    const ranked=[...G.order].sort((a,b)=>((+G.scores[b]||0)-(+G.scores[a]||0))||(G.lastGiverOrder.indexOf(b)-G.lastGiverOrder.indexOf(a)));
    G.winnerId=ranked[0];
    G.phase="finished";
    window.CHIF_SFX?.play("win");
    if(typeof bgRecordWin==="function")bgRecordWin(G.players[G.winnerId]?.name||"Player","huescues","");
    hcRender();return;
  }
  G.round++;
  G.giverIdx=(G.giverIdx+1)%G.order.length;
  G.phase="pick-hue";
  G.card=hcDrawFourCard(G.usedHues);
  G.secret=null;G.clue1="";G.clue2="";G.guesses={};G.turnQueue=[];G.turnPos=0;G.reveal=null;
  hcOffDraftCell=null;hcOffClueDraft="";hcOffShield=true;hcInspectCell=null;
  hcRender();
}

// --- ONLINE MULTIPLAYER ENGINE ---
async function hcOnCreate(){
  if(!H.uid)throw Error("Firebase is still signing in — wait 1 second and tap again.");
  const p=await getProfile();
  let code=CHIF.utils.roomCode();
  while((await get(ref(db,"rooms/"+code+"/meta"))).exists()){
    code=CHIF.utils.roomCode();
  }
  const meta={
    gameType:"huescues",hostUid:H.uid,createdAt:Date.now(),
    hintMode:hcOffHintMode,pickMode:hcOffPickMode,lenMode:hcOffLenMode,orderMode:hcOffOrderMode,stackMode:hcOffStackMode
  };
  await set(ref(db,"rooms/"+code+"/meta"),meta);
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  await set(ref(db,"rooms/"+code+"/bgState"),{hostUid:H.uid,game:"huescues",phase:"waiting",round:0,actionSeq:1});
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("huescues",code,true,p);
  await hcOnSync(code,true);
}
async function hcOnJoin(rawCode){
  const code=String(rawCode||hcOnJoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  return await chifSmartDirectJoin(code,"huescues");
}
async function hcEnsureSecret(){
  const curR=+hcState.round||1,curD=+hcState.dealId||0;
  if(hcSecretCache&&hcSecretCache.r!=null&&+hcSecretCache.round===curR&&(!curD||+hcSecretCache.dealId===curD))return hcSecretCache;
  const s=await get(hcR("impSecret/"+curR));
  hcSecretCache=s.exists()?s.val():null;
  return hcSecretCache;
}
async function hcOnSync(code,isHost){
  hcStopOnline();
  hcRoom=code;hcHost=isHost;hcScreen="on-lobby";hcErr="";hcAutoFsDone=false;
  hcUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="huescues"){hcOpenGame();return}
    hcMeta=s.val()||{};
    hcHost=(hcMeta.hostUid===H.uid);
    queueDraw("hc",hcRender);
  }));
  hcUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    hcPlayers=chifActivePlayersMap(s.val());
    queueDraw("hc",hcRender);
  }));
  hcUn.push(onValue(ref(db,"rooms/"+code+"/bgAction"),s=>{
    hcLastAction=s.val()||null;
    if(!hcLastAction||+hcLastAction.seq!==(+hcState.actionSeq||1))return;
    const isPrim=hcHost||(hcLastAction.byUid===H.uid&&!hcDirectDenied);
    chifFailoverRun("hc:"+code,isPrim,hcHost,()=>{if(hcRoom&&hcLastAction)hcProcessAction(hcLastAction,false)});
  }));
  hcUn.push(onValue(ref(db,"rooms/"+code+"/bgState"),s=>{
    if(!s.exists()){hcScreen="on-lobby";queueDraw("hc",hcRender);return}
    const prev=hcState||{};
    const st=s.val()||{};
    if(+st.actionSeq!==(+prev.actionSeq||0))chifFailoverCancel("hc:"+code);
    hcState=st;
    if(st.phase==="closed"){
      clearSession();stopPresence();hcStopOnline();
      hcScreen="hub";hcErr="The host closed the Hues & Cues room.";hcRender();return;
    }
    if(st.phase==="waiting"){
      hcSecretCache=null;hcOnDraftCell=null;hcOnClueDraft="";hcInspectCell=null;hcAutoFsDone=false;hcScreen="on-lobby";
    }else{
      hcScreen="on-play";
      const rKey=String(st.dealId||0)+":"+String(st.round||0);
      const prevKey=String(prev.dealId||0)+":"+String(prev.round||0);
      if(rKey!==prevKey){
        if(!hcSecretCache||+hcSecretCache.round!==(+st.round||1)||+hcSecretCache.dealId!==(+st.dealId||0))hcSecretCache=null;
        hcOnDraftCell=null;hcOnClueDraft="";hcInspectCell=null;
      }
      if(st.phase!==prev.phase){
        hcOnDraftCell=null;hcInspectCell=null;
        if(st.phase==="guess1"||st.phase==="guess2")window.CHIF_SFX?.play("dxChime");
        else if(st.phase==="reveal")window.CHIF_SFX?.play("dramaticReveal");
        else if(st.phase==="finished"){
          window.CHIF_SFX?.play("win");
          const wKey=code+":"+(st.dealId||1)+":"+st.winnerId;
          if(hcWinRecKey!==wKey&&st.winnerId){
            hcWinRecKey=wKey;
            if(typeof bgRecordWin==="function")bgRecordWin(hcOnName(st.winnerId),"huescues",hcOnPhoto(st.winnerId));
            if(typeof chifRewardFromScores==="function"){
              const rows=(st.order||hcOnIds()).map(id=>({id,pts:+(st.scores?.[id]||0)})).sort((a,b)=>b.pts-a.pts);
              chifRewardFromScores("huescues",wKey,rows,r=>r.id,r=>r.pts);
            }
          }
        }
      }
      if(st.giverUid===H.uid&&st.phase!=="pick-hue"&&st.phase!=="reveal"&&st.phase!=="finished"&&(!hcSecretCache||+hcSecretCache.round!==(+st.round||1)||+hcSecretCache.dealId!==(+st.dealId||0))){
        hcEnsureSecret().then(()=>{if(hcRoom)queueDraw("hc",hcRender)}).catch(()=>{});
      }
    }
    queueDraw("hc",hcRender);
  }));
  hcRender();
}

async function hcHostStartMatch(){
  if(!hcHost||!hcRoom)return;
  const order=hcOnIds();
  if(order.length<2)throw Error("Need at least 2 players to start Hues & Cues!");
  const scores={};order.forEach(id=>scores[id]=0);
  const hintMode=hcMeta.hintMode==="talk"?"talk":"typed";
  const pickMode=hcMeta.pickMode==="free"?"free":"card";
  const lenMode=hcMeta.lenMode||"auto";
  const orderMode=hcMeta.orderMode==="sim"?"sim":"turn";
  const stackMode=hcMeta.stackMode==="unique"?"unique":"allow";
  const turnsEach=hcOfficialTurnsEach(order.length,lenMode);
  const maxRounds=turnsEach>0?(order.length*turnsEach):0;
  hcAutoFsDone=false;
  await hcHostDealRound(1,{order,scores,giverIdx:0,lastGiverOrder:[],usedHues:[],hintMode,pickMode,lenMode,orderMode,stackMode,maxRounds});
}

async function hcHostDealRound(roundNum,carry){
  const st=hcState||{};
  const order=carry?.order||st.order||hcOnIds();
  const giverIdx=carry?.giverIdx!=null?carry.giverIdx:(((+st.giverIdx||0)+1)%order.length);
  const giverUid=order[giverIdx];
  const usedHues=Array.isArray(carry?.usedHues)?carry.usedHues:(Array.isArray(st.usedHues)?st.usedHues:[]);
  const dealId=Date.now();
  const card=hcDrawFourCard(usedHues);
  hcSecretCache=null;
  await Promise.all([
    remove(hcR("impSecret/"+roundNum)).catch(()=>{}),
    remove(hcR("bgAction")).catch(()=>{})
  ]);
  await set(hcR("bgState"),{
    hostUid:hcMeta.hostUid||H.uid,game:"huescues",phase:"pick-hue",
    dealId,round:roundNum,maxRounds:carry?.maxRounds!=null?carry.maxRounds:(+st.maxRounds||0),
    hintMode:carry?.hintMode||st.hintMode||"typed",
    pickMode:carry?.pickMode||st.pickMode||"card",
    lenMode:carry?.lenMode||st.lenMode||"auto",
    orderMode:carry?.orderMode||st.orderMode||"turn",
    stackMode:carry?.stackMode||st.stackMode||"allow",
    order,giverIdx,giverUid,
    card,clue1:"",clue2:"",guesses:{},turnQueue:[],turnPos:0,
    scores:carry?.scores||st.scores||{},
    lastGiverOrder:carry?.lastGiverOrder||st.lastGiverOrder||[],
    usedHues,reveal:null,winnerId:"",
    actionSeq:(+st.actionSeq||1)+1
  });
}

async function hcSendAction(payload){
  if(!hcRoom||!H.uid)return;
  const seq=+hcState.actionSeq||1;
  const act={...payload,seq,byUid:H.uid,ts:Date.now()};
  if(!hcDirectDenied||hcHost){
    const ok=await hcProcessAction(act,true);
    if(ok)return;
  }
  await set(hcR("bgAction"),act);
}

async function hcProcessAction(act,isDirect){
  if(!hcRoom||!act)return false;
  const seq=+hcState.actionSeq||1;
  if(+act.seq!==seq)return false;
  if(hcProcessingSeq===seq)return false;
  hcProcessingSeq=seq;
  try{
    const st=hcState||{};
    const order=Array.isArray(st.order)?st.order:hcOnIds();
    const giverIdx=+st.giverIdx||0;
    const giverUid=st.giverUid||order[giverIdx];
    const buildQueue=passNum=>{
      const q=[];
      for(let s=1;s<order.length;s++)q.push(order[(giverIdx+s)%order.length]);
      return passNum===2?q.reverse():q;
    };

    if(act.type==="redraw-card"&&st.phase==="pick-hue"&&act.byUid===giverUid){
      const card=hcDrawFourCard(st.usedHues||[]);
      await update(hcR("bgState"),{card,actionSeq:seq+1});
      return true;
    }

    if(act.type==="pick-hue"&&st.phase==="pick-hue"&&act.byUid===giverUid){
      const r=+act.r,c=+act.c;
      if(!Number.isInteger(r)||r<0||r>15||!Number.isInteger(c)||c<0||c>29)return false;
      const secObj={round:+st.round||1,dealId:+st.dealId||0,r,c,coord:hcCoord(r,c),hex:hcHex(r,c)};
      hcSecretCache=secObj;
      await set(hcR("impSecret/"+(+st.round||1)),secObj);
      await update(hcR("bgState"),{phase:"clue1",actionSeq:seq+1});
      return true;
    }

    if(act.type==="give-clue1"&&st.phase==="clue1"&&act.byUid===giverUid){
      const clue=st.hintMode==="talk"?"🗣️ Spoken out loud!":String(act.clue||"").trim().slice(0,40);
      if(st.hintMode!=="talk"&&!clue)return false;
      const q=buildQueue(1);
      await update(hcR("bgState"),{phase:"guess1",clue1:clue,turnQueue:q,turnPos:0,guesses:{},actionSeq:seq+1});
      return true;
    }

    if(act.type==="guess"&&(st.phase==="guess1"||st.phase==="guess2")&&act.byUid!==giverUid){
      const passNum=(st.phase==="guess1")?1:2;
      const r=+act.r,c=+act.c;
      if(!Number.isInteger(r)||r<0||r>15||!Number.isInteger(c)||c<0||c>29)return false;
      const q=Array.isArray(st.turnQueue)?st.turnQueue:buildQueue(passNum);
      const tPos=+st.turnPos||0;
      const isSim=(st.orderMode==="sim");
      if(!isSim&&q[tPos]!==act.byUid)return false;
      const guesses={};
      Object.entries(st.guesses||{}).forEach(([k,v])=>{guesses[k]=Array.isArray(v)?[...v]:[]});
      const myList=guesses[act.byUid]||[];
      if(myList.length>=passNum)return false;
      // Same player cannot place both Piece #1 & Piece #2 on the exact same square
      if(myList.some(g=>+g.r===r&&+g.c===c))return false;
      // Only block other players' squares if host chose Strict 1-Pin-Per-Square mode
      if(st.stackMode==="unique"){
        const taken=Object.values(guesses).some(arr=>arr.some(g=>+g.r===r&&+g.c===c));
        if(taken)return false;
      }
      myList.push({r,c});
      guesses[act.byUid]=myList;

      const allDone=q.every(pid=>(guesses[pid]||[]).length>=passNum);
      if(!allDone){
        const nextPos=isSim?tPos:(tPos+1);
        await update(hcR("bgState"),{guesses,turnPos:nextPos,actionSeq:seq+1});
        return true;
      }
      if(passNum===1){
        await update(hcR("bgState"),{phase:"clue2",guesses,turnPos:0,actionSeq:seq+1});
        return true;
      }
      const sec=await hcEnsureSecret();
      if(!sec)return false;
      const res=hcComputeRoundScores(order,giverUid,sec,guesses);
      const scores={...(st.scores||{})};
      order.forEach(id=>{scores[id]=(+scores[id]||0)+(+res.roundPts[id]||0)});
      const lgo=[...(Array.isArray(st.lastGiverOrder)?st.lastGiverOrder:[]).filter(x=>x!==giverUid),giverUid];
      const usedHues=[...(Array.isArray(st.usedHues)?st.usedHues:[]),sec.r+"_"+sec.c];
      await update(hcR("bgState"),{
        phase:"reveal",guesses,scores,lastGiverOrder:lgo,usedHues,
        reveal:{secret:sec,...res},actionSeq:seq+1
      });
      return true;
    }

    if(act.type==="give-clue2"&&st.phase==="clue2"&&act.byUid===giverUid){
      const clue=st.hintMode==="talk"?"🗣️ Spoken out loud!":String(act.clue||"").trim().slice(0,50);
      if(st.hintMode!=="talk"&&!clue)return false;
      const q=buildQueue(2);
      await update(hcR("bgState"),{phase:"guess2",clue2:clue,turnQueue:q,turnPos:0,actionSeq:seq+1});
      return true;
    }

    if(act.type==="skip-clue2"&&st.phase==="clue2"&&act.byUid===giverUid){
      const sec=await hcEnsureSecret();
      if(!sec)return false;
      const guesses=st.guesses||{};
      const res=hcComputeRoundScores(order,giverUid,sec,guesses);
      const scores={...(st.scores||{})};
      order.forEach(id=>{scores[id]=(+scores[id]||0)+(+res.roundPts[id]||0)});
      const lgo=[...(Array.isArray(st.lastGiverOrder)?st.lastGiverOrder:[]).filter(x=>x!==giverUid),giverUid];
      const usedHues=[...(Array.isArray(st.usedHues)?st.usedHues:[]),sec.r+"_"+sec.c];
      await update(hcR("bgState"),{
        phase:"reveal",clue2:"(Skipped — Scored Early!)",scores,lastGiverOrder:lgo,usedHues,
        reveal:{secret:sec,...res},actionSeq:seq+1
      });
      return true;
    }

    if(act.type==="next-round"&&st.phase==="reveal"&&(act.byUid===hcMeta.hostUid||act.byUid===giverUid)){
      const topScore=Math.max(...order.map(id=>+st.scores?.[id]||0));
      const hitRace=(st.lenMode==="race30"&&topScore>=30);
      const hitMax=((+st.maxRounds||0)>0&&(+st.round||1)>=(+st.maxRounds||0));
      if(hitRace||hitMax){
        const lgo=Array.isArray(st.lastGiverOrder)?st.lastGiverOrder:[];
        const ranked=[...order].sort((a,b)=>((+st.scores?.[b]||0)-(+st.scores?.[a]||0))||(lgo.indexOf(b)-lgo.indexOf(a)));
        await update(hcR("bgState"),{phase:"finished",winnerId:ranked[0]||order[0],actionSeq:seq+1});
        return true;
      }
      await hcHostDealRound((+st.round||1)+1,{
        order,scores:st.scores||{},giverIdx:(giverIdx+1)%order.length,
        lastGiverOrder:st.lastGiverOrder||[],usedHues:st.usedHues||[],
        hintMode:st.hintMode,pickMode:st.pickMode,lenMode:st.lenMode,orderMode:st.orderMode,stackMode:st.stackMode||"allow",maxRounds:+st.maxRounds||0
      });
      return true;
    }
    return false;
  }catch(e){
    if(isDirect&&chifIsPermErr(e)){hcDirectDenied=true;return false}
    console.error("Hues & Cues action error",e);
    hcErr=e.message||"Could not process move.";
    queueDraw("hc",hcRender);
    return false;
  }finally{
    if(hcProcessingSeq===seq)hcProcessingSeq=0;
  }
}

// --- SHARED PLAY VIEW RENDERER (STUDIO LANDSCAPE DEFAULT + PORTRAIT FLOW) ---
function hcBuildPlayHtml(cfg){
  const {isOnline,isHost,order,players,scores,round,maxRounds,hintMode,pickMode,lenMode,orderMode,stackMode,
         phase,giverId,card,secret,clue1,clue2,guesses,turnQueue,turnPos,reveal,winnerId,myId,draftCell,clueDraft}=cfg;
  const nameOf=id=>players[id]?.name||"Player";
  const photoOf=id=>players[id]?.photo||"";
  const tags=hcBuildPlayerTags(order,players);
  const isGiver=(giverId===myId);
  const giverPal=HC_PAWN_PAL[Math.max(0,order.indexOf(giverId))%HC_PAWN_PAL.length];
  const giverAv=photoOf(giverId)?'<img src="'+bgEsc(photoOf(giverId))+'" alt="">':bgEsc(tags[giverId]||"P1");

  const isStudio=(H.fsActive&&H.fsOrient==="landscape");
  const studioBarHtml=isStudio?(
    '<div class="hc-dock-bar">'
      +'<div class="hc-dock-brand">'
        +'<button type="button" class="hc-ico-btn" data-hc="back" title="Leave Match">‹</button>'
        +'<b>🎨 Hues &amp; Cues</b>'
      +'</div>'
      +'<div class="hc-dock-acts">'
        +'<button type="button" class="hc-ico-btn" data-hc="rules-open" title="Rules">?</button>'
        +'<button type="button" class="hc-ico-btn gold" data-fs="rotate" title="Switch Portrait / Landscape">📱</button>'
        +'<button type="button" class="hc-ico-btn exit" data-fs="exit" title="Exit Fullscreen">✕</button>'
      +'</div>'
    +'</div>'
  ):'';

  // Helper: who is pinned on cell (r, c)?
  const pinsAt=(r,c)=>{
    const res=[];
    order.forEach((pid,pIdx)=>{
      const list=Array.isArray(guesses?.[pid])?guesses[pid]:[];
      const pal=HC_PAWN_PAL[pIdx%HC_PAWN_PAL.length];
      list.forEach((g,gi)=>{
        if(g&&+g.r===r&&+g.c===c)res.push({pid,pIdx,gi,pal,tag:tags[pid]||"P",name:nameOf(pid)});
      });
    });
    return res;
  };

  if(phase==="finished"){
    const ranked=[...order].sort((a,b)=>((+scores[b]||0)-(+scores[a]||0)));
    const wId=winnerId||ranked[0];
    const wPal=HC_PAWN_PAL[Math.max(0,order.indexOf(wId))%HC_PAWN_PAL.length];
    return '<div class="hc-shell" style="display:flex!important;flex-direction:column!important;overflow-y:auto;padding:8px">'
      +studioBarHtml
      +'<div class="b-winner" style="background:linear-gradient(145deg,#ffe97a,#f472b6 52%,#60a5fa);max-width:520px;margin:8px auto;width:100%">'
        +'<div>🏆</div><p>HUES &amp; CUES CHAMPION</p>'
        +(photoOf(wId)?'<img src="'+bgEsc(photoOf(wId))+'" alt="">':'<div style="width:82px;height:82px;margin:6px auto;border-radius:22px;display:grid;place-items:center;font-size:32px;font-weight:1000;background:'+wPal.bg+';color:'+wPal.tx+';border:4px solid #17142a">'+bgEsc(tags[wId]||"P1")+'</div>')
        +'<h1>'+bgEsc(nameOf(wId))+'</h1>'
        +'<p class="b-winner-caption">'+(+scores[wId]||0)+' pts · +1 win saved to All-Time Board Games Ranks!</p>'
      +'</div>'
      +'<div class="sec" style="max-width:520px;margin:6px auto;width:100%"><h3>🏆 Final Standings</h3>'
        +ranked.map((id,idx)=>{
          const pal=HC_PAWN_PAL[Math.max(0,order.indexOf(id))%HC_PAWN_PAL.length];
          return '<div class="idg-score-row">'
            +'<span style="font-size:18px;min-width:26px;text-align:center">'+(idx===0?'🥇':idx===1?'🥈':idx===2?'🥉':'#'+(idx+1))+'</span>'
            +'<span class="hc-pawn-dot" style="background:'+pal.bg+';color:'+pal.tx+'">'+bgEsc(tags[id]||"P")+'</span>'
            +'<b style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis">'+bgEsc(nameOf(id))+(isOnline&&id===myId?' (You)':'')+'</b>'
            +'<span class="idg-score-num">'+(+scores[id]||0)+'</span>'
          +'</div>';
        }).join('')
      +'</div>'
      +'<div style="max-width:520px;margin:6px auto;width:100%;display:flex;flex-direction:column;gap:8px">'
      +((!isOnline||isHost)
        ?'<button type="button" class="hc-btn prism" data-hc="'+(isOnline?'on-start':'off-start')+'">🔄 Play Again</button>'
          +(isOnline?'<button type="button" class="hc-btn ghost" data-hc="on-lobby">Return to Lobby</button>':'<button type="button" class="hc-btn ghost" data-hc="off-setup">Change Players / Settings</button>')
        :'<div class="cg-wait-box">Waiting for '+bgEsc(nameOf(hcMeta.hostUid))+' to start a rematch…</div>')
      +'</div>'
    +'</div>';
  }

  // OFFLINE PRIVACY SHIELD: Shown before picking hue AND before Clue #2 so Guessers NEVER see the secret!
  if(!isOnline&&hcOffShield&&(phase==="pick-hue"||phase==="clue2")){
    const isC2=(phase==="clue2");
    return '<div class="hc-shell" style="display:flex!important;flex-direction:column!important;height:100%;padding:8px">'
      +studioBarHtml
      +'<div class="uno-pass-shield" style="border-color:#fde047;margin:auto;max-width:440px;padding:20px 18px">'
        +'<div class="uno-pass-av" style="background:'+giverPal.bg+';color:'+giverPal.tx+';font-size:24px">'+bgEsc(tags[giverId]||"P1")+'</div>'
        +'<small style="letter-spacing:1.8px;color:#fde047;font-weight:950">PASS THE DEVICE · NO PEEKING</small>'
        +'<h2 style="margin:0;font-size:26px">'+bgEsc(nameOf(giverId))+'</h2>'
        +'<p class="idg-small" style="margin:0;color:#e2e8f0">'+(isC2?'Everyone placed Piece #1! Pass back to the <b>Cue Giver</b> to check the board &amp; give Clue #2 (or Skip &amp; Score).':'You are the <b>Cue Giver</b> for Round '+round+'! Make sure nobody else is looking before viewing your secret shade.')+'</p>'
        +'<button type="button" class="hc-btn prism" style="margin-top:8px" data-hc="off-unshield">'+(isC2?'👀 Ready for Clue #2':'👀 Show My Secret Colours')+'</button>'
      +'</div>'
    +'</div>';
  }

  const activeGuesserId=((phase==="guess1"||phase==="guess2")&&orderMode!=="sim")?(turnQueue[turnPos]||""):"";
  const passNum=phase==="guess1"?1:(phase==="guess2"?2:0);
  const myGuessCount=Array.isArray(guesses?.[myId])?guesses[myId].length:0;
  const canIGuessNow=Boolean(
    (phase==="guess1"||phase==="guess2")
    &&(!isOnline||!isGiver)
    &&(isOnline?(orderMode==="sim"?myGuessCount<passNum:(activeGuesserId===myId)):true)
  );
  const curGuesserForOff=(!isOnline&&activeGuesserId)?activeGuesserId:myId;
  const currentActingGuesserId=canIGuessNow?(isOnline?myId:curGuesserForOff):"";

  const hudHtml='<div class="hc-hud">'
    +'<div class="hc-giver-pill'+(isOnline&&isGiver?' is-me':'')+'"><span class="hc-av-sm" style="background:'+giverPal.bg+';color:'+giverPal.tx+'">'+giverAv+'</span><span>🎨 '+bgEsc(nameOf(giverId))+(isOnline&&isGiver?' (You)':'')+'</span></div>'
    +'<div style="display:flex;gap:4px;align-items:center;flex-wrap:wrap">'
      +'<span class="hc-round-tag">R'+round+(maxRounds?('/'+maxRounds):(lenMode==="race30"?' · 30':''))+'</span>'
      +'<span class="hc-round-tag">'+(hintMode==="talk"?'🗣️ Talk':'✍️ Typed')+'</span>'
    +'</div>'
  +'</div>';

  // Player Roster with UNIQUE TAGS + LIVE PICK COORDS + COLOUR SWATCHES!
  const pStripHtml='<div class="hc-pstrip">'
    +order.map((id,idx)=>{
      const pal=HC_PAWN_PAL[idx%HC_PAWN_PAL.length];
      const isG=(id===giverId);
      const isTurn=(!isG&&((phase==="guess1"||phase==="guess2")&&(orderMode==="sim"?((guesses?.[id]?.length||0)<passNum):(activeGuesserId===id))));
      const isDone=(!isG&&passNum>0&&(guesses?.[id]?.length||0)>=passNum);
      const rPts=reveal?.roundPts?.[id];
      const pList=Array.isArray(guesses?.[id])?guesses[id]:[];
      const pickChips=pList.length?(
        '<div class="hc-pick-chips">'
        +pList.map((g,gi)=>'<span class="hc-pick-chip"><i style="background:'+hcHex(+g.r,+g.c)+'"></i>'+hcCoord(+g.r,+g.c)+(pList.length>1?' #'+String(gi+1):'')+'</span>').join('')
        +'</div>'
      ):'';
      return '<div class="hc-ppod'+(isG?' giver':'')+(isTurn?' turn':'')+(isDone?' done':'')+'">'
        +'<span class="hc-pawn-dot" style="background:'+pal.bg+';color:'+pal.tx+'">'+bgEsc(tags[id]||"P")+'</span>'
        +'<div class="hc-ppod-main">'
          +'<div class="hc-ppod-top"><span class="hc-ppod-name">'+bgEsc(nameOf(id))+(isG?' 🎨':'')+'</span></div>'
          +pickChips
        +'</div>'
        +'<span class="hc-pts-badge">'+(+scores[id]||0)+'</span>'
        +(phase==="reveal"&&rPts>0?'<span class="hc-pts-delta">+'+rPts+'</span>':'')
      +'</div>';
    }).join('')
  +'</div>';

  let clueBarHtml='';
  if(clue1||clue2){
    clueBarHtml='<div class="hc-clue-bar'+(hintMode==="talk"?' talk':'')+'">'
      +(clue1?'<div class="hc-clue-chip"><small>Clue #1</small><b>'+bgEsc(clue1)+'</b></div>':'')
      +(clue2?'<div class="hc-clue-chip c2"><small>Clue #2</small><b>'+bgEsc(clue2)+'</b></div>':'')
    +'</div>';
  }

  let topPanel='',boardCanPick=false,boardAllowOcc=false,confirmDock='';

  if(phase==="pick-hue"){
    if(!isOnline||isGiver){
      if(pickMode==="card"){
        topPanel='<div class="hc-card-picker">'
          +'<div class="hc-card-picker-hdr"><b>🃏 Pick 1 Secret Shade</b><button type="button" class="hc-hdr-btn" style="height:28px;padding:0 9px;font-size:11.5px" data-hc="redraw-card">🔀 New</button></div>'
          +'<div class="hc-hue-grid">'
            +(card||[]).map((h,i)=>'<button type="button" class="hc-hue-opt" data-hc="pick-card-hue" data-i="'+i+'">'
              +'<div class="hc-hue-swatch" style="background:'+h.hex+'"></div>'
              +'<div class="hc-hue-coord">'+bgEsc(h.coord)+'</div>'
            +'</button>').join('')
          +'</div>'
        +'</div>';
      }else{
        boardCanPick=true;boardAllowOcc=true;
        topPanel='<div class="hc-cue-panel" style="text-align:center">'
          +'<b style="color:#fde047;font-size:14.5px">🎨 Free-Pick: Tap Any Shade!</b>'
          +'<small style="color:#cbd5e1">Only you see your pick. Use 2× / 3× zoom for precision.</small>'
        +'</div>';
        if(draftCell){
          const hex=hcHex(draftCell.r,draftCell.c),cd=hcCoord(draftCell.r,draftCell.c);
          confirmDock='<div class="hc-confirm-dock">'
            +'<div class="hc-confirm-top">'
              +'<div class="hc-confirm-swatch" style="background:'+hex+'"></div>'
              +'<div class="hc-confirm-info"><b>Secret: '+cd+'</b><small>Tap Lock In to confirm</small></div>'
              +'<button type="button" class="hc-btn gold sm" data-hc="confirm-free-hue">✓ Lock</button>'
            +'</div>'
          +'</div>';
        }
      }
    }else{
      topPanel='<div class="cg-wait-box">🎨 <b>'+bgEsc(nameOf(giverId))+'</b> is secretly choosing a shade…</div>';
    }
  }else if(phase==="clue1"){
    if(!isOnline||isGiver){
      const secBadge=secret?('<div class="hc-secret-mini"><i style="background:'+secret.hex+'"></i><div><small style="display:block;font-size:9px;color:#fde047;font-weight:950;letter-spacing:1px">SECRET SHADE</small><b style="font-size:15.5px;color:#fff">'+bgEsc(secret.coord)+'</b></div></div>'):'';
      if(hintMode==="talk"){
        topPanel='<div class="hc-cue-panel" style="text-align:center">'
          +secBadge
          +'<b style="font-size:14.5px;color:#fff">🗣️ Say Your 1-Word Clue Out Loud!</b>'
          +'<small style="color:#cbd5e1">No basic colours, “light/dark”, or coords — tap below once spoken!</small>'
          +'<button type="button" class="hc-btn talk" data-hc="give-clue1-talk">🗣️ Given Clue #1 →</button>'
        +'</div>';
      }else{
        const warn=hcCheckClueWarning(clueDraft,1);
        topPanel='<div class="hc-cue-panel">'
          +secBadge
          +'<b style="font-size:14px;color:#fff;text-align:center">✍️ Type 1-Word Clue #1</b>'
          +'<div class="row" style="margin:0"><input id="hc-clue-inp" value="'+bgEsc(clueDraft)+'" placeholder="Flamingo, Moss…" maxlength="36" autocomplete="off"><button type="button" id="hc-clue-send" class="hc-btn gold sm" data-hc="give-clue1-typed"'+(clueDraft.trim()?'':' disabled')+'>Send →</button></div>'
          +'<div id="hc-clue-warn-box">'+(warn?'<div class="hc-cue-warn">⚠️ '+bgEsc(warn)+'</div>':'<small style="display:block;color:#cbd5e1;text-align:center">Avoid basic colours, “light/dark”, or coords.</small>')+'</div>'
        +'</div>';
      }
    }else{
      topPanel='<div class="cg-wait-box">'+(hintMode==="talk"?('🗣️ Listen up! <b>'+bgEsc(nameOf(giverId))+'</b> is about to speak Clue #1…'):('✍️ <b>'+bgEsc(nameOf(giverId))+'</b> is typing Clue #1…'))+'</div>';
    }
  }else if(phase==="guess1"||phase==="guess2"){
    const whoId=isOnline?myId:curGuesserForOff;
    const whoPal=HC_PAWN_PAL[Math.max(0,order.indexOf(whoId))%HC_PAWN_PAL.length];
    if(canIGuessNow){
      boardCanPick=true;
      topPanel='<div class="hc-cue-panel" style="padding:8px 10px;text-align:center">'
        +'<b style="font-size:14px;color:#fde047">📍 '+bgEsc(isOnline?'Your Turn':nameOf(whoId))+' — Piece #'+passNum+'</b>'
        +'<small style="color:#cbd5e1">Tap a shade on the board'+(stackMode==="unique"?' (unique square)':' (shared squares allowed!)')+', then Lock Pin.</small>'
      +'</div>';
      if(draftCell){
        const hex=hcHex(draftCell.r,draftCell.c),cd=hcCoord(draftCell.r,draftCell.c);
        const onThis=pinsAt(draftCell.r,draftCell.c);
        const sharedHtml=onThis.length?(
          '<div class="hc-shared-box"><small style="font-size:10px;color:#94a3b8;font-weight:900">Also on '+cd+':</small>'
          +onThis.map(p=>'<span class="hc-shared-pill"><i style="background:'+p.pal.bg+';color:'+p.pal.tx+'">'+bgEsc(p.tag)+'</i>'+bgEsc(p.name)+'</span>').join('')
          +'</div>'
        ):'';
        confirmDock='<div class="hc-confirm-dock">'
          +'<div class="hc-confirm-top">'
            +'<div class="hc-confirm-swatch" style="background:'+hex+'"></div>'
            +'<div class="hc-confirm-info"><b>'+cd+' · Pin #'+passNum+'</b><small style="color:'+whoPal.bg+'">'+bgEsc(nameOf(whoId))+' ('+bgEsc(tags[whoId]||"P")+')</small></div>'
            +'<button type="button" class="hc-btn gold sm" data-hc="confirm-guess">📍 Lock Pin</button>'
          +'</div>'
          +sharedHtml
        +'</div>';
      }
    }else if(isOnline&&isGiver){
      const doneCnt=turnQueue.filter(id=>(guesses?.[id]?.length||0)>=passNum).length;
      const waitTxt=orderMode==="sim"
        ?('Players placing Piece #'+passNum+' ('+doneCnt+'/'+turnQueue.length+')…')
        :('Waiting for <b>'+bgEsc(nameOf(activeGuesserId))+'</b> (Piece #'+passNum+')…');
      topPanel='<div class="cg-wait-box">👀 '+waitTxt+(secret?(' · Secret: <b style="color:#fde047">'+bgEsc(secret.coord)+'</b>'):'')+'</div>';
    }else{
      const doneCnt=turnQueue.filter(id=>(guesses?.[id]?.length||0)>=passNum).length;
      const waitTxt=(orderMode==="sim"&&myGuessCount>=passNum)
        ?('✓ Pin #'+passNum+' locked! Waiting on others ('+doneCnt+'/'+turnQueue.length+')…')
        :('⏳ Waiting for <b>'+bgEsc(nameOf(activeGuesserId))+'</b> to place Pin #'+passNum+'…');
      topPanel='<div class="cg-wait-box">'+waitTxt+'</div>';
    }
  }else if(phase==="clue2"){
    if(!isOnline||isGiver){
      const secBadge=secret?('<div class="hc-secret-mini"><i style="background:'+secret.hex+'"></i><div><small style="display:block;font-size:9px;color:#fde047;font-weight:950;letter-spacing:1px">SECRET SHADE</small><b style="font-size:15.5px;color:#fff">'+bgEsc(secret.coord)+'</b></div></div>'):'';
      if(hintMode==="talk"){
        topPanel='<div class="hc-cue-panel" style="text-align:center">'
          +secBadge
          +'<b style="font-size:14px;color:#fff">🗣️ Give Clue #2 (Up to 2 Words) or Score Now!</b>'
          +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">'
            +'<button type="button" class="hc-btn talk" style="min-height:38px;font-size:12.5px;padding:7px" data-hc="give-clue2-talk">🗣️ Given #2!</button>'
            +'<button type="button" class="hc-btn gold" style="min-height:38px;font-size:12.5px;padding:7px" data-hc="skip-clue2">⚡ Score Now</button>'
          +'</div>'
        +'</div>';
      }else{
        const warn=hcCheckClueWarning(clueDraft,2);
        topPanel='<div class="hc-cue-panel">'
          +secBadge
          +'<b style="font-size:13.5px;color:#fff;text-align:center">✍️ Optional Clue #2 (Up to 2 Words)</b>'
          +'<div class="row" style="margin:0"><input id="hc-clue-inp" value="'+bgEsc(clueDraft)+'" placeholder="Fresh Salmon…" maxlength="46" autocomplete="off"><button type="button" id="hc-clue-send" class="hc-btn gold sm" data-hc="give-clue2-typed"'+(clueDraft.trim()?'':' disabled')+'>Send →</button></div>'
          +'<div id="hc-clue-warn-box">'+(warn?'<div class="hc-cue-warn">⚠️ '+bgEsc(warn)+'</div>':'')+'</div>'
          +'<button type="button" class="hc-btn ghost" style="min-height:38px;padding:7px 10px;font-size:12.5px" data-hc="skip-clue2">⚡ Skip Clue #2 &amp; Score Now</button>'
        +'</div>';
      }
    }else{
      topPanel='<div class="cg-wait-box">🎨 <b>'+bgEsc(nameOf(giverId))+'</b> is choosing Clue #2 or scoring early…</div>';
    }
  }else if(phase==="reveal"&&reveal){
    const rSec=reveal.secret;
    const maxTrack=Math.max(30,...order.map(id=>+scores[id]||0));
    const canAdvance=(!isOnline||isHost||isGiver);
    topPanel='<div class="hc-reveal-card">'
      +'<div class="hc-reveal-top">'
        +'<div class="hc-reveal-swatch" style="background:'+rSec.hex+'"></div>'
        +'<div style="min-width:0;flex:1">'
          +'<small style="display:block;font-size:9.5px;font-weight:950;letter-spacing:1.2px;color:#fde047;text-transform:uppercase">SECRET SHADE</small>'
          +'<b style="display:block;font-size:22px;line-height:1.1;color:#fff">'+bgEsc(rSec.coord)+'</b>'
          +'<small style="color:#cbd5e1;font-size:11px">3×3 Frame: <b>'+reveal.inFrameCount+'</b> inside → Giver <b>+'+reveal.giverPts+'</b></small>'
        +'</div>'
      +'</div>'
      +'<div class="hc-track">'
        +order.map((id,idx)=>{
          const pal=HC_PAWN_PAL[idx%HC_PAWN_PAL.length];
          const tot=+scores[id]||0,gain=+reveal.roundPts?.[id]||0;
          const pct=Math.min(100,Math.round((tot/maxTrack)*100));
          const bd=reveal.breakdown?.[id];
          const detTxt=bd?.isGiver
            ?('🎨 Cue Giver')
            :((bd?.details||[]).map(d=>d.coord+(d.pts?(' +'+d.pts):'')).join(' · ')||'—');
          return '<div class="hc-track-row">'
            +'<div style="min-width:0"><b style="display:block;font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#fff">'+bgEsc(nameOf(id))+'</b><small style="display:block;font-size:9.5px;color:#a89fd6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+bgEsc(detTxt)+'</small></div>'
            +'<div class="hc-track-bar"><div class="hc-track-fill" style="width:'+Math.max(4,pct)+'%;background:'+pal.bg+'"></div></div>'
            +'<div style="text-align:right;font-weight:1000;font-size:12px;color:#fde047;white-space:nowrap">'+tot+(gain>0?' <span style="color:#4ade80;font-size:10px">+'+gain+'</span>':'')+'</div>'
          +'</div>';
        }).join('')
      +'</div>'
      +(canAdvance
        ?'<button type="button" class="hc-btn prism" data-hc="next-round">Next Round →</button>'
        :'<div class="cg-wait-box" style="padding:8px">Waiting for '+bgEsc(nameOf(giverId))+' or host…</div>')
    +'</div>';
  }

  // Tile Inspector Dock when tapping any occupied pin (e.g. during reveal or shared square check)
  if(!confirmDock&&hcInspectCell){
    const onInsp=pinsAt(hcInspectCell.r,hcInspectCell.c);
    if(onInsp.length){
      const cd=hcCoord(hcInspectCell.r,hcInspectCell.c),hex=hcHex(hcInspectCell.r,hcInspectCell.c);
      confirmDock='<div class="hc-confirm-dock inspect">'
        +'<div class="hc-confirm-top">'
          +'<div class="hc-confirm-swatch" style="background:'+hex+'"></div>'
          +'<div class="hc-confirm-info"><b>Square '+cd+'</b><small>'+onInsp.length+' pin'+(onInsp.length===1?'':'s')+' placed here</small></div>'
          +'<button type="button" class="hc-ico-btn" style="width:28px;height:28px;font-size:12px" data-hc="close-inspect">✕</button>'
        +'</div>'
        +'<div class="hc-shared-box">'
          +onInsp.map(p=>'<span class="hc-shared-pill"><i style="background:'+p.pal.bg+';color:'+p.pal.tx+'">'+bgEsc(p.tag)+'</i>'+bgEsc(p.name)+' · #'+String(p.gi+1)+'</span>').join('')
        +'</div>'
      +'</div>';
    }
  }

  // STRICT SECRET VISIBILITY GUARD:
  // - Offline Pass & Play: ONLY show secret star during pick-hue / clue1 / clue2 when shield is DOWN! NEVER during guess1 or guess2!
  // - Online: ONLY show secret star on the Cue Giver's own phone! NEVER on any guesser's phone!
  const showSecretOnBoard=(!isOnline)
    ?Boolean(!hcOffShield&&(phase==="pick-hue"||phase==="clue1"||phase==="clue2"))
    :Boolean(isGiver&&phase!=="reveal"&&phase!=="finished");

  const boardHtml=hcBoardHtml({
    order,players,tags,guesses,canPick:boardCanPick,allowOccupied:boardAllowOcc,
    draftCell,inspectCell:hcInspectCell,mySecret:showSecretOnBoard?secret:null,
    revealSecret:phase==="reveal"?reveal?.secret:null,
    showSecret:showSecretOnBoard,stackMode:stackMode||"allow",
    activeGuesserId:currentActingGuesserId
  });

  if(isStudio){
    return '<div class="hc-shell">'
      +'<div class="hc-board-col">'+boardHtml+'</div>'
      +'<div class="hc-side-col">'+studioBarHtml+hudHtml+clueBarHtml+topPanel+confirmDock+pStripHtml+'</div>'
    +'</div>';
  }
  return '<div class="hc-shell">'+hudHtml+pStripHtml+clueBarHtml+topPanel+confirmDock+boardHtml+'</div>';
}

// --- MAIN RENDERER ---
function hcRender(){
  if(!hcScreen)return;
  const artSrc=window.CHIF_ART?.srcFor?.("huescues")||"";
  const heroArt=artSrc?'<div class="hc-hero-thumb"><img src="'+artSrc+'" alt="Hues & Cues"></div>':'<div class="hc-hero-thumb" style="display:grid;place-items:center;font-size:38px">🎨</div>';

  if(hcScreen==="hub"){
    const rows=(typeof rkRowsFor==="function")?rkRowsFor("board"):bgRankRows(),leader=rows[0];
    hcMount(
      '<div class="hc-hero">'+heroArt+'<div class="hc-hero-copy"><small>BOARD GAME · 2–10 PLAYERS · 480 COLOURS</small><b>Hues &amp; Cues</b><p>Give clever 1 &amp; 2-word clues to guide friends across 480 shades — Fullscreen Horizontal Studio, Typed or Talk Hints &amp; 3×3 Scoring Frame!</p></div></div>'
      +'<div class="bg-rank-banner"><div><b>🏆 All-Time Board Games Ranks</b><small>'+(leader?('Current #1: '+bgEsc(leader.name)+' ('+leader.wins+' '+(leader.wins===1?'win':'wins')+')'):'Play a match to claim #1!')+'</small></div><button type="button" class="hc-hdr-btn" style="background:linear-gradient(135deg,#fde047,#f59e0b);color:#1f1100;border-color:#fffbeb" data-rk-open="board">View</button></div>'
      +'<button type="button" class="hc-mode-card m-on" data-hc="go-on-start"><div class="sc-mode-ico">🌐</div><div><b>Online Multiplayer (Own Phones)</b><small>2–10 phones · Live 480-colour board, private Cue Giver cards, Typed or In-Person Talk &amp; Quick Join!</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'<button type="button" class="hc-mode-card m-off" data-hc="go-off-setup"><div class="sc-mode-ico">📱</div><div><b>Offline Pass &amp; Play (1 Phone / iPad)</b><small>2–10 players on one screen · Strict privacy shields, Shared Squares &amp; Rank Board!</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'<button type="button" class="hc-btn ghost" data-hc="rules-open">📖 How to Play &amp; Official Scoring</button>'
    );
    return;
  }

  if(hcScreen==="off-setup"){
    hcMount(
      '<div class="sec"><h3><span>Players ('+hcOffNames.length+'/10)</span></h3>'
      +hcOffNames.map((n,i)=>{
        const pal=HC_PAWN_PAL[i%HC_PAWN_PAL.length];
        return '<div class="row"><span class="hc-pawn-dot" style="background:'+pal.bg+';color:'+pal.tx+'">P'+(i+1)+'</span><input data-hc-pl="'+i+'" value="'+bgEsc(n)+'" placeholder="Player '+(i+1)+'" maxlength="18"><button type="button" class="ib" data-hc="del-pl" data-i="'+i+'" '+(hcOffNames.length<=2?'disabled':'')+'>✕</button></div>';
      }).join('')
      +(hcOffNames.length<10?'<button type="button" class="hc-btn ghost" style="margin-top:8px;min-height:42px;padding:9px" data-hc="add-pl">+ Add Player</button>':'')
      +'</div>'
      +'<div class="sec"><h3>How Hints Work</h3><div class="hc-seg-grid">'
        +'<button type="button" class="hc-seg-btn'+(hcOffHintMode==="typed"?' on':'')+'" data-hc="set-hint" data-v="typed">✍️ Typed Hints</button>'
        +'<button type="button" class="hc-seg-btn'+(hcOffHintMode==="talk"?' on':'')+'" data-hc="set-hint" data-v="talk">🗣️ In-Person Talk</button>'
      +'</div></div>'
      +'<div class="sec"><h3>Secret Shade &amp; Square Sharing</h3><div class="hc-seg-grid" style="margin-bottom:7px">'
        +'<button type="button" class="hc-seg-btn'+(hcOffPickMode==="card"?' on':'')+'" data-hc="set-pick" data-v="card">🃏 4-Hue Card</button>'
        +'<button type="button" class="hc-seg-btn'+(hcOffPickMode==="free"?' on':'')+'" data-hc="set-pick" data-v="free">🎨 Free-Pick</button>'
      +'</div><div class="hc-seg-grid">'
        +'<button type="button" class="hc-seg-btn'+(hcOffStackMode!=="unique"?' on':'')+'" data-hc="set-stack" data-v="allow">📍 Shared Squares OK</button>'
        +'<button type="button" class="hc-seg-btn'+(hcOffStackMode==="unique"?' on':'')+'" data-hc="set-stack" data-v="unique">🔒 1 Pin Per Square</button>'
      +'</div></div>'
      +'<div class="sec"><h3>Match Length</h3><div class="hc-seg-grid">'
        +'<button type="button" class="hc-seg-btn'+(hcOffLenMode==="auto"?' on':'')+'" data-hc="set-len" data-v="auto">⭐ Official Auto</button>'
        +'<button type="button" class="hc-seg-btn'+(hcOffLenMode==="1each"?' on':'')+'" data-hc="set-len" data-v="1each">⚡ 1 Turn Each</button>'
        +'<button type="button" class="hc-seg-btn'+(hcOffLenMode==="2each"?' on':'')+'" data-hc="set-len" data-v="2each">🔥 2 Turns Each</button>'
        +'<button type="button" class="hc-seg-btn'+(hcOffLenMode==="race30"?' on':'')+'" data-hc="set-len" data-v="race30">🏁 Race to 30</button>'
      +'</div></div>'
      +'<button type="button" class="hc-btn prism" data-hc="off-start">🎨 Start Hues &amp; Cues!</button>'
    );
    return;
  }

  if(hcScreen==="off-play"&&hcOff){
    const G=hcOff;
    hcMount(hcBuildPlayHtml({
      isOnline:false,isHost:true,order:G.order,players:G.players,scores:G.scores,
      round:G.round,maxRounds:G.maxRounds,hintMode:G.hintMode,pickMode:G.pickMode,lenMode:G.lenMode,orderMode:"turn",stackMode:G.stackMode||"allow",
      phase:G.phase,giverId:G.order[G.giverIdx],card:G.card,secret:G.secret,
      clue1:G.clue1,clue2:G.clue2,guesses:G.guesses,turnQueue:G.turnQueue,turnPos:G.turnPos,
      reveal:G.reveal,winnerId:G.winnerId,myId:G.order[G.giverIdx],draftCell:hcOffDraftCell,clueDraft:hcOffClueDraft
    }));
    return;
  }

  if(hcScreen==="on-start"){
    hcMount(
      '<div class="idg-intro"><b>🌐 Hues &amp; Cues Online</b><p>Play on your own phones (2–10 players)! The Cue Giver secretly views their 4-Hue Card on their screen, gives Typed or In-Person clues, and everyone places pins live on the 480-colour board.</p></div>'
      +'<button type="button" class="hc-btn prism" data-hc="on-create-form">🎨 Host Hues &amp; Cues Room</button>'
      +'<button type="button" class="hc-btn ghost" data-hc="on-join-form">🔗 Join Room with Code</button>'
    );
    return;
  }

  if(hcScreen==="on-create"){
    hcMount(
      '<div class="idg-entry-hero"><span>HOST ONLINE ROOM</span><b>🎨 Hues &amp; Cues</b><p>Pick your settings &amp; open a 7-character room for 2–10 friends.</p></div>'
      +profileFieldHtml()
      +'<div class="sec"><h3>How Hints Work</h3><div class="hc-seg-grid">'
        +'<button type="button" class="hc-seg-btn'+(hcOffHintMode==="typed"?' on':'')+'" data-hc="set-hint" data-v="typed">✍️ Typed Hints</button>'
        +'<button type="button" class="hc-seg-btn'+(hcOffHintMode==="talk"?' on':'')+'" data-hc="set-hint" data-v="talk">🗣️ In-Person Talk</button>'
      +'</div></div>'
      +'<div class="sec"><h3>Board Rules</h3><div class="hc-seg-grid" style="margin-bottom:7px">'
        +'<button type="button" class="hc-seg-btn'+(hcOffPickMode==="card"?' on':'')+'" data-hc="set-pick" data-v="card">🃏 4-Hue Card</button>'
        +'<button type="button" class="hc-seg-btn'+(hcOffPickMode==="free"?' on':'')+'" data-hc="set-pick" data-v="free">🎨 Free-Pick</button>'
      +'</div><div class="hc-seg-grid" style="margin-bottom:7px">'
        +'<button type="button" class="hc-seg-btn'+(hcOffOrderMode==="turn"?' on':'')+'" data-hc="set-order" data-v="turn">🔄 Turn-by-Turn</button>'
        +'<button type="button" class="hc-seg-btn'+(hcOffOrderMode==="sim"?' on':'')+'" data-hc="set-order" data-v="sim">⚡ Simultaneous</button>'
      +'</div><div class="hc-seg-grid">'
        +'<button type="button" class="hc-seg-btn'+(hcOffStackMode!=="unique"?' on':'')+'" data-hc="set-stack" data-v="allow">📍 Shared Squares OK</button>'
        +'<button type="button" class="hc-seg-btn'+(hcOffStackMode==="unique"?' on':'')+'" data-hc="set-stack" data-v="unique">🔒 1 Pin Per Square</button>'
      +'</div></div>'
      +'<button type="button" class="hc-btn prism" data-hc="on-create-go"'+(hcOnBusy?' disabled':'')+'>'+(hcOnBusy?'Creating Room…':'🎨 Create Hues &amp; Cues Room')+'</button>'
    );
    return;
  }

  if(hcScreen==="on-join"){
    hcMount(
      '<div class="idg-entry-hero"><span>JOIN ONLINE ROOM</span><b>🎨 Hues &amp; Cues</b><p>Enter the 7-character room code shown on the host’s screen.</p></div>'
      +'<div class="sec idg-code-entry"><h3>Room Code</h3><input id="hc-join-code" value="'+bgEsc(hcOnJoinCode)+'" placeholder="ABC1234" maxlength="7" autocomplete="off"></div>'
      +profileFieldHtml()
      +'<button type="button" class="hc-btn prism" data-hc="on-join-go"'+(hcOnBusy?' disabled':'')+'>'+(hcOnBusy?'Joining…':'🔗 Join Hues &amp; Cues Room')+'</button>'
    );
    return;
  }

  if(hcScreen==="on-lobby"&&hcRoom){
    const ids=hcOnIds();
    const hm=hcMeta.hintMode==="talk"?"talk":"typed";
    const pm=hcMeta.pickMode==="free"?"free":"card";
    const om=hcMeta.orderMode==="sim"?"sim":"turn";
    const sm=hcMeta.stackMode==="unique"?"unique":"allow";
    const lm=hcMeta.lenMode||"auto";
    const tags=hcBuildPlayerTags(ids,hcPlayers);
    const plHtml=ids.map((id,idx)=>{
      const pal=HC_PAWN_PAL[idx%HC_PAWN_PAL.length];
      const ph=hcOnPhoto(id);
      const av=ph?'<img class="idg-avatar" style="width:42px;height:42px;border-radius:11px;border:2.5px solid '+pal.bg+'" src="'+bgEsc(ph)+'" alt="">':'<div class="idg-avatar" style="width:42px;height:42px;border-radius:11px;display:grid;place-items:center;background:'+pal.bg+';color:'+pal.tx+';font-weight:1000">'+bgEsc(tags[id]||"P")+'</div>';
      return '<div class="idg-player"><span class="hc-pawn-dot" style="background:'+pal.bg+';color:'+pal.tx+'">'+bgEsc(tags[id]||"P")+'</span>'+av+'<b style="flex:1;min-width:0">'+bgEsc(hcOnName(id))+(id===hcMeta.hostUid?' 👑':'')+(id===H.uid?' (You)':'')+'</b></div>';
    }).join('');
    const setHtml=hcHost
      ?('<div class="sec"><h3>How Hints Work (Host)</h3><div class="hc-seg-grid">'
          +'<button type="button" class="hc-seg-btn'+(hm==="typed"?' on':'')+'" data-hc="lobby-hint" data-v="typed">✍️ Typed Hints</button>'
          +'<button type="button" class="hc-seg-btn'+(hm==="talk"?' on':'')+'" data-hc="lobby-hint" data-v="talk">🗣️ In-Person Talk</button>'
        +'</div></div>'
        +'<div class="sec"><h3>Board Rules</h3><div class="hc-seg-grid" style="margin-bottom:7px">'
          +'<button type="button" class="hc-seg-btn'+(pm==="card"?' on':'')+'" data-hc="lobby-pick" data-v="card">🃏 4-Hue Card</button>'
          +'<button type="button" class="hc-seg-btn'+(pm==="free"?' on':'')+'" data-hc="lobby-pick" data-v="free">🎨 Free-Pick</button>'
        +'</div><div class="hc-seg-grid" style="margin-bottom:7px">'
          +'<button type="button" class="hc-seg-btn'+(om==="turn"?' on':'')+'" data-hc="lobby-order" data-v="turn">🔄 Turn-by-Turn</button>'
          +'<button type="button" class="hc-seg-btn'+(om==="sim"?' on':'')+'" data-hc="lobby-order" data-v="sim">⚡ Simultaneous</button>'
        +'</div><div class="hc-seg-grid">'
          +'<button type="button" class="hc-seg-btn'+(sm!=="unique"?' on':'')+'" data-hc="lobby-stack" data-v="allow">📍 Shared Squares OK</button>'
          +'<button type="button" class="hc-seg-btn'+(sm==="unique"?' on':'')+'" data-hc="lobby-stack" data-v="unique">🔒 1 Pin Per Square</button>'
        +'</div></div>'
        +'<div class="sec"><h3>Match Length</h3><div class="hc-seg-grid">'
          +'<button type="button" class="hc-seg-btn'+(lm==="auto"?' on':'')+'" data-hc="lobby-len" data-v="auto">⭐ Official Auto</button>'
          +'<button type="button" class="hc-seg-btn'+(lm==="1each"?' on':'')+'" data-hc="lobby-len" data-v="1each">⚡ 1 Turn Each</button>'
          +'<button type="button" class="hc-seg-btn'+(lm==="2each"?' on':'')+'" data-hc="lobby-len" data-v="2each">🔥 2 Turns Each</button>'
          +'<button type="button" class="hc-seg-btn'+(lm==="race30"?' on':'')+'" data-hc="lobby-len" data-v="race30">🏁 Race to 30</button>'
        +'</div></div>')
      :('<div class="sec"><h3>Room Settings</h3><p class="idg-small" style="margin:0">'
          +(hm==="talk"?'🗣️ <b>In-Person Talk</b>':'✍️ <b>Typed Hints</b>')
          +' · '+(pm==="free"?'🎨 Free-Pick':'🃏 4-Hue Card')
          +' · '+(sm==="unique"?'🔒 1 Pin/Sq':'📍 Shared Squares OK')
        +'</p></div>');

    hcMount(
      '<div class="idg-intro"><p style="margin:0;text-align:center">HUES &amp; CUES ROOM CODE</p><div class="idg-code">'+bgEsc(hcRoom)+'</div><p style="text-align:center">Share with 2–10 players (works in Quick Join!)</p></div>'
      +'<div class="sec"><h3>Players · '+ids.length+'/10</h3>'+plHtml+'</div>'
      +setHtml
      +(hcHost
        ?'<button type="button" class="hc-btn prism" data-hc="on-start"'+(ids.length<2?' disabled':'')+'>'+(ids.length<2?'Need 2+ Players ('+ids.length+'/2)':'🎨 Start Hues &amp; Cues!')+'</button>'
        :'<div class="cg-wait-box">Waiting for '+bgEsc(hcOnName(hcMeta.hostUid))+' to start the game…</div>')
      +'<button type="button" class="hc-btn ghost" data-hc="on-leave">'+(hcHost?'Close Room':'Leave Room')+'</button>'
    );
    return;
  }

  if(hcScreen==="on-play"&&hcRoom){
    const st=hcState||{};
    const order=Array.isArray(st.order)?st.order:hcOnIds();
    const giverUid=st.giverUid||order[+st.giverIdx||0];
    const mySec=(giverUid===H.uid&&hcSecretCache&&+hcSecretCache.round===(+st.round||1))?hcSecretCache:null;
    hcMount(hcBuildPlayHtml({
      isOnline:true,isHost:hcHost,order,players:hcPlayers,scores:st.scores||{},
      round:+st.round||1,maxRounds:+st.maxRounds||0,
      hintMode:st.hintMode||"typed",pickMode:st.pickMode||"card",lenMode:st.lenMode||"auto",orderMode:st.orderMode||"turn",stackMode:st.stackMode||"allow",
      phase:st.phase||"pick-hue",giverId:giverUid,card:st.card||[],secret:mySec,
      clue1:st.clue1||"",clue2:st.clue2||"",guesses:st.guesses||{},
      turnQueue:Array.isArray(st.turnQueue)?st.turnQueue:[],turnPos:+st.turnPos||0,
      reveal:st.reveal||null,winnerId:st.winnerId||"",myId:H.uid,
      draftCell:hcOnDraftCell,clueDraft:hcOnClueDraft
    }));
  }
}

// --- HUES & CUES INPUT & CLICK LISTENERS ---
CHIF.input.onInput(["#hc-clue-inp", "#hc-join-code", "data-hc-pl"],e=>{
  const t=e.target;
  if(!t)return;
  if(t.id==="hc-join-code"){hcOnJoinCode=t.value.toUpperCase().replace(/[^A-Z0-9]/g,"");return}
  if(t.dataset&&t.dataset.hcPl!=null){
    const i=+t.dataset.hcPl;
    if(i>=0&&i<hcOffNames.length)hcOffNames[i]=t.value;
    return;
  }
  if(t.id==="hc-clue-inp"){
    const val=t.value;
    if(hcRoom)hcOnClueDraft=val;
    else hcOffClueDraft=val;
    const sb=document.getElementById("hc-clue-send");
    if(sb)sb.disabled=!val.trim();
    const wb=document.getElementById("hc-clue-warn-box");
    if(wb){
      const isC2=(hcRoom?hcState.phase:hcOff?.phase)==="clue2";
      const w=hcCheckClueWarning(val,isC2?2:1);
      wb.innerHTML=w?'<div class="hc-cue-warn">⚠️ '+bgEsc(w)+'</div>':(isC2?'':'<small style="display:block;color:#cbd5e1;text-align:center">Avoid basic colours, “light/dark”, or coords.</small>');
    }
  }
},false);

document.addEventListener("keydown",async e=>{
  if(e.key==="Enter"&&e.target&&e.target.id==="hc-clue-inp"){
    e.preventDefault();
    const sb=document.getElementById("hc-clue-send");
    if(sb&&!sb.disabled)sb.click();
  }
});

CHIF.input.onClick(["data-hc"],async e=>{
  const b=e.target.closest("[data-hc]");
  if(!b)return;
  const a=b.dataset.hc;
  if(a==="rules-close"&&b.classList.contains("idg-modal")&&e.target!==b)return;
  e.preventDefault();e.stopImmediatePropagation();
  hcErr="";
  try{
    if(a==="rules-open"){hcRulesOpen=true;window.CHIF_SFX?.play("modal");hcRender();return}
    if(a==="rules-close"){hcRulesOpen=false;hcRender();return}
    if(a==="close-inspect"){hcInspectCell=null;hcRender();return}
    if(a==="zoom"){hcZoom=Math.max(1,Math.min(3,+b.dataset.v||1));window.CHIF_SFX?.play("soft");hcRender();return}
    if(a==="home"){
      if(hcRoom&&!(await CHIF.ui.confirm(hcHost?"Close this Hues & Cues room for everyone?":"Leave this room?")))return;
      if(hcRoom){
        if(hcHost)await update(hcR("bgState"),{phase:"closed"}).catch(()=>{});
        await remove(ref(db,"rooms/"+hcRoom+"/players/"+H.uid)).catch(()=>{});
      }
      hcCloseToHome();return;
    }
    if(a==="back"){
      if(hcRoom){
        if(!(await CHIF.ui.confirm(hcHost?"Close this Hues & Cues room for everyone?":"Leave this room?")))return;
        if(hcHost)await update(hcR("bgState"),{phase:"closed"}).catch(()=>{});
        await remove(ref(db,"rooms/"+hcRoom+"/players/"+H.uid)).catch(()=>{});
        if(H.fsActive)fsExit(true);
        document.body.classList.remove("hc-fs-studio");
        clearSession();stopPresence();hcStopOnline();hcScreen="hub";hcRender();return;
      }
      if(hcScreen==="off-play"){
        if(hcOff&&hcOff.phase!=="finished"&&!(await CHIF.ui.confirm("End this offline Hues & Cues match?")))return;
        if(H.fsActive)fsExit(true);
        document.body.classList.remove("hc-fs-studio");
        hcOff=null;hcScreen="off-setup";hcRender();return;
      }
      if(hcScreen==="off-setup"||hcScreen==="on-start"){hcScreen="hub";hcRender();return}
      if(hcScreen==="on-create"||hcScreen==="on-join"){hcScreen="on-start";hcRender();return}
      hcCloseToBoards();return;
    }
    if(a==="go-on-start"){hcScreen="on-start";hcRender();return}
    if(a==="go-off-setup"||a==="off-setup"){if(H.fsActive)fsExit(true);document.body.classList.remove("hc-fs-studio");hcOff=null;hcScreen="off-setup";hcRender();return}
    if(a==="add-pl"){if(hcOffNames.length<10){hcOffNames.push("Player "+(hcOffNames.length+1));hcRender()}return}
    if(a==="del-pl"){const i=+b.dataset.i;if(hcOffNames.length>2&&i>=0){hcOffNames.splice(i,1);hcRender()}return}
    if(a==="set-hint"){hcOffHintMode=b.dataset.v==="talk"?"talk":"typed";hcRender();return}
    if(a==="set-pick"){hcOffPickMode=b.dataset.v==="free"?"free":"card";hcRender();return}
    if(a==="set-order"){hcOffOrderMode=b.dataset.v==="sim"?"sim":"turn";hcRender();return}
    if(a==="set-stack"){hcOffStackMode=b.dataset.v==="unique"?"unique":"allow";hcRender();return}
    if(a==="set-len"){hcOffLenMode=b.dataset.v||"auto";hcRender();return}
    if(a==="off-start"){hcOffStart();return}
    if(a==="off-unshield"){hcOffShield=false;window.CHIF_SFX?.play("cardFlip");hcRender();return}

    // Online Create / Join / Lobby
    if(a==="on-create-form"){H.resetInlineProfile();hcScreen="on-create";hcRender();return}
    if(a==="on-join-form"){H.resetInlineProfile();hcOnJoinCode="";hcScreen="on-join";hcRender();return}
    if(a==="on-create-go"){hcOnBusy=true;hcRender();try{await hcOnCreate()}finally{hcOnBusy=false;if(hcScreen==="on-create")hcRender()}return}
    if(a==="on-join-go"){hcOnBusy=true;hcRender();try{await hcOnJoin(document.getElementById("hc-join-code")?.value||hcOnJoinCode)}finally{hcOnBusy=false;if(hcScreen==="on-join")hcRender()}return}
    if(a==="on-leave"){
      if(hcRoom){
        if(hcHost)await update(hcR("bgState"),{phase:"closed"}).catch(()=>{});
        await remove(ref(db,"rooms/"+hcRoom+"/players/"+H.uid)).catch(()=>{});
      }
      if(H.fsActive)fsExit(true);
      document.body.classList.remove("hc-fs-studio");
      clearSession();stopPresence();hcStopOnline();hcScreen="hub";hcRender();return;
    }
    if(a==="lobby-hint"&&hcHost&&hcRoom){await update(ref(db,"rooms/"+hcRoom+"/meta"),{hintMode:b.dataset.v==="talk"?"talk":"typed"});return}
    if(a==="lobby-pick"&&hcHost&&hcRoom){await update(ref(db,"rooms/"+hcRoom+"/meta"),{pickMode:b.dataset.v==="free"?"free":"card"});return}
    if(a==="lobby-order"&&hcHost&&hcRoom){await update(ref(db,"rooms/"+hcRoom+"/meta"),{orderMode:b.dataset.v==="sim"?"sim":"turn"});return}
    if(a==="lobby-stack"&&hcHost&&hcRoom){await update(ref(db,"rooms/"+hcRoom+"/meta"),{stackMode:b.dataset.v==="unique"?"unique":"allow"});return}
    if(a==="lobby-len"&&hcHost&&hcRoom){await update(ref(db,"rooms/"+hcRoom+"/meta"),{lenMode:b.dataset.v||"auto"});return}
    if(a==="on-start"){await hcHostStartMatch();return}
    if(a==="on-lobby"&&hcHost&&hcRoom){if(H.fsActive)fsExit(true);document.body.classList.remove("hc-fs-studio");await update(hcR("bgState"),{phase:"waiting",round:0});return}

    // Gameplay Actions
    if(a==="redraw-card"){
      window.CHIF_SFX?.play("cardFlip");
      if(hcRoom){await hcSendAction({type:"redraw-card"});return}
      if(hcOff&&hcOff.phase==="pick-hue"){hcOff.card=hcDrawFourCard(hcOff.usedHues);hcRender()}
      return;
    }
    if(a==="pick-card-hue"){
      const idx=+b.dataset.i;
      const list=hcRoom?(hcState.card||[]):(hcOff?.card||[]);
      const h=list[idx];if(!h)return;
      window.CHIF_SFX?.play("lockIn");
      if(hcRoom){await hcSendAction({type:"pick-hue",r:h.r,c:h.c});return}
      if(hcOff){hcOff.secret=h;hcOff.phase="clue1";hcOffClueDraft="";hcRender()}
      return;
    }
    if(a==="tile"){
      const r=+b.dataset.r,c=+b.dataset.c;
      window.CHIF_SFX?.play("soft");
      hcInspectCell=null;
      if(hcRoom){hcOnDraftCell={r,c};hcRender()}
      else{hcOffDraftCell={r,c};hcRender()}
      return;
    }
    if(a==="inspect"){
      const r=+b.dataset.r,c=+b.dataset.c;
      window.CHIF_SFX?.play("soft");
      hcInspectCell={r,c};
      hcRender();
      return;
    }
    if(a==="confirm-free-hue"){
      const cell=hcRoom?hcOnDraftCell:hcOffDraftCell;
      if(!cell)return;
      window.CHIF_SFX?.play("lockIn");
      if(hcRoom){hcOnDraftCell=null;await hcSendAction({type:"pick-hue",r:cell.r,c:cell.c});return}
      if(hcOff){
        hcOff.secret={r:cell.r,c:cell.c,coord:hcCoord(cell.r,cell.c),hex:hcHex(cell.r,cell.c)};
        hcOff.phase="clue1";hcOffDraftCell=null;hcOffClueDraft="";hcRender();
      }
      return;
    }
    if(a==="give-clue1-talk"||a==="give-clue1-typed"){
      const txt=a==="give-clue1-talk"?"🗣️ Spoken out loud!":String(hcRoom?hcOnClueDraft:hcOffClueDraft).trim();
      if(!txt)return;
      window.CHIF_SFX?.play("dxChime");
      if(hcRoom){hcOnClueDraft="";await hcSendAction({type:"give-clue1",clue:txt});return}
      if(hcOff){
        hcOff.clue1=txt;hcOff.phase="guess1";
        hcOff.turnQueue=hcOffBuildGuessQueue(hcOff,1);hcOff.turnPos=0;hcOff.guesses={};
        hcOffClueDraft="";hcOffDraftCell=null;hcInspectCell=null;hcRender();
      }
      return;
    }
    if(a==="confirm-guess"){
      const cell=hcRoom?hcOnDraftCell:hcOffDraftCell;
      if(!cell)return;
      window.CHIF_SFX?.play("lockIn");
      if(hcRoom){hcOnDraftCell=null;await hcSendAction({type:"guess",r:cell.r,c:cell.c});return}
      if(hcOff){
        const G=hcOff;
        const pid=G.turnQueue[G.turnPos];if(!pid)return;
        if(!Array.isArray(G.guesses[pid]))G.guesses[pid]=[];
        if(G.guesses[pid].some(g=>+g.r===cell.r&&+g.c===cell.c)){
          hcErr="You already placed Piece #1 on that exact square — pick another!";
          hcRender();return;
        }
        G.guesses[pid].push({r:cell.r,c:cell.c});
        hcOffDraftCell=null;hcInspectCell=null;
        G.turnPos++;
        if(G.turnPos>=G.turnQueue.length){
          if(G.phase==="guess1"){G.phase="clue2";hcOffClueDraft="";hcOffShield=true;hcRender()}
          else hcOffScoreRound();
        }else hcRender();
      }
      return;
    }
    if(a==="give-clue2-talk"||a==="give-clue2-typed"){
      const txt=a==="give-clue2-talk"?"🗣️ Spoken out loud!":String(hcRoom?hcOnClueDraft:hcOffClueDraft).trim();
      if(!txt)return;
      window.CHIF_SFX?.play("dxChime");
      if(hcRoom){hcOnClueDraft="";await hcSendAction({type:"give-clue2",clue:txt});return}
      if(hcOff){
        hcOff.clue2=txt;hcOff.phase="guess2";
        hcOff.turnQueue=hcOffBuildGuessQueue(hcOff,2);hcOff.turnPos=0;
        hcOffClueDraft="";hcOffDraftCell=null;hcInspectCell=null;hcRender();
      }
      return;
    }
    if(a==="skip-clue2"){
      if(hcRoom){await hcSendAction({type:"skip-clue2"});return}
      if(hcOff){hcOff.clue2="(Skipped — Scored Early!)";hcOffScoreRound()}
      return;
    }
    if(a==="next-round"){
      if(hcRoom){await hcSendAction({type:"next-round"});return}
      if(hcOff)hcOffNextOrFinish();
      return;
    }
  }catch(err){
    hcErr=err?.message||String(err);
    hcRender();
  }
},true);


  return {
    id: "huescues",
    kind: "hc",
    title: "Hues & Cues",
    open: hcOpenGame,
    onSync: async (code, isHost) => { hcRoom = code; hcHost = isHost; return hcOnSync(code, isHost); },
    stopAll: () => { hcStopOnline(); hcOff = null; hcScreen = ""; hcErr = ""; document.body.classList.remove("hc-wide", "hc-fs-studio"); },
    render: hcRender,
    getScreen: () => hcScreen,
    getRoom: () => hcRoom,
    isHost: () => hcHost,
    startTournamentOffline: (ps) => { hcCfg.players = ps.slice(0, 8); hcOffStart(); },
    extractTournamentResult: (ctx, h) => {
      if(hcRoom && hcOnState?.phase === "finished"){
        const sig = "hc:" + hcRoom + ":" + (hcOnState.round || 1);
        const sp = Object.keys(hcOnPlayers || {}).map(id => ({ name: hcOnPlayers[id]?.name || "Player", score: +(hcOnState.scores?.[id] || 0) })).sort((a, b) => b.score - a.score);
        return h.scoreRes(sig, sp);
      }
      if(hcOff?.phase === "finished"){
        const sig = "hcoff:" + (hcOff.round || 1);
        const sp = (hcOff.players || []).map(p => ({ name: p.name, score: +(hcOff.scores?.[p.id] || 0) })).sort((a, b) => b.score - a.score);
        return h.scoreRes(sig, sp);
      }
      return null;
    }
  };

}
