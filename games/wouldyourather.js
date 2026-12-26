/* ============================================================================
   CHIFCHAF Lazy Game Module — wouldyourather (Phase 13 · v239)
   Loaded on demand via CHIF.loader.load('wouldyourather')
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
// WOULD YOU RATHER — OFFLINE PASS & PLAY, CIRCLE DEBATE & ONLINE MULTIPLAYER
// ============================================================================
const WYR_PACKS=[
  {id:"top",ico:"🏆",name:"Top-Rated",desc:"Legendary 50/50 splitters",c:"#ffd54a",bg:"#4f3414",glow:"rgba(255,213,74,.28)"},
  {id:"hard",ico:"🧠",name:"Hard & Deep",desc:"High-stakes moral & life choices",c:"#c084fc",bg:"#3b1b6b",glow:"rgba(192,132,252,.28)"},
  {id:"unhinged",ico:"🌀",name:"Unhinged",desc:"Absurd, weird & loophole-heavy",c:"#38bdf8",bg:"#0c3b66",glow:"rgba(56,189,248,.28)"},
  {id:"party",ico:"🍻",name:"Social Chaos",desc:"Awkward, messy & friend-group drama",c:"#ff5c76",bg:"#5e1431",glow:"rgba(255,92,118,.28)"},
  {id:"powers",ico:"⚡",name:"Powers & Catch",desc:"Cool abilities with Monkey’s Paw twists",c:"#f59e0b",bg:"#4d2612",glow:"rgba(245,158,11,.28)"},
  {id:"family",ico:"🏡",name:"Family Friendly",desc:"Clever & clean for kids & parents",c:"#4ec59e",bg:"#104238",glow:"rgba(78,197,158,.28)"}
];

const WYR_DECK={
  top:[
    ["Only ever need 1 hour of sleep a night and wake up 100% rested","Eat literally anything you want and your body turns it into perfect nutrition","Which one actually gives you a better life over 50 years — extra time or effortless health?"],
    ["Never lose a single item ever again for the rest of your life","Instantly get back everything you have ever lost in one giant pile today","Would the old stuff even matter compared to never panicking over keys, phones, or wallets?"],
    ["Know the exact date you will die, with zero way to change it","Know the exact cause of your death, with zero idea when it happens","Which one makes you live more freely — and which one ruins everyday life?"],
    ["Be able to pause time for as long as you want, except you still age while it’s paused","Be able to rewind time by 10 seconds once every hour","How quickly would pausing time secretly steal years off your life?"],
    ["Speak, read, and understand every human language fluently","Be able to hold full, honest conversations with every animal on Earth","What’s the first shady thing a neighbourhood cat or pigeon would tell you?"],
    ["Always be 10 minutes late to everything important for the rest of your life","Always be 45 minutes early to everything and never allowed to use your phone while waiting","Which one ruins your career and friendships faster?"],
    ["Have £5 million in your bank account right now, no strings attached","Flip a fair coin for £100 million — tails and you walk away with £0","At what exact guaranteed amount would you refuse to flip the coin?"],
    ["Wake up tomorrow at age 10 with every memory and skill you have right now","Skip ahead 10 years right now and wake up completely debt-free with £3 million","Would reliving childhood actually feel amazing or deeply lonely?"],
    ["Never be able to listen to music again for the rest of your life","Never be able to watch any TV, film, or video ever again","Which one would break you first — silent gym/commutes or no screens at night?"],
    ["Know the 100% objective truth behind any one unsolved mystery in history","Be guaranteed a completely healthy, pain-free body until age 95","Which mystery would even tempt you to turn down guaranteed health?"],
    ["Always know for certain when someone is lying to you","Always get away with every lie you ever tell","Would knowing every tiny polite lie make you hate people?"],
    ["Live in a world where everyone can see a floating number showing how much money you have","Live in a world where everyone can see a floating counter of how many lies you’ve told today","Which floating number destroys society faster?"],
    ["Be the funniest, most charismatic person in every room you ever enter","Be the smartest, most capable person in every room you ever enter","Which one gets you further in life — charm or raw competence?"],
    ["Give up air conditioning and central heating forever","Give up hot water forever — every shower and bath is permanently freezing cold","Where in the world would you move to survive your choice?"],
    ["Have a rewind button for your social life (redo any awkward conversation)","Have a fast-forward button for boring tasks (workouts, queues, chores, essays) where you still get the results","Does skipping all the boring parts accidentally delete half your life?"],
    ["Receive £500 every single day for life, automatically","Receive £10 million today in a single lump sum","Do the maths — £500/day is £182.5k/year forever, or invest £10m today?"],
    ["Live without the internet (only calls and basic texts) for £100,000 a year","Keep the internet normally, but every search you’ve ever made is public if someone looks up your name","Could you actually function in 2026 without internet, even for six figures?"],
    ["Be able to teleport anywhere on Earth, but you arrive completely naked","Be able to fly at 60 mph, but only while sitting cross-legged like an invisible chair","How would you actually use naked teleportation without getting arrested?"],
    ["Have every meal you eat for the rest of your life taste like a 10/10 masterpiece, even plain rice","Never feel tired, hungover, or physically sore ever again","Which one upgrades your daily mood more?"],
    ["Always get a green light, front-row parking, and zero queues everywhere you go","Always get 25% off literally anything you ever buy (including houses, flights, food)","How much is your time actually worth compared to a permanent 25% discount?"],
    ["Be famous worldwide for one embarrassing viral moment and get £2 million","Stay completely anonymous and never worry about rent or bills again","Is £2m enough to be recognised at every supermarket for the rest of your life?"],
    ["Have a photographic memory that never forgets anything — including every cringe moment","Be able to selectively erase any memory you choose, permanently","If you erase your worst memories, do you accidentally make the same mistakes again?"],
    ["Spend 1 year completely alone in a luxury cabin with books and gym gear (no internet, no people) for £1 million","Spend 1 year unable to be alone — a random polite stranger is always within 3 metres of you — for £1 million","Which year does more permanent psychological damage?"],
    ["Only ever be able to travel to places you have never been before (never revisit a city or holiday spot)","Only ever revisit places you’ve already been, never stepping foot somewhere new","Does this ban you from ever going back to your hometown?"],
    ["Know what people genuinely say about you the second you leave a room","Know the exact percentage chance any major life decision will make you happy","Which one gives you worse anxiety — paranoia or over-optimising?"],
    ["Be able to master any skill in 10 hours instead of 10,000 hours","Be guaranteed to live 40 extra healthy years past your normal lifespan","Would mastering 20 skills in one normal life beat living to 120?"],
    ["Never feel physical pain again (you still get a harmless warning buzz when injured)","Never feel embarrassment, awkwardness, or social anxiety ever again","Is zero embarrassment a superpower or a fast track to becoming unbearable?"],
    ["Have every photo and video ever taken of you vanish, starting fresh today","Have every private message you’ve ever sent backed up in a book you have to keep on your coffee table","How fast would someone at your house open that book?"],
    ["Live your exact life over again from birth after you die, with no memory of the previous run","Move on to a random brand-new human life in a random country and era","Would you bet on your current life being above average?"],
    ["Always pick the winning side of any 50/50 coin flip or bet, capped at £100 a day","Get one single guaranteed ‘yes’ to any realistic request you make to any person on Earth","Who would you spend your one guaranteed ‘yes’ on?"]
  ],
  hard:[
    ["Secretly save millions of lives, but history remembers you forever as an irredeemable villain","Do nothing lasting for humanity, but history worships you as a beloved hero","Does your actual legacy matter more than how people treat you while you’re alive?"],
    ["Discover irrefutable proof of how the universe began and what happens after death, but be physically unable to tell a single soul","Never know the answers, like everyone else","Would carrying the ultimate secret alone bring peace or drive you insane?"],
    ["Guarantee that your 5 closest loved ones live long, happy lives, at the cost of never being able to speak to them again","Stay in their lives normally with no guarantees about the future","Is love about their outcome or about actually sharing time together?"],
    ["Live in a simulated paradise where everything feels 100% real and joyful, knowing it’s artificial","Live in the messy, unpredictable real world with real struggle and real heartbreak","If your brain can’t tell the difference, why does ‘real’ matter so much?"],
    ["Give up all your memories from the past 5 years to permanently double your income","Keep every memory, even the painful ones, and stay on your current path","Are you still the same person if you delete 5 years of your own story?"],
    ["Press a button that eliminates 100% of violent crime worldwide, except every citizen’s private thoughts are monitored by an AI","Leave the world imperfect, messy, and mentally private","How much freedom is safety actually worth?"],
    ["Always be deeply loved by someone you only feel mildly fond of","Deeply love someone who only feels mildly fond of you","Which imbalance breaks a person’s heart slower?"],
    ["Live 200 years in total financial comfort, but never fall truly in love","Live a normal lifespan with one unforgettable, soul-mate relationship","Would two centuries of freedom get lonely by year 90?"],
    ["Have the power to heal any stranger’s illness by touching them, except you experience 10% of their pain yourself","Never have the power at all","If you took the power, could you ever sleep knowing you didn’t heal enough people today?"],
    ["Be completely forgotten the moment you pass away, leaving zero trace","Be remembered for 1,000 years, but entirely for a misunderstanding of who you really were","Is being misremembered worse than being forgotten?"],
    ["Know with 100% certainty whether your partner will still be with you in 15 years","Never know — just trust the journey and find out as you live it","If the answer was ‘no’, would you leave tonight or enjoy the years anyway?"],
    ["Live in a society where everyone’s salary is identical regardless of job","Live in a society where your salary is decided strictly by a yearly public vote of everyone who knows you","Which system collapses into chaos first?"],
    ["Save the life of your own pet","Save the lives of 3 complete strangers you will never meet on the other side of the world","Be brutally honest — don’t give the textbook answer, give your real gut reaction."],
    ["Erase your single biggest regret from ever happening, even though it rewrites who you’ve met since","Keep the regret and every consequence that led to where you are now","Would changing one fork in the road wipe out your favourite people today?"],
    ["Always be the smartest person in your family and friend group, carrying everyone’s problems","Always be the least accomplished person in the room, constantly inspired but feeling behind","Which role actually produces a happier life?"],
    ["Be able to see 5 minutes into the future at all times (you can’t turn it off)","Be able to read the surface thoughts of anyone you lock eyes with (you can’t turn it off)","Which one ruins normal conversation faster?"],
    ["Trade 10 years off the end of your life for £5 million right now","Keep every single year of your life and earn your money normally","What’s a fair price per year of life when you’re 80 vs when you’re 23?"],
    ["Live a quiet, deeply happy life that nobody envies or notices","Live a wildly impressive, high-status life where you’re secretly stressed 70% of the time","How much of ambition is genuine desire vs wanting to be admired?"],
    ["Have every person you’ve ever hurt immediately forgive you","Immediately forgive and let go of resentment toward everyone who has ever hurt you","Which burden is actually heavier to carry — guilt or resentment?"],
    ["Be born 100 years in the past with today’s knowledge","Be born 100 years in the future with zero idea what the world looks like","Are you an optimist or a pessimist about 2126?"],
    ["Always tell the complete truth when asked a direct question","Never be able to tell if anyone else is being genuine or sarcastic with you","How many friendships survive 30 days of unfiltered truth?"],
    ["Have the power to stop one tragedy in history, with unpredictable butterfly-effect consequences","Leave history untouched and fix one global problem starting today","Could fixing the past accidentally erase everyone currently alive?"],
    ["Spend your whole life mastering one extraordinary craft and neglecting almost everything else","Live a well-rounded, balanced life where you are pretty good at many things but legendary at none","Which version of yourself are you prouder of at age 75?"],
    ["Receive honest, detailed feedback ratings from everyone you’ve ever dated or befriended","Never see the ratings, even though they’re sitting in an envelope on your desk","Could you actually resist opening that envelope?"],
    ["Know the exact moment you experience every ‘last time’ (last time you see a friend, last time at a favourite place)","Stay blissfully unaware of when a moment is the last time","Would knowing make you cherish it more or turn every goodbye into grief?"],
    ["Be guaranteed to achieve your #1 career dream, but you have to move 5,000 miles away from everyone you know","Stay close to your family and friends forever, working an average job you only moderately like","Does geography beat passion, or do you build a new circle?"],
    ["Wake up tomorrow with everyone on Earth having forgotten you exist (you keep your money and skills)","Wake up tomorrow having forgotten everyone you know, while they all remember and love you","Which version of starting over hurts less?"],
    ["Be able to undo any mistake you make, at the cost of forgetting the person who helped you through it","Keep all your mistakes and all your bonds intact","Are our best friendships forged by smooth sailing or shared disasters?"],
    ["Always feel content and peaceful, never feeling intense grief — but also never feeling overwhelming euphoria","Keep the full rollercoaster of extreme highs and crushing lows","Would a flat, calm 7/10 life feel like peace or numbness?"],
    ["End poverty forever, except you personally live a modest, strict budget life with zero luxuries","Keep the world as it is and live as a billionaire","Don’t lie — how many seconds did you hesitate before answering?"]
  ],
  unhinged:[
    ["Have to fight a furious, determined chicken to the death every single time you get into a car","Once a year, on a random Tuesday, fight an angry orangutan to the death with a medieval broadsword","What’s your exact strategy — daily cardio vs a single annual boss fight?"],
    ["Accept £10 million, except an immortal hyper-intelligent snail is slowly hunting you forever and one touch kills you","Take £50,000 right now and a completely harmless invisible ghost hides one of your shoes every Friday","Wait — how do you trap the snail without risking a decoy snail?"],
    ["Every time you sneeze, you instantly teleport 3 metres in a random horizontal direction","Every time you hiccup, a random £5 leaves your bank account and gets donated to a pigeon sanctuary","Imagine sneezing on a balcony, a train platform, or in a public toilet."],
    ["Have a live 1950s sports commentator loudly narrate every minor mistake you make in public","Have a loud sitcom studio audience laugh track play every time you try to be serious or romantic","Which one makes a job interview or first date completely impossible?"],
    ["Replace your entire wardrobe with one indestructible, self-cleaning Victorian vampire cape and suit forever","Only ever be allowed to wear Crocs (in sport mode) to every event including weddings and funerals","Wait — do you eventually become iconic in the vampire suit?"],
    ["Every time you open a fridge, there is a 2% chance a completely calm goose steps out and refuses to leave for an hour","Every time you open a microwave, it plays a 15-second unskippable ad at maximum volume","How many times a week do you open the fridge? Do the goose maths."],
    ["Sweat lukewarm maple syrup whenever you get nervous or work out","Have your tears be sparkling carbonated lemonade that fizzes audibly","One makes you sticky at the gym; the other ruins every sad film in the cinema."],
    ["Have every dog within 50 metres aggressively judge your outfit with disappointed human sighs","Have every pigeon in the city treat you like their supreme cult leader and follow you in a V-formation","Honestly, commanding a pigeon army might have serious perks."],
    ["Every door you walk through plays a dramatic WWE entrance song chosen at random","Every time you sit down on a chair, it makes an unmistakably loud whoopee-cushion sound — even stone benches","Which one gets you banned from libraries and funerals faster?"],
    ["Have knees that bend backwards like a flamingo (zero pain, you can run 25% faster)","Have arms that are 30 cm longer than normal (incredible reach, terrible for buying hoodies)","Do you become an Olympic sprinter or an unstoppable goalkeeper?"],
    ["Eat a single bean the size of a full-grown human (you have 3 days, no help, any seasoning allowed)","Have to wrestle a miniature human the size of a baked bean who has a tiny toothpick and a personal grudge","Wait — how many kilos of bean is a human-sized bean?!"],
    ["Every time you say the word ‘literally’, your voice drops two full octaves for 10 minutes","Every time you check the time on your phone, you forget what you just read and have to check 3 more times","Half the people in this room already do the second one for free."],
    ["Have an aggressive, deeply sarcastic British narrator living inside your sat-nav who roasts your driving","Have your alarm clock replaced by a tiny hologram of your mum disappointedly shaking her head until you get out of bed","Which one actually improves your life more?"],
    ["Always have the faint smell of freshly buttered cinema popcorn following you everywhere","Always have your footsteps sound like someone walking in wet flip-flops, even barefoot on carpet","Is smelling like popcorn at a funeral better than squelching into a quiet exam hall?"],
    ["Be permanently unable to tell the difference between a muffin and a tiny chihuahua from more than 2 metres away","Change your accent to a random country every single time you walk through a doorway","Wait — what if you work in a bakery OR a dog park?"],
    ["Every time you lie, your eyebrows grow 1 cm longer until you confess","Every time you gossip about someone, their phone receives a 2-second voice snippet with zero context","How long before your eyebrows touch the ceiling?"],
    ["Have to pay for everything in physical 10p coins that magically appear in your backpack","Have to barter and negotiate the price of every single purchase — including Sainsbury’s meal deals","Imagine haggling with a self-checkout cashier over a £3.50 sandwich."],
    ["Have a tiny, immortal crab follow you around holding a miniature plastic knife (harmless, just deeply intimidating)","Have a random stranger applaud slowly for 10 seconds every time you finish a meal in public","Would you eventually name the crab and put a tiny hat on him?"],
    ["Only be able to whisper at 10% volume or shout at 100% volume — no normal speaking voice ever again","Only be able to communicate in questions? Like literally everything you say? Even emergencies?","Could you survive ordering at a loud pub only whispering?"],
    ["Every mirror you look into shows you 5 seconds out of sync with reality","Every photo taken of you has a random Victorian ghost photobombing slightly behind your left shoulder","Wait — the Victorian ghost would honestly make incredible profile pictures."],
    ["Have your entire inner monologue broadcast as subtitles hovering over your head for 10 random minutes a day (you don’t know when)","Have to announce loudly ‘I AM NOW LEAVING THIS ROOM’ and bow before exiting any space","Ten random minutes of subtitles could genuinely end careers."],
    ["Replace all grass on Earth with trampoline material","Replace all rain on Earth with lukewarm, slightly flat Sprite","How fast does humanity adapt to trampoline football?"],
    ["Have fingers the exact texture and flexibility of cooked al-dente spaghetti (they still work somehow)","Have permanently squeaky clown-shoe feet that cannot be muffled by any footwear","Imagine trying to type an essay or open a crisp packet with spaghetti hands."],
    ["Every time you get annoyed, a tiny storm cloud appears indoors and drizzles strictly onto your own head","Every time you feel proud of yourself, dramatic confetti shoots out of your sleeves and you have to sweep it up","Which one exposes your true feelings worse at work?"],
    ["Wake up every Monday in a random hotel room within 50 miles of your home (free taxi back, no danger)","Every Friday at 6pm, your phone swaps wallpapers with a random person in your contacts","Wait — a free mystery hotel stay every Monday morning might actually be a vibe."],
    ["Have all your dreams recorded as HD movies that auto-upload to an unlisted YouTube link only your best mate has","Have a random song stuck in your head at 80% concert volume for 24 hours every single Wednesday","How much would you pay your best mate to delete that playlist?"],
    ["Be chased across a supermarket once a month by 12 extremely fast toddlers armed with foam noodles","Have to give a 2-minute improvised TED Talk on a random Wikipedia article before every flight you board","Do the toddlers coordinate tactically or just charge?"],
    ["Have every insect on Earth visibly salute you and clear a 1-metre path — except wasps now hold a vendetta against you","Never be bitten by a mosquito or stung by a wasp again, but spiders now love sleeping on your pillow","Wait — how big is the wasp vendetta?!"],
    ["Only ever be allowed to use a tiny toddler-sized fork and spoon for every meal","Have to eat every hot meal straight off a frisbee instead of a plate","Soup on a frisbee vs steak with a baby fork — defend your choice."],
    ["Have an identical clone of yourself who lives 10 miles away and constantly makes slightly worse life choices that people blame you for","Have your pet (or a stray cat) suddenly gain your exact voice and start answering your phone calls","Which one ruins your reputation faster?"]
  ],
  party:[
    ["Have your main friend group chat exported as a paperback book and handed out at your future wedding","Have your last 30 days of search history projected on a screen for 60 seconds in front of your whole extended family","Which one gets you disowned faster — the group chat or the browser history?"],
    ["Let the person to your left design and choose your next permanent tattoo (visible on your arm)","Let the person to your right send one unedited text from your phone to anyone in your contacts","Who in this room do you actually trust less with your phone?"],
    ["Accidentally send a 20-second voice note complaining about someone directly TO that person once a year","Have every screenshot you ever take notify the other person — across WhatsApp, Instagram, Messages, everything","Honestly, screenshot notifications on WhatsApp would destroy modern society."],
    ["Never be allowed to flake or cancel plans ever again once you say ‘maybe’ or ‘yeah’","Have to show up to every party or pub outing wearing whatever outfit the group votes on","How many ‘maybes’ in your life were actually hard ‘nos’?"],
    ["Go on a 2-week holiday with your ex (or worst situationship) for free","Spend £3,000 of your own money on a holiday with your best mates where it rains heavily every single day","Rainy pints with mates vs free sunshine with awkward silence — easy or close?"],
    ["Always be the one in the friend group who gets stuck organising every trip, booking, and bill split","Always be the one everyone roasts relentlessly in the group chat, even when you’re not there","Which role is actually more exhausting?"],
    ["Date someone who is a 10/10 in every single way, except your entire friend group secretly cannot stand them","Date someone your friends absolutely adore, except you only feel a 6/10 spark with them","How much veto power should your friends actually have over who you date?"],
    ["Have your phone unlocked and passed around this table for 3 full minutes right now","Drink a mystery concoction made of 4 normal drinks chosen by the room and delete your favourite app for a year","What’s the first app everyone at this table would open on your phone?"],
    ["Never be able to attend another night out, club, or festival ever again","Only ever be allowed to go out with your parents and aunts/uncles chaperoning every night out","Wait — could your parents actually hold their own at Spoons?"],
    ["Always be brutally honest when a mate asks ‘Does this outfit look good?’ or ‘Should I text them?’","Never be allowed to give anyone advice again — only nod and say ‘that’s crazy’","Which one makes you a better friend in the long run?"],
    ["Have a live ticker above your head showing the exact number of people you’ve ghosted","Have a live ticker showing the exact number of times you’ve stalked an ex’s profile this year","Which number in this room is way higher than people want to admit?"],
    ["Be caught red-handed taking a 20-minute selfie shoot in public by your crush","Accidentally like a 4-year-old bikini/holiday photo while deep-stalking someone you just met","Can you even recover from the 4-year-old accidental like?"],
    ["Always be the first person to fall asleep at every house party or pres","Always be the last person awake cleaning up the kitchen alone at 4am","Sleeping first carries sharpie risk; cleaning at 4am carries pure pain."],
    ["Split the restaurant bill evenly forever even when you only ordered a starter and water","Itemise every single bill to the penny with a calculator while everyone stares at you","Which one starts a bigger argument at a group dinner?"],
    ["Have your Spotify Wrapped played out loud at your workplace/lecture hall with commentary","Have your Camera Roll’s ‘Recently Deleted’ folder shown to your best mate","Wait — what is actually hiding in your Recently Deleted right now?"],
    ["Always have to pay double for your round of drinks whenever you go to the pub","Never be allowed to sit down at a pub or bar — you have to stand the entire night","How many pints before your legs give out?"],
    ["Find out your best mate has been secretly borrowing your clothes without asking for 2 years","Find out your best mate has a separate group chat about you (mostly harmless banter, some mild complaints)","Let’s be real — doesn’t almost every group have a spin-off chat?"],
    ["Have to read your cringiest 2am drunk text aloud to everyone in the room","Have to perform a 60-second karaoke solo stone-cold sober in front of 50 strangers","Which one gives you worse secondhand embarrassment?"],
    ["Always have the worst luck on nights out (lost coat, missed last train, kebab dropped on pavement)","Never remember the funniest 2 hours of every great night out you ever have","Is a hilarious disaster story better than a blank memory?"],
    ["Have a partner who leaves you on read for 6 hours regularly but is amazing in person","Have a partner who replies in 10 seconds every time but constantly checks your location and screen","Where is the actual line between chill and too attached?"],
    ["Never be able to drink caffeine again","Never be able to drink alcohol again","University/work mornings vs Friday nights — which one hurts more?"],
    ["Be permanently banned from every Wetherspoons and fast-food spot after midnight","Only ever be allowed to drink warm tap water between midnight and 6am","No 3am kebab or Maccies for life — could you survive?"],
    ["Accidentally call your new partner by your ex’s name during a romantic dinner","Accidentally send a spicy meme meant for your partner straight into the family WhatsApp group","Which one requires moving to a new country?"],
    ["Have to double-text every single person you message for the next 6 months","Never be allowed to use emojis, exclamation marks, or ‘haha/lol’ in texts ever again","Imagine sounding furious in every single text for life."],
    ["Always have to pick the music on aux, and if even two people skip a song you owe the room a round","Never be allowed to suggest a song, restaurant, or film ever again","How much do you actually trust your own music taste under pressure?"],
    ["Be known as the friend who is always 40 minutes late but brings elite vibes","Be known as the friend who is always on time, super reliable, but leaves every party at 10:30pm sharp","Which friend does the group actually value more?"],
    ["Have every white lie you told this week instantly revealed in the group chat","Have to spend 3 hours trapped in a lift with the person you find most annoying","What’s the worst white lie you told in the last 7 days?"],
    ["Go to a silent disco where your headphones break and you have to pretend you hear music for an hour","Go to a fancy restaurant where your card declines twice before finally working on the third tap","Both make your soul leave your body — which one is worse?"],
    ["Always know when someone in the room has a crush on you, even when it’s deeply awkward","Never know unless they literally spell it out word-for-word","How many obvious hints have you probably missed in your life?"],
    ["Live in a shared house with 6 chaotic mates where rent is £0 forever","Live alone in a tiny studio flat where 60% of your income goes to rent","Free chaotic house vs expensive peace and quiet — who survives the shared kitchen?"]
  ],
  powers:[
    ["Own a rusty magic van that can teleport anywhere on Earth once a day (and time-travel for 1 hour a week)","Wear an indestructible magic ring that lets you absorb 100% of any book’s knowledge simply by touching its cover","If you lose the van you’re stuck; if you lose the ring you keep the knowledge — which wins?"],
    ["Turn completely invisible, except you are also completely blind while invisible (light passes straight through your eyes)","Fly anywhere at 100 mph, except you can only fly in total darkness at night","How would you navigate blind invisibility vs freezing night flights?"],
    ["Create 3 real-life ‘save slots’ in your lifetime that you can reload once each (keeping your memories)","See a floating 0–100% compatibility and trustworthiness meter above everyone’s head","When would you actually drop your first save slot — today, or wait 10 years?"],
    ["Understand and speak every programming language, musical instrument, and human language instantly","Be able to heal any physical injury on yourself in 60 seconds (like Wolverine, minus the claws)","Which one makes you richer and happier in the real world?"],
    ["Control the weather in a 5-mile radius around you (perfect sun, snow days, dramatic thunder)","Control traffic lights, Wi-Fi speed, and battery percentages within 50 metres of you","Would you rent yourself out to weddings or become a tech god?"],
    ["Magically repair any broken object to factory-new perfection by snapping your fingers","Magically duplicate any non-living object that fits inside a shoebox once a week","Could you run a billion-pound repair empire or duplicate gold bars in a shoebox?"],
    ["Read any person’s mind for 30 seconds once a day, and they never know","Plant one harmless, polite idea in any person’s head once a week and they think they came up with it","Inception once a week vs mind-reading once a day — which is more OP?"],
    ["Be able to breathe underwater and withstand deep-ocean pressure effortlessly","Be completely immune to gravity on demand (you can float, moon-jump, and survive any fall)","Ocean exploration is terrifying in the dark — or is low-gravity way more fun daily?"],
    ["Summon any food or drink you’ve tasted before out of thin air, completely free and fresh","Instantly clean, fold, and organise any room you snap your fingers in","Zero grocery bill vs zero chores forever — which saves more sanity?"],
    ["Pause your own biological ageing for 30 years starting whenever you choose","Never get sick, catch a cold, feel nauseous, or break a bone for your entire life","Would staying 25 for 30 years get weird as your friends age around you?"],
    ["Have a real-life HUD minimap in the corner of your vision showing lost items, speed cameras, and friends","Have a real-life ‘Undo Last 60 Seconds’ button with a 24-hour cooldown","How many disasters in your life could have been fixed in 60 seconds?"],
    ["Swap bodies with any willing friend for 24 hours whenever you both agree","Experience any fictional movie or game world as a 1-hour lucid dream every single night","Which fictional world are you loading up tonight?"],
    ["Have super-speed (run at 80 mph with zero fatigue), except you eat 5x as much food to fuel it","Have super-strength (lift a car easily), except you accidentally break cheap doors and mugs if you get startled","How much would your monthly Aldi/Sainsbury’s bill be with super-speed?"],
    ["Be able to talk to ghosts of historical figures, except nobody else can see or hear them","Be able to view any 5-minute clip from Earth’s past like a 4K hologram (dinosaurs, pyramids, anything)","One makes you look crazy in public; the other solves all of history."],
    ["Instantly know the exact answer to any trivia, exam, or pub-quiz question","Instantly know the exact optimal next move in any game, sport, or negotiation","Pub quiz legend vs unbeatable strategist — which pays better?"],
    ["Shrink down to 2 cm tall whenever you want (with proportional strength and zero bug danger)","Grow to 4 metres tall whenever you want (your clothes stretch automatically)","2 cm tall lets you fly on drones and explore — 4 m tall makes you unstoppable."],
    ["Teleport any object you’ve touched in the last 24 hours straight into your hand","Create a soundproof, temperature-controlled invisible bubble around yourself whenever you want peace","Imagine never losing a remote, charger, or umbrella vs instant silence on any flight."],
    ["Have a personal pocket dimension the size of a cosy bedroom you can step into from any doorway","Have a real-life fast-travel map to any place you’ve already physically visited","Fast travel deletes commutes and flights forever; pocket bedroom deletes rent!"],
    ["Know the exact nutritional value, ingredients, and freshness of any food just by looking at it","Know the exact fair market value and hidden flaws of any car, house, or item you look at","Second-hand car shopping with flaw-vision would be undefeated."],
    ["Be able to step inside any photograph and hang out in that exact 5-minute memory once a month","Be able to send one 10-word text message back to yourself 5 years ago","Wait — what are the exact 10 words you’d send to yourself 5 years ago?"],
    ["Control plants and make any tree, flower, or fruit grow in seconds","Control fire like a bender (completely fireproof yourself, zero smoke damage)","Instant mango trees vs camping god — which is cooler?"],
    ["Always land on your feet and take zero fall damage from any height","Never need to breathe oxygen (swim endlessly, walk in smoke, survive in space briefly)","Skydiving with no parachute vs deep-sea freediving — which rush wins?"],
    ["Have a magic notebook where anything you draw poorly turns into a working real object (under £50 value)","Have a magic pen that makes whatever you write 100% persuasive to anyone who reads it","Can you draw a £50 note, or does the persuasion pen break the world?"],
    ["See 24 hours into the future every morning while brushing your teeth","Be completely lucky in tiny ways — finding £20 notes, catching every train, guessing right on tests","Which one feels more magical without ruining surprises?"],
    ["Be able to mute any specific sound in real life (snoring, chewing, alarms, traffic) with a volume slider","Be able to adjust the brightness, warmth, and colour filter of your own eyesight like a photo app","Real-life noise cancelling on individual annoying voices is genuinely elite."],
    ["Shape-shift into any animal for up to 2 hours a day (you keep your human brain)","Clone yourself once a day for 4 hours (your clone shares your exact work ethic and laziness)","Wait — would your clone actually do your coursework or just play FIFA with you?"],
    ["Always win at rock-paper-scissors, coin flips, and board game dice rolls","Always know which queue at the airport, supermarket, or traffic lane will move fastest","Would rigging every board game ruin game night or make you a legend?"],
    ["Have an invisible forcefield that blocks rain, wind, sunburn, and mosquitoes permanently","Never get messy — food never spills on you, shoes never muddy, hair stays perfect in gale-force wind","UK weather forcefield might actually be S-tier."],
    ["Absorb the skills of any video game character you play for 1 hour in real life (non-lethal skills only)","Bring one fictional sidekick (pet or robot) into the real world as your loyal best friend","Which video game skill or fictional sidekick are you picking first?"],
    ["Charge any electronic device to 100% just by holding it for 3 seconds","Generate free 10-Gbps Wi-Fi everywhere you stand, even in the middle of the ocean or on a plane","Never buying plane Wi-Fi or carrying a power bank again — which wins?"]
  ],
  family:[
    ["Live in the world’s coolest giant treehouse with Wi-Fi, a zipline, and a waterslide","Live in a deep-sea glass submarine where dolphins and whales swim past your bedroom window","What happens when it storms in the treehouse vs when a giant squid stares at you?"],
    ["Have a pet dog that can talk back and hilariously roast everyone’s outfits","Have a super-smart pet cat that can instantly find anything anyone loses in the house","Who in this family would get roasted hardest by the talking dog?"],
    ["Only ever travel to school, work, and holidays by giant hot-air balloon","Only ever travel by a secret underground rollercoaster built beneath every road","Which one is cooler — and which one makes you drop your backpack?"],
    ["Invent a brand-new flavour of ice cream that becomes famous worldwide","Discover a brand-new species of tiny glowing dinosaur living on a hidden island","What would you name your ice cream flavour or your tiny dinosaur?"],
    ["Have a real-life bedroom door that leads to a different sunny beach every weekend","Have a magic kitchen cupboard that always has whatever snack you are craving","Which one causes fewer arguments in the house?"],
    ["Be able to jump 30 feet straight into the air and land safely like a superhero","Be able to breathe underwater forever and swim as fast as a dolphin","Imagine playing football or tag with a 30-foot vertical jump!"],
    ["Spend a whole week inside the Minecraft world (in Peaceful mode, creative building allowed)","Spend a whole week inside the Pokémon world with your own starter partner","Which starter Pokémon or Minecraft mega-base are you picking first?"],
    ["Have a robot butler that does all your homework, chores, and cleans your room","Have a flying skateboard (hoverboard) that goes 40 mph and never runs out of battery","Does the robot butler count as cheating if it teaches you while doing it?"],
    ["Be the world’s best chef who can cook any dish in 2 minutes flat","Be the world’s best theme-park designer who gets free VIP access to every ride on Earth","Would the family rather have 2-minute Michelin dinners or infinite theme park VIP?"],
    ["Have snow every single Christmas guaranteed, with a massive sledging hill outside","Have a full extra month of summer holidays every single year","Christmas magic vs four extra weeks of summer — who wins?"],
    ["Be able to shrink down and ride on the back of a bumblebee","Be able to talk to every bird in the sky and send them on scouting missions","Where would you fly first if you were bee-sized?"],
    ["Live in a house where every staircase is replaced by slides and fireman poles","Live in a house where the entire living room floor is one giant indoor trampoline","How long before someone launches a mug of tea across the trampoline room?"],
    ["Only ever eat sweet foods (pancakes, fruit, chocolate, waffles) for a full week","Only ever eat savoury foods (pizza, roast chicken, crisps, pasta) for a full week","By day 4, which one are you desperate to escape?"],
    ["Be the hero who saves the world in a huge blockbuster movie","Be the hilarious comic-relief villain with the coolest secret volcano lair","Honestly, villains always get the best gadgets and hideouts."],
    ["Have hair that changes colour automatically depending on your mood","Have shoes that automatically make you run twice as fast as anyone else","Would mood-ring hair expose when you’re secretly annoyed at dinner?"],
    ["Explore the surface of Mars in a futuristic rover for a weekend","Explore a sunken pirate ship at the bottom of the ocean in a mini-sub","Aliens and red dust vs ancient gold treasure — which trip do you book?"],
    ["Have every board game you play come to life like Jumanji (completely safe, just epic)","Be able to jump straight into your favourite book or film and meet the characters","Which game or book would be the funniest to step into with this family?"],
    ["Be able to turn invisible for 15 minutes a day (ultimate hide-and-seek champion)","Be able to clone yourself for 15 minutes a day to help finish tasks twice as fast","Wait — what mischievous trick would you pull with 15 minutes of invisibility?"],
    ["Have a personal cinema screen in your garden with unlimited popcorn","Have a heated indoor swimming pool with a wave machine in your basement","Which one does the family actually use more in British weather?"],
    ["Always win at Mario Kart and board games, even without trying","Always get the biggest slice of cake, best seat on the sofa, and front seat in the car","Wait — is winning every game fun if everyone gets mad at you?"],
    ["Have a pet baby dragon the size of a golden retriever (house-trained, can toast marshmallows)","Have a pet mini elephant the size of a pug that sprays cool mist in summer","What would you feed a marshmallow-toasting dragon?"],
    ["Be able to draw anything on paper and make it pop out as a real toy","Be able to snap your fingers and instantly build any giant LEGO set in 1 second","Wait — isn’t building the LEGO half the fun?"],
    ["Swap lives with your pet for one hilarious day","Swap roles with your parents (or kids!) for one full day — they follow your rules","What is rule #1 if the youngest person in the room is in charge for 24 hours?"],
    ["Have a magic backpack that is tiny on the outside but can hold literally anything inside","Have a magic umbrella that lets you float gently through the sky like Mary Poppins","Imagine pulling a whole bicycle or picnic table out of your backpack."],
    ["Be fluent in every musical instrument on Earth overnight","Be able to do backflips, parkour, and gymnastics like an Olympian overnight","Instant rockstar or instant ninja?"],
    ["Visit a real-life zoo full of friendly, vegetarian dinosaurs","Visit a real-life futuristic city floating in the clouds in the year 3000","Which one are you taking more photos of?"],
    ["Only ever be able to communicate using funny animal noises for 1 hour","Only ever be able to move around the house by hopping like a kangaroo for 1 hour","Who in this room would laugh first and lose?"],
    ["Have a magic remote that can pause real-life rain whenever you go outside","Have a magic clock that adds 2 extra weekend hours every Saturday morning","No rainy days ever vs extra weekend time — toughest UK family choice!"],
    ["Be famous as the world’s funniest comedian","Be famous as the world’s greatest football player or athlete","Which one makes for better dinner-table stories?"],
    ["Design your own custom superhero costume and powers for a day","Design your own dream holiday destination from scratch and fly the whole family there","What’s the #1 attraction on your dream family island?"]
  ]
};

const WYR_COLORS=["#38bdf8","#ff5c76","#ffd54a","#72dcb5","#c084fc","#fb923c","#f472b6","#4ade80","#818cf8","#fbbf24"];
const WYR_CFG_KEY="chif_wyr_cfg_v1";

let wyrScreen="",wyrErr="",wyrPacksOpen=false,wyrCustomOpen=false,wyrStatsOpen=false;
let wyrCfg=(()=>{
  try{
    const s=JSON.parse(localStorage.getItem(WYR_CFG_KEY)||"null");
    if(s&&typeof s==="object")return {
      players:Array.isArray(s.players)&&s.players.length>=2?s.players:["","","",""],
      packs:Array.isArray(s.packs)&&s.packs.length?s.packs:["top","hard","unhinged","party","powers"],
      playStyle:s.playStyle==="circle"?"circle":"pass",
      ruleMode:s.ruleMode==="debate"?"debate":"minority",
      drinksOn:s.drinksOn!==false,
      timerSec:[0,20,30,45].includes(+s.timerSec)?+s.timerSec:0,
      custom:Array.isArray(s.custom)?s.custom:[]
    };
  }catch(_){}
  return {players:["","","",""],packs:["top","hard","unhinged","party","powers"],playStyle:"pass",ruleMode:"minority",drinksOn:true,timerSec:0,custom:[]};
})();

// Offline state
let wyrOff=null;
// Online state (Firebase rooms/{code}/wyrState, wyrVotes, wyrVoteStatus, wyrCustom)
let wyrRoom="",wyrHost=false,wyrMeta={},wyrOnState={},wyrOnPlayers={},wyrOnCustom={},wyrOnVoteStatus={},wyrOnMyVote=null,wyrJoinCode="",wyrUn=[],wyrRoundUn=[],wyrRoundSub=0,wyrSyncErr=false,wyrAutoLock="",wyrClockTimer=null,wyrSubmitting=false;

const wyrR=p=>ref(db,"rooms/"+wyrRoom+"/"+p);
const wyrOnIds=()=>Object.keys(wyrOnPlayers||{}).sort((a,b)=>(wyrOnPlayers[a]?.joined||0)-(wyrOnPlayers[b]?.joined||0)||a.localeCompare(b));
const wyrPairKey=(a,b)=>a<b?a+"|"+b:b+"|"+a;

function wyrSaveCfg(){try{localStorage.setItem(WYR_CFG_KEY,JSON.stringify(wyrCfg))}catch(_){}}
function wyrPackObj(id){return WYR_PACKS.find(p=>p.id===id)||{id:"custom",ico:"✨",name:"Custom",c:"#ffd54a",bg:"#4a2e66"}}

function wyrOnCustomList(){
  return Object.entries(wyrOnCustom||{}).filter(([,v])=>v&&v.a&&v.b).map(([k,v])=>({id:k,a:v.a,b:v.b,twist:v.twist||"",by:v.by||"",byUid:v.byUid||"",ts:+v.ts||0})).sort((a,b)=>b.ts-a.ts);
}
function wyrPoolFor(packs,customList){
  const out=[];
  (packs||[]).forEach(pid=>{
    const arr=WYR_DECK[pid];
    if(arr)arr.forEach((item,idx)=>out.push({id:pid+":"+idx,pack:pid,a:item[0],b:item[1],twist:item[2]||"",customBy:""}));
  });
  const prefOut=(typeof chifPreferTranslated==="function")?chifPreferTranslated(out,x=>x.a):out;
  const res=[...prefOut];
  (customList||[]).forEach((c,idx)=>{
    if(c&&c.a&&c.b)res.push({id:"custom:"+(c.id||idx),pack:"custom",a:c.a,b:c.b,twist:c.twist||"Defend your choice — why is the other option completely unthinkable?",customBy:c.by||""});
  });
  return res;
}

function wyrStopClock(){if(wyrClockTimer){clearInterval(wyrClockTimer);wyrClockTimer=null}}
function wyrClearRoundSubs(){wyrRoundUn.forEach(u=>{try{if(typeof u==="function")u()}catch(_){}});wyrRoundUn=[];wyrRoundSub=0}
function wyrStopOnline(){
  wyrStopClock();wyrClearRoundSubs();
  wyrUn.forEach(u=>{try{if(typeof u==="function")u()}catch(_){}});
  wyrUn=[];
  wyrRoom="";wyrHost=false;wyrMeta={};wyrOnState={};wyrOnPlayers={};wyrOnCustom={};wyrOnVoteStatus={};wyrOnMyVote=null;wyrSyncErr=false;wyrAutoLock="";wyrSubmitting=false;
}
function wyrMain(){
  clearSession();
  wyrStopOnline();
  wyrScreen="";wyrErr="";wyrPacksOpen=false;wyrCustomOpen=false;wyrStatsOpen=false;
  if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();
  else CHIF.nav.goHome();
}
function wyrExit(){wyrMain()}
function wyrOpen(){
  wyrErr="";wyrPacksOpen=false;wyrCustomOpen=false;wyrStatsOpen=false;
  if(wyrRoom){wyrScreen=wyrOnState.phase==="waiting"?"on-lobby":"on-game";wyrRender();return}
  wyrScreen="hub";wyrRender();
}

// ---------- OFFLINE ENGINE ----------
function wyrOffDrawNext(){
  const pool=wyrPoolFor(wyrCfg.packs,wyrCfg.custom||[]);
  if(!pool.length){wyrErr="Select at least one pack or add a custom dilemma.";return false}
  let seen=new Set(wyrOff.seen||[]);
  let avail=pool.filter(x=>!seen.has(x.id)&&(!wyrOff.card||x.id!==wyrOff.card.id));
  if(!avail.length){
    wyrOff.seen=[];
    avail=pool.filter(x=>!wyrOff.card||x.id!==wyrOff.card.id);
    if(!avail.length)avail=pool;
  }
  const picked=avail[Math.random()*avail.length|0];
  wyrOff.seen.push(picked.id);
  wyrOff.round++;
  wyrOff.card=picked;
  wyrOff.votes={};
  wyrOff.circleA=0;
  wyrOff.circleB=0;
  wyrOff.sparkOpen=false;
  if(wyrOff.mode==="circle"){
    wyrOff.phase="circle";
  }else{
    wyrOff.phase="pass-ready";
    wyrOff.turnIdx=0;
  }
  if(window.CHIF_SFX)window.CHIF_SFX.play("cardFlip");
  return true;
}

function wyrOffStart(modeOverride){
  const mode=modeOverride||wyrCfg.playStyle||"pass";
  if(!wyrCfg.packs.length&&!(wyrCfg.custom||[]).length){wyrErr="Select at least one pack first.";wyrRender();return}
  let players=[];
  if(mode==="pass"){
    players=wyrCfg.players.map((x,i)=>(x||"").trim()||("Player "+(i+1)));
    if(players.length<2){wyrErr="Add at least 2 players for Pass & Play.";wyrRender();return}
  }
  const stats={};
  players.forEach((_,i)=>{stats[i]={pts:0,rounds:0,majority:0,minority:0,aPicks:0,bPicks:0}});
  wyrOff={
    mode,
    players,
    round:0,
    seen:[],
    card:null,
    phase:"pass-ready",
    turnIdx:0,
    votes:{},
    circleA:0,
    circleB:0,
    sparkOpen:false,
    reveal:null,
    stats,
    pairAgree:{}
  };
  wyrErr="";
  if(wyrOffDrawNext()){wyrScreen="off-play";wyrRender()}
}

function wyrComputeReveal(votesMap,ids,ruleMode,stats,pairAgree){
  const aIds=[],bIds=[];
  ids.forEach(id=>{
    const v=votesMap[id];
    if(v==="A")aIds.push(id);
    else if(v==="B")bIds.push(id);
  });
  const total=aIds.length+bIds.length;
  const pctA=total?Math.round((aIds.length/total)*100):50;
  const pctB=total?100-pctA:50;
  let outcome="split",minoritySide="",majoritySide="";
  if(total>0&&(aIds.length===0||bIds.length===0)){
    outcome="unanimous";
    majoritySide=aIds.length>0?"A":"B";
  }else if(aIds.length===bIds.length){
    outcome="tie";
  }else{
    outcome="minority";
    minoritySide=aIds.length<bIds.length?"A":"B";
    majoritySide=minoritySide==="A"?"B":"A";
  }
  const nextStats={};
  ids.forEach(id=>{
    const prev=stats[id]||{pts:0,rounds:0,majority:0,minority:0,aPicks:0,bPicks:0};
    const s={...prev};
    const pick=votesMap[id];
    if(pick==="A"||pick==="B"){
      s.rounds++;
      if(pick==="A")s.aPicks++;else s.bPicks++;
      if(outcome==="unanimous"){
        s.majority++;
        if(ruleMode==="minority")s.pts+=1;
      }else if(outcome==="minority"){
        if(pick===majoritySide){s.majority++;if(ruleMode==="minority")s.pts+=1}
        else{s.minority++}
      }
    }
    nextStats[id]=s;
  });
  const nextPair={...(pairAgree||{})};
  const votedIds=[...aIds,...bIds];
  for(let i=0;i<votedIds.length;i++){
    for(let j=i+1;j<votedIds.length;j++){
      const k=wyrPairKey(String(votedIds[i]),String(votedIds[j]));
      const cur=nextPair[k]||{same:0,total:0};
      nextPair[k]={same:cur.same+(votesMap[votedIds[i]]===votesMap[votedIds[j]]?1:0),total:cur.total+1};
    }
  }
  return {
    reveal:{aIds,bIds,pctA,pctB,total,outcome,minoritySide,majoritySide,votes:votesMap},
    stats:nextStats,
    pairAgree:nextPair
  };
}

function wyrOffFinalizeReveal(){
  const ids=wyrOff.players.map((_,i)=>i);
  const res=wyrComputeReveal(wyrOff.votes,ids,wyrCfg.ruleMode,wyrOff.stats,wyrOff.pairAgree);
  wyrOff.reveal=res.reveal;
  wyrOff.stats=res.stats;
  wyrOff.pairAgree=res.pairAgree;
  wyrOff.phase="reveal";
  if(window.CHIF_SFX)window.CHIF_SFX.play(res.reveal.outcome==="unanimous"?"win":"dramaticReveal");
  if(navigator.vibrate)try{navigator.vibrate([45,35,65])}catch(_){}
  wyrRender();
}

function wyrOffCastVote(side){
  if(!wyrOff||wyrOff.phase!=="pass-vote")return;
  wyrOff.votes[wyrOff.turnIdx]=side;
  if(window.CHIF_SFX)window.CHIF_SFX.play("lockIn",wyrOff.turnIdx+1);
  if(navigator.vibrate)try{navigator.vibrate(25)}catch(_){}
  let next=wyrOff.turnIdx+1;
  if(next>=wyrOff.players.length){
    wyrOffFinalizeReveal();
  }else{
    wyrOff.turnIdx=next;
    wyrOff.phase="pass-ready";
    wyrRender();
  }
}

// ---------- ONLINE MULTIPLAYER ENGINE (FIREBASE SYNCED) ----------
async function wyrOnSync(code,isHost){
  wyrStopOnline();
  wyrRoom=code;wyrHost=isHost;wyrErr="";wyrPacksOpen=false;wyrCustomOpen=false;wyrStatsOpen=false;
  wyrUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="wyrOnline"){wyrMain();return}
    wyrMeta=s.val()||{};
    queueDraw("wyr",wyrRender);
  },e=>{wyrErr="Room settings sync failed: "+e.message;queueDraw("wyr",wyrRender)}));
  wyrUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    wyrOnPlayers=chifActivePlayersMap(s.val());
    if(wyrRoom&&wyrOnState.phase==="voting")chifFailoverRun("wyr:"+code,wyrHost,false,()=>wyrOnCheckHostReveal());
    queueDraw("wyr",wyrRender);
  },e=>{wyrErr="Player list sync failed: "+e.message;queueDraw("wyr",wyrRender)}));
  wyrUn.push(onValue(ref(db,"rooms/"+code+"/wyrCustom"),s=>{
    wyrOnCustom=s.val()||{};
    queueDraw("wyr",wyrRender);
  },()=>{}));
  wyrUn.push(onValue(ref(db,"rooms/"+code+"/wyrState"),s=>{
    if(!s.exists()){wyrScreen="on-lobby";queueDraw("wyr",wyrRender);return}
    const prev=wyrOnState||{};
    const st=s.val()||{};
    wyrOnState=st;
    if(st.phase==="closed"){
      remove(ref(db,"rooms/"+code+"/players/"+H.uid)).catch(()=>{}).finally(()=>{if(wyrRoom===code)wyrMain()});
      return;
    }
    if(st.phase==="waiting"){
      wyrStopClock();wyrClearRoundSubs();
      wyrOnVoteStatus={};wyrOnMyVote=null;
      wyrScreen="on-lobby";
      queueDraw("wyr",wyrRender);
      return;
    }
    wyrScreen="on-game";
    const r=+st.round||1;
    if(wyrRoundSub!==r){
      wyrClearRoundSubs();
      wyrRoundSub=r;
      wyrOnVoteStatus={};
      wyrOnMyVote=null;
      wyrRoundUn.push(onValue(ref(db,"rooms/"+code+"/wyrVoteStatus/"+r),x=>{
        wyrOnVoteStatus=x.val()||{};
        if(wyrRoom&&wyrOnState.phase==="voting")chifFailoverRun("wyr:"+code,wyrHost,false,()=>wyrOnCheckHostReveal());
        queueDraw("wyr",wyrRender);
      },e=>console.warn("wyrVoteStatus listener",e)));
      wyrRoundUn.push(onValue(ref(db,"rooms/"+code+"/wyrVotes/"+r+"/"+H.uid),x=>{
        wyrOnMyVote=x.val()?.side||null;
        queueDraw("wyr",wyrRender);
      },()=>{}));
    }
    if(st.phase==="voting"&&prev.round!==st.round){
      if(window.CHIF_SFX)window.CHIF_SFX.play("cardFlip");
    }else if(st.phase==="reveal"&&prev.phase!=="reveal"){
      if(window.CHIF_SFX)window.CHIF_SFX.play(st.reveal?.outcome==="unanimous"?"win":"dramaticReveal");
      if(navigator.vibrate)try{navigator.vibrate([45,35,65])}catch(_){}
    }
    wyrOnSyncClock();
    if(wyrHost&&st.phase==="voting")wyrOnCheckHostReveal();
    queueDraw("wyr",wyrRender);
  },e=>{wyrSyncErr=true;wyrErr="Game sync failed: "+e.message;queueDraw("wyr",wyrRender)}));
}

function wyrOnSyncClock(){
  wyrStopClock();
  const st=wyrOnState||{};
  if(!wyrRoom||wyrScreen!=="on-game"||st.phase!=="voting"||!st.voteUntil)return;
  wyrClockTimer=setInterval(()=>{
    if(!wyrRoom||wyrOnState.phase!=="voting"||!wyrOnState.voteUntil){wyrStopClock();return}
    const left=Math.max(0,Math.ceil((wyrOnState.voteUntil-Date.now())/1000));
    const el=document.getElementById("wyr-clk");
    if(el)el.textContent=left+"s";
    if(left<=3&&left>0&&window.CHIF_SFX)window.CHIF_SFX.play("countdown",left===1?1:0);
    if(left<=0){
      wyrStopClock();
      if(wyrHost)wyrOnRevealRound(true);
    }
  },300);
}

async function wyrOnCreate(){
  if(!H.uid)throw Error("Firebase is still signing in.");
  const p=await getProfile();
  let code=CHIF.utils.roomCode();
  while((await get(ref(db,"rooms/"+code+"/meta"))).exists())code=CHIF.utils.roomCode();
  const meta={
    hostUid:H.uid,
    gameType:"wyrOnline",
    packs:wyrCfg.packs.length?[...wyrCfg.packs]:["top","hard","unhinged","party","powers"],
    ruleMode:wyrCfg.ruleMode==="debate"?"debate":"minority",
    drinksOn:wyrCfg.drinksOn!==false,
    timerSec:+wyrCfg.timerSec||0
  };
  try{
    await set(ref(db,"rooms/"+code+"/meta"),meta);
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    await set(ref(db,"rooms/"+code+"/wyrState"),{hostUid:H.uid,phase:"waiting",round:0});
  }catch(e){
    wyrRoom="";wyrHost=false;
    if(/permission/i.test(e?.message||"")){
      throw Error("Permission denied — publish Firebase_database_rules_v13.txt in Firebase Console → Realtime Database → Rules, then try again.");
    }
    throw e;
  }
  wyrRoom=code;wyrHost=true;
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("wyrOnline",code,true,p);
  await wyrOnSync(code,true);
}

async function wyrOnJoin(){
  const code=(document.getElementById("wyr-code")?.value||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  return await chifSmartDirectJoin(code,"wyrOnline");
  const p=await getProfile();
  if(code.length!==7)throw Error("Enter the 7-character room code.");
  const m=await get(ref(db,"rooms/"+code+"/meta"));
  if(!m.exists()||m.val()?.gameType!=="wyrOnline")throw Error("That Would You Rather room was not found.");
  wyrRoom=code;
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  let st;
  try{st=await get(ref(db,"rooms/"+code+"/wyrState"))}catch(e){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));wyrRoom="";throw e}
  if(st.val()?.phase==="closed"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));wyrRoom="";throw Error("That room has closed.")}
  wyrHost=false;
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("wyrOnline",code,false,p);
  await wyrOnSync(code,false);
}

async function wyrOnStartOrNext(isFresh){
  if(!wyrHost||!wyrRoom)return;
  const ids=wyrOnIds();
  if(ids.length<2)throw Error("Need at least 2 players in the lobby to play.");
  const packs=Array.isArray(wyrMeta.packs)&&wyrMeta.packs.length?wyrMeta.packs:["top"];
  const pool=wyrPoolFor(packs,wyrOnCustomList());
  if(!pool.length)throw Error("Enable at least one pack or add a custom dilemma.");
  const prevSt=isFresh?{}:(wyrOnState||{});
  let seen=Array.isArray(prevSt.seen)?[...prevSt.seen]:[];
  const seenSet=new Set(seen);
  let avail=pool.filter(x=>!seenSet.has(x.id)&&(!prevSt.card||x.id!==prevSt.card.id));
  if(!avail.length){
    seen=[];
    avail=pool.filter(x=>!prevSt.card||x.id!==prevSt.card.id);
    if(!avail.length)avail=pool;
  }
  const picked=avail[Math.random()*avail.length|0];
  seen.push(picked.id);
  const nextRound=isFresh?1:((+prevSt.round||0)+1);
  const stats=isFresh?{}:{...(prevSt.stats||{})};
  ids.forEach(id=>{if(!stats[id])stats[id]={pts:0,rounds:0,majority:0,minority:0,aPicks:0,bPicks:0}});
  const pairAgree=isFresh?{}:{...(prevSt.pairAgree||{})};
  const timerSec=+wyrMeta.timerSec||0;
  if(isFresh){
    await Promise.all([remove(wyrR("wyrVotes")),remove(wyrR("wyrVoteStatus"))]).catch(()=>{});
  }else{
    await Promise.all([remove(wyrR("wyrVotes/"+nextRound)),remove(wyrR("wyrVoteStatus/"+nextRound))]).catch(()=>{});
  }
  await set(wyrR("wyrState"),{
    hostUid:H.uid,
    phase:"voting",
    round:nextRound,
    card:{id:picked.id,pack:picked.pack,a:picked.a,b:picked.b,twist:picked.twist||"",customBy:picked.customBy||""},
    seen,
    voteUntil:timerSec?Date.now()+timerSec*1000:0,
    reveal:null,
    stats,
    pairAgree
  });
}

async function wyrOnCastVote(side){
  if(!wyrRoom||wyrOnState.phase!=="voting"||wyrSubmitting)return;
  const r=+wyrOnState.round||1;
  wyrSubmitting=true;
  try{
    wyrOnMyVote=side;
    if(window.CHIF_SFX)window.CHIF_SFX.play("lockIn",side==="A"?3:7);
    if(navigator.vibrate)try{navigator.vibrate(25)}catch(_){}
    await set(wyrR("wyrVotes/"+r+"/"+H.uid),{side,ts:Date.now()});
    await set(wyrR("wyrVoteStatus/"+r+"/"+H.uid),Date.now());
    queueDraw("wyr",wyrRender);
  }finally{
    wyrSubmitting=false;
  }
}

function wyrOnCheckHostReveal(){
  if(!wyrRoom||wyrOnState.phase!=="voting")return;
  const ids=wyrOnIds();
  if(!ids.length)return;
  const allVoted=ids.every(id=>Boolean(wyrOnVoteStatus[id]));
  const expired=+wyrOnState.voteUntil>0&&Date.now()>=+wyrOnState.voteUntil;
  if(allVoted||expired)wyrOnRevealRound(false);
}

async function wyrOnRevealRound(force){
  if(!wyrRoom||wyrOnState.phase!=="voting")return;
  const r=+wyrOnState.round||1;
  const key=wyrRoom+":"+r;
  if(wyrAutoLock===key)return;
  wyrAutoLock=key;
  try{
    const [stSnap,vSnap]=await Promise.all([get(wyrR("wyrState")),get(wyrR("wyrVotes/"+r))]);
    const st=stSnap.val()||{};
    if(st.phase!=="voting"||+st.round!==r)return;
    const rawVotes=vSnap.val()||{};
    const votesMap={};
    Object.entries(rawVotes).forEach(([id,val])=>{if(val&&(val.side==="A"||val.side==="B"))votesMap[id]=val.side});
    const ids=wyrOnIds();
    const res=wyrComputeReveal(votesMap,ids,wyrMeta.ruleMode||"minority",st.stats||{},st.pairAgree||{});
    await update(wyrR("wyrState"),{
      phase:"reveal",
      voteUntil:0,
      reveal:res.reveal,
      stats:res.stats,
      pairAgree:res.pairAgree
    });
  }catch(e){
    console.warn("wyrOnRevealRound error",e);
  }finally{
    wyrAutoLock="";
  }
}

async function wyrOnReturnLobby(){
  if(!wyrHost||!wyrRoom)return;
  await Promise.all([remove(wyrR("wyrVotes")),remove(wyrR("wyrVoteStatus"))]).catch(()=>{});
  await set(wyrR("wyrState"),{hostUid:H.uid,phase:"waiting",round:0});
}

async function wyrOnLeave(){
  if(wyrRoom){
    if(wyrHost)await update(wyrR("wyrState"),{phase:"closed"}).catch(()=>{});
    stopPresence();
    await remove(ref(db,"rooms/"+wyrRoom+"/players/"+H.uid)).catch(()=>{});
  }
  wyrMain();
}

// ---------- SHARED MODALS (STATS & COMPATIBILITY, PACKS, CUSTOM) ----------
function wyrStatsModalHtml(isOnline){
  let rows=[],pairAgree={},nameOf=k=>String(k);
  if(isOnline){
    const ids=wyrOnIds(),stMap=wyrOnState.stats||{};
    pairAgree=wyrOnState.pairAgree||{};
    nameOf=k=>wyrOnPlayers[k]?.name||"Player";
    rows=ids.map((id,idx)=>({
      key:id,idx,nm:nameOf(id),photo:wyrOnPlayers[id]?.photo||"",
      ...(stMap[id]||{pts:0,rounds:0,majority:0,minority:0,aPicks:0,bPicks:0})
    })).sort((a,b)=>b.pts-a.pts||b.majority-a.majority);
  }else if(wyrOff&&wyrOff.mode==="pass"){
    pairAgree=wyrOff.pairAgree||{};
    nameOf=k=>wyrOff.players[+k]||"Player";
    rows=wyrOff.players.map((nm,i)=>({
      key:String(i),idx:i,nm,photo:"",
      ...(wyrOff.stats[i]||{pts:0,rounds:0,majority:0,minority:0,aPicks:0,bPicks:0})
    })).sort((a,b)=>b.pts-a.pts||b.majority-a.majority);
  }
  const contrarian=[...rows].sort((a,b)=>b.minority-a.minority)[0];
  const hive=[...rows].sort((a,b)=>b.majority-a.majority)[0];
  const pairs=Object.entries(pairAgree).filter(([,v])=>v&&v.total>=1).map(([k,v])=>{
    const [u1,u2]=k.split("|");
    return {n1:nameOf(u1),n2:nameOf(u2),pct:Math.round((v.same/v.total)*100),same:v.same,total:v.total};
  }).sort((a,b)=>b.pct-a.pct||b.total-a.total);
  const bestPair=pairs[0]||null;
  const worstPair=pairs.length>1?pairs[pairs.length-1]:null;
  const isMin=(isOnline?wyrMeta.ruleMode:wyrCfg.ruleMode)==="minority";

  return '<div class="idg-modal" data-wyr="close-stats"><div class="idg-modal-box" onclick="event.stopPropagation()">'
    +'<div class="row" style="margin-bottom:8px"><h2 style="font-size:22px">📊 Stats &amp; Compatibility</h2><button type="button" class="ib" style="margin-left:auto" data-wyr="close-stats">✕</button></div>'
    +(rows.length?'<div class="tod-awards-grid">'
      +(hive&&hive.majority>0?'<div class="tod-award"><span>🧠</span><small>Hive Mind</small><b>'+esc(hive.nm)+'</b><em>'+hive.majority+' majority picks</em></div>':'')
      +(contrarian&&contrarian.minority>0?'<div class="tod-award"><span>😈</span><small>Contrarian</small><b>'+esc(contrarian.nm)+'</b><em>'+contrarian.minority+' minority picks</em></div>':'')
      +(bestPair?'<div class="tod-award"><span>💞</span><small>Same Brain</small><b>'+esc(bestPair.n1)+' &amp; '+esc(bestPair.n2)+'</b><em>'+bestPair.pct+'% match ('+bestPair.same+'/'+bestPair.total+')</em></div>':'')
      +(worstPair?'<div class="tod-award"><span>⚡</span><small>Opposites</small><b>'+esc(worstPair.n1)+' &amp; '+esc(worstPair.n2)+'</b><em>'+worstPair.pct+'% match ('+worstPair.same+'/'+worstPair.total+')</em></div>':'')
    +'</div>':'<p class="idg-small">Play at least 1 round to unlock group awards &amp; compatibility.</p>')
    +rows.map((r,pos)=>{
      const col=WYR_COLORS[r.idx%WYR_COLORS.length];
      const av=r.photo?'<img class="idg-avatar" style="width:38px;height:38px" src="'+esc(r.photo)+'">'
        :'<div class="tod-ppill-av" style="width:36px;height:36px;background:'+col+'">'+esc((r.nm||"?")[0].toUpperCase())+'</div>';
      return '<div class="idg-score-row" style="margin:6px 0">'+av
        +'<div style="min-width:0;flex:1"><b style="display:block;overflow-wrap:anywhere">'+(pos===0&&r.rounds>0?'👑 ':'')+esc(r.nm)+'</b>'
        +'<small class="idg-small">Majority '+r.majority+' · Minority '+r.minority+' · A:'+r.aPicks+' / B:'+r.bPicks+'</small></div>'
        +(isMin?'<span class="idg-score-num">'+r.pts+'</span>':'<span class="idg-score-num" style="font-size:15px">'+r.rounds+' rds</span>')+'</div>';
    }).join("")
    +(pairs.length?'<h3 style="margin:14px 2px 6px;font-size:13px;color:var(--dim);letter-spacing:1px;text-transform:uppercase">Pair Compatibility</h3>'
      +pairs.slice(0,6).map(pr=>'<div class="wyr-compat-card"><div><b>'+esc(pr.n1)+' + '+esc(pr.n2)+'</b><small>Agreed on '+pr.same+' of '+pr.total+' dilemmas</small></div><span class="wyr-compat-pct">'+pr.pct+'%</span></div>').join(""):'')
    +'<div style="display:grid;gap:8px;margin-top:12px">'
    +(isOnline&&wyrHost?'<button type="button" class="btn ghost" style="margin:0" data-wyr="on-lobby">Back to Room Lobby</button>':'')
    +'<button type="button" class="btn" style="margin:0" data-wyr="close-stats">Keep Playing</button>'
    +'</div></div></div>';
}

function wyrPacksModalHtml(isOnline){
  const active=isOnline?(Array.isArray(wyrMeta.packs)?wyrMeta.packs:[]):wyrCfg.packs;
  const canEdit=!isOnline||wyrHost;
  const total=wyrPoolFor(active,isOnline?wyrOnCustomList():(wyrCfg.custom||[])).length;
  return '<div class="idg-modal" data-wyr="close-packs"><div class="idg-modal-box" onclick="event.stopPropagation()">'
    +'<div class="row" style="margin-bottom:8px"><h2 style="font-size:21px">📦 Live Packs ('+total+' cards)</h2><button type="button" class="ib" style="margin-left:auto" data-wyr="close-packs">✕</button></div>'
    +(canEdit?'<div class="wyr-preset-row">'
      +'<button type="button" class="wyr-preset-btn fam" data-wyr="'+(isOnline?'on-preset':'preset')+'" data-v="family">🏡 Family Only</button>'
      +'<button type="button" class="wyr-preset-btn chaos" data-wyr="'+(isOnline?'on-preset':'preset')+'" data-v="chaos">🔥 Chaos Mix</button>'
      +'<button type="button" class="wyr-preset-btn" data-wyr="'+(isOnline?'on-preset':'preset')+'" data-v="all">✨ All 6</button>'
    +'</div>':'<p class="idg-small" style="margin:0 0 10px">Only the host can change active packs.</p>')
    +'<div class="wyr-pack-grid">'+(typeof chifIsFamilySafe==="function"&&chifIsFamilySafe()?WYR_PACKS.filter(pk=>["family","top","powers"].includes(pk.id)):WYR_PACKS).map(pk=>{
      const on=active.includes(pk.id);
      return '<button type="button" class="wyr-pack-btn '+(on?'on':'')+'" style="--pc:'+pk.c+';--pbg1:'+pk.bg+';--pglow:'+pk.glow+'" data-wyr="'+(isOnline?'on-toggle-pack':'toggle-pack')+'" data-v="'+pk.id+'" '+(canEdit?'':'disabled')+'>'
        +'<b>'+pk.ico+' '+pk.name+'</b><small>'+pk.desc+'</small>'
        +'<span class="wyr-pack-cnt">'+(WYR_DECK[pk.id]||[]).length+' dilemmas</span></button>';
    }).join("")+'</div>'
    +'<button type="button" class="btn" style="margin:12px 0 0" data-wyr="close-packs">Done</button>'
    +'</div></div>';
}

function wyrCustomModalHtml(isOnline){
  const list=isOnline?wyrOnCustomList():(wyrCfg.custom||[]);
  return '<div class="idg-modal" data-wyr="close-custom"><div class="idg-modal-box" onclick="event.stopPropagation()">'
    +'<div class="row" style="margin-bottom:8px"><h2 style="font-size:21px">✨ Custom Dilemmas ('+list.length+')</h2><button type="button" class="ib" style="margin-left:auto" data-wyr="close-custom">✕</button></div>'
    +'<p class="idg-small" style="margin:0 0 10px">'+(isOnline?'Anyone in the room can drop custom dilemmas straight into the live deck!':'Saved on this device and shuffled into your games automatically.')+'</p>'
    +'<label class="idg-field" style="margin:6px 0">Option A<input id="wyr-ca" maxlength="160" placeholder="e.g. Never be able to use Google Maps again"></label>'
    +'<label class="idg-field" style="margin:6px 0">Option B<input id="wyr-cb" maxlength="160" placeholder="e.g. Never be able to use headphones again"></label>'
    +'<label class="idg-field" style="margin:6px 0">Debate Spark (optional)<input id="wyr-ct" maxlength="140" placeholder="e.g. Which one ruins a solo trip faster?"></label>'
    +'<button type="button" class="btn" style="margin:8px 0 10px;padding:12px;font-size:16px" data-wyr="'+(isOnline?'on-add-custom':'add-custom')+'">+ Add Custom Dilemma</button>'
    +'<div style="max-height:32vh;overflow:auto">'
    +(list.length?list.map((c,i)=>{
      const canDel=!isOnline||wyrHost||c.byUid===H.uid;
      return '<div class="tod-custom-row" style="flex-direction:column;align-items:stretch;gap:4px">'
        +'<div style="display:flex;align-items:center;gap:6px"><span class="tod-custom-tag t">A</span><span style="flex:1;font-size:13px">'+esc(c.a)+'</span>'
        +(canDel?'<button type="button" class="ib" style="width:30px;height:30px;font-size:13px" data-wyr="'+(isOnline?'on-del-custom':'del-custom')+'" data-i="'+(isOnline?esc(c.id):i)+'">✕</button>':'')+'</div>'
        +'<div style="display:flex;align-items:center;gap:6px"><span class="tod-custom-tag d">B</span><span style="flex:1;font-size:13px">'+esc(c.b)+'</span></div>'
        +(c.by?'<small class="idg-small">Added by '+esc(c.by)+'</small>':'')
      +'</div>';
    }).join(""):'<p class="idg-small" style="text-align:center;padding:12px">No custom dilemmas yet. Drop a brutal one above!</p>')
    +'</div></div></div>';
}

// ---------- RENDERING ----------
function wyrRender(){
  if(typeof chifIsFamilySafe==="function"&&chifIsFamilySafe()){if(wyrCfg&&Array.isArray(wyrCfg.packs)){const ok=wyrCfg.packs.filter(id=>["family","top","powers"].includes(id));wyrCfg.packs=ok.length?ok:["family"];}}
  if(!wyrScreen)return;
  const artThumb=window.CHIF_ART&&window.CHIF_ART.isReady("wouldYouRather")
    ?('<div class="wyr-hero-thumb">'+window.CHIF_ART.imgHtml("wouldYouRather","","Would You Rather")+'</div>')
    :'<div class="wyr-hero-thumb" style="display:grid;place-items:center;font-size:36px">⚖️</div>';
  const totalBuiltIn=WYR_PACKS.reduce((a,p)=>a+(WYR_DECK[p.id]||[]).length,0);

  // 1. HUB
  if(wyrScreen==="hub"){
    renderToApp("wyr:hub",
      '<div class="row b-page-head"><button type="button" class="ib" data-wyr="exit">‹</button><h2>Would You Rather</h2></div>'
      +'<div class="b-flow">'
      +'<div class="wyr-hero">'+artThumb+'<div class="wyr-hero-copy"><small>HARD · UNHINGED · DEEP · FAMILY</small><b>Pick Your Poison</b><p>'+totalBuiltIn+' thought-provoking dilemmas built to spark real debates — zero cheese.</p></div></div>'
      +'<button type="button" class="wyr-hub-btn m-off" data-wyr="go-off-setup"><span class="cg-m-ico">📱</span><span><b>Pass &amp; Play (Offline)</b><small>Secret voting on 1 phone, dramatic split reveal, minority penalties &amp; compatibility.</small></span></button>'
      +'<button type="button" class="wyr-hub-btn m-circle" data-wyr="go-circle"><span class="cg-m-ico">🗣️</span><span><b>Quick Circle Debate (Offline)</b><small>Zero passing needed — read aloud, argue, tally the room &amp; flip instantly.</small></span></button>'
      +'<button type="button" class="wyr-hub-btn m-on" data-wyr="on-hostform"><span class="cg-m-ico">🌐</span><span><b>Online Multiplayer (Host)</b><small>Create a room code — everyone votes secretly on their own phone with live avatars.</small></span></button>'
      +'<button type="button" class="btn ghost" style="margin:0" data-wyr="on-joinform">🔑 Join an Online Room</button>'
      +'</div>'
      +(wyrErr?'<div class="idg-error">'+esc(wyrErr)+'</div>':'')
      +'<p class="idg-small" style="text-align:center;margin-top:12px">Would You Rather · '+totalBuiltIn+' dilemmas across 6 packs · '+BUILD+'</p>'
    );
    return;
  }

  // 2. OFFLINE SETUP
  if(wyrScreen==="off-setup"){
    const n=wyrCfg.players.length;
    const poolCnt=wyrPoolFor(wyrCfg.packs,wyrCfg.custom||[]).length;
    renderToApp("wyr:off-setup",
      '<div class="row b-page-head"><button type="button" class="ib" data-wyr="back-hub">‹</button><h2>Offline Setup</h2>'
      +'<button type="button" class="chip" style="margin-left:auto" data-wyr="open-custom">✨ Custom ('+(wyrCfg.custom||[]).length+')</button></div>'
      +'<div class="b-flow">'
      +'<div class="sec"><h3><span>Play Style</span></h3><div class="chips">'
      +'<button type="button" class="chip '+(wyrCfg.playStyle==="pass"?'on':'')+'" data-wyr="style" data-v="pass">🤫 Secret Pass &amp; Play</button>'
      +'<button type="button" class="chip '+(wyrCfg.playStyle==="circle"?'on':'')+'" data-wyr="style" data-v="circle">🗣️ Quick Circle (No Passing)</button>'
      +'</div><p class="idg-small" style="margin:8px 0 0">'+(wyrCfg.playStyle==="pass"?'Each player secretly taps A or B before the split percentage &amp; compatibility reveal.':'Great for dinner tables, road trips, or big groups — no need to pass the phone!')+'</p></div>'
      +(wyrCfg.playStyle==="pass"
        ?'<div class="sec"><h3><span>Players ('+n+'/16)</span><span style="display:flex;gap:6px"><button type="button" class="chip" style="padding:4px 10px;font-size:12px" data-wyr="crew">👥 Load the crew</button><button type="button" class="chip" style="padding:4px 10px;font-size:12px" data-wyr="clearp">Clear</button></span></h3>'
          +wyrCfg.players.map((p,i)=>'<div class="row"><input data-wyr-p="'+i+'" value="'+esc(p)+'" placeholder="Player '+(i+1)+'" maxlength="16" autocomplete="off"><button type="button" class="ib" data-wyr="delp" data-i="'+i+'" '+(n<=2?'disabled':'')+'>✕</button></div>').join("")
          +'<button type="button" class="btn ghost" style="margin:8px 0 0;padding:12px" data-wyr="addp" '+(n>=16?'disabled':'')+'>+ Add player</button></div>'
          +'<div class="sec"><h3><span>Rules</span></h3><div class="chips">'
          +'<button type="button" class="chip '+(wyrCfg.ruleMode==="minority"?'on':'')+'" data-wyr="rule" data-v="minority">🎯 Minority Rule (+1 pt)</button>'
          +'<button type="button" class="chip '+(wyrCfg.ruleMode==="debate"?'on':'')+'" data-wyr="rule" data-v="debate">🗣️ Pure Debate</button>'
          +(wyrCfg.ruleMode==="minority"?'<button type="button" class="chip '+(wyrCfg.drinksOn?'on':'')+'" data-wyr="toggle-drinks">🍻 Minority Sips: '+(wyrCfg.drinksOn?'On':'Off')+'</button>':'')
          +'</div><p class="idg-small" style="margin:8px 0 0">'+(wyrCfg.ruleMode==="minority"?'Majority voters score +1 pt. Outnumbered minority loses the round'+(wyrCfg.drinksOn?' &amp; takes a sip!':'.'):'No points or penalties — just secret voting, debate sparks &amp; pair compatibility!')+'</p></div>'
        :'')
      +'<div class="sec"><h3><span>Dilemma Packs</span><span>'+poolCnt+' loaded</span></h3>'
      +'<div class="wyr-preset-row">'
      +'<button type="button" class="wyr-preset-btn fam" data-wyr="preset" data-v="family">🏡 Family Mode</button>'
      +'<button type="button" class="wyr-preset-btn chaos" data-wyr="preset" data-v="chaos">🔥 Chaos &amp; Hard</button>'
      +'<button type="button" class="wyr-preset-btn" data-wyr="preset" data-v="all">✨ All 6</button>'
      +'</div>'
      +'<div class="wyr-pack-grid">'+(typeof chifIsFamilySafe==="function"&&chifIsFamilySafe()?WYR_PACKS.filter(pk=>["family","top","powers"].includes(pk.id)):WYR_PACKS).map(pk=>{
        const on=wyrCfg.packs.includes(pk.id);
        return '<button type="button" class="wyr-pack-btn '+(on?'on':'')+'" style="--pc:'+pk.c+';--pbg1:'+pk.bg+';--pglow:'+pk.glow+'" data-wyr="toggle-pack" data-v="'+pk.id+'">'
          +'<b>'+pk.ico+' '+pk.name+'</b><small>'+pk.desc+'</small>'
          +'<span class="wyr-pack-cnt">'+(WYR_DECK[pk.id]||[]).length+' dilemmas</span></button>';
      }).join("")+'</div></div>'
      +(wyrErr?'<div class="idg-error">'+esc(wyrErr)+'</div>':'')
      +'<button type="button" class="btn" data-wyr="start-off">⚖️ Start Game ('+poolCnt+' dilemmas)</button>'
      +'</div>'
      +(wyrCustomOpen?wyrCustomModalHtml(false):'')
    );
    return;
  }

  // 3. OFFLINE LIVE PLAY
  if(wyrScreen==="off-play"&&wyrOff){
    const c=wyrOff.card,pk=wyrPackObj(c.pack);
    let body="";
    if(wyrOff.mode==="circle"){
      const tot=wyrOff.circleA+wyrOff.circleB;
      const pctA=tot?Math.round((wyrOff.circleA/tot)*100):50;
      const pctB=tot?100-pctA:50;
      body='<div class="wyr-arena">'
        +'<div class="wyr-top-meta"><span class="wyr-round-pill">Dilemma #'+wyrOff.round+'</span><span class="wyr-pack-pill">'+pk.ico+' '+pk.name+(c.customBy?' · '+esc(c.customBy):'')+'</span></div>'
        +'<div class="wyr-q-head">Would You Rather…</div>'
        +'<div class="wyr-split">'
        +'<button type="button" class="wyr-opt a" data-wyr="circle-a"><div class="wyr-opt-top"><span class="wyr-opt-badge">Option A</span>'+(tot?'<span class="wyr-opt-pct">'+pctA+'%</span>':'')+'</div><div class="wyr-opt-txt">'+esc(c.a)+'</div></button>'
        +'<div class="wyr-or-badge">OR</div>'
        +'<button type="button" class="wyr-opt b" data-wyr="circle-b"><div class="wyr-opt-top"><span class="wyr-opt-badge">Option B</span>'+(tot?'<span class="wyr-opt-pct">'+pctB+'%</span>':'')+'</div><div class="wyr-opt-txt">'+esc(c.b)+'</div></button>'
        +'</div>'
        +(tot?'<div class="wyr-bar-wrap"><div class="wyr-bar-a" style="width:'+pctA+'%"></div><div class="wyr-bar-b" style="width:'+pctB+'%"></div></div>':'')
        +'<div class="wyr-circle-counts">'
        +'<button type="button" class="wyr-cbtn a" data-wyr="circle-a"><span>Tap +1 for A</span><b>'+wyrOff.circleA+'</b></button>'
        +'<button type="button" class="wyr-cbtn b" data-wyr="circle-b"><span>Tap +1 for B</span><b>'+wyrOff.circleB+'</b></button>'
        +'</div>'
        +(c.twist?(wyrOff.sparkOpen
          ?'<div class="wyr-spark"><small>💬 Debate Spark</small><b>'+esc(c.twist)+'</b></div>'
          :'<button type="button" class="btn ghost" style="margin:2px 0 0;padding:11px;font-size:14.5px" data-wyr="toggle-spark">💬 Reveal Follow-Up Debate Twist</button>'):'')
        +'</div>'
        +'<div style="display:grid;grid-template-columns:1fr auto;gap:8px">'
        +'<button type="button" class="btn" style="margin:0" data-wyr="off-next">Next Dilemma →</button>'
        +'<button type="button" class="btn ghost" style="margin:0;padding:0 16px" data-wyr="circle-reset">↺</button>'
        +'</div>';
    }else{
      // Secret Pass & Play
      const strip='<div class="tod-pstrip">'+wyrOff.players.map((nm,i)=>{
        const voted=Boolean(wyrOff.votes[i]);
        const active=wyrOff.phase!=="reveal"&&wyrOff.turnIdx===i;
        const col=WYR_COLORS[i%WYR_COLORS.length];
        return '<div class="tod-ppill '+(active?'active':'')+'"><div class="tod-ppill-av" style="background:'+col+'">'+esc((nm||"?")[0].toUpperCase())+'</div>'
          +'<div><b>'+esc(nm)+'</b><small>'+(voted?'✓ Locked':active?'Voting…':'Waiting')+'</small></div></div>';
      }).join("")+'</div>';

      if(wyrOff.phase==="pass-ready"){
        const curName=wyrOff.players[wyrOff.turnIdx]||"Player";
        const col=WYR_COLORS[wyrOff.turnIdx%WYR_COLORS.length];
        body=strip+'<div class="wyr-arena">'
          +'<div class="wyr-top-meta"><span class="wyr-round-pill">Round '+wyrOff.round+'</span><span class="wyr-pack-pill">'+pk.ico+' '+pk.name+'</span></div>'
          +'<div class="wyr-pass-shield">'
          +'<div class="wyr-pass-av" style="background:'+col+'">'+esc(curName[0].toUpperCase())+'</div>'
          +'<small class="b-overline">PASS THE PHONE TO</small>'
          +'<h2 style="font-size:30px;margin:0">'+esc(curName)+'</h2>'
          +'<p class="idg-small" style="margin:0">Keep your vote secret until everyone locks in!</p>'
          +'<button type="button" class="btn" style="margin:6px 0 0" data-wyr="pass-open">I’m '+esc(curName)+' — Show Dilemma</button>'
          +(Object.keys(wyrOff.votes).length>=2?'<button type="button" class="btn ghost" style="margin:0;padding:10px;font-size:14px" data-wyr="off-force-reveal">Reveal Votes Now ('+Object.keys(wyrOff.votes).length+' voted)</button>':'')
          +'</div></div>';
      }else if(wyrOff.phase==="pass-vote"){
        const curName=wyrOff.players[wyrOff.turnIdx]||"Player";
        body=strip+'<div class="wyr-arena">'
          +'<div class="wyr-top-meta"><span class="wyr-round-pill">'+esc(curName)+'’s Vote</span><span class="wyr-pack-pill">'+pk.ico+' '+pk.name+'</span></div>'
          +'<div class="wyr-q-head">Would You Rather…</div>'
          +'<div class="wyr-split">'
          +'<button type="button" class="wyr-opt a" data-wyr="off-vote" data-v="A"><div class="wyr-opt-top"><span class="wyr-opt-badge">Option A</span></div><div class="wyr-opt-txt">'+esc(c.a)+'</div></button>'
          +'<div class="wyr-or-badge">OR</div>'
          +'<button type="button" class="wyr-opt b" data-wyr="off-vote" data-v="B"><div class="wyr-opt-top"><span class="wyr-opt-badge">Option B</span></div><div class="wyr-opt-txt">'+esc(c.b)+'</div></button>'
          +'</div>'
          +'<p class="idg-small" style="text-align:center;margin:2px 0 0">Tap A or B to lock in secretly.</p>'
          +'</div>';
      }else if(wyrOff.phase==="reveal"&&wyrOff.reveal){
        const rv=wyrOff.reveal;
        const vPills=list=>list.map(i=>{
          const col=WYR_COLORS[i%WYR_COLORS.length];
          return '<span class="wyr-vpill"><span class="wyr-vpill-init" style="background:'+col+'">'+esc((wyrOff.players[i]||"?")[0].toUpperCase())+'</span>'+esc(wyrOff.players[i])+'</span>';
        }).join("");
        let verdictCls="split",verdictTxt="";
        if(rv.outcome==="unanimous"){
          verdictCls="unanimous";
          verdictTxt="🎉 UNANIMOUS! Everyone agreed on Option "+rv.majoritySide+"!";
        }else if(rv.outcome==="tie"){
          verdictCls="split";
          verdictTxt="⚖️ DEADLOCKED 50/50 SPLIT! Nobody is outnumbered.";
        }else{
          verdictCls="minority";
          const losers=(rv.minoritySide==="A"?rv.aIds:rv.bIds).map(i=>wyrOff.players[i]).join(", ");
          verdictTxt="🎯 OUTNUMBERED ("+rv.minoritySide+"): "+losers+(wyrCfg.ruleMode==="minority"?(wyrCfg.drinksOn?" — take a sip! 🍻":" — majority gets +1 pt!"):" — defend yourselves!");
        }
        body='<div class="wyr-arena">'
          +'<div class="wyr-top-meta"><span class="wyr-round-pill">Round '+wyrOff.round+' Reveal</span><span class="wyr-pack-pill">'+pk.ico+' '+pk.name+'</span></div>'
          +'<div class="wyr-bar-wrap"><div class="wyr-bar-a" style="width:'+rv.pctA+'%"></div><div class="wyr-bar-b" style="width:'+rv.pctB+'%"></div></div>'
          +'<div class="wyr-split">'
          +'<div class="wyr-opt a '+(rv.majoritySide==="A"?'winner-side':rv.minoritySide==="A"?'loser-side':'')+'"><div class="wyr-opt-top"><span class="wyr-opt-badge">Option A · '+rv.aIds.length+'</span><span class="wyr-opt-pct">'+rv.pctA+'%</span></div><div class="wyr-opt-txt">'+esc(c.a)+'</div><div class="wyr-voters">'+(rv.aIds.length?vPills(rv.aIds):'<span class="idg-small" style="color:#dbeafe">Nobody picked A</span>')+'</div></div>'
          +'<div class="wyr-or-badge">OR</div>'
          +'<div class="wyr-opt b '+(rv.majoritySide==="B"?'winner-side':rv.minoritySide==="B"?'loser-side':'')+'"><div class="wyr-opt-top"><span class="wyr-opt-badge">Option B · '+rv.bIds.length+'</span><span class="wyr-opt-pct">'+rv.pctB+'%</span></div><div class="wyr-opt-txt">'+esc(c.b)+'</div><div class="wyr-voters">'+(rv.bIds.length?vPills(rv.bIds):'<span class="idg-small" style="color:#ffe4e6">Nobody picked B</span>')+'</div></div>'
          +'</div>'
          +'<div class="wyr-verdict '+verdictCls+'">'+esc(verdictTxt)+'</div>'
          +(c.twist?'<div class="wyr-spark"><small>💬 Debate Spark</small><b>'+esc(c.twist)+'</b></div>':'')
          +'</div>'
          +'<button type="button" class="btn" style="margin:0" data-wyr="off-next">Next Dilemma →</button>';
      }
    }

    renderToApp("wyr:off-play",
      '<div class="row b-page-head"><button type="button" class="ib" data-wyr="back-off-setup">‹</button><h2>Would You Rather</h2>'
      +'<div style="margin-left:auto;display:flex;gap:6px">'
      +(wyrOff.mode==="pass"?'<button type="button" class="chip" style="padding:6px 10px;font-size:13px" data-wyr="open-stats">📊</button>':'')
      +'<button type="button" class="chip" style="padding:6px 10px;font-size:13px" data-wyr="open-packs">📦</button>'
      +'<button type="button" class="chip" style="padding:6px 10px;font-size:13px" data-wyr="open-custom">✨</button>'
      +'</div></div>'
      +'<div class="b-flow">'+body+'</div>'
      +(wyrStatsOpen?wyrStatsModalHtml(false):'')
      +(wyrPacksOpen?wyrPacksModalHtml(false):'')
      +(wyrCustomOpen?wyrCustomModalHtml(false):'')
    );
    return;
  }

  // 4. ONLINE CREATE / JOIN
  if(wyrScreen==="on-create"||wyrScreen==="on-join"){
    const isCreate=wyrScreen==="on-create";
    renderToApp("wyr:"+wyrScreen,
      '<div class="row b-page-head"><button type="button" class="ib" data-wyr="back-hub">‹</button><h2>'+(isCreate?'Host Online Room':'Join Online Room')+'</h2></div>'
      +'<div class="b-flow">'
      +profileFieldHtml()
      +(!isCreate?'<div class="sec idg-code-entry"><label class="idg-field">7-character room code<input id="wyr-code" maxlength="7" value="'+esc(wyrJoinCode)+'" placeholder="ABC1234" autocomplete="off"></label></div>':'')
      +(wyrErr?'<div class="idg-error">'+esc(wyrErr)+'</div>':'')
      +'<button type="button" class="btn" data-wyr="'+(isCreate?'on-make':'on-join')+'">'+(isCreate?'Create Would You Rather Room':'Join Room')+'</button>'
      +'</div>'
    );
    return;
  }

  // 5. ONLINE LOBBY
  if(wyrScreen==="on-lobby"){
    const ids=wyrOnIds();
    const activePacks=Array.isArray(wyrMeta.packs)&&wyrMeta.packs.length?wyrMeta.packs:["top"];
    const customList=wyrOnCustomList();
    const poolCnt=wyrPoolFor(activePacks,customList).length;
    renderToApp("wyr:on-lobby",
      '<div class="row b-page-head"><button type="button" class="ib" data-wyr="on-leave">‹</button><h2>WYR Lobby</h2>'
      +'<button type="button" class="chip" style="margin-left:auto" data-wyr="open-custom">✨ Custom ('+customList.length+')</button></div>'
      +'<div class="b-flow">'
      +'<div class="sec" style="text-align:center"><small class="b-overline">SHARE THIS ROOM CODE</small><div class="idg-code">'+esc(wyrRoom)+'</div>'
      +'<p class="idg-small" style="margin:0">Everyone votes secretly on their own phone — then avatars reveal live!</p></div>'
      +'<div class="sec"><h3><span>Players</span><span>'+ids.length+' joined</span></h3>'
      +ids.map(id=>{
        const pl=wyrOnPlayers[id]||{};
        return '<div class="idg-player"><img class="idg-avatar" src="'+esc(pl.photo||"")+'">'
          +'<div style="min-width:0;flex:1"><b style="display:block;overflow-wrap:anywhere">'+esc(pl.name||"Player")+(id===H.uid?' (You)':'')+'</b>'
          +'<small class="idg-small">'+(id===wyrMeta.hostUid?'👑 Host':'Player')+'</small></div></div>';
      }).join("")+'</div>'
      +(wyrHost
        ?'<div class="sec"><h3><span>Dilemma Packs</span><span>'+poolCnt+' cards</span></h3>'
          +'<div class="wyr-preset-row">'
          +'<button type="button" class="wyr-preset-btn fam" data-wyr="on-preset" data-v="family">🏡 Family Mode</button>'
          +'<button type="button" class="wyr-preset-btn chaos" data-wyr="on-preset" data-v="chaos">🔥 Chaos &amp; Hard</button>'
          +'<button type="button" class="wyr-preset-btn" data-wyr="on-preset" data-v="all">✨ All 6</button>'
          +'</div>'
          +'<div class="wyr-pack-grid">'+(typeof chifIsFamilySafe==="function"&&chifIsFamilySafe()?WYR_PACKS.filter(pk=>["family","top","powers"].includes(pk.id)):WYR_PACKS).map(pk=>{
            const on=activePacks.includes(pk.id);
            return '<button type="button" class="wyr-pack-btn '+(on?'on':'')+'" style="--pc:'+pk.c+';--pbg1:'+pk.bg+';--pglow:'+pk.glow+'" data-wyr="on-toggle-pack" data-v="'+pk.id+'">'
              +'<b>'+pk.ico+' '+pk.name+'</b><small>'+pk.desc+'</small>'
              +'<span class="wyr-pack-cnt">'+(WYR_DECK[pk.id]||[]).length+' dilemmas</span></button>';
          }).join("")+'</div></div>'
          +'<div class="sec"><h3><span>Rules &amp; Timer</span></h3><div class="chips">'
          +'<button type="button" class="chip '+(wyrMeta.ruleMode!=="debate"?'on':'')+'" data-wyr="on-rule" data-v="minority">🎯 Minority Rule (+1 pt)</button>'
          +'<button type="button" class="chip '+(wyrMeta.ruleMode==="debate"?'on':'')+'" data-wyr="on-rule" data-v="debate">🗣️ Pure Debate</button>'
          +(wyrMeta.ruleMode!=="debate"?'<button type="button" class="chip '+(wyrMeta.drinksOn!==false?'on':'')+'" data-wyr="on-toggle-drinks">🍻 Minority Sips: '+(wyrMeta.drinksOn!==false?'On':'Off')+'</button>':'')
          +'</div><h3 style="margin-top:14px"><span>Vote Timer</span></h3><div class="chips">'
          +[0,20,30,45].map(sec=>'<button type="button" class="chip '+((+wyrMeta.timerSec||0)===sec?'on':'')+'" data-wyr="on-timer" data-v="'+sec+'">'+(sec?sec+'s':'Off')+'</button>').join("")
          +'</div></div>'
          +'<button type="button" class="btn" data-wyr="on-start" '+(ids.length<2?'disabled':'')+'>⚖️ Start Would You Rather ('+ids.length+' players)</button>'
        :'<div class="sec" style="text-align:center"><p style="margin:0 0 8px"><b>Active Packs:</b> '+activePacks.map(pid=>wyrPackObj(pid).ico+' '+wyrPackObj(pid).name).join(" · ")+'</p>'
          +'<p class="idg-small" style="margin:0">Waiting for the host to start… Tap ✨ Custom above to sneak your own dilemmas into the deck!</p></div>')
      +(wyrErr?'<div class="idg-error">'+esc(wyrErr)+'</div>':'')
      +'</div>'
      +'<p class="idg-small" style="text-align:center;margin-top:10px">Would You Rather · Room '+esc(wyrRoom)+' · '+BUILD+'</p>'
      +(wyrCustomOpen?wyrCustomModalHtml(true):'')
    );
    return;
  }

  // 6. ONLINE LIVE GAME
  if(wyrScreen==="on-game"){
    const st=wyrOnState||{};
    const c=st.card||{a:"",b:"",pack:"top",twist:""};
    const pk=wyrPackObj(c.pack);
    const ids=wyrOnIds();
    let body="";

    if(st.phase==="voting"){
      const votedCount=ids.filter(id=>Boolean(wyrOnVoteStatus[id])).length;
      const pct=ids.length?Math.round((votedCount/ids.length)*100):0;
      const secLeft=st.voteUntil?Math.max(0,Math.ceil((st.voteUntil-Date.now())/1000)):0;
      body='<div class="wyr-arena">'
        +'<div class="wyr-top-meta"><span class="wyr-round-pill">Round '+(st.round||1)+'</span>'
        +(st.voteUntil?'<span class="wyr-round-pill" style="border-color:#ff5c76;color:#ff9fb2">⏱️ <span id="wyr-clk">'+secLeft+'s</span></span>':'')
        +'<span class="wyr-pack-pill">'+pk.ico+' '+pk.name+(c.customBy?' · '+esc(c.customBy):'')+'</span></div>'
        +'<div class="wyr-q-head">Would You Rather…</div>'
        +'<div class="wyr-split">'
        +'<button type="button" class="wyr-opt a '+(wyrOnMyVote==="A"?'picked':wyrOnMyVote==="B"?'dimmed':'')+'" data-wyr="on-vote" data-v="A">'
        +'<div class="wyr-opt-top"><span class="wyr-opt-badge">'+(wyrOnMyVote==="A"?'✓ Picked A':'Option A')+'</span></div>'
        +'<div class="wyr-opt-txt">'+esc(c.a)+'</div></button>'
        +'<div class="wyr-or-badge">OR</div>'
        +'<button type="button" class="wyr-opt b '+(wyrOnMyVote==="B"?'picked':wyrOnMyVote==="A"?'dimmed':'')+'" data-wyr="on-vote" data-v="B">'
        +'<div class="wyr-opt-top"><span class="wyr-opt-badge">'+(wyrOnMyVote==="B"?'✓ Picked B':'Option B')+'</span></div>'
        +'<div class="wyr-opt-txt">'+esc(c.b)+'</div></button>'
        +'</div>'
        +'<p class="idg-small" style="text-align:center;margin:2px 0 0">'+(wyrOnMyVote?'✓ Vote locked secretly! You can still switch before everyone finishes.':'Tap Option A or Option B to lock in your secret vote.')+'</p>'
        +'</div>'
        +'<div class="sec"><h3><span>Votes locked in</span><span>'+votedCount+' / '+ids.length+'</span></h3>'
        +'<div class="nhie-progress"><div style="width:'+pct+'%"></div></div>'
        +'<div class="wyr-voters" style="margin-top:9px">'+ids.map(id=>{
          const pl=wyrOnPlayers[id]||{},ok=Boolean(wyrOnVoteStatus[id]);
          return '<span class="wyr-vpill '+(id===H.uid?'me':'')+'" style="'+(ok?'border-color:#4ec59e;background:#123b32':'opacity:.62')+'">'
            +'<img src="'+esc(pl.photo||"")+'">'+esc(pl.name||"Player")+(ok?' ✓':'')+'</span>';
        }).join("")+'</div></div>'
        +(wyrHost?'<div style="display:grid;grid-template-columns:1fr auto;gap:8px">'
          +'<button type="button" class="btn" style="margin:0" data-wyr="on-reveal-now">👁️ Reveal Votes Now</button>'
          +'<button type="button" class="btn ghost" style="margin:0;padding:0 14px" data-wyr="on-next" title="Skip dilemma">🔀 Skip</button>'
          +'</div>':'');
    }else if(st.phase==="reveal"&&st.reveal){
      const rv=st.reveal;
      const aIds=Array.isArray(rv.aIds)?rv.aIds:[];
      const bIds=Array.isArray(rv.bIds)?rv.bIds:[];
      const vPills=list=>list.map(id=>{
        const pl=wyrOnPlayers[id]||{};
        return '<span class="wyr-vpill '+(id===H.uid?'me':'')+'"><img src="'+esc(pl.photo||"")+'">'+esc(pl.name||"Player")+'</span>';
      }).join("");
      let verdictCls="split",verdictTxt="";
      if(rv.outcome==="unanimous"){
        verdictCls="unanimous";
        verdictTxt="🎉 UNANIMOUS! The whole room agreed on Option "+rv.majoritySide+"!";
      }else if(rv.outcome==="tie"){
        verdictCls="split";
        verdictTxt="⚖️ DEADLOCKED 50/50 SPLIT! Nobody is outnumbered.";
      }else{
        verdictCls="minority";
        const losers=(rv.minoritySide==="A"?aIds:bIds).map(id=>wyrOnPlayers[id]?.name||"Player").join(", ");
        verdictTxt="🎯 OUTNUMBERED ("+rv.minoritySide+"): "+losers+(wyrMeta.ruleMode!=="debate"?(wyrMeta.drinksOn!==false?" — take a sip! 🍻":" — majority gets +1 pt!"):" — defend your pick!");
      }
      body='<div class="wyr-arena">'
        +'<div class="wyr-top-meta"><span class="wyr-round-pill">Round '+(st.round||1)+' Reveal</span><span class="wyr-pack-pill">'+pk.ico+' '+pk.name+'</span></div>'
        +'<div class="wyr-bar-wrap"><div class="wyr-bar-a" style="width:'+rv.pctA+'%"></div><div class="wyr-bar-b" style="width:'+rv.pctB+'%"></div></div>'
        +'<div class="wyr-split">'
        +'<div class="wyr-opt a '+(rv.majoritySide==="A"?'winner-side':rv.minoritySide==="A"?'loser-side':'')+'"><div class="wyr-opt-top"><span class="wyr-opt-badge">Option A · '+aIds.length+'</span><span class="wyr-opt-pct">'+rv.pctA+'%</span></div><div class="wyr-opt-txt">'+esc(c.a)+'</div><div class="wyr-voters">'+(aIds.length?vPills(aIds):'<span class="idg-small" style="color:#dbeafe">Nobody picked A</span>')+'</div></div>'
        +'<div class="wyr-or-badge">OR</div>'
        +'<div class="wyr-opt b '+(rv.majoritySide==="B"?'winner-side':rv.minoritySide==="B"?'loser-side':'')+'"><div class="wyr-opt-top"><span class="wyr-opt-badge">Option B · '+bIds.length+'</span><span class="wyr-opt-pct">'+rv.pctB+'%</span></div><div class="wyr-opt-txt">'+esc(c.b)+'</div><div class="wyr-voters">'+(bIds.length?vPills(bIds):'<span class="idg-small" style="color:#ffe4e6">Nobody picked B</span>')+'</div></div>'
        +'</div>'
        +'<div class="wyr-verdict '+verdictCls+'">'+esc(verdictTxt)+'</div>'
        +(c.twist?'<div class="wyr-spark"><small>💬 Debate Spark</small><b>'+esc(c.twist)+'</b></div>':'')
        +'</div>'
        +(wyrHost?'<button type="button" class="btn" style="margin:0" data-wyr="on-next">Next Dilemma →</button>'
          :'<div class="tod-wait-pill" style="text-align:center">Argue it out! Waiting for the host to launch the next dilemma…</div>');
    }

    renderToApp("wyr:on-game",
      '<div class="row b-page-head"><button type="button" class="ib" data-wyr="on-leave">‹</button><h2>WYR · '+esc(wyrRoom)+'</h2>'
      +'<div style="margin-left:auto;display:flex;gap:6px">'
      +'<button type="button" class="chip" style="padding:6px 10px;font-size:13px" data-wyr="open-stats">📊</button>'
      +'<button type="button" class="chip" style="padding:6px 10px;font-size:13px" data-wyr="open-packs">📦</button>'
      +'<button type="button" class="chip" style="padding:6px 10px;font-size:13px" data-wyr="open-custom">✨</button>'
      +'</div></div>'
      +'<div class="b-flow">'+body+(wyrErr?'<div class="idg-error">'+esc(wyrErr)+'</div>':'')+'</div>'
      +(wyrStatsOpen?wyrStatsModalHtml(true):'')
      +(wyrPacksOpen?wyrPacksModalHtml(true):'')
      +(wyrCustomOpen?wyrCustomModalHtml(true):'')
    );
  }
}

// ---------- HOME TILE INJECTION & EVENT DELEGATION ----------
function wyrHomeCard(){
  if(!app.querySelector("h1")||app.querySelector("[data-wyrhome]"))return;
  const b=document.createElement("button");
  b.type="button";
  b.className="card game-tile wyr-tile";
  b.dataset.wyrhome="1";
  b.innerHTML='<span class="tile-icon">⚖️</span><span class="tile-copy"><b>Would You Rather</b><small>180 hard, unhinged, deep &amp; family-friendly dilemmas — Offline or Online voting.</small></span><span class="tile-tag">OFFLINE &amp; ONLINE · 6 PACKS</span><span class="tile-arrow">↗</span>';
  const old=app.querySelector(".wyr-placeholder"),grid=app.querySelector(".game-grid");
  old?old.replaceWith(b):grid?grid.appendChild(b):app.appendChild(b);
}
/* Phase 5: Classic Grid wyrHomeCard observer removed */

CHIF.input.onInput(["#wyr-code", "data-wyr-p"],e=>{
  const inp=e.target.closest("[data-wyr-p]");
  if(inp){
    const idx=Number(inp.dataset.wyrP);
    if(Number.isInteger(idx)&&idx>=0&&idx<wyrCfg.players.length){
      wyrCfg.players[idx]=inp.value;wyrSaveCfg();
    }
    return;
  }
  const codeInp=e.target.closest("#wyr-code");
  if(codeInp){wyrJoinCode=codeInp.value.toUpperCase()}
},true);

CHIF.input.onClick(["data-wyr", "data-wyrhome"],async e=>{
  const homeBtn=e.target.closest("[data-wyrhome]");
  if(homeBtn){
    e.preventDefault();e.stopImmediatePropagation();
    wyrOpen();return;
  }
  const btn=e.target.closest("[data-wyr]");
  if(!btn)return;
  const a=btn.dataset.wyr;
  if((a==="close-stats"||a==="close-packs"||a==="close-custom")&&btn.classList.contains("idg-modal")&&e.target!==btn)return;
  e.preventDefault();e.stopImmediatePropagation();
  wyrErr="";
  try{
    if(a==="exit"){wyrExit();return}
    if(a==="back-hub"){wyrStatsOpen=false;wyrPacksOpen=false;wyrCustomOpen=false;wyrScreen="hub";wyrRender();return}
    if(a==="back-off-setup"){wyrStatsOpen=false;wyrPacksOpen=false;wyrCustomOpen=false;wyrScreen="off-setup";wyrRender();return}
    if(a==="go-off-setup"){wyrCfg.playStyle="pass";wyrSaveCfg();wyrScreen="off-setup";wyrRender();return}
    if(a==="go-circle"){wyrCfg.playStyle="circle";wyrSaveCfg();wyrScreen="off-setup";wyrRender();return}

    // Offline setup actions
    if(a==="style"){wyrCfg.playStyle=btn.dataset.v==="circle"?"circle":"pass";wyrSaveCfg();wyrRender();return}
    if(a==="rule"){wyrCfg.ruleMode=btn.dataset.v==="debate"?"debate":"minority";wyrSaveCfg();wyrRender();return}
    if(a==="toggle-drinks"){wyrCfg.drinksOn=!wyrCfg.drinksOn;wyrSaveCfg();wyrRender();return}
    if(a==="addp"){if(wyrCfg.players.length<16){wyrCfg.players.push("");wyrSaveCfg();wyrRender()}return}
    if(a==="delp"){const i=+btn.dataset.i;if(wyrCfg.players.length>2&&i>=0&&i<wyrCfg.players.length){wyrCfg.players.splice(i,1);wyrSaveCfg();wyrRender()}return}
    if(a==="crew"){wyrCfg.players=["Sohrab","Amelia","Ethan","Hannah","Soham","Harry","Mya","Alex","Owain"];wyrSaveCfg();wyrRender();return}
    if(a==="clearp"){wyrCfg.players=["","","",""];wyrSaveCfg();wyrRender();return}
    if(a==="preset"){
      const v=btn.dataset.v;
      if(v==="family")wyrCfg.packs=["family"];
      else if(v==="chaos")wyrCfg.packs=["top","hard","unhinged","party","powers"];
      else wyrCfg.packs=WYR_PACKS.map(p=>p.id);
      wyrSaveCfg();
      catShowToast(v==="family"?"🏡 Family Friendly mode selected!":v==="chaos"?"🔥 Chaos & Hard packs selected!":"✨ All 6 packs enabled!");
      wyrRender();return;
    }
    if(a==="toggle-pack"){
      const v=btn.dataset.v;
      if(wyrCfg.packs.includes(v)){
        if(wyrCfg.packs.length>1||(wyrCfg.custom||[]).length)wyrCfg.packs=wyrCfg.packs.filter(x=>x!==v);
      }else wyrCfg.packs.push(v);
      wyrSaveCfg();wyrRender();return;
    }
    if(a==="start-off"){wyrOffStart();return}

    // Offline play actions
    if(a==="pass-open"){if(wyrOff){wyrOff.phase="pass-vote";wyrRender()}return}
    if(a==="off-vote"){wyrOffCastVote(btn.dataset.v==="B"?"B":"A");return}
    if(a==="off-force-reveal"){if(wyrOff)wyrOffFinalizeReveal();return}
    if(a==="off-next"){if(wyrOff&&wyrOffDrawNext())wyrRender();return}
    if(a==="circle-a"){if(wyrOff){wyrOff.circleA++;if(window.CHIF_SFX)window.CHIF_SFX.play("soft");wyrRender()}return}
    if(a==="circle-b"){if(wyrOff){wyrOff.circleB++;if(window.CHIF_SFX)window.CHIF_SFX.play("soft");wyrRender()}return}
    if(a==="circle-reset"){if(wyrOff){wyrOff.circleA=0;wyrOff.circleB=0;wyrRender()}return}
    if(a==="toggle-spark"){if(wyrOff){wyrOff.sparkOpen=!wyrOff.sparkOpen;if(window.CHIF_SFX)window.CHIF_SFX.play("modal");wyrRender()}return}

    // Online actions
    if(a==="on-hostform"){H.resetInlineProfile();wyrScreen="on-create";wyrRender();return}
    if(a==="on-joinform"){H.resetInlineProfile();wyrJoinCode="";wyrScreen="on-join";wyrRender();return}
    if(a==="on-make"){await wyrOnCreate();return}
    if(a==="on-join"){await wyrOnJoin();return}
    if(a==="on-leave"){
      if(wyrRoom){
        if((await CHIF.ui.confirm(wyrHost?"Leave and close this Would You Rather room for everyone?":"Leave this Would You Rather room?")))await wyrOnLeave();
        return;
      }
      wyrScreen="hub";wyrRender();return;
    }
    if(a==="on-lobby"){if(wyrHost){wyrStatsOpen=false;await wyrOnReturnLobby()}return}
    if(a==="on-preset"){
      if(!wyrHost||!wyrRoom)return;
      const v=btn.dataset.v;
      const packs=v==="family"?["family"]:v==="chaos"?["top","hard","unhinged","party","powers"]:WYR_PACKS.map(p=>p.id);
      await update(wyrR("meta"),{packs});
      catShowToast(v==="family"?"🏡 Family Friendly mode!":v==="chaos"?"🔥 Chaos & Hard packs!":"✨ All 6 packs!");
      return;
    }
    if(a==="on-toggle-pack"){
      if(!wyrHost||!wyrRoom)return;
      const v=btn.dataset.v;
      let packs=Array.isArray(wyrMeta.packs)&&wyrMeta.packs.length?[...wyrMeta.packs]:["top"];
      if(packs.includes(v)){
        if(packs.length>1||wyrOnCustomList().length)packs=packs.filter(x=>x!==v);
      }else packs.push(v);
      await update(wyrR("meta"),{packs});return;
    }
    if(a==="on-rule"){if(wyrHost&&wyrRoom)await update(wyrR("meta"),{ruleMode:btn.dataset.v==="debate"?"debate":"minority"});return}
    if(a==="on-toggle-drinks"){if(wyrHost&&wyrRoom)await update(wyrR("meta"),{drinksOn:!(wyrMeta.drinksOn!==false)});return}
    if(a==="on-timer"){if(wyrHost&&wyrRoom)await update(wyrR("meta"),{timerSec:+btn.dataset.v||0});return}
    if(a==="on-start"){await wyrOnStartOrNext(true);return}
    if(a==="on-next"){await wyrOnStartOrNext(false);return}
    if(a==="on-vote"){await wyrOnCastVote(btn.dataset.v==="B"?"B":"A");return}
    if(a==="on-reveal-now"){await wyrOnRevealRound(true);return}

    // Shared modals & custom dilemmas
    if(a==="open-stats"){wyrStatsOpen=true;if(window.CHIF_SFX)window.CHIF_SFX.play("modal");wyrRender();return}
    if(a==="close-stats"){wyrStatsOpen=false;wyrRender();return}
    if(a==="open-packs"){wyrPacksOpen=true;if(window.CHIF_SFX)window.CHIF_SFX.play("modal");wyrRender();return}
    if(a==="close-packs"){wyrPacksOpen=false;wyrRender();return}
    if(a==="open-custom"){wyrCustomOpen=true;if(window.CHIF_SFX)window.CHIF_SFX.play("modal");wyrRender();return}
    if(a==="close-custom"){wyrCustomOpen=false;wyrRender();return}
    if(a==="add-custom"){
      const ea=document.getElementById("wyr-ca"),eb=document.getElementById("wyr-cb"),et=document.getElementById("wyr-ct");
      const va=(ea?.value||"").trim(),vb=(eb?.value||"").trim(),vt=(et?.value||"").trim();
      if(!va||!vb){catShowToast("Fill in both Option A and Option B!");return}
      wyrCfg.custom=wyrCfg.custom||[];
      wyrCfg.custom.unshift({a:va.slice(0,160),b:vb.slice(0,160),twist:vt.slice(0,140)});
      wyrSaveCfg();
      catShowToast("✨ Added custom dilemma!");
      wyrRender();return;
    }
    if(a==="del-custom"){
      const i=+btn.dataset.i;
      if(wyrCfg.custom&&i>=0&&i<wyrCfg.custom.length){wyrCfg.custom.splice(i,1);wyrSaveCfg();wyrRender()}
      return;
    }
    if(a==="on-add-custom"){
      if(!wyrRoom)return;
      const ea=document.getElementById("wyr-ca"),eb=document.getElementById("wyr-cb"),et=document.getElementById("wyr-ct");
      const va=(ea?.value||"").trim(),vb=(eb?.value||"").trim(),vt=(et?.value||"").trim();
      if(!va||!vb){catShowToast("Fill in both Option A and Option B!");return}
      const cid="w_"+Date.now()+"_"+Math.random().toString(36).slice(2,6);
      const myName=wyrOnPlayers[H.uid]?.name||H.savedProfile?.name||"Player";
      await set(wyrR("wyrCustom/"+cid),{a:va.slice(0,160),b:vb.slice(0,160),twist:vt.slice(0,140),by:myName,byUid:H.uid,ts:Date.now()});
      if(ea)ea.value="";if(eb)eb.value="";if(et)et.value="";
      catShowToast("✨ Dropped into room deck!");
      return;
    }
    if(a==="on-del-custom"){
      const cid=btn.dataset.i;
      if(wyrRoom&&cid)await remove(wyrR("wyrCustom/"+cid));
      return;
    }
  }catch(err){
    wyrErr=err?.message||String(err);
    wyrRender();
  }
},true);




  return {
    id: "wouldYouRather",
    kind: "wyr",
    title: "Would You Rather",
    open: wyrOpen,
    onSync: async (code, isHost) => { wyrRoom = code; wyrHost = isHost; return wyrOnSync(code, isHost); },
    stopAll: () => { wyrStopOnline(); wyrScreen = ""; wyrErr = ""; },
    render: wyrRender,
    getScreen: () => wyrScreen,
    getRoom: () => wyrRoom,
    isHost: () => wyrHost,
    setError: (msg) => { wyrErr = msg; wyrRender(); },
    retrySync: () => {
      if(!wyrRoom) return false;
      if(wyrSyncErr){ wyrSyncErr = false; wyrOnSync(wyrRoom, wyrHost); return true; }
      wyrOnCheckHostReveal();
      return true;
    },
    getOfflineActivity: () => wyrScreen === "play" ? { status: "offline_game", gameName: "Would You Rather", room: "" } : null
  };

}
