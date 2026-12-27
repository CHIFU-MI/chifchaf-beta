/* ============================================================================
   CHIFCHAF Lazy Game Module — hotseat (Phase 12 · v243)
   Loaded on demand via CHIF.loader.load('hotseat')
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
// HOT SEAT — "THE GAME THAT'S ALL ABOUT YOU" (v123)
// Authentic Dyce Hot Seat Gameplay · Normal & 18+ After Dark · Online & Offline
// Uses existing Firebase paths (scState, wyrVotes, bgAction) — zero rule changes!
// ============================================================================
const HS_NORMAL_DECK=[
  "What is the first thing I'd do if I won the lottery?",
  "What job would I be absolutely horrible at?",
  "If I purchased my own island, what would I name it?",
  "What about me would surprise my grandma?",
  "What would I trade a kidney for?",
  "What is my most irrational fear?",
  "If I wrote a bestselling book about my life, what would the title be?",
  "What is the pettiest reason I have ever stopped talking to someone?",
  "What song do I secretly sing at full volume when nobody is around?",
  "If I were arrested, what would everyone assume I did?",
  "What is my toxic trait that I refuse to fix?",
  "What is the worst purchase I have ever made?",
  "If I could erase one trend from history forever, what would it be?",
  "What fictional villain do I secretly relate to the most?",
  "What is the most dramatic thing I've done for attention?",
  "What food could I eat every single day for a year without getting sick of it?",
  "What is the dumbest way I have ever injured myself?",
  "If I got a tattoo on my forehead for £100,000, what would it say?",
  "What reality TV show would I win effortlessly?",
  "What reality TV show would I get voted off first?",
  "What is the biggest lie I ever told my parents?",
  "What superpower would I definitely abuse for selfish reasons?",
  "What is my go-to excuse when I want to cancel plans?",
  "Who in this room would I trust least to drive my car?",
  "What is something I pretend to understand even though I have no clue?",
  "If I became Prime Minister for 24 hours, what is the first law I'd pass?",
  "What is my biggest ick in another person?",
  "What animal matches my energy the most?",
  "What is a skill I swear I'm great at, even though I'm definitely not?",
  "What would my ghost haunt people for after I die?",
  "What is the weirdest thing currently in my search history?",
  "If I had to survive a zombie apocalypse with one item from this room, what am I grabbing?",
  "What celebrity do I think I could beat in a fair fight?",
  "What is the most embarrassing phase I went through as a teenager?",
  "What is my guilty pleasure that I will defend to the death?",
  "If I could switch lives with anyone in this room for a week, who would it be?",
  "What is the worst advice I have ever given someone?",
  "What is one thing I always spend way too much money on?",
  "If my life had a warning label on it, what would it say?",
  "What is the longest I've gone without showering and why?",
  "What is something I secretly judge other people for?",
  "If I started a cult, what would we worship?",
  "What is my dream job if money didn't matter at all?",
  "What is the most awkward text I've ever sent to the wrong person?",
  "What movie makes me cry every single time?",
  "If I had a theme song that played every time I walked into a room, what would it be?",
  "What is the strangest talent I possess?",
  "What is the most chaotic thing I've done on holiday?",
  "If I could ban one word from the English language, which word is gone?",
  "What is the worst gift I have ever received?",
  "What is the quickest way to make me instantly angry?",
  "What is something I believed as a kid for way too long?",
  "If I were a billionaire, what ridiculously pointless thing would I buy first?",
  "What is my biggest flex that nobody ever asks me about?",
  "What is the most chaotic thing I've done at 3 AM?",
  "If I got stuck in a lift for 5 hours, who in this room would drive me insane first?",
  "What is my controversial food opinion that starts arguments?",
  "What is the most embarrassing thing I've ever done in front of a crush?",
  "If I opened a restaurant, what would it serve?",
  "What is my go-to karaoke song when I'm hyped?",
  "What is one chore I avoid until it becomes a crisis?",
  "What is the worst haircut I have ever had?",
  "If I could have dinner with any historical figure, who am I picking?",
  "What is something everyone loves that I secretly think is overrated?",
  "What is the most expensive thing I've accidentally broken?",
  "What would my last meal on Earth be?",
  "What is the weirdest compliment I've ever received?",
  "What is my biggest red flag when I'm hungry?",
  "If I had to move to another country tomorrow, where am I flying?",
  "What is something I swore I'd never do, then immediately did?",
  "What is the laziest thing I have ever done?",
  "What is my most prized possession?",
  "What is the funniest nickname I've ever been given?",
  "If I could instantly master one instrument or sport, what would it be?",
  "What is the worst date idea someone could pitch to me?",
  "What conspiracy theory do I low-key believe?",
  "What is the first thing I notice when I walk into someone's house?",
  "What would I do if I were invisible for just one hour?",
  "What is my biggest weakness at a buffet?",
  "If I were a flavor of crisps, what flavor would I be?",
  "What is the most ridiculous argument I've ever won?",
  "What app on my phone gets way too much screen time?",
  "What is something I always lose no matter how careful I am?",
  "If I got a billboard in the middle of London, what would I put on it?",
  "What is the worst excuse I've ever used to skip work or class?",
  "What is my ideal Sunday afternoon?",
  "What cartoon character am I basically a real-life version of?",
  "What is the most spontaneous thing I have ever done?",
  "What is a rule I break almost every single day?",
  "If I could relive one day of my life, what kind of day would it be?",
  "What is the pettiest hill I am willing to die on?",
  "What is something I'm secretly proud of surviving?",
  "What would I spend £10,000 on if I had to spend it all in one hour?",
  "What is the worst cooking disaster I've ever caused?",
  "What is a habit I picked up from my parents?",
  "What is the first thing I'd pack if I had 60 seconds to evacuate?",
  "What board game or video game turns me into an absolute menace?",
  "What is something that instantly puts me in a great mood?",
  "If I could delete one social media platform forever, which one goes?",
  "What is my most chaotic travel story?",
  "What is the weirdest dream I've ever had?",
  "If I had to teach a university course, what subject would I teach?",
  "What is the most dramatic reaction I've had to a tiny inconvenience?",
  "What is my unpopular opinion about movies or music?",
  "What is the funniest thing I've overheard in public?",
  "What is one thing I wish I were better at saying 'no' to?",
  "If I could talk to one species of animal, which one am I choosing?",
  "What is my ultimate comfort TV show?",
  "What is the most random fact I somehow have memorized?",
  "What is the first thing I'd check if I woke up 100 years in the future?"
];

const HS_ADULT_DECK=[
  "What has the power to make me instantly horny?",
  "What have I done that nobody else here has?",
  "What is my biggest turn-off in the bedroom?",
  "What is the wildest place I have ever hooked up or wanted to?",
  "What is the biggest secret I've kept from my family?",
  "What is my ultimate hall pass celebrity crush?",
  "What is the worst walk-of-shame story I have?",
  "What is the most chaotic thing I've done while drunk?",
  "What is a kink or fantasy I would never admit to my parents?",
  "What is the worst text I've ever sent to an ex at 2 AM?",
  "What is the quickest way to seduce me?",
  "What is my biggest red flag in relationships?",
  "What is the most unhinged thing I've done for someone I was attracted to?",
  "What is the worst kiss I have ever experienced?",
  "What would my OnlyFans niche be if I had to start one tomorrow?",
  "What is the dirtiest thought I've had in a totally inappropriate place?",
  "Who in this room would survive the longest on Love Island and why?",
  "What is the most embarrassing thing someone has walked in on me doing?",
  "What is the worst lie I've told on a dating app or first date?",
  "What is my go-to move when I'm trying to flirt?",
  "What is the most toxic thing an ex ever did to me?",
  "What is the most toxic thing I've ever done to an ex?",
  "What is a dealbreaker that makes me lose attraction instantly?",
  "What is the wildest night out I barely remember?",
  "What song belongs at the top of my bedroom playlist?",
  "What is the boldest thing I've ever slid into someone's DMs saying?",
  "What is the most questionable decision I've made after midnight?",
  "What is the funniest thing that's ever ruined the mood for me?",
  "What is my worst hangover horror story?",
  "What is the weirdest thing that weirdly turns me on?",
  "What is a secret crush I had that would shock everyone here?",
  "What is the fastest I have ever gotten the ick on a date?",
  "What is the most dramatic breakup or situationship I've survived?",
  "What is something I've done that would definitely get me cancelled?",
  "What is the riskiest text I've ever hit send on?",
  "What is my biggest double standard when it comes to dating?",
  "What is the most shameless thing I've done to get free drinks?",
  "What is the wildest truth I've ever confessed in Truth or Dare?",
  "What is the weirdest place I've ever woken up after a party?",
  "What is my most chaotic sneaky-link story?",
  "What is one thing I'd try in the bedroom if zero judgment existed?",
  "What is the worst excuse I've used to leave someone's house early?",
  "What is a body part or feature I'm immediately drawn to?",
  "What is the most unhinged stalker move I've pulled on social media?",
  "What is the naughtiest thing I've done at work or university?",
  "What is the dumbest thing I've ever bet money or pride on?",
  "What is my signature drunk personality?",
  "What is the worst pickup line that actually worked on me?",
  "What is something I pretend I'm totally innocent about?",
  "What is the most awkward morning-after moment I've ever had?",
  "What is a boundary I definitely broke when I was younger?",
  "What is the most chaotic group chat message I've ever sent?",
  "What is my worst habit when I'm jealous?",
  "What would my stripper name or stage persona be?",
  "What is the most outrageous thing I've lied about to look cool?",
  "What is the spiciest compliment someone could give me?",
  "What is the biggest mistake I've made while tipsy?",
  "What is the weirdest thing I've ever googled at 3 AM?",
  "What is the fastest I've ever fallen for someone?",
  "What is something I'd never forgive a partner for?",
  "What is the most chaotic thing I've done on a night out in town?",
  "What is a guilty pleasure I hope nobody finds on my phone?",
  "What is the worst ghosting I've ever done or received?",
  "What is the most reckless thing I've ever gotten away with?",
  "What is the funniest injury or mishap I've had during a hookup?",
  "What is the one thing I always judge on someone's dating profile?",
  "What is a secret habit I do when I'm completely alone?",
  "What is the wildest dare I actually went through with?",
  "What is the worst thing I've said out loud when I thought nobody could hear?",
  "What is my biggest weakness when someone is flirting with me?",
  "What is the most scandalous rumor that was ever spread about me?",
  "What is a romantic cliché I secretly love even though I mock it?",
  "What is the most awkward encounter I've had with an ex in public?",
  "What is the craziest thing I'd do for £1,000,000 cash right now?",
  "What is the most unhinged thing I've spent money on while drunk?",
  "What is my biggest pet peeve in bed?",
  "What is the worst advice my friends ever talked me into following?",
  "What is a confession I've never told anyone in this room until tonight?",
  "What is the most dramatic thing I've done after a breakup?",
  "What is the weirdest thing I've been caught doing?",
  "What is my favorite kind of tension before a first kiss?",
  "What is the most shameless thing I've done to get someone's attention?",
  "What is the worst hangover cure I've ever tried?",
  "What is something that instantly makes someone 10× more attractive to me?",
  "What is the most chaotic house party memory I have?",
  "What is the pettiest revenge I've ever gotten on someone?",
  "What is my biggest secret talent nobody knows about?",
  "What is the worst thing I've ever texted to the wrong chat?",
  "What is the boldest outfit I've ever worn out?",
  "What is the most embarrassing nickname a partner ever called me?",
  "What is one thing I'd delete from my past if I had a time machine?",
  "What is the wildest lie I told to get out of trouble?",
  "What is my ultimate late-night craving?",
  "What is the most awkward thing a parent has ever asked me?",
  "What is a totally innocent thing that I somehow find attractive?",
  "What is the worst club or bar night I've ever survived?",
  "What is the cheekiest thing I've ever stolen as a souvenir?",
  "What is my biggest turn-on that isn't physical at all?",
  "What is the most unhinged thing I've done on a first date?",
  "What is the worst secret I accidentally spilled?",
  "What is my absolute limit on a night out?",
  "What is the most chaotic Uber or taxi ride I've ever had?",
  "What is a roleplay or fantasy scenario I'd secretly enjoy?",
  "What is the fastest way to ruin a date with me?",
  "What is the wildest thing I've done while house-sitting or home alone?",
  "What is the most brutally honest opinion I usually keep to myself?",
  "What is the funniest thing I've ever cried over while drunk?",
  "What is the most seductive skill someone can have?",
  "What is the worst thing I've done out of pure boredom?",
  "What is the one story about me my friends always bring up to embarrass me?"
];

const HS_INSP_HINTS=[
  "Think about their funniest habit or catchphrase!",
  "Go for something slightly dramatic — sounds just like them.",
  "Mention their favorite food, show, or inside joke!",
  "Keep it short, punchy & specific (3–8 words work best!).",
  "Match how they actually text — punctuation & vibe!"
];

const HS_AV_COLS=["#ef4444","#f59e0b","#10b981","#3b82f6","#a855f7","#ec4899","#06b6d4","#84cc16","#f97316","#6366f1","#14b8a6","#e11d48"];

var hsScreen="",hsErr="",hsHowOpen=false;
let hsOffNames=["Player 1","Player 2","Player 3","Player 4"];
let hsOffDeck="normal",hsOffTurns=1,hsOffTimer=0,hsOffSeatBonus=true,hsOffReadMode="flip";
let hsCustomQs=[];
let hsOff=null;
let hsDraftAns="",hsDraftCustom="",hsCustomOpen=false,hsOwnQMode=false,hsOwnQTxt="";

var hsRoom="",hsHost=false,hsOnMeta={},hsOnPlayers={},hsOnState={},hsUn=[];
let hsOnDeck="normal",hsOnTurns=1,hsOnTimer=60,hsOnSeatBonus=true,hsOnReadMode="flip";
let hsOnJoinCode="",hsOnBusy=false;
let hsOnMyAns="",hsOnMyVote=null,hsOnAnsSent=false,hsOnVoteSent=false;
let hsOnTimerIv=null,hsOffTimerIv=null;

const hsR=p=>ref(db,"rooms/"+hsRoom+"/"+p);
function hsStopTimers(){
  if(hsOnTimerIv){clearInterval(hsOnTimerIv);hsOnTimerIv=null}
  if(hsOffTimerIv){clearInterval(hsOffTimerIv);hsOffTimerIv=null}
}
function hsStopAll(){
  hsStopTimers();try{tvPartyClearClasses()}catch(_){}
  hsUn.forEach(u=>{try{u()}catch(_){}});
  hsUn=[];
  hsRoom="";hsHost=false;hsOnMeta={};hsOnPlayers={};hsOnState={};
  hsOnMyAns="";hsOnMyVote=null;hsOnAnsSent=false;hsOnVoteSent=false;
}
function hsClose(){
  hsStopAll();
  hsOff=null;hsScreen="";hsErr="";hsHowOpen=false;hsCustomOpen=false;
  clearSession();stopPresence();
  CHIF.nav.goHome();
}
function hsOpenGame(){
  if(typeof hsStopAll==="function")hsStopAll();
  hsOff=null;hsErr="";hsHowOpen=false;hsCustomOpen=false;
  if(typeof chifIsFamilySafe==="function"&&chifIsFamilySafe()){hsOffDeck="normal";hsOnDeck="normal"}
  hsScreen="hub";
  window.CHIF_SFX?.play("modal");
  hsRender();
}
function hsShuf(arr){return CHIF.utils.shuffle(arr);}
function hsBuildDeck(mode,customList){
  const safe=(typeof chifIsFamilySafe==="function"&&chifIsFamilySafe());
  const eff=safe?"normal":mode;
  let pool=[];
  if(eff==="normal")pool=HS_NORMAL_DECK.map(q=>({q,adult:false}));
  else if(eff==="adult")pool=HS_ADULT_DECK.map(q=>({q,adult:true}));
  else pool=[...HS_NORMAL_DECK.map(q=>({q,adult:false})),...HS_ADULT_DECK.map(q=>({q,adult:true}))];
  if(typeof chifPreferTranslated==="function")pool=chifPreferTranslated(pool,x=>x.q);
  (customList||[]).forEach(q=>{const t=String(q||"").trim();if(t)pool.push({q:t,adult:false,custom:true})});
  return hsShuf(pool);
}
function hsDraw3(deck,usedSet){
  let avail=deck.filter(x=>!usedSet.has(x.q));
  if(avail.length<3){usedSet.clear();avail=[...deck]}
  return hsShuf(avail).slice(0,3);
}
function hsMount(body){
  const isTvNow=Boolean(hsRoom&&(hsScreen==="on-lobby"||hsScreen==="on-play")&&hsIsTvScreen());
  const isCtrlNow=Boolean(hsRoom&&hsScreen==="on-play"&&hsIsTvOnlyCtrl());
  tvPartyApplyClasses(isTvNow,isCtrlNow);
  const key="hs:"+hsScreen+(hsRoom?(":"+(hsOnState.phase||"")+":"+(hsOnState.round||0)):(hsOff?(":"+hsOff.phase+":"+hsOff.round+":"+hsOff.turnIdx):""));
  renderToApp(key,
    '<div class="row b-page-head">'
      +'<button type="button" class="ib" data-hs="back" aria-label="Back">‹</button>'
      +'<h2 class="hs-font" style="letter-spacing:1px"><span style="color:#ef4444">H</span>OT SEAT</h2>'
      +'<span style="flex:1"></span>'
      +'<button type="button" class="chip" style="padding:7px 11px;font-size:13px" data-hs="how-open">? Rules</button>'
      +'<button type="button" class="chip" data-hs="home">'+(hsRoom?'Leave':'Home')+'</button>'
    +'</div>'
    +'<div class="b-flow">'
      +(hsErr?'<div class="idg-error">'+bgEsc(hsErr)+'</div>':'')
      +body
    +'</div>'
    +(hsHowOpen?hsRulesModalHtml():'')
    +(hsCustomOpen?hsCustomModalHtml():'')
    +'<p class="idg-small" style="text-align:center;margin-top:12px">CHIFCHAF <b style="color:#ef4444">v243</b> · '+BUILD+'</p>'
  );
}
function hsRulesModalHtml(){
  if(typeof H.chifLang!=="undefined"&&H.chifLang==="fa"){
    return '<div class="idg-modal" data-hs="how-close" data-i18n-skip="1"><div class="idg-modal-box hs-font">'
      +'<div class="row"><h2>🪑 آموزش بازی صندلی داغ</h2><span style="flex:1"></span><button type="button" class="chip" data-hs="how-close">بستن</button></div>'
      +'<div class="dx-rules-grid">'
      +'<div class="dx-rule-step"><span class="dx-rule-num" style="background:#ef4444;color:#fff">۱</span><div><b>نشستن روی صندلی داغ</b><div class="idg-small">در هر دور یک نفر روی صندلی داغ می‌نشیند، از بین ۳ کارت سؤال یکی را انتخاب می‌کند و با صدای بلند می‌خواند.</div></div></div>'
      +'<div class="dx-rule-step"><span class="dx-rule-num" style="background:#ef4444;color:#fff">۲</span><div><b>جای او جواب بده!</b><div class="idg-small">نفر روی صندلی داغ جواب واقعی خودش را می‌نویسد. بقیه بازیکنان طوری جواب می‌نویسند که انگار جای او هستند تا دیگران را گول بزنند!</div></div></div>'
      +'<div class="dx-rule-step"><span class="dx-rule-num" style="background:#ef4444;color:#fff">۳</span><div><b>خواندن جواب‌ها و حدس زدن</b><div class="idg-small">همه جواب‌ها ناشناس قاطی و خوانده می‌شوند. حالا بقیه باید حدس بزنند کدام جواب مال خود نفر روی صندلی داغ بوده!</div></div></div>'
      +'<div class="dx-rule-step"><span class="dx-rule-num" style="background:#ef4444;color:#fff">۴</span><div><b>امتیازدهی</b><div class="idg-small"><b>+۲ امتیاز</b> برای حدس درست جواب واقعی · <b>+۱ امتیاز</b> به ازای هر نفری که با جواب جعلی تو گول بخورد!</div></div></div>'
      +'</div>'
      +'<button type="button" class="hs-btn-red" data-hs="how-close">فهمیدم — منو بشون روی صندلی داغ!</button>'
      +'</div></div>';
  }
  return '<div class="idg-modal" data-hs="how-close"><div class="idg-modal-box hs-font">'
    +'<div class="row"><h2>🪑 How to Play <span style="color:#ef4444">H</span>ot Seat</h2><span style="flex:1"></span><button type="button" class="chip" data-hs="how-close">Close</button></div>'
    +'<div class="dx-rules-grid">'
      +'<div class="dx-rule-step"><span class="dx-rule-num" style="background:#ef4444;color:#fff">1</span><div><b>Take the Hot Seat</b><div class="idg-small">Each round, one player sits under the spotlight. They draw <b>3 Question Cards</b> and secretly pick <b>1</b> (or write their own!).</div></div></div>'
      +'<div class="dx-rule-step"><span class="dx-rule-num" style="background:#ef4444;color:#fff">2</span><div><b>Pretend to Be Them!</b><div class="idg-small">The Hot Seat player writes their <b>real answer</b>. Everyone else writes a fake answer <b>pretending to be the Hot Seat player</b> to fool the group!</div></div></div>'
      +'<div class="dx-rule-step"><span class="dx-rule-num" style="background:#ef4444;color:#fff">3</span><div><b>Dramatic Readout &amp; Guess</b><div class="idg-small">All answers are shuffled anonymously. The Hot Seat player flips &amp; reads every card aloud while everyone else votes on which answer is the <b>real one</b>!</div></div></div>'
      +'<div class="dx-rule-step"><span class="dx-rule-num" style="background:#ef4444;color:#fff">4</span><div><b>Official Dyce Scoring</b><div class="idg-small"><b>+2 pts</b> if you guess the Hot Seat player’s real answer.<br><b>+1 pt</b> for every friend you fool into picking your decoy!<br><b>+1 pt</b> optional Hot Seat Bonus if at least one friend knows you.</div></div></div>'
    +'</div>'
    +'<button type="button" class="hs-btn-red" data-hs="how-close">Got It — Put Me in the Hot Seat!</button>'
  +'</div></div>';
}
function hsCustomModalHtml(){
  return '<div class="idg-modal" data-hs="custom-close"><div class="idg-modal-box hs-font">'
    +'<div class="row"><h2>✍️ Custom Questions ('+hsCustomQs.length+')</h2><span style="flex:1"></span><button type="button" class="chip" data-hs="custom-close">Done</button></div>'
    +'<p class="idg-small" style="margin:6px 0 10px">Write inside-joke questions from the Hot Seat player’s point of view (using <b>“I” / “me” / “my”</b>).</p>'
    +'<div class="row"><input id="hs-custom-inp" value="'+bgEsc(hsDraftCustom)+'" placeholder="e.g. What is the dumbest thing I did last summer?"><button type="button" class="chip on" data-hs="custom-add">+ Add</button></div>'
    +'<div style="max-height:220px;overflow-y:auto;margin-top:8px">'
      +(hsCustomQs.length?hsCustomQs.map((q,i)=>'<div class="sc-custom-item"><span>'+bgEsc(q)+'</span><button type="button" class="chip" style="padding:4px 8px;font-size:12px" data-hs="custom-del" data-i="'+i+'">✕</button></div>').join(""):
      '<p class="idg-small" style="text-align:center">No custom questions yet — add your first inside joke above!</p>')
    +'</div>'
  +'</div></div>';
}
function hsDeckPickerHtml(cur,prefix){
  const safe=(typeof chifIsFamilySafe==="function"&&chifIsFamilySafe());
  const eff=safe?"normal":cur;
  return '<div class="hs-deck-grid">'
    +'<button type="button" class="hs-deck-btn d-normal '+(eff==="normal"?'on':'')+'" data-hs="'+prefix+'-deck" data-v="normal"><span class="hs-deck-tag">ALL AGES</span><b>🪑 Normal Edition</b><small>'+HS_NORMAL_DECK.length+' hilarious family &amp; friends cards</small></button>'
    +'<button type="button" class="hs-deck-btn d-adult '+(eff==="adult"?'on':'')+'" '+(safe?'disabled':'')+' data-hs="'+prefix+'-deck" data-v="adult"><span class="hs-deck-tag">'+(safe?'🔒 LOCKED':'18+ SPICY')+'</span><b>🔥 18+ After Dark</b><small>'+HS_ADULT_DECK.length+' wild, unfiltered adult cards</small></button>'
    +'<button type="button" class="hs-deck-btn d-mix '+(eff==="mix"?'on':'')+'" '+(safe?'disabled':'')+' data-hs="'+prefix+'-deck" data-v="mix"><span class="hs-deck-tag">'+(safe?'🔒 LOCKED':'220+ CARDS')+'</span><b>⚡ Mix Both</b><small>Classic + 18+ chaos shuffled together</small></button>'
  +'</div>';
}

// ---------- OFFLINE PASS & PLAY ENGINE ----------
function hsStartOffline(){
  const clean=hsOffNames.map((n,i)=>String(n||"").trim()||("Player "+(i+1)));
  if(clean.length<3){hsErr="Hot Seat needs at least 3 players so someone can bluff!";hsRender();return}
  const unique=[];
  clean.forEach((nm)=>{
    let x=nm,k=2;
    while(unique.includes(x)){x=nm+" "+k;k++}
    unique.push(x);
  });
  const deck=hsBuildDeck(hsOffDeck,hsCustomQs);
  const used=new Set();
  const draw=hsDraw3(deck,used);
  const scores={},stats={};
  unique.forEach(n=>{scores[n]=0;stats[n]={guessed:0,fooled:0,known:0,funny:0}});
  hsOff={
    players:unique,
    deckMode:hsOffDeck,
    deck,used,
    totalRounds:unique.length*(+hsOffTurns||1),
    round:1,
    seatIdx:0,
    phase:"seat-shield",
    draw,
    curQ:null,
    answers:{},
    order:[],
    turnIdx:0,
    votes:{},
    funnyCardIdx:-1,
    roundPts:{},
    scores,stats,
    hof:[],
    seatBonus:hsOffSeatBonus,
    readMode:hsOffReadMode,
    timerSec:+hsOffTimer||0,
    timerLeft:0
  };
  hsDraftAns="";hsOwnQMode=false;hsOwnQTxt="";hsErr="";
  hsScreen="off-play";
  window.CHIF_SFX?.play("dxChime");
  hsRender();
}
function hsOffStartTimer(){
  hsStopTimers();
  if(!hsOff||!hsOff.timerSec||hsOff.phase!=="answer")return;
  hsOff.timerLeft=hsOff.timerSec;
  hsOffTimerIv=setInterval(()=>{
    if(!hsOff||hsOff.phase!=="answer"){hsStopTimers();return}
    hsOff.timerLeft=Math.max(0,hsOff.timerLeft-1);
    const el=document.getElementById("hs-off-clock");
    if(el){el.textContent="⏱ "+hsOff.timerLeft+"s";el.classList.toggle("crit",hsOff.timerLeft<=10)}
    if(hsOff.timerLeft<=0){
      hsStopTimers();
      window.CHIF_SFX?.play("alarm");
    }
  },1000);
}
function hsOffScoreRound(){
  const g=hsOff;
  const seatName=g.players[g.seatIdx];
  const rPts={};
  g.players.forEach(p=>rPts[p]=0);
  const realIdx=g.order.findIndex(c=>c.isReal);
  let correctCnt=0;
  Object.entries(g.votes).forEach(([voter,cIdx])=>{
    const card=g.order[cIdx];
    if(!card)return;
    if(card.isReal){
      rPts[voter]=(rPts[voter]||0)+2;
      g.stats[voter].guessed++;
      correctCnt++;
    }else if(card.author&&card.author!==voter){
      rPts[card.author]=(rPts[card.author]||0)+1;
      g.stats[card.author].fooled++;
    }
  });
  if(g.seatBonus&&correctCnt>0){
    rPts[seatName]=(rPts[seatName]||0)+1;
    g.stats[seatName].known+=correctCnt;
  }
  g.players.forEach(p=>{g.scores[p]=(g.scores[p]||0)+(rPts[p]||0)});
  g.roundPts=rPts;
  let bestDecoy=null,bestCnt=0;
  g.order.forEach((c,ci)=>{
    if(c.isReal)return;
    const cnt=Object.values(g.votes).filter(v=>v===ci).length;
    if(cnt>bestCnt){bestCnt=cnt;bestDecoy={author:c.author,text:c.text,fooled:cnt}}
  });
  g.hof.push({
    round:g.round,seat:seatName,q:g.curQ.q,adult:Boolean(g.curQ.adult),
    realText:g.order[realIdx]?.text||"",correctCnt,bestDecoy
  });
  g.phase="reveal";
  window.CHIF_SFX?.play("dramaticReveal");
}

// ---------- ONLINE MULTIPLAYER ENGINE ----------
function hsTvUid(){return String(hsOnMeta?.tvUid||"")}
function hsIsTvScreen(){return Boolean(hsRoom&&hsTvUid()&&H.uid===hsTvUid())}
function hsIsTvOnlyCtrl(){return Boolean(hsRoom&&hsTvUid()&&H.uid!==hsTvUid()&&(hsOnMeta?.tvFocus||"tv-only")==="tv-only")}
function hsOnIds(){
  const raw=Array.isArray(hsOnState.order)&&hsOnState.phase&&hsOnState.phase!=="waiting"?hsOnState.order:Object.keys(hsOnPlayers||{});
  return raw.filter(id=>hsOnPlayers&&hsOnPlayers[id]&&id!==hsTvUid());
}
function hsOnName(id){return hsOnPlayers?.[id]?.name||"Player"}
function hsOnPhoto(id){return hsOnPlayers?.[id]?.photo||""}

async function hsOnCreate(){
  if(!H.uid)throw Error("Connecting to Firebase… try again in a second.");
  const p=await getProfile();
  let code=CHIF.utils.roomCode();
  while((await get(ref(db,"rooms/"+code+"/meta"))).exists()){
    code=CHIF.utils.roomCode();
  }
  const safe=(typeof chifIsFamilySafe==="function"&&chifIsFamilySafe());
  const deckMode=safe?"normal":hsOnDeck;
  const autoTv=typeof chifIsTvDevice==="function"&&chifIsTvDevice();
  const meta={hostUid:H.uid,gameType:"hotseat",deck:deckMode,turns:+hsOnTurns||1,timer:+hsOnTimer||0,seatBonus:hsOnSeatBonus,readMode:hsOnReadMode,tvUid:autoTv?H.uid:"",tvFocus:"tv-only",createdAt:Date.now()};
  await set(ref(db,"rooms/"+code+"/meta"),meta);
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),{name:p.name,photo:p.photo,joinedAt:Date.now()});
  await set(ref(db,"rooms/"+code+"/scState"),{
    phase:"waiting",round:0,totalRounds:0,order:[H.uid],scores:{[H.uid]:0},
    deck:deckMode,turns:+hsOnTurns||1,timer:+hsOnTimer||0,seatBonus:hsOnSeatBonus,readMode:hsOnReadMode,
    customQs:[...hsCustomQs],hof:[],actionSeq:1
  });
  hsRoom=code;hsHost=true;
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("hotseat",code,true,p);
  await hsOnSync(code,true);
}
async function hsOnJoin(codeRaw){
  if(!H.uid)throw Error("Connecting to Firebase… try again in a second.");
  const code=String(codeRaw||hsOnJoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  if(code.length!==7)throw Error("Enter the 7-character room code.");
  const p=await getProfile();
  const mSnap=await get(ref(db,"rooms/"+code+"/meta"));
  if(!mSnap.exists()||mSnap.val()?.gameType!=="hotseat")throw Error("No Hot Seat room found with that code.");
  const m=mSnap.val();
  if(m.deck==="adult"&&typeof chifIsFamilySafe==="function"&&chifIsFamilySafe())throw Error("This 18+ Hot Seat room is blocked by Family-Safe / Child Mode.");
  const stSnap=await get(ref(db,"rooms/"+code+"/scState"));
  const st=stSnap.val()||{};
  if(st.phase==="closed")throw Error("That Hot Seat room has closed.");
  const pSnap=await get(ref(db,"rooms/"+code+"/players"));
  const pls=pSnap.val()||{};
  const isHost=m.hostUid===H.uid;
  const already=Boolean(pls[H.uid]);
  if(st.phase&&st.phase!=="waiting"&&!isHost&&!already)throw Error("That Hot Seat game has already started.");
  const _hsTv=String(m.tvUid||"");
  if(Object.keys(pls).filter(k=>k!==_hsTv).length>=12&&!already)throw Error("That Hot Seat room is full (max 12 players).");
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),{name:p.name,photo:p.photo,joinedAt:Date.now()});
  hsRoom=code;hsHost=isHost;
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("hotseat",code,isHost,p);
  await hsOnSync(code,isHost);
}

let hsHostDeckCache=[],hsHostUsedSet=new Set(),hsHostAnsMap={},hsHostVoteMap={},hsHostSecretRealKey="";
function hsSyncOnTimer(){
  hsStopTimers();
  const st=hsOnState||{};
  if(st.phase!=="answer"||!st.deadlineAt)return;
  hsOnTimerIv=setInterval(()=>{
    const rem=Math.max(0,Math.ceil(((+hsOnState.deadlineAt||0)-Date.now())/1000));
    const el=document.getElementById("hs-on-clock");
    if(el){el.textContent="⏱ "+rem+"s";el.classList.toggle("crit",rem<=10)}
    if(rem<=0){
      hsStopTimers();
      if(hsHost&&hsOnState.phase==="answer")hsHostAdvanceToReadout();
    }
  },400);
}

async function hsOnSync(code,isHost){
  hsStopAll();
  hsRoom=code;hsHost=isHost;hsErr="";
  let watchedRnd=0,ansUnsub=null,voteUnsub=null;

  hsUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    hsOnMeta=s.val()||{};
    if(!s.exists()){clearSession();stopPresence();hsStopAll();hsScreen="hub";hsErr="The Hot Seat room closed.";hsRender();return}
    hsHost=hsOnMeta.hostUid===H.uid;
    queueDraw("hs",hsRender);
  }));
  hsUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    hsOnPlayers=chifActivePlayersMap(s.val());
    queueDraw("hs",hsRender);
  }));
  hsUn.push(onValue(ref(db,"rooms/"+code+"/scState"),async s=>{
    const prev=hsOnState||{};
    const st=s.val()||{};
    hsOnState=st;
    if(st.phase==="closed"){
      clearSession();stopPresence();hsStopAll();
      hsScreen="hub";hsErr="The host closed the Hot Seat room.";hsRender();return;
    }
    if(st.phase==="waiting"||!st.phase){hsScreen="on-lobby";hsStopTimers();queueDraw("hs",hsRender);return}
    hsScreen="on-play";

    const rnd=+st.round||1;
    if(rnd!==watchedRnd){
      watchedRnd=rnd;
      hsOnMyAns="";hsOnMyVote=null;hsOnAnsSent=false;hsOnVoteSent=false;hsOwnQMode=false;hsOwnQTxt="";
      try{
        const myA=await get(hsR("wyrVotes/a"+rnd+"/"+H.uid));
        if(myA.exists()&&myA.val()?.text){hsOnMyAns=myA.val().text;hsOnAnsSent=true}
        const myV=await get(hsR("wyrVotes/v"+rnd+"/"+H.uid));
        if(myV.exists()&&myV.val()?.cardIdx!==undefined){hsOnMyVote=+myV.val().cardIdx;hsOnVoteSent=true}
      }catch(_){}
      hsHostAnsMap={};hsHostVoteMap={};
      if(ansUnsub){try{ansUnsub()}catch(_){}}
      if(voteUnsub){try{voteUnsub()}catch(_){}}
      ansUnsub=onValue(hsR("wyrVotes/a"+rnd),snap=>{
        hsHostAnsMap=snap.val()||{};
        if(hsOnState.phase==="answer"&&hsRoom){
          chifFailoverRun("hs_a:"+code,hsIsTvScreen(),hsHost,async()=>{
            if(hsOnState.phase!=="answer")return;
            const ids=hsOnIds();
            const submitted=ids.filter(id=>hsHostAnsMap[id]?.text);
            if(submitted.length!==(hsOnState.ansUids||[]).length)update(hsR("scState"),{ansUids:submitted}).catch(()=>{});
            if(ids.length>=3&&submitted.length>=ids.length)await hsHostAdvanceToReadout();
          });
        }
      });
      voteUnsub=onValue(hsR("wyrVotes/v"+rnd),snap=>{
        hsHostVoteMap=snap.val()||{};
        if(hsOnState.phase==="vote"&&hsRoom){
          chifFailoverRun("hs_v:"+code,hsIsTvScreen(),hsHost,async()=>{
            if(hsOnState.phase!=="vote")return;
            const ids=hsOnIds();
            const guessers=ids.filter(id=>id!==hsOnState.seatUid);
            const voted=guessers.filter(id=>hsHostVoteMap[id]&&hsHostVoteMap[id].cardIdx!==undefined);
            if(voted.length!==(hsOnState.voteUids||[]).length)update(hsR("scState"),{voteUids:voted}).catch(()=>{});
            if(guessers.length>0&&voted.length>=guessers.length)await hsHostRevealRound();
          });
        }
      });
      hsUn.push(ansUnsub,voteUnsub);
    }

    if(st.phase!==prev.phase){
      if(st.phase==="answer"){window.CHIF_SFX?.play("dxChime");hsSyncOnTimer();}
      else{hsStopTimers();}
      if(st.phase==="readout"||st.phase==="vote")window.CHIF_SFX?.play("indFlip");
      if(st.phase==="reveal")window.CHIF_SFX?.play("dramaticReveal");
      if(st.phase==="finished"){
        window.CHIF_SFX?.play("win");
        if(typeof chifRewardFromScoreMap==="function"&&st.scores){
          chifRewardFromScoreMap("hs_"+code+"_"+(st.finishedAt||st.round||1),st.scores,hsOnIds(),"Hot Seat");
        }
      }
    }
    queueDraw("hs",hsRender);
  }));

  hsUn.push(onValue(ref(db,"rooms/"+code+"/bgAction"),s=>{
    const act=s.val();
    if(!act||!hsRoom)return;
    chifFailoverRun("hs_act:"+code,act.from===H.uid||hsIsTvScreen(),hsHost,()=>hsHostHandleAction(act));
  }));
  hsScreen="on-lobby";
  hsRender();
}

async function hsHostStartGame(){
  if(!hsHost||!hsRoom)return;
  const ids=hsOnIds();
  if(ids.length<3){hsErr="Need at least 3 players to start Hot Seat!";hsRender();return}
  const order=hsShuf(ids);
  const deckMode=hsOnState.deck||hsOnMeta.deck||"normal";
  const customQs=Array.isArray(hsOnState.customQs)?hsOnState.customQs:hsCustomQs;
  hsHostDeckCache=hsBuildDeck(deckMode,customQs);
  hsHostUsedSet=new Set();
  const draw=hsDraw3(hsHostDeckCache,hsHostUsedSet);
  const scores={},stats={};
  order.forEach(id=>{scores[id]=0;stats[id]={guessed:0,fooled:0,known:0,funny:0}});
  const turns=+hsOnState.turns||+hsOnMeta.turns||1;
  hsHostAnsMap={};hsHostVoteMap={};hsHostSecretRealKey="";
  await update(hsR("scState"),{
    phase:"pick",round:1,totalRounds:order.length*turns,
    order,seatIdx:0,seatUid:order[0],
    draw,curQ:null,cards:[],ansUids:[],voteUids:[],
    revealedVotes:{},roundPts:{},funnyCardIdx:-1,
    scores,stats,hof:[],deadlineAt:0,actionSeq:(+hsOnState.actionSeq||1)+1
  });
}

async function hsHostAdvanceToReadout(){
  if(!hsRoom||hsOnState.phase!=="answer")return;
  const st=hsOnState;
  const seatUid=st.seatUid;
  const ids=hsOnIds();
  const rawCards=[];
  ids.forEach(id=>{
    const txt=String(hsHostAnsMap[id]?.text||"").trim();
    if(txt){
      rawCards.push({author:id,text:txt,isReal:id===seatUid});
    }
  });
  if(!rawCards.some(c=>c.isReal)){
    rawCards.push({author:seatUid,text:"(Ran out of time in the Hot Seat! 😅)",isReal:true});
  }
  const shuffled=hsShuf(rawCards);
  const realIdx=shuffled.findIndex(c=>c.isReal);
  hsHostSecretRealKey=JSON.stringify(shuffled);
  const autoFlipAll=(st.readMode==="all");
  const pubCards=shuffled.map((c,i)=>({
    idx:i,text:c.text,flipped:autoFlipAll,
    ownTag:btoa(unescape(encodeURIComponent(c.author+":"+st.round))).slice(0,14)
  }));
  await update(hsR("scState"),{
    phase:autoFlipAll?"vote":"readout",
    cards:pubCards,
    voteUids:[],
    realIdxHidden:realIdx>=0?true:false,
    deadlineAt:0,
    actionSeq:(+st.actionSeq||1)+1
  });
}

async function hsHostRevealRound(){
  if(!hsRoom||hsOnState.phase!=="vote")return;
  const st=hsOnState;
  let fullCards=[];
  try{fullCards=JSON.parse(hsHostSecretRealKey||"[]")}catch(_){}
  if(!fullCards.length){
    fullCards=(st.cards||[]).map(pc=>{
      const hit=Object.entries(hsHostAnsMap||{}).find(([,v])=>String(v?.text||"").trim()===pc.text);
      const auth=hit?hit[0]:st.seatUid;
      return {author:auth,text:pc.text,isReal:auth===st.seatUid};
    });
  }
  const ids=hsOnIds();
  const scores={...(st.scores||{})};
  const stats=JSON.parse(JSON.stringify(st.stats||{}));
  ids.forEach(id=>{if(!stats[id])stats[id]={guessed:0,fooled:0,known:0,funny:0}});
  const rPts={};ids.forEach(id=>rPts[id]=0);
  const revealedVotes={};
  let correctCnt=0;
  Object.entries(hsHostVoteMap||{}).forEach(([voter,vObj])=>{
    if(voter===st.seatUid)return;
    const ci=+vObj?.cardIdx;
    if(!Number.isFinite(ci)||!fullCards[ci])return;
    revealedVotes[voter]=ci;
    const card=fullCards[ci];
    if(card.isReal){
      rPts[voter]=(rPts[voter]||0)+2;
      stats[voter].guessed=(+stats[voter].guessed||0)+1;
      correctCnt++;
    }else if(card.author&&card.author!==voter){
      rPts[card.author]=(rPts[card.author]||0)+1;
      if(stats[card.author])stats[card.author].fooled=(+stats[card.author].fooled||0)+1;
    }
  });
  if(st.seatBonus!==false&&correctCnt>0){
    rPts[st.seatUid]=(rPts[st.seatUid]||0)+1;
    if(stats[st.seatUid])stats[st.seatUid].known=(+stats[st.seatUid].known||0)+correctCnt;
  }
  ids.forEach(id=>{scores[id]=(+scores[id]||0)+(rPts[id]||0)});
  const pubRevCards=fullCards.map((c,i)=>({idx:i,text:c.text,author:c.author,isReal:c.isReal,flipped:true}));
  let bestDecoy=null,bestCnt=0;
  fullCards.forEach((c,ci)=>{
    if(c.isReal)return;
    const cnt=Object.values(revealedVotes).filter(v=>v===ci).length;
    if(cnt>bestCnt){bestCnt=cnt;bestDecoy={authorName:hsOnName(c.author),text:c.text,fooled:cnt}}
  });
  const realCard=fullCards.find(c=>c.isReal);
  const hof=[...(Array.isArray(st.hof)?st.hof:[]),{
    round:st.round,seatName:hsOnName(st.seatUid),q:st.curQ?.q||"",adult:Boolean(st.curQ?.adult),
    realText:realCard?.text||"",correctCnt,bestDecoy
  }];
  await update(hsR("scState"),{
    phase:"reveal",
    cards:pubRevCards,
    revealedVotes,roundPts:rPts,scores,stats,hof,funnyCardIdx:-1,
    actionSeq:(+st.actionSeq||1)+1
  });
}

async function hsHostNextRound(){
  if(!hsRoom)return;
  const st=hsOnState;
  const order=hsOnIds();
  if((+st.round||1)>=(+st.totalRounds||order.length)){
    await update(hsR("scState"),{phase:"finished",finishedAt:Date.now(),actionSeq:(+st.actionSeq||1)+1});
    return;
  }
  const nextRnd=(+st.round||1)+1;
  const nextSeatIdx=((+st.seatIdx||0)+1)%order.length;
  const deckMode=st.deck||hsOnMeta.deck||"normal";
  if(!hsHostDeckCache.length)hsHostDeckCache=hsBuildDeck(deckMode,st.customQs||[]);
  const draw=hsDraw3(hsHostDeckCache,hsHostUsedSet);
  hsHostAnsMap={};hsHostVoteMap={};hsHostSecretRealKey="";
  await update(hsR("scState"),{
    phase:"pick",round:nextRnd,seatIdx:nextSeatIdx,seatUid:order[nextSeatIdx],
    draw,curQ:null,cards:[],ansUids:[],voteUids:[],
    revealedVotes:{},roundPts:{},funnyCardIdx:-1,deadlineAt:0,
    actionSeq:(+st.actionSeq||1)+1
  });
}

async function hsHostHandleAction(act){
  if(!hsRoom||!act)return;
  await remove(hsR("bgAction")).catch(()=>{});
  const st=hsOnState||{};
  if(act.type==="pick-q"&&st.phase==="pick"&&(act.byUid===st.seatUid||act.byUid===hsOnMeta.hostUid)){
    const qObj=act.qObj;
    if(!qObj||!qObj.q)return;
    hsHostUsedSet.add(qObj.q);
    const tSec=+st.timer||0;
    await update(hsR("scState"),{
      phase:"answer",curQ:qObj,ansUids:[],
      deadlineAt:tSec>0?(Date.now()+tSec*1000):0,
      actionSeq:(+st.actionSeq||1)+1
    });
    return;
  }
  if(act.type==="redraw"&&st.phase==="pick"&&(act.byUid===st.seatUid||act.byUid===hsOnMeta.hostUid)){
    const deckMode=st.deck||hsOnMeta.deck||"normal";
    if(!hsHostDeckCache.length)hsHostDeckCache=hsBuildDeck(deckMode,st.customQs||[]);
    const draw=hsDraw3(hsHostDeckCache,hsHostUsedSet);
    await update(hsR("scState"),{draw,actionSeq:(+st.actionSeq||1)+1});
    return;
  }
  if(act.type==="flip-card"&&st.phase==="readout"&&(act.byUid===st.seatUid||act.byUid===hsOnMeta.hostUid)){
    const cards=(st.cards||[]).map((c,i)=>i===+act.idx?{...c,flipped:true}:c);
    const allOpen=cards.every(c=>c.flipped);
    await update(hsR("scState"),{
      cards,
      phase:allOpen?"vote":"readout",
      actionSeq:(+st.actionSeq||1)+1
    });
    return;
  }
  if(act.type==="flip-all"&&st.phase==="readout"&&(act.byUid===st.seatUid||act.byUid===hsOnMeta.hostUid)){
    const cards=(st.cards||[]).map(c=>({...c,flipped:true}));
    await update(hsR("scState"),{cards,phase:"vote",actionSeq:(+st.actionSeq||1)+1});
    return;
  }
  if(act.type==="crown-funny"&&st.phase==="reveal"&&(act.byUid===st.seatUid||act.byUid===hsOnMeta.hostUid)){
    const ci=+act.idx;
    if(st.cards?.[ci]&&!st.cards[ci].isReal){
      const stats=JSON.parse(JSON.stringify(st.stats||{}));
      const prevCi=+st.funnyCardIdx;
      if(prevCi>=0&&st.cards[prevCi]?.author&&stats[st.cards[prevCi].author]){
        stats[st.cards[prevCi].author].funny=Math.max(0,(+stats[st.cards[prevCi].author].funny||0)-1);
      }
      const auth=st.cards[ci].author;
      if(auth&&stats[auth])stats[auth].funny=(+stats[auth].funny||0)+1;
      await update(hsR("scState"),{funnyCardIdx:ci,stats,actionSeq:(+st.actionSeq||1)+1});
    }
    return;
  }
  if(act.type==="next-round"&&st.phase==="reveal"&&(act.byUid===hsOnMeta.hostUid||act.byUid===st.seatUid)){
    await hsHostNextRound();
  }
}

function hsSendAction(payload){
  if(hsHost)return hsHostHandleAction({...payload,byUid:H.uid,ts:Date.now()});
  return set(hsR("bgAction"),{...payload,byUid:H.uid,ts:Date.now()});
}

// ---------- SHARED RENDER HELPERS (SCOREBOARD, PODIUM, AWARDS, HALL OF FAME) ----------
function hsSuperlativesHtml(playersList,statsMap,nameFn){
  const pickTop=(k)=>{
    let best=null,val=0;
    playersList.forEach(p=>{const v=+statsMap?.[p]?.[k]||0;if(v>val){val=v;best=p}});
    return best?{name:nameFn(best),val}:null;
  };
  const mr=pickTop("guessed"),mb=pickTop("fooled"),ob=pickTop("known"),cf=pickTop("funny");
  const cards=[
    mr?{ico:"🧠",lbl:"MIND READER",name:mr.name,sub:mr.val+" real answer"+(mr.val===1?"":"s")+" spotted"}:null,
    mb?{ico:"🎭",lbl:"MASTER BLUFFER",name:mb.name,sub:"Fooled "+mb.val+" friend"+(mb.val===1?"":"s")}:null,
    ob?{ico:"📖",lbl:"OPEN BOOK",name:ob.name,sub:ob.val+" guessed them right"}:null,
    cf?{ico:"😂",lbl:"CROWD FAVORITE",name:cf.name,sub:cf.val+" funniest decoy"+(cf.val===1?"":"s")}:null
  ].filter(Boolean);
  if(!cards.length)return "";
  return '<div class="tod-awards-grid">'+cards.map(c=>'<div class="tod-award" style="background:#16161d;border-color:rgba(255,255,255,.18)"><span>'+c.ico+'</span><small style="color:#ef4444">'+c.lbl+'</small><b>'+bgEsc(c.name)+'</b><em>'+bgEsc(c.sub)+'</em></div>').join("")+'</div>';
}
function hsHofHtml(hofList){
  if(!Array.isArray(hofList)||!hofList.length)return "";
  return '<div class="sec" style="background:#121218;border-color:rgba(255,255,255,.16)">'
    +'<h3 style="color:#fde047"><span>🏆 Best Answers Hall of Fame</span><span>'+hofList.length+' rounds</span></h3>'
    +'<div style="display:flex;flex-direction:column;gap:8px;max-height:310px;overflow-y:auto">'
    +hofList.map(h=>'<div class="hs-hof-card">'
      +'<div style="display:flex;justify-content:space-between;gap:6px;font-size:10.5px;font-weight:950;color:#f87171;text-transform:uppercase"><span>ROUND '+h.round+' · '+bgEsc(h.seat||h.seatName)+'</span>'+(h.adult?'<span>🔥 18+</span>':'')+'</div>'
      +'<b>“'+bgEsc(h.q)+'”</b>'
      +'<p>✓ Real Answer: “'+bgEsc(h.realText)+'”</p>'
      +(h.bestDecoy?'<div style="font-size:12px;color:#fde68a">🎭 Top Bluff ('+bgEsc(h.bestDecoy.author||h.bestDecoy.authorName)+', fooled '+h.bestDecoy.fooled+'): “'+bgEsc(h.bestDecoy.text)+'”</div>':'')
    +'</div>').join("")
    +'</div></div>';
}

// ---------- MASTER RENDERER ----------
function hsRender(){
  if(!hsScreen)return;
  const art=window.CHIF_ART;
  const safe=(typeof chifIsFamilySafe==="function"&&chifIsFamilySafe());

  if(hsScreen==="hub"){
    const heroThumb=(art&&art.isReady("hotseat"))?('<div class="hs-hero-thumb">'+art.imgHtml("hotseat","","Hot Seat")+'</div>'):'<div class="hs-hero-thumb" style="display:grid;place-items:center;font-size:38px">🪑</div>';
    hsMount(
      '<div class="hs-hero">'+heroThumb+'<div class="hs-hero-copy">'
        +'<small>THE GAME THAT’S ALL ABOUT YOU</small>'
        +'<b><em>H</em>OT SEAT</b>'
        +'<p>One player sits under the spotlight. Everyone else writes an answer <b>pretending to be them</b>. Can you spot the real answer — or fool your friends?</p>'
      +'</div></div>'
      +'<button type="button" class="hs-mode-btn m-on" data-hs="on-create-form"><span class="hs-mode-ico">🌐</span><div><b>Host Online Room</b><small>Play on your own phones · Secret answers, live spotlight flip &amp; voting (3–12 players)</small></div></button>'
      +'<button type="button" class="hs-mode-btn m-off" data-hs="on-join-form"><span class="hs-mode-ico">🔗</span><div><b>Join Online Room</b><small>Enter a 7-letter room code to take your seat</small></div></button>'
      +'<button type="button" class="hs-mode-btn m-off" data-hs="off-setup"><span class="hs-mode-ico">📱</span><div><b>Pass &amp; Play (1 Phone)</b><small>Offline party mode with privacy shields — Normal &amp; 18+ After Dark decks!</small></div></button>'
      +'<div class="sec" style="background:#14141a;border-color:rgba(255,255,255,.16)">'
        +'<h3 style="color:#f4f4f5"><span>🃏 Included Decks</span><span style="color:#ef4444">220+ Official-Style Cards</span></h3>'
        +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12.5px">'
          +'<div style="padding:10px;border-radius:12px;background:#1c1c24;border:1px solid #3f3f46"><b style="color:#fff">🪑 Normal Edition</b><div class="idg-small">'+HS_NORMAL_DECK.length+' clean, funny, friend-roasting questions</div></div>'
          +'<div style="padding:10px;border-radius:12px;background:#261015;border:1px solid rgba(239,68,68,.4)"><b style="color:#fca5a5">🔥 18+ After Dark</b><div class="idg-small">'+(safe?'Locked by Family-Safe Mode':(HS_ADULT_DECK.length+' wild, spicy late-night questions'))+'</div></div>'
        +'</div>'
      +'</div>'
    );
    return;
  }

  if(hsScreen==="on-create"||hsScreen==="on-join"){
    const isCreate=hsScreen==="on-create";
    hsMount(
      '<div class="sec hs-font" style="background:#14141a;border-color:rgba(255,255,255,.18)">'
        +'<h3 style="color:#fff"><span>'+(isCreate?'🌐 Host Hot Seat Room':'🔗 Join Hot Seat Room')+'</span></h3>'
        +profileFieldHtml()
        +(isCreate?(
          '<div style="margin-top:12px"><label class="idg-small" style="display:block;margin-bottom:6px;font-weight:850;color:#e4e4e7">DECK EDITION</label>'+hsDeckPickerHtml(hsOnDeck,"on")+'</div>'
          +'<div style="margin-top:12px"><label class="idg-small" style="display:block;margin-bottom:6px;font-weight:850;color:#e4e4e7">TURNS IN THE HOT SEAT (PER PLAYER)</label>'
          +'<div class="chips">'+[1,2,3].map(n=>'<button type="button" class="chip '+(hsOnTurns===n?'on':'')+'" data-hs="on-turns" data-v="'+n+'">'+n+' Turn'+(n===1?'':'s')+' Each</button>').join("")+'</div></div>'
          +'<div style="margin-top:12px"><label class="idg-small" style="display:block;margin-bottom:6px;font-weight:850;color:#e4e4e7">ANSWER TIMER</label>'
          +'<div class="chips">'+[[0,"No Timer"],[45,"45s"],[60,"60s"],[90,"90s"]].map(([v,l])=>'<button type="button" class="chip '+(hsOnTimer===v?'on':'')+'" data-hs="on-timer" data-v="'+v+'">'+l+'</button>').join("")+'</div></div>'
          +'<div style="margin-top:12px"><label class="idg-small" style="display:block;margin-bottom:6px;font-weight:850;color:#e4e4e7">DRAMATIC READOUT MODE</label>'
          +'<div class="chips"><button type="button" class="chip '+(hsOnReadMode==="flip"?'on':'')+'" data-hs="on-read" data-v="flip">🃏 Flip 1-by-1 (Read Aloud)</button><button type="button" class="chip '+(hsOnReadMode==="all"?'on':'')+'" data-hs="on-read" data-v="all">⚡ Reveal All Together</button></div></div>'
          +'<label class="b-person" style="margin-top:12px;background:#1c1c24;border-color:#3f3f46"><input type="checkbox" id="hs-on-bonus" '+(hsOnSeatBonus?'checked':'')+'><span>Hot Seat Bonus (+1 pt if someone knows you)</span></label>'
          +'<button type="button" class="hs-btn-dark" style="margin-top:8px" data-hs="custom-open">✍️ Custom Questions ('+hsCustomQs.length+')</button>'
          +'<button type="button" class="hs-btn-red" style="margin-top:10px" data-hs="on-create-go" '+(hsOnBusy?'disabled':'')+'>'+(hsOnBusy?'Creating Room…':'🔥 Create Hot Seat Room')+'</button>'
        ):(
          '<label class="idg-field idg-code-entry" style="margin-top:10px">Room Code<input id="hs-join-code" maxlength="7" value="'+bgEsc(hsOnJoinCode)+'" placeholder="7-LETTER CODE" autocomplete="off"></label>'
          +'<button type="button" class="hs-btn-red" style="margin-top:10px" data-hs="on-join-go" '+(hsOnBusy?'disabled':'')+'>'+(hsOnBusy?'Joining…':'🪑 Join Hot Seat Room')+'</button>'
        ))
      +'</div>'
    );
    return;
  }

  if(hsScreen==="on-lobby"){
    const ids=Object.keys(hsOnPlayers||{});
    const dk=hsOnState.deck||hsOnMeta.deck||"normal";
    const dkTxt=dk==="adult"?"🔥 18+ After Dark":(dk==="mix"?"⚡ Normal + 18+ Mix":"🪑 Normal Edition");
    hsMount(
      '<div class="hs-arena '+(dk==="adult"?'is-adult':'')+'">'
        +'<div class="hs-hud"><span class="hs-logo-pill"><em>H</em>OT SEAT LOBBY</span><span class="hs-round-pill">'+dkTxt+'</span></div>'
        +'<div style="text-align:center;padding:8px 0">'
          +'<small style="font-size:10.5px;font-weight:950;letter-spacing:2px;color:#a1a1aa">ROOM CODE</small>'
          +'<div class="idg-code" style="margin:6px 0;color:#fff;border-color:rgba(239,68,68,.55);background:#121218">'+bgEsc(hsRoom)+'</div>'
          +'<small style="color:#d4d4d8">Share this code · Players can join from Universal Quick Join or Hot Seat</small>'
        +'</div>'
        +tvPartyLobbyCardHtml({prefix:"hs",isHost:hsHost,meta:hsOnMeta,playersMap:hsOnPlayers,nameFn:hsOnName,activeIds:ids})
        +'<div class="sec" style="margin:0;background:#14141b;border-color:rgba(255,255,255,.15)">'
          +'<h3 style="color:#f4f4f5"><span>Seated Players ('+ids.length+'/12)</span><span>Need 3+</span></h3>'
          +tvPartyLobbyRowHtml("hs",hsTvUid(),hsOnPlayers,hsOnName,hsHost)
          +ids.map((id,i)=>{
            const pl=hsOnPlayers[id]||{};
            const isH=id===hsOnMeta.hostUid;
            const tvBtn=hsHost&&!hsTvUid()?'<button type="button" class="tv-assign-btn" data-hs="tv-set" data-v="'+bgEsc(id)+'">📺 TV</button>':'';
            return '<div class="idg-player" style="background:#1c1c24;border-color:#3f3f46">'
              +(pl.photo?'<img class="idg-avatar" style="width:42px;height:42px" src="'+bgEsc(pl.photo)+'">':'<div class="hs-seat-av" style="width:42px;height:42px;font-size:16px;background:'+HS_AV_COLS[i%HS_AV_COLS.length]+';border-color:#fff">'+bgEsc((pl.name||"P")[0].toUpperCase())+'</div>')
              +'<b style="flex:1;min-width:0">'+bgEsc(pl.name||"Player")+(id===H.uid?' (You)':'')+'</b>'
              +(isH?'<span class="pill" style="background:#ef4444;color:#fff;font-size:11px;font-weight:900">HOST</span>':'')
              +tvBtn
            +'</div>';
          }).join("")
        +'</div>'
        +(hsHost?(
          '<div class="sec" style="margin:0;background:#14141b;border-color:rgba(255,255,255,.15)">'
            +'<h3 style="color:#e4e4e7"><span>Host Controls</span></h3>'
            +hsDeckPickerHtml(dk,"lobby")
            +'<div class="row" style="margin-top:8px"><button type="button" class="hs-btn-dark" data-hs="custom-open">✍️ Custom Qs ('+(hsOnState.customQs?.length||0)+')</button></div>'
          +'</div>'
          +'<button type="button" class="hs-btn-red" data-hs="on-start" '+(ids.length<3?'disabled':'')+'>'+(ids.length<3?'Waiting for '+(3-ids.length)+' more player(s)…':'🔥 Put Someone in the Hot Seat!')+'</button>'
        ):'<div class="cah-wait-box">Waiting for host to start the interrogation…</div>')
      +'</div>'
    );
    return;
  }

  if(hsScreen==="on-play"){
    const st=hsOnState||{};
    const ids=hsOnIds();
    const seatUid=st.seatUid||ids[0]||"";
    const iAmSeat=(seatUid===H.uid);
    const dk=st.deck||"normal";
    const scoreStrip='<div class="hs-sstrip">'+ids.map((id,i)=>{
      const ph=hsOnPhoto(id);
      const isS=id===seatUid;
      const done=(st.phase==="answer"&&(st.ansUids||[]).includes(id))||(st.phase==="vote"&&!isS&&(st.voteUids||[]).includes(id));
      return '<div class="hs-spod '+(isS?'in-seat ':'')+(done?'done':'')+'">'
        +'<span class="hs-spod-av" style="background:'+HS_AV_COLS[i%HS_AV_COLS.length]+'">'+(ph?'<img src="'+bgEsc(ph)+'">':bgEsc(hsOnName(id)[0].toUpperCase()))+'</span>'
        +'<span>'+bgEsc(hsOnName(id))+(isS?' 🪑':'')+'</span>'
        +'<span class="hs-spod-pts">'+(+st.scores?.[id]||0)+'</span>'
      +'</div>';
    }).join("")+'</div>';

    const seatAv=hsOnPhoto(seatUid);
    const seatBanner='<div class="hs-seat-banner">'
      +'<div class="hs-seat-av">'+(seatAv?'<img src="'+bgEsc(seatAv)+'">':bgEsc(hsOnName(seatUid)[0].toUpperCase()))+'</div>'
      +'<div class="hs-seat-copy"><small>🔥 IN THE HOT SEAT</small><b>'+bgEsc(hsOnName(seatUid))+(iAmSeat?' (That’s YOU!)':'')+'</b><span>'
        +(st.phase==="pick"?'Drawing 3 question cards…':(st.phase==="answer"?(iAmSeat?'Write your REAL answer!':'Write an answer pretending to be '+hsOnName(seatUid)+'!'):(st.phase==="readout"?'Flip & read each anonymous answer aloud!':(st.phase==="vote"?(iAmSeat?'Watch your friends try to spot your real answer!':'Vote for '+hsOnName(seatUid)+'’s REAL answer!'):'The spotlight reveals all!'))))
      +'</span></div></div>';

    let clockHtml="";
    if(st.phase==="answer"&&st.deadlineAt){
      const rem=Math.max(0,Math.ceil(((+st.deadlineAt)-Date.now())/1000));
      clockHtml='<span id="hs-on-clock" class="hs-timer-pill '+(rem<=10?'crit':'')+'">⏱ '+rem+'s</span>';
    }
    const hud='<div class="hs-hud"><span class="hs-logo-pill"><em>H</em>OT SEAT</span><span class="hs-round-pill">Round '+(st.round||1)+' / '+(st.totalRounds||ids.length)+'</span>'+clockHtml+'</div>';

    if(hsIsTvScreen()&&st.phase!=="finished"){
      const q=st.curQ||{q:""};
      const topbar=tvPartyTopbarHtml({
        ico:"🪑",title:"HOT SEAT · Round "+(st.round||1)+"/"+(st.totalRounds||ids.length),
        sub:"In The Hot Seat: "+hsOnName(seatUid),
        pillsHtml:(clockHtml||"")+'<span class="tvp-pill gold">ROOM '+bgEsc(hsRoom)+'</span>',
        prefix:"hs",meta:hsOnMeta,isHost:hsHost
      });
      if(st.phase==="pick"){
        hsMount('<div class="tvp-stage th-hs">'+topbar+scoreStrip+seatBanner
          +'<div class="tvp-hero-banner"><small>DRAWING 3 QUESTION CARDS</small><h2>🪑 '+bgEsc(hsOnName(seatUid))+' is picking a question on their phone…</h2><p>Get ready to pretend to be <b>'+bgEsc(hsOnName(seatUid))+'</b>!</p></div></div>');
        return;
      }
      if(st.phase==="answer"){
        const ansUids=st.ansUids||[];
        const slots='<div class="tvp-slots-grid">'+ids.map(id=>tvPartySlotCardHtml({
          name:hsOnName(id)+(id===seatUid?" 🪑":""),photo:hsOnPhoto(id),
          locked:ansUids.includes(id),special:id===seatUid,short:true,
          backCls:"bk-hs",backIco:"🪑",backBrand:"HOT SEAT",lockLbl:"LOCKED IN",
          emptyIco:"✍️",emptyLbl:id===seatUid?"Real Answer…":"Writing Bluff…"
        })).join("")+'</div>';
        hsMount('<div class="tvp-stage th-hs">'+topbar+scoreStrip
          +'<div class="hs-qcard '+(q.adult?'is-adult':'')+'"><div class="hs-qcard-txt">'+bgEsc(q.q)+'</div><span class="hs-qcard-badge '+(q.adult?'adult':'')+'">'+(q.adult?'🔥 18+':'🪑 '+bgEsc(hsOnName(seatUid))+'’S QUESTION')+'</span><span class="hs-qcard-stamp"><em>H</em>OT SEAT</span></div>'
          +slots
          +(hsHost&&ansUids.length>=2?'<button type="button" class="hs-btn-dark" style="max-width:380px;margin:0 auto" data-hs="on-force-readout">⏭ Advance to Readout ('+ansUids.length+'/'+ids.length+')</button>':'')
          +'</div>');
        return;
      }
      if(st.phase==="readout"||st.phase==="vote"){
        const cards=Array.isArray(st.cards)?st.cards:[];
        const guessers=ids.filter(id=>id!==seatUid);
        const vUids=st.voteUids||[];
        const cardsHtml='<div class="hs-ans-list">'+cards.map((c,i)=>{
          const ltr=String.fromCharCode(65+i);
          if(st.phase==="readout"&&!c.flipped){
            return '<div class="tvp-card-back bk-hs" style="min-height:118px;aspect-ratio:auto"><span class="tvp-back-ico" style="font-size:26px">🃏</span><span class="tvp-back-brand">CARD '+ltr+'</span><span class="tvp-back-lock">FACE DOWN</span></div>';
          }
          return '<div class="hs-acard tvp-flip-in"><span class="hs-acard-ltr">'+ltr+'</span><div class="hs-acard-txt">“'+bgEsc(c.text)+'”</div></div>';
        }).join("")+'</div>';
        const vRail=st.phase==="vote"?('<div class="tvp-tv-score-rail">'+guessers.map(id=>'<span class="tvp-tv-spod'+(vUids.includes(id)?' done':'')+'">'+(vUids.includes(id)?'🔒 ':'⏳ ')+bgEsc(hsOnName(id))+'</span>').join("")+'</div>'):'';
        hsMount('<div class="tvp-stage th-hs">'+topbar+scoreStrip
          +'<div class="hs-qcard '+(q.adult?'is-adult':'')+'"><div class="hs-qcard-txt">'+bgEsc(q.q)+'</div><span class="hs-qcard-stamp"><em>H</em>OT SEAT</span></div>'
          +'<div style="text-align:center;font-size:16px;font-weight:900;color:#fde047">'+(st.phase==="readout"?('🎤 '+bgEsc(hsOnName(seatUid))+' is flipping & reading each card aloud!'):('🎯 Vote on your phone for '+bgEsc(hsOnName(seatUid))+'’s REAL answer! ('+vUids.length+'/'+guessers.length+')'))+'</div>'
          +cardsHtml+vRail
          +(hsHost&&st.phase==="readout"?'<button type="button" class="hs-btn-white" style="max-width:380px;margin:0 auto" data-hs="on-flip-all">⚡ Flip All &amp; Open Voting</button>':'')
          +(hsHost&&st.phase==="vote"&&vUids.length>0?'<button type="button" class="hs-btn-red" style="max-width:380px;margin:0 auto" data-hs="on-force-reveal">🔓 Reveal Now</button>':'')
          +'</div>');
        return;
      }
      if(st.phase==="reveal"){
        const cards=Array.isArray(st.cards)?st.cards:[];
        const votes=st.revealedVotes||{};
        const funnyCi=+st.funnyCardIdx;
        const isLast=(+st.round||1)>=(+st.totalRounds||ids.length);
        hsMount('<div class="tvp-stage th-hs">'+topbar+scoreStrip
          +'<div class="hs-qcard '+(q.adult?'is-adult':'')+'"><div class="hs-qcard-txt">'+bgEsc(q.q)+'</div><span class="hs-qcard-stamp"><em>H</em>OT SEAT</span></div>'
          +'<div class="hs-ans-list">'+cards.map((c,i)=>{
            const ltr=String.fromCharCode(65+i);
            const voters=Object.entries(votes).filter(([,v])=>+v===i).map(([vid])=>vid);
            return '<div class="hs-acard tvp-flip-in '+(c.isReal?'is-real':(voters.length?'is-decoy-hit':''))+'"><span class="hs-acard-ltr">'+ltr+'</span><div class="hs-acard-txt">“'+bgEsc(c.text)+'”</div>'
              +'<div class="hs-acard-meta"><span>By <b>'+bgEsc(hsOnName(c.author))+'</b></span><span style="display:flex;gap:5px">'+(c.isReal?'<span class="hs-tag-real">✓ REAL ANSWER</span>':'')+(!c.isReal&&voters.length?'<span class="hs-tag-fool">🎭 +'+voters.length+' FOOLED</span>':'')+(funnyCi===i?'<span class="hs-tag-funny">😂 FUNNIEST</span>':'')+'</span></div>'
              +(voters.length?'<div class="hs-vchips">'+voters.map(vid=>'<span class="hs-vchip '+(c.isReal?'ok':'fooled')+'">'+bgEsc(hsOnName(vid))+'</span>').join("")+'</div>':'')+'</div>';
          }).join("")+'</div>'
          +(hsHost?'<button type="button" class="hs-btn-red" style="max-width:400px;margin:0 auto" data-hs="on-next">'+(isLast?'🏆 Show Final Podium':'🔥 Next Player in Hot Seat →')+'</button>':'')
          +'</div>');
        return;
      }
    }

    if(hsIsTvOnlyCtrl()&&st.phase!=="finished"){
      const ctrlBar=tvPartyCtrlBarHtml("🪑","Hot Seat · R"+(st.round||1),(+st.scores?.[H.uid]||0)+" pts");
      if(st.phase==="answer"&&hsOnAnsSent){
        hsMount('<div class="hs-arena">'+ctrlBar+'<div class="tvp-ctrl-locked"><span>🪑</span><b>Answer Placed Face-Down on TV!</b><p>“'+bgEsc(hsOnMyAns)+'”<br>Look up at the TV ('+(st.ansUids||[]).length+'/'+ids.length+' locked in).</p></div>'+(hsHost&&(st.ansUids||[]).length>=2?'<button type="button" class="hs-btn-dark" data-hs="on-force-readout">⏭ Advance to Readout</button>':'')+'</div>');
        return;
      }
      if(st.phase==="readout"){
        const cards=Array.isArray(st.cards)?st.cards:[];
        hsMount('<div class="hs-arena">'+ctrlBar
          +((iAmSeat||hsHost)
            ?('<div style="text-align:center;font-size:13px;font-weight:850;color:#fde047">🎤 Tap each card to flip it live on the TV &amp; read aloud!</div>'
              +'<div class="tvp-ctrl-pad">'+cards.map((c,i)=>{const ltr=String.fromCharCode(65+i);return '<button type="button" class="tvp-ctrl-vbtn'+(c.flipped?' sel':'')+'" '+(c.flipped?'disabled':'data-hs="on-flip" data-i="'+i+'"')+'><strong>Card '+ltr+'</strong><small>'+(c.flipped?'✓ Flipped on TV':'Tap to Flip')+'</small></button>'}).join("")+'</div>'
              +'<button type="button" class="hs-btn-white" data-hs="on-flip-all">⚡ Flip All &amp; Open Voting</button>')
            :'<div class="tvp-ctrl-locked"><span>🎤</span><b>Look at the TV!</b><p>'+bgEsc(hsOnName(seatUid))+' is flipping &amp; reading each answer aloud.</p></div>')
          +'</div>');
        return;
      }
      if(st.phase==="vote"){
        const cards=Array.isArray(st.cards)?st.cards:[];
        const myOwnTag=btoa(unescape(encodeURIComponent(H.uid+":"+st.round))).slice(0,14);
        hsMount('<div class="hs-arena">'+ctrlBar
          +(iAmSeat
            ?'<div class="tvp-ctrl-locked"><span>🪑</span><b>Keep a Poker Face!</b><p>Everyone is looking at the TV and voting for your real answer.</p></div>'
            :(hsOnVoteSent
              ?'<div class="tvp-ctrl-locked"><span>🎯</span><b>Vote Locked on Card '+String.fromCharCode(65+(+hsOnMyVote||0))+'!</b><p>Watch the TV for the Spotlight Reveal…</p></div>'
              :'<div class="tvp-ctrl-pad">'+cards.map((c,i)=>{const ltr=String.fromCharCode(65+i),isMine=(c.ownTag===myOwnTag);return '<button type="button" class="tvp-ctrl-vbtn'+(isMine?' own':'')+'" '+(isMine?'disabled':'data-hs="on-vote" data-i="'+i+'"')+'><strong>Card '+ltr+'</strong><small>'+(isMine?'Your Bluff':bgEsc(c.text))+'</small></button>'}).join("")+'</div>'))
          +(hsHost&&(st.voteUids||[]).length>0?'<button type="button" class="hs-btn-dark" data-hs="on-force-reveal">🔓 Reveal Now</button>':'')
          +'</div>');
        return;
      }
    }

    if(st.phase==="pick"){
      const draw=Array.isArray(st.draw)?st.draw:[];
      let body="";
      if(iAmSeat){
        body='<div style="text-align:center;font-size:13.5px;font-weight:800;color:#e4e4e7">Pick 1 of these 3 cards to answer (or redraw / write your own):</div>'
          +'<div class="hs-draw-grid">'+draw.map((c,idx)=>'<button type="button" class="hs-pick-card" data-hs="on-pick" data-i="'+idx+'"><b>'+bgEsc(c.q)+'</b>'
            +'<span class="hs-qcard-badge '+(c.adult?'adult':'')+'">'+(c.adult?'🔥 18+':(c.custom?'✍️ Custom':'🪑 Normal'))+'</span>'
            +'<span class="hs-qcard-stamp"><em>H</em>OT SEAT</span></button>').join("")+'</div>'
          +(hsOwnQMode?(
            '<div class="hs-ans-box"><input id="hs-ownq-inp" value="'+bgEsc(hsOwnQTxt)+'" placeholder="Write your own question using I / me / my…">'
            +'<div class="row" style="margin:0"><button type="button" class="hs-btn-red" data-hs="on-ownq-go">Use My Question</button><button type="button" class="hs-btn-dark" style="width:auto" data-hs="ownq-cancel">Cancel</button></div></div>'
          ):(
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'
              +'<button type="button" class="hs-btn-dark" data-hs="on-redraw">↻ Redraw 3 Cards</button>'
              +'<button type="button" class="hs-btn-dark" data-hs="ownq-open">✍️ Write My Own</button>'
            +'</div>'
          ));
      }else{
        body='<div class="hs-shield"><div style="font-size:44px">🪑✨</div><h3 style="margin:0;color:#fff">'+bgEsc(hsOnName(seatUid))+' is picking a question…</h3><p class="idg-small" style="margin:0">Get ready to think like '+bgEsc(hsOnName(seatUid))+' and write a convincing bluff!</p></div>';
      }
      hsMount('<div class="hs-arena '+(dk==="adult"?'is-adult':'')+'">'+hud+scoreStrip+seatBanner+body+'</div>');
      return;
    }

    if(st.phase==="answer"){
      const q=st.curQ||{q:""};
      const doneCnt=(st.ansUids||[]).length;
      const pct=ids.length?Math.round(doneCnt*100/ids.length):0;
      const hint=HS_INSP_HINTS[(+st.round||1)%HS_INSP_HINTS.length];
      hsMount(
        '<div class="hs-arena '+(q.adult?'is-adult':'')+'">'+hud+scoreStrip+seatBanner
        +'<div class="hs-qcard '+(q.adult?'is-adult':'')+'"><div class="hs-qcard-txt">'+bgEsc(q.q)+'</div><span class="hs-qcard-badge '+(q.adult?'adult':'')+'">'+(q.adult?'🔥 18+ AFTER DARK':'🪑 HOT SEAT')+'</span><span class="hs-qcard-stamp"><em>H</em>OT SEAT</span></div>'
        +(hsOnAnsSent?(
          '<div class="cah-wait-box"><b style="color:#4ade80;font-size:16px">✓ Answer Locked In!</b><div class="idg-small" style="margin:5px 0">“'+bgEsc(hsOnMyAns)+'”</div><div class="idg-small">Waiting for others… ('+doneCnt+' / '+ids.length+' ready)</div><div class="nhie-progress" style="margin-top:8px"><div style="width:'+pct+'%"></div></div></div>'
        ):(
          '<div class="hs-ans-box">'
            +'<div style="font-size:13px;font-weight:900;color:'+(iAmSeat?'#4ade80':'#fde047')+'">'+(iAmSeat?'🎯 Write YOUR real honest answer:':'🎭 Pretend you ARE '+bgEsc(hsOnName(seatUid))+' — write how they’d answer:')+'</div>'
            +'<textarea id="hs-ans-inp" maxlength="160" placeholder="'+(iAmSeat?'Type your real answer…':'Type a bluff that sounds just like '+bgEsc(hsOnName(seatUid))+'…')+'">'+bgEsc(hsOnMyAns)+'</textarea>'
            +'<div style="font-size:11.5px;color:#a1a1aa">💡 '+bgEsc(hint)+'</div>'
            +'<button type="button" class="hs-btn-red" data-hs="on-submit-ans">🔒 Lock In Answer</button>'
          +'</div>'
        ))
        +(hsHost&&doneCnt>=2?'<button type="button" class="hs-btn-dark" data-hs="on-force-readout">⏭ Advance to Readout ('+doneCnt+'/'+ids.length+' answered)</button>':'')
        +'</div>'
      );
      return;
    }

    if(st.phase==="readout"){
      const q=st.curQ||{q:""};
      const cards=Array.isArray(st.cards)?st.cards:[];
      const flippedCnt=cards.filter(c=>c.flipped).length;
      hsMount(
        '<div class="hs-arena '+(q.adult?'is-adult':'')+'">'+hud+scoreStrip+seatBanner
        +'<div class="hs-qcard '+(q.adult?'is-adult':'')+'" style="min-height:112px;padding:15px 16px 34px"><div class="hs-qcard-txt" style="font-size:18px">'+bgEsc(q.q)+'</div><span class="hs-qcard-stamp"><em>H</em>OT SEAT</span></div>'
        +'<div style="text-align:center;font-size:13px;font-weight:850;color:#fde047">'+(iAmSeat?'🎤 Tap each card to flip &amp; read it aloud! ('+flippedCnt+'/'+cards.length+' flipped)':'🎤 Listen to '+bgEsc(hsOnName(seatUid))+' read each answer aloud… ('+flippedCnt+'/'+cards.length+')')+'</div>'
        +'<div class="hs-ans-list">'
          +cards.map((c,i)=>{
            const ltr=String.fromCharCode(65+i);
            if(!c.flipped){
              return '<button type="button" class="hs-acard facedown '+(iAmSeat||hsHost?'clickable':'')+'" '+(iAmSeat||hsHost?'data-hs="on-flip" data-i="'+i+'"':'disabled')+'><b>🃏 CARD '+ltr+'</b><div class="idg-small" style="margin-top:3px">'+(iAmSeat||hsHost?'Tap to flip &amp; read aloud!':'Waiting for '+bgEsc(hsOnName(seatUid))+' to flip…')+'</div></button>';
            }
            return '<div class="hs-acard"><span class="hs-acard-ltr">'+ltr+'</span><div class="hs-acard-txt">“'+bgEsc(c.text)+'”</div></div>';
          }).join("")
        +'</div>'
        +((iAmSeat||hsHost)?'<button type="button" class="hs-btn-white" data-hs="on-flip-all">⚡ Flip All &amp; Open Voting</button>':'')
        +'</div>'
      );
      return;
    }

    if(st.phase==="vote"){
      const q=st.curQ||{q:""};
      const cards=Array.isArray(st.cards)?st.cards:[];
      const guessers=ids.filter(id=>id!==seatUid);
      const votedCnt=(st.voteUids||[]).length;
      const myOwnTag=btoa(unescape(encodeURIComponent(H.uid+":"+st.round))).slice(0,14);
      hsMount(
        '<div class="hs-arena '+(q.adult?'is-adult':'')+'">'+hud+scoreStrip+seatBanner
        +'<div class="hs-qcard '+(q.adult?'is-adult':'')+'" style="min-height:112px;padding:15px 16px 34px"><div class="hs-qcard-txt" style="font-size:18px">'+bgEsc(q.q)+'</div><span class="hs-qcard-stamp"><em>H</em>OT SEAT</span></div>'
        +'<div style="text-align:center;font-size:13.5px;font-weight:850;color:#fde047">'+(iAmSeat?'👀 Keep a poker face! Everyone is guessing your real answer… ('+votedCnt+'/'+guessers.length+' voted)':(hsOnVoteSent?'✓ Vote locked in! Waiting for others… ('+votedCnt+'/'+guessers.length+')':'🎯 Tap which answer belongs to '+bgEsc(hsOnName(seatUid))+'!'))+'</div>'
        +'<div class="hs-ans-list">'
          +cards.map((c,i)=>{
            const ltr=String.fromCharCode(65+i);
            const isMine=(!iAmSeat&&c.ownTag===myOwnTag);
            const isSel=(hsOnMyVote===i);
            const canTap=(!iAmSeat&&!isMine&&!hsOnVoteSent);
            return '<button type="button" class="hs-acard '+(canTap?'clickable ':'')+(isMine?'is-mine ':'')+(isSel?'sel':'')+'" '+(canTap?'data-hs="on-vote" data-i="'+i+'"':'disabled')+'>'
              +'<span class="hs-acard-ltr">'+ltr+'</span>'
              +'<div class="hs-acard-txt">“'+bgEsc(c.text)+'”</div>'
              +(isMine?'<div class="hs-acard-meta"><span>🎭 Your decoy (can’t vote for yourself)</span></div>':(isSel?'<div class="hs-acard-meta"><span style="color:#b45309">✓ Your Pick!</span></div>':''))
            +'</button>';
          }).join("")
        +'</div>'
        +(hsHost&&votedCnt>0?'<button type="button" class="hs-btn-dark" data-hs="on-force-reveal">🔓 Reveal Now ('+votedCnt+'/'+guessers.length+' voted)</button>':'')
        +'</div>'
      );
      return;
    }

    if(st.phase==="reveal"){
      const q=st.curQ||{q:""};
      const cards=Array.isArray(st.cards)?st.cards:[];
      const votes=st.revealedVotes||{};
      const funnyCi=+st.funnyCardIdx;
      const isLast=(+st.round||1)>=(+st.totalRounds||ids.length);
      hsMount(
        '<div class="hs-arena '+(q.adult?'is-adult':'')+'">'+hud+scoreStrip
        +'<div class="hs-qcard '+(q.adult?'is-adult':'')+'" style="min-height:106px;padding:14px 16px 32px"><div class="hs-qcard-txt" style="font-size:17.5px">'+bgEsc(q.q)+'</div><span class="hs-qcard-stamp"><em>H</em>OT SEAT</span></div>'
        +'<div style="text-align:center;font-size:13px;font-weight:950;letter-spacing:1.2px;color:#4ade80;text-transform:uppercase">✨ SPOTLIGHT REVEAL · '+bgEsc(hsOnName(seatUid))+'’S ROUND</div>'
        +'<div class="hs-ans-list">'
          +cards.map((c,i)=>{
            const ltr=String.fromCharCode(65+i);
            const voters=Object.entries(votes).filter(([,v])=>+v===i).map(([vid])=>vid);
            const isFunny=(funnyCi===i);
            const cls=c.isReal?'is-real':(voters.length?'is-decoy-hit':'');
            return '<div class="hs-acard '+cls+'">'
              +'<span class="hs-acard-ltr">'+ltr+'</span>'
              +'<div class="hs-acard-txt">“'+bgEsc(c.text)+'”</div>'
              +'<div class="hs-acard-meta">'
                +'<span>By <b>'+bgEsc(hsOnName(c.author))+'</b></span>'
                +'<span style="display:flex;gap:5px;flex-wrap:wrap">'
                  +(c.isReal?'<span class="hs-tag-real">✓ REAL ANSWER</span>':'')
                  +(!c.isReal&&voters.length?'<span class="hs-tag-fool">🎭 +'+voters.length+' FOOLED</span>':'')
                  +(isFunny?'<span class="hs-tag-funny">😂 FUNNIEST</span>':'')
                  +(!c.isReal&&(iAmSeat||hsHost)?'<button type="button" class="chip" style="padding:2px 8px;font-size:11px;border-color:#ec4899;color:#be185d" data-hs="on-funny" data-i="'+i+'">'+(isFunny?'★ Funniest':'😂 Crown')+'</button>':'')
                +'</span>'
              +'</div>'
              +(voters.length?'<div class="hs-vchips">'+voters.map(vid=>'<span class="hs-vchip '+(c.isReal?'ok':'fooled')+'">'+bgEsc(hsOnName(vid))+(c.isReal?' (+2)':' (fooled!)')+'</span>').join("")+'</div>':'')
            +'</div>';
          }).join("")
        +'</div>'
        +((hsHost||iAmSeat)?'<button type="button" class="hs-btn-red" data-hs="on-next">'+(isLast?'🏆 See Final Podium &amp; Awards →':'🔥 Next Player in the Hot Seat →')+'</button>':'<div class="cah-wait-box">Waiting for host or '+bgEsc(hsOnName(seatUid))+' to continue…</div>')
        +'</div>'
      );
      return;
    }

    if(st.phase==="finished"){
      const ranked=[...ids].sort((a,b)=>(+st.scores?.[b]||0)-(+st.scores?.[a]||0));
      const winId=ranked[0];
      hsMount(
        '<div class="hs-arena">'
          +'<div class="b-winner" style="margin:0;background:radial-gradient(circle at 50% 0%,#fff3b0 0%,#f59e0b 65%,#b91c1c 100%)"><div>🏆</div><p>HOT SEAT CHAMPION</p><h1>'+bgEsc(hsOnName(winId))+'</h1>'+(hsOnPhoto(winId)?'<img src="'+bgEsc(hsOnPhoto(winId))+'" alt="">':'')+'<p class="b-winner-caption">'+(+st.scores?.[winId]||0)+' pts · Knows the squad best!</p></div>'
          +'<div class="sec" style="margin:0;background:#14141b;border-color:rgba(255,255,255,.16)">'
            +'<h3 style="color:#f4f4f5"><span>Final Standings</span><span>Pts</span></h3>'
            +ranked.map((id,i)=>'<div class="idg-score-row" style="background:'+(i===0?'#3b1d1a':'#1c1c24')+';border:1px solid '+(i===0?'#ef4444':'#3f3f46')+'"><b>#'+(i+1)+' '+bgEsc(hsOnName(id))+'</b><span class="idg-score-num">'+(+st.scores?.[id]||0)+'</span></div>').join("")
          +'</div>'
          +hsSuperlativesHtml(ids,st.stats||{},hsOnName)
          +hsHofHtml(st.hof||[])
          +(hsHost?'<button type="button" class="hs-btn-red" data-hs="on-rematch">↻ Play Again (Same Room)</button><button type="button" class="hs-btn-dark" data-hs="on-lobby">Back to Lobby</button>':'<div class="cah-wait-box">Waiting for host to start another game…</div>')
        +'</div>'
      );
      return;
    }
  }

  if(hsScreen==="off-setup"){
    hsMount(
      '<div class="sec hs-font" style="background:#14141a;border-color:rgba(255,255,255,.18)">'
        +'<h3 style="color:#fff"><span>📱 Pass &amp; Play Setup</span><span>'+hsOffNames.length+' Players</span></h3>'
        +'<label class="idg-small" style="display:block;margin-bottom:6px;font-weight:850;color:#e4e4e7">DECK EDITION</label>'
        +hsDeckPickerHtml(hsOffDeck,"off")
        +'<div style="margin-top:12px"><label class="idg-small" style="display:block;margin-bottom:6px;font-weight:850;color:#e4e4e7">PLAYERS (3–12)</label>'
        +hsOffNames.map((nm,i)=>'<div class="row"><input data-hs-pname="'+i+'" value="'+bgEsc(nm)+'" placeholder="Player '+(i+1)+'"><button type="button" class="ib" style="background:#261217;color:#fca5a5" data-hs="off-delp" data-i="'+i+'" '+(hsOffNames.length<=3?'disabled':'')+'>✕</button></div>').join("")
        +(hsOffNames.length<12?'<button type="button" class="hs-btn-dark" style="margin-top:6px" data-hs="off-addp">+ Add Player</button>':'')
        +'</div>'
        +'<div style="margin-top:12px"><label class="idg-small" style="display:block;margin-bottom:6px;font-weight:850;color:#e4e4e7">TURNS IN HOT SEAT (PER PLAYER)</label>'
        +'<div class="chips">'+[1,2,3].map(n=>'<button type="button" class="chip '+(hsOffTurns===n?'on':'')+'" data-hs="off-turns" data-v="'+n+'">'+n+' Turn'+(n===1?'':'s')+' Each</button>').join("")+'</div></div>'
        +'<div style="margin-top:12px"><label class="idg-small" style="display:block;margin-bottom:6px;font-weight:850;color:#e4e4e7">ANSWER TIMER</label>'
        +'<div class="chips">'+[[0,"No Timer"],[45,"45s"],[60,"60s"],[90,"90s"]].map(([v,l])=>'<button type="button" class="chip '+(hsOffTimer===v?'on':'')+'" data-hs="off-timer" data-v="'+v+'">'+l+'</button>').join("")+'</div></div>'
        +'<label class="b-person" style="margin-top:12px;background:#1c1c24;border-color:#3f3f46"><input type="checkbox" id="hs-off-bonus" '+(hsOffSeatBonus?'checked':'')+'><span>Hot Seat Bonus (+1 pt if someone guesses you)</span></label>'
        +'<button type="button" class="hs-btn-dark" style="margin-top:8px" data-hs="custom-open">✍️ Custom Questions ('+hsCustomQs.length+')</button>'
        +'<button type="button" class="hs-btn-red" style="margin-top:10px" data-hs="off-start">🔥 Start Hot Seat!</button>'
      +'</div>'
    );
    return;
  }

  if(hsScreen==="off-play"&&hsOff){
    const g=hsOff;
    const seatName=g.players[g.seatIdx];
    const scoreStrip='<div class="hs-sstrip">'+g.players.map((nm,i)=>{
      const isS=(i===g.seatIdx);
      return '<div class="hs-spod '+(isS?'in-seat':'')+'"><span class="hs-spod-av" style="background:'+HS_AV_COLS[i%HS_AV_COLS.length]+'">'+bgEsc(nm[0].toUpperCase())+'</span><span>'+bgEsc(nm)+(isS?' 🪑':'')+'</span><span class="hs-spod-pts">'+(g.scores[nm]||0)+'</span></div>';
    }).join("")+'</div>';
    const hud='<div class="hs-hud"><span class="hs-logo-pill"><em>H</em>OT SEAT</span><span class="hs-round-pill">Round '+g.round+' / '+g.totalRounds+'</span>'+(g.phase==="answer"&&g.timerSec?'<span id="hs-off-clock" class="hs-timer-pill '+(g.timerLeft<=10?'crit':'')+'">⏱ '+g.timerLeft+'s</span>':'')+'</div>';

    if(g.phase==="seat-shield"){
      hsMount(
        '<div class="hs-arena '+(g.deckMode==="adult"?'is-adult':'')+'">'+hud+scoreStrip
        +'<div class="hs-shield"><div class="hs-shield-av" style="background:'+HS_AV_COLS[g.seatIdx%HS_AV_COLS.length]+'">'+bgEsc(seatName[0].toUpperCase())+'</div>'
          +'<small style="font-size:11px;font-weight:1000;letter-spacing:2px;color:#f87171">PASS THE PHONE TO</small>'
          +'<h2 style="margin:0;font-size:30px;color:#fff">'+bgEsc(seatName)+'</h2>'
          +'<p class="idg-small" style="margin:0">You’re in the <b>Hot Seat</b>! Keep the screen private while you draw 3 Question Cards.</p>'
          +'<button type="button" class="hs-btn-red" style="margin-top:8px" data-hs="off-open-pick">🪑 I’m '+bgEsc(seatName)+' — Draw 3 Cards</button>'
        +'</div></div>'
      );
      return;
    }

    if(g.phase==="pick"){
      hsMount(
        '<div class="hs-arena '+(g.deckMode==="adult"?'is-adult':'')+'">'+hud+scoreStrip
        +'<div class="hs-seat-banner"><div class="hs-seat-av" style="background:'+HS_AV_COLS[g.seatIdx%HS_AV_COLS.length]+'">'+bgEsc(seatName[0].toUpperCase())+'</div><div class="hs-seat-copy"><small>🔥 IN THE HOT SEAT</small><b>'+bgEsc(seatName)+'</b><span>Pick 1 card to answer — then everyone else pretends to be you!</span></div></div>'
        +'<div class="hs-draw-grid">'+g.draw.map((c,idx)=>'<button type="button" class="hs-pick-card" data-hs="off-pick" data-i="'+idx+'"><b>'+bgEsc(c.q)+'</b><span class="hs-qcard-badge '+(c.adult?'adult':'')+'">'+(c.adult?'🔥 18+':(c.custom?'✍️ Custom':'🪑 Normal'))+'</span><span class="hs-qcard-stamp"><em>H</em>OT SEAT</span></button>').join("")+'</div>'
        +(hsOwnQMode?(
          '<div class="hs-ans-box"><input id="hs-ownq-inp" value="'+bgEsc(hsOwnQTxt)+'" placeholder="Write your own question using I / me / my…">'
          +'<div class="row" style="margin:0"><button type="button" class="hs-btn-red" data-hs="off-ownq-go">Use My Question</button><button type="button" class="hs-btn-dark" style="width:auto" data-hs="ownq-cancel">Cancel</button></div></div>'
        ):(
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button type="button" class="hs-btn-dark" data-hs="off-redraw">↻ Redraw 3 Cards</button><button type="button" class="hs-btn-dark" data-hs="ownq-open">✍️ Write My Own</button></div>'
        ))
        +'</div>'
      );
      return;
    }

    if(g.phase==="answer-shield"){
      const curP=g.players[g.turnIdx];
      const isSeat=(g.turnIdx===g.seatIdx);
      hsMount(
        '<div class="hs-arena '+(g.curQ?.adult?'is-adult':'')+'">'+hud+scoreStrip
        +'<div class="hs-qcard '+(g.curQ?.adult?'is-adult':'')+'" style="min-height:110px;padding:15px 16px 32px"><div class="hs-qcard-txt" style="font-size:18px">'+bgEsc(g.curQ?.q||"")+'</div><span class="hs-qcard-stamp"><em>H</em>OT SEAT</span></div>'
        +'<div class="hs-shield"><div class="hs-shield-av" style="background:'+HS_AV_COLS[g.turnIdx%HS_AV_COLS.length]+'">'+bgEsc(curP[0].toUpperCase())+'</div>'
          +'<small style="font-size:11px;font-weight:1000;letter-spacing:2px;color:#fde047">SECRET ANSWER · '+(Object.keys(g.answers).length+1)+' OF '+g.players.length+'</small>'
          +'<h2 style="margin:0;font-size:28px;color:#fff">Pass to '+bgEsc(curP)+'</h2>'
          +'<p class="idg-small" style="margin:0">'+(isSeat?'Write your REAL honest answer!':'Pretend to be <b>'+bgEsc(seatName)+'</b> and fool the group!')+'</p>'
          +'<button type="button" class="hs-btn-red" style="margin-top:6px" data-hs="off-open-ans">✍️ I’m '+bgEsc(curP)+' — Write Answer</button>'
        +'</div></div>'
      );
      return;
    }

    if(g.phase==="answer"){
      const curP=g.players[g.turnIdx];
      const isSeat=(g.turnIdx===g.seatIdx);
      hsMount(
        '<div class="hs-arena '+(g.curQ?.adult?'is-adult':'')+'">'+hud+scoreStrip
        +'<div class="hs-qcard '+(g.curQ?.adult?'is-adult':'')+'" style="min-height:115px;padding:15px 16px 32px"><div class="hs-qcard-txt" style="font-size:18.5px">'+bgEsc(g.curQ?.q||"")+'</div><span class="hs-qcard-stamp"><em>H</em>OT SEAT</span></div>'
        +'<div class="hs-ans-box">'
          +'<div style="font-size:13.5px;font-weight:950;color:'+(isSeat?'#4ade80':'#fde047')+'">'+bgEsc(curP)+' — '+(isSeat?'Write YOUR real answer:':'Pretend to be '+bgEsc(seatName)+':')+'</div>'
          +'<textarea id="hs-ans-inp" maxlength="160" placeholder="Type your secret answer…">'+bgEsc(hsDraftAns)+'</textarea>'
          +'<button type="button" class="hs-btn-red" data-hs="off-save-ans">🔒 Lock In &amp; Hide</button>'
        +'</div></div>'
      );
      return;
    }

    if(g.phase==="readout"){
      const flippedCnt=g.order.filter(c=>c.flipped).length;
      hsMount(
        '<div class="hs-arena '+(g.curQ?.adult?'is-adult':'')+'">'+hud+scoreStrip
        +'<div class="hs-seat-banner"><div class="hs-seat-av" style="background:'+HS_AV_COLS[g.seatIdx%HS_AV_COLS.length]+'">'+bgEsc(seatName[0].toUpperCase())+'</div><div class="hs-seat-copy"><small>🎤 READ ALOUD TO THE GROUP</small><b>'+bgEsc(seatName)+'</b><span>Tap each card to flip &amp; read it with a straight face! ('+flippedCnt+'/'+g.order.length+')</span></div></div>'
        +'<div class="hs-qcard '+(g.curQ?.adult?'is-adult':'')+'" style="min-height:105px;padding:14px 16px 32px"><div class="hs-qcard-txt" style="font-size:17.5px">'+bgEsc(g.curQ?.q||"")+'</div><span class="hs-qcard-stamp"><em>H</em>OT SEAT</span></div>'
        +'<div class="hs-ans-list">'
          +g.order.map((c,i)=>{
            const ltr=String.fromCharCode(65+i);
            if(!c.flipped)return '<button type="button" class="hs-acard facedown clickable" data-hs="off-flip" data-i="'+i+'"><b>🃏 CARD '+ltr+'</b><div class="idg-small" style="margin-top:3px">Tap to flip &amp; read aloud!</div></button>';
            return '<div class="hs-acard"><span class="hs-acard-ltr">'+ltr+'</span><div class="hs-acard-txt">“'+bgEsc(c.text)+'”</div></div>';
          }).join("")
        +'</div>'
        +(flippedCnt<g.order.length?'<button type="button" class="hs-btn-dark" data-hs="off-flip-all">⚡ Flip All Cards</button>':'<button type="button" class="hs-btn-red" data-hs="off-start-vote">🎯 Everyone Heard Them — Start Guessing!</button>')
        +'</div>'
      );
      return;
    }

    if(g.phase==="vote-shield"){
      const voter=g.players[g.turnIdx];
      hsMount(
        '<div class="hs-arena '+(g.curQ?.adult?'is-adult':'')+'">'+hud+scoreStrip
        +'<div class="hs-shield"><div class="hs-shield-av" style="background:'+HS_AV_COLS[g.turnIdx%HS_AV_COLS.length]+'">'+bgEsc(voter[0].toUpperCase())+'</div>'
          +'<small style="font-size:11px;font-weight:1000;letter-spacing:2px;color:#fde047">SECRET VOTE</small>'
          +'<h2 style="margin:0;font-size:28px;color:#fff">Pass to '+bgEsc(voter)+'</h2>'
          +'<p class="idg-small" style="margin:0">Pick which card you think is <b>'+bgEsc(seatName)+'’s real answer</b>!</p>'
          +'<button type="button" class="hs-btn-red" style="margin-top:6px" data-hs="off-open-vote">🎯 I’m '+bgEsc(voter)+' — Cast Vote</button>'
        +'</div></div>'
      );
      return;
    }

    if(g.phase==="vote"){
      const voter=g.players[g.turnIdx];
      hsMount(
        '<div class="hs-arena '+(g.curQ?.adult?'is-adult':'')+'">'+hud+scoreStrip
        +'<div class="hs-qcard '+(g.curQ?.adult?'is-adult':'')+'" style="min-height:105px;padding:14px 16px 32px"><div class="hs-qcard-txt" style="font-size:17.5px">'+bgEsc(g.curQ?.q||"")+'</div><span class="hs-qcard-stamp"><em>H</em>OT SEAT</span></div>'
        +'<div style="text-align:center;font-size:13.5px;font-weight:900;color:#fde047">🎯 '+bgEsc(voter)+': Which one is '+bgEsc(seatName)+'’s REAL answer?</div>'
        +'<div class="hs-ans-list">'
          +g.order.map((c,i)=>{
            const ltr=String.fromCharCode(65+i);
            const isMine=(c.author===voter);
            return '<button type="button" class="hs-acard '+(isMine?'is-mine':'clickable')+'" '+(isMine?'disabled':'data-hs="off-vote" data-i="'+i+'"')+'>'
              +'<span class="hs-acard-ltr">'+ltr+'</span>'
              +'<div class="hs-acard-txt">“'+bgEsc(c.text)+'”</div>'
              +(isMine?'<div class="hs-acard-meta"><span>🎭 Your decoy</span></div>':'')
            +'</button>';
          }).join("")
        +'</div></div>'
      );
      return;
    }

    if(g.phase==="reveal"){
      const isLast=(g.round>=g.totalRounds);
      hsMount(
        '<div class="hs-arena '+(g.curQ?.adult?'is-adult':'')+'">'+hud+scoreStrip
        +'<div class="hs-qcard '+(g.curQ?.adult?'is-adult':'')+'" style="min-height:105px;padding:14px 16px 32px"><div class="hs-qcard-txt" style="font-size:17.5px">'+bgEsc(g.curQ?.q||"")+'</div><span class="hs-qcard-stamp"><em>H</em>OT SEAT</span></div>'
        +'<div style="text-align:center;font-size:13px;font-weight:950;letter-spacing:1.2px;color:#4ade80;text-transform:uppercase">✨ SPOTLIGHT REVEAL</div>'
        +'<div class="hs-ans-list">'
          +g.order.map((c,i)=>{
            const ltr=String.fromCharCode(65+i);
            const voters=Object.entries(g.votes).filter(([,v])=>v===i).map(([vn])=>vn);
            const isFunny=(g.funnyCardIdx===i);
            const cls=c.isReal?'is-real':(voters.length?'is-decoy-hit':'');
            return '<div class="hs-acard '+cls+'">'
              +'<span class="hs-acard-ltr">'+ltr+'</span>'
              +'<div class="hs-acard-txt">“'+bgEsc(c.text)+'”</div>'
              +'<div class="hs-acard-meta">'
                +'<span>By <b>'+bgEsc(c.author)+'</b></span>'
                +'<span style="display:flex;gap:5px;flex-wrap:wrap">'
                  +(c.isReal?'<span class="hs-tag-real">✓ REAL ANSWER</span>':'')
                  +(!c.isReal&&voters.length?'<span class="hs-tag-fool">🎭 +'+voters.length+' FOOLED</span>':'')
                  +(isFunny?'<span class="hs-tag-funny">😂 FUNNIEST</span>':'')
                  +(!c.isReal?'<button type="button" class="chip" style="padding:2px 8px;font-size:11px;border-color:#ec4899;color:#be185d" data-hs="off-funny" data-i="'+i+'">'+(isFunny?'★ Funniest':'😂 Crown')+'</button>':'')
                +'</span>'
              +'</div>'
              +(voters.length?'<div class="hs-vchips">'+voters.map(vn=>'<span class="hs-vchip '+(c.isReal?'ok':'fooled')+'">'+bgEsc(vn)+(c.isReal?' (+2)':' (fooled!)')+'</span>').join("")+'</div>':'')
            +'</div>';
          }).join("")
        +'</div>'
        +'<button type="button" class="hs-btn-red" data-hs="off-next">'+(isLast?'🏆 Final Podium &amp; Awards →':'🔥 Next Player in the Hot Seat →')+'</button>'
        +'</div>'
      );
      return;
    }

    if(g.phase==="finished"){
      const ranked=[...g.players].sort((a,b)=>(g.scores[b]||0)-(g.scores[a]||0));
      hsMount(
        '<div class="hs-arena">'
          +'<div class="b-winner" style="margin:0;background:radial-gradient(circle at 50% 0%,#fff3b0 0%,#f59e0b 65%,#b91c1c 100%)"><div>🏆</div><p>HOT SEAT CHAMPION</p><h1>'+bgEsc(ranked[0])+'</h1><p class="b-winner-caption">'+(g.scores[ranked[0]]||0)+' pts · Ultimate Mind Reader!</p></div>'
          +'<div class="sec" style="margin:0;background:#14141b;border-color:rgba(255,255,255,.16)">'
            +'<h3 style="color:#f4f4f5"><span>Final Standings</span><span>Pts</span></h3>'
            +ranked.map((nm,i)=>'<div class="idg-score-row" style="background:'+(i===0?'#3b1d1a':'#1c1c24')+';border:1px solid '+(i===0?'#ef4444':'#3f3f46')+'"><b>#'+(i+1)+' '+bgEsc(nm)+'</b><span class="idg-score-num">'+(g.scores[nm]||0)+'</span></div>').join("")
          +'</div>'
          +hsSuperlativesHtml(g.players,g.stats,x=>x)
          +hsHofHtml(g.hof)
          +'<button type="button" class="hs-btn-red" data-hs="off-start">↻ Play Again</button>'
          +'<button type="button" class="hs-btn-dark" data-hs="off-setup">Change Players / Deck</button>'
        +'</div>'
      );
      return;
    }
  }
}

// ---------- HOT SEAT EVENT LISTENERS ----------
CHIF.input.onInput(["#hs-ans-inp", "#hs-custom-inp", "#hs-join-code", "#hs-ownq-inp", "data-hs-pname"],e=>{
  const t=e.target;
  if(t.id==="hs-join-code"){hsOnJoinCode=t.value.toUpperCase();return}
  if(t.id==="hs-ans-inp"){if(hsRoom)hsOnMyAns=t.value;else hsDraftAns=t.value;return}
  if(t.id==="hs-ownq-inp"){hsOwnQTxt=t.value;return}
  if(t.id==="hs-custom-inp"){hsDraftCustom=t.value;return}
  if(t.dataset?.hsPname!==undefined){hsOffNames[+t.dataset.hsPname]=t.value;return}
},true);

CHIF.input.onChange(["#hs-off-bonus", "#hs-on-bonus"],e=>{
  const t=e.target;
  if(t.id==="hs-on-bonus"){hsOnSeatBonus=t.checked;return}
  if(t.id==="hs-off-bonus"){hsOffSeatBonus=t.checked;return}
},true);

CHIF.input.onClick(["data-hs", "data-hshome"],async e=>{
  const hBtn=e.target.closest("[data-hshome]");
  if(hBtn){e.preventDefault();e.stopImmediatePropagation();hsOpenGame();return}
  const b=e.target.closest("[data-hs]");
  if(!b)return;
  const a=b.dataset.hs;
  if((a==="how-close"||a==="custom-close")&&b.classList.contains("idg-modal")&&e.target!==b)return;
  e.preventDefault();e.stopImmediatePropagation();
  hsErr="";
  try{
    if(a==="home"){
      if(hsRoom){
        if(!(await CHIF.ui.confirm(hsHost?"Leave and close this Hot Seat room for everyone?":"Leave this Hot Seat room?")))return;
        if(hsHost)await update(hsR("scState"),{phase:"closed"}).catch(()=>{});
        await remove(ref(db,"rooms/"+hsRoom+"/players/"+H.uid)).catch(()=>{});
      }
      hsClose();return;
    }
    if(a==="back"){
      if(hsRoom){
        if(!(await CHIF.ui.confirm(hsHost?"Leave and close this Hot Seat room for everyone?":"Leave this Hot Seat room?")))return;
        if(hsHost)await update(hsR("scState"),{phase:"closed"}).catch(()=>{});
        await remove(ref(db,"rooms/"+hsRoom+"/players/"+H.uid)).catch(()=>{});
        hsStopAll();clearSession();stopPresence();hsScreen="hub";hsRender();return;
      }
      if(hsScreen==="off-play"){if(!(await CHIF.ui.confirm("End this offline Hot Seat game?")))return;hsStopTimers();hsOff=null;hsScreen="off-setup";hsRender();return}
      if(hsScreen==="hub"){hsClose();return}
      hsScreen="hub";hsRender();return;
    }
    if(a==="how-open"){hsHowOpen=true;hsRender();return}
    if(a==="how-close"){hsHowOpen=false;hsRender();return}
    if(a==="custom-open"){hsCustomOpen=true;hsRender();return}
    if(a==="custom-close"){hsCustomOpen=false;hsRender();return}
    if(a==="custom-add"){
      const v=String(document.getElementById("hs-custom-inp")?.value||hsDraftCustom||"").trim();
      if(v.length<5){hsErr="Type a full question first!";hsRender();return}
      hsCustomQs.push(v);hsDraftCustom="";
      if(hsRoom&&hsHost)await update(hsR("scState"),{customQs:[...hsCustomQs]}).catch(()=>{});
      hsRender();return;
    }
    if(a==="custom-del"){
      hsCustomQs.splice(+b.dataset.i,1);
      if(hsRoom&&hsHost)await update(hsR("scState"),{customQs:[...hsCustomQs]}).catch(()=>{});
      hsRender();return;
    }
    if(a==="ownq-open"){hsOwnQMode=true;hsOwnQTxt="";hsRender();return}
    if(a==="ownq-cancel"){hsOwnQMode=false;hsRender();return}

    if(a==="on-create-form"){hsScreen="on-create";hsRender();return}
    if(a==="on-join-form"){hsScreen="on-join";hsRender();return}
    if(a==="on-deck"){hsOnDeck=b.dataset.v||"normal";hsRender();return}
    if(a==="on-turns"){hsOnTurns=+b.dataset.v||1;hsRender();return}
    if(a==="on-timer"){hsOnTimer=+b.dataset.v||0;hsRender();return}
    if(a==="on-read"){hsOnReadMode=b.dataset.v==="all"?"all":"flip";hsRender();return}
    if(a==="lobby-deck"&&hsHost&&hsRoom){
      const d=b.dataset.v||"normal";
      await update(ref(db,"rooms/"+hsRoom+"/meta"),{deck:d});
      await update(hsR("scState"),{deck:d});
      return;
    }
    if(a==="on-create-go"){hsOnBusy=true;hsRender();try{await hsOnCreate()}finally{hsOnBusy=false}return}
    if(a==="on-join-go"){hsOnBusy=true;hsRender();try{await hsOnJoin(document.getElementById("hs-join-code")?.value||hsOnJoinCode)}finally{hsOnBusy=false}return}
    if(a==="tv-set"&&hsHost&&hsRoom){const v=String(b.dataset.v||"");await update(ref(db,"rooms/"+hsRoom+"/meta"),{tvUid:v,tvFocus:hsOnMeta.tvFocus||"tv-only"});if(typeof catShowToast==="function")catShowToast(v?("📺 TV Screen: "+hsOnName(v)):"📺 TV Screen turned off");return}
    if(a==="tv-focus"&&(hsHost||hsIsTvScreen())&&hsRoom){await update(ref(db,"rooms/"+hsRoom+"/meta"),{tvFocus:b.dataset.v==="both"?"both":"tv-only"});return}
    if(a==="on-start"){await hsHostStartGame();return}
    if(a==="on-rematch"){await hsHostStartGame();return}
    if(a==="on-lobby"&&hsHost){await update(hsR("scState"),{phase:"waiting",round:0});return}

    if(a==="on-pick"){
      const qObj=hsOnState.draw?.[+b.dataset.i];
      if(qObj)await hsSendAction({type:"pick-q",qObj});
      return;
    }
    if(a==="on-ownq-go"){
      const txt=String(document.getElementById("hs-ownq-inp")?.value||hsOwnQTxt||"").trim();
      if(txt.length<5){hsErr="Type your question first!";hsRender();return}
      hsOwnQMode=false;
      await hsSendAction({type:"pick-q",qObj:{q:txt,adult:false,custom:true}});
      return;
    }
    if(a==="on-redraw"){await hsSendAction({type:"redraw"});return}
    if(a==="on-submit-ans"){
      const txt=String(document.getElementById("hs-ans-inp")?.value||hsOnMyAns||"").trim();
      if(!txt){hsErr="Write an answer before locking in!";hsRender();return}
      hsOnMyAns=txt;hsOnAnsSent=true;
      await set(hsR("wyrVotes/a"+(hsOnState.round||1)+"/"+H.uid),{text:txt,ts:Date.now()});
      window.CHIF_SFX?.play("penWrite");
      hsRender();return;
    }
    if(a==="on-force-readout"&&hsHost){await hsHostAdvanceToReadout();return}
    if(a==="on-flip"){await hsSendAction({type:"flip-card",idx:+b.dataset.i});window.CHIF_SFX?.play("indFlip");return}
    if(a==="on-flip-all"){await hsSendAction({type:"flip-all"});window.CHIF_SFX?.play("indFlip");return}
    if(a==="on-vote"){
      const ci=+b.dataset.i;
      hsOnMyVote=ci;hsOnVoteSent=true;
      await set(hsR("wyrVotes/v"+(hsOnState.round||1)+"/"+H.uid),{cardIdx:ci,ts:Date.now()});
      window.CHIF_SFX?.play("dxChime");
      hsRender();return;
    }
    if(a==="on-force-reveal"&&hsHost){await hsHostRevealRound();return}
    if(a==="on-funny"){await hsSendAction({type:"crown-funny",idx:+b.dataset.i});return}
    if(a==="on-next"){await hsSendAction({type:"next-round"});return}

    if(a==="off-setup"){hsScreen="off-setup";hsRender();return}
    if(a==="off-deck"){hsOffDeck=b.dataset.v||"normal";hsRender();return}
    if(a==="off-turns"){hsOffTurns=+b.dataset.v||1;hsRender();return}
    if(a==="off-timer"){hsOffTimer=+b.dataset.v||0;hsRender();return}
    if(a==="off-addp"){if(hsOffNames.length<12){hsOffNames.push("Player "+(hsOffNames.length+1));hsRender()}return}
    if(a==="off-delp"){if(hsOffNames.length>3){hsOffNames.splice(+b.dataset.i,1);hsRender()}return}
    if(a==="off-start"){hsStartOffline();return}

    if(a==="off-open-pick"&&hsOff){hsOff.phase="pick";hsOwnQMode=false;window.CHIF_SFX?.play("indFlip");hsRender();return}
    if(a==="off-redraw"&&hsOff){hsOff.draw=hsDraw3(hsOff.deck,hsOff.used);window.CHIF_SFX?.play("indFlip");hsRender();return}
    if((a==="off-pick"||a==="off-ownq-go")&&hsOff){
      let qObj=null;
      if(a==="off-pick")qObj=hsOff.draw[+b.dataset.i];
      else{
        const txt=String(document.getElementById("hs-ownq-inp")?.value||hsOwnQTxt||"").trim();
        if(txt.length<5){hsErr="Type your question first!";hsRender();return}
        qObj={q:txt,adult:false,custom:true};
      }
      if(!qObj)return;
      hsOff.used.add(qObj.q);
      hsOff.curQ=qObj;hsOff.answers={};hsOff.turnIdx=hsOff.seatIdx;hsDraftAns="";hsOwnQMode=false;
      hsOff.phase="answer";hsOffStartTimer();
      window.CHIF_SFX?.play("dxChime");
      hsRender();return;
    }
    if(a==="off-open-ans"&&hsOff){hsDraftAns="";hsOff.phase="answer";hsOffStartTimer();hsRender();return}
    if(a==="off-save-ans"&&hsOff){
      const txt=String(document.getElementById("hs-ans-inp")?.value||hsDraftAns||"").trim();
      if(!txt){hsErr="Write an answer first!";hsRender();return}
      hsStopTimers();
      const curP=hsOff.players[hsOff.turnIdx];
      hsOff.answers[curP]=txt;hsDraftAns="";
      window.CHIF_SFX?.play("penWrite");
      let nextIdx=-1;
      for(let step=1;step<=hsOff.players.length;step++){
        const cand=(hsOff.seatIdx+step)%hsOff.players.length;
        if(!hsOff.answers[hsOff.players[cand]]){nextIdx=cand;break}
      }
      if(nextIdx>=0){
        hsOff.turnIdx=nextIdx;hsOff.phase="answer-shield";
      }else{
        const seatName=hsOff.players[hsOff.seatIdx];
        hsOff.order=hsShuf(hsOff.players.map(nm=>({author:nm,text:hsOff.answers[nm],isReal:nm===seatName,flipped:false})));
        hsOff.phase="readout";
      }
      hsRender();return;
    }
    if(a==="off-flip"&&hsOff){
      const c=hsOff.order[+b.dataset.i];
      if(c){c.flipped=true;window.CHIF_SFX?.play("indFlip");hsRender()}
      return;
    }
    if(a==="off-flip-all"&&hsOff){hsOff.order.forEach(c=>c.flipped=true);window.CHIF_SFX?.play("indFlip");hsRender();return}
    if(a==="off-start-vote"&&hsOff){
      hsOff.votes={};
      hsOff.turnIdx=(hsOff.seatIdx+1)%hsOff.players.length;
      hsOff.phase="vote-shield";
      hsRender();return;
    }
    if(a==="off-open-vote"&&hsOff){hsOff.phase="vote";hsRender();return}
    if(a==="off-vote"&&hsOff){
      const voter=hsOff.players[hsOff.turnIdx];
      hsOff.votes[voter]=+b.dataset.i;
      window.CHIF_SFX?.play("dxChime");
      let nextIdx=-1;
      for(let step=1;step<hsOff.players.length;step++){
        const cand=(hsOff.seatIdx+step)%hsOff.players.length;
        if(hsOff.votes[hsOff.players[cand]]===undefined){nextIdx=cand;break}
      }
      if(nextIdx>=0){hsOff.turnIdx=nextIdx;hsOff.phase="vote-shield"}
      else{hsOffScoreRound()}
      hsRender();return;
    }
    if(a==="off-funny"&&hsOff){
      const ci=+b.dataset.i;
      if(hsOff.order[ci]&&!hsOff.order[ci].isReal){
        if(hsOff.funnyCardIdx>=0&&hsOff.order[hsOff.funnyCardIdx]){
          const pa=hsOff.order[hsOff.funnyCardIdx].author;
          if(hsOff.stats[pa])hsOff.stats[pa].funny=Math.max(0,(hsOff.stats[pa].funny||0)-1);
        }
        hsOff.funnyCardIdx=ci;
        const na=hsOff.order[ci].author;
        if(hsOff.stats[na])hsOff.stats[na].funny=(hsOff.stats[na].funny||0)+1;
        window.CHIF_SFX?.play("dxChime");
        hsRender();
      }
      return;
    }
    if(a==="off-next"&&hsOff){
      if(hsOff.round>=hsOff.totalRounds){
        hsOff.phase="finished";window.CHIF_SFX?.play("win");
        const ranked=[...hsOff.players].sort((x,y)=>(hsOff.scores[y]||0)-(hsOff.scores[x]||0));
        if(typeof qgAwardLocalQuickGame==="function")qgAwardLocalQuickGame("Hot Seat",ranked[0],hsOff.players.length);
        hsRender();return;
      }
      hsOff.round++;
      hsOff.seatIdx=(hsOff.seatIdx+1)%hsOff.players.length;
      hsOff.draw=hsDraw3(hsOff.deck,hsOff.used);
      hsOff.curQ=null;hsOff.answers={};hsOff.order=[];hsOff.votes={};hsOff.funnyCardIdx=-1;
      hsOff.phase="seat-shield";
      hsRender();return;
    }
  }catch(err){
    hsErr=err?.message||"Hot Seat error.";
    hsRender();
  }
},true);



  return {
    id: "hotseat",
    kind: "hs",
    title: "Hot Seat",
    open: hsOpenGame,
    onSync: async (code, isHost) => { hsRoom = code; hsHost = isHost; return hsOnSync(code, isHost); },
    stopAll: hsStopAll,
    render: hsRender,
    getScreen: () => hsScreen,
    getRoom: () => hsRoom,
    isHost: () => hsHost,
    extractTournamentResult: (ctx, h) => {
      if(hsRoom && hsOnState?.phase === "finished"){
        const sp = Object.keys(hsOnPlayers || {}).map(id => ({ name: hsOnPlayers[id]?.name || "Player", score: +(hsOnState.scores?.[id] || 0) })).sort((a, b) => b.score - a.score);
        return h.scoreRes("hs:" + hsRoom + ":" + (hsOnState.round || 1), sp);
      }
      return null;
    }
  };

}
