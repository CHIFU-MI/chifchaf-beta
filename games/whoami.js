/* ============================================================================
   CHIFCHAF Lazy Game Module — whoami (Phase 13 · v242)
   Loaded on demand via CHIF.loader.load('whoami')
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
// v141: WHO AM I? (FOREHEAD STICKY NOTES) — FULL OFFLINE & ONLINE GAME ENGINE
// ============================================================================
const WAI_CATEGORIES=[{"id":"celebs","ico":"⭐","name":"Celebrities & Icons","fa":"سلبریتی‌ها و چهره‌ها","items":["Taylor Swift","Beyoncé","Elon Musk","Gordon Ramsay","MrBeast","Oprah Winfrey","Dwayne 'The Rock' Johnson","Tom Cruise","Leonardo DiCaprio","Zendaya","Tom Holland","Rihanna","Adele","Ed Sheeran","Keanu Reeves","Morgan Freeman","Jackie Chan","Will Smith","Johnny Depp","Scarlett Johansson","Margot Robbie","Ryan Reynolds","Pedro Pascal","Jenna Ortega","Timothée Chalamet","Billie Eilish","Ariana Grande","Lady Gaga","Justin Bieber","Selena Gomez","Kim Kardashian","Kylie Jenner","David Beckham","King Charles III","Queen Elizabeth II","Barack Obama","Donald Trump","Stephen Hawking","Mark Zuckerberg","Jeff Bezos","Bill Gates","Steve Jobs","Arnold Schwarzenegger","Sylvester Stallone","Rowan Atkinson (Mr. Bean)","Jim Carrey","Adam Sandler","Kevin Hart","Jack Black","Danny DeVito","Emma Watson","Daniel Radcliffe","Robert Downey Jr.","Chris Hemsworth","Cillian Murphy","Emma Stone","Brad Pitt","Angelina Jolie","Jennifer Lawrence","Meryl Streep","Samuel L. Jackson","Denzel Washington","David Attenborough","Bear Grylls","Jamie Oliver","Simon Cowell","PewDiePie","IShowSpeed"]},{"id":"football","ico":"⚽","name":"Football & Sports","fa":"فوتبال و ورزش","items":["Lionel Messi","Cristiano Ronaldo","Bukayo Saka","Thierry Henry","Kylian Mbappé","Erling Haaland","Jude Bellingham","Neymar Jr.","Mohamed Salah","Kevin De Bruyne","William Saliba","Declan Rice","Martin Ødegaard","Mikel Arteta","Arsène Wenger","Pelé","Diego Maradona","Zinedine Zidane","Ronaldinho","Ronaldo Nazário","Luka Modrić","Harry Kane","Marcus Rashford","Cole Palmer","Lamine Yamal","Vinícius Júnior","Robert Lewandowski","Zlatan Ibrahimović","Wayne Rooney","Steven Gerrard","Frank Lampard","Didier Drogba","Virgil van Dijk","Alisson Becker","David Raya","Leah Williamson","Alessia Russo","Alexia Putellas","Aitana Bonmatí","Sam Kerr","Ali Daei","Mehdi Taremi","Son Heung-min","Gareth Bale","Sergio Ramos","Pep Guardiola","Jürgen Klopp","José Mourinho","Sir Alex Ferguson","LeBron James","Michael Jordan","Stephen Curry","Kobe Bryant","Usain Bolt","Lewis Hamilton","Max Verstappen","Roger Federer","Rafael Nadal","Novak Djokovic","Serena Williams","Tiger Woods","Muhammad Ali","Mike Tyson","Conor McGregor","Khabib Nurmagomedov","Simone Biles","Michael Phelps","Tom Brady","Shohei Ohtani","Ronnie O'Sullivan"]},{"id":"movies","ico":"🎬","name":"Movies & TV Shows","fa":"فیلم و سریال","items":["Harry Potter","Hermione Granger","Lord Voldemort","Albus Dumbledore","Darth Vader","Luke Skywalker","Yoda","The Mandalorian (Grogu)","Shrek","Donkey (Shrek)","Jack Sparrow","Elsa (Frozen)","Olaf","Simba","Woody (Toy Story)","Buzz Lightyear","Lightning McQueen","WALL-E","Nemo","Dory","SpongeBob SquarePants","Patrick Star","Squidward","Homer Simpson","Bart Simpson","Peter Griffin","Stewie Griffin","Rick Sanchez","Walter White","Jesse Pinkman","Saul Goodman","Thomas Shelby","Sherlock Holmes","James Bond","Indiana Jones","Rocky Balboa","Forrest Gump","The Terminator","Gandalf","Gollum","Frodo Baggins","Jon Snow","Daenerys Targaryen","Wednesday Addams","Eleven (Stranger Things)","Michael Scott","Dwight Schrute","Chandler Bing","Joey Tribbiani","Rachel Green","Ted Lasso","Sheldon Cooper","Gru (Despicable Me)","A Minion","Po (Kung Fu Panda)","Toothless (Dragon)","Winnie the Pooh","Paddington Bear","Mickey Mouse","Donald Duck","Bugs Bunny","Tom & Jerry","Scooby-Doo","Pink Panther","Barbie","Oppenheimer","Godzilla","King Kong","Willy Wonka","Mary Poppins"]},{"id":"gaming","ico":"🎮","name":"Gaming & Anime","fa":"بازی و انیمه","items":["Pikachu","Charizard","Mewtwo","Eevee","Snorlax","Ash Ketchum","Mario","Luigi","Bowser","Princess Peach","Yoshi","Waluigi","Sonic the Hedgehog","Shadow the Hedgehog","Steve (Minecraft)","Creeper (Minecraft)","Enderman","Herobrine","Freddy Fazbear","Springtrap","Foxy (FNAF)","Link (Zelda)","Zelda","Kirby","Donkey Kong","Pac-Man","Master Chief","Kratos","Lara Croft","Solid Snake","Cloud Strife","Sephiroth","Arthur Morgan","CJ (GTA San Andreas)","Trevor Philips","Geralt of Rivia","Agent 47","GLaDOS","Gordon Freeman","Doom Slayer","Tracer (Overwatch)","Jinx (Arcane)","Scorpion (Mortal Kombat)","Sub-Zero","Ryu (Street Fighter)","Sans (Undertale)","Goku","Vegeta","Naruto Uzumaki","Sasuke Uchiha","Kakashi Hatake","Monkey D. Luffy","Roronoa Zoro","Eren Yeager","Levi Ackerman","Satoru Gojo","Yuji Itadori","Tanjiro Kamado","Nezuko","Light Yagami","Ryuk","Saitama (One Punch Man)","Spike Spiegel","Totoro","Spirited Away (No-Face)","Doraemon","Astro Boy"]},{"id":"heroes","ico":"🦸","name":"Superheroes & Villains","fa":"ابرقهرمانان و شرورها","items":["Batman","The Joker","Superman","Wonder Woman","The Flash","Aquaman","Harley Quinn","Catwoman","Robin","Lex Luthor","Bane","The Riddler","Penguin","Poison Ivy","Green Lantern","Cyborg","Darkseid","Nightwing","Spider-Man","Iron Man","Captain America","Thor","Hulk","Black Widow","Doctor Strange","Black Panther","Scarlet Witch","Loki","Thanos","Deadpool","Wolverine","Venom","Ant-Man","Star-Lord","Groot","Rocket Raccoon","Hawkeye","Vision","Nick Fury","Green Goblin","Doctor Octopus","Magneto","Professor X","Storm","Cyclops","Daredevil","The Punisher","Miles Morales","Homelander","Omni-Man","Invincible","The Incredibles (Mr. Incredible)","Elastigirl","Frozone","Megamind","Ben 10","Powerpuff Girls","Teenage Mutant Ninja Turtles"]},{"id":"music","ico":"🎵","name":"Musicians & Artists","fa":"خواننده‌ها و موسیقی","items":["Michael Jackson","Freddie Mercury","Elvis Presley","The Beatles","Eminem","Drake","Kanye West","Kendrick Lamar","Travis Scott","The Weeknd","Snoop Dogg","Tupac Shakur","The Notorious B.I.G.","Jay-Z","50 Cent","Bruno Mars","Justin Timberlake","Harry Styles","Dua Lipa","Sabrina Carpenter","Olivia Rodrigo","SZA","Doja Cat","Nicki Minaj","Cardi B","Megan Thee Stallion","Post Malone","Bad Bunny","Shakira","J Balvin","BTS","BLACKPINK","Coldplay (Chris Martin)","Arctic Monkeys","Oasis (Liam Gallagher)","Elton John","David Bowie","Bob Marley","Madonna","Whitney Houston","Celine Dion","Mariah Carey","Frank Sinatra","Mozart","Beethoven","Johann Sebastian Bach","Hans Zimmer","Daft Punk","Avicii","Calvin Harris","Stormzy","Central Cee","Dave","Skepta","Adele","Amy Winehouse","Googoosh","Shajarian","Ebi","Siavash Ghomayshi"]},{"id":"history","ico":"🏛️","name":"History & Mythology","fa":"تاریخ و اسطوره","items":["Albert Einstein","Cleopatra","Julius Caesar","Napoleon Bonaparte","Cyrus the Great","Alexander the Great","Genghis Khan","Leonardo da Vinci","William Shakespeare","Isaac Newton","Marie Curie","Nikola Tesla","Charles Darwin","Galileo Galilei","Aristotle","Socrates","Plato","Hafez","Rumi","Ferdowsi","Avicenna (Ibn Sina)","Christopher Columbus","Marco Polo","Neil Armstrong","Amelia Earhart","Abraham Lincoln","George Washington","Martin Luther King Jr.","Nelson Mandela","Mahatma Gandhi","Winston Churchill","Queen Victoria","Henry VIII","Joan of Arc","Spartacus","Tutankhamun","Zeus","Poseidon","Hades","Athena","Hercules","Achilles","Medusa","Odin","Thor (Norse Myth)","Anubis","King Arthur","Merlin","Robin Hood","Dracula","Frankenstein's Monster","Santa Claus","The Tooth Fairy","The Easter Bunny","Bigfoot","Loch Ness Monster","A Unicorn","A Phoenix"]},{"id":"animals","ico":"🦁","name":"Animals & Creatures","fa":"حیوانات و طبیعت","items":["Lion","Tiger","Elephant","Giraffe","Penguin","Dolphin","Great White Shark","Blue Whale","Octopus","Giant Panda","Koala","Kangaroo","Capybara","Sloth","Chameleon","Flamingo","Peacock","Bald Eagle","Owl","Crow","Parrot","Pigeon","Seagull","Duck","Swan","T-Rex","Velociraptor","Triceratops","Cheetah","Leopard","Polar Bear","Grizzly Bear","Wolf","Red Fox","Raccoon","Hedgehog","Squirrel","Platypus","Meerkat","Hippopotamus","Rhinoceros","Zebra","Gorilla","Chimpanzee","Orangutan","Camel","Llama","Alpaca","Golden Retriever","Cat","Hamster","Guinea Pig","Horse","Cow","Pig","Sheep","Frog","Crocodile","Sea Turtle","Cobra","Tarantula","Honeybee","Butterfly","Jellyfish"]},{"id":"food","ico":"🍕","name":"Food, Drinks & Brands","fa":"غذا، نوشیدنی و برند","items":["Pizza","Cheeseburger","Sushi","Taco","Croissant","Donut","Ice Cream Cone","Chocolate Bar","French Fries","Ramen","Spaghetti","Lasagna","Ghormeh Sabzi","Kabab Koobideh","Tahdig","Biryani","Butter Chicken","Fish & Chips","Full English Breakfast","Shawarma","Falafel","Baklava","Tiramisu","Cheesecake","Pancakes","Waffles","Avocado","Banana","Watermelon","Strawberry","Mango","Garlic","Chilli Pepper","Coffee","Matcha Latte","Bubble Tea","Persian Tea","Coca-Cola","Red Bull","Milkshake","McDonald's","KFC","Nando's","Starbucks","IKEA","Apple (iPhone)","PlayStation","Nintendo","LEGO","Nike","Adidas","Ferrari","Rolls-Royce","Tesla","Rolex","Netflix","YouTube","Spotify","WhatsApp","TikTok","Minecraft"]},{"id":"objects","ico":"🏠","name":"Objects, Jobs & Everyday","fa":"اشیاء و شغل‌ها","items":["Toothbrush","Toilet Paper","Microwave","Toaster","Vacuum Cleaner","Washing Machine","Smartphone","Alarm Clock","Umbrella","Sunglasses","Backpack","Pillow","Blanket","Rubber Duck","Traffic Cone","Shopping Trolley","Skateboard","Bicycle","Submarine","Rocket Ship","Hot Air Balloon","Helicopter","Red Double-Decker Bus","Rollercoaster","Guitar","Piano","Headphones","Microphone","Mirror","Candle","Scissors","Hammer","Astronaut","Firefighter","Pirate","Ninja","Wizard","Chef","Doctor","Dentist","Pilot","Detective","Clown","Magician","Lifeguard","Referees","DJ","Youtuber","Vampire","Zombie","Ghost","Alien","Robot","Knight","Cowboy","Samurai"]}];
const WAI_CAT_MAP=Object.fromEntries(WAI_CATEGORIES.map(c=>[c.id,c]));
const WAI_ALL_WORDS=WAI_CATEGORIES.flatMap(c=>c.items.map(w=>({word:w,cat:c.name,ico:c.ico})));
const WAI_NOTE_COLORS=["","c-pink","c-mint","c-sky","c-lav"];
const WAI_SCRATCH_TAGS=["Real Person","Fictional","Alive","Male","Female","Famous","Sports","Movie/TV","Animal","Object/Food"];

var waiScreen="",waiErr="",waiBusy=false,waiRulesOpen=false;
var waiCfg={
  assignMode:"manual", // manual | auto
  cats:["celebs","football","movies","gaming","heroes"],
  councilTimer:60,     // 0 | 45 | 60 | 90 | 120
  turnStyle:"turns",   // turns | free
  players:["","",""]
};

// Offline Pass & Play State
var waiOff=null;
var waiOffManualInp="";
var waiHoldUpOpen=false;

// Online State
var waiRoom="",waiHost=false,waiOnMeta={},waiOnState={},waiOnPlayers={};
var waiCouncilStatus={};       // scVotes/councilStatus/{targetUid} -> public status ONLY (never contains word!)
var waiCouncils={};            // { [targetUid]: channelData } ONLY for targetUid !== uid!
var waiTableChat={};           // rooms/{code}/scCustom/chats/table
var waiOnUn=[],waiCouncilUn=[];
var waiActiveCouncil="";       // currently open targetUid tab in Manual Council phase
var waiCouncilSugDraft="";
var waiCouncilChatDraft="";
var waiTableChatOpen=false,waiTableChatDraft="";
var waiGuessModalOpen=false,waiGuessDraft="",waiQuestionDraft="";
var waiScratch={};             // local private clue scratchpad { tags:{}, note:"" }
var waiOnJoinCode="";
var waiClockInt=null,waiAutoLocking={};
var waiMyRevealedWord="";      // ONLY populated after I guess/reveal/finish!

function waiIsFa(){return typeof H.chifLang!=="undefined"&&H.chifLang==="fa"}
function waiPickRandomIdentity(catIds,usedSet){
  const active=(Array.isArray(catIds)&&catIds.length)?catIds:WAI_CATEGORIES.map(c=>c.id);
  let pool=[];
  active.forEach(cid=>{
    const c=WAI_CAT_MAP[cid];
    if(c)c.items.forEach(w=>pool.push({word:w,cat:c.name,ico:c.ico}));
  });
  if(!pool.length)pool=WAI_ALL_WORDS;
  const avail=usedSet?pool.filter(x=>!usedSet.has(x.word)):pool;
  const src=avail.length?avail:pool;
  const pick=src[Math.random()*src.length|0];
  if(usedSet&&pick)usedSet.add(pick.word);
  return pick||{word:"Mystery Star",cat:"Mixed",ico:"⭐"};
}

function waiNorm(s){
  return String(s||"").toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .replace(/\([^)]*\)/g,"")
    .replace(/[^a-z0-9\u0600-\u06FF]/g,"");
}

function waiIsCloseMatch(guess,actual){
  const g=waiNorm(guess),a=waiNorm(actual);
  if(!g||!a)return false;
  if(g===a)return true;
  if(g.length>=4&&(a.includes(g)||g.includes(a)))return true;
  // Simple 1-2 typo Levenshtein tolerance for longer names
  if(Math.abs(g.length-a.length)<=2&&Math.max(g.length,a.length)>=5){
    const m=g.length,n=a.length;
    const dp=Array.from({length:m+1},(_,i)=>[i]);
    for(let j=1;j<=n;j++)dp[0][j]=j;
    for(let i=1;i<=m;i++){
      for(let j=1;j<=n;j++){
        dp[i][j]=Math.min(dp[i-1][j]+1,dp[i][j-1]+1,dp[i-1][j-1]+(g[i-1]===a[j-1]?0:1));
      }
    }
    if(dp[m][n]<=2)return true;
  }
  return false;
}

function waiStopClock(){if(waiClockInt){clearInterval(waiClockInt);waiClockInt=null}}
function waiClearCouncilSubs(){
  waiCouncilUn.forEach(u=>{try{if(typeof u==="function")u()}catch(_){}});
  waiCouncilUn=[];waiCouncils={};
}
function waiStopOnline(){
  waiStopClock();waiClearCouncilSubs();
  waiOnUn.forEach(u=>{try{if(typeof u==="function")u()}catch(_){}});
  waiOnUn=[];
  waiRoom="";waiHost=false;waiOnMeta={};waiOnState={};waiOnPlayers={};
  waiCouncilStatus={};waiTableChat={};waiActiveCouncil="";waiMyRevealedWord="";
  waiGuessModalOpen=false;waiTableChatOpen=false;waiAutoLocking={};
}

function waiOpenGame(){
  waiStopOnline();
  waiScreen="hub";waiErr="";waiRulesOpen=false;waiOff=null;waiHoldUpOpen=false;
  if(!waiCfg.players[0]&&H.savedProfile?.name)waiCfg.players[0]=H.savedProfile.name;
  window.CHIF_SFX?.play("tap");
  waiRender();
}

function waiHome(){
  clearSession();waiStopOnline();
  waiScreen="";waiOff=null;waiErr="";waiRulesOpen=false;waiHoldUpOpen=false;
  if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();
  else CHIF.nav.goHome();
}

// ============================================================================
// OFFLINE PASS & PLAY ENGINE (AUTO CATEGORIES + MANUAL PASS-AROUND)
// ============================================================================
function waiStartOffline(){
  const names=waiCfg.players.map((n,i)=>String(n||"").trim()||("Player "+(i+1))).filter(Boolean);
  if(names.length<2){waiErr=waiIsFa()?"حداقل ۲ بازیکن اضافه کن!":"Add at least 2 players!";waiRender();return}
  waiErr="";waiHoldUpOpen=false;waiOffManualInp="";
  const used=new Set();
  const pls=names.map((name,i)=>{
    const pick=(waiCfg.assignMode==="auto")?waiPickRandomIdentity(waiCfg.cats,used):{word:"",cat:"Custom",ico:"🏷️"};
    return {id:"p"+i,name,word:pick.word,cat:pick.cat,ico:pick.ico,solved:false,rank:0,qCount:0,color:WAI_NOTE_COLORS[i%WAI_NOTE_COLORS.length]};
  });
  waiOff={
    assignMode:waiCfg.assignMode,
    players:pls,
    setupIdx:0,         // for manual mode: player[setupIdx] writes name for player[(setupIdx+1)%N]
    turnIdx:0,
    shielded:true,
    phase:(waiCfg.assignMode==="manual")?"manual-assign":"play",
    solvedCount:0,
    lastStamp:"",
    guessInp:"",
    scratch:{}
  };
  waiScreen="off-play";
  window.CHIF_SFX?.play("start");
  waiRender();
}

function waiOffSubmitManual(){
  if(!waiOff)return;
  const word=String(waiOffManualInp||"").trim().slice(0,60);
  if(!word){waiErr=waiIsFa()?"یه اسم یا شخصیت بنویس!":"Type a secret name or tap Random!";waiRender();return}
  waiErr="";
  const targetIdx=(waiOff.setupIdx+1)%waiOff.players.length;
  waiOff.players[targetIdx].word=word;
  waiOff.players[targetIdx].cat="Picked by "+waiOff.players[waiOff.setupIdx].name;
  waiOffManualInp="";
  if(waiOff.setupIdx+1>=waiOff.players.length){
    waiOff.phase="play";
    waiOff.turnIdx=0;
    waiOff.shielded=true;
    window.CHIF_SFX?.play("fanfare");
  }else{
    waiOff.setupIdx++;
    waiOff.shielded=true;
    window.CHIF_SFX?.play("tap");
  }
  waiRender();
}

function waiOffMarkSolved(pIdx){
  if(!waiOff)return;
  const p=waiOff.players[pIdx];
  if(!p||p.solved)return;
  waiOff.solvedCount++;
  p.solved=true;
  p.rank=waiOff.solvedCount;
  window.CHIF_SFX?.play("win");
  if(waiOff.solvedCount>=waiOff.players.length){
    waiOff.phase="finished";
    if(typeof bgRecordWin==="function"){
      const champ=waiOff.players.find(x=>x.rank===1);
      if(champ)bgRecordWin(champ.name,"whoami","");
    }
    window.CHIF_SFX?.play("fanfare");
  }else{
    waiOffAdvanceTurn();
  }
  waiRender();
}

function waiOffAdvanceTurn(){
  if(!waiOff)return;
  const n=waiOff.players.length;
  for(let step=1;step<=n;step++){
    const nxt=(waiOff.turnIdx+step)%n;
    if(!waiOff.players[nxt].solved){
      waiOff.turnIdx=nxt;
      waiOff.shielded=true;
      waiOff.lastStamp="";
      waiOff.guessInp="";
      return;
    }
  }
}

// ============================================================================
// ONLINE MULTIPLAYER ENGINE (SECRET COUNCILS + LIVE FOREHEAD BOARD + CHAT)
// ============================================================================
function waiR(p){return ref(db,"rooms/"+waiRoom+"/"+p)}
function waiOnIds(){
  const raw=Array.isArray(waiOnState.order)&&waiOnState.order.length?waiOnState.order:Object.keys(waiOnPlayers||{});
  return raw.filter(id=>waiOnPlayers&&waiOnPlayers[id]);
}
function waiOnName(id){return waiOnPlayers?.[id]?.name||"Player"}
function waiOnPhoto(id){return waiOnPlayers?.[id]?.photo||""}

async function waiOnCreate(){
  const p=await getProfile();
  let code=CHIF.utils.roomCode();
  while((await get(ref(db,"rooms/"+code+"/meta"))).exists()){
    code=CHIF.utils.roomCode();
  }
  await set(ref(db,"rooms/"+code+"/meta"),{
    hostUid:H.uid,gameType:"whoami",createdAt:Date.now()
  });
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),{
    name:p.name,photo:p.photo,joined:Date.now(),...(H.chifAcctId?{acctId:H.chifAcctId}:{})
  });
  await set(ref(db,"rooms/"+code+"/scState"),{
    phase:"waiting",
    cfg:{
      assignMode:waiCfg.assignMode||"manual",
      cats:waiCfg.cats.length?waiCfg.cats:["celebs","football","movies","gaming","heroes"],
      councilTimer:+waiCfg.councilTimer||60,
      turnStyle:waiCfg.turnStyle||"turns"
    },
    round:1,turnIdx:0,solved:{},qCounts:{},pendingGuess:null,lastQuestion:null,stamps:{},actionSeq:1
  });
  waiRoom=code;waiHost=true;
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("whoami",code,true,p);
  await waiOnSync(code,true);
}

async function waiOnJoin(rawCode){
  const code=String(rawCode||"").trim().toUpperCase().replace(/[^A-Z0-9]/g,"");
  if(code.length!==7)throw Error("Enter the 7-character room code.");
  const mSnap=await get(ref(db,"rooms/"+code+"/meta"));
  if(!mSnap.exists()||mSnap.val()?.gameType!=="whoami")throw Error("Who Am I? room not found.");
  const stSnap=await get(ref(db,"rooms/"+code+"/scState"));
  const st=stSnap.exists()?stSnap.val():{};
  if(st.phase==="closed")throw Error("That room has closed.");
  const isHost=(mSnap.val().hostUid===H.uid);
  const plsSnap=await get(ref(db,"rooms/"+code+"/players"));
  const pls=plsSnap.exists()?plsSnap.val():{};
  if(st.phase&&st.phase!=="waiting"&&!isHost&&!pls[H.uid])throw Error("Match already started!");
  if(Object.keys(pls).length>=12&&!pls[H.uid])throw Error("Room is full (max 12 players).");
  const p=await getProfile();
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),{
    name:p.name,photo:p.photo,joined:Date.now(),...(H.chifAcctId?{acctId:H.chifAcctId}:{})
  });
  waiRoom=code;waiHost=isHost;
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("whoami",code,isHost,p);
  await waiOnSync(code,isHost);
}

function waiEnsureCouncilSubs(orderIds){
  const wantTargets=(orderIds||[]).filter(id=>id!==H.uid);
  const curKey=Object.keys(waiCouncils).sort().join(",");
  const wantKey=[...wantTargets].sort().join(",");
  if(curKey===wantKey&&waiCouncilUn.length>0)return;
  waiClearCouncilSubs();
  wantTargets.forEach(tUid=>{
    const chId="council_"+tUid;
    waiCouncils[tUid]={meta:{channelId:chId,excludedUid:tUid,members:[]}};
    waiCouncilUn.push(onValue(ref(db,CHIF_CHAT_ROOT(waiRoom,chId)),snap=>{
      if(snap.exists())waiCouncils[tUid]=snap.val()||{};
      queueDraw("wai",waiRender);
    }));
  });
  if(!waiActiveCouncil||!wantTargets.includes(waiActiveCouncil)){
    waiActiveCouncil=wantTargets[0]||"";
  }
}

async function waiOnSync(code,isHost){
  waiStopOnline();
  waiRoom=code;waiHost=isHost;waiErr="";
  waiScreen="on-lobby";
  waiScratch={tags:{},note:""};
  waiMyRevealedWord="";

  waiOnUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists())return;
    waiOnMeta=s.val()||{};
    waiHost=(waiOnMeta.hostUid===H.uid);
    queueDraw("wai",waiRender);
  }));
  waiOnUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    waiOnPlayers=s.exists()?chifActivePlayersMap(s.val()):{};
    queueDraw("wai",waiRender);
  }));
  waiOnUn.push(onValue(ref(db,"rooms/"+code+"/scVotes/councilStatus"),s=>{
    waiCouncilStatus=s.exists()?s.val():{};
    if(waiHost&&waiOnState.phase==="council"){
      const ids=waiOnIds();
      if(ids.length>=2&&ids.every(id=>waiCouncilStatus[id]?.locked)){
        waiHostLaunchPlayFromCouncils();
      }
    }
    queueDraw("wai",waiRender);
  }));
  waiOnUn.push(onValue(ref(db,CHIF_CHAT_ROOT(code,"table")),s=>{
    waiTableChat=s.exists()?s.val():{};
    queueDraw("wai",waiRender);
  }));
  waiOnUn.push(onValue(ref(db,"rooms/"+code+"/scVotes/action"),s=>{
    if(!s.exists()||!waiHost)return;
    const act=s.val();
    if(!act||!act.id||act.id===waiOnState.lastActId)return;
    waiHostHandleAction(act);
  }));
  waiOnUn.push(onValue(ref(db,"rooms/"+code+"/scState"),s=>{
    if(!s.exists())return;
    const prevPhase=waiOnState.phase;
    waiOnState=s.val()||{};
    if(waiOnState.phase==="closed"){
      clearSession();waiStopOnline();waiErr="Host closed the room.";waiScreen="hub";waiRender();return;
    }
    if(waiOnState.phase==="waiting"||!waiOnState.phase){
      waiScreen="on-lobby";waiClearCouncilSubs();waiStopClock();waiMyRevealedWord="";
    }else if(waiOnState.phase==="council"){
      waiScreen="on-council";
      waiEnsureCouncilSubs(waiOnIds());
      waiStartCouncilClock();
      if(prevPhase==="waiting")window.CHIF_SFX?.play("start");
    }else if(waiOnState.phase==="play"||waiOnState.phase==="finished"){
      waiScreen="on-play";
      waiStopClock();
      waiEnsureCouncilSubs(waiOnIds());
      // Only fetch my OWN word once I have solved/given up OR the whole game is finished!
      if((waiOnState.solved?.[H.uid]||waiOnState.phase==="finished")&&!waiMyRevealedWord){
        get(ref(db,CHIF_CHAT_ROOT(code,"council_"+H.uid)+"/meta/winnerWord")).then(ws=>{
          if(ws.exists()){waiMyRevealedWord=String(ws.val()||"");queueDraw("wai",waiRender)}
        }).catch(()=>{});
      }
      if(waiOnState.phase==="play"&&prevPhase!=="play")window.CHIF_SFX?.play("fanfare");
      if(waiOnState.phase==="finished"&&prevPhase!=="finished"){
        window.CHIF_SFX?.play("fanfare");
        if(typeof chifRewardFromScores==="function"){
          const ids=waiOnIds();
          const rows=ids.map(id=>({id,pts:waiOnState.solved?.[id]&&!waiOnState.solved[id].gaveUp?(1000-(+waiOnState.solved[id].rank||99)*10):0})).sort((a,b)=>b.pts-a.pts);
          chifRewardFromScores("whoami",code+":fin",rows,r=>r.id,r=>r.pts);
        }
      }
    }
    queueDraw("wai",waiRender);
  }));
  waiRender();
}

function waiStartCouncilClock(){
  waiStopClock();
  waiClockInt=setInterval(()=>{
    if(waiOnState.phase!=="council"){waiStopClock();return}
    let anyActive=false;
    Object.entries(waiCouncils).forEach(([tUid,ch])=>{
      const m=ch?.meta;
      if(!m||m.locked||!m.endsAt)return;
      anyActive=true;
      const rem=Math.max(0,(+m.endsAt-Date.now())/1000);
      if(tUid===waiActiveCouncil){
        const el=document.getElementById("wai-c-timer");
        if(el){
          el.textContent="⏱️ "+Math.ceil(rem)+"s";
          el.className="cchat-timer"+(rem<=10?" crit":"");
        }
      }
      // Council Captain (first member in this sub-group — NEVER the target!) auto-locks on timeout
      if(rem<=0&&Array.isArray(m.members)&&m.members[0]===H.uid&&!waiAutoLocking[tUid]){
        waiAutoLocking[tUid]=true;
        const fb=waiPickRandomIdentity(waiOnState.cfg?.cats).word;
        ChifChat.lockChannel(waiRoom,"council_"+tUid,fb,"Time's Up").finally(()=>{delete waiAutoLocking[tUid]});
      }
    });
    if(anyActive&&waiScreen==="on-council"){
      // Refresh tab countdowns gently every second
      const tEl=document.getElementById("wai-c-tab-"+waiActiveCouncil);
      if(tEl){
        const m=waiCouncils[waiActiveCouncil]?.meta;
        if(m&&!m.locked&&m.endsAt)tEl.textContent="⏱️ "+Math.max(0,Math.ceil((+m.endsAt-Date.now())/1000))+"s";
      }
    }
  },350);
}

async function waiHostStartOnline(){
  if(!waiHost||!waiRoom)return;
  const ids=Object.keys(waiOnPlayers||{});
  if(ids.length<2){waiErr=waiIsFa()?"حداقل ۲ بازیکن باید در اتاق باشند!":"Need at least 2 players to start!";waiRender();return}
  waiErr="";
  const cfg=waiOnState.cfg||{assignMode:"manual",cats:["celebs","football","movies","gaming","heroes"],councilTimer:60,turnStyle:"turns"};
  await remove(waiR("scCustom/chats")).catch(()=>{});
  await remove(waiR("scVotes")).catch(()=>{});

  // Init shared Table Chat (future-ready room chat!)
  await ChifChat.initChannel(waiRoom,"table",{title:"Table Chat",excludedUid:"",members:ids,timerSec:0,autoStart:true});

  if(cfg.assignMode==="auto"){
    const used=new Set();
    const statusMap={};
    for(const tUid of ids){
      const pick=waiPickRandomIdentity(cfg.cats,used);
      const members=ids.filter(x=>x!==tUid);
      await set(ref(db,CHIF_CHAT_ROOT(waiRoom,"council_"+tUid)),{
        meta:{
          channelId:"council_"+tUid,title:"Identity for "+waiOnName(tUid),
          excludedUid:tUid,members,timerSec:0,joined:{},startedAt:Date.now(),endsAt:0,
          locked:true,winnerWord:pick.word,winnerCat:pick.ico+" "+pick.cat,winnerSugUid:"__auto__"
        },messages:{},suggestions:{},votes:{}
      });
      statusMap[tUid]={locked:true,lockedAt:Date.now(),joinedCount:members.length,totalMembers:members.length};
    }
    await set(waiR("scVotes/councilStatus"),statusMap);
    await update(waiR("scState"),{
      phase:"play",order:ids,turnIdx:0,solved:{},qCounts:{},pendingGuess:null,lastQuestion:null,stamps:{},
      actionSeq:(+waiOnState.actionSeq||1)+1
    });
  }else{
    // MANUAL SECRET SUB-GROUP COUNCILS!
    const statusMap={};
    for(const tUid of ids){
      const members=ids.filter(x=>x!==tUid);
      await ChifChat.initChannel(waiRoom,"council_"+tUid,{
        title:"Secret Council for "+waiOnName(tUid),
        excludedUid:tUid,
        members,
        timerSec:+cfg.councilTimer||0,
        autoStart:false
      });
      statusMap[tUid]={locked:false,joinedCount:0,totalMembers:members.length,startedAt:0,endsAt:0};
    }
    await set(waiR("scVotes/councilStatus"),statusMap);
    await update(waiR("scState"),{
      phase:"council",order:ids,turnIdx:0,solved:{},qCounts:{},pendingGuess:null,lastQuestion:null,stamps:{},
      actionSeq:(+waiOnState.actionSeq||1)+1
    });
  }
}

async function waiHostLaunchPlayFromCouncils(){
  if(!waiHost||!waiRoom||waiOnState.phase!=="council")return;
  await update(waiR("scState"),{
    phase:"play",turnIdx:0,solved:{},qCounts:{},pendingGuess:null,lastQuestion:null,stamps:{},
    actionSeq:(+waiOnState.actionSeq||1)+1
  });
}

async function waiSendAction(type,payload){
  if(!waiRoom)return;
  const act={id:"a_"+Date.now()+"_"+Math.random().toString(36).slice(2,6),uid:H.uid,type,...(payload||{}),ts:Date.now()};
  await set(waiR("scVotes/action"),act);
}

async function waiHostHandleAction(act){
  if(!waiHost||!waiRoom)return;
  const ids=waiOnIds();
  const patch={lastActId:act.id,actionSeq:(+waiOnState.actionSeq||1)+1};

  if(act.type==="ask-q"){
    const qCounts={...(waiOnState.qCounts||{})};
    qCounts[act.uid]=(+qCounts[act.uid]||0)+1;
    patch.qCounts=qCounts;
    patch.lastQuestion={uid:act.uid,text:String(act.text||"").slice(0,140),ts:act.ts};
    patch.stamps={};
    await update(waiR("scState"),patch);
    return;
  }
  if(act.type==="stamp"){
    const stamps={...(waiOnState.stamps||{})};
    stamps[act.uid]=act.val;
    patch.stamps=stamps;
    await update(waiR("scState"),patch);
    return;
  }
  if(act.type==="next-turn"){
    const solved=waiOnState.solved||{};
    const cur=+waiOnState.turnIdx||0;
    let nxt=cur;
    for(let step=1;step<=ids.length;step++){
      const cand=(cur+step)%ids.length;
      if(!solved[ids[cand]]){nxt=cand;break}
    }
    patch.turnIdx=nxt;
    patch.lastQuestion=null;
    patch.stamps={};
    await update(waiR("scState"),patch);
    return;
  }
  if(act.type==="guess-submit"){
    patch.pendingGuess={uid:act.uid,text:String(act.text||"").slice(0,60),ts:act.ts};
    await update(waiR("scState"),patch);
    return;
  }
  if(act.type==="guess-verdict"){
    const pg=waiOnState.pendingGuess;
    if(!pg||pg.uid!==act.targetUid)return;
    patch.pendingGuess=null;
    if(act.ok){
      const solved={...(waiOnState.solved||{})};
      const rank=Object.keys(solved).length+1;
      solved[pg.uid]={rank,word:act.word||pg.text,by:act.uid,ts:Date.now(),gaveUp:false};
      patch.solved=solved;
      if(Object.keys(solved).length>=ids.length){
        patch.phase="finished";
      }else if(ids[+waiOnState.turnIdx||0]===pg.uid){
        for(let step=1;step<=ids.length;step++){
          const cand=((+waiOnState.turnIdx||0)+step)%ids.length;
          if(!solved[ids[cand]]){patch.turnIdx=cand;break}
        }
      }
      await update(waiR("scState"),patch);
    }else{
      patch.lastReject={uid:pg.uid,text:pg.text,ts:Date.now()};
      await update(waiR("scState"),patch);
    }
    return;
  }
  if(act.type==="give-up"){
    const solved={...(waiOnState.solved||{})};
    if(!solved[act.uid]){
      const rank=Object.keys(solved).length+1;
      solved[act.uid]={rank,word:"",gaveUp:true,ts:Date.now()};
      patch.solved=solved;
      if(Object.keys(solved).length>=ids.length)patch.phase="finished";
      await update(waiR("scState"),patch);
    }
    return;
  }
}

// ============================================================================
// RULES MODAL (ENGLISH & PERSIAN)
// ============================================================================
function waiRulesModalHtml(){
  if(waiIsFa()){
    return '<div class="idg-modal" data-wai="rules-close" data-i18n-skip="1"><div class="idg-modal-box">'
      +'<div class="row"><h2>🏷️ راهنمای بازی من کی‌ام؟ (اسم روی پیشانی)</h2><span style="flex:1"></span><button type="button" class="chip" data-wai="rules-close">بستن</button></div>'
      +'<div class="dx-rules-grid">'
      +'<div class="dx-rule-step"><div class="dx-rule-num">1</div><div><b>همه اسم همدیگه رو می‌بینن، جز خودشون!</b><div class="idg-small">روی پیشانی هر نفر یک اسم مخفی چسبیده. تو اسم بقیه رو می‌بینی ولی اسم خودت برات «???» است.</div></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">2</div><div><b>حالت دستی (گروه‌های مخفی + چت و رأی‌گیری!)</b><div class="idg-small">برای هر نفر یک گروه مخفی بدون حضور خودش ساخته میشه! همه اعضای گروه دکمه ورود رو می‌زنن تا تایمر شروع بشه، توی چت مشورت می‌کنن، هر نفر ۱ پیشنهاد می‌ده و رأی میارن — بیشترین رأی میشه کلمه اون نفر!</div></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">3</div><div><b>حالت خودکار (۶۳۰+ شخصیت آماده)</b><div class="idg-small">یا می‌تونی از ۱۰ دسته‌بندی آماده (سلبریتی، فوتبال، فیلم، انیمه و گیم، تاریخ، حیوانات، غذا...) انتخاب کنی تا بازی خودش سریع پخش کنه.</div></div></div>'
      +'<div class="dx-rule-step"><div class="dx-rule-num">4</div><div><b>سؤال بله/خیر بپرس و خودتو حدس بزن!</b><div class="idg-small">بقیه با مهرهای ✅ بله / ❌ خیر / 🔥 نزدیکه جواب میدن. اولین نفری که بفهمه کیه برنده اول میشه!</div></div></div>'
      +'</div>'
      +'<button type="button" class="wai-btn-gold" style="margin-top:10px" data-wai="rules-close">عالیه، بزن بریم!</button>'
      +'</div></div>';
  }
  return '<div class="idg-modal" data-wai="rules-close"><div class="idg-modal-box">'
    +'<div class="row"><h2>🏷️ How to Play Who Am I?</h2><span style="flex:1"></span><button type="button" class="chip" data-wai="rules-close">Close</button></div>'
    +'<div class="dx-rules-grid">'
    +'<div class="dx-rule-step"><div class="dx-rule-num">1</div><div><b>See Everyone’s Identity — Except Yours!</b><div class="idg-small">Every player gets a secret identity stuck to their forehead. You see everyone else’s card, while yours stays masked as <b>???</b>.</div></div></div>'
    +'<div class="dx-rule-step"><div class="dx-rule-num">2</div><div><b>Manual Mode: Secret Sub-Group Councils</b><div class="idg-small">For each player, a secret group chat is created with everyone <b>except</b> that person (with 4 players, you’re in 3 secret groups!). Once all members click <b>Enter Group</b>, the optional timer starts. Chat, drop your <b>1 suggestion</b> into the chat, and vote — the top-voted word becomes their secret identity!</div></div></div>'
    +'<div class="dx-rule-step"><div class="dx-rule-num">3</div><div><b>Auto Mode: 630+ Premade Identities</b><div class="idg-small">Or let CHIFCHAF deal instantly from 10 curated categories (Celebrities, Football, Movies, Gaming &amp; Anime, Superheroes, Music, History, Animals, Food &amp; Objects).</div></div></div>'
    +'<div class="dx-rule-step"><div class="dx-rule-num">4</div><div><b>Ask Yes/No Questions &amp; Guess!</b><div class="idg-small">Use your private Clue Scratchpad, get live Yes/No/Close stamps, and tap <b>Guess Who I Am!</b> to claim 1st place on the podium!</div></div></div>'
    +'</div>'
    +'<button type="button" class="wai-btn-gold" style="margin-top:10px" data-wai="rules-close">Got It — Let’s Play!</button>'
    +'</div></div>';
}

// ============================================================================
// MAIN MOUNT & SCREEN RENDERER
// ============================================================================
function waiMount(body){
  const fa=waiIsFa();
  const key="wai:"+waiScreen+(waiRoom?(":"+(waiOnState.phase||"")+":"+waiActiveCouncil):"")+(waiOff?(":"+waiOff.phase+":"+waiOff.turnIdx+":"+waiOff.setupIdx):"");
  renderToApp(key,
    '<div class="row b-page-head">'
      +'<button type="button" class="ib" data-wai="back" aria-label="Back">‹</button>'
      +'<h2 style="white-space:nowrap">🏷️ '+(fa?'من کی‌ام؟':'Who Am I?')+'</h2>'
      +'<span style="flex:1"></span>'
      +'<button type="button" class="chip" data-wai="rules-open" style="padding:7px 11px;font-size:13px;white-space:nowrap;flex:none">? '+(fa?'راهنما':'Rules')+'</button>'
      +'<button type="button" class="chip" data-wai="home" style="white-space:nowrap;flex:none">'+(fa?'خانه':'Home')+'</button>'
    +'</div>'
    +'<div class="b-flow">'
      +(waiErr?'<div class="idg-error">'+bgEsc(waiErr)+'</div>':'')
      +body
    +'</div>'
    +(waiRulesOpen?waiRulesModalHtml():"")
    +'<p class="idg-small" style="text-align:center;margin-top:14px">CHIFCHAF · Who Am I? · '+BUILD+'</p>'
  );
}

function waiCategoryPickerHtml(selectedCats,isOnlineHost){
  const fa=waiIsFa();
  const selSet=new Set(selectedCats||[]);
  return '<div class="sec"><h3><span>📚 '+(fa?'دسته‌بندی‌های آماده (۶۳۰+ اسم)':'Premade Categories (630+ Names)')+'</span><span>'+selSet.size+' / '+WAI_CATEGORIES.length+'</span></h3>'
    +'<div class="chips">'
      +WAI_CATEGORIES.map(c=>'<button type="button" class="chip '+(selSet.has(c.id)?'on':'')+'" style="font-size:12.5px;padding:6px 10px" data-wai="'+(isOnlineHost?'on-tog-cat':'tog-cat')+'" data-v="'+c.id+'">'+c.ico+' '+bgEsc(fa?c.fa:c.name)+' ('+c.items.length+')</button>').join("")
    +'</div>'
  +'</div>';
}

function waiRender(){
  if(!waiScreen)return;
  const fa=waiIsFa();
  const art=window.CHIF_ART;
  const heroArt=art&&art.isReady("whoami")
    ?'<div class="wai-hero-thumb">'+art.imgHtml("whoami","","Who Am I?")+'</div>'
    :'<div class="wai-hero-thumb" style="display:grid;place-items:center;font-size:38px">🏷️</div>';

  // --- 1. HUB (CHOOSE ONLINE VS PASS & PLAY) ---
  if(waiScreen==="hub"){
    waiMount(
      '<div class="wai-hero">'+heroArt
        +'<div class="wai-hero-copy">'
          +'<small>'+(fa?'اسم روی پیشانی · گروه‌های مشورتی مخفی':'FOREHEAD PARTY · SECRET COUNCIL CHATS')+'</small>'
          +'<b>'+(fa?'من کی‌ام؟ (Who Am I?)':'Who Am I?')+'</b>'
          +'<p>'+(fa?'هر نفر یه اسم مخفی داره که فقط بقیه می‌بینن! از ۶۳۰+ اسم آماده بازی کن یا تو گروه‌های مخفی با چت و رأی‌گیری برای بقیه اسم انتخاب کن!':'Everyone has a secret identity only others can see! Play with 630+ Auto cards OR Manual Secret Group Chats with voting & timers!')+'</p>'
        +'</div>'
      +'</div>'
      +'<button type="button" class="cat-hub-btn" style="background:linear-gradient(135deg,#9333ea 0%,#db2777 56%,#1e1b4b 100%);border-color:#fde04788" data-wai="go-on-start">'
        +'<span class="cg-m-ico">🌐</span>'
        +'<div><b>'+(fa?'آنلاین چندنفره (۲ تا ۱۲ نفر)':'Online Multiplayer (2–12P)')+'</b><small>'+(fa?'هر نفر با گوشی خودش · شامل گروه‌های مشورتی مخفی با چت، پیشنهاد و رأی‌گیری + تایمر!':'Own phones · Includes Secret Sub-Group Council Chats, 1 Suggestion & Live Voting + Timers!')+'</small></div>'
        +'<span style="margin-left:auto;font-size:22px">↗</span>'
      +'</button>'
      +'<button type="button" class="cat-hub-btn" style="background:linear-gradient(135deg,#0284c7 0%,#3730a3 100%);border-color:#7dd3fc66" data-wai="go-off-setup">'
        +'<span class="cg-m-ico">📱</span>'
        +'<div><b>'+(fa?'دورهمی روی یک گوشی (۲ تا ۱۰ نفر)':'Pass &amp; Play on 1 Phone (2–10P)')+'</b><small>'+(fa?'شامل صفحه تمام‌صفحه «بگیر روی پیشانی» + انتخاب خودکار یا دستی!':'Includes giant Forehead Hold-Up Card + Auto 630+ Categories or Secret Pass-Around!')+'</small></div>'
        +'<span style="margin-left:auto;font-size:22px">↗</span>'
      +'</button>'
    );
    return;
  }

  // --- 2. ONLINE START (HOST OR JOIN) ---
  if(waiScreen==="on-start"){
    waiMount(
      '<div class="wai-hero">'+heroArt
        +'<div class="wai-hero-copy">'
          +'<small>'+(fa?'اتاق آنلاین من کی‌ام؟':'ONLINE WHO AM I?')+'</small>'
          +'<b>'+(fa?'ساخت یا ورود به اتاق':'Host or Join a Room')+'</b>'
          +'<p>'+(fa?'در حالت دستی، برای هر نفر یک گروه چت مخفی بین بقیه اعضا ساخته میشه تا پیشنهاد بدن و رأی بگیرن!':'In Manual Mode, secret sub-group chats exclude each target so the group can suggest & vote on their word!')+'</p>'
        +'</div>'
      +'</div>'
      +'<button type="button" class="wai-btn-gold" data-wai="on-create" '+(waiBusy?'disabled':'')+'>'+(waiBusy?(fa?'در حال ساخت اتاق...':'Creating Room…'):('👑 '+(fa?'ساخت اتاق آنلاین جدید':'Host New Online Room')))+'</button>'
      +'<div class="sec idg-code-entry"><h3>'+(fa?'ورود به اتاق دوستان با کد ۷ حرفی':'Join a Friend’s Room')+'</h3><div class="row"><input id="wai-join-code" maxlength="7" value="'+bgEsc(waiOnJoinCode)+'" placeholder="7-CHAR CODE"><button type="button" class="chip on" style="padding:12px 16px" data-wai="on-join" '+(waiBusy?'disabled':'')+'>'+(fa?'ورود':'Join')+'</button></div></div>'
    );
    return;
  }

  // --- 3. OFFLINE SETUP ---
  if(waiScreen==="off-setup"){
    waiMount(
      '<div class="wai-hero">'+heroArt
        +'<div class="wai-hero-copy"><small>'+(fa?'تنظیمات بازی روی یک گوشی':'PASS & PLAY SETUP')+'</small><b>'+(fa?'دورهمی من کی‌ام؟':'Pass &amp; Play')+'</b><p>'+(fa?'نام بازیکنان و روش انتخاب اسم‌ها را تنظیم کن.':'Add players and choose Auto Categories or Manual Custom Names.')+'</p></div>'
      +'</div>'
      +'<div class="sec"><h3><span>🏷️ '+(fa?'روش انتخاب اسم هر نفر':'How Are Identities Chosen?')+'</span></h3><div class="chips">'
        +'<button type="button" class="chip '+(waiCfg.assignMode==="auto"?'on':'')+'" data-wai="set-amode" data-v="auto">🎲 '+(fa?'خودکار از دسته‌بندی‌ها (۶۳۰+)':'Auto Categories (630+)')+'</button>'
        +'<button type="button" class="chip '+(waiCfg.assignMode==="manual"?'on':'')+'" data-wai="set-amode" data-v="manual">✍️ '+(fa?'دستی (هر نفر برای نفر بعدی!)':'Manual (Write for Next Player)')+'</button>'
      +'</div></div>'
      +(waiCfg.assignMode==="auto"?waiCategoryPickerHtml(waiCfg.cats,false):"")
      +'<div class="sec"><h3><span>👥 '+(fa?'بازیکنان':'Players')+'</span><span>'+waiCfg.players.length+' / 10</span></h3>'
        +waiCfg.players.map((n,i)=>'<div class="row"><input data-wai-pname="'+i+'" value="'+bgEsc(n)+'" placeholder="'+(fa?'نام بازیکن '+(i+1):'Player '+(i+1))+'"><button type="button" class="ib" data-wai="del-p" data-v="'+i+'" '+(waiCfg.players.length<=2?'disabled':'')+'>✕</button></div>').join("")
        +(waiCfg.players.length<10?'<button type="button" class="chip" style="margin-top:6px" data-wai="add-p">+ '+(fa?'افزودن بازیکن':'Add Player')+'</button>':'')
      +'</div>'
      +'<button type="button" class="wai-btn-gold" data-wai="start-off">🚀 '+(fa?'شروع بازی!':'Start Who Am I!')+'</button>'
    );
    return;
  }

  // --- 4. OFFLINE GAMEPLAY ---
  if(waiScreen==="off-play"&&waiOff){
    const O=waiOff;
    if(O.phase==="manual-assign"){
      const writer=O.players[O.setupIdx];
      const target=O.players[(O.setupIdx+1)%O.players.length];
      if(O.shielded){
        waiMount(
          '<div class="dx-shield">'
            +'<div class="dx-shield-av" style="background:linear-gradient(135deg,#fde047,#f59e0b)">✍️</div>'
            +'<small style="font-size:11px;font-weight:950;letter-spacing:2px;color:#fde047">'+(fa?'گوشی را بده به':'PASS PHONE TO')+'</small>'
            +'<h2>'+bgEsc(writer.name)+'</h2>'
            +'<p class="idg-small">'+(fa?'توی صفحه بعد قراره مخفیانه یه اسم برای «'+target.name+'» انتخاب کنی! (نذار ببینه!)':'Next screen: secretly pick an identity for '+target.name+' (keep hidden from them!)')+'</p>'
            +'<button type="button" class="wai-btn-gold" data-wai="off-unshield">👀 '+(fa?'آماده‌ام، گوشی دست منه!':'I’m '+writer.name+' — Ready!')+'</button>'
          +'</div>'
        );
        return;
      }
      waiMount(
        '<div class="wai-stage">'
          +'<div style="text-align:center">'
            +'<span class="gg-pill gold">✍️ '+bgEsc(writer.name)+' → 🎯 '+bgEsc(target.name)+'</span>'
            +'<h2 style="margin:8px 0 4px;font-size:22px">'+(fa?'یه اسم مخفی برای '+bgEsc(target.name)+' بنویس!':'Pick a Secret Name for '+bgEsc(target.name)+'!')+'</h2>'
            +'<p class="idg-small" style="margin:0">'+(fa?'هر شخصیتی، سلبریتی، فوتبالیست یا چیزی که دوست داری (یا بزن روی تصادفی!).':'Any celebrity, character, footballer, animal, or object — or tap Random!')+'</p>'
          +'</div>'
          +'<div class="row">'
            +'<input id="wai-off-minp" value="'+bgEsc(waiOffManualInp)+'" placeholder="'+(fa?'مثلاً: لیونل مسی، شرک، بتمن...':'e.g. Lionel Messi, Shrek, Batman…')+'" autocomplete="off">'
            +'<button type="button" class="ib" title="Random Idea" data-wai="off-rand-idea">🎲</button>'
          +'</div>'
          +'<button type="button" class="wai-btn-gold" data-wai="off-save-manual">✅ '+(fa?'ثبت اسم مخفی برای '+bgEsc(target.name):'Lock Secret Identity for '+bgEsc(target.name))+'</button>'
        +'</div>'
      );
      return;
    }

    if(O.phase==="finished"){
      const sorted=[...O.players].sort((a,b)=>(a.rank||99)-(b.rank||99));
      waiMount(
        '<div class="wai-stage" style="text-align:center">'
          +'<div style="font-size:60px">🏆</div>'
          +'<small style="font-size:11px;font-weight:950;letter-spacing:2px;color:#fde047">'+(fa?'همه هویت‌ها فاش شد!':'ALL IDENTITIES REVEALED')+'</small>'
          +'<h2 style="font-size:28px;margin:2px 0">'+bgEsc(sorted[0]?.name||"Winner")+' '+(fa?'اول شد!':'FINISHED 1ST!')+'</h2>'
          +'<div class="wai-grid" style="text-align:left;margin:6px 0">'
            +sorted.map((pl,i)=>'<div class="wai-pcard solved"><div class="wai-pcard-head"><div class="wai-pcard-av">'+(i===0?'🥇':(i===1?'🥈':(i===2?'🥉':'#'+(i+1))))+'</div><div class="wai-pcard-name"><b>'+bgEsc(pl.name)+'</b><small>'+bgEsc(pl.cat)+'</small></div></div><div class="wai-sticky '+pl.color+'" style="--tilt:'+(i%2?1.2:-1.2)+'deg"><small>'+(fa?'هویت مخفی':'IDENTITY')+'</small><b>'+bgEsc(pl.word)+'</b></div></div>').join("")
          +'</div>'
          +'<button type="button" class="wai-btn-gold" data-wai="start-off">🔄 '+(fa?'دست جدید':'Play Again')+'</button>'
          +'<button type="button" class="btn ghost" style="margin:0" data-wai="go-off-setup">⚙️ '+(fa?'تنظیمات':'Change Setup')+'</button>'
        +'</div>'
      );
      return;
    }

    const cur=O.players[O.turnIdx];
    if(O.shielded){
      waiMount(
        '<div class="dx-shield">'
          +'<div class="dx-shield-av" style="background:linear-gradient(135deg,#c084fc,#ec4899)">🏷️</div>'
          +'<small style="font-size:11px;font-weight:950;letter-spacing:2px;color:#fde047">'+(fa?'نوبت سؤال پرسیدن':'YOUR TURN TO ASK')+'</small>'
          +'<h2>'+bgEsc(cur.name)+'</h2>'
          +'<p class="idg-small">'+(fa?'گوشی را بده به '+bgEsc(cur.name)+' تا اسم بقیه رو ببینه (اسم خودش مخفیه!).':'Pass phone to '+cur.name+' to see everyone ELSE’s forehead (yours stays hidden!).')+'</p>'
          +'<button type="button" class="wai-btn-gold" data-wai="off-unshield">👀 '+(fa?'نمایش صفحه '+bgEsc(cur.name):'Show '+cur.name+'’s Board')+'</button>'
          +'<button type="button" class="btn ghost" style="margin:0" data-wai="off-holdup">📱 '+(fa?'حالت «بگیر روی پیشانی» (نمایش بزرگ برای بقیه)':'Hold-Up Forehead Mode (Show Friends!)')+'</button>'
        +'</div>'
        +(waiHoldUpOpen?'<div class="wai-holdup" data-wai="off-holdup-close"><small>🏷️ '+bgEsc(cur.name)+'’s FOREHEAD</small><b>'+bgEsc(cur.word)+'</b><small style="margin-top:16px">'+(fa?'برای بستن روی صفحه بزن':'Tap anywhere to hide')+'</small></div>':'')
      );
      return;
    }

    const others=O.players.filter((_,i)=>i!==O.turnIdx);
    waiMount(
      '<div class="wai-stage">'
        +'<div class="wai-my-card">'
          +'<div class="row" style="margin:0;justify-content:space-between"><span class="gg-pill gold">👤 '+bgEsc(cur.name)+'’s '+(fa?'پیشانی':'Forehead')+'</span><span class="gg-pill">'+(fa?'حدس زده شده: ':'Solved: ')+O.solvedCount+'/'+O.players.length+'</span></div>'
          +'<div class="wai-sticky mystery" style="--tilt:-1deg"><small>'+(fa?'هویت مخفی تو':'YOUR SECRET IDENTITY')+'</small><b>???</b></div>'
          +'<div class="row" style="margin:0;gap:7px">'
            +'<button type="button" class="wai-btn-gold" style="margin:0;min-height:44px;padding:10px" data-wai="off-solved">🎉 '+(fa?'خودمو درست حدس زدم!':'I Guessed Mine!')+'</button>'
            +'<button type="button" class="btn ghost" style="margin:0;min-height:44px;padding:10px" data-wai="off-next">➡️ '+(fa?'نفر بعدی':'Next Turn')+'</button>'
          +'</div>'
        +'</div>'
        +'<small style="font-size:11px;font-weight:950;letter-spacing:1.5px;color:#d8b4fe;text-align:center;text-transform:uppercase">'+(fa?'اسم‌های روی پیشانی بقیه':'EVERYONE ELSE’S FOREHEAD')+'</small>'
        +'<div class="wai-grid">'
          +others.map((pl,idx)=>'<div class="wai-pcard'+(pl.solved?' solved':'')+'"><div class="wai-pcard-head"><div class="wai-pcard-av">'+bgEsc(pl.name.slice(0,1).toUpperCase())+'</div><div class="wai-pcard-name"><b>'+bgEsc(pl.name)+'</b><small>'+(pl.solved?('🏆 #'+pl.rank+' '+(fa?'حدس زد!':'Solved!')):bgEsc(pl.cat))+'</small></div></div><div class="wai-sticky '+pl.color+'" style="--tilt:'+(idx%2?1.6:-1.6)+'deg"><small>'+(fa?'روی پیشانی':'FOREHEAD')+'</small><b>'+bgEsc(pl.word)+'</b></div></div>').join("")
        +'</div>'
      +'</div>'
    );
    return;
  }

  // --- 5. ONLINE LOBBY ---
  if(waiScreen==="on-lobby"&&waiRoom){
    const ids=waiOnIds();
    const cfg=waiOnState.cfg||{assignMode:"manual",cats:["celebs","football","movies","gaming","heroes"],councilTimer:60,turnStyle:"turns"};
    const nGroups=Math.max(1,ids.length-1);

    waiMount(
      '<div class="idg-intro" style="text-align:center"><p>'+(fa?'کد اتاق من کی‌ام؟':'WHO AM I? ROOM CODE')+'</p><div class="idg-code">'+waiRoom+'</div><p>'+(fa?'کد را به ۲ تا ۱۲ دوست بده (در دکمه ورود سریع هم کار می‌کند!)':'Share with 2–12 friends (works in Universal Quick Join too!)')+'</p></div>'
      +'<div class="sec"><h3><span>'+(fa?'بازیکنان در لابی':'Players in Lobby')+'</span><span>'+ids.length+' / 12</span></h3>'
        +ids.map(id=>'<div class="idg-player"><img class="idg-avatar" src="'+bgEsc(waiOnPhoto(id))+'" alt=""><b>'+bgEsc(waiOnName(id))+(id===H.uid?(fa?' (شما)':' (You)'):'')+'</b>'+(id===waiOnMeta.hostUid?'<span class="pill" style="margin-left:auto">👑</span>':'')+'</div>').join("")
      +'</div>'
      +(waiHost?(
        '<div class="sec"><h3><span>🏷️ '+(fa?'روش تعیین اسم هر نفر (میزبان)':'Identity Assignment Mode (Host)')+'</span></h3><div class="chips">'
          +'<button type="button" class="chip '+(cfg.assignMode==="manual"?'on':'')+'" data-wai="on-set-amode" data-v="manual">🗣️ '+(fa?'دستی (گروه‌های مشورتی مخفی + چت و رأی‌گیری)':'Manual (Secret Sub-Group Councils &amp; Voting)')+'</button>'
          +'<button type="button" class="chip '+(cfg.assignMode==="auto"?'on':'')+'" data-wai="on-set-amode" data-v="auto">🎲 '+(fa?'خودکار از دسته‌بندی‌های آماده (۶۳۰+)':'Auto Premade Categories (630+)')+'</button>'
        +'</div>'
        +(cfg.assignMode==="manual"?(
          '<p class="idg-small" style="margin:9px 0 6px">'+(fa?'با '+ids.length+' بازیکن، هر نفر عضو '+nGroups+' گروه مخفی میشه (بدون حضور صاحب کلمه). هر نفر ۱ پیشنهاد تو چت میده و بیشترین رأی انتخاب میشه!':'With '+ids.length+' players, each person joins '+nGroups+' secret sub-groups (excluding each target). 1 suggestion per person in chat + live voting!')+'</p>'
          +'<h3 style="margin-top:10px"><span>⏱️ '+(fa?'تایمر تصمیم‌گیری برای هر گروه':'Decision Timer per Group')+'</span></h3>'
          +'<div class="chips">'
            +[[0,fa?"∞ بدون تایمر":"∞ No Timer"],[45,"⚡ 45s"],[60,"⏱️ 60s"],[90,"🕒 90s"],[120,"⏳ 2m"]].map(([sec,lbl])=>'<button type="button" class="chip '+((+cfg.councilTimer||0)===sec?'on':'')+'" data-wai="on-set-ctimer" data-v="'+sec+'">'+lbl+'</button>').join("")
          +'</div>'
          +'<small class="idg-small" style="display:block;margin-top:6px">'+(fa?'تایمر هر گروه دقیقاً وقتی شروع میشه که همه اعضای اون گروه دکمه «ورود به گروه» رو بزنن!':'Each group’s timer starts the exact moment ALL members of that group tap Enter Group!')+'</small>'
        ):'')+'</div>'
        +(cfg.assignMode==="auto"?waiCategoryPickerHtml(cfg.cats,true):"")
        +'<div class="sec"><h3><span>🎤 '+(fa?'سبک پرسش و پاسخ':'Q&amp;A Style')+'</span></h3><div class="chips">'
          +'<button type="button" class="chip '+(cfg.turnStyle==="turns"?'on':'')+'" data-wai="on-set-tstyle" data-v="turns">🎯 '+(fa?'نوبتی + مهرهای بله/خیر':'Turn-Based + Yes/No Stamps')+'</button>'
          +'<button type="button" class="chip '+(cfg.turnStyle==="free"?'on':'')+'" data-wai="on-set-tstyle" data-v="free">🎉 '+(fa?'آزاد (مکالمه سریع)':'Free-Flow Table Talk')+'</button>'
        +'</div></div>'
        +'<button type="button" class="wai-btn-gold" data-wai="on-start" '+(ids.length<2?'disabled':'')+'>🚀 '+(cfg.assignMode==="manual"?(fa?'ساخت گروه‌های مخفی و شروع!':'Launch Secret Decision Groups!'):(fa?'پخش اسم‌ها و شروع بازی!':'Deal Identities &amp; Start!'))+'</button>'
      ):(
        '<div class="sec"><h3>'+(fa?'تنظیمات اتاق':'Room Settings')+'</h3><p class="idg-small" style="margin:0">'+(cfg.assignMode==="manual"?('🗣️ <b>'+(fa?'حالت دستی — گروه‌های مخفی + چت و رأی‌گیری':'Manual Secret Sub-Group Councils')+'</b> · '+((+cfg.councilTimer||0)>0?('⏱️ '+cfg.councilTimer+'s / '+(fa?'گروه':'group')):(fa?'بدون تایمر':'No Timer'))):('🎲 <b>'+(fa?'دسته‌بندی‌های آماده (۶۳۰+ اسم)':'Auto Premade Categories')+'</b>'))+'</p></div>'
        +'<div class="cah-wait-box">'+(fa?'منتظر شروع بازی توسط میزبان...':'Waiting for host to start the game…')+'</div>'
      ))
      +'<button type="button" class="btn ghost" data-wai="on-leave">'+(waiHost?(fa?'بستن اتاق':'Close Room'):(fa?'خروج از اتاق':'Leave Room'))+'</button>'
    );
    return;
  }

  // --- 6. ONLINE MANUAL MODE: SECRET SUB-GROUP COUNCIL CHATS & VOTING! ---
  if(waiScreen==="on-council"&&waiRoom){
    const ids=waiOnIds();
    const myTargets=ids.filter(id=>id!==H.uid);
    if(!waiActiveCouncil||!myTargets.includes(waiActiveCouncil))waiActiveCouncil=myTargets[0]||"";

    const lockedTotal=ids.filter(id=>waiCouncilStatus[id]?.locked).length;
    const myOwnSt=waiCouncilStatus[H.uid]||{locked:false,joinedCount:0,totalMembers:myTargets.length,startedAt:0};
    const ch=waiCouncils[waiActiveCouncil]||{meta:{members:[],joined:{},timerSec:0},messages:{},suggestions:{},votes:{}};
    const m=ch.meta||{};
    const members=Array.isArray(m.members)?m.members:ids.filter(id=>id!==waiActiveCouncil);
    const joined=m.joined||{};
    const iJoined=Boolean(joined[H.uid]);
    const joinedCnt=members.filter(id=>joined[id]).length;
    const allJoined=members.length>0&&joinedCnt>=members.length;
    const isStarted=Boolean(m.startedAt)||allJoined;
    const isLocked=Boolean(m.locked);
    const mySug=ch.suggestions?.[H.uid]||null;
    const sugCount=Object.keys(ch.suggestions||{}).length;
    const voteCount=Object.keys(ch.votes||{}).length;
    const remSec=(isStarted&&!isLocked&&m.endsAt)?Math.max(0,(+m.endsAt-Date.now())/1000):0;

    waiMount(
      '<div class="wai-stage">'
        +'<div class="gg-hud">'
          +'<span class="gg-pill gold">🕵️ '+(fa?'گروه‌های مخفی انتخاب اسم':'Secret Identity Councils')+'</span>'
          +'<span class="gg-pill">✅ '+lockedTotal+' / '+ids.length+' '+(fa?'نهایی شده':'Locked')+'</span>'
        +'</div>'
        /* Your own mystery status bar — NEVER reveals your word! */
        +'<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 11px;border-radius:13px;background:rgba(12,9,30,.85);border:1.5px dashed rgba(253,224,71,.48);font-size:12px;color:#fde047;font-weight:850">'
          +'<span>🔒 '+(fa?'هویت مخفی تو: ':'Your Secret Identity: ')+(myOwnSt.locked?(fa?'انتخاب و قفل شد! ✅':'Locked &amp; Ready! ✅'):(myOwnSt.startedAt?(fa?'بقیه دارن تو چت مخفی برات تصمیم می‌گیرن... 💬':'Others are secretly debating yours… 💬'):(fa?'منتظر ورود بقیه به گروه تو ('+(myOwnSt.joinedCount||0)+'/'+(myOwnSt.totalMembers||myTargets.length)+')':'Waiting for others to enter ('+(myOwnSt.joinedCount||0)+'/'+(myOwnSt.totalMembers||myTargets.length)+')')))+'</span>'
        +'</div>'
        /* Switcher Tabs for all N-1 secret sub-groups you belong to */
        +'<div class="cchat-tabs">'
          +myTargets.map(tUid=>{
            const tc=waiCouncils[tUid]||{meta:{}};
            const tm=tc.meta||{};
            const tMems=Array.isArray(tm.members)?tm.members:ids.filter(x=>x!==tUid);
            const tJ=tMems.filter(x=>tm.joined?.[x]).length;
            const tLocked=Boolean(tm.locked);
            const tActive=Boolean(tm.startedAt)&&!tLocked;
            const tRem=(tActive&&tm.endsAt)?Math.max(0,Math.ceil((+tm.endsAt-Date.now())/1000)):0;
            const statusLbl=tLocked?(fa?'✅ قفل شد':'✅ Locked'):(tActive?(tm.endsAt?('⏱️ '+tRem+'s'):(fa?'💬 فعال':'💬 Active')):('✋ '+tJ+'/'+tMems.length));
            return '<button type="button" class="cchat-tab'+(waiActiveCouncil===tUid?' on':'')+(tLocked?' done':'')+'" data-wai="council-tab" data-v="'+bgEsc(tUid)+'">'
              +'<img class="cchat-tab-av" src="'+bgEsc(waiOnPhoto(tUid))+'" alt="">'
              +'<div><b>🎯 '+bgEsc(waiOnName(tUid))+'</b><small id="wai-c-tab-'+bgEsc(tUid)+'">'+statusLbl+'</small></div>'
            +'</button>';
          }).join("")
        +'</div>'
        /* Active Decision Group Chat Shell */
        +'<div class="cchat-shell">'
          +'<div class="cchat-head">'
            +'<div class="cchat-head-l">'
              +'<img class="cchat-tab-av" style="width:36px;height:36px;border-radius:11px" src="'+bgEsc(waiOnPhoto(waiActiveCouncil))+'" alt="">'
              +'<div><b>'+(fa?'انتخاب اسم برای '+bgEsc(waiOnName(waiActiveCouncil)):'Deciding for '+bgEsc(waiOnName(waiActiveCouncil)))+'</b>'
              +'<small>'+(fa?'اعضای این گروه (بدون '+bgEsc(waiOnName(waiActiveCouncil))+'): ':'Secret Group (excluding '+bgEsc(waiOnName(waiActiveCouncil))+'): ')+members.map(id=>waiOnName(id)).join(", ")+'</small></div>'
            +'</div>'
            +(isLocked?'<span class="gg-pill" style="border-color:#4ade80;color:#86efac">🔒 '+(fa?'قفل شد':'LOCKED')+'</span>':(isStarted&&m.endsAt?'<span id="wai-c-timer" class="cchat-timer'+(remSec<=10?' crit':'')+'">⏱️ '+Math.ceil(remSec)+'s</span>':(+m.timerSec>0?'<span class="gg-pill">⏱️ '+m.timerSec+'s</span>':'')))
          +'</div>'
          +(!isStarted&&!isLocked?(
            /* OPT-IN DECISION GROUP GATE — Timer starts once ALL members click Enter! */
            '<div class="cchat-gate">'
              +'<div style="font-size:40px">🤫💬</div>'
              +'<b style="font-size:17px;color:#fff">'+(fa?'همه اعضا باید وارد این گروه بشن تا '+((+m.timerSec||0)>0?('تایمر '+m.timerSec+' ثانیه‌ای شروع بشه!'):'چت و رأی‌گیری باز بشه!'):'Waiting for All Group Members to Enter')+'</b>'
              +'<small class="idg-small" style="margin:0">'+((+m.timerSec||0)>0?(fa?'به محض اینکه همه دکمه زیر رو بزنن، تایمر '+m.timerSec+' ثانیه‌ای این گروه شروع میشه.':'The '+m.timerSec+'s countdown starts the instant ALL '+members.length+' members click the button below!'):(fa?'وقتی همه دکمه ورود رو بزنن، چت و رأی‌گیری این گروه باز میشه.':'Chat & voting opens once all '+members.length+' members click Enter!'))+'</small>'
              +'<div class="cchat-members">'
                +members.map(id=>{
                  const ok=Boolean(joined[id]);
                  return '<span class="cchat-mchip'+(ok?' in':'')+'"><img src="'+bgEsc(waiOnPhoto(id))+'" alt="">'+bgEsc(waiOnName(id))+' '+(ok?'✅':'⏳')+'</span>';
                }).join("")
              +'</div>'
              +(!iJoined
                ?'<button type="button" class="wai-btn-gold" data-wai="council-enter">✋ '+(fa?'ورود به گروه تصمیم‌گیری ('+joinedCnt+'/'+members.length+')':'Enter Decision Group ('+joinedCnt+'/'+members.length+')')+'</button>'
                :'<div class="cah-wait-box" style="width:100%;padding:10px">✅ '+(fa?'شما وارد شدید! منتظر بقیه اعضای این گروه...':'You’re in! Waiting for the remaining member(s) to tap Enter…')+'</div>')
            +'</div>'
          ):(
            /* LIVE GROUP CHAT + 1 SUGGESTION PER PERSON + LIVE VOTING! */
            '<div id="wai-chat-feed" class="cchat-feed">'+ChifChat.renderFeedHtml(ch,{nameFn:waiOnName})+'</div>'
            +(!isLocked?(
              /* 1 Suggestion Per Person Input */
              '<div class="cchat-sug-bar">'
                +'<input id="wai-sug-inp" value="'+bgEsc(waiCouncilSugDraft)+'" placeholder="'+(mySug?(fa?'تغییر پیشنهادت ('+mySug.text+')...':'Update your 1 suggestion ('+mySug.text+')…'):(fa?'💡 ۱ پیشنهادت برای '+waiOnName(waiActiveCouncil)+' رو بنویس...':'💡 Drop your 1 suggestion for '+waiOnName(waiActiveCouncil)+'…'))+'" autocomplete="off">'
                +'<button type="button" class="ib" style="width:42px;height:42px" title="Random Idea" data-wai="council-rand">🎲</button>'
                +'<button type="button" class="chip on" style="padding:0 13px;border-radius:11px;font-weight:950" data-wai="council-sug">'+(mySug?(fa?'تغییر':'Update'):(fa?'پیشنهاد':'Suggest'))+'</button>'
              +'</div>'
              /* Live Group Discussion Chat Input */
              +'<div class="cchat-msg-bar">'
                +'<input id="wai-chat-inp" value="'+bgEsc(waiCouncilChatDraft)+'" placeholder="'+(fa?'💬 پیام چت در این گروه...':'💬 Chat with this secret group…')+'" autocomplete="off">'
                +'<button type="button" class="chip" style="padding:0 14px;border-radius:11px;background:#312566;border-color:#7c68c4;font-weight:900" data-wai="council-send">'+(fa?'ارسال':'Send')+'</button>'
              +'</div>'
              /* Lock Decision Early (once suggestions & votes are in) */
              +(sugCount>0?('<button type="button" class="btn ghost" style="margin:2px 0 0;padding:10px;font-size:13.5px;border:1.5px solid #4ade8066;color:#bbf7d0" data-wai="council-lock">🔒 '+(fa?'قفل کردن رأی بیشترین پیشنهاد ('+voteCount+'/'+members.length+' رأی)':'Lock Winning Suggestion Now ('+voteCount+'/'+members.length+' voted)')+'</button>'):'')
            ):(
              '<div class="gg-reveal" style="padding:10px 12px"><b>✅ '+(fa?'کلمه انتخابی برای '+bgEsc(waiOnName(waiActiveCouncil))+': «'+bgEsc(m.winnerWord)+'»':'Locked for '+bgEsc(waiOnName(waiActiveCouncil))+': “'+bgEsc(m.winnerWord)+'”')+'</b>'
              +'<small>'+(myTargets.some(t=>!waiCouncils[t]?.meta?.locked)?(fa?'از تب‌های بالا برو سراغ گروه مخفی بعدی!':'Tap another group tab above to finish deciding!'):(fa?'همه گروه‌های تو تموم شد! منتظر قفل شدن گروه خودت...':'All your groups are done! Waiting for your own group to finish…'))+'</small></div>'
            ))
          ))
        +'</div>'
        +(waiHost&&lockedTotal>=ids.length?'<button type="button" class="wai-btn-gold" data-wai="on-force-play">🚀 '+(fa?'شروع بازی اصلی!':'Start Forehead Game!')+'</button>':'')
      +'</div>'
    );
    setTimeout(()=>{const f=document.getElementById("wai-chat-feed");if(f)f.scrollTop=f.scrollHeight},30);
    return;
  }

  // --- 7. ONLINE LIVE FOREHEAD GAMEPLAY & PODIUM ---
  if(waiScreen==="on-play"&&waiRoom){
    const st=waiOnState||{};
    const ids=waiOnIds();
    const solved=st.solved||{};
    const cfg=st.cfg||{turnStyle:"turns"};

    if(st.phase==="finished"){
      const sorted=[...ids].sort((a,b)=>(+(solved[a]?.rank||99))-(+(solved[b]?.rank||99)));
      waiMount(
        '<div class="wai-stage" style="text-align:center">'
          +'<div style="font-size:60px">🏆</div>'
          +'<small style="font-size:11px;font-weight:950;letter-spacing:2px;color:#fde047">'+(fa?'پایان بازی · افشای همه هویت‌ها':'GAME OVER · ALL FOREHEADS REVEALED')+'</small>'
          +'<h2 style="font-size:28px;margin:2px 0">'+bgEsc(waiOnName(sorted[0]))+' '+(fa?'قهرمان شد!':'WINS!')+'</h2>'
          +'<div class="wai-grid" style="text-align:left;margin:6px 0">'
            +sorted.map((id,i)=>{
              const word=(id===H.uid)?(waiMyRevealedWord||solved[id]?.word||"???"):(waiCouncils[id]?.meta?.winnerWord||solved[id]?.word||"???");
              const sv=solved[id];
              return '<div class="wai-pcard solved"><div class="wai-pcard-head"><div class="wai-pcard-av"><img src="'+bgEsc(waiOnPhoto(id))+'" alt=""></div><div class="wai-pcard-name"><b>'+(i===0?'🥇':(i===1?'🥈':(i===2?'🥉':'#'+(i+1))))+' '+bgEsc(waiOnName(id))+'</b><small>'+(sv?.gaveUp?(fa?'تسلیم شد':'Revealed'):(sv?(fa?'رتبه #'+sv.rank:'Finished #'+sv.rank):''))+'</small></div></div><div class="wai-sticky '+WAI_NOTE_COLORS[i%WAI_NOTE_COLORS.length]+'" style="--tilt:'+(i%2?1.2:-1.2)+'deg"><small>'+(fa?'هویت مخفی':'IDENTITY')+'</small><b>'+bgEsc(word)+'</b></div></div>';
            }).join("")
          +'</div>'
          +(waiHost?'<button type="button" class="wai-btn-gold" data-wai="on-rematch">🔄 '+(fa?'بازگشت همه به لابی':'Return Everyone to Lobby')+'</button>':'<div class="cah-wait-box">'+(fa?'منتظر میزبان برای دست بعدی...':'Waiting for host for a rematch…')+'</div>')
          +'<button type="button" class="btn ghost" style="margin:0" data-wai="on-leave">'+(fa?'خروج از اتاق':'Leave Room')+'</button>'
        +'</div>'
      );
      return;
    }

    const turnUid=ids[+st.turnIdx||0]||ids[0];
    const isMyTurn=(cfg.turnStyle==="free"||turnUid===H.uid);
    const mySolved=solved[H.uid]||null;
    const pg=st.pendingGuess||null;
    const others=ids.filter(id=>id!==H.uid);

    // Pending Guess Judgment Banner (shown to everyone EXCEPT the guesser!)
    let pgHtml="";
    if(pg){
      if(pg.uid===H.uid){
        pgHtml='<div class="cah-wait-box" style="border-color:#fde047;color:#fde047">🎯 '+(fa?'حدس تو («'+bgEsc(pg.text)+'») ارسال شد! بقیه دارن بررسی می‌کنن...':'Your guess (“'+bgEsc(pg.text)+'”) is being checked by the room…')+'</div>';
      }else{
        const actualWord=waiCouncils[pg.uid]?.meta?.winnerWord||"";
        const autoMatch=waiIsCloseMatch(pg.text,actualWord);
        pgHtml='<div class="gg-bonus-box">'
          +'<div style="text-align:center">'
            +'<small style="font-size:10.5px;font-weight:950;letter-spacing:1.3px;color:#fde047">'+(fa?'حدس جدید!':'INCOMING GUESS!')+'</small>'
            +'<b style="display:block;font-size:17px;color:#fff;margin:3px 0">'+bgEsc(waiOnName(pg.uid))+' '+(fa?'حدس زد:':'guessed:')+' “'+bgEsc(pg.text)+'”</b>'
            +'<small style="display:block;font-size:13px;color:#bbf7d0">'+(fa?'کلمه واقعی روی پیشانیش: ':'Their actual forehead card: ')+'<b>'+bgEsc(actualWord)+'</b>'+(autoMatch?' · ✨ '+(fa?'به نظر دقیقاً درسته!':'Looks like a match!'):'')+'</small>'
          +'</div>'
          +'<div class="row" style="margin:0;gap:7px">'
            +'<button type="button" class="btn" style="margin:0;background:#22c55e;color:#052e16;padding:11px;font-size:15px" data-wai="on-verdict" data-ok="1" data-t="'+bgEsc(pg.uid)+'" data-w="'+bgEsc(actualWord)+'">✅ '+(fa?'درسته!':'Correct!')+'</button>'
            +'<button type="button" class="btn red" style="margin:0;padding:11px;font-size:15px" data-wai="on-verdict" data-ok="0" data-t="'+bgEsc(pg.uid)+'">❌ '+(fa?'اشتباهه':'Nope!')+'</button>'
          +'</div>'
        +'</div>';
      }
    }

    // Last Question + Live Stamps Strip
    let qaHtml="";
    if(cfg.turnStyle==="turns"){
      const lq=st.lastQuestion||null;
      const stampVals=Object.entries(st.stamps||{});
      const stIcons={yes:"✅ YES",no:"❌ NO",close:"🔥 CLOSE",maybe:"🤷 MAYBE"};
      qaHtml='<div class="sec" style="margin:0;padding:11px;background:rgba(16,12,38,.86)">'
        +'<div class="row" style="margin:0 0 8px;justify-content:space-between">'
          +'<span class="gg-pill'+(turnUid===H.uid?' gold':'')+'">🎤 '+(turnUid===H.uid?(fa?'نوبت سؤال پرسیدن توئه!':'Your Turn to Ask!'):(fa?'نوبت '+bgEsc(waiOnName(turnUid)):bgEsc(waiOnName(turnUid))+'’s Turn'))+'</span>'
          +(turnUid===H.uid||waiHost?'<button type="button" class="chip" style="padding:4px 10px;font-size:12px" data-wai="on-next-turn">➡️ '+(fa?'نفر بعدی':'Next Turn')+'</button>':'')
        +'</div>'
        +(lq?'<div style="padding:8px 10px;border-radius:11px;background:#251c52;border:1px solid rgba(255,255,255,.16);margin-bottom:8px"><small style="color:#d8b4fe;font-weight:850">'+bgEsc(waiOnName(lq.uid))+' '+(fa?'پرسید:':'asked:')+'</small><b style="display:block;font-size:15px;color:#fff;margin-top:2px">“'+bgEsc(lq.text)+'”</b>'+(stampVals.length?'<div class="chips" style="margin-top:6px">'+stampVals.map(([sUid,sv])=>'<span class="gg-pill" style="font-size:11px;padding:3px 8px">'+bgEsc(waiOnName(sUid))+': '+(stIcons[sv]||sv)+'</span>').join("")+'</div>':'')+'</div>':'')
        +(turnUid===H.uid&&!mySolved?(
          '<div class="row" style="margin:0;gap:6px"><input id="wai-q-inp" value="'+bgEsc(waiQuestionDraft)+'" placeholder="'+(fa?'سؤال بله/خیر بپرس (یا شفاهی بپرس!)...':'Type a Yes/No question (or ask aloud!)…')+'" style="min-height:42px;padding:8px 10px;font-size:14px"><button type="button" class="chip on" style="padding:0 13px;border-radius:11px;min-height:42px;font-weight:950" data-wai="on-ask-q">'+(fa?'بپرس':'Ask')+'</button></div>'
        ):(
          '<div class="wai-stamps">'
            +'<button type="button" class="wai-stamp-btn y" data-wai="on-stamp" data-v="yes">✅ '+(fa?'بله':'YES')+'</button>'
            +'<button type="button" class="wai-stamp-btn n" data-wai="on-stamp" data-v="no">❌ '+(fa?'خیر':'NO')+'</button>'
            +'<button type="button" class="wai-stamp-btn c" data-wai="on-stamp" data-v="close">🔥 '+(fa?'نزدیکه':'CLOSE')+'</button>'
            +'<button type="button" class="wai-stamp-btn m" data-wai="on-stamp" data-v="maybe">🤷 '+(fa?'شاید':'MAYBE')+'</button>'
          +'</div>'
        ))
      +'</div>';
    }

    const tblMsgCount=(window.ChifGlobalChat&&window.ChifGlobalChat.count)?window.ChifGlobalChat.count():Object.keys(waiTableChat?.messages||{}).length;

    waiMount(
      '<div class="wai-stage">'
        +pgHtml
        /* YOUR FOREHEAD HERO CARD */
        +'<div class="wai-my-card">'
          +'<div class="row" style="margin:0;justify-content:space-between;flex-wrap:wrap">'
            +'<span class="gg-pill gold">🏷️ '+(fa?'پیشانی تو':'Your Forehead')+'</span>'
            +'<span class="gg-pill">✅ '+Object.keys(solved).length+' / '+ids.length+' '+(fa?'حدس زده شده':'Solved')+'</span>'
          +'</div>'
          +(mySolved
            ?'<div class="wai-sticky c-mint" style="--tilt:-1deg"><small>🏆 '+(mySolved.gaveUp?(fa?'هویت تو فاش شد':'REVEALED'):(fa?'آفرین! رتبه #'+mySolved.rank:'SOLVED! RANK #'+mySolved.rank))+'</small><b>'+bgEsc(waiMyRevealedWord||mySolved.word||"...")+'</b></div>'
            :'<div class="wai-sticky mystery" style="--tilt:-1deg"><small>'+(fa?'فقط بقیه می‌تونن اینو ببینن!':'ONLY OTHERS CAN SEE THIS')+'</small><b>???</b></div>')
          +(!mySolved?(
            /* Private Clue Scratchpad */
            '<div style="display:flex;flex-direction:column;gap:6px">'
              +'<small style="font-size:10px;font-weight:950;letter-spacing:1.2px;color:#d8b4fe;text-transform:uppercase">📝 '+(fa?'یادداشت سرنخ‌های شخصی تو (برای یادت موندن)':'Your Private Clue Tracker (Tap: ✓ Yes → ✗ No → Clear)')+'</small>'
              +'<div class="wai-scratch-chips">'
                +WAI_SCRATCH_TAGS.map(t=>{
                  const v=waiScratch.tags?.[t]||0;
                  return '<button type="button" class="wai-schip'+(v===1?' on-y':(v===2?' on-n':''))+'" data-wai="scratch-tag" data-v="'+bgEsc(t)+'">'+(v===1?'✓ ':(v===2?'✗ ':''))+bgEsc(t)+'</button>';
                }).join("")
              +'</div>'
            +'</div>'
            +'<div class="row" style="margin:2px 0 0;gap:7px">'
              +'<button type="button" class="wai-btn-gold" style="margin:0;min-height:46px;padding:10px" data-wai="open-guess" '+(pg?'disabled':'')+'>🎯 '+(fa?'حدس می‌زنم من کی‌ام!':'Guess Who I Am!')+'</button>'
              +'<button type="button" class="chip" style="padding:10px 11px;border-color:#fb718566;color:#fecdd3;white-space:nowrap" data-wai="on-giveup">🏳️ '+(fa?'تسلیم':'Reveal')+'</button>'
            +'</div>'
          ):'')
        +'</div>'
        +qaHtml
        /* EVERYONE ELSE'S FOREHEAD CARDS */
        +'<small style="font-size:11px;font-weight:950;letter-spacing:1.5px;color:#d8b4fe;text-align:center;text-transform:uppercase">'+(fa?'اسم‌های روی پیشانی بقیه بازیکنان':'EVERYONE ELSE’S FOREHEAD CARDS')+'</small>'
        +'<div class="wai-grid">'
          +others.map((id,idx)=>{
            const w=waiCouncils[id]?.meta?.winnerWord||"…";
            const wCat=waiCouncils[id]?.meta?.winnerCat||"";
            const sv=solved[id];
            return '<div class="wai-pcard'+(turnUid===id&&cfg.turnStyle==="turns"?' turn':'')+(sv?' solved':'')+'">'
              +'<div class="wai-pcard-head">'
                +'<div class="wai-pcard-av"><img src="'+bgEsc(waiOnPhoto(id))+'" alt=""></div>'
                +'<div class="wai-pcard-name"><b>'+bgEsc(waiOnName(id))+'</b><small>'+(sv?(sv.gaveUp?(fa?'تسلیم شد':'Revealed'):('🏆 #'+sv.rank+' '+(fa?'حدس زد!':'Solved!'))):(wCat||(fa?'در حال حدس زدن':'Guessing…')))+'</small></div>'
              +'</div>'
              +'<div class="wai-sticky '+WAI_NOTE_COLORS[idx%WAI_NOTE_COLORS.length]+'" style="--tilt:'+(idx%2?1.6:-1.6)+'deg"><small>'+(fa?'روی پیشانی':'FOREHEAD')+'</small><b>'+bgEsc(w)+'</b></div>'
            +'</div>';
          }).join("")
        +'</div>'
        /* Collapsible Shared Table Chat (Powered by Reusable ChifChat!) */
        +'<button type="button" class="chip" style="width:100%;text-align:center;padding:9px;background:#1c1540;border-color:#7c68c4" data-wai="tog-tchat">💬 '+(waiTableChatOpen?(fa?'بستن چت میز':'Hide Table Chat'):(fa?'باز کردن چت میز ('+tblMsgCount+')':'Open Table Chat ('+tblMsgCount+')'))+'</button>'
        +(waiTableChatOpen?(
          '<div class="cchat-shell">'
            +'<div id="wai-tbl-feed" class="cchat-feed" style="min-height:110px;max-height:210px">'+ChifChat.renderFeedHtml(waiTableChat,{nameFn:waiOnName})+'</div>'
            +'<div class="cchat-msg-bar">'
              +'<input id="wai-tchat-inp" value="'+bgEsc(waiTableChatDraft)+'" placeholder="'+(fa?'پیام به همه...':'Message the table…')+'" autocomplete="off">'
              +'<button type="button" class="chip on" style="padding:0 14px;border-radius:11px;font-weight:950" data-wai="tchat-send">'+(fa?'ارسال':'Send')+'</button>'
            +'</div>'
          +'</div>'
        ):'')
        +(waiHost?'<button type="button" class="btn ghost" style="margin:2px 0 0;padding:10px;font-size:13.5px" data-wai="on-end-now">🏁 '+(fa?'پایان بازی و افشای همه اسم‌ها':'End Round &amp; Reveal All')+'</button>':'')
      +'</div>'
      +(waiGuessModalOpen?(
        '<div class="idg-modal" data-wai="close-guess"><div class="idg-modal-box">'
          +'<div class="row"><h2>🎯 '+(fa?'حدس بزن کی هستی!':'Guess Your Identity!')+'</h2><span style="flex:1"></span><button type="button" class="chip" data-wai="close-guess">✕</button></div>'
          +'<p class="idg-small">'+(fa?'اسمی که فکر می‌کنی روی پیشانیت هست رو بنویس — بقیه بازیکنان تأییدش می‌کنن!':'Type who you think is on your forehead — the room will confirm if you got it!')+'</p>'
          +'<input id="wai-guess-inp" value="'+bgEsc(waiGuessDraft)+'" placeholder="'+(fa?'اسم شخصیت یا چیز...':'Type your guess…')+'" style="width:100%;margin:8px 0 12px" autocomplete="off">'
          +'<button type="button" class="wai-btn-gold" data-wai="submit-guess">🚀 '+(fa?'ارسال حدس!':'Submit Guess!')+'</button>'
        +'</div></div>'
      ):'')
    );
    if(waiTableChatOpen)setTimeout(()=>{const f=document.getElementById("wai-tbl-feed");if(f)f.scrollTop=f.scrollHeight},30);
  }
}

// ============================================================================
// MAIN MENU CARD INJECTION & EVENT DELEGATION FOR WHO AM I?
// ============================================================================
function waiHomeCard(){
  if(!app.querySelector("h1")||app.querySelector("[data-waihome]"))return;
  const b=document.createElement("button");
  b.type="button";
  b.className="card game-tile wai-tile";
  b.dataset.waihome="1";
  b.innerHTML='<span class="tile-icon">🏷️</span><span class="tile-copy"><b>Who Am I?</b><small>Everyone has a secret forehead identity only others can see! Auto 630+ categories OR Secret Sub-Group Council chats &amp; voting!</small></span><span class="tile-tag">2–12P · SECRET COUNCILS</span><span class="tile-arrow" aria-hidden="true">↗</span>';
  const grid=app.querySelector(".game-grid");
  if(grid)grid.appendChild(b);
  else app.appendChild(b);
}
/* Phase 5: Classic Grid waiHomeCard observer removed */

CHIF.input.onInput(["#wai-chat-inp", "#wai-guess-inp", "#wai-join-code", "#wai-off-minp", "#wai-q-inp", "#wai-sug-inp", "#wai-tchat-inp", "data-wai-pname"],e=>{
  if(e.target.id==="wai-join-code"){waiOnJoinCode=e.target.value.toUpperCase();return}
  if(e.target.id==="wai-off-minp"){waiOffManualInp=e.target.value;return}
  if(e.target.id==="wai-sug-inp"){waiCouncilSugDraft=e.target.value;return}
  if(e.target.id==="wai-chat-inp"){waiCouncilChatDraft=e.target.value;return}
  if(e.target.id==="wai-tchat-inp"){waiTableChatDraft=e.target.value;return}
  if(e.target.id==="wai-guess-inp"){waiGuessDraft=e.target.value;return}
  if(e.target.id==="wai-q-inp"){waiQuestionDraft=e.target.value;return}
  if(e.target.dataset&&e.target.dataset.waiPname!==undefined){
    waiCfg.players[+e.target.dataset.waiPname]=e.target.value;
  }
},false);

document.addEventListener("keydown",e=>{
  if(e.key!=="Enter")return;
  if(e.target.id==="wai-chat-inp"){e.preventDefault();app.querySelector('[data-wai="council-send"]')?.click();return}
  if(e.target.id==="wai-sug-inp"){e.preventDefault();app.querySelector('[data-wai="council-sug"]')?.click();return}
  if(e.target.id==="wai-tchat-inp"){e.preventDefault();app.querySelector('[data-wai="tchat-send"]')?.click();return}
  if(e.target.id==="wai-q-inp"){e.preventDefault();app.querySelector('[data-wai="on-ask-q"]')?.click();return}
  if(e.target.id==="wai-guess-inp"){e.preventDefault();app.querySelector('[data-wai="submit-guess"]')?.click();return}
});

CHIF.input.onClick(["data-wai", "data-waihome"],async e=>{
  const homeBtn=e.target.closest("[data-waihome]");
  if(homeBtn){
    e.preventDefault();e.stopImmediatePropagation();
    chifLaunchGameKey("whoami");
    return;
  }
  const b=e.target.closest("[data-wai]");
  if(!b)return;
  const a=b.dataset.wai;
  if((a==="rules-close"||a==="close-guess")&&b.classList.contains("idg-modal")&&e.target!==b)return;
  e.preventDefault();e.stopImmediatePropagation();

  if(a==="home"){waiHome();return}
  if(a==="rules-open"){waiRulesOpen=true;window.CHIF_SFX?.play("modal");waiRender();return}
  if(a==="rules-close"){waiRulesOpen=false;waiRender();return}
  if(a==="back"){
    if(waiScreen==="hub"){waiHome();return}
    if(waiScreen==="on-start"||waiScreen==="off-setup"){waiOpenGame();return}
    if(waiScreen==="off-play"){waiScreen="off-setup";waiOff=null;waiHoldUpOpen=false;waiRender();return}
    if(waiScreen==="on-lobby"||waiScreen==="on-council"||waiScreen==="on-play"){
      if(waiHost&&waiRoom)await update(waiR("scState"),{phase:"closed"}).catch(()=>{});
      clearSession();waiStopOnline();waiOpenGame();return;
    }
    waiHome();return;
  }
  if(a==="go-on-start"){waiScreen="on-start";waiErr="";waiRender();return}
  if(a==="go-off-setup"){waiScreen="off-setup";waiErr="";waiOff=null;waiRender();return}
  if(a==="set-amode"){waiCfg.assignMode=b.dataset.v||"manual";waiRender();return}
  if(a==="tog-cat"){
    const id=b.dataset.v;
    const setC=new Set(waiCfg.cats);
    if(setC.has(id)&&setC.size>1)setC.delete(id);else setC.add(id);
    waiCfg.cats=[...setC];waiRender();return;
  }
  if(a==="add-p"){if(waiCfg.players.length<10)waiCfg.players.push("");waiRender();return}
  if(a==="del-p"){if(waiCfg.players.length>2)waiCfg.players.splice(+b.dataset.v,1);waiRender();return}
  if(a==="start-off"){waiStartOffline();return}
  if(a==="off-unshield"){if(waiOff){waiOff.shielded=false;window.CHIF_SFX?.play("tap");waiRender()}return}
  if(a==="off-rand-idea"){waiOffManualInp=waiPickRandomIdentity(waiCfg.cats).word;waiRender();return}
  if(a==="off-save-manual"){waiOffSubmitManual();return}
  if(a==="off-solved"){if(waiOff)waiOffMarkSolved(waiOff.turnIdx);return}
  if(a==="off-next"){if(waiOff){waiOffAdvanceTurn();window.CHIF_SFX?.play("tap");waiRender()}return}
  if(a==="off-holdup"){waiHoldUpOpen=true;waiRender();return}
  if(a==="off-holdup-close"){waiHoldUpOpen=false;waiRender();return}

  // Online Room Setup & Lobby
  if(a==="on-create"){
    waiBusy=true;waiErr="";waiRender();
    try{await waiOnCreate()}catch(err){waiErr=err.message||"Could not create room."}
    waiBusy=false;waiRender();return;
  }
  if(a==="on-join"){
    waiBusy=true;waiErr="";waiRender();
    try{await waiOnJoin(waiOnJoinCode)}catch(err){waiErr=err.message||"Could not join room."}
    waiBusy=false;waiRender();return;
  }
  if(a==="on-set-amode"&&waiHost){await update(waiR("scState/cfg"),{assignMode:b.dataset.v||"manual"});return}
  if(a==="on-set-ctimer"&&waiHost){await update(waiR("scState/cfg"),{councilTimer:+b.dataset.v||0});return}
  if(a==="on-set-tstyle"&&waiHost){await update(waiR("scState/cfg"),{turnStyle:b.dataset.v||"turns"});return}
  if(a==="on-tog-cat"&&waiHost){
    const cur=Array.isArray(waiOnState.cfg?.cats)?waiOnState.cfg.cats:["celebs"];
    const setC=new Set(cur);const id=b.dataset.v;
    if(setC.has(id)&&setC.size>1)setC.delete(id);else setC.add(id);
    await update(waiR("scState/cfg"),{cats:[...setC]});return;
  }
  if(a==="on-start"&&waiHost){await waiHostStartOnline();return}
  if(a==="on-leave"){
    if(waiHost&&waiRoom)await update(waiR("scState"),{phase:"closed"}).catch(()=>{});
    clearSession();waiStopOnline();waiOpenGame();return;
  }

  // Secret Sub-Group Council Actions (Powered by Reusable ChifChat!)
  if(a==="council-tab"){
    waiActiveCouncil=b.dataset.v||"";
    waiCouncilSugDraft="";waiCouncilChatDraft="";
    window.CHIF_SFX?.play("tap");waiRender();return;
  }
  if(a==="council-enter"){
    if(!waiActiveCouncil||!waiRoom)return;
    window.CHIF_SFX?.play("tap");
    await ChifChat.joinGroup(waiRoom,"council_"+waiActiveCouncil,H.uid,waiOnName(H.uid),waiCouncils[waiActiveCouncil]);
    return;
  }
  if(a==="council-rand"){
    waiCouncilSugDraft=waiPickRandomIdentity(waiOnState.cfg?.cats).word;
    waiRender();return;
  }
  if(a==="council-sug"){
    if(!waiActiveCouncil||!waiRoom)return;
    const w=String(waiCouncilSugDraft||"").trim();
    if(!w)return;
    waiCouncilSugDraft="";
    window.CHIF_SFX?.play("coin");
    await ChifChat.submitSuggestion(waiRoom,"council_"+waiActiveCouncil,{name:waiOnName(H.uid),photo:waiOnPhoto(H.uid)},w);
    return;
  }
  if(a==="council-send"){
    if(!waiActiveCouncil||!waiRoom)return;
    const t=String(waiCouncilChatDraft||"").trim();
    if(!t)return;
    waiCouncilChatDraft="";
    await ChifChat.sendMessage(waiRoom,"council_"+waiActiveCouncil,{name:waiOnName(H.uid),photo:waiOnPhoto(H.uid)},t);
    return;
  }
  if(a==="council-vote"){
    if(!waiActiveCouncil||!waiRoom)return;
    window.CHIF_SFX?.play("tap");
    await ChifChat.voteSuggestion(waiRoom,"council_"+waiActiveCouncil,b.dataset.v);
    return;
  }
  if(a==="council-lock"){
    if(!waiActiveCouncil||!waiRoom)return;
    const fb=waiPickRandomIdentity(waiOnState.cfg?.cats).word;
    window.CHIF_SFX?.play("win");
    await ChifChat.lockChannel(waiRoom,"council_"+waiActiveCouncil,fb,waiOnName(H.uid));
    return;
  }
  if(a==="on-force-play"&&waiHost){await waiHostLaunchPlayFromCouncils();return}

  // Live Gameplay Actions
  if(a==="scratch-tag"){
    const t=b.dataset.v;
    waiScratch.tags=waiScratch.tags||{};
    waiScratch.tags[t]=((waiScratch.tags[t]||0)+1)%3;
    waiRender();return;
  }
  if(a==="open-guess"){waiGuessModalOpen=true;waiGuessDraft="";window.CHIF_SFX?.play("modal");waiRender();setTimeout(()=>document.getElementById("wai-guess-inp")?.focus(),40);return}
  if(a==="close-guess"){waiGuessModalOpen=false;waiRender();return}
  if(a==="submit-guess"){
    const g=String(waiGuessDraft||"").trim();
    if(!g)return;
    waiGuessModalOpen=false;waiGuessDraft="";
    window.CHIF_SFX?.play("tap");
    await waiSendAction("guess-submit",{text:g});
    waiRender();return;
  }
  if(a==="on-verdict"){
    const ok=b.dataset.ok==="1";
    window.CHIF_SFX?.play(ok?"win":"wrong");
    await waiSendAction("guess-verdict",{ok,targetUid:b.dataset.t,word:b.dataset.w||""});
    return;
  }
  if(a==="on-giveup"){
    if(!(await CHIF.ui.confirm(waiIsFa()?"مطمئنی می‌خوای تسلیم بشی و اسم روی پیشانیت رو ببینی؟":"Reveal your own forehead identity and give up?")))return;
    await waiSendAction("give-up",{});
    return;
  }
  if(a==="on-ask-q"){
    const q=String(waiQuestionDraft||"").trim();
    if(!q)return;
    waiQuestionDraft="";
    window.CHIF_SFX?.play("tap");
    await waiSendAction("ask-q",{text:q});
    return;
  }
  if(a==="on-stamp"){
    window.CHIF_SFX?.play("tap");
    await waiSendAction("stamp",{val:b.dataset.v});
    return;
  }
  if(a==="on-next-turn"){
    window.CHIF_SFX?.play("tap");
    await waiSendAction("next-turn",{});
    return;
  }
  if(a==="tog-tchat"){if(window.ChifGlobalChat){window.ChifGlobalChat.open();return}waiTableChatOpen=!waiTableChatOpen;waiRender();return}
  if(a==="tchat-send"){
    const t=String(waiTableChatDraft||"").trim();
    if(!t)return;
    waiTableChatDraft="";
    await ChifChat.sendMessage(waiRoom,"table",{name:waiOnName(H.uid),photo:waiOnPhoto(H.uid)},t);
    return;
  }
  if(a==="on-end-now"&&waiHost){
    await update(waiR("scState"),{phase:"finished",actionSeq:(+waiOnState.actionSeq||1)+1});
    return;
  }
  if(a==="on-rematch"&&waiHost){
    await update(waiR("scState"),{phase:"waiting",solved:{},qCounts:{},pendingGuess:null,lastQuestion:null,stamps:{},actionSeq:(+waiOnState.actionSeq||1)+1});
    return;
  }
},false);




  return {
    id: "whoami",
    kind: "wai",
    title: "Who Am I?",
    open: waiOpenGame,
    onSync: async (code, isHost) => { waiRoom = code; waiHost = isHost; return waiOnSync(code, isHost); },
    stopAll: () => { waiStopClock(); waiStopOnline(); waiOff = null; waiScreen = ""; waiErr = ""; },
    render: waiRender,
    getScreen: () => waiScreen,
    getRoom: () => waiRoom,
    isHost: () => waiHost,
    extractTournamentResult: (ctx, h) => {
      if(waiRoom && waiOnState?.phase === "finished"){
        const sp = Object.keys(waiOnPlayers || {}).map(id => ({ name: waiOnPlayers[id]?.name || "Player", score: (waiOnState.solved?.[id] && !waiOnState.solved[id].gaveUp) ? (1000 - (+waiOnState.solved[id].rank || 99) * 10) : 0 })).sort((a, b) => b.score - a.score);
        return h.scoreRes("wai:" + waiRoom + ":" + (waiOnState.round || 1), sp);
      }
      return null;
    }
  };

}
