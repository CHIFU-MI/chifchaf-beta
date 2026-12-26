/* ============================================================================
   CHIFCHAF Lazy Game Module — truthordare (Phase 13 · v239)
   Loaded on demand via CHIF.loader.load('truthordare')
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

let todSyncErr=false;
// =========================================================================
// TRUTH OR DARE — PASS & PLAY JUICY / SPICY / CHAOS PARTY GAME
// =========================================================================
const TOD_KEY="chif_tod_cfg_v1";
const TOD_SQUAD=["Sohrab","Amelia","Ethan","Hannah","Soham","Harry","Mya","Alex","Owain"];
const TOD_COLORS=["#ffd54a","#ff6b8b","#72dcb5","#5cd1ff","#c9a7ff","#ff9f43","#a3e635","#f472b6","#38bdf8","#fb923c"];
const TOD_PACKS=[
  {id:"juicy",ico:"🔥",name:"Juicy & Tea",desc:"Confessions, group secrets, hot takes & bold dares",c:"#ff6b8b",bg1:"#5c183c",glow:"rgba(255,107,139,.28)"},
  {id:"spicy",ico:"🌶️",name:"Spicy & Flirty",desc:"Cheeky tension, crushes, bold compliments & flirty dares",c:"#f472b6",bg1:"#611548",glow:"rgba(244,114,182,.28)"},
  {id:"chaos",ico:"😈",name:"Chaos & Wild",desc:"Accents, impressions, dramatic dares & unhinged stories",c:"#c084fc",bg1:"#431c6e",glow:"rgba(192,132,252,.28)"},
  {id:"drinks",ico:"🥂",name:"Nights Out",desc:"Pre-drinks, pub chaos, 3am texts & Spoons confessions",c:"#fbbf24",bg1:"#5e3812",glow:"rgba(251,191,36,.28)"},
  {id:"chill",ico:"😇",name:"Warm-Up",desc:"Easy laughs, funny embarrassments & chill icebreakers",c:"#5eead4",bg1:"#134e4a",glow:"rgba(94,234,212,.26)"}
];

const TOD_TRUTHS={
  juicy:[
    "Who in this room do you think has the most chaotic secrets they haven't told the group yet?",
    "What is the pettiest reason you have ever stopped talking to someone or unfollowed them?",
    "Be brutally honest: who here would you trust the LEAST to keep a massive secret for 24 hours?",
    "What is the biggest lie you have ever told to get out of plans with friends?",
    "Have you ever lurked so far back on someone's Instagram or TikTok that you accidentally liked a post from years ago? Who was it?",
    "What was your genuine first impression of {OTHER} compared to what you think of them now?",
    "If everyone in this room had their Notes app leaked on a projector right now, who is going straight to jail?",
    "Who in this room gives the absolute worst relationship advice — and why?",
    "Have you ever pretended to like a gift, meal, or outfit from someone in this room? Spill it.",
    "What is the most embarrassing thing you have ever searched on Google or TikTok recently?",
    "If you had to delete one person in this room from the group chat for a week for peace and quiet, who is getting benched?",
    "Who here is the biggest hypocrite when they give advice vs what they actually do?",
    "Have you ever read someone's messages over their shoulder without them knowing? What did you see?",
    "What is an opinion you hold about someone's ex (yours or a friend's) that you've kept quiet about?",
    "Who in this room is most likely to ghost the entire group chat the second they get a new partner?",
    "What is the shadiest thing you have ever done that nobody in this room knows about?",
    "Be honest: have you ever muted a group chat that includes people sitting in this room?",
    "Who here would survive the longest — and who would fold first — if you all got arrested together on a night out?",
    "What is a compliment you secretly love getting that you pretend not to care about?",
    "Have you ever screenshot a conversation with someone in this room to send to someone else? Confess!",
    "What is the worst excuse you've ever used to cancel a date or leave one early?",
    "Who in this room thinks they're the funniest vs who ACTUALLY is the funniest?",
    "Have you ever faked being ill to skip work, uni, or a social plan? What did you do instead?",
    "What is the most unhinged thing currently sitting in your camera roll's Hidden or Recently Deleted folder?",
    "If you had to swap lives with one person in this room for a whole month, who are you picking and why?"
  ],
  spicy:[
    "Who in this room has the best 'rizz' — and who has the most painful negative rizz?",
    "What is your biggest instant ick that has actually ruined a crush for you on the spot?",
    "Have you ever had a crush on someone you definitely shouldn't have (a friend's ex, a coworker, a tutor)? Tell the story.",
    "What is the boldest or cringiest pickup line or DM you have ever sent — or fallen for?",
    "Between everyone in this room, who would you pick as your wingman on a night out and who would accidentally sabotage you?",
    "Have you ever gone back to someone you swore to the group you were 100% done with?",
    "What is one green flag that instantly makes someone way more attractive to you?",
    "Have you ever been caught staring at someone or got caught checking out your crush? What happened?",
    "What is the most romantic or unhinged thing you have ever done to impress someone you liked?",
    "Be honest: have you ever stayed up way too late stalking a crush's playlists, following list, or tagged photos?",
    "What is the fastest you have ever caught feelings for someone — and did it crash and burn?",
    "Who in this room is the biggest flirt without even realising they're doing it?",
    "Have you ever kissed someone and immediately regretted it the next morning?",
    "What is your most toxic dating trait that you're slightly too comfortable admitting?",
    "Have you ever texted someone 'accidentally' on purpose just to get their attention?",
    "What is the most awkward date you have ever been on from start to finish?",
    "If {OTHER} had to set you up on a blind date tomorrow, how much would you trust their taste out of 10?",
    "Have you ever had a situationship that lasted way longer than it had any right to? How long?",
    "What is a petty thing you secretly look for when you first meet someone you're interested in?",
    "Have you ever lied about your body count, dating history, or how over your ex you really were?",
    "Who in this room is most likely to fall in love with a stranger they spoke to for 10 minutes in a smoking area?",
    "What is the bravest romantic move you've ever made — did it pay off?"
  ],
  chaos:[
    "What is the dumbest thing you have ever believed as a kid — or embarrassingly recently as an adult?",
    "What is the weirdest habit you have when you're completely alone that nobody knows about?",
    "Tell the group about the worst time you tried to look cool and instantly humiliated yourself.",
    "Have you ever broken something expensive, blamed someone else (or walked away), and never confessed?",
    "What is the strangest dream you've ever had involving someone in this room?",
    "If your life right now was a reality TV show, what would the episode title be?",
    "What is the most ridiculous argument you have ever started — and refused to back down from even when you knew you were wrong?",
    "Have you ever accidentally sent a risky text or voice note to the completely wrong person or family chat?",
    "What is the weirdest food combination you genuinely enjoy that would disgust everyone here?",
    "If you had to fight one person in this room in a bouncy castle for £1,000, who are you challenging?",
    "What is the most chaotic impulse purchase you've made after midnight?",
    "Have you ever pretended to recognise someone for an entire conversation because you forgot their name?",
    "What is a rule or law you broke as a teenager that your parents STILL don't know about?",
    "If you were invisible for 2 hours, what is the pettiest thing you'd actually do?",
    "What is the worst haircut or fashion phase you went through that you thought looked incredible at the time?",
    "Have you ever laughed at the worst possible serious moment? Tell us the full story.",
    "Which celebrity or fictional character do you delusionally think you could pull?",
    "What is one skill you claim to be great at that you are secretly bang average at?"
  ],
  drinks:[
    "What is the most unhinged 2am message you have ever sent after a few drinks?",
    "Tell the story of the night out you still wake up cringing about to this day.",
    "Who in this room is the absolute worst influence once the drinks start flowing?",
    "Have you ever done an Irish goodbye (vanished without telling anyone) and left your mates wondering where you went?",
    "What is the strangest place you have ever fallen asleep after a night out?",
    "What is the worst hangover fear you've ever woken up to — and what actually happened the night before?",
    "Have you ever spent a truly disgusting amount of money on a night out and refused to open your banking app for days?",
    "Who in this room turns into a completely different person after three drinks?",
    "What is your most chaotic takeaway order at 3am that you don't regret at all?",
    "Have you ever been kicked out of — or refused entry to — a pub, bar, or club? Why?",
    "Be honest: who here is the biggest lightweight, and who thinks they can handle way more than they actually can?",
    "Have you ever lost your phone, keys, wallet, or a shoe on a night out? How did you get it back?",
    "What is the funniest promise you've made to a stranger in a club bathroom or pub queue?",
    "If the group got stranded in a random UK town at 3am with £20 left, who is taking charge and who is crying?",
    "Have you ever pre-drank so hard you didn't even make it to the actual venue?",
    "What is the boldest thing you've only ever had the confidence to say after a few pints?",
    "Who in this room is guaranteed to suggest 'just one more' and turn a quiet pint into a 4am mission?",
    "Have you ever lied to the group about how sober you were while clearly hanging on by a thread?"
  ],
  chill:[
    "What is your most controversial food or film opinion that makes everyone argue with you?",
    "What is the funniest thing that has happened to you this year so far?",
    "What song do you secretly scream-sing in the shower or car when nobody is around?",
    "Who in this room would you pick as your teammate on a quiz show — and who is sitting on the bench?",
    "What is the worst gift you have ever received and had to smile through opening?",
    "If you could teleport anywhere in the world for 24 hours right now with {OTHER}, where are you taking them?",
    "What is one TV show, YouTuber, or guilty-pleasure hobby you'd be mildly embarrassed to put on a dating profile?",
    "What is your weirdest ick about everyday life (not dating)?",
    "Which person in this room would be the worst roommate — and why?",
    "What is the dumbest injury you have ever given yourself?",
    "If you won £50,000 tomorrow but had to spend it all in 48 hours without saving a penny, what's the shopping list?",
    "What is a compliment about {OTHER} you've thought before but never actually said out loud?",
    "What was your most embarrassing childhood nickname?",
    "If everyone here entered a talent show tomorrow, what would your act be?",
    "What is the longest you've ever binge-watched a show in one sitting?"
  ]
};

const TOD_DARES={
  juicy:[
    {t:"Show the group the last 3 things in your Instagram, TikTok, or YouTube search history — no deleting!"},
    {t:"Let {OTHER} look through your camera roll for 15 seconds (main album only, no Hidden folder).",sec:15},
    {t:"Read aloud the last 3 messages you sent in your most active chat (excluding this group)."},
    {t:"Rank everyone in this room from 'most likely to become rich' to 'most likely to forget to pay rent' out loud."},
    {t:"Let the group pick ONE word and you must text it right now with zero context to the 4th person in your recent messages."},
    {t:"Show your screen time for the past 7 days and defend your #1 most-used app like a lawyer in court.",sec:25},
    {t:"Give a brutally honest 1-sentence roast of {OTHER}, immediately followed by a genuine hype-up compliment."},
    {t:"Open your Notes app and read out the 3rd note from the top verbatim (skip passwords/bank info)."},
    {t:"Call someone not in this room (or leave a voice note) and ask them a completely deadpan weird question chosen by the group."},
    {t:"Let {OTHER} choose your lock screen wallpaper or profile photo for the next 20 minutes."},
    {t:"Reveal your most-played song on Spotify/Apple Music right now and play 10 seconds of it out loud."},
    {t:"Do an impression of {OTHER} when they're annoyed or telling a story — the group votes if it's accurate."},
    {t:"Show the oldest selfie still on your phone and explain the lore behind it."},
    {t:"Let the person to your left compose a totally harmless 1-line Instagram story or Snap caption — or take the forfeit."},
    {t:"Name your honest top 3 people in this room to be stuck in a lift with for 6 hours — and who you'd dread."},
    {t:"Send a voice note to a friend outside this room saying 'I have to tell you something wild tomorrow' and nothing else."},
    {t:"Confess one petty habit of the group chat out loud while keeping a 100% serious newsreader voice."},
    {t:"Let {OTHER} pick any contact in your phone and you have to explain how you met them in 15 seconds.",sec:15},
    {t:"Show the last meme or TikTok you sent to someone and explain why you thought it was funny."},
    {t:"Give {OTHER} a brutal 10-second job interview for the role of 'Your Best Friend'.",sec:20},
    {t:"Read the last message you received from a family member in the most dramatic movie-trailer voice possible."},
    {t:"Point at the person here who is most likely to go viral for the wrong reason and explain the exact headline."}
  ],
  spicy:[
    {t:"Hold unbroken eye contact with {OTHER} for 20 seconds without smiling or blinking first.",sec:20},
    {t:"Deliver your absolute best (or worst) smooth pickup line to {OTHER} with full dramatic confidence."},
    {t:"Give {OTHER} a genuinely poetic, overly romantic 15-second compliment like you're in a period drama.",sec:15},
    {t:"Serenade {OTHER} with 15 seconds of a dramatic love ballad — full hand gestures required.",sec:15},
    {t:"Let {OTHER} rate your best 'flirty photo pose' — strike 3 poses right now like a magazine shoot."},
    {t:"Recreate a cheesy rom-com confession scene with {OTHER} for 20 seconds — no laughing!",sec:20},
    {t:"Text your crush, partner, or a friend the group approves: 'Quick question — what's my best quality?' and read the reply when it lands."},
    {t:"Sit next to {OTHER} and hype them up like their personal red-carpet paparazzi for 20 seconds.",sec:20},
    {t:"Whisper a completely ridiculous fake secret into {OTHER}'s ear as seductively as possible while everyone watches."},
    {t:"Do a slow-motion dramatic hair flip and wink at {OTHER} from across the room — the group scores it out of 10."},
    {t:"Invent a spicy fake dating-app bio for {OTHER} out loud on the spot (must include 2 red flags and 1 green flag)."},
    {t:"Hold hands with {OTHER} and maintain serious eye contact while you both sing Happy Birthday in slow motion."},
    {t:"Act out your go-to 'trying to look attractive across the bar' face for 10 full seconds.",sec:10},
    {t:"Give a passionate 20-second pitch on why {OTHER} is the ultimate catch on Hinge.",sec:20},
    {t:"Compliment every single person in the room in under 25 seconds — no repeating the same adjective!",sec:25},
    {t:"Do your best sultry movie-villain voice and tell the group your evil plan for the rest of tonight."},
    {t:"Let {OTHER} pick a love song — you have to lip-sync the chorus to them with maximum passion.",sec:20},
    {t:"Bow down on one knee and give {OTHER} an absurdly dramatic fake proposal using the nearest random object as a ring."},
    {t:"Describe your ideal first date in 20 seconds using only dramatic whispers.",sec:20},
    {t:"Rate your own rizz out of 10, then let {OTHER} immediately give the group's brutally honest counter-score."}
  ],
  chaos:[
    {t:"Speak in a thick posh British royal accent until your next turn — break character and take a forfeit!"},
    {t:"Give a 30-second impassioned TED Talk on a completely random object {OTHER} points at right now.",sec:30},
    {t:"Do 15 squats while naming a different UK supermarket, pub, or snack on every single rep.",sec:30},
    {t:"Keep a completely straight face while everyone in the room tries to make you laugh for 25 seconds.",sec:25},
    {t:"Do your absolute best impression of a sports commentator narrating {OTHER} drinking or walking across the room.",sec:20},
    {t:"Talk without closing your mouth properly (ventriloquist mode) for the next 30 seconds.",sec:30},
    {t:"Walk across the room like a runway supermodel, strike 3 ridiculous poses, and walk back with full attitude."},
    {t:"Hold a plank for 30 seconds while answering rapid-fire trivia from the group.",sec:30},
    {t:"Sing everything you say instead of speaking normally until your next turn!"},
    {t:"Do an Oscar-worthy 20-second acceptance speech thanking your phone charger, your takeaway driver, and {OTHER}.",sec:20},
    {t:"Act out an entire 20-second action movie fight scene in extreme slow motion by yourself.",sec:20},
    {t:"Balance an object chosen by {OTHER} on your head for 25 seconds while walking in a circle.",sec:25},
    {t:"Do your worst impression of a famous celebrity — if nobody guesses who it is in 15 seconds, take the forfeit!",sec:15},
    {t:"Let the group invent a ridiculous 3-word catchphrase you MUST slip naturally into your next 3 sentences."},
    {t:"Beatbox or hum a club banger for 15 seconds while {OTHER} has to freestyle dance to it.",sec:15},
    {t:"Do a 20-second dramatic weather forecast predicting how chaotic the rest of tonight is going to get.",sec:20},
    {t:"Stand up and act like a posh waiter taking everyone's fake 5-star restaurant order in the room."},
    {t:"Try to lick your own elbow with 100% genuine effort for 10 seconds while everyone films or watches.",sec:10},
    {t:"Invent a dramatic conspiracy theory about why {OTHER} is actually an undercover spy — 25 seconds, go!",sec:25},
    {t:"Swap one accessory (hat, glasses, jacket, or watch) with {OTHER} and wear it proudly for the next 2 rounds."},
    {t:"Freeze like a museum statue in whatever ridiculous pose {OTHER} puts you in for 20 seconds.",sec:20},
    {t:"Narrate your own movements out loud in the 3rd person ('Alex reaches for the drink...') until your next turn."},
    {t:"Do 10 star jumps while shouting your own name like a WWE wrestler entering the ring.",sec:20},
    {t:"Attempt a 15-second freestyle rap about the people in this room — zero pausing allowed!",sec:15}
  ],
  drinks:[
    {t:"Give a royal pub toast to the entire group — everyone must raise their glass and cheer at the end!"},
    {t:"Take a sip of your drink without using your hands (or while standing on one leg for 15 seconds).",sec:15},
    {t:"Pick two people in this room — they have to race to finish a big sip or rock-paper-scissors for a forfeit."},
    {t:"Act out your exact 3am kebabs-and-chips walk home after a massive night out for 15 seconds.",sec:15},
    {t:"Let {OTHER} pour or top up your next mixer/sip (sensible amount!) — no complaining allowed."},
    {t:"Do your best nightclub bouncer impression and interrogate {OTHER} on why they shouldn't be turned away at the door.",sec:20},
    {t:"Name 6 pubs, bars, or drinks in 10 seconds — hesitate or repeat and take the forfeit!",sec:10},
    {t:"Become the official 'Drink Police' until your next turn: anyone who says 'like' or 'literally' takes a sip!"},
    {t:"Mimic the exact dance move you always pull out when Mr Brightside comes on at 1am for 15 seconds.",sec:15},
    {t:"Deliver a 20-second TripAdvisor 1-star review of the last chaotic night out you had.",sec:20},
    {t:"Play a sudden round of Rock-Paper-Scissors with {OTHER} — the loser takes the forfeit!"},
    {t:"Hold your drink pinky-out like British aristocracy every single time you sip for the next 3 rounds."},
    {t:"Give a 15-second motivational halftime speech to the group about surviving tonight.",sec:15},
    {t:"Pick your 'Night-Out Twin' in this room — whenever you take a sip for the next 2 rounds, they have to copy you!"},
    {t:"Pretend you're ordering a complicated round of 5 drinks at a loud club bar by shouting over imaginary bass.",sec:15},
    {t:"Let the group vote on your 'Pub Nickname' — you must answer to it for the rest of the game."},
    {t:"Do a 15-second silent disco dance with zero music while everyone watches in dead silence.",sec:15},
    {t:"Confess your go-to hangover cure like you're selling it on a late-night shopping channel.",sec:20}
  ],
  chill:[
    {t:"Give {OTHER} the most over-the-top, enthusiastic handshake or high-five routine you can invent on the spot."},
    {t:"Name 5 capital cities in 10 seconds — hesitate and take the forfeit!",sec:10},
    {t:"Say the alphabet backwards from Z to P in under 15 seconds.",sec:15},
    {t:"Do your best animal impression chosen by {OTHER} for 10 seconds.",sec:10},
    {t:"Show the group your go-to photo smile vs your 'forced family photo' smile."},
    {t:"Keep both thumbs up and talk like an overly excited YouTuber for the next 25 seconds.",sec:25},
    {t:"Name a movie for every letter of your own first name in 20 seconds!",sec:20},
    {t:"Try to whistle or hum a song chosen by {OTHER} — if the group can't guess it in 15s, you take the forfeit.",sec:15},
    {t:"Give everyone in the room a unique superhero name based on their personality right now."},
    {t:"Stand on one leg with your eyes closed for 15 seconds without wobbling.",sec:15},
    {t:"Tell a 15-second joke — if literally nobody laughs, take a mini forfeit!",sec:15},
    {t:"Speak only in questions for the next 20 seconds while {OTHER} chats to you.",sec:20},
    {t:"Draw an imaginary portrait of {OTHER} in the air and dramatically describe every detail.",sec:15},
    {t:"Spell {OTHER}'s name backwards out loud without pausing — mess up and take the forfeit!"},
    {t:"Give a 15-second movie trailer voiceover for the story of how this friend group met.",sec:15}
  ]
};

const TOD_FORFEITS_DRINK=[
  "Take 2 big sips of your drink — no backing out!",
  "Finish half of what's left in your glass (sensibly!) and bow to the group.",
  "Take a big sip AND let {OTHER} pick whether you get Truth or Dare next turn.",
  "Take 2 sips while holding unbroken eye contact with {OTHER}.",
  "Take a sip pinky-out AND speak in a posh accent until your next turn.",
  "Take 3 small sips and give {OTHER} a massive compliment.",
  "Cheers the whole room, take 2 sips, and accept your Chicken badge with pride!"
];
const TOD_FORFEITS_SOBER=[
  "Do 12 squats right now while everyone counts out loud!",
  "Hold a wall-sit or plank for 20 seconds — no quitting!",
  "Speak in an over-the-top posh British accent until your next turn.",
  "Let {OTHER} choose whether you MUST do Truth or Dare on your very next turn.",
  "Give a 15-second dramatic apology speech to the room for chickening out.",
  "Keep your hands on your head until your next turn comes around.",
  "Do 10 star jumps and declare yourself 'Official Chicken of the Round'!"
];

let todScreen="",todErr="",todCustomOpen=false,todScoresOpen=false,todPacksOpen=false;
let todCfg=(()=>{
  try{
    const s=JSON.parse(localStorage.getItem(TOD_KEY)||"{}");
    const players=Array.isArray(s.players)&&s.players.length?s.players.map(x=>String(x||"").trim()).filter(Boolean):["Player 1","Player 2","Player 3"];
    const packs=Array.isArray(s.packs)&&s.packs.length?s.packs:["juicy","spicy","chaos","drinks"];
    const custom=Array.isArray(s.custom)?s.custom.filter(x=>x&&x.text&&(x.type==="truth"||x.type==="dare")):[];
    return {
      players,
      packs,
      pickMode:s.pickMode==="order"?"order":"spin",
      drinksOn:s.drinksOn!==false,
      antiChicken:s.antiChicken!==false,
      custom
    };
  }catch(_){
    return {players:["Player 1","Player 2","Player 3"],packs:["juicy","spicy","chaos","drinks"],pickMode:"spin",drinksOn:true,antiChicken:true,custom:[]};
  }
})();

// Offline state
let todState=null;
let todSpinTimer=null,todFateTimer=null,todClockTimer=null;
let todCustomType="truth";

// Online state (Firebase rooms/{code}/todState, todAction, todCustom)
let todRoom="",todHost=false,todMeta={},todOnState={},todOnPlayers={},todOnCustom={},todJoinCode="",todUn=[];
let todLastAction=null,todProcessingSeq=0,todOnSpinTimer=null,todOnTickTimer=null,todOnSpinHi=0,todOnSpinKey="";
const todR=p=>ref(db,"rooms/"+todRoom+"/"+p);
const todOnIds=()=>Object.keys(todOnPlayers||{}).sort((a,b)=>(todOnPlayers[a]?.joined||0)-(todOnPlayers[b]?.joined||0)||a.localeCompare(b));

function todSaveCfg(){try{localStorage.setItem(TOD_KEY,JSON.stringify(todCfg))}catch(_){}}
function todStopTimers(){
  if(todSpinTimer){clearTimeout(todSpinTimer);todSpinTimer=null}
  if(todFateTimer){clearTimeout(todFateTimer);todFateTimer=null}
  if(todClockTimer){clearInterval(todClockTimer);todClockTimer=null}
  if(todOnSpinTimer){clearTimeout(todOnSpinTimer);todOnSpinTimer=null}
  if(todOnTickTimer){clearInterval(todOnTickTimer);todOnTickTimer=null}
}
function todStopOnline(){
  todUn.forEach(u=>{try{u()}catch(_){}});
  todUn=[];
  if(todUn.action){try{todUn.action()}catch(_){};todUn.action=null}
  todStopTimers();
  todRoom="";todHost=false;todMeta={};todOnState={};todOnPlayers={};todOnCustom={};
  todLastAction=null;todProcessingSeq=0;todOnSpinKey="";todSyncErr=false;
}
function todMain(){
  clearSession();
  todStopOnline();
  todScreen="";todErr="";todCustomOpen=false;todScoresOpen=false;todPacksOpen=false;
  if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();
  else CHIF.nav.goHome();
}
function todExit(){todMain()}
function todOpen(){
  todStopTimers();
  todErr="";todCustomOpen=false;todScoresOpen=false;todPacksOpen=false;
  if(todRoom){todScreen=todOnState.phase&&todOnState.phase!=="waiting"?"on-game":"on-lobby";todRender();return}
  todScreen="hub";
  todRender();
}
function todPackCounts(pid){
  const t=(TOD_TRUTHS[pid]||[]).length;
  const d=(TOD_DARES[pid]||[]).length;
  return {t,d,all:t+d};
}
function todPoolFor(type,packsList,customList){
  const out=[];
  const activePacks=Array.isArray(packsList)&&packsList.length?packsList:["juicy"];
  activePacks.forEach(pid=>{
    const packObj=TOD_PACKS.find(p=>p.id===pid)||{id:pid,ico:"🔥",name:pid};
    if(type==="truth"){
      (TOD_TRUTHS[pid]||[]).forEach((txt,idx)=>out.push({id:"t:"+pid+":"+idx,type:"truth",pack:packObj,text:txt,sec:0}));
    }else{
      (TOD_DARES[pid]||[]).forEach((obj,idx)=>out.push({id:"d:"+pid+":"+idx,type:"dare",pack:packObj,text:obj.t,sec:obj.sec||0}));
    }
  });
  (customList||[]).forEach((c,idx)=>{
    if(c&&c.type===type&&c.text){
      out.push({id:"c:"+type+":"+(c.id||idx),type,pack:{id:"custom",ico:"✨",name:c.by?("Custom · "+c.by):"Custom Deck"},text:c.text,sec:0});
    }
  });
  return out;
}
function todActivePool(type){return todPoolFor(type,todCfg.packs,todCfg.custom)}
function todOnCustomList(){
  return Object.entries(todOnCustom||{}).map(([id,v])=>({id,...(v||{})})).filter(c=>c&&c.text&&(c.type==="truth"||c.type==="dare")).sort((a,b)=>(b.ts||0)-(a.ts||0));
}
function todCleanPlayers(){
  return todCfg.players.map((p,i)=>String(p||"").trim()||("Player "+(i+1)));
}
function todPickOther(activeIdx,avoidIdx=-1){
  const ps=todState.players;
  if(ps.length<=1)return {idx:-1,name:"the person next to you"};
  let cands=[];
  for(let i=0;i<ps.length;i++){if(i!==activeIdx&&i!==avoidIdx)cands.push(i)}
  if(!cands.length){for(let i=0;i<ps.length;i++){if(i!==activeIdx)cands.push(i)}}
  const pick=cands[Math.random()*cands.length|0];
  return {idx:pick,name:ps[pick]};
}
function todFormatPrompt(raw,otherName){
  const trRaw=(typeof chifTr==="function")?chifTr(raw):raw;
  const safe=esc(trRaw);
  const badge='<span class="tod-mention">'+esc(otherName||"someone here")+'</span>';
  return safe.replace(/\{OTHER\}/g,badge);
}

// ---------- OFFLINE PASS & PLAY ENGINE ----------
function todNewSession(){
  todStopTimers();
  const ps=todCleanPlayers();
  if(ps.length<2){todErr="Add at least 2 players to start Truth or Dare.";todRender();return}
  if(!todCfg.packs.length&&!(todCfg.custom&&todCfg.custom.length)){
    todCfg.packs=["juicy"];todSaveCfg();
  }
  const stats={};
  ps.forEach((_,i)=>{stats[i]={pts:0,truths:0,dares:0,chickens:0,streak:0,bestStreak:0,truthRow:0}});
  todState={
    players:ps,
    round:1,
    activeIdx:0,
    phase:todCfg.pickMode==="spin"?"spin":"choose",
    spinHi:-1,
    spinning:false,
    fateRolling:false,
    fateLabel:"TRUTH",
    fateBonus:false,
    bag:ps.map((_,i)=>i),
    seen:{truth:new Set(),dare:new Set()},
    card:null,
    otherIdx:-1,
    otherName:"",
    swapped:false,
    forfeitText:"",
    timer:{total:0,left:0,running:false,done:false},
    stats
  };
  todErr="";
  todScreen="play";
  todRender();
  if(todState.phase==="spin")todStartSpin();
}
function todStartSpin(){
  if(!todState||todState.spinning)return;
  todStopTimers();
  const n=todState.players.length;
  if(!todState.bag.length)todState.bag=todState.players.map((_,i)=>i);
  let pool=todState.bag.filter(i=>i!==todState.activeIdx||todState.round===1);
  if(!pool.length)pool=[...todState.bag];
  const winner=pool[Math.random()*pool.length|0];
  todState.bag=todState.bag.filter(i=>i!==winner);
  todState.phase="spin";
  todState.spinning=true;
  todState.spinHi=Math.random()*n|0;
  todRender();
  const steps=14+(Math.random()*6|0);
  let k=0;
  const tick=()=>{
    if(!todState||todScreen!=="play")return;
    k++;
    if(k<steps){
      todState.spinHi=(todState.spinHi+1)%n;
      if(window.CHIF_SFX)window.CHIF_SFX.play("diceTick");
      todRender();
      const delay=55+Math.round(Math.pow(k/steps,2.3)*250);
      todSpinTimer=setTimeout(tick,delay);
    }else{
      todState.spinHi=winner;
      todState.activeIdx=winner;
      todState.spinning=false;
      if(window.CHIF_SFX)window.CHIF_SFX.play("dramaticReveal");
      if(navigator.vibrate)try{navigator.vibrate([40,30,70])}catch(_){}
      todRender();
      todSpinTimer=setTimeout(()=>{
        if(!todState||todScreen!=="play")return;
        todState.phase="choose";
        todRender();
      },720);
    }
  };
  todSpinTimer=setTimeout(tick,70);
}
function todDrawCard(type,isFateBonus=false,isSwap=false){
  if(!todState)return;
  todStopTimers();
  const pool=todActivePool(type);
  if(!pool.length){
    todErr="No "+(type==="truth"?"Truths":"Dares")+" in your selected packs — enable at least one pack!";
    todRender();return;
  }
  const seen=todState.seen[type];
  let avail=pool.filter(x=>!seen.has(x.id)&&(!todState.card||x.id!==todState.card.id));
  if(typeof chifPreferTranslated==="function")avail=chifPreferTranslated(avail,x=>x.text);
  if(!avail.length){
    seen.clear();
    catShowToast("♻️ Reshuffled all "+(type==="truth"?"Truths":"Dares")+"!");
    avail=pool.filter(x=>!todState.card||x.id!==todState.card.id);
    if(!avail.length)avail=pool;
  }
  const picked=avail[Math.random()*avail.length|0];
  seen.add(picked.id);
  const oth=todPickOther(todState.activeIdx);
  todState.card=picked;
  todState.otherIdx=oth.idx;
  todState.otherName=oth.name;
  todState.fateBonus=isSwap?todState.fateBonus:isFateBonus;
  todState.swapped=isSwap?true:false;
  todState.phase="card";
  todState.timer={total:picked.sec||0,left:picked.sec||0,running:false,done:false};
  todErr="";
  if(window.CHIF_SFX)window.CHIF_SFX.play(type==="dare"?"dramaticReveal":"cardFlip");
  if(navigator.vibrate)try{navigator.vibrate(type==="dare"?[50,30,60]:35)}catch(_){}
  todRender();
}
function todStartFate(){
  if(!todState||todState.fateRolling)return;
  todStopTimers();
  const st=todState.stats[todState.activeIdx];
  const mustDare=todCfg.antiChicken&&st.truthRow>=2;
  const target=mustDare?"dare":(Math.random()<0.5?"truth":"dare");
  todState.fateRolling=true;
  todState.fateLabel="TRUTH";
  todRender();
  let k=0,total=11;
  const flip=()=>{
    if(!todState||todScreen!=="play")return;
    k++;
    if(k<total){
      todState.fateLabel=k%2===0?"TRUTH":"DARE";
      if(window.CHIF_SFX)window.CHIF_SFX.play("diceTick");
      todRender();
      todFateTimer=setTimeout(flip,65+k*22);
    }else{
      todState.fateRolling=false;
      todDrawCard(target,true,false);
    }
  };
  todFateTimer=setTimeout(flip,70);
}
function todToggleTimer(){
  if(!todState||!todState.timer.total)return;
  if(todState.timer.running){
    todState.timer.running=false;
    if(todClockTimer){clearInterval(todClockTimer);todClockTimer=null}
    todRender();
    return;
  }
  if(todState.timer.left<=0){todState.timer.left=todState.timer.total;todState.timer.done=false}
  todState.timer.running=true;
  todRender();
  if(todClockTimer)clearInterval(todClockTimer);
  todClockTimer=setInterval(()=>{
    if(!todState||todScreen!=="play"||!todState.timer.running){clearInterval(todClockTimer);todClockTimer=null;return}
    todState.timer.left=Math.max(0,todState.timer.left-1);
    const clk=document.getElementById("tod-clk"),bar=document.getElementById("tod-tbar");
    if(clk)clk.textContent=todState.timer.left+"s";
    if(bar)bar.style.width=Math.round((todState.timer.left/todState.timer.total)*100)+"%";
    if(todState.timer.left<=3&&todState.timer.left>0&&window.CHIF_SFX)window.CHIF_SFX.play("countdown",todState.timer.left===1?1:0);
    if(todState.timer.left<=0){
      todState.timer.running=false;todState.timer.done=true;
      clearInterval(todClockTimer);todClockTimer=null;
      if(window.CHIF_SFX)window.CHIF_SFX.play("alarm");
      if(navigator.vibrate)try{navigator.vibrate([160,80,160])}catch(_){}
      todRender();
    }
  },1000);
}
function todCompleteCard(){
  if(!todState||!todState.card)return;
  todStopTimers();
  const st=todState.stats[todState.activeIdx];
  const isDare=todState.card.type==="dare";
  const pts=(isDare?2:1)+(todState.fateBonus?1:0);
  st.pts+=pts;
  if(isDare){st.dares++;st.truthRow=0}
  else{st.truths++;st.truthRow++}
  st.streak++;
  if(st.streak>st.bestStreak)st.bestStreak=st.streak;
  if(window.CHIF_SFX)window.CHIF_SFX.play("win");
  catShowToast("+"+pts+" pt"+(pts>1?"s":"")+" for "+todState.players[todState.activeIdx]+"!");
  todNextTurn();
}
function todChickenOut(){
  if(!todState||!todState.card)return;
  todStopTimers();
  const st=todState.stats[todState.activeIdx];
  st.chickens++;
  st.streak=0;
  st.truthRow=0;
  const list=todCfg.drinksOn?TOD_FORFEITS_DRINK:TOD_FORFEITS_SOBER;
  const raw=list[Math.random()*list.length|0];
  const oth=todPickOther(todState.activeIdx);
  todState.otherIdx=oth.idx;
  todState.otherName=oth.name;
  todState.forfeitText=raw;
  todState.phase="forfeit";
  if(window.CHIF_SFX)window.CHIF_SFX.play("lose");
  if(navigator.vibrate)try{navigator.vibrate([120,60,120])}catch(_){}
  todRender();
}
function todNextTurn(){
  if(!todState)return;
  todStopTimers();
  todState.round++;
  todState.card=null;
  todState.fateBonus=false;
  todState.swapped=false;
  todState.forfeitText="";
  todState.timer={total:0,left:0,running:false,done:false};
  if(todCfg.pickMode==="spin"){
    todStartSpin();
  }else{
    todState.activeIdx=(todState.activeIdx+1)%todState.players.length;
    todState.phase="choose";
    todRender();
  }
}

// ---------- ONLINE MULTIPLAYER ENGINE (FIREBASE SYNCED) ----------
async function todOnSync(code,isHost){
  todStopOnline();
  todRoom=code;todHost=isHost;todErr="";todScoresOpen=false;todPacksOpen=false;todCustomOpen=false;
  todUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="todOnline"){todMain();return}
    todMeta=s.val()||{};
    queueDraw("tod",todRender);
  },e=>{todErr="Room settings sync failed: "+e.message;queueDraw("tod",todRender)}));
  todUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    todOnPlayers=chifActivePlayersMap(s.val());
    queueDraw("tod",todRender);
  },e=>{todErr="Player list sync failed: "+e.message;queueDraw("tod",todRender)}));
  todUn.push(onValue(ref(db,"rooms/"+code+"/todCustom"),s=>{
    todOnCustom=s.val()||{};
    queueDraw("tod",todRender);
  },()=>{}));
  todUn.action=onValue(ref(db,"rooms/"+code+"/todAction"),s=>{
    todLastAction=s.val()||null;
    if(todLastAction&&todRoom)chifFailoverRun("tod:"+code,todLastAction.byUid===H.uid,todHost,()=>todOnCheckHostAction());
  },e=>console.warn("todAction listener",e));
  todUn.push(onValue(ref(db,"rooms/"+code+"/todState"),s=>{
    if(!s.exists()){todScreen="on-lobby";queueDraw("tod",todRender);return}
    const prev=todOnState||{};
    const st=s.val()||{};
    todOnState=st;
    if(st.phase==="closed"){
      remove(ref(db,"rooms/"+code+"/players/"+H.uid)).catch(()=>{}).finally(()=>{if(todRoom===code)todMain()});
      return;
    }
    if(st.phase==="waiting"){
      if(todOnSpinTimer){clearTimeout(todOnSpinTimer);todOnSpinTimer=null}
      if(todOnTickTimer){clearInterval(todOnTickTimer);todOnTickTimer=null}
      todScreen="on-lobby";
      queueDraw("tod",todRender);
      return;
    }
    todScreen="on-game";
    // Audio feedback on phase transitions
    if(st.card&&(!prev.card||prev.card.ts!==st.card.ts)){
      if(window.CHIF_SFX)window.CHIF_SFX.play(st.card.type==="dare"?"dramaticReveal":"cardFlip");
      if(navigator.vibrate)try{navigator.vibrate(st.card.type==="dare"?[50,30,60]:35)}catch(_){}
    }else if(st.phase==="forfeit"&&prev.phase!=="forfeit"){
      if(window.CHIF_SFX)window.CHIF_SFX.play("lose");
      if(navigator.vibrate)try{navigator.vibrate([120,60,120])}catch(_){}
    }
    todOnSyncAnimTimers();
    if(isHost)todOnCheckHostAction();
    queueDraw("tod",todRender);
  },e=>{todSyncErr=true;todErr="Game sync failed: "+e.message;queueDraw("tod",todRender)}));
}

function todOnSyncAnimTimers(){
  if(todOnSpinTimer){clearTimeout(todOnSpinTimer);todOnSpinTimer=null}
  if(todOnTickTimer){clearInterval(todOnTickTimer);todOnTickTimer=null}
  const st=todOnState||{};
  if(st.phase==="spin"&&st.spinUntil){
    const key=(st.round||0)+":"+(st.spinUntil||0);
    const ids=todOnIds();
    const rem=st.spinUntil-Date.now();
    if(rem>40&&ids.length){
      if(todOnSpinKey!==key){todOnSpinKey=key;todOnSpinHi=Math.random()*ids.length|0}
      const step=()=>{
        if(!todRoom||todScreen!=="on-game"||todOnState.phase!=="spin")return;
        const left=(todOnState.spinUntil||0)-Date.now();
        const list=todOnIds();
        if(left>180&&list.length){
          todOnSpinHi=(todOnSpinHi+1)%list.length;
          if(window.CHIF_SFX)window.CHIF_SFX.play("diceTick");
          todRender();
          const d=left<520?195:left<950?125:80;
          todOnSpinTimer=setTimeout(step,d);
        }else{
          const winIdx=Math.max(0,list.indexOf(todOnState.activeUid));
          todOnSpinHi=winIdx;
          if(window.CHIF_SFX)window.CHIF_SFX.play("dramaticReveal");
          todRender();
          if(todHost){
            todOnSpinTimer=setTimeout(()=>{
              if(todHost&&todRoom&&todOnState.phase==="spin"&&todOnState.round===st.round){
                update(todR("todState"),{phase:"choose"}).catch(()=>{});
              }
            },560);
          }
        }
      };
      todOnSpinTimer=setTimeout(step,75);
    }else if(todHost){
      update(todR("todState"),{phase:"choose"}).catch(()=>{});
    }
  }
  if(st.phase==="card"&&st.timer&&st.timer.running&&st.timer.endsAt){
    let firedAlarm=false;
    todOnTickTimer=setInterval(()=>{
      if(!todRoom||todScreen!=="on-game"||!todOnState.timer||!todOnState.timer.running){
        clearInterval(todOnTickTimer);todOnTickTimer=null;return;
      }
      const left=Math.max(0,Math.ceil((todOnState.timer.endsAt-Date.now())/1000));
      const clk=document.getElementById("tod-clk"),bar=document.getElementById("tod-tbar");
      if(clk){
        clk.textContent=left<=0?"TIME!":left+"s";
        clk.classList.toggle("done",left<=0);
      }
      if(bar&&todOnState.timer.total>0){
        bar.style.width=Math.round((left/todOnState.timer.total)*100)+"%";
      }
      if(left<=3&&left>0&&window.CHIF_SFX)window.CHIF_SFX.play("countdown",left===1?1:0);
      if(left<=0&&!firedAlarm){
        firedAlarm=true;
        clearInterval(todOnTickTimer);todOnTickTimer=null;
        if(window.CHIF_SFX)window.CHIF_SFX.play("alarm");
        if(navigator.vibrate)try{navigator.vibrate([160,80,160])}catch(_){}
        if(todHost){
          update(todR("todState"),{timer:{total:todOnState.timer.total,left:0,running:false,done:true,endsAt:0}}).catch(()=>{});
        }else{
          todRender();
        }
      }
    },320);
  }
}

async function todOnCreate(){
  if(!H.uid)throw Error("Firebase is still signing in.");
  const p=await getProfile();
  let code=CHIF.utils.roomCode();
  while((await get(ref(db,"rooms/"+code+"/meta"))).exists())code=CHIF.utils.roomCode();
  const meta={
    hostUid:H.uid,
    gameType:"todOnline",
    packs:todCfg.packs.length?[...todCfg.packs]:["juicy","spicy","chaos","drinks"],
    pickMode:todCfg.pickMode==="order"?"order":"spin",
    drinksOn:todCfg.drinksOn!==false,
    antiChicken:todCfg.antiChicken!==false
  };
  try{
    await set(ref(db,"rooms/"+code+"/meta"),meta);
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    await set(ref(db,"rooms/"+code+"/todState"),{hostUid:H.uid,phase:"waiting",actionSeq:0});
  }catch(e){
    todRoom="";todHost=false;
    if(/permission/i.test(e?.message||"")){
      throw Error("Permission denied — publish Firebase_database_rules_v13.txt in Firebase Console → Realtime Database → Rules, then try again.");
    }
    throw e;
  }
  todRoom=code;todHost=true;
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("todOnline",code,true,p);
  await todOnSync(code,true);
}

async function todOnJoin(){
  const code=(document.getElementById("tod-code")?.value||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  return await chifSmartDirectJoin(code,"todOnline");
  const p=await getProfile();
  if(code.length!==7)throw Error("Enter the 7-character room code.");
  const m=await get(ref(db,"rooms/"+code+"/meta"));
  if(!m.exists()||m.val()?.gameType!=="todOnline")throw Error("That Truth or Dare room was not found.");
  todRoom=code;
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  let st;
  try{st=await get(ref(db,"rooms/"+code+"/todState"))}catch(e){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));todRoom="";throw e}
  if(st.val()?.phase==="closed"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));todRoom="";throw Error("That room has closed.")}
  todHost=false;
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("todOnline",code,false,p);
  await todOnSync(code,false);
}

async function todOnStartGame(){
  if(!todHost||!todRoom)return;
  const ids=todOnIds();
  if(ids.length<2)throw Error("Need at least 2 players in the lobby to start.");
  const stats={};
  ids.forEach(id=>{stats[id]={pts:0,truths:0,dares:0,chickens:0,streak:0,bestStreak:0,truthRow:0}});
  const spinMode=(todMeta.pickMode||"spin")==="spin";
  let bag=[...ids];
  let firstUid=ids[0];
  if(spinMode){
    firstUid=bag[Math.random()*bag.length|0];
    bag=bag.filter(x=>x!==firstUid);
  }
  await remove(todR("todAction")).catch(()=>{});
  await set(todR("todState"),{
    hostUid:H.uid,
    phase:spinMode?"spin":"choose",
    round:1,
    activeUid:firstUid,
    spinUntil:spinMode?Date.now()+1700:0,
    bag,
    seenTruth:[],
    seenDare:[],
    card:null,
    otherUid:"",
    otherName:"",
    fateBonus:false,
    swapped:false,
    forfeitText:"",
    timer:{total:0,left:0,running:false,done:false,endsAt:0},
    stats,
    actionSeq:1
  });
}

async function todOnReturnLobby(){
  if(!todHost||!todRoom)return;
  await remove(todR("todAction")).catch(()=>{});
  await set(todR("todState"),{hostUid:H.uid,phase:"waiting",actionSeq:0});
}

async function todOnLeave(){
  if(todRoom){
    if(todHost)await update(todR("todState"),{phase:"closed"}).catch(()=>{});
    stopPresence();
    await remove(ref(db,"rooms/"+todRoom+"/players/"+H.uid)).catch(()=>{});
  }
  todMain();
}

let todDirectDenied=false;
async function todOnSendAction(kind,extra={}){
  if(!todRoom||!todOnState||todOnState.phase==="waiting")return;
  const seq=+todOnState.actionSeq||1;
  const act={seq,kind,byUid:H.uid,ts:Date.now(),...extra};
  if((!todDirectDenied||todHost)&&todProcessingSeq!==seq){
    const prev=todLastAction;todLastAction=act;
    try{const ok=await todOnCheckHostAction(true);if(ok)return}
    catch(e){if(chifIsPermErr(e))todDirectDenied=true}
    finally{if(todLastAction===act)todLastAction=prev}
  }
  await set(todR("todAction"),act);
}

function todOnPickOtherUid(activeUid,avoidUid=""){
  const ids=todOnIds();
  let cands=ids.filter(id=>id!==activeUid&&id!==avoidUid);
  if(!cands.length)cands=ids.filter(id=>id!==activeUid);
  if(!cands.length)return {uid:"",name:"someone here"};
  const pick=cands[Math.random()*cands.length|0];
  return {uid:pick,name:todOnPlayers[pick]?.name||"someone here"};
}

async function todOnCheckHostAction(isDirect=false){
  if(!todRoom||!todOnState||todOnState.phase==="waiting"||!todLastAction)return false;
  const act=todLastAction;
  const seq=+todOnState.actionSeq||1;
  if(!act||+act.seq!==seq)return false;
  const isAllowed=act.byUid===todOnState.activeUid||act.byUid===H.uid;
  if(!isAllowed)return false;
  if(todProcessingSeq===seq)return false;
  todProcessingSeq=seq;
  try{
    const st=(todOnState&&todOnState.phase&&todOnState.phase!=="waiting"&&+todOnState.actionSeq===seq)?todOnState:((await get(todR("todState"))).val()||{});
    if(!st.phase||st.phase==="waiting"||+st.actionSeq!==seq)return;
    const ids=todOnIds();
    const stats={...(st.stats||{})};
    ids.forEach(id=>{if(!stats[id])stats[id]={pts:0,truths:0,dares:0,chickens:0,streak:0,bestStreak:0,truthRow:0}});
    const aUid=st.activeUid&&todOnPlayers[st.activeUid]?st.activeUid:ids[0];
    const aStat={...(stats[aUid]||{pts:0,truths:0,dares:0,chickens:0,streak:0,bestStreak:0,truthRow:0})};
    const packs=Array.isArray(todMeta.packs)&&todMeta.packs.length?todMeta.packs:["juicy"];
    const customList=todOnCustomList();
    let seenTruth=Array.isArray(st.seenTruth)?[...st.seenTruth]:[];
    let seenDare=Array.isArray(st.seenDare)?[...st.seenDare]:[];

    const drawFor=(type,isFate,isSwap)=>{
      const pool=todPoolFor(type,packs,customList);
      if(!pool.length)return null;
      const seenArr=type==="truth"?seenTruth:seenDare;
      const seenSet=new Set(seenArr);
      let avail=pool.filter(x=>!seenSet.has(x.id)&&(!st.card||x.id!==st.card.id));
      if(!avail.length){
        if(type==="truth")seenTruth=[];else seenDare=[];
        avail=pool.filter(x=>!st.card||x.id!==st.card.id);
        if(!avail.length)avail=pool;
      }
      const picked=avail[Math.random()*avail.length|0];
      if(type==="truth")seenTruth.push(picked.id);else seenDare.push(picked.id);
      const oth=todOnPickOtherUid(aUid);
      return {
        phase:"card",
        seenTruth,seenDare,
        card:{id:picked.id,type:picked.type,pack:picked.pack,text:picked.text,sec:picked.sec||0,ts:Date.now()},
        otherUid:oth.uid,
        otherName:oth.name,
        fateBonus:isSwap?Boolean(st.fateBonus):Boolean(isFate),
        swapped:Boolean(isSwap),
        forfeitText:"",
        timer:{total:picked.sec||0,left:picked.sec||0,running:false,done:false,endsAt:0},
        stats,
        actionSeq:seq+1
      };
    };

    const advanceTurn=()=>{
      const spinMode=(todMeta.pickMode||"spin")==="spin";
      let bag=Array.isArray(st.bag)?st.bag.filter(x=>ids.includes(x)):[];
      let nextUid=ids[0];
      if(spinMode){
        if(!bag.length)bag=[...ids];
        let pool=bag.filter(x=>x!==aUid);
        if(!pool.length)pool=[...bag];
        nextUid=pool[Math.random()*pool.length|0];
        bag=bag.filter(x=>x!==nextUid);
      }else{
        const curIdx=Math.max(0,ids.indexOf(aUid));
        nextUid=ids[(curIdx+1)%ids.length];
      }
      return {
        phase:spinMode?"spin":"choose",
        round:(+st.round||1)+1,
        activeUid:nextUid,
        spinUntil:spinMode?Date.now()+1700:0,
        bag,
        card:null,
        otherUid:"",
        otherName:"",
        fateBonus:false,
        swapped:false,
        forfeitText:"",
        timer:{total:0,left:0,running:false,done:false,endsAt:0},
        stats,
        actionSeq:seq+1
      };
    };

    let patch=null;
    if(act.kind==="pick-truth"&&st.phase==="choose"){
      if(!(todMeta.antiChicken!==false&&aStat.truthRow>=2))patch=drawFor("truth",false,false);
    }else if(act.kind==="pick-dare"&&st.phase==="choose"){
      patch=drawFor("dare",false,false);
    }else if(act.kind==="fate"&&st.phase==="choose"){
      const mustDare=todMeta.antiChicken!==false&&aStat.truthRow>=2;
      const t=mustDare?"dare":(Math.random()<0.5?"truth":"dare");
      patch=drawFor(t,true,false);
    }else if(act.kind==="swap-card"&&st.phase==="card"&&st.card&&!st.swapped){
      patch=drawFor(st.card.type,st.fateBonus,true);
    }else if(act.kind==="reroll-other"&&st.phase==="card"){
      const oth=todOnPickOtherUid(aUid,st.otherUid||"");
      patch={otherUid:oth.uid,otherName:oth.name,actionSeq:seq+1};
    }else if(act.kind==="timer-toggle"&&st.phase==="card"&&st.timer&&st.timer.total>0){
      const tm=st.timer;
      if(tm.running){
        const left=Math.max(0,Math.ceil(((tm.endsAt||0)-Date.now())/1000));
        patch={timer:{total:tm.total,left,running:false,done:left<=0,endsAt:0},actionSeq:seq+1};
      }else{
        const base=tm.left>0?tm.left:tm.total;
        patch={timer:{total:tm.total,left:base,running:true,done:false,endsAt:Date.now()+base*1000},actionSeq:seq+1};
      }
    }else if(act.kind==="timer-reset"&&st.phase==="card"&&st.timer&&st.timer.total>0){
      patch={timer:{total:st.timer.total,left:st.timer.total,running:false,done:false,endsAt:0},actionSeq:seq+1};
    }else if(act.kind==="done"&&st.phase==="card"&&st.card){
      const isDare=st.card.type==="dare";
      const pts=(isDare?2:1)+(st.fateBonus?1:0);
      aStat.pts+=pts;
      if(isDare){aStat.dares++;aStat.truthRow=0}
      else{aStat.truths++;aStat.truthRow++}
      aStat.streak++;
      if(aStat.streak>aStat.bestStreak)aStat.bestStreak=aStat.streak;
      stats[aUid]=aStat;
      patch=advanceTurn();
    }else if(act.kind==="chicken"&&st.phase==="card"&&st.card){
      aStat.chickens++;aStat.streak=0;aStat.truthRow=0;
      stats[aUid]=aStat;
      const list=todMeta.drinksOn!==false?TOD_FORFEITS_DRINK:TOD_FORFEITS_SOBER;
      const raw=list[Math.random()*list.length|0];
      const oth=todOnPickOtherUid(aUid);
      patch={
        phase:"forfeit",
        forfeitText:raw,
        otherUid:oth.uid,
        otherName:oth.name,
        timer:{total:0,left:0,running:false,done:false,endsAt:0},
        stats,
        actionSeq:seq+1
      };
    }else if(act.kind==="next-turn"&&st.phase==="forfeit"){
      patch=advanceTurn();
    }else if(act.kind==="jump-p"&&act.byUid===H.uid&&act.targetUid&&todOnPlayers[act.targetUid]){
      patch={
        phase:"choose",
        activeUid:act.targetUid,
        card:null,
        fateBonus:false,
        swapped:false,
        forfeitText:"",
        timer:{total:0,left:0,running:false,done:false,endsAt:0},
        actionSeq:seq+1
      };
    }

    if(patch){
      await remove(todR("todAction")).catch(()=>{});
      await update(todR("todState"),patch);
    }
  }catch(err){
    console.warn("todOnCheckHostAction error",err);
  }finally{
    todProcessingSeq=0;
  }
}

// ---------- SHARED MODALS (SCORES, CUSTOM DECK, LIVE PACKS) ----------
function todScoresModalHtml(isOnline){
  let rows=[];
  if(isOnline){
    const ids=todOnIds(),stMap=todOnState.stats||{};
    rows=ids.map((id,idx)=>({
      key:id,idx,nm:todOnPlayers[id]?.name||"Player",photo:todOnPlayers[id]?.photo||"",
      ...(stMap[id]||{pts:0,truths:0,dares:0,chickens:0,streak:0,bestStreak:0})
    })).sort((a,b)=>b.pts-a.pts||b.dares-a.dares);
  }else if(todState){
    rows=todState.players.map((nm,i)=>({key:i,idx:i,nm,photo:"",...todState.stats[i]})).sort((a,b)=>b.pts-a.pts||b.dares-a.dares);
  }
  if(!rows.length)return "";
  const mvp=rows[0];
  const daredevil=[...rows].sort((a,b)=>b.dares-a.dares||b.pts-a.pts)[0];
  const tea=[...rows].sort((a,b)=>b.truths-a.truths||b.pts-a.pts)[0];
  const chicken=[...rows].sort((a,b)=>b.chickens-a.chickens)[0];
  const awards='<div class="tod-awards-grid">'
    +'<div class="tod-award"><span>👑</span><small>Fearless MVP</small><b>'+esc(mvp.pts>0?mvp.nm:"—")+'</b><em>'+mvp.pts+' pts</em></div>'
    +'<div class="tod-award"><span>🔥</span><small>Daredevil</small><b>'+esc(daredevil.dares>0?daredevil.nm:"—")+'</b><em>'+daredevil.dares+' dares</em></div>'
    +'<div class="tod-award"><span>💎</span><small>Tea Spiller</small><b>'+esc(tea.truths>0?tea.nm:"—")+'</b><em>'+tea.truths+' truths</em></div>'
    +'<div class="tod-award"><span>🐔</span><small>Biggest Chicken</small><b>'+esc(chicken.chickens>0?chicken.nm:"Nobody yet!")+'</b><em>'+chicken.chickens+' forfeits</em></div>'
    +'</div>';
  const list=rows.map((r,pos)=>'<div class="idg-score-row" style="padding:9px 11px">'
    +(r.photo?'<img class="idg-avatar" style="width:38px;height:38px;border-radius:10px" src="'+esc(r.photo)+'" alt="">':'<span class="tod-ppill-av" style="background:'+TOD_COLORS[r.idx%TOD_COLORS.length]+'">'+(pos+1)+'</span>')
    +'<div style="min-width:0;flex:1"><b style="display:block;overflow-wrap:anywhere">'+esc(r.nm)+'</b>'
    +'<small class="dim">💎 '+r.truths+' · 🔥 '+r.dares+' · 🐔 '+r.chickens+(r.bestStreak>1?' · ⚡ '+r.bestStreak+' streak':'')+'</small></div>'
    +'<span class="idg-score-num">'+r.pts+'</span></div>').join("");
  return '<div class="idg-modal" data-tod="close-scores"><div class="idg-modal-box" onclick="event.stopPropagation()">'
    +'<div class="row" style="margin:0 0 8px"><h2 style="font-size:21px">🏆 Truth or Dare Scores</h2><span style="flex:1"></span><button type="button" class="ib" data-tod="close-scores" aria-label="Close">✕</button></div>'
    +'<p class="idg-small" style="margin:0 0 8px">Truth = +1 pt · Dare = +2 pts · Fate Decides = +1 bonus pt</p>'
    +awards+list
    +'<div class="sr-spin-row2" style="margin-top:12px">'
    +(isOnline?(todHost?'<button type="button" class="btn ghost" style="margin:0" data-tod="on-lobby">⚙️ Lobby</button>':'<button type="button" class="btn ghost" style="margin:0" data-tod="on-leave">Leave Room</button>'):'<button type="button" class="btn ghost" style="margin:0" data-tod="back-setup">⚙️ Setup</button>')
    +'<button type="button" class="btn" style="margin:0" data-tod="close-scores">Keep Playing</button>'
    +'</div></div></div>';
}

function todCustomModalHtml(isOnline){
  const list=isOnline?todOnCustomList():(todCfg.custom||[]);
  const rows=list.length?list.map((c,i)=>'<div class="tod-custom-row">'
    +'<span class="tod-custom-tag '+(c.type==="truth"?"t":"d")+'">'+(c.type==="truth"?"Truth":"Dare")+'</span>'
    +'<div style="flex:1;min-width:0"><span style="display:block;font-size:13.5px;overflow-wrap:anywhere">'+esc(c.text)+'</span>'
    +(c.by?'<small class="dim" style="font-size:11px">by '+esc(c.by)+'</small>':'')+'</div>'
    +((!isOnline||todHost||c.byUid===H.uid)?'<button type="button" class="chip" style="padding:4px 9px;font-size:12px" data-tod="'+(isOnline?'on-del-custom':'del-custom')+'" data-i="'+(isOnline?esc(c.id):i)+'">✕</button>':'')
    +'</div>').join(""):'<p class="idg-small" style="text-align:center;margin:10px 0">No custom prompts yet. Add inside jokes below — use {OTHER} to tag a random player!</p>';
  return '<div class="idg-modal" data-tod="close-custom"><div class="idg-modal-box" onclick="event.stopPropagation()">'
    +'<div class="row" style="margin:0 0 8px"><h2 style="font-size:21px">✨ '+(isOnline?'Room Custom Prompts':'Custom Prompts')+' ('+list.length+')</h2><span style="flex:1"></span><button type="button" class="ib" data-tod="close-custom" aria-label="Close">✕</button></div>'
    +'<p class="idg-small" style="margin:0 0 8px">Tip: write <b style="color:#ffe36a">{OTHER}</b> anywhere to auto-insert another player’s name!</p>'
    +'<div class="chips" style="margin-bottom:8px">'
    +'<button type="button" class="chip '+(todCustomType==="truth"?"on":"")+'" data-tod="ctype" data-v="truth">💎 Truth</button>'
    +'<button type="button" class="chip '+(todCustomType==="dare"?"on":"")+'" data-tod="ctype" data-v="dare">🔥 Dare</button>'
    +'</div>'
    +'<textarea id="tod-custom-in" class="nhie-prompt-box" style="min-height:82px;margin-top:0" maxlength="220" placeholder="'+(todCustomType==="truth"?"e.g. What’s the most unhinged thing {OTHER} has ever done?":"e.g. Do your best impression of {OTHER} for 15 seconds!")+'"></textarea>'
    +'<button type="button" class="btn" style="margin:8px 0 12px" data-tod="'+(isOnline?'on-add-custom':'add-custom')+'">+ Add Custom '+(todCustomType==="truth"?"Truth":"Dare")+'</button>'
    +'<div style="max-height:36vh;overflow:auto">'+rows+'</div>'
    +'<button type="button" class="btn ghost" style="margin-top:10px" data-tod="close-custom">Done</button>'
    +'</div></div>';
}

function todPacksModalHtml(isOnline){
  const activePacks=isOnline?(Array.isArray(todMeta.packs)&&todMeta.packs.length?todMeta.packs:["juicy"]):todCfg.packs;
  const drinksOn=isOnline?todMeta.drinksOn!==false:todCfg.drinksOn;
  const antiChicken=isOnline?todMeta.antiChicken!==false:todCfg.antiChicken;
  const canEdit=!isOnline||todHost;
  const famOnly=typeof chifIsFamilySafe==="function"&&chifIsFamilySafe();
  const grid=(famOnly?TOD_PACKS.filter(p=>p.id==="chill"):TOD_PACKS).map(p=>{
    const on=activePacks.includes(p.id),cnt=todPackCounts(p.id);
    return '<button type="button" class="tod-pack-btn '+(on?"on":"")+'" style="--pc:'+p.c+';--pbg1:'+p.bg1+';--pglow:'+p.glow+'" data-tod="'+(isOnline?'on-toggle-pack':'toggle-pack')+'" data-v="'+p.id+'" '+(canEdit?'':'disabled')+'>'
      +'<b>'+p.ico+' '+esc(p.name)+'</b><small>'+esc(p.desc)+'</small>'
      +'<span class="tod-pack-cnt">'+cnt.t+'T · '+cnt.d+'D</span></button>';
  }).join("");
  return '<div class="idg-modal" data-tod="close-packs"><div class="idg-modal-box" onclick="event.stopPropagation()">'
    +'<div class="row" style="margin:0 0 8px"><h2 style="font-size:21px">🌶️ Live Pack Mix</h2><span style="flex:1"></span><button type="button" class="ib" data-tod="close-packs" aria-label="Close">✕</button></div>'
    +'<p class="idg-small" style="margin:0 0 10px">'+(canEdit?'Switch vibes mid-game anytime — changes apply on the very next card!':'Active room packs set by the host.')+'</p>'
    +'<div class="tod-pack-grid">'+grid+'</div>'
    +'<div class="tod-toggles" style="margin-top:12px">'
    +'<button type="button" class="chip '+(drinksOn?"on":"")+'" data-tod="'+(isOnline?'on-toggle-drinks':'toggle-drinks')+'" '+(canEdit?'':'disabled')+'>🥂 Drink Forfeits: '+(drinksOn?"On":"Off")+'</button>'
    +'<button type="button" class="chip '+(antiChicken?"on":"")+'" data-tod="'+(isOnline?'on-toggle-chicken':'toggle-chicken')+'" '+(canEdit?'':'disabled')+'>🐔 Max 2 Truths Rule: '+(antiChicken?"On":"Off")+'</button>'
    +'</div>'
    +'<button type="button" class="btn" style="margin-top:12px" data-tod="close-packs">Back to Game</button>'
    +'</div></div>';
}

// ---------- MASTER RENDERER (HUB · OFFLINE · ONLINE) ----------
function todRender(){
  if(typeof chifIsFamilySafe==="function"&&chifIsFamilySafe()){if(todCfg&&Array.isArray(todCfg.packs))todCfg.packs=["chill"];}
  if(!todScreen)return;
  const artThumb=window.CHIF_ART&&window.CHIF_ART.isReady("truthOrDare")
    ?('<div class="tod-hero-thumb">'+window.CHIF_ART.imgHtml("truthOrDare","","Truth or Dare")+'</div>')
    :'<div class="tod-hero-thumb" style="display:grid;place-items:center;font-size:36px">🔥</div>';

  // 1. MODE HUB (Offline Pass & Play + Online Multiplayer)
  if(todScreen==="hub"){
    const totalT=Object.values(TOD_TRUTHS).reduce((s,a)=>s+a.length,0);
    const totalD=Object.values(TOD_DARES).reduce((s,a)=>s+a.length,0);
    renderToApp("tod:hub",
      '<div class="row b-page-head"><button type="button" class="ib" data-tod="exit" aria-label="Back">‹</button><h2>🔥 Truth or Dare</h2><span style="flex:1"></span><button type="button" class="chip" data-tod="exit">⌂ Main menu</button></div>'
      +'<main class="b-flow">'
      +'<div class="tod-hero">'+artThumb+'<div class="tod-hero-copy"><small>'+totalT+' TRUTHS · '+totalD+' DARES · 5 PACKS</small><b>Spill the Tea or Take the Dare</b><p>Juicy confessions, spicy dares, spin-the-victim picker, timed dares, forfeits &amp; MVP awards.</p></div></div>'
      +(todErr?'<div class="idg-error">'+esc(todErr)+'</div>':'')
      +'<div class="cg-mode-grid">'
      +'<button type="button" class="tod-hub-btn m-off" data-tod="open-offline"><span class="cg-m-ico">📱</span><div><b>Offline · Pass &amp; Play</b><small>Play on 1 phone with zero internet — add up to 16 players, mix packs &amp; spin.</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'<button type="button" class="tod-hub-btn m-on" data-tod="open-online"><span class="cg-m-ico">🌐</span><div><b>Online Multiplayer</b><small>Everyone joins on their own phone with a 7-character room code, live spin &amp; shared custom prompts.</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'</div>'
      +'<div class="sec"><h3><span>✨ What’s packed inside</span><span>'+(totalT+totalD)+' prompts</span></h3>'
      +'<p class="idg-small" style="margin:0;line-height:1.45">🔥 <b>Juicy &amp; Tea</b> · 🌶️ <b>Spicy &amp; Flirty</b> · 😈 <b>Chaos &amp; Wild</b> · 🥂 <b>Nights Out</b> · 😇 <b>Warm-Up</b> — plus 52 built-in timed dares, live <b style="color:#ffe36a">{OTHER}</b> name tags, Let Fate Decide bonus points, and custom inside-joke decks.</p>'
      +'</div>'
      +'</main>'
      +'<p class="idg-small" style="text-align:center">Truth or Dare · Offline &amp; Online · '+BUILD+'</p>'
    );
    return;
  }

  // 2. OFFLINE SETUP
  if(todScreen==="setup"){
    const tPool=todActivePool("truth").length,dPool=todActivePool("dare").length;
    const packGrid=TOD_PACKS.map(p=>{
      const on=todCfg.packs.includes(p.id),cnt=todPackCounts(p.id);
      return '<button type="button" class="tod-pack-btn '+(on?"on":"")+'" style="--pc:'+p.c+';--pbg1:'+p.bg1+';--pglow:'+p.glow+'" data-tod="toggle-pack" data-v="'+p.id+'">'
        +'<b>'+p.ico+' '+esc(p.name)+'</b><small>'+esc(p.desc)+'</small>'
        +'<span class="tod-pack-cnt">'+cnt.t+'T · '+cnt.d+'D</span></button>';
    }).join("");
    const pRows=todCfg.players.map((nm,i)=>'<div class="row">'
      +'<span class="tod-ppill-av" style="width:36px;height:36px;border-radius:11px;background:'+TOD_COLORS[i%TOD_COLORS.length]+'">'+(i+1)+'</span>'
      +'<input type="text" data-tod-p="'+i+'" value="'+esc(nm)+'" placeholder="Player '+(i+1)+'" maxlength="20">'
      +'<button type="button" class="ib" data-tod="del-p" data-i="'+i+'" '+(todCfg.players.length<=2?"disabled":"")+' aria-label="Remove">✕</button>'
      +'</div>').join("");

    renderToApp("tod:setup",
      '<div class="row b-page-head"><button type="button" class="ib" data-tod="back-hub" aria-label="Back">‹</button><h2>📱 Truth or Dare · Offline</h2><span style="flex:1"></span><button type="button" class="chip" data-tod="exit">⌂</button></div>'
      +'<main class="b-flow">'
      +'<div class="tod-hero">'+artThumb+'<div class="tod-hero-copy"><small>OFFLINE · PASS &amp; PLAY · 1 PHONE</small><b>Works 100% Offline</b><p>Pick your vibe packs, load the squad, and pass the phone around — no signal needed.</p></div></div>'
      +(todErr?'<div class="idg-error">'+esc(todErr)+'</div>':'')
      +'<div class="sec"><h3><span>1. Pick your vibe packs</span><span>'+tPool+'T · '+dPool+'D active</span></h3>'
      +'<div class="tod-pack-grid">'+packGrid+'</div>'
      +'<div class="sr-pool-note"><span>Custom deck: <strong>'+(todCfg.custom||[]).length+' prompt'+((todCfg.custom||[]).length===1?"":"s")+'</strong></span><a data-tod="open-custom" style="color:#ffe36a;font-weight:850;cursor:pointer">✨ Add custom →</a></div>'
      +'</div>'
      +'<div class="sec"><h3><span>2. Game rules</span><span>1 Phone</span></h3>'
      +'<div class="tod-toggles">'
      +'<button type="button" class="chip '+(todCfg.pickMode==="spin"?"on":"")+'" data-tod="mode" data-v="spin">🍾 Spin Picker</button>'
      +'<button type="button" class="chip '+(todCfg.pickMode==="order"?"on":"")+'" data-tod="mode" data-v="order">🔄 Turn Order</button>'
      +'<button type="button" class="chip '+(todCfg.drinksOn?"on":"")+'" data-tod="toggle-drinks">🥂 Drink Forfeits: '+(todCfg.drinksOn?"On":"Off")+'</button>'
      +'<button type="button" class="chip '+(todCfg.antiChicken?"on":"")+'" data-tod="toggle-chicken">🐔 Max 2 Truths: '+(todCfg.antiChicken?"On":"Off")+'</button>'
      +'</div></div>'
      +'<div class="sec"><h3><span>3. Players ('+todCfg.players.length+')</span><a data-tod="load-squad" style="color:#ffe36a;font-weight:850;cursor:pointer">⚡ Load Squad</a></h3>'
      +pRows
      +'<div class="chips" style="margin-top:8px">'
      +'<button type="button" class="chip" data-tod="add-p" '+(todCfg.players.length>=16?"disabled":"")+'>+ Add player</button>'
      +'<button type="button" class="chip" data-tod="shuffle-p">🔀 Shuffle order</button>'
      +'</div></div>'
      +'<button type="button" class="btn" data-tod="start">🔥 Start Offline Game</button>'
      +'</main>'
      +'<p class="idg-small" style="text-align:center">Truth or Dare · Offline Pass &amp; Play · '+BUILD+'</p>'
      +(todCustomOpen?todCustomModalHtml(false):"")
    );
    return;
  }

  // 3. OFFLINE PLAY
  if(todScreen==="play"&&todState){
    const ps=todState.players,ai=todState.activeIdx,st=todState.stats[ai];
    const strip=ps.map((nm,i)=>{
      const s=todState.stats[i];
      const cls=todState.phase==="spin"&&todState.spinHi===i?"spinning":(i===ai?"active":"");
      return '<button type="button" class="tod-ppill '+cls+'" data-tod="jump-p" data-i="'+i+'">'
        +'<span class="tod-ppill-av" style="background:'+TOD_COLORS[i%TOD_COLORS.length]+'">'+esc(nm.slice(0,1).toUpperCase())+'</span>'
        +'<span><b>'+esc(nm)+'</b><small>'+s.pts+' pts'+(s.streak>=2?' · 🔥'+s.streak:'')+'</small></span></button>';
    }).join("");

    let stageHtml="";
    if(todState.phase==="spin"){
      const hiIdx=todState.spinHi>=0?todState.spinHi:ai;
      const hiName=ps[hiIdx]||ps[0];
      stageHtml='<div class="tod-stage">'
        +'<span class="tod-turn-kicker">ROUND '+todState.round+' · SPINNING THE PICKER</span>'
        +'<div class="tod-spin-orb '+(todState.spinning?"spinning":"")+'"><span>'+(todState.spinning?"🍾":"🎯")+'</span><b>'+esc(hiName)+'</b></div>'
        +'<p class="dim" style="font-size:14px">'+(todState.spinning?"Who’s up next…?":"Locked on "+esc(hiName)+"!")+'</p>'
        +'</div>';
    }else if(todState.phase==="choose"){
      const mustDare=todCfg.antiChicken&&st.truthRow>=2;
      stageHtml='<div class="tod-stage">'
        +'<span class="tod-turn-kicker">ROUND '+todState.round+' · YOUR TURN</span>'
        +'<h2 class="tod-active-name">'+esc(ps[ai])+'</h2>'
        +'<div class="tod-active-meta">'
        +'<span class="tod-stat-pill">⭐ '+st.pts+' pts</span>'
        +'<span class="tod-stat-pill">💎 '+st.truths+' · 🔥 '+st.dares+'</span>'
        +(st.streak>=2?'<span class="tod-stat-pill hot">⚡ '+st.streak+' Streak</span>':'')
        +'</div>'
        +(todState.fateRolling
          ?('<div class="tod-fate-roll"><small class="dim" style="letter-spacing:2px;font-weight:900">FATE IS DECIDING…</small><div class="tod-fate-badge" style="color:'+(todState.fateLabel==="TRUTH"?"#7dd3fc":"#ff70a6")+'">'+(todState.fateLabel==="TRUTH"?"💎 TRUTH":"🔥 DARE")+'</div></div>')
          :(
            (mustDare?'<div class="tod-lock-note">🐔 Anti-Chicken Rule! You picked Truth twice in a row — you MUST Dare!</div>':'')
            +'<div class="tod-choice-grid">'
            +'<button type="button" class="tod-choice-card truth" data-tod="pick-truth" '+(mustDare?"disabled":"")+'><span class="tod-choice-ico">💎</span><b>TRUTH</b><small>Spill the tea</small><span class="tod-choice-pts">+1 PT</span></button>'
            +'<button type="button" class="tod-choice-card dare" data-tod="pick-dare"><span class="tod-choice-ico">🔥</span><b>DARE</b><small>No backing out</small><span class="tod-choice-pts">+2 PTS</span></button>'
            +'</div>'
            +'<button type="button" class="tod-fate-btn" data-tod="fate">🎲 Let Fate Decide (+1 Bonus Pt!)</button>'
          ))
        +'</div>';
    }else if(todState.phase==="card"&&todState.card){
      const c=todState.card,isDare=c.type==="dare",pts=(isDare?2:1)+(todState.fateBonus?1:0);
      const hasOther=/\{OTHER\}/.test(c.text);
      let timerHtml="";
      if(todState.timer.total>0){
        const pct=Math.round((todState.timer.left/todState.timer.total)*100);
        timerHtml='<div class="tod-timer-box">'
          +'<div class="tod-timer-top"><small>⏱️ Dare Timer</small><span id="tod-clk" class="tod-timer-clock '+(todState.timer.done?"done":"")+'">'+(todState.timer.done?"TIME!":todState.timer.left+"s")+'</span></div>'
          +'<div class="tod-timer-bar"><i id="tod-tbar" style="width:'+pct+'%"></i></div>'
          +'<div class="tod-timer-btns">'
          +'<button type="button" class="go" data-tod="timer-toggle">'+(todState.timer.running?"⏸ Pause":todState.timer.done?"↻ Run Again":"▶ Start "+todState.timer.total+"s")+'</button>'
          +'<button type="button" data-tod="timer-reset">↺ Reset</button>'
          +'</div></div>';
      }
      stageHtml='<div class="tod-stage">'
        +'<span class="tod-turn-kicker">ROUND '+todState.round+' · '+esc(ps[ai])+'</span>'
        +'<div class="tod-card '+(isDare?"dare":"truth")+'">'
        +'<div class="tod-card-badges">'
        +'<span class="tod-type-tag">'+(isDare?"🔥 DARE":"💎 TRUTH")+' · +'+pts+' PT'+(pts>1?"S":"")+'</span>'
        +'<span class="tod-pack-tag">'+c.pack.ico+' '+esc(c.pack.name)+'</span>'
        +(todState.fateBonus?'<span class="tod-pack-tag" style="border-color:#ffd54a;color:#ffe36a">🎲 Fate Bonus</span>':'')
        +'</div>'
        +'<p class="tod-prompt-text">'+todFormatPrompt(c.text,todState.otherName)+'</p>'
        +timerHtml
        +'<div class="tod-card-tools">'
        +(hasOther&&ps.length>2?'<button type="button" class="tod-mini-btn" data-tod="reroll-other">🔀 Swap Person</button>':'')
        +'<button type="button" class="tod-mini-btn" data-tod="swap-card" '+(todState.swapped?"disabled":"")+'>'+(todState.swapped?"✓ Free Swap Used":"🔄 1 Free Swap")+'</button>'
        +'</div></div>'
        +'<div class="tod-act-row">'
        +'<button type="button" class="btn tod-btn-done" data-tod="done">✅ Crushed It (+'+pts+')</button>'
        +'<button type="button" class="btn tod-btn-chicken" data-tod="chicken">🐔 Chicken Out</button>'
        +'</div>'
        +'</div>';
    }else if(todState.phase==="forfeit"){
      stageHtml='<div class="tod-stage">'
        +'<span class="tod-turn-kicker">🐔 CHICKEN FORFEIT · '+esc(ps[ai])+'</span>'
        +'<div class="tod-card forfeit">'
        +'<div class="tod-card-badges"><span class="tod-type-tag">🐔 FORFEIT TIME</span><span class="tod-pack-tag">'+(todCfg.drinksOn?"🥂 Drink Forfeit":"⚡ Party Forfeit")+'</span></div>'
        +'<p class="tod-prompt-text">'+todFormatPrompt(todState.forfeitText,todState.otherName)+'</p>'
        +'<p class="idg-small" style="margin:0;color:#ffe9a8">Streak reset to 0 — take the forfeit to keep playing!</p>'
        +'</div>'
        +'<button type="button" class="btn" data-tod="next-turn" style="margin:0">Done — Next Player →</button>'
        +'</div>';
    }

    renderToApp("tod:play:"+todState.phase,
      '<div class="row b-page-head"><button type="button" class="ib" data-tod="back-setup" aria-label="Setup">‹</button><h2>🔥 Truth or Dare</h2><span style="flex:1"></span><button type="button" class="chip" data-tod="open-packs">🌶️ Packs</button><button type="button" class="chip" data-tod="open-scores">🏆</button><button type="button" class="chip" data-tod="exit">⌂</button></div>'
      +'<main class="b-flow">'
      +(todErr?'<div class="idg-error">'+esc(todErr)+'</div>':'')
      +'<div class="tod-pstrip">'+strip+'</div>'
      +stageHtml
      +'<div class="sr-spin-row2">'
      +'<button type="button" class="btn ghost" style="margin:0;min-height:46px;font-size:14.5px" data-tod="open-custom">✨ Add Custom</button>'
      +'<button type="button" class="btn ghost" style="margin:0;min-height:46px;font-size:14.5px" data-tod="open-scores">🏆 Scores &amp; Awards</button>'
      +'</div>'
      +'</main>'
      +'<p class="idg-small" style="text-align:center">Offline Pass &amp; Play · Tap any player pill above to jump turns · '+BUILD+'</p>'
      +(todScoresOpen?todScoresModalHtml(false):"")
      +(todCustomOpen?todCustomModalHtml(false):"")
      +(todPacksOpen?todPacksModalHtml(false):"")
    );
    return;
  }

  // 4. ONLINE START / CREATE / JOIN
  if(todScreen==="on-start"){
    renderToApp("tod:on-start",
      '<div class="row b-page-head"><button type="button" class="ib" data-tod="back-hub" aria-label="Back">‹</button><h2>🌐 Truth or Dare · Online</h2><span style="flex:1"></span><button type="button" class="chip" data-tod="exit">⌂</button></div>'
      +'<main class="b-flow">'
      +'<div class="idg-intro"><b>🔥 Truth or Dare Online</b><p>Everyone joins on their own phone with a 7-character code. Spin for the next victim live, drop custom inside-joke prompts into the shared deck, and watch every reveal together.</p></div>'
      +(todErr?'<div class="idg-error">'+esc(todErr)+'</div>':'')
      +'<button type="button" class="btn" data-tod="on-hostform">Create a room</button>'
      +'<button type="button" class="btn ghost" data-tod="on-joinform">Join a room</button>'
      +'</main>'
      +'<p class="idg-small" style="text-align:center">Truth or Dare · Online · '+BUILD+'</p>'
    );
    return;
  }

  if(todScreen==="on-create"||todScreen==="on-join"){
    const c=todScreen==="on-create";
    renderToApp("tod:"+todScreen,
      '<div class="row b-page-head"><button type="button" class="ib" data-tod="open-online" aria-label="Back">‹</button><h2>🌐 Truth or Dare</h2><span style="flex:1"></span><button type="button" class="chip" data-tod="exit">⌂</button></div>'
      +'<main class="b-flow">'
      +'<div class="idg-entry-hero"><span>'+(c?'HOST TRUTH OR DARE':'JOIN TRUTH OR DARE')+'</span><b>'+(c?'Create a room':'Enter the room code')+'</b><p>'+(c?'Create a live room and share the 7-character code with your group.':'Use the 7-character code shown on the host’s screen.')+'</p></div>'
      +(todErr?'<div class="idg-error">'+esc(todErr)+'</div>':'')
      +profileFieldHtml()
      +(c?'':'<div class="sec idg-code-entry"><h3>Room code</h3><input id="tod-code" maxlength="7" value="'+esc(todJoinCode)+'" placeholder="7-character code" autocapitalize="characters"></div>')
      +'<button type="button" class="btn" data-tod="'+(c?'on-make':'on-join')+'">'+(c?'Create room':'Join room')+'</button>'
      +'</main>'
      +'<p class="idg-small" style="text-align:center">Truth or Dare · Online · '+BUILD+'</p>'
    );
    return;
  }

  // 5. ONLINE LOBBY
  if(todScreen==="on-lobby"&&todRoom){
    const ids=todOnIds();
    const activePacks=Array.isArray(todMeta.packs)&&todMeta.packs.length?todMeta.packs:["juicy"];
    const customList=todOnCustomList();
    const tCnt=todPoolFor("truth",activePacks,customList).length;
    const dCnt=todPoolFor("dare",activePacks,customList).length;
    const packGrid=TOD_PACKS.map(p=>{
      const on=activePacks.includes(p.id),cnt=todPackCounts(p.id);
      return '<button type="button" class="tod-pack-btn '+(on?"on":"")+'" style="--pc:'+p.c+';--pbg1:'+p.bg1+';--pglow:'+p.glow+'" data-tod="on-toggle-pack" data-v="'+p.id+'" '+(todHost?'':'disabled')+'>'
        +'<b>'+p.ico+' '+esc(p.name)+'</b><small>'+esc(p.desc)+'</small>'
        +'<span class="tod-pack-cnt">'+cnt.t+'T · '+cnt.d+'D</span></button>';
    }).join("");
    const pList=ids.map(id=>{
      const pl=todOnPlayers[id]||{};
      return '<div class="idg-player"><img class="idg-avatar" src="'+esc(pl.photo||"")+'" alt=""><b>'+esc(pl.name||"Player")+'</b>'
        +(id===todMeta.hostUid?'<span class="pill" style="margin-left:auto">Host</span>':(id===H.uid?'<span class="pill" style="margin-left:auto">You</span>':''))
        +'</div>';
    }).join("");

    renderToApp("tod:on-lobby",
      '<div class="row b-page-head"><button type="button" class="ib" data-tod="on-leave" aria-label="Leave">‹</button><h2>🔥 Truth or Dare · Lobby</h2><span style="flex:1"></span><button type="button" class="chip" data-tod="on-leave">Leave</button></div>'
      +'<main class="b-flow">'
      +'<div class="sec" style="text-align:center"><small class="dim" style="letter-spacing:1.8px;font-weight:900">ROOM CODE</small><div class="idg-code">'+esc(todRoom)+'</div><p class="idg-small" style="margin:0">Share this code so friends can join on their own phones.</p></div>'
      +(todErr?'<div class="idg-error">'+esc(todErr)+'</div>':'')
      +'<div class="sec"><h3><span>Vibe Packs '+(todHost?'(Host)':'')+'</span><span>'+tCnt+'T · '+dCnt+'D</span></h3>'
      +'<div class="tod-pack-grid">'+packGrid+'</div>'
      +'<div class="sr-pool-note"><span>Room custom prompts: <strong>'+customList.length+'</strong></span><a data-tod="open-custom" style="color:#ffe36a;font-weight:850;cursor:pointer">✨ Drop custom →</a></div>'
      +'</div>'
      +'<div class="sec"><h3><span>Room Rules</span><span>'+(todHost?'Tap to toggle':'Host controls')+'</span></h3>'
      +'<div class="tod-toggles">'
      +'<button type="button" class="chip '+((todMeta.pickMode||"spin")==="spin"?"on":"")+'" data-tod="on-mode" data-v="spin" '+(todHost?'':'disabled')+'>🍾 Spin Picker</button>'
      +'<button type="button" class="chip '+((todMeta.pickMode||"spin")==="order"?"on":"")+'" data-tod="on-mode" data-v="order" '+(todHost?'':'disabled')+'>🔄 Turn Order</button>'
      +'<button type="button" class="chip '+(todMeta.drinksOn!==false?"on":"")+'" data-tod="on-toggle-drinks" '+(todHost?'':'disabled')+'>🥂 Drink Forfeits: '+(todMeta.drinksOn!==false?"On":"Off")+'</button>'
      +'<button type="button" class="chip '+(todMeta.antiChicken!==false?"on":"")+'" data-tod="on-toggle-chicken" '+(todHost?'':'disabled')+'>🐔 Max 2 Truths: '+(todMeta.antiChicken!==false?"On":"Off")+'</button>'
      +'</div></div>'
      +'<div class="sec"><h3><span>Players</span><span>'+ids.length+' joined</span></h3>'+pList+'</div>'
      +(todHost
        ?'<button type="button" class="btn" data-tod="on-start" '+(ids.length<2?'disabled':'')+'>'+(ids.length<2?'Waiting for 2+ players…':'🔥 Start Online Game ('+ids.length+')')+'</button>'
        :'<div class="tod-wait-pill" style="text-align:center">⏳ Waiting for the host to start the game… Drop custom prompts above while you wait!</div>')
      +'</main>'
      +'<p class="idg-small" style="text-align:center">Truth or Dare · Room '+esc(todRoom)+' · '+BUILD+'</p>'
      +(todCustomOpen?todCustomModalHtml(true):"")
    );
    return;
  }

  // 6. ONLINE LIVE GAME
  if(todScreen==="on-game"&&todRoom&&todOnState){
    const ids=todOnIds();
    const st=todOnState;
    const activeUid=st.activeUid&&todOnPlayers[st.activeUid]?st.activeUid:(ids[0]||"");
    const activePl=todOnPlayers[activeUid]||{name:"Player",photo:""};
    const isMine=activeUid===H.uid;
    const canAct=isMine||todHost;
    const aStat=(st.stats&&st.stats[activeUid])||{pts:0,truths:0,dares:0,chickens:0,streak:0,bestStreak:0,truthRow:0};

    const strip=ids.map((id,i)=>{
      const pl=todOnPlayers[id]||{name:"Player",photo:""};
      const s=(st.stats&&st.stats[id])||{pts:0,streak:0};
      const cls=st.phase==="spin"&&todOnSpinHi===i?"spinning":(id===activeUid?"active":"");
      return '<button type="button" class="tod-ppill '+cls+'" data-tod="on-jump-p" data-v="'+esc(id)+'" '+(todHost?'':'disabled')+'>'
        +'<span class="tod-ppill-av" style="background:'+TOD_COLORS[i%TOD_COLORS.length]+'">'+(pl.photo?'<img src="'+esc(pl.photo)+'" alt="">':esc((pl.name||"P").slice(0,1).toUpperCase()))+'</span>'
        +'<span><b>'+esc(pl.name||"Player")+(id===H.uid?' · You':'')+'</b><small>'+s.pts+' pts'+(s.streak>=2?' · 🔥'+s.streak:'')+'</small></span></button>';
    }).join("");

    let stageHtml="";
    if(st.phase==="spin"){
      const hiId=ids[todOnSpinHi%Math.max(1,ids.length)]||activeUid;
      const hiPl=todOnPlayers[hiId]||activePl;
      const stillSpin=(st.spinUntil||0)-Date.now()>180;
      stageHtml='<div class="tod-stage">'
        +'<span class="tod-turn-kicker">ROUND '+(st.round||1)+' · SPINNING THE PICKER</span>'
        +'<div class="tod-spin-orb '+(stillSpin?"spinning":"")+'"><span>'+(stillSpin?"🍾":"🎯")+'</span><b>'+esc(hiPl.name||"Player")+'</b></div>'
        +'<p class="dim" style="font-size:14px">'+(stillSpin?"Who’s up next…?":"Locked on "+esc(hiPl.name||"Player")+"!")+'</p>'
        +'</div>';
    }else if(st.phase==="choose"){
      const mustDare=todMeta.antiChicken!==false&&aStat.truthRow>=2;
      stageHtml='<div class="tod-stage">'
        +'<span class="tod-turn-kicker">ROUND '+(st.round||1)+' · '+(isMine?'YOUR TURN!':'UP NEXT')+'</span>'
        +(activePl.photo?'<img class="tod-on-av" src="'+esc(activePl.photo)+'" alt="">':'')
        +'<h2 class="tod-active-name">'+esc(activePl.name||"Player")+'</h2>'
        +'<div class="tod-active-meta">'
        +'<span class="tod-stat-pill">⭐ '+aStat.pts+' pts</span>'
        +'<span class="tod-stat-pill">💎 '+aStat.truths+' · 🔥 '+aStat.dares+'</span>'
        +(aStat.streak>=2?'<span class="tod-stat-pill hot">⚡ '+aStat.streak+' Streak</span>':'')
        +'</div>'
        +(mustDare?'<div class="tod-lock-note">🐔 Anti-Chicken Rule! '+esc(isMine?'You':activePl.name)+' picked Truth twice in a row — MUST Dare!</div>':'')
        +(canAct
          ?('<div class="tod-choice-grid">'
            +'<button type="button" class="tod-choice-card truth" data-tod="on-pick-truth" '+(mustDare?"disabled":"")+'><span class="tod-choice-ico">💎</span><b>TRUTH</b><small>Spill the tea</small><span class="tod-choice-pts">+1 PT</span></button>'
            +'<button type="button" class="tod-choice-card dare" data-tod="on-pick-dare"><span class="tod-choice-ico">🔥</span><b>DARE</b><small>No backing out</small><span class="tod-choice-pts">+2 PTS</span></button>'
            +'</div>'
            +'<button type="button" class="tod-fate-btn" data-tod="on-fate">🎲 Let Fate Decide (+1 Bonus Pt!)</button>'
            +(!isMine&&todHost?'<p class="idg-small" style="margin:0">Host override enabled — or wait for '+esc(activePl.name)+' to pick.</p>':''))
          :('<div class="tod-wait-pill">👀 Waiting for <b style="color:#ffe36a">'+esc(activePl.name)+'</b> to pick Truth, Dare, or Fate…</div>'))
        +'</div>';
    }else if(st.phase==="card"&&st.card){
      const c=st.card,isDare=c.type==="dare",pts=(isDare?2:1)+(st.fateBonus?1:0);
      const hasOther=/\{OTHER\}/.test(c.text||"");
      let timerHtml="";
      const tm=st.timer||{};
      if(tm.total>0){
        const liveLeft=tm.running&&tm.endsAt?Math.max(0,Math.ceil((tm.endsAt-Date.now())/1000)):(tm.left??tm.total);
        const isDone=tm.done||liveLeft<=0;
        const pct=Math.round((liveLeft/tm.total)*100);
        timerHtml='<div class="tod-timer-box">'
          +'<div class="tod-timer-top"><small>⏱️ Synced Dare Timer</small><span id="tod-clk" class="tod-timer-clock '+(isDone?"done":"")+'">'+(isDone?"TIME!":liveLeft+"s")+'</span></div>'
          +'<div class="tod-timer-bar"><i id="tod-tbar" style="width:'+pct+'%"></i></div>'
          +(canAct?'<div class="tod-timer-btns"><button type="button" class="go" data-tod="on-timer-toggle">'+(tm.running?"⏸ Pause":isDone?"↻ Run Again":"▶ Start "+tm.total+"s")+'</button><button type="button" data-tod="on-timer-reset">↺ Reset</button></div>':'<small class="dim">Synced live across all phones</small>')
          +'</div>';
      }
      stageHtml='<div class="tod-stage">'
        +'<span class="tod-turn-kicker">ROUND '+(st.round||1)+' · '+esc(activePl.name||"Player")+'</span>'
        +'<div class="tod-card '+(isDare?"dare":"truth")+'">'
        +'<div class="tod-card-badges">'
        +'<span class="tod-type-tag">'+(isDare?"🔥 DARE":"💎 TRUTH")+' · +'+pts+' PT'+(pts>1?"S":"")+'</span>'
        +'<span class="tod-pack-tag">'+(c.pack?.ico||"🔥")+' '+esc(c.pack?.name||"Party")+'</span>'
        +(st.fateBonus?'<span class="tod-pack-tag" style="border-color:#ffd54a;color:#ffe36a">🎲 Fate Bonus</span>':'')
        +'</div>'
        +'<p class="tod-prompt-text">'+todFormatPrompt(c.text||"",st.otherName||"")+'</p>'
        +timerHtml
        +(canAct?'<div class="tod-card-tools">'
          +(hasOther&&ids.length>2?'<button type="button" class="tod-mini-btn" data-tod="on-reroll-other">🔀 Swap Person</button>':'')
          +'<button type="button" class="tod-mini-btn" data-tod="on-swap-card" '+(st.swapped?"disabled":"")+'>'+(st.swapped?"✓ Free Swap Used":"🔄 1 Free Swap")+'</button>'
          +'</div>':'')
        +'</div>'
        +(canAct
          ?('<div class="tod-act-row">'
            +'<button type="button" class="btn tod-btn-done" data-tod="on-done">✅ Crushed It (+'+pts+')</button>'
            +'<button type="button" class="btn tod-btn-chicken" data-tod="on-chicken">🐔 Chicken Out</button>'
            +'</div>')
          :('<div class="tod-wait-pill">🔥 Watch <b style="color:#ffe36a">'+esc(activePl.name)+'</b> complete this '+(isDare?'Dare':'Truth')+'!</div>'))
        +'</div>';
    }else if(st.phase==="forfeit"){
      stageHtml='<div class="tod-stage">'
        +'<span class="tod-turn-kicker">🐔 CHICKEN FORFEIT · '+esc(activePl.name||"Player")+'</span>'
        +'<div class="tod-card forfeit">'
        +'<div class="tod-card-badges"><span class="tod-type-tag">🐔 FORFEIT TIME</span><span class="tod-pack-tag">'+(todMeta.drinksOn!==false?"🥂 Drink Forfeit":"⚡ Party Forfeit")+'</span></div>'
        +'<p class="tod-prompt-text">'+todFormatPrompt(st.forfeitText||"",st.otherName||"")+'</p>'
        +'<p class="idg-small" style="margin:0;color:#ffe9a8">Streak reset to 0 — take the forfeit to keep playing!</p>'
        +'</div>'
        +(canAct
          ?'<button type="button" class="btn" data-tod="on-next-turn" style="margin:0">Done — Next Player →</button>'
          :'<div class="tod-wait-pill">🐔 Waiting for <b style="color:#ffe36a">'+esc(activePl.name)+'</b> to take their forfeit…</div>')
        +'</div>';
    }

    renderToApp("tod:on-game:"+(st.phase||"choose"),
      '<div class="row b-page-head"><button type="button" class="ib" data-tod="on-leave" aria-label="Leave">‹</button><h2>🔥 Truth or Dare</h2><span style="flex:1"></span><button type="button" class="chip" data-tod="open-packs">🌶️ Packs</button><button type="button" class="chip" data-tod="open-scores">🏆</button><button type="button" class="chip" data-tod="on-leave">✕</button></div>'
      +'<main class="b-flow">'
      +(todErr?'<div class="idg-error">'+esc(todErr)+'</div>':'')
      +'<div class="tod-pstrip">'+strip+'</div>'
      +stageHtml
      +'<div class="sr-spin-row2">'
      +'<button type="button" class="btn ghost" style="margin:0;min-height:46px;font-size:14.5px" data-tod="open-custom">✨ Drop Custom</button>'
      +'<button type="button" class="btn ghost" style="margin:0;min-height:46px;font-size:14.5px" data-tod="open-scores">🏆 Scores &amp; Awards</button>'
      +'</div>'
      +'</main>'
      +'<p class="idg-small" style="text-align:center">Room '+esc(todRoom)+' · Online Truth or Dare · '+BUILD+'</p>'
      +(todScoresOpen?todScoresModalHtml(true):"")
      +(todCustomOpen?todCustomModalHtml(true):"")
      +(todPacksOpen?todPacksModalHtml(true):"")
    );
  }
}

function todHomeCard(){
  if(!app.querySelector("h1")||app.querySelector("[data-todhome]"))return;
  const b=document.createElement("button");
  b.className="card game-tile tod-tile";
  b.dataset.todhome="1";
  b.innerHTML='<span class="tile-icon">🔥</span><span class="tile-copy"><b>Truth or Dare</b><small>197 juicy truths &amp; spicy dares — Offline Pass &amp; Play or Online on your own phones.</small></span><span class="tile-tag">OFFLINE &amp; ONLINE · 5 PACKS</span><span class="tile-arrow">↗</span>';
  const old=app.querySelector(".tod-placeholder"),grid=app.querySelector(".game-grid");
  old?old.replaceWith(b):grid?grid.appendChild(b):app.appendChild(b);
}
/* Phase 5: Classic Grid todHomeCard observer removed */

CHIF.input.onInput(["#tod-code", "data-tod-p"],e=>{
  const inp=e.target.closest("[data-tod-p]");
  if(inp){
    const idx=Number(inp.dataset.todP);
    if(Number.isInteger(idx)&&idx>=0&&idx<todCfg.players.length){
      todCfg.players[idx]=inp.value;todSaveCfg();
    }
    return;
  }
  const codeInp=e.target.closest("#tod-code");
  if(codeInp){todJoinCode=codeInp.value.toUpperCase()}
},true);

CHIF.input.onClick(["data-tod", "data-todhome"],async e=>{
  const homeBtn=e.target.closest("[data-todhome]");
  if(homeBtn){
    e.preventDefault();e.stopImmediatePropagation();
    todOpen();return;
  }
  const btn=e.target.closest("[data-tod]");
  if(!btn)return;
  const a=btn.dataset.tod;
  if((a==="close-scores"||a==="close-packs"||a==="close-custom")&&btn.classList.contains("idg-modal")&&e.target!==btn)return;
  e.preventDefault();e.stopImmediatePropagation();
  todErr="";
  try{
    if(a==="exit"){todExit();return}
    if(a==="back-hub"){todStopTimers();todCustomOpen=false;todScoresOpen=false;todPacksOpen=false;todScreen="hub";todRender();return}
    if(a==="open-offline"){
      if(!todCfg.players[0]&&H.savedProfile?.name)todCfg.players[0]=H.savedProfile.name;
      todScreen="setup";todRender();return;
    }
    if(a==="open-online"){todScreen="on-start";todRender();return}
    if(a==="back-setup"){todStopTimers();todScoresOpen=false;todPacksOpen=false;todScreen="setup";todRender();return}

    // Offline setup & play actions
    if(a==="toggle-pack"){
      const v=btn.dataset.v;
      if(todCfg.packs.includes(v)){
        if(todCfg.packs.length>1||(todCfg.custom&&todCfg.custom.length))todCfg.packs=todCfg.packs.filter(x=>x!==v);
      }else todCfg.packs.push(v);
      todSaveCfg();todRender();return;
    }
    if(a==="mode"){todCfg.pickMode=btn.dataset.v==="order"?"order":"spin";todSaveCfg();todRender();return}
    if(a==="toggle-drinks"){todCfg.drinksOn=!todCfg.drinksOn;todSaveCfg();todRender();return}
    if(a==="toggle-chicken"){todCfg.antiChicken=!todCfg.antiChicken;todSaveCfg();todRender();return}
    if(a==="add-p"){
      if(todCfg.players.length<16){todCfg.players.push("Player "+(todCfg.players.length+1));todSaveCfg();todRender()}
      return;
    }
    if(a==="del-p"){
      const i=+btn.dataset.i;
      if(todCfg.players.length>2&&i>=0&&i<todCfg.players.length){todCfg.players.splice(i,1);todSaveCfg();todRender()}
      return;
    }
    if(a==="load-squad"){todCfg.players=[...TOD_SQUAD];todSaveCfg();todRender();return}
    if(a==="shuffle-p"){
      for(let i=todCfg.players.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[todCfg.players[i],todCfg.players[j]]=[todCfg.players[j],todCfg.players[i]]}
      todSaveCfg();todRender();return;
    }
    if(a==="start"){todNewSession();return}
    if(a==="pick-truth"){todDrawCard("truth",false,false);return}
    if(a==="pick-dare"){todDrawCard("dare",false,false);return}
    if(a==="fate"){todStartFate();return}
    if(a==="swap-card"){if(todState&&todState.card&&!todState.swapped)todDrawCard(todState.card.type,todState.fateBonus,true);return}
    if(a==="reroll-other"){
      if(todState&&todState.players.length>2){
        const o=todPickOther(todState.activeIdx,todState.otherIdx);
        todState.otherIdx=o.idx;todState.otherName=o.name;todRender();
      }
      return;
    }
    if(a==="timer-toggle"){todToggleTimer();return}
    if(a==="timer-reset"){
      if(todState&&todState.timer.total){
        if(todClockTimer){clearInterval(todClockTimer);todClockTimer=null}
        todState.timer={total:todState.timer.total,left:todState.timer.total,running:false,done:false};
        todRender();
      }
      return;
    }
    if(a==="done"){todCompleteCard();return}
    if(a==="chicken"){todChickenOut();return}
    if(a==="next-turn"){todNextTurn();return}
    if(a==="jump-p"){
      const i=+btn.dataset.i;
      if(todState&&!todState.spinning&&!todState.fateRolling&&i>=0&&i<todState.players.length){
        todStopTimers();
        todState.activeIdx=i;todState.phase="choose";todState.card=null;todState.fateBonus=false;todState.swapped=false;todRender();
      }
      return;
    }

    // Online auth/room/lobby/game actions
    if(a==="on-hostform"){H.resetInlineProfile();todScreen="on-create";todRender();return}
    if(a==="on-joinform"){H.resetInlineProfile();todJoinCode="";todScreen="on-join";todRender();return}
    if(a==="on-make"){await todOnCreate();return}
    if(a==="on-join"){await todOnJoin();return}
    if(a==="on-leave"){
      if(todRoom){
        if((await CHIF.ui.confirm(todHost?"Leave and close this Truth or Dare room for everyone?":"Leave this Truth or Dare room?")))await todOnLeave();
        return;
      }
      todScreen="hub";todRender();return;
    }
    if(a==="on-lobby"){if(todHost){todScoresOpen=false;await todOnReturnLobby()}return}
    if(a==="on-toggle-pack"){
      if(!todHost||!todRoom)return;
      const v=btn.dataset.v;
      let packs=Array.isArray(todMeta.packs)&&todMeta.packs.length?[...todMeta.packs]:["juicy"];
      if(packs.includes(v)){
        if(packs.length>1||todOnCustomList().length)packs=packs.filter(x=>x!==v);
      }else packs.push(v);
      await update(todR("meta"),{packs});return;
    }
    if(a==="on-mode"){if(todHost&&todRoom)await update(todR("meta"),{pickMode:btn.dataset.v==="order"?"order":"spin"});return}
    if(a==="on-toggle-drinks"){if(todHost&&todRoom)await update(todR("meta"),{drinksOn:!(todMeta.drinksOn!==false)});return}
    if(a==="on-toggle-chicken"){if(todHost&&todRoom)await update(todR("meta"),{antiChicken:!(todMeta.antiChicken!==false)});return}
    if(a==="on-start"){await todOnStartGame();return}
    if(a==="on-pick-truth"){await todOnSendAction("pick-truth");return}
    if(a==="on-pick-dare"){await todOnSendAction("pick-dare");return}
    if(a==="on-fate"){await todOnSendAction("fate");return}
    if(a==="on-swap-card"){await todOnSendAction("swap-card");return}
    if(a==="on-reroll-other"){await todOnSendAction("reroll-other");return}
    if(a==="on-timer-toggle"){await todOnSendAction("timer-toggle");return}
    if(a==="on-timer-reset"){await todOnSendAction("timer-reset");return}
    if(a==="on-done"){if(window.CHIF_SFX)window.CHIF_SFX.play("win");await todOnSendAction("done");return}
    if(a==="on-chicken"){await todOnSendAction("chicken");return}
    if(a==="on-next-turn"){await todOnSendAction("next-turn");return}
    if(a==="on-jump-p"){if(todHost&&btn.dataset.v)await todOnSendAction("jump-p",{targetUid:btn.dataset.v});return}

    // Modals & custom prompts (shared offline & online)
    if(a==="open-scores"){todScoresOpen=true;if(window.CHIF_SFX)window.CHIF_SFX.play("modal");todRender();return}
    if(a==="close-scores"){todScoresOpen=false;todRender();return}
    if(a==="open-packs"){todPacksOpen=true;if(window.CHIF_SFX)window.CHIF_SFX.play("modal");todRender();return}
    if(a==="close-packs"){todPacksOpen=false;todRender();return}
    if(a==="open-custom"){todCustomOpen=true;if(window.CHIF_SFX)window.CHIF_SFX.play("modal");todRender();return}
    if(a==="close-custom"){todCustomOpen=false;todRender();return}
    if(a==="ctype"){todCustomType=btn.dataset.v==="dare"?"dare":"truth";todRender();return}
    if(a==="add-custom"){
      const el=document.getElementById("tod-custom-in");
      const txt=(el?.value||"").trim();
      if(!txt){catShowToast("Type a prompt first!");return}
      todCfg.custom=todCfg.custom||[];
      todCfg.custom.unshift({type:todCustomType,text:txt.slice(0,220)});
      todSaveCfg();
      catShowToast("✨ Added custom "+(todCustomType==="truth"?"Truth":"Dare")+"!");
      todRender();return;
    }
    if(a==="del-custom"){
      const i=+btn.dataset.i;
      if(todCfg.custom&&i>=0&&i<todCfg.custom.length){todCfg.custom.splice(i,1);todSaveCfg();todRender()}
      return;
    }
    if(a==="on-add-custom"){
      if(!todRoom)return;
      const el=document.getElementById("tod-custom-in");
      const txt=(el?.value||"").trim();
      if(!txt){catShowToast("Type a prompt first!");return}
      const cid="c_"+Date.now()+"_"+Math.random().toString(36).slice(2,6);
      const myName=todOnPlayers[H.uid]?.name||H.savedProfile?.name||"Player";
      await set(todR("todCustom/"+cid),{type:todCustomType,text:txt.slice(0,220),by:myName,byUid:H.uid,ts:Date.now()});
      if(el)el.value="";
      catShowToast("✨ Dropped into room deck!");
      return;
    }
    if(a==="on-del-custom"){
      const cid=btn.dataset.i;
      if(todRoom&&cid)await remove(todR("todCustom/"+cid));
      return;
    }
  }catch(err){
    todErr=err?.message||String(err);
    todRender();
  }
},true);


  return {
    id: "truthOrDare",
    kind: "tod",
    title: "Truth or Dare",
    open: todOpen,
    onSync: async (code, isHost) => { todRoom = code; todHost = isHost; return todOnSync(code, isHost); },
    stopAll: () => { todStopTimers(); todStopOnline(); todScreen = ""; todErr = ""; },
    render: todRender,
    getScreen: () => todScreen,
    getRoom: () => todRoom,
    isHost: () => todHost,
    setError: (msg) => { todErr = msg; todRender(); },
    retrySync: () => {
      if(!todRoom) return false;
      if(todSyncErr){ todSyncErr = false; todOnSync(todRoom, todHost); return true; }
      todOnCheckHostAction();
      return true;
    },
    getOfflineActivity: () => todScreen === "play" ? { status: "offline_game", gameName: "Truth or Dare", room: "" } : null
  };

}
