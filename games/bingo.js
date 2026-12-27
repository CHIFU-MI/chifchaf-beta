/* ============================================================================
   CHIFCHAF Lazy Game Module — bingo (Phase 14B · v242)
   Loaded on demand via CHIF.loader.load('bingo')
   ============================================================================ */
export function initGame(H){
  const CHIF = window.CHIF;
  const {
    db, ref, get, set, update, remove, onValue, serverTimestamp,
    BUILD, app, esc, BG_GAMES, BG_GAME_LIST, CG_RANKS, CG_SUITS, CG_RANK_IDX,
    CG_SUIT_MAP, CG_RANK_NAME, CG_RANK_PLURAL, CG_PIP_COORDS, CHIF_AVATARS, CHIF_CHAT_ROOT, CHIF_HM_FA, CHIF_HM_FR,
    ChifChat, UNO_AV_COLORS, admGetVisibleSectionItems, admRenderHubButtonsHtml, admRenderModal, bgChessRankRows, bgClearAnim, bgEnsureRanksSync,
    bgEsc, bgGameMeta, bgMain, bgRankKey, bgRankRows, bgRecordWin, bgSaveLocalRanks, bgStopAi,
    cahStopAll, catApplyHomeUi, catShowToast, cgAceSvg, cgActiveTableEl, cgBuildDeck, cgBuildPerimeterLayout, cgCardRank,
    cgCardSuit, cgCourtSvg, cgDeckLayersHtml, cgEsc, cgFlushFlights, cgHideRemoteDragDom, cgIsRotatedFs, cgLowCardCls,
    cgMiniHandHtml, cgModernCardHtml, cgQueueFlight, cgRotateOppsClockwise, cgSeatBubbleHtml, cgSortCards, cgStop, cgSyncRemoteDragDom,
    cgTinyCardHtml, cgTriggerActionFlare, cgTriggerPileFlare, chEloTitle, chifAcctAddCoins, chifAcctPersist, chifActivePlayersMap, chifAmSpectator,
    chifApplyGameModeClasses, chifAvatarDataUrl, chifAwardMatchCoins, chifCoinSvg, chifCountLabel, chifFailoverCancel, chifFailoverRun, chifGetEcon,
    chifGetPackCost, chifGmFabHtml, chifGmRenderMenuModal, chifIsFamilySafe, chifIsPermErr, chifIsTvDevice, chifLaunchGameKey, chifMergeLocalClaims,
    chifNormId, chifNovaHubHeroHtml, chifPreferTranslated, chifPushPresenceNow, chifQrLobbyCardHtml, chifRewardFromB20, chifRewardFromCardTable, chifRewardFromIndexedScores,
    chifRewardFromMafia, chifRewardFromScoreMap, chifRewardFromScores, chifSaveLocalAcct, chifSaveLocalClaims, chifSetGameOrient, chifShowFamilyBlockedToast, chifSmartDirectJoin,
    chifStatsTrackRoom, chifTr, chifUidJitterMs, clearSession, doStopAll, ek2TriggerFx, ekShuf, ekStopAll,
    ekUid, fsButtonsHtml, fsEnter, fsExit, getProfile, indStopAll, jhStopAll, profileFieldHtml,
    qgAwardLocalQuickGame, queueDraw, renderToApp, rkAutoRecordNamedWinner, rkOpenModal, rkRowsFor, saveSession, stopPresence,
    trackPresence, trFinishPillHtml, trSeatOppositeOrder, trTeamNumOf, trTeamPillHtml, tvCtrlOrientBtnHtml, tvGroupSeats, tvLiveToggleBtnHtml,
    tvLobbyControlsHtml, tvPartyApplyClasses, tvPartyClearClasses, tvPartyCtrlBarHtml, tvPartyLobbyCardHtml, tvPartyLobbyRowHtml, tvPartySlotCardHtml, tvPartyTopbarHtml,
    tvRender4SidePodsHtml, tvResolveSides, tvSpotlightCls, tvTriggerSplash, uiOpenHub, unoDirectionArrowsHtml, unoNextActiveIdx
  } = H;

let bSyncErr=false,cbSyncErr=false;
// BINGO GAME: isolated state/listeners so it cannot interfere with ID Game.
const B_NAMES=["Sohrab","Amelia","Ethan","Hannah","Soham","Harry","Mya","Alex","Owain","General"];
const B_OLD_SEED_SET=new Set([
  "Sohrab says ‘trust me’","Sohrab tells a story from school","Sohrab says ‘one more’",
  "Amelia says ‘I’m being serious’","Amelia laughs before finishing a story","Amelia takes a group photo",
  "Ethan mentions vaping","Ethan says ‘that’s crazy’","Ethan checks his phone mid-story",
  "Hannah fixes someone’s outfit","Hannah starts laughing at her own joke",
  "Soham explains a rule","Soham says ‘technically…’","Soham asks what the plan is",
  "Harry tells everyone to hurry up","Harry forgets what he was saying",
  "Mya takes a photo","Mya starts a new topic",
  "Alex says ‘no way’","Alex tells a dramatic story","Alex asks for a song",
  "Owain makes a very specific point",
  "Someone says ‘let’s go’","Someone asks what time you’re leaving","Someone loses their phone","Someone says ‘I’m hungry’","Someone tells the same story twice","Someone takes a group selfie","Someone says ‘one more round’","Someone asks for the aux","Someone spills a drink","Someone says ‘where are my keys?’","Someone laughs at the wrong moment","Someone mentions the weather","Someone says ‘I’ll be ready in five’","Someone forgets a name","Someone starts singing","Someone says ‘that’s actually so true’","Someone checks the time","Someone asks what the rules are","Someone says ‘I know a place’","Someone gives an unsolicited life tip","Someone claps when a song starts","Someone asks who is driving home"
]);
const B_SEED={
  Amelia:[
    "Amelia tells a traumatic story",
    "Amelia brings up Girona",
    "Amelia says ‘G’",
    "Amelia says ‘pattern up’",
    "Amelia drops random lore",
    "Amelia laughs mid-story"
  ],
  Sohrab:[
    "Sohrab asks for Hannah’s vape",
    "Sohrab says ‘pattern up’",
    "Sohrab brings up Arsenal",
    "Sohrab shows a CHIFCHAF update",
    "Sohrab mentions gym or protein",
    "Sohrab talks cars or driving"
  ],
  Ethan:[
    "Ethan hits his vape",
    "Ethan makes a Jewish joke",
    "Ethan drops an unhinged insult",
    "Ethan starts showing reels",
    "Ethan tries to mog",
    "Ethan makes an Indian joke",
    "Ethan says something gay",
    "Ethan brags about his sleep schedule",
    "Ethan’s fumble gets brought up",
    "Ethan swears he’s not rattled"
  ],
  Hannah:[
    "Hannah says ‘clock it!’",
    "Hannah: ‘no, hang on a minute!’",
    "Hannah gets reminded about ‘the Jew’",
    "Hannah says ‘good job’",
    "Hannah flirts with Owain",
    "Hannah says ‘fuck off’",
    "Hannah gatekeeps the vape",
    "Hannah gives someone side-eye"
  ],
  Soham:[
    "Soham says ‘good job’",
    "Soham asks for Hannah’s vape",
    "Soham pulls a ‘technically…’",
    "Soham quietly instigates chaos",
    "Soham asks ‘what’s the move?’"
  ],
  Harry:[
    "Harry vanishes on a side quest",
    "Harry says ‘hear me out’",
    "Harry zones out mid-convo",
    "Harry drops a wild hot take",
    "Harry shows up late"
  ],
  Mya:[
    "Mya takes a candid pic",
    "Mya says ‘wait, what?’",
    "Mya starts spilling tea",
    "Mya rates someone’s fit",
    "Mya changes the topic instantly"
  ],
  Alex:[
    "Alex walks out over a joke",
    "Alex stares in pure disbelief",
    "Alex grabs the aux",
    "Alex says ‘nah that’s peak’",
    "Alex pretends he didn’t hear that"
  ],
  Owain:[
    "Owain flirts with Hannah",
    "Owain denies flirting",
    "Owain says ‘fair enough’",
    "Owain drops a random fact",
    "Owain starts a side convo"
  ],
  General:[
    "Vape goes missing",
    "Phone drops under 5%",
    "Someone begs for a charger",
    "Reels played on max volume",
    "Someone sends a Monzo link",
    "‘I’m 5 mins away’ (lying)",
    "Someone spills a drink",
    "Spoons gets suggested",
    "Uber price complaint",
    "Dead silence after a joke",
    "Someone vanishes on a side quest",
    "Aux cord battle starts",
    "Same story told again",
    "Group chat read out loud",
    "Everyone on phones at once",
    "‘I’m starving’",
    "Out-of-pocket lore drop",
    "‘One more round’",
    "Someone threatens to go home",
    "‘Don’t tell anyone, but…’",
    "Pointless 10-min debate starts",
    "Someone steals a seat",
    "Someone forgets their own point",
    "Someone gets cooked by the table",
    "Unnecessary shouting match",
    "Someone checks the time twice",
    "‘Let’s play CHIFCHAF’"
  ]
};
const B_PACK_KEY="chif_bingo_pack_v2";
const B_SOUNDS=["smash-tv-bingo.mp3","bingo-fragment.mp3","sfx-bingo.mp3","bingo_sdTuErT.mp3","bingo-bango-bongo-bish-bash-bosh.mp3","luigi-bingo-ho-ho-ho-ho.mp3"];
const B_CARD_COLORS=[{name:"Pink",hue:333},{name:"Gold",hue:44},{name:"Mint",hue:154},{name:"Sky",hue:207},{name:"Violet",hue:278},{name:"Coral",hue:12},{name:"Teal",hue:181},{name:"Lime",hue:88},{name:"Blue",hue:229},{name:"Rose",hue:315},{name:"Orange",hue:28},{name:"Green",hue:126},{name:"Lilac",hue:263},{name:"Aqua",hue:190},{name:"Peach",hue:20},{name:"Indigo",hue:247},{name:"Magenta",hue:296},{name:"Cyan",hue:198},{name:"Amber",hue:37},{name:"Chartreuse",hue:101}];
let bScreen="",bErr="",bLib={},bEnabled={},bSize=5,bSound=true,bRoom="",bHost=false,bPlayers={},bMeta={},bState={},bCard={},bMarks={},bUn=[],bBusy=false,bLastSoundFile="",bLastSoundClaim=0,bLastOutcomeSound=0,bReviewWords=[],bReviewMarks={},bReviewTheme={name:"Violet",hue:278},bJustMarked={idx:-1,ts:0};
const bPath=(p)=>ref(db,"rooms/"+bRoom+"/"+p),bEsc=s=>esc(s);
function bStop(){bUn.forEach(f=>f&&f());if(bUn.card)bUn.card();if(bUn.marks)bUn.marks();bUn=[]}
function bMain(){fsExit(true);clearSession();stopPresence();bStop();bRoom="";bHost=false;bPlayers={};bMeta={};bState={};bCard={};bMarks={};bScreen="";bErr="";CHIF.nav.goHome()}
function bSeed(){return JSON.parse(JSON.stringify(B_SEED))}
function bGetLines(marks,n){
  const m=marks||{},lines=[],winSet=new Set();
  let nearCount=0;
  const check=idxs=>{
    let cnt=0;
    for(const k of idxs)if(m[k])cnt++;
    if(cnt===n){lines.push(idxs);idxs.forEach(k=>winSet.add(k))}
    else if(cnt===n-1&&n>=3)nearCount++;
  };
  for(let r=0;r<n;r++)check(Array.from({length:n},(_,c)=>r*n+c));
  for(let c=0;c<n;c++)check(Array.from({length:n},(_,r)=>r*n+c));
  check(Array.from({length:n},(_,i)=>i*n+i));
  check(Array.from({length:n},(_,i)=>i*n+(n-1-i)));
  return {lines,winSet,nearCount};
}
function bCellPartsHtml(phrase){
  const raw=String(phrase||"").trim();
  const known=new Set([...B_NAMES.filter(x=>x!=="General"),...bPeopleList()].map(x=>x.toLowerCase()));
  const m=raw.match(/^([A-Za-z][A-Za-z0-9_-]*)(?:’s|'s|:)?\s+(.+)$/);
  if(m&&known.has(m[1].toLowerCase())){
    const who=m[1];
    let rest=m[2].trim();
    rest=rest.replace(/^([‘'"]?)([a-z])/,(_,q,ch)=>q+ch.toUpperCase());
    return '<span class="b-cell-who">'+bEsc(who)+'</span><span class="b-cell-txt">'+bEsc(rest)+'</span>';
  }
  return '<span class="b-cell-txt">'+bEsc(raw)+'</span>';
}
async function bLoadLib(){
  let s=await get(ref(db,"bingoLibrary/"+H.uid));
  let migrated=false;
  try{migrated=localStorage.getItem(B_PACK_KEY)==="1"}catch(_){}
  if(!s.exists()){
    bLib=bSeed();
    await set(ref(db,"bingoLibrary/"+H.uid),bLib);
    try{localStorage.setItem(B_PACK_KEY,"1")}catch(_){}
  }else{
    bLib=s.val()||{};
    for(const n of B_NAMES)if(!Array.isArray(bLib[n]))bLib[n]=[];
    if(!Array.isArray(bLib.General))bLib.General=[];
    if(!migrated){
      const seed=bSeed();
      for(const n of Object.keys(seed)){
        const cur=Array.isArray(bLib[n])?bLib[n]:[];
        const custom=cur.filter(w=>!B_OLD_SEED_SET.has(w)&&!seed[n].includes(w));
        bLib[n]=[...seed[n],...custom];
      }
      await set(ref(db,"bingoLibrary/"+H.uid),bLib);
      try{localStorage.setItem(B_PACK_KEY,"1")}catch(_){}
    }
  }
  bEnabled={};
  Object.keys(bLib).forEach(n=>bEnabled[n]=n==="General"||B_NAMES.slice(0,9).includes(n));
}
function bWordsFor(excludeCat){return [...new Set(Object.entries(bLib).filter(([n])=>bEnabled[n]&&(!excludeCat||n!==excludeCat)).flatMap(([,a])=>Array.isArray(a)?a:[]).map(x=>String(x).trim()).filter(Boolean))]}
function bWords(){return bWordsFor("")}
function bPeopleList(){const src=Array.isArray(bMeta.people)?bMeta.people:(Array.isArray(bMeta.enabled)?bMeta.enabled:[]);return src.filter(n=>n&&n!=="General")}
function bWhoOwners(){
  const valid=new Set(bPeopleList()),owners={},byUid={};
  const entries=Object.entries(bPlayers||{}).filter(([,p])=>p&&p.who).sort(([ua,a],[ub,b])=>{
    const ta=Number(a.whoAt)||Number(a.joined)||0,tb=Number(b.whoAt)||Number(b.joined)||0;
    return ta-tb||(Number(a.joined)||0)-(Number(b.joined)||0)||ua.localeCompare(ub);
  });
  for(const [id,p] of entries){
    if(p.who==="__other__"){byUid[id]="__other__"}
    else if(valid.has(p.who)&&!owners[p.who]){owners[p.who]=id;byUid[id]=p.who}
  }
  return {owners,byUid};
}
function bResolveWhoConflicts(){
  if(!bRoom||!H.uid||bScreen!=="lobby")return;
  const mine=bPlayers[H.uid]?.who;
  if(!mine||mine==="__other__")return;
  const {owners,byUid}=bWhoOwners();
  if(byUid[H.uid]===mine)return;
  const winnerUid=owners[mine];
  if(winnerUid&&winnerUid!==H.uid){
    bErr=mine+" was just taken by "+(bPlayers[winnerUid]?.name||"another player")+". Choose another option.";
  }else if(!bPeopleList().includes(mine)){
    bErr=mine+" is no longer in this room’s category list. Please choose who you are again.";
  }
  update(ref(db,"rooms/"+bRoom+"/players/"+H.uid),{who:null,whoAt:null}).catch(()=>{});
  if(H.presenceProfile)H.presenceProfile={...presenceProfile,who:null,whoAt:null};
}
async function bPickWho(val){
  if(!bRoom||!H.uid)return;
  bErr="";
  const clean=String(val||"");
  const sel=document.getElementById("b-who-select");
  if(clean&&clean!=="__other__"){
    const {owners}=bWhoOwners();
    if(owners[clean]&&owners[clean]!==H.uid){
      bErr=clean+" is already taken by "+(bPlayers[owners[clean]]?.name||"another player")+".";
      if(sel)sel.value=bWhoOwners().byUid[H.uid]||"";
      bRender();
      return;
    }
  }
  const patch=clean?{who:clean,whoAt:serverTimestamp()}:{who:null,whoAt:null};
  await update(ref(db,"rooms/"+bRoom+"/players/"+H.uid),patch);
  if(H.presenceProfile)H.presenceProfile={...presenceProfile,who:clean||null,whoAt:clean?Date.now():null};
  saveSession("bingo",bRoom,bHost,H.presenceProfile||bPlayers[H.uid]);
  if(sel)sel.blur();
}
function bHomeCard(){if(!app.querySelector("h1")||app.querySelector("[data-bhome]"))return;let b=document.createElement("button");b.className="card game-tile bingo-tile";b.dataset.bhome="1";b.innerHTML='<span class="tile-icon">🎯</span><span class="tile-copy"><b>Bingo</b><small>Spot the moments, mark your card, and call bingo before everyone else.</small></span><span class="tile-tag">SPOT · MARK · SHOUT</span><span class="tile-arrow">↗</span>';let old=app.querySelector(".bingo-placeholder"),grid=app.querySelector(".game-grid");old?old.replaceWith(b):grid?grid.appendChild(b):app.appendChild(b)}
/* Phase 5: Classic Grid bHomeCard observer removed */
function bMount(content){
  if(bScreen!=="cards"&&H.fsActive)fsExit(true);
  const fsHtml=bScreen==="cards"?fsButtonsHtml("portrait"):"";
  renderToApp("b:"+bScreen,'<div class="row b-page-head"><button class="ib" data-b="back">‹</button><h2>🎯 Bingo</h2><span style="flex:1"></span>'+fsHtml+'<button class="chip" data-b="main">⌂ Main menu</button></div><main class="b-flow">'+content+'</main>'+(bErr?'<div class="idg-error">'+bEsc(bErr)+'</div>':'')+'<p class="idg-small" style="text-align:center">Bingo · '+BUILD+'</p>');
}
function bBoardHtml(items,marks,n,hue,isReview){
  const shades=[83,86,81,85,82],his=[92,94,90,93,91];
  const {winSet}=bGetLines(marks,n);
  const now=Date.now();
  const lettersHtml=n===5?'<div class="b-letters" aria-hidden="true"><span>B</span><span>I</span><span>N</span><span>G</span><span>O</span></div>':'';
  const gridCls="b-grid "+(isReview?"b-review":"b-player-grid")+" b-size-"+n;
  const cellsHtml=items.map((w,i)=>{
    const isMarked=Boolean((marks||{})[i]);
    const isWin=isMarked&&winSet.has(i);
    const isFresh=!isReview&&isMarked&&bJustMarked.idx===i&&(now-bJustMarked.ts)<420;
    const cls="b-cell"+(isMarked?" marked":"")+(isWin?" win-line":"")+(isFresh?" just-stamped":"");
    const st="--cell-shade:"+shades[i%5]+"%;--cell-hi:"+his[i%5]+"%";
    const inner=bCellPartsHtml(w);
    return isReview
      ? '<div class="'+cls+'" style="'+st+'">'+inner+'</div>'
      : '<button type="button" class="'+cls+'" style="'+st+'" data-b="mark" data-i="'+i+'" aria-pressed="'+isMarked+'">'+inner+'</button>';
  }).join('');
  return '<div class="b-board-shell" style="--player-hue:'+Number(hue||278)+'">'+lettersHtml+'<div class="'+gridCls+'" style="--n:'+n+';--player-hue:'+Number(hue||278)+'">'+cellsHtml+'</div></div>';
}
function bRender(){if(!bScreen)return;if(bScreen==="gate"){bMount('<div class="idg-intro"><b>Host setup</b><p>Enter the host password to manage Bingo categories and phrases. Your library is also protected by your Firebase sign-in.</p></div><div class="sec">'+(CHIF.auth?.isAdmin?.()?'<p class="idg-small" style="margin:0 0 8px;color:#86efac">✓ Signed in as Admin — tap below to open Bingo setup.</p>':'<label for="b-email">Admin email</label><input id="b-email" type="email" autocomplete="username" placeholder="your-admin@email.com"><label for="b-pass" style="margin-top:6px;display:block">Admin password</label><input id="b-pass" type="password" autocomplete="current-password" placeholder="Password">')+'<button class="btn" data-b="unlock">Unlock Bingo setup</button><button class="btn ghost" data-b="joinform">Join a room</button></div>');return}
if(bScreen==="library"){let names=Object.keys(bLib);bMount('<div class="idg-intro"><b>'+(bRoom&&bHost?'Adjust room settings':'Build your Bingo game')+'</b><p>Tick who’s here, add or trim phrases, then pick your grid size. Every player picks themselves in the lobby so they never get squares about themselves.</p></div><div class="sec"><h3>People &amp; categories</h3>'+names.map(n=>'<div class="b-person-row"><label class="b-person"><input type="checkbox" data-bcat="'+bEsc(n)+'" '+(bEnabled[n]?'checked':'')+'><span>'+bEsc(n)+'</span><small>'+(bLib[n]||[]).length+' phrases</small></label>'+(B_NAMES.includes(n)?'':'<button class="chip b-remove-category" data-b="delcat" data-cat="'+bEsc(n)+'" aria-label="Remove '+bEsc(n)+' category">Remove</button>')+'</div>').join('')+'<div class="b-add-row"><input id="b-person-new" maxlength="24" placeholder="Add a person or category"><button class="chip" data-b="addperson">Add</button></div></div><div class="sec"><h3>Bingo phrases</h3><label>Category<select id="b-word-cat">'+names.map(n=>'<option>'+bEsc(n)+'</option>').join('')+'</select></label><div class="b-add-row"><input id="b-word-new" maxlength="80" placeholder="e.g. Ethan hits his vape"><button class="chip" data-b="addword">Add phrase</button></div><div class="b-pack-bar"><small>Want a clean refresh? Reload the latest curated group phrases.</small><button class="chip" data-b="resetpack">✨ Reset to latest pack</button></div>'+names.map(n=>'<details class="b-category" '+(n==="General"?'':'')+'><summary>'+bEsc(n)+' · '+(bLib[n]||[]).length+' phrases</summary>'+((bLib[n]||[]).map((w,i)=>'<div class="b-word"><span>'+bEsc(w)+'</span><button class="chip" data-b="delword" data-cat="'+bEsc(n)+'" data-i="'+i+'">Remove</button></div>').join('')||'<p class="idg-small">No phrases yet.</p>')+'</details>').join('')+'</div><div class="sec"><h3>Card size</h3><div class="chips">'+[3,4,5,6,7].map(n=>'<button class="chip '+(bSize===n?'on':'')+'" data-b="size" data-v="'+n+'">'+n+' × '+n+'</button>').join('')+'</div><p class="idg-small">'+bWords().length+' unique enabled phrases · need '+(bSize*bSize)+' to start.</p><label class="b-person"><input type="checkbox" id="b-sound" '+(bSound?'checked':'')+'><span>Bingo sound</span></label></div>'+(bRoom&&bHost?'':profileFieldHtml())+'<button class="btn" data-b="'+(bRoom&&bHost?'save-settings':'create')+'" '+(bWords().length<bSize*bSize?'disabled':'')+'>'+(bRoom&&bHost?'Save room settings':'Create Bingo room')+'</button>');return}
if(bScreen==="join"){bMount('<div class="idg-entry-hero"><span>JOIN YOUR GROUP</span><b>One quick check-in</b><p>'+(H.savedProfile?'Enter the room code to join with your saved player card.':'Add your player card and the room code to join.')+'</p></div>'+profileFieldHtml()+'<div class="sec idg-code-entry"><label class="idg-field">Room code<input id="b-code" maxlength="7" placeholder="7-character code" autocapitalize="characters"></label><button class="btn" data-b="join">Join room</button></div>');return}
if(bScreen==="lobby"){
  let ids0=Object.keys(bPlayers),people=bPeopleList(),{owners,byUid}=bWhoOwners(),myWho=byUid[H.uid]||"";
  let missing=ids0.filter(id=>!byUid[id]);
  let opts='<option value=""'+(myWho===""?' selected':'')+'>— Choose who you are —</option>'
    +people.map(n=>{const takenBy=owners[n]&&owners[n]!==H.uid?bPlayers[owners[n]]?.name||"taken":"";return '<option value="'+bEsc(n)+'"'+(myWho===n?' selected':'')+(takenBy?' disabled':'')+'>'+bEsc(n)+(takenBy?' (taken by '+bEsc(takenBy)+')':'')+'</option>'}).join('')
    +'<option value="__other__"'+(myWho==="__other__"?' selected':'')+'>Not on the list (Guest)</option>';
  let whoCard='<div class="sec b-who-card '+(myWho?'picked':'')+'"><h3><span>Who are you?</span><span>'+(myWho?'✓ Selected':'Required')+'</span></h3><label for="b-who-select">Select your name<select id="b-who-select">'+opts+'</select></label><p class="b-who-status">'+(myWho==="__other__"?'✓ Playing as Guest — all enabled phrases can appear on your card.':myWho?'✓ Playing as '+bEsc(myWho)+' — '+bEsc(myWho)+'’s phrases will not appear on your card.':'Pick yourself from the list so you won’t get squares about yourself. Only one player can claim each name.')+'</p></div>';
  let waitingText=missing.length?'<p class="idg-small">Waiting for '+missing.map(id=>bEsc(bPlayers[id]?.name||'Player')).join(', ')+' to select who they are.</p>':'<p class="idg-small" style="color:#96f5d0">✓ Everyone has selected who they are.</p>';
  bMount('<div class="idg-intro"><b>ROOM CODE</b><div class="idg-code">'+bRoom+'</div><p style="text-align:center">Share this code with your group.</p><button class="chip" data-b="soundtest">🔊 Preview sound</button></div>'+whoCard+'<div class="sec"><h3>Players · '+ids0.length+'</h3>'+ids0.map(id=>{const w=byUid[id],label=w==="__other__"?"✓ Guest":w?"✓ "+w:"Choosing…";return '<div class="idg-player"><img class="idg-avatar" src="'+bEsc(bPlayers[id]?.photo)+'"><b>'+bEsc(bPlayers[id]?.name||'Player')+'</b>'+(id===H.uid?' · You':'')+(id===bMeta.hostUid?' · Host':'')+'<span class="b-who-badge '+(w?'ok':'wait')+'">'+bEsc(label)+'</span></div>'}).join('')+'</div>'+(bHost?'<div class="sec"><h3>Card size</h3><div class="chips">'+[3,4,5,6,7].map(n=>'<button class="chip '+(+bMeta.size===n?'on':'')+'" data-b="roomsize" data-v="'+n+'">'+n+' × '+n+'</button>').join('')+'</div><p class="idg-small">Enabled phrases: '+(bMeta.wordCount||0)+'</p><label class="b-person"><input type="checkbox" id="b-room-sound" '+(bMeta.sound?'checked':'')+'><span>Bingo sound</span></label><button class="btn ghost" data-b="edit-settings">Edit categories & phrases</button>'+waitingText+'<button class="btn" data-b="start" '+((ids0.length<2||missing.length>0)?'disabled':'')+'>Start Bingo</button></div>':'<p class="idg-intro">'+(myWho?'Waiting for host to start…':'Select who you are above to get ready.')+'</p>')+'<button class="btn ghost" data-b="leave">Leave room</button>');
  return;
}
if(bScreen==="cards"){
  let n=+bMeta.size||5,items=Array.isArray(bCard.words)?bCard.words:[],marks=bMarks||{},hue=Number(bCard.hue)||278,color=bCard.color||"Violet";
  if(!items.length&&(typeof chifAmSpectator==="function"&&chifAmSpectator())){
    const ids=Object.keys(bPlayers);
    bMount('<div class="idg-intro" style="text-align:center"><b>👁️ Spectating Party Bingo Live</b><p>'+ids.length+' active players are marking their '+n+'×'+n+' boards right now. The moment someone calls Bingo, their full card &amp; winning line will appear here live!</p></div>'
      +'<div class="sec"><h3><span>Active Players</span><span>'+ids.length+'</span></h3>'
      +ids.map(id=>'<div class="idg-player"><img class="idg-avatar" src="'+bEsc(bPlayers[id]?.photo)+'" alt=""><b>'+bEsc(bPlayers[id]?.name||'Player')+'</b></div>').join('')+'</div>');
    return;
  }
  const total=n*n,markedCnt=Object.keys(marks).filter(k=>marks[k]).length,pct=Math.round((markedCnt/Math.max(1,total))*100);
  const {lines,nearCount}=bGetLines(marks,n),hasLine=lines.length>0;
  const statusCls=hasLine?"ready":nearCount?"near":"";
  const statusTxt=hasLine?("🎉 "+lines.length+(lines.length===1?" LINE COMPLETE — CALL BINGO!":" LINES COMPLETE — CALL BINGO!")):nearCount?("🔥 1 away from Bingo! ("+nearCount+(nearCount===1?" line)":" lines)")):"Tap squares as moments happen";
  const hudHtml='<div class="b-hud" style="--player-hue:'+hue+'"><div class="b-hud-left"><div class="b-hud-top"><span class="b-color-dot"></span><span class="b-hud-title">'+bEsc(color)+' card</span><span class="b-hud-count">'+markedCnt+' / '+total+'</span></div><div class="b-hud-bar"><i style="width:'+pct+'%"></i></div><span class="b-hud-status '+statusCls+'">'+bEsc(statusTxt)+'</span></div><button type="button" class="b-call-btn'+(hasLine?' ready':'')+'" data-b="call">🔔 BINGO!</button></div>';
  const boardHtml=bBoardHtml(items,marks,n,hue,false);
  const ids=Object.keys(bPlayers);
  const seatedHtml='<div class="b-seated-strip"><span class="b-seated-lbl">Table · '+ids.length+'</span>'+ids.map(id=>'<span class="b-seated-pill'+(id===H.uid?' me':'')+'"><img src="'+bEsc(bPlayers[id]?.photo)+'" alt="">'+bEsc(bPlayers[id]?.name||'Player')+'</span>').join('')+'</div>';
  if(H.fsActive&&H.fsOrient==="landscape"){
    bMount('<div class="b-fs-card-wrap">'+boardHtml+'<div class="b-fs-side">'+hudHtml+seatedHtml+'</div></div>');
  }else{
    bMount('<div class="b-fs-card-wrap">'+hudHtml+boardHtml+seatedHtml+'</div>');
  }
  return;
}
if(bScreen==="claim"){
  let claimant=bState.claimUid,who=bPlayers[claimant]||{},card=Array.isArray(bReviewWords)?bReviewWords:[],theme=bReviewTheme||{name:"Violet",hue:278};
  const {lines}=bGetLines(bReviewMarks,bSize);
  const verifyHtml=card.length
    ? (lines.length?'<div class="b-verify-pill ok">✓ '+lines.length+(lines.length===1?' FULL LINE DETECTED!':' FULL LINES DETECTED!')+'</div>':'<div class="b-verify-pill warn">⚠ No full row, column, or diagonal marked</div>')
    : '';
  bMount('<div class="b-claim"><div class="b-claim-icon">📣</div><span class="b-overline">BINGO CLAIM</span><h2>'+bEsc(who.name||'A player')+' called Bingo!</h2><p>'+(bHost?'Verify the marked squares with the table, then confirm or reject.':'Check the caller’s card while the host verifies it.')+'</p></div><div class="b-review-label" style="--player-hue:'+Number(theme.hue)+'"><img src="'+bEsc(who.photo)+'" alt=""><div><small>CALLER’S '+bEsc(theme.name).toUpperCase()+' CARD</small><b>'+bEsc(who.name||'Player')+'’s Bingo card</b></div></div>'+verifyHtml+(card.length?bBoardHtml(card,bReviewMarks,bSize,theme.hue,true):'<div class="b-card-loading">Loading the caller’s card…</div>')+(bHost?'<div class="b-review-actions"><button class="btn" data-b="accept">✓ Confirm Bingo win</button><button class="btn ghost" data-b="reject">Not quite — keep playing</button></div>':'<p class="idg-small b-wait-review">Only the host can confirm the call.</p>'));
  return;
}
if(bScreen==="finished"){
  const wName=bPlayers[bState.winnerUid]?.name||'Winner';
  const wCard=Array.isArray(bReviewWords)?bReviewWords:[];
  const wLines=wCard.length?bCompletedLines(bReviewMarks,bSize):[];
  const wCardHtml=wCard.length
    ? '<div class="b-win-card-box"><div class="b-win-card-head"><b>✨ '+bEsc(wName)+'’s Winning Card</b><span class="b-verify-pill ok" style="margin:0;padding:3px 9px;font-size:11px">'+(wLines.length?(wLines.length+' Winning Line'+(wLines.length===1?'':'s')):'Confirmed Bingo')+'</span></div>'+bBoardHtml(wCard,bReviewMarks,bSize,Number(bReviewTheme?.hue)||278,true)+'</div>'
    : '';
  bMount('<div class="b-winner"><div>🏆</div><p>BINGO WINNER</p><h1>'+bEsc(wName)+'</h1><img src="'+bEsc(bPlayers[bState.winnerUid]?.photo)+'" alt=""><p class="b-winner-caption">First to Bingo. Nicely spotted.</p></div>'+wCardHtml+(bHost?'<button class="btn" data-b="again">Play another round</button><button class="btn ghost" data-b="returnlobby">Return everyone to lobby</button>':'<p class="idg-small">Waiting for the host to return everyone to the lobby.</p>')+'<button class="btn ghost" data-b="main">Leave room & return to menu</button>');
  return;
}
if(bScreen==="penalty"){bMount('<div class="b-claim b-false-call"><div class="b-claim-icon">↩️</div><span class="b-overline">NOT THIS TIME</span><h2>'+bEsc(bState.lastClaimName||'The caller')+' called early.</h2><p>That Bingo did not check out. Everyone is heading back to their cards.</p></div>');return}}
async function bSync(c,isHost){bStop();bSyncErr=false;bRoom=c;bHost=isHost;bScreen="lobby";bErr="";bLastSoundClaim=0;bLastOutcomeSound=0;bReviewWords=[];bReviewMarks={};bReviewTheme={name:"Violet",hue:278};bUn.push(onValue(ref(db,"rooms/"+c+"/meta"),s=>{if(!s.exists()||s.val()?.gameType!=="bingo"){bMain();return}bMeta=s.val()||{};bSize=+bMeta.size||5;bResolveWhoConflicts();queueDraw("b",bRender)},e=>{bErr="Room settings sync failed: "+e.message;queueDraw("b",bRender)}));bUn.push(onValue(ref(db,"rooms/"+c+"/players"),s=>{bPlayers=chifActivePlayersMap(s.val());bResolveWhoConflicts();queueDraw("b",bRender)},e=>{bErr="Player sync failed: "+e.message;queueDraw("b",bRender)}));bUn.push(onValue(ref(db,"rooms/"+c+"/bingoState"),s=>{if(!s.exists()){bScreen="lobby";queueDraw("b",bRender);return}let incoming=s.val()||{};if(incoming.phase==="claim"&&incoming.claimAt&&incoming.claimAt!==bLastSoundClaim){bLastSoundClaim=incoming.claimAt;bPlaySound(incoming.soundId)}if((incoming.phase==="finished"||incoming.phase==="penalty")&&incoming.outcomeSoundAt&&incoming.outcomeSoundAt!==bLastOutcomeSound){bLastOutcomeSound=incoming.outcomeSoundAt;bPlaySound(incoming.outcomeSoundId)}bState=incoming;if(bState.phase==="closed"){remove(ref(db,"rooms/"+c+"/players/"+H.uid)).catch(()=>{}).finally(()=>{if(bRoom===c)bMain()});return}if(bState.phase==="waiting")bScreen="lobby";else if(bState.phase==="playing"){bScreen="cards";bUn.card||=onValue(ref(db,"rooms/"+c+"/bingoCards/"+H.uid),x=>{bCard=x.val()||{};queueDraw("b",bRender)},e=>{bErr="Card could not load: "+e.message;queueDraw("b",bRender)});bUn.marks||=onValue(ref(db,"rooms/"+c+"/bingoMarks/"+H.uid),x=>{bMarks=x.val()||{};queueDraw("b",bRender)},e=>{bErr="Card marks could not sync: "+e.message;queueDraw("b",bRender)})}else if(bState.phase==="claim"){bScreen="claim";let checkUid=bState.claimUid;get(ref(db,"rooms/"+c+"/bingoCards/"+checkUid)).then(x=>{let d=x.val()||{};bReviewWords=d.words||[];bReviewTheme={name:d.color||"Violet",hue:Number(d.hue)||278};return get(ref(db,"rooms/"+c+"/bingoMarks/"+checkUid))}).then(x=>{bReviewMarks=x.val()||{};queueDraw("b",bRender)}).catch(e=>{bErr="Could not read the caller card. Publish the latest Firebase rules, then retry. "+e.message;queueDraw("b",bRender)})}else if(bState.phase==="penalty")bScreen="penalty";else if(bState.phase==="finished"){bScreen="finished";if(bState.winnerUid&&!bReviewWords.length){let wUid=bState.winnerUid;get(ref(db,"rooms/"+c+"/bingoCards/"+wUid)).then(x=>{let d=x.val()||{};bReviewWords=d.words||[];bReviewTheme={name:d.color||"Violet",hue:Number(d.hue)||278};return get(ref(db,"rooms/"+c+"/bingoMarks/"+wUid))}).then(x=>{bReviewMarks=x.val()||{};queueDraw("b",bRender)}).catch(()=>{});}if(typeof chifAwardMatchCoins==="function"&&bState.winnerUid)chifAwardMatchCoins("pb_"+c+"_"+(bState.finishedAt||bState.round||1),[bState.winnerUid],Math.max(2,Object.keys(bPlayers||{}).length),"Party Bingo");}queueDraw("b",bRender)},e=>{bSyncErr=true;bErr="Game update sync failed: "+e.message;queueDraw("b",bRender)}))}
async function bCreate(){if(!H.uid)throw Error("Firebase is still signing in.");let p=await getProfile(),words=bWords(),size=bSize;if(words.length<size*size)throw Error("Enable or add at least "+(size*size)+" different phrases.");let c=CHIF.utils.roomCode();while((await get(ref(db,"rooms/"+c+"/meta"))).exists())c=CHIF.utils.roomCode();bRoom=c;bHost=true;let enabled=Object.keys(bEnabled).filter(n=>bEnabled[n]);bMeta={hostUid:H.uid,gameType:"bingo",size,sound:bSound,wordCount:words.length,enabled,people:enabled.filter(n=>n!=="General")};await set(ref(db,"rooms/"+c+"/meta"),bMeta);await set(ref(db,"rooms/"+c+"/players/"+H.uid),p);trackPresence("rooms/"+c+"/players/"+H.uid,p);await set(ref(db,"rooms/"+c+"/state"),{hostUid:H.uid,phase:"lobby",round:0});await set(ref(db,"rooms/"+c+"/bingoState"),{hostUid:H.uid,phase:"waiting",size});saveSession("bingo",c,true,p);await bSync(c,true)}
async function bJoin(){const c=(document.getElementById("b-code")?.value||"").toUpperCase().replace(/[^A-Z0-9]/g,"");return await chifSmartDirectJoin(c,"bingo");let p=await getProfile();if(c.length!==7)throw Error("Enter the 7-character room code.");let m=await get(ref(db,"rooms/"+c+"/meta"));if(!m.exists()||m.val()?.gameType!=="bingo")throw Error("That Bingo room was not found.");await set(ref(db,"rooms/"+c+"/players/"+H.uid),p);trackPresence("rooms/"+c+"/players/"+H.uid,p);let st=await get(ref(db,"rooms/"+c+"/bingoState"));if(st.val()?.phase!=="waiting"){stopPresence();await remove(ref(db,"rooms/"+c+"/players/"+H.uid));throw Error("This Bingo game has already started.")}saveSession("bingo",c,false,p);await bSync(c,false)}
async function bStart(){
  let ids1=Object.keys(bPlayers);
  if(ids1.length<2)throw Error("At least two players must join.");
  let {byUid}=bWhoOwners();
  let missing=ids1.filter(id=>!byUid[id]);
  if(missing.length)throw Error("Everyone must select who they are before starting. Still waiting on: "+missing.map(id=>bPlayers[id]?.name||"Player").join(", ")+".");
  let n=+bMeta.size||5,need=n*n,pools={};
  for(let id of ids1){
    let who=byUid[id],exclude=(who&&who!=="__other__")?who:"",pool=bWordsFor(exclude);
    if(pool.length<need)throw Error((bPlayers[id]?.name||"A player")+(exclude?" (excluding "+exclude+"’s phrases)":"")+" only has "+pool.length+" phrases available, but a "+n+"×"+n+" card needs "+need+". Add more phrases or choose a smaller card size.");
    pools[id]=pool;
  }
  let palettes=[...B_CARD_COLORS];
  for(let i=palettes.length-1;i>0;i--){let j=Math.random()*(i+1)|0;[palettes[i],palettes[j]]=[palettes[j],palettes[i]]}
  let round=(+bState.round||0)+1;
  for(let k=0;k<ids1.length;k++){
    let pid=ids1[k],deck=[...pools[pid]];
    for(let i=deck.length-1;i>0;i--){let j=Math.random()*(i+1)|0;[deck[i],deck[j]]=[deck[j],deck[i]]}
    deck=deck.slice(0,need);
    let base=palettes[k%palettes.length],extra=Math.floor(k/palettes.length)*9,hue=(base.hue+extra)%360;
    await set(ref(db,"rooms/"+bRoom+"/bingoCards/"+pid),{words:deck,size:n,color:base.name,hue,round});
    await set(ref(db,"rooms/"+bRoom+"/bingoMarks/"+pid),{});
  }
  await update(ref(db,"rooms/"+bRoom+"/bingoState"),{phase:"playing",size:n,round,claimUid:null,reviewWords:null,reviewMarks:null});
}
async function bReturnLobby(){if(!bHost)throw Error("Only the host can return everyone to the lobby.");await update(ref(db,"rooms/"+bRoom+"/bingoState"),{phase:"waiting",round:0,claimUid:null,winnerUid:null,lastClaimName:null,outcomeSoundId:null,outcomeSoundAt:null})}
async function bSaveSettings(){if(!bRoom||!bHost)throw Error("Only the host can change room settings.");let words=bWords(),n=+bSize;if(words.length<n*n)throw Error("Enable or add at least "+(n*n)+" different phrases.");let enabled=Object.keys(bEnabled).filter(k=>bEnabled[k]),patch={size:n,sound:!!bSound,wordCount:words.length,enabled,people:enabled.filter(k=>k!=="General")};await update(ref(db,"rooms/"+bRoom+"/meta"),patch);await update(ref(db,"rooms/"+bRoom+"/bingoState"),{size:n});bMeta={...bMeta,...patch};bScreen="lobby"}
async function bToggle(i){
  const n=+bMeta.size||5,nextVal=!bMarks[i];
  const prevLines=bGetLines(bMarks,n).lines.length;
  const nextMarks={...bMarks,[i]:nextVal};
  const nextLines=bGetLines(nextMarks,n).lines.length;
  const markedCnt=Object.keys(nextMarks).filter(k=>nextMarks[k]).length;
  if(nextVal){
    bJustMarked={idx:i,ts:Date.now()};
    if(window.CHIF_SFX)window.CHIF_SFX.play(nextLines>prevLines?"win":"lockIn",markedCnt);
  }else{
    bJustMarked={idx:-1,ts:0};
    if(window.CHIF_SFX)window.CHIF_SFX.play("soft");
  }
  let r=ref(db,"rooms/"+bRoom+"/bingoMarks/"+H.uid+"/"+i);
  await set(r,nextVal);
}
function bChooseSound(){let choices=B_SOUNDS.filter(x=>x!==bLastSoundFile);let selected=choices[Math.random()*choices.length|0]||B_SOUNDS[0];bLastSoundFile=selected;return selected}
function bPlaySound(name){if(!name)return;bLastSoundFile=name;try{if(window.CHIF_SFX&&window.CHIF_SFX.playFile){window.CHIF_SFX.playFile("./"+encodeURIComponent(name),0.92);return}if(window.CHIF_SFX)window.CHIF_SFX.play("reveal")}catch(e){console.warn("Bingo sound unavailable",e)}}
async function bCall(){if(!bRoom||bState.phase!=="playing")return;let claimAt=Date.now(),soundId=bMeta.sound?bChooseSound():null;if(soundId){bLastSoundClaim=claimAt;bPlaySound(soundId)}await update(ref(db,"rooms/"+bRoom+"/bingoState"),{phase:"claim",claimUid:H.uid,claimAt,soundId})}
async function bAccept(){let t=Date.now(),soundId=bMeta.sound?"victoryscreech.mp3":null;bLastOutcomeSound=t;if(soundId)bPlaySound(soundId);await update(ref(db,"rooms/"+bRoom+"/bingoState"),{phase:"finished",winnerUid:bState.claimUid,outcomeSoundId:soundId,outcomeSoundAt:t})}
async function bReject(){let t=Date.now(),soundId=bMeta.sound?"loser.mp3":null;bLastOutcomeSound=t;if(soundId)bPlaySound(soundId);await update(ref(db,"rooms/"+bRoom+"/bingoState"),{phase:"penalty",lastClaimName:bPlayers[bState.claimUid]?.name||"Player",outcomeSoundId:soundId,outcomeSoundAt:t});setTimeout(async()=>{if(bRoom){let s=await get(ref(db,"rooms/"+bRoom+"/bingoState"));if(s.val()?.phase==="penalty")await update(ref(db,"rooms/"+bRoom+"/bingoState"),{phase:"playing",claimUid:null,lastClaimName:null})}},4000)}
CHIF.input.onClick(["data-b", "data-bhome"],async e=>{let home=e.target.closest("[data-bhome]");if(home){e.preventDefault();e.stopImmediatePropagation();bScreen="gate";bErr="";bRender();return}let x=e.target.closest("[data-b]");if(!x)return;e.preventDefault();e.stopImmediatePropagation();let a=x.dataset.b;bErr="";try{if(a==="main"||a==="leave"){if(bRoom){if(bHost)await update(ref(db,"rooms/"+bRoom+"/bingoState"),{phase:"closed"});stopPresence();await remove(ref(db,"rooms/"+bRoom+"/players/"+H.uid))}bMain();return}if(a==="back"){if(bRoom&&bHost&&bScreen==="library"){bScreen="lobby";bRender()}else if(bRoom){bErr="Leave the room to return to Bingo setup.";bRender()}else bMain();return}if(a==="joinform"){H.resetInlineProfile();bScreen="join";bRender();return}if(a==="unlock"){if(!CHIF.auth?.isAdmin?.()){const em=document.getElementById("b-email")?.value||"",pw=document.getElementById("b-pass")?.value||"";try{await CHIF.auth.signInAdmin(em,pw);}catch(e){throw Error(CHIF.auth.friendlyErr(e));}}if(!H.uid)throw Error("Firebase is still signing in. Try again in a moment.");H.resetInlineProfile();await bLoadLib();bScreen="library";bRender();return}if(a==="addperson"){let inp=document.getElementById("b-person-new"),n=(inp?.value||"").trim();if(!n)throw Error("Enter a person or category name.");if(bLib[n])throw Error("That category already exists.");bLib[n]=[];bEnabled[n]=true;await set(ref(db,"bingoLibrary/"+H.uid),bLib);if(inp)inp.value="";bRender();return}if(a==="addword"){let inp=document.getElementById("b-word-new"),w=(inp?.value||"").trim(),cat=document.getElementById("b-word-cat")?.value;if(!w)throw Error("Enter a Bingo phrase.");if(!Array.isArray(bLib[cat]))bLib[cat]=[];if(!bLib[cat].includes(w))bLib[cat].push(w);await set(ref(db,"bingoLibrary/"+H.uid),bLib);if(inp)inp.value="";bRender();return}if(a==="resetpack"){if(!(await CHIF.ui.confirm("Replace starter categories with the latest curated Bingo pack?")))return;const seed=bSeed();for(const n of Object.keys(seed)){bLib[n]=[...seed[n]];bEnabled[n]=true}await set(ref(db,"bingoLibrary/"+H.uid),bLib);try{localStorage.setItem(B_PACK_KEY,"1")}catch(_){}bRender();return}if(a==="delcat"){let n=x.dataset.cat;if(B_NAMES.includes(n))throw Error("Starter categories stay available; remove custom categories here.");if(!(await CHIF.ui.confirm("Remove "+n+" and all its saved phrases?")))return;delete bLib[n];delete bEnabled[n];await set(ref(db,"bingoLibrary/"+H.uid),bLib);bRender();return}if(a==="delword"){bLib[x.dataset.cat].splice(+x.dataset.i,1);await set(ref(db,"bingoLibrary/"+H.uid),bLib);bRender();return}if(a==="size"){bSize=+x.dataset.v;bRender();return}if(a==="create"){await bCreate();return}if(a==="joinform"){bScreen="join";bRender();return}if(a==="join"){await bJoin();return}if(a==="roomsize"){if(!bHost)throw Error("Only the host can choose card size.");bMeta.size=+x.dataset.v;await update(ref(db,"rooms/"+bRoom+"/meta"),{size:bMeta.size});await update(ref(db,"rooms/"+bRoom+"/bingoState"),{size:bMeta.size});bRender();return}if(a==="start"||a==="again"){if(!bHost)throw Error("Only the host can start another round.");await bStart();return}if(a==="returnlobby"){await bReturnLobby();bRender();return}if(a==="edit-settings"){if(!bHost)throw Error("Only the host can edit settings.");await bLoadLib();let chosen=new Set(Array.isArray(bMeta.enabled)?bMeta.enabled:[]);Object.keys(bLib).forEach(n=>bEnabled[n]=chosen.has(n));bSize=+bMeta.size||5;bSound=!!bMeta.sound;bScreen="library";bRender();return}if(a==="save-settings"){await bSaveSettings();bRender();return}if(a==="mark"){await bToggle(+x.dataset.i);return}if(a==="call"){await bCall();return}if(a==="soundtest"){bPlaySound(bChooseSound());return}if(a==="accept"){if(bHost)await bAccept();return}if(a==="reject"){if(bHost)await bReject();return}if(a==="close"){if(bHost)await update(ref(db,"rooms/"+bRoom+"/bingoState"),{phase:"closed"});bMain();return}}catch(q){bErr=q.message||"Bingo could not be updated.";bRender()}},true);
CHIF.input.onChange(["#b-room-sound", "#b-sound", "#b-who-select", "data-bcat"],async e=>{if(e.target.id==="b-who-select"){bPickWho(e.target.value).catch(q=>{bErr=q.message||"Could not save your selection.";bRender()});return}if(e.target.dataset.bcat){bEnabled[e.target.dataset.bcat]=e.target.checked;bRender();return}if(e.target.id==="b-sound")bSound=e.target.checked;if(e.target.id==="b-room-sound"&&bRoom&&bHost){bMeta.sound=e.target.checked;update(ref(db,"rooms/"+bRoom+"/meta"),{sound:bMeta.sound}).catch(q=>{bErr=q.message;bRender()})}},true);
document.addEventListener("keydown",e=>{if(e.key!=="Enter"||bScreen!=="library")return;if(e.target.id==="b-word-new"){e.preventDefault();document.querySelector("[data-b='addword']")?.click()}else if(e.target.id==="b-person-new"){e.preventDefault();document.querySelector("[data-b='addperson']")?.click()}},true);
// The entry screen offers create and join; setup is password-gated for hosts.

// CLASSIC BINGO: separate multiplayer room and state; number speech uses the device's built-in voices.
const CB_MAX_CARDS=4,CB_SOUND_FILES=B_SOUNDS;
let cbScreen="",cbErr="",cbRoom="",cbHost=false,cbMeta={},cbState={},cbPlayers={},cbConfigs={},cbOwnCards=[],cbOwnMarks={},cbReviewCard=null,cbReviewMarks={},cbCardCount=1,cbName="",cbJoinCode="",cbMode="british",cbVoice=true,cbSounds=true,cbAutoMark=true,cbAutoCall=true,cbCallPause=5,cbAutoTimer=null,cbLastAutoKey="",cbUn=[],cbLastClaimAt=0,cbLastOutcomeAt=0,cbLastReviewKey="",cbBusy=false,cbSpare=[],cbGridMode=(localStorage.getItem("cb_grid_mode_v1")||"stack"),cbStickyCalls=true,cbShowPoss=(localStorage.getItem("cb_show_poss_v1")==="1"),cbShowLeft=(localStorage.getItem("cb_show_left_v1")==="1");
const cbR=p=>ref(db,"rooms/"+cbRoom+"/"+p),cbEscape=s=>esc(s);
function cbStop(){cbStopAuto();cbUn.forEach(f=>f&&f());if(cbUn.cards)cbUn.cards();if(cbUn.marks)cbUn.marks();cbUn=[]}
function cbMain(){document.body.classList.remove("cb-grid-wide");clearSession();stopPresence();cbStop();cbRoom="";cbHost=false;cbMeta={};cbState={};cbPlayers={};cbConfigs={};cbOwnCards=[];cbOwnMarks={};cbReviewCard=null;cbReviewMarks={};cbScreen="";cbErr="";CHIF.nav.goHome()}
function cbMount(body){document.body.classList.toggle("cb-grid-wide",cbScreen==="play"&&cbGridMode==="grid2");renderToApp("cb:"+cbScreen,'<div class="row b-page-head"><button class="ib" data-cb="back" aria-label="Back">‹</button><h2>🎱 Classic Bingo</h2><span style="flex:1"></span><button class="chip" data-cb="main">'+(cbRoom?'Leave room':'⌂ Main menu')+'</button></div><main class="b-flow">'+body+'</main>'+(cbErr?'<div class="idg-error">'+cbEscape(cbErr)+'</div>':'')+'<p class="idg-small" style="text-align:center">Classic Bingo · '+BUILD+'</p>')}
function cbHomeCard(){if(!app.querySelector("h1")||app.querySelector("[data-cbhome]"))return;let t=document.createElement("button");t.className="card game-tile classic-bingo-tile";t.dataset.cbhome="1";t.innerHTML='<span class="tile-icon">🎱</span><span class="tile-copy"><b>Classic Bingo</b><small>Call the numbers, mark your cards, and race to Bingo.</small></span><span class="tile-tag">BRITISH · AMERICAN</span><span class="tile-arrow">↗</span>';let old=app.querySelector(".classic-bingo-placeholder"),grid=app.querySelector(".game-grid");old?old.replaceWith(t):grid?grid.appendChild(t):app.appendChild(t)}
/* Phase 5: Classic Grid cbHomeCard observer removed */
function cbNumbers(mode){return Array.from({length:mode==="american"?75:90},(_,i)=>i+1)}
function cbUsCard(){let out=[];for(let col=0;col<5;col++){let lo=col*15+1,hi=col===4?75:(col+1)*15;let pool=Array.from({length:hi-lo+1},(_,i)=>lo+i).sort(()=>Math.random()-.5).slice(0,5).sort((a,b)=>a-b);for(let row=0;row<5;row++)out[row*5+col]=pool[row]}out[12]=0;return out}
function cbDense(card,len){return Array.from({length:len},(_,i)=>card&&card[i]!==undefined?card[i]:null)}
function cbRowAssign(counts){let rowsLeft=[5,5,5],assign=Array.from({length:9},()=>[]),cols=Array.from({length:9},(_,i)=>i).sort((a,b)=>counts[b]-counts[a]||Math.random()-.5);function combos(k,start,arr,fn){if(arr.length===k){fn([...arr]);return}for(let i=start;i<3;i++){arr.push(i);combos(k,i+1,arr,fn);arr.pop()}}function place(pos){if(pos===9)return rowsLeft.every(x=>x===0);let col=cols[pos],options=[];combos(counts[col],0,[],a=>options.push(a));options.sort(()=>Math.random()-.5);for(let a of options){if(a.some(r=>rowsLeft[r]<=0))continue;a.forEach(r=>rowsLeft[r]--);assign[col]=a;if(place(pos+1))return true;a.forEach(r=>rowsLeft[r]++);assign[col]=[]}return false}return place(0)?assign:null}
// A real British strip: 6 tickets that use every number from 1 to 90 exactly once. Each ticket is 9 columns x 3 rows, 15 numbers, 5 per row.
function cbUkStrip(){for(let tries=0;tries<2000;tries++){let totals=[9,10,10,10,10,10,10,10,11],extra=[];totals.forEach((t,c)=>{for(let k=0;k<t-6;k++)extra.push(c)});extra.sort(()=>Math.random()-.5);let counts=Array.from({length:6},()=>Array(9).fill(1)),ok=true;for(let t=0;t<6&&ok;t++)for(let k=0;k<6;k++){let c=extra[t*6+k];if(++counts[t][c]>3){ok=false;break}}if(!ok)continue;let assigns=counts.map(cbRowAssign);if(assigns.some(a=>!a))continue;let tickets=Array.from({length:6},()=>Array(27).fill(null));for(let c=0;c<9;c++){let lo=c===0?1:c*10,hi=c===8?90:c*10+9,nums=Array.from({length:hi-lo+1},(_,i)=>lo+i).sort(()=>Math.random()-.5),pos=0;for(let t=0;t<6;t++){let vals=nums.slice(pos,pos+counts[t][c]).sort((a,b)=>a-b);pos+=counts[t][c];[...assigns[t][c]].sort((a,b)=>a-b).forEach((row,i)=>tickets[t][row*9+c]=vals[i])}}return tickets.sort(()=>Math.random()-.5)}throw Error("Could not build the Bingo tickets. Please try again.")}
function cbUkCard(){return cbUkStrip()[0]}
const CB_CALLS=[""].concat("Kelly's eye|One little duck|Cup of tea|Knock at the door|Man alive|Half a dozen|Lucky seven|Garden gate|Doctor's orders|Prime minister's den|Legs eleven|One dozen|Unlucky for some|Valentine's day|Young and keen|Sweet sixteen|Dancing queen|Coming of age|Goodbye teens|One score|Royal salute|Two little ducks|Thee and me|Two dozen|Duck and dive|Pick and mix|Gateway to heaven|In a state|Rise and shine|Dirty Gertie|Get up and run|Buckle my shoe|Dirty knee|Ask for more|Jump and jive|Three dozen|More than eleven|Christmas cake|Steps|Naughty forty|Time for fun|Winnie the Pooh|Down on your knees|Droopy drawers|Halfway there|Up to tricks|Four and seven|Four dozen|PC|Bullseye|Tweak of the thumb|Danny La Rue|Stuck in the tree|Clean the floor|Snakes alive|Was she worth it|Heinz varieties|Make them wait|Brighton line|Five dozen|Baker's bun|Tickety boo|Tickle me|Red raw|Old age pension|Clickety click|Made in heaven|Saving grace|Either way up|Three score and ten|Bang on the drum|Six dozen|Queen bee|Candy store|Strive and strive|Trombones|Sunset strip|Heaven's gate|One more time|Eight and blank|Stop and run|Straight on through|Time for tea|Seven dozen|Staying alive|Between the sticks|Torquay in Devon|Two fat ladies|Nearly there|Top of the shop".split("|"));
function cbIsUKCard(card){if(!Array.isArray(card)||card.length>27)return false;card=cbDense(card,27);let seen=new Set();for(let r=0;r<3;r++){let row=0;for(let c=0;c<9;c++){let n=card[r*9+c];if(n!==null&&n!==undefined){row++;let lo=c===0?1:c*10,hi=c===8?90:c*10+9;if(!Number.isInteger(n)||n<lo||n>hi||seen.has(n))return false;seen.add(n);if(r>0){let above=card[(r-1)*9+c];if(above!==null&&above!==undefined&&above>=n)return false}}}if(row!==5)return false}for(let c=0;c<9;c++){let count=0;for(let r=0;r<3;r++)if(card[r*9+c]!==null&&card[r*9+c]!==undefined)count++;if(count<1||count>3)return false}return seen.size===15}
function cbNormalizeUKCard(card,marks={}){if(cbIsUKCard(card))return{card:cbDense(card,27),marks,changed:false};let nums=Array.isArray(card)?card.filter(n=>Number.isInteger(n)&&n>=1&&n<=90):[];if(nums.length!==15||new Set(nums).size!==15)return{card:cbUkCard(),marks:{},changed:true};let counts=Array(9).fill(0),buckets=Array.from({length:9},()=>[]);for(let n of nums){let c=n===90?8:Math.floor(n/10);counts[c]++;buckets[c].push(n)}if(counts.some(n=>n<1||n>3))return{card:cbUkCard(),marks:{},changed:true};let rowsLeft=[5,5,5],assign=Array.from({length:9},()=>[]),cols=Array.from({length:9},(_,i)=>i).sort((a,b)=>counts[b]-counts[a]||a-b);function combos(k,start,arr,fn){if(arr.length===k){fn([...arr]);return}for(let r=start;r<3;r++){arr.push(r);combos(k,r+1,arr,fn);arr.pop()}}function place(pos){if(pos===cols.length)return rowsLeft.every(x=>x===0);let c=cols[pos],options=[];combos(counts[c],0,[],a=>options.push(a));for(let rows of options){if(rows.some(r=>rowsLeft[r]<=0))continue;rows.forEach(r=>rowsLeft[r]--);assign[c]=rows;if(place(pos+1))return true;rows.forEach(r=>rowsLeft[r]++);assign[c]=[]}return false}if(!place(0))return{card:cbUkCard(),marks:{},changed:true};let out=Array(27).fill(null);for(let c=0;c<9;c++){let values=buckets[c].sort((a,b)=>a-b),rows=[...assign[c]].sort((a,b)=>a-b);rows.forEach((r,i)=>out[r*9+c]=values[i])}let markedNums=new Set(nums.filter((n,i)=>!!marks[i]||!!marks[String(i)])),newMarks={};out.forEach((n,i)=>{if(n!==null&&markedNums.has(n))newMarks[i]=true});return{card:out,marks:newMarks,changed:true}}function cbMakeCard(mode){return mode==="american"?cbUsCard():cbUkCard()}
function cbSpeak(n,mode){if(!cbMeta.classicVoice||!("speechSynthesis"in window))return;if(window.CHIF_SFX&&window.CHIF_SFX.setAmbient)window.CHIF_SFX.setAmbient();let u=new SpeechSynthesisUtterance(mode==="american"?("BINGO"[Math.floor((n-1)/15)]+" "+n):((CB_CALLS[n]?CB_CALLS[n]+", ":"")+"number "+n));u.lang=mode==="american"?"en-US":"en-GB";u.rate=.9;window.speechSynthesis.cancel();window.speechSynthesis.speak(u)}
function cbLabel(n,mode){return mode==="american"?"BINGO"[Math.floor((n-1)/15)]+" "+n:String(n)}
function cbTone(i){return "cb-ball-tone-"+(i%6)}
function cbBall(n,i,big){return '<span class="cb-ball '+cbTone(i)+(big?' cb-ball-big':'')+'" aria-label="'+cbEscape(cbLabel(n,cbState.mode||cbMeta.classicMode||"british"))+'">'+cbEscape(cbLabel(n,cbState.mode||cbMeta.classicMode||"british"))+'</span>'}
function cbRecentHtml(stickyMode=false){let calls=Array.isArray(cbState.calls)?cbState.calls:[],mode=cbState.mode||cbMeta.classicMode||"british",last=calls[calls.length-1],prev=calls.slice(-4,-1).reverse();if(stickyMode&&cbStickyCalls){return '<section class="cb-calls cb-sticky"><div class="cb-sticky-row"><div class="cb-sticky-cur">'+(last?cbBall(last,calls.length-1,true):'<span class="cb-ball cb-ball-big cb-ball-tone-4">—</span>')+'<div class="cb-sticky-meta"><small>CALL '+calls.length+'/'+(mode==="american"?75:90)+'</small>'+(mode==="british"&&last&&CB_CALLS[last]?'<div class="cb-calltext">'+cbEscape(CB_CALLS[last])+'</div>':'<div class="cb-calltext">'+(last?cbEscape(cbLabel(last,mode)):'Waiting…')+'</div>')+'</div></div><div class="cb-recent">'+(prev.map((n,i)=>cbBall(n,calls.length-2-i,false)).join('')||'<span class="cb-help" style="font-size:11px">Prev</span>')+'</div></div></section>'}return '<section class="cb-calls"><div class="cb-current-call"><small>CURRENT CALL · '+calls.length+'/'+(mode==="american"?75:90)+'</small>'+(last?cbBall(last,calls.length-1,true):'<span class="cb-ball cb-ball-big cb-ball-tone-4" style="margin-top:7px">—</span>')+(mode==="british"&&last&&CB_CALLS[last]?'<div class="cb-calltext">'+cbEscape(CB_CALLS[last])+'</div>':'')+'</div><div class="cb-recent">'+(prev.map((n,i)=>'<div class="cb-ball-wrap"><small>PREVIOUS</small>'+cbBall(n,calls.length-2-i,false)+'</div>').join('')||'<span class="cb-help">Your last three calls will appear here.</span>')+'</div></section>'}
function cbAnalyzeCard(card,mode,round,marks,calls,autoMark){
  if(!Array.isArray(card))return {needed:0,targets:new Set()};
  const called=new Set(calls||[]),stage=Math.max(1,Math.min(3,+round||1));
  const isDone=i=>{
    const v=card[i];
    if(v===0)return true;
    if(v===null||v===undefined)return false;
    return autoMark?called.has(v):!!(marks||{})[i];
  };
  if(mode==="british"){
    const rows=[];
    for(let r=0;r<3;r++){
      const miss=[];
      for(let c=0;c<9;c++){
        const idx=r*9+c;
        if(card[idx]!==null&&card[idx]!==undefined&&!isDone(idx))miss.push(idx);
      }
      rows.push(miss);
    }
    if(stage===1){
      const mn=Math.min(rows[0].length,rows[1].length,rows[2].length);
      const targets=new Set();
      if(mn>0)rows.forEach(arr=>{if(arr.length===mn)arr.forEach(idx=>targets.add(idx))});
      return {needed:mn,targets};
    }
    if(stage===2){
      const pairs=[[0,1],[0,2],[1,2]];
      let mn=99;
      pairs.forEach(([a,b])=>{const s=rows[a].length+rows[b].length;if(s<mn)mn=s});
      const targets=new Set();
      if(mn>0)pairs.forEach(([a,b])=>{
        if(rows[a].length+rows[b].length===mn){
          rows[a].forEach(idx=>targets.add(idx));
          rows[b].forEach(idx=>targets.add(idx));
        }
      });
      return {needed:mn,targets};
    }
    const allMiss=[...rows[0],...rows[1],...rows[2]];
    return {needed:allMiss.length,targets:new Set(allMiss)};
  }
  // American 75-Ball (all 12 patterns: 5 horizontal + 5 vertical + 2 diagonal + blackout)
  if(stage===3){
    const miss=[];
    for(let i=0;i<25;i++){
      if(card[i]!==null&&card[i]!==undefined&&card[i]!==0&&!isDone(i))miss.push(i);
    }
    return {needed:miss.length,targets:new Set(miss)};
  }
  const lines=[];
  for(let r=0;r<5;r++)lines.push([r*5,r*5+1,r*5+2,r*5+3,r*5+4]);
  for(let c=0;c<5;c++)lines.push([c,c+5,c+10,c+15,c+20]);
  lines.push([0,6,12,18,24],[4,8,12,16,20]);
  const lineMiss=lines.map(ln=>ln.filter(i=>card[i]!==0&&!isDone(i)));
  if(stage===1){
    let mn=99;
    lineMiss.forEach(m=>{if(m.length<mn)mn=m.length});
    const targets=new Set();
    if(mn>0)lineMiss.forEach(m=>{if(m.length===mn)m.forEach(i=>targets.add(i))});
    return {needed:mn,targets};
  }
  // Stage 2: Exact minimum set-union across all 66 pairs of distinct lines (accounts for shared intersections & FREE!)
  let mn=99,bestUnions=[];
  for(let a=0;a<lineMiss.length;a++){
    const ma=lineMiss[a];
    for(let b=a+1;b<lineMiss.length;b++){
      const mb=lineMiss[b];
      const u=new Set(ma);
      for(let k=0;k<mb.length;k++)u.add(mb[k]);
      const sz=u.size;
      if(sz<mn){mn=sz;bestUnions=[u]}
      else if(sz===mn)bestUnions.push(u);
    }
  }
  const targets=new Set();
  if(mn>0)bestUnions.forEach(u=>u.forEach(i=>targets.add(i)));
  return {needed:mn,targets};
}
function cbCellHtml(n,i,cardIndex,marks,staticView,mode,hintInfo){
  if(n===null||n===undefined)return '<div class="cb-empty"></div>';
  if(n===0)return '<div class="cb-number cb-free" aria-label="Free space (marked)">★ FREE</div>';
  let called=(cbState.calls||[]).includes(n),auto=cbMeta.classicAutoMark!==false,marked=auto?called:!!(marks||{})[i];
  let hintCls="";
  if(!staticView&&cbShowPoss&&!marked&&hintInfo&&hintInfo.targets&&hintInfo.targets.has(i)){
    const isHot=hintInfo.needed===1||(Math.max(1,Math.min(3,+cbState.round||1))===3&&hintInfo.needed<=3);
    hintCls=isHot?'cb-need-hot ':'cb-need ';
  }
  return '<'+(staticView?'div':'button')+' class="cb-number '+(auto&&called?'called ':'')+(marked?'marked ':'')+hintCls+'"'+(staticView?'':' data-cb="mark" data-card="'+cardIndex+'" data-cell="'+i+'" '+(auto?'disabled':''))+' aria-label="'+(called?'Called ':'Not called ')+(marked?'marked ':'unmarked ')+cbEscape(cbLabel(n,mode))+'"'+(staticView?'':' aria-pressed="'+marked+'"')+'>'+n+'</'+(staticView?'div':'button')+'>';
}
function cbCardHtml(card,cardIndex,marks,staticView,mode){
  if(!Array.isArray(card))return '';
  let uk=mode==="british";
  if(uk){let fixed=cbNormalizeUKCard(card,marks);card=fixed.card;marks=fixed.marks}
  else card=cbDense(card,25);
  const needAnalysis=(!staticView&&(cbShowPoss||cbShowLeft));
  const hintInfo=needAnalysis?cbAnalyzeCard(card,mode,cbState.round||1,marks,cbState.calls||[],cbMeta.classicAutoMark!==false):null;
  let nm=uk?'TICKET ':'CARD ';
  let leftBadge="";
  if(!staticView&&cbShowLeft&&hintInfo){
    const nd=hintInfo.needed;
    const compact=cbGridMode==="grid2";
    const bCls=nd===0?"ready":(nd===1?"hot":"");
    const bTxt=nd===0?"✓ BINGO":(nd===1?(compact?"1 left":"1 to go"):(nd+" left"));
    leftBadge='<span class="cb-need-badge '+bCls+'" title="'+nd+' number'+(nd===1?'':'s')+' needed for Bingo">'+bTxt+'</span>';
  }
  const bingoReadyCls=(!staticView&&hintInfo&&hintInfo.needed===0)?' cb-bingo-ready':'';
  let head=staticView
    ? nm+(cardIndex+1)
    : '<span>'+nm+(cardIndex+1)+'</span><div class="cb-card-head-r">'+leftBadge+'<button class="btn'+bingoReadyCls+'" data-cb="bingo" data-card="'+cardIndex+'">BINGO!</button></div>';
  return '<article class="cb-card '+(uk?'cb-uk-ticket cb-tk'+(cardIndex%6)+' ':'')+(staticView?'cb-caller-card':'')+'"><div class="cb-card-head">'+head+'</div>'+(uk?'':'<div class="cb-us-letters">'+"BINGO".split("").map(c=>'<b>'+c+'</b>').join('')+'</div>')+'<div class="cb-board '+(uk?'cb-board-uk':'cb-board-us')+'">'+card.map((n,i)=>cbCellHtml(n,i,cardIndex,marks,staticView,mode,hintInfo)).join('')+'</div></article>';
}
function cbCount(){return Math.max(1,Math.min(CB_MAX_CARDS,+cbConfigs[H.uid]?.cardCount||cbCardCount||1))}
function cbWinning(card,calls,mode,round,marks,autoMark){if(!Array.isArray(card))return false;let called=new Set(calls||[]),at=i=>card[i]===0||(called.has(card[i])&&(autoMark||!!(marks||{})[i])),stage=Math.max(1,Math.min(3,+round||1));if(mode==="british"){let rows=0;for(let r=0;r<3;r++){let cells=Array.from({length:9},(_,c)=>r*9+c).filter(i=>card[i]!==null&&card[i]!==undefined);if(cells.length===5&&cells.every(at))rows++}return rows>=stage}if(stage===3)return card.every((n,i)=>n===0||at(i));let lines=[];for(let r=0;r<5;r++)lines.push(Array.from({length:5},(_,c)=>r*5+c));for(let c=0;c<5;c++)lines.push(Array.from({length:5},(_,r)=>r*5+c));lines.push([0,6,12,18,24],[4,8,12,16,20]);return lines.filter(line=>line.every(at)).length>=stage}
function cbRoundLabel(mode,round){let n=Math.max(1,+round||1);return mode==="british"?(n===1?"One line · complete any row":n===2?"Two lines · complete any two rows":"Full house · complete all 15 numbers"):(n===1?"One line · horizontal, vertical, or diagonal":n===2?"Two lines · any two different lines":"Blackout · mark every number")}
function cbStopAuto(){if(cbAutoTimer){clearTimeout(cbAutoTimer);cbAutoTimer=null}}
function cbScheduleAuto(){if(!cbRoom||!cbHost||cbScreen!=="play"||cbState.phase!=="playing"||cbMeta.classicAutoCall===false){cbStopAuto();cbLastAutoKey="";return}let pause=Math.max(2,Math.min(30,+cbMeta.classicCallPause||5)),key=cbRoom+":"+cbState.round+":"+(cbState.calls||[]).length+":"+pause;if(key===cbLastAutoKey&&cbAutoTimer)return;cbStopAuto();cbLastAutoKey=key;cbAutoTimer=setTimeout(()=>{cbAutoTimer=null;if(cbRoom&&cbHost&&cbScreen==="play"&&cbState.phase==="playing")cbDraw().catch(e=>{cbErr=e.message||"Automatic calling stopped.";cbRender()})},pause*1000)}
async function cbDraw(){if(cbBusy)return;cbBusy=true;try{let mode=cbState.mode||cbMeta.classicMode||"british",calls=cbState.calls||[],pool=cbNumbers(mode).filter(n=>!calls.includes(n));if(!pool.length){await cbUpdate({phase:"drawComplete"});return}let n=pool[Math.random()*pool.length|0],next=[...calls,n];cbSpeak(n,mode);await cbUpdate({calls:next,lastCallAt:Date.now()})}finally{cbBusy=false;queueDraw("cb",cbRender)}}
async function cbUpdate(patch){await update(cbR("classicBingoState"),patch)}
async function cbSync(code,isHost){cbStop();cbSyncErr=false;cbRoom=code;cbHost=isHost;cbScreen="lobby";cbErr="";cbLastClaimAt=0;cbLastOutcomeAt=0;cbLastReviewKey="";cbUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{if(!s.exists()||s.val()?.gameType!=="classicBingo"){cbMain();return}cbMeta=s.val()||{};cbMode=cbMeta.classicMode||"british";cbVoice=cbMeta.classicVoice!==false;cbSounds=cbMeta.classicSounds!==false;cbAutoMark=cbMeta.classicAutoMark!==false;cbAutoCall=cbMeta.classicAutoCall!==false;cbCallPause=Math.max(2,Math.min(30,+cbMeta.classicCallPause||5));queueDraw("cb",cbRender);cbScheduleAuto()},e=>{cbErr="Room settings could not sync: "+e.message;queueDraw("cb",cbRender)}));cbUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{cbPlayers=chifActivePlayersMap(s.val());if(cbScreen!=="play")queueDraw("cb",cbRender)},e=>{cbErr="Player list could not sync: "+e.message;queueDraw("cb",cbRender)}));cbUn.push(onValue(ref(db,"rooms/"+code+"/classicConfig"),s=>{const next=s.val()||{},prevMine=+cbConfigs[H.uid]?.cardCount||cbCardCount||1;cbConfigs=next;cbCardCount=Math.max(1,Math.min(CB_MAX_CARDS,+cbConfigs[H.uid]?.cardCount||1));if(cbCardCount!==prevMine)queueDraw("cb",cbRender)},e=>{cbErr="Card choices could not sync: "+e.message;queueDraw("cb",cbRender)}));cbUn.push(onValue(ref(db,"rooms/"+code+"/classicBingoState"),s=>{if(!s.exists()){cbScreen="lobby";queueDraw("cb",cbRender);return}let st=s.val()||{};if(st.phase==="claim"&&st.claimAt&&st.claimAt!==cbLastClaimAt){cbLastClaimAt=st.claimAt;if(st.claimSoundId)bPlaySound(st.claimSoundId)}if((st.phase==="finished"||st.phase==="playing"||st.phase==="award")&&st.outcomeSoundAt&&st.outcomeSoundAt!==cbLastOutcomeAt){cbLastOutcomeAt=st.outcomeSoundAt;if(st.outcomeSoundId)bPlaySound(st.outcomeSoundId)}cbState=st;if(st.phase==="closed"){remove(ref(db,"rooms/"+code+"/players/"+H.uid)).catch(()=>{}).finally(()=>{if(cbRoom===code)cbMain()});return}if(st.phase==="waiting")cbScreen="lobby";else if(st.phase==="award")cbScreen="award";else if(st.phase==="playing"){cbScreen="play";cbUn.cards||=onValue(ref(db,"rooms/"+code+"/classicCards/"+H.uid),async x=>{try{let cards=x.val()?.cards||[],mode=cbState.mode||cbMeta.classicMode||"british";cbSpare=(x.val()?.spare||[]).map(c=>cbDense(c,27));if(mode==="british"&&cards.length){let snap=await get(ref(db,"rooms/"+code+"/classicMarks/"+H.uid)),oldMarks=snap.val()||{},fixed=cards.map((card,i)=>cbNormalizeUKCard(card,oldMarks[i]||{}));if(fixed.some(v=>v.changed)){cbOwnCards=fixed.map(v=>v.card);cbOwnMarks=Object.fromEntries(fixed.map((v,i)=>[i,v.marks]));queueDraw("cb",cbRender);await set(ref(db,"rooms/"+code+"/classicCards/"+H.uid),{cards:cbOwnCards,spare:cbSpare,mode:"british"});await set(ref(db,"rooms/"+code+"/classicMarks/"+H.uid),cbOwnMarks);return}}cbOwnCards=cards.map(c=>cbDense(c,mode==="british"?27:25));queueDraw("cb",cbRender)}catch(e){cbErr="Could not update the old British ticket to the 9×3 layout: "+e.message;queueDraw("cb",cbRender)}},e=>{cbErr="Your cards could not load: "+e.message;queueDraw("cb",cbRender)});cbUn.marks||=onValue(ref(db,"rooms/"+code+"/classicMarks/"+H.uid),x=>{cbOwnMarks=x.val()||{};queueDraw("cb",cbRender)},e=>{cbErr="Your marks could not sync: "+e.message;queueDraw("cb",cbRender)})}else if(st.phase==="claim"){cbScreen="claim";let key=st.claimUid+":"+st.claimCard+":"+st.claimAt;if(key!==cbLastReviewKey){cbLastReviewKey=key;get(ref(db,"rooms/"+code+"/classicCards/"+st.claimUid)).then(x=>{let d=x.val()||{};cbReviewCard=d.cards?.[+st.claimCard]||null;return get(ref(db,"rooms/"+code+"/classicMarks/"+st.claimUid+"/"+st.claimCard))}).then(x=>{cbReviewMarks=x.val()||{};queueDraw("cb",cbRender)}).catch(e=>{cbErr="Could not load the caller’s card. Check the latest Firebase rules. "+e.message;queueDraw("cb",cbRender)})}}else if(st.phase==="finished"){cbScreen="finished";if(typeof chifAwardMatchCoins==="function"&&st.winnerUid)chifAwardMatchCoins("cb_"+code+"_"+(st.outcomeSoundAt||st.round||3),[st.winnerUid],Math.max(2,Object.keys(cbPlayers||{}).length),"Classic Bingo");}else if(st.phase==="drawComplete")cbScreen="drawComplete";queueDraw("cb",cbRender);cbScheduleAuto()},e=>{cbSyncErr=true;cbErr="Game sync failed: "+e.message;queueDraw("cb",cbRender)}))}
function cbRender(){
  if(!cbScreen)return;
  if(cbScreen==="start"){
    cbMount('<div class="idg-intro"><b>Classic Bingo</b><p>Join the same room, choose British 90-ball or American 75-ball Bingo, and play with up to four cards each.</p></div><button class="btn" data-cb="hostform">Host a game</button><button class="btn ghost" data-cb="joinform">Join a game</button>');
    return;
  }
  if(cbScreen==="hostform"||cbScreen==="joinform"){
    let host=cbScreen==="hostform";
    let options=host
      ? '<h3>Choose a version</h3><div class="cb-options"><button class="chip cb-mode-chip '+(cbMode==="british"?'on':'')+'" data-cb="mode" data-v="british">🇬🇧 British · 90 balls</button><button class="chip cb-mode-chip '+(cbMode==="american"?'on':'')+'" data-cb="mode" data-v="american">🇺🇸 American · 75 balls</button></div><label class="b-person"><input type="checkbox" id="cb-voice" '+(cbVoice?'checked':'')+'><span>Read calls aloud</span></label><label class="b-person"><input type="checkbox" id="cb-sounds" '+(cbSounds?'checked':'')+'><span>Bingo sound effects</span></label><label class="b-person"><input type="checkbox" id="cb-auto" '+(cbAutoMark?'checked':'')+'><span>Mark called numbers automatically</span></label><label class="b-person"><input type="checkbox" id="cb-auto-call" '+(cbAutoCall?'checked':'')+'><span>Call numbers automatically</span></label><label class="b-person"><span>Pause between calls</span><select id="cb-pause"><option value="3" '+(cbCallPause===3?'selected':'')+'>3 seconds</option><option value="5" '+(cbCallPause===5?'selected':'')+'>5 seconds</option><option value="8" '+(cbCallPause===8?'selected':'')+'>8 seconds</option><option value="12" '+(cbCallPause===12?'selected':'')+'>12 seconds</option></select></label>'
      : '<label class="idg-field">Room code<input id="cb-code" maxlength="7" value="'+cbEscape(cbJoinCode)+'" placeholder="7-character code" autocapitalize="characters"></label>';
    let count='<div class="cb-card-count"><button data-cb="count" data-d="-1" aria-label="Remove a card" '+(cbCardCount<=1?'disabled':'')+'>−</button><strong>'+cbCardCount+' '+(cbCardCount===1?'card':'cards')+'</strong><button data-cb="count" data-d="1" aria-label="Add a card" '+(cbCardCount>=4?'disabled':'')+'>+</button></div>';
    cbMount('<div class="idg-entry-hero"><span>'+(host?'HOST CLASSIC BINGO':'JOIN CLASSIC BINGO')+'</span><b>'+(host?'Create a room':'Join your group')+'</b><p>'+(H.savedProfile?'Your saved player card is ready — just set your options'+(host?'.':' and enter the room code.'):'Use your name, selfie, and room code to play.')+'</p></div>'+profileFieldHtml(cbName)+'<div class="sec">'+options+count+'<p class="cb-help">Start with one card; choose up to four.</p><button class="btn" data-cb="'+(host?'create':'join')+'">'+(host?'Create room':'Join room')+'</button></div>');
    return;
  }
  if(cbScreen==="lobby"){
    let ids0=Object.keys(cbPlayers),mode=cbMeta.classicMode||"british";
    let playerRows=ids0.map(id=>'<div class="idg-player"><img class="idg-avatar" src="'+cbEscape(cbPlayers[id]?.photo)+'"><b>'+cbEscape(cbPlayers[id]?.name||'Player')+'</b>'+(id===cbMeta.hostUid?' · Host':'')+'</div>'+(id===H.uid?'<div class="cb-card-count"><button data-cb="count" data-d="-1" aria-label="Remove a card" '+(cbCount()<=1?'disabled':'')+'>−</button><strong>'+cbCount()+' '+(cbCount()===1?'card':'cards')+'</strong><button data-cb="count" data-d="1" aria-label="Add a card" '+(cbCount()>=4?'disabled':'')+'>+</button></div>':'')).join('');
    let hostOptions=cbHost?'<div class="sec"><h3>Game options · host</h3><div class="cb-options"><button class="chip cb-mode-chip '+(mode==="british"?'on':'')+'" data-cb="setmode" data-v="british">🇬🇧 British · 90</button><button class="chip cb-mode-chip '+(mode==="american"?'on':'')+'" data-cb="setmode" data-v="american">🇺🇸 American · 75</button></div><label class="b-person"><input type="checkbox" id="cb-room-voice" '+(cbMeta.classicVoice!==false?'checked':'')+'><span>Read called numbers aloud</span></label><label class="b-person"><input type="checkbox" id="cb-room-sounds" '+(cbMeta.classicSounds!==false?'checked':'')+'><span>Play Bingo sound effects</span></label><label class="b-person"><input type="checkbox" id="cb-room-auto" '+(cbMeta.classicAutoMark!==false?'checked':'')+'><span>Mark called numbers automatically</span></label><label class="b-person"><input type="checkbox" id="cb-room-auto-call" '+(cbMeta.classicAutoCall!==false?'checked':'')+'><span>Call numbers automatically</span></label><label class="b-person"><span>Pause between calls</span><select id="cb-room-pause"><option value="3" '+(+cbMeta.classicCallPause===3?'selected':'')+'>3 seconds</option><option value="5" '+((+cbMeta.classicCallPause||5)===5?'selected':'')+'>5 seconds</option><option value="8" '+(+cbMeta.classicCallPause===8?'selected':'')+'>8 seconds</option><option value="12" '+(+cbMeta.classicCallPause===12?'selected':'')+'>12 seconds</option></select></label><button class="btn" data-cb="start"  '+(ids0.length<2?'disabled':'')+'>Start game</button></div>':'<p class="idg-intro">Waiting for the host to start…</p>';
    let myHelpers='<div class="sec"><h3>Your card helpers (optional)</h3><label class="b-person"><input type="checkbox" id="cb-opt-poss" '+(cbShowPoss?'checked':'')+'><span>🎯 Highlight needed Bingo numbers (all 3 rounds)</span></label><label class="b-person"><input type="checkbox" id="cb-opt-left" '+(cbShowLeft?'checked':'')+'><span>#️⃣ Show numbers needed on top-right of each card</span></label></div>';cbMount('<div class="cb-lobby-head"><small>ROOM CODE</small><div class="idg-code">'+cbRoom+'</div><p>Classic Bingo · '+(mode==="american"?'American · 75 balls':'British · 90 balls')+'</p></div><div class="sec"><h3>Players · '+ids0.length+'</h3>'+playerRows+'</div>'+myHelpers+hostOptions);
    return;
  }
  let mode=cbState.mode||cbMeta.classicMode||"british";
  if(cbScreen==="play"){
    let calls=cbState.calls||[],round=cbState.round||1;
    let drawButton=cbHost?'<button class="btn" data-cb="next" '+(cbBusy?'disabled':'')+'>Call next number</button>':'<p class="idg-small" style="text-align:center">Waiting for the caller…</p>';
    let cardCount='<div class="cb-live-count" style="flex-direction:column;align-items:stretch;gap:8px"><div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><span>Your cards · '+cbOwnCards.length+'</span><div class="cb-card-count"><button data-cb="count" data-d="-1" aria-label="Remove a card" '+(cbOwnCards.length<=1?'disabled':'')+'>−</button><strong>'+cbOwnCards.length+' / 4</strong><button data-cb="count" data-d="1" aria-label="Add a card" '+(cbOwnCards.length>=4?'disabled':'')+'>+</button></div></div><div class="cb-layout-bar"><div class="cb-layout-togs"><button type="button" class="chip '+(cbGridMode==="stack"?'on':'')+'" data-cb="layout" data-v="stack">📋 1× Stack</button><button type="button" class="chip '+(cbGridMode==="grid2"?'on':'')+'" data-cb="layout" data-v="grid2">⊞ 2×2 Side-by-Side</button></div><button type="button" class="chip '+(cbStickyCalls?'on':'')+'" style="padding:5px 10px;font-size:12px" data-cb="sticky-tog">📌 Pin Numbers: '+(cbStickyCalls?'ON':'OFF')+'</button></div><div class="cb-helper-bar"><button type="button" class="chip '+(cbShowPoss?'on':'')+'" data-cb="poss-tog">🎯 Target Hints: '+(cbShowPoss?'ON':'OFF')+'</button><button type="button" class="chip '+(cbShowLeft?'on':'')+'" data-cb="left-tog">#️⃣ Left to Bingo: '+(cbShowLeft?'ON':'OFF')+'</button></div></div>';
    cbMount('<div class="cb-round-banner"><small>ROUND '+round+' OF 3</small><b>'+cbRoundLabel(mode,round)+'</b></div>'+cbRecentHtml(true)+cardCount+drawButton+'<p class="cb-help" style="text-align:center;margin:2px 0">'+calls.length+' numbers called · '+(mode==="american"?'75':'90')+' total</p><div class="cb-cards '+(cbGridMode==="grid2"?'cb-grid-2x2':'')+'">'+cbOwnCards.map((card,i)=>cbCardHtml(card,i,cbOwnMarks[i]||{},false,mode)).join('')+'</div>');
    return;
  }
  if(cbScreen==="claim"){
    let who=cbPlayers[cbState.claimUid]||{},card=cbReviewCard;
    cbMount('<div class="cb-claim-banner"><span class="b-overline">BINGO CLAIM</span><h2>'+cbEscape(who.name||'A player')+' called Bingo!</h2><p>Round '+(cbState.round||1)+' · '+cbRoundLabel(mode,cbState.round||1)+'</p></div>'+cbRecentHtml()+(card?cbCardHtml(card,+cbState.claimCard,cbReviewMarks,true,mode):'<div class="b-card-loading">Loading the caller’s card…</div>')+(cbHost?'<button class="btn" data-cb="check">Check this Bingo claim</button>':'<p class="idg-small" style="text-align:center">Waiting for the host to check the card.</p>'));
    return;
  }
  if(cbScreen==="award"){
    let winner=cbPlayers[cbState.winnerUid]||{},round=cbState.round||1;
    cbMount('<div class="cb-result cb-round-result"><div style="font-size:52px">🏅</div><p>ROUND '+round+' COMPLETE</p><h2>'+cbEscape(winner.name||'Winner')+'</h2><p>'+cbEscape(cbRoundLabel(mode,round))+'</p></div>'+(cbHost?'<button class="btn" data-cb="advance">Continue to round '+(round+1)+'</button>':'<p class="idg-small" style="text-align:center">Waiting for the host to start the next round.</p>'));
    return;
  }
  if(cbScreen==="finished"){
    let winner=cbPlayers[cbState.winnerUid]||{};
    cbMount('<div class="cb-result"><div style="font-size:58px">🏆</div><p>CLASSIC BINGO WINNER</p><h1>'+cbEscape(winner.name||'Winner')+'</h1><p>Card '+((+cbState.winnerCard||0)+1)+' · '+(mode==="american"?'American 75-ball':'British 90-ball')+'</p></div>'+(cbHost?'<button class="btn" data-cb="returnlobby">Return everyone to the lobby</button>':'<p class="idg-small" style="text-align:center">Waiting for the host to return everyone to the lobby.</p>'));
    return;
  }
  if(cbScreen==="drawComplete"){
    cbMount('<div class="cb-claim-banner"><h2>All numbers have been called</h2><p>No Bingo yet. Return to the lobby to start a fresh game.</p></div>'+(cbHost?'<button class="btn" data-cb="returnlobby">Return everyone to the lobby</button>':'<p class="idg-small">Waiting for the host.</p>'));
    return;
  }
}
async function cbCreate(){if(!H.uid)throw Error("Firebase is still signing in.");let p=await getProfile(),code=CHIF.utils.roomCode();while((await get(ref(db,"rooms/"+code+"/meta"))).exists())code=CHIF.utils.roomCode();cbRoom=code;cbHost=true;cbMeta={hostUid:H.uid,gameType:"classicBingo",classicMode:cbMode,classicVoice:cbVoice,classicSounds:cbSounds,classicAutoMark:cbAutoMark,classicAutoCall:cbAutoCall,classicCallPause:cbCallPause};await set(ref(db,"rooms/"+code+"/meta"),cbMeta);await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);trackPresence("rooms/"+code+"/players/"+H.uid,p);await set(ref(db,"rooms/"+code+"/classicConfig/"+H.uid),{cardCount:cbCardCount});await set(ref(db,"rooms/"+code+"/classicBingoState"),{hostUid:H.uid,phase:"waiting",mode:cbMode,round:1,roundWinners:[],calls:[]});saveSession("classic",code,true,p);await cbSync(code,true)}
async function cbJoin(){const code=(document.getElementById("cb-code")?.value||"").toUpperCase().replace(/[^A-Z0-9]/g,"");return await chifSmartDirectJoin(code,"classicBingo");let p=await getProfile();if(code.length!==7)throw Error("Enter the 7-character room code.");let m=await get(ref(db,"rooms/"+code+"/meta"));if(!m.exists()||m.val()?.gameType!=="classicBingo")throw Error("That Classic Bingo room was not found.");cbRoom=code;await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);let st;try{st=await get(ref(db,"rooms/"+code+"/classicBingoState"))}catch(err){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));cbRoom="";throw err}if(st.val()?.phase!=="waiting"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));cbRoom="";throw Error("This game has already started.")}cbHost=false;trackPresence("rooms/"+code+"/players/"+H.uid,p);await set(ref(db,"rooms/"+code+"/classicConfig/"+H.uid),{cardCount:cbCardCount});saveSession("classic",code,false,p);await cbSync(code,false)}
async function cbStart(){let playerIds=Object.keys(cbPlayers);if(playerIds.length<2)throw Error("At least two players must join.");let mode=cbMeta.classicMode||"british",configs=(await get(cbR("classicConfig"))).val()||{};for(let id of playerIds){let count=Math.max(1,Math.min(4,+configs[id]?.cardCount||1)),strip=mode==="american"?null:cbUkStrip(),cards=strip?strip.slice(0,count):Array.from({length:count},()=>cbMakeCard(mode)),spare=strip?strip.slice(count):[],marks={};cards.forEach((card,i)=>{marks[i]={};if(mode==="american")marks[i][12]=true});await set(ref(db,"rooms/"+cbRoom+"/classicCards/"+id),{cards,spare,mode});await set(ref(db,"rooms/"+cbRoom+"/classicMarks/"+id),marks)}await update(cbR("classicBingoState"),{phase:"playing",mode,round:1,roundWinners:[],calls:[],claimUid:null,claimCard:null,winnerUid:null,winnerCard:null,outcomeSoundId:null,outcomeSoundAt:null})}
async function cbSetCount(delta){let current=cbCount(),next=Math.max(1,Math.min(4,current+delta));if(next===current)return;cbCardCount=next;if(cbState.phase==="playing"){let mode=cbState.mode||cbMeta.classicMode||"british",cards=cbOwnCards.slice(0,next),spare=mode==="american"?[]:[...cbOwnCards.slice(next),...cbSpare],marks=JSON.parse(JSON.stringify(cbOwnMarks||{}));while(cards.length<next){cards.push(mode==="american"?cbUsCard():(spare.shift()||cbUkCard()));let i=cards.length-1;marks[i]=mode==="american"?{"12":true}:{}}for(let i=next;i<current;i++)delete marks[i];cbOwnCards=cards;cbSpare=spare;cbOwnMarks=marks;await set(ref(db,"rooms/"+cbRoom+"/classicCards/"+H.uid),{cards,spare,mode});await set(ref(db,"rooms/"+cbRoom+"/classicMarks/"+H.uid),marks)}cbConfigs={...cbConfigs,[H.uid]:{...(cbConfigs[H.uid]||{}),cardCount:next}};await set(ref(db,"rooms/"+cbRoom+"/classicConfig/"+H.uid),{cardCount:next});queueDraw("cb",cbRender)}
async function cbMark(card,cell){let num=cbOwnCards[card]?.[cell];if(num===null||num===undefined||num===0||cbMeta.classicAutoMark!==false)return;let path="rooms/"+cbRoom+"/classicMarks/"+H.uid+"/"+card+"/"+cell;await set(ref(db,path),!cbOwnMarks[card]?.[cell])}
async function cbCallBingo(card){if(cbState.phase!=="playing")return;let t=Date.now(),sound=cbMeta.classicSounds?bChooseSound():null;cbLastClaimAt=t;if(sound)bPlaySound(sound);await cbUpdate({phase:"claim",claimUid:H.uid,claimCard:card,claimAt:t,claimSoundId:sound})}
async function cbCheckClaim(){if(!cbHost||cbState.phase!=="claim")return;let id=cbState.claimUid,index=+cbState.claimCard,mode=cbState.mode||cbMeta.classicMode||"british",round=Math.max(1,+cbState.round||1),cards=(await get(ref(db,"rooms/"+cbRoom+"/classicCards/"+id))).val()?.cards||[],marks=(await get(ref(db,"rooms/"+cbRoom+"/classicMarks/"+id+"/"+index))).val()||{},calls=cbState.calls||[],fixed=mode==="british"?cbNormalizeUKCard(cards[index],marks):{card:cards[index],marks},valid=cbWinning(fixed.card,calls,mode,round,fixed.marks,cbMeta.classicAutoMark!==false),at=Date.now(),sound=cbMeta.classicSounds?(valid?"victoryscreech.mp3":"loser.mp3"):null;cbLastOutcomeAt=at;if(sound)bPlaySound(sound);if(valid){let winners=[...(cbState.roundWinners||[]),{round,uid:id,card:index}];await cbUpdate({phase:round>=3?"finished":"award",winnerUid:id,winnerCard:index,roundWinners:winners,outcomeSoundId:sound,outcomeSoundAt:at})}else await cbUpdate({phase:"playing",claimUid:null,claimCard:null,claimAt:null,lastClaimUid:id,outcomeSoundId:sound,outcomeSoundAt:at})}
async function cbAdvance(){if(!cbHost||cbState.phase!=="award")throw Error("Only the host can advance the round.");await cbUpdate({phase:"playing",round:Math.min(3,(+cbState.round||1)+1),claimUid:null,claimCard:null,claimAt:null})}
async function cbReturnLobby(){if(!cbHost)throw Error("Only the host can return everyone to the lobby.");await cbUpdate({phase:"waiting",round:1,roundWinners:[],calls:[],claimUid:null,claimCard:null,winnerUid:null,winnerCard:null,lastClaimUid:null,outcomeSoundId:null,outcomeSoundAt:null})}
async function cbLeave(){if(cbRoom){if(cbHost)await cbUpdate({phase:"closed"});stopPresence();await remove(ref(db,"rooms/"+cbRoom+"/players/"+H.uid))}cbMain()}
CHIF.input.onClick(["data-cb", "data-cbhome"],async e=>{let home=e.target.closest("[data-cbhome]");if(home){e.preventDefault();e.stopImmediatePropagation();cbScreen="start";cbErr="";cbRender();return}let x=e.target.closest("[data-cb]");if(!x)return;e.preventDefault();e.stopImmediatePropagation();let a=x.dataset.cb;cbErr="";try{if(a==="main"){if(cbRoom&&!(await CHIF.ui.confirm(cbHost?"Leave and close this room for everyone?":"Leave this room?")))return;await cbLeave();return}if(a==="back"){if(cbScreen==="hostform"||cbScreen==="joinform"){cbScreen="start";cbRender();return}if(cbRoom){if((await CHIF.ui.confirm(cbHost?"Leave and close this room for everyone?":"Leave this room?")))await cbLeave();return}cbMain();return}if(a==="hostform"){H.resetInlineProfile();cbName="";cbMode="british";cbCardCount=1;cbScreen="hostform";cbRender();return}if(a==="joinform"){H.resetInlineProfile();cbName="";cbJoinCode="";cbCardCount=1;cbScreen="joinform";cbRender();return}if(a==="mode"){cbMode=x.dataset.v;cbRender();return}if(a==="create"){cbVoice=document.getElementById("cb-voice")?.checked??true;cbSounds=document.getElementById("cb-sounds")?.checked??true;cbAutoMark=document.getElementById("cb-auto")?.checked??true;cbAutoCall=document.getElementById("cb-auto-call")?.checked??true;cbCallPause=+(document.getElementById("cb-pause")?.value||5);await cbCreate();return}if(a==="join"){await cbJoin();return}if(a==="count"){if(cbRoom)await cbSetCount(+x.dataset.d);else{cbCardCount=Math.max(1,Math.min(4,cbCardCount+(+x.dataset.d)));cbRender()}return}if(a==="setmode"){if(!cbHost)throw Error("Only the host can select the Bingo mode.");cbMeta.classicMode=x.dataset.v;await update(ref(db,"rooms/"+cbRoom+"/meta"),{classicMode:cbMeta.classicMode});await cbUpdate({mode:cbMeta.classicMode});cbRender();return}if(a==="start"){if(!cbHost)throw Error("Only the host can start the game.");await cbStart();return}if(a==="next"){if(!cbHost)throw Error("Only the host calls the numbers.");await cbDraw();return}if(a==="mark"){await cbMark(+x.dataset.card,+x.dataset.cell);return}if(a==="bingo"){await cbCallBingo(+x.dataset.card);return}if(a==="check"){await cbCheckClaim();return}if(a==="advance"){await cbAdvance();return}if(a==="layout"){cbGridMode=x.dataset.v==="grid2"?"grid2":"stack";try{localStorage.setItem("cb_grid_mode_v1",cbGridMode)}catch(_){}cbRender();return}if(a==="sticky-tog"){cbStickyCalls=!cbStickyCalls;cbRender();return}if(a==="poss-tog"){cbShowPoss=!cbShowPoss;try{localStorage.setItem("cb_show_poss_v1",cbShowPoss?"1":"0")}catch(_){}cbRender();return}if(a==="left-tog"){cbShowLeft=!cbShowLeft;try{localStorage.setItem("cb_show_left_v1",cbShowLeft?"1":"0")}catch(_){}cbRender();return}if(a==="returnlobby"){await cbReturnLobby();return}}catch(q){cbErr=q.message||"Classic Bingo could not be updated.";cbRender()}},true);
CHIF.input.onInput(["#cb-code", "#id-name"],e=>{if(e.target.id==="id-name"&&(cbScreen==="hostform"||cbScreen==="joinform"))cbName=e.target.value;if(e.target.id==="cb-code"&&cbScreen==="joinform")cbJoinCode=e.target.value},true);
CHIF.input.onChange(["#cb-auto", "#cb-auto-call", "#cb-opt-left", "#cb-opt-poss", "#cb-pause", "#cb-room-auto", "#cb-room-auto-call", "#cb-room-pause", "#cb-room-sounds", "#cb-room-voice", "#cb-sounds", "#cb-voice"],e=>{if(e.target.id==="cb-opt-poss"){cbShowPoss=e.target.checked;try{localStorage.setItem("cb_show_poss_v1",cbShowPoss?"1":"0")}catch(_){}return}if(e.target.id==="cb-opt-left"){cbShowLeft=e.target.checked;try{localStorage.setItem("cb_show_left_v1",cbShowLeft?"1":"0")}catch(_){}return}if(e.target.id==="cb-voice")cbVoice=e.target.checked;if(e.target.id==="cb-sounds")cbSounds=e.target.checked;if(e.target.id==="cb-room-voice"&&cbHost){cbMeta.classicVoice=e.target.checked;update(ref(db,"rooms/"+cbRoom+"/meta"),{classicVoice:cbMeta.classicVoice}).catch(q=>{cbErr=q.message;cbRender()})}if(e.target.id==="cb-room-sounds"&&cbHost){cbMeta.classicSounds=e.target.checked;update(ref(db,"rooms/"+cbRoom+"/meta"),{classicSounds:cbMeta.classicSounds}).catch(q=>{cbErr=q.message;cbRender()})}if(e.target.id==="cb-auto")cbAutoMark=e.target.checked;if(e.target.id==="cb-room-auto"&&cbHost){cbMeta.classicAutoMark=e.target.checked;update(ref(db,"rooms/"+cbRoom+"/meta"),{classicAutoMark:cbMeta.classicAutoMark}).catch(q=>{cbErr=q.message;cbRender()})}if(e.target.id==="cb-auto-call")cbAutoCall=e.target.checked;if(e.target.id==="cb-room-auto-call"&&cbHost){cbMeta.classicAutoCall=e.target.checked;update(ref(db,"rooms/"+cbRoom+"/meta"),{classicAutoCall:cbMeta.classicAutoCall}).then(cbScheduleAuto).catch(q=>{cbErr=q.message;cbRender()})}if(e.target.id==="cb-pause")cbCallPause=+e.target.value;if(e.target.id==="cb-room-pause"&&cbHost){cbMeta.classicCallPause=+e.target.value;update(ref(db,"rooms/"+cbRoom+"/meta"),{classicCallPause:cbMeta.classicCallPause}).then(cbScheduleAuto).catch(q=>{cbErr=q.message;cbRender()})}},true);


  return {
    id: "bingo",
    kind: "bingo",
    title: "Bingo",
    open: (sub) => {
      if(sub === "classic" || sub === "classicBingo"){
        cbErr = ""; cbScreen = "start"; cbRender();
      } else {
        bScreen = "gate"; bErr = ""; bRender();
      }
    },
    onSync: async (code, isHost, extra) => {
      const sub = extra?.subgame || "bingo";
      const meta = extra?.meta || {};
      if(sub === "classic" || sub === "classicBingo"){
        if(!extra?.asSpectator && extra?.writeConfig){
          await set(ref(db, "rooms/" + code + "/classicConfig/" + H.uid), { cardCount: cbCardCount || 1 });
        }
        cbRoom = code; cbHost = isHost;
        return cbSync(code, isHost);
      }
      if(isHost){
        await bLoadLib();
        const chosen = new Set(Array.isArray(meta.enabled) ? meta.enabled : []);
        if(chosen.size) Object.keys(bLib).forEach(n => bEnabled[n] = chosen.has(n));
        bSize = +meta.size || 5;
        bSound = !!meta.sound;
      }
      bRoom = code; bHost = isHost;
      return bSync(code, isHost);
    },
    stopAll: () => {
      bStop(); cbStop();
      document.body.classList.remove("cb-grid-wide");
      bRoom = ""; bHost = false; bScreen = ""; bErr = "";
      cbRoom = ""; cbHost = false; cbScreen = ""; cbErr = "";
    },
    render: () => {
      if(cbScreen) cbRender();
      else if(bScreen) bRender();
    },
    getScreen: () => cbScreen || bScreen || "",
    getRoom: () => cbRoom || bRoom || "",
    isHost: () => Boolean(cbRoom ? cbHost : bHost),
    setError: (msg) => {
      if(cbScreen){ cbErr = msg; cbRender(); }
      else if(bScreen){ bErr = msg; bRender(); }
    },
    retrySync: () => {
      if(bRoom && bSyncErr){ bSyncErr = false; bSync(bRoom, bHost); return true; }
      if(cbRoom){
        if(cbSyncErr){ cbSyncErr = false; cbSync(cbRoom, cbHost); }
        else cbScheduleAuto();
        return true;
      }
      return false;
    },
    detectOnlineActivity: (rCode) => {
      if(bRoom === rCode) return { gameName: "Party Bingo", inLobby: bScreen === "lobby" };
      if(cbRoom === rCode) return { gameName: "Classic Bingo", inLobby: cbScreen === "lobby" };
      return null;
    }
  };

}
