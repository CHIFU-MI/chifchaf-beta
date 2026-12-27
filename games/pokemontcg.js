/* ============================================================================
   CHIFCHAF Lazy Game Module — pokemontcg (Phase 11 · v241)
   Loaded on demand via CHIF.loader.load('pokemontcg')
   ============================================================================ */
export function initGame(H){
  const CHIF = window.CHIF;
  const {
    db, ref, get, set, update, remove, onValue, BUILD, app, esc,
    CHIF_AVATARS, admGetVisibleSectionItems, admRenderHubButtonsHtml, admRenderModal,
    bgClearAnim, bgEsc, bgRecordWin, bgStopAi, cahStopAll, catShowToast, cgStop,
    chifAcctAddCoins, chifAcctPersist, chifActivePlayersMap, chifApplyGameModeClasses,
    chifAvatarDataUrl, chifAwardMatchCoins, chifCoinSvg, chifFailoverRun, chifGetEcon,
    chifGetPackCost, chifGmFabHtml, chifGmRenderMenuModal, chifIsFamilySafe,
    chifIsPermErr, chifIsTvDevice, chifMergeLocalClaims, chifNormId, chifQrLobbyCardHtml,
    chifRewardFromScoreMap, chifRewardFromScores, chifSaveLocalAcct, chifSaveLocalClaims,
    chifSetGameOrient, chifShowFamilyBlockedToast, chifSmartDirectJoin, chifStatsTrackRoom,
    chifUidJitterMs, clearSession, doStopAll, ekShuf, ekStopAll, ekUid, fsButtonsHtml,
    fsExit, getProfile, indStopAll, jhStopAll, profileFieldHtml, queueDraw, renderToApp,
    rkAutoRecordNamedWinner, rkOpenModal, rkRowsFor, saveSession, stopPresence, trackPresence,
    tvGroupSeats, tvLiveToggleBtnHtml, tvLobbyControlsHtml, tvPartyApplyClasses,
    tvPartyClearClasses, tvPartyCtrlBarHtml, tvPartyLobbyCardHtml, tvPartyLobbyRowHtml,
    tvPartySlotCardHtml, tvPartyTopbarHtml, tvResolveSides
  } = H;

// ============================================================================
// POKÉMON TCG POCKET — REAL SCANS · 3D HOLO FOILS · PACKS · BINDER · BATTLES
// ============================================================================
var PK_SETS=[
  {id:"B4a",apiId:"B4a",apiFallbacks:["B4a","sv10","A1"],serie:"pocket-b",badge:"B4a",isNew:true,dex:146,enType:"Fire",name:"Team Rocket's Ambition",sub:"Giovanni, Legendary Birds & Mega Charizard",ico:"🚀",c1:"#dc2626",c2:"#18080e",logo:"https://assets.tcgdex.net/en/sv/sv10/logo.webp",mascot:"https://assets.tcgdex.net/en/tcgp/A1/284/high.webp",customPack:"pk-pack-B4a.png"},
  {id:"C2",apiId:"C2",apiFallbacks:["C2","A4","swsh12"],serie:"pocket-c",badge:"C2",isNew:true,dex:249,enType:"Water",name:"Legend of the Silver Ocean",sub:"Lugia ex, Mega Delphox & Piplup ex",ico:"🌊",c1:"#0284c7",c2:"#0b2545",logo:"https://assets.tcgdex.net/en/tcgp/A4/logo.webp",mascot:"https://assets.tcgdex.net/en/swsh/swsh12/186/high.webp",customPack:"pk-pack-C2.png"},
  {id:"C1",apiId:"C1",apiFallbacks:["C1","me01","A1"],serie:"pocket-c",badge:"C1",isNew:true,dex:487,enType:"Psychic",name:"Dual Fusion: Mega Mewtwo X",sub:"Mega Mewtwo X ex, Giratina & Umbreon",ico:"🔮",c1:"#9333ea",c2:"#1d1042",logo:"https://assets.tcgdex.net/en/tcgp/A1/logo.webp",mascot:"https://assets.tcgdex.net/en/tcgp/A1/286/high.webp",customPack:"pk-pack-C1.png"},
  {id:"B4",apiId:"B4",apiFallbacks:["B4","swsh7","A3"],serie:"pocket-b",badge:"B4",isNew:true,dex:384,enType:"Grass",name:"Ruler of the Skies",sub:"Mega Rayquaza ex & Hoopa ex",ico:"🐲",c1:"#15803d",c2:"#0a291c",logo:"https://assets.tcgdex.net/en/swsh/swsh7/logo.webp",mascot:"https://assets.tcgdex.net/en/swsh/swsh7/218/high.webp",customPack:"pk-pack-B4.png"},
  {id:"B2a",apiId:"B2a",apiFallbacks:["B2a","sv01","sv04.5"],serie:"pocket-b",badge:"B2a",isNew:true,dex:908,enType:"Grass",name:"Paldean Wonders",sub:"Meowscarada ex, Koraidon & Miraidon",ico:"🌸",c1:"#db2777",c2:"#3b0d38",logo:"https://assets.tcgdex.net/en/sv/sv01/logo.webp",mascot:"https://assets.tcgdex.net/en/sv/sv01/198/high.webp",customPack:"pk-pack-B2a.png"},
  {id:"B2",apiId:"B2",apiFallbacks:["B2","sv08.5","A2b"],serie:"pocket-b",badge:"B2",isNew:true,dex:700,enType:"Psychic",name:"Fantastical Parade",sub:"Sylveon ex, Mimikyu & Fairy Parade",ico:"🎪",c1:"#c026d3",c2:"#2e1065",logo:"https://assets.tcgdex.net/en/sv/sv08.5/logo.webp",mascot:"https://assets.tcgdex.net/en/sv/sv04.5/054/high.webp",customPack:"pk-pack-B2.png"},
  {id:"B1a",apiId:"B1a",apiFallbacks:["B1a","sv03","A1"],serie:"pocket-b",badge:"B1a",dex:257,enType:"Fire",name:"Crimson Blaze",sub:"Blaziken ex, Entei & Fire Storms",ico:"🔥",c1:"#ea580c",c2:"#431407",logo:"https://assets.tcgdex.net/en/sv/sv03/logo.webp",mascot:"https://assets.tcgdex.net/en/sv/sv03/125/high.webp",customPack:"pk-pack-B1a.png"},
  {id:"B1",apiId:"B1",apiFallbacks:["B1","me01","A1"],serie:"pocket-b",badge:"B1",dex:130,enType:"Water",name:"Mega Rising",sub:"Mega Gyarados, Mega Blaziken & Altaria",ico:"⚡",c1:"#2563eb",c2:"#172554",logo:"https://assets.tcgdex.net/en/tcgp/B1/logo.webp",mascot:"https://assets.tcgdex.net/en/tcgp/A1/078/high.webp",customPack:"pk-pack-B1.png"},
  {id:"A4",apiId:"A4",apiFallbacks:["A4","swsh12","A1"],serie:"pocket-a",badge:"A4",dex:250,enType:"Fire",name:"Wisdom of Sea and Sky",sub:"Ho-Oh ex, Lugia ex & Johto Legends",ico:"🌈",c1:"#0ea5e9",c2:"#1e1b4b",logo:"https://assets.tcgdex.net/en/tcgp/A4/logo.webp",mascot:"https://assets.tcgdex.net/en/tcgp/A4/001/high.webp",customPack:"pk-pack-A4.png"},
  {id:"A3",apiId:"A3",apiFallbacks:["A3","sm1","A1"],serie:"pocket-a",badge:"A3",dex:791,enType:"Lightning",name:"Celestial Guardians",sub:"Solgaleo ex, Lunala ex & Alola",ico:"☀️",c1:"#f59e0b",c2:"#31104a",logo:"https://assets.tcgdex.net/en/tcgp/A3/logo.webp",mascot:"https://assets.tcgdex.net/en/tcgp/A3/001/high.webp",customPack:"pk-pack-A3.png"},
  {id:"A2b",apiId:"A2b",apiFallbacks:["A2b","sv04.5","A2"],serie:"pocket-a",badge:"A2b",dex:448,enType:"Fighting",name:"Shining Revelry",sub:"Shiny Charizard ex & Shiny Lucario",ico:"✨",c1:"#7c3aed",c2:"#0f172a",logo:"https://assets.tcgdex.net/en/tcgp/A2b/logo.webp",mascot:"https://assets.tcgdex.net/en/sv/sv04.5/054/high.webp",customPack:"pk-pack-A2b.png"},
  {id:"A2a",apiId:"A2a",apiFallbacks:["A2a","swsh9","A2"],serie:"pocket-a",badge:"A2a",dex:493,enType:"Colorless",name:"Triumphant Light",sub:"Arceus ex & Mythic Link Abilities",ico:"🌟",c1:"#eab308",c2:"#3f2b06",logo:"https://assets.tcgdex.net/en/tcgp/A2a/logo.webp",mascot:"https://assets.tcgdex.net/en/swsh/swsh9/123/high.webp",customPack:"pk-pack-A2a.png"},
  {id:"A2",apiId:"A2",apiFallbacks:["A2","swsh10","A1"],serie:"pocket-a",badge:"A2",dex:483,enType:"Water",name:"Space-Time Smackdown",sub:"Dialga ex, Palkia ex & Darkrai ex",ico:"⏳",c1:"#3b82f6",c2:"#3b0764",logo:"https://assets.tcgdex.net/en/tcgp/A2/logo.webp",mascot:"https://assets.tcgdex.net/en/tcgp/A2/119/high.webp",customPack:"pk-pack-A2.png"},
  {id:"A1a",apiId:"A1a",apiFallbacks:["A1a","sv03.5","A1"],serie:"pocket-a",badge:"A1a",dex:251,enType:"Grass",name:"Mythical Island",sub:"Mew ex, Celebi ex & Gyarados ex",ico:"🏝️",c1:"#10b981",c2:"#064e3b",logo:"https://assets.tcgdex.net/en/tcgp/A1a/logo.webp",mascot:"https://assets.tcgdex.net/en/tcgp/A1a/032/high.webp",customPack:"pk-pack-A1a.png"},
  {id:"A1",apiId:"A1",apiFallbacks:["A1"],serie:"pocket-a",badge:"A1",dex:150,enType:"Psychic",name:"Genetic Apex",sub:"Pikachu, Charizard & Mewtwo ex",ico:"⚡",c1:"#2563eb",c2:"#0c1330",logo:"https://assets.tcgdex.net/en/tcgp/A1/logo.webp",mascot:"https://assets.tcgdex.net/en/tcgp/A1/284/high.webp",customPack:"pk-pack-A1.png"},
  {id:"me01",apiId:"me01",apiFallbacks:["me01","sv10","sv08"],serie:"tcg",badge:"ME1",isNew:true,dex:282,enType:"Psychic",name:"Mega Evolution",sub:"Mega Lucario ex & Mega Gardevoir ex",ico:"🧬",c1:"#4f46e5",c2:"#1e1b4b",logo:"https://assets.tcgdex.net/en/me/me01/logo.webp",mascot:"https://assets.tcgdex.net/en/sv/sv08/057/high.webp",customPack:"pk-pack-me01.png"},
  {id:"sv10",apiId:"sv10",apiFallbacks:["sv10","sv09","sv08"],serie:"tcg",badge:"SV10",isNew:true,dex:445,enType:"Fighting",name:"Destined Rivals",sub:"Team Rocket's Mewtwo ex & Cynthia",ico:"🕶️",c1:"#b91c1c",c2:"#1c1917",logo:"https://assets.tcgdex.net/en/sv/sv10/logo.webp",mascot:"https://assets.tcgdex.net/en/sv/sv10/001/high.webp",customPack:"pk-pack-sv10.png"},
  {id:"sv09",apiId:"sv09",apiFallbacks:["sv09","sv08"],serie:"tcg",badge:"SV9",dex:571,enType:"Darkness",name:"Journey Together",sub:"Trainer's Pokémon · N's Zoroark ex",ico:"🤝",c1:"#0d9488",c2:"#134e4a",logo:"https://assets.tcgdex.net/en/sv/sv09/logo.webp",mascot:"https://assets.tcgdex.net/en/sv/sv09/001/high.webp",customPack:"pk-pack-sv09.png"},
  {id:"sv08.5",apiId:"sv08.5",apiFallbacks:["sv08.5","sv08"],serie:"tcg",badge:"PRE",dex:197,enType:"Darkness",name:"Prismatic Evolutions",sub:"Eevee & Umbreon ex Tera Crown",ico:"💎",c1:"#6366f1",c2:"#4c1d95",logo:"https://assets.tcgdex.net/en/sv/sv08.5/logo.webp",mascot:"https://assets.tcgdex.net/en/sv/sv08.5/060/high.webp",customPack:"pk-pack-pre.png"},
  {id:"sv08",apiId:"sv08",apiFallbacks:["sv08"],serie:"tcg",badge:"SSP",dex:25,enType:"Lightning",name:"Surging Sparks",sub:"Tera Pikachu ex & Gold Rares",ico:"🌩️",c1:"#ca8a04",c2:"#2d0854",logo:"https://assets.tcgdex.net/en/sv/sv08/logo.webp",mascot:"https://assets.tcgdex.net/en/sv/sv08/057/high.webp",customPack:"pk-pack-ssp.png"},
  {id:"sv04.5",apiId:"sv04.5",apiFallbacks:["sv04.5"],serie:"tcg",badge:"PAF",dex:6,shinyArt:true,enType:"Darkness",name:"Paldean Fates",sub:"Shiny Vault · Shiny Charizard ex",ico:"✨",c1:"#7c3aed",c2:"#1c103c",logo:"https://assets.tcgdex.net/en/sv/sv04.5/logo.webp",mascot:"https://assets.tcgdex.net/en/sv/sv04.5/054/high.webp",customPack:"pk-pack-paf.png"},
  {id:"sv03.5",apiId:"sv03.5",apiFallbacks:["sv03.5"],serie:"tcg",badge:"151",dex:151,enType:"Psychic",name:"Scarlet & Violet 151",sub:"Original 151 · Full Art & Mew ex",ico:"🔥",c1:"#dc2626",c2:"#1b1038",logo:"https://assets.tcgdex.net/en/sv/sv03.5/logo.webp",mascot:"https://assets.tcgdex.net/en/sv/sv03.5/006/high.webp",customPack:"pk-pack-151.png"},
  {id:"base1",apiId:"base1",apiFallbacks:["base1"],serie:"tcg",badge:"1999",dex:6,enType:"Fire",name:"Base Set (1999)",sub:"Vintage Holo Charizard & Trio",ico:"🐉",c1:"#d97706",c2:"#3d1604",logo:"https://assets.tcgdex.net/en/base/base1/logo.webp",mascot:"https://assets.tcgdex.net/en/base/base1/4/high.webp",customPack:"pk-pack-base1.png"}
];

// Optional real MP3 audio override loader (drop pk-rip.mp3 / pk-swipe.mp3 / pk-holo.mp3 / pk-gold.mp3 next to index.html)
const PK_CUSTOM_AUDIO_MAP={pkRip:"pk-rip.mp3",pkSwipe:"pk-swipe.mp3",pkHolo:"pk-holo.mp3",pkGold:"pk-gold.mp3"};
const pkCustomAudioCache={};
function pkPlaySfx(name){
  const file=PK_CUSTOM_AUDIO_MAP[name];
  if(file&&pkCustomAudioCache[name]!==false){
    try{
      let a=pkCustomAudioCache[name];
      if(!a){
        a=new Audio(file);
        a.preload="auto";
        a.addEventListener("error",()=>{pkCustomAudioCache[name]=false},{once:true});
        pkCustomAudioCache[name]=a;
      }
      if(a.readyState>=2){a.currentTime=0;a.play().catch(()=>window.CHIF_SFX?.play(name));return}
      const p=a.play();
      if(p&&p.catch)p.catch(()=>{pkCustomAudioCache[name]=false;window.CHIF_SFX?.play(name)});
      return;
    }catch(_){pkCustomAudioCache[name]=false}
  }
  window.CHIF_SFX?.play(name);
}

const PK_TYPES={
  Fire:{ico:"🔥",c1:"#ef4444",c2:"#9a3412",weak:"Water"},
  Water:{ico:"💧",c1:"#0ea5e9",c2:"#1e3a8a",weak:"Lightning"},
  Lightning:{ico:"⚡",c1:"#facc15",c2:"#a16207",weak:"Fighting"},
  Grass:{ico:"🌿",c1:"#22c55e",c2:"#14532d",weak:"Fire"},
  Psychic:{ico:"🔮",c1:"#a855f7",c2:"#581c87",weak:"Darkness"},
  Fighting:{ico:"🥊",c1:"#d97706",c2:"#7c2d12",weak:"Psychic"},
  Darkness:{ico:"🌙",c1:"#334155",c2:"#0f172a",weak:"Grass"},
  Colorless:{ico:"⭐",c1:"#e2e8f0",c2:"#64748b",weak:"Fighting"},
  Trainer:{ico:"🎒",c1:"#38bdf8",c2:"#1d4ed8",weak:""}
};

function pkEnergySvg(type,size=16){
  const t=PK_TYPES[type]?type:"Colorless";
  const pal={
    Fire:["#ff7b47","#dc2626","#7f1d1d","#1a0808"],
    Water:["#67e8f9","#0284c7","#0c4a6e","#082f49"],
    Lightning:["#fef08a","#eab308","#854d0e","#1c1404"],
    Grass:["#86efac","#16a34a","#14532d","#052e16"],
    Psychic:["#e879f9","#9333ea","#4c1d95","#1e0b36"],
    Fighting:["#fdba74","#c2410c","#6c2708","#240e04"],
    Darkness:["#64748b","#1e293b","#020617","#f8fafc"],
    Colorless:["#ffffff","#cbd5e1","#475569","#1e293b"],
    Trainer:["#7dd3fc","#2563eb","#1e3a8a","#ffffff"]
  }[t];
  const sym={
    Fire:'<path d="M12.6 4.4c.5 2.5-1.1 3.7-1.6 5.2-.3.9.2 1.8 1 1.8.8 0 1.3-.9 1.6-1.9 1.8 1.5 2.7 3.7 2.2 6.1-.5 2.4-2.5 3.8-4.8 3.8-2.6 0-4.7-1.9-4.8-4.6-.1-2.5 1.4-4.6 3.2-6.6 1.2-1.3 2.5-2.3 3.2-3.8z" fill="'+pal[3]+'"/>',
    Water:'<path d="M12 4.3c2.5 3.6 5.1 6.7 5.1 9.7a5.1 5.1 0 1 1-10.2 0c0-3 2.6-6.1 5.1-9.7z" fill="'+pal[3]+'"/><path d="M9.6 13.7c.1 1.4 1.1 2.4 2.4 2.5" stroke="#fff" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".75"/>',
    Lightning:'<path d="M13.6 4.2L7.1 12.6h4.2l-1.1 7.2 6.8-8.7h-4.3l.9-6.9z" fill="'+pal[3]+'"/>',
    Grass:'<path d="M12 4.6c2.6 1.8 4.4 4.3 4.4 7.3 0 2.5-1.7 4.4-3.7 4.9V19h-1.4v-2.2c-2-.5-3.7-2.4-3.7-4.9 0-3 1.8-5.5 4.4-7.3z" fill="'+pal[3]+'"/><path d="M12 8.2v7.6M12 12.2l2.3-1.6M12 13.4l-2.3-1.6" stroke="'+pal[0]+'" stroke-width="1.2" stroke-linecap="round"/>',
    Psychic:'<path d="M4.6 12c1.8-3.2 4.5-4.8 7.4-4.8s5.6 1.6 7.4 4.8c-1.8 3.2-4.5 4.8-7.4 4.8S6.4 15.2 4.6 12z" fill="'+pal[3]+'"/><circle cx="12" cy="12" r="2.7" fill="'+pal[0]+'"/><circle cx="12" cy="12" r="1.2" fill="'+pal[3]+'"/>',
    Fighting:'<path d="M8 10.6V8.4a1.2 1.2 0 0 1 2.4 0v1.6h.8V7.6a1.2 1.2 0 0 1 2.4 0v2.4h.8V8.8a1.2 1.2 0 0 1 2.4 0v4.8c0 2.9-2 5-4.8 5s-4.8-2-4.8-4.7v-2.3a1.3 1.3 0 0 1 .8-1z" fill="'+pal[3]+'"/>',
    Darkness:'<path d="M14.8 6.4a5.9 5.9 0 1 0 3.3 9.7 4.9 4.9 0 1 1-3.3-9.7z" fill="'+pal[3]+'"/>',
    Colorless:'<path d="M12 4.5l1.9 4.7 5 .4-3.8 3.3 1.2 4.9-4.3-2.7-4.3 2.7 1.2-4.9-3.8-3.3 5-.4L12 4.5z" fill="'+pal[3]+'"/>',
    Trainer:'<circle cx="12" cy="12" r="6" fill="none" stroke="'+pal[3]+'" stroke-width="1.8"/><path d="M6 12h12" stroke="'+pal[3]+'" stroke-width="1.8"/><circle cx="12" cy="12" r="2.2" fill="'+pal[3]+'"/>'
  }[t];
  return '<span class="pk-en-svg" title="'+t+' Energy" style="width:'+size+'px;height:'+size+'px"><svg viewBox="0 0 24 24" width="'+size+'" height="'+size+'">'
    +'<circle cx="12" cy="12" r="11" fill="'+pal[1]+'" stroke="#fff" stroke-width="1.6"/>'
    +'<circle cx="12" cy="12" r="9.6" fill="none" stroke="'+pal[2]+'" stroke-width="1.4" opacity=".45"/>'
    +'<ellipse cx="9.2" cy="7.2" rx="4.2" ry="2.2" fill="#fff" opacity=".36" transform="rotate(-24 9.2 7.2)"/>'
    +sym
  +'</svg></span>';
}
function pkEnergyRowHtml(types,size=15){
  if(!Array.isArray(types)||!types.length)return "";
  return types.map(t=>pkEnergySvg(t,size)).join("");
}
function pkEnergyCostHtml(type,cost=1,size=14){
  const n=Math.max(1,Math.min(5,+cost||1));
  let out="";
  for(let i=0;i<n;i++)out+=pkEnergySvg(i===n-1&&n>=3?"Colorless":type,size);
  return '<span class="pk-en-inline">'+out+'</span>';
}

// Curated High-Craft Real Pokémon TCG Card Catalogue (with official TCGdex high.webp URLs + complete battle rules!)
const PK_CATALOG=[
  // --- FIRE LINE ---
  {id:"base1-46",name:"Charmander",setId:"base1",type:"Fire",stage:0,hp:60,retreat:1,rarity:"common",ico:"🦎",img:"https://assets.tcgdex.net/en/base/base1/46/high.webp",attacks:[{name:"Ember",cost:1,dmg:30}]},
  {id:"base1-24",name:"Charmeleon",setId:"base1",type:"Fire",stage:1,evolvesFrom:"Charmander",hp:90,retreat:2,rarity:"uncommon",ico:"🔥",img:"https://assets.tcgdex.net/en/base/base1/24/high.webp",attacks:[{name:"Fire Claws",cost:2,dmg:60}]},
  {id:"base1-4",name:"Charizard",setId:"base1",type:"Fire",stage:2,evolvesFrom:"Charmeleon",hp:150,retreat:2,rarity:"holo",ico:"🐉",img:"https://assets.tcgdex.net/en/base/base1/4/high.webp",attacks:[{name:"Fire Spin",cost:3,dmg:120,burn:true}]},
  {id:"sv03.5-6",name:"Charizard ex",setId:"sv03.5",type:"Fire",stage:2,evolvesFrom:"Charmeleon",hp:190,retreat:2,rarity:"ex",ex:true,ico:"🔥",img:"https://assets.tcgdex.net/en/sv/sv03.5/006/high.webp",attacks:[{name:"Brave Wing",cost:2,dmg:80},{name:"Crimson Storm",cost:4,dmg:170,burn:true}]},
  {id:"A1-284",name:"Charizard ex (Crown Gold)",setId:"A1",type:"Fire",stage:2,evolvesFrom:"Charmeleon",hp:190,retreat:2,rarity:"gold",ex:true,ico:"👑",img:"https://assets.tcgdex.net/en/tcgp/A1/284/high.webp",attacks:[{name:"Slash",cost:2,dmg:70},{name:"Crimson Storm",cost:4,dmg:180,burn:true}]},
  {id:"sv03.5-37",name:"Vulpix",setId:"sv03.5",type:"Fire",stage:0,hp:60,retreat:1,rarity:"common",ico:"🦊",img:"https://assets.tcgdex.net/en/sv/sv03.5/037/high.webp",attacks:[{name:"Singed Tail",cost:1,dmg:20,burn:true}]},
  {id:"sv03.5-38",name:"Ninetales ex",setId:"sv03.5",type:"Fire",stage:1,evolvesFrom:"Vulpix",hp:140,retreat:1,rarity:"ex",ex:true,ico:"🦊",img:"https://assets.tcgdex.net/en/sv/sv03.5/038/high.webp",attacks:[{name:"Heat Wave",cost:2,dmg:80,burn:true}]},
  {id:"A1-47",name:"Moltres ex",setId:"A1",type:"Fire",stage:0,hp:140,retreat:1,rarity:"ex",ex:true,ico:"🦅",img:"https://assets.tcgdex.net/en/tcgp/A1/047/high.webp",attacks:[{name:"Inferno Dance",cost:1,dmg:30,addEnergy:true},{name:"Heat Blast",cost:3,dmg:90}]},
  {id:"sv03.5-58",name:"Growlithe",setId:"sv03.5",type:"Fire",stage:0,hp:70,retreat:1,rarity:"common",ico:"🐕",img:"https://assets.tcgdex.net/en/sv/sv03.5/058/high.webp",attacks:[{name:"Bite",cost:1,dmg:30}]},
  {id:"A1-41",name:"Arcanine ex",setId:"A1",type:"Fire",stage:1,evolvesFrom:"Growlithe",hp:150,retreat:2,rarity:"ex",ex:true,ico:"🦁",img:"https://assets.tcgdex.net/en/tcgp/A1/041/high.webp",attacks:[{name:"Inferno Onrush",cost:3,dmg:120}]},

  // --- WATER LINE ---
  {id:"base1-63",name:"Squirtle",setId:"base1",type:"Water",stage:0,hp:60,retreat:1,rarity:"common",ico:"🐢",img:"https://assets.tcgdex.net/en/base/base1/63/high.webp",attacks:[{name:"Water Gun",cost:1,dmg:30}]},
  {id:"base1-42",name:"Wartortle",setId:"base1",type:"Water",stage:1,evolvesFrom:"Squirtle",hp:90,retreat:1,rarity:"uncommon",ico:"🐢",img:"https://assets.tcgdex.net/en/base/base1/42/high.webp",attacks:[{name:"Surf",cost:2,dmg:50}]},
  {id:"base1-2",name:"Blastoise",setId:"base1",type:"Water",stage:2,evolvesFrom:"Wartortle",hp:150,retreat:3,rarity:"holo",ico:"🌊",img:"https://assets.tcgdex.net/en/base/base1/2/high.webp",attacks:[{name:"Hydro Pump",cost:3,dmg:110}]},
  {id:"sv03.5-9",name:"Blastoise ex",setId:"sv03.5",type:"Water",stage:2,evolvesFrom:"Wartortle",hp:190,retreat:3,rarity:"ex",ex:true,ico:"🌊",img:"https://assets.tcgdex.net/en/sv/sv03.5/009/high.webp",attacks:[{name:"Surf",cost:2,dmg:70},{name:"Hydro Bazooka",cost:4,dmg:160}]},
  {id:"sv03.5-120",name:"Staryu",setId:"sv03.5",type:"Water",stage:0,hp:60,retreat:1,rarity:"common",ico:"⭐",img:"https://assets.tcgdex.net/en/sv/sv03.5/120/high.webp",attacks:[{name:"Smack",cost:1,dmg:20}]},
  {id:"A1-76",name:"Starmie ex",setId:"A1",type:"Water",stage:1,evolvesFrom:"Staryu",hp:130,retreat:0,rarity:"ex",ex:true,ico:"🌟",img:"https://assets.tcgdex.net/en/tcgp/A1/076/high.webp",attacks:[{name:"Hydro Splash",cost:2,dmg:90}]},
  {id:"A1-84",name:"Articuno ex",setId:"A1",type:"Water",stage:0,hp:140,retreat:2,rarity:"ex",ex:true,ico:"❄️",img:"https://assets.tcgdex.net/en/tcgp/A1/084/high.webp",attacks:[{name:"Ice Wing",cost:2,dmg:50},{name:"Blizzard",cost:3,dmg:90,splash:20}]},
  {id:"sv03.5-129",name:"Magikarp",setId:"sv03.5",type:"Water",stage:0,hp:40,retreat:1,rarity:"common",ico:"🐟",img:"https://assets.tcgdex.net/en/sv/sv03.5/129/high.webp",attacks:[{name:"Splash",cost:1,dmg:10}]},
  {id:"base1-6",name:"Gyarados",setId:"base1",type:"Water",stage:1,evolvesFrom:"Magikarp",hp:140,retreat:3,rarity:"holo",ico:"🐲",img:"https://assets.tcgdex.net/en/base/base1/6/high.webp",attacks:[{name:"Hyper Beam",cost:3,dmg:110}]},
  {id:"sv03.5-131",name:"Lapras",setId:"sv03.5",type:"Water",stage:0,hp:110,retreat:2,rarity:"rare",ico:"🦕",img:"https://assets.tcgdex.net/en/sv/sv03.5/131/high.webp",attacks:[{name:"Hydro Pump",cost:2,dmg:60,heal:20}]},

  // --- LIGHTNING LINE ---
  {id:"base1-58",name:"Pikachu",setId:"base1",type:"Lightning",stage:0,hp:60,retreat:1,rarity:"common",ico:"⚡",img:"https://assets.tcgdex.net/en/base/base1/58/high.webp",attacks:[{name:"Gnaw",cost:1,dmg:30}]},
  {id:"base1-14",name:"Raichu",setId:"base1",type:"Lightning",stage:1,evolvesFrom:"Pikachu",hp:110,retreat:1,rarity:"holo",ico:"⚡",img:"https://assets.tcgdex.net/en/base/base1/14/high.webp",attacks:[{name:"Thunderbolt",cost:3,dmg:120}]},
  {id:"A1-96",name:"Pikachu ex",setId:"A1",type:"Lightning",stage:0,hp:120,retreat:1,rarity:"ex",ex:true,ico:"⚡",img:"https://assets.tcgdex.net/en/tcgp/A1/096/high.webp",attacks:[{name:"Circle Circuit",cost:2,dmg:90}]},
  {id:"A1-285",name:"Pikachu ex (Crown Gold)",setId:"A1",type:"Lightning",stage:0,hp:120,retreat:1,rarity:"gold",ex:true,ico:"👑",img:"https://assets.tcgdex.net/en/tcgp/A1/285/high.webp",attacks:[{name:"Circle Circuit",cost:2,dmg:100}]},
  {id:"sv08-57",name:"Tera Pikachu ex",setId:"sv08",type:"Lightning",stage:0,hp:140,retreat:1,rarity:"fullart",ex:true,ico:"💎",img:"https://assets.tcgdex.net/en/sv/sv08/057/high.webp",attacks:[{name:"Topaz Bolt",cost:3,dmg:130}]},
  {id:"A1-104",name:"Zapdos ex",setId:"A1",type:"Lightning",stage:0,hp:130,retreat:1,rarity:"ex",ex:true,ico:"🦅",img:"https://assets.tcgdex.net/en/tcgp/A1/104/high.webp",attacks:[{name:"Peck",cost:1,dmg:30},{name:"Thundering Hurricane",cost:3,dmg:110,paralyze:true}]},
  {id:"sv03.5-100",name:"Voltorb",setId:"sv03.5",type:"Lightning",stage:0,hp:60,retreat:1,rarity:"common",ico:"🔴",img:"https://assets.tcgdex.net/en/sv/sv03.5/100/high.webp",attacks:[{name:"Tackle",cost:1,dmg:20}]},
  {id:"sv03.5-101",name:"Electrode",setId:"sv03.5",type:"Lightning",stage:1,evolvesFrom:"Voltorb",hp:90,retreat:0,rarity:"uncommon",ico:"⚡",img:"https://assets.tcgdex.net/en/sv/sv03.5/101/high.webp",attacks:[{name:"Electro Ball",cost:2,dmg:70}]},

  // --- GRASS LINE ---
  {id:"base1-44",name:"Bulbasaur",setId:"base1",type:"Grass",stage:0,hp:70,retreat:1,rarity:"common",ico:"🌱",img:"https://assets.tcgdex.net/en/base/base1/44/high.webp",attacks:[{name:"Vine Whip",cost:1,dmg:30}]},
  {id:"base1-30",name:"Ivysaur",setId:"base1",type:"Grass",stage:1,evolvesFrom:"Bulbasaur",hp:90,retreat:2,rarity:"uncommon",ico:"🌿",img:"https://assets.tcgdex.net/en/base/base1/30/high.webp",attacks:[{name:"Razor Leaf",cost:2,dmg:60}]},
  {id:"base1-15",name:"Venusaur",setId:"base1",type:"Grass",stage:2,evolvesFrom:"Ivysaur",hp:160,retreat:3,rarity:"holo",ico:"🌺",img:"https://assets.tcgdex.net/en/base/base1/15/high.webp",attacks:[{name:"Solar Beam",cost:3,dmg:100,heal:30}]},
  {id:"A1-4",name:"Venusaur ex",setId:"A1",type:"Grass",stage:2,evolvesFrom:"Ivysaur",hp:190,retreat:3,rarity:"ex",ex:true,ico:"🌺",img:"https://assets.tcgdex.net/en/tcgp/A1/004/high.webp",attacks:[{name:"Razor Leaf",cost:2,dmg:60},{name:"Giant Bloom",cost:4,dmg:120,heal:40}]},
  {id:"sv03.5-123",name:"Scyther",setId:"sv03.5",type:"Grass",stage:0,hp:80,retreat:1,rarity:"rare",ico:"🦗",img:"https://assets.tcgdex.net/en/sv/sv03.5/123/high.webp",attacks:[{name:"Sharp Scythe",cost:1,dmg:30},{name:"Slash",cost:2,dmg:60}]},
  {id:"A1-23",name:"Exeggutor ex",setId:"A1",type:"Grass",stage:0,hp:150,retreat:3,rarity:"ex",ex:true,ico:"🌴",img:"https://assets.tcgdex.net/en/tcgp/A1/023/high.webp",attacks:[{name:"Tropical Swing",cost:1,dmg:60}]},

  // --- PSYCHIC LINE ---
  {id:"base1-50",name:"Gastly",setId:"base1",type:"Psychic",stage:0,hp:60,retreat:1,rarity:"common",ico:"👻",img:"https://assets.tcgdex.net/en/base/base1/50/high.webp",attacks:[{name:"Suffocating Gas",cost:1,dmg:20,sleep:true}]},
  {id:"base1-29",name:"Haunter",setId:"base1",type:"Psychic",stage:1,evolvesFrom:"Gastly",hp:80,retreat:1,rarity:"uncommon",ico:"👻",img:"https://assets.tcgdex.net/en/base/base1/29/high.webp",attacks:[{name:"Will-O-Wisp",cost:2,dmg:50}]},
  {id:"A1-123",name:"Gengar ex",setId:"A1",type:"Psychic",stage:2,evolvesFrom:"Haunter",hp:170,retreat:2,rarity:"ex",ex:true,ico:"😈",img:"https://assets.tcgdex.net/en/tcgp/A1/123/high.webp",attacks:[{name:"Spooky Shot",cost:3,dmg:110,sleep:true}]},
  {id:"A1-129",name:"Mewtwo ex",setId:"A1",type:"Psychic",stage:0,hp:150,retreat:2,rarity:"ex",ex:true,ico:"🧬",img:"https://assets.tcgdex.net/en/tcgp/A1/129/high.webp",attacks:[{name:"Psychic Sphere",cost:2,dmg:50},{name:"Psydrive",cost:4,dmg:150}]},
  {id:"A1-286",name:"Mewtwo ex (Crown Gold)",setId:"A1",type:"Psychic",stage:0,hp:150,retreat:2,rarity:"gold",ex:true,ico:"👑",img:"https://assets.tcgdex.net/en/tcgp/A1/286/high.webp",attacks:[{name:"Psychic Sphere",cost:2,dmg:60},{name:"Psydrive",cost:4,dmg:160}]},
  {id:"sv03.5-151",name:"Mew ex",setId:"sv03.5",type:"Psychic",stage:0,hp:130,retreat:1,rarity:"fullart",ex:true,ico:"🩷",img:"https://assets.tcgdex.net/en/sv/sv03.5/151/high.webp",attacks:[{name:"Genome Hacking",cost:3,dmg:110}]},
  {id:"sv04.5-29",name:"Gardevoir ex",setId:"sv04.5",type:"Psychic",stage:0,hp:150,retreat:2,rarity:"fullart",ex:true,ico:"🩰",img:"https://assets.tcgdex.net/en/sv/sv04.5/029/high.webp",attacks:[{name:"Miracle Force",cost:3,dmg:120,heal:20}]},

  // --- FIGHTING / DARKNESS / COLORLESS ---
  {id:"base1-52",name:"Machop",setId:"base1",type:"Fighting",stage:0,hp:70,retreat:2,rarity:"common",ico:"🥊",img:"https://assets.tcgdex.net/en/base/base1/52/high.webp",attacks:[{name:"Low Kick",cost:1,dmg:30}]},
  {id:"A1-146",name:"Machamp ex",setId:"A1",type:"Fighting",stage:1,evolvesFrom:"Machop",hp:180,retreat:3,rarity:"ex",ex:true,ico:"💪",img:"https://assets.tcgdex.net/en/tcgp/A1/146/high.webp",attacks:[{name:"Heavy Impact",cost:3,dmg:120}]},
  {id:"sv04.5-54",name:"Shiny Charizard ex",setId:"sv04.5",type:"Darkness",stage:0,hp:180,retreat:2,rarity:"gold",ex:true,ico:"🖤",img:"https://assets.tcgdex.net/en/sv/sv04.5/054/high.webp",attacks:[{name:"Burning Darkness",cost:3,dmg:140}]},
  {id:"sv03.5-109",name:"Koffing",setId:"sv03.5",type:"Darkness",stage:0,hp:70,retreat:1,rarity:"common",ico:"☠️",img:"https://assets.tcgdex.net/en/sv/sv03.5/109/high.webp",attacks:[{name:"Smog",cost:1,dmg:20,poison:true}]},
  {id:"sv03.5-110",name:"Weezing",setId:"sv03.5",type:"Darkness",stage:1,evolvesFrom:"Koffing",hp:110,retreat:2,rarity:"holo",ico:"☠️",img:"https://assets.tcgdex.net/en/sv/sv03.5/110/high.webp",attacks:[{name:"Gas Leak",cost:2,dmg:60,poison:true}]},
  {id:"sv03.5-133",name:"Eevee",setId:"sv03.5",type:"Colorless",stage:0,hp:60,retreat:1,rarity:"common",ico:"🦊",img:"https://assets.tcgdex.net/en/sv/sv03.5/133/high.webp",attacks:[{name:"Quick Attack",cost:1,dmg:30}]},
  {id:"sv03.5-143",name:"Snorlax",setId:"sv03.5",type:"Colorless",stage:0,hp:150,retreat:4,rarity:"holo",ico:"😴",img:"https://assets.tcgdex.net/en/sv/sv03.5/143/high.webp",attacks:[{name:"Rollout",cost:3,dmg:90,heal:20}]},
  {id:"A1-185",name:"Dragonite",setId:"A1",type:"Colorless",stage:0,hp:160,retreat:3,rarity:"fullart",ico:"🐲",img:"https://assets.tcgdex.net/en/tcgp/A1/185/high.webp",attacks:[{name:"Draco Meteor",cost:4,dmg:150,splash:30}]},
  {id:"sv08-133",name:"Latias ex",setId:"sv08",type:"Psychic",stage:0,hp:140,retreat:1,rarity:"fullart",ex:true,ico:"✈️",img:"https://assets.tcgdex.net/en/sv/sv08/133/high.webp",attacks:[{name:"Eon Blade",cost:3,dmg:120}]},

  // --- CLASSIC TRAINER CARDS ---
  {id:"tr-prof",name:"Professor’s Research",setId:"A1",type:"Trainer",stage:0,hp:0,retreat:0,rarity:"uncommon",ico:"🧪",trainer:"draw2",sub:"Draw 2 cards from your deck.",img:"https://assets.tcgdex.net/en/sv/sv01/189/high.webp"},
  {id:"tr-ball",name:"Poké Ball",setId:"A1",type:"Trainer",stage:0,hp:0,retreat:0,rarity:"common",ico:"🔴",trainer:"ball",sub:"Pull a random Basic Pokémon from your deck!",img:"https://assets.tcgdex.net/en/sv/sv01/185/high.webp"},
  {id:"tr-potion",name:"Potion",setId:"base1",type:"Trainer",stage:0,hp:0,retreat:0,rarity:"common",ico:"🧴",trainer:"heal30",sub:"Heal 30 damage from your Active Pokémon.",img:"https://assets.tcgdex.net/en/base/base1/94/high.webp"},
  {id:"tr-switch",name:"Switch",setId:"base1",type:"Trainer",stage:0,hp:0,retreat:0,rarity:"uncommon",ico:"🔄",trainer:"switch",sub:"Swap your Active Pokémon with a Benched one for free.",img:"https://assets.tcgdex.net/en/base/base1/95/high.webp"},
  {id:"tr-sabrina",name:"Sabrina",setId:"A1",type:"Trainer",stage:0,hp:0,retreat:0,rarity:"rare",ico:"👁️",trainer:"sabrina",sub:"Force your opponent to switch their Active Pokémon!",img:"https://assets.tcgdex.net/en/tcgp/A1/225/high.webp"},
  {id:"tr-giovanni",name:"Giovanni",setId:"A1",type:"Trainer",stage:0,hp:0,retreat:0,rarity:"rare",ico:"🕶️",trainer:"gio",sub:"+20 damage to your attacks this turn!",img:"https://assets.tcgdex.net/en/tcgp/A1/223/high.webp"},
  {id:"tr-misty",name:"Misty",setId:"A1",type:"Trainer",stage:0,hp:0,retreat:0,rarity:"rare",ico:"💧",trainer:"misty",sub:"Flip coins until tails: attach +1 Energy per heads!",img:"https://assets.tcgdex.net/en/tcgp/A1/220/high.webp"},
  {id:"tr-xspeed",name:"X Speed",setId:"A1",type:"Trainer",stage:0,hp:0,retreat:0,rarity:"common",ico:"💨",trainer:"xspeed",sub:"Attach +1 free bonus Energy to your Active Pokémon!",img:"https://assets.tcgdex.net/en/sv/sv01/190/high.webp"},
  {id:"B4a-rocket-zard",name:"Mega Charizard ex (Rocket)",setId:"B4a",type:"Fire",stage:2,evolvesFrom:"Charmeleon",hp:210,retreat:2,rarity:"gold",ex:true,ico:"🔥",img:"https://assets.tcgdex.net/en/tcgp/A1/284/high.webp",attacks:[{name:"Rocket Blaze",cost:2,dmg:90},{name:"Crimson Ambition",cost:4,dmg:190,burn:true}]},
  {id:"B4a-rocket-mewtwo",name:"Team Rocket's Mewtwo ex",setId:"B4a",type:"Psychic",stage:0,hp:170,retreat:2,rarity:"fullart",ex:true,ico:"🔮",img:"https://assets.tcgdex.net/en/tcgp/A1/286/high.webp",attacks:[{name:"Dark Psystrike",cost:2,dmg:70},{name:"Erasure Ball",cost:4,dmg:160}]},
  {id:"B4a-rocket-weezing",name:"Team Rocket's Weezing ex",setId:"B4a",type:"Darkness",stage:0,hp:150,retreat:2,rarity:"ex",ex:true,ico:"☠️",img:"https://assets.tcgdex.net/en/tcgp/A1/177/high.webp",attacks:[{name:"Rocket Smog",cost:1,dmg:40},{name:"Toxic Ambition",cost:3,dmg:110}]},
  {id:"B4a-rocket-birds",name:"Rocket's Legendary Birds",setId:"B4a",type:"Lightning",stage:0,hp:160,retreat:1,rarity:"fullart",ex:true,ico:"⚡",img:"https://assets.tcgdex.net/en/tcgp/A1/104/high.webp",attacks:[{name:"Tri-Storm",cost:3,dmg:130}]},
  {id:"B4a-mimikyu-ex",name:"Mimikyu ex",setId:"B4a",type:"Psychic",stage:0,hp:130,retreat:1,rarity:"ex",ex:true,ico:"👻",img:"https://assets.tcgdex.net/en/sv/sv04.5/037/high.webp",attacks:[{name:"Shadow Disguise",cost:2,dmg:80}]},
  {id:"B4a-mega-mawile",name:"Mega Mawile ex",setId:"B4a",type:"Darkness",stage:0,hp:160,retreat:2,rarity:"holo",ex:true,ico:"🖤",img:"https://assets.tcgdex.net/en/swsh/swsh12/71/high.webp",attacks:[{name:"Iron Crunch",cost:2,dmg:90}]},
  {id:"C2-lugia-gold",name:"Lugia ex (Silver Ocean Gold)",setId:"C2",type:"Colorless",stage:0,hp:180,retreat:2,rarity:"gold",ex:true,ico:"🌊",img:"https://assets.tcgdex.net/en/swsh/swsh12/186/high.webp",attacks:[{name:"Aeroblast",cost:3,dmg:130},{name:"Silver Tempest",cost:4,dmg:170}]},
  {id:"C2-lugia-ex",name:"Lugia ex",setId:"C2",type:"Water",stage:0,hp:170,retreat:2,rarity:"fullart",ex:true,ico:"🌊",img:"https://assets.tcgdex.net/en/swsh/swsh12/138/high.webp",attacks:[{name:"Ocean Surge",cost:2,dmg:80},{name:"Elemental Dive",cost:3,dmg:140}]},
  {id:"C2-mega-delphox",name:"Mega Delphox ex",setId:"C2",type:"Fire",stage:0,hp:170,retreat:1,rarity:"ex",ex:true,ico:"🦊",img:"https://assets.tcgdex.net/en/swsh/swsh11/27/high.webp",attacks:[{name:"Mystic Flame",cost:2,dmg:90,burn:true}]},
  {id:"C2-piplup-ex",name:"Piplup ex",setId:"C2",type:"Water",stage:0,hp:130,retreat:1,rarity:"ex",ex:true,ico:"🐧",img:"https://assets.tcgdex.net/en/sm/sm12/239/high.webp",attacks:[{name:"Bubble Jet",cost:1,dmg:50},{name:"Ocean Dash",cost:2,dmg:90}]},
  {id:"C2-mega-starmie",name:"Mega Starmie ex",setId:"C2",type:"Water",stage:1,evolvesFrom:"Staryu",hp:160,retreat:0,rarity:"fullart",ex:true,ico:"🌟",img:"https://assets.tcgdex.net/en/tcgp/A1/076/high.webp",attacks:[{name:"Starlight Hydro",cost:2,dmg:110}]},
  {id:"C2-mega-eelektross",name:"Mega Eelektross ex",setId:"C2",type:"Lightning",stage:0,hp:160,retreat:2,rarity:"holo",ex:true,ico:"⚡",img:"https://assets.tcgdex.net/en/swsh/swsh8/97/high.webp",attacks:[{name:"Abyssal Volt",cost:3,dmg:120}]},
  {id:"C1-mega-mewtwo-x",name:"Mega Mewtwo X ex (Dual Fusion)",setId:"C1",type:"Psychic",stage:0,hp:190,retreat:2,rarity:"gold",ex:true,ico:"🔮",img:"https://assets.tcgdex.net/en/tcgp/A1/286/high.webp",attacks:[{name:"Dual Strike",cost:2,dmg:90},{name:"Vanishing Strike",cost:4,dmg:180}]},
  {id:"C1-giratina-ex",name:"Giratina ex (Dual Fusion)",setId:"C1",type:"Psychic",stage:0,hp:170,retreat:2,rarity:"fullart",ex:true,ico:"👁️",img:"https://assets.tcgdex.net/en/swsh/swsh11/186/high.webp",attacks:[{name:"Abyss Seeking",cost:2,dmg:80},{name:"Lost Impact",cost:3,dmg:150}]},
  {id:"C1-umbreon-ex",name:"Umbreon ex (Fusion Art)",setId:"C1",type:"Darkness",stage:0,hp:150,retreat:1,rarity:"fullart",ex:true,ico:"🌙",img:"https://assets.tcgdex.net/en/swsh/swsh7/215/high.webp",attacks:[{name:"Moon Mirage",cost:2,dmg:90},{name:"Onyx Fang",cost:3,dmg:130}]},
  {id:"C1-fusion-pika",name:"Dual Fusion Pikachu ex",setId:"C1",type:"Lightning",stage:0,hp:140,retreat:1,rarity:"ex",ex:true,ico:"⚡",img:"https://assets.tcgdex.net/en/sv/sv08/057/high.webp",attacks:[{name:"Fusion Bolt",cost:2,dmg:100}]},
  {id:"B4-mega-ray",name:"Mega Rayquaza ex",setId:"B4",type:"Colorless",stage:0,hp:190,retreat:2,rarity:"gold",ex:true,ico:"🐲",img:"https://assets.tcgdex.net/en/swsh/swsh7/218/high.webp",attacks:[{name:"Dragon Ascent",cost:3,dmg:160}]},
  {id:"A1a-mew-ex",name:"Mew ex (Mythical Island)",setId:"A1a",type:"Psychic",stage:0,hp:130,retreat:1,rarity:"fullart",ex:true,ico:"✨",img:"https://assets.tcgdex.net/en/tcgp/A1a/032/high.webp",attacks:[{name:"Genome Hacking",cost:3,dmg:120}]},
  {id:"A2-dialga-ex",name:"Dialga ex",setId:"A2",type:"Colorless",stage:0,hp:150,retreat:2,rarity:"ex",ex:true,ico:"⏳",img:"https://assets.tcgdex.net/en/tcgp/A2/119/high.webp",attacks:[{name:"Metallic Turbo",cost:2,dmg:50,addEnergy:true},{name:"Heavy Impact",cost:4,dmg:120}]},
  {id:"A2a-arceus-ex",name:"Arceus ex (Crown Gold)",setId:"A2a",type:"Colorless",stage:0,hp:160,retreat:2,rarity:"gold",ex:true,ico:"🌟",img:"https://assets.tcgdex.net/en/swsh/swsh9/123/high.webp",attacks:[{name:"Ultimate Force",cost:3,dmg:140}]}
];

const PK_CATALOG_MAP=Object.fromEntries(PK_CATALOG.map(c=>[c.id,c]));

const PK_PACK_COST=3,PK_BOX_COST=12,PK_AI_DAILY_KEY="chif_pk_ai_coin_day_v1";
const PK_STARTER_DECK=[
  "base1-46","base1-46","base1-24","base1-4",
  "base1-58","base1-58","base1-14","A1-96",
  "base1-63","base1-63","base1-42","sv03.5-131",
  "sv03.5-133","sv03.5-133",
  "tr-prof","tr-prof","tr-ball","tr-ball","tr-potion","tr-giovanni"
];

var pkScreen="",pkTab="packs",pkErr="",pkRulesOpen=false;
let pkSetCache={}; // live TCGdex fetched card pools per setId
let pkRipState=null; // {set, packsLeft, curCards, stage:"crimp"|"reveal"|"summary", revealIdx, ripPct, isGodPack, summaryCards}
let pkInspectCard=null,pkInspectLocked=false,pkInspectBattle=null,pkGyroOn=false;
let pkTradeMyOffer=[],pkTradeSearch="",pkTradeLastBanner=null,pkWonderBusy=false,pkWonderResult=null;
const pkAppliedTradeIds=new Set();
let pkLastFxSeen=0,pkAiSteps=[],pkPreAtk=null,pkPreAtkTimer=null,pkLocalCastSide=-1;
let pkBinderSet="all",pkBinderRar="all",pkBinderSearch="";
let pkBattle=null,pkAiTimer=null,pkBattleSelHand=-1,pkEnergyPending=false,pkSwapMode=false;

// Online Pokémon TCG room state
var pkRoom="",pkHost=false,pkBusy=false,pkJoinCode="",pkSyncErr=false;
let pkMeta={},pkOnPlayers={},pkOnState={},pkUn=[],pkHostBusy=false,pkProcessedActs=new Set(),pkLastSeq=0;

function pkR(p){return ref(db,"rooms/"+pkRoom+"/"+p)}
function pkOnIds(){return Object.keys(pkOnPlayers||{}).sort()}
function pkOnName(id){return pkOnPlayers[id]?.name||"Trainer"}

function pkGetCardDef(id){
  if(PK_CATALOG_MAP[id])return PK_CATALOG_MAP[id];
  if(H.chifAcctData?.cardMeta?.[id])return H.chifAcctData.cardMeta[id];
  return PK_CATALOG[0];
}

function pkStopTimers(){
  if(pkAiTimer){clearTimeout(pkAiTimer);pkAiTimer=null}
  if(pkPreAtkTimer){clearTimeout(pkPreAtkTimer);pkPreAtkTimer=null}
  pkPreAtk=null;
  pkAiSteps.forEach(t=>clearTimeout(t));
  pkAiSteps=[];
}
function pkStopOnline(){pkUn.forEach(u=>{try{u()}catch(_){}});pkUn=[]}
var pkRewardsOpen=false,pkShowClaimedRew=false,pkClaimBusy=false;
var pkVaultFilter="all",pkDiscoveryBusy=false,pkDiscoveryMsg="";
var pkCarouselSet=null,pkCarouselIdx=0,pkCarouselFlip=false,pkCarouselPreview=[];

function pkStopAll(){
  pkStopTimers();pkStopOnline();
  document.body.classList.remove("uno-wide","pk-studio-on","pk-in-battle","pk-pocket-on","pk-battle-dark");
  if(H.fsActive)fsExit(true);
  pkScreen="";pkErr="";pkRulesOpen=false;pkRewardsOpen=false;pkShowClaimedRew=false;
  pkRipState=null;pkInspectCard=null;pkBattle=null;pkCarouselSet=null;
  pkBattleSelHand=-1;pkEnergyPending=false;pkSwapMode=false;
  pkRoom="";pkHost=false;pkBusy=false;pkSyncErr=false;pkMeta={};pkOnPlayers={};pkOnState={};
  pkHostBusy=false;pkProcessedActs.clear();pkLastSeq=0;
}
function pkOpenGame(){
  H.clearCgState();
  if(typeof cahStopAll==="function")cahStopAll();
  if(typeof indStopAll==="function")indStopAll();
  if(typeof ekStopAll==="function")ekStopAll();
  if(typeof jhStopAll==="function")jhStopAll();
  pkStopAll();
  pkScreen="hub";pkTab="packs";
  pkRender();
}

// --- DAILY FREE COINS (CONFIGURABLE IN ADMIN, DEFAULT 2 COINS/DAY, STRICTLY 1×/DAY!) ---
function pkTodayKey(){
  const d=new Date();
  return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
}
function pkTimeUntilMidnight(){
  const now=new Date();
  const nxt=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1,0,0,0,0);
  const mins=Math.max(1,Math.ceil((nxt.getTime()-now.getTime())/60000));
  const h=Math.floor(mins/60),m=mins%60;
  return h+"h "+String(m).padStart(2,"0")+"m";
}
function pkGetDailyFreeAmount(){
  return chifGetEcon().dailyFreeCoins;
}
function pkDailyCoinsReady(){
  const amt=pkGetDailyFreeAmount();
  if(amt<=0)return false;
  const today=pkTodayKey();
  const merged=chifMergeLocalClaims(H.chifAcctId,H.chifAcctData);
  return merged.dailyCoinDay!==today;
}
async function pkClaimDailyCoins(){
  if(pkClaimBusy||!pkDailyCoinsReady())return;
  const amt=pkGetDailyFreeAmount();
  if(amt<=0)return;
  pkClaimBusy=true;
  try{
    const today=pkTodayKey();
    H.chifAcctData.dailyCoinDay=today;
    chifSaveLocalClaims(H.chifAcctId,today,H.chifAcctData.claimedRewards||{});
    chifSaveLocalAcct();
    pkRender();
    await chifAcctPersist({dailyCoinDay:today});
    await chifAcctAddCoins(amt,"Daily Free Coins");
  }finally{
    pkClaimBusy=false;
    pkRender();
  }
}

// --- BALANCED CROSS-APP & TCG REWARDS (NO EASY GIVEAWAYS · CLAIMED REWARDS DISAPPEAR!) ---
function pkGetRewardsList(){
  const ownedMap=H.chifAcctData.cards||{};
  const uniq=Object.keys(ownedMap).filter(k=>(+ownedMap[k]||0)>0).length;
  const highHits=Object.keys(ownedMap).filter(k=>{
    if((+ownedMap[k]||0)<=0)return false;
    return pkRarRank(pkGetCardDef(k).rarity)>=5;
  }).length;
  const packs=+H.chifAcctData.packsOpened||0;
  const bw=+H.chifAcctData.battlesWon||0;
  const gw=+H.chifAcctData.gamesWon||0;
  const claimed=chifMergeLocalClaims(H.chifAcctId,H.chifAcctData).claimedRewards||{};
  const defs=[
    {id:"rw_gw3",ico:"🎮",cat:"CHIFCHAF",title:"CHIFCHAF Victor",sub:"Win 3 matches in any CHIFCHAF game",cur:gw,tgt:3,coins:1},
    {id:"rw_gw10",ico:"🏆",cat:"CHIFCHAF",title:"Party Champion",sub:"Win 10 matches across CHIFCHAF",cur:gw,tgt:10,coins:2},
    {id:"rw_gw25",ico:"👑",cat:"CHIFCHAF",title:"CHIFCHAF Legend",sub:"Win 25 matches across CHIFCHAF",cur:gw,tgt:25,coins:3},
    {id:"rw_p5",ico:"📦",cat:"PACKS",title:"Pack Hunter",sub:"Rip 5 Booster Packs",cur:packs,tgt:5,coins:1},
    {id:"rw_p20",ico:"✨",cat:"PACKS",title:"Booster Veteran",sub:"Rip 20 Booster Packs",cur:packs,tgt:20,coins:2},
    {id:"rw_u25",ico:"📖",cat:"BINDER",title:"Binder Builder",sub:"Collect 25 unique cards",cur:uniq,tgt:25,coins:1},
    {id:"rw_u60",ico:"🌟",cat:"BINDER",title:"Master Collector",sub:"Collect 60 unique cards",cur:uniq,tgt:60,coins:3},
    {id:"rw_hit5",ico:"💎",cat:"BINDER",title:"Rare Hit Collector",sub:"Own 5 EX, Full Art or Crown Gold cards",cur:highHits,tgt:5,coins:2},
    {id:"rw_bw3",ico:"⚔️",cat:"BATTLE",title:"Arena Contender",sub:"Win 3 Pokémon TCG 1v1 Battles",cur:bw,tgt:3,coins:2},
    {id:"rw_bw10",ico:"🔥",cat:"BATTLE",title:"Arena Champion",sub:"Win 10 Pokémon TCG 1v1 Battles",cur:bw,tgt:10,coins:3},
    {id:"rw_tr3",ico:"🤝",cat:"TRADE",title:"Card Trader",sub:"Complete 3 Pokémon TCG Trades",cur:(+H.chifAcctData.tradesCompleted||0),tgt:3,coins:2}
  ];
  return defs.map(r=>({...r,done:Boolean(claimed[r.id]),ready:!claimed[r.id]&&r.cur>=r.tgt}));
}
function pkClaimableCount(){
  return (pkDailyCoinsReady()?1:0)+pkGetRewardsList().filter(r=>r.ready).length;
}
async function pkClaimReward(rwId){
  if(pkClaimBusy)return;
  const r=pkGetRewardsList().find(x=>x.id===rwId);
  if(!r||!r.ready||r.done)return;
  pkClaimBusy=true;
  try{
    const nextClaimed={...(chifMergeLocalClaims(H.chifAcctId,H.chifAcctData).claimedRewards||{}),[rwId]:Date.now()};
    H.chifAcctData.claimedRewards=nextClaimed;
    chifSaveLocalClaims(H.chifAcctId,H.chifAcctData.dailyCoinDay||"",nextClaimed);
    chifSaveLocalAcct();
    pkRender();
    await chifAcctPersist({claimedRewards:nextClaimed});
    await chifAcctAddCoins(r.coins,"Reward: "+r.title);
  }finally{
    pkClaimBusy=false;
    pkRender();
  }
}

// --- LIVE TCGDEX NEW SET AUTO-DISCOVERY ---
async function pkDiscoverLiveSets(){
  if(pkDiscoveryBusy)return;
  pkDiscoveryBusy=true;pkDiscoveryMsg="Checking TCGdex for new 2026 expansions…";pkRender();
  try{
    const resp=await fetch("https://api.tcgdex.net/v2/en/series/tcgp");
    if(resp.ok){
      const data=await resp.json();
      const sets=Array.isArray(data.sets)?data.sets:[];
      let added=0;
      const palette=[["#0ea5e9","#0f172a"],["#ec4899","#3b0764"],["#f59e0b","#451a03"],["#10b981","#064e3b"],["#6366f1","#1e1b4b"]];
      sets.slice().reverse().forEach((s,i)=>{
        if(!s?.id||!s?.name)return;
        if(PK_SETS.some(x=>x.id.toLowerCase()===s.id.toLowerCase()||x.apiId.toLowerCase()===s.id.toLowerCase()))return;
        const [c1,c2]=palette[i%palette.length];
        PK_SETS.unshift({
          id:s.id,apiId:s.id,apiFallbacks:[s.id,"A1"],serie:"pocket-c",badge:s.id,isNew:true,
          name:s.name,sub:(s.cardCount?.total?s.cardCount.total+" Official Cards":"Live TCGdex Expansion"),
          ico:"✨",c1,c2,
          logo:s.logo?(s.logo+".webp"):"",
          mascot:"https://assets.tcgdex.net/en/tcgp/"+encodeURIComponent(s.id)+"/001/high.webp",
          mascotFb:"https://assets.tcgdex.net/en/tcgp/A1/284/high.webp"
        });
        added++;
      });
      pkDiscoveryMsg=added?("🎉 Added "+added+" new TCGdex set"+(added===1?"":"s")+"!"):("✅ All "+PK_SETS.length+" sets are up to date.");
      window.CHIF_SFX?.play(added?"coin":"click");
    }else{
      pkDiscoveryMsg="TCGdex unreachable — all "+PK_SETS.length+" built-in packs ready.";
    }
  }catch(_){
    pkDiscoveryMsg="Offline mode — all "+PK_SETS.length+" built-in packs ready.";
  }finally{
    pkDiscoveryBusy=false;pkRender();
  }
}

// --- 3D PACK CAROUSEL OPENER ---
async function pkOpenPackCarousel(setId){
  const s=PK_SETS.find(x=>x.id===setId)||PK_SETS[0];
  pkCarouselSet=s;pkCarouselIdx=0;pkCarouselFlip=false;
  pkCarouselPreview=PK_CATALOG.filter(c=>c.setId===s.id&&pkRarRank(c.rarity)>=4).slice(0,4);
  pkScreen="pack-pick";pkErr="";
  window.CHIF_SFX?.play("soft");
  pkRender();
  pkFetchSetPool(s.id).then(pool=>{
    if(pkScreen==="pack-pick"&&pkCarouselSet?.id===s.id){
      const chases=pool.filter(c=>pkRarRank(c.rarity)>=5).slice(0,4);
      if(chases.length){pkCarouselPreview=chases;pkRender()}
    }
  }).catch(()=>{});
}
function pkReturnCardsHub(){
  pkStopAll();CHIF.nav.goHome();
}

// ---------- LIVE TCGDEX API FETCH (OFFICIAL SCANS + CACHING) ----------
async function pkFetchSetPool(setId){
  if(pkSetCache[setId])return pkSetCache[setId];
  const setObj=PK_SETS.find(s=>s.id===setId)||PK_SETS[0];
  const curatedLocal=PK_CATALOG.filter(c=>c.setId===setId);
  const tryIds=(Array.isArray(setObj.apiFallbacks)&&setObj.apiFallbacks.length)?setObj.apiFallbacks:[setObj.apiId||setId];
  for(const aid of tryIds){
    try{
      const resp=await fetch("https://api.tcgdex.net/v2/en/sets/"+encodeURIComponent(aid));
      if(resp.ok){
        const json=await resp.json();
        const raw=Array.isArray(json.cards)?json.cards.filter(c=>c&&c.id&&c.name&&c.image):[];
        if(raw.length>=12){
          const total=raw.length;
          const typeKeys=["Fire","Water","Lightning","Grass","Psychic","Fighting","Darkness","Colorless"];
          const mapped=raw.map((c,idx)=>{
            if(PK_CATALOG_MAP[c.id])return PK_CATALOG_MAP[c.id];
            const nm=String(c.name||"Pokémon");
            const isEx=/\b(ex|gx|v|vmax|vstar|mega)\b/i.test(nm);
            const pct=idx/total;
            let rarity="common";
            if(pct>0.95)rarity="gold";
            else if(pct>0.86)rarity="fullart";
            else if(isEx||pct>0.76)rarity="ex";
            else if(pct>0.62)rarity="holo";
            else if(pct>0.46)rarity="rare";
            else if(pct>0.26)rarity="uncommon";
            const hash=[...c.id].reduce((a,ch)=>a*31+ch.charCodeAt(0),7)>>>0;
            const t=typeKeys[hash%typeKeys.length];
            const hp=rarity==="gold"?180:(rarity==="ex"||rarity==="fullart"?150:(rarity==="holo"?120:(rarity==="rare"?100:(rarity==="uncommon"?80:60))));
            const d1=hp>=150?70:(hp>=110?50:30);
            const d2=hp>=150?140:(hp>=110?90:60);
            return {
              id:c.id,name:nm,setId,type:t,stage:0,hp,retreat:hp>=140?2:1,
              rarity,ex:(rarity==="ex"||rarity==="gold"),ico:PK_TYPES[t]?.ico||"⭐",
              img:c.image+"/high.webp",
              attacks:hp>=120?[{name:"Power Strike",cost:2,dmg:d1},{name:"Hyper Burst",cost:3,dmg:d2}]:[{name:"Quick Hit",cost:1,dmg:d1}]
            };
          });
          const seen=new Set(curatedLocal.map(x=>x.id));
          const merged=[...curatedLocal,...mapped.filter(x=>!seen.has(x.id))];
          const liveChase=mapped.find(x=>x.img&&pkRarRank(x.rarity)>=4)||mapped.find(x=>x.img);
          if(liveChase&&setObj&&(!setObj._liveMascot||setObj.mascot?.endsWith("/001/high.webp"))){
            setObj._liveMascot=liveChase.img;
          }
          pkSetCache[setId]=merged;
          return merged;
        }
      }
    }catch(_){}
  }
  const pool=curatedLocal.length>=4?[...curatedLocal,...PK_CATALOG.filter(c=>!curatedLocal.some(x=>x.id===c.id))]:PK_CATALOG;
  pkSetCache[setId]=pool;
  return pool;
}

function pkRollPackCards(pool,forceHit=false){
  const byRar=r=>pool.filter(c=>c.rarity===r);
  const pick=arr=>arr.length?arr[Math.random()*arr.length|0]:pool[Math.random()*pool.length|0];
  const isGod=Math.random()<0.02; // 1-in-50 God Pack!
  const commons=[...byRar("common"),...byRar("uncommon")];
  const hits=[...byRar("holo"),...byRar("ex"),...byRar("fullart"),...byRar("gold")];
  const cards=[];
  if(isGod&&hits.length){
    for(let i=0;i<5;i++)cards.push(pick(hits));
    return {cards,isGod:true};
  }
  for(let i=0;i<3;i++)cards.push(pick(commons.length?commons:pool));
  // Slot 4: Uncommon / Rare / Holo chance
  const r4=Math.random();
  if(r4<0.15&&byRar("holo").length)cards.push(pick(byRar("holo")));
  else if(r4<0.55&&byRar("rare").length)cards.push(pick(byRar("rare")));
  else cards.push(pick(byRar("uncommon").length?byRar("uncommon"):pool));
  // Slot 5: Hit Slot! (Gold 5%, Full Art 12%, EX 23%, Holo 35%, Rare 25% — boosted if forceHit)
  const r5=Math.random();
  if(r5<(forceHit?0.12:0.05)&&byRar("gold").length)cards.push(pick(byRar("gold")));
  else if(r5<(forceHit?0.34:0.17)&&byRar("fullart").length)cards.push(pick(byRar("fullart")));
  else if(r5<(forceHit?0.78:0.42)&&byRar("ex").length)cards.push(pick(byRar("ex")));
  else if(r5<(forceHit?1.0:0.78)&&byRar("holo").length)cards.push(pick(byRar("holo")));
  else cards.push(pick(byRar("rare").length?byRar("rare"):hits.length?hits:pool));
  return {cards:cards.slice(0,5),isGod:false};
}

var pkWinCardPopup=null;
async function pkAwardWinnerCard(gameLabel){
  const pool=PK_CATALOG.filter(c=>c.type!=="Trainer");
  const r=Math.random();
  let rar="common";
  if(r<0.02)rar="gold";
  else if(r<0.06)rar="fullart";
  else if(r<0.14)rar="ex";
  else if(r<0.28)rar="holo";
  else if(r<0.48)rar="rare";
  else if(r<0.74)rar="uncommon";
  const sub=pool.filter(c=>c.rarity===rar);
  const picked=(sub.length?sub:pool)[Math.random()*(sub.length||pool.length)|0];
  if(!picked)return;

  const nextCards={...(H.chifAcctData.cards||{})};
  const isNew=!nextCards[picked.id];
  nextCards[picked.id]=(+nextCards[picked.id]||0)+1;

  // Register directly into the player's 20-card Battle Deck (respecting max 2 copies)
  let deck=[...pkGetActiveDeckIds()];
  const already=deck.filter(id=>id===picked.id).length;
  let addedToDeck=false;
  if(already<2){
    if(deck.length<20){
      deck.push(picked.id);addedToDeck=true;
    }else{
      // Replace the lowest-rarity non-Trainer card (preferring a starter common) so the won card enters the deck!
      let repIdx=-1,repScore=999;
      deck.forEach((id,i)=>{
        const d=pkGetCardDef(id);
        if(d.type==="Trainer"||id===picked.id)return;
        const sc=pkRarRank(d.rarity)*100+(d.hp||50);
        if(sc<repScore){repScore=sc;repIdx=i}
      });
      if(repIdx>=0){deck[repIdx]=picked.id;addedToDeck=true}
    }
  }
  await chifAcctPersist({cards:nextCards,deck});
  pkWinCardPopup={card:picked,isNew,addedToDeck,gameLabel:gameLabel||"Victory"};
  pkPlayRevealSfx(picked.rarity,false);
  pkRenderWinCardModal();
}

function pkRenderWinCardModal(){
  let root=document.getElementById("pk-win-card-root");
  if(!pkWinCardPopup){if(root)root.remove();return}
  if(!root){root=document.createElement("div");root.id="pk-win-card-root";document.body.appendChild(root)}
  const {card,isNew,addedToDeck,gameLabel}=pkWinCardPopup;
  root.innerHTML='<div class="pk-win-modal" data-pk-winclose="1"><div class="pk-win-box">'
    +'<div class="pk-hit-rays"></div>'
    +'<div style="position:relative;z-index:2;font-size:11px;font-weight:1000;letter-spacing:1.8px;color:#fde047;text-transform:uppercase">🏆 '+bgEsc(gameLabel)+' BONUS DROP!</div>'
    +'<div style="position:relative;z-index:2;display:flex;gap:6px;justify-content:center;flex-wrap:wrap">'
      +'<span class="pk-rar-badge '+(card.rarity||"common")+'">'+pkRarLabel(card.rarity)+'</span>'
      +(isNew?'<span class="pk-rar-badge" style="background:#22c55e;color:#052e16">✨ NEW CARD!</span>':'')
    +'</div>'
    +'<div style="position:relative;z-index:2;margin:4px auto">'+pkCard3dHtml(card,{width:"min(60vw,210px)"})+'</div>'
    +'<b style="position:relative;z-index:2;font-size:20px;color:#fff">'+bgEsc(card.name)+'</b>'
    +'<div style="position:relative;z-index:2;font-size:12.5px;color:#bae6fd;font-weight:800">'+(addedToDeck?'✅ Added to Binder &amp; registered in your Battle Deck!':'✅ Added to your Binder (already max ×2 in Deck)!')+'</div>'
    +'<button type="button" class="btn" style="position:relative;z-index:2;margin:4px 0 0" data-pk-winclose="btn">✨ Awesome!</button>'
    +'</div></div>';
}

CHIF.input.onClick(["data-pk-winclose"],e=>{
  const wc=e.target.closest("[data-pk-winclose]");
  if(!wc)return;
  if(wc.dataset.pkWinclose==="1"&&e.target!==wc)return;
  e.preventDefault();e.stopImmediatePropagation();
  pkWinCardPopup=null;pkRenderWinCardModal();
},true);

function pkRarRank(r){return {common:1,uncommon:2,rare:3,holo:4,ex:5,fullart:6,gold:7}[r]||1}
function pkRarLabel(r){return {common:"● Common",uncommon:"◆ Uncommon",rare:"★ Rare",holo:"★ Holo Rare",ex:"★★ EX Ultra",fullart:"★★ Full Art",gold:"👑 Crown Gold"}[r]||"★ Card"}

async function pkStartOpenPacks(setId,packCount,useFree=false){
  const qty=useFree?1:(packCount>=5?5:1);
  if(useFree){
    const fp=Math.max(0,Math.floor(+H.chifAcctData.freePacks||0));
    if(fp<1){pkErr="No Free Booster Packs left!";pkRender();return}
    await chifAcctPersist({freePacks:fp-1});
  }else{
    const costCoins=chifGetPackCost(setId,qty);
    const cur=typeof H.chifAcctData.coins==="number"?H.chifAcctData.coins:0;
    if(cur<costCoins){
      const needMore=costCoins-cur;
      pkErr="🔒 Need "+costCoins+" Chifchaf Coins to open "+(qty>=5?"a 5-Pack Box":"a Booster Pack")+" (you have "+cur+" — "+needMore+" more needed). Claim Daily Coins or win CHIFCHAF games!";
      window.CHIF_SFX?.play("error");
      pkRender();return;
    }
    const ok=await chifAcctAddCoins(-costCoins);
    if(!ok){pkErr="🔒 Not enough Chifchaf Coins!";pkRender();return}
  }
  const setObj=PK_SETS.find(s=>s.id===setId)||PK_SETS[0];
  pkRipState={set:setObj,loading:true,packsLeft:packCount,curCards:[],stage:"crimp",revealIdx:0,ripPct:0,isGodPack:false,summaryCards:[]};
  pkScreen="rip";pkRender();
  const pool=await pkFetchSetPool(setId);
  const first=pkRollPackCards(pool,packCount>=5);
  pkRipState={...pkRipState,loading:false,pool,curCards:first.cards,isGodPack:first.isGod,packsLeft:packCount-1,stage:"crimp",revealIdx:0,ripPct:0};
  // Save pulled cards straight into cloud account!
  await pkSavePulledCards(first.cards);
  try{first.cards.forEach(c=>{if(c.img){const im=new Image();im.src=c.img;if(im.decode)im.decode().catch(()=>{})}})}catch(_){}
  pkRender();
}

async function pkSavePulledCards(cards){
  const nextCards={...(H.chifAcctData.cards||{})};
  const nextMeta={...(H.chifAcctData.cardMeta||{})};
  cards.forEach(c=>{
    c._isNew=!nextCards[c.id];
    nextCards[c.id]=(+nextCards[c.id]||0)+1;
    if(!PK_CATALOG_MAP[c.id]){
      nextMeta[c.id]={id:c.id,name:c.name,setId:c.setId,type:c.type,stage:c.stage||0,hp:c.hp||80,retreat:c.retreat||1,rarity:c.rarity||"rare",ex:Boolean(c.ex),ico:c.ico||"⭐",img:c.img||"",attacks:c.attacks||[{name:"Tackle",cost:1,dmg:30}]};
    }
  });
  await chifAcctPersist({cards:nextCards,cardMeta:nextMeta,packsOpened:(+H.chifAcctData.packsOpened||0)+1});
}

// ---------- 3D CARD RENDERER & INTERACTIVE 60FPS TILT ENGINE ----------
const PK_FALLBACK_DEX=[25,6,150,151,249,250,384,483,493,130,257,448,700,197,908];
function pkSetDex(s){
  if(s?.dex)return s.dex;
  const h=[...(s?.id||"A1")].reduce((a,c)=>a*31+c.charCodeAt(0),7)>>>0;
  return PK_FALLBACK_DEX[h%PK_FALLBACK_DEX.length];
}
function pkPackArtSrc(s){
  const dex=pkSetDex(s);
  if(s?.shinyArt)return "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/"+dex+".png";
  return "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/"+dex+".png";
}
function pkPackArtFbStr(s){
  const dex=pkSetDex(s);
  const primary=pkPackArtSrc(s);
  const cand=[
    "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/"+dex+".png",
    "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/"+dex+".png",
    "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png"
  ];
  const seen=new Set([primary]);
  const out=[];
  cand.forEach(u=>{if(u&&!seen.has(u)){seen.add(u);out.push(u)}});
  return out.join("|");
}
window.pkHandleImgErr=function(img,hideOnly){
  if(!img)return;
  const cur=img.getAttribute("src")||"";
  const tried=new Set((img.dataset.pkTried||"").split("|").filter(Boolean));
  if(cur)tried.add(cur);
  // Step 1: auto-heal TCGdex card number padding (e.g. /54/ <-> /054/) and swsh0X -> swshX
  const m=cur.match(/^(https:\/\/assets\.tcgdex\.net\/en\/([^/]+)\/([^/]+)\/)(\d+)(\/high\.webp)$/);
  if(m){
    let alt=null;
    const [,pre,ser,sid,num,suf]=m;
    if(/^swsh0[1-9]$/.test(sid)){
      alt=pre.replace("/"+sid+"/","/swsh"+sid.slice(-1)+"/")+num+suf;
    }else if(num.length<3){
      alt=pre+num.padStart(3,"0")+suf;
    }else if(/^0+\d+$/.test(num)){
      alt=pre+String(parseInt(num,10))+suf;
    }
    if(alt&&!tried.has(alt)){
      tried.add(alt);
      img.dataset.pkTried=[...tried].join("|");
      img.src=alt;
      return;
    }
  }
  // Step 2: walk through explicit data-pk-fb fallback chain
  const fbs=(img.dataset.pkFb||"").split("|").filter(u=>u&&!tried.has(u));
  if(fbs.length){
    const nxt=fbs.shift();
    tried.add(nxt);
    img.dataset.pkTried=[...tried].join("|");
    img.dataset.pkFb=fbs.join("|");
    if(img.classList.contains("pkx-foil-art"))img.classList.toggle("is-logo",/\/logo\.webp$/i.test(nxt));
    img.src=nxt;
    return;
  }
  // Step 3: completely offline fallback
  if(hideOnly){img.style.display="none";return}
  const foil=img.closest(".pkx-foil");
  if(foil&&img.classList.contains("pkx-foil-art"))foil.classList.add("no-art");
  img.remove();
};

function pkCard3dHtml(card,opts={}){
  const c=card||PK_CATALOG[0];
  const tInfo=PK_TYPES[c.type]||PK_TYPES.Colorless;
  const w=opts.width||"100%";
  const locked=Boolean(opts.locked);
  const interactive=(!locked&&opts.tilt!==false);
  const mvHtml=c.trainer
    ?'<div class="pk-fb-mv"><span>'+bgEsc(c.sub||"Trainer")+'</span></div>'
    :(c.attacks||[]).slice(0,2).map(a=>'<div class="pk-fb-mv"><span>'+bgEsc(a.name)+'</span><b>'+a.dmg+'</b></div>').join("");
  return '<div class="pk-card-scene'+(locked?' is-locked':'')+'" style="width:'+w+'"'+(interactive?' data-pk-tilt="1"':'')+'>'
    +'<div class="pk-card3d r-'+(c.rarity||"common")+(locked?' is-locked':'')+'">'
      +'<div class="pk-card-fb" style="--tc1:'+tInfo.c1+';--tc2:'+tInfo.c2+'">'
        +'<div class="pk-fb-head"><span>'+bgEsc(c.name)+'</span><span class="pk-en-inline">'+(c.hp?('HP '+c.hp):'TR')+' '+pkEnergySvg(c.type,13)+'</span></div>'
        +'<div class="pk-fb-art">'+pkEnergySvg(c.type,40)+'</div>'
        +'<div class="pk-fb-moves">'+mvHtml+'</div>'
      +'</div>'
      +(c.img?'<img class="pk-card-img" src="'+bgEsc(c.img)+'" alt="'+bgEsc(c.name)+'"'+(opts.eager?' decoding="sync"':' loading="lazy"')+' onerror="window.pkHandleImgErr(this,true)">':'')
      +(locked
        ?('<div class="pk-lock-shade">'
            +'<div class="pk-lock-orb">🔒</div>'
            +'<span class="pk-lock-title">LOCKED</span>'
            +'<span class="pk-lock-sub">Pull in Packs or Trade to Unlock 3D Holo View</span>'
          +'</div>')
        :'<div class="pk-foil"></div><div class="pk-glare"></div><div class="pk-sparkle"></div>')
    +'</div></div>';
}

function pkApplyTilt(card3d,clientX,clientY){
  if(!card3d||card3d.classList.contains("is-locked"))return;
  const r=card3d.getBoundingClientRect();
  if(!r.width||!r.height)return;
  const px=Math.max(0,Math.min(1,(clientX-r.left)/r.width));
  const py=Math.max(0,Math.min(1,(clientY-r.top)/r.height));
  const ry=((px-0.5)*34).toFixed(1)+"deg";
  const rx=((0.5-py)*34).toFixed(1)+"deg";
  const hyp=Math.min(1,Math.hypot(px-0.5,py-0.5)*2).toFixed(2);
  card3d.classList.add("tilting");
  card3d.style.setProperty("--rx",rx);
  card3d.style.setProperty("--ry",ry);
  card3d.style.setProperty("--mx",(px*100).toFixed(1)+"%");
  card3d.style.setProperty("--my",(py*100).toFixed(1)+"%");
  card3d.style.setProperty("--hyp",hyp);
}
function pkResetTilt(card3d){
  if(!card3d)return;
  card3d.classList.remove("tilting");
  card3d.style.setProperty("--rx","0deg");
  card3d.style.setProperty("--ry","0deg");
  card3d.style.setProperty("--mx","50%");
  card3d.style.setProperty("--my","50%");
  card3d.style.setProperty("--hyp","0");
}
let pkActiveTiltEl=null;
document.addEventListener("pointermove",e=>{
  if(pkSwipeLock||pkSwipeDrag?.dragging)return;
  const sc=e.target.closest?.("[data-pk-tilt]");
  if(sc){
    const el=sc.querySelector(".pk-card3d");
    if(el){pkActiveTiltEl=el;pkApplyTilt(el,e.clientX,e.clientY)}
  }else if(pkActiveTiltEl){pkResetTilt(pkActiveTiltEl);pkActiveTiltEl=null}
},{passive:true});
document.addEventListener("pointerleave",()=>{if(pkActiveTiltEl){pkResetTilt(pkActiveTiltEl);pkActiveTiltEl=null}},true);
document.addEventListener("touchmove",e=>{
  if(pkSwipeLock||pkSwipeDrag?.dragging)return;
  const t=e.touches?.[0];if(!t)return;
  const el=document.elementFromPoint(t.clientX,t.clientY)?.closest?.("[data-pk-tilt]")?.querySelector(".pk-card3d");
  if(el){pkActiveTiltEl=el;pkApplyTilt(el,t.clientX,t.clientY)}
},{passive:true});
document.addEventListener("touchend",()=>{if(pkActiveTiltEl){pkResetTilt(pkActiveTiltEl);pkActiveTiltEl=null}},{passive:true});

// ---------- DECK BUILDER HELPERS ----------
function pkGetActiveDeckIds(){
  const d=Array.isArray(H.chifAcctData.deck)?H.chifAcctData.deck.filter(id=>pkGetCardDef(id)):[];
  return d.length>=12?d.slice(0,20):[...PK_STARTER_DECK];
}
function pkAutoBuildDeck(){
  const ownedIds=Object.keys(H.chifAcctData.cards||{}).filter(id=>(+H.chifAcctData.cards[id]||0)>0);
  const owned=ownedIds.map(id=>({def:pkGetCardDef(id),cnt:+H.chifAcctData.cards[id]||1}));
  const basics=owned.filter(x=>x.def.type!=="Trainer"&&(x.def.stage||0)===0).sort((a,b)=>(b.def.hp||0)-(a.def.hp||0));
  const evos=owned.filter(x=>x.def.type!=="Trainer"&&(x.def.stage||0)>0).sort((a,b)=>(b.def.hp||0)-(a.def.hp||0));
  const trainers=owned.filter(x=>x.def.type==="Trainer");
  const deck=[];
  const add=(id,max)=>{for(let i=0;i<max&&deck.length<20;i++)deck.push(id)};
  basics.slice(0,6).forEach(x=>add(x.def.id,Math.min(2,x.cnt)));
  evos.slice(0,4).forEach(x=>add(x.def.id,Math.min(2,x.cnt)));
  trainers.slice(0,4).forEach(x=>add(x.def.id,Math.min(2,x.cnt)));
  // Pad remaining slots with Starter staples so deck is always 20 cards & playable!
  for(const sid of PK_STARTER_DECK){if(deck.length>=20)break;if(deck.filter(x=>x===sid).length<2)deck.push(sid)}
  return deck.slice(0,20);
}

// ============================================================================
// TCG POCKET 1v1 BATTLE ENGINE (SHARED BY SOLO VS SMART AI & ONLINE HOST)
// ============================================================================
function pkMakeMonInstance(cardId){
  const d=pkGetCardDef(cardId);
  return {uid:ekUid(),id:d.id,name:d.name,type:d.type,hp:d.hp||70,maxHp:d.hp||70,energy:[],status:"",ex:Boolean(d.ex),retreat:d.retreat||1,img:d.img||"",ico:d.ico||"⭐",rarity:d.rarity||"common",stage:d.stage||0,attacks:d.attacks||[{name:"Tackle",cost:1,dmg:30}]};
}

function pkInitSide(playerId,name,deckCardIds,isAi=false){
  const deck=ekShuf(deckCardIds.map(id=>({uid:ekUid(),id})));
  // Guarantee at least 1 Basic Pokémon in opening 5-card hand!
  const basicIdx=deck.findIndex(c=>{const d=pkGetCardDef(c.id);return d.type!=="Trainer"&&(d.stage||0)===0});
  const hand=[];
  if(basicIdx>=0)hand.push(deck.splice(basicIdx,1)[0]);
  while(hand.length<5&&deck.length)hand.push(deck.pop());
  // Auto-place first Basic into Active slot so battle starts immediately!
  const actIdx=hand.findIndex(c=>{const d=pkGetCardDef(c.id);return d.type!=="Trainer"&&(d.stage||0)===0});
  let active=null;
  if(actIdx>=0){active=pkMakeMonInstance(hand.splice(actIdx,1)[0].id)}
  else{active=pkMakeMonInstance("base1-58")}
  const types=[...new Set(deckCardIds.map(id=>pkGetCardDef(id).type).filter(t=>t&&t!=="Trainer"&&t!=="Colorless"))];
  const eTypes=types.length?types:["Fire","Lightning"];
  return {id:playerId,name,ai:isAi,deck,hand,active,bench:[],prizes:0,energyTypes:eTypes,curEnergy:eTypes[0],nextEnergy:eTypes[eTypes.length>1?1:0],energyUsed:false,gioBonus:0};
}

function pkStartSoloBattle(){
  pkStopTimers();
  const myDeck=pkGetActiveDeckIds();
  const aiPool=ekShuf(PK_CATALOG.filter(c=>c.type!=="Trainer"&&(c.stage||0)===0)).slice(0,7).map(c=>c.id);
  const aiDeck=[...aiPool,...aiPool,"tr-prof","tr-prof","tr-potion","tr-potion","tr-giovanni","tr-ball"].slice(0,20);
  const p0=pkInitSide("p0",H.savedProfile?.name||"You",myDeck,false);
  const p1=pkInitSide("ai","Champion Red (AI)",aiDeck,true);
  pkBattle={
    mode:"ai",turn:0,turnNum:1,sides:[p0,p1],
    phase:"playing",winnerIdx:-1,needPromoteIdx:-1,
    log:"⚡ Battle Start! Attach Energy from your Energy Zone, play Trainers/Bench, then Attack!",
    evSeq:1
  };
  pkBattleSelHand=-1;pkEnergyPending=false;pkSwapMode=false;pkLastFxSeen=0;
  pkScreen="battle";
  window.CHIF_SFX?.play("pkFlip");
  pkRender();
}

function pkNextEnergyFor(side){
  const ts=side.energyTypes||["Fire"];
  return ts[Math.random()*ts.length|0]||"Fire";
}

function pkBattlePlayHandCard(B,sideIdx,handIdx,targetSlot){
  const me=B.sides[sideIdx],opp=B.sides[1-sideIdx];
  const item=me.hand[handIdx];if(!item)return false;
  const def=pkGetCardDef(item.id);
  if(def.type==="Trainer"){
    me.hand.splice(handIdx,1);
    if(def.trainer==="draw2"){
      for(let i=0;i<2&&me.deck.length;i++)me.hand.push(me.deck.pop());
      B.log="🧪 "+me.name+" played Professor’s Research (+2 cards)!";
    }else if(def.trainer==="ball"){
      const bi=me.deck.findIndex(c=>{const d=pkGetCardDef(c.id);return d.type!=="Trainer"&&(d.stage||0)===0});
      if(bi>=0)me.hand.push(me.deck.splice(bi,1)[0]);
      B.log="🔴 "+me.name+" used Poké Ball"+(bi>=0?" and found a Basic Pokémon!":" (no Basics left)");
    }else if(def.trainer==="heal30"){
      if(me.active)me.active.hp=Math.min(me.active.maxHp,me.active.hp+30);
      B.log="🧴 "+me.name+" used Potion (+30 HP)!";
      B.lastFx={seq:(B.evSeq||0)+1,kind:"heal",actorSide:sideIdx,targetSide:sideIdx,targetSlot:-1,heal:30,type:"Grass"};
      window.CHIF_SFX?.play("pkHeal");
    }else if(def.trainer==="switch"){
      if(me.bench.length){
        const bIdx=(targetSlot>=0&&targetSlot<me.bench.length)?targetSlot:0;
        const old=me.active;me.active=me.bench[bIdx];me.bench[bIdx]=old;
        B.log="🔄 "+me.name+" switched in "+me.active.name+"!";
      }
    }else if(def.trainer==="sabrina"){
      if(opp.bench.length){
        const old=opp.active;opp.active=opp.bench.shift();opp.bench.push(old);
        B.log="👁️ Sabrina forced "+opp.name+" to switch in "+opp.active.name+"!";
      }else B.log="👁️ Sabrina had no Bench Pokémon to switch!";
    }else if(def.trainer==="gio"){
      me.gioBonus=(me.gioBonus||0)+20;
      B.log="🕶️ "+me.name+" played Giovanni (+20 Attack DMG this turn)!";
    }else if(def.trainer==="misty"){
      let heads=0;while(Math.random()<0.5&&heads<3)heads++;
      for(let i=0;i<heads;i++)if(me.active)me.active.energy.push("Water");
      B.log="💧 Misty flipped "+heads+" heads"+(heads?(" (+"+heads+" Water Energy!)"):" (0 Energy!)");
    }else if(def.trainer==="xspeed"){
      if(me.active)me.active.energy.push(pkNextEnergyFor(me));
      B.log="💨 "+me.name+" played X Speed (+1 Bonus Energy)!";
    }
    B.evSeq++;return true;
  }
  // Basic Pokémon -> Bench
  if((def.stage||0)===0){
    if(me.bench.length>=3)return false;
    me.hand.splice(handIdx,1);
    me.bench.push(pkMakeMonInstance(def.id));
    B.log="⚡ "+me.name+" placed "+def.name+" onto the Bench!";
    B.lastFx={seq:(B.evSeq||0)+1,kind:"play",actorSide:sideIdx,targetSide:sideIdx,targetSlot:me.bench.length-1,type:def.type||"Colorless"};
    B.evSeq++;window.CHIF_SFX?.play("pkFlip");return true;
  }
  // Evolution -> Evolve matching Active or Bench Pokémon!
  const targets=[{slot:-1,mon:me.active},...me.bench.map((m,i)=>({slot:i,mon:m}))].filter(x=>x.mon&&x.mon.name===def.evolvesFrom);
  if(!targets.length)return false;
  const pick=targets.find(t=>t.slot===targetSlot)||targets[0];
  me.hand.splice(handIdx,1);
  const old=pick.mon;
  const dmgTaken=old.maxHp-old.hp;
  const evo=pkMakeMonInstance(def.id);
  evo.hp=Math.max(10,evo.maxHp-dmgTaken);
  evo.energy=[...old.energy];
  evo.status="";
  if(pick.slot===-1)me.active=evo;else me.bench[pick.slot]=evo;
  B.log="✨ "+me.name+" evolved "+old.name+" into "+evo.name+"!";
  B.lastFx={seq:(B.evSeq||0)+1,kind:"evolve",actorSide:sideIdx,targetSide:sideIdx,targetSlot:pick.slot,type:evo.type||"Colorless"};
  B.evSeq++;
  window.CHIF_SFX?.play("pkEvolve");
  return true;
}

function pkBattleAttachEnergy(B,sideIdx,slot){
  const me=B.sides[sideIdx];
  if(me.energyUsed)return false;
  const mon=(slot===-1)?me.active:me.bench[slot];
  if(!mon)return false;
  const en=me.curEnergy||pkNextEnergyFor(me);
  mon.energy.push(en);
  me.energyUsed=true;
  me.curEnergy=me.nextEnergy||pkNextEnergyFor(me);
  me.nextEnergy=pkNextEnergyFor(me);
  B.log=me.name+" attached "+en+" Energy to "+mon.name+"!";
  B.lastFx={seq:(B.evSeq||0)+1,kind:"energy",actorSide:sideIdx,targetSide:sideIdx,targetSlot:slot,type:en};
  B.evSeq++;
  window.CHIF_SFX?.play("pkFlip");
  return true;
}

function pkBattleRetreat(B,sideIdx,benchIdx){
  const me=B.sides[sideIdx];
  if(!me.active||!me.bench[benchIdx])return false;
  const cost=me.active.retreat||0;
  if(me.active.energy.length<cost)return false;
  me.active.energy.splice(0,cost);
  const old=me.active;me.active=me.bench[benchIdx];me.bench[benchIdx]=old;
  B.log="🔄 "+me.name+" retreated "+old.name+" → "+me.active.name+"!";
  B.lastFx={seq:(B.evSeq||0)+1,kind:"retreat",actorSide:sideIdx,targetSide:sideIdx,targetSlot:-1,type:me.active.type||"Colorless"};
  B.evSeq++;window.CHIF_SFX?.play("soft");return true;
}

function pkBattleEndTurn(B){
  const cur=B.sides[B.turn];
  // Between-turns status tick on current Active
  if(cur.active){
    if(cur.active.status==="Poison"){cur.active.hp=Math.max(0,cur.active.hp-10)}
    else if(cur.active.status==="Burn"){cur.active.hp=Math.max(0,cur.active.hp-20)}
    else if(cur.active.status==="Paralyzed"){cur.active.status=""}
    else if(cur.active.status==="Asleep"&&Math.random()<0.5){cur.active.status=""}
  }
  cur.gioBonus=0;
  B.turn=1-B.turn;
  B.turnNum++;
  const nxt=B.sides[B.turn];
  nxt.energyUsed=false;nxt.gioBonus=0;
  if(nxt.deck.length&&nxt.hand.length<9)nxt.hand.push(nxt.deck.pop());
  B.evSeq++;
}

function pkBattleAttack(B,sideIdx,atkIdx){
  const me=B.sides[sideIdx],opp=B.sides[1-sideIdx];
  if(!me.active||!opp.active)return false;
  if(me.active.status==="Paralyzed"){
    B.log="⚡ "+me.active.name+" is Paralyzed and can’t attack! Turn ends.";
    pkBattleEndTurn(B);return true;
  }
  if(me.active.status==="Asleep"){
    if(Math.random()<0.5){
      B.log="😴 "+me.active.name+" stayed fast asleep! Turn ends.";
      pkBattleEndTurn(B);return true;
    }
    me.active.status="";
  }
  const atk=me.active.attacks?.[atkIdx];if(!atk)return false;
  if(me.active.energy.length<(atk.cost||1))return false;
  let dmg=(atk.dmg||20)+(me.gioBonus||0);
  const oppWeak=PK_TYPES[opp.active.type]?.weak||"";
  const isWeak=(oppWeak&&oppWeak===me.active.type);
  if(isWeak)dmg+=20;
  opp.active.hp=Math.max(0,opp.active.hp-dmg);
  if(atk.heal)me.active.hp=Math.min(me.active.maxHp,me.active.hp+atk.heal);
  if(atk.addEnergy)me.active.energy.push(me.active.type||"Fire");
  if(atk.splash)opp.bench.forEach(m=>{m.hp=Math.max(10,m.hp-atk.splash)});
  if(atk.burn)opp.active.status="Burn";
  else if(atk.poison)opp.active.status="Poison";
  else if(atk.paralyze&&Math.random()<0.5)opp.active.status="Paralyzed";
  else if(atk.sleep)opp.active.status="Asleep";

  B.log="💥 "+me.active.name+" used "+atk.name+" for "+dmg+" DMG"+(isWeak?" (WEAKNESS +20!)":"")+"!";
  const isKo=(opp.active.hp<=0);
  B.lastFx={seq:(B.evSeq||0)+1,kind:"attack",actorSide:sideIdx,targetSide:1-sideIdx,targetSlot:-1,dmg,weak:isWeak,heal:atk.heal||0,type:me.active.type||"Colorless",ko:isKo,atkName:atk.name};
  if(isKo){
    const pts=opp.active.ex?2:1;
    me.prizes+=pts;
    const koName=opp.active.name;
    window.CHIF_SFX?.play("pkKo");
    if(me.prizes>=3||!opp.bench.length){
      B.phase="finished";B.winnerIdx=sideIdx;
      B.log="🏆 "+koName+" was Knocked Out! "+me.name+" wins the Battle ("+me.prizes+"/3 Prize Points)!";
      B.evSeq++;return true;
    }
    opp.active=opp.bench.shift();
    B.log="💥 "+koName+" Knocked Out! (+"+pts+" Prize Pt"+(pts>1?"s":"")+") · "+opp.name+" sent out "+opp.active.name+"!";
  }else{
    window.CHIF_SFX?.play("pkHit");
  }
  pkBattleEndTurn(B);
  return true;
}

function pkAwardDailyAiCoin(){
  try{
    const today=new Date().toISOString().slice(0,10);
    if(localStorage.getItem(PK_AI_DAILY_KEY)===today)return false;
    localStorage.setItem(PK_AI_DAILY_KEY,today);
  }catch(_){}
  const aiAmt=chifGetEcon().aiDailyCoin;if(aiAmt>0)chifAcctAddCoins(aiAmt,"Daily Pokémon AI Win");
  return true;
}
function pkRunSoloAiTurn(){
  const B=pkBattle;if(!B||B.phase!=="playing"||B.turn!==1)return;
  pkStopTimers();
  const findPlayable=ai=>ai.hand.findIndex(c=>{
    const d=pkGetCardDef(c.id);
    if(d.type==="Trainer")return true;
    if((d.stage||0)===0&&ai.bench.length<3)return true;
    if((d.stage||0)>0){
      return (ai.active?.name===d.evolvesFrom)||ai.bench.some(m=>m.name===d.evolvesFrom);
    }
    return false;
  });
  const ai=B.sides[1];
  if(!ai.energyUsed){
    const maxNeed=Math.max(1,...(ai.active?.attacks||[]).map(a=>a.cost||1));
    const slot=(ai.active&&ai.active.energy.length<maxNeed)?-1:(ai.bench.length?0:-1);
    pkBattleAttachEnergy(B,1,slot);
    pkRender();
  }
  const t1=setTimeout(()=>{
    if(!pkBattle||pkBattle.phase!=="playing"||pkBattle.turn!==1)return;
    const s1=pkBattle.sides[1];
    let played=false;
    for(let k=0;k<2;k++){
      const idx=findPlayable(s1);
      if(idx>=0){pkBattlePlayHandCard(pkBattle,1,idx,-1);played=true;break}
    }
    if(played)pkRender();
    const t2=setTimeout(()=>{
      if(!pkBattle||pkBattle.phase!=="playing"||pkBattle.turn!==1)return;
      const s2=pkBattle.sides[1];
      let bestAtk=-1,bestDmg=-1;
      (s2.active?.attacks||[]).forEach((a,i)=>{
        if((s2.active.energy.length||0)>=(a.cost||1)&&(a.dmg||0)>bestDmg){bestDmg=a.dmg||0;bestAtk=i}
      });
      if(bestAtk>=0){
        const chosenAtk=s2.active.attacks[bestAtk];
        pkPreAtk={actorSide:1,type:s2.active.type||"Colorless",atkName:chosenAtk.name,isUp:false};
        window.CHIF_SFX?.play("pkCharge",s2.active.type||"Colorless");
        pkRender();
        const t3=setTimeout(()=>{
          pkPreAtk=null;
          if(!pkBattle||pkBattle.phase!=="playing"||pkBattle.turn!==1)return;
          pkBattleAttack(pkBattle,1,bestAtk);
          if(pkBattle.phase==="finished"&&pkBattle.winnerIdx===0){
            chifAcctPersist({battlesWon:(+H.chifAcctData.battlesWon||0)+1});
            pkAwardDailyAiCoin();
          }
          pkRender();
        },520);
        pkAiSteps.push(t3);
        return;
      }
      pkBattle.log="🤖 "+s2.name+" charged up and ended their turn.";
      pkBattleEndTurn(pkBattle);
      pkRender();
    },played?660:420);
    pkAiSteps.push(t2);
  },580);
  pkAiSteps.push(t1);
}

// ============================================================================
// ONLINE POKÉMON TCG MULTIPLAYER (1v1 DECK DUEL + LIVE SEALED PACK BATTLE)
// ============================================================================
function pkGetDailyNpcDeals(){
  const day=pkTodayKey();
  const seed=[...day].reduce((a,ch)=>a*31+ch.charCodeAt(0),19)>>>0;
  const owned=H.chifAcctData.cards||{};
  const trainers=[
    {name:"Cynthia",ico:"👑",quote:"Looking for rare battle cards!"},
    {name:"Misty",ico:"💧",quote:"Swap a card for one of my prized picks!"},
    {name:"Professor Oak",ico:"🧪",quote:"Help complete your Pokédex binder!"},
    {name:"Lance",ico:"🐲",quote:"Only top-tier pulls on my desk!"},
    {name:"Red",ico:"🧢",quote:"…! (Offers a shiny chase card)"}
  ];
  const pool=PK_CATALOG.filter(c=>c.type!=="Trainer"&&pkRarRank(c.rarity)>=4);
  const unowned=pool.filter(c=>!(+owned[c.id]>0));
  const pickFrom=unowned.length>=3?unowned:pool;
  const deals=[];
  const used=new Set();
  for(let i=0;i<3&&pickFrom.length;i++){
    const idx=(seed+i*7)%pickFrom.length;
    let card=pickFrom[idx];
    if(used.has(card.id))card=pickFrom.find(c=>!used.has(c.id))||card;
    used.add(card.id);
    const tr=trainers[(seed+i)%trainers.length];
    const reqRank=Math.max(3,Math.min(5,pkRarRank(card.rarity)-1));
    const reqLabel=reqRank>=5?"any EX / Full Art / Gold":(reqRank===4?"any ★ Holo Rare+":"any ★ Rare+");
    deals.push({id:"npc_"+day+"_"+i,trainer:tr,wantRank:reqRank,wantLabel:reqLabel,giveCard:card});
  }
  return deals;
}

async function pkDoWonderTrade(cardId){
  if(pkWonderBusy)return;
  const owned=H.chifAcctData.cards||{};
  if((+owned[cardId]||0)<=0){pkErr="You don't own that card!";pkRender();return}
  const gave=pkGetCardDef(cardId);
  const gRank=pkRarRank(gave.rarity);
  const upgrade=(Math.random()<0.18&&gRank<7)?1:0;
  const targetRank=Math.min(7,gRank+upgrade);
  let pool=PK_CATALOG.filter(c=>c.id!==cardId&&pkRarRank(c.rarity)>=Math.max(1,targetRank-1)&&pkRarRank(c.rarity)<=targetRank);
  const unowned=pool.filter(c=>!(+owned[c.id]>0));
  if(unowned.length)pool=unowned;
  if(!pool.length)pool=PK_CATALOG.filter(c=>c.id!==cardId);
  const got=pool[Math.random()*pool.length|0]||PK_CATALOG[0];
  pkWonderBusy=true;pkWonderResult=null;pkRender();
  window.CHIF_SFX?.play("pkFlip");
  setTimeout(async()=>{
    try{
      const nextCards={...(H.chifAcctData.cards||{})};
      nextCards[cardId]=Math.max(0,(+nextCards[cardId]||1)-1);
      if(nextCards[cardId]===0)delete nextCards[cardId];
      const isNew=!(+nextCards[got.id]>0);
      nextCards[got.id]=(+nextCards[got.id]||0)+1;
      await chifAcctPersist({cards:nextCards,tradesCompleted:(+H.chifAcctData.tradesCompleted||0)+1});
      pkWonderResult={gave,got,isNew,upgraded:pkRarRank(got.rarity)>gRank};
      window.CHIF_SFX?.play(pkRarRank(got.rarity)>=5?"pkGold":"coin");
    }finally{
      pkWonderBusy=false;pkRender();
    }
  },780);
}

async function pkDoNpcTrade(dealId,myCardId){
  const deal=pkGetDailyNpcDeals().find(d=>d.id===dealId);
  if(!deal)return;
  const owned=H.chifAcctData.cards||{};
  if((+owned[myCardId]||0)<=0){pkErr="Pick a card you own to trade!";pkRender();return}
  const gave=pkGetCardDef(myCardId);
  if(pkRarRank(gave.rarity)<deal.wantRank){pkErr=deal.trainer.name+" requires "+deal.wantLabel+".";pkRender();return}
  const got=deal.giveCard;
  const nextCards={...(H.chifAcctData.cards||{})};
  nextCards[myCardId]=Math.max(0,(+nextCards[myCardId]||1)-1);
  if(nextCards[myCardId]===0)delete nextCards[myCardId];
  const isNew=!(+nextCards[got.id]>0);
  nextCards[got.id]=(+nextCards[got.id]||0)+1;
  await chifAcctPersist({cards:nextCards,tradesCompleted:(+H.chifAcctData.tradesCompleted||0)+1});
  pkWonderResult={gave,got,isNew,trainer:deal.trainer.name};
  window.CHIF_SFX?.play("pkGold");
  pkRender();
}

async function pkApplyCompletedTrade(done){
  if(!done||!done.tradeId||!H.uid)return;
  const lsKey="chif_pk_tr_"+done.tradeId;
  try{if(pkAppliedTradeIds.has(done.tradeId)||localStorage.getItem(lsKey))return}catch(_){}
  const mySide=(done.sides||[]).find(s=>s.uid===H.uid);
  if(!mySide)return;
  pkAppliedTradeIds.add(done.tradeId);
  try{localStorage.setItem(lsKey,"1")}catch(_){}
  const nextCards={...(H.chifAcctData.cards||{})};
  const nextMeta={...(H.chifAcctData.cardMeta||{})};
  (mySide.gave||[]).forEach(c=>{
    nextCards[c.id]=Math.max(0,(+nextCards[c.id]||1)-1);
    if(nextCards[c.id]===0)delete nextCards[c.id];
  });
  const gotDefs=[];
  (mySide.got||[]).forEach(c=>{
    const isNew=!(+nextCards[c.id]>0);
    nextCards[c.id]=(+nextCards[c.id]||0)+1;
    if(!PK_CATALOG_MAP[c.id]&&c.name){
      nextMeta[c.id]={id:c.id,name:c.name,setId:c.setId||"A1",type:c.type||"Colorless",stage:c.stage||0,hp:c.hp||90,retreat:c.retreat||1,rarity:c.rarity||"rare",ex:Boolean(c.ex),ico:c.ico||"⭐",img:c.img||"",attacks:c.attacks||[{name:"Power Strike",cost:2,dmg:60}]};
    }
    gotDefs.push({...c,_isNew:isNew});
  });
  pkTradeMyOffer=[];
  pkTradeLastBanner={tradeId:done.tradeId,gave:mySide.gave||[],got:gotDefs,partner:mySide.partner||"Trainer"};
  await chifAcctPersist({cards:nextCards,cardMeta:nextMeta,tradesCompleted:(+H.chifAcctData.tradesCompleted||0)+1});
  window.CHIF_SFX?.play("pkGold");
  pkRender();
}

async function pkOnCreate(mode="battle"){
  if(pkBusy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  const isTrade=(mode==="trade");
  pkBusy=true;pkRender();
  try{
    const p=await getProfile();
    let code=CHIF.utils.roomCode();
    while((await get(ref(db,"rooms/"+code+"/meta"))).exists())code=CHIF.utils.roomCode();
    await set(ref(db,"rooms/"+code+"/meta"),{hostUid:H.uid,gameType:"pokemontcg",roomMode:isTrade?"trade":"battle",battleMode:"deck",setId:"A1"});
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),{...p,deck:pkGetActiveDeckIds()});
    await set(ref(db,"rooms/"+code+"/cgState"),isTrade
      ?{hostUid:H.uid,game:"pokemontcg",roomMode:"trade",phase:"trade",offers:{},locks:{},confirms:{},tradeDone:null,evSeq:1}
      :{hostUid:H.uid,game:"pokemontcg",roomMode:"battle",phase:"waiting",evSeq:0});
    pkHost=true;pkTradeMyOffer=[];pkTradeLastBanner=null;
    trackPresence("rooms/"+code+"/players/"+H.uid,{...p,deck:pkGetActiveDeckIds()});
    saveSession("pokemontcg",code,true,p);
    await pkOnSync(code,true);
  }finally{pkBusy=false;if(pkScreen==="on-create"||pkScreen==="tr-create")pkRender();}
}

async function pkOnJoin(){
  if(pkBusy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  pkBusy=true;pkRender();
  try{
    const p=await getProfile();
    const code=(document.getElementById("pk-code")?.value||pkJoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
    if(code.length!==7)throw Error("Enter the 7-character room code.");
    const m=await get(ref(db,"rooms/"+code+"/meta"));
    if(!m.exists()||m.val()?.gameType!=="pokemontcg")throw Error("That Pokémon TCG room was not found.");
    pkRoom=code;
    const pObj={...p,deck:pkGetActiveDeckIds()};
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),pObj);
    let st,plSnap;
    try{[st,plSnap]=await Promise.all([get(ref(db,"rooms/"+code+"/cgState")),get(ref(db,"rooms/"+code+"/players"))])}
    catch(e){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));pkRoom="";throw e}
    if(st.val()?.phase==="closed"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));pkRoom="";throw Error("That room has closed.")}
    const isTrade=(m.val()?.roomMode==="trade"||st.val()?.phase==="trade");
    if(!isTrade&&st.val()?.phase!=="waiting"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));pkRoom="";throw Error("That battle has already started.")}
    if(Object.keys(plSnap.val()||{}).length>2){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));pkRoom="";throw Error("This room is full (2 players).")}
    pkHost=false;pkTradeMyOffer=[];pkTradeLastBanner=null;
    trackPresence("rooms/"+code+"/players/"+H.uid,pObj);
    saveSession("pokemontcg",code,false,p);
    await pkOnSync(code,false);
  }finally{pkBusy=false;if(pkScreen==="on-join"||pkScreen==="tr-join")pkRender();}
}

async function pkOnLeave(){
  const wasHost=pkHost,rCode=pkRoom,wasTrade=(pkMeta?.roomMode==="trade"||pkScreen==="on-trade");
  clearSession();stopPresence();pkStopOnline();pkRoom="";pkHost=false;pkOnState={};pkMeta={};pkOnPlayers={};pkTradeMyOffer=[];pkTradeLastBanner=null;
  if(rCode){
    try{
      if(wasHost)await update(ref(db,"rooms/"+rCode+"/cgState"),{phase:"closed"});
      await remove(ref(db,"rooms/"+rCode+"/players/"+H.uid));
    }catch(_){}
  }
  pkScreen="hub";pkTab=wasTrade?"trade":"battle";pkRender();
}

async function pkOnSendAction(payload){
  if(!pkRoom||!H.uid)return;
  const aid=H.uid.slice(0,6)+"_"+Date.now()+"_"+(Math.random()*999|0);
  await update(pkR("cgAction"),{[aid]:{...payload,byUid:H.uid,ts:Date.now()}});
}

async function pkHostStartOnlineBattle(){
  if(!pkHost||!pkRoom)return;
  const ids=pkOnIds();
  if(ids.length<2)throw Error("Need 2 Trainers to start an Online Pokémon TCG Battle!");
  const isSealed=pkMeta.battleMode==="sealed";
  const setId=pkMeta.setId||"A1";
  const pool=isSealed?await pkFetchSetPool(setId):PK_CATALOG;
  const sides=ids.slice(0,2).map(id=>{
    let dk=Array.isArray(pkOnPlayers[id]?.deck)&&pkOnPlayers[id].deck.length>=12?pkOnPlayers[id].deck:[...PK_STARTER_DECK];
    let sealedPulls=[];
    if(isSealed){
      for(let i=0;i<3;i++)sealedPulls.push(...pkRollPackCards(pool,i===2).cards);
      const mons=sealedPulls.filter(c=>c.type!=="Trainer").map(c=>c.id);
      dk=[...mons.slice(0,14),"tr-prof","tr-prof","tr-ball","tr-potion","tr-switch","tr-giovanni"].slice(0,20);
      while(dk.length<20)dk.push(PK_STARTER_DECK[dk.length%PK_STARTER_DECK.length]);
    }
    const side=pkInitSide(id,pkOnName(id),dk,false);
    side.sealedPulls=sealedPulls.slice(0,5).map(c=>({id:c.id,name:c.name,rarity:c.rarity,img:c.img,ico:c.ico}));
    return side;
  });
  pkProcessedActs.clear();
  await remove(pkR("cgAction")).catch(()=>{});
  await set(pkR("cgState"),{
    hostUid:H.uid,game:"pokemontcg",phase:"playing",battleMode:isSealed?"sealed":"deck",
    turn:Math.random()<0.5?0:1,turnNum:1,sides,winnerIdx:-1,evSeq:1,
    log:isSealed?"📦 Sealed Pack Battle! Both Trainers ripped 3 packs — battle begins!":"⚔️ Online 1v1 Battle Start! First to 3 Prize Points wins!"
  });
}

async function pkHostProcessQueue(q){
  if(!pkRoom||pkHostBusy||!q)return;
  const entries=Object.entries(q).filter(([k,v])=>v&&!pkProcessedActs.has(k)).sort((a,b)=>(a[1].ts||0)-(b[1].ts||0));
  if(!entries.length)return;
  pkHostBusy=true;
  try{
    for(const [k,act] of entries){
      pkProcessedActs.add(k);
      await remove(pkR("cgAction/"+k)).catch(()=>{});
      const B=JSON.parse(JSON.stringify(pkOnState||{}));
      if(B.phase==="trade"){
        B.offers=B.offers||{};B.locks=B.locks||{};B.confirms=B.confirms||{};
        const actor=act.byUid;
        if(act.type==="tr-offer"){
          B.offers[actor]=Array.isArray(act.cards)?act.cards.slice(0,3):[];
          B.locks={};B.confirms={};B.tradeDone=null;
          B.evSeq=(+B.evSeq||0)+1;
          await set(pkR("cgState"),B);continue;
        }
        if(act.type==="tr-lock"){
          const cur=Boolean(B.locks[actor]);
          B.locks[actor]=!cur;
          if(!B.locks[actor])B.confirms={};
          B.evSeq=(+B.evSeq||0)+1;
          await set(pkR("cgState"),B);continue;
        }
        if(act.type==="tr-confirm"){
          const ids=pkOnIds().slice(0,2);
          if(ids.length<2||!ids.every(id=>B.locks[id]))continue;
          B.confirms[actor]=true;
          if(ids.every(id=>B.confirms[id])){
            const [u0,u1]=ids;
            const c0=Array.isArray(B.offers[u0])?B.offers[u0]:[];
            const c1=Array.isArray(B.offers[u1])?B.offers[u1]:[];
            if(c0.length||c1.length){
              B.tradeDone={
                tradeId:"tr_"+Date.now()+"_"+(Math.random()*9999|0),
                ts:Date.now(),
                sides:[
                  {uid:u0,partner:pkOnName(u1),gave:c0,got:c1},
                  {uid:u1,partner:pkOnName(u0),gave:c1,got:c0}
                ]
              };
              B.offers={};B.locks={};B.confirms={};
            }
          }
          B.evSeq=(+B.evSeq||0)+1;
          await set(pkR("cgState"),B);continue;
        }
        if(act.type==="tr-reset"){
          B.offers={};B.locks={};B.confirms={};B.tradeDone=null;
          B.evSeq=(+B.evSeq||0)+1;
          await set(pkR("cgState"),B);continue;
        }
        continue;
      }
      if(B.phase!=="playing"||!Array.isArray(B.sides)||B.sides.length<2)continue;
      const myIdx=B.sides.findIndex(s=>s.id===act.byUid);
      if(myIdx!==B.turn)continue;
      if(act.type==="energy")pkBattleAttachEnergy(B,myIdx,+act.slot);
      else if(act.type==="play")pkBattlePlayHandCard(B,myIdx,+act.handIdx,+act.slot);
      else if(act.type==="retreat")pkBattleRetreat(B,myIdx,+act.benchIdx);
      else if(act.type==="attack")pkBattleAttack(B,myIdx,+act.atkIdx);
      else if(act.type==="end"){B.log="⏭️ "+B.sides[myIdx].name+" ended their turn.";pkBattleEndTurn(B)}
      await set(pkR("cgState"),B);
    }
  }finally{pkHostBusy=false}
}

async function pkOnSync(code,isHost){
  pkStopOnline();
  pkRoom=code;pkHost=isHost;pkSyncErr=false;pkErr="";pkLastSeq=0;pkProcessedActs.clear();
  pkScreen="on-lobby";
  pkUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="pokemontcg"){pkScreen="hub";pkRender();return}
    pkMeta=s.val()||{};
    if(pkScreen==="on-lobby")queueDraw("pk",pkRender);
  }));
  pkUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    pkOnPlayers=chifActivePlayersMap(s.val());
    if(pkScreen==="on-lobby"||pkScreen==="on-battle"||pkScreen==="on-trade")queueDraw("pk",pkRender);
  }));
  pkUn.push(onValue(ref(db,"rooms/"+code+"/cgState"),s=>{
    const st=s.val()||{};
    pkOnState=st;
    if(st.phase==="closed"){
      const wasTrade=(pkMeta?.roomMode==="trade"||pkScreen==="on-trade");
      clearSession();stopPresence();pkStopOnline();pkRoom="";pkHost=false;
      pkScreen="hub";pkTab=wasTrade?"trade":"battle";pkErr="Host closed the Pokémon TCG room.";pkRender();return;
    }
    if(st.phase==="trade"||pkMeta?.roomMode==="trade"){
      pkScreen="on-trade";
      if(st.tradeDone&&st.tradeDone.tradeId)pkApplyCompletedTrade(st.tradeDone);
      queueDraw("pk",pkRender);return;
    }
    if(st.phase==="waiting"){pkScreen="on-lobby";queueDraw("pk",pkRender);return}
    pkScreen="on-battle";
    if((+st.evSeq||0)>pkLastSeq){
      pkLastSeq=+st.evSeq||0;
      if(st.phase==="finished"&&st.winnerIdx>=0){
        const winId=st.sides?.[st.winnerIdx]?.id;
        window.CHIF_SFX?.play(winId===H.uid?"win":"lose");
        if(winId===H.uid)chifAcctPersist({battlesWon:(+H.chifAcctData.battlesWon||0)+1});
        if(winId)chifAwardMatchCoins("pk_"+code+"_"+st.evSeq,[winId],2,"Pokémon TCG Online");
      }
    }
    queueDraw("pk",pkRender);
  }));
  pkUn.push(onValue(ref(db,"rooms/"+code+"/cgAction"),s=>{
    const q=s.val();
    if(q&&pkRoom)chifFailoverRun("pk:"+code,pkHost,false,()=>pkHostProcessQueue(q));
  }));
  pkRender();
}

// ============================================================================
// POKÉMON TCG RENDERERS
// ============================================================================
function pkRulesModalHtml(){
  if(typeof H.chifLang!=="undefined"&&H.chifLang==="fa"){
    return '<div class="idg-modal" data-pk="rules-close" data-i18n-skip="1"><div class="idg-modal-box">'
      +'<div class="row"><h2>⚡ راهنمای کارت‌های پوکمون</h2><span style="flex:1"></span><button type="button" class="chip" data-pk="rules-close">بستن</button></div>'
      +'<div class="dx-rules-grid">'
      +'<div class="dx-rule-step"><span class="dx-rule-num" style="background:none">'+chifCoinSvg(26)+'</span><div><b>بسته‌های کارت و سکه‌های چیف‌چف</b><div class="idg-small">با سکه‌های چیف‌چف بسته‌های سه‌بعدی باز کن، کارت‌های نایاب هولوگرافیک و طلایی جمع کن و داخل آلبومت بچین!</div></div></div>'
      +'<div class="dx-rule-step"><span class="dx-rule-num">⚡</span><div><b>قوانین نبرد کارتی</b><div class="idg-small">دسته ۲۰ کارتی · ۱ پوکمون اصلی + ۳ پوکمون ذخیره · هر نوبت ۱ انرژی خودکار می‌گیری تا حمله کنی!</div></div></div>'
      +'<div class="dx-rule-step"><span class="dx-rule-num">🏆</span><div><b>اولین نفر با ۳ امتیاز برنده است!</b><div class="idg-small">حذف پوکمون عادی <b>+۱ امتیاز</b> و حذف پوکمون ویژه (EX) <b>+۲ امتیاز</b> می‌دهد!</div></div></div>'
      +'</div></div></div>';
  }
  return '<div class="idg-modal" data-pk="rules-close"><div class="idg-modal-box">'
    +'<div class="row"><h2>⚡ Pokémon TCG Pocket Guide</h2><span style="flex:1"></span><button type="button" class="chip" data-pk="rules-close">Close</button></div>'
    +'<div class="dx-rules-grid">'
      +'<div class="dx-rule-step"><span class="dx-rule-num" style="background:none">'+chifCoinSvg(26)+'</span><div><b>Booster Packs &amp; Chifchaf Coins</b><div class="idg-small">Open real Pokémon TCG sets using <b>Chifchaf Coins</b> (<b>3 Coins per Booster Pack</b>, or <b>12 Coins for a 5-Pack Box</b> with guaranteed EX/Full Art/Gold — Save 3 Coins!). Everyone starts with <b>5 Coins</b> so you can rip your first pack straight away! Tilt any pulled card with your finger or mouse for 3D Holographic Foil!</div></div></div>'
      +'<div class="dx-rule-step"><span class="dx-rule-num">⚡</span><div><b>TCG Pocket Battle Rules</b><div class="idg-small">20-card decks · 1 Active + 3 Bench · <b>Automatic Energy Zone</b> gives 1 Energy per turn (tap the glowing Energy orb, then tap your Pokémon). Evolve Basic → Stage 1 → Stage 2!</div></div></div>'
      +'<div class="dx-rule-step"><span class="dx-rule-num">🏆</span><div><b>First to 3 Prize Points Wins!</b><div class="idg-small">Knocking out a normal Pokémon awards <b>+1 Prize Point</b>; knocking out an <b>EX Pokémon awards +2 Prize Points</b>! Winning battles earns Chifchaf Coins!</div></div></div>'
    +'</div></div></div>';
}

function pkAttackCastHtml(type,atkName,isUp){
  const t=PK_TYPES[type]?type:"Colorless";
  const c1=PK_TYPES[t].c1||"#f97316";
  const cls="el-"+t.toLowerCase();
  const svgs={
    Fire:'<svg viewBox="0 0 100 100"><defs><radialGradient id="fg1" cx="50%" cy="55%" r="50%"><stop offset="0%" stop-color="#fffbeb"/><stop offset="42%" stop-color="#fde047"/><stop offset="75%" stop-color="#f97316"/><stop offset="100%" stop-color="#dc2626" stop-opacity="0"/></radialGradient></defs><circle cx="50" cy="54" r="44" fill="url(#fg1)"/><path d="M52 8C64 26 78 40 76 62c-1 17-12 29-26 29S24 79 24 62c0-15 8-28 17-39 1 9 6 14 11 14 4 0 7-4 6-12 3 4 5 8 5 12 0-7-4-17-11-29z" fill="#ff5500"/><path d="M51 30c9 12 15 22 14 35-1 11-7 18-15 18s-15-8-15-19c0-10 6-18 11-24 1 6 4 9 7 9 3 0 5-3 4-9-1-4-3-7-6-10z" fill="#fef08a"/></svg>',
    Water:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#67e8f9" stroke-width="5" opacity=".75"/><circle cx="50" cy="50" r="28" fill="none" stroke="#38bdf8" stroke-width="4" opacity=".9"/><path d="M50 8C66 32 80 50 80 65a30 30 0 1 1-60 0C20 50 34 32 50 8z" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="3"/><path d="M36 62c2 9 9 16 18 17" stroke="#fff" stroke-width="4.5" stroke-linecap="round" fill="none" opacity=".9"/></svg>',
    Lightning:'<svg viewBox="0 0 110 180"><path d="M68 4L22 86h30L36 176l58-96H62L68 4z" fill="#fef08a" stroke="#facc15" stroke-width="4" stroke-linejoin="round"/><path d="M62 24L34 78h24l-12 68 38-68H60l2-54z" fill="#ffffff"/></svg>',
    Grass:'<svg viewBox="0 0 100 100"><g fill="#22c55e" stroke="#dcfce7" stroke-width="2.5"><path d="M50 6C65 20 66 36 50 48 34 36 35 20 50 6z"/><path d="M94 50C80 65 64 66 52 50 64 34 80 35 94 50z"/><path d="M50 94C35 80 34 64 50 52 66 64 65 80 50 94z"/><path d="M6 50C20 35 36 34 48 50 36 66 20 65 6 50z"/></g><circle cx="50" cy="50" r="10" fill="#bbf7d0"/></svg>',
    Psychic:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="#e879f9" stroke-width="4" stroke-dasharray="14 8"/><circle cx="50" cy="50" r="30" fill="none" stroke="#c084fc" stroke-width="5"/><circle cx="50" cy="50" r="17" fill="#a855f7" stroke="#fdf4ff" stroke-width="3"/><circle cx="50" cy="50" r="7" fill="#ffffff"/></svg>',
    Fighting:'<svg viewBox="0 0 100 100"><polygon points="50,4 61,28 88,18 76,44 98,58 72,66 80,92 54,78 36,96 34,68 8,66 26,46 14,20 41,29" fill="#f97316" stroke="#ffedd5" stroke-width="3.5" stroke-linejoin="round"/><circle cx="50" cy="52" r="18" fill="#fef08a"/></svg>',
    Darkness:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#0f172a" stroke="#a855f7" stroke-width="4"/><path d="M64 16A36 36 0 1 0 82 72 28 28 0 1 1 64 16z" fill="#c084fc"/><path d="M16 82L84 18" stroke="#f472b6" stroke-width="6" stroke-linecap="round"/><path d="M24 90L90 28" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round"/></svg>',
    Colorless:'<svg viewBox="0 0 100 100"><polygon points="50,5 60,36 93,36 66,56 76,88 50,68 24,88 34,56 7,36 40,36" fill="#f8fafc" stroke="#7dd3fc" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="50" r="14" fill="#fde047"/></svg>'
  };
  return '<div class="pk-cast-layer '+cls+(isUp?' dir-up':' dir-down')+'" style="--vfx:'+c1+';--vfx-glow:'+c1+'55;--cast-orig:'+(isUp?'66%':'34%')+'">'
    +'<div class="pk-cast-tint"></div>'
    +'<div class="pk-cast-proj">'+(svgs[t]||svgs.Colorless)+'</div>'
    +'<span class="pk-cast-spark s1"></span><span class="pk-cast-spark s2"></span><span class="pk-cast-spark s3"></span><span class="pk-cast-spark s4"></span>'
    +'<div class="pk-cast-banner">'+pkEnergySvg(t,18)+'<span>'+bgEsc(atkName||t+" Attack")+'!</span></div>'
  +'</div>';
}

function pkInspectModalHtml(){
  if(!pkInspectCard)return "";
  const c=pkInspectCard;
  const cnt=+H.chifAcctData.cards?.[c.id]||0;
  const isLocked=(pkInspectLocked&&cnt<=0);
  const bi=pkInspectBattle;
  const liveMon=bi?.mon||null;
  const attachedCnt=liveMon?(liveMon.energy?.length||0):0;
  const weakType=PK_TYPES[c.type]?.weak||"";

  let battleBarHtml="";
  if(bi){
    if(liveMon){
      battleBarHtml='<div class="pk-bi-bar">'
        +'<span>'+(bi.isOpp?'Opponent ':'Your ')+(bi.slot===-1?'Active':'Bench')+'</span>'
        +'<span style="color:#fde047">HP '+liveMon.hp+'/'+liveMon.maxHp+'</span>'
        +'<span class="pk-en-inline">Energy: '+(liveMon.energy?.length?pkEnergyRowHtml(liveMon.energy,14):'<span style="opacity:.6">0</span>')+'</span>'
        +(weakType?'<span class="pk-en-inline">Weak '+pkEnergySvg(weakType,13)+' +20</span>':'')
        +(liveMon.status?'<span style="color:#e879f9">'+bgEsc(liveMon.status)+'</span>':'')
      +'</div>';
    }else if(bi.fromHand){
      const hint=c.type==="Trainer"
        ?('Trainer Effect: '+(c.sub||"Play on your turn"))
        :((c.stage||0)>0
          ?('Stage '+c.stage+' Evolution — Play onto '+bgEsc(c.evolvesFrom||"Basic"))
          :'Basic Pokémon — Play onto your Bench (up to 3)');
      battleBarHtml='<div class="pk-bi-bar" style="color:#bae6fd">'+hint+'</div>';
    }
  }

  return '<div class="idg-modal" data-pk="inspect-close"><div class="idg-modal-box" style="text-align:center;background:radial-gradient(circle at 50% 20%,#1e1b4b,#090d1f)">'
    +'<div class="row"><span class="pk-rar-badge '+(c.rarity||"common")+'">'+pkRarLabel(c.rarity)+'</span><span style="flex:1"></span><button type="button" class="chip" data-pk="inspect-close">Close</button></div>'
    +'<div style="margin:12px auto 8px">'+pkCard3dHtml(c,{width:"min(66vw,236px)",tilt:!isLocked,locked:isLocked})+'</div>'
    +(isLocked
      ?'<div style="font-size:11.5px;font-weight:850;color:#fde047;margin-bottom:6px">🔒 Locked — Pull from Booster Packs or Trade to unlock 3D rotation!</div>'
      :'<div style="font-size:11px;color:#93c5fd;margin-bottom:6px">👆 Drag or move over the card to tilt &amp; see the 3D Holo foil!</div>')
    +'<h3 style="margin:2px 0;font-size:20px;color:#fff">'+bgEsc(c.name)+'</h3>'
    +'<p class="idg-small" style="margin:2px 0 8px">'+(c.type==="Trainer"?pkEnergySvg("Trainer",14)+' Trainer Card · '+bgEsc(c.sub||""):pkEnergySvg(c.type,14)+' '+c.type+' · HP '+c.hp+(c.ex?' · EX (2 Prize Pts)':'')+(c.retreat!=null?' · Retreat '+c.retreat:'')+(bi?'':' · '+(cnt>0?('Owned: ×'+cnt):'🔒 Not Yet Unlocked')))+'</p>'
    +battleBarHtml
    +(c.attacks&&c.attacks.length?'<div class="sec" style="margin:6px 0;padding:10px;text-align:left">'+c.attacks.map(a=>{
      const need=Math.max(0,(a.cost||1)-attachedCnt);
      const statusPill=liveMon?(need===0?'<span class="pk-bi-atk-status ok">✓ Ready</span>':'<span class="pk-bi-atk-status need">Need +'+need+'</span>'):'';
      const extra=(a.heal?' · Heal +'+a.heal:'')+(a.burn?' · Burn':'')+(a.poison?' · Poison':'')+(a.paralyze?' · Paralyze':'')+(a.sleep?' · Sleep':'')+(a.splash?' · Bench '+a.splash:'')+(a.addEnergy?' · +1 Energy':'');
      return '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:13px;font-weight:850;padding:4px 0"><span class="pk-en-inline" style="flex-wrap:wrap">'+pkEnergyCostHtml(c.type,a.cost||1,15)+' '+bgEsc(a.name)+(extra?'<small style="font-weight:700;color:#94a3b8">'+extra+'</small>':'')+statusPill+'</span><b style="color:#fde047;white-space:nowrap">'+a.dmg+' DMG</b></div>';
    }).join("")+'</div>':'')
    +(bi?.fromHand&&bi.canPlay?'<button type="button" class="pkx-btn gold" style="min-height:42px;margin-top:8px;font-size:14px" data-pk="inspect-play-hand" data-i="'+bi.handIdx+'">▶ Play '+bgEsc(c.name)+(c.stage?' (Evolve)':'')+'</button>':'')
    +(isLocked?'<div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:8px"><button type="button" class="pkx-btn gold" style="min-height:40px;font-size:13px" data-pk="inspect-to-packs">📦 Open Packs</button><button type="button" class="pkx-btn ghost" style="min-height:40px;font-size:13px" data-pk="inspect-to-trade">🤝 Trade For It</button></div>':'')
    +'</div></div>';
}

function pkBattleViewHtml(B,myIdx,isOnline){
  const me=B.sides[myIdx],opp=B.sides[1-myIdx];
  const isMyTurn=(B.phase==="playing"&&B.turn===myIdx);
  const casting=Boolean(pkPreAtk);
  const prizeGems=n=>'<span class="pk-prizes" title="Prize Points ('+n+'/3)">'+[0,1,2].map(i=>'<i class="pk-pgem'+(i<n?' on':'')+'"></i>').join("")+'</span>';

  const fx=(!casting&&B.lastFx&&(+B.lastFx.seq||0)>pkLastFxSeen)?B.lastFx:null;
  if(fx)pkLastFxSeen=+fx.seq||0;
  const vfxCol=PK_TYPES[fx?.type]?.c1||"#f97316";
  // If an online opponent's attack just arrived (we didn't cast it locally), run elemental cast + delayed impact!
  const remoteAtkCast=(fx&&fx.kind==="attack"&&fx.actorSide!==myIdx&&pkLocalCastSide!==fx.actorSide);
  if(fx&&fx.kind==="attack")pkLocalCastSide=-1;
  if(remoteAtkCast)window.CHIF_SFX?.play("pkCharge",fx.type||"Colorless");

  const castOverlayHtml=casting
    ?pkAttackCastHtml(pkPreAtk.type,pkPreAtk.atkName,pkPreAtk.isUp)
    :(remoteAtkCast?pkAttackCastHtml(fx.type,fx.atkName,fx.actorSide===myIdx):"");

  const slotHtml=(mon,sideIdx,slotIdx,isActive,canTap,tapAct,tapVal)=>{
    if(!mon)return '<div class="pk-slot'+(isActive?' active-slot':'')+'">'+(isActive?'<small style="opacity:.55">Active Spot</small>':'<small style="opacity:.45">Bench</small>')+'</div>';
    const pct=Math.max(0,Math.min(100,Math.round((mon.hp/mon.maxHp)*100)));
    const hpCls=pct<=28?" low":(pct<=55?" mid":"");
    const isMine=(sideIdx===myIdx);
    const enIcons=(mon.energy||[]).slice(0,6).map(e=>pkEnergySvg(e,14)).join("");

    // Every occupied card on the board is tappable! In target mode -> target action; otherwise -> zoom big card!
    const attrs=canTap
      ?(' type="button" data-pk="'+tapAct+'" data-v="'+tapVal+'"')
      :(' type="button" data-pk="inspect" data-pk-ctx="battle" data-pk-side="'+sideIdx+'" data-pk-slot="'+slotIdx+'" data-pk-id="'+bgEsc(mon.id)+'"');

    let animCls="",styleExtra="",overlayHtml="";
    if(casting&&pkPreAtk.actorSide===sideIdx&&isActive){
      animCls=" anim-charge";
      styleExtra=' style="--vfx:'+(PK_TYPES[pkPreAtk.type]?.c1||'#fde047')+'"';
    }else if(fx){
      const dly=remoteAtkCast?" anim-delay":"";
      if(fx.kind==="attack"){
        if(fx.actorSide===sideIdx&&isActive)animCls=(isMine?" anim-lunge-up":" anim-lunge-down")+dly;
        if(fx.targetSide===sideIdx&&isActive){
          animCls=" anim-hit"+dly;
          overlayHtml='<div class="pk-vfx-ring'+dly+'" style="--vfx:'+vfxCol+'"></div>'
            +'<div class="pk-dmg-pop'+dly+'"><span class="pk-dmg-num">-'+fx.dmg+'</span>'
            +(fx.ko?'<span class="pk-dmg-sub">💥 KNOCKOUT!</span>':(fx.weak?'<span class="pk-dmg-sub">WEAKNESS +20</span>':''))+'</div>';
        }
        if(fx.actorSide===sideIdx&&isActive&&fx.heal>0){
          overlayHtml+='<div class="pk-dmg-pop'+dly+'"><span class="pk-dmg-num heal">+'+fx.heal+' HP</span></div>';
        }
      }else if(fx.kind==="energy"&&fx.targetSide===sideIdx&&fx.targetSlot===slotIdx){
        animCls=" anim-energy";
        overlayHtml='<div class="pk-vfx-ring" style="--vfx:'+vfxCol+'"></div>'
          +'<div class="pk-dmg-pop"><span class="pk-dmg-num en">+1 '+pkEnergySvg(fx.type,13)+'</span></div>';
      }else if(fx.kind==="evolve"&&fx.targetSide===sideIdx&&fx.targetSlot===slotIdx){
        animCls=" anim-evolve";
        overlayHtml='<div class="pk-vfx-ring" style="--vfx:#fde047"></div>'
          +'<div class="pk-dmg-pop"><span class="pk-dmg-num evo">✨ EVOLVED!</span></div>';
      }else if(fx.kind==="play"&&fx.targetSide===sideIdx&&fx.targetSlot===slotIdx){
        animCls=" anim-enter";
      }else if(fx.kind==="heal"&&fx.targetSide===sideIdx&&isActive){
        animCls=" anim-heal";
        overlayHtml='<div class="pk-dmg-pop"><span class="pk-dmg-num heal">+'+(fx.heal||30)+' HP</span></div>';
      }else if(fx.kind==="retreat"&&fx.targetSide===sideIdx&&isActive){
        animCls=" anim-enter";
      }
    }

    return '<button class="pk-slot'+(isActive?' active-slot':'')+(isActive&&isMine?' my-active':'')+(canTap?' can-tap':' tap-inspect')+animCls+'"'+attrs+styleExtra+'>'
      +overlayHtml
      +(mon.ex?'<span class="pk-ex-tag">EX · 2PT</span>':'')
      +(mon.status?'<span class="pk-status-pill">'+bgEsc(mon.status)+'</span>':'')
      +(!canTap?'<span class="pk-slot-zoom-badge" aria-hidden="true">🔍</span>':'')
      +'<div class="pk-slot-thumb">'+(mon.img?'<img src="'+bgEsc(mon.img)+'" alt="" onerror="window.pkHandleImgErr(this,true)">':'<div style="display:grid;place-items:center;height:100%">'+pkEnergySvg(mon.type,28)+'</div>')+'</div>'
      +'<b style="font-size:'+(isActive?12:10)+'px;line-height:1.1;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+bgEsc(mon.name)+'</b>'
      +'<div class="pk-hp-track"><div class="pk-hp-fill'+hpCls+'" style="width:'+pct+'%"></div></div>'
      +'<small class="pk-en-inline" style="font-size:10px;font-weight:950;color:#fef08a">'+pkEnergySvg(mon.type,11)+' '+mon.hp+'/'+mon.maxHp+' HP</small>'
      +'<div class="pk-en-row">'+(enIcons||'<span style="opacity:.38;font-size:9px">0 Energy</span>')+'</div>'
      +'</button>';
  };

  if(B.phase==="finished"){
    const iWon=(B.winnerIdx===myIdx);
    return '<div class="pk-arena" style="text-align:center;padding:28px 16px;gap:13px">'
      +'<div style="font-size:56px">'+(iWon?'🏆':'💥')+'</div>'
      +'<h2 style="font-size:28px;color:'+(iWon?'#fde047':'#fca5a5')+';letter-spacing:.5px">'+(iWon?'VICTORY':'DEFEAT')+'</h2>'
      +'<p style="margin:0;color:#cbd5e1;font-weight:750;font-size:14px">'+bgEsc(B.log)+'</p>'
      +'<div style="display:inline-flex;align-items:center;justify-content:center;gap:6px;color:#fde047;font-weight:900;font-size:13.5px">'+(iWon?(chifCoinSvg(18)+(isOnline?' +1 Chifchaf Coin Earned!':' Victory recorded toward Arena Rewards!')):'Rip packs & tune your 20-card deck to strike back.')+'</div>'
      +'<div style="display:grid;gap:8px;max-width:320px;width:100%;margin:4px auto 0">'
      +(isOnline?(pkHost?'<button type="button" class="pkx-btn gold" data-pk="on-start">↻ Rematch</button><button type="button" class="pkx-btn ghost" data-pk="on-tolobby">Return to Lobby</button>':'<div class="cg-wait-box">Waiting for host to start a rematch…</div>'):'<button type="button" class="pkx-btn gold" data-pk="solo-start">⚔️ Battle Again</button><button type="button" class="pkx-btn ghost" data-pk="back-hub">Back to Battle Hub</button>')
      +'</div></div>';
  }

  const tapTargetMode=casting?"":(pkEnergyPending?"attach-en":(pkSwapMode?"retreat-to":(pkBattleSelHand>=0?"play-target":"")));
  const canAttach=isMyTurn&&!casting&&!me.energyUsed;
  const curEnType=me.curEnergy||(me.energyTypes&&me.energyTypes[0])||"Fire";
  const nxtEnType=me.nextEnergy||(me.energyTypes&&me.energyTypes[0])||curEnType;
  const canRetreat=isMyTurn&&!casting&&me.active&&me.bench.length>0&&(me.active.energy?.length||0)>=(me.active.retreat||0);
  const weakBonus=(me.active&&opp.active&&PK_TYPES[opp.active.type]?.weak===me.active.type)?20:0;

  return '<div class="pk-arena'+(isMyTurn?' my-turn-glow':'')+'">'
    +castOverlayHtml
    +'<div class="pk-b-bar"><span>👤 '+bgEsc(opp.name)+' · 🃏 '+opp.hand.length+' · Deck '+opp.deck.length+'</span>'+prizeGems(opp.prizes)+'</div>'
    +'<div class="pk-bench-row">'+[0,1,2].map(i=>slotHtml(opp.bench[i],1-myIdx,i,false,false,"","")).join("")+'</div>'
    +'<div class="pk-zone-row">'+slotHtml(opp.active,1-myIdx,-1,true,false,"","")+'</div>'
    +'<div class="pk-vs-divider"><span class="pk-vs-tag">T'+B.turnNum+'</span><span style="flex:1;font-size:12px;font-weight:850;color:#e2e8f0;text-align:center">'+bgEsc(casting?(pkPreAtk.atkName+'!'):B.log)+'</span></div>'
    +'<div class="pk-zone-row">'+slotHtml(me.active,myIdx,-1,true,Boolean(isMyTurn&&!casting&&(tapTargetMode==="attach-en"||tapTargetMode==="play-target")),tapTargetMode,"-1")+'</div>'
    +'<div class="pk-bench-row">'+[0,1,2].map(i=>slotHtml(me.bench[i],myIdx,i,false,Boolean(isMyTurn&&!casting&&me.bench[i]&&tapTargetMode),tapTargetMode,String(i))).join("")+'</div>'
    +'<div class="pk-energy-zone">'
      +'<button type="button" class="pk-en-orb'+(canAttach?'':' used')+'" data-pk="energy-pick" '+(canAttach?'':'disabled')+'>'+pkEnergySvg(curEnType,19)+' '+(pkEnergyPending?'Tap Pokémon':(canAttach?('+1 '+curEnType):'Energy Used'))+'</button>'
      +'<span class="pk-en-next-pill">Next '+pkEnergySvg(nxtEnType,14)+'</span>'
      +'<span style="font-size:11px;font-weight:950;color:'+(isMyTurn?'#fde047':'#94a3b8')+'">'+(isMyTurn?'★ YOUR TURN':'⏳ '+bgEsc(opp.name))+'</span>'
      +prizeGems(me.prizes)
    +'</div>'
    +(isMyTurn&&me.active?(
      '<div class="pk-atk-grid">'+(me.active.attacks||[]).map((a,i)=>{
        const ok=!casting&&(me.active.energy?.length||0)>=(a.cost||1);
        const totDmg=a.dmg+(me.gioBonus||0)+(a.dmg>0?weakBonus:0);
        return '<button type="button" class="pk-atk-btn" data-pk="atk" data-i="'+i+'" '+(ok?'':'disabled')+'><b><span>'+bgEsc(a.name)+'</span><span>'+totDmg+(weakBonus&&a.dmg>0?'<span class="pk-weak-pill">WEAK +20</span>':'')+'</span></b><small class="pk-en-inline">'+pkEnergyCostHtml(me.active.type,a.cost||1,14)+(a.heal?' · +'+a.heal+' HP':'')+(a.burn?' · Burn':'')+(a.poison?' · Poison':'')+(a.paralyze?' · Paralyze':'')+(a.sleep?' · Sleep':'')+'</small></button>';
      }).join("")+'</div>'
      +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:7px">'
        +'<button type="button" class="pkx-btn ghost" style="min-height:40px;padding:8px;font-size:12.5px" data-pk="retreat-tog" '+(canRetreat?'':'disabled')+'>'+(pkSwapMode?'Cancel Swap':'🔄 Retreat ('+pkEnergyCostHtml("Colorless",me.active.retreat||1,12)+')')+'</button>'
        +'<button type="button" class="pkx-btn ghost" style="min-height:40px;padding:8px;font-size:12.5px" data-pk="end-turn" '+(casting?'disabled':'')+'>⏭️ End Turn</button>'
      +'</div>'
    ):'')
    +'<div><div style="display:flex;justify-content:space-between;font-size:11px;font-weight:900;color:#94a3b8;padding:0 2px"><span>✋ Hand ('+me.hand.length+') · Deck '+me.deck.length+'</span><span>'+(isMyTurn?'Tap card to select · Tap again or 🔍 to zoom':'Tap any card to inspect big view')+'</span></div>'
      +'<div class="pk-hand-rail">'+me.hand.map((item,idx)=>{
        const d=pkGetCardDef(item.id);
        const sel=(isMyTurn&&pkBattleSelHand===idx);
        const canPlayCard=isMyTurn&&!casting&&(d.type==="Trainer"||((d.stage||0)===0&&me.bench.length<3)||((d.stage||0)>0&&((me.active?.name===d.evolvesFrom)||me.bench.some(m=>m.name===d.evolvesFrom))));
        return '<div class="pk-hcard'+(sel?' sel':'')+(canPlayCard?' playable':'')+(!isMyTurn?' wait-inspect':'')+'" data-pk="hand-tap" data-i="'+idx+'">'
          +'<button type="button" class="pk-hcard-zoom" title="View Big Card" data-pk="hand-zoom" data-i="'+idx+'">🔍</button>'
          +'<div class="pk-hcard-img">'+(d.img?'<img src="'+bgEsc(d.img)+'" alt="" onerror="window.pkHandleImgErr(this,true)">':'<div style="display:grid;place-items:center;height:100%">'+pkEnergySvg(d.type,24)+'</div>')+'</div>'
          +'<b>'+bgEsc(d.name)+'</b></div>';
      }).join("")+'</div>'
      +(isMyTurn&&!casting&&pkBattleSelHand>=0&&me.hand[pkBattleSelHand]?(
        (()=>{
          const d=pkGetCardDef(me.hand[pkBattleSelHand].id);
          return '<div style="display:flex;gap:7px;margin-top:6px"><button type="button" class="pkx-btn gold" style="min-height:42px;padding:9px;font-size:14px" data-pk="hand-play">▶ Play '+bgEsc(d.name)+(d.stage?' (Evolve)':'')+'</button><button type="button" class="pkx-btn ghost" style="min-height:42px;width:auto;flex:none;padding:0 13px;font-size:12.5px" data-pk="hand-inspect">🔍 Big Card</button></div>';
        })()
      ):'')
    +'</div></div>';
}

function pkPackFoilHtml(s){
  const artSrc=pkPackArtSrc(s),artFb=pkPackArtFbStr(s);
  const seriesLabel=(s.serie&&s.serie.startsWith("pocket"))?"TCG POCKET":"POKÉMON TCG";
  return '<div class="pkx-foil" style="--pk1:'+s.c1+';--pk2:'+s.c2+'">'
    +(s.customPack?'<img class="pk-pack-custom-img" src="'+bgEsc(s.customPack)+'" alt="" onerror="this.remove()">':'')
    +'<div class="pkx-pack-aura"></div>'
    +'<div class="pkx-pack-topstrip">'
      +'<span class="pkx-pack-brand">'+seriesLabel+'</span>'
      +'<span class="pkx-setcode">'+bgEsc(s.badge||s.id)+'</span>'
    +'</div>'
    +(s.isNew?'<span class="pkx-new-tag">NEW</span>':'')
    +'<div class="pkx-pack-logo-wrap">'
      +(s.logo?'<img class="pkx-pack-logo" src="'+bgEsc(s.logo)+'" alt="" loading="lazy" onerror="this.remove()">':'')
    +'</div>'
    +'<div class="pkx-pack-hero-wrap">'
      +'<img class="pkx-pack-hero" src="'+bgEsc(artSrc)+'" data-pk-fb="'+bgEsc(artFb)+'" alt="'+bgEsc(s.name)+'" loading="lazy" onerror="window.pkHandleImgErr(this,false)">'
    +'</div>'
    +'<div class="pkx-foil-sheen"></div>'
    +'<div class="pkx-foil-label">'
      +'<b>'+bgEsc(s.name)+'</b>'
      +'<div class="pkx-pack-sealmeta">'+pkEnergySvg(s.enType||"Colorless",12)+'<span>5 CARDS · BOOSTER</span></div>'
    +'</div>'
  +'</div>';
}

function pkDockNavHtml(){
  const btn=(tab,label,svg)=>'<button type="button" class="pkx-dock-btn'+(pkTab===tab?' on':'')+'" data-pk="tab" data-v="'+tab+'">'+svg+'<span>'+label+'</span></button>';
  return '<nav class="pkx-dock"><div class="pkx-dock-in">'
    +btn("packs","Packs",'<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M5 7.5h14M5 16.5h14M9.5 12h5"/></svg>')
    +btn("binder","Binder",'<svg viewBox="0 0 24 24"><rect x="4" y="3" width="12" height="17" rx="2"/><path d="M8 7h4M8 11h4M16 7h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10"/></svg>')
    +btn("trade","Trade",'<svg viewBox="0 0 24 24"><path d="M7 7h11l-3-3M17 17H6l3 3"/></svg>')
    +btn("deck","Deck",'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="11" height="15" rx="2"/><path d="M14 7h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9"/></svg>')
    +btn("battle","Battle",'<svg viewBox="0 0 24 24"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M9.5 17.5L21 6V3h-3L6.5 14.5"/></svg>')
  +'</div></nav>';
}

function pkRewardsModalHtml(){
  const dailyAmt=pkGetDailyFreeAmount();
  const dailyReady=pkDailyCoinsReady();
  const all=pkGetRewardsList();
  const active=all.filter(r=>!r.done);
  const claimed=all.filter(r=>r.done);
  return '<div class="idg-modal" data-pk="rewards-close"><div class="idg-modal-box" style="background:linear-gradient(170deg,#111830,#090d1c);border-color:rgba(125,211,252,.28);color:#f1f5f9">'
    +'<div class="row" style="margin:0 0 8px"><h2 style="font-size:19px;color:#fff">🎁 Rewards</h2><span style="flex:1"></span><button type="button" class="pkx-chip" data-pk="rewards-close">Close</button></div>'
    +'<p class="idg-small" style="margin:0 0 10px">Earn Coins by playing games across CHIFCHAF, opening packs, building your Binder, and winning 1v1 Battles.</p>'
    +(dailyAmt>0?(
      '<div class="pkx-rew-row '+(dailyReady?'ready':'')+'" style="margin-bottom:11px">'
        +'<div style="flex:none;display:grid;place-items:center">'+chifCoinSvg(30)+'</div>'
        +'<div style="min-width:0;flex:1"><b style="display:block;font-size:14px;color:#fff">Daily Free Coins (+'+dailyAmt+')</b><small style="color:#94a3b8;font-size:11.5px">'+(dailyReady?'Ready to claim right now!':'Claimed today · Resets in '+pkTimeUntilMidnight())+'</small></div>'
        +(dailyReady?'<button type="button" class="pkx-claim-btn" data-pk="claim-daily" '+(pkClaimBusy?'disabled':'')+'>Claim</button>':'<span style="font-size:11.5px;font-weight:900;color:#4ade80;white-space:nowrap">✓ Claimed</span>')
      +'</div>'
    ):'')
    +(active.length
      ?active.map(r=>{
        const pct=Math.min(100,Math.round((r.cur/Math.max(1,r.tgt))*100));
        return '<div class="pkx-rew-row '+(r.ready?'ready':'')+'">'
          +'<div style="font-size:22px;flex:none">'+r.ico+'</div>'
          +'<div style="min-width:0;flex:1">'
            +'<div style="display:flex;align-items:center;gap:6px"><b style="font-size:13.5px;color:#fff">'+bgEsc(r.title)+'</b><span style="font-size:9px;font-weight:950;padding:1.5px 6px;border-radius:999px;background:rgba(56,189,248,.16);color:#7dd3fc">'+r.cat+'</span></div>'
            +'<small style="display:block;font-size:11.5px;color:#94a3b8;margin-top:1px">'+bgEsc(r.sub)+' ('+Math.min(r.cur,r.tgt)+'/'+r.tgt+')</small>'
            +'<div class="pkx-rew-prog"><i style="width:'+pct+'%"></i></div>'
            +'<small style="display:block;font-size:11px;font-weight:900;color:#fde047;margin-top:3px">+'+r.coins+' Coin'+(r.coins===1?'':'s')+'</small>'
          +'</div>'
          +(r.ready?'<button type="button" class="pkx-claim-btn" data-pk="claim-rew" data-v="'+r.id+'" '+(pkClaimBusy?'disabled':'')+'>Claim</button>':'<span style="font-size:11.5px;font-weight:900;color:#64748b">'+pct+'%</span>')
        +'</div>';
      }).join("")
      :'<div style="text-align:center;padding:18px;color:#4ade80;font-weight:900;font-size:14px">🏆 All milestone rewards claimed!</div>')
    +(claimed.length?(
      '<div style="margin-top:10px;text-align:center">'
        +'<button type="button" class="pkx-chip" data-pk="tog-claimed">'+(pkShowClaimedRew?'Hide':'Show')+' Claimed ('+claimed.length+')</button>'
        +(pkShowClaimedRew?('<div style="margin-top:8px">'+claimed.map(r=>'<div class="pkx-rew-row" style="opacity:.52;padding:8px 11px"><span style="font-size:18px">'+r.ico+'</span><div style="flex:1"><b style="font-size:12.5px">'+bgEsc(r.title)+'</b><small style="display:block;font-size:11px;color:#94a3b8">+'+r.coins+' Coin'+(r.coins===1?'':'s')+'</small></div><span style="font-size:11px;font-weight:900;color:#4ade80">✓ Collected</span></div>').join("")+'</div>'):'')
      +'</div>'
    ):'')
  +'</div></div>';
}

function pkMount(body){
  const inBattle=(pkScreen==="battle"||pkScreen==="on-battle");
  const isHub=(pkScreen==="hub");
  const coins=typeof H.chifAcctData.coins==="number"?H.chifAcctData.coins:5;
  const claimCnt=pkClaimableCount();
  document.body.classList.toggle("pk-studio-on",Boolean(pkScreen));
  document.body.classList.toggle("pk-in-battle",inBattle);
  document.body.classList.toggle("uno-wide",inBattle||pkScreen==="rip");
  const fsHtml=inBattle?fsButtonsHtml("portrait"):"";

  const topBar='<div class="pkx-topbar">'
    +'<div class="pkx-brand">'
      +'<button type="button" class="pkx-back-btn" data-pk="back" aria-label="Back">‹</button>'
      +'<div class="pkx-brand-title"><b>⚡ Pokémon TCG</b><small>'+(inBattle?'1v1 Battle Arena':(pkScreen==="on-trade"?'Live Card Trade':(pkScreen==="rip"?'Pack Opening':(pkScreen==="pack-pick"?'Select Booster':'Packs · Binder · Trade · Battle'))))+'</small></div>'
    +'</div>'
    +'<div class="pkx-top-right">'
      +fsHtml
      +(!inBattle?'<button type="button" class="pkx-rew-pill'+(claimCnt?' has-claim':'')+'" data-pk="rewards-open">🎁 <span>Rewards</span>'+(claimCnt?'<i class="pkx-rew-badge">'+claimCnt+'</i>':'')+'</button>':'')
      +(Math.max(0,Math.floor(+H.chifAcctData.freePacks||0))>0?'<span class="pkx-coin-chip" style="border-color:#4ade80;color:#bbf7d0" title="Free Booster Packs">📦<span>'+Math.max(0,Math.floor(+H.chifAcctData.freePacks||0))+'</span></span>':'')
      +'<span class="pkx-coin-chip">'+chifCoinSvg(16)+'<span>'+coins+'</span></span>'
      +'<button type="button" class="pkx-icon-btn" title="Guide" data-pk="rules-open">?</button>'
    +'</div>'
  +'</div>';

  renderToApp("pk:"+pkScreen+":"+pkTab,
    topBar
    +'<div class="b-flow">'
    +(pkErr?'<div class="idg-error" style="margin:0">'+bgEsc(pkErr)+'</div>':'')
    +body
    +'</div>'
    +(isHub?pkDockNavHtml():"")
    +(pkRulesOpen?pkRulesModalHtml():"")
    +(pkRewardsOpen?pkRewardsModalHtml():"")
    +pkInspectModalHtml()
    +'<p class="idg-small" style="text-align:center;margin-top:14px;opacity:.6">CHIFCHAF TCG <b style="color:#38bdf8">v241</b> · '+BUILD+'</p>'
  );
}

function pkRender(){
  if(!pkScreen)return;
  const coins=typeof H.chifAcctData.coins==="number"?H.chifAcctData.coins:5;
  const ownedMap=H.chifAcctData.cards||{};
  const uniqOwned=Object.keys(ownedMap).filter(k=>(+ownedMap[k]||0)>0).length;
  const totOwned=Object.values(ownedMap).reduce((s,n)=>s+(+n||0),0);

  // 1. 3D LUCKY PACK CAROUSEL
  if(pkScreen==="pack-pick"&&pkCarouselSet){
    const s=pkCarouselSet;
    const pCost=chifGetPackCost(s.id,1),bCost=chifGetPackCost(s.id,5);
    const slots=[-2,-1,0,1,2].map(off=>{
      const idx=(pkCarouselIdx+off+8)%8;
      const cls=off===0?"center":(off===-1?"left1":(off===1?"right1":(off===-2?"left2":"right2")));
      const flipped=(off===0&&pkCarouselFlip);
      return '<div class="pkx-car-pack '+cls+'" data-pk="'+(off===0?'car-flip':'car-step')+'" data-d="'+off+'">'
        +(flipped
          ?('<div class="pkx-foil" style="--pk1:'+s.c2+';--pk2:#070a18;justify-content:center;gap:8px;padding:14px">'
              +'<div style="font-size:28px">✨</div>'
              +'<b style="font-size:12px;color:#fde047">PACK #'+(idx+1)+' / 8</b>'
              +'<small style="font-size:10px;color:#cbd5e1;line-height:1.35">5 Official Cards · Guaranteed Hit Slot · 1-in-50 God Pack</small>'
            +'</div>')
          :pkPackFoilHtml(s))
      +'</div>';
    }).join("");
    pkMount(
      '<div class="pkx-carousel">'
        +'<div style="font-size:10.5px;font-weight:950;letter-spacing:1.6px;color:#38bdf8;text-transform:uppercase">'+bgEsc(s.badge||s.id)+' · '+bgEsc(s.name)+'</div>'
        +'<div class="pkx-car-ring" data-pk-car-ring="1">'+slots+'</div>'
        +'<div class="pkx-car-nav">'
          +'<button type="button" class="pkx-car-arr" data-pk="car-step" data-d="-1">‹</button>'
          +'<div class="pkx-car-dots">'+Array.from({length:8},(_,i)=>'<i class="'+(i===pkCarouselIdx?'on':'')+'"></i>').join("")+'</div>'
          +'<button type="button" class="pkx-car-arr" data-pk="car-step" data-d="1">›</button>'
        +'</div>'
        +'<p class="idg-small" style="margin:0 0 12px">Swipe ring to pick your pack · Tap center to flip</p>'
        +(Math.max(0,Math.floor(+H.chifAcctData.freePacks||0))>0?'<button type="button" class="pkx-btn" style="background:linear-gradient(135deg,#4ade80,#16a34a);color:#042410;margin-bottom:8px;box-shadow:0 8px 20px rgba(74,222,128,.35)" data-pk="use-free-pack" data-v="'+s.id+'">🎁 Open 1 FREE Booster Pack ('+Math.max(0,Math.floor(+H.chifAcctData.freePacks||0))+' left)</button>':'')
        +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'
          +'<button type="button" class="pkx-btn gold" '+(coins<pCost?'style="opacity:.52"':'')+' data-pk="buy-pack" data-v="'+s.id+'">✂️ 1 Pack · '+pCost+' '+chifCoinSvg(16)+'</button>'
          +'<button type="button" class="pkx-btn" '+(coins<bCost?'style="opacity:.52"':'')+' data-pk="buy-box" data-v="'+s.id+'">📦 5× Box · '+bCost+' '+chifCoinSvg(16)+'</button>'
        +'</div>'
      +'</div>'
      +(pkCarouselPreview.length?'<div class="pkx-panel"><div class="pkx-panel-head"><h3>✨ Chase Cards in This Set</h3><span>Tap to Inspect 3D</span></div>'
        +'<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px">'+pkCarouselPreview.slice(0,4).map(c=>{const oc=+ownedMap[c.id]||0;return '<button type="button" class="pk-bcard'+(oc?'':' unowned')+'" data-pk="inspect" data-pk-id="'+bgEsc(c.id)+'">'+(oc?'':'<span class="pk-bcard-lock">🔒</span>')+pkCard3dHtml(c,{tilt:false})+'<small style="font-size:9.5px;font-weight:850;color:#cbd5e1;text-align:center;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+bgEsc(c.name)+'</small></button>'}).join("")+'</div>'
      +'</div>':'')
    );
    return;
  }

  // 2. INTERACTIVE FINGER-SLICE PACK RIP & 3D HOLO SWIPE STACK
  if(pkScreen==="rip"&&pkRipState){
    const rs=pkRipState;
    if(rs.loading){
      pkMount('<div class="pk-rip-stage"><div style="font-size:46px">✨</div><h3>Opening '+bgEsc(rs.set.name)+'…</h3><p class="idg-small">Loading official card scans…</p></div>');
      return;
    }
    const maxRar=rs.curCards.reduce((best,c)=>pkRarRank(c.rarity)>pkRarRank(best)?c.rarity:best,"common");
    const teaseCls=rs.isGodPack||maxRar==="gold"?"tease-gold":(maxRar==="ex"||maxRar==="fullart"?"tease-ex":(maxRar==="holo"?"tease-holo":""));
    const glowCls=rs.isGodPack||maxRar==="gold"?"g-gold":(maxRar==="ex"||maxRar==="fullart"?"g-ex":(maxRar==="holo"?"g-holo":""));

    if(rs.stage==="crimp"){
      const ripping=rs.ripPct>=78;
      const ripNorm=Math.max(0,Math.min(1,(rs.ripPct||0)/100));
      pkMount('<div class="pk-rip-stage '+teaseCls+'">'
        +(teaseCls?'<div class="pk-hit-rays"></div>':'')
        +'<div style="position:relative;z-index:2;font-size:11px;font-weight:1000;letter-spacing:1.8px;color:#fde047">'+(rs.isGodPack?'🌟 MYTHIC GOD PACK!':'SLICE ACROSS THE TOP SEAM')+'</div>'
        +'<div class="pk-rip-pack'+(ripping?' ripping':'')+'" style="--pk1:'+rs.set.c1+';--pk2:'+rs.set.c2+';--rip-p:'+ripNorm.toFixed(3)+'">'
          +'<div class="pk-edge-glow '+glowCls+'"></div>'
          +'<div class="pk-rip-seam-light"></div>'
          +'<div class="pk-tear-spark-box"></div>'
          +'<div class="pk-slice-zone" data-pk-slice-zone="1">'
            +'<div class="pk-slice-line"><div class="pk-slice-cut" style="width:'+rs.ripPct+'%"></div><div class="pk-slice-knob" style="left:'+rs.ripPct+'%">✂️</div></div>'
          +'</div>'
          +'<div class="pk-rip-crimp">✂️ SLIDE TO RIP</div>'
          +(rs.set.customPack?'<img class="pk-pack-custom-img" src="'+bgEsc(rs.set.customPack)+'" alt="" onerror="this.remove()">':'')
          +'<div class="pkx-pack-aura"></div>'
          +'<img class="pk-foil-bgart" src="'+bgEsc(pkPackArtSrc(rs.set))+'" data-pk-fb="'+bgEsc(pkPackArtFbStr(rs.set))+'" alt="" onerror="window.pkHandleImgErr(this,false)">'
          +'<div class="pk-foil-vignette"></div>'
          +(rs.set.logo?'<img class="pk-foil-logo" src="'+bgEsc(rs.set.logo)+'" alt="" onerror="this.remove()">':'')
          +'<div style="flex:1"></div>'
          +'<div class="pk-foil-title"><b>'+bgEsc(rs.set.name)+'</b><small class="pk-en-inline" style="justify-content:center">'+pkEnergySvg(rs.set.enType||"Colorless",12)+' 5 Official Cards · Sealed Booster</small></div>'
          +'<div class="pk-foil-crimp-bot"></div>'
        +'</div>'
        +'<div class="pk-rip-slider-wrap">'
          +'<input type="range" class="pk-rip-slider" min="0" max="100" value="'+rs.ripPct+'" data-pk-rip="1">'
        +'</div>'
        +'<button type="button" class="pkx-btn gold" style="position:relative;z-index:2;max-width:260px" data-pk="rip-instant">✂️ Rip Open Now</button>'
        +'</div>');
      return;
    }

    if(rs.stage==="reveal"){
      const total=rs.curCards.length;
      const curNum=rs.revealIdx+1;
      const leftAfter=total-curNum;
      const c=rs.curCards[rs.revealIdx];
      const next1=rs.curCards[rs.revealIdx+1]||null;
      const next2=rs.curCards[rs.revealIdx+2]||null;
      const fx=pkRarityStageMeta(c.rarity,rs.isGodPack);
      const isHit=pkRarRank(c.rarity)>=4||rs.isGodPack;
      const n1Peek=next1?(next1.rarity==="gold"||rs.isGodPack?" hit-peek-gold":(next1.rarity==="ex"||next1.rarity==="fullart"?" hit-peek-ex":(pkRarRank(next1.rarity)>=4?" hit-peek":""))):"";
      const n2Peek=next2?(pkRarRank(next2.rarity)>=4?" hit-peek":""):"";
      const flashCls=(rs.revealIdx===0||pkRarRank(c.rarity)>=5||rs.isGodPack)?(c.rarity==="gold"||rs.isGodPack?"f-gold":(pkRarRank(c.rarity)>=5?"f-ex":"")):"";
      const dotsHtml='<div class="pk-prog-dots">'+rs.curCards.map((x,i)=>'<span class="pk-pdot'+(i<rs.revealIdx?' done':(i===rs.revealIdx?' cur':''))+(i===total-1?' hit':'')+'"></span>').join("")+'</div>';
      const btnText=leftAfter>1?('Next Card → ('+leftAfter+' left)'):(leftAfter===1?'Final Hit Card ✨':'View Pull Summary');
      pkMount('<div class="pk-rip-stage '+fx.tease+(fx.shake?' '+fx.shake:'')+'">'
        +(isHit?'<div class="pk-hit-rays"></div>':'')
        +pkFlareBurstHtml(fx,(rs.revealIdx+1)*17+total)
        +(flashCls?'<div class="pk-rip-flash '+flashCls+'"></div>':'')
        +'<div style="position:relative;z-index:5;width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px">'+dotsHtml+'<button type="button" class="pkx-chip" data-pk="rip-skip">⏭️ Skip</button></div>'
        +(fx.hype?'<div class="pk-hype-banner '+fx.hypeCls+'">'+fx.hype+'</div>':'')
        +'<div style="position:relative;z-index:5;display:flex;align-items:center;gap:7px;justify-content:center;flex-wrap:wrap">'
          +'<span class="pk-rar-badge" style="background:rgba(15,23,42,.88);border:1px solid #93c5fd66;color:#e0f2fe">'+curNum+' / '+total+'</span>'
          +'<span class="pk-rar-badge '+c.rarity+'">'+pkRarLabel(c.rarity)+'</span>'
          +(c._isNew?'<span class="pk-rar-badge" style="background:#22c55e;color:#052e16">NEW</span>':'')
          +(rs.isGodPack?'<span class="pk-rar-badge gold">🌟 GOD PACK</span>':'')
        +'</div>'
        +'<div class="pk-swipe-deck">'
          +(next2?'<div class="pk-stack-under u2'+n2Peek+'">'+(next2.img?'<img src="'+bgEsc(next2.img)+'" alt="" onerror="this.remove()">':'')+'</div>':'')
          +(next1?'<div class="pk-stack-under u1'+n1Peek+'" data-pk-under1="1">'+(next1.img?'<img src="'+bgEsc(next1.img)+'" alt="" onerror="this.remove()">':'')+'</div>':'')
          +'<div class="pk-stack-top '+fx.ent+'" data-pk-swipe-card="1">'+pkCard3dHtml(c,{width:"100%",eager:true})+'</div>'
        +'</div>'
        +'<b style="position:relative;z-index:5;font-size:21px;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.6)">'+bgEsc(c.name)+'</b>'
        +'<div class="pk-swipe-cue">Flick / Swipe card away · Gentle touch for 3D Holo tilt</div>'
        +'<button type="button" class="pkx-btn gold" style="position:relative;z-index:5;max-width:280px" data-pk="rip-next">'+btnText+'</button>'
        +'</div>');
      return;
    }

    if(rs.stage==="summary"){
      const sc=chifGetPackCost(rs.set.id,1);
      pkMount('<div class="pk-rip-stage '+teaseCls+'">'
        +'<h2 style="margin:0;color:#fde047">'+(rs.isGodPack?'🌟 GOD PACK PULLS!':'✨ Added to Binder')+'</h2>'
        +'<div class="pk-binder-grid" style="width:100%">'+rs.curCards.map(c=>'<button type="button" class="pk-bcard" data-pk="inspect" data-pk-id="'+bgEsc(c.id)+'">'
          +(c._isNew?'<span class="pk-bcard-new">NEW</span>':'')
          +pkCard3dHtml(c,{tilt:false})
          +'<small style="font-size:10.5px;font-weight:850;color:#e2e8f0;text-align:center;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+bgEsc(c.name)+'</small>'
          +'</button>').join("")+'</div>'
        +'<div style="display:flex;gap:8px;width:100%;margin-top:4px">'
          +(rs.packsLeft>0?'<button type="button" class="pkx-btn gold" data-pk="rip-more-box">📦 Next Pack ('+rs.packsLeft+' left)</button>':'<button type="button" class="pkx-btn '+(coins>=sc?'gold':'ghost')+'" data-pk="buy-pack" data-v="'+rs.set.id+'">'+(coins>=sc?('✂️ Rip Another ('+sc+' '+chifCoinSvg(15)+')'):('🔒 Need '+sc+' '+chifCoinSvg(15)))+'</button>')
          +'<button type="button" class="pkx-btn ghost" style="width:auto;padding:0 18px" data-pk="rip-done">Done</button>'
        +'</div></div>');
      return;
    }
  }

  // 3. BATTLE SCREENS (SOLO & ONLINE)
  if(pkScreen==="battle"&&pkBattle){
    pkMount(pkBattleViewHtml(pkBattle,0,false));
    return;
  }
  if(pkScreen==="on-create"||pkScreen==="on-join"){
    const isCreate=pkScreen==="on-create";
    pkMount(
      '<div class="pkx-panel"><div class="pkx-panel-head"><h3>'+(isCreate?'🌐 Host 1v1 Battle Arena':'🔗 Join 1v1 Battle Room')+'</h3></div>'
      +'<p class="idg-small" style="margin:0 0 12px">'+(isCreate?'Bring your custom 20-card deck or toggle Sealed Pack Duel to battle with fresh packs.':'Enter the 7-character room code to duel.')+'</p>'
      +profileFieldHtml()
      +(isCreate?'':'<div style="margin:10px 0"><input id="pk-code" class="pkx-search" style="text-align:center;letter-spacing:5px;font-size:20px;font-weight:950;text-transform:uppercase" maxlength="7" autocomplete="off" autocapitalize="characters" value="'+bgEsc(pkJoinCode)+'" placeholder="ROOM CODE"></div>')
      +'<button type="button" class="pkx-btn gold" style="margin-top:8px" data-pk="'+(isCreate?'make':'join')+'" '+(pkBusy?'disabled':'')+'>'+(pkBusy?(isCreate?'Opening Arena…':'Joining…'):(isCreate?'Create Battle Room':'Join Battle Room'))+'</button></div>'
    );
    return;
  }
  if(pkScreen==="on-lobby"&&pkRoom){
    const ids=pkOnIds();
    const bMode=pkMeta.battleMode==="sealed"?"sealed":"deck";
    const plHtml=ids.map(id=>{
      const pl=pkOnPlayers[id]||{};
      const av=pl.photo?'<img class="idg-avatar" style="width:40px;height:40px;border-radius:10px" src="'+bgEsc(pl.photo)+'" alt="">':'<div class="idg-avatar" style="width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:#2563eb;color:#fff;font-weight:950">⚡</div>';
      return '<div class="idg-player">'+av+'<b>'+bgEsc(pl.name||"Trainer")+(id===pkMeta.hostUid?' 👑':'')+(id===H.uid?' (You)':'')+'</b></div>';
    }).join("");
    pkMount(
      '<div class="pkx-panel" style="text-align:center"><small style="font-size:10.5px;font-weight:950;letter-spacing:1.6px;color:#38bdf8">BATTLE ROOM CODE</small><div class="idg-code" style="margin:8px 0">'+bgEsc(pkRoom)+'</div></div>'
      +'<div class="pkx-panel"><div class="pkx-panel-head"><h3>Trainers</h3><span>'+ids.length+' / 2</span></div>'+plHtml+'</div>'
      +(pkHost?('<div class="pkx-panel"><div class="pkx-panel-head"><h3>Battle Format</h3></div><div class="chips">'
        +'<button type="button" class="pkx-chip '+(bMode==="deck"?'on':'')+'" data-pk="on-bmode" data-v="deck">🃏 Bring Your Deck (20)</button>'
        +'<button type="button" class="pkx-chip '+(bMode==="sealed"?'on':'')+'" data-pk="on-bmode" data-v="sealed">📦 Sealed Duel (3 Temp Packs)</button>'
        +'</div></div>')
        :'<div class="pkx-panel"><p class="idg-small" style="margin:0">'+(bMode==="sealed"?'📦 <b>Sealed Pack Duel</b>':'🃏 <b>Bring Your Own 20-Card Deck</b>')+'</p></div>')
      +(pkHost?'<button type="button" class="pkx-btn gold" data-pk="on-start" '+(ids.length<2?'disabled':'')+'>'+(ids.length<2?'Waiting for Opponent (1/2)':'⚔️ Start 1v1 Battle')+'</button>'
        :'<div class="cg-wait-box">Waiting for '+bgEsc(pkOnName(pkMeta.hostUid))+' to start…</div>')
      +'<button type="button" class="pkx-btn ghost" data-pk="on-leave">'+(pkHost?'Close Room':'Leave Room')+'</button>'
    );
    return;
  }
  if(pkScreen==="on-battle"&&pkRoom&&pkOnState.sides){
    const myIdx=Math.max(0,pkOnState.sides.findIndex(s=>s.id===H.uid));
    pkMount(pkBattleViewHtml(pkOnState,myIdx,true));
    return;
  }
  if(pkScreen==="tr-create"||pkScreen==="tr-join"){
    const isCreate=pkScreen==="tr-create";
    pkMount(
      '<div class="pkx-panel"><div class="pkx-panel-head"><h3>'+(isCreate?'🤝 Host Live Trade Room':'🔗 Join Friend’s Trade Room')+'</h3></div>'
      +'<p class="idg-small" style="margin:0 0 12px">'+(isCreate?'Open a live 2-Trainer Trading Desk. Pick up to 3 cards each, lock offers, and confirm to swap straight into your Binders!':'Enter your friend’s 7-character Trade Room code.')+'</p>'
      +profileFieldHtml()
      +(isCreate?'':'<div style="margin:10px 0"><input id="pk-code" class="pkx-search" style="text-align:center;letter-spacing:5px;font-size:20px;font-weight:950;text-transform:uppercase" maxlength="7" autocomplete="off" autocapitalize="characters" value="'+bgEsc(pkJoinCode)+'" placeholder="ROOM CODE"></div>')
      +'<button type="button" class="pkx-btn gold" style="margin-top:8px" data-pk="'+(isCreate?'tr-make':'join')+'" '+(pkBusy?'disabled':'')+'>'+(pkBusy?(isCreate?'Opening Trade Desk…':'Joining…'):(isCreate?'Create Trade Room':'Join Trade Room'))+'</button></div>'
    );
    return;
  }
  if(pkScreen==="on-trade"&&pkRoom){
    const ids=pkOnIds();
    const otherId=ids.find(id=>id!==H.uid)||"";
    const myOffer=Array.isArray(pkOnState.offers?.[H.uid])?pkOnState.offers[H.uid]:pkTradeMyOffer;
    const oppOffer=otherId&&Array.isArray(pkOnState.offers?.[otherId])?pkOnState.offers[otherId]:[];
    const myLocked=Boolean(pkOnState.locks?.[H.uid]);
    const oppLocked=Boolean(otherId&&pkOnState.locks?.[otherId]);
    const myConf=Boolean(pkOnState.confirms?.[H.uid]);
    const oppConf=Boolean(otherId&&pkOnState.confirms?.[otherId]);
    const bothLocked=Boolean(otherId&&myLocked&&oppLocked&&(myOffer.length||oppOffer.length));

    const myVal=myOffer.reduce((s,c)=>s+pkRarRank(c.rarity),0);
    const oppVal=oppOffer.reduce((s,c)=>s+pkRarRank(c.rarity),0);
    const diff=Math.abs(myVal-oppVal);
    const fairLbl=(!myOffer.length&&!oppOffer.length)?"Pick Cards":(diff<=1?"⚖️ Fair Trade":(myVal>oppVal?"✨ Generous Offer":"⚠️ Rarity Gap"));
    const fairCls=(!myOffer.length&&!oppOffer.length)?"":(diff<=1?" fair":" warn");

    const offerCountMap={};
    myOffer.forEach(c=>offerCountMap[c.id]=(offerCountMap[c.id]||0)+1);
    let ownedPool=Object.keys(ownedMap).filter(k=>(+ownedMap[k]||0)>0).map(k=>pkGetCardDef(k));
    if(pkTradeSearch.trim()){const q=pkTradeSearch.trim().toLowerCase();ownedPool=ownedPool.filter(c=>c.name.toLowerCase().includes(q)||c.type.toLowerCase().includes(q))}
    ownedPool.sort((a,b)=>pkRarRank(b.rarity)-pkRarRank(a.rarity));

    const slotBox=(arr,canEdit)=>'<div class="pk-trade-slots">'+[0,1,2].map(i=>{
      const c=arr[i];
      if(!c)return '<div class="pk-trade-slot">+</div>';
      return '<button type="button" class="pk-trade-slot filled" data-pk="'+(canEdit?'tr-rm-idx':'inspect')+'" '+(canEdit?('data-i="'+i+'"'):('data-pk-id="'+bgEsc(c.id)+'" data-pk-ctx="battle"'))+'>'
        +(c.img?'<img src="'+bgEsc(c.img)+'" alt="" onerror="window.pkHandleImgErr(this,true)">':'<span>'+pkEnergySvg(c.type,22)+'</span>')
        +(canEdit?'<span class="pk-trade-slot-rm">✕</span>':'')
      +'</button>';
    }).join("")+'</div>';

    const bannerHtml=pkTradeLastBanner?(
      '<div class="pk-trade-banner">'
        +'<div style="font-size:15px;font-weight:1000;color:#4ade80">✨ TRADE COMPLETE WITH '+bgEsc(pkTradeLastBanner.partner)+'!</div>'
        +'<div style="font-size:12px;color:#e2e8f0;margin:4px 0 8px">Received: '+((pkTradeLastBanner.got||[]).map(c=>bgEsc(c.name)+(c._isNew?' 🆕':'')).join(', ')||'Cards synced!')+'</div>'
        +'<button type="button" class="pkx-chip on" data-pk="tr-dismiss-banner">🔄 Ready for Another Trade</button>'
      +'</div>'
    ):"";

    pkMount(
      bannerHtml
      +'<div class="pkx-panel" style="padding:12px">'
        +'<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px">'
          +'<div><small style="font-size:9.5px;font-weight:950;letter-spacing:1.4px;color:#38bdf8;display:block">LIVE TRADE ROOM</small><b style="font-size:18px;letter-spacing:3px;color:#fde047">'+bgEsc(pkRoom)+'</b></div>'
          +'<button type="button" class="pkx-chip" data-pk="on-leave">'+(pkHost?'Close Room':'Leave')+'</button>'
        +'</div>'
        +'<div class="pk-trade-grid">'
          +'<div class="pk-trade-side'+(myConf?' confirmed':(myLocked?' locked':''))+'">'
            +'<div style="display:flex;justify-content:space-between;align-items:center;gap:4px"><b style="font-size:12.5px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">You ('+myOffer.length+'/3)</b><span style="font-size:10px;font-weight:950;color:'+(myConf?'#4ade80':(myLocked?'#38bdf8':'#94a3b8'))+'">'+(myConf?'✓ CONFIRMED':(myLocked?'🔒 LOCKED':'Picking'))+'</span></div>'
            +slotBox(myOffer,!myLocked)
          +'</div>'
          +'<div class="pk-trade-mid"><div class="pk-trade-orb'+(bothLocked?' ready':'')+'">⇄</div><span class="pk-trade-fair'+fairCls+'">'+fairLbl+'</span></div>'
          +'<div class="pk-trade-side'+(oppConf?' confirmed':(oppLocked?' locked':''))+'">'
            +'<div style="display:flex;justify-content:space-between;align-items:center;gap:4px"><b style="font-size:12.5px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+(otherId?bgEsc(pkOnName(otherId)):'Waiting…')+' ('+oppOffer.length+'/3)</b><span style="font-size:10px;font-weight:950;color:'+(oppConf?'#4ade80':(oppLocked?'#38bdf8':'#94a3b8'))+'">'+(!otherId?'1/2':(oppConf?'✓ CONFIRMED':(oppLocked?'🔒 LOCKED':'Picking')))+'</span></div>'
            +slotBox(oppOffer,false)
          +'</div>'
        +'</div>'
        +(!otherId
          ?'<div class="cg-wait-box" style="margin-top:8px">Share room code <b style="color:#fde047">'+bgEsc(pkRoom)+'</b> — your friend can join from Trade or the Home 🔗 Join button!</div>'
          :('<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">'
              +'<button type="button" class="pkx-btn '+(myLocked?'ghost':'')+'" style="min-height:42px;font-size:13px" data-pk="tr-lock">'+(myLocked?'🔓 Unlock Offer':'🔒 Lock Offer')+'</button>'
              +'<button type="button" class="pkx-btn gold" style="min-height:42px;font-size:13px" data-pk="tr-confirm" '+(bothLocked&&!myConf?'':'disabled')+'>'+(myConf?'⏳ Waiting…':'🤝 Confirm Swap')+'</button>'
            +'</div>'))
      +'</div>'
      +'<div class="pkx-panel">'
        +'<div class="pkx-panel-head"><h3>📖 Your Tradeable Binder</h3><span>Tap to Offer (Max 3)</span></div>'
        +'<input id="pk-tr-search" class="pkx-search" value="'+bgEsc(pkTradeSearch)+'" placeholder="Search your owned cards…">'
        +'<div class="pk-binder-grid">'+ownedPool.slice(0,48).map(c=>{
          const total=+ownedMap[c.id]||0;
          const offered=offerCountMap[c.id]||0;
          const rem=total-offered;
          return '<button type="button" class="pk-bcard" style="'+(rem<=0||myOffer.length>=3||myLocked?'opacity:.48':'')+'" data-pk="tr-add" data-pk-id="'+bgEsc(c.id)+'" '+(rem<=0||myOffer.length>=3||myLocked?'disabled':'')+'>'
            +'<span class="pk-bcard-cnt"'+(offered?' style="background:#38bdf8;color:#082f49;border-color:#fff"':'')+'>×'+rem+(offered?' (+'+offered+')':'')+'</span>'
            +pkCard3dHtml(c,{tilt:false})
            +'<small style="font-size:10px;font-weight:850;color:#cbd5e1;text-align:center;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+bgEsc(c.name)+'</small>'
          +'</button>';
        }).join("")+'</div>'
      +'</div>'
    );
    return;
  }

  // 4. MAIN 4-TAB OBSIDIAN HUB: PACKS · BINDER · DECK · BATTLE
  let body="";

  // --- TAB 1: PACKS ---
  if(pkTab==="packs"||pkTab==="home"){
    const dailyAmt=pkGetDailyFreeAmount();
    const dailyReady=pkDailyCoinsReady();
    const filtered=PK_SETS.filter(s=>{
      if(pkVaultFilter==="all")return true;
      if(pkVaultFilter==="new")return Boolean(s.isNew);
      if(pkVaultFilter==="pocket")return s.serie.startsWith("pocket");
      return s.serie===pkVaultFilter;
    });
    const dailyBanner=(dailyAmt>0&&dailyReady)?(
      '<div class="pkx-daily-bar">'
        +'<div><b>🎁 Daily Free Coins Ready!</b><small>Claim +'+dailyAmt+' free Chifchaf Coin'+(dailyAmt===1?'':'s')+' for today</small></div>'
        +'<button type="button" class="pkx-claim-btn" data-pk="claim-daily" '+(pkClaimBusy?'disabled':'')+'><span class="cc-coin-in">+'+dailyAmt+' '+chifCoinSvg(15)+'</span></button>'
      +'</div>'
    ):"";

    body=dailyBanner
      +'<div class="pkx-panel">'
        +'<div class="pkx-panel-head"><h3>📦 Booster Packs</h3><span>'+PK_SETS.length+' Expansions</span></div>'
        +'<div class="pkx-filters">'
          +[["all","All ("+PK_SETS.length+")"],["new","🆕 2026 New"],["pocket-c","C Series"],["pocket-b","B Series"],["pocket-a","A Series"],["tcg","Classic TCG"]].map(([k,l])=>'<button type="button" class="pkx-chip'+(pkVaultFilter===k?' on':'')+'" data-pk="v-flt" data-v="'+k+'">'+l+'</button>').join("")
        +'</div>'
        +'<div class="pkx-pack-grid">'+filtered.map(s=>{
          const pCost=chifGetPackCost(s.id,1);
          return '<button type="button" class="pkx-pack-card" data-pk="pick-pack" data-v="'+bgEsc(s.id)+'">'
            +pkPackFoilHtml(s)
            +'<div class="pkx-pack-foot"><span>'+bgEsc(s.badge||s.id)+'</span><strong class="cc-coin-in">'+pCost+' '+chifCoinSvg(15)+'</strong></div>'
          +'</button>';
        }).join("")+'</div>'
        +'<div style="margin-top:14px;text-align:center">'
          +'<button type="button" class="pkx-btn ghost" style="min-height:40px;font-size:12.5px" data-pk="discover-sets" '+(pkDiscoveryBusy?'disabled':'')+'>'+(pkDiscoveryBusy?'🔄 Checking TCGdex…':'🌐 Check TCGdex for Newly Released Sets')+'</button>'
          +(pkDiscoveryMsg?'<div style="font-size:11.5px;font-weight:800;color:#7dd3fc;margin-top:6px">'+bgEsc(pkDiscoveryMsg)+'</div>':'')
        +'</div>'
      +'</div>';
  }

  // --- TAB 2: BINDER ---
  else if(pkTab==="binder"){
    const allMap=new Map();
    PK_CATALOG.forEach(c=>allMap.set(c.id,c));
    Object.values(H.chifAcctData.cardMeta||{}).forEach(c=>{if(c?.id&&!allMap.has(c.id))allMap.set(c.id,c)});
    const highHits=Object.keys(ownedMap).filter(k=>(+ownedMap[k]||0)>0&&pkRarRank(pkGetCardDef(k).rarity)>=5).length;
    let list=[...allMap.values()];
    if(pkBinderSet==="owned")list=list.filter(c=>(+ownedMap[c.id]||0)>0);
    else if(pkBinderSet!=="all")list=list.filter(c=>c.setId===pkBinderSet);
    if(pkBinderRar==="holo+")list=list.filter(c=>pkRarRank(c.rarity)>=4);
    else if(pkBinderRar==="ex+")list=list.filter(c=>pkRarRank(c.rarity)>=5);
    else if(pkBinderRar!=="all")list=list.filter(c=>c.rarity===pkBinderRar);
    if(pkBinderSearch.trim()){const q=pkBinderSearch.trim().toLowerCase();list=list.filter(c=>c.name.toLowerCase().includes(q)||c.type.toLowerCase().includes(q))}
    list.sort((a,b)=>{
      const ao=(+ownedMap[a.id]||0)>0?1:0,bo=(+ownedMap[b.id]||0)>0?1:0;
      if(ao!==bo)return bo-ao;
      return pkRarRank(b.rarity)-pkRarRank(a.rarity);
    });
    body='<div class="pkx-stat-row">'
      +'<div class="pkx-stat-box"><b>'+uniqOwned+'</b><small>Unique Cards</small></div>'
      +'<div class="pkx-stat-box"><b>'+totOwned+'</b><small>Total Owned</small></div>'
      +'<div class="pkx-stat-box"><b style="color:#fde047">'+highHits+'</b><small>EX / Full Art / Gold</small></div>'
    +'</div>'
    +'<div class="pkx-panel">'
      +'<div class="pkx-panel-head"><h3>📖 3D Holo Binder</h3><span>Tap card to tilt 3D</span></div>'
      +'<input id="pk-b-search" class="pkx-search" value="'+bgEsc(pkBinderSearch)+'" placeholder="Search Pokémon or Type…">'
      +'<div class="pkx-filters">'
        +[["all","All"],["owned","Owned ("+uniqOwned+")"],...PK_SETS.slice(0,12).map(s=>[s.id,s.badge||s.id])].map(([v,l])=>'<button type="button" class="pkx-chip'+(pkBinderSet===v?' on':'')+'" data-pk="b-set" data-v="'+v+'">'+l+'</button>').join("")
      +'</div>'
      +'<div class="pkx-filters" style="margin-top:-4px">'
        +[["all","Any Rarity"],["holo+","★ Holo+"],["ex+","★★ EX / Full Art"],["gold","👑 Crown Gold"]].map(([v,l])=>'<button type="button" class="pkx-chip'+(pkBinderRar===v?' on':'')+'" data-pk="b-rar" data-v="'+v+'">'+l+'</button>').join("")
      +'</div>'
      +'<div id="pk-binder-grid" class="pk-binder-grid">'+list.slice(0,72).map(c=>{
        const cnt=+ownedMap[c.id]||0;
        return '<button type="button" class="pk-bcard'+(cnt?'':' unowned')+'" data-pk="inspect" data-pk-id="'+bgEsc(c.id)+'">'
          +(cnt?'<span class="pk-bcard-cnt">×'+cnt+'</span>':'<span class="pk-bcard-lock">🔒 LOCKED</span>')
          +pkCard3dHtml(c,{tilt:false})
          +'<small style="font-size:10px;font-weight:850;color:#cbd5e1;text-align:center;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+bgEsc(c.name)+'</small>'
        +'</button>';
      }).join("")+'</div>'
    +'</div>';
  }

  // --- TAB 3: TRADE STUDIO (LIVE ONLINE ROOM · WONDER TRADE · DAILY COLLECTOR BOOTH) ---
  else if(pkTab==="trade"){
    const ownedCards=Object.keys(ownedMap).filter(k=>(+ownedMap[k]||0)>0).map(k=>({def:pkGetCardDef(k),cnt:+ownedMap[k]||0}))
      .sort((a,b)=>(b.cnt-a.cnt)||(pkRarRank(b.def.rarity)-pkRarRank(a.def.rarity)));
    const deals=pkGetDailyNpcDeals();
    const resBanner=pkWonderResult?(
      '<div class="pk-trade-banner" style="margin-bottom:12px">'
        +'<div style="font-size:14.5px;font-weight:1000;color:#4ade80">'+(pkWonderResult.trainer?('🤝 Traded with '+bgEsc(pkWonderResult.trainer)+'!'):(pkWonderResult.upgraded?'🌟 LUCKY UPGRADE WONDER TRADE!':'✨ WONDER TRADE COMPLETE!'))+'</div>'
        +'<div class="pk-trade-link-anim">'
          +'<div class="pk-npc-card" style="opacity:.72"><img src="'+bgEsc(pkWonderResult.gave.img)+'" alt="" onerror="window.pkHandleImgErr(this,true)"></div>'
          +'<div class="pk-trade-link-beam"></div>'
          +'<button type="button" class="pk-npc-card" style="cursor:pointer;border-color:#4ade80;box-shadow:0 0 18px rgba(74,222,128,.55)" data-pk="inspect" data-pk-id="'+bgEsc(pkWonderResult.got.id)+'"><img src="'+bgEsc(pkWonderResult.got.img)+'" alt="" onerror="window.pkHandleImgErr(this,true)"></button>'
        +'</div>'
        +'<div style="font-size:12.5px;font-weight:850;color:#fff">Received <b style="color:#fde047">'+bgEsc(pkWonderResult.got.name)+'</b>'+(pkWonderResult.isNew?' <span class="pk-rar-badge" style="background:#22c55e;color:#052e16">NEW UNLOCK!</span>':'')+'</div>'
      +'</div>'
    ):"";

    body=resBanner
      +'<div class="pkx-panel">'
        +'<div class="pkx-panel-head"><h3>🤝 Live Trainer Trading</h3><span>'+(+H.chifAcctData.tradesCompleted||0)+' Trades</span></div>'
        +'<p class="idg-small" style="margin:0 0 11px">Swap real Binder cards live with a friend! Offer up to 3 cards, check the Rarity Balance Meter, and double-confirm safely.</p>'
        +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'
          +'<button type="button" class="pkx-btn gold" style="min-height:44px;font-size:13.5px" data-pk="tr-hostform">🤝 Host Trade Room</button>'
          +'<button type="button" class="pkx-btn ghost" style="min-height:44px;font-size:13.5px" data-pk="tr-joinform">🔗 Join Trade Room</button>'
        +'</div>'
      +'</div>'
      +'<div class="pkx-panel">'
        +'<div class="pkx-panel-head"><h3>🌟 Daily Collector Booth</h3><span>Refreshes Daily</span></div>'
        +deals.map(d=>{
          const match=ownedCards.find(x=>pkRarRank(x.def.rarity)>=d.wantRank&&x.def.id!==d.giveCard.id);
          const alreadyOwned=(+ownedMap[d.giveCard.id]||0)>0;
          return '<div class="pk-npc-row">'
            +'<button type="button" class="pk-npc-card" style="cursor:pointer;padding:0" data-pk="inspect" data-pk-id="'+bgEsc(d.giveCard.id)+'"><img src="'+bgEsc(d.giveCard.img)+'" alt="" onerror="window.pkHandleImgErr(this,true)"></button>'
            +'<div style="min-width:0;flex:1">'
              +'<div style="font-size:10px;font-weight:950;color:#38bdf8;letter-spacing:.6px">'+d.trainer.ico+' '+bgEsc(d.trainer.name).toUpperCase()+' OFFERS</div>'
              +'<b style="display:block;font-size:14px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+bgEsc(d.giveCard.name)+(alreadyOwned?' ✓':' 🔒')+'</b>'
              +'<small style="display:block;font-size:11px;color:#94a3b8;margin-top:2px">Wants: '+bgEsc(d.wantLabel)+(match?(' (e.g. '+bgEsc(match.def.name)+')'):'')+'</small>'
            +'</div>'
            +'<button type="button" class="pkx-claim-btn" data-pk="npc-trade" data-v="'+bgEsc(d.id)+'" data-pk-id="'+bgEsc(match?.def?.id||"")+'" '+(match?'':'disabled')+'>'+(match?'Swap':'Need Card')+'</button>'
          +'</div>';
        }).join("")
      +'</div>'
      +'<div class="pkx-panel">'
        +'<div class="pkx-panel-head"><h3>🎲 Wonder Trade</h3><span>18% Upgrade Chance</span></div>'
        +'<p class="idg-small" style="margin:0 0 10px">'+(pkWonderBusy?'✨ Sending card through the Trade Link…':'Tap any owned card below to Wonder Trade it for a new card of equal or higher rarity (duplicates listed first).')+'</p>'
        +(ownedCards.length
          ?'<div class="pk-binder-grid">'+ownedCards.slice(0,24).map(x=>'<button type="button" class="pk-bcard" data-pk="wonder-go" data-pk-id="'+bgEsc(x.def.id)+'" '+(pkWonderBusy?'disabled':'')+'>'
              +'<span class="pk-bcard-cnt"'+(x.cnt>1?' style="background:#22c55e;color:#052e16;border-color:#fff"':'')+'>×'+x.cnt+(x.cnt>1?' DUP':'')+'</span>'
              +pkCard3dHtml(x.def,{tilt:false})
              +'<small style="font-size:10px;font-weight:850;color:#cbd5e1;text-align:center;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+bgEsc(x.def.name)+'</small>'
            +'</button>').join("")+'</div>'
          :'<p class="idg-small" style="text-align:center;margin:8px 0">Open Booster Packs first to collect cards you can trade!</p>')
      +'</div>';
  }

  // --- TAB 4: DECK BUILDER ---
  else if(pkTab==="deck"){
    const curDeck=pkGetActiveDeckIds();
    const deckDefs=curDeck.map(id=>pkGetCardDef(id));
    const monCnt=deckDefs.filter(d=>d.type!=="Trainer").length;
    const trCnt=deckDefs.length-monCnt;
    const types=[...new Set(deckDefs.filter(d=>d.type!=="Trainer"&&d.type!=="Colorless").map(d=>d.type))].slice(0,3);
    const deckCounts={};curDeck.forEach(id=>deckCounts[id]=(deckCounts[id]||0)+1);
    const ownedList=[...new Set([...Object.keys(ownedMap).filter(k=>(+ownedMap[k]||0)>0),...PK_STARTER_DECK])].map(id=>pkGetCardDef(id)).sort((a,b)=>pkRarRank(b.rarity)-pkRarRank(a.rarity));

    body='<div class="pkx-stat-row">'
      +'<div class="pkx-stat-box"><b style="color:'+(curDeck.length===20?'#4ade80':'#fde047')+'">'+curDeck.length+'/20</b><small>Deck Size</small></div>'
      +'<div class="pkx-stat-box"><b>'+monCnt+' / '+trCnt+'</b><small>Mon · Trainer</small></div>'
      +'<div class="pkx-stat-box"><b class="pk-en-inline" style="justify-content:center">'+(types.length?pkEnergyRowHtml(types,20):pkEnergySvg("Colorless",20))+'</b><small>Energy Zone</small></div>'
    +'</div>'
    +'<div class="pkx-panel">'
      +'<div class="pkx-panel-head"><h3>🃏 Battle Deck Builder</h3><span>Max ×2 per card</span></div>'
      +'<div style="display:grid;grid-template-columns:1fr auto;gap:8px;margin-bottom:12px">'
        +'<button type="button" class="pkx-btn" style="min-height:42px;font-size:13.5px" data-pk="deck-auto">⚡ Auto-Build Strongest</button>'
        +'<button type="button" class="pkx-btn ghost" style="min-height:42px;width:auto;padding:0 14px;font-size:13px" data-pk="deck-reset">Reset</button>'
      +'</div>'
      +'<div class="pk-binder-grid">'+ownedList.slice(0,60).map(c=>{
        const inD=deckCounts[c.id]||0;
        return '<button type="button" class="pk-bcard" data-pk="deck-tog" data-pk-id="'+bgEsc(c.id)+'">'
          +(inD?'<span class="pk-bcard-cnt" style="background:#22c55e;color:#052e16;border-color:#fff">×'+inD+' IN DECK</span>':'')
          +pkCard3dHtml(c,{tilt:false})
          +'<small style="font-size:10px;font-weight:850;color:#cbd5e1;text-align:center;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+bgEsc(c.name)+'</small>'
        +'</button>';
      }).join("")+'</div>'
    +'</div>';
  }

  // --- TAB 4: 1v1 BATTLE HUB ---
  else{
    const curDeck=pkGetActiveDeckIds();
    const deckDefs=curDeck.map(id=>pkGetCardDef(id));
    const aces=[...new Map(deckDefs.filter(d=>d.type!=="Trainer").sort((a,b)=>pkRarRank(b.rarity)-pkRarRank(a.rarity)).map(d=>[d.id,d])).values()].slice(0,3);
    const eTypes=[...new Set(deckDefs.filter(d=>d.type!=="Trainer"&&d.type!=="Colorless").map(d=>d.type))].slice(0,3);

    body='<div class="pkx-panel">'
      +'<div class="pkx-panel-head"><h3>⚔️ 1v1 Battle Arena</h3><span>'+(+H.chifAcctData.battlesWon||0)+' Wins</span></div>'
      +'<div class="pkx-deck-preview">'
        +'<div class="pkx-deck-aces">'+aces.map(c=>'<div class="pkx-deck-ace">'+(c.img?'<img src="'+bgEsc(c.img)+'" alt="" onerror="this.remove()">':c.ico)+'</div>').join("")+'</div>'
        +'<div style="min-width:0;flex:1"><b style="display:block;font-size:14px;color:#fff">Active Deck ('+curDeck.length+'/20)</b><small class="pk-en-inline" style="font-size:11.5px;color:#94a3b8">Energy: '+(eTypes.length?eTypes.map(t=>pkEnergySvg(t,14)+' '+t).join(" · "):pkEnergySvg("Colorless",14)+' Colorless')+'</small></div>'
        +'<button type="button" class="pkx-chip" data-pk="tab" data-v="deck">Edit</button>'
      +'</div>'
      +'<div style="display:grid;gap:10px">'
        +'<button type="button" class="pkx-bmode-btn ai" data-pk="solo-start"><div class="pkx-bmode-ico">🤖</div><div style="flex:1"><b>Solo vs Champion AI</b><small>Fast 20-card duel · Auto Energy Zone, Evolutions, Weakness &amp; EX 2-Point KOs.</small></div><span style="font-size:20px;opacity:.8">›</span></button>'
        +'<button type="button" class="pkx-bmode-btn on" data-pk="hostform"><div class="pkx-bmode-ico">🌐</div><div style="flex:1"><b>Host Online 1v1 / Sealed Duel</b><small>Play with your Binder Deck or Sealed Pack Battle · Winner earns Chifchaf Coins.</small></div><span style="font-size:20px;opacity:.8">›</span></button>'
        +'<button type="button" class="pkx-btn ghost" data-pk="joinform">🔗 Join Friend’s Battle Room</button>'
      +'</div>'
    +'</div>';
  }

  pkMount('<div class="pk-shell">'+body+'</div>');
}

// ============================================================================
// POKÉMON TCG INPUT, DIRECT FINGER-SLICE & CLICK HANDLERS (v113)
// ============================================================================

// ============================================================================
// v199: POKÉMON TCG — 6-TIER RARITY FLARES, ANIMATIONS & CUSTOM SYNTH AUDIO
// ============================================================================
function pkPlayRevealSfx(rarity,isGodPack=false){
  if(isGodPack||rarity==="gold"){pkPlaySfx("pkGold");return}
  if(rarity==="fullart"){pkPlaySfx("pkRevealFullArt");return}
  if(rarity==="ex"){pkPlaySfx("pkRevealEx");return}
  if(rarity==="holo"){pkPlaySfx("pkHolo");return}
  if(rarity==="rare"){pkPlaySfx("pkRevealRare");return}
  if(rarity==="uncommon"){pkPlaySfx("pkRevealUncommon");return}
  pkPlaySfx("pkRevealCommon");
}

function pkRarityStageMeta(rarity,isGodPack=false){
  if(isGodPack)return {tease:"tease-gold",shake:"fx-shake-gold",ent:"ent-gold",hype:"🌟 MYTHIC GOD PACK!",hypeCls:"gold",ringCls:"c-gold",rings:3,streaks:4,sparks:22,colors:["#fde047","#fff","#f59e0b","#fb7185","#38bdf8"]};
  if(rarity==="gold")return {tease:"tease-gold",shake:"fx-shake-gold",ent:"ent-gold",hype:"👑 CROWN GOLD PULL!",hypeCls:"gold",ringCls:"c-gold",rings:3,streaks:4,sparks:22,colors:["#fde047","#fef08a","#f59e0b","#ffffff"]};
  if(rarity==="fullart")return {tease:"tease-fullart",shake:"fx-shake-ex",ent:"ent-fullart",hype:"🌈 FULL ART HIT!",hypeCls:"fullart",ringCls:"c-fullart",rings:2,streaks:3,sparks:16,colors:["#c084fc","#f472b6","#38bdf8","#fde047"]};
  if(rarity==="ex")return {tease:"tease-ex",shake:"fx-shake-ex",ent:"ent-ex",hype:"⚡ EX ULTRA HIT!",hypeCls:"ex",ringCls:"c-ex",rings:2,streaks:2,sparks:14,colors:["#f472b6","#38bdf8","#fde047","#a855f7"]};
  if(rarity==="holo")return {tease:"tease-holo",shake:"",ent:"ent-holo",hype:"✨ HOLO RARE!",hypeCls:"holo",ringCls:"c-holo",rings:1,streaks:2,sparks:10,colors:["#38bdf8","#7dd3fc","#a5f3fc","#ffffff"]};
  if(rarity==="rare")return {tease:"tease-rare",shake:"",ent:"ent-rare",hype:"★ RARE CARD",hypeCls:"rare",ringCls:"c-rare",rings:1,streaks:1,sparks:6,colors:["#60a5fa","#93c5fd","#ffffff"]};
  if(rarity==="uncommon")return {tease:"tease-uncommon",shake:"",ent:"ent-uncommon",hype:"",hypeCls:"",ringCls:"c-uncommon",rings:0,streaks:0,sparks:4,colors:["#4ade80","#bbf7d0","#ffffff"]};
  return {tease:"",shake:"",ent:"ent-common",hype:"",hypeCls:"",ringCls:"",rings:0,streaks:0,sparks:0,colors:[]};
}

function pkFlareBurstHtml(meta,seed=1){
  if(!meta||(!meta.rings&&!meta.sparks&&!meta.streaks))return "";
  let out='<div class="pk-flare-layer" data-pk-flare-seed="'+seed+'">';
  for(let r=0;r<meta.rings;r++){
    out+='<span class="pk-flare-ring '+meta.ringCls+(r===1?' r2':(r===2?' r3':''))+'"></span>';
  }
  for(let s=0;s<meta.streaks;s++){
    const ang=(s*(180/Math.max(1,meta.streaks))-25).toFixed(0);
    const col=meta.colors[s%meta.colors.length]||"#fde047";
    out+='<span class="pk-flare-streak" style="--ang:'+ang+'deg;--fc:'+col+'"></span>';
  }
  for(let i=0;i<meta.sparks;i++){
    const a=((i/meta.sparks)*Math.PI*2)+((seed*0.7)%1.5);
    const dist=95+((i*37+seed*19)%115);
    const fx=(Math.cos(a)*dist).toFixed(0)+"px";
    const fy=(Math.sin(a)*dist).toFixed(0)+"px";
    const sz=(6+((i*5)%8))+"px";
    const dur=(0.56+((i%4)*0.11)).toFixed(2)+"s";
    const del=((i%5)*0.03).toFixed(2)+"s";
    const col=meta.colors[i%meta.colors.length]||"#fde047";
    const isStar=(i%2===0);
    out+='<span class="pk-flare-spark'+(isStar?' star':'')+'" style="--fx:'+fx+';--fy:'+fy+';--sz:'+sz+';--dur:'+dur+';--del:'+del+';--fc:'+col+'"></span>';
  }
  out+='</div>';
  return out;
}

function pkSpawnTearSparks(pct){
  const box=document.querySelector(".pk-tear-spark-box");
  if(!box)return;
  for(let i=0;i<3;i++){
    const sp=document.createElement("span");
    sp.className="pk-tear-spark";
    sp.style.left=Math.max(4,Math.min(96,pct))+"%";
    sp.style.top="36px";
    sp.style.setProperty("--sx",((Math.random()-0.25)*58).toFixed(0)+"px");
    sp.style.setProperty("--sy",(-14-Math.random()*42).toFixed(0)+"px");
    box.appendChild(sp);
    setTimeout(()=>sp.remove(),460);
  }
}

var pkSliceDrag=null,pkCarDrag=null,pkLastTearTickPct=-10,pkRipBurstLock=false;

document.addEventListener("pointerdown",e=>{
  if(e.pointerType==="mouse"&&e.button!==0)return;
  const sz=e.target.closest?.("[data-pk-slice-zone]");
  if(sz&&pkRipState&&pkRipState.stage==="crimp"&&!pkRipBurstLock){
    if(e.pointerType==="mouse")e.preventDefault();
    try{sz.setPointerCapture?.(e.pointerId);}catch(_){}
    const r=sz.getBoundingClientRect();
    pkSliceDrag={left:r.left,width:Math.max(60,r.width)};
    const packEl=document.querySelector(".pk-rip-pack");
    if(packEl)packEl.classList.add("slicing");
    const pct=Math.max(0,Math.min(100,Math.round(((e.clientX-r.left)/r.width)*100)));
    pkUpdateSliceProgress(pct);
    return;
  }
  const cr=e.target.closest?.("[data-pk-car-ring]");
  if(cr&&pkScreen==="pack-pick"){
    if(e.pointerType==="mouse")e.preventDefault();
    pkCarDrag={ring:cr,sx:e.clientX,lx:e.clientX,lt:performance.now(),vx:0,moved:false};
    cr.classList.add("dragging");
  }
},{passive:false});

document.addEventListener("pointermove",e=>{
  if(pkSliceDrag&&pkRipState&&pkRipState.stage==="crimp"&&!pkRipBurstLock){
    const pct=Math.max(0,Math.min(100,Math.round(((e.clientX-pkSliceDrag.left)/pkSliceDrag.width)*100)));
    pkUpdateSliceProgress(pct);
    return;
  }
  if(pkCarDrag&&pkScreen==="pack-pick"){
    const now=performance.now();
    const dt=Math.max(8,now-pkCarDrag.lt);
    pkCarDrag.vx=(e.clientX-pkCarDrag.lx)/dt;
    pkCarDrag.lx=e.clientX;pkCarDrag.lt=now;
    const dx=e.clientX-pkCarDrag.sx;
    if(Math.abs(dx)>8)pkCarDrag.moved=true;
    // Continuous 60fps ring drag + auto-step past 92px for smooth endless spinning
    if(Math.abs(dx)>92){
      const step=dx<0?1:-1;
      pkCarDrag.sx=e.clientX;
      pkCarouselIdx=(pkCarouselIdx+step+8)%8;
      pkCarouselFlip=false;
      window.CHIF_SFX?.play("pkFlip");
      pkRender();
      const nr=document.querySelector("[data-pk-car-ring]");
      if(nr){pkCarDrag.ring=nr;nr.classList.add("dragging");nr.style.setProperty("--car-dx","0px")}
      return;
    }
    const clamped=Math.max(-96,Math.min(96,dx));
    if(pkCarDrag.ring)pkCarDrag.ring.style.setProperty("--car-dx",clamped.toFixed(1)+"px");
  }
},{passive:true});

function pkFinishSliceAndCar(){
  if(pkSliceDrag){
    pkSliceDrag=null;
    const packEl=document.querySelector(".pk-rip-pack");
    if(packEl)packEl.classList.remove("slicing");
  }
  if(pkCarDrag){
    const d=pkCarDrag;pkCarDrag=null;
    if(d.ring){
      d.ring.classList.remove("dragging");
      d.ring.style.setProperty("--car-dx","0px");
    }
    const dx=d.lx-d.sx;
    const fast=Math.abs(d.vx)>0.42;
    if(Math.abs(dx)>34||(fast&&Math.abs(dx)>14)){
      const dir=dx<0?1:-1;
      const steps=(Math.abs(d.vx)>1.15)?2:1;
      pkCarouselIdx=(pkCarouselIdx+dir*steps+8)%8;
      pkCarouselFlip=false;
      window.CHIF_SFX?.play("pkFlip");
      pkRender();
    }
  }
}
document.addEventListener("pointerup",pkFinishSliceAndCar,{passive:true});
document.addEventListener("pointercancel",pkFinishSliceAndCar,{passive:true});

function pkUpdateSliceProgress(pct){
  if(!pkRipState||pkRipState.stage!=="crimp"||pkRipBurstLock)return;
  const nextPct=Math.max(pkRipState.ripPct||0,Math.min(100,pct));
  pkRipState.ripPct=nextPct;
  const norm=nextPct/100;
  const cut=document.querySelector(".pk-slice-cut");
  const knob=document.querySelector(".pk-slice-knob");
  const sl=document.querySelector("[data-pk-rip]");
  const packEl=document.querySelector(".pk-rip-pack");
  if(cut)cut.style.width=nextPct+"%";
  if(knob)knob.style.left=nextPct+"%";
  if(sl)sl.value=String(nextPct);
  if(packEl){
    packEl.style.setProperty("--rip-p",norm.toFixed(3));
    packEl.classList.toggle("ripping",nextPct>=80);
  }
  if(nextPct-pkLastTearTickPct>=14&&nextPct<86){
    pkLastTearTickPct=nextPct;
    pkPlaySfx("pkTearTick");
    pkSpawnTearSparks(nextPct);
  }
  if(nextPct>=86){
    pkRipBurstLock=true;
    pkSliceDrag=null;
    pkLastTearTickPct=-10;
    if(packEl){packEl.classList.remove("slicing");packEl.classList.add("ripping")}
    pkSpawnTearSparks(92);
    pkPlaySfx("pkRip");
    setTimeout(()=>{
      pkRipBurstLock=false;
      if(!pkRipState||pkRipState.stage!=="crimp")return;
      pkRipState.stage="reveal";pkRipState.revealIdx=0;
      const r0=pkRipState.curCards[0]?.rarity;
      pkPlayRevealSfx(r0,pkRipState.isGodPack);
      pkRender();
    },210);
  }
}

CHIF.input.onInput(["#pk-b-search", "#pk-code", "#pk-tr-search", "data-pk-rip"],e=>{
  const t=e.target;
  if(t.id==="pk-code"){pkJoinCode=t.value.toUpperCase().replace(/[^A-Z0-9]/g,"");return}
  if(t.id==="pk-tr-search"){pkTradeSearch=t.value;pkRender();const el=document.getElementById("pk-tr-search");if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length)}return}
  if(t.id==="pk-b-search"){
    e.stopImmediatePropagation();
    pkBinderSearch=t.value;
    const gridEl=document.getElementById("pk-binder-grid");
    if(!gridEl){pkRender();return}
    const ownedMap=H.chifAcctData.cards||{};
    const q=pkBinderSearch.trim().toLowerCase();
    const list=PK_ALL_CARDS.filter(c=>{
      if(pkBinderSet==="owned"&&!(ownedMap[c.id]>0))return false;
      if(pkBinderSet!=="all"&&pkBinderSet!=="owned"&&c.setId!==pkBinderSet)return false;
      if(pkBinderRar==="holo+"&&pkRarRank(c.rarity)<3)return false;
      if(pkBinderRar==="ex+"&&pkRarRank(c.rarity)<4)return false;
      if(pkBinderRar==="gold"&&c.rarity!=="Gold")return false;
      if(q&&!c.name.toLowerCase().includes(q)&&!c.type.toLowerCase().includes(q))return false;
      return true;
    }).sort((a,b)=>((ownedMap[b.id]>0?1:0)-(ownedMap[a.id]>0?1:0))||(pkRarRank(b.rarity)-pkRarRank(a.rarity)));
    gridEl.innerHTML=list.slice(0,72).map(c=>{
      const cnt=+ownedMap[c.id]||0;
      return '<button type="button" class="pk-bcard'+(cnt?'':' unowned')+'" data-pk="inspect" data-pk-id="'+bgEsc(c.id)+'">'
        +(cnt?'<span class="pk-bcard-cnt">×'+cnt+'</span>':'<span class="pk-bcard-lock">🔒 LOCKED</span>')
        +pkCard3dHtml(c,{tilt:false})
        +'<small style="font-size:10px;font-weight:850;color:#cbd5e1;text-align:center;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+bgEsc(c.name)+'</small>'
      +'</button>';
    }).join("")||'<p class="idg-small" style="grid-column:1/-1;text-align:center">No matching cards.</p>';
    return;
  }
  if(t.dataset&&t.dataset.pkRip&&pkRipState&&pkRipState.stage==="crimp"){
    pkUpdateSliceProgress(+t.value||0);
  }
},true);

CHIF.input.onClick(["data-pk"],async e=>{
  const btn=e.target.closest("[data-pk]");
  if(!btn)return;
  const a=btn.dataset.pk;
  if((a==="rules-close"||a==="inspect-close"||a==="rewards-close")&&btn.classList.contains("idg-modal")&&e.target!==btn)return;
  e.preventDefault();e.stopImmediatePropagation();
  pkErr="";
  try{
    if(a==="rules-open"){pkRulesOpen=true;window.CHIF_SFX?.play("modal");pkRender();return}
    if(a==="rules-close"){pkRulesOpen=false;pkRender();return}
    if(a==="rewards-open"){pkRewardsOpen=true;window.CHIF_SFX?.play("modal");pkRender();return}
    if(a==="rewards-close"){pkRewardsOpen=false;pkRender();return}
    if(a==="tog-claimed"){pkShowClaimedRew=!pkShowClaimedRew;pkRender();return}
    if(a==="claim-daily"){await pkClaimDailyCoins();return}
    if(a==="claim-rew"){await pkClaimReward(btn.dataset.v);return}
    if(a==="inspect-close"){pkInspectCard=null;pkInspectLocked=false;pkInspectBattle=null;pkRender();return}
    if(a==="inspect-to-packs"){pkInspectCard=null;pkInspectLocked=false;pkInspectBattle=null;pkScreen="hub";pkTab="packs";pkRender();return}
    if(a==="inspect-to-trade"){pkInspectCard=null;pkInspectLocked=false;pkInspectBattle=null;pkScreen="hub";pkTab="trade";pkRender();return}
    if(a==="inspect-play-hand"){
      const hi=+btn.dataset.i;
      pkInspectCard=null;pkInspectLocked=false;pkInspectBattle=null;pkBattleSelHand=-1;
      const onB=(pkScreen==="on-battle"&&pkRoom);
      if(onB)await pkOnSendAction({type:"play",handIdx:hi,slot:-1});
      else if(pkBattle){pkBattlePlayHandCard(pkBattle,0,hi,-1);pkRender()}
      return;
    }
    if(a==="inspect"){
      const id=btn.dataset.pkId;
      if(id){
        const def=pkGetCardDef(id);
        const ownedCnt=+H.chifAcctData.cards?.[id]||0;
        const fromBattle=(btn.dataset.pkCtx==="battle");
        pkInspectCard=def;
        pkInspectLocked=(!fromBattle&&ownedCnt<=0);
        pkInspectBattle=null;
        if(fromBattle&&btn.dataset.pkSide!==undefined){
          const onB=(pkScreen==="on-battle"&&pkRoom);
          const B=onB?pkOnState:pkBattle;
          const myIdx=onB?Math.max(0,(B?.sides||[]).findIndex(s=>s.id===H.uid)):0;
          const sIdx=+btn.dataset.pkSide,slIdx=+btn.dataset.pkSlot;
          const side=B?.sides?.[sIdx];
          const mon=(slIdx===-1)?side?.active:side?.bench?.[slIdx];
          if(mon)pkInspectBattle={mon,slot:slIdx,isOpp:(sIdx!==myIdx)};
        }
        window.CHIF_SFX?.play(pkInspectLocked?"soft":"pkFlip");
        pkRender();
      }
      return;
    }
    if(a==="home"){
      if(pkRoom&&!(await CHIF.ui.confirm(pkHost?"Close this Pokémon TCG room?":"Leave this battle room?")))return;
      if(pkRoom){await pkOnLeave();return}
      pkStopAll();
      if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();else location.reload();
      return;
    }
    if(a==="back"){
      if(pkScreen==="pack-pick"){pkCarouselSet=null;pkScreen="hub";pkTab="packs";pkRender();return}
      if(pkScreen==="rip"){pkRipState=null;pkScreen="hub";pkTab="packs";pkRender();return}
      if(pkScreen==="battle"){
        if(pkBattle&&pkBattle.phase==="playing"&&!(await CHIF.ui.confirm("Exit this Pokémon TCG battle?")))return;
        pkStopTimers();pkBattle=null;pkScreen="hub";pkTab="battle";pkRender();return;
      }
      if(pkScreen==="on-create"||pkScreen==="on-join"){pkScreen="hub";pkTab="battle";pkRender();return}
      if(pkScreen==="tr-create"||pkScreen==="tr-join"){pkScreen="hub";pkTab="trade";pkRender();return}
      if(pkRoom){
        if(!(await CHIF.ui.confirm(pkHost?"Close this Pokémon TCG room?":"Leave this room?")))return;
        await pkOnLeave();return;
      }
      pkStopAll();
      if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();else pkReturnCardsHub();
      return;
    }
    if(a==="back-hub"){pkStopTimers();pkBattle=null;pkScreen="hub";pkTab="battle";pkRender();return}
    if(a==="tab"){
      pkScreen="hub";pkCarouselSet=null;
      pkTab=btn.dataset.v||"packs";
      window.CHIF_SFX?.play("soft");
      pkRender();return;
    }
    if(a==="v-flt"){pkVaultFilter=btn.dataset.v||"all";pkRender();return}
    if(a==="discover-sets"){await pkDiscoverLiveSets();return}
    if(a==="pick-pack"){await pkOpenPackCarousel(btn.dataset.v||"B4a");return}
    if(a==="car-step"){
      pkCarouselIdx=(pkCarouselIdx+(+btn.dataset.d||1)+8)%8;
      pkCarouselFlip=false;window.CHIF_SFX?.play("soft");pkRender();return;
    }
    if(a==="car-flip"){pkCarouselFlip=!pkCarouselFlip;window.CHIF_SFX?.play("pkFlip");pkRender();return}
    if(a==="b-set"){pkBinderSet=btn.dataset.v||"all";pkRender();return}
    if(a==="b-rar"){pkBinderRar=btn.dataset.v||"all";pkRender();return}

    if(a==="use-free-pack"){await pkStartOpenPacks(btn.dataset.v||"B4a",1,true);return}
    if(a==="buy-pack"){await pkStartOpenPacks(btn.dataset.v||"B4a",1);return}
    if(a==="buy-box"){await pkStartOpenPacks(btn.dataset.v||"B4a",5);return}
    if(a==="rip-instant"&&pkRipState&&pkRipState.stage==="crimp"){pkUpdateSliceProgress(100);return}
    if(a==="rip-skip"&&pkRipState&&pkRipState.stage==="reveal"){pkRipState.stage="summary";window.CHIF_SFX?.play("coin");pkRender();return}
    if(a==="rip-next"&&pkRipState&&pkRipState.stage==="reveal"){pkSwipeLaunchCard(1,-0.15);return}
    if(a==="rip-more-box"&&pkRipState&&pkRipState.packsLeft>0){
      const nxt=pkRollPackCards(pkRipState.pool||PK_CATALOG,pkRipState.packsLeft===1);
      pkRipState.curCards=nxt.cards;pkRipState.isGodPack=nxt.isGod;pkRipState.packsLeft--;
      pkRipState.stage="crimp";pkRipState.revealIdx=0;pkRipState.ripPct=0;
      await pkSavePulledCards(nxt.cards);
      pkRender();return;
    }
    if(a==="rip-done"){pkRipState=null;pkScreen="hub";pkTab="packs";pkRender();return}

    if(a==="deck-auto"){
      await chifAcctPersist({deck:pkAutoBuildDeck()});
      catShowToast("⚡ Built your strongest 20-card deck!");
      pkRender();return;
    }
    if(a==="deck-reset"){
      await chifAcctPersist({deck:[...PK_STARTER_DECK]});
      catShowToast("🃏 Reset to Starter Deck!");
      pkRender();return;
    }
    if(a==="deck-tog"){
      const id=btn.dataset.pkId;if(!id)return;
      const cur=[...pkGetActiveDeckIds()];
      const cnt=cur.filter(x=>x===id).length;
      if(cnt>=2){
        const next=cur.filter(x=>x!==id);
        await chifAcctPersist({deck:next});
      }else{
        if(cur.length>=20)cur.pop();
        cur.push(id);
        await chifAcctPersist({deck:cur});
      }
      window.CHIF_SFX?.play("soft");
      pkRender();return;
    }

    if(a==="solo-start"){pkStartSoloBattle();return}
    if(a==="hostform"){H.resetInlineProfile();pkScreen="on-create";pkRender();return}
    if(a==="joinform"){H.resetInlineProfile();pkJoinCode="";pkScreen="on-join";pkRender();return}
    if(a==="make"){await pkOnCreate("battle");return}
    if(a==="tr-hostform"){H.resetInlineProfile();pkScreen="tr-create";pkRender();return}
    if(a==="tr-joinform"){H.resetInlineProfile();pkJoinCode="";pkScreen="tr-join";pkRender();return}
    if(a==="tr-make"){await pkOnCreate("trade");return}
    if(a==="join"){await pkOnJoin();return}
    if(a==="wonder-go"){const id=btn.dataset.pkId;if(id)await pkDoWonderTrade(id);return}
    if(a==="npc-trade"){const did=btn.dataset.v,cid=btn.dataset.pkId;if(did&&cid)await pkDoNpcTrade(did,cid);return}
    if(a==="tr-dismiss-banner"){pkTradeLastBanner=null;if(pkRoom)await pkOnSendAction({type:"tr-reset"});pkRender();return}
    if(a==="tr-add"){
      const id=btn.dataset.pkId;if(!id||!pkRoom)return;
      const cur=Array.isArray(pkOnState.offers?.[H.uid])?[...pkOnState.offers[H.uid]]:[...pkTradeMyOffer];
      if(cur.length>=3||pkOnState.locks?.[H.uid])return;
      const d=pkGetCardDef(id);
      cur.push({id:d.id,name:d.name,setId:d.setId||"A1",type:d.type||"Colorless",stage:d.stage||0,hp:d.hp||80,retreat:d.retreat||1,rarity:d.rarity||"common",ex:Boolean(d.ex),ico:d.ico||"⭐",img:d.img||"",attacks:d.attacks||[{name:"Tackle",cost:1,dmg:30}]});
      pkTradeMyOffer=cur;
      window.CHIF_SFX?.play("soft");
      await pkOnSendAction({type:"tr-offer",cards:cur});
      return;
    }
    if(a==="tr-rm-idx"){
      const i=+btn.dataset.i;if(!pkRoom||pkOnState.locks?.[H.uid])return;
      const cur=Array.isArray(pkOnState.offers?.[H.uid])?[...pkOnState.offers[H.uid]]:[...pkTradeMyOffer];
      if(i>=0&&i<cur.length)cur.splice(i,1);
      pkTradeMyOffer=cur;
      window.CHIF_SFX?.play("soft");
      await pkOnSendAction({type:"tr-offer",cards:cur});
      return;
    }
    if(a==="tr-lock"){if(pkRoom){window.CHIF_SFX?.play("pkFlip");await pkOnSendAction({type:"tr-lock"})}return}
    if(a==="tr-confirm"){if(pkRoom){window.CHIF_SFX?.play("coin");await pkOnSendAction({type:"tr-confirm"})}return}
    if(a==="on-leave"){await pkOnLeave();return}
    if(a==="on-bmode"){if(pkHost&&pkRoom)await update(pkR("meta"),{battleMode:btn.dataset.v==="sealed"?"sealed":"deck"});return}
    if(a==="on-start"){await pkHostStartOnlineBattle();return}
    if(a==="on-tolobby"){if(pkHost&&pkRoom)await update(pkR("cgState"),{phase:"waiting"});return}

    const isOnline=(pkScreen==="on-battle"&&pkRoom);
    if(a==="energy-pick"){pkEnergyPending=!pkEnergyPending;pkSwapMode=false;pkBattleSelHand=-1;pkRender();return}
    if(a==="retreat-tog"){pkSwapMode=!pkSwapMode;pkEnergyPending=false;pkBattleSelHand=-1;pkRender();return}
    if(a==="attach-en"){
      const slot=+btn.dataset.v;pkEnergyPending=false;
      if(isOnline)await pkOnSendAction({type:"energy",slot});
      else if(pkBattle){pkBattleAttachEnergy(pkBattle,0,slot);pkRender()}
      return;
    }
    if(a==="retreat-to"){
      const bIdx=+btn.dataset.v;pkSwapMode=false;
      if(isOnline)await pkOnSendAction({type:"retreat",benchIdx:bIdx});
      else if(pkBattle){pkBattleRetreat(pkBattle,0,bIdx);pkRender()}
      return;
    }
    const openHandInspect=(idx)=>{
      const B=isOnline?pkOnState:pkBattle;
      const myIdx=isOnline?Math.max(0,(B?.sides||[]).findIndex(s=>s.id===H.uid)):0;
      const side=B?.sides?.[myIdx];
      const item=side?.hand?.[idx];
      if(!item)return;
      const d=pkGetCardDef(item.id);
      const isTurn=(B?.phase==="playing"&&B.turn===myIdx&&!pkPreAtk);
      const canPlay=isTurn&&(d.type==="Trainer"||((d.stage||0)===0&&(side.bench?.length||0)<3)||((d.stage||0)>0&&((side.active?.name===d.evolvesFrom)||(side.bench||[]).some(m=>m.name===d.evolvesFrom))));
      pkInspectCard=d;pkInspectLocked=false;
      pkInspectBattle={fromHand:true,handIdx:idx,canPlay};
      window.CHIF_SFX?.play("pkFlip");
      pkRender();
    };
    if(a==="hand-zoom"){openHandInspect(+btn.dataset.i);return}
    if(a==="hand-tap"){
      const i=+btn.dataset.i;
      const B=isOnline?pkOnState:pkBattle;
      const myIdx=isOnline?Math.max(0,(B?.sides||[]).findIndex(s=>s.id===H.uid)):0;
      const isTurn=(B?.phase==="playing"&&B.turn===myIdx&&!pkPreAtk);
      // While waiting for opponent OR tapping an already-selected card -> open big zoom card!
      if(!isTurn||pkBattleSelHand===i){openHandInspect(i);return}
      pkBattleSelHand=i;
      pkEnergyPending=false;pkSwapMode=false;
      window.CHIF_SFX?.play("soft");
      pkRender();return;
    }
    if(a==="hand-inspect"){openHandInspect(pkBattleSelHand);return}
    if(a==="hand-play"||a==="play-target"){
      const hi=pkBattleSelHand;if(hi<0)return;
      const slot=(a==="play-target")?(+btn.dataset.v):-1;
      pkBattleSelHand=-1;
      if(isOnline)await pkOnSendAction({type:"play",handIdx:hi,slot});
      else if(pkBattle){pkBattlePlayHandCard(pkBattle,0,hi,slot);pkRender()}
      return;
    }
    if(a==="atk"){
      if(pkPreAtk)return;
      const ai=+btn.dataset.i;pkBattleSelHand=-1;pkEnergyPending=false;pkSwapMode=false;
      if(isOnline){
        const myIdx=Math.max(0,(pkOnState?.sides||[]).findIndex(s=>s.id===H.uid));
        const actMon=pkOnState?.sides?.[myIdx]?.active;
        const atk=actMon?.attacks?.[ai];
        if(actMon&&atk){
          pkPreAtk={actorSide:myIdx,type:actMon.type||"Colorless",atkName:atk.name,isUp:true};
          pkLocalCastSide=myIdx;
          window.CHIF_SFX?.play("pkCharge",actMon.type||"Colorless");
          pkRender();
          pkPreAtkTimer=setTimeout(async()=>{
            pkPreAtk=null;pkPreAtkTimer=null;
            await pkOnSendAction({type:"attack",atkIdx:ai});
            pkRender();
          },500);
        }else{
          await pkOnSendAction({type:"attack",atkIdx:ai});
        }
        return;
      }
      if(pkBattle){
        const actMon=pkBattle.sides[0]?.active;
        const atk=actMon?.attacks?.[ai];
        if(!actMon||!atk||(actMon.energy?.length||0)<(atk.cost||1))return;
        pkPreAtk={actorSide:0,type:actMon.type||"Colorless",atkName:atk.name,isUp:true};
        window.CHIF_SFX?.play("pkCharge",actMon.type||"Colorless");
        pkRender();
        pkPreAtkTimer=setTimeout(()=>{
          pkPreAtk=null;pkPreAtkTimer=null;
          if(!pkBattle||pkBattle.phase!=="playing")return;
          pkBattleAttack(pkBattle,0,ai);
          if(pkBattle.phase==="finished"&&pkBattle.winnerIdx===0){
            chifAcctPersist({battlesWon:(+H.chifAcctData.battlesWon||0)+1});
            pkAwardDailyAiCoin();
          }
          pkRender();
          if(pkBattle.phase==="playing"&&pkBattle.turn===1)pkAiTimer=setTimeout(pkRunSoloAiTurn,920);
        },540);
      }
      return;
    }
    if(a==="end-turn"){
      pkBattleSelHand=-1;pkEnergyPending=false;pkSwapMode=false;
      if(isOnline){await pkOnSendAction({type:"end"});return}
      if(pkBattle){
        pkBattle.log="⏭️ You ended your turn.";
        pkBattleEndTurn(pkBattle);pkRender();
        if(pkBattle.phase==="playing"&&pkBattle.turn===1)pkAiTimer=setTimeout(pkRunSoloAiTurn,850);
      }
      return;
    }
  }catch(err){
    pkErr=err?.message||String(err);
    pkRender();
  }
},true);


// ============================================================================
// POKÉMON TCG POCKET TACTILE HARD-SWIPE / FLICK STACK ENGINE (v103)
// Gentle move = 3D Holo Tilt · Hard drag or flick = Fly card away for next!
// ============================================================================
var pkSwipeDrag=null,pkSwipeLock=false;

function pkAdvanceRevealNow(){
  if(!pkRipState||pkRipState.stage!=="reveal")return;
  if(pkRipState.revealIdx<pkRipState.curCards.length-1){
    pkRipState.revealIdx++;
    const rc=pkRipState.curCards[pkRipState.revealIdx]?.rarity;
    pkPlayRevealSfx(rc,pkRipState.isGodPack);
  }else{
    pkRipState.stage="summary";
    window.CHIF_SFX?.play("coin");
  }
  pkSwipeLock=false;
  pkRender();
}

function pkSwipeLaunchCard(dirX=1,dirY=-0.12){
  if(pkSwipeLock||!pkRipState||pkRipState.stage!=="reveal")return;
  pkSwipeLock=true;
  pkPlaySfx("pkSwipe");
  const topEl=document.querySelector("[data-pk-swipe-card]");
  if(!topEl){pkAdvanceRevealNow();return}
  const deckEl=topEl.closest(".pk-swipe-deck");
  const under1=deckEl?.querySelector("[data-pk-under1]");
  if(under1){under1.style.transform="";under1.style.opacity=""}
  if(deckEl)deckEl.classList.add("promoting");
  topEl.classList.remove("swiping","spring-back");
  topEl.classList.add("fly-out");
  const tx=(dirX===0?1:Math.sign(dirX))*Math.max(window.innerWidth*1.02,450);
  const ty=dirY*360;
  const rot=(dirX===0?1:Math.sign(dirX))*34;
  topEl.style.transform="translate3d("+tx.toFixed(0)+"px,"+ty.toFixed(0)+"px,0) rotate("+rot+"deg) scale(.92)";
  topEl.style.opacity="0";
  setTimeout(()=>pkAdvanceRevealNow(),195);
}

document.addEventListener("pointerdown",e=>{
  if(e.pointerType==="mouse"&&e.button!==0)return;
  if(pkSwipeLock||!pkRipState||pkRipState.stage!=="reveal")return;
  const topEl=e.target.closest?.("[data-pk-swipe-card]");
  if(!topEl)return;
  if(e.pointerType==="mouse")e.preventDefault();
  try{topEl.setPointerCapture?.(e.pointerId);}catch(_){}
  const deckEl=topEl.closest(".pk-swipe-deck");
  pkSwipeDrag={
    el:topEl,
    under1:deckEl?.querySelector("[data-pk-under1]")||null,
    card3d:topEl.querySelector(".pk-card3d"),
    sx:e.clientX,sy:e.clientY,
    lx:e.clientX,ly:e.clientY,
    t0:performance.now(),lt:performance.now(),
    vx:0,vy:0,dragging:false
  };
},{passive:false});

document.addEventListener("pointermove",e=>{
  const d=pkSwipeDrag;if(!d)return;
  const dx=e.clientX-d.sx,dy=e.clientY-d.sy;
  const now=performance.now();
  const dt=Math.max(8,now-d.lt);
  d.vx=(e.clientX-d.lx)/dt;
  d.vy=(e.clientY-d.ly)/dt;
  d.lx=e.clientX;d.ly=e.clientY;d.lt=now;
  // Tight 14px deadzone for buttery flick-swiping while gentle touches preserve 3D holo tilt
  if(!d.dragging&&(Math.abs(dx)>14||dy<-22)){
    d.dragging=true;
    d.el.classList.remove("spring-back");
    d.el.classList.add("swiping");
  }
  if(d.dragging){
    const dist=Math.hypot(dx,dy);
    const prog=Math.min(1,dist/165);
    const rot=Math.max(-26,Math.min(26,dx*0.105));
    const fade=Math.max(0.42,1-dist/440);
    d.el.style.transform="translate3d("+dx.toFixed(1)+"px,"+(dy*0.58).toFixed(1)+"px,0) rotate("+rot.toFixed(1)+"deg) scale("+(1-prog*0.03).toFixed(3)+")";
    d.el.style.opacity=fade.toFixed(2);
    // Smoothly lift & promote the next card underneath in real time!
    if(d.under1){
      const ux=(6*(1-prog)).toFixed(1);
      const uy=(7*(1-prog)).toFixed(1);
      const us=(0.96+0.04*prog).toFixed(3);
      d.under1.style.transition="none";
      d.under1.style.transform="translate3d("+ux+"px,"+uy+"px,0) scale("+us+")";
    }
    if(d.card3d)pkApplyTilt(d.card3d,e.clientX,e.clientY);
  }
},{passive:true});

function pkSwipeRelease(){
  const d=pkSwipeDrag;if(!d)return;
  pkSwipeDrag=null;
  if(!d.dragging)return;
  const dx=d.lx-d.sx,dy=d.ly-d.sy;
  const dist=Math.hypot(dx,dy);
  const speed=Math.hypot(d.vx,d.vy);
  const hardSwipe=(Math.abs(dx)>68)||(dy<-72)||(speed>0.38&&dist>24);
  if(hardSwipe){
    const dirX=Math.abs(dx)>14?Math.sign(dx):(d.vx>=0?1:-1);
    const dirY=dy<-34?-0.78:(dy/Math.max(110,Math.abs(dx)));
    pkSwipeLaunchCard(dirX,dirY);
  }else{
    d.el.classList.remove("swiping");
    d.el.classList.add("spring-back");
    d.el.style.transform="translate3d(0,0,0) rotate(0deg) scale(1)";
    d.el.style.opacity="1";
    if(d.under1){
      d.under1.style.transition="";
      d.under1.style.transform="";
    }
    if(d.card3d)pkResetTilt(d.card3d);
  }
}
document.addEventListener("pointerup",pkSwipeRelease,{passive:true});
document.addEventListener("pointercancel",pkSwipeRelease,{passive:true});


// ============================================================================

  return {
    id: "pokemontcg",
    kind: "pk",
    title: "Pokémon TCG",
    open: pkOpenGame,
    onSync: async (code, isHost) => { pkRoom = code; pkHost = isHost; return pkOnSync(code, isHost); },
    stopAll: pkStopAll,
    render: pkRender,
    getScreen: () => pkScreen,
    getRoom: () => pkRoom,
    isHost: () => pkHost,
    awardWinnerCard: pkAwardWinnerCard,
    getOfflineActivity: () => pkScreen ? { status: "offline_game", gameName: "Pokémon TCG", room: "" } : null,
    extractTournamentResult: (ctx, h) => {
      if(pkRoom && pkOnState?.phase === "finished" && pkOnState.winnerIdx >= 0){
        const wSide = pkOnState.sides?.[pkOnState.winnerIdx];
        const wNm = wSide?.name || pkOnPlayers?.[wSide?.id]?.name || "";
        const ord = h.normL([wNm, ...(pkOnState.sides || []).map(s => s?.name || pkOnPlayers?.[s?.id]?.name)]);
        return { sig: "pk:" + pkRoom + ":" + (pkOnState.evSeq || 0), rankedNames: ord, winnerName: wNm, winTeam: h.eval2v2W(wNm), draw: false };
      }
      return null;
    }
  };

}
