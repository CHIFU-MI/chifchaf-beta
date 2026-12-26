/* ============================================================================
   CHIFCHAF Lazy Game Module — jokinghazard (Phase 12 · v238)
   Loaded on demand via CHIF.loader.load('jokinghazard')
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
// JOKING HAZARD — 3-PANEL COMIC STRIP PARTY GAME (OFFLINE, SOLO BOTS & ONLINE)
// ============================================================================
var jhScreen="",jhMode="online",jhErr="",jhBusy=false,jhSyncErr=false;
var jhRoom="",jhHost=false,jhMeta={},jhOnPlayers={},jhOnState={},jhOnMyHand=[];
var jhJoinCode="",jhUn=[],jhProcessedActs=new Set(),jhHostBusy=false,jhLastSeq=0;
var jhSelCards=[],jhJudgeIdx=0,jhVotePick="",jhRulesOpen=false,jhGalleryOpen=false,jhMakerOpen=false,jhZoomCard=null;
var jhSetup={mode:"ai",packs:["classic","dark","dating","absurd"],winScore:5,bonusDouble:true,voteMode:"judge",allowFlush:true,botCount:3,localPlayers:["Player 1","Player 2","Player 3","Player 4"]};
var jhLocal=null;
var jhMakerDraft={sc:"talk",c1:"#38bdf8",c2:"#22c55e",e1:"smug",e2:"shock",bg:"#ffffff",cap:"",t:"WELL THAT ESCALATED QUICKLY.",t2:"",red:false};
const JH_CUSTOM_KEY="chif_jh_custom_v1";
const JH_BOT_NAMES=["Cyanide Bot","Dave the Stick","Professor Chaos","Sarcastic Sam","Sketchy Carl","Deadpan Dan"];
const JH_PACK_META={
  classic:{ico:"🤣",name:"Classic Chaos",sub:"Pure C&H punchlines & twists"},
  dark:{ico:"💀",name:"Dark & Twisted",sub:"Ominous turns & morbid gags"},
  dating:{ico:"💔",name:"Awkward & Dating",sub:"Cursed romance & bad texts"},
  absurd:{ico:"💥",name:"Absurd & Random",sub:"Explosions, cash & pure mayhem"}
};
const JH_SCENES=[
  ["talk","🗣️ Two Talking"],["point","👉 Accusing Point"],["whisper","🤫 Secret Whisper"],["shock","😱 Horrified Close-up"],
  ["thumbs","👍 Smug Thumbs Up"],["cry","😭 Waterfall Tears"],["slap","💥 Comic Slap"],["knife","🔪 Suspicious Knife"],
  ["gun","🔫 Cartoon Blaster"],["fire","🔥 This Is Fine"],["bed","🛏️ Awkward Bed"],["doctor","🩺 Doctor Visit"],
  ["grave","🪦 At The Grave"],["gift","🎁 Suspicious Gift"],["phone","📱 Glowing Phone"],["drink","🍺 At The Bar"],
  ["money","💰 Making It Rain"],["run","🏃 Panic Sprint"],["dead","😵 Flat On Floor"],["cop","👮 Busted By Cop"],
  ["kiss","💋 Awkward Lean-In"],["shrug","🤷 Innocent Shrug"],["boom","💣 Giant KABOOM"],["alone","🪑 Lonely Bench"]
];

// --- 120 CURATED CYANIDE & HAPPINESS STYLE COMIC PANEL CARDS (90 NORMAL + 30 RED BONUS) ---
const JH_CARDS=[
  {id:"c01",p:"classic",sc:"talk",c1:"#38bdf8",c2:"#22c55e",e1:"happy",e2:"normal",t:"HEY BUDDY, WANT TO SEE SOMETHING COOL?"},
  {id:"c02",p:"classic",sc:"talk",c1:"#22c55e",c2:"#f97316",e1:"smug",e2:"awkward",t:"TRUST ME, I SAW A YOUTUBE TUTORIAL."},
  {id:"c03",p:"classic",sc:"point",c1:"#ef4444",c2:"#38bdf8",e1:"angry",e2:"shock",t:"YOUR MOTHER AND I ARE GETTING A DIVORCE."},
  {id:"c04",p:"classic",sc:"talk",c1:"#a855f7",c2:"#38bdf8",e1:"normal",e2:"happy",t:"WHAT'S THE WORST THAT COULD HAPPEN?"},
  {id:"c05",p:"classic",sc:"whisper",c1:"#38bdf8",c2:"#22c55e",e1:"smug",e2:"shock",t:"DON'T LOOK NOW, BUT I ATE THE EVIDENCE."},
  {id:"c06",p:"classic",sc:"gift",c1:"#22c55e",c2:"#ec4899",e1:"happy",e2:"normal",t:"HAPPY BIRTHDAY! DON'T SHAKE THE BOX."},
  {id:"c07",p:"classic",sc:"thumbs",c1:"#f97316",c2:"#38bdf8",e1:"smug",e2:"normal",t:"NAILED IT. FIRST TRY."},
  {id:"c08",p:"classic",sc:"shrug",c1:"#38bdf8",c2:"#22c55e",e1:"awkward",e2:"normal",t:"LOOK, IT WAS ALREADY LIKE THAT."},
  {id:"c09",p:"classic",sc:"talk",c1:"#eab308",c2:"#38bdf8",e1:"happy",e2:"awkward",t:"I'M NOT SAYING IT'S ILLEGAL, BUT RUN."},
  {id:"c10",p:"classic",sc:"phone",c1:"#38bdf8",c2:"#22c55e",e1:"shock",e2:"normal",t:"WHOA... MY GROUP CHAT GOT LEAKED."},
  {id:"c11",p:"classic",sc:"drink",c1:"#22c55e",c2:"#ef4444",e1:"happy",e2:"smug",t:"HOLD MY DRINK AND WATCH THIS."},
  {id:"c12",p:"classic",sc:"talk",c1:"#38bdf8",c2:"#a855f7",e1:"awkward",e2:"angry",t:"SO... FUNNY STORY ABOUT YOUR CAR."},
  {id:"c13",p:"classic",sc:"point",c1:"#22c55e",c2:"#38bdf8",e1:"yell",e2:"awkward",t:"I TOLD YOU NOT TO PRESS THE BIG RED BUTTON!"},
  {id:"c14",p:"classic",sc:"shock",c1:"#38bdf8",c2:"#22c55e",e1:"shock",e2:"shock",cap:"3 SECONDS LATER...",t:"OH NO."},
  {id:"c15",p:"classic",sc:"cry",c1:"#38bdf8",c2:"#22c55e",e1:"sad",e2:"awkward",t:"WHY DOES THIS ALWAYS HAPPEN TO ME?!"},
  {id:"c16",p:"classic",sc:"talk",c1:"#f97316",c2:"#22c55e",e1:"smug",e2:"normal",t:"RELAX, I'M A PROFESSIONAL."},
  {id:"c17",p:"classic",sc:"whisper",c1:"#a855f7",c2:"#38bdf8",e1:"evil",e2:"shock",t:"I REPLACED THE SUGAR WITH SALT."},
  {id:"c18",p:"classic",sc:"alone",c1:"#64748b",c2:"#38bdf8",e1:"sad",e2:"normal",cap:"MEANWHILE...",t:"I SHOULD PROBABLY LEAVE."},
  {id:"c19",p:"classic",sc:"talk",c1:"#22c55e",c2:"#38bdf8",e1:"normal",e2:"normal",t:"ARE YOU THINKING WHAT I'M THINKING?"},
  {id:"c20",p:"classic",sc:"slap",c1:"#ef4444",c2:"#38bdf8",e1:"angry",e2:"shock",t:"KEEP MY NAME OUT OF YOUR MOUTH!"},
  {id:"c21",p:"classic",sc:"thumbs",c1:"#22c55e",c2:"#38bdf8",e1:"wink",e2:"normal",t:"THAT'S WHAT SHE SAID!"},
  {id:"c22",p:"classic",sc:"talk",c1:"#38bdf8",c2:"#22c55e",e1:"normal",e2:"smug",t:"HOW BAD CAN IT POSSIBLY BE?"},
  {id:"c23",p:"classic",sc:"run",c1:"#f97316",c2:"#38bdf8",e1:"shock",e2:"angry",t:"EVERYBODY FOR THEMSELVES!!"},
  {id:"c24",p:"classic",sc:"phone",c1:"#ec4899",c2:"#38bdf8",e1:"smug",e2:"normal",t:"SMILE! YOU'RE GOING VIRAL."},
  {id:"c25",p:"classic",sc:"talk",c1:"#38bdf8",c2:"#eab308",e1:"awkward",e2:"normal",t:"QUICK, ACT NATURAL."},
  {id:"c26",p:"classic",sc:"gift",c1:"#38bdf8",c2:"#22c55e",e1:"smug",e2:"shock",t:"I GOT YOU A LITTLE SURPRISE."},
  {id:"c27",p:"classic",sc:"shrug",c1:"#22c55e",c2:"#38bdf8",e1:"happy",e2:"normal",t:"HONESTLY? WORTH IT."},
  {id:"c28",p:"classic",sc:"talk",c1:"#ef4444",c2:"#38bdf8",e1:"normal",e2:"awkward",cap:"10 MINUTES LATER...",t:"OKAY, SLIGHT CHANGE OF PLANS."},
  {id:"cr01",p:"classic",red:true,sc:"fire",c1:"#38bdf8",c2:"#22c55e",e1:"happy",e2:"shock",t:"THIS IS FINE. EVERYTHING IS FINE."},
  {id:"cr02",p:"classic",red:true,sc:"thumbs",c1:"#22c55e",c2:"#38bdf8",e1:"smug",e2:"normal",cap:"AND THAT'S HOW...",t:"I GOT BANNED FROM IKEA."},
  {id:"cr03",p:"classic",red:true,sc:"cop",c1:"#38bdf8",c2:"#f97316",e1:"angry",e2:"awkward",t:"SIR, THIS IS A WENDY'S."},
  {id:"cr04",p:"classic",red:true,sc:"shock",c1:"#38bdf8",c2:"#22c55e",e1:"shock",e2:"shock",t:"WAIT... YOU WEREN'T JOKING?!"},
  {id:"cr05",p:"classic",red:true,sc:"slap",c1:"#ef4444",c2:"#22c55e",e1:"angry",e2:"shock",t:"NO. JUST NO."},
  {id:"cr06",p:"classic",red:true,sc:"cry",c1:"#a855f7",c2:"#38bdf8",e1:"sad",e2:"awkward",t:"AND THEN MY PARENTS WALKED IN."},
  {id:"cr07",p:"classic",red:true,sc:"shrug",c1:"#eab308",c2:"#38bdf8",e1:"smug",e2:"normal",t:"IN MY DEFENSE, I WAS UNSUPERVISED."},
  {id:"cr08",p:"classic",red:true,sc:"run",c1:"#22c55e",c2:"#ef4444",e1:"shock",e2:"angry",cap:"NEXT DAY...",t:"DELETE MY BROWSER HISTORY!!"},
  {id:"cr09",p:"classic",red:true,sc:"talk",c1:"#38bdf8",c2:"#22c55e",e1:"awkward",e2:"awkward",t:"...SO SAME TIME NEXT TUESDAY?"},
  {id:"cr10",p:"classic",red:true,sc:"thumbs",c1:"#ef4444",c2:"#22c55e",e1:"evil",e2:"normal",t:"MY WORK HERE IS DONE."},

  {id:"d01",p:"dark",sc:"doctor",c1:"#38bdf8",c2:"#22c55e",e1:"awkward",e2:"shock",t:"GOOD NEWS: YOU GET TO NAME A NEW DISEASE."},
  {id:"d02",p:"dark",sc:"grave",c1:"#64748b",c2:"#38bdf8",e1:"sad",e2:"awkward",t:"HE DIED DOING WHAT HE LOVED: IGNORING WARNINGS."},
  {id:"d03",p:"dark",sc:"knife",c1:"#ef4444",c2:"#38bdf8",e1:"happy",e2:"shock",t:"DON'T WORRY, IT'S FOR THE CAKE... PROBABLY."},
  {id:"d04",p:"dark",sc:"doctor",c1:"#22c55e",c2:"#f97316",e1:"smug",e2:"shock",t:"WAIT, YOU WANTED THE ANESTHESIA FIRST?"},
  {id:"d05",p:"dark",sc:"dead",c1:"#38bdf8",c2:"#22c55e",e1:"awkward",e2:"dead",t:"HE'S JUST SLEEPING. VERY AGGRESSIVELY."},
  {id:"d06",p:"dark",sc:"whisper",c1:"#ef4444",c2:"#38bdf8",e1:"evil",e2:"shock",t:"I KNOW WHERE THE BODIES ARE BURIED."},
  {id:"d07",p:"dark",sc:"grave",c1:"#38bdf8",c2:"#64748b",e1:"smug",e2:"sad",t:"SO DOES THIS MEAN I GET HIS PLAYSTATION?"},
  {id:"d08",p:"dark",sc:"talk",c1:"#a855f7",c2:"#38bdf8",e1:"evil",e2:"awkward",t:"I'VE MADE A FEW... QUESTIONABLE LIFE CHOICES."},
  {id:"d09",p:"dark",sc:"gun",c1:"#64748b",c2:"#22c55e",e1:"angry",e2:"shock",t:"SAY ONE MORE PUN. I DARE YOU."},
  {id:"d10",p:"dark",sc:"doctor",c1:"#38bdf8",c2:"#ef4444",e1:"normal",e2:"sad",t:"THE TEST CAME BACK. YOU'RE 100% DOOMED."},
  {id:"d11",p:"dark",sc:"fire",c1:"#ef4444",c2:"#38bdf8",e1:"evil",e2:"shock",t:"LOOKS LIKE THERE WAS A SPIDER IN THE KITCHEN."},
  {id:"d12",p:"dark",sc:"alone",c1:"#64748b",c2:"#38bdf8",e1:"sad",e2:"normal",bg:"#1e293b",t:"HELLO DARKNESS, MY OLD FRIEND."},
  {id:"d13",p:"dark",sc:"talk",c1:"#38bdf8",c2:"#ef4444",e1:"awkward",e2:"evil",t:"I PROMISE I WON'T TELL THE POLICE."},
  {id:"d14",p:"dark",sc:"knife",c1:"#22c55e",c2:"#38bdf8",e1:"evil",e2:"normal",t:"TIME FOR PLAN B."},
  {id:"d15",p:"dark",sc:"dead",c1:"#f97316",c2:"#38bdf8",e1:"awkward",e2:"dead",t:"OKAY, IN RETROSPECT THAT WAS TOO MUCH CAFFEINE."},
  {id:"d16",p:"dark",sc:"cop",c1:"#38bdf8",c2:"#ef4444",e1:"normal",e2:"awkward",t:"ANYTHING YOU SAY WILL BE VERY FUNNY IN COURT."},
  {id:"d17",p:"dark",sc:"grave",c1:"#22c55e",c2:"#38bdf8",e1:"awkward",e2:"sad",cap:"ONE FUNERAL LATER...",t:"AT LEAST THERE'S FREE SANDWICHES."},
  {id:"d18",p:"dark",sc:"talk",c1:"#64748b",c2:"#22c55e",e1:"normal",e2:"shock",t:"THE VOICES SAID YOU'D SAY THAT."},
  {id:"d19",p:"dark",sc:"drink",c1:"#a855f7",c2:"#38bdf8",e1:"evil",e2:"happy",t:"DRINK UP! DEFINITELY NOT POISON."},
  {id:"d20",p:"dark",sc:"point",c1:"#ef4444",c2:"#22c55e",e1:"evil",e2:"shock",t:"YOU'RE NEXT."},
  {id:"d21",p:"dark",sc:"phone",c1:"#38bdf8",c2:"#22c55e",e1:"awkward",e2:"normal",t:"HEY GOOGLE, HOW TO HIDE A 6-FOOT OBJECT."},
  {id:"d22",p:"dark",sc:"shrug",c1:"#ef4444",c2:"#38bdf8",e1:"evil",e2:"normal",t:"NOBODY WILL EVER BELIEVE YOU."},
  {id:"dr01",p:"dark",red:true,sc:"dead",c1:"#22c55e",c2:"#38bdf8",e1:"smug",e2:"dead",t:"WELP. PROBLEM SOLVED!"},
  {id:"dr02",p:"dark",red:true,sc:"grave",c1:"#38bdf8",c2:"#64748b",e1:"happy",e2:"sad",t:"WORTH EVERY SECOND OF JAIL TIME."},
  {id:"dr03",p:"dark",red:true,sc:"knife",c1:"#ef4444",c2:"#38bdf8",e1:"evil",e2:"shock",cap:"PLOT TWIST:",t:"I WAS THE KILLER THE WHOLE TIME!"},
  {id:"dr04",p:"dark",red:true,sc:"doctor",c1:"#22c55e",c2:"#38bdf8",e1:"awkward",e2:"dead",t:"OOPS. WRONG PATIENT."},
  {id:"dr05",p:"dark",red:true,sc:"cop",c1:"#38bdf8",c2:"#ef4444",e1:"angry",e2:"happy",t:"YES OFFICER, THIS POST RIGHT HERE."},
  {id:"dr06",p:"dark",red:true,sc:"fire",c1:"#ef4444",c2:"#22c55e",e1:"smug",e2:"shock",t:"BURN THE WHOLE BUILDING DOWN."},
  {id:"dr07",p:"dark",red:true,sc:"alone",c1:"#64748b",c2:"#38bdf8",e1:"sad",e2:"normal",bg:"#1e293b",t:"AND NOBODY EVER SAW HIM AGAIN."},
  {id:"dr08",p:"dark",red:true,sc:"gun",c1:"#ef4444",c2:"#38bdf8",e1:"evil",e2:"shock",t:"SORRY, NO WITNESSES."},

  {id:"a01",p:"dating",sc:"bed",c1:"#38bdf8",c2:"#ec4899",e1:"awkward",e2:"awkward",t:"SO... DO YOU LIKE JAZZ?"},
  {id:"a02",p:"dating",sc:"kiss",c1:"#ec4899",c2:"#38bdf8",e1:"blush",e2:"shock",t:"WAIT, I THOUGHT WE WERE JUST FRIENDS!"},
  {id:"a03",p:"dating",sc:"phone",c1:"#ec4899",c2:"#38bdf8",e1:"angry",e2:"awkward",t:"SEEN AT 11:42 PM. NO REPLY."},
  {id:"a04",p:"dating",sc:"gift",c1:"#38bdf8",c2:"#ec4899",e1:"blush",e2:"shock",t:"WILL YOU MARRY ME? (WE MET 20 MINUTES AGO)"},
  {id:"a05",p:"dating",sc:"bed",c1:"#22c55e",c2:"#ec4899",e1:"smug",e2:"angry",t:"WELL THAT WAS THE BEST 14 SECONDS OF MY LIFE."},
  {id:"a06",p:"dating",sc:"talk",c1:"#ec4899",c2:"#38bdf8",e1:"happy",e2:"shock",t:"MY EX IS ACTUALLY OUR WAITER TONIGHT!"},
  {id:"a07",p:"dating",sc:"whisper",c1:"#38bdf8",c2:"#ec4899",e1:"blush",e2:"shock",t:"I STILL LIVE WITH MY MOM... IN THE ATTIC."},
  {id:"a08",p:"dating",sc:"drink",c1:"#ec4899",c2:"#38bdf8",e1:"happy",e2:"blush",t:"YOU LOOK JUST LIKE YOUR PROFILE PIC... FROM 2014."},
  {id:"a09",p:"dating",sc:"talk",c1:"#38bdf8",c2:"#ec4899",e1:"awkward",e2:"angry",t:"YOU'RE NOT LIKE OTHER GIRLS. YOU'RE MUCH LOUDER."},
  {id:"a10",p:"dating",sc:"bed",c1:"#a855f7",c2:"#38bdf8",e1:"shock",e2:"awkward",t:"WHOSE NAME DID YOU JUST SHOUT?!"},
  {id:"a11",p:"dating",sc:"phone",c1:"#38bdf8",c2:"#ec4899",e1:"blush",e2:"normal",t:"ACCIDENTALLY LIKED THEIR PHOTO FROM 2017."},
  {id:"a12",p:"dating",sc:"talk",c1:"#ec4899",c2:"#22c55e",e1:"normal",e2:"awkward",t:"SO WHAT ARE WE?"},
  {id:"a13",p:"dating",sc:"cry",c1:"#38bdf8",c2:"#ec4899",e1:"sad",e2:"awkward",t:"I'M TOTALLY OVER MY EX!!"},
  {id:"a14",p:"dating",sc:"kiss",c1:"#22c55e",c2:"#ec4899",e1:"wink",e2:"blush",t:"IS IT HOT IN HERE OR IS IT JUST MY POOR DECISIONS?"},
  {id:"a15",p:"dating",sc:"talk",c1:"#38bdf8",c2:"#ec4899",e1:"smug",e2:"shock",t:"GOOD NEWS, MY MOM ALREADY PICKED OUR KIDS' NAMES."},
  {id:"a16",p:"dating",sc:"point",c1:"#ec4899",c2:"#38bdf8",e1:"angry",e2:"awkward",t:"WHY IS YOUR PHONE FACE DOWN?!"},
  {id:"a17",p:"dating",sc:"gift",c1:"#f97316",c2:"#ec4899",e1:"happy",e2:"awkward",t:"I GOT YOU A COUPON FOR 50% OFF DINNER."},
  {id:"a18",p:"dating",sc:"alone",c1:"#38bdf8",c2:"#ec4899",e1:"sad",e2:"normal",t:"SHE SAID SHE WAS GOING TO THE BATHROOM... AN HOUR AGO."},
  {id:"a19",p:"dating",sc:"talk",c1:"#ec4899",c2:"#38bdf8",e1:"smug",e2:"shock",t:"I CHECKED YOUR HOROSCOPE. WE'RE DONE."},
  {id:"a20",p:"dating",sc:"bed",c1:"#38bdf8",c2:"#22c55e",e1:"shock",e2:"happy",cap:"THE NEXT MORNING...",t:"WAIT... YOU'RE NOT SARAH."},
  {id:"ar01",p:"dating",red:true,sc:"bed",c1:"#38bdf8",c2:"#ec4899",e1:"awkward",e2:"angry",t:"PLEASE LEAVE A 5-STAR REVIEW!"},
  {id:"ar02",p:"dating",red:true,sc:"run",c1:"#ec4899",c2:"#38bdf8",e1:"shock",e2:"sad",t:"I'M CLIMBING OUT THE BATHROOM WINDOW!"},
  {id:"ar03",p:"dating",red:true,sc:"kiss",c1:"#38bdf8",c2:"#22c55e",e1:"blush",e2:"blush",cap:"PLOT TWIST:",t:"AND THEN THEY FELL IN LOVE."},
  {id:"ar04",p:"dating",red:true,sc:"phone",c1:"#ec4899",c2:"#38bdf8",e1:"smug",e2:"sad",t:"NEW PHONE, WHO DIS?"},
  {id:"ar05",p:"dating",red:true,sc:"talk",c1:"#38bdf8",c2:"#ec4899",e1:"awkward",e2:"shock",t:"THAT'S MY COUSIN, BRO."},
  {id:"ar06",p:"dating",red:true,sc:"slap",c1:"#ec4899",c2:"#38bdf8",e1:"angry",e2:"shock",t:"WE'RE SPLITTING THE BILL!"},

  {id:"x01",p:"absurd",sc:"money",c1:"#22c55e",c2:"#38bdf8",e1:"happy",e2:"shock",t:"I SOLD MY KIDNEY FOR POKÉMON CARDS!"},
  {id:"x02",p:"absurd",sc:"boom",c1:"#ef4444",c2:"#f97316",e1:"shock",e2:"shock",t:"KABOOM!!"},
  {id:"x03",p:"absurd",sc:"cop",c1:"#38bdf8",c2:"#22c55e",e1:"yell",e2:"awkward",t:"PUT THE CHEESE DOWN AND STEP BACK!"},
  {id:"x04",p:"absurd",sc:"talk",c1:"#a855f7",c2:"#38bdf8",e1:"smug",e2:"shock",t:"I AM ACTUALLY THREE RACCOONS IN A TRENCHCOAT."},
  {id:"x05",p:"absurd",sc:"money",c1:"#eab308",c2:"#22c55e",e1:"smug",e2:"happy",t:"STEP 1: CHAOS. STEP 2: ??? STEP 3: PROFIT!"},
  {id:"x06",p:"absurd",sc:"run",c1:"#38bdf8",c2:"#22c55e",e1:"shock",e2:"shock",t:"THE BEES!! NOT THE BEES!!"},
  {id:"x07",p:"absurd",sc:"drink",c1:"#f97316",c2:"#38bdf8",e1:"yell",e2:"shock",t:"CHUG! CHUG! CHUG!"},
  {id:"x08",p:"absurd",sc:"talk",c1:"#22c55e",c2:"#38bdf8",e1:"normal",e2:"shock",t:"I'VE COME FROM THE FUTURE TO STOP YOU."},
  {id:"x09",p:"absurd",sc:"gun",c1:"#a855f7",c2:"#38bdf8",e1:"happy",e2:"shock",t:"HAND OVER THE WI-FI PASSWORD."},
  {id:"x10",p:"absurd",sc:"shock",c1:"#eab308",c2:"#38bdf8",e1:"shock",e2:"shock",t:"WAIT... DID I LEAVE THE OVEN ON?!"},
  {id:"x11",p:"absurd",sc:"thumbs",c1:"#38bdf8",c2:"#22c55e",e1:"happy",e2:"normal",t:"10/10 WOULD DO AGAIN!"},
  {id:"x12",p:"absurd",sc:"whisper",c1:"#22c55e",c2:"#f97316",e1:"smug",e2:"shock",t:"BIRDS AREN'T REAL. WAKE UP."},
  {id:"x13",p:"absurd",sc:"gift",c1:"#a855f7",c2:"#38bdf8",e1:"happy",e2:"shock",t:"BEHOLD! MY EMOTIONAL SUPPORT BRICK."},
  {id:"x14",p:"absurd",sc:"point",c1:"#38bdf8",c2:"#22c55e",e1:"yell",e2:"shock",t:"HE'S THE IMPOSTOR! VOTE HIM OUT!"},
  {id:"x15",p:"absurd",sc:"cry",c1:"#f97316",c2:"#38bdf8",e1:"sad",e2:"normal",t:"MY PIZZA FELL CHEESE-SIDE DOWN!"},
  {id:"x16",p:"absurd",sc:"talk",c1:"#38bdf8",c2:"#ef4444",e1:"smug",e2:"angry",t:"I ATE YOUR LEFTOVERS FROM THE FRIDGE."},
  {id:"x17",p:"absurd",sc:"fire",c1:"#f97316",c2:"#38bdf8",e1:"awkward",e2:"shock",t:"SO APPARENTLY FOIL DOESN'T GO IN THE MICROWAVE."},
  {id:"x18",p:"absurd",sc:"alone",c1:"#22c55e",c2:"#38bdf8",e1:"awkward",e2:"normal",cap:"4 HOURS LATER...",t:"I REGRET NOTHING."},
  {id:"x19",p:"absurd",sc:"slap",c1:"#38bdf8",c2:"#f97316",e1:"angry",e2:"shock",t:"STOP SPOILING THE MOVIE!"},
  {id:"x20",p:"absurd",sc:"money",c1:"#22c55e",c2:"#ef4444",e1:"evil",e2:"happy",t:"SHUT UP AND TAKE MY MONEY!"},
  {id:"xr01",p:"absurd",red:true,sc:"boom",c1:"#ef4444",c2:"#f97316",e1:"shock",e2:"shock",cap:"SUDDENLY...",t:"EVERYTHING EXPLODED!"},
  {id:"xr02",p:"absurd",red:true,sc:"money",c1:"#22c55e",c2:"#38bdf8",e1:"happy",e2:"happy",t:"AND THEN EVERYBODY CLAPPED!"},
  {id:"xr03",p:"absurd",red:true,sc:"cop",c1:"#38bdf8",c2:"#22c55e",e1:"yell",e2:"shock",t:"FBI! OPEN UP!!"},
  {id:"xr04",p:"absurd",red:true,sc:"shrug",c1:"#a855f7",c2:"#38bdf8",e1:"wink",e2:"normal",t:"ANYWAY, SUBSCRIBE TO MY PODCAST."},
  {id:"xr05",p:"absurd",red:true,sc:"talk",c1:"#f97316",c2:"#38bdf8",e1:"smug",e2:"shock",cap:"THE END.",t:"BASED ON A TRUE STORY."},
  {id:"xr06",p:"absurd",red:true,sc:"drink",c1:"#22c55e",c2:"#eab308",e1:"happy",e2:"happy",t:"CHEERS TO TERRIBLE DECISIONS!"}
];

const JH_CARD_MAP={};
JH_CARDS.forEach(c=>{JH_CARD_MAP[c.id]=c});

function jhLoadCustomCards(){
  try{
    const arr=JSON.parse(localStorage.getItem(JH_CUSTOM_KEY)||"[]");
    return Array.isArray(arr)?arr.filter(x=>x&&x.id&&x.sc):[];
  }catch(_){return []}
}
function jhSaveCustomCards(arr){
  try{localStorage.setItem(JH_CUSTOM_KEY,JSON.stringify(arr.slice(0,40)))}catch(_){}
}
function jhGetCard(id,extraCustom){
  if(!id)return null;
  if(typeof id==="object"&&id.sc)return id;
  if(JH_CARD_MAP[id])return JH_CARD_MAP[id];
  const extras=Array.isArray(extraCustom)?extraCustom:[];
  const f1=extras.find(x=>x&&x.id===id);
  if(f1)return f1;
  const loc=jhLoadCustomCards().find(x=>x.id===id);
  if(loc)return loc;
  return JH_CARDS[0];
}

// --- PROCEDURAL CYANIDE & HAPPINESS COMIC PANEL SVG RENDERER ---
function jhWrapLines(text,maxChars=19,maxLines=4){
  const words=String(text||"").trim().split(/\s+/).filter(Boolean);
  if(!words.length)return [];
  const lines=[];let cur="";
  for(const w of words){
    if(!cur)cur=w;
    else if((cur+" "+w).length<=maxChars)cur+=" "+w;
    else{lines.push(cur);cur=w;if(lines.length>=maxLines-1)break}
  }
  if(cur&&lines.length<maxLines)lines.push(cur);
  return lines.slice(0,maxLines);
}
function jhFaceSvg(cx,cy,r,expr){
  let eyes='<circle cx="'+(cx-r*.28)+'" cy="'+(cy-r*.08)+'" r="2.6" fill="#111827"/><circle cx="'+(cx+r*.28)+'" cy="'+(cy-r*.08)+'" r="2.6" fill="#111827"/>';
  let mouth='<path d="M'+(cx-r*.25)+' '+(cy+r*.3)+' Q'+cx+' '+(cy+r*.42)+' '+(cx+r*.25)+' '+(cy+r*.3)+'" fill="none" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/>';
  let extra="";
  if(expr==="happy"){
    mouth='<path d="M'+(cx-r*.36)+' '+(cy+r*.2)+' Q'+cx+' '+(cy+r*.62)+' '+(cx+r*.36)+' '+(cy+r*.2)+' Z" fill="#111827"/>';
  }else if(expr==="smug"){
    extra='<line x1="'+(cx-r*.48)+'" y1="'+(cy-r*.28)+'" x2="'+(cx-r*.08)+'" y2="'+(cy-r*.2)+'" stroke="#111827" stroke-width="2.2"/><line x1="'+(cx+r*.08)+'" y1="'+(cy-r*.2)+'" x2="'+(cx+r*.48)+'" y2="'+(cy-r*.34)+'" stroke="#111827" stroke-width="2.2"/>';
    mouth='<path d="M'+(cx-r*.22)+' '+(cy+r*.34)+' Q'+(cx+r*.12)+' '+(cy+r*.4)+' '+(cx+r*.36)+' '+(cy+r*.16)+'" fill="none" stroke="#111827" stroke-width="2.6" stroke-linecap="round"/>';
  }else if(expr==="shock"){
    eyes='<circle cx="'+(cx-r*.28)+'" cy="'+(cy-r*.1)+'" r="4.4" fill="#fff" stroke="#111827" stroke-width="2"/><circle cx="'+(cx-r*.28)+'" cy="'+(cy-r*.1)+'" r="1.7" fill="#111827"/><circle cx="'+(cx+r*.28)+'" cy="'+(cy-r*.1)+'" r="4.4" fill="#fff" stroke="#111827" stroke-width="2"/><circle cx="'+(cx+r*.28)+'" cy="'+(cy-r*.1)+'" r="1.7" fill="#111827"/>';
    mouth='<ellipse cx="'+cx+'" cy="'+(cy+r*.34)+'" rx="'+(r*.2)+'" ry="'+(r*.26)+'" fill="#111827"/>';
    extra='<path d="M'+(cx+r*.72)+' '+(cy-r*.45)+' Q'+(cx+r*.88)+' '+(cy-r*.2)+' '+(cx+r*.72)+' '+(cy-r*.1)+' Q'+(cx+r*.56)+' '+(cy-r*.2)+' '+(cx+r*.72)+' '+(cy-r*.45)+' Z" fill="#38bdf8" stroke="#111827" stroke-width="1.3"/>';
  }else if(expr==="angry"||expr==="yell"){
    extra='<line x1="'+(cx-r*.48)+'" y1="'+(cy-r*.34)+'" x2="'+(cx-r*.06)+'" y2="'+(cy-r*.16)+'" stroke="#111827" stroke-width="2.6"/><line x1="'+(cx+r*.48)+'" y1="'+(cy-r*.34)+'" x2="'+(cx+r*.06)+'" y2="'+(cy-r*.16)+'" stroke="#111827" stroke-width="2.6"/>';
    mouth=expr==="yell"
      ?('<rect x="'+(cx-r*.34)+'" y="'+(cy+r*.16)+'" width="'+(r*.68)+'" height="'+(r*.38)+'" rx="4" fill="#111827"/>')
      :('<path d="M'+(cx-r*.3)+' '+(cy+r*.4)+' Q'+cx+' '+(cy+r*.2)+' '+(cx+r*.3)+' '+(cy+r*.4)+'" fill="none" stroke="#111827" stroke-width="2.6" stroke-linecap="round"/>');
  }else if(expr==="sad"){
    mouth='<path d="M'+(cx-r*.3)+' '+(cy+r*.42)+' Q'+cx+' '+(cy+r*.16)+' '+(cx+r*.3)+' '+(cy+r*.42)+'" fill="none" stroke="#111827" stroke-width="2.5" stroke-linecap="round"/>';
  }else if(expr==="dead"){
    eyes='<path d="M'+(cx-r*.4)+' '+(cy-r*.2)+' L'+(cx-r*.14)+' '+(cy+r*.06)+' M'+(cx-r*.14)+' '+(cy-r*.2)+' L'+(cx-r*.4)+' '+(cy+r*.06)+' M'+(cx+r*.14)+' '+(cy-r*.2)+' L'+(cx+r*.4)+' '+(cy+r*.06)+' M'+(cx+r*.4)+' '+(cy-r*.2)+' L'+(cx+r*.14)+' '+(cy+r*.06)+'" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/>';
    mouth='<line x1="'+(cx-r*.24)+'" y1="'+(cy+r*.32)+'" x2="'+(cx+r*.24)+'" y2="'+(cy+r*.32)+'" stroke="#111827" stroke-width="2.4"/><path d="M'+(cx+r*.02)+' '+(cy+r*.32)+' Q'+(cx+r*.14)+' '+(cy+r*.62)+' '+(cx+r*.24)+' '+(cy+r*.32)+'" fill="#f43f5e" stroke="#111827" stroke-width="1.6"/>';
  }else if(expr==="evil"){
    extra='<line x1="'+(cx-r*.46)+'" y1="'+(cy-r*.32)+'" x2="'+(cx-r*.08)+'" y2="'+(cy-r*.14)+'" stroke="#111827" stroke-width="2.6"/><line x1="'+(cx+r*.46)+'" y1="'+(cy-r*.32)+'" x2="'+(cx+r*.08)+'" y2="'+(cy-r*.14)+'" stroke="#111827" stroke-width="2.6"/>';
    mouth='<path d="M'+(cx-r*.38)+' '+(cy+r*.22)+' Q'+cx+' '+(cy+r*.58)+' '+(cx+r*.38)+' '+(cy+r*.22)+'" fill="#fff" stroke="#111827" stroke-width="2.4"/>';
  }else if(expr==="blush"){
    extra='<ellipse cx="'+(cx-r*.48)+'" cy="'+(cy+r*.16)+'" rx="5" ry="3" fill="#fb7185" opacity=".75"/><ellipse cx="'+(cx+r*.48)+'" cy="'+(cy+r*.16)+'" rx="5" ry="3" fill="#fb7185" opacity=".75"/>';
  }else if(expr==="wink"){
    eyes='<circle cx="'+(cx-r*.28)+'" cy="'+(cy-r*.08)+'" r="2.7" fill="#111827"/><path d="M'+(cx+r*.12)+' '+(cy-r*.08)+' Q'+(cx+r*.28)+' '+(cy-r*.2)+' '+(cx+r*.42)+' '+(cy-r*.08)+'" fill="none" stroke="#111827" stroke-width="2.5" stroke-linecap="round"/>';
  }else if(expr==="awkward"){
    mouth='<line x1="'+(cx-r*.28)+'" y1="'+(cy+r*.32)+'" x2="'+(cx+r*.28)+'" y2="'+(cy+r*.32)+'" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/>';
    extra='<path d="M'+(cx+r*.68)+' '+(cy-r*.4)+' Q'+(cx+r*.8)+' '+(cy-r*.2)+' '+(cx+r*.68)+' '+(cy-r*.12)+' Q'+(cx+r*.56)+' '+(cy-r*.2)+' '+(cx+r*.68)+' '+(cy-r*.4)+' Z" fill="#38bdf8" stroke="#111827" stroke-width="1.2"/>';
  }
  return eyes+mouth+extra;
}
function jhDudeSvg(x,y,shirt,expr,opts={}){
  const s=opts.scale||1,armL=opts.armL||"down",armR=opts.armR||"down",lean=opts.lean||0;
  const r=21*s,bw=34*s,bh=50*s;
  const lx=x-bw/2,rx=x+bw/2,sy=y+r+8*s;
  const aPath=(side,mode)=>{
    const sx=side==="L"?lx:rx,dir=side==="L"?-1:1;
    if(mode==="up")return '<line x1="'+sx+'" y1="'+sy+'" x2="'+(sx+dir*20*s)+'" y2="'+(sy-22*s)+'" stroke="#111827" stroke-width="3.2" stroke-linecap="round"/>';
    if(mode==="point")return '<line x1="'+sx+'" y1="'+sy+'" x2="'+(sx+dir*34*s)+'" y2="'+(sy-4*s)+'" stroke="#111827" stroke-width="3.2" stroke-linecap="round"/>';
    if(mode==="out")return '<line x1="'+sx+'" y1="'+sy+'" x2="'+(sx+dir*24*s)+'" y2="'+(sy+8*s)+'" stroke="#111827" stroke-width="3.2" stroke-linecap="round"/>';
    if(mode==="shrug")return '<path d="M'+sx+' '+sy+' L'+(sx+dir*16*s)+' '+(sy+8*s)+' L'+(sx+dir*22*s)+' '+(sy-12*s)+'" fill="none" stroke="#111827" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>';
    return '<line x1="'+sx+'" y1="'+sy+'" x2="'+(sx+dir*11*s)+'" y2="'+(sy+28*s)+'" stroke="#111827" stroke-width="3.2" stroke-linecap="round"/>';
  };
  return '<g transform="'+(lean?'rotate('+lean+' '+x+' '+(y+50*s)+')':'')+'">'
    +'<line x1="'+(x-7*s)+'" y1="'+(y+r+bh)+'" x2="'+(x-9*s)+'" y2="'+(y+r+bh+22*s)+'" stroke="#111827" stroke-width="3.4" stroke-linecap="round"/>'
    +'<line x1="'+(x+7*s)+'" y1="'+(y+r+bh)+'" x2="'+(x+9*s)+'" y2="'+(y+r+bh+22*s)+'" stroke="#111827" stroke-width="3.4" stroke-linecap="round"/>'
    +aPath("L",armL)+aPath("R",armR)
    +'<rect x="'+lx+'" y="'+(y+r-2*s)+'" width="'+bw+'" height="'+bh+'" rx="'+(10*s)+'" fill="'+(shirt||"#38bdf8")+'" stroke="#111827" stroke-width="3.2"/>'
    +'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fde4c3" stroke="#111827" stroke-width="3.2"/>'
    +jhFaceSvg(x,y,r,expr||"normal")
    +'</g>';
}

function jhCardSvg(card){
  if(!card)return "";
  const isRed=Boolean(card.red);
  const bg=card.bg||"#ffffff";
  const isDarkBg=(bg==="#1e293b");
  const c1=card.c1||"#38bdf8",c2=card.c2||"#22c55e";
  const e1=card.e1||"normal",e2=card.e2||"normal";
  const sc=card.sc||"talk";
  let art="";

  if(sc==="talk"){
    art=jhDudeSvg(58,128,c1,e1,{armR:"out"})+jhDudeSvg(126,128,c2,e2);
  }else if(sc==="point"){
    art=jhDudeSvg(52,128,c1,e1,{armR:"point"})+jhDudeSvg(130,128,c2,e2,{armL:"up"});
  }else if(sc==="whisper"){
    art=jhDudeSvg(68,128,c1,e1,{lean:14,armR:"out"})+jhDudeSvg(118,128,c2,e2);
  }else if(sc==="shock"){
    art='<circle cx="90" cy="148" r="56" fill="#fde4c3" stroke="#111827" stroke-width="4"/>'
      +jhFaceSvg(90,148,56,"shock")
      +'<path d="M18 115 L32 126 M162 115 L148 126 M22 162 L34 156 M158 162 L146 156" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>';
  }else if(sc==="thumbs"){
    art=jhDudeSvg(84,126,c1,e1,{armR:"up",scale:1.06})
      +'<circle cx="122" cy="120" r="11" fill="#fde4c3" stroke="#111827" stroke-width="2.6"/>'
      +'<path d="M122 114 L122 100" stroke="#fde4c3" stroke-width="7" stroke-linecap="round"/><path d="M122 114 L122 100" stroke="#111827" stroke-width="2.6" stroke-linecap="round"/>'
      +'<text x="135" y="106" font-size="18">✨</text>';
  }else if(sc==="cry"){
    art=jhDudeSvg(90,126,c1,"sad",{armL:"up",armR:"up",scale:1.05})
      +'<path d="M81 128 Q64 156 54 206 L70 206 Q78 162 86 128 Z" fill="#38bdf8" opacity=".88" stroke="#0284c7" stroke-width="1.5"/>'
      +'<path d="M99 128 Q116 156 126 206 L110 206 Q102 162 94 128 Z" fill="#38bdf8" opacity=".88" stroke="#0284c7" stroke-width="1.5"/>';
  }else if(sc==="slap"){
    art=jhDudeSvg(52,128,c1,"angry",{armR:"point"})
      +jhDudeSvg(128,128,c2,"shock",{lean:18,armL:"up",armR:"up"})
      +'<polygon points="94,104 102,118 118,114 108,128 120,140 103,138 96,154 88,139 72,142 82,128 70,116 86,118" fill="#fde047" stroke="#dc2626" stroke-width="2.6"/>'
      +'<text x="95" y="132" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="11" fill="#b91c1c">SLAP!</text>';
  }else if(sc==="knife"){
    art=jhDudeSvg(62,128,c1,e1,{armR:"point"})
      +'<path d="M100 144 L132 132 L134 142 L102 150 Z" fill="#cbd5e1" stroke="#111827" stroke-width="2.5"/>'
      +'<rect x="92" y="143" width="12" height="7" rx="2" fill="#7c2d12" stroke="#111827" stroke-width="2"/>'
      +jhDudeSvg(138,128,c2,"shock",{armL:"up",scale:.92});
  }else if(sc==="gun"){
    art=jhDudeSvg(52,128,c1,e1,{armR:"point"})
      +'<path d="M94 140 H116 V147 H102 V155 H94 Z" fill="#334155" stroke="#111827" stroke-width="2.4"/>'
      +jhDudeSvg(134,128,c2,"shock",{armL:"up",armR:"up"});
  }else if(sc==="fire"){
    art='<path d="M12 214 Q28 136 48 168 Q68 106 92 156 Q114 98 136 158 Q154 128 168 214 Z" fill="#f97316"/>'
      +'<path d="M24 214 Q42 156 64 176 Q90 128 114 174 Q138 148 156 214 Z" fill="#facc15"/>'
      +jhDudeSvg(90,132,c1,e1,{armL:"down",armR:"out"});
  }else if(sc==="bed"){
    art='<rect x="14" y="158" width="152" height="54" rx="8" fill="#cbd5e1" stroke="#111827" stroke-width="3"/>'
      +'<rect x="26" y="138" width="48" height="24" rx="7" fill="#fff" stroke="#111827" stroke-width="2.5"/>'
      +'<rect x="106" y="138" width="48" height="24" rx="7" fill="#fff" stroke="#111827" stroke-width="2.5"/>'
      +'<circle cx="52" cy="134" r="20" fill="#fde4c3" stroke="#111827" stroke-width="3"/>'+jhFaceSvg(52,134,20,e1)
      +'<circle cx="128" cy="134" r="20" fill="#fde4c3" stroke="#111827" stroke-width="3"/>'+jhFaceSvg(128,134,20,e2)
      +'<rect x="14" y="154" width="152" height="58" rx="6" fill="'+c1+'" opacity=".88" stroke="#111827" stroke-width="3"/>';
  }else if(sc==="doctor"){
    art=jhDudeSvg(56,128,"#f8fafc",e1,{armR:"out"})
      +'<rect x="76" y="144" width="18" height="22" rx="2" fill="#fef08a" stroke="#111827" stroke-width="2"/>'
      +'<path d="M48 152 Q56 168 64 152" fill="none" stroke="#334155" stroke-width="2.5"/>'
      +jhDudeSvg(128,128,c2,e2);
  }else if(sc==="grave"){
    art='<path d="M108 206 V136 A26 26 0 0 1 160 136 V206 Z" fill="#94a3b8" stroke="#111827" stroke-width="3.2"/>'
      +'<text x="134" y="158" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="16" fill="#1e293b">R.I.P.</text>'
      +jhDudeSvg(58,128,c1,e1);
  }else if(sc==="gift"){
    art=jhDudeSvg(54,128,c1,e1,{armR:"out"})
      +'<rect x="76" y="146" width="28" height="26" rx="4" fill="#ef4444" stroke="#111827" stroke-width="2.6"/>'
      +'<line x1="90" y1="146" x2="90" y2="172" stroke="#fde047" stroke-width="4"/><line x1="76" y1="159" x2="104" y2="159" stroke="#fde047" stroke-width="4"/>'
      +jhDudeSvg(130,128,c2,e2);
  }else if(sc==="phone"){
    art=jhDudeSvg(84,126,c1,e1,{armR:"out",scale:1.08})
      +'<rect x="114" y="132" width="16" height="26" rx="3" fill="#0f172a" stroke="#111827" stroke-width="2.4"/>'
      +'<rect x="116" y="135" width="12" height="19" rx="1.5" fill="#38bdf8"/>'
      +'<polygon points="114,135 90,110 90,152 114,154" fill="#38bdf8" opacity=".18"/>';
  }else if(sc==="drink"){
    art=jhDudeSvg(58,128,c1,e1,{armR:"up"})+jhDudeSvg(126,128,c2,e2,{armL:"up"})
      +'<rect x="78" y="120" width="12" height="18" rx="2" fill="#f59e0b" stroke="#111827" stroke-width="2"/>'
      +'<rect x="94" y="120" width="12" height="18" rx="2" fill="#f59e0b" stroke="#111827" stroke-width="2"/>';
  }else if(sc==="money"){
    art='<text x="24" y="114" font-size="20">💵</text><text x="136" y="118" font-size="20">💵</text><text x="34" y="170" font-size="18">💵</text><text x="132" y="166" font-size="18">💵</text>'
      +jhDudeSvg(90,128,c1,e1,{armL:"up",armR:"up",scale:1.05});
  }else if(sc==="run"){
    art='<line x1="16" y1="126" x2="48" y2="126" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/><line x1="22" y1="146" x2="54" y2="146" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>'
      +jhDudeSvg(104,126,c1,"shock",{lean:20,armL:"up",armR:"point"});
  }else if(sc==="dead"){
    art=jhDudeSvg(52,126,c1,e1,{armR:"out"})
      +'<g transform="translate(128 188) rotate(90)">'
      +'<rect x="-15" y="-12" width="30" height="44" rx="9" fill="'+c2+'" stroke="#111827" stroke-width="3"/>'
      +'<circle cx="0" cy="-30" r="19" fill="#fde4c3" stroke="#111827" stroke-width="3"/>'+jhFaceSvg(0,-30,19,"dead")
      +'</g>';
  }else if(sc==="cop"){
    art=jhDudeSvg(58,128,"#1d4ed8",e1,{armR:"point"})
      +'<path d="M36 112 Q58 96 80 112 Z" fill="#1e3a8a" stroke="#111827" stroke-width="2.5"/>'
      +'<circle cx="58" cy="107" r="3.5" fill="#fde047"/>'
      +jhDudeSvg(128,128,c2,e2,{armL:"up",armR:"up"});
  }else if(sc==="kiss"){
    art=jhDudeSvg(68,128,c1,e1,{lean:12})+jhDudeSvg(114,128,c2,e2,{lean:-10})
      +'<text x="91" y="102" text-anchor="middle" font-size="22">❤️</text>';
  }else if(sc==="shrug"){
    art=jhDudeSvg(90,128,c1,e1,{armL:"shrug",armR:"shrug",scale:1.08});
  }else if(sc==="boom"){
    art='<polygon points="90,82 108,116 146,104 126,138 158,158 122,166 132,202 96,180 68,204 72,168 32,162 62,138 42,106 78,118" fill="#f97316" stroke="#111827" stroke-width="3.5"/>'
      +'<polygon points="90,104 102,126 128,120 114,142 132,158 106,160 96,182 84,160 58,158 76,142 62,120 86,126" fill="#fde047"/>';
  }else{
    art='<rect x="26" y="178" width="128" height="12" rx="4" fill="#92400e" stroke="#111827" stroke-width="2.6"/>'
      +jhDudeSvg(90,128,c1,e1,{scale:1.02});
  }

  let topHtml="";
  let bubY=16;
  if(card.cap){
    topHtml+='<rect x="12" y="11" width="156" height="22" rx="4" fill="#fde047" stroke="#111827" stroke-width="2.2"/>'
      +'<text x="90" y="26" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="10" fill="#111827">'+bgEsc(String(card.cap).slice(0,26))+'</text>';
    bubY=38;
  }
  const lines=jhWrapLines(card.t,19,4);
  if(lines.length){
    const bh=Math.max(30,14+lines.length*14);
    topHtml+='<rect x="12" y="'+bubY+'" width="156" height="'+bh+'" rx="12" fill="#ffffff" stroke="#111827" stroke-width="2.5"/>'
      +'<polygon points="74,'+(bubY+bh-1)+' 88,'+(bubY+bh-1)+' 78,'+(bubY+bh+11)+'" fill="#ffffff" stroke="#111827" stroke-width="2.2" stroke-linejoin="round"/>'
      +'<line x1="75" y1="'+(bubY+bh-1)+'" x2="87" y2="'+(bubY+bh-1)+'" stroke="#ffffff" stroke-width="3.2"/>'
      +lines.map((ln,i)=>'<text x="90" y="'+(bubY+16+i*14)+'" text-anchor="middle" font-family="Arial Black,Impact,sans-serif" font-size="10.2" font-weight="900" fill="#111827">'+bgEsc(ln)+'</text>').join("");
  }

  const borderCol=isRed?"#dc2626":"#111827";
  const footerBg=isRed?"#dc2626":"#111827";
  const footerTxt=isRed?"🚨 RED BONUS · PANEL 3":"JOKING HAZARD";

  return '<svg viewBox="0 0 180 232" xmlns="http://www.w3.org/2000/svg">'
    +'<rect x="0" y="0" width="180" height="232" fill="'+(isRed?'#dc2626':'#ffffff')+'"/>'
    +'<rect x="7" y="7" width="166" height="202" rx="6" fill="'+bg+'" stroke="'+borderCol+'" stroke-width="3.2"/>'
    +'<clipPath id="jhc_'+bgEsc(card.id)+'"><rect x="8.5" y="8.5" width="163" height="199" rx="5"/></clipPath>'
    +'<g clip-path="url(#jhc_'+bgEsc(card.id)+')">'
      +'<line x1="8" y1="200" x2="172" y2="200" stroke="'+(isDarkBg?'#334155':'#cbd5e1')+'" stroke-width="2"/>'
      +art
      +topHtml
    +'</g>'
    +'<rect x="7" y="211" width="166" height="15" rx="4" fill="'+footerBg+'"/>'
    +'<text x="90" y="222" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="8.6" letter-spacing=".8" fill="'+(isRed?'#ffffff':'#4ade80')+'">'+footerTxt+'</text>'
    +'</svg>';
}

// --- CORE DECK & HELPER UTILITIES ---
function jhR(p){return ref(db,"rooms/"+jhRoom+"/"+p)}
function jhStopOnline(){jhUn.forEach(u=>{try{u()}catch(_){}});jhUn=[]}
function jhStopAll(){
  jhStopOnline();try{tvPartyClearClasses()}catch(_){}
  document.body.classList.remove("jh-studio-on","uno-wide");
  if(H.fsActive)fsExit(true);
  jhScreen="";jhErr="";jhBusy=false;jhSyncErr=false;
  jhRoom="";jhHost=false;jhMeta={};jhOnPlayers={};jhOnState={};jhOnMyHand=[];
  jhSelCards=[];jhJudgeIdx=0;jhVotePick="";jhRulesOpen=false;jhGalleryOpen=false;jhMakerOpen=false;jhZoomCard=null;
  jhHostBusy=false;jhProcessedActs.clear();jhLastSeq=0;jhLocal=null;
}
function jhOpenGame(){
  H.clearCgState();
  if(typeof cahStopAll==="function")cahStopAll();
  if(typeof indStopAll==="function")indStopAll();
  if(typeof ekStopAll==="function")ekStopAll();
  CHIF.loader.stop("pokemontcg");
  jhStopAll();
  jhScreen="start";
  jhRender();
}
function jhReturnCardsHub(){
  jhStopAll();CHIF.nav.goHome();
}
function jhShuffle(arr){return CHIF.utils.shuffle(arr);}
function jhBuildDeck(packs,customCards){
  const pSet=new Set(Array.isArray(packs)&&packs.length?packs:["classic","dark","dating","absurd"]);
  const baseCards=JH_CARDS.filter(c=>pSet.has(c.p));
  const base=(typeof chifPreferTranslated==="function"?chifPreferTranslated(baseCards,c=>c.t):baseCards).map(c=>c.id);
  const cust=(Array.isArray(customCards)?customCards:[]).map(c=>c.id);
  const pool=[...base,...cust];
  return jhShuffle(pool.length?pool:JH_CARDS.map(c=>c.id));
}
function jhDrawCards(deck,discard,count){
  const out=[];
  for(let i=0;i<count;i++){
    if(!deck.length&&discard.length){
      deck.push(...jhShuffle(discard.splice(0,discard.length)));
    }
    if(deck.length)out.push(deck.pop());
  }
  return out;
}
function jhEnsurePlayableBonusHand(hand,deck,discard,customCards){
  let nonReds=hand.filter(id=>!jhGetCard(id,customCards)?.red);
  if(nonReds.length>=2)return hand;
  const keep=[...hand];
  let safety=0;
  while(keep.filter(id=>!jhGetCard(id,customCards)?.red).length<2&&safety<12){
    const rIdx=keep.findIndex(id=>jhGetCard(id,customCards)?.red);
    if(rIdx>=0){discard.push(keep.splice(rIdx,1)[0])}
    const drawn=jhDrawCards(deck,discard,1);
    if(drawn.length)keep.push(drawn[0]);
    safety++;
  }
  return keep;
}

// --- LOCAL (SOLO vs BOTS & PASS & PLAY) ENGINE ---
function jhStartLocalMatch(){
  const isAi=(jhSetup.mode==="ai");
  const customCards=jhLoadCustomCards();
  const deck=jhBuildDeck(jhSetup.packs,customCards);
  const discard=[];
  const players=[];
  if(isAi){
    const myName=H.savedProfile?.name||"You";
    players.push({id:"p0",name:myName,photo:H.savedProfile?.photo||"",bot:false});
    const bCnt=Math.max(2,Math.min(5,+jhSetup.botCount||3));
    for(let i=0;i<bCnt;i++)players.push({id:"bot"+i,name:JH_BOT_NAMES[i%JH_BOT_NAMES.length],photo:"",bot:true});
  }else{
    const names=jhSetup.localPlayers.map((n,i)=>String(n||"").trim()||("Player "+(i+1))).slice(0,8);
    if(names.length<3){jhErr="Add at least 3 players for Pass & Play!";jhRender();return}
    names.forEach((nm,i)=>players.push({id:"p"+i,name:nm,photo:"",bot:false}));
  }
  const hands={},scores={};
  players.forEach(p=>{hands[p.id]=jhDrawCards(deck,discard,7);scores[p.id]=0});
  jhLocal={
    isAi,players,hands,scores,deck,discard,customCards,
    winScore:+jhSetup.winScore||5,
    bonusDouble:jhSetup.bonusDouble!==false,
    allowFlush:jhSetup.allowFlush!==false,
    round:1,judgeIdx:0,phase:"setup",
    panel1:"",panel2:"",bonusPanel3:"",isBonus:false,
    subs:{},shuffledSubs:[],judgePreview:0,flushed:{},
    turnQueue:[],turnPos:0,shieldOpen:false,
    winnerId:"",roundWinner:null,history:[]
  };
  jhMode=isAi?"ai":"pass";
  jhScreen="local-play";
  jhLocalBeginRound();
}

function jhLocalBeginRound(){
  const L=jhLocal;if(!L)return;
  L.subs={};L.shuffledSubs=[];L.judgePreview=0;L.flushed={};L.roundWinner=null;
  jhSelCards=[];jhJudgeIdx=0;
  L.players.forEach(p=>{
    const need=Math.max(0,7-(L.hands[p.id]?.length||0));
    if(need>0)L.hands[p.id].push(...jhDrawCards(L.deck,L.discard,need));
  });
  const drawn=jhDrawCards(L.deck,L.discard,1)[0];
  const card=jhGetCard(drawn,L.customCards);
  const judge=L.players[L.judgeIdx];

  if(card&&card.red){
    L.isBonus=true;L.panel1="";L.panel2="";L.bonusPanel3=drawn;
    L.players.forEach(p=>{
      if(p.id!==judge.id)L.hands[p.id]=jhEnsurePlayableBonusHand(L.hands[p.id],L.deck,L.discard,L.customCards);
    });
    L.phase="pick3";
    window.CHIF_SFX?.play("alarm");
    jhLocalPrepPickers();
  }else{
    L.isBonus=false;L.panel1=drawn;L.panel2="";L.bonusPanel3="";
    L.phase="pick2";
    window.CHIF_SFX?.play("pkFlip");
    if(judge.bot){
      const h=L.hands[judge.id];
      const nonReds=h.filter(id=>!jhGetCard(id,L.customCards)?.red);
      const pick=nonReds.length?nonReds[Math.floor(Math.random()*nonReds.length)]:h[0];
      const idx=h.indexOf(pick);if(idx>=0)h.splice(idx,1);
      L.panel2=pick;
      L.phase="pick3";
      jhLocalPrepPickers();
    }else if(!L.isAi){
      L.shieldOpen=true;
    }
  }
  jhRender();
}

function jhLocalPrepPickers(){
  const L=jhLocal;if(!L)return;
  const judge=L.players[L.judgeIdx];
  L.players.forEach(p=>{
    if(p.id===judge.id||!p.bot)return;
    const h=L.hands[p.id];
    if(L.isBonus){
      const nr=h.filter(id=>!jhGetCard(id,L.customCards)?.red);
      const p1=nr[Math.floor(Math.random()*nr.length)]||h[0];
      h.splice(h.indexOf(p1),1);
      const nr2=h.filter(id=>!jhGetCard(id,L.customCards)?.red);
      const p2=nr2[Math.floor(Math.random()*nr2.length)]||h[0];
      h.splice(h.indexOf(p2),1);
      L.subs[p.id]=[p1,p2];
    }else{
      const reds=h.filter(id=>jhGetCard(id,L.customCards)?.red);
      const pick=(reds.length&&Math.random()<0.65)?reds[Math.floor(Math.random()*reds.length)]:h[Math.floor(Math.random()*h.length)];
      h.splice(h.indexOf(pick),1);
      L.subs[p.id]=[pick];
    }
  });
  const humanPickers=L.players.filter(p=>p.id!==judge.id&&!p.bot).map(p=>p.id);
  L.turnQueue=humanPickers;L.turnPos=0;
  if(!humanPickers.length){
    jhLocalStartJudging();
  }else if(!L.isAi){
    L.shieldOpen=true;
  }
}

function jhLocalStartJudging(){
  const L=jhLocal;if(!L)return;
  L.phase="judging";
  L.shuffledSubs=jhShuffle(Object.entries(L.subs).map(([pid,cards])=>({pid,cards})));
  L.judgePreview=0;jhJudgeIdx=0;
  const judge=L.players[L.judgeIdx];
  if(!L.isAi)L.shieldOpen=false;
  jhRender();
  if(judge.bot){
    setTimeout(()=>{
      if(!jhLocal||jhLocal.phase!=="judging")return;
      const win=jhLocal.shuffledSubs[Math.floor(Math.random()*jhLocal.shuffledSubs.length)];
      if(win)jhLocalCrownWinner(win.pid);
    },1350);
  }
}

function jhLocalCrownWinner(winPid){
  const L=jhLocal;if(!L||L.phase!=="judging")return;
  const sub=L.shuffledSubs.find(x=>x.pid===winPid)||L.shuffledSubs[0];
  if(!sub)return;
  const pts=(L.isBonus&&L.bonusDouble)?2:1;
  L.scores[sub.pid]=(L.scores[sub.pid]||0)+pts;
  const strip=L.isBonus?[sub.cards[0],sub.cards[1],L.bonusPanel3]:[L.panel1,L.panel2,sub.cards[0]];
  const wp=L.players.find(p=>p.id===sub.pid);
  L.roundWinner={pid:sub.pid,name:wp?.name||"Player",pts,strip,isBonus:L.isBonus};
  L.history.unshift({round:L.round,winnerName:wp?.name||"Player",strip,isBonus:L.isBonus,pts});
  if(L.panel1)L.discard.push(L.panel1);
  if(L.panel2)L.discard.push(L.panel2);
  if(L.bonusPanel3)L.discard.push(L.bonusPanel3);
  Object.values(L.subs).forEach(arr=>arr.forEach(id=>L.discard.push(id)));

  if(L.scores[sub.pid]>=L.winScore){
    L.winnerId=sub.pid;L.phase="finished";
    window.CHIF_SFX?.play("win");
  }else{
    L.phase="reveal";
    window.CHIF_SFX?.play("coin");
  }
  jhRender();
}

// --- ONLINE FIREBASE MULTIPLAYER ENGINE ---
function jhTvUid(){return String(jhMeta?.tvUid||"")}
function jhIsTvScreen(){return Boolean(jhRoom&&jhTvUid()&&H.uid===jhTvUid())}
function jhIsTvOnlyCtrl(){return Boolean(jhRoom&&jhTvUid()&&H.uid!==jhTvUid()&&(jhMeta?.tvFocus||"tv-only")==="tv-only")}
function jhOnIds(){return Object.keys(jhOnPlayers).filter(id=>id!==jhTvUid()).sort((a,b)=>(jhOnPlayers[a]?.joined||0)-(jhOnPlayers[b]?.joined||0))}
function jhOnName(id){
  if(id==="BOT_CY")return "🤖 Cyanide Bot";
  return jhOnPlayers[id]?.name||"Player";
}

async function jhOnCreate(){
  if(jhBusy)return;
  if(!H.uid){jhErr="Firebase is still signing in. Wait a second and tap again.";jhRender();return}
  jhBusy=true;jhErr="";jhRender();
  try{
    const p=await getProfile();
    const code=CHIF.utils.roomCode();
    const meta={
      hostUid:H.uid,gameType:"jokinghazard",
      packs:["classic","dark","dating","absurd"],
      winScore:5,bonusDouble:true,voteMode:"judge",allowFlush:true,useBot:false,
      customCards:jhLoadCustomCards(),
      tvUid:(typeof chifIsTvDevice==="function"&&chifIsTvDevice())?H.uid:"",tvFocus:"tv-only"
    };
    await set(ref(db,"rooms/"+code+"/meta"),meta);
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    await set(ref(db,"rooms/"+code+"/cgState"),{hostUid:H.uid,game:"jokinghazard",phase:"waiting",round:0});
    jhRoom=code;jhHost=true;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("jokinghazard",code,true,p);
    await jhOnSync(code,true);
  }catch(e){jhErr=e.message||String(e)}
  finally{jhBusy=false;if(jhScreen==="on-create")jhRender()}
}

async function jhOnJoin(){
  if(jhBusy)return;
  if(!H.uid){jhErr="Firebase is still signing in. Wait a second and tap again.";jhRender();return}
  jhBusy=true;jhErr="";jhRender();
  try{
    const code=jhJoinCode.trim().toUpperCase();
    if(code.length<6)throw Error("Enter the 7-character room code.");
    const p=await getProfile();
    const m=await get(ref(db,"rooms/"+code+"/meta"));
    if(!m.exists()||m.val()?.gameType!=="jokinghazard")throw Error("That Joking Hazard room was not found.");
    const stSnap=await get(ref(db,"rooms/"+code+"/cgState"));
    const st=stSnap.val()||{};
    if(st.phase==="closed")throw Error("That Joking Hazard room has closed.");
    const plSnap=await get(ref(db,"rooms/"+code+"/players"));
    const pls=plSnap.val()||{};
    if(st.phase&&st.phase!=="waiting"&&!pls[H.uid])throw Error("That match has already started.");
    const _jhTv=String(m.val()?.tvUid||"");
    if(Object.keys(pls).filter(k=>k!==_jhTv).length>=10&&!pls[H.uid])throw Error("Room is full (max 10 players).");
    jhRoom=code;jhHost=(m.val()?.hostUid===H.uid);
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("jokinghazard",code,jhHost,p);
    await jhOnSync(code,jhHost);
  }catch(e){jhErr=e.message||String(e)}
  finally{jhBusy=false;if(jhScreen==="on-join")jhRender()}
}

async function jhOnLeave(){
  const wasHost=jhHost,rCode=jhRoom;
  clearSession();stopPresence();jhStopAll();
  if(rCode){
    try{
      if(wasHost)await update(ref(db,"rooms/"+rCode+"/cgState"),{phase:"closed"});
      else await remove(ref(db,"rooms/"+rCode+"/players/"+H.uid));
    }catch(_){}
  }
  jhScreen="start";jhRender();
}

async function jhOnSync(code,isHost){
  jhStopOnline();
  jhRoom=code;jhHost=isHost;jhSyncErr=false;jhErr="";
  jhScreen="on-lobby";jhRender();

  const onErr=err=>{jhSyncErr=true;jhErr="Connection paused — reconnecting…";jhRender();console.warn("JH sync:",err)};
  jhUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="jokinghazard"){jhReturnCardsHub();return}
    jhMeta=s.val()||{};
    if(jhScreen==="on-lobby"||jhScreen==="on-play")jhRender();
  },onErr));

  jhUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    jhOnPlayers=chifActivePlayersMap(s.val());
    if(jhScreen==="on-lobby"||jhScreen==="on-play")jhRender();
  },onErr));

  jhUn.push(onValue(ref(db,"rooms/"+code+"/cgHands/"+H.uid),s=>{
    const v=s.val();
    jhOnMyHand=Array.isArray(v)?v:(v?Object.values(v):[]);
    if(jhScreen==="on-play")jhRender();
  },onErr));

  jhUn.push(onValue(ref(db,"rooms/"+code+"/cgState"),s=>{
    if(!s.exists())return;
    const st=s.val()||{};
    if(st.phase==="closed"){
      clearSession();stopPresence();jhStopAll();
      jhScreen="start";jhErr="The host closed the Joking Hazard room.";jhRender();return;
    }
    const prevPhase=jhOnState.phase,prevRound=jhOnState.round;
    jhOnState=st;
    if(st.phase==="waiting"){jhScreen="on-lobby";jhSelCards=[];jhVotePick="";jhRender();return}
    jhScreen="on-play";
    if(prevRound!==st.round||prevPhase!==st.phase){
      jhSelCards=[];jhVotePick="";
      if(st.phase==="pick3"&&st.isBonus&&prevPhase!=="pick3")window.CHIF_SFX?.play("alarm");
      else if(st.phase==="reveal")window.CHIF_SFX?.play("coin");
      else if(st.phase==="finished"){
        window.CHIF_SFX?.play("win");
        if(st.winnerUid&&typeof chifAwardMatchCoins==="function"){
          const sc=st.scores||{};
          const ranked=Object.keys(jhOnPlayers).sort((a,b)=>(+sc[b]||0)-(+sc[a]||0));
          chifAwardMatchCoins("jh_"+code+"_r"+(st.matchId||1),ranked,ranked.length,"Joking Hazard");
        }
      }
    }
    if(typeof st.judgePreview==="number")jhJudgeIdx=st.judgePreview;
    jhRender();
  },onErr));

  jhUn.push(onValue(ref(db,"rooms/"+code+"/cgAction"),s=>{
    const act=s.val();
    if(!act||!act.seq||jhProcessedActs.has(act.seq)||!jhRoom)return;
    chifFailoverRun("jh:"+code,act.uid===H.uid||jhIsTvScreen(),jhHost,()=>jhHostProcessAction(act));
  },onErr));
}

async function jhOnSendAction(payload){
  if(!jhRoom)return;
  const seq=Date.now()+"_"+Math.random().toString(36).slice(2,6);
  const act={...payload,uid:H.uid,seq,ts:Date.now()};
  if(jhHost){await jhHostProcessAction(act);return}
  await set(jhR("cgAction"),act);
}

async function jhHostStartMatch(){
  if(!jhHost||!jhRoom)return;
  const ids=jhOnIds();
  const useBot=Boolean(jhMeta.useBot)||ids.length===2;
  if(ids.length<2){jhErr="Need at least 2 players (with Cyanide Bot) or 3+ players!";jhRender();return}
  const order=useBot?[...ids,"BOT_CY"]:[...ids];
  const customCards=Array.isArray(jhMeta.customCards)?jhMeta.customCards:jhLoadCustomCards();
  const deck=jhBuildDeck(jhMeta.packs,customCards);
  const discard=[];
  const scores={};
  const handWrites=[];
  order.forEach(id=>{
    scores[id]=0;
    const h=jhDrawCards(deck,discard,7);
    if(id!=="BOT_CY")handWrites.push(set(jhR("cgHands/"+id),h));
  });
  const botHand=useBot?jhDrawCards(deck,discard,7):[];
  await Promise.all([
    set(jhR("cgDeck"),{deck,discard,botHand}),
    remove(jhR("cgAction")),
    ...handWrites
  ]);
  await jhHostStartRound({
    matchId:(+jhOnState.matchId||0)+1,
    round:1,order,judgeIdx:0,scores,history:[],
    winScore:+jhMeta.winScore||5,
    bonusDouble:jhMeta.bonusDouble!==false,
    voteMode:jhMeta.voteMode==="group"?"group":"judge",
    allowFlush:jhMeta.allowFlush!==false,
    useBot
  });
}

async function jhHostStartRound(cfg){
  if(!jhRoom)return;
  const dkSnap=await get(jhR("cgDeck"));
  const dk=dkSnap.val()||{deck:[],discard:[],botHand:[]};
  const deck=Array.isArray(dk.deck)?[...dk.deck]:[];
  const discard=Array.isArray(dk.discard)?[...dk.discard]:[];
  let botHand=Array.isArray(dk.botHand)?[...dk.botHand]:[];
  const customCards=Array.isArray(jhMeta.customCards)?jhMeta.customCards:[];

  const hSnaps=await Promise.all(cfg.order.filter(id=>id!=="BOT_CY").map(async id=>({id,h:(await get(jhR("cgHands/"+id))).val()||[]})));
  const handsMap={};
  hSnaps.forEach(({id,h})=>{
    const arr=Array.isArray(h)?[...h]:Object.values(h||{});
    const need=Math.max(0,7-arr.length);
    if(need>0)arr.push(...jhDrawCards(deck,discard,need));
    handsMap[id]=arr;
  });
  if(cfg.useBot){
    const need=Math.max(0,7-botHand.length);
    if(need>0)botHand.push(...jhDrawCards(deck,discard,need));
  }

  const drawn=jhDrawCards(deck,discard,1)[0];
  const card=jhGetCard(drawn,customCards);
  let judgeUid=cfg.order[cfg.judgeIdx%cfg.order.length];
  if(judgeUid==="BOT_CY"){
    cfg.judgeIdx=(cfg.judgeIdx+1)%cfg.order.length;
    judgeUid=cfg.order[cfg.judgeIdx];
  }
  const isBonus=Boolean(card&&card.red);
  const subs={};
  if(isBonus){
    Object.keys(handsMap).forEach(id=>{
      if(id!==judgeUid)handsMap[id]=jhEnsurePlayableBonusHand(handsMap[id],deck,discard,customCards);
    });
    if(cfg.useBot)botHand=jhEnsurePlayableBonusHand(botHand,deck,discard,customCards);
  }
  if(isBonus&&cfg.useBot){
    const nr=botHand.filter(id=>!jhGetCard(id,customCards)?.red);
    const b1=nr[0]||botHand[0];botHand.splice(botHand.indexOf(b1),1);
    const nr2=botHand.filter(id=>!jhGetCard(id,customCards)?.red);
    const b2=nr2[0]||botHand[0];botHand.splice(botHand.indexOf(b2),1);
    subs["BOT_CY"]=[b1,b2];
  }

  await Promise.all([
    set(jhR("cgDeck"),{deck,discard,botHand}),
    ...Object.entries(handsMap).map(([id,arr])=>set(jhR("cgHands/"+id),arr))
  ]);
  await set(jhR("cgState"),{
    hostUid:H.uid,game:"jokinghazard",matchId:cfg.matchId||1,
    phase:isBonus?"pick3":"pick2",
    round:cfg.round,order:cfg.order,judgeIdx:cfg.judgeIdx,judgeUid,
    winScore:cfg.winScore,bonusDouble:cfg.bonusDouble,voteMode:cfg.voteMode,
    allowFlush:cfg.allowFlush,useBot:cfg.useBot,
    isBonus,panel1:isBonus?"":drawn,panel2:"",bonusPanel3:isBonus?drawn:"",
    subs,shuffledSubs:[],judgePreview:0,votes:{},flushed:{},
    scores:cfg.scores,roundWinner:null,winnerUid:"",history:cfg.history||[]
  });
}

async function jhHostProcessAction(act){
  if(!jhRoom||!act?.seq||jhProcessedActs.has(act.seq))return;
  if(jhHostBusy){setTimeout(()=>jhHostProcessAction(act),120);return}
  jhHostBusy=true;jhProcessedActs.add(act.seq);
  try{
    const st={...jhOnState};
    const customCards=Array.isArray(jhMeta.customCards)?jhMeta.customCards:[];
    const order=Array.isArray(st.order)?st.order:[];
    const dkSnap=await get(jhR("cgDeck"));
    const dk=dkSnap.val()||{deck:[],discard:[],botHand:[]};
    const deck=Array.isArray(dk.deck)?[...dk.deck]:[];
    const discard=Array.isArray(dk.discard)?[...dk.discard]:[];
    let botHand=Array.isArray(dk.botHand)?[...dk.botHand]:[];

    if(act.type==="flush"&&st.allowFlush&&(st.phase==="pick2"||st.phase==="pick3")){
      const fl={...(st.flushed||{})};
      if(fl[act.uid])return;
      const hSnap=await get(jhR("cgHands/"+act.uid));
      const oldH=Array.isArray(hSnap.val())?hSnap.val():[];
      oldH.forEach(c=>discard.push(c));
      let fresh=jhDrawCards(deck,discard,7);
      if(st.isBonus&&act.uid!==st.judgeUid)fresh=jhEnsurePlayableBonusHand(fresh,deck,discard,customCards);
      fl[act.uid]=true;
      await Promise.all([set(jhR("cgDeck"),{deck,discard,botHand}),set(jhR("cgHands/"+act.uid),fresh),update(jhR("cgState"),{flushed:fl})]);
      return;
    }

    if(act.type==="pick2"&&st.phase==="pick2"&&act.uid===st.judgeUid&&act.cardId){
      const hSnap=await get(jhR("cgHands/"+act.uid));
      const h=Array.isArray(hSnap.val())?[...hSnap.val()]:[];
      const idx=h.indexOf(act.cardId);
      if(idx<0)return;
      h.splice(idx,1);
      const card=jhGetCard(act.cardId,customCards);
      const subs={};
      if(card&&card.red){
        if(st.panel1)discard.push(st.panel1);
        const pIds=order.filter(id=>id!==st.judgeUid&&id!=="BOT_CY");
        const hWrites=[set(jhR("cgHands/"+act.uid),h)];
        for(const pid of pIds){
          const ps=await get(jhR("cgHands/"+pid));
          const ph=jhEnsurePlayableBonusHand(Array.isArray(ps.val())?[...ps.val()]:[],deck,discard,customCards);
          hWrites.push(set(jhR("cgHands/"+pid),ph));
        }
        if(st.useBot){
          botHand=jhEnsurePlayableBonusHand(botHand,deck,discard,customCards);
          const nr=botHand.filter(id=>!jhGetCard(id,customCards)?.red);
          const b1=nr[0]||botHand[0];botHand.splice(botHand.indexOf(b1),1);
          const nr2=botHand.filter(id=>!jhGetCard(id,customCards)?.red);
          const b2=nr2[0]||botHand[0];botHand.splice(botHand.indexOf(b2),1);
          subs["BOT_CY"]=[b1,b2];
        }
        await Promise.all([set(jhR("cgDeck"),{deck,discard,botHand}),...hWrites]);
        await update(jhR("cgState"),{phase:"pick3",isBonus:true,panel1:"",panel2:"",bonusPanel3:act.cardId,subs});
      }else{
        if(st.useBot){
          const reds=botHand.filter(id=>jhGetCard(id,customCards)?.red);
          const bp=(reds.length&&Math.random()<0.65)?reds[0]:botHand[0];
          botHand.splice(botHand.indexOf(bp),1);
          subs["BOT_CY"]=[bp];
        }
        await Promise.all([set(jhR("cgDeck"),{deck,discard,botHand}),set(jhR("cgHands/"+act.uid),h)]);
        await update(jhR("cgState"),{phase:"pick3",panel2:act.cardId,subs});
      }
      return;
    }

    if(act.type==="submit"&&st.phase==="pick3"&&act.uid!==st.judgeUid&&Array.isArray(act.cards)){
      const need=st.isBonus?2:1;
      if(act.cards.length!==need)return;
      const subs={...(st.subs||{})};
      if(subs[act.uid])return;
      const hSnap=await get(jhR("cgHands/"+act.uid));
      const h=Array.isArray(hSnap.val())?[...hSnap.val()]:[];
      for(const cid of act.cards){
        const idx=h.indexOf(cid);if(idx<0)return;
        h.splice(idx,1);
      }
      subs[act.uid]=act.cards;
      await set(jhR("cgHands/"+act.uid),h);
      const expected=order.filter(id=>id!==st.judgeUid&&(id==="BOT_CY"||jhOnPlayers[id]));
      const allIn=expected.every(id=>Array.isArray(subs[id])&&subs[id].length===need);
      if(allIn){
        const shuf=jhShuffle(Object.entries(subs).map(([pid,cards])=>({pid,cards})));
        await update(jhR("cgState"),{subs,phase:"judging",shuffledSubs:shuf,judgePreview:0,votes:{}});
      }else{
        await update(jhR("cgState"),{subs});
      }
      return;
    }

    if(act.type==="preview"&&st.phase==="judging"&&act.uid===st.judgeUid){
      await update(jhR("cgState"),{judgePreview:+act.idx||0});
      return;
    }

    const finalizeWinner=async(winPid,voteSummary)=>{
      const shuf=Array.isArray(st.shuffledSubs)?st.shuffledSubs:[];
      const sub=shuf.find(x=>x.pid===winPid)||shuf[0];
      if(!sub)return;
      const pts=(st.isBonus&&st.bonusDouble)?2:1;
      const scores={...(st.scores||{})};
      scores[sub.pid]=(+scores[sub.pid]||0)+pts;
      const strip=st.isBonus?[sub.cards[0],sub.cards[1],st.bonusPanel3]:[st.panel1,st.panel2,sub.cards[0]];
      const wName=jhOnName(sub.pid);
      const hist=[{round:st.round,winnerName:wName,strip,isBonus:Boolean(st.isBonus),pts},...(Array.isArray(st.history)?st.history:[])].slice(0,20);
      if(st.panel1)discard.push(st.panel1);
      if(st.panel2)discard.push(st.panel2);
      if(st.bonusPanel3)discard.push(st.bonusPanel3);
      shuf.forEach(s=>(s.cards||[]).forEach(cid=>discard.push(cid)));
      await set(jhR("cgDeck"),{deck,discard,botHand});
      const wonGame=scores[sub.pid]>=(+st.winScore||5);
      await update(jhR("cgState"),{
        phase:wonGame?"finished":"reveal",
        scores,history:hist,
        winnerUid:wonGame?sub.pid:"",
        roundWinner:{pid:sub.pid,name:wName,pts,strip,isBonus:Boolean(st.isBonus),voteSummary:voteSummary||null}
      });
    };

    if(act.type==="crown"&&st.phase==="judging"&&act.uid===st.judgeUid&&act.winPid){
      await finalizeWinner(act.winPid);
      return;
    }

    if(act.type==="vote"&&st.phase==="judging"&&st.voteMode==="group"&&act.targetPid){
      if(act.targetPid===act.uid)return;
      const votes={...(st.votes||{})};
      votes[act.uid]=act.targetPid;
      const activeHumans=order.filter(id=>id!=="BOT_CY"&&jhOnPlayers[id]);
      if(activeHumans.every(id=>votes[id])){
        const tally={};
        Object.entries(votes).forEach(([vid,tpid])=>{
          const w=(vid===st.judgeUid)?1.5:1;
          tally[tpid]=(tally[tpid]||0)+w;
        });
        const bestPid=Object.keys(tally).sort((a,b)=>tally[b]-tally[a])[0];
        await finalizeWinner(bestPid,votes);
      }else{
        await update(jhR("cgState"),{votes});
      }
      return;
    }

    if(act.type==="next"&&st.phase==="reveal"){
      const nextIdx=((+st.judgeIdx||0)+1)%order.length;
      await jhHostStartRound({
        matchId:st.matchId||1,round:(+st.round||1)+1,order,judgeIdx:nextIdx,
        scores:st.scores||{},history:st.history||[],
        winScore:st.winScore||5,bonusDouble:st.bonusDouble!==false,
        voteMode:st.voteMode||"judge",allowFlush:st.allowFlush!==false,useBot:Boolean(st.useBot)
      });
    }
  }finally{jhHostBusy=false}
}

// --- MODALS (RULES, GALLERY, ZOOM INSPECTOR & CUSTOM COMIC MAKER) ---
function jhRulesModalHtml(){
  if(typeof H.chifLang!=="undefined"&&H.chifLang==="fa"){
    return '<div class="idg-modal" data-jh="rules-close" data-i18n-skip="1"><div class="idg-modal-box" style="background:linear-gradient(165deg,#0f2622,#081216);border-color:rgba(74,222,128,.45)">'
      +'<div class="row" style="margin:0 0 8px"><h2>🤣 آموزش کمیکِ شوخی</h2><span style="flex:1"></span><button type="button" class="chip" data-jh="rules-close">بستن</button></div>'
      +'<div class="dx-rules-grid">'
      +'<div class="dx-rule-step"><div class="dx-rule-num">۱</div><div><b>فریم اول خودکار باز می‌شود</b><small style="display:block;color:#cbd5e1;margin-top:2px">دسته کارت اولین فریم داستان کمیک را رو می‌کند.</small></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">۲</div><div><b>داور فریم دوم را می‌چیند</b><small style="display:block;color:#cbd5e1;margin-top:2px">داور یک کارت از دستش می‌گذارد تا داستان آماده پایان خنده‌دار شود.</small></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">۳</div><div><b>همه فریم سوم (پایان خنده‌دار!) را می‌گذارند</b><small style="display:block;color:#cbd5e1;margin-top:2px">خنده‌دارترین کارت دستت را بگذار؛ داور بهترین کمیک را انتخاب می‌کند و +۱ امتیاز می‌دهد!</small></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">🚨</div><div><b>دور ویژه کارت قرمز!</b><small style="display:block;color:#fca5a5;margin-top:2px">کارت‌های حاشیه‌قرمز فقط برای فریم آخر هستند؛ اگر اولش قرمز آمد، همه ۲ کارت می‌گذارند!</small></div></div>'
      +'</div><button type="button" class="jh-btn-green" style="margin-top:10px" data-jh="rules-close">فهمیدم — بزن بریم کمیک بسازیم!</button></div></div>';
  }
  return '<div class="idg-modal" data-jh="rules-close"><div class="idg-modal-box" style="background:linear-gradient(165deg,#0f2622,#081216);border-color:rgba(74,222,128,.45)">'
    +'<div class="row" style="margin:0 0 8px"><h2>🤣 How to Play Joking Hazard</h2><span style="flex:1"></span><button type="button" class="chip" data-jh="rules-close">Close</button></div>'
    +'<div class="dx-rules-grid">'
      +'<div class="dx-rule-step"><div class="dx-rule-num">1</div><div><b>Panel 1 Flips Automatically</b><small style="display:block;color:#cbd5e1;margin-top:2px">The deck reveals Panel 1 on the 3-Panel Comic Easel. Everyone holds 7 comic cards.</small></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">2</div><div><b>Judge Sets Up Panel 2</b><small style="display:block;color:#cbd5e1;margin-top:2px">The Judge picks 1 non-Red card from their hand as Panel 2 (or plays a Red card to trigger a Bonus Round!).</small></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">3</div><div><b>Everyone Plays Panel 3 (The Punchline!)</b><small style="display:block;color:#cbd5e1;margin-top:2px">Tap a card to preview the complete 3-panel comic live on the easel, then lock in your funniest punchline!</small></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">🚨</div><div><b>RED BONUS ROUND!</b><small style="display:block;color:#fca5a5;margin-top:2px">Red-bordered cards can ONLY be Panel 3! If Panel 1 flips Red (or the Judge drops a Red card), it slides to Panel 3 and everyone else plays <b>2 setup cards (Panel 1 + Panel 2)</b> for +2 Points!</small></div></div>'
    +'</div>'
    +'<button type="button" class="jh-btn-green" style="margin-top:10px" data-jh="rules-close">Got It — Let’s Make Comics!</button>'
  +'</div></div>';
}

function jhGalleryModalHtml(history,customCards){
  return '<div class="idg-modal" data-jh="gal-close"><div class="idg-modal-box" style="background:linear-gradient(165deg,#0f2622,#081216);border-color:rgba(74,222,128,.45)">'
    +'<div class="row" style="margin:0 0 10px"><h2>🎞️ Winning Comics Gallery</h2><span style="flex:1"></span><button type="button" class="chip" data-jh="gal-close">Close</button></div>'
    +(history.length?history.map(item=>'<div class="jh-hof-card"><div class="jh-hof-meta"><span>Round '+item.round+(item.isBonus?' · 🚨 RED BONUS':'')+'</span><span>🏆 '+bgEsc(item.winnerName)+' (+'+item.pts+')</span></div>'
      +'<div class="jh-easel" style="padding:6px"><div class="jh-strip-3">'+item.strip.map((cid,i)=>{
        const c=jhGetCard(cid,customCards);
        return '<div class="jh-slot filled'+(c?.red?' is-red':'')+'"><span class="jh-slot-num">'+(i+1)+'</span>'+jhCardSvg(c)+'</div>';
      }).join("")+'</div></div></div>').join("")
      :'<p class="idg-small" style="text-align:center;padding:24px 0">No winning comics yet — finish Round 1 to start your comic book!</p>')
  +'</div></div>';
}

function jhMakerModalHtml(){
  const d=jhMakerDraft;
  const saved=jhLoadCustomCards();
  const colors=["#38bdf8","#22c55e","#ef4444","#f97316","#a855f7","#ec4899","#eab308","#64748b"];
  const exprs=["normal","happy","smug","shock","angry","sad","evil","blush","wink","awkward","yell","dead"];
  const previewCard={id:"prev",sc:d.sc,c1:d.c1,c2:d.c2,e1:d.e1,e2:d.e2,bg:d.bg,cap:d.cap,t:d.t,red:d.red};
  return '<div class="idg-modal" data-jh="maker-close"><div class="idg-modal-box" style="background:linear-gradient(165deg,#0f2622,#081216);border-color:rgba(74,222,128,.45)">'
    +'<div class="row" style="margin:0 0 8px"><h2>✏️ Custom Comic Card Maker</h2><span style="flex:1"></span><button type="button" class="chip" data-jh="maker-close">Close</button></div>'
    +'<div class="jh-maker-prev">'+jhCardSvg(previewCard)+'</div>'
    +'<div style="display:grid;gap:8px">'
      +'<label class="idg-field" style="margin:0">Speech Bubble Text<input id="jh-mk-t" value="'+bgEsc(d.t)+'" maxlength="75" placeholder="Type hilarious comic dialogue..."></label>'
      +'<label class="idg-field" style="margin:0">Top Narrator Box (Optional)<input id="jh-mk-cap" value="'+bgEsc(d.cap)+'" maxlength="26" placeholder="e.g. 5 MINUTES LATER..."></label>'
      +'<label class="idg-field" style="margin:0">Comic Scene<select id="jh-mk-sc" style="width:100%;min-height:44px;border-radius:12px;background:#0f172a;color:#fff;border:1px solid #475569;padding:8px 10px;margin-top:4px">'+JH_SCENES.map(([k,l])=>'<option value="'+k+'"'+(d.sc===k?' selected':'')+'>'+l+'</option>').join("")+'</select></label>'
      +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'
        +'<label class="idg-field" style="margin:0">Left Face<select id="jh-mk-e1" style="width:100%;min-height:40px;border-radius:10px;background:#0f172a;color:#fff;border:1px solid #475569;padding:6px">'+exprs.map(e=>'<option value="'+e+'"'+(d.e1===e?' selected':'')+'>'+e+'</option>').join("")+'</select></label>'
        +'<label class="idg-field" style="margin:0">Right Face<select id="jh-mk-e2" style="width:100%;min-height:40px;border-radius:10px;background:#0f172a;color:#fff;border:1px solid #475569;padding:6px">'+exprs.map(e=>'<option value="'+e+'"'+(d.e2===e?' selected':'')+'>'+e+'</option>').join("")+'</select></label>'
      +'</div>'
      +'<div class="row" style="margin:0;justify-content:space-between;flex-wrap:wrap">'
        +'<div style="display:flex;gap:5px;align-items:center"><small class="idg-small">Shirt:</small>'+colors.map(col=>'<button type="button" data-jh="mk-c1" data-v="'+col+'" style="width:22px;height:22px;border-radius:50%;border:2px solid '+(d.c1===col?'#fff':'transparent')+';background:'+col+';padding:0"></button>').join("")+'</div>'
        +'<button type="button" class="chip'+(d.red?' on':'')+'" style="'+(d.red?'background:#dc2626;border-color:#fca5a5;color:#fff':'')+'" data-jh="mk-red">'+(d.red?'🚨 Red Bonus Card':'⬜ Normal Card')+'</button>'
      +'</div>'
      +'<button type="button" class="jh-btn-green" data-jh="mk-save">➕ Add Card to My Deck ('+saved.length+' saved)</button>'
    +'</div>'
    +(saved.length?'<div style="margin-top:12px;border-top:1px solid rgba(255,255,255,.14);padding-top:10px"><small class="idg-small" style="display:block;margin-bottom:6px">Your Custom Cards (auto-included in Solo, Pass &amp; Play &amp; Hosted Rooms):</small>'
      +saved.map(c=>'<div class="sc-custom-item"><span>'+(c.red?'🚨 ':'⬜ ')+bgEsc(c.t||c.sc)+'</span><button type="button" class="chip" style="padding:3px 9px;font-size:12px" data-jh="mk-del" data-v="'+c.id+'">✕</button></div>').join("")+'</div>':'')
  +'</div></div>';
}

function jhZoomModalHtml(){
  if(!jhZoomCard)return "";
  return '<div class="dx-zoom-modal" data-jh="zoom-close">'
    +'<div style="width:min(80vw,290px);border-radius:16px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.85);border:3px solid '+(jhZoomCard.red?'#ef4444':'#4ade80')+'">'+jhCardSvg(jhZoomCard)+'</div>'
    +'<button type="button" class="jh-btn-dark" style="max-width:220px" data-jh="zoom-close">Close Preview</button>'
  +'</div>';
}

// --- SHARED PLAY ARENA RENDERER ---
function jhPlayArenaHtml(ctx){
  const {isOnline,isAi,players,scores,round,winScore,phase,judgeId,myId,isBonus,bonusDouble,
    panel1,panel2,bonusPanel3,myHand,subs,shuffledSubs,judgePreview,votes,voteMode,
    allowFlush,hasFlushed,roundWinner,winnerId,history,customCards,shieldOpen}=ctx;

  const isJudge=(myId===judgeId);
  const judgeName=players.find(p=>p.id===judgeId)?.name||"Judge";
  const mySub=subs[myId];
  const needCount=isBonus?2:1;

  let e1=null,e2=null,e3=null,e1Cls="",e2Cls="",e3Cls="",easelStatus="";
  if(phase==="pick2"){
    e1=jhGetCard(panel1,customCards);
    if(isJudge&&jhSelCards[0]){e2=jhGetCard(jhSelCards[0],customCards);e2Cls="preview-slot"}
    easelStatus=isJudge?"Pick Panel 2 from your hand":"Judge is picking Panel 2…";
  }else if(phase==="pick3"){
    if(isBonus){
      e3=jhGetCard(bonusPanel3,customCards);
      if(!isJudge&&!mySub){
        if(jhSelCards[0]){e1=jhGetCard(jhSelCards[0],customCards);e1Cls="preview-slot"}
        if(jhSelCards[1]){e2=jhGetCard(jhSelCards[1],customCards);e2Cls="preview-slot"}
      }else if(mySub){
        e1=jhGetCard(mySub[0],customCards);e2=jhGetCard(mySub[1],customCards);
      }
      easelStatus=isJudge?"Waiting for players’ 2-card setups…":(mySub?"Your 2-card setup is locked in!":"Tap 2 cards (Panel 1 + Panel 2)!");
    }else{
      e1=jhGetCard(panel1,customCards);
      e2=jhGetCard(panel2,customCards);
      if(!isJudge&&!mySub&&jhSelCards[0]){e3=jhGetCard(jhSelCards[0],customCards);e3Cls="preview-slot"}
      else if(mySub){e3=jhGetCard(mySub[0],customCards)}
      easelStatus=isJudge?"Waiting for punchlines…":(mySub?"Punchline locked in!":"Tap a card below to preview Panel 3");
    }
  }else if(phase==="judging"){
    const curSub=shuffledSubs[judgePreview]||shuffledSubs[0];
    if(curSub){
      if(isBonus){
        e1=jhGetCard(curSub.cards[0],customCards);
        e2=jhGetCard(curSub.cards[1],customCards);
        e3=jhGetCard(bonusPanel3,customCards);
      }else{
        e1=jhGetCard(panel1,customCards);
        e2=jhGetCard(panel2,customCards);
        e3=jhGetCard(curSub.cards[0],customCards);
      }
    }
    easelStatus="Comic #"+(judgePreview+1)+" of "+shuffledSubs.length;
  }else if((phase==="reveal"||phase==="finished")&&roundWinner){
    e1=jhGetCard(roundWinner.strip[0],customCards);
    e2=jhGetCard(roundWinner.strip[1],customCards);
    e3=jhGetCard(roundWinner.strip[2],customCards);
    easelStatus="🏆 Winner: "+roundWinner.name+" (+"+roundWinner.pts+")";
  }

  const slotHtml=(num,card,extraCls,emptyLbl)=>{
    if(card){
      return '<div class="jh-slot filled clickable'+(card.red?' is-red':'')+' '+extraCls+'" data-jh="zoom" data-cid="'+bgEsc(card.id)+'">'
        +'<span class="jh-slot-num">'+num+'</span>'+jhCardSvg(card)+'</div>';
    }
    return '<div class="jh-slot empty"><span class="jh-slot-num">'+num+'</span><small style="font-size:10.5px;font-weight:900;line-height:1.25">'+emptyLbl+'</small></div>';
  };

  if(shieldOpen&&!isOnline&&!isAi){
    const curP=players.find(p=>p.id===myId)||{name:"Player"};
    const roleTxt=(phase==="pick2")?"You are the JUDGE — Pick Panel 2!":(isBonus?"🚨 RED BONUS! Pick 2 Setup Cards!":"Pick the funniest Panel 3 Punchline!");
    return '<div class="jh-arena'+(isBonus?' bonus-round':'')+'">'
      +'<div class="jh-shield">'
        +'<div class="jh-shield-av">🤣</div>'
        +'<small style="font-size:11px;font-weight:950;letter-spacing:1.8px;color:#4ade80;text-transform:uppercase">PASS THE DEVICE TO</small>'
        +'<h2 style="font-size:30px;color:#fff;margin:0">'+bgEsc(curP.name)+'</h2>'
        +'<p style="margin:0;color:#d1fae5;font-weight:800;font-size:14px">'+roleTxt+'</p>'
        +'<button type="button" class="jh-btn-green" style="max-width:280px;margin-top:6px" data-jh="shield-open">👀 I’m '+bgEsc(curP.name)+' — Show Hand</button>'
      +'</div></div>';
  }

  const scorePods=players.map(p=>{
    const isJ=(p.id===judgeId);
    const hasSub=Boolean(subs[p.id]);
    const hasVoted=Boolean(votes&&votes[p.id]);
    const doneCls=(phase==="pick3"&&hasSub)||(phase==="judging"&&voteMode==="group"&&hasVoted);
    const av=p.photo?'<img src="'+bgEsc(p.photo)+'" alt="">':bgEsc((p.name||"P")[0].toUpperCase());
    return '<div class="jh-spod'+(isJ?' judge':'')+(doneCls?' done':'')+'">'
      +'<div class="jh-spod-av">'+av+'</div>'
      +'<span>'+bgEsc(p.name)+(isJ?' ⚖️':'')+(doneCls?' ✓':'')+'</span>'
      +'<span class="jh-spod-pts">'+(+scores[p.id]||0)+'</span>'
    +'</div>';
  }).join("");

  if(phase==="finished"){
    const champ=players.find(p=>p.id===winnerId)||{name:roundWinner?.name||"Champion"};
    return '<div class="jh-arena">'
      +'<div style="text-align:center;padding:12px 6px">'
        +'<div style="font-size:54px">🏆</div>'
        +'<small style="font-size:11px;font-weight:1000;letter-spacing:2px;color:#4ade80">COMIC CHAMPION</small>'
        +'<h2 style="font-size:30px;color:#fde047;margin:4px 0 6px">'+bgEsc(champ.name)+' WINS!</h2>'
        +'<p class="idg-small" style="margin:0">First to '+winScore+' points · '+history.length+' hilarious comics created!</p>'
      +'</div>'
      +'<div class="jh-scores">'+scorePods+'</div>'
      +(history.length?'<div><small style="display:block;font-size:11px;font-weight:950;letter-spacing:1.4px;color:#86efac;text-transform:uppercase;margin:6px 2px 8px">🎞️ Match Comic Book Highlights</small>'
        +history.map(item=>'<div class="jh-hof-card"><div class="jh-hof-meta"><span>Round '+item.round+(item.isBonus?' · 🚨 BONUS':'')+'</span><span>🏆 '+bgEsc(item.winnerName)+'</span></div>'
          +'<div class="jh-easel" style="padding:6px"><div class="jh-strip-3">'+item.strip.map((cid,i)=>{
            const c=jhGetCard(cid,customCards);
            return '<div class="jh-slot filled'+(c?.red?' is-red':'')+'"><span class="jh-slot-num">'+(i+1)+'</span>'+jhCardSvg(c)+'</div>';
          }).join("")+'</div></div></div>').join("")+'</div>':'')
      +'<div style="display:grid;gap:8px;margin-top:4px">'
        +(isOnline?(jhHost?'<button type="button" class="jh-btn-gold" data-jh="on-start">↻ Play Again</button><button type="button" class="jh-btn-dark" data-jh="on-tolobby">Back to Lobby</button>':'<div class="cg-wait-box">Waiting for host to start a rematch…</div>')
          :'<button type="button" class="jh-btn-gold" data-jh="local-rematch">↻ Play Again</button><button type="button" class="jh-btn-dark" data-jh="to-start">Mode Menu</button>')
      +'</div></div>';
  }

  let actionArea="";
  if(phase==="pick2"){
    if(isJudge){
      const pickedCard=jhSelCards[0]?jhGetCard(jhSelCards[0],customCards):null;
      const pickedRed=Boolean(pickedCard&&pickedCard.red);
      actionArea='<div class="jh-hand-head"><span>⚖️ You’re the Judge — Pick Panel 2 (or Red Card for Bonus!)</span>'
        +(allowFlush&&!hasFlushed?'<button type="button" class="chip" style="padding:4px 10px;font-size:11.5px" data-jh="flush">♻️ Redraw Hand</button>':'')+'</div>'
        +'<div class="jh-hand-grid">'+myHand.map(cid=>{
          const c=jhGetCard(cid,customCards);
          const sel=(jhSelCards[0]===cid);
          return '<button type="button" class="jh-card-btn'+(c?.red?' is-red':'')+(sel?' sel':'')+'" data-jh="tap-card" data-cid="'+bgEsc(cid)+'">'
            +(sel?'<span class="jh-sel-badge">'+(c?.red?'🚨 BONUS P3':'PANEL 2')+'</span>':'')
            +jhCardSvg(c)+'</button>';
        }).join("")+'</div>'
        +'<button type="button" class="'+(pickedRed?'jh-btn-red':'jh-btn-green')+'" data-jh="lock-p2" '+(pickedCard?'':'disabled')+'>'
          +(pickedRed?'🚨 Trigger RED BONUS Round (Panel 3)':'✅ Lock In Panel 2')
        +'</button>';
    }else{
      actionArea='<div class="cg-wait-box">⚖️ Waiting for <b>'+bgEsc(judgeName)+'</b> to pick Panel 2…</div>';
    }
  }else if(phase==="pick3"){
    if(isJudge){
      const totalPickers=players.filter(p=>p.id!==judgeId).length;
      const donePickers=Object.keys(subs).length;
      actionArea='<div class="cg-wait-box">⚖️ You’re the Judge! Waiting for players to finish the comic…<br><b style="color:#4ade80;font-size:16px">'+donePickers+' / '+totalPickers+' locked in</b></div>';
    }else if(mySub){
      const totalPickers=players.filter(p=>p.id!==judgeId).length;
      const donePickers=Object.keys(subs).length;
      actionArea='<div class="cg-wait-box">✅ Your comic is locked in! Waiting for others… ('+donePickers+'/'+totalPickers+')</div>';
    }else{
      actionArea='<div class="jh-hand-head"><span>'+(isBonus?'🚨 Select 2 non-Red Setup Cards (Panel 1 → Panel 2)':'🎯 Tap a card to complete Panel 3!')+'</span>'
        +(allowFlush&&!hasFlushed?'<button type="button" class="chip" style="padding:4px 10px;font-size:11.5px" data-jh="flush">♻️ Redraw Hand</button>':'')+'</div>'
        +'<div class="jh-hand-grid">'+myHand.map(cid=>{
          const c=jhGetCard(cid,customCards);
          const pos=jhSelCards.indexOf(cid);
          const blocked=Boolean(isBonus&&c?.red);
          const badge=pos>=0?(isBonus?("PANEL "+(pos+1)):"PANEL 3"):"";
          return '<button type="button" class="jh-card-btn'+(c?.red?' is-red':'')+(pos>=0?' sel':'')+(blocked?' blocked':'')+'" data-jh="tap-card" data-cid="'+bgEsc(cid)+'" '+(blocked?'disabled':'')+'>'
            +(badge?'<span class="jh-sel-badge">'+badge+'</span>':'')
            +jhCardSvg(c)+'</button>';
        }).join("")+'</div>'
        +'<button type="button" class="'+(isBonus?'jh-btn-red':'jh-btn-green')+'" data-jh="lock-p3" '+(jhSelCards.length===needCount?'':'disabled')+'>'
          +(isBonus?('✅ Lock In 2-Card Setup ('+jhSelCards.length+'/2)'):'✅ Lock In Punchline!')
        +'</button>';
    }
  }else if(phase==="judging"){
    const curSub=shuffledSubs[judgePreview]||shuffledSubs[0];
    const isMineSub=Boolean(curSub&&curSub.pid===myId);
    const canFlip=isJudge||!isOnline||voteMode==="group";
    const iVoted=Boolean(votes&&votes[myId]);
    actionArea='<div class="jh-judge-bar">'
      +'<button type="button" class="jh-jnav-btn" data-jh="j-step" data-d="-1" '+(canFlip?'':'disabled')+'>‹</button>'
      +'<div class="jh-jpills">'+shuffledSubs.map((s,i)=>'<button type="button" class="jh-jpill'+(i===judgePreview?' on':'')+(votes&&votes[myId]===s.pid?' voted':'')+'" data-jh="j-go" data-i="'+i+'" '+(canFlip?'':'disabled')+'>#'+(i+1)+'</button>').join("")+'</div>'
      +'<button type="button" class="jh-jnav-btn" data-jh="j-step" data-d="1" '+(canFlip?'':'disabled')+'>›</button>'
    +'</div>';
    if(voteMode==="group"&&isOnline){
      if(iVoted){
        const vCnt=Object.keys(votes||{}).length;
        actionArea+='<div class="cg-wait-box">🗳️ Vote cast! Waiting for everyone… ('+vCnt+' voted)</div>';
      }else{
        actionArea+='<button type="button" class="jh-btn-gold" data-jh="vote-cur" '+(isMineSub?'disabled':'')+'>'+(isMineSub?'🙈 That’s Your Own Comic — Pick Another!':'🗳️ Vote for Comic #'+(judgePreview+1))+'</button>';
      }
    }else if(isJudge){
      actionArea+='<button type="button" class="jh-btn-gold" data-jh="crown-cur">🏆 Crown Comic #'+(judgePreview+1)+' Winner!'+(isBonus&&bonusDouble?' (+2 Pts)':'')+'</button>';
    }else{
      actionArea+='<div class="cg-wait-box">⚖️ <b>'+bgEsc(judgeName)+'</b> is reading Comic #'+(judgePreview+1)+' of '+shuffledSubs.length+'…</div>';
    }
  }else if(phase==="reveal"&&roundWinner){
    actionArea='<div style="text-align:center;padding:10px 12px;border-radius:16px;background:rgba(22,163,74,.18);border:1.5px solid #4ade80">'
      +'<b style="display:block;font-size:18px;color:#fde047">🏆 '+bgEsc(roundWinner.name)+' wins Round '+round+'! (+'+roundWinner.pts+' Pt'+(roundWinner.pts===1?'':'s')+')</b>'
      +'<small style="color:#d1fae5;font-size:12px">Saved to the Match Comic Book Gallery!</small>'
    +'</div>'
    +(isOnline
      ?((jhHost||isJudge)?'<button type="button" class="jh-btn-green" data-jh="next-round">▶ Next Round</button>':'<div class="cg-wait-box">Waiting for Host or Judge to deal Round '+(round+1)+'…</div>')
      :'<button type="button" class="jh-btn-green" data-jh="next-round">▶ Deal Round '+(round+1)+'</button>');
  }

  return '<div class="jh-arena'+(isBonus?' bonus-round':'')+'">'
    +'<div class="jh-hud-top">'
      +'<span class="jh-judge-pill'+(isJudge?' me':'')+'">⚖️ Judge: '+bgEsc(judgeName)+(isJudge?' (You)':'')+'</span>'
      +'<div style="display:flex;gap:6px;align-items:center">'
        +'<span class="chip" style="padding:3px 9px;font-size:11px;cursor:default">R'+round+' · Goal '+winScore+'</span>'
        +'<button type="button" class="chip" style="padding:4px 9px;font-size:11.5px" data-jh="gal-open">🎞️ '+history.length+'</button>'
      +'</div>'
    +'</div>'
    +(isBonus?'<div class="jh-bonus-banner">🚨 RED BONUS ROUND! Panel 3 is locked — Build the funniest 2-card setup!'+(bonusDouble?' (+2 PTS)':'')+'</div>':'')
    +'<div class="jh-scores">'+scorePods+'</div>'
    +'<div class="jh-easel'+(phase==="reveal"?' win-glow':'')+'">'
      +'<div class="jh-easel-head">'
        +'<span class="jh-easel-brand">JOKING HAZARD <i class="'+(isBonus?'red':'')+'">'+(isBonus?'RED BONUS':'3-PANEL STRIP')+'</i></span>'
        +'<span class="jh-easel-status">'+bgEsc(easelStatus)+'</span>'
      +'</div>'
      +'<div class="jh-strip-3">'
        +slotHtml(1,e1,e1Cls,isBonus?"Tap Setup #1":"Panel 1")
        +slotHtml(2,e2,e2Cls,isBonus?"Tap Setup #2":"Judge’s Setup")
        +slotHtml(3,e3,e3Cls,"Punchline!")
      +'</div>'
    +'</div>'
    +actionArea
  +'</div>';
}

// --- MAIN MOUNT & RENDER ---
function jhMount(body,title="🤣 Joking Hazard",allowFs=false){
  const inPlay=(jhScreen==="local-play"||jhScreen==="on-play");
  const isTvNow=Boolean(jhRoom&&(jhScreen==="on-lobby"||jhScreen==="on-play")&&jhIsTvScreen());
  const isCtrlNow=Boolean(jhRoom&&jhScreen==="on-play"&&jhIsTvOnlyCtrl());
  tvPartyApplyClasses(isTvNow,isCtrlNow);
  document.body.classList.toggle("jh-studio-on",Boolean(jhScreen));
  document.body.classList.toggle("uno-wide",Boolean(inPlay&&!isCtrlNow));
  const fsHtml=allowFs?fsButtonsHtml("portrait"):"";
  const history=jhScreen==="on-play"?(jhOnState.history||[]):(jhLocal?.history||[]);
  const customCards=jhScreen==="on-play"?(jhMeta.customCards||[]):(jhLocal?.customCards||jhLoadCustomCards());
  renderToApp("jh:"+jhScreen,
    '<div class="row b-page-head" style="margin:0">'
      +'<button type="button" class="ib" data-jh="back" aria-label="Back">‹</button>'
      +'<h2 style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+title+'</h2>'
      +fsHtml
      +'<button type="button" class="chip" data-jh="rules-open" style="padding:6px 10px;font-size:13px">?</button>'
      +'<button type="button" class="chip" data-jh="home" style="padding:6px 10px;font-size:13px">🏠</button>'
    +'</div>'
    +'<div class="b-flow">'
    +(jhErr?'<div class="idg-error" style="margin:0">'+bgEsc(jhErr)+'</div>':'')
    +body
    +'</div>'
    +(jhRulesOpen?jhRulesModalHtml():"")
    +(jhGalleryOpen?jhGalleryModalHtml(history,customCards):"")
    +(jhMakerOpen?jhMakerModalHtml():"")
    +jhZoomModalHtml()
    +'<p class="idg-small" style="text-align:center;margin-top:12px">CHIFCHAF <b style="color:#4ade80">v238</b> · '+BUILD+'</p>'
  );
}

function jhRender(){
  if(!jhScreen)return;

  if(jhScreen==="start"){
    const artThumb=window.CHIF_ART&&window.CHIF_ART.isReady("jokinghazard")
      ?('<div class="jh-hero-thumb">'+window.CHIF_ART.imgHtml("jokinghazard","","Joking Hazard")+'</div>')
      :'<div class="jh-hero-thumb" style="display:grid;place-items:center;font-size:38px">🤣</div>';
    const customCnt=jhLoadCustomCards().length;
    jhMount(
      '<div class="jh-hero">'+artThumb+'<div class="jh-hero-copy"><small>CYANIDE &amp; HAPPINESS STYLE</small><b>Joking Hazard</b><p>Build wildly funny 3-panel comic strips from 120+ illustrated cards, Red Bonus Rounds, and your own custom comic panels!</p></div></div>'
      +'<div style="display:grid;gap:10px">'
        +'<button type="button" class="jh-mode-card m-on" data-jh="go-on-create"><div class="sc-mode-ico">🌐</div><div><b>Host Online Room (3–10P)</b><small>Play on separate phones · Live 3-panel easel sync, Cyanide Bot (2P+), Classic Judge or Group Vote!</small></div><span style="margin-left:auto;font-size:22px">›</span></button>'
        +'<button type="button" class="jh-mode-card m-on" style="background:linear-gradient(135deg,#0f766e,#0b252c)" data-jh="go-on-join"><div class="sc-mode-ico">🔗</div><div><b>Join Online Room</b><small>Enter a 7-character room code to hop straight into the comic studio.</small></div><span style="margin-left:auto;font-size:22px">›</span></button>'
        +'<button type="button" class="jh-mode-card m-ai" data-jh="go-setup-ai"><div class="sc-mode-ico">🤖</div><div><b>Solo vs Comic Bots</b><small>Instant solo match against 2–5 witty Cyanide Bots — take turns judging &amp; dropping punchlines!</small></div><span style="margin-left:auto;font-size:22px">›</span></button>'
        +'<button type="button" class="jh-mode-card m-pass" data-jh="go-setup-pass"><div class="sc-mode-ico">📱</div><div><b>Pass &amp; Play (3–8P Offline)</b><small>One phone on the couch · Anti-peek privacy shields between turns + full winning comic gallery!</small></div><span style="margin-left:auto;font-size:22px">›</span></button>'
        +'<button type="button" class="jh-btn-dark" data-jh="maker-open">✏️ Custom Comic Card Maker'+(customCnt?' ('+customCnt+' saved)':'')+'</button>'
      +'</div>'
    );
    return;
  }

  if(jhScreen==="local-setup"){
    const isAi=(jhSetup.mode==="ai");
    const packBtns=Object.entries(JH_PACK_META).map(([k,v])=>{
      const on=jhSetup.packs.includes(k);
      const cnt=JH_CARDS.filter(c=>c.p===k).length;
      return '<button type="button" class="chip'+(on?' on':'')+'" data-jh="set-pack" data-v="'+k+'">'+v.ico+' '+v.name+' ('+cnt+')</button>';
    }).join("");
    jhMount(
      '<div class="sec"><h3><span>'+(isAi?'🤖 Solo vs Comic Bots':'📱 Pass & Play Setup')+'</span><span>120+ Cards</span></h3>'
        +(isAi
          ?('<label class="idg-field" style="margin:6px 0">Number of Bots<div class="chips" style="margin-top:6px">'+[2,3,4,5].map(n=>'<button type="button" class="chip'+(jhSetup.botCount===n?' on':'')+'" data-jh="set-bots" data-v="'+n+'">'+n+' Bots</button>').join("")+'</div></label>')
          :('<div>'+jhSetup.localPlayers.map((nm,i)=>'<div class="row"><input data-jh-pname="'+i+'" value="'+bgEsc(nm)+'" placeholder="Player '+(i+1)+'">'+(jhSetup.localPlayers.length>3?'<button type="button" class="ib" data-jh="del-p" data-i="'+i+'">✕</button>':'')+'</div>').join("")
            +(jhSetup.localPlayers.length<8?'<button type="button" class="chip" style="margin-top:6px" data-jh="add-p">+ Add Player</button>':'')+'</div>'))
      +'</div>'
      +'<div class="sec"><h3><span>🃏 Comic Packs</span></h3><div class="chips">'+packBtns+'</div></div>'
      +'<div class="sec"><h3><span>⚙️ House Rules</span></h3>'
        +'<div class="row" style="justify-content:space-between"><span>Points to Win</span><div class="chips">'+[3,5,7].map(n=>'<button type="button" class="chip'+(jhSetup.winScore===n?' on':'')+'" data-jh="set-win" data-v="'+n+'">'+n+' Pts</button>').join("")+'</div></div>'
        +'<div class="row" style="justify-content:space-between;margin-top:10px"><span>🚨 Red Bonus = +2 Pts</span><button type="button" class="chip'+(jhSetup.bonusDouble?' on':'')+'" data-jh="set-b2">'+(jhSetup.bonusDouble?'ON (+2)':'OFF (+1)')+'</button></div>'
        +'<div class="row" style="justify-content:space-between;margin-top:10px"><span>♻️ 1× Hand Redraw/Round</span><button type="button" class="chip'+(jhSetup.allowFlush?' on':'')+'" data-jh="set-fl">'+(jhSetup.allowFlush?'ON':'OFF')+'</button></div>'
      +'</div>'
      +'<button type="button" class="jh-btn-green" data-jh="start-local">🎬 Deal Comics &amp; Start!</button>'
      +'<button type="button" class="jh-btn-dark" data-jh="maker-open">✏️ Custom Comic Card Maker</button>'
    );
    return;
  }

  if(jhScreen==="local-play"&&jhLocal){
    const L=jhLocal;
    let activeId="p0";
    if(!L.isAi){
      if(L.phase==="pick2"||L.phase==="judging")activeId=L.players[L.judgeIdx].id;
      else if(L.phase==="pick3")activeId=L.turnQueue[L.turnPos]||L.players[0].id;
    }
    jhMount(jhPlayArenaHtml({
      isOnline:false,isAi:L.isAi,players:L.players,scores:L.scores,round:L.round,
      winScore:L.winScore,phase:L.phase,judgeId:L.players[L.judgeIdx].id,myId:activeId,
      isBonus:L.isBonus,bonusDouble:L.bonusDouble,panel1:L.panel1,panel2:L.panel2,bonusPanel3:L.bonusPanel3,
      myHand:L.hands[activeId]||[],subs:L.subs,shuffledSubs:L.shuffledSubs,judgePreview:jhJudgeIdx,
      votes:{},voteMode:"judge",allowFlush:L.allowFlush,hasFlushed:Boolean(L.flushed[activeId]),
      roundWinner:L.roundWinner,winnerId:L.winnerId,history:L.history,customCards:L.customCards,
      shieldOpen:L.shieldOpen
    }),"🤣 Joking Hazard",true);
    return;
  }

  if(jhScreen==="on-create"||jhScreen==="on-join"){
    const isCreate=(jhScreen==="on-create");
    jhMount(
      '<div class="sec"><h3><span>'+(isCreate?'🌐 Host Joking Hazard Room':'🔗 Join Joking Hazard Room')+'</span></h3>'
      +'<p class="idg-small" style="margin:0 0 10px">'+(isCreate?'Up to 10 players (or 2+ with Cyanide Bot). All your custom comic cards come along!':'Enter the 7-character room code from the host.')+'</p>'
      +profileFieldHtml()
      +(isCreate?'':'<div class="idg-code-entry" style="margin-top:10px"><input id="jh-code" maxlength="7" autocomplete="off" autocapitalize="characters" value="'+bgEsc(jhJoinCode)+'" placeholder="ROOM CODE"></div>')
      +'<button type="button" class="jh-btn-green" style="margin-top:12px" data-jh="'+(isCreate?'make':'join')+'" '+(jhBusy?'disabled':'')+'>'+(jhBusy?(isCreate?'Creating Studio…':'Joining…'):(isCreate?'Create Comic Room':'Join Comic Room'))+'</button></div>'
    );
    return;
  }

  if(jhScreen==="on-lobby"&&jhRoom){
    const ids=jhOnIds();
    const packs=Array.isArray(jhMeta.packs)&&jhMeta.packs.length?jhMeta.packs:["classic","dark","dating","absurd"];
    const winScore=+jhMeta.winScore||5;
    const voteMode=jhMeta.voteMode==="group"?"group":"judge";
    const useBot=Boolean(jhMeta.useBot);
    const minNeeded=useBot?2:3;
    const tvUid=jhTvUid(),tvOn=Boolean(tvUid&&jhOnPlayers[tvUid]),isMeTv=tvOn&&tvUid===H.uid;
    const tvCard=tvPartyLobbyCardHtml({prefix:"jh",isHost:jhHost,meta:jhMeta,playersMap:jhOnPlayers,nameFn:jhOnName,activeIds:ids});
    const tvRow=tvPartyLobbyRowHtml("jh",tvUid,jhOnPlayers,jhOnName,jhHost);
    const plHtml=tvRow+ids.map(id=>{
      const pl=jhOnPlayers[id]||{};
      const av=pl.photo?'<img class="idg-avatar" style="width:40px;height:40px;border-radius:10px" src="'+bgEsc(pl.photo)+'" alt="">':'<div class="idg-avatar" style="width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:#16a34a;color:#052e16;font-weight:1000">🤣</div>';
      const tvBtn=jhHost&&!tvOn?'<button type="button" class="tv-assign-btn" data-jh="tv-set" data-v="'+bgEsc(id)+'">📺 TV</button>':'';
      return '<div class="idg-player">'+av+'<b style="flex:1;min-width:0">'+bgEsc(pl.name||"Player")+(id===jhMeta.hostUid?' 👑':'')+(id===H.uid?' (You)':'')+'</b>'+tvBtn+'</div>';
    }).join("")+(useBot?'<div class="idg-player"><div class="idg-avatar" style="width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:#0284c7;color:#fff;font-weight:1000">🤖</div><b>Cyanide Bot</b><small style="margin-left:auto;color:#7dd3fc">Auto-Bot</small></div>':'');

    jhMount(
      '<div class="'+(isMeTv?'tv-big-code-hero':'sec')+'" style="text-align:center"><small class="b-overline">JOKING HAZARD ROOM CODE</small><div class="idg-code">'+bgEsc(jhRoom)+'</div><small class="idg-small">Share this code — friends can also use Quick Join on the Home screen!</small></div>'
      +tvCard
      +'<div class="sec"><h3><span>Players</span><span>'+ids.length+'/10</span></h3>'+plHtml+'</div>'
      +(jhHost?(
        '<div class="sec"><h3><span>🃏 Comic Packs</span></h3><div class="chips">'
        +Object.entries(JH_PACK_META).map(([k,v])=>'<button type="button" class="chip'+(packs.includes(k)?' on':'')+'" data-jh="on-pack" data-v="'+k+'">'+v.ico+' '+v.name+'</button>').join("")
        +'</div></div>'
        +'<div class="sec"><h3><span>⚙️ Room Settings</span></h3>'
          +'<div class="row" style="justify-content:space-between"><span>Goal</span><div class="chips">'+[3,5,7].map(n=>'<button type="button" class="chip'+(winScore===n?' on':'')+'" data-jh="on-win" data-v="'+n+'">'+n+' Pts</button>').join("")+'</div></div>'
          +'<div class="row" style="justify-content:space-between;margin-top:8px"><span>Judging</span><div class="chips"><button type="button" class="chip'+(voteMode==="judge"?' on':'')+'" data-jh="on-vmode" data-v="judge">⚖️ Classic Judge</button><button type="button" class="chip'+(voteMode==="group"?' on':'')+'" data-jh="on-vmode" data-v="group">🗳️ Group Vote</button></div></div>'
          +'<div class="row" style="justify-content:space-between;margin-top:8px"><span>🤖 Cyanide Bot (2P+)</span><button type="button" class="chip'+(useBot?' on':'')+'" data-jh="on-bot">'+(useBot?'ON':'OFF')+'</button></div>'
          +'<div class="row" style="justify-content:space-between;margin-top:8px"><span>🚨 Red Bonus +2 Pts</span><button type="button" class="chip'+(jhMeta.bonusDouble!==false?' on':'')+'" data-jh="on-b2">'+(jhMeta.bonusDouble!==false?'ON':'OFF')+'</button></div>'
        +'</div>'
        +'<button type="button" class="jh-btn-green" data-jh="on-start" '+(ids.length<minNeeded?'disabled':'')+'>'+(ids.length<minNeeded?'Need '+minNeeded+'+ Players (or turn on Cyanide Bot)':'🎬 Start Joking Hazard!')+'</button>'
      ):'<div class="cg-wait-box">Waiting for <b>'+bgEsc(jhOnName(jhMeta.hostUid))+'</b> to start the match…</div>')
      +'<button type="button" class="jh-btn-dark" data-jh="on-leave">'+(jhHost?'Close Room':'Leave Room')+'</button>'
    );
    return;
  }

  if(jhScreen==="on-play"&&jhRoom&&jhOnState.phase){
    const st=jhOnState;
    const order=Array.isArray(st.order)?st.order:jhOnIds();
    const players=order.map(id=>({id,name:jhOnName(id),photo:id==="BOT_CY"?"":(jhOnPlayers[id]?.photo||"")}));
    const customCards=Array.isArray(jhMeta.customCards)?jhMeta.customCards:[];
    if(jhIsTvScreen()&&st.phase!=="finished"){
      const isBonus=Boolean(st.isBonus);
      const judgeName=jhOnName(st.judgeUid);
      const topbar=tvPartyTopbarHtml({
        ico:"🤣",title:"Joking Hazard · Round "+(+st.round||1),
        sub:"Goal "+(+st.winScore||5)+" pts · Judge: "+judgeName+(isBonus?" · 🚨 RED BONUS":""),
        pillsHtml:'<span class="tvp-pill gold">ROOM '+bgEsc(jhRoom)+'</span>',
        prefix:"jh",meta:jhMeta,isHost:jhHost
      });
      const scoreRail='<div class="tvp-tv-score-rail">'+players.map(p=>'<span class="tvp-tv-spod'+(p.id===st.judgeUid?' hot':(st.subs?.[p.id]?' done':''))+'">'+bgEsc(p.name)+(p.id===st.judgeUid?' ⚖️':'')+' <span class="tvp-tv-spod-pts">'+(+st.scores?.[p.id]||0)+'</span></span>').join("")+'</div>';
      const slotHtml=(num,card,emptyLbl)=>card
        ?('<div class="jh-slot filled tvp-flip-in'+(card.red?' is-red':'')+'"><span class="jh-slot-num">'+num+'</span>'+jhCardSvg(card)+'</div>')
        :('<div class="jh-slot empty"><span class="jh-slot-num">'+num+'</span><small style="font-size:12px;font-weight:900">'+emptyLbl+'</small></div>');
      let e1=null,e2=null,e3=null,bannerSub="",extraHtml="";
      const shuffledSubs=Array.isArray(st.shuffledSubs)?st.shuffledSubs:[];
      if(st.phase==="pick2"){
        e1=jhGetCard(st.panel1,customCards);
        bannerSub="⚖️ "+judgeName+" is choosing Panel 2 on their phone…";
      }else if(st.phase==="pick3"){
        if(isBonus)e3=jhGetCard(st.bonusPanel3,customCards);
        else{e1=jhGetCard(st.panel1,customCards);e2=jhGetCard(st.panel2,customCards)}
        const pickers=players.filter(p=>p.id!==st.judgeUid);
        const doneCnt=pickers.filter(p=>Boolean(st.subs?.[p.id])).length;
        bannerSub=(isBonus?"🚨 RED BONUS! Drop 2 setup cards on your phone!":"Drop your funniest Panel 3 punchline on your phone!")+" ("+doneCnt+"/"+pickers.length+" locked in)";
        extraHtml='<div class="tvp-slots-grid">'+pickers.map(p=>tvPartySlotCardHtml({
          name:p.name,photo:p.photo,locked:Boolean(st.subs?.[p.id]),stack2:isBonus,
          backCls:"bk-jh",backIco:"🤣",backBrand:"COMIC",lockLbl:isBonus?"2 CARDS IN":"LOCKED IN",
          emptyIco:"✏️",emptyLbl:isBonus?"Picking 2…":"Punchline…"
        })).join("")+'</div>';
      }else if(st.phase==="judging"){
        const curSub=shuffledSubs[jhJudgeIdx]||shuffledSubs[0];
        if(curSub){
          if(isBonus){e1=jhGetCard(curSub.cards[0],customCards);e2=jhGetCard(curSub.cards[1],customCards);e3=jhGetCard(st.bonusPanel3,customCards)}
          else{e1=jhGetCard(st.panel1,customCards);e2=jhGetCard(st.panel2,customCards);e3=jhGetCard(curSub.cards[0],customCards)}
        }
        bannerSub="🎬 Comic #"+(jhJudgeIdx+1)+" of "+shuffledSubs.length+" · "+(st.voteMode==="group"?"Vote on your phones!":(judgeName+" is reading aloud & judging!"));
        extraHtml='<div class="tvp-tv-score-rail">'+shuffledSubs.map((s,i)=>'<span class="tvp-tv-spod'+(i===jhJudgeIdx?' hot':'')+'">Comic #'+(i+1)+'</span>').join("")+'</div>';
      }else if(st.phase==="reveal"&&st.roundWinner){
        e1=jhGetCard(st.roundWinner.strip[0],customCards);
        e2=jhGetCard(st.roundWinner.strip[1],customCards);
        e3=jhGetCard(st.roundWinner.strip[2],customCards);
        bannerSub="🏆 "+st.roundWinner.name+" wins Round "+(+st.round||1)+"! (+"+st.roundWinner.pts+" Pt"+(st.roundWinner.pts===1?"":"s")+")";
        if(jhHost)extraHtml='<button type="button" class="jh-btn-green" style="max-width:380px;margin:0 auto" data-jh="next-round">▶ Next Round</button>';
      }
      jhMount('<div class="tvp-stage th-jh">'+topbar+scoreRail
        +'<div class="tvp-hero-banner"><small>'+(isBonus?'🚨 RED BONUS ROUND':'3-PANEL COMIC EASEL')+'</small><h2>'+bgEsc(bannerSub)+'</h2></div>'
        +'<div class="jh-easel'+(st.phase==="reveal"?' win-glow':'')+'"><div class="jh-strip-3">'
          +slotHtml(1,e1,isBonus?"Setup #1":"Panel 1")+slotHtml(2,e2,isBonus?"Setup #2":"Judge’s Setup")+slotHtml(3,e3,"Punchline!")
        +'</div></div>'+extraHtml+'</div>',"🤣 Joking Hazard",false);
      return;
    }
    if(jhIsTvOnlyCtrl()&&st.phase!=="finished"){
      const isJudge=(H.uid===st.judgeUid);
      const isBonus=Boolean(st.isBonus);
      const mySub=st.subs?.[H.uid];
      const needCount=isBonus?2:1;
      const ctrlBar=tvPartyCtrlBarHtml("🤣","Joking Hazard · R"+(+st.round||1),(+st.scores?.[H.uid]||0)+" pts");
      let cBody="";
      if(st.phase==="pick2"){
        if(isJudge){
          const pickedCard=jhSelCards[0]?jhGetCard(jhSelCards[0],customCards):null;
          cBody='<div class="jh-hand-head"><span>⚖️ Pick Panel 2 (or Red Card for Bonus!)</span>'+(st.allowFlush!==false&&!st.flushed?.[H.uid]?'<button type="button" class="chip" style="padding:4px 10px;font-size:11.5px" data-jh="flush">♻️ Redraw</button>':'')+'</div>'
            +'<div class="jh-hand-grid">'+jhOnMyHand.map(cid=>{const c=jhGetCard(cid,customCards),sel=(jhSelCards[0]===cid);return '<button type="button" class="jh-card-btn'+(c?.red?' is-red':'')+(sel?' sel':'')+'" data-jh="tap-card" data-cid="'+bgEsc(cid)+'">'+(sel?'<span class="jh-sel-badge">'+(c?.red?'🚨 BONUS':'PANEL 2')+'</span>':'')+jhCardSvg(c)+'</button>'}).join("")+'</div>'
            +'<button type="button" class="'+(pickedCard?.red?'jh-btn-red':'jh-btn-green')+'" data-jh="lock-p2" '+(pickedCard?'':'disabled')+'>'+(pickedCard?.red?'🚨 Trigger RED BONUS on TV':'✅ Place Panel 2 on TV')+'</button>';
        }else cBody='<div class="tvp-ctrl-locked"><span>⚖️</span><b>Look at the TV!</b><p>'+bgEsc(jhOnName(st.judgeUid))+' is picking Panel 2…</p></div>';
      }else if(st.phase==="pick3"){
        if(isJudge)cBody='<div class="tvp-ctrl-locked"><span>⚖️</span><b>You’re the Judge!</b><p>Watch the TV as players drop their comics face-down ('+Object.keys(st.subs||{}).length+'/'+(players.length-1)+').</p></div>';
        else if(mySub)cBody='<div class="tvp-ctrl-locked"><span>🤣</span><b>Comic Placed Face-Down on TV!</b><p>Look up at the TV while everyone finishes locking in.</p></div>';
        else cBody='<div class="jh-hand-head"><span>'+(isBonus?'🚨 Pick 2 Setup Cards for the TV':'🎯 Tap your Punchline Card for the TV!')+'</span>'+(st.allowFlush!==false&&!st.flushed?.[H.uid]?'<button type="button" class="chip" style="padding:4px 10px;font-size:11.5px" data-jh="flush">♻️ Redraw</button>':'')+'</div>'
          +'<div class="jh-hand-grid">'+jhOnMyHand.map(cid=>{const c=jhGetCard(cid,customCards),pos=jhSelCards.indexOf(cid),blocked=Boolean(isBonus&&c?.red);return '<button type="button" class="jh-card-btn'+(c?.red?' is-red':'')+(pos>=0?' sel':'')+(blocked?' blocked':'')+'" data-jh="tap-card" data-cid="'+bgEsc(cid)+'" '+(blocked?'disabled':'')+'>'+(pos>=0?'<span class="jh-sel-badge">'+(isBonus?'P'+(pos+1):'P3')+'</span>':'')+jhCardSvg(c)+'</button>'}).join("")+'</div>'
          +'<button type="button" class="'+(isBonus?'jh-btn-red':'jh-btn-green')+'" data-jh="lock-p3" '+(jhSelCards.length===needCount?'':'disabled')+'>🔒 Place Face-Down on TV</button>';
      }else if(st.phase==="judging"){
        const shuffledSubs=Array.isArray(st.shuffledSubs)?st.shuffledSubs:[];
        const curSub=shuffledSubs[jhJudgeIdx]||shuffledSubs[0];
        const isMineSub=Boolean(curSub&&curSub.pid===H.uid);
        const canFlip=isJudge||st.voteMode==="group";
        const iVoted=Boolean(st.votes&&st.votes[H.uid]);
        cBody=(canFlip?'<div class="jh-judge-bar"><button type="button" class="jh-jnav-btn" data-jh="j-step" data-d="-1">‹</button><div class="jh-jpills">'+shuffledSubs.map((s,i)=>'<button type="button" class="jh-jpill'+(i===jhJudgeIdx?' on':'')+'" data-jh="j-go" data-i="'+i+'">#'+(i+1)+'</button>').join("")+'</div><button type="button" class="jh-jnav-btn" data-jh="j-step" data-d="1">›</button></div>':'')
          +(st.voteMode==="group"
            ?(iVoted?'<div class="tvp-ctrl-locked"><span>🗳️</span><b>Vote Locked!</b><p>Look at the TV for the winning comic…</p></div>':'<button type="button" class="jh-btn-gold" data-jh="vote-cur" '+(isMineSub?'disabled':'')+'>'+(isMineSub?'🙈 Own Comic — Flip to Another':'🗳️ Vote for Comic #'+(jhJudgeIdx+1))+'</button>')
            :(isJudge?'<button type="button" class="jh-btn-gold" data-jh="crown-cur">🏆 Crown Comic #'+(jhJudgeIdx+1)+' Winner!</button>':'<div class="tvp-ctrl-locked"><span>👀</span><b>Look at the TV!</b><p>'+bgEsc(jhOnName(st.judgeUid))+' is flipping through the comics on screen.</p></div>'));
      }else if(st.phase==="reveal"&&st.roundWinner){
        cBody='<div class="tvp-ctrl-locked"><span>🏆</span><b>'+bgEsc(st.roundWinner.name)+' Wins Round '+st.round+'!</b><p>Look at the TV for the winning strip! Your score: <b>'+(+st.scores?.[H.uid]||0)+' pts</b></p></div>'
          +((jhHost||isJudge)?'<button type="button" class="jh-btn-green" data-jh="next-round">▶ Next Round</button>':'');
      }
      jhMount('<div class="jh-arena'+(isBonus?' bonus-round':'')+'">'+ctrlBar+cBody+'</div>',"🤣 Joking Hazard",false);
      return;
    }
    jhMount(jhPlayArenaHtml({
      isOnline:true,isAi:false,players,scores:st.scores||{},round:+st.round||1,
      winScore:+st.winScore||5,phase:st.phase,judgeId:st.judgeUid,myId:H.uid,
      isBonus:Boolean(st.isBonus),bonusDouble:st.bonusDouble!==false,
      panel1:st.panel1||"",panel2:st.panel2||"",bonusPanel3:st.bonusPanel3||"",
      myHand:jhOnMyHand,subs:st.subs||{},shuffledSubs:Array.isArray(st.shuffledSubs)?st.shuffledSubs:[],
      judgePreview:jhJudgeIdx,votes:st.votes||{},voteMode:st.voteMode||"judge",
      allowFlush:st.allowFlush!==false,hasFlushed:Boolean(st.flushed?.[H.uid]),
      roundWinner:st.roundWinner||null,winnerId:st.winnerUid||"",
      history:Array.isArray(st.history)?st.history:[],customCards:Array.isArray(jhMeta.customCards)?jhMeta.customCards:[],
      shieldOpen:false
    }),"🤣 Joking Hazard",true);
  }
}

// --- JOKING HAZARD INPUT & CLICK HANDLERS ---
CHIF.input.onInput(["#jh-code", "#jh-mk-cap", "#jh-mk-t", "data-jh-pname"],e=>{
  const t=e.target;
  if(t.id==="jh-code"){jhJoinCode=t.value.toUpperCase().replace(/[^A-Z0-9]/g,"");return}
  if(t.dataset&&t.dataset.jhPname!==undefined){jhSetup.localPlayers[+t.dataset.jhPname]=t.value;return}
  if(t.id==="jh-mk-t"){jhMakerDraft.t=t.value.toUpperCase();const p=document.querySelector(".jh-maker-prev");if(p)p.innerHTML=jhCardSvg({id:"prev",...jhMakerDraft});return}
  if(t.id==="jh-mk-cap"){jhMakerDraft.cap=t.value.toUpperCase();const p=document.querySelector(".jh-maker-prev");if(p)p.innerHTML=jhCardSvg({id:"prev",...jhMakerDraft});return}
},true);

CHIF.input.onChange(["#jh-mk-e1", "#jh-mk-e2", "#jh-mk-sc"],e=>{
  const t=e.target;
  if(t.id==="jh-mk-sc"){jhMakerDraft.sc=t.value;jhRender();return}
  if(t.id==="jh-mk-e1"){jhMakerDraft.e1=t.value;jhRender();return}
  if(t.id==="jh-mk-e2"){jhMakerDraft.e2=t.value;jhRender();return}
},true);

CHIF.input.onClick(["data-jh"],async e=>{
  const btn=e.target.closest("[data-jh]");
  if(!btn)return;
  const a=btn.dataset.jh;
  if((a==="rules-close"||a==="gal-close"||a==="maker-close"||a==="zoom-close")&&(btn.classList.contains("idg-modal")||btn.classList.contains("dx-zoom-modal"))&&e.target!==btn)return;
  e.preventDefault();e.stopImmediatePropagation();
  jhErr="";
  try{
    if(a==="rules-open"){jhRulesOpen=true;window.CHIF_SFX?.play("modal");jhRender();return}
    if(a==="rules-close"){jhRulesOpen=false;jhRender();return}
    if(a==="gal-open"){jhGalleryOpen=true;window.CHIF_SFX?.play("modal");jhRender();return}
    if(a==="gal-close"){jhGalleryOpen=false;jhRender();return}
    if(a==="maker-open"){jhMakerOpen=true;window.CHIF_SFX?.play("modal");jhRender();return}
    if(a==="maker-close"){jhMakerOpen=false;jhRender();return}
    if(a==="mk-c1"){jhMakerDraft.c1=btn.dataset.v||"#38bdf8";jhRender();return}
    if(a==="mk-red"){jhMakerDraft.red=!jhMakerDraft.red;jhRender();return}
    if(a==="mk-save"){
      if(!jhMakerDraft.t.trim()&&!jhMakerDraft.cap.trim()){jhErr="Type some comic dialogue or a narrator caption!";jhRender();return}
      const list=jhLoadCustomCards();
      list.unshift({id:"cu_"+Date.now().toString(36),p:"custom",...jhMakerDraft});
      jhSaveCustomCards(list);
      jhMakerDraft.t="";jhMakerDraft.cap="";
      catShowToast("🎨 Custom comic card added to your deck!");
      window.CHIF_SFX?.play("coin");
      jhRender();return;
    }
    if(a==="mk-del"){
      const id=btn.dataset.v;
      jhSaveCustomCards(jhLoadCustomCards().filter(c=>c.id!==id));
      jhRender();return;
    }
    if(a==="zoom"){
      const cc=jhScreen==="on-play"?(jhMeta.customCards||[]):(jhLocal?.customCards||jhLoadCustomCards());
      jhZoomCard=jhGetCard(btn.dataset.cid,cc);
      window.CHIF_SFX?.play("soft");
      jhRender();return;
    }
    if(a==="zoom-close"){jhZoomCard=null;jhRender();return}

    if(a==="home"){
      if(jhRoom&&!(await CHIF.ui.confirm(jhHost?"Close this Joking Hazard room?":"Leave this room?")))return;
      if(jhRoom){await jhOnLeave();return}
      jhStopAll();
      if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();else location.reload();
      return;
    }
    if(a==="back"){
      if(jhRoom){if(!(await CHIF.ui.confirm(jhHost?"Close this Joking Hazard room?":"Leave this room?")))return;await jhOnLeave();return}
      if(jhScreen==="local-play"){if(jhLocal&&jhLocal.phase!=="finished"&&!(await CHIF.ui.confirm("Exit this Joking Hazard match?")))return;jhLocal=null;jhScreen="start";jhRender();return}
      if(jhScreen==="local-setup"||jhScreen==="on-create"||jhScreen==="on-join"){jhScreen="start";jhRender();return}
      jhReturnCardsHub();return;
    }
    if(a==="to-start"){jhLocal=null;jhScreen="start";jhRender();return}

    if(a==="go-on-create"){H.resetInlineProfile();jhScreen="on-create";jhRender();return}
    if(a==="go-on-join"){H.resetInlineProfile();jhJoinCode="";jhScreen="on-join";jhRender();return}
    if(a==="go-setup-ai"){jhSetup.mode="ai";jhScreen="local-setup";jhRender();return}
    if(a==="go-setup-pass"){jhSetup.mode="pass";jhScreen="local-setup";jhRender();return}

    if(a==="set-bots"){jhSetup.botCount=+btn.dataset.v||3;jhRender();return}
    if(a==="add-p"&&jhSetup.localPlayers.length<8){jhSetup.localPlayers.push("Player "+(jhSetup.localPlayers.length+1));jhRender();return}
    if(a==="del-p"&&jhSetup.localPlayers.length>3){jhSetup.localPlayers.splice(+btn.dataset.i,1);jhRender();return}
    if(a==="set-pack"){
      const k=btn.dataset.v;
      const cur=jhSetup.packs.includes(k)?jhSetup.packs.filter(x=>x!==k):[...jhSetup.packs,k];
      if(cur.length)jhSetup.packs=cur;
      jhRender();return;
    }
    if(a==="set-win"){jhSetup.winScore=+btn.dataset.v||5;jhRender();return}
    if(a==="set-b2"){jhSetup.bonusDouble=!jhSetup.bonusDouble;jhRender();return}
    if(a==="set-fl"){jhSetup.allowFlush=!jhSetup.allowFlush;jhRender();return}
    if(a==="start-local"||a==="local-rematch"){jhStartLocalMatch();return}

    if(a==="make"){await jhOnCreate();return}
    if(a==="join"){await jhOnJoin();return}
    if(a==="on-leave"){await jhOnLeave();return}
    if(a==="on-pack"&&jhHost&&jhRoom){
      const k=btn.dataset.v;
      const cur=Array.isArray(jhMeta.packs)?jhMeta.packs:["classic","dark","dating","absurd"];
      const nxt=cur.includes(k)?cur.filter(x=>x!==k):[...cur,k];
      if(nxt.length)await update(jhR("meta"),{packs:nxt});
      return;
    }
    if(a==="tv-set"&&jhHost&&jhRoom){const v=String(btn.dataset.v||"");await update(jhR("meta"),{tvUid:v,tvFocus:jhMeta.tvFocus||"tv-only"});if(typeof catShowToast==="function")catShowToast(v?("📺 TV Screen: "+jhOnName(v)):"📺 TV Screen turned off");return}
    if(a==="tv-focus"&&(jhHost||jhIsTvScreen())&&jhRoom){await update(jhR("meta"),{tvFocus:btn.dataset.v==="both"?"both":"tv-only"});return}
    if(a==="on-win"&&jhHost&&jhRoom){await update(jhR("meta"),{winScore:+btn.dataset.v||5});return}
    if(a==="on-vmode"&&jhHost&&jhRoom){await update(jhR("meta"),{voteMode:btn.dataset.v==="group"?"group":"judge"});return}
    if(a==="on-bot"&&jhHost&&jhRoom){await update(jhR("meta"),{useBot:!jhMeta.useBot});return}
    if(a==="on-b2"&&jhHost&&jhRoom){await update(jhR("meta"),{bonusDouble:jhMeta.bonusDouble===false});return}
    if(a==="on-start"&&jhHost&&jhRoom){await jhHostStartMatch();return}
    if(a==="on-tolobby"&&jhHost&&jhRoom){await update(jhR("cgState"),{phase:"waiting"});return}

    const isOnline=(jhScreen==="on-play"&&jhRoom);
    if(a==="shield-open"&&jhLocal){jhLocal.shieldOpen=false;window.CHIF_SFX?.play("soft");jhRender();return}

    if(a==="tap-card"){
      const cid=btn.dataset.cid;if(!cid)return;
      const st=isOnline?jhOnState:jhLocal;
      if(!st)return;
      const need=(st.phase==="pick3"&&st.isBonus)?2:1;
      const idx=jhSelCards.indexOf(cid);
      if(idx>=0){jhSelCards.splice(idx,1)}
      else{
        if(need===1)jhSelCards=[cid];
        else{if(jhSelCards.length>=2)jhSelCards.shift();jhSelCards.push(cid)}
      }
      window.CHIF_SFX?.play("soft");
      jhRender();return;
    }

    if(a==="flush"){
      if(isOnline){await jhOnSendAction({type:"flush"});jhSelCards=[];window.CHIF_SFX?.play("swoosh");return}
      if(jhLocal){
        const L=jhLocal;
        const pid=L.isAi?"p0":(L.phase==="pick2"?L.players[L.judgeIdx].id:L.turnQueue[L.turnPos]);
        if(L.flushed[pid])return;
        (L.hands[pid]||[]).forEach(c=>L.discard.push(c));
        let fresh=jhDrawCards(L.deck,L.discard,7);
        if(L.isBonus&&pid!==L.players[L.judgeIdx].id)fresh=jhEnsurePlayableBonusHand(fresh,L.deck,L.discard,L.customCards);
        L.hands[pid]=fresh;L.flushed[pid]=true;jhSelCards=[];
        window.CHIF_SFX?.play("swoosh");catShowToast("♻️ Fresh 7 cards dealt!");
        jhRender();
      }
      return;
    }

    if(a==="lock-p2"){
      const cid=jhSelCards[0];if(!cid)return;
      jhSelCards=[];
      if(isOnline){await jhOnSendAction({type:"pick2",cardId:cid});window.CHIF_SFX?.play("pkFlip");return}
      if(jhLocal){
        const L=jhLocal,judge=L.players[L.judgeIdx],h=L.hands[judge.id];
        const ix=h.indexOf(cid);if(ix>=0)h.splice(ix,1);
        const card=jhGetCard(cid,L.customCards);
        if(card&&card.red){
          if(L.panel1)L.discard.push(L.panel1);
          L.isBonus=true;L.panel1="";L.panel2="";L.bonusPanel3=cid;
          L.players.forEach(p=>{if(p.id!==judge.id)L.hands[p.id]=jhEnsurePlayableBonusHand(L.hands[p.id],L.deck,L.discard,L.customCards)});
          window.CHIF_SFX?.play("alarm");
        }else{
          L.panel2=cid;window.CHIF_SFX?.play("pkFlip");
        }
        L.phase="pick3";
        jhLocalPrepPickers();
        jhRender();
      }
      return;
    }

    if(a==="lock-p3"){
      const cards=[...jhSelCards];
      if(!cards.length)return;
      jhSelCards=[];
      if(isOnline){await jhOnSendAction({type:"submit",cards});window.CHIF_SFX?.play("pkFlip");return}
      if(jhLocal){
        const L=jhLocal;
        const pid=L.isAi?"p0":L.turnQueue[L.turnPos];
        const h=L.hands[pid]||[];
        cards.forEach(c=>{const i=h.indexOf(c);if(i>=0)h.splice(i,1)});
        L.subs[pid]=cards;
        window.CHIF_SFX?.play("pkFlip");
        L.turnPos++;
        if(L.turnPos>=L.turnQueue.length)jhLocalStartJudging();
        else{if(!L.isAi)L.shieldOpen=true;jhRender()}
      }
      return;
    }

    if(a==="j-step"||a==="j-go"){
      const list=isOnline?(jhOnState.shuffledSubs||[]):(jhLocal?.shuffledSubs||[]);
      if(!list.length)return;
      if(a==="j-step")jhJudgeIdx=(jhJudgeIdx+(+btn.dataset.d||1)+list.length)%list.length;
      else jhJudgeIdx=Math.max(0,Math.min(list.length-1,+btn.dataset.i||0));
      window.CHIF_SFX?.play("soft");
      if(isOnline&&jhOnState.judgeUid===H.uid)jhOnSendAction({type:"preview",idx:jhJudgeIdx});
      jhRender();return;
    }

    if(a==="crown-cur"){
      const list=isOnline?(jhOnState.shuffledSubs||[]):(jhLocal?.shuffledSubs||[]);
      const cur=list[jhJudgeIdx];if(!cur)return;
      if(isOnline){await jhOnSendAction({type:"crown",winPid:cur.pid});return}
      if(jhLocal){jhLocalCrownWinner(cur.pid);return}
    }

    if(a==="vote-cur"&&isOnline){
      const cur=(jhOnState.shuffledSubs||[])[jhJudgeIdx];
      if(!cur||cur.pid===H.uid)return;
      await jhOnSendAction({type:"vote",targetPid:cur.pid});
      window.CHIF_SFX?.play("soft");
      return;
    }

    if(a==="next-round"){
      if(isOnline){await jhOnSendAction({type:"next"});return}
      if(jhLocal){
        jhLocal.round++;
        jhLocal.judgeIdx=(jhLocal.judgeIdx+1)%jhLocal.players.length;
        jhLocalBeginRound();
      }
    }
  }catch(err){
    jhErr=err?.message||String(err);
    jhRender();
  }
},true);




  return {
    id: "jokinghazard",
    kind: "jh",
    title: "Joking Hazard",
    open: jhOpenGame,
    onSync: async (code, isHost) => { jhRoom = code; jhHost = isHost; return jhOnSync(code, isHost); },
    stopAll: jhStopAll,
    render: jhRender,
    getScreen: () => jhScreen,
    getRoom: () => jhRoom,
    isHost: () => jhHost,
    retrySync: () => { if(jhRoom && jhSyncErr){ jhSyncErr = false; jhOnSync(jhRoom, jhHost); return true; } return false; },
    getOfflineActivity: () => (jhScreen && jhScreen !== "hub") ? { status: "offline_game", gameName: "Joking Hazard", room: "" } : null,
    extractTournamentResult: (ctx, h) => {
      if(jhRoom && jhOnState?.phase === "finished"){
        const sp = Object.keys(jhOnPlayers || {}).map(id => ({ name: jhOnPlayers[id]?.name || "Player", score: +(jhOnState.scores?.[id] || 0) })).sort((a, b) => b.score - a.score);
        return h.scoreRes("jh:" + jhRoom + ":" + (jhOnState.round || 1), sp);
      }
      return null;
    }
  };

}
