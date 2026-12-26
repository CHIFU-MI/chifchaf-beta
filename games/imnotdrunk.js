/* ============================================================================
   CHIFCHAF Lazy Game Module — imnotdrunk (Phase 12 · v238)
   Loaded on demand via CHIF.loader.load('imnotdrunk')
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
// CARD TABLE: "I'M NOT DRUNK" — PARTY CARD GAME (OFFLINE & ONLINE · 2–12P) v90
// Caution-Yellow & Jet-Black Theme · 3D Flip Deck · Prove It! Tests · Live
// Voting · Active Table Rules & Holdable Powers · Custom Cards · Sobriety Meter
// Uses deployed Firebase_database_rules_v15.json nodes (meta, players, cgState,
// cgDeck, cgAction, wyrVotes, scCustom) — zero rule uploads required!
// ============================================================================
const IND_CUSTOM_KEY="chif_ind_custom_v1";

// Card format: [type, text, sub, penaltySips, timerSec?, powerKind?]
// Types: "classic" | "prove" | "vote" | "dare" | "truth" | "mini" | "rule" | "power"
const IND_PACKS=[
  {
    id:"classic",ico:"🟡",name:"Classic Deck",
    desc:"Signature I'm NOT Drunk prompts, drink-ifs & table targets",
    cards:[
      ["classic","The player with the longest first name drinks. If there's a tie, both of them drink.","Count every letter — no nicknames!",1],
      ["classic","Everyone who has checked their phone in the last 10 minutes takes a sip.","Caught red-handed.",1],
      ["classic","The shortest person at the table takes 2 sips. The tallest person hands out 2 sips.","Gravity isn't fair.",2],
      ["classic","Drink if you've ever sent a text to the wrong person and instantly panicked.","Bonus sip if it was about them.",1],
      ["classic","The player wearing the most black right now hands out 2 sips.","Looking mysterious pays off.",2],
      ["classic","Everyone who has an unread message from their mum/family right now drinks.","Go reply after this round.",1],
      ["classic","{P}, pick two players to stare into each other's eyes for 10 seconds. First to laugh drinks 2!","No blinking either!",2,10],
      ["classic","Everyone born in the second half of the year (July–Dec) takes a sip.","Winter/Autumn crew, cheers.",1],
      ["classic","The person with the lowest phone battery right now drinks 2 sips.","Living on the edge.",2],
      ["classic","Drink if you've ever pretended to laugh at a joke you didn't hear at all.","'Haha yeah totally!'",1],
      ["classic","Everyone who has ever been kicked out of a venue, or cut off at a bar, drinks 2.","Stories are mandatory.",2],
      ["classic","{P}, swap seats (or glasses) with {OTHER} — or both of you take 2 sips!","Musical chairs.",2],
      ["classic","Drink if you're currently wearing mismatched socks — or take a sip if you're barefoot.","Show proof if challenged!",1],
      ["classic","The last person to touch their nose right now drinks 2 sips!","GO! Right now!",2],
      ["classic","Everyone who has stalked an ex on social media this year drinks.","We all know you did.",1],
      ["classic","The person who arrived latest tonight takes 2 sips.","Fashionably late tax.",2],
      ["classic","Everyone whose name starts with a vowel (A, E, I, O, U) drinks!","Alphabet roulette.",1],
      ["classic","{P}, compliment {OTHER} in the most overly dramatic movie-trailer voice possible — or drink 2.","'In a world where…'",2],
      ["classic","Drink if you have more than 500 unread emails on your phone right now.","Chaos inbox energy.",1],
      ["classic","Everyone who has ever ordered a takeaway after midnight this month drinks.","No regrets.",1],
      ["classic","The person to the left of {P} takes 2 sips — just because.","Wrong place, wrong time.",2],
      ["classic","Drink if you've ever lied about your age, height, or why you were late.","Honesty hour!",1],
      ["classic","Everyone who owns more than 3 pairs of trainers drinks.","Sneakerhead tax.",1],
      ["classic","{P} gets to hand out 3 sips — split them however you like!","Use your power wisely.",3],
      ["classic","Everyone who has ever dropped their phone on their own face in bed drinks.","Universal human experience.",1],
      ["classic","The player with the most recent photo of food in their camera roll drinks.","Show the table!",1],
      ["classic","Drink if you've ever walked into a room and completely forgotten why you went in.","Brain buffering…",1],
      ["classic","Everyone wearing white shoes or socks takes a sip.","Fresh kicks penalty.",1],
      ["classic","{P}, pick a word nobody is allowed to say until your next turn. Anyone who slips drinks 2!","Trap them in conversation.",2],
      ["classic","Cheers! Everyone takes 1 sip together and says 'I'm NOT drunk!'","Say it with conviction.",1],
      ["classic","The person who most recently bought a round hands out 3 sips!","Respect the generosity.",3],
      ["classic","Drink if you've ever waved back at someone who definitely wasn't waving at you.","Still haunts you at 3 AM.",1],
      ["classic","Everyone who has ever cancelled plans just to stay in bed drinks 2.","Peace > plans.",2],
      ["classic","{P}, guess the exact battery percentage of {OTHER}'s phone (within 10%). Right = they drink 2; wrong = you drink 2!","Check their lock screen!",2],
      ["classic","Everyone who has ever lost their keys, wallet, or phone on a night out drinks 2.","Still recovering.",2],
      ["classic","The player with the shortest first name hands out 2 sips!","Efficiency wins.",2]
    ]
  },
  {
    id:"prove",ico:"🚨",name:"Prove It! Tests",
    desc:"Signature sobriety challenges, tongue twisters & timed brain tests",
    cards:[
      ["prove","PROVE IT! {P}, say the alphabet backwards from Z to P in 10 seconds without a single mistake!","Pass = hand out 2 sips · Fail = drink 2!",2,10],
      ["prove","PROVE IT! {P}, say 'Red lorry, yellow lorry' 5 times fast without stumbling!","The table judges your diction.",2,12],
      ["prove","PROVE IT! {P}, name 7 countries in 10 seconds without repeating or pausing!","Timer starts when you're ready!",2,10],
      ["prove","PROVE IT! {P}, stand on one leg with your eyes closed for 12 seconds without wobbling!","No holding onto furniture!",2,12],
      ["prove","PROVE IT! {P}, spell 'DEFINITELY' and 'NECESSARY' out loud backwards-free in 10 seconds!","No peeking at any screen!",2,10],
      ["prove","PROVE IT! {P}, count down from 100 subtracting 7 each time (100, 93, 86…) for 6 numbers!","Mental maths under pressure.",2,15],
      ["prove","PROVE IT! {P}, say 'Unique New York, you know you need unique New York' 3 times cleanly!","One slip = drink 2!",2,12],
      ["prove","PROVE IT! {P}, list the months of the year in reverse order (Dec → Jan) in 12 seconds!","Smooth and steady.",2,12],
      ["prove","PROVE IT! {P}, touch your nose alternating left and right index fingers 10 times with eyes closed!","Classic field sobriety test.",2,12],
      ["prove","PROVE IT! {P}, name 5 capital cities in Europe in 8 seconds!","Go fast!",2,8],
      ["prove","PROVE IT! {P}, keep a completely straight face while {OTHER} tries to make you laugh for 15 seconds!","Even a smirk counts as a fail!",2,15],
      ["prove","PROVE IT! {P}, recite every single player's name at this table in reverse order in 8 seconds!","Don't blank on your best mate.",2,8],
      ["prove","PROVE IT! {P}, say 'Irish wristwatch, Swiss wristwatch' 4 times fast!","Harder than it looks.",2,12],
      ["prove","PROVE IT! {P}, name 6 things in this room that are NOT black or white in 10 seconds!","Look around fast!",2,10],
      ["prove","PROVE IT! {P}, snap your fingers to a steady beat while naming 6 animals starting with the letter 'C'!","Multitasking check.",2,15],
      ["prove","PROVE IT! {P}, say 'She sells seashells by the seashore' twice at double speed!","Pass = hand out 2 sips!",2,10],
      ["prove","PROVE IT! {P}, remember and repeat back 5 random words {OTHER} says right now — in reverse order!","Memory check!",2,15],
      ["prove","PROVE IT! {P}, pat your head with one hand and rub circles on your stomach with the other for 10 seconds — then switch hands!","Coordination exposed.",2,12],
      ["prove","PROVE IT! {P}, name 5 movies released before you were born in 12 seconds!","Pass = hand out 2 sips!",2,12],
      ["prove","PROVE IT! {P}, spell your own full name backwards without writing it down!","Wait… how does my name end?",2,15],
      ["prove","PROVE IT! {P}, name 6 pizza toppings in 7 seconds without saying 'cheese' or 'pepperoni'!","Clock is ticking!",2,7],
      ["prove","PROVE IT! {P}, balance a coaster, phone, or napkin on your head for 15 seconds without touching it!","Royal posture required.",2,15]
    ]
  },
  {
    id:"spicy",ico:"🔥",name:"Blushes & Secrets",
    desc:"Confessions, live group votes & spicy dares (blushes possible!)",
    cards:[
      ["vote","MOST LIKELY TO accidentally send a screenshot to the exact person it's about?","Everyone votes! Winner drinks 2.",2],
      ["vote","MOST LIKELY TO say 'just one quiet drink' and end up out until 5 AM?","Cast your votes!",2],
      ["vote","MOST LIKELY TO text their ex tonight after this game?","Be brutally honest.",2],
      ["vote","MOST LIKELY TO win an argument they are 100% factually wrong about?","Pure confidence.",2],
      ["vote","MOST LIKELY TO accidentally become famous for something deeply embarrassing?","Viral disaster waiting to happen.",2],
      ["vote","MOST LIKELY TO survive a zombie apocalypse purely by luck?","Vote now!",2],
      ["vote","WHO HERE is the absolute worst texter in the group chat?","Left on read for 4 business days.",2],
      ["vote","MOST LIKELY TO get kicked out of a silent library for laughing?","Zero volume control.",2],
      ["vote","WHO HERE is the biggest lightweight — even though they swear they're NOT drunk?","Expose them!",2],
      ["vote","MOST LIKELY TO move to another country without telling anyone for a month?","Mysterious main character.",2],
      ["vote","MOST LIKELY TO fall in love with a stranger they made eye contact with on the train?","Hopeless romantic.",2],
      ["vote","WHO HERE has the most questionable browser / search history?","Vote with your gut.",2],
      ["truth","CONFESS: {P}, what is the pettiest reason you've ever stopped talking to someone?","Spill the truth or drink 2!",2],
      ["truth","CONFESS: {P}, read out the last thing you searched on Google or Instagram — word for word!","No deleting allowed. Or drink 2!",2],
      ["truth","CONFESS: {P}, what's your biggest red flag that you're completely aware of?","Self-awareness check, or drink 2!",2],
      ["truth","CONFESS: {P}, who at this table would you trust LEAST to plan your birthday party — and why?","Be honest or drink 2!",2],
      ["truth","CONFESS: {P}, what's the most embarrassing thing you've done while trying to impress a crush?","Blushes guaranteed. Or drink 2!",2],
      ["truth","CONFESS: {P}, what's the biggest lie you've told a boss, teacher, or parent and got away with?","Confess or drink 2!",2],
      ["truth","CONFESS: {P}, if everyone here swapped phones unlocked for 60 seconds, what are you hiding first?","Answer honestly or drink 2!",2],
      ["truth","CONFESS: {P}, what's one opinion you hold that would start an immediate argument at this table?","Drop the hot take or drink 2!",2],
      ["dare","DARE: {P}, let {OTHER} type a 1-sentence status or message draft (you approve before sending) — or take 2 sips!","No chaos left behind.",2],
      ["dare","DARE: {P}, do your best impression of another player at the table until everyone guesses who it is!","Nail it or drink 2!",2,20],
      ["dare","DARE: {P}, speak in a terrible foreign accent until your next turn!","Drop the accent = drink 2!",2],
      ["dare","DARE: {P}, show the table the 5th photo in your camera roll with zero context!","No skipping! Or drink 2.",2],
      ["dare","DARE: {P}, give a 15-second TED Talk defending the worst movie you've ever seen!","Sell it with passion!",2,15],
      ["dare","DARE: {P}, let the group rename you for the rest of the night. Respond to anything else and you drink!","Embrace the new identity.",2],
      ["dare","DARE: {P}, sing the chorus of the last song you listened to out loud right now!","Full vocals or drink 2!",2,15],
      ["dare","DARE: {P}, swap one item of clothing or accessory with {OTHER} for the next 3 rounds!","Fashion icon.",2]
    ]
  },
  {
    id:"wild",ico:"⚡",name:"Rules, Powers & Chaos",
    desc:"Active table rules, Reverse & Buddy power cards + rapid mini-games",
    cards:[
      ["rule","NEW RULE: Nobody is allowed to say anyone's first name! Slip up = 1 sip!","Stays active until cleared or replaced.",1],
      ["rule","NEW RULE: Before EVERY sip you take, you must announce 'I'm NOT drunk!' — forget and take an extra sip!","Signature rule!",1],
      ["rule","NEW RULE: T-Rex Arms! Elbows must stay glued to your ribs whenever you pick up your drink!","Tiny dinosaur sips only.",1],
      ["rule","NEW RULE: No pointing with fingers! Point with your elbow or chin instead — finger point = 1 sip!","Harder than you think.",1],
      ["rule","NEW RULE: No saying the words 'drink', 'drunk', or 'sip'! Slip up = take 1!","Watch your vocabulary.",1],
      ["rule","NEW RULE: Thumb Master! {P} is now Thumb Master — place your thumb on the table anytime; last person to copy drinks 2!","Power stays with {P}!",2],
      ["rule","NEW RULE: Question Master! {P} is Question Master — anyone who answers a question from {P} must drink!","Don't fall for 'What time is it?'",1],
      ["rule","NEW RULE: Opposite Hand Only! Everyone must drink exclusively with their non-dominant hand!","Don't spill it!",1],
      ["rule","NEW RULE: Every time someone checks their phone, they have to toast the room and take a sip!","Stay present!",1],
      ["power","POWER CARD — 🔄 REVERSE! {P}, keep this card and play it anytime to bounce a drink right back at whoever gave it to you!","Saved in Active Powers!",1,0,"reverse"],
      ["power","POWER CARD — 🤝 DRINKING BUDDY! {P}, pick a buddy — whenever you drink, they drink too!","Saved in Active Powers!",1,0,"buddy"],
      ["power","POWER CARD — 🚽 HALL PASS! {P}, keep this pass to skip any 1 card or challenge completely guilt-free!","Saved in Active Powers!",1,0,"pass"],
      ["power","POWER CARD — 🛡️ IMMUNITY SHIELD! {P}, play this card to block the next group penalty aimed at you!","Saved in Active Powers!",1,0,"shield"],
      ["power","POWER CARD — ⚡ DOUBLE DOWN! {P}, play this anytime to double the next player's drink penalty!","Pure chaos.",2,0,"double"],
      ["mini","MINI-GAME — CATEGORIES! {P} picks a category (e.g. Car Brands, Cocktails, Premier League Teams). Go around the table — first to hesitate or repeat drinks 2!","Keep the rhythm fast!",2],
      ["mini","MINI-GAME — RHYME TIME! {P} says a word. Everyone takes turns saying a rhyme — first to choke drinks 2!","No made-up words!",2],
      ["mini","MINI-GAME — WATERFALL! {P} starts sipping, everyone follows. You can't stop until the person before you stops!","Hold your breath!",2],
      ["mini","MINI-GAME — NEVER HAVE I EVER (3 FINGERS)! {P} leads 1 quick round — everyone who's done it drinks!","Spill the secrets.",1],
      ["mini","MINI-GAME — MEDUSA! Everyone looks down. On 3, look at another player. Lock eyes with someone? Both shout 'MEDUSA!' and drink 2!","3… 2… 1… LOOK!",2],
      ["mini","MINI-GAME — 5-SECOND RULE! {P}, name 3 things you'd bring to a desert island in 5 seconds — fail and drink 2!","Go!",2,5],
      ["mini","MINI-GAME — TWO TRUTHS & A LIE! {P} tells 2 truths and 1 lie. Anyone who guesses wrong drinks 1; if everyone gets it right, {P} drinks 2!","Sell the lie!",2],
      ["mini","MINI-GAME — HOT POTATO! Pass the phone (or shout out) naming UK cities — 15 seconds on the clock, whoever is stuck at 0 drinks 2!","Start the timer!",2,15]
    ]
  }
];

function indLoadCustom(){
  try{
    const s=JSON.parse(localStorage.getItem(IND_CUSTOM_KEY)||"null");
    if(Array.isArray(s))return s.filter(x=>x&&typeof x.text==="string"&&x.text.trim()).slice(0,80);
  }catch(_){}
  return [];
}
let indLocalCustom=indLoadCustom();
function indSaveLocalCustom(){try{localStorage.setItem(IND_CUSTOM_KEY,JSON.stringify(indLocalCustom))}catch(_){}}

let indScreen="",indErr="",indRulesOpen=false,indCustomOpen=false,indCustomCat="classic";
let indOff=null,indOffNames=["Player 1","Player 2","Player 3","Player 4"],indOffPacks=["classic","prove","spicy","wild"],indOffDrinkMode="sips";
let indRoom="",indHost=false,indSyncErr=false,indJoinCode="",indBusy=false;
let indMeta={},indOnPlayers={},indOnState={},indOnCustom={},indOnMyVote="",indUn=[],indHostBusy=false,indLastActTs=0;
let indCardFlipped=false,indTimerInt=null,indTimerLeft=0,indTimerRunning=false,indTargetPickOpen=false,indTargetSips=2,indVoteSel="";

function indR(p){return ref(db,"rooms/"+indRoom+"/"+p)}
function indTvUid(){return String(indMeta?.tvUid||"")}
function indIsTvScreen(){return Boolean(indRoom&&indTvUid()&&H.uid===indTvUid())}
function indIsTvOnlyCtrl(){return Boolean(indRoom&&indTvUid()&&H.uid!==indTvUid()&&(indMeta?.tvFocus||"tv-only")==="tv-only")}
function indOnIds(){return Object.keys(indOnPlayers||{}).filter(id=>id!==indTvUid()).sort()}
function indOnName(id){return indOnPlayers[id]?.name||"Player"}
function indShuffle(arr){return CHIF.utils.shuffle(arr);}
function indStopTimer(){
  if(indTimerInt){clearInterval(indTimerInt);indTimerInt=null}
  indTimerRunning=false;
}
function indStopOnline(){indUn.forEach(u=>{try{u()}catch(_){}});indUn=[]}
function indStopAll(){
  indStopTimer();indStopOnline();try{tvPartyClearClasses()}catch(_){}
  indRoom="";indHost=false;indSyncErr=false;indMeta={};indOnPlayers={};indOnState={};
  indOnCustom={};indOnMyVote="";indOff=null;indCardFlipped=false;indTargetPickOpen=false;indVoteSel="";
  indRulesOpen=false;indCustomOpen=false;indErr="";indScreen="";indLastActTs=0;
}
function indOpenGame(){
  H.clearCgState();
  cahStopAll();indStopAll();
  indScreen="start";indRender();
}
function indReturnCardsHub(){
  indStopAll();CHIF.nav.goHome();
}

function indSobrietyStatus(sips){
  const n=+sips||0;
  if(n<=2)return "😇 Totally Sober";
  if(n<=6)return "😏 Warming Up";
  if(n<=11)return "🤪 \"I'm NOT Drunk!\"";
  if(n<=17)return "🚨 Questionable";
  return "💀 Call a Cab";
}
function indTypeLabel(tp){
  return {
    classic:"🍺 CLASSIC",prove:"🚨 PROVE IT!",vote:"🗳️ GROUP VOTE",
    dare:"🔥 DARE",truth:"🗣️ CONFESS",mini:"⚡ MINI-GAME",
    rule:"📜 TABLE RULE",power:"👑 POWER CARD"
  }[tp]||"🍺 CARD";
}
function indFormatPromptHtml(text,drawerName,otherName){
  const trTxt=(typeof chifTr==="function")?chifTr(text||""):(text||"");
  let s=bgEsc(trTxt);
  s=s.replace(/\{P\}/g,'<span class="ind-mention">'+bgEsc(drawerName||"Active Player")+'</span>');
  s=s.replace(/\{OTHER\}/g,'<span class="ind-mention">'+bgEsc(otherName||"the player to your right")+'</span>');
  return s;
}
function indUnitWord(n,mode){
  if(mode==="points")return n===1?"PT":"PTS";
  return n===1?"SIP":"SIPS";
}

function indBuildDeck(packIds,customArr){
  const chosen=Array.isArray(packIds)&&packIds.length?packIds:["classic","prove","spicy","wild"];
  const deck=[];
  IND_PACKS.forEach(pk=>{
    if(chosen.includes(pk.id)){
      pk.cards.forEach(c=>deck.push({
        type:c[0],text:c[1],sub:c[2]||"",sips:+c[3]||1,timer:+c[4]||0,power:c[5]||""
      }));
    }
  });
  if(typeof chifPreferTranslated==="function"){const p=chifPreferTranslated(deck,x=>x.text);deck.length=0;p.forEach(x=>deck.push(x));}
  (customArr||[]).forEach(c=>{
    if(c&&c.text)deck.push({
      type:c.type||"classic",text:c.text,sub:"✏️ Custom Card"+(c.by?" by "+c.by:""),
      sips:+c.sips||2,timer:c.type==="prove"?12:0,power:""
    });
  });
  return indShuffle(deck);
}

// ---------- SHARED MODALS (RULES + CUSTOM CARDS) ----------
function indRulesModalHtml(){
  if(typeof H.chifLang!=="undefined"&&H.chifLang==="fa"){
    return '<div class="idg-modal" data-ind="rules-close" data-i18n-skip="1"><div class="idg-modal-box ind-font" style="background:#111114;border:2px solid #ffe600">'
      +'<div class="row"><h2 style="color:#ffe600">🍻 آموزش «من مست نیستم!»</h2><button type="button" class="chip" data-ind="rules-close">بستن</button></div>'
      +'<p class="idg-small" style="color:#e4e4e7;line-height:1.6;margin:8px 0">به نوبت از دسته زرد کارت بکشید، بلند بخوانید و ثابت کنید هنوز هوشیارید — وگرنه جریمه می‌شوید!</p>'
      +'<div class="dx-rules-grid">'
      +'<div class="dx-rule-step" style="background:#18181b;border-color:#3f3f46"><span class="dx-rule-num" style="background:#ffe600;color:#09090b">🚨</span><div><b>تست‌های هوشیاری (Prove It!)</b><div class="idg-small">تایمر را بزن و چالش را سر وقت انجام بده؛ قبول شدی جریمه را به بقیه بده، رد شدی خودت بخور!</div></div></div>'
      +'<div class="dx-rule-step" style="background:#18181b;border-color:#3f3f46"><span class="dx-rule-num" style="background:#38bdf8;color:#082f49">🗳️</span><div><b>کارت‌های رأی‌گیری گروهی</b><div class="idg-small">همه هم‌زمان به کسی که بیشتر به سؤال می‌خورد رأی می‌دهند!</div></div></div>'
      +'<div class="dx-rule-step" style="background:#18181b;border-color:#3f3f46"><span class="dx-rule-num" style="background:#4ade80;color:#052e16">👑</span><div><b>قوانین میز و کارت‌های قدرت</b><div class="idg-small">قوانین فعال و قدرت‌های ویژه (سپر، برعکس و...) بالای صفحه ذخیره می‌شوند.</div></div></div>'
      +'<div class="dx-rule-step" style="background:#18181b;border-color:#3f3f46"><span class="dx-rule-num" style="background:#f97316;color:#09090b">🎯</span><div><b>حالت بدون نوشیدنی هم دارد!</b><div class="idg-small">می‌توانی روی حالت امتیازی (Sober Points) بذاری تا بدون نوشیدنی بازی کنید.</div></div></div>'
      +'</div></div></div>';
  }
  return '<div class="idg-modal" data-ind="rules-close"><div class="idg-modal-box ind-font" style="background:#111114;border:2px solid #ffe600">'
    +'<div class="row"><h2 style="color:#ffe600">🍻 How to Play I’m NOT Drunk</h2><button type="button" class="chip" data-ind="rules-close">Close</button></div>'
    +'<p class="idg-small" style="color:#e4e4e7;line-height:1.5;margin:8px 0">Take turns drawing cards from the caution-yellow deck, read them aloud, and prove you’re still sharp — laughs guaranteed, blushes possible!</p>'
    +'<div class="dx-rules-grid">'
    +'<div class="dx-rule-step" style="background:#18181b;border-color:#3f3f46"><span class="dx-rule-num" style="background:#ffe600;color:#09090b">🚨</span><div><b>PROVE IT! Sobriety Tests</b><div class="idg-small" style="color:#a1a1aa">Tongue twisters, backwards spelling &amp; timed brain checks. Pass to hand out sips to anyone — fail and you drink!</div></div></div>'
    +'<div class="dx-rule-step" style="background:#18181b;border-color:#3f3f46"><span class="dx-rule-num" style="background:#38bdf8;color:#082f49">🗳️</span><div><b>Group Vote Cards</b><div class="idg-small" style="color:#a1a1aa">Most Likely To! Online: everyone secretly votes on their own phone and the winner gets exposed &amp; drinks.</div></div></div>'
    +'<div class="dx-rule-step" style="background:#18181b;border-color:#3f3f46"><span class="dx-rule-num" style="background:#4ade80;color:#052e16">👑</span><div><b>Table Rules &amp; Power Cards</b><div class="idg-small" style="color:#a1a1aa">Rules stay active on the table (T-Rex arms, No First Names, Thumb Master). Power Cards (Reverse, Buddy, Hall Pass, Shield) stay in your tray until used!</div></div></div>'
    +'<div class="dx-rule-step" style="background:#18181b;border-color:#3f3f46"><span class="dx-rule-num" style="background:#f97316;color:#09090b">🎯</span><div><b>Sips or Sober Points</b><div class="idg-small" style="color:#a1a1aa">Switch between Classic Sips or Zero-Alcohol Penalty Points anytime in setup. Track everyone’s live Sobriety Meter!</div></div></div>'
    +'</div></div></div>';
}

function indCustomModalHtml(){
  const isLobby=Boolean(indRoom&&indScreen==="on-lobby");
  const entries=isLobby
    ? Object.entries(indOnCustom||{}).sort((a,b)=>(b[1]?.ts||0)-(a[1]?.ts||0))
    : indLocalCustom.map((c,i)=>["l_"+i,{...c,idx:i}]);
  const listHtml=entries.length?entries.map(([k,item])=>'<div class="sc-custom-item" style="background:#18181b;border-color:#3f3f46">'
    +'<span class="ind-type-pill t-'+bgEsc(item.type||"classic")+'" style="margin:0;font-size:9px;padding:2px 7px">'+bgEsc((item.type||"classic").toUpperCase())+'</span>'
    +'<span style="color:#fff">'+bgEsc(item.text)+'</span>'
    +(isLobby?(item.byUid===H.uid||indHost?'<button type="button" class="ib" style="width:30px;height:30px;font-size:13px" data-ind="on-del-custom" data-v="'+bgEsc(k)+'">✕</button>':''):'<button type="button" class="ib" style="width:30px;height:30px;font-size:13px" data-ind="loc-del-custom" data-i="'+item.idx+'">✕</button>')
    +'</div>').join(""):('<p class="idg-small" style="text-align:center;margin:8px 0">No custom cards yet — add your group’s funniest prompts!</p>');

  return '<div class="idg-modal" data-ind="custom-close"><div class="idg-modal-box ind-font" style="background:#111114;border:2px solid #ffe600">'
    +'<div class="row"><h2 style="color:#ffe600">✏️ Custom I’m NOT Drunk Cards</h2><button type="button" class="chip" data-ind="custom-close">Done</button></div>'
    +'<div class="chips" style="margin:8px 0">'
    +[["classic","🍺 Classic"],["prove","🚨 Prove It"],["vote","🗳️ Vote"],["dare","🔥 Dare"],["truth","🗣️ Truth"],["rule","📜 Rule"]].map(([t,l])=>'<button type="button" class="chip '+(indCustomCat===t?'on':'')+'" data-ind="cust-cat" data-v="'+t+'">'+l+'</button>').join("")
    +'</div>'
    +'<p class="idg-small" style="margin:4px 0 8px">Tip: Use <b>{P}</b> for the active player’s name and <b>{OTHER}</b> for a random rival! Add one card per line.</p>'
    +'<textarea id="ind-cust-inp" rows="3" placeholder="e.g. {P}, prove you are sober by naming 5 pubs in 8 seconds!" style="width:100%;padding:10px 12px;border-radius:12px;border:1.5px solid #ffe60066;background:#18181b;color:#fff;font-size:14px;resize:vertical"></textarea>'
    +'<button type="button" class="ind-btn-yel" style="margin:8px 0 12px;min-height:44px" data-ind="'+(isLobby?'on-add-custom':'loc-add-custom')+'">+ Add Custom Cards</button>'
    +'<div style="max-height:220px;overflow-y:auto">'+listHtml+'</div>'
    +'</div></div>';
}

function indMount(body){
  const inOnline=Boolean(indRoom&&(indScreen==="on-lobby"||indScreen==="on-game"));
  const isTvNow=Boolean(inOnline&&indIsTvScreen());
  const isCtrlNow=Boolean(indRoom&&indScreen==="on-game"&&indIsTvOnlyCtrl());
  tvPartyApplyClasses(isTvNow,isCtrlNow);
  const key="ind:"+indScreen+(inOnline?(":"+(indOnState.phase||"")+":"+(indOnState.cardSeq||0)):(indOff?(":"+indOff.cardSeq+":"+indOff.phase):""));
  renderToApp(key,
    '<div class="row b-page-head"><button type="button" class="ib" data-ind="back" aria-label="Back">‹</button><h2 style="white-space:nowrap">🍻 I’m NOT Drunk</h2><span style="flex:1"></span>'
    +'<button type="button" class="chip" data-ind="rules-open" style="padding:7px 11px;font-size:13px;white-space:nowrap;flex:none">? Rules</button>'
    +'<button type="button" class="chip" data-ind="home" style="white-space:nowrap;flex:none">Home</button></div>'
    +'<div class="b-flow">'
    +(indErr?'<div class="idg-error">'+bgEsc(indErr)+'</div>':'')
    +body
    +'</div>'
    +(indRulesOpen?indRulesModalHtml():"")
    +(indCustomOpen?indCustomModalHtml():"")
    +'<p class="idg-small" style="text-align:center;margin-top:14px">Card Table · I’m NOT Drunk · '+BUILD+'</p>'
  );
}

// ---------- CARD VISUAL & TIMER HELPERS ----------
function indCardHtml(card,drawerName,otherName,drinkMode,flipped,canDrawTap,drawAct){
  const c=card||{type:"classic",text:"Tap the deck to flip your first card!",sub:"ARE YOU READY TO PROVE IT?",sips:1};
  const backRows="I'M NOT DRUNK · I'M NOT DRUNK · I'M NOT DRUNK · ".repeat(2);
  return '<div class="ind-card-stage">'
    +'<div class="ind-card-flip'+(flipped?' flipped':'')+'">'
      +'<button type="button" class="ind-card-face ind-card-back" '+(canDrawTap?'data-ind="'+drawAct+'"':'disabled')+'>'
        +'<div class="ind-back-pattern">'+Array(12).fill('<span>'+backRows+'</span>').join("")+'</div>'
        +'<div class="ind-back-pill">I’M NOT DRUNK<small>'+(canDrawTap?'TAP TO FLIP CARD':'WAITING FOR DRAWER')+'</small></div>'
      +'</button>'
      +'<div class="ind-card-face ind-card-front">'
        +'<div class="ind-card-inner">'
          +'<div><div class="ind-card-brand">I’M NOT DRUNK</div><span class="ind-type-pill t-'+bgEsc(c.type)+'">'+indTypeLabel(c.type)+'</span></div>'
          +'<div class="ind-card-prompt">'+indFormatPromptHtml(c.text,drawerName,otherName)+(c.sub?'<div class="ind-card-sub">'+bgEsc(c.sub)+'</div>':'')+'</div>'
          +'<div class="ind-corner-dots"><i></i><i></i><i></i></div>'
          +'<span class="ind-penalty-tag">'+(c.sips||1)+' '+indUnitWord(c.sips||1,drinkMode)+'</span>'
        +'</div>'
      +'</div>'
    +'</div></div>';
}

function indStartChallengeTimer(sec){
  indStopTimer();
  indTimerLeft=+sec||10;indTimerRunning=true;
  const updateDom=()=>{
    const el=document.getElementById("ind-t-val");
    if(el){
      el.textContent=indTimerLeft+"s";
      el.className="ind-timer-clock"+(indTimerLeft<=0?" done":"");
    }
  };
  indRender();
  indTimerInt=setInterval(()=>{
    indTimerLeft=Math.max(0,indTimerLeft-1);
    if(indTimerLeft<=3&&indTimerLeft>0)window.CHIF_SFX?.play("soft");
    updateDom();
    if(indTimerLeft<=0){
      indStopTimer();
      window.CHIF_SFX?.play("alarm");
      indRender();
    }
  },1000);
}

// ---------- OFFLINE "I'M NOT DRUNK" ENGINE ----------
function indOffStart(){
  indStopTimer();
  const names=indOffNames.map((n,i)=>String(n||"").trim()||("Player "+(i+1)));
  const players=names.map((name,i)=>({id:"p"+i,name}));
  const sips={};players.forEach(p=>sips[p.id]=0);
  const deck=indBuildDeck(indOffPacks,indLocalCustom);
  indOff={
    players,sips,deck,discard:[],drinkMode:indOffDrinkMode,
    turnIdx:0,card:null,otherName:"",cardSeq:0,phase:"ready",
    activeRules:[],powers:[],lastLog:"Tap the caution deck to flip the first card!"
  };
  indCardFlipped=false;indTargetPickOpen=false;
  indScreen="off-game";indRender();
}

function indOffDrawNext(){
  const g=indOff;if(!g)return;
  indStopTimer();indTargetPickOpen=false;
  if(!g.deck.length&&g.discard.length)g.deck=indShuffle(g.discard.splice(0));
  if(!g.deck.length)g.deck=indBuildDeck(indOffPacks,indLocalCustom);
  const card=g.deck.pop();
  g.discard.push(card);
  g.card=card;g.cardSeq++;g.phase="card";
  const drawer=g.players[g.turnIdx];
  const others=g.players.filter(p=>p.id!==drawer.id);
  const other=others.length?others[Math.random()*others.length|0]:drawer;
  g.otherName=other.name;
  indTimerLeft=card.timer||0;
  if(card.type==="rule"){
    g.activeRules.unshift({id:"r_"+g.cardSeq,text:card.text.replace(/\{P\}/g,drawer.name).replace(/\{OTHER\}/g,g.otherName)});
    g.activeRules=g.activeRules.slice(0,4);
  }
  if(card.type==="power"){
    g.powers.unshift({id:"pw_"+g.cardSeq,ownerId:drawer.id,ownerName:drawer.name,kind:card.power||"pass",label:card.text.split("!")[0].replace("POWER CARD — ","")});
  }
  indCardFlipped=false;
  indRender();
  window.CHIF_SFX?.play("indFlip");
  setTimeout(()=>{indCardFlipped=true;const el=document.querySelector(".ind-card-flip");if(el)el.classList.add("flipped")},35);
}

// ---------- ONLINE "I'M NOT DRUNK" ENGINE ----------
async function indOnCreate(){
  if(indBusy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  indBusy=true;indRender();
  try{
    const p=await getProfile();
    let code=CHIF.utils.roomCode();
    while((await get(ref(db,"rooms/"+code+"/meta"))).exists())code=CHIF.utils.roomCode();
    const meta={
      hostUid:H.uid,gameType:"imnotdrunk",
      packs:["classic","prove","spicy","wild"],
      drinkMode:"sips",
      tvUid:(typeof chifIsTvDevice==="function"&&chifIsTvDevice())?H.uid:"",tvFocus:"tv-only"
    };
    await set(ref(db,"rooms/"+code+"/meta"),meta);
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    await set(ref(db,"rooms/"+code+"/cgState"),{hostUid:H.uid,game:"imnotdrunk",phase:"waiting",cardSeq:0});
    if(indLocalCustom.length){
      const initC={};
      indLocalCustom.slice(0,30).forEach((c,i)=>{initC["c_init_"+i]={type:c.type||"classic",text:c.text,by:p.name||"Host",byUid:H.uid,ts:Date.now()}});
      await set(ref(db,"rooms/"+code+"/scCustom"),initC);
    }
    indHost=true;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("imnotdrunk",code,true,p);
    await indOnSync(code,true);
  }finally{indBusy=false;if(indScreen==="on-create")indRender();}
}

async function indOnJoin(){
  if(indBusy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  indBusy=true;indRender();
  try{
    const p=await getProfile();
    const code=(document.getElementById("ind-code")?.value||indJoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
    if(code.length!==7)throw Error("Enter the 7-character room code.");
    const m=await get(ref(db,"rooms/"+code+"/meta"));
    if(!m.exists()||m.val()?.gameType!=="imnotdrunk")throw Error("That I’m NOT Drunk room was not found.");
    indRoom=code;
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    let st,plSnap;
    try{[st,plSnap]=await Promise.all([get(ref(db,"rooms/"+code+"/cgState")),get(ref(db,"rooms/"+code+"/players"))])}
    catch(e){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));indRoom="";throw e}
    if(st.val()?.phase==="closed"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));indRoom="";throw Error("That room has closed.")}
    const _indTv=String(m.val()?.tvUid||"");
    if(Object.keys(plSnap.val()||{}).filter(k=>k!==_indTv).length>12){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));indRoom="";throw Error("This room is full (max 12 players).")}
    indHost=false;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("imnotdrunk",code,false,p);
    await indOnSync(code,false);
  }finally{indBusy=false;if(indScreen==="on-join")indRender();}
}

async function indOnLeave(){
  const wasHost=indHost,rCode=indRoom;
  clearSession();stopPresence();indStopAll();
  if(rCode){
    try{
      if(wasHost)await update(ref(db,"rooms/"+rCode+"/cgState"),{phase:"closed"});
      await remove(ref(db,"rooms/"+rCode+"/players/"+H.uid));
    }catch(_){}
  }
  indReturnCardsHub();
}

async function indOnSync(code,isHost){
  indStopOnline();
  indRoom=code;indHost=isHost;indSyncErr=false;indErr="";indLastActTs=0;
  indOnCustom={};indOnMyVote="";indCardFlipped=false;indTargetPickOpen=false;indVoteSel="";
  indScreen="on-lobby";

  indUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="imnotdrunk"){indReturnCardsHub();return}
    indMeta=s.val()||{};
    if(indScreen==="on-lobby"||indScreen==="on-game")queueDraw("cg",indRender);
  },e=>{indErr="Room sync error: "+e.message;indSyncErr=true;queueDraw("cg",indRender)}));

  indUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    indOnPlayers=chifActivePlayersMap(s.val());
    if(indScreen==="on-lobby"||indScreen==="on-game")queueDraw("cg",indRender);
  }));

  indUn.push(onValue(ref(db,"rooms/"+code+"/scCustom"),s=>{
    indOnCustom=s.val()||{};
    if(indScreen==="on-lobby"||indCustomOpen)queueDraw("cg",indRender);
  }));

  let myVoteUnsub=null,watchedSeq=0;
  indUn.push(onValue(ref(db,"rooms/"+code+"/cgState"),s=>{
    const prev=indOnState||{};
    const st=s.val()||{};
    indOnState=st;
    if(st.phase==="closed"){
      clearSession();stopPresence();indStopAll();
      indScreen="on-start";indErr="The host closed the I’m NOT Drunk room.";indRender();return;
    }
    if(st.phase==="waiting"){indScreen="on-lobby";queueDraw("cg",indRender);return}
    indScreen="on-game";
    const seq=+st.cardSeq||0;
    if(seq!==watchedSeq){
      watchedSeq=seq;indStopTimer();indTargetPickOpen=false;indVoteSel="";indOnMyVote="";
      indTimerLeft=st.card?.timer||0;
      if(myVoteUnsub){try{myVoteUnsub()}catch(_){}}
      if(seq>0){
        myVoteUnsub=onValue(ref(db,"rooms/"+code+"/wyrVotes/"+seq+"/"+H.uid),vs=>{
          indOnMyVote=vs.val()?.targetUid||"";
          if(indScreen==="on-game")queueDraw("cg",indRender);
        });
        indUn.push(myVoteUnsub);
      }
      if(st.phase==="card"){
        indCardFlipped=false;
        window.CHIF_SFX?.play("indFlip");
        setTimeout(()=>{indCardFlipped=true;const el=document.querySelector(".ind-card-flip");if(el)el.classList.add("flipped")},45);
      }
    }
    if(st.lastLogTs&&st.lastLogTs!==prev.lastLogTs){
      if(st.lastTone==="drink")window.CHIF_SFX?.play("indDrink");
      else if(st.lastTone==="prove")window.CHIF_SFX?.play("indProve");
    }
    queueDraw("cg",indRender);
  }));

  indUn.push(onValue(ref(db,"rooms/"+code+"/cgAction"),s=>{
    const act=s.val();
    if(!act||!indRoom)return;
    chifFailoverRun("ind_a:"+code,act.byUid===H.uid||indIsTvScreen(),indHost,()=>indHostProcessAction(act));
  }));
  indUn.push(onValue(ref(db,"rooms/"+code+"/wyrVotes"),s=>{
    if(!indRoom)return;
    const allV=s.val()||{};
    chifFailoverRun("ind_v:"+code,indIsTvScreen(),indHost,()=>indHostCheckVotes(allV));
  }));
  indRender();
}

async function indHostStartMatch(){
  if(!indHost||!indRoom)return;
  const ids=indOnIds();
  if(ids.length<2)throw Error("Need at least 2 players to start!");
  const customArr=Object.values(indOnCustom||{}).filter(x=>x&&x.text);
  const deck=indBuildDeck(indMeta.packs,customArr);
  const sips={};ids.forEach(id=>sips[id]=0);
  await Promise.all([
    set(indR("cgDeck"),{deck,discard:[]}),
    remove(indR("wyrVotes")),
    remove(indR("cgAction"))
  ]);
  await set(indR("cgState"),{
    hostUid:H.uid,game:"imnotdrunk",phase:"ready",drinkMode:indMeta.drinkMode||"sips",
    order:ids,turnIdx:0,drawerUid:ids[0],otherUid:"",card:null,cardSeq:0,deckLeft:deck.length,
    sips,activeRules:[],powers:[],votedUids:[],voteReveal:null,
    lastLog:"🍻 "+indOnName(ids[0])+" is up first — tap the deck to flip!",lastTone:"",lastLogTs:Date.now()
  });
}

async function indHostDrawCard(){
  const stSnap=await get(indR("cgState"));
  const st=stSnap.val()||{};
  const order=(Array.isArray(st.order)?st.order:indOnIds()).filter(id=>indOnPlayers[id]);
  if(!order.length)return;
  const dkSnap=await get(indR("cgDeck"));
  const dk=dkSnap.val()||{deck:[],discard:[]};
  let deck=Array.isArray(dk.deck)?[...dk.deck]:[];
  let discard=Array.isArray(dk.discard)?[...dk.discard]:[];
  if(!deck.length&&discard.length)deck=indShuffle(discard.splice(0));
  if(!deck.length)deck=indBuildDeck(indMeta.packs,Object.values(indOnCustom||{}));
  const card=deck.pop();
  discard.push(card);
  const nextSeq=(+st.cardSeq||0)+1;
  const nextTurnIdx=st.phase==="ready"?0:((+st.turnIdx||0)+1)%order.length;
  const drawerUid=order[nextTurnIdx];
  const others=order.filter(id=>id!==drawerUid);
  const otherUid=others.length?others[Math.random()*others.length|0]:drawerUid;

  const activeRules=Array.isArray(st.activeRules)?[...st.activeRules]:[];
  const powers=Array.isArray(st.powers)?[...st.powers]:[];
  if(card.type==="rule"){
    activeRules.unshift({id:"r_"+nextSeq,text:card.text.replace(/\{P\}/g,indOnName(drawerUid)).replace(/\{OTHER\}/g,indOnName(otherUid))});
    if(activeRules.length>4)activeRules.pop();
  }
  if(card.type==="power"){
    powers.unshift({id:"pw_"+nextSeq,ownerUid:drawerUid,ownerName:indOnName(drawerUid),kind:card.power||"pass",label:card.text.split("!")[0].replace("POWER CARD — ","")});
  }
  await set(indR("cgDeck"),{deck,discard});
  await update(indR("cgState"),{
    phase:"card",order,turnIdx:nextTurnIdx,drawerUid,otherUid,card,cardSeq:nextSeq,
    deckLeft:deck.length,activeRules,powers,votedUids:[],voteReveal:null,
    lastLog:"🃏 "+indOnName(drawerUid)+" drew a "+indTypeLabel(card.type)+" card!",lastTone:"",lastLogTs:Date.now()
  });
}

async function indHostCheckVotes(allVotes){
  if(!indRoom||indHostBusy)return;
  const st=indOnState||{};
  if(st.phase!=="card"||st.card?.type!=="vote"||st.voteReveal)return;
  const seq=+st.cardSeq||0;
  const rVotes=allVotes?.[seq]||{};
  const order=(Array.isArray(st.order)?st.order:[]).filter(id=>indOnPlayers[id]);
  const votedUids=order.filter(id=>Boolean(rVotes[id]?.targetUid));
  const prevV=Array.isArray(st.votedUids)?st.votedUids:[];
  indHostBusy=true;
  try{
    if(votedUids.length<order.length){
      if(votedUids.length!==prevV.length)await update(indR("cgState"),{votedUids});
      return;
    }
    const tally={};
    order.forEach(id=>tally[id]=0);
    votedUids.forEach(vid=>{const t=rVotes[vid].targetUid;if(tally[t]!=null)tally[t]++});
    const maxV=Math.max(...Object.values(tally));
    const winners=Object.keys(tally).filter(id=>tally[id]===maxV&&maxV>0);
    const sips={...(st.sips||{})};
    const pen=+st.card.sips||2;
    winners.forEach(id=>{sips[id]=(+sips[id]||0)+pen});
    const wNames=winners.map(id=>indOnName(id)).join(" & ");
    await update(indR("cgState"),{
      votedUids,sips,voteReveal:{tally,winners,votes:rVotes},
      lastLog:"🗳️ The room voted "+wNames+" ("+maxV+" votes) → +"+pen+" "+indUnitWord(pen,st.drinkMode)+"!",
      lastTone:"drink",lastLogTs:Date.now()
    });
  }finally{indHostBusy=false}
}

async function indHostProcessAction(act){
  if(!indRoom||indHostBusy)return;
  if(!act.ts||act.ts<=indLastActTs)return;
  indLastActTs=act.ts;
  indHostBusy=true;
  try{
    await remove(indR("cgAction")).catch(()=>{});
    const st=indOnState||{};
    const sips={...(st.sips||{})};
    const now=Date.now();
    const dm=st.drinkMode||"sips";

    if(act.type==="draw"){
      if(act.byUid===st.drawerUid||act.byUid===st.hostUid)await indHostDrawCard();
      return;
    }
    if(act.type==="self-drink"){
      const n=+act.n||1;
      sips[act.byUid]=(+sips[act.byUid]||0)+n;
      await update(indR("cgState"),{
        sips,lastLog:"🍻 "+indOnName(act.byUid)+" drank +"+n+" "+indUnitWord(n,dm)+"!",
        lastTone:"drink",lastLogTs:now
      });
      return;
    }
    if(act.type==="all-drink"){
      const n=+act.n||1;
      (st.order||[]).forEach(id=>{sips[id]=(+sips[id]||0)+n});
      await update(indR("cgState"),{
        sips,lastLog:"🥂 CHEERS! Everyone took +"+n+" "+indUnitWord(n,dm)+"!",
        lastTone:"drink",lastLogTs:now
      });
      return;
    }
    if(act.type==="give-sips"&&act.targetUid){
      const n=+act.n||2;
      sips[act.targetUid]=(+sips[act.targetUid]||0)+n;
      await update(indR("cgState"),{
        sips,lastLog:"🎯 "+indOnName(act.byUid)+" proved it & handed "+n+" "+indUnitWord(n,dm)+" to "+indOnName(act.targetUid)+"!",
        lastTone:"prove",lastLogTs:now
      });
      return;
    }
    if(act.type==="dismiss-rule"&&act.id){
      const nextR=(st.activeRules||[]).filter(r=>r.id!==act.id);
      await update(indR("cgState"),{activeRules:nextR,lastLog:"📜 Table rule cleared.",lastTone:"",lastLogTs:now});
      return;
    }
    if(act.type==="use-power"&&act.id){
      const pw=(st.powers||[]).find(p=>p.id===act.id);
      if(!pw)return;
      const nextP=(st.powers||[]).filter(p=>p.id!==act.id);
      await update(indR("cgState"),{
        powers:nextP,lastLog:"⚡ "+indOnName(act.byUid)+" activated "+pw.label+"!",
        lastTone:"prove",lastLogTs:now
      });
    }
  }finally{indHostBusy=false}
}

// ---------- "I'M NOT DRUNK" RENDERER ----------
function indRender(){
  if(!indScreen)return;

  if(indScreen==="start"){
    const artThumb=window.CHIF_ART&&window.CHIF_ART.isReady("imnotdrunk")
      ?('<div class="ind-hero-thumb">'+window.CHIF_ART.imgHtml("imnotdrunk","","I'm NOT Drunk")+'</div>')
      :'<div class="ind-hero-thumb" style="display:grid;place-items:center;font-size:34px">🍻</div>';
    const totCards=IND_PACKS.reduce((s,p)=>s+p.cards.length,0);
    indMount(
      '<div class="ind-hero">'+artThumb+'<div class="ind-hero-copy"><small>ARE YOU READY TO PROVE IT?</small><b>I’M NOT DRUNK</b><p>'+totCards+' party cards across 4 decks — Prove It! sobriety tests, live votes, active table rules, Reverse &amp; Buddy powers!</p></div></div>'
      +'<div class="sc-mode-cards">'
      +'<button type="button" class="ind-mode-card m-off" data-ind="go-off"><div class="sc-mode-ico">📱</div><div><b>Offline Tabletop (Pass &amp; Play)</b><small>2–12 players on one phone! 3D flip deck, built-in challenge timer, active rules tray &amp; sobriety meter.</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'<button type="button" class="ind-mode-card m-on" data-ind="go-on"><div class="sc-mode-ico">🌐</div><div><b>Online Multiplayer (Own Phones)</b><small>Host a 7-char caution room! Synced 3D card flips, secret live Group Votes, hand out sips &amp; room custom cards.</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'</div>'
      +'<button type="button" class="btn ghost" style="margin:2px 0" data-ind="custom-open">✏️ My Custom Cards ('+indLocalCustom.length+')</button>'
    );
    return;
  }

  if(indScreen==="off-setup"){
    indMount(
      '<div class="sec"><h3><span>Players ('+indOffNames.length+'/12)</span></h3>'
      +indOffNames.map((n,i)=>'<div class="row"><input data-ind-pl="'+i+'" value="'+bgEsc(n)+'" placeholder="Player '+(i+1)+'" maxlength="16"><button type="button" class="ib" data-ind="del-pl" data-i="'+i+'" '+(indOffNames.length<=2?'disabled':'')+'>✕</button></div>').join("")
      +(indOffNames.length<12?'<button type="button" class="btn ghost" style="margin:6px 0 0;padding:10px" data-ind="add-pl">+ Add Player</button>':'')
      +'</div>'
      +'<div class="sec"><h3>Card Packs</h3><div class="chips">'
      +IND_PACKS.map(pk=>'<button type="button" class="chip '+(indOffPacks.includes(pk.id)?'on':'')+'" data-ind="off-pack" data-v="'+pk.id+'">'+pk.ico+' '+bgEsc(pk.name)+' ('+pk.cards.length+')</button>').join("")
      +'</div></div>'
      +'<div class="sec"><h3>Penalty Mode</h3><div class="chips">'
      +'<button type="button" class="chip '+(indOffDrinkMode==="sips"?'on':'')+'" data-ind="off-dmode" data-v="sips">🍺 Classic Sips</button>'
      +'<button type="button" class="chip '+(indOffDrinkMode==="points"?'on':'')+'" data-ind="off-dmode" data-v="points">🎯 Sober Penalty Points</button>'
      +'</div></div>'
      +'<button type="button" class="ind-btn-yel ind-font" data-ind="off-start">🍻 Shuffle Caution Deck &amp; Play</button>'
    );
    return;
  }

  if(indScreen==="off-game"&&indOff){
    const g=indOff;
    const drawer=g.players[g.turnIdx];
    const dm=g.drinkMode;
    const pStrip='<div class="ind-pstrip">'+g.players.map((p,i)=>'<div class="ind-ppod'+(i===g.turnIdx?' turn':'')+'">'
      +'<div class="ind-ppod-av">'+bgEsc(p.name[0].toUpperCase())+'</div>'
      +'<div class="ind-ppod-info"><b>'+bgEsc(p.name)+'</b><small>'+indSobrietyStatus(g.sips[p.id])+'</small></div>'
      +'<span class="ind-sip-badge">'+(+g.sips[p.id]||0)+'</span></div>').join("")+'</div>';
    const card=g.card;
    const timerHtml=(card&&card.timer>0)?('<div class="ind-timer-box"><div><small style="display:block;font-size:10px;font-weight:950;letter-spacing:1.2px;color:#a1a1aa">⏱ CHALLENGE TIMER</small><span class="ind-timer-clock'+(indTimerLeft<=0?' done':'')+'" id="ind-t-val">'+indTimerLeft+'s</span></div><button type="button" class="ind-power-chip" style="padding:8px 14px;font-size:13px" data-ind="timer-go">'+(indTimerRunning?'↻ Restart':(indTimerLeft<=0?'↻ Reset':'▶ Start Timer'))+'</button></div>'):'';

    let actHtml="";
    if(g.phase==="ready"){
      actHtml='<button type="button" class="ind-btn-yel" data-ind="off-draw">🃏 Flip First Card ('+bgEsc(drawer.name)+')</button>';
    }else if(indTargetPickOpen){
      actHtml='<div class="sec" style="background:#18181b;border-color:#ffe600;margin:0"><h3 style="color:#ffe600">🎯 Who takes +'+indTargetSips+' '+indUnitWord(indTargetSips,dm)+'?</h3>'
        +'<div class="ind-vote-grid">'+g.players.map(p=>'<button type="button" class="ind-vote-btn" data-ind="off-hit-target" data-v="'+p.id+'">'+bgEsc(p.name)+'</button>').join("")+'</div>'
        +'<button type="button" class="ind-btn-blk" style="margin-top:8px" data-ind="off-next">Skip / Next Card →</button></div>';
    }else if(card){
      if(card.type==="prove"||card.type==="dare"||card.type==="truth"){
        actHtml='<div class="ind-act-2col">'
          +'<button type="button" class="ind-btn-yel" data-ind="off-passed">✅ Passed / Did It! (Give '+(card.sips||2)+')</button>'
          +'<button type="button" class="ind-btn-blk" data-ind="off-failed">🍻 Failed / Drink '+(card.sips||2)+'</button>'
          +'</div>';
      }else if(card.type==="vote"||card.type==="mini"){
        actHtml='<div class="ind-act-2col">'
          +'<button type="button" class="ind-btn-yel" data-ind="off-pick-loser">🎯 Pick Who Drinks '+(card.sips||2)+'</button>'
          +'<button type="button" class="ind-btn-blk" data-ind="off-next">Next Card →</button>'
          +'</div>';
      }else{
        actHtml='<div class="ind-act-2col">'
          +'<button type="button" class="ind-btn-blk" data-ind="off-pick-loser">🍻 Log '+(card.sips||1)+' '+indUnitWord(card.sips||1,dm)+'</button>'
          +'<button type="button" class="ind-btn-yel" data-ind="off-next">Next Card →</button>'
          +'</div>';
      }
    }

    const rulesTray=(g.activeRules.length||g.powers.length)?('<div class="ind-rules-tray">'
      +(g.activeRules.length?'<small>📜 Active Table Rules</small>'+g.activeRules.map(r=>'<div class="ind-active-rule"><span>'+bgEsc(r.text)+'</span><button type="button" class="ib" style="width:28px;height:28px;font-size:12px" data-ind="off-del-rule" data-v="'+r.id+'">✕</button></div>').join(""):'')
      +(g.powers.length?'<small style="margin-top:4px">👑 Holdable Power Cards (Tap to Activate)</small><div class="chips">'+g.powers.map(p=>'<button type="button" class="ind-power-chip" data-ind="off-use-pow" data-v="'+p.id+'">'+bgEsc(p.ownerName)+': '+bgEsc(p.label)+'</button>').join("")+'</div>':'')
      +'</div>'):'';

    indMount('<div class="ind-arena">'
      +'<div class="ind-hud-top"><span class="ind-turn-pill">🍻 '+bgEsc(drawer.name)+'’s Turn</span><span class="ind-deck-pill">Deck: '+g.deck.length+' left</span></div>'
      +pStrip
      +(g.lastLog?'<div style="text-align:center;font-size:12.5px;font-weight:800;color:#ffe600">'+bgEsc(g.lastLog)+'</div>':'')
      +indCardHtml(card,drawer.name,g.otherName,dm,g.phase==="card"&&indCardFlipped,g.phase==="ready","off-draw")
      +timerHtml
      +actHtml
      +rulesTray
      +'</div>');
    return;
  }

  // ---------- ONLINE SCREENS ----------
  if(indScreen==="on-start"){
    indMount(
      '<div class="idg-intro ind-font" style="background:linear-gradient(145deg,#18181b,#09090b);border:2px solid #ffe600"><b style="color:#ffe600">🌐 I’m NOT Drunk Online</b><p style="color:#e4e4e7">Host a live 7-character caution room for 2–12 phones! Synced 3D card flips, secret live Group Voting, active table rules &amp; custom cards.</p></div>'
      +'<button type="button" class="ind-btn-yel ind-font" data-ind="on-hostform">🍻 Host I’m NOT Drunk Room</button>'
      +'<button type="button" class="ind-btn-blk ind-font" data-ind="on-joinform">Join Room with Code</button>'
    );
    return;
  }

  if(indScreen==="on-create"||indScreen==="on-join"){
    const isCreate=indScreen==="on-create";
    indMount(
      '<div class="idg-entry-hero ind-font" style="background:linear-gradient(145deg,#18181b,#09090b);border:2px solid #ffe600"><span style="color:#ffe600">'+(isCreate?'HOST I’M NOT DRUNK':'JOIN I’M NOT DRUNK')+'</span><b>'+(isCreate?'Open a caution table':'Enter the room code')+'</b><p>'+(isCreate?'Create a live 2–12 player room and share the 7-character code.':'Enter the 7-character room code shown on the host’s screen.')+'</p></div>'
      +profileFieldHtml()
      +(isCreate?'':'<div class="sec idg-code-entry"><h3>Room code</h3><input id="ind-code" maxlength="7" autocomplete="off" autocapitalize="characters" value="'+bgEsc(indJoinCode)+'" placeholder="7-character code"></div>')
      +'<button type="button" class="ind-btn-yel ind-font" data-ind="'+(isCreate?'on-make':'on-join')+'" '+(indBusy?'disabled':'')+'>'+(indBusy?(isCreate?'Creating room…':'Joining room…'):(isCreate?'Create Room':'Join Room'))+'</button>'
    );
    return;
  }

  if(indScreen==="on-lobby"&&indRoom){
    const ids=indOnIds();
    const selPacks=Array.isArray(indMeta.packs)&&indMeta.packs.length?indMeta.packs:["classic","prove","spicy","wild"];
    const dm=indMeta.drinkMode||"sips";
    const custCnt=Object.keys(indOnCustom||{}).length;
    const tvUid=indTvUid(),tvOn=Boolean(tvUid&&indOnPlayers[tvUid]),isMeTv=tvOn&&tvUid===H.uid;
    const tvCard=tvPartyLobbyCardHtml({prefix:"ind",isHost:indHost,meta:indMeta,playersMap:indOnPlayers,nameFn:indOnName,activeIds:ids});
    const tvRow=tvPartyLobbyRowHtml("ind",tvUid,indOnPlayers,indOnName,indHost);
    const plHtml=tvRow+ids.map(id=>{
      const pl=indOnPlayers[id]||{};
      const av=pl.photo?'<img class="idg-avatar" style="width:40px;height:40px;border-radius:10px" src="'+bgEsc(pl.photo)+'" alt="">':'<div class="idg-avatar" style="width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:#ffe600;color:#09090b;font-weight:1000">'+bgEsc((pl.name||"P")[0].toUpperCase())+'</div>';
      const tvBtn=indHost&&!tvOn?'<button type="button" class="tv-assign-btn" data-ind="tv-set" data-v="'+bgEsc(id)+'">📺 TV</button>':'';
      return '<div class="idg-player" style="background:#18181b;border-color:#3f3f46">'+av+'<b style="flex:1;min-width:0">'+bgEsc(pl.name||"Player")+(id===indMeta.hostUid?' 👑':'')+(id===H.uid?' (You)':'')+'</b>'+tvBtn+'</div>';
    }).join("");
    const setHtml=indHost?(
      '<div class="sec" style="background:#141418;border-color:#ffe60066"><h3>Card Packs</h3><div class="chips">'
      +IND_PACKS.map(pk=>'<button type="button" class="chip '+(selPacks.includes(pk.id)?'on':'')+'" data-ind="on-pack" data-v="'+pk.id+'">'+pk.ico+' '+bgEsc(pk.name)+' ('+pk.cards.length+')</button>').join("")
      +'</div></div>'
      +'<div class="sec" style="background:#141418;border-color:#ffe60066"><h3>Penalty Mode</h3><div class="chips">'
      +'<button type="button" class="chip '+(dm==="sips"?'on':'')+'" data-ind="on-dmode" data-v="sips">🍺 Classic Sips</button>'
      +'<button type="button" class="chip '+(dm==="points"?'on':'')+'" data-ind="on-dmode" data-v="points">🎯 Sober Penalty Points</button>'
      +'</div></div>'
    ):('<div class="sec" style="background:#141418;border-color:#ffe60066"><h3>Room Settings</h3><p class="idg-small" style="margin:0;color:#e4e4e7">🟡 Packs: <b>'+selPacks.map(id=>IND_PACKS.find(p=>p.id===id)?.name||id).join(", ")+'</b> · Mode: <b>'+(dm==="points"?"Penalty Points":"Classic Sips")+'</b></p></div>');

    indMount(
      '<div class="'+(isMeTv?'tv-big-code-hero':'idg-intro')+' ind-font" style="background:linear-gradient(145deg,#ffe600,#e5c900);border:2.5px solid #09090b;color:#09090b"><p style="margin:0;text-align:center;color:#18181b;font-weight:900">ROOM CODE</p><div class="idg-code" style="background:#09090b;border-color:#09090b;color:#ffe600;text-shadow:none">'+bgEsc(indRoom)+'</div><p style="text-align:center;color:#18181b;font-weight:800">I’m NOT Drunk · Share with 2–12 friends</p></div>'
      +tvCard
      +'<div class="sec" style="background:#141418;border-color:#3f3f46"><h3>Players · '+ids.length+'/12</h3>'+plHtml+'</div>'
      +'<button type="button" class="ind-btn-blk ind-font" data-ind="custom-open">✏️ Room Custom Cards ('+custCnt+') — Anyone Can Add!</button>'
      +setHtml
      +(indHost
        ?'<button type="button" class="ind-btn-yel ind-font" data-ind="on-start" '+(ids.length<2?'disabled':'')+'>'+(ids.length<2?'Need 2+ Players ('+ids.length+'/2)':'🍻 Shuffle Caution Deck & Start')+'</button>'
        :'<div class="cah-wait-box">Waiting for '+bgEsc(indOnName(indMeta.hostUid))+' to deal the caution deck…</div>')
      +'<button type="button" class="btn ghost" data-ind="on-leave">'+(indHost?'Close Room':'Leave Room')+'</button>'
    );
    return;
  }

  if(indScreen==="on-game"&&indRoom){
    const st=indOnState||{};
    const order=(Array.isArray(st.order)?st.order:indOnIds()).filter(id=>indOnPlayers[id]);
    const dm=st.drinkMode||"sips";
    const sips=st.sips||{};
    const isDrawer=st.drawerUid===H.uid;
    const canAdvance=isDrawer||indHost;
    const card=st.card||null;
    const pStrip='<div class="ind-pstrip">'+order.map(id=>{
      const pl=indOnPlayers[id]||{};
      const av=pl.photo?'<img src="'+bgEsc(pl.photo)+'" alt="">':bgEsc((pl.name||"P")[0].toUpperCase());
      return '<div class="ind-ppod'+(id===st.drawerUid?' turn':'')+'">'
        +'<div class="ind-ppod-av">'+av+'</div>'
        +'<div class="ind-ppod-info"><b>'+bgEsc(indOnName(id))+(id===H.uid?' (You)':'')+'</b><small>'+indSobrietyStatus(sips[id])+'</small></div>'
        +'<span class="ind-sip-badge">'+(+sips[id]||0)+'</span></div>';
    }).join("")+'</div>';

    const timerHtml=(card&&card.timer>0)?('<div class="ind-timer-box"><div><small style="display:block;font-size:10px;font-weight:950;letter-spacing:1.2px;color:#a1a1aa">⏱ CHALLENGE TIMER</small><span class="ind-timer-clock'+(indTimerLeft<=0?' done':'')+'" id="ind-t-val">'+indTimerLeft+'s</span></div><button type="button" class="ind-power-chip" style="padding:8px 14px;font-size:13px" data-ind="timer-go">'+(indTimerRunning?'↻ Restart':(indTimerLeft<=0?'↻ Reset':'▶ Start Timer'))+'</button></div>'):'';

    let actHtml="";
    if(st.phase==="ready"){
      actHtml=canAdvance
        ?'<button type="button" class="ind-btn-yel" data-ind="on-draw">🃏 Flip First Card</button>'
        :'<div class="cah-wait-box">Waiting for '+bgEsc(indOnName(st.drawerUid))+' to flip the first card…</div>';
    }else if(card&&card.type==="vote"){
      if(st.voteReveal){
        const rev=st.voteReveal;
        actHtml='<div class="sec" style="background:#18181b;border-color:#ffe600;margin:0"><h3 style="color:#ffe600">🗳️ Vote Results</h3>'
          +order.map(id=>{
            const vc=rev.tally?.[id]||0;
            const isW=(rev.winners||[]).includes(id);
            return '<div class="ind-active-rule" style="margin-bottom:5px;'+(isW?'border-color:#ffe600;background:#292308':'')+'"><span>'+(isW?'🍻 ':'')+bgEsc(indOnName(id))+'</span><b style="color:#ffe600">'+vc+' '+(vc===1?'vote':'votes')+'</b></div>';
          }).join("")
          +(canAdvance?'<button type="button" class="ind-btn-yel" style="margin-top:8px" data-ind="on-draw">🃏 Next Card →</button>':'<div class="idg-small" style="text-align:center;margin-top:6px">Waiting for '+bgEsc(indOnName(st.drawerUid))+' to draw next…</div>')
          +'</div>';
      }else{
        const vUids=Array.isArray(st.votedUids)?st.votedUids:[];
        actHtml='<div class="sec" style="background:#18181b;border-color:#38bdf8;margin:0"><h3 style="color:#38bdf8">🗳️ Secret Vote ('+vUids.length+'/'+order.length+' voted)</h3>'
          +(indOnMyVote
            ?'<p class="idg-small" style="text-align:center;color:#4ade80;font-weight:800;margin:6px 0">✅ You voted for '+bgEsc(indOnName(indOnMyVote))+'! Waiting for everyone else…</p>'
            :'<div class="ind-vote-grid">'+order.map(id=>'<button type="button" class="ind-vote-btn'+(indVoteSel===id?' on':'')+'" data-ind="on-vote-pick" data-v="'+id+'">'+bgEsc(indOnName(id))+'</button>').join("")+'</div>'
             +'<button type="button" class="ind-btn-yel" style="margin-top:8px" data-ind="on-vote-lock" '+(indVoteSel?'':'disabled')+'>🗳️ Lock Secret Vote</button>')
          +'</div>';
      }
    }else if(indTargetPickOpen){
      actHtml='<div class="sec" style="background:#18181b;border-color:#ffe600;margin:0"><h3 style="color:#ffe600">🎯 Hand Out '+indTargetSips+' '+indUnitWord(indTargetSips,dm)+' To:</h3>'
        +'<div class="ind-vote-grid">'+order.map(id=>'<button type="button" class="ind-vote-btn" data-ind="on-give-target" data-v="'+id+'">'+bgEsc(indOnName(id))+'</button>').join("")+'</div>'
        +'<button type="button" class="ind-btn-blk" style="margin-top:8px" data-ind="on-cancel-target">Cancel</button></div>';
    }else if(card){
      const pen=+card.sips||1;
      const myDrinkBtn='<button type="button" class="ind-btn-blk" data-ind="on-self-drink" data-n="'+pen+'">🍻 I Drank (+'+pen+')</button>';
      const giveBtn='<button type="button" class="ind-btn-blk" style="border-color:#4ade80;color:#4ade80" data-ind="on-open-give" data-n="'+pen+'">✅ Passed! Give '+pen+'</button>';
      const nextBtn=canAdvance?'<button type="button" class="ind-btn-yel" data-ind="on-draw">🃏 Next Card →</button>':'';
      actHtml='<div class="ind-act-2col">'+myDrinkBtn+((card.type==="prove"||card.type==="dare"||card.type==="truth")&&isDrawer?giveBtn:'<button type="button" class="ind-btn-blk" data-ind="on-open-give" data-n="'+pen+'">🎯 Give '+pen+'</button>')+'</div>'
        +(nextBtn||'<div class="idg-small" style="text-align:center">Anyone can tap <b>I Drank</b> · Waiting for '+bgEsc(indOnName(st.drawerUid))+' to flip next card</div>');
    }

    const rules=Array.isArray(st.activeRules)?st.activeRules:[];
    const powers=Array.isArray(st.powers)?st.powers:[];
    const rulesTray=(rules.length||powers.length)?('<div class="ind-rules-tray">'
      +(rules.length?'<small>📜 Active Table Rules</small>'+rules.map(r=>'<div class="ind-active-rule"><span>'+bgEsc(r.text)+'</span>'+(indHost?'<button type="button" class="ib" style="width:28px;height:28px;font-size:12px" data-ind="on-del-rule" data-v="'+bgEsc(r.id)+'">✕</button>':'')+'</div>').join(""):'')
      +(powers.length?'<small style="margin-top:4px">👑 Active Power Cards</small><div class="chips">'+powers.map(p=>'<button type="button" class="ind-power-chip" '+(p.ownerUid===H.uid||indHost?'data-ind="on-use-pow" data-v="'+bgEsc(p.id)+'"':'disabled')+'>'+bgEsc(p.ownerName)+': '+bgEsc(p.label)+'</button>').join("")+'</div>':'')
      +'</div>'):'';

    if(indIsTvScreen()){
      const topbar=tvPartyTopbarHtml({
        ico:"🍻",title:"I’m NOT Drunk",sub:"Drawer: "+indOnName(st.drawerUid)+" · Deck: "+(st.deckLeft||0)+" cards",
        pillsHtml:'<span class="tvp-pill gold">ROOM '+bgEsc(indRoom)+'</span>',
        prefix:"ind",meta:indMeta,isHost:indHost
      });
      let voteStage="";
      if(card&&card.type==="vote"){
        if(st.voteReveal){
          const rev=st.voteReveal;
          voteStage='<div class="sec" style="background:#18181b;border-color:#ffe600;margin:0"><h3 style="color:#ffe600">🗳️ Vote Results</h3>'
            +'<div class="tvp-tv-score-rail">'+order.map(id=>{
              const vc=rev.tally?.[id]||0,isW=(rev.winners||[]).includes(id);
              return '<span class="tvp-tv-spod'+(isW?' hot':'')+'">'+(isW?'🍻 ':'')+bgEsc(indOnName(id))+' <span class="tvp-tv-spod-pts">'+vc+'</span></span>';
            }).join("")+'</div></div>';
        }else{
          const vUids=Array.isArray(st.votedUids)?st.votedUids:[];
          voteStage='<div class="tvp-slots-grid">'+order.map(id=>tvPartySlotCardHtml({
            name:indOnName(id),photo:indOnPlayers[id]?.photo||"",
            locked:vUids.includes(id),short:true,
            backCls:"bk-ind",backIco:"🗳️",backBrand:"VOTE",lockLbl:"VOTED",
            emptyIco:"🍻",emptyLbl:"Voting…"
          })).join("")+'</div>';
        }
      }
      indMount('<div class="tvp-stage th-ind">'+topbar+pStrip
        +(st.lastLog?'<div style="text-align:center;font-size:15px;font-weight:900;color:#ffe600">'+bgEsc(st.lastLog)+'</div>':'')
        +indCardHtml(card,indOnName(st.drawerUid),indOnName(st.otherUid),dm,st.phase==="card"&&indCardFlipped,indHost,"on-draw")
        +timerHtml+voteStage+rulesTray
        +(indHost?'<button type="button" class="ind-btn-yel" style="max-width:360px;margin:0 auto" data-ind="on-draw">'+(st.phase==="ready"?'🃏 Flip First Card':'🃏 Next Card →')+'</button>':'')
        +'</div>');
      return;
    }
    if(indIsTvOnlyCtrl()){
      const ctrlBar=tvPartyCtrlBarHtml("🍻","I’m NOT Drunk",(+sips[H.uid]||0)+" "+indUnitWord(+sips[H.uid]||0,dm));
      const miniCard=card?('<div style="padding:10px 12px;border-radius:14px;background:#18181b;border:1.5px solid #ffe600;color:#fff;font-size:13.5px;font-weight:800"><span class="ind-type-pill t-'+bgEsc(card.type)+'" style="margin:0 6px 0 0;font-size:10px">'+indTypeLabel(card.type)+'</span>'+indFormatPromptHtml(card.text,indOnName(st.drawerUid),indOnName(st.otherUid))+'</div>'):'';
      indMount('<div class="ind-arena">'+ctrlBar+miniCard+timerHtml+actHtml+rulesTray+'</div>');
      return;
    }

    indMount('<div class="ind-arena">'
      +'<div class="ind-hud-top"><span class="ind-turn-pill">🍻 '+bgEsc(indOnName(st.drawerUid))+(isDrawer?' (Your Draw!)':'’s Turn')+'</span><span class="ind-deck-pill">Deck: '+(st.deckLeft||0)+'</span></div>'
      +pStrip
      +(st.lastLog?'<div style="text-align:center;font-size:12.5px;font-weight:850;color:#ffe600">'+bgEsc(st.lastLog)+'</div>':'')
      +indCardHtml(card,indOnName(st.drawerUid),indOnName(st.otherUid),dm,st.phase==="card"&&indCardFlipped,st.phase==="ready"&&canAdvance,"on-draw")
      +timerHtml
      +actHtml
      +rulesTray
      +'</div>');
    return;
  }
}

// ---------- "I'M NOT DRUNK" INPUT & CLICK HANDLERS ----------
CHIF.input.onInput(["#ind-code", "data-ind-pl"],e=>{
  const t=e.target;if(!t)return;
  if(t.id==="ind-code"){indJoinCode=t.value.toUpperCase();return}
  if(t.dataset&&t.dataset.indPl!=null){indOffNames[+t.dataset.indPl]=t.value;return}
},true);

CHIF.input.onClick(["data-ind"],async e=>{
  const btn=e.target.closest("[data-ind]");
  if(!btn)return;
  const a=btn.dataset.ind;
  if((a==="rules-close"||a==="custom-close")&&btn.classList.contains("idg-modal")&&e.target!==btn)return;
  e.preventDefault();e.stopImmediatePropagation();
  indErr="";
  try{
    if(a==="rules-open"){indRulesOpen=true;window.CHIF_SFX?.play("modal");indRender();return}
    if(a==="rules-close"){indRulesOpen=false;indRender();return}
    if(a==="custom-open"){indCustomOpen=true;window.CHIF_SFX?.play("modal");indRender();return}
    if(a==="custom-close"){indCustomOpen=false;indRender();return}
    if(a==="cust-cat"){indCustomCat=btn.dataset.v||"classic";indRender();return}

    if(a==="loc-add-custom"){
      const ta=document.getElementById("ind-cust-inp");
      const lines=(ta?.value||"").split(/\n+/).map(x=>x.trim().slice(0,150)).filter(Boolean);
      if(!lines.length){catShowToast("Type at least one card!");return}
      lines.forEach(text=>{if(indLocalCustom.length<80)indLocalCustom.unshift({type:indCustomCat,text,sips:2})});
      indSaveLocalCustom();
      catShowToast("✨ Saved "+lines.length+" custom card(s)!");
      indRender();return;
    }
    if(a==="loc-del-custom"){
      const i=+btn.dataset.i;
      if(i>=0&&i<indLocalCustom.length){indLocalCustom.splice(i,1);indSaveLocalCustom();indRender()}
      return;
    }
    if(a==="on-add-custom"){
      if(!indRoom)return;
      const ta=document.getElementById("ind-cust-inp");
      const lines=(ta?.value||"").split(/\n+/).map(x=>x.trim().slice(0,150)).filter(Boolean);
      if(!lines.length){catShowToast("Type at least one card!");return}
      const myName=indOnName(H.uid);
      await Promise.all(lines.slice(0,20).map((text,k)=>set(indR("scCustom/c_"+Date.now()+"_"+k+"_"+Math.random().toString(36).slice(2,5)),{type:indCustomCat,text,sips:2,by:myName,byUid:H.uid,ts:Date.now()})));
      if(ta)ta.value="";
      catShowToast("✨ Added "+lines.length+" to room deck!");
      return;
    }
    if(a==="on-del-custom"){if(indRoom&&btn.dataset.v)await remove(indR("scCustom/"+btn.dataset.v));return}

    if(a==="home"){
      if(indRoom&&!(await CHIF.ui.confirm(indHost?"Close this I’m NOT Drunk room for everyone?":"Leave this room?")))return;
      if(indRoom){await indOnLeave();return}
      indStopAll();
      if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();else location.reload();
      return;
    }
    if(a==="back"){
      if(indScreen==="start"){indReturnCardsHub();return}
      if(indScreen==="off-setup"||indScreen==="on-start"){indScreen="start";indRender();return}
      if(indScreen==="on-create"||indScreen==="on-join"){indScreen="on-start";indRender();return}
      if(indScreen==="off-game"){
        if(indOff&&!(await CHIF.ui.confirm("Exit this I’m NOT Drunk session?")))return;
        indStopTimer();indOff=null;indScreen="off-setup";indRender();return;
      }
      if(indRoom){
        if(!(await CHIF.ui.confirm(indHost?"Close this I’m NOT Drunk room for everyone?":"Leave this room?")))return;
        await indOnLeave();return;
      }
      indReturnCardsHub();return;
    }

    if(a==="go-off"){indScreen="off-setup";indRender();return}
    if(a==="go-on"){indScreen="on-start";indRender();return}
    if(a==="add-pl"){if(indOffNames.length<12){indOffNames.push("Player "+(indOffNames.length+1));indRender()}return}
    if(a==="del-pl"){const i=+btn.dataset.i;if(indOffNames.length>2&&i>=0){indOffNames.splice(i,1);indRender()}return}
    if(a==="off-pack"){
      const id=btn.dataset.v;
      const nxt=indOffPacks.includes(id)?indOffPacks.filter(x=>x!==id):[...indOffPacks,id];
      if(!nxt.length){catShowToast("Keep at least 1 pack enabled!");return}
      indOffPacks=nxt;indRender();return;
    }
    if(a==="off-dmode"){indOffDrinkMode=btn.dataset.v==="points"?"points":"sips";indRender();return}
    if(a==="off-start"){indOffStart();return}
    if(a==="off-draw"){indOffDrawNext();return}
    if(a==="timer-go"){
      const sec=(indOff?indOff.card?.timer:indOnState.card?.timer)||10;
      indStartChallengeTimer(sec);return;
    }

    // Offline turn outcomes
    if(a==="off-passed"&&indOff){
      indTargetSips=+indOff.card?.sips||2;indTargetPickOpen=true;
      window.CHIF_SFX?.play("indProve");indRender();return;
    }
    if(a==="off-failed"&&indOff){
      const d=indOff.players[indOff.turnIdx],n=+indOff.card?.sips||2;
      indOff.sips[d.id]=(+indOff.sips[d.id]||0)+n;
      indOff.lastLog="🍻 "+d.name+" failed & took +"+n+" "+indUnitWord(n,indOff.drinkMode)+"!";
      window.CHIF_SFX?.play("indDrink");
      indOff.turnIdx=(indOff.turnIdx+1)%indOff.players.length;
      indOffDrawNext();return;
    }
    if(a==="off-pick-loser"&&indOff){
      indTargetSips=+indOff.card?.sips||2;indTargetPickOpen=true;indRender();return;
    }
    if(a==="off-hit-target"&&indOff){
      const tid=btn.dataset.v,pl=indOff.players.find(p=>p.id===tid);
      if(pl){
        indOff.sips[tid]=(+indOff.sips[tid]||0)+indTargetSips;
        indOff.lastLog="🍻 "+pl.name+" took +"+indTargetSips+" "+indUnitWord(indTargetSips,indOff.drinkMode)+"!";
        window.CHIF_SFX?.play("indDrink");
      }
      indTargetPickOpen=false;
      indOff.turnIdx=(indOff.turnIdx+1)%indOff.players.length;
      indOffDrawNext();return;
    }
    if(a==="off-next"&&indOff){
      indOff.turnIdx=(indOff.turnIdx+1)%indOff.players.length;
      indOffDrawNext();return;
    }
    if(a==="off-del-rule"&&indOff){
      indOff.activeRules=indOff.activeRules.filter(r=>r.id!==btn.dataset.v);indRender();return;
    }
    if(a==="off-use-pow"&&indOff){
      const pw=indOff.powers.find(p=>p.id===btn.dataset.v);
      if(pw){
        indOff.powers=indOff.powers.filter(p=>p.id!==pw.id);
        indOff.lastLog="⚡ "+pw.ownerName+" activated "+pw.label+"!";
        window.CHIF_SFX?.play("indProve");indRender();
      }
      return;
    }

    // Online actions
    if(a==="on-hostform"){H.resetInlineProfile();indScreen="on-create";indRender();return}
    if(a==="on-joinform"){H.resetInlineProfile();indJoinCode="";indScreen="on-join";indRender();return}
    if(a==="on-make"){await indOnCreate();return}
    if(a==="on-join"){await indOnJoin();return}
    if(a==="on-leave"){await indOnLeave();return}
    if(a==="on-pack"){
      if(!indHost||!indRoom)return;
      const pk=btn.dataset.v;
      const cur=Array.isArray(indMeta.packs)?[...indMeta.packs]:["classic","prove","spicy","wild"];
      const nxt=cur.includes(pk)?cur.filter(x=>x!==pk):[...cur,pk];
      if(!nxt.length){catShowToast("Keep at least 1 pack enabled!");return}
      await update(indR("meta"),{packs:nxt});return;
    }
    if(a==="tv-set"&&indHost&&indRoom){const v=String(btn.dataset.v||"");await update(indR("meta"),{tvUid:v,tvFocus:indMeta.tvFocus||"tv-only"});if(typeof catShowToast==="function")catShowToast(v?("📺 TV Screen: "+indOnName(v)):"📺 TV Screen turned off");return}
    if(a==="tv-focus"&&(indHost||indIsTvScreen())&&indRoom){await update(indR("meta"),{tvFocus:btn.dataset.v==="both"?"both":"tv-only"});return}
    if(a==="on-dmode"){if(indHost&&indRoom)await update(indR("meta"),{drinkMode:btn.dataset.v==="points"?"points":"sips"});return}
    if(a==="on-start"){await indHostStartMatch();return}
    if(a==="on-draw"){await set(indR("cgAction"),{type:"draw",byUid:H.uid,ts:Date.now()});return}
    if(a==="on-self-drink"){await set(indR("cgAction"),{type:"self-drink",n:+btn.dataset.n||1,byUid:H.uid,ts:Date.now()});return}
    if(a==="on-open-give"){indTargetSips=+btn.dataset.n||2;indTargetPickOpen=true;indRender();return}
    if(a==="on-cancel-target"){indTargetPickOpen=false;indRender();return}
    if(a==="on-give-target"){
      indTargetPickOpen=false;
      await set(indR("cgAction"),{type:"give-sips",targetUid:btn.dataset.v,n:indTargetSips,byUid:H.uid,ts:Date.now()});
      return;
    }
    if(a==="on-vote-pick"){indVoteSel=btn.dataset.v||"";window.CHIF_SFX?.play("soft");indRender();return}
    if(a==="on-vote-lock"){
      if(!indRoom||!indVoteSel)return;
      const seq=+indOnState.cardSeq||0;
      await set(indR("wyrVotes/"+seq+"/"+H.uid),{targetUid:indVoteSel,ts:Date.now()});
      window.CHIF_SFX?.play("lockIn");return;
    }
    if(a==="on-del-rule"){await set(indR("cgAction"),{type:"dismiss-rule",id:btn.dataset.v,byUid:H.uid,ts:Date.now()});return}
    if(a==="on-use-pow"){await set(indR("cgAction"),{type:"use-power",id:btn.dataset.v,byUid:H.uid,ts:Date.now()});return}
  }catch(err){
    indErr=err?.message||String(err);
    indRender();
  }
},true);




  return {
    id: "imnotdrunk",
    kind: "ind",
    title: "I’m NOT Drunk",
    open: indOpenGame,
    onSync: async (code, isHost) => { indRoom = code; indHost = isHost; return indOnSync(code, isHost); },
    stopAll: indStopAll,
    render: indRender,
    getScreen: () => indScreen,
    getRoom: () => indRoom,
    isHost: () => indHost,
    setError: (msg) => { indErr = msg; indRender(); },
    retrySync: () => { if(indRoom && indSyncErr){ indSyncErr = false; indOnSync(indRoom, indHost); return true; } return false; }
  };

}
