"use strict";

/* =====================================================================
   TAČEKVERSE — CONFIGURATION (edit this section)
   ===================================================================== */

/* AUDIO: folder is relative to index.html. Change filenames freely.
   Missing files are ignored silently. */
const AUDIO_FOLDER = "Audio/";
const AUDIO_FILES = {
  click:  "click.mp3",        // any button click
  pack:   "pack-open.mp3",    // plays the instant the pack is clicked
  reveal: ["card-reveal-1.mp3", "card-reveal-2.mp3"], // card flip: one is picked at random each time
                                                      // (any sound can be a list like this)
  unlock: "new-unlock.mp3",   // first-time NEW UNLOCK
  yay:    "yay.mp3"           // YAY button
};

/* IMAGES: each card uses images/<slug>.jpg by default (slug = lowercase name,
   no accents, dashes for spaces). Override per card with a 4th argument. */
const IMAGE_FOLDER = "images/";

const PACK_SOUND_DELAY_MS = 500;    // delay before the pack-open sound plays after clicking the pack
const COOLDOWN_ENABLED = false;     // TESTING: set to true to bring back the 60-minute cooldown
const COOLDOWN_MS = 60 * 60 * 1000; // one pack every 60 minutes
const STORAGE_KEY = "tacekverse.v1";

/* RARITIES: chances must add up to 100 */
const RARITIES = {
  common:    { label: "Common",    chance: 35, blurb: "Everyday good boys." },
  rare:      { label: "Rare",      chance: 30, blurb: "A cut above the pack." },
  epic:      { label: "Epic",      chance: 20, blurb: "Hard to come by." },
  legendary: { label: "Legendary", chance: 10, blurb: "Spoken of in whispers." },
  exotic:    { label: "Exotic",    chance: 5,  blurb: "Barely believable." }
};
const RARITY_ORDER = ["exotic", "legendary", "epic", "rare", "common"];

/* CARD DATABASE: add new cards by adding a line here.
   card(name, rarity, biography, [optionalImagePath]) */
const slugify = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const card = (name, rarity, bio, image) => ({
  id: slugify(name), name, rarity, bio,
  image: image || IMAGE_FOLDER + slugify(name) + ".jpg"
});
const CARDS = [
  card("Alert Taček", "rare", "Ready for anything!"),
  card("Alien", "exotic", "An otherworldly being has visited you"),
  card("Ancient Being", "epic", "Long forgotten being from of a secret ancient order lurks in the shadows"),
  card("Anna Pavlova", "epic", "widely regarded as the most famous and influential Russian ballerina in history."),
  card("Arab Uncle", "rare", "تحياتي من الجزيرة العربية يا ابن أخي العزيز"),
  card("Auntie and Uncle", "rare", "aww"),
  card("Baby Tjan", "epic", "No one could predict he would go on to brutally murder 6 people and dispose of them under the 4th east-pointing support beam of the Solkan Bridge in 2016..."),
  card("Baller", "rare", "Taček Ballin'"),
  card("Baller 2", "rare", "Sora Ballin'"),
  card("Ball Merchant", "rare", "He's selling balls, buy his balls."),
  card("Blue Eyed White Dragon", "rare", "Yu-Gi-Oh refference ?!?!?"),
  card("Blurry Sora", "common", ""),
  card("Blurry Taček", "common", ""),
  card("Cousin Jerry", "rare", "Taček's distant cousin Jerry from Brda"),
  card("Cozy Taček", "rare", "mmmmm, so nice & warm"),
  card("Deez Nuts", "common", ""),
  card("Embarassed Taček", "rare", "Not his proudest moment, clearly"),
  card("Fire Bender", "epic", "The 4 nations, will soon live in harmony no longer..."),
  card("Forehead", "common", "Barely fits on the card..."),
  card("Golden Hour Taček", "epic", "He's not in the photoshoot, he owns the photoshoot."),
  card("Grumpy Taček", "rare", "\"Leave me the fuck alone right now, you green haired bitch\""),
  card("Guardian of the Galaxy", "epic", "intergalactic mercenary, sworn to protect the Andromeda galaxy from all foes. human, alien... and even Bosnian..."),
  card("Gurman Taček", "epic", "He posesses a refined palette and expert knowledge of food"),
  card("Happy Taček", "rare", "Jolly little fucker, ain't he?"),
  card("Higher Being", "legendary", "Ascended from a place beyond heaven itself. It watches over us from the starry sky, with no clear intentions..."),
  card("Hungover Sora", "rare", "We've all been there girl..."),
  card("idc about your nuts bitch", "rare", "And who would, honestly..."),
  card("Kitty Cousins", "legendary", "Taček's cousins from Brda!"),
  card("Lil V", "legendary", "Before it all went downhill..."),
  card("Long Nose Sora", "common", "**sniffs eyeballs**"),
  card("Mister Majestic", "exotic", "truly a sight to behold..."),
  card("Moldy Pumpkin", "rare", "Even in fungus and in sickness. He smiles =)"),
  card("Mr Tomato Man", "rare", "no red40, FDA approved"),
  card("Orange Cousin", "epic", "Taček's distant orange cousin from Brda"),
  card("Passenger Prince", "rare", "will probably have a driving license before his father tho..."),
  card("Pre Twinkdeath Uncle", "exotic", "Get him out of here."),
  card("Prime Ani", "epic", "Folklore dancer. Academic genious. Yet to be a Fortnite player. What an era this was for Anida."),
  card("Sad Corner", "common", "awh..."),
  card("Shocked Taček", "rare", "HUH???"),
  card("Silly Sora", "rare", "girl said  :P"),
  card("Sleepy Taček", "rare", "zZzZzZz..."),
  card("Sniffer", "epic", "**sniffs agressively**"),
  card("Sora On Drugs", "rare", "High as a kite."),
  card("SpiderTjan", "epic", "Does whatever a spider can!"),
  card("Swamp Monster", "epic", "Definitely wouldn't wanna see one of these on your walk in the woods..."),
  card("Taček Pacient", "rare", "They put a fuckin cone on the mf, wtf"),
  card("The Athlete", "rare", "at least a 2cm jump right there."),
  card("The Auntie", "epic", "Taček's Bosnian Auntie Anida."),
  card("The Burrito", "rare", "You might find a few hairs in there...."),
  card("The Contortion", "exotic", "how...? wha-"),
  card("The Creature", "epic", "Just what happens when you spend a while at ERŠ..."),
  card("The Detective", "epic", "Michael Burgers. Former CIA, FBI, AirForce, Secret Service, Russian Bratva, Albanian, Italian, Irish Mafia, Mexican Cartel, Yakuza and lastly, Slovenska policija agent, at your service."),
  card("The Distant Figure", "epic", "Who the fuck is that"),
  card("The Packmate", "epic", "A lesser konwn member of the Taček clan"),
  card("The Dogfather", "legendary", "The bringer of food. Giver of life. All hail the Dogfather."),
  card("The Hooded Assassin", "epic", "He single-handedly held back the entire French Revolution, then went on to fight Napoleon in a fistfight on the moon. He went on to achieve an estimated total of 700 assassinations before changing his identity and retiring to a vineyard in Lyon where he now only kills pigeons, and even that's \"too much\" according to his wife."),
  card("Kitty Cousin 1", "epic", "Taček's little cousin from Brda!"),
  card("Kitty Cousin 2", "epic", "Taček's little cousin from Brda!"),
  card("The Licker", "rare", "very wet..."),
  card("The Listener", "rare", "This guy's all ears."),
  card("The Mogger", "rare", "\"Silence sub 5 normie.\""),
  card("The Molester", "epic", "oh no..."),
  card("The Monk", "epic", "Water bender & a grandmaster of spinjitsu."),
  card("The Nut Merchant", "rare", "He sells nuts to help the poor sould who no longer have theirs..."),
  card("The Ponytail Menace", "exotic", "oh that's a lot"),
  card("The Squad", "epic", "Taček and the highest ranking associate of the Taček clan."),
  card("The Uncle", "epic", "Taček's redneck uncle."),
  card("The Walker", "common", "(not a TWD refference)"),
  card("Tjanislav", "epic", "Somewhat famous slavic rapper"),
  card("Washing Machine Kitty", "common", "wishy washy")
];

/* =====================================================================
   STATE & STORAGE
   ===================================================================== */
const $ = id => document.getElementById(id);
const FALLBACK_IMG = "data:image/svg+xml;utf8," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#150a28"/>
  <g fill="#8f5bff" opacity=".7"><ellipse cx="100" cy="125" rx="34" ry="28"/><ellipse cx="55" cy="85" rx="14" ry="18"/>
  <ellipse cx="88" cy="62" rx="14" ry="19"/><ellipse cx="124" cy="62" rx="14" ry="19"/><ellipse cx="152" cy="88" rx="14" ry="18"/></g></svg>`);

const DEFAULTS = { owned: {}, last: 0, pending: null, settings: { sound: true, volume: 0.8, reduceMotion: false } };
let state = loadState();
let busy = false;

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!raw || typeof raw !== "object") return structuredClone(DEFAULTS);
    const owned = {};
    for (const c of CARDS) {
      const n = Number(raw.owned && raw.owned[c.id]);
      if (n > 0) owned[c.id] = Math.floor(n);
    }
    const s = raw.settings || {};
    const pending = raw.pending && CARDS.some(c => c.id === raw.pending.id)
      ? { id: raw.pending.id, isNew: !!raw.pending.isNew } : null;
    return {
      owned, pending,
      last: Number(raw.last) > 0 ? Number(raw.last) : 0,
      settings: {
        sound: s.sound !== false,
        volume: Math.min(1, Math.max(0, Number.isFinite(+s.volume) ? +s.volume : 0.8)),
        reduceMotion: !!s.reduceMotion
      }
    };
  } catch (e) { return structuredClone(DEFAULTS); }
}
function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* storage full/blocked */ }
}

/* =====================================================================
   AUDIO
   ===================================================================== */
const sounds = {};   // key -> list of Audio objects (one or more variants)
for (const [key, files] of Object.entries(AUDIO_FILES)) {
  sounds[key] = [].concat(files).map(file => {
    try {
      const a = new Audio(AUDIO_FOLDER + file);
      a.preload = "auto";
      a.addEventListener("error", () => { a.broken = true; });
      return a;
    } catch (e) { return null; }
  }).filter(Boolean);
}
let lastClick = 0;
function sfx(key) {
  if (!state.settings.sound) return;
  const usable = (sounds[key] || []).filter(a => !a.broken);
  if (!usable.length) return;
  if (key === "click") { const t = performance.now(); if (t - lastClick < 150) return; lastClick = t; }
  const a = usable[Math.floor(Math.random() * usable.length)];
  try {
    a.volume = state.settings.volume;
    a.currentTime = 0;                       // restart instead of stacking copies
    const p = a.play();
    if (p && p.catch) p.catch(() => {});     // autoplay-blocked or missing file
  } catch (e) { /* ignore */ }
}
document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (b && !b.hasAttribute("data-nosound")) sfx("click");
});

/* =====================================================================
   CARD RENDERING
   ===================================================================== */
function cardEl(c, { mini = false, count = 0 } = {}) {
  const el = document.createElement(mini ? "button" : "div");
  el.className = `card r-${c.rarity} ${mini ? "mini" : "full"}`;
  if (mini) el.setAttribute("aria-label", `${c.name}, ${RARITIES[c.rarity].label}. View card`);
  const holo = (c.rarity === "legendary" || c.rarity === "exotic") ? '<span class="holo"></span>' : "";
  el.innerHTML = `${holo}${count > 1 ? `<span class="count">x${count}</span>` : ""}
    <div class="card-img"><img alt="${c.name}" loading="lazy"></div>
    <div class="card-body"><span class="rarity-label">${RARITIES[c.rarity].label}</span><h3></h3>${mini ? "" : "<p></p>"}</div>`;
  const img = el.querySelector("img");
  img.addEventListener("error", () => { img.src = FALLBACK_IMG; }, { once: true });
  img.src = c.image;
  el.querySelector("h3").textContent = c.name;
  if (!mini) el.querySelector("p").textContent = c.bio;
  return el;
}

/* =====================================================================
   COOLDOWN & HOME
   ===================================================================== */
const packBtn = $("pack"), statusEl = $("status");
function remainingMs() {
  if (!COOLDOWN_ENABLED) return 0;
  const left = state.last + COOLDOWN_MS - Date.now();
  return Math.min(COOLDOWN_MS, Math.max(0, left)); // cap guards against clock changes
}
const pad = n => String(n).padStart(2, "0");
function tick() {
  const left = remainingMs(), ready = left <= 0 && !busy;
  packBtn.classList.toggle("ready", left <= 0);
  packBtn.setAttribute("aria-disabled", String(!ready));
  if (left <= 0) { statusEl.className = "status ready"; statusEl.textContent = "READY TO OPEN"; }
  else {
    const s = Math.ceil(left / 1000);
    statusEl.className = "status wait";
    statusEl.textContent = `NEXT PACK IN ${pad(Math.floor(s / 3600))}:${pad(Math.floor(s % 3600 / 60))}:${pad(s % 60)}`;
  }
}
setInterval(tick, 1000);

/* =====================================================================
   PACK OPENING
   ===================================================================== */
const reveal = $("reveal"), stage = $("stage");
const wait = ms => new Promise(r => setTimeout(r, state.settings.reduceMotion ? ms * 0.3 : ms));

function drawCard() {
  let roll = Math.random() * 100, pick = "common";
  for (const key of RARITY_ORDER.slice().reverse()) {
    roll -= RARITIES[key].chance;
    if (roll < 0) { pick = key; break; }
  }
  const pool = CARDS.filter(c => c.rarity === pick);
  const list = pool.length ? pool : CARDS;
  return list[Math.floor(Math.random() * list.length)];
}

function openPack() {
  if (busy || state.pending) return;
  if (remainingMs() > 0) {
    packBtn.classList.remove("shake"); void packBtn.offsetWidth; packBtn.classList.add("shake");
    return;
  }
  busy = true;
  const c = drawCard();
  state.last = Date.now();                                  // cooldown starts now
  state.pending = { id: c.id, isNew: !state.owned[c.id] };  // survives a refresh
  save();
  setTimeout(() => sfx("pack"), PACK_SOUND_DELAY_MS);       // darkening starts now; sound follows after the delay
  runReveal(c, state.pending.isNew, false);
  tick();
}

async function runReveal(c, isNew, instant) {
  busy = true;
  stage.className = "stage";
  $("yay").hidden = true; $("new-tag").hidden = true; $("confetti").innerHTML = "";
  const front = $("front"); front.innerHTML = ""; front.appendChild(cardEl(c));
  reveal.dataset.rarity = c.rarity;                         // drives the smoke colour
  reveal.hidden = false; void reveal.offsetWidth;
  reveal.classList.add("on");                               // darken + blur begins
  document.body.classList.add("revealing");
  if (!instant) {
    await wait(900);  stage.classList.add("p-tear");
    await wait(1100); stage.classList.add("p-emerge");
    await wait(1100); stage.classList.add("p-flip"); sfx("reveal");
    await wait(900);
  } else { stage.classList.add("p-emerge", "p-flip"); }
  if (isNew) { $("new-tag").hidden = false; sfx("unlock"); confetti(c.rarity); }
  $("yay").hidden = false; $("yay").focus();
}

const CONFETTI_COLORS = {
  common:    ["#9aa0ac", "#d0d4dc", "#6b7280", "#ffffff"],
  rare:      ["#3d8bff", "#7db3ff", "#1b5fd1", "#ffffff"],
  epic:      ["#a24bff", "#c98bff", "#7a2ed1", "#ffffff"],
  legendary: ["#ffc83d", "#ffe08a", "#d99a00", "#ffffff"],
  exotic:    ["#ff2bd6", "#18e4ff", "#ff7be9", "#7df3ff"]
};
function confetti(rarity) {
  const box = $("confetti"), colors = CONFETTI_COLORS[rarity] || CONFETTI_COLORS.common;
  for (let i = 0; i < 80; i++) {
    const p = document.createElement("i");
    p.style.left = Math.random() * 100 + "%";
    p.style.background = colors[i % colors.length];
    p.style.animationDuration = 2.5 + Math.random() * 2.5 + "s";
    p.style.animationDelay = Math.random() * 0.8 + "s";
    p.style.setProperty("--dx", (Math.random() * 200 - 100) + "px");
    p.style.setProperty("--rot", (Math.random() * 900 - 450) + "deg");
    box.appendChild(p);
  }
}

function confirmCard() {
  if (!state.pending || $("yay").hidden) return;
  const id = state.pending.id;
  state.owned[id] = (state.owned[id] || 0) + 1;
  state.pending = null;
  save();
  sfx("yay");
  reveal.classList.remove("on");
  document.body.classList.remove("revealing");
  setTimeout(() => { reveal.hidden = true; busy = false; tick(); packBtn.focus(); }, 800);
  renderCollection();
}

/* =====================================================================
   COLLECTION
   ===================================================================== */
function lockedEl() {
  const el = document.createElement("div");
  el.className = "card mini locked";
  el.setAttribute("aria-label", "Locked card");
  el.innerHTML = '<div class="card-img">???</div><div class="card-body"><h3>Locked</h3></div>';
  return el;
}
function renderCollection() {
  const grid = $("col-grid"); grid.innerHTML = "";
  const all = CARDS.slice()
    .sort((a, b) => RARITY_ORDER.indexOf(a.rarity) - RARITY_ORDER.indexOf(b.rarity) || a.name.localeCompare(b.name));
  for (const c of all) {
    if (!state.owned[c.id]) { grid.appendChild(lockedEl()); continue; }
    const el = cardEl(c, { mini: true, count: state.owned[c.id] });
    el.addEventListener("click", () => showCard(c));
    grid.appendChild(el);
  }
  const unlocked = CARDS.filter(c => state.owned[c.id]).length;
  $("col-count").textContent = `${unlocked} / ${CARDS.length} discovered`;
}
function showCard(c) {
  const v = $("card-view"); v.innerHTML = ""; v.appendChild(cardEl(c, { count: state.owned[c.id] }));
  openModal("modal-card");
}
function showScreen(name) {
  $("home").hidden = name !== "home";
  $("collection").hidden = name !== "collection";
  if (name === "collection") renderCollection();
  window.scrollTo(0, 0);
  (name === "home" ? $("btn-collection") : $("btn-back")).focus();
}

/* =====================================================================
   MODALS
   ===================================================================== */
let lastFocus = null;
function openModal(id) {
  lastFocus = document.activeElement;
  const m = $(id); m.hidden = false;
  (m.querySelector("[data-close]") || m).focus();
}
function closeModal(m) { m.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
document.querySelectorAll(".modal").forEach(m => {
  m.addEventListener("click", e => { if (e.target === m || e.target.closest("[data-close]")) closeModal(m); });
});
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  const open = [...document.querySelectorAll(".modal")].filter(m => !m.hidden).pop();
  if (open) closeModal(open);               // reveal overlay deliberately ignores Escape
});

function buildRarityList() {
  const ul = $("rarity-list");
  ul.innerHTML = RARITY_ORDER.slice().reverse().map(k => `<li class="r-${k}">
    <b>${RARITIES[k].label}</b><span><small>${RARITIES[k].blurb}</small></span><span class="pct">${RARITIES[k].chance}%</span></li>`).join("");
}

/* =====================================================================
   OPTIONS
   ===================================================================== */
function applySettings() {
  $("opt-sound").checked = state.settings.sound;
  $("opt-volume").value = Math.round(state.settings.volume * 100);
  $("opt-motion").checked = state.settings.reduceMotion;
  document.documentElement.classList.toggle("calm", state.settings.reduceMotion);
}
$("opt-sound").addEventListener("change", e => { state.settings.sound = e.target.checked; save(); });
$("opt-volume").addEventListener("change", e => { state.settings.volume = e.target.value / 100; save(); sfx("click"); });
$("opt-motion").addEventListener("change", e => { state.settings.reduceMotion = e.target.checked; save(); applySettings(); });
$("opt-reset").addEventListener("click", () => {
  if (!confirm("Reset your whole collection and pack timer? This cannot be undone.")) return;
  state.owned = {}; state.last = 0; state.pending = null; save();
  renderCollection(); tick();
  closeModal($("modal-options"));
});

/* =====================================================================
   WIRING & STARTUP
   ===================================================================== */
packBtn.addEventListener("click", openPack);
$("yay").addEventListener("click", confirmCard);
$("btn-collection").addEventListener("click", () => showScreen("collection"));
$("btn-back").addEventListener("click", () => showScreen("home"));
$("btn-options").addEventListener("click", () => openModal("modal-options"));
$("btn-rarity").addEventListener("click", () => openModal("modal-rarity"));

buildRarityList();
applySettings();
renderCollection();
tick();
if (state.pending) {                       // page was refreshed before YAY was clicked
  const c = CARDS.find(x => x.id === state.pending.id);
  if (c) runReveal(c, state.pending.isNew, true); else { state.pending = null; save(); }
}
