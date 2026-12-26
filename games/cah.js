/* ============================================================================
   CHIFCHAF Lazy Game Module — cah (Phase 12 · v238)
   Loaded on demand via CHIF.loader.load('cah')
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
// CARD TABLE: CARDS AGAINST HUMANITY (ONLINE MULTIPLAYER · 3–10 PLAYERS) v89
// Iconic Stark Black & White Monochrome Theme · Pick 1 & Pick 2 · Card Czar
// Rando Cardrissian Bot · Custom Room Black & White Card Creator
// Uses deployed Firebase_database_rules_v15.json nodes (meta, players, cgState,
// cgDeck, cgHands/$uid, wyrVotes/$round/$uid, cgAction, scCustom) — zero rule edits!
// ============================================================================
const CAH_CUSTOM_KEY="chif_cah_custom_v1";

const CAH_PACKS=[
  {
    id:"classic",ico:"⬛",name:"Classic Chaos",
    desc:"Iconic absurd, ironic & hilariously wrong party prompts",
    black:[
      "____. That's how I want to die.",
      "What's my secret power? ____.",
      "Why can't I sleep at night? ____.",
      "What did I bring back from holiday? ____.",
      "Next from J.K. Rowling: Harry Potter and the Chamber of ____.",
      "What's that smell? ____.",
      "I got 99 problems, but ____ ain't one.",
      "What ended my last relationship? ____.",
      "What's the next Happy Meal toy? ____.",
      "Coming to Broadway this season: ____: The Musical.",
      "Instead of coal, Santa now gives bad children ____.",
      "What's a girl's best friend? ____.",
      "In his new action movie, Tom Cruise must outrun ____.",
      "____: Good to the last drop.",
      "____: Kid-tested, mother-approved.",
      "What's the most emo thing ever? ____.",
      "What's there a ton of in heaven? ____.",
      "During my awkward teenage phase, I was really into ____.",
      "What will always get you laid? ____.",
      "Lifetime presents: ____, the Story of ____.",
      "Step 1: ____. Step 2: ____. Step 3: Profit.",
      "I never truly understood ____ until I encountered ____.",
      "What did the doctor find in my X-ray? ____.",
      "My gym routine consists of 10 minutes of cardio and 50 minutes of ____.",
      "The class field trip was completely ruined by ____.",
      "What's my anti-drug? ____.",
      "Before I kill you, Mr. Bond, I must show you ____.",
      "When I am a billionaire, I shall erect a 50-foot statue to commemorate ____.",
      "I drink to forget ____.",
      "What's the new fad diet? ____.",
      "This is the way the world ends — not with a bang, but with ____.",
      "Make a haiku? Forget it — just give me ____ and ____.",
      "In a world ravaged by ____, our only solace is ____.",
      "What's hiding under my bed? ____.",
      "Scientists have just discovered that dinosaurs actually went extinct due to ____.",
      "My autobiography will simply be titled: ____."
    ],
    white:[
      "Passive-aggressive Post-it notes.","Crippling debt.","Fierce eye contact during a handshake.",
      "An honest-to-goodness midlife crisis.","A disappointing birthday party.","Accidentally replying all.",
      "Pretending to care.","A seagull with absolutely nothing to lose.","Crying in the club.",
      "Vigorous jazz hands.","My browser history.","A suspiciously damp handshake.",
      "Uncontrolled giggling at a serious moment.","Two raccoons in a trench coat.","A deeply unsettling wax museum.",
      "The sheer audacity.","A microwave that only heats the bowl.","An aggressive amount of glitter.",
      "Forgetting someone's name 0.4 seconds after hearing it.","Existential dread at 3:14 AM.",
      "A mime having a breakdown.","Emotional baggage that exceeds carry-on limits.","An expired coupon.",
      "Blaming it on Mercury being in retrograde.","A Victorian ghost who only judges your outfits.",
      "Aggressive finger guns.","Waving back at someone who wasn't waving at you.",
      "A motivational speaker living in a van.","Loudly whispering a secret.","Clapping when the plane lands.",
      "Eating shredded cheese straight from the bag at midnight.","A horse with an unexpectedly high credit score.",
      "Rehearsing an argument in the shower and still losing.","Ghosting everyone to become a lighthouse keeper.",
      "A pyramid scheme disguised as wellness.","An oddly specific restraining order.","Tax evasion.",
      "Three hours of unsolicited crypto advice.","A toddler wielding a permanent marker.","Weaponised incompetence.",
      "Sending a risky text and immediately throwing the phone across the room.","Poor life choices.",
      "A really, really tiny violin.","Licking the knife when nobody is looking.","Absolute radio silence.",
      "Getting stuck in a revolving door.","Overthinking a 2-word text message.","A haunted Victorian doll.",
      "A surprise PowerPoint presentation.","Telling everyone you're 'fine' while visibly spiralling.",
      "Running out of toilet roll at a friend's house.","An aggressively loud sneeze in a library.",
      "A pigeon that clearly runs this neighbourhood.","Main character syndrome.","A 45-minute voice note.",
      "Accidentally liking a photo from 2017.","Falling asleep in a bowling alley.","A cursed IKEA instruction manual.",
      "Starting a podcast nobody asked for.","Saying 'you too' when the waiter says enjoy your meal.",
      "A suspiciously cheap tattoo.","Chaotic neutral energy.","A deeply unnecessary sequel.",
      "Tripping over completely flat ground.","Wearing sunglasses indoors to hide the pain.",
      "A mysterious stain on the ceiling.","An overly competitive game of Monopoly.","Pure, unfiltered hubris.",
      "A goose holding a butter knife.","Buying a gym membership purely for the aesthetic.",
      "Walking into a glass door at full confidence.","Forgetting to attach the file.",
      "A medieval peasant seeing a Dorito for the first time.","Dramatically staring out of a rainy bus window.",
      "A dramatic gasp followed by nothing.","Giving terrible advice with 100% confidence.",
      "A rogue shopping trolley with a mind of its own.","Pretending to understand the stock market.",
      "The sound of 40 unread notifications.","A mildly haunted toaster.","Sprinting up the stairs after turning the lights off.",
      "A cat knocking your water glass off the table while staring into your soul."
    ]
  },
  {
    id:"uk",ico:"🇬🇧",name:"UK & Pub Night",
    desc:"Spoons carpets, Greggs, rail strikes & passive-aggressive British energy",
    black:[
      "Nothing ruins a lovely Sunday roast quite like ____.",
      "Wetherspoons has just announced a brand new Curry Club special: ____.",
      "Great Western Railway apologises for the delay. This is due to ____.",
      "What did I find on the sticky carpet of a Wetherspoons at 11 PM? ____.",
      "The secret ingredient inside a Greggs sausage roll is actually ____.",
      "What really happens in the queue at Tesco Express? ____.",
      "To prove you're truly British, you must survive ____ without complaining out loud.",
      "My ideal Tesco Meal Deal consists of ____, ____, and a warm bottle of water.",
      "Why did the group chat suddenly go completely silent after last night? ____.",
      "The bouncer took one look at me and said: 'Sorry mate, not tonight — too much ____.'",
      "What is the King secretly hiding inside Buckingham Palace? ____.",
      "Nothing brings a British pub together like ____.",
      "I knew the night out had gone too far when I woke up next to ____.",
      "BBC Breaking News: The UK has officially run out of ____.",
      "What's waiting at the top of the 4-mile walk to the Wetherspoons toilets? ____.",
      "When someone bumps into me in London, I immediately apologise for ____.",
      "Forget Love Island — ITV's next hit reality show is just 12 people trapped with ____.",
      "You haven't lived until you've tried ____ at 2 AM outside a kebab shop.",
      "My mate swears by ____ as the ultimate hangover cure.",
      "In the next budget, the UK government is replacing ____ with ____."
    ],
    white:[
      "The 15-minute trek to the Wetherspoons toilets.","A lukewarm Greggs steak bake.",
      "A £3.60 Tesco Meal Deal that changes your life.","Leaves on the railway line.",
      "Saying 'sorry' when someone else steps on your foot.","A cheeky Nando's with the lads.",
      "A pitcher of Woo Woo that tastes like nuclear waste.","Aggressive tutting in a quiet train carriage.",
      "A seagull stealing your chips in Brighton.","Three pints deep on an empty stomach.",
      "A traffic cone proudly placed on a statue's head.","Putting the kettle on during a national crisis.",
      "The dreaded 'unexpected item in bagging area'.","A kebab that weighs more than a newborn.",
      "Losing your mates in the smoking area.","A slightly damp British summer barbecue.",
      "Getting ID'd for an energy drink at age 25.","An unprovoked round of Jaegerbombs.",
      "Paying £7.40 for a pint in London and silently crying.","The last bus home driving straight past you.",
      "Trying to split a restaurant bill with 9 people.","A suspiciously sticky nightclub floor.",
      "Someone shouting 'WAYYY!' when a glass smashes.","A passive-aggressive 'per my last email'.",
      "Calling someone 'mate' when you're actually furious.","Standing in the rain pretending it's 'just drizzle'.",
      "An Aldi middle-aisle wetsuit you definitely didn't need.","Eating cold pizza off the box on a Sunday morning.",
      "A suspicious Uber rating of 4.12.","Forgetting to tap out on the Tube.",
      "A nan who makes dangerously strong cups of tea.","Claiming you're 'just going for one quiet pint'.",
      "A fierce debate over whether jam or cream goes first.","Ordering garlic mayo as a beverage.",
      "A nightclub DJ playing Mr. Brightside for the third time.","A flat pint with zero head.",
      "Accidentally locking eyes with a stranger on the Underground.","A rogue fox staring at you on the walk home.",
      "Finding a £5 note in a coat from last winter.","A completely unhinged pub quiz team name.",
      "Spending £40 on a round and pretending it didn't hurt.","Getting trapped in a polite 'no, after you' loop.",
      "A deeply cursed motorway service station.","The silent panic when the contactless card declines.",
      "A suspiciously cheap corner-shop energy drink.","Someone clapping the exact millisecond the sun comes out."
    ]
  },
  {
    id:"uni",ico:"🎓",name:"Uni & Flatmates",
    desc:"3 AM deadlines, group projects, student finance & shared kitchen crime scenes",
    black:[
      "My lecturer stared straight at me when they asked who submitted ____.",
      "What did we discover growing at the back of the student house fridge? ____.",
      "My final year dissertation is secretly just 10,000 words about ____.",
      "Why did our group project fall apart at 11:58 PM? ____.",
      "Student Finance just dropped! Time to blow it all on ____.",
      "The 9 AM lecture was cancelled due to ____.",
      "What's the only thing keeping me awake during exam season? ____.",
      "Our landlord refused to return the deposit because of ____.",
      "Freshers' Week in two cards: ____ followed immediately by ____.",
      "My flatmate swears they 'always clean up', yet the sink is full of ____.",
      "I skipped three lectures this week purely for ____.",
      "The university Wi-Fi crashed right as I was uploading ____.",
      "What's really inside a student's 'emergency meal'? ____.",
      "My CV says 'proficient in teamwork', which really means ____.",
      "How did I pass that module without opening a single slide? ____.",
      "At 4 AM in the 24-hour library, you'll always find ____.",
      "My flatmate's 3 AM cooking smelled suspiciously like ____.",
      "Between ____ and ____, my degree is hanging by a thread."
    ],
    white:[
      "Submitting an assignment at 23:59:54.","A group project teammate who vanishes until submission day.",
      "Student Finance landing and disappearing in 48 hours.","An unwashed frying pan 'soaking' since October.",
      "Three scoops of protein powder and a prayer.","A 9 AM lecture after a 4 AM night out.",
      "The fire alarm going off at 3:30 AM because of burnt toast.","Eating plain pasta with ketchup for dinner.",
      "Opening 47 browser tabs and calling it revision.","A landlord painting straight over a light switch.",
      "Pretending to take notes while online shopping.","A mysterious Tupperware container that now has a pulse.",
      "Borrowing your flatmate's milk and acting innocent.","Googling 'is it too late to drop out and become a farmer'.",
      "An all-nighter fuelled purely by Monster and panic.","Sitting in the library for 6 hours and writing 1 sentence.",
      "A broken campus printer that senses fear.","Wearing the exact same hoodie for four consecutive days.",
      "A lecture slide with 900 words in 8-point font.","Telling your parents you're 'eating really healthy'.",
      "A group chat muted since week two.","Forgetting to save before Windows forces an update.",
      "Splitting a £12 pizza four ways.","A textbook that costs £85 and gets opened once.",
      "Citing Wikipedia via its bottom references like a criminal mastermind.","A laptop fan sounding like a Boeing 747.",
      "Saying 'I'll start properly on Monday' every single week.","A mysteriously missing fork collection.",
      "Taking a 'quick 20-minute nap' and waking up in 2029.","Walking into the wrong lecture hall and committing to it.",
      "A shared bathroom that violates the Geneva Convention.","Writing 'in conclusion' when you haven't made a point yet.",
      "Drinking instant coffee out of a measuring jug.","Getting 40% and celebrating like you won the World Cup.",
      "A stack of unopened council tax exemption letters.","An aggressively squeaky library chair.",
      "Trying to explain your degree to relatives at Christmas.","Using ChatGPT to summarise a 2-sentence email."
    ]
  },
  {
    id:"spicy",ico:"🌶️",name:"After Dark",
    desc:"Cheeky, chaotic & gloriously unhinged late-night party energy",
    black:[
      "What's my biggest red flag on a first date? ____.",
      "The worst thing to whisper during a romantic slow dance is ____.",
      "My toxic trait is thinking I could easily win a fight against ____.",
      "If my ex wrote a diss track about me, the chorus would just be ____.",
      "What's the fastest way to ruin a family Christmas dinner? ____.",
      "I swear it's not what it looks like — I can explain ____!",
      "What got me permanently banned from the local soft play centre? ____.",
      "The real reason I didn't reply for 6 hours was ____.",
      "Never trust anyone who casually keeps ____ in their bedside drawer.",
      "Truth or Dare escalated way too quickly once someone suggested ____.",
      "What's the worst thing to hear right after 'We need to talk'? ____.",
      "My dating profile bio is literally just three words: ____.",
      "What's the most chaotic thing you could yell in a completely silent lift? ____.",
      "I promised myself I wouldn't do ____ again, yet here we are with ____.",
      "What made the whole table suddenly stare at their phones? ____.",
      "If my life had a warning label, it would read: Caution — contains ____.",
      "Nothing kills the mood faster than ____.",
      "The real secret to a happy relationship is ____ and a healthy dose of ____.",
      "My therapist took off their glasses and sighed when I brought up ____.",
      "I'm not saying I'm dramatic, but I once ended a friendship over ____."
    ],
    white:[
      "Texting your ex 'u up?' at 2:47 AM.","A suspiciously specific alibi.",
      "Checking their location and pretending you didn't.","Zero impulse control and a contactless card.",
      "Oversharing your entire trauma to a polite hairdresser.","Flirting by aggressively roasting someone.",
      "A situationship with no exit strategy.","Screenshots that could end three friendships.",
      "Stalking someone's LinkedIn by accident while logged in.","Giving your mate terrible dating advice just for the plot.",
      "Pretending not to see someone you know in Sainsbury's.","An unhinged 3 AM online shopping spree.",
      "Leaving someone on Read for 11 business days.","Making eye contact across the room and immediately panicking.",
      "A deeply regrettable fringe cut at midnight.","Fake-sleeping on the sofa to avoid helping clean up.",
      "Gossiping about someone and accidentally sending it to them.","Going 'just for drinks' and ending up in another city.",
      "An ex who suddenly gets really into DJing.","Dramatically unfollowing someone and checking if they noticed.",
      "Saying 'no offence' right before saying something deeply offensive.","A red flag the size of a circus tent.",
      "Lying about having read the book.","Bringing up an argument from 2022 as fresh evidence.",
      "Checking the mirror 14 times before answering the door.","A playlist titled 'Do Not Play Around Normal People'.",
      "Taking a petty grudge to the grave.","Showing up 40 minutes late holding an iced coffee.",
      "Starting a sentence with 'Don't be mad, but…'","Deleting a message 0.2 seconds after sending it.",
      "A chaotic burner account.","Testing your partner with a hypothetical worm question.",
      "Crying because the takeaway forgot the dips.","Gaslighting yourself into thinking it was a bargain.",
      "Spilling tea you explicitly swore to keep secret.","A dangerously confident karaoke performance.",
      "Ghosting a group chat after starting the drama.","Turning a minor inconvenience into a three-part documentary.",
      "Hiding snacks from the people you love most.","Whispering 'plot twist' at the worst possible moment."
    ]
  }
];

function cahLoadCustom(){
  try{
    const s=JSON.parse(localStorage.getItem(CAH_CUSTOM_KEY)||"null");
    if(s&&typeof s==="object")return {
      black:Array.isArray(s.black)?s.black.filter(x=>typeof x==="string"&&x.trim()).slice(0,60):[],
      white:Array.isArray(s.white)?s.white.filter(x=>typeof x==="string"&&x.trim()).slice(0,120):[]
    };
  }catch(_){}
  return {black:[],white:[]};
}
let cahLocalCustom=cahLoadCustom();
function cahSaveLocalCustom(){try{localStorage.setItem(CAH_CUSTOM_KEY,JSON.stringify(cahLocalCustom))}catch(_){}}

let cahScreen="",cahErr="",cahRulesOpen=false,cahCustomOpen=false,cahCustomType="white";
let cahRoom="",cahHost=false,cahSyncErr=false,cahJoinCode="",cahBusy=false;
let cahMeta={},cahOnPlayers={},cahOnState={},cahOnMyHand=[],cahOnMySub=null,cahOnMyVote=null,cahOnCustom={},cahUn=[];
let cahPickedCards=[],cahPreviewSubIdx=-1,cahHostBusy=false,cahLastActionTs=0;

function cahR(p){return ref(db,"rooms/"+cahRoom+"/"+p)}
function cahTvUid(){return String(cahMeta?.tvUid||"")}
function cahIsTvScreen(){return Boolean(cahRoom&&cahTvUid()&&H.uid===cahTvUid())}
function cahIsTvOnlyCtrl(){return Boolean(cahRoom&&cahTvUid()&&H.uid!==cahTvUid()&&(cahMeta?.tvFocus||"tv-only")==="tv-only")}
function cahOnIds(){return Object.keys(cahOnPlayers||{}).filter(id=>id!==cahTvUid()).sort()}
function cahOnName(id){if(id==="__RANDO__")return "🤖 Rando";return cahOnPlayers[id]?.name||"Player"}
function cahFmtPts(n){const v=Math.round((+n||0)*10)/10;return Number.isInteger(v)?String(v):v.toFixed(1)}
function cahIsAllPlay(obj){return (obj?.voteMode||"classic")==="allplay"}
function cahPickCount(promptText){
  const m=String(promptText||"").match(/_{3,}/g);
  return m&&m.length>=2?2:1;
}
function cahShuffle(arr){return CHIF.utils.shuffle(arr);}
function cahDraw(deck,discard,n){
  const out=[];
  while(out.length<n){
    if(!deck.length&&discard.length)deck.push(...cahShuffle(discard.splice(0)));
    if(!deck.length)break;
    out.push(deck.pop());
  }
  return out;
}
function cahCardsEqual(a,b){
  if(!Array.isArray(a)||!Array.isArray(b)||a.length!==b.length)return false;
  for(let i=0;i<a.length;i++)if(a[i]!==b[i])return false;
  return true;
}
function cahStopOnline(){cahUn.forEach(u=>{try{u()}catch(_){}});cahUn=[]}
function cahStopAll(){
  cahStopOnline();try{tvPartyClearClasses()}catch(_){}
  cahRoom="";cahHost=false;cahSyncErr=false;cahMeta={};cahOnPlayers={};cahOnState={};
  cahOnMyHand=[];cahOnMySub=null;cahOnMyVote=null;cahOnCustom={};cahPickedCards=[];cahPreviewSubIdx=-1;
  cahRulesOpen=false;cahCustomOpen=false;cahErr="";cahScreen="";cahLastActionTs=0;
}
function cahOpenGame(){
  H.clearCgState();
  cahStopAll();
  cahScreen="start";cahRender();
}
function cahReturnCardsHub(){
  cahStopAll();CHIF.nav.goHome();
}

// Render filled prompt text HTML (reused for Black Prompt Card & Green Highlights Gallery)
function cahRenderPromptText(promptText,fillCards,winnerStyle=false){
  const fills=(Array.isArray(fillCards)?fillCards:[]).map(f=>(typeof chifTr==="function")?chifTr(f):f);
  const trPrompt=(typeof chifTr==="function")?chifTr(promptText||""):(promptText||"");
  const escTxt=bgEsc(trPrompt);
  const hasBlank=/_{3,}/.test(escTxt);
  let idx=0;
  if(hasBlank){
    return escTxt.replace(/_{3,}/g,()=>{
      const f=fills[idx++];
      if(f){
        const clean=String(f).replace(/\.$/,"");
        return '<span class="cah-blank filled">'+bgEsc(clean)+'</span>';
      }
      return '<span class="cah-blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>';
    });
  }
  const col=winnerStyle?"#bbf7d0":"#ffd54a";
  return escTxt+(fills.length?('<div style="margin-top:10px;color:'+col+';font-weight:900">→ '+fills.map(f=>bgEsc(f)).join(" / ")+'</div>'):"");
}

// Render Black Prompt Card with live filled blanks + optional Green Winner / Preview styling!
function cahFormatBlackHtml(promptText,fillCards,opts={}){
  const rendered=cahRenderPromptText(promptText,fillCards,Boolean(opts.winner));
  const need=cahPickCount(promptText);
  const cls="cah-black-card"+(opts.winner?" is-winner":(opts.preview?" is-preview":""));
  const topRibbon=opts.winner
    ?('<span class="cah-win-ribbon">'+bgEsc(opts.badge||"🏆 WINNING CARD")+'</span>')
    :(opts.preview&&opts.badge?'<span class="cah-prev-ribbon">'+bgEsc(opts.badge)+'</span>':"");
  return '<div class="'+cls+'">'
    +'<div>'+topRibbon+'<div class="cah-black-text">'+rendered+'</div></div>'
    +'<span class="cah-card-mark"><span class="cah-mini-logo"><i></i><i></i></span>Cards Against Humanity</span>'
    +(need>1?'<span class="cah-pick-badge">PICK '+need+'</span>':'')
    +'</div>';
}

function cahRulesModalHtml(){
  if(typeof H.chifLang!=="undefined"&&H.chifLang==="fa"){
    return '<div class="idg-modal" data-cah="rules-close" data-i18n-skip="1"><div class="idg-modal-box cah-font" style="background:#111114;border-color:rgba(255,255,255,.32)">'
      +'<div class="row"><h2 style="color:#fff">⬛ آموزش کارت‌های بی‌رحم</h2><button type="button" class="chip" data-cah="rules-close">بستن</button></div>'
      +'<p class="idg-small" style="color:#d4d4d8;line-height:1.6;margin:8px 0">در هر دور یک کارت سیاه با جای خالی رو می‌شود. هر بازیکن خنده‌دارترین کارت سفید دستش را می‌اندازد تا جمله را تکمیل کند!</p>'
      +'<div class="dx-rules-grid">'
      +'<div class="dx-rule-step" style="background:#18181b;border-color:#3f3f46"><span class="dx-rule-num" style="background:#fff;color:#09090b">۱</span><div><b>👑 حالت داور کلاسیک</b><div class="idg-small">هر دور یک نفر داور (تزار) است و بهترین و خنده‌دارترین ترکیب را به عنوان برنده انتخاب می‌کند (+۱ امتیاز).</div></div></div>'
      +'<div class="dx-rule-step" style="background:#064e3b66;border-color:#4ade8088"><span class="dx-rule-num" style="background:#4ade80;color:#022c22">۲</span><div><b>🗳️ حالت همه بازی می‌کنند (رأی ۲ برابری داور)</b><div class="idg-small">همه حتی داور هم کارت می‌اندازند و همه به بهترین جواب (بجز کارت خودشان) رأی می‌دهند؛ رأی داور ۲ برابر ارزش دارد!</div></div></div>'
      +'<div class="dx-rule-step" style="background:#18181b;border-color:#3f3f46"><span class="dx-rule-num" style="background:#4ade80;color:#022c22">۳</span><div><b>گالری بهترین جواب‌ها</b><div class="idg-small">در پایان بازی، خنده‌دارترین ترکیب‌های کل بازی در گالری سبز نمایش داده می‌شوند!</div></div></div>'
      +'</div></div></div>';
  }
  return '<div class="idg-modal" data-cah="rules-close"><div class="idg-modal-box cah-font" style="background:#111114;border-color:rgba(255,255,255,.32)">'
    +'<div class="row"><h2 style="color:#fff">⬛ How to Play CAH</h2><button type="button" class="chip" data-cah="rules-close">Close</button></div>'
    +'<p class="idg-small" style="color:#d4d4d8;line-height:1.5;margin:8px 0">Cards Against Humanity is a fill-in-the-blank party card game with two house modes you can pick in the lobby:</p>'
    +'<div class="dx-rules-grid">'
    +'<div class="dx-rule-step" style="background:#18181b;border-color:#3f3f46"><span class="dx-rule-num" style="background:#fff;color:#09090b">1</span><div><b>👑 Classic Czar Mode</b><div class="idg-small" style="color:#a1a1aa">Each round 1 rotating <b>Card Czar</b> reads the Black Card aloud while everyone else submits White Cards. All players can tap cards to preview them in the prompt; the Czar crowns 1 winner for <b>+1 pt</b>.</div></div></div>'
    +'<div class="dx-rule-step" style="background:#064e3b66;border-color:#4ade8088"><span class="dx-rule-num" style="background:#4ade80;color:#022c22">2</span><div><b>🗳️ All Play · Czar 2× Vote Mode</b><div class="idg-small" style="color:#d1fae5"><b>Even the Card Czar submits a White Card!</b> Then everyone secretly votes for their favourite card (you cannot vote for your own). The <b>Czar’s vote counts DOUBLE (+2)</b> and every other vote counts <b>+1</b>!</div></div></div>'
    +'<div class="dx-rule-step" style="background:#18181b;border-color:#3f3f46"><span class="dx-rule-num" style="background:#ffd54a;color:#09090b">3</span><div><b>All-Play Scoring</b><div class="idg-small" style="color:#a1a1aa">The card with the most vote points wins <b>+1 Awesome Point</b> (tied #1 cards both get +1). Every other card that received votes still earns <b>+0.5 pts</b>! Results reveal who the Czar chose with a gold <b>👑 CZAR’S PICK (2×)</b> badge.</div></div></div>'
    +'<div class="dx-rule-step" style="background:#18181b;border-color:#3f3f46"><span class="dx-rule-num" style="background:#4ade80;color:#022c22">4</span><div><b>Green Winner Highlights</b><div class="idg-small" style="color:#a1a1aa">Winning cards &amp; prompts light up in <b>Emerald Green</b> for everyone after each round — and stay in a full Match Highlights gallery when the game ends!</div></div></div>'
    +'</div></div></div>';
}

function cahCustomModalHtml(){
  const isLobby=Boolean(cahRoom&&cahScreen==="on-lobby");
  const isBlk=cahCustomType==="black";
  const entries=isLobby
    ? Object.entries(cahOnCustom||{}).sort((a,b)=>(b[1]?.ts||0)-(a[1]?.ts||0))
    : [
        ...cahLocalCustom.black.map((t,i)=>["lb_"+i,{type:"black",text:t,by:"Saved",idx:i}]),
        ...cahLocalCustom.white.map((t,i)=>["lw_"+i,{type:"white",text:t,by:"Saved",idx:i}])
      ];
  const listHtml=entries.length?entries.map(([k,item])=>'<div class="sc-custom-item" style="background:#18181b;border-color:#3f3f46">'
    +'<span class="cah-custom-pill '+(item.type==="black"?'b':'w')+'">'+(item.type==="black"?'BLACK':'WHITE')+'</span>'
    +'<span style="color:#fff">'+bgEsc(item.text)+'</span>'
    +(isLobby?(item.byUid===H.uid||cahHost?'<button type="button" class="ib" style="width:30px;height:30px;font-size:13px" data-cah="on-del-custom" data-v="'+bgEsc(k)+'">✕</button>':''):'<button type="button" class="ib" style="width:30px;height:30px;font-size:13px" data-cah="loc-del-custom" data-t="'+item.type+'" data-i="'+item.idx+'">✕</button>')
    +'</div>').join(""):('<p class="idg-small" style="text-align:center;margin:8px 0">No custom cards yet — add your own inside jokes!</p>');

  return '<div class="idg-modal" data-cah="custom-close"><div class="idg-modal-box cah-font" style="background:#111114;border-color:rgba(255,255,255,.32)">'
    +'<div class="row"><h2 style="color:#fff">✏️ Custom CAH Cards</h2><button type="button" class="chip" data-cah="custom-close">Done</button></div>'
    +'<div class="chips" style="margin:8px 0">'
    +'<button type="button" class="chip '+(!isBlk?'on':'')+'" data-cah="cust-type" data-v="white">⬜ White Answer Card</button>'
    +'<button type="button" class="chip '+(isBlk?'on':'')+'" data-cah="cust-type" data-v="black">⬛ Black Prompt Card</button>'
    +'</div>'
    +'<p class="idg-small" style="margin:4px 0 8px">'+(isBlk?'Use <b>____</b> for blanks (use two <b>____</b> for a Pick 2 card!). Add one card per line.':'Add funny white answer cards (one per line) — inside jokes, mates’ names, anything!')+'</p>'
    +'<textarea id="cah-cust-inp" rows="3" placeholder="'+(isBlk?'e.g. What really happened in Reading last Friday? ____.':'e.g. Ordering 40 chicken nuggets at 3 AM.')+'" style="width:100%;padding:10px 12px;border-radius:12px;border:1.5px solid #52525b;background:#18181b;color:#fff;font-size:14px;resize:vertical"></textarea>'
    +'<button type="button" class="cah-btn-white" style="margin:8px 0 12px;min-height:44px" data-cah="'+(isLobby?'on-add-custom':'loc-add-custom')+'">+ Add '+(isBlk?'Black Prompt':'White Answer')+' Cards</button>'
    +'<div style="max-height:230px;overflow-y:auto">'+listHtml+'</div>'
    +'</div></div>';
}

function cahMount(body){
  const inOnline=Boolean(cahRoom&&(cahScreen==="on-lobby"||cahScreen==="on-game"));
  const isTvNow=Boolean(inOnline&&cahIsTvScreen());
  const isCtrlNow=Boolean(cahRoom&&cahScreen==="on-game"&&cahIsTvOnlyCtrl());
  tvPartyApplyClasses(isTvNow,isCtrlNow);
  const key="cah:"+cahScreen+(inOnline?(":"+(cahOnState.phase||"")+":"+(cahOnState.round||0)):"");
  renderToApp(key,
    '<div class="row b-page-head"><button type="button" class="ib" data-cah="back" aria-label="Back">‹</button><h2 style="white-space:nowrap">⬛ Cards Against Humanity</h2><span style="flex:1"></span>'
    +'<button type="button" class="chip" data-cah="rules-open" style="padding:7px 11px;font-size:13px;white-space:nowrap;flex:none">? Rules</button>'
    +'<button type="button" class="chip" data-cah="home" style="white-space:nowrap;flex:none">Home</button></div>'
    +'<div class="b-flow">'
    +(cahErr?'<div class="idg-error">'+bgEsc(cahErr)+'</div>':'')
    +body
    +'</div>'
    +(cahRulesOpen?cahRulesModalHtml():"")
    +(cahCustomOpen?cahCustomModalHtml():"")
    +'<p class="idg-small" style="text-align:center;margin-top:14px">Card Table · Cards Against Humanity · '+BUILD+'</p>'
  );
}

// ---------- ONLINE FIREBASE ROOM ENGINE ----------
async function cahOnCreate(){
  if(cahBusy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  cahBusy=true;cahRender();
  try{
    const p=await getProfile();
    let code=CHIF.utils.roomCode();
    while((await get(ref(db,"rooms/"+code+"/meta"))).exists())code=CHIF.utils.roomCode();
    const meta={
      hostUid:H.uid,gameType:"cah",
      packs:["classic","uk","uni","spicy"],
      voteMode:"classic",
      winScore:7,handSize:10,randoBot:false,allowSwap:true,
      tvUid:(typeof chifIsTvDevice==="function"&&chifIsTvDevice())?H.uid:"",tvFocus:"tv-only"
    };
    await set(ref(db,"rooms/"+code+"/meta"),meta);
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    await set(ref(db,"rooms/"+code+"/cgState"),{hostUid:H.uid,game:"cah",phase:"waiting",round:0});
    // Preload host's saved custom cards into room deck if any exist
    const initCust={};
    cahLocalCustom.black.forEach((t,i)=>{initCust["b_init_"+i]={type:"black",text:t,by:p.name||"Host",byUid:H.uid,ts:Date.now()}});
    cahLocalCustom.white.forEach((t,i)=>{initCust["w_init_"+i]={type:"white",text:t,by:p.name||"Host",byUid:H.uid,ts:Date.now()}});
    if(Object.keys(initCust).length)await set(ref(db,"rooms/"+code+"/scCustom"),initCust);
    cahHost=true;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("cah",code,true,p);
    await cahOnSync(code,true);
  }finally{cahBusy=false;if(cahScreen==="on-create")cahRender();}
}

async function cahOnJoin(){
  if(cahBusy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  cahBusy=true;cahRender();
  try{
    const p=await getProfile();
    const code=(document.getElementById("cah-code")?.value||cahJoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
    if(code.length!==7)throw Error("Enter the 7-character room code.");
    const m=await get(ref(db,"rooms/"+code+"/meta"));
    if(!m.exists()||m.val()?.gameType!=="cah")throw Error("That Cards Against Humanity room was not found.");
    cahRoom=code;
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    let st,plSnap;
    try{[st,plSnap]=await Promise.all([get(ref(db,"rooms/"+code+"/cgState")),get(ref(db,"rooms/"+code+"/players"))])}
    catch(e){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));cahRoom="";throw e}
    if(st.val()?.phase==="closed"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));cahRoom="";throw Error("That room has closed.")}
    if(st.val()?.phase!=="waiting"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));cahRoom="";throw Error("That CAH match has already started.")}
    const _cahTv=String(m.val()?.tvUid||"");
    if(Object.keys(plSnap.val()||{}).filter(k=>k!==_cahTv).length>10){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));cahRoom="";throw Error("This room is full (max 10 players).")}
    cahHost=false;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("cah",code,false,p);
    await cahOnSync(code,false);
  }finally{cahBusy=false;if(cahScreen==="on-join")cahRender();}
}

async function cahOnLeave(){
  const wasHost=cahHost,rCode=cahRoom;
  clearSession();stopPresence();cahStopAll();
  if(rCode){
    try{
      if(wasHost)await update(ref(db,"rooms/"+rCode+"/cgState"),{phase:"closed"});
      await remove(ref(db,"rooms/"+rCode+"/players/"+H.uid));
    }catch(_){}
  }
  cahReturnCardsHub();
}

async function cahOnSync(code,isHost){
  cahStopOnline();
  cahRoom=code;cahHost=isHost;cahSyncErr=false;cahErr="";
  cahOnMyHand=[];cahOnMySub=null;cahOnMyVote=null;cahOnCustom={};cahPickedCards=[];cahPreviewSubIdx=-1;cahLastActionTs=0;
  cahScreen="on-lobby";

  cahUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="cah"){cahReturnCardsHub();return}
    cahMeta=s.val()||{};
    if(cahScreen==="on-lobby"||cahScreen==="on-game")queueDraw("cg",cahRender);
  },e=>{cahErr="Room sync error: "+e.message;cahSyncErr=true;queueDraw("cg",cahRender)}));

  cahUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    cahOnPlayers=chifActivePlayersMap(s.val());
    if(cahScreen==="on-lobby"||cahScreen==="on-game")queueDraw("cg",cahRender);
  }));

  cahUn.push(onValue(ref(db,"rooms/"+code+"/scCustom"),s=>{
    cahOnCustom=s.val()||{};
    if(cahScreen==="on-lobby"||cahCustomOpen)queueDraw("cg",cahRender);
  }));

  cahUn.push(onValue(ref(db,"rooms/"+code+"/cgHands/"+H.uid),s=>{
    cahOnMyHand=Array.isArray(s.val())?s.val():[];
    if(cahScreen==="on-game")queueDraw("cg",cahRender);
  }));

  let mySubUnsub=null,myVoteUnsub=null,watchedRnd=0;
  cahUn.push(onValue(ref(db,"rooms/"+code+"/cgState"),s=>{
    const prev=cahOnState||{};
    const st=s.val()||{};
    cahOnState=st;
    if(st.phase==="closed"){
      clearSession();stopPresence();cahStopAll();
      cahScreen="start";cahErr="The host closed the Cards Against Humanity room.";cahRender();return;
    }
    if(st.phase==="waiting"){cahScreen="on-lobby";queueDraw("cg",cahRender);return}
    cahScreen="on-game";
    const rnd=+st.round||1;
    if(rnd!==watchedRnd){
      watchedRnd=rnd;cahPickedCards=[];cahPreviewSubIdx=-1;cahOnMySub=null;cahOnMyVote=null;
      if(mySubUnsub){try{mySubUnsub()}catch(_){}}
      if(myVoteUnsub){try{myVoteUnsub()}catch(_){}}
      mySubUnsub=onValue(ref(db,"rooms/"+code+"/wyrVotes/"+rnd+"/"+H.uid),vs=>{
        cahOnMySub=vs.val()||null;
        if(cahScreen==="on-game")queueDraw("cg",cahRender);
      });
      myVoteUnsub=onValue(ref(db,"rooms/"+code+"/wyrVotes/v_"+rnd+"/"+H.uid),vs=>{
        cahOnMyVote=vs.val()||null;
        if(cahScreen==="on-game")queueDraw("cg",cahRender);
      });
      cahUn.push(mySubUnsub,myVoteUnsub);
    }
    if(st.phase!==prev.phase){
      cahPreviewSubIdx=-1;
      if(st.phase==="picking")window.CHIF_SFX?.play("cardDeal");
      else if(st.phase==="judging")window.CHIF_SFX?.play("cardFlip");
      else if(st.phase==="reveal")window.CHIF_SFX?.play("reveal");
      else if(st.phase==="finished"){window.CHIF_SFX?.play(st.winnerUid===H.uid?"win":"lose");if(typeof chifRewardFromScoreMap==="function")chifRewardFromScoreMap("cah_"+code+"_"+(st.round||1),st.scores||{},st.order||Object.keys(cahOnPlayers||{}),"CAH");}
    }
    queueDraw("cg",cahRender);
  }));

  cahUn.push(onValue(ref(db,"rooms/"+code+"/wyrVotes"),s=>{
    if(!cahRoom)return;
    const allV=s.val()||{};
    chifFailoverRun("cah_v:"+code,cahIsTvScreen(),cahHost,async()=>{
      await cahHostCheckSubmissions(allV);
      await cahHostCheckGroupVotes(allV);
    });
  }));
  cahUn.push(onValue(ref(db,"rooms/"+code+"/cgAction"),s=>{
    const act=s.val();
    if(!act||!cahRoom)return;
    chifFailoverRun("cah_a:"+code,act.byUid===H.uid||cahIsTvScreen(),cahHost,()=>cahHostProcessAction(act));
  }));
  cahRender();
}

function cahBuildDecksFromRoom(){
  const selPacks=Array.isArray(cahMeta.packs)&&cahMeta.packs.length?cahMeta.packs:["classic","uk","uni","spicy"];
  let black=[],white=[];
  CAH_PACKS.forEach(pk=>{
    if(selPacks.includes(pk.id)){black.push(...pk.black);white.push(...pk.white)}
  });
  Object.values(cahOnCustom||{}).forEach(item=>{
    if(item?.type==="black"&&item.text)black.push(item.text);
    if(item?.type==="white"&&item.text)white.push(item.text);
  });
  black=[...new Set(black)];white=[...new Set(white)];
  if(typeof chifPreferTranslated==="function"){black=chifPreferTranslated(black,x=>x);white=chifPreferTranslated(white,x=>x);}
  return {blackDeck:cahShuffle(black),blackDiscard:[],whiteDeck:cahShuffle(white),whiteDiscard:[]};
}

async function cahHostStartMatch(){
  if(!cahHost||!cahRoom)return;
  const ids=cahOnIds();
  const useRando=Boolean(cahMeta.randoBot);
  const voteMode=cahMeta.voteMode==="allplay"?"allplay":"classic";
  const minNeed=useRando?2:3;
  if(ids.length<minNeed)throw Error(useRando?"Need at least 2 players (with Rando Bot ON).":"Need at least 3 players (or toggle Rando Bot ON for 2 players!).");
  const handSize=+cahMeta.handSize===7?7:10;
  const winScore=+cahMeta.winScore||7;
  const decks=cahBuildDecksFromRoom();
  const prompt=decks.blackDeck.pop()||"What's my secret power? ____.";
  const pickNeed=cahPickCount(prompt);
  const scores={};
  ids.forEach(id=>scores[id]=0);
  if(useRando)scores["__RANDO__"]=0;
  const handWrites=ids.map(id=>set(cahR("cgHands/"+id),cahDraw(decks.whiteDeck,decks.whiteDiscard,handSize)));
  await Promise.all([
    set(cahR("cgDeck"),decks),
    remove(cahR("wyrVotes")),
    remove(cahR("cgAction")),
    ...handWrites
  ]);
  await set(cahR("cgState"),{
    hostUid:H.uid,game:"cah",phase:"picking",round:1,winScore,handSize,
    voteMode,randoBot:useRando,allowSwap:cahMeta.allowSwap!==false,
    order:ids,czarIdx:0,czarUid:ids[0],prompt,pickNeed,
    submittedUids:[],votedUids:[],swappedUids:[],submissions:[],
    reveal:null,roundHistory:[],scores,winnerUid:""
  });
}

async function cahHostNextRound(){
  if(!cahRoom)return;
  const st=cahOnState||{};
  const order=(Array.isArray(st.order)?st.order:cahOnIds()).filter(id=>cahOnPlayers[id]);
  if(!order.length)return;
  const dkSnap=await get(cahR("cgDeck"));
  const dk=dkSnap.val()||{blackDeck:[],blackDiscard:[],whiteDeck:[],whiteDiscard:[]};
  const bDeck=Array.isArray(dk.blackDeck)?[...dk.blackDeck]:[];
  const bDisc=Array.isArray(dk.blackDiscard)?[...dk.blackDiscard]:[];
  const wDeck=Array.isArray(dk.whiteDeck)?[...dk.whiteDeck]:[];
  const wDisc=Array.isArray(dk.whiteDiscard)?[...dk.whiteDiscard]:[];
  if(st.prompt)bDisc.push(st.prompt);
  const prompt=cahDraw(bDeck,bDisc,1)[0]||"What's my secret power? ____.";
  const pickNeed=cahPickCount(prompt);
  const nextRound=(+st.round||1)+1;
  const nextCzarIdx=((+st.czarIdx||0)+1)%order.length;
  const handSize=+st.handSize||10;
  await Promise.all(order.map(async id=>{
    const hs=await get(cahR("cgHands/"+id));
    const h=Array.isArray(hs.val())?hs.val():[];
    const need=Math.max(0,handSize-h.length);
    if(need>0)await set(cahR("cgHands/"+id),[...h,...cahDraw(wDeck,wDisc,need)]);
  }));
  await set(cahR("cgDeck"),{...dk,blackDeck:bDeck,blackDiscard:bDisc,whiteDeck:wDeck,whiteDiscard:wDisc});
  await remove(cahR("cgAction")).catch(()=>{});
  await update(cahR("cgState"),{
    phase:"picking",round:nextRound,order,czarIdx:nextCzarIdx,czarUid:order[nextCzarIdx],
    prompt,pickNeed,submittedUids:[],votedUids:[],swappedUids:[],submissions:[],reveal:null
  });
}

async function cahHostCheckSubmissions(allVotes){
  if(!cahRoom||cahHostBusy||cahOnState.phase!=="picking")return;
  const st=cahOnState;
  const rnd=+st.round||1;
  const rVotes=allVotes?.[rnd]||{};
  const order=(Array.isArray(st.order)?st.order:[]).filter(id=>cahOnPlayers[id]);
  const allPlay=cahIsAllPlay(st);
  const playersNeed=allPlay?order:order.filter(id=>id!==st.czarUid);
  if(!playersNeed.length)return;
  const doneUids=playersNeed.filter(id=>Array.isArray(rVotes[id]?.cards)&&rVotes[id].cards.length===(+st.pickNeed||1));
  const prevDone=Array.isArray(st.submittedUids)?st.submittedUids:[];
  cahHostBusy=true;
  try{
    if(doneUids.length<playersNeed.length){
      if(doneUids.length!==prevDone.length){
        await update(cahR("cgState"),{submittedUids:doneUids});
      }
      return;
    }
    const dkSnap=await get(cahR("cgDeck"));
    const dk=dkSnap.val()||{blackDeck:[],blackDiscard:[],whiteDeck:[],whiteDiscard:[]};
    const wDeck=Array.isArray(dk.whiteDeck)?[...dk.whiteDeck]:[];
    const wDisc=Array.isArray(dk.whiteDiscard)?[...dk.whiteDiscard]:[];
    const entries=playersNeed.map(id=>({owner:id,cards:rVotes[id].cards}));
    if(st.randoBot){
      entries.push({owner:"__RANDO__",cards:cahDraw(wDeck,wDisc,+st.pickNeed||1)});
    }
    const shuffled=cahShuffle(entries);
    const pubSubs=shuffled.map((e,idx)=>({slot:idx,cards:e.cards}));
    const secretOwners=shuffled.map(e=>e.owner);
    await Promise.all(playersNeed.map(async id=>{
      const hs=await get(cahR("cgHands/"+id));
      let h=Array.isArray(hs.val())?[...hs.val()]:[];
      const used=rVotes[id].cards||[];
      used.forEach(c=>{const k=h.indexOf(c);if(k>=0)h.splice(k,1);wDisc.push(c)});
      await set(cahR("cgHands/"+id),h);
    }));
    await set(cahR("cgDeck"),{...dk,whiteDeck:wDeck,whiteDiscard:wDisc,roundOwners:{...(dk.roundOwners||{}),[rnd]:secretOwners}});
    await update(cahR("cgState"),{
      phase:"judging",submittedUids:doneUids,votedUids:[],submissions:pubSubs
    });
  }finally{cahHostBusy=false}
}

// All-Play Group Voting tally (Czar = 2x weight, Others = 1x weight, No self-votes!)
async function cahHostCheckGroupVotes(allVotes){
  if(!cahRoom||cahHostBusy||cahOnState.phase!=="judging"||!cahIsAllPlay(cahOnState))return;
  const st=cahOnState;
  const rnd=+st.round||1;
  const subs=Array.isArray(st.submissions)?st.submissions:[];
  if(!subs.length)return;
  const vMap=allVotes?.["v_"+rnd]||{};
  const order=(Array.isArray(st.order)?st.order:[]).filter(id=>cahOnPlayers[id]);
  if(!order.length)return;

  const doneVoters=order.filter(id=>vMap[id]&&Number.isInteger(+vMap[id].slot)&&+vMap[id].slot>=0&&+vMap[id].slot<subs.length);
  const prevVoted=Array.isArray(st.votedUids)?st.votedUids:[];
  cahHostBusy=true;
  try{
    if(doneVoters.length<order.length){
      if(doneVoters.length!==prevVoted.length){
        await update(cahR("cgState"),{votedUids:doneVoters});
      }
      return;
    }
    const dkSnap=await get(cahR("cgDeck"));
    const dk=dkSnap.val()||{};
    const owners=dk.roundOwners?.[rnd]||[];

    // Tally weighted votes (Czar = +2 vote weight, others = +1 vote weight; enforce no self-vote)
    const votePtsBySlot=subs.map(()=>0);
    const votersBySlot=subs.map(()=>[]);
    let czarPickSlot=-1;
    doneVoters.forEach(voterUid=>{
      const slot=+vMap[voterUid].slot;
      if(slot<0||slot>=subs.length)return;
      if(owners[slot]===voterUid)return; // hard server-side self-vote guard
      const isCzarVoter=(voterUid===st.czarUid);
      const weight=isCzarVoter?2:1;
      votePtsBySlot[slot]+=weight;
      votersBySlot[slot].push({uid:voterUid,name:cahOnName(voterUid),weight,isCzar:isCzarVoter});
      if(isCzarVoter)czarPickSlot=slot;
    });

    const maxVotePts=Math.max(0,...votePtsBySlot);
    const winSlots=[];
    if(maxVotePts>0){
      votePtsBySlot.forEach((vp,i)=>{if(vp===maxVotePts)winSlots.push(i)});
    }else if(subs.length){
      winSlots.push(0);
    }

    // Leaderboard Awesome Points: Top voted card(s) = +1 pt, any other card with votes = +0.5 pts
    const scores={...(st.scores||{})};
    const roundEarned={};
    const fullSubs=subs.map((s,i)=>{
      const owner=owners[i]||"";
      const vPts=votePtsBySlot[i]||0;
      const isWinner=winSlots.includes(i);
      const earned=isWinner?1:(vPts>0?0.5:0);
      if(owner&&earned>0){
        scores[owner]=Math.round(((+scores[owner]||0)+earned)*10)/10;
        roundEarned[owner]=earned;
      }
      return {
        slot:s.slot,cards:s.cards,owner,
        votePts:vPts,voters:votersBySlot[i],
        isCzarPick:(i===czarPickSlot),
        isWinner,earned
      };
    });

    const winUids=winSlots.map(i=>owners[i]||"").filter(Boolean);
    const primaryWinSlot=winSlots[0]??0;
    const primaryWinUid=owners[primaryWinSlot]||"";
    const goal=+st.winScore||7;
    const allScoreEntries=Object.entries(scores).sort((a,b)=>(+b[1]||0)-(+a[1]||0));
    const topEntry=allScoreEntries[0];
    const matchWinner=(topEntry&&(+topEntry[1]||0)>=goal)?topEntry[0]:"";

    const histEntry={
      round:rnd,prompt:st.prompt||"",voteMode:"allplay",
      czarUid:st.czarUid,czarName:cahOnName(st.czarUid),
      czarPickSlot,
      winners:winSlots.map(i=>({
        owner:owners[i]||"",name:cahOnName(owners[i]||""),
        cards:subs[i]?.cards||[],votePts:votePtsBySlot[i]||0,
        isCzarPick:(i===czarPickSlot)
      }))
    };
    const prevHist=Array.isArray(st.roundHistory)?st.roundHistory:[];
    const roundHistory=[...prevHist.filter(h=>h.round!==rnd),histEntry];

    await update(cahR("cgState"),{
      phase:matchWinner?"finished":"reveal",
      votedUids:doneVoters,scores,winnerUid:matchWinner,roundHistory,
      reveal:{
        voteMode:"allplay",winSlot:primaryWinSlot,winSlots,winUid:primaryWinUid,winUids,
        czarUid:st.czarUid,czarPickSlot,submissions:fullSubs
      }
    });
  }finally{cahHostBusy=false}
}

async function cahHostProcessAction(act){
  if(!cahRoom||cahHostBusy)return;
  if(!act.ts||act.ts<=cahLastActionTs)return;
  cahLastActionTs=act.ts;
  cahHostBusy=true;
  try{
    await remove(cahR("cgAction")).catch(()=>{});
    const st=cahOnState||{};
    const rnd=+st.round||1;
    const allPlay=cahIsAllPlay(st);

    // Optional once-per-round Redraw Hand (Swap) during picking
    if(act.type==="cah-swap"&&st.phase==="picking"&&st.allowSwap!==false&&(allPlay||act.byUid!==st.czarUid)){
      const swapped=Array.isArray(st.swappedUids)?[...st.swappedUids]:[];
      if(swapped.includes(act.byUid))return;
      const dkSnap=await get(cahR("cgDeck"));
      const dk=dkSnap.val()||{whiteDeck:[],whiteDiscard:[]};
      const wDeck=Array.isArray(dk.whiteDeck)?[...dk.whiteDeck]:[];
      const wDisc=Array.isArray(dk.whiteDiscard)?[...dk.whiteDiscard]:[];
      const hs=await get(cahR("cgHands/"+act.byUid));
      const oldH=Array.isArray(hs.val())?hs.val():[];
      oldH.forEach(c=>wDisc.push(c));
      const fresh=cahDraw(wDeck,wDisc,+st.handSize||10);
      swapped.push(act.byUid);
      await set(cahR("cgHands/"+act.byUid),fresh);
      await set(cahR("cgDeck"),{...dk,whiteDeck:wDeck,whiteDiscard:wDisc});
      await update(cahR("cgState"),{swappedUids:swapped});
      return;
    }

    if(act.type==="cah-preview"&&(st.phase==="judging"||st.phase==="reveal")&&(act.byUid===st.czarUid||act.byUid===cahMeta.hostUid)){
      await update(cahR("cgState"),{tvPreviewIdx:+act.slot});
      return;
    }

    // Classic Mode: Card Czar crowns the winning submission!
    if(act.type==="cah-judge"&&st.phase==="judging"&&!allPlay&&act.byUid===st.czarUid){
      const winSlot=+act.slot;
      const subs=Array.isArray(st.submissions)?st.submissions:[];
      if(winSlot<0||winSlot>=subs.length)return;
      const dkSnap=await get(cahR("cgDeck"));
      const dk=dkSnap.val()||{};
      const owners=dk.roundOwners?.[rnd]||[];
      const winUid=owners[winSlot]||"";
      const scores={...(st.scores||{})};
      if(winUid)scores[winUid]=Math.round(((+scores[winUid]||0)+1)*10)/10;
      const fullSubs=subs.map((s,i)=>({
        slot:s.slot,cards:s.cards,owner:owners[i]||"",
        isWinner:(i===winSlot),isCzarPick:(i===winSlot),earned:(i===winSlot?1:0),votePts:(i===winSlot?1:0),voters:[]
      }));
      const goal=+st.winScore||7;
      const matchWinner=(winUid&&scores[winUid]>=goal)?winUid:"";
      const histEntry={
        round:rnd,prompt:st.prompt||"",voteMode:"classic",
        czarUid:st.czarUid,czarName:cahOnName(st.czarUid),
        czarPickSlot:winSlot,
        winners:[{owner:winUid,name:cahOnName(winUid),cards:subs[winSlot]?.cards||[],votePts:1,isCzarPick:true}]
      };
      const prevHist=Array.isArray(st.roundHistory)?st.roundHistory:[];
      const roundHistory=[...prevHist.filter(h=>h.round!==rnd),histEntry];
      await update(cahR("cgState"),{
        phase:matchWinner?"finished":"reveal",
        scores,winnerUid:matchWinner,roundHistory,
        reveal:{voteMode:"classic",winSlot,winSlots:[winSlot],winUid,winUids:[winUid],czarUid:st.czarUid,czarPickSlot:winSlot,submissions:fullSubs}
      });
    }
  }finally{cahHostBusy=false}
}

async function cahOnSubmitCards(){
  const allPlay=cahIsAllPlay(cahOnState);
  if(!cahRoom||cahOnState.phase!=="picking"||(!allPlay&&cahOnState.czarUid===H.uid))return;
  const need=+cahOnState.pickNeed||1;
  if(cahPickedCards.length!==need)throw Error("Select "+need+" white "+(need===1?"card":"cards")+" first.");
  const rnd=+cahOnState.round||1;
  await set(cahR("wyrVotes/"+rnd+"/"+H.uid),{cards:[...cahPickedCards],ts:Date.now()});
  cahPickedCards=[];
  window.CHIF_SFX?.play("lockIn");
  cahRender();
}

async function cahOnCastGroupVote(slot){
  if(!cahRoom||cahOnState.phase!=="judging"||!cahIsAllPlay(cahOnState))return;
  const subs=Array.isArray(cahOnState.submissions)?cahOnState.submissions:[];
  if(slot<0||slot>=subs.length)return;
  if(cahOnMySub&&cahCardsEqual(subs[slot].cards,cahOnMySub.cards)){
    catShowToast("🚫 You can’t vote for your own card!");
    return;
  }
  const rnd=+cahOnState.round||1;
  await set(cahR("wyrVotes/v_"+rnd+"/"+H.uid),{slot,ts:Date.now()});
  window.CHIF_SFX?.play("lockIn");
  cahRender();
}

// ---------- CAH RENDERER ----------
function cahRender(){
  if(!cahScreen)return;

  if(cahScreen==="start"){
    const artThumb=window.CHIF_ART&&window.CHIF_ART.isReady("cah")
      ?('<div class="cah-hero-thumb">'+window.CHIF_ART.imgHtml("cah","","Cards Against Humanity")+'</div>')
      :'<div class="cah-hero-thumb" style="display:grid;place-items:center;font-size:34px">⬛</div>';
    const totB=CAH_PACKS.reduce((s,p)=>s+p.black.length,0);
    const totW=CAH_PACKS.reduce((s,p)=>s+p.white.length,0);
    cahMount(
      '<div class="cah-hero">'+artThumb+'<div class="cah-hero-copy"><small>ONLINE MULTIPLAYER · MONOCHROME EDITION</small><b>Cards Against Humanity</b><p>'+totB+' Black Prompt Cards &amp; '+totW+' White Answer Cards · Classic Czar OR All-Play (Czar 2× Vote) mode + Custom Cards.</p></div></div>'
      +'<button type="button" class="cah-btn-white cah-font" data-cah="on-hostform">⬛ Host CAH Room (3–10 Players)</button>'
      +'<button type="button" class="cah-btn-dark cah-font" data-cah="on-joinform">⬜ Join Room with 7-Char Code</button>'
      +'<button type="button" class="btn ghost" style="margin:2px 0" data-cah="custom-open">✏️ My Custom Black &amp; White Cards ('+(cahLocalCustom.black.length+cahLocalCustom.white.length)+')</button>'
    );
    return;
  }

  if(cahScreen==="on-create"||cahScreen==="on-join"){
    const isCreate=cahScreen==="on-create";
    cahMount(
      '<div class="idg-entry-hero" style="background:linear-gradient(145deg,#18181b,#09090b);border-color:rgba(255,255,255,.28)"><span style="color:#a1a1aa">'+(isCreate?'HOST CAH TABLE':'JOIN CAH TABLE')+'</span><b>'+(isCreate?'Open a black &amp; white room':'Enter the room code')+'</b><p>'+(isCreate?'Create a live room and share the 7-character code. Everyone plays from their own phone!':'Enter the 7-character room code shown on the host’s screen.')+'</p></div>'
      +profileFieldHtml()
      +(isCreate?'':'<div class="sec idg-code-entry"><h3>Room code</h3><input id="cah-code" maxlength="7" autocomplete="off" autocapitalize="characters" value="'+bgEsc(cahJoinCode)+'" placeholder="7-character code"></div>')
      +'<button type="button" class="cah-btn-white cah-font" data-cah="'+(isCreate?'on-make':'on-join')+'" '+(cahBusy?'disabled':'')+'>'+(cahBusy?(isCreate?'Creating room…':'Joining room…'):(isCreate?'Create CAH Room':'Join Room'))+'</button>'
    );
    return;
  }

  if(cahScreen==="on-lobby"&&cahRoom){
    const ids=cahOnIds();
    const selPacks=Array.isArray(cahMeta.packs)&&cahMeta.packs.length?cahMeta.packs:["classic","uk","uni","spicy"];
    const voteMode=cahMeta.voteMode==="allplay"?"allplay":"classic";
    const winScore=+cahMeta.winScore||7;
    const handSize=+cahMeta.handSize===7?7:10;
    const rando=Boolean(cahMeta.randoBot);
    const allowSwap=cahMeta.allowSwap!==false;
    const custCnt=Object.keys(cahOnCustom||{}).length;
    const minNeed=rando?2:3;

    const tvUid=cahTvUid(),tvOn=Boolean(tvUid&&cahOnPlayers[tvUid]),isMeTv=tvOn&&tvUid===H.uid;
    const tvCard=tvPartyLobbyCardHtml({prefix:"cah",isHost:cahHost,meta:cahMeta,playersMap:cahOnPlayers,nameFn:cahOnName,activeIds:ids});
    const tvRow=tvPartyLobbyRowHtml("cah",tvUid,cahOnPlayers,cahOnName,cahHost);
    const plHtml=tvRow+ids.map(id=>{
      const pl=cahOnPlayers[id]||{};
      const av=pl.photo?'<img class="idg-avatar" style="width:40px;height:40px;border-radius:10px" src="'+bgEsc(pl.photo)+'" alt="">':'<div class="idg-avatar" style="width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:#fff;color:#09090b;font-weight:950">'+bgEsc((pl.name||"P")[0].toUpperCase())+'</div>';
      const tvBtn=cahHost&&!tvOn?'<button type="button" class="tv-assign-btn" data-cah="tv-set" data-v="'+bgEsc(id)+'">📺 TV</button>':'';
      return '<div class="idg-player" style="background:#18181b;border-color:#27272a">'+av+'<b style="flex:1;min-width:0">'+bgEsc(pl.name||"Player")+(id===cahMeta.hostUid?' 👑':'')+(id===H.uid?' (You)':'')+'</b>'+tvBtn+'</div>';
    }).join("");

    const packHtml=CAH_PACKS.map(pk=>{
      const on=selPacks.includes(pk.id);
      return '<button type="button" class="chip '+(on?'on':'')+'" '+(cahHost?'data-cah="on-tog-pack" data-v="'+pk.id+'"':'disabled')+'>'+pk.ico+' '+bgEsc(pk.name)+' ('+pk.black.length+'B/'+pk.white.length+'W)</button>';
    }).join("");

    const modeDesc=voteMode==="allplay"
      ?'<b>Everyone (including the Card Czar!) plays a card.</b> All players vote anonymously (no self-votes): Czar’s vote counts <b>2×</b>, others <b>1×</b>. Top card wins <b>+1 pt</b>; other voted cards earn <b>+0.5 pts</b>!'
      :'Classic CAH rules: rotating Card Czar reads the Black Card aloud, everyone else submits, and the Czar crowns 1 winner (+1 pt).';

    const settingsHtml=cahHost?(
      '<div class="sec" style="background:#141418;border-color:#3f3f46"><h3>Judging &amp; Voting Rules</h3><div class="chips">'
      +'<button type="button" class="chip '+(voteMode==="classic"?'on':'')+'" data-cah="on-mode" data-v="classic">👑 Classic Czar (Normal)</button>'
      +'<button type="button" class="chip '+(voteMode==="allplay"?'on':'')+'" data-cah="on-mode" data-v="allplay">🗳️ All Play · Czar 2× Vote</button>'
      +'</div><p class="idg-small" style="margin:8px 0 0;color:#d4d4d8;line-height:1.45">'+modeDesc+'</p></div>'
      +'<div class="sec" style="background:#141418;border-color:#3f3f46"><h3>Card Packs</h3><div class="chips">'+packHtml+'</div></div>'
      +'<div class="sec" style="background:#141418;border-color:#3f3f46"><h3>House Rules &amp; Goal</h3><div class="chips">'
      +[5,7,10].map(g=>'<button type="button" class="chip '+(winScore===g?'on':'')+'" data-cah="on-set" data-k="winScore" data-v="'+g+'">🏆 First to '+g+'</button>').join("")
      +'</div><div class="chips" style="margin-top:8px">'
      +'<button type="button" class="chip '+(handSize===10?'on':'')+'" data-cah="on-set" data-k="handSize" data-v="10">✋ 10-Card Hand</button>'
      +'<button type="button" class="chip '+(handSize===7?'on':'')+'" data-cah="on-set" data-k="handSize" data-v="7">⚡ 7-Card Hand</button>'
      +'<button type="button" class="chip '+(rando?'on':'')+'" data-cah="on-tog" data-k="randoBot">🤖 Rando Bot: '+(rando?'ON':'OFF')+'</button>'
      +'<button type="button" class="chip '+(allowSwap?'on':'')+'" data-cah="on-tog" data-k="allowSwap">🔄 1× Redraw/Round: '+(allowSwap?'ON':'OFF')+'</button>'
      +'</div></div>'
    ):('<div class="sec" style="background:#141418;border-color:#3f3f46"><h3>Room Settings</h3><p class="idg-small" style="margin:0;color:#d4d4d8;line-height:1.55">'
      +'⚖️ Mode: <b>'+(voteMode==="allplay"?'🗳️ All Play · Czar 2× Vote (Czar plays too! Top +1 pt, Voted +0.5 pt)':'👑 Classic Czar (Normal Rules)')+'</b><br>'
      +'⬛ Packs: <b>'+selPacks.map(id=>CAH_PACKS.find(p=>p.id===id)?.name||id).join(", ")+'</b><br>'
      +'🏆 Goal: <b>'+winScore+' Awesome Points</b> · ✋ <b>'+handSize+'</b> cards'+(rando?' · 🤖 Rando Bot ON':'')+'</p></div>');

    cahMount(
      '<div class="'+(isMeTv?'tv-big-code-hero':'idg-intro')+' cah-font" style="background:linear-gradient(145deg,#18181b,#050507);border-color:rgba(255,255,255,.35)"><p style="margin:0;text-align:center;color:#a1a1aa">ROOM CODE</p><div class="idg-code" style="background:#09090b;border-color:#52525b;color:#fff;text-shadow:none">'+bgEsc(cahRoom)+'</div><p style="text-align:center;color:#d4d4d8">Cards Against Humanity · Share with friends to join</p></div>'
      +tvCard
      +'<div class="sec" style="background:#141418;border-color:#3f3f46"><h3>Players · '+ids.length+'/10</h3>'+plHtml+(rando?'<div class="idg-player" style="background:#18181b;border:1.5px dashed #52525b"><div class="idg-avatar" style="width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:#27272a;font-size:20px">🤖</div><b>Rando Cardrissian (Bot)</b></div>':'')+'</div>'
      +'<button type="button" class="cah-btn-dark cah-font" data-cah="custom-open">✏️ Room Custom Cards ('+custCnt+') — Anyone Can Add!</button>'
      +settingsHtml
      +(cahHost
        ?'<button type="button" class="cah-btn-white cah-font" data-cah="on-start" '+(ids.length<minNeed?'disabled':'')+'>'+(ids.length<minNeed?'Need '+minNeed+'+ Players ('+ids.length+'/'+minNeed+')':'⬛ Deal Hands & Start CAH')+'</button>'
        :'<div class="cah-wait-box">Waiting for '+bgEsc(cahOnName(cahMeta.hostUid))+' to deal the cards…</div>')
      +'<button type="button" class="btn ghost" data-cah="on-leave">'+(cahHost?'Close Room':'Leave Room')+'</button>'
    );
    return;
  }

  if(cahScreen==="on-game"&&cahRoom){
    const st=cahOnState||{};
    const order=Array.isArray(st.order)?st.order:cahOnIds();
    const isCzar=st.czarUid===H.uid;
    const allPlay=cahIsAllPlay(st);
    const scores=st.scores||{};
    const subUids=Array.isArray(st.submittedUids)?st.submittedUids:[];
    const votedUids=Array.isArray(st.votedUids)?st.votedUids:[];
    const allScoreIds=st.randoBot?[...order,"__RANDO__"]:order;
    const scoreStrip='<div class="cah-scores-strip">'+allScoreIds.map(id=>{
      const pl=cahOnPlayers[id]||{};
      const av=id==="__RANDO__"?'🤖':(pl.photo?'<img src="'+bgEsc(pl.photo)+'" alt="">':bgEsc((pl.name||"P")[0].toUpperCase()));
      const isC=id===st.czarUid;
      const done=(st.phase==="picking"&&subUids.includes(id))||(st.phase==="judging"&&allPlay&&votedUids.includes(id));
      return '<div class="cah-spod'+(isC?' czar':'')+(done?' done':'')+'"><span class="cah-spod-av">'+av+'</span><span>'+(isC?'👑 ':'')+bgEsc(cahOnName(id))+'</span><span class="cah-spod-pts">'+cahFmtPts(scores[id]||0)+'</span></div>';
    }).join("")+'</div>';

    const isTv=cahIsTvScreen();
    const isCtrl=cahIsTvOnlyCtrl();

    if(isTv&&st.phase!=="finished"){
      const topbar=tvPartyTopbarHtml({
        ico:"⬛",title:"Cards Against Humanity",
        sub:"Round "+st.round+" · Goal "+st.winScore+" · Czar: "+cahOnName(st.czarUid)+(allPlay?" (2× Vote)":""),
        pillsHtml:'<span class="tvp-pill gold">ROOM '+bgEsc(cahRoom)+'</span>'+(allPlay?'<span class="tvp-pill live">🗳️ ALL PLAY</span>':''),
        prefix:"cah",meta:cahMeta,isHost:cahHost
      });
      if(st.phase==="picking"){
        const need=+st.pickNeed||1;
        const playersNeed=allPlay?order:order.filter(id=>id!==st.czarUid);
        const slotIds=st.randoBot?[...playersNeed,"__RANDO__"]:playersNeed;
        const slots='<div class="tvp-slots-grid">'+slotIds.map(id=>{
          const isR=(id==="__RANDO__");
          const locked=isR||subUids.includes(id);
          return tvPartySlotCardHtml({
            name:cahOnName(id)+(id===st.czarUid?" 👑":""),photo:isR?"":(cahOnPlayers[id]?.photo||""),
            locked,stack2:need>1,backCls:"bk-cah",backIco:"⬜",backBrand:"CAH",
            lockLbl:need>1?"2 CARDS IN":"LOCKED IN",emptyIco:"✍️",emptyLbl:"Picking "+(need>1?"2 Cards":"Card")+"…"
          });
        }).join("")+'</div>';
        cahMount('<div class="tvp-stage th-cah">'+topbar+scoreStrip
          +cahFormatBlackHtml(st.prompt,[],{badge:"PICK "+need+" · "+subUids.length+"/"+playersNeed.length+" LOCKED IN"})
          +slots+'</div>');
        return;
      }
      if(st.phase==="judging"){
        const subs=Array.isArray(st.submissions)?st.submissions:[];
        const isP2=(+st.pickNeed||1)>1;
        const tvPrev=(typeof st.tvPreviewIdx==="number"&&st.tvPreviewIdx>=0&&subs[st.tvPreviewIdx])?st.tvPreviewIdx:cahPreviewSubIdx;
        const previewCards=(tvPrev>=0&&subs[tvPrev])?subs[tvPrev].cards:[];
        const gridHtml='<div class="cah-sub-grid'+(isP2?' pick2':'')+'">'+subs.map((sub,idx)=>'<div class="cah-sub-group tvp-flip-in'+(isP2?' is-p2':'')+(tvPrev===idx?' sel':'')+'" style="cursor:default">'
          +'<div class="cah-sub-tag"><span>Entry #'+(idx+1)+'</span>'+(tvPrev===idx?'<span class="cah-win-stamp">👁️ ON SCREEN</span>':'')+'</div>'
          +'<div class="cah-sub-cards">'+(sub.cards||[]).map(c=>'<div class="cah-white-card"><div class="cah-white-text">'+bgEsc(c)+'</div><span class="cah-card-mark"><span class="cah-mini-logo"><i></i><i></i></span>CAH</span></div>').join("")+'</div>'
          +'</div>').join("")+'</div>';
        const vRail=allPlay?('<div class="tvp-tv-score-rail">'+order.map(id=>'<span class="tvp-tv-spod'+(votedUids.includes(id)?' done':'')+'">'+(votedUids.includes(id)?'🔒 ':'⏳ ')+(id===st.czarUid?'👑 ':'')+bgEsc(cahOnName(id))+'</span>').join("")+'</div>'):'';
        cahMount('<div class="tvp-stage th-cah">'+topbar+scoreStrip
          +cahFormatBlackHtml(st.prompt,previewCards,{preview:tvPrev>=0,badge:tvPrev>=0?("👁️ Entry #"+(tvPrev+1)):(allPlay?("🗳️ VOTE ON PHONES ("+votedUids.length+"/"+order.length+")"):("👑 "+cahOnName(st.czarUid)+" IS JUDGING"))})
          +gridHtml+vRail+'</div>');
        return;
      }
      if(st.phase==="reveal"&&st.reveal){
        const rev=st.reveal;
        const subs=Array.isArray(rev.submissions)?rev.submissions:[];
        const winSlots=Array.isArray(rev.winSlots)&&rev.winSlots.length?rev.winSlots:[rev.winSlot];
        const revAllPlay=(rev.voteMode==="allplay");
        const shownSub=subs.find(s=>winSlots.includes(s.slot))||subs[0];
        const isP2=(+st.pickNeed||1)>1;
        const winNames=winSlots.map(sl=>{const s=subs.find(x=>x.slot===sl);return s?cahOnName(s.owner):""}).filter(Boolean);
        const sortedSubs=revAllPlay?[...subs].sort((a,b)=>(b.votePts||0)-(a.votePts||0)):subs;
        const gridHtml='<div class="cah-sub-grid'+(isP2?' pick2':'')+'">'+sortedSubs.map(sub=>{
          const isW=winSlots.includes(sub.slot);
          const isHalf=!isW&&revAllPlay&&(sub.earned>0);
          return '<div class="cah-sub-group tvp-flip-in'+(isP2?' is-p2':'')+(isW?' winner-green':(isHalf?' voted-half':''))+'" style="cursor:default">'
            +'<div class="cah-sub-tag"><span>'+bgEsc(cahOnName(sub.owner))+(revAllPlay?' · '+sub.votePts+'v':'')+'</span>'+(isW?'<span class="cah-win-stamp green">🏆 +1 PT</span>':(isHalf?'<span class="cah-win-stamp half">+0.5 PT</span>':''))+'</div>'
            +(revAllPlay&&sub.isCzarPick?'<span class="cah-czar-pick-tag">👑 CZAR’S PICK (2×)</span>':'')
            +'<div class="cah-sub-cards">'+(sub.cards||[]).map(c=>'<div class="cah-white-card"><div class="cah-white-text">'+bgEsc(c)+'</div><span class="cah-card-mark"><span class="cah-mini-logo"><i></i><i></i></span>CAH</span></div>').join("")+'</div>'
            +(revAllPlay&&Array.isArray(sub.voters)&&sub.voters.length?'<div class="cah-voter-row">'+sub.voters.map(v=>'<span class="cah-vchip'+(v.isCzar?' czar':'')+'">'+(v.isCzar?'👑 ':'')+bgEsc(v.name)+(v.isCzar?' (2×)':'')+'</span>').join("")+'</div>':'')
            +'</div>';
        }).join("")+'</div>';
        cahMount('<div class="tvp-stage th-cah">'+topbar+scoreStrip
          +'<div style="text-align:center;padding:11px 14px;border-radius:16px;background:linear-gradient(135deg,#4ade80,#22c55e);color:#022c22;font-weight:1000;font-size:20px">🏆 '+bgEsc(winNames.join(" & "))+' Wins the Awesome Point!</div>'
          +cahFormatBlackHtml(st.prompt,shownSub?.cards||[],{winner:true,badge:"🏆 WINNING ANSWER"})
          +gridHtml
          +(cahHost?'<button type="button" class="cah-btn-white" style="max-width:420px;margin:0 auto" data-cah="on-next">⬛ Next Round →</button>':'')
          +'</div>');
        return;
      }
    }

    if(isCtrl&&st.phase!=="finished"){
      const ctrlBar=tvPartyCtrlBarHtml("⬛","CAH · R"+st.round,cahFmtPts(scores[H.uid]||0)+" pts");
      if(st.phase==="picking"){
        const need=+st.pickNeed||1;
        const mySent=Boolean(cahOnMySub&&Array.isArray(cahOnMySub.cards)&&cahOnMySub.cards.length===need);
        const playersNeed=allPlay?order:order.filter(id=>id!==st.czarUid);
        const canSubmitHere=allPlay||!isCzar;
        const canSwap=st.allowSwap!==false&&canSubmitHere&&!mySent&&!(Array.isArray(st.swappedUids)&&st.swappedUids.includes(H.uid));
        let inner="";
        if(!canSubmitHere){
          inner='<div class="tvp-ctrl-locked"><span>👑</span><b>You’re the Card Czar!</b><p>Read the Black Card on the TV aloud! ('+subUids.length+'/'+playersNeed.length+' cards placed on TV)</p></div>';
        }else if(mySent){
          inner='<div class="tvp-ctrl-locked"><span>⬜</span><b>Placed Face-Down on TV!</b><p>Look up at the TV as everyone locks in ('+subUids.length+'/'+playersNeed.length+').</p></div>';
        }else{
          inner='<div class="cah-hand-head"><span>Private White Hand ('+cahOnMyHand.length+') · Pick <b>'+need+'</b></span>'+(canSwap?'<button type="button" class="chip" style="padding:4px 10px;font-size:12px" data-cah="on-swap">🔄 Redraw</button>':'')+'</div>'
            +'<div class="cah-hand-grid">'+cahOnMyHand.map((txt,idx)=>{
              const pIdx=cahPickedCards.indexOf(txt),isSel=pIdx>=0;
              return '<button type="button" class="cah-white-card'+(isSel?' sel':'')+'" data-cah="pick-card" data-i="'+idx+'">'+(isSel?'<span class="cah-ord-badge">'+(need>1?(pIdx+1):'✓')+'</span>':'')+'<div class="cah-white-text">'+bgEsc(txt)+'</div><span class="cah-card-mark"><span class="cah-mini-logo"><i></i><i></i></span>CAH</span></button>';
            }).join("")+'</div>'
            +'<button type="button" class="cah-btn-white" data-cah="on-submit" '+(cahPickedCards.length===need?'':'disabled')+'>'+(cahPickedCards.length===need?'🔒 Place Card'+(need>1?'s':'')+' Face-Down on TV':'Select '+(need-cahPickedCards.length)+' More Card'+(need-cahPickedCards.length===1?'':'s'))+'</button>';
        }
        cahMount('<div class="cah-arena">'+ctrlBar+'<div style="padding:9px 12px;border-radius:12px;background:#09090b;border:1px solid #3f3f46;font-size:13.5px;font-weight:800;color:#fff">'+cahRenderPromptText(st.prompt,mySent?cahOnMySub.cards:cahPickedCards,false)+'</div>'+inner+'</div>');
        return;
      }
      if(st.phase==="judging"){
        const subs=Array.isArray(st.submissions)?st.submissions:[];
        const myOwnSlot=cahOnMySub?subs.findIndex(s=>cahCardsEqual(s.cards,cahOnMySub.cards)):-1;
        const myVotedSlot=(allPlay&&cahOnMyVote&&Number.isInteger(+cahOnMyVote.slot))?+cahOnMyVote.slot:-1;
        const hasVoted=myVotedSlot>=0;
        const pad='<div class="tvp-ctrl-pad">'+subs.map((sub,idx)=>{
          const isSel=cahPreviewSubIdx===idx,isMine=(idx===myOwnSlot),isMyV=(idx===myVotedSlot);
          return '<button type="button" class="tvp-ctrl-vbtn'+(isMine?' own':(isSel||isMyV?' sel':''))+'" data-cah="preview-sub" data-i="'+idx+'">'
            +'<strong>#'+(idx+1)+'</strong><small>'+(isMine?'Your Card':bgEsc((sub.cards||[]).join(" / ")))+'</small></button>';
        }).join("")+'</div>';
        let act="";
        if(allPlay){
          if(hasVoted)act='<div class="tvp-ctrl-locked"><span>🗳️</span><b>Voted for Entry #'+(myVotedSlot+1)+'!</b><p>Look at the TV for the reveal ('+votedUids.length+'/'+order.length+').</p></div>';
          else{
            const canCast=(cahPreviewSubIdx>=0&&cahPreviewSubIdx!==myOwnSlot);
            act=pad+'<button type="button" class="cah-btn-white" data-cah="on-vote" '+(canCast?'':'disabled')+'>'+(cahPreviewSubIdx===myOwnSlot?'🚫 Can’t Vote Own Card':(canCast?(isCzar?'👑 Cast 2× Czar Vote (#'+(cahPreviewSubIdx+1)+')':'🗳️ Vote Entry #'+(cahPreviewSubIdx+1)):'Tap an Entry Number to Vote'))+'</button>';
          }
        }else if(isCzar){
          act='<div style="text-align:center;font-size:12.5px;font-weight:850;color:#fde047">👑 Tap any entry to spotlight it on the TV, then crown the winner!</div>'
            +pad+'<button type="button" class="cah-btn-white" data-cah="on-crown" '+(cahPreviewSubIdx>=0?'':'disabled')+'>'+(cahPreviewSubIdx>=0?'👑 Crown Entry #'+(cahPreviewSubIdx+1)+' Winner (+1 Pt)':'Tap an Entry Above')+'</button>';
        }else{
          act='<div class="tvp-ctrl-locked"><span>👀</span><b>Look at the TV!</b><p>'+bgEsc(cahOnName(st.czarUid))+' is reading the entries aloud and choosing a winner.</p></div>';
        }
        cahMount('<div class="cah-arena">'+ctrlBar+act+'</div>');
        return;
      }
      if(st.phase==="reveal"&&st.reveal){
        const rev=st.reveal;
        const winSlots=Array.isArray(rev.winSlots)&&rev.winSlots.length?rev.winSlots:[rev.winSlot];
        const winNames=winSlots.map(sl=>{const s=(rev.submissions||[]).find(x=>x.slot===sl);return s?cahOnName(s.owner):""}).filter(Boolean);
        cahMount('<div class="cah-arena">'+ctrlBar
          +'<div class="tvp-ctrl-locked"><span>🏆</span><b>'+bgEsc(winNames.join(" & "))+' Wins Round '+st.round+'!</b><p>Look at the TV for the winning combo &amp; votes! Your score: <b>'+cahFmtPts(scores[H.uid]||0)+' pts</b></p></div>'
          +(cahHost?'<button type="button" class="cah-btn-white" data-cah="on-next">⬛ Next Round →</button>':'')
          +'</div>');
        return;
      }
    }

    if(st.phase==="finished"){
      const ranked=allScoreIds.map(id=>({id,name:cahOnName(id),pts:+scores[id]||0})).sort((a,b)=>b.pts-a.pts);
      const rev=st.reveal||{};
      const hist=Array.isArray(st.roundHistory)&&st.roundHistory.length
        ?st.roundHistory
        :(rev.submissions?[{round:st.round||1,prompt:st.prompt||"",voteMode:st.voteMode||"classic",czarName:cahOnName(st.czarUid),winners:rev.submissions.filter(s=>s.isWinner||s.slot===rev.winSlot).map(s=>({owner:s.owner,name:cahOnName(s.owner),cards:s.cards,votePts:s.votePts||1,isCzarPick:Boolean(s.isCzarPick)}))}]:[]);
      const hofHtml=hist.length?('<div class="cah-hof-sec">'
        +'<div class="cah-hof-head"><span>🏆 Winning Cards &amp; Prompts ('+hist.length+' Round'+(hist.length===1?'':'s')+')</span><span>Visible to All</span></div>'
        +'<div class="cah-hof-list">'+hist.slice().reverse().map(h=>{
          const wins=Array.isArray(h.winners)&&h.winners.length?h.winners:[];
          return wins.map(w=>'<div class="cah-hof-item">'
            +'<div class="cah-hof-meta"><span>ROUND '+h.round+' · 🏆 '+bgEsc(w.name)+'</span>'
            +(h.voteMode==="allplay"?('<span>'+w.votePts+' vote pt'+(w.votePts===1?'':'s')+(w.isCzarPick?' · 👑 Czar 2×':'')+'</span>'):'<span>👑 Chosen by '+bgEsc(h.czarName||"Czar")+'</span>')
            +'</div>'
            +'<div class="cah-hof-prompt">'+cahRenderPromptText(h.prompt,w.cards,true)+'</div>'
            +'<div class="cah-hof-cards">'+(w.cards||[]).map(c=>'<span class="cah-hof-wcard">'+bgEsc(c)+'</span>').join("")+'</div>'
            +'</div>').join("");
        }).join("")+'</div></div>'):"";

      cahMount('<div class="cah-arena">'
        +'<div style="text-align:center;padding:8px 4px 4px"><div style="font-size:48px">🏆</div>'
        +'<div style="font-size:11px;font-weight:900;letter-spacing:2px;color:#86efac">ULTIMATE HORRIBLE PERSON</div>'
        +'<h2 style="font-size:30px;color:#fff;margin:4px 0">'+bgEsc(cahOnName(st.winnerUid))+' Wins!</h2></div>'
        +'<div>'+ranked.map((r,i)=>'<div class="idg-score-row" style="background:'+(i===0?'linear-gradient(135deg,#065f46,#022c22)':'#18181b')+';color:'+(i===0?'#ecfdf5':'#fff')+';border:'+(i===0?'2px solid #4ade80':'1px solid #3f3f46')+'"><b>#'+(i+1)+' '+bgEsc(r.name)+'</b><span class="idg-score-num" style="color:'+(i===0?'#86efac':'#ffd54a')+'">'+cahFmtPts(r.pts)+' pts</span></div>').join("")+'</div>'
        +hofHtml
        +(cahHost?'<div class="row"><button type="button" class="cah-btn-white" data-cah="on-start">⬛ Play Again</button><button type="button" class="cah-btn-dark" data-cah="on-tolobby">Lobby</button></div>':'<div class="cah-wait-box">Waiting for host to start another match…</div>')
        +'</div>');
      return;
    }

    const hud='<div class="cah-hud-top">'
      +'<span class="cah-czar-pill'+(isCzar?' is-me':'')+'">👑 Czar: '+bgEsc(cahOnName(st.czarUid))+(isCzar?' (You)':'')+(allPlay?' · 2× Vote':'')+'</span>'
      +(allPlay?'<span class="cah-mode-badge">🗳️ ALL PLAY</span>':'')
      +'<span class="cah-round-pill">Round '+st.round+' · Goal '+st.winScore+'</span>'
      +'</div>'+scoreStrip;

    if(st.phase==="picking"){
      const need=+st.pickNeed||1;
      const mySent=Boolean(cahOnMySub&&Array.isArray(cahOnMySub.cards)&&cahOnMySub.cards.length===need);
      const playersNeed=allPlay?order:order.filter(id=>id!==st.czarUid);
      const canSubmitHere=allPlay||!isCzar;
      const fillPreview=mySent?cahOnMySub.cards:cahPickedCards;
      const statusPills='<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:8px">'
        +playersNeed.map(id=>'<span class="dx-vchip'+(subUids.includes(id)?' right':'')+'">'+(subUids.includes(id)?'✓ ':'⏳ ')+bgEsc(cahOnName(id))+'</span>').join("")+'</div>';
      const canSwap=st.allowSwap!==false&&canSubmitHere&&!mySent&&!(Array.isArray(st.swappedUids)&&st.swappedUids.includes(H.uid));

      let bodyInner="";
      if(!canSubmitHere){
        bodyInner='<div class="cah-wait-box"><div style="font-size:36px;margin-bottom:4px">👑</div><b>You are the Card Czar!</b><p class="idg-small" style="color:#a1a1aa;margin:4px 0 0">Read the Black Card aloud! Waiting for '+subUids.length+'/'+playersNeed.length+' players to submit…</p>'+statusPills+'</div>';
      }else if(mySent){
        bodyInner='<div class="cah-wait-box"><div style="font-size:36px;margin-bottom:4px">✅</div><b>Cards Locked In!</b><p class="idg-small" style="color:#a1a1aa;margin:4px 0 0">Waiting for everyone else ('+subUids.length+'/'+playersNeed.length+')…</p>'+statusPills+'</div>';
      }else{
        bodyInner=(isCzar&&allPlay?'<div style="text-align:center;font-size:12.5px;font-weight:900;color:#fde047;padding:6px 10px;border-radius:11px;background:rgba(253,224,71,.12);border:1px solid rgba(253,224,71,.38)">👑 You’re Card Czar (2× Vote) — in All Play mode you submit a card too!</div>':'')
          +'<div class="cah-hand-head"><span>Your White Hand ('+cahOnMyHand.length+') · Pick <b>'+need+'</b></span>'
          +(canSwap?'<button type="button" class="chip" style="padding:4px 10px;font-size:12px" data-cah="on-swap">🔄 Redraw Hand</button>':'')+'</div>'
          +'<div class="cah-hand-grid">'+cahOnMyHand.map((txt,idx)=>{
            const pIdx=cahPickedCards.indexOf(txt);
            const isSel=pIdx>=0;
            return '<button type="button" class="cah-white-card'+(isSel?' sel':'')+'" data-cah="pick-card" data-i="'+idx+'">'
              +(isSel?'<span class="cah-ord-badge">'+(need>1?(pIdx+1):'✓')+'</span>':'')
              +'<div class="cah-white-text">'+bgEsc(txt)+'</div>'
              +'<span class="cah-card-mark"><span class="cah-mini-logo"><i></i><i></i></span>CAH</span>'
              +'</button>';
          }).join("")+'</div>'
          +'<button type="button" class="cah-btn-white" data-cah="on-submit" '+(cahPickedCards.length===need?'':'disabled')+'>'
          +(cahPickedCards.length===need?(allPlay?'⬛ Lock In '+(need>1?'2 Cards':'White Card'):'⬛ Submit '+(need>1?'2 Cards':'White Card')+' to Czar'):'Select '+(need-cahPickedCards.length)+' More White '+(need-cahPickedCards.length===1?'Card':'Cards'))+'</button>';
      }
      cahMount('<div class="cah-arena">'+hud+cahFormatBlackHtml(st.prompt,fillPreview,{preview:fillPreview.length>0,badge:fillPreview.length?"👁️ Live Preview":""})+bodyInner+'</div>');
      return;
    }

    if(st.phase==="judging"){
      const subs=Array.isArray(st.submissions)?st.submissions:[];
      const previewCards=(cahPreviewSubIdx>=0&&subs[cahPreviewSubIdx])?subs[cahPreviewSubIdx].cards:[];
      const isP2=(+st.pickNeed||1)>1;
      const myOwnSlot=cahOnMySub?subs.findIndex(s=>cahCardsEqual(s.cards,cahOnMySub.cards)):-1;
      const myVotedSlot=(allPlay&&cahOnMyVote&&Number.isInteger(+cahOnMyVote.slot))?+cahOnMyVote.slot:-1;
      const hasVoted=myVotedSlot>=0;

      const gridHtml='<div class="cah-sub-grid'+(isP2?' pick2':'')+'">'+subs.map((sub,idx)=>{
        const isSel=cahPreviewSubIdx===idx;
        const isMine=(idx===myOwnSlot);
        const isMyVote=(idx===myVotedSlot);
        const badgeHtml=isMyVote
          ?'<span class="cah-win-stamp green">'+(isCzar?'👑 Voted (2×)':'✓ Voted')+'</span>'
          :(isMine?'<span class="cah-win-stamp mine">Your Card</span>'
            :(isSel?'<span class="cah-win-stamp">👁️ Preview</span>':''));
        return '<button type="button" class="cah-sub-group'+(isP2?' is-p2':'')+(isSel?' sel':'')+(isMine?' is-mine':'')+(isMyVote?' winner-green':'')+'" data-cah="preview-sub" data-i="'+idx+'">'
          +'<div class="cah-sub-tag"><span>Entry #'+(idx+1)+'</span>'+badgeHtml+'</div>'
          +'<div class="cah-sub-cards">'+(sub.cards||[]).map(c=>'<div class="cah-white-card"><div class="cah-white-text">'+bgEsc(c)+'</div><span class="cah-card-mark"><span class="cah-mini-logo"><i></i><i></i></span>CAH</span></div>').join("")+'</div>'
          +'</button>';
      }).join("")+'</div>';

      let actionZone="";
      if(allPlay){
        const votePills='<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:6px">'
          +order.map(id=>'<span class="dx-vchip'+(votedUids.includes(id)?' right':'')+'">'+(votedUids.includes(id)?'✓ ':'⏳ ')+(id===st.czarUid?'👑 ':'')+bgEsc(cahOnName(id))+'</span>').join("")+'</div>';
        if(hasVoted){
          actionZone='<div class="cah-wait-box" style="padding:12px"><b>✅ '+(isCzar?'Czar Vote (2×)':'Vote')+' Locked on Entry #'+(myVotedSlot+1)+'!</b><p class="idg-small" style="color:#a1a1aa;margin:4px 0 0">Waiting for everyone to vote ('+votedUids.length+'/'+order.length+')… Tap any card above to keep previewing!</p>'+votePills+'</div>';
        }else{
          const selIsMine=(cahPreviewSubIdx>=0&&cahPreviewSubIdx===myOwnSlot);
          const canCast=(cahPreviewSubIdx>=0&&!selIsMine);
          const btnTxt=selIsMine
            ?'🚫 Can’t Vote for Your Own Card — Pick Another!'
            :(canCast?(isCzar?'👑 Cast Czar Vote (2× Weight) for Entry #'+(cahPreviewSubIdx+1):'🗳️ Cast Vote (+1) for Entry #'+(cahPreviewSubIdx+1)):'Tap Any Other Card Above to Preview & Vote');
          actionZone='<button type="button" class="cah-btn-white" data-cah="on-vote" '+(canCast?'':'disabled')+'>'+btnTxt+'</button>'
            +'<div style="text-align:center;font-size:11.5px;color:#a1a1aa">Votes locked: '+votedUids.length+'/'+order.length+' · Czar = 2× · Top Card = +1 pt · Other Voted = +0.5 pt</div>';
        }
      }else if(isCzar){
        actionZone='<button type="button" class="cah-btn-white" data-cah="on-crown" '+(cahPreviewSubIdx>=0?'':'disabled')+'>'+(cahPreviewSubIdx>=0?'👑 Crown Entry #'+(cahPreviewSubIdx+1)+' Winner (+1 Pt)':'Tap an Entry Above to Pick Winner')+'</button>';
      }

      const topHint=allPlay
        ?(isCzar?'👑 Tap ANY card to preview it in the Black Card — your vote counts DOUBLE (2×)! (Cannot vote for your own)':'🗳️ Tap ANY card to preview it in the Black Card, then vote for your favourite! (Cannot vote for your own)')
        :(isCzar?'👑 Tap each anonymous card to preview it in the Black Card, then crown the funniest!':'👁️ Tap any card below to preview it filled into the Black Card while '+bgEsc(cahOnName(st.czarUid))+' judges!');

      cahMount('<div class="cah-arena">'+hud
        +cahFormatBlackHtml(st.prompt,previewCards,{preview:cahPreviewSubIdx>=0,badge:cahPreviewSubIdx>=0?("👁️ Previewing Entry #"+(cahPreviewSubIdx+1)+(cahPreviewSubIdx===myOwnSlot?" (Your Card)":"")):""})
        +'<div style="text-align:center;font-size:13px;font-weight:850;color:#e4e4e7">'+topHint+'</div>'
        +gridHtml
        +actionZone
        +'</div>');
      return;
    }

    if(st.phase==="reveal"&&st.reveal){
      const rev=st.reveal;
      const subs=Array.isArray(rev.submissions)?rev.submissions:[];
      const winSlots=Array.isArray(rev.winSlots)&&rev.winSlots.length?rev.winSlots:[rev.winSlot];
      const revAllPlay=(rev.voteMode==="allplay");
      const viewingCustom=(cahPreviewSubIdx>=0&&subs[cahPreviewSubIdx]);
      const shownSub=viewingCustom?subs[cahPreviewSubIdx]:(subs.find(s=>winSlots.includes(s.slot))||subs[0]);
      const shownIsWin=shownSub?winSlots.includes(shownSub.slot):true;
      const isP2=(+st.pickNeed||1)>1;

      const winNames=winSlots.map(sl=>{
        const s=subs.find(x=>x.slot===sl);
        return s?cahOnName(s.owner):"";
      }).filter(Boolean);
      const czarPickSub=(revAllPlay&&rev.czarPickSlot>=0)?subs.find(s=>s.slot===rev.czarPickSlot):null;

      const sortedSubs=revAllPlay
        ?[...subs].sort((a,b)=>(b.votePts||0)-(a.votePts||0))
        :subs;

      const gridHtml='<div class="cah-sub-grid'+(isP2?' pick2':'')+'">'+sortedSubs.map(sub=>{
        const origIdx=subs.indexOf(sub);
        const isW=winSlots.includes(sub.slot);
        const isHalf=!isW&&revAllPlay&&(sub.earned>0);
        const isSel=viewingCustom&&cahPreviewSubIdx===origIdx;
        const ptsBadge=isW
          ?'<span class="cah-win-stamp green">🏆 +1 PT</span>'
          :(isHalf?'<span class="cah-win-stamp half">+0.5 PT</span>':'');
        const czarBadge=(revAllPlay&&sub.isCzarPick)
          ?'<span class="cah-czar-pick-tag">👑 CZAR’S PICK (2×)</span>'
          :'';
        const votersHtml=(revAllPlay&&Array.isArray(sub.voters)&&sub.voters.length)
          ?('<div class="cah-voter-row">'+sub.voters.map(v=>'<span class="cah-vchip'+(v.isCzar?' czar':'')+'">'+(v.isCzar?'👑 ':'')+bgEsc(v.name)+(v.isCzar?' (2×)':' (+1)')+'</span>').join("")+'</div>')
          :(revAllPlay?'<div class="cah-voter-row"><span class="cah-vchip" style="opacity:.55">0 votes</span></div>':'');
        return '<button type="button" class="cah-sub-group'+(isP2?' is-p2':'')+(isW?' winner-green':(isHalf?' voted-half':''))+(isSel?' sel':'')+'" data-cah="preview-sub" data-i="'+origIdx+'">'
          +'<div class="cah-sub-tag"><span>'+bgEsc(cahOnName(sub.owner))+(revAllPlay?' · '+sub.votePts+'v':'')+'</span>'+ptsBadge+'</div>'
          +czarBadge
          +'<div class="cah-sub-cards">'+(sub.cards||[]).map(c=>'<div class="cah-white-card"><div class="cah-white-text">'+bgEsc(c)+'</div><span class="cah-card-mark"><span class="cah-mini-logo"><i></i><i></i></span>CAH</span></div>').join("")+'</div>'
          +votersHtml
          +'</button>';
      }).join("")+'</div>';

      const bannerText=winNames.length>1
        ?('🏆 Tie! '+winNames.join(" & ")+' each win +1 Awesome Point!')
        :('🏆 '+winNames[0]+' wins the Awesome Point (+1 pt)!');
      const czarSummary=czarPickSub
        ?('<div style="text-align:center;font-size:12.5px;font-weight:850;color:#fef08a">👑 Card Czar '+bgEsc(cahOnName(rev.czarUid||st.czarUid))+' gave their 2× vote to <b>'+bgEsc(cahOnName(czarPickSub.owner))+'</b>!</div>')
        :'';

      cahMount('<div class="cah-arena">'+hud
        +'<div style="text-align:center;padding:9px 12px;border-radius:14px;background:linear-gradient(135deg,#4ade80,#22c55e);color:#022c22;font-weight:1000;font-size:15px;box-shadow:0 6px 18px rgba(74,222,128,.28)">'+bgEsc(bannerText)+'</div>'
        +czarSummary
        +cahFormatBlackHtml(st.prompt,shownSub?.cards||[],{
          winner:shownIsWin,
          preview:!shownIsWin,
          badge:shownIsWin
            ?("🏆 WINNER · "+cahOnName(shownSub?.owner||"")+(revAllPlay&&shownSub?.isCzarPick?" · 👑 CZAR 2×":""))
            :("👁️ Viewing "+cahOnName(shownSub?.owner||"")+"’s Card")
        })
        +(viewingCustom&&!shownIsWin?'<button type="button" class="chip" style="align-self:center;border-color:#4ade80;color:#86efac" data-cah="clear-preview">↩ Back to Green Winning Card</button>':'<div style="text-align:center;font-size:11.5px;color:#a1a1aa">Tap any card below to preview it inside the prompt</div>')
        +gridHtml
        +(cahHost?'<button type="button" class="cah-btn-white" data-cah="on-next">⬛ Next Round (New Card Czar) →</button>':'<div class="cah-wait-box">Waiting for '+bgEsc(cahOnName(cahMeta.hostUid))+' to deal the next Black Card…</div>')
        +'</div>');
      return;
    }
  }
}

// ---------- CAH INPUT & CLICK HANDLERS ----------
CHIF.input.onInput(["#cah-code"],e=>{
  if(e.target&&e.target.id==="cah-code")cahJoinCode=e.target.value.toUpperCase();
},true);

CHIF.input.onClick(["data-cah"],async e=>{
  const btn=e.target.closest("[data-cah]");
  if(!btn)return;
  const a=btn.dataset.cah;
  if((a==="rules-close"||a==="custom-close")&&btn.classList.contains("idg-modal")&&e.target!==btn)return;
  e.preventDefault();e.stopImmediatePropagation();
  cahErr="";
  try{
    if(a==="rules-open"){cahRulesOpen=true;window.CHIF_SFX?.play("modal");cahRender();return}
    if(a==="rules-close"){cahRulesOpen=false;cahRender();return}
    if(a==="custom-open"){cahCustomOpen=true;window.CHIF_SFX?.play("modal");cahRender();return}
    if(a==="custom-close"){cahCustomOpen=false;cahRender();return}
    if(a==="cust-type"){cahCustomType=btn.dataset.v==="black"?"black":"white";cahRender();return}

    if(a==="loc-add-custom"){
      const ta=document.getElementById("cah-cust-inp");
      const lines=(ta?.value||"").split(/\n+/).map(x=>x.trim().slice(0,110)).filter(Boolean);
      if(!lines.length){catShowToast("Type at least one card!");return}
      const key=cahCustomType==="black"?"black":"white";
      const lim=key==="black"?60:120;
      lines.forEach(t=>{if(!cahLocalCustom[key].includes(t)&&cahLocalCustom[key].length<lim)cahLocalCustom[key].unshift(t)});
      cahSaveLocalCustom();
      catShowToast("✨ Saved "+lines.length+" custom "+(key==="black"?"Black":"White")+" card(s)!");
      cahRender();return;
    }
    if(a==="loc-del-custom"){
      const key=btn.dataset.t==="black"?"black":"white",i=+btn.dataset.i;
      if(i>=0&&i<cahLocalCustom[key].length){cahLocalCustom[key].splice(i,1);cahSaveLocalCustom();cahRender()}
      return;
    }
    if(a==="on-add-custom"){
      if(!cahRoom)return;
      const ta=document.getElementById("cah-cust-inp");
      const lines=(ta?.value||"").split(/\n+/).map(x=>x.trim().slice(0,110)).filter(Boolean);
      if(!lines.length){catShowToast("Type at least one card!");return}
      const tp=cahCustomType==="black"?"black":"white";
      const myName=cahOnName(H.uid);
      await Promise.all(lines.slice(0,20).map((text,k)=>set(cahR("scCustom/c_"+Date.now()+"_"+k+"_"+Math.random().toString(36).slice(2,5)),{type:tp,text,by:myName,byUid:H.uid,ts:Date.now()})));
      if(ta)ta.value="";
      catShowToast("✨ Added "+lines.length+" to room deck!");
      return;
    }
    if(a==="on-del-custom"){if(cahRoom&&btn.dataset.v)await remove(cahR("scCustom/"+btn.dataset.v));return}

    if(a==="home"){
      if(cahRoom&&!(await CHIF.ui.confirm(cahHost?"Close this CAH room for everyone?":"Leave this CAH room?")))return;
      if(cahRoom){await cahOnLeave();return}
      cahStopAll();
      if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();else location.reload();
      return;
    }
    if(a==="back"){
      if(cahScreen==="start"){cahReturnCardsHub();return}
      if(cahScreen==="on-create"||cahScreen==="on-join"){cahScreen="start";cahRender();return}
      if(cahRoom){
        if(!(await CHIF.ui.confirm(cahHost?"Close this CAH room for everyone?":"Leave this CAH room?")))return;
        await cahOnLeave();return;
      }
      cahReturnCardsHub();return;
    }

    if(a==="on-hostform"){H.resetInlineProfile();cahScreen="on-create";cahRender();return}
    if(a==="on-joinform"){H.resetInlineProfile();cahJoinCode="";cahScreen="on-join";cahRender();return}
    if(a==="on-make"){await cahOnCreate();return}
    if(a==="on-join"){await cahOnJoin();return}
    if(a==="on-leave"){await cahOnLeave();return}

    if(a==="tv-set"&&cahHost&&cahRoom){const v=String(btn.dataset.v||"");await update(cahR("meta"),{tvUid:v,tvFocus:cahMeta.tvFocus||"tv-only"});if(typeof catShowToast==="function")catShowToast(v?("📺 TV Screen: "+cahOnName(v)):"📺 TV Screen turned off");return}
    if(a==="tv-focus"&&(cahHost||cahIsTvScreen())&&cahRoom){await update(cahR("meta"),{tvFocus:btn.dataset.v==="both"?"both":"tv-only"});return}
    if(a==="on-mode"){
      if(!cahHost||!cahRoom)return;
      const v=btn.dataset.v==="allplay"?"allplay":"classic";
      await update(cahR("meta"),{voteMode:v});return;
    }
    if(a==="on-tog-pack"){
      if(!cahHost||!cahRoom)return;
      const pk=btn.dataset.v;
      const cur=Array.isArray(cahMeta.packs)?[...cahMeta.packs]:["classic","uk","uni","spicy"];
      const nxt=cur.includes(pk)?cur.filter(x=>x!==pk):[...cur,pk];
      if(!nxt.length){catShowToast("Keep at least 1 pack enabled!");return}
      await update(cahR("meta"),{packs:nxt});return;
    }
    if(a==="on-set"){
      if(!cahHost||!cahRoom)return;
      const k=btn.dataset.k,v=+btn.dataset.v;
      if(k==="winScore"||k==="handSize")await update(cahR("meta"),{[k]:v});
      return;
    }
    if(a==="on-tog"){
      if(!cahHost||!cahRoom)return;
      const k=btn.dataset.k;
      if(k==="randoBot")await update(cahR("meta"),{randoBot:!cahMeta.randoBot});
      else if(k==="allowSwap")await update(cahR("meta"),{allowSwap:!(cahMeta.allowSwap!==false)});
      return;
    }
    if(a==="on-start"){await cahHostStartMatch();return}
    if(a==="on-next"){await cahHostNextRound();return}
    if(a==="on-tolobby"){if(cahHost&&cahRoom)await update(cahR("cgState"),{phase:"waiting"});return}

    if(a==="pick-card"){
      const idx=+btn.dataset.i;
      const txt=cahOnMyHand[idx];
      if(!txt)return;
      const need=+cahOnState.pickNeed||1;
      const pos=cahPickedCards.indexOf(txt);
      if(pos>=0){cahPickedCards.splice(pos,1)}
      else if(need===1){cahPickedCards=[txt]}
      else if(cahPickedCards.length<need){cahPickedCards.push(txt)}
      else{cahPickedCards[need-1]=txt}
      window.CHIF_SFX?.play("soft");
      cahRender();return;
    }
    if(a==="on-submit"){await cahOnSubmitCards();return}
    if(a==="on-swap"){
      if(!cahRoom||cahOnState.phase!=="picking")return;
      cahPickedCards=[];
      await set(cahR("cgAction"),{type:"cah-swap",byUid:H.uid,ts:Date.now()});
      window.CHIF_SFX?.play("cardDeal");
      catShowToast("🔄 Dealing fresh white cards…");
      return;
    }
    if(a==="preview-sub"){
      cahPreviewSubIdx=+btn.dataset.i;
      window.CHIF_SFX?.play("cardFlip");
      if(cahRoom&&cahTvUid()&&(cahOnState.czarUid===H.uid||cahHost)&&(cahOnState.phase==="judging"||cahOnState.phase==="reveal")){
        set(cahR("cgAction"),{type:"cah-preview",slot:cahPreviewSubIdx,byUid:H.uid,ts:Date.now()}).catch(()=>{});
      }
      cahRender();return;
    }
    if(a==="clear-preview"){
      cahPreviewSubIdx=-1;
      window.CHIF_SFX?.play("soft");
      cahRender();return;
    }
    if(a==="on-vote"){
      if(cahPreviewSubIdx>=0)await cahOnCastGroupVote(cahPreviewSubIdx);
      return;
    }
    if(a==="on-crown"){
      if(!cahRoom||cahOnState.phase!=="judging"||cahIsAllPlay(cahOnState)||cahOnState.czarUid!==H.uid||cahPreviewSubIdx<0)return;
      await set(cahR("cgAction"),{type:"cah-judge",slot:cahPreviewSubIdx,byUid:H.uid,ts:Date.now()});
      return;
    }
  }catch(err){
    cahErr=err?.message||String(err);
    cahRender();
  }
},true);



  return {
    id: "cah",
    kind: "cah",
    title: "Cards Against Humanity",
    open: cahOpenGame,
    onSync: async (code, isHost) => { cahRoom = code; cahHost = isHost; return cahOnSync(code, isHost); },
    stopAll: cahStopAll,
    render: cahRender,
    getScreen: () => cahScreen,
    getRoom: () => cahRoom,
    isHost: () => cahHost,
    setError: (msg) => { cahErr = msg; cahRender(); },
    retrySync: () => { if(cahRoom && cahSyncErr){ cahSyncErr = false; cahOnSync(cahRoom, cahHost); return true; } return false; },
    extractTournamentResult: (ctx, h) => {
      if(cahRoom && cahOnState?.phase === "finished"){
        const sp = Object.keys(cahOnPlayers || {}).map(id => ({ name: cahOnPlayers[id]?.name || "Player", score: +(cahOnState.scores?.[id] || 0) })).sort((a, b) => b.score - a.score);
        return h.scoreRes("cah:" + cahRoom + ":" + (cahOnState.round || 1), sp);
      }
      return null;
    }
  };

}
