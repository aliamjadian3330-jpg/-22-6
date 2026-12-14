import players from "./data.js";

// =====================================
// تنظیمات اصلی بازی
// =====================================

const STORAGE_KEY = "laayi_game_data";
const MAX_GUESSES = 6;
const MAX_SUGGESTIONS = 8;
const GAME_TIME_ZONE = "Asia/Tehran";
const DATA_VERSION = "100-v1";

// =====================================
// تاریخ روز بر اساس ساعت تهران
// =====================================

function getTodayKey() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: GAME_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());

  const dateParts = {};

  for (const part of parts) {
    if (part.type !== "literal") {
      dateParts[part.type] = part.value;
    }
  }

  return `${dateParts.year}-${dateParts.month}-${dateParts.day}`;
}

const todayKey = getTodayKey();
const referenceDate = new Date(`${todayKey}T12:00:00Z`);

// =====================================
// عناصر صفحه
// =====================================

const input = document.getElementById("playerInput");
const submitButton = document.getElementById("submitButton");
const clearButton = document.getElementById("clearButton");
const suggestionsBox = document.getElementById("suggestions");
const message = document.getElementById("message");
const table = document.getElementById("guessTable");
const remaining = document.getElementById("remaining");
const circles = document.getElementById("attemptCircles");
const tableCount = document.getElementById("tableCount");
const resultSection = document.getElementById("resultSection");
const hintResult = document.getElementById("hintResult");

const hintButtons = {
  nationality: document.getElementById("hintNationality"),
  position: document.getElementById("hintPosition"),
  club: document.getElementById("hintClub")
};

const helpModal = document.getElementById("helpModal");
const helpButton = document.getElementById("helpButton");
const closeModal = document.getElementById("closeModal");
const statsButton = document.getElementById("statsButton");

const requiredElements = [
  input,
  submitButton,
  clearButton,
  suggestionsBox,
  message,
  table,
  remaining,
  circles,
  tableCount,
  resultSection,
  hintResult
];

if (requiredElements.some(element => !element)) {
  throw new Error("بعضی از عناصر ضروری بازی در index.html پیدا نشدند.");
}

// تنظیم تجربه بهتر برای کیبورد موبایل و دسترس‌پذیری جست‌وجو
input.setAttribute("lang", "fa");
input.setAttribute("dir", "rtl");
input.setAttribute("enterkeyhint", "search");
input.setAttribute("aria-autocomplete", "list");
input.setAttribute("aria-controls", "suggestions");
input.setAttribute("autocomplete", "off");
input.setAttribute("autocorrect", "off");
input.setAttribute("autocapitalize", "off");
input.setAttribute("spellcheck", "false");
suggestionsBox.setAttribute("role", "listbox");
suggestionsBox.setAttribute("aria-label", "پیشنهاد نام فوتبالیست‌ها");

// =====================================
// ابزارهای کمکی
// =====================================

function showMessage(text) {
  message.textContent = text;
}

function escapeHTML(value) {
  const characters = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  };

  return String(value ?? "").replace(/[&<>"']/g, character => characters[character]);
}

function normalize(text) {
  return String(text ?? "")
    .normalize("NFC")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[أإٱ]/g, "ا")
    .replace(/[\u200C\u200E\u200F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function compactText(text) {
  return normalize(text).replace(/\s+/g, "");
}

function safeCount(value) {
  const number = Number(value);

  if (!Number.isSafeInteger(number) || number < 0) {
    return 0;
  }

  return number;
}

function getPreviousDateKey(dateKey) {
  const date = new Date(`${dateKey}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() - 1);
  return date.toISOString().slice(0, 10);
}

function getDefaultStats() {
  return {
    played: 0,
    wins: 0,
    losses: 0,
    currentStreak: 0,
    bestStreak: 0,
    lastPlayedDate: null
  };
}

// =====================================
// محاسبه سن
// =====================================

function calculateAge(birthDate) {
  const birth = new Date(`${birthDate}T00:00:00Z`);

  let age = referenceDate.getUTCFullYear() - birth.getUTCFullYear();
  const monthDifference = referenceDate.getUTCMonth() - birth.getUTCMonth();

  if (
    monthDifference < 0 ||
    (monthDifference === 0 && referenceDate.getUTCDate() < birth.getUTCDate())
  ) {
    age--;
  }

  return age;
}

// =====================================
// اعتبارسنجی بانک اطلاعاتی
// =====================================

function preparePlayers(list) {
  if (!Array.isArray(list) || list.length === 0) {
    throw new Error("بانک اطلاعاتی بازیکنان خالی است.");
  }

  const usedIds = new Set();
  const usedNames = new Set();
  const requiredFields = [
    "name",
    "type",
    "nationality",
    "continent",
    "position",
    "positionGroup",
    "club",
    "league"
  ];

  return list.map((player, index) => {
    if (!player || typeof player !== "object") {
      throw new Error(`اطلاعات رکورد شماره ${index + 1} معتبر نیست.`);
    }

    if (!Number.isSafeInteger(player.id) || player.id <= 0) {
      throw new Error(`شناسه رکورد شماره ${index + 1} معتبر نیست.`);
    }

    if (usedIds.has(player.id)) {
      throw new Error(`شناسه تکراری: ${player.id}`);
    }

    usedIds.add(player.id);

    for (const field of requiredFields) {
      if (typeof player[field] !== "string" || !player[field].trim()) {
        throw new Error(`فیلد ${field} برای ${player.name || index + 1} ناقص است.`);
      }
    }

    const birthDate = player.birthDate;

    if (typeof birthDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(birthDate)) {
      throw new Error(`تاریخ تولد ${player.name} معتبر نیست.`);
    }

    const birth = new Date(`${birthDate}T00:00:00Z`);

    if (
      Number.isNaN(birth.getTime()) ||
      birth.toISOString().slice(0, 10) !== birthDate ||
      birth > referenceDate
    ) {
      throw new Error(`تاریخ تولد ${player.name} اشتباه است.`);
    }

    const normalizedName = normalize(player.name);

    if (usedNames.has(normalizedName)) {
      throw new Error(`نام تکراری: ${player.name}`);
    }

    usedNames.add(normalizedName);

    return {
      ...player,
      age: calculateAge(birthDate)
    };
  });
}

const gamePlayers = preparePlayers(players);

// =====================================
// انتخاب جواب روزانه
// =====================================

function getDailyAnswer(list, dateKey) {
  const orderedPlayers = [...list].sort((a, b) => a.id - b.id);
  const seed = `${dateKey}|${DATA_VERSION}`;

  let hash = 2166136261;

  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const index = (hash >>> 0) % orderedPlayers.length;
  return orderedPlayers[index];
}

const answer = getDailyAnswer(gamePlayers, todayKey);

// =====================================
// وضعیت بازی
// =====================================

let guesses = [];
let gameOver = false;
let won = false;
let activeSuggestionIndex = -1;

let hintsUsed = {
  nationality: false,
  position: false,
  club: false
};

let hintsShown = {
  nationality: "",
  position: "",
  club: ""
};

// =====================================
// ابزارهای بازیکن و جست‌وجو
// =====================================

function findPlayer(name) {
  const searchName = normalize(name);
  const compactName = compactText(name);

  return gamePlayers.find(player =>
    normalize(player.name) === searchName ||
    compactText(player.name) === compactName
  );
}

function getSearchScore(playerName, query) {
  const name = normalize(playerName);
  const compactName = compactText(playerName);
  const compactQuery = compactText(query);

  if (name === query) return 0;
  if (name.startsWith(query)) return 1;

  const words = name.split(" ");
  if (words.some(word => word.startsWith(query))) return 2;

  if (name.includes(query)) return 3;
  if (compactName.includes(compactQuery)) return 4;

  return Number.POSITIVE_INFINITY;
}

function getSuggestionButtons() {
  return [...suggestionsBox.querySelectorAll("[data-id]")];
}

function setActiveSuggestion(index) {
  const buttons = getSuggestionButtons();

  if (buttons.length === 0) {
    activeSuggestionIndex = -1;
    return;
  }

  activeSuggestionIndex = Math.max(0, Math.min(index, buttons.length - 1));

  buttons.forEach((button, buttonIndex) => {
    const isActive = buttonIndex === activeSuggestionIndex;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  buttons[activeSuggestionIndex]?.scrollIntoView({
    block: "nearest",
    behavior: "smooth"
  });
}

function hideSuggestions() {
  suggestionsBox.classList.add("hidden");
  suggestionsBox.setAttribute("aria-expanded", "false");
  activeSuggestionIndex = -1;
}

// =====================================
// ذخیره‌سازی اطلاعات بازی
// =====================================

function getSavedData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return null;

    const data = JSON.parse(saved);

    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return null;
    }

    const oldStats = data.stats && typeof data.stats === "object"
      ? data.stats
      : {};

    return {
      date: typeof data.date === "string" ? data.date : "",
      dataVersion: typeof data.dataVersion === "string" ? data.dataVersion : "",
      guesses: Array.isArray(data.guesses) ? data.guesses : [],
      gameOver: data.gameOver === true,
      won: data.won === true,

      hintsUsed: {
        nationality: data.hintsUsed?.nationality === true,
        position: data.hintsUsed?.position === true,
        club: data.hintsUsed?.club === true
      },

      hintsShown: {
        nationality: typeof data.hintsShown?.nationality === "string" ? data.hintsShown.nationality : "",
        position: typeof data.hintsShown?.position === "string" ? data.hintsShown.position : "",
        club: typeof data.hintsShown?.club === "string" ? data.hintsShown.club : ""
      },

      stats: {
        played: safeCount(oldStats.played),
        wins: safeCount(oldStats.wins),
        losses: safeCount(oldStats.losses),
        currentStreak: safeCount(oldStats.currentStreak),
        bestStreak: safeCount(oldStats.bestStreak),
        lastPlayedDate: typeof oldStats.lastPlayedDate === "string"
          ? oldStats.lastPlayedDate
          : null
      },

      statsRecordedFor: typeof data.statsRecordedFor === "string"
        ? data.statsRecordedFor
        : null
    };

  } catch (error) {
    console.error("خطا در خواندن اطلاعات ذخیره‌شده:", error);
    return null;
  }
}

function saveData(statsOverride, statsRecordedForOverride) {
  const oldData = getSavedData();

  const data = {
    date: todayKey,
    dataVersion: DATA_VERSION,
    guesses: guesses.map(player => player.id),
    gameOver,
    won,
    hintsUsed: { ...hintsUsed },
    hintsShown: { ...hintsShown },
    stats: statsOverride || oldData?.stats || getDefaultStats(),
    statsRecordedFor: statsRecordedForOverride !== undefined
      ? statsRecordedForOverride
      : oldData?.statsRecordedFor || null
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error("ذخیره اطلاعات ناموفق بود:", error);
    showMessage("ذخیره بازی انجام نشد. فضای ذخیره‌سازی مرورگر را بررسی کن.");
    return false;
  }
}

// =====================================
// ثبت آمار و رکورد برد متوالی
// =====================================

function recordGameResult(isWin) {
  const saved = getSavedData();
  const stats = saved?.stats || getDefaultStats();

  if (saved?.statsRecordedFor === todayKey) {
    return {
      stats,
      statsRecordedFor: todayKey
    };
  }

  const yesterday = getPreviousDateKey(todayKey);
  const playedYesterday = stats.lastPlayedDate === yesterday;

  const currentStreak = isWin
    ? (playedYesterday ? stats.currentStreak + 1 : 1)
    : 0;

  const updatedStats = {
    played: stats.played + 1,
    wins: stats.wins + (isWin ? 1 : 0),
    losses: stats.losses + (isWin ? 0 : 1),
    currentStreak,
    bestStreak: Math.max(stats.bestStreak, currentStreak),
    lastPlayedDate: todayKey
  };

  return {
    stats: updatedStats,
    statsRecordedFor: todayKey
  };
}

// =====================================
// استایل‌های پنجره آمار و نتیجه و جست‌وجو
// =====================================

function addDynamicStyles() {
  if (document.getElementById("laayiDynamicStyles")) return;

  const style = document.createElement("style");
  style.id = "laayiDynamicStyles";

  style.textContent = `
    .suggestions .suggestion-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      width: 100%;
      text-align: right;
      cursor: pointer;
    }

    .suggestions .suggestion-item.is-active {
      color: #f8d98f;
      background: rgba(233,189,98,.13);
      outline: 1px solid rgba(233,189,98,.22);
    }

    .suggestion-type {
      flex-shrink: 0;
      padding: 2px 7px;
      color: #c1cad3;
      background: rgba(255,255,255,.07);
      border-radius: 20px;
      font-size: 9px;
    }

    .suggestion-empty {
      padding: 12px 10px;
      color: #929ba8;
      font-size: 11px;
      text-align: center;
    }

    .laayi-stats-backdrop {
      position: fixed;
      inset: 0;
      z-index: 300;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      background: rgba(0,0,0,.78);
      backdrop-filter: blur(9px);
      opacity: 0;
      visibility: hidden;
      transition: opacity .22s ease, visibility .22s ease;
    }

    .laayi-stats-backdrop.active {
      opacity: 1;
      visibility: visible;
    }

    .laayi-stats-box {
      position: relative;
      width: 100%;
      max-width: 410px;
      max-height: 90dvh;
      overflow-y: auto;
      padding: 22px 18px;
      background: #151d27;
      border: 1px solid rgba(233,189,98,.2);
      border-radius: 21px;
      box-shadow: 0 25px 75px rgba(0,0,0,.5);
      transform: translateY(15px) scale(.98);
      transition: transform .22s ease;
    }

    .laayi-stats-backdrop.active .laayi-stats-box {
      transform: translateY(0) scale(1);
    }

    .laayi-stats-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 19px;
    }

    .laayi-stats-title small {
      display: block;
      color: #e9bd62;
      font-size: 10px;
      font-weight: 700;
    }

    .laayi-stats-title h2 {
      margin-top: 3px;
      color: #f4f6f8;
      font-size: 21px;
      font-weight: 900;
    }

    .laayi-stats-close {
      width: 36px;
      height: 36px;
      display: grid;
      place-items: center;
      color: #dce2e8;
      background: rgba(255,255,255,.07);
      border: 1px solid rgba(255,255,255,.08);
      border-radius: 11px;
      font-size: 22px;
      cursor: pointer;
    }

    .laayi-stats-main {
      margin-bottom: 15px;
      padding: 19px 15px;
      text-align: center;
      background: radial-gradient(circle at 50% 0%, rgba(233,189,98,.18), transparent 70%), #1b2630;
      border: 1px solid rgba(233,189,98,.14);
      border-radius: 16px;
    }

    .laayi-stats-main-label {
      color: #aeb9c5;
      font-size: 11px;
    }

    .laayi-stats-percentage {
      margin-top: 3px;
      color: #f4d487;
      font-size: 43px;
      font-weight: 900;
      line-height: 1.5;
    }

    .laayi-stats-main-caption {
      color: #929eaa;
      font-size: 10px;
    }

    .laayi-stats-bar {
      width: 100%;
      height: 8px;
      margin-top: 15px;
      overflow: hidden;
      background: rgba(255,255,255,.09);
      border-radius: 20px;
    }

    .laayi-stats-bar-fill {
      width: 0%;
      height: 100%;
      background: linear-gradient(90deg,#b88d42,#f4d487);
      border-radius: 20px;
      transition: width .7s ease;
    }

    .laayi-stats-grid {
      display: grid;
      grid-template-columns: repeat(3,minmax(0,1fr));
      gap: 9px;
      margin-bottom: 15px;
    }

    .laayi-stat-card {
      min-width: 0;
      padding: 13px 5px;
      text-align: center;
      background: #1b2530;
      border: 1px solid rgba(255,255,255,.06);
      border-radius: 13px;
    }

    .laayi-stat-icon { font-size: 19px; }

    .laayi-stat-number {
      display: block;
      margin-top: 3px;
      color: #fff;
      font-size: 23px;
      font-weight: 900;
      line-height: 1.5;
    }

    .laayi-stat-label {
      display: block;
      color: #a0aab5;
      font-size: 9px;
    }

    .laayi-stats-note {
      padding: 12px;
      color: #b2bdc8;
      background: rgba(255,255,255,.035);
      border: 1px solid rgba(255,255,255,.06);
      border-radius: 12px;
      font-size: 10px;
      line-height: 2;
      text-align: center;
    }

    .laayi-stats-note strong { color: #f2d184; }

    #resultSection.laayi-result {
      padding: 0;
      overflow: hidden;
      background: #151e28;
      border: 1px solid rgba(233,189,98,.23);
      border-radius: 19px;
      box-shadow: 0 15px 40px rgba(0,0,0,.2);
    }

    .laayi-result-card {
      position: relative;
      padding: 22px 17px;
      text-align: center;
      background: radial-gradient(circle at 50% 0%, rgba(233,189,98,.18), transparent 55%);
    }

    .laayi-result-card.loss {
      background: radial-gradient(circle at 50% 0%, rgba(120,138,156,.15), transparent 55%);
    }

    .laayi-result-icon {
      width: 68px;
      height: 68px;
      margin: 0 auto 10px;
      display: grid;
      place-items: center;
      background: rgba(233,189,98,.12);
      border: 1px solid rgba(233,189,98,.25);
      border-radius: 21px;
      font-size: 36px;
    }

    .laayi-result-card.loss .laayi-result-icon {
      background: rgba(130,145,160,.12);
      border-color: rgba(130,145,160,.25);
    }

    .laayi-result-eyebrow {
      color: #e9bd62;
      font-size: 10px;
      font-weight: 800;
    }

    .laayi-result-card.loss .laayi-result-eyebrow { color: #aab7c5; }

    .laayi-result-card h2 {
      margin: 4px 0 6px;
      color: #fff;
      font-size: 23px;
      font-weight: 900;
    }

    .laayi-result-description {
      color: #b3bfca;
      font-size: 11px;
      line-height: 2;
    }

    .laayi-answer-box {
      margin-top: 17px;
      padding: 13px;
      background: rgba(233,189,98,.075);
      border: 1px solid rgba(233,189,98,.18);
      border-radius: 13px;
    }

    .laayi-answer-label {
      display: block;
      color: #aab5c0;
      font-size: 10px;
    }

    .laayi-answer-name {
      display: block;
      margin-top: 3px;
      color: #f6d98e;
      font-size: 19px;
      font-weight: 900;
    }

    .laayi-result-details {
      display: grid;
      grid-template-columns: repeat(2,minmax(0,1fr));
      gap: 8px;
      margin-top: 12px;
    }

    .laayi-result-detail {
      padding: 10px 6px;
      background: rgba(255,255,255,.04);
      border: 1px solid rgba(255,255,255,.055);
      border-radius: 11px;
    }

    .laayi-result-detail strong {
      display: block;
      color: #fff;
      font-size: 16px;
      font-weight: 900;
    }

    .laayi-result-detail span {
      display: block;
      margin-top: 2px;
      color: #a7b1bd;
      font-size: 9px;
    }

    .laayi-result-streak {
      margin-top: 12px;
      padding: 10px;
      color: #f2d38a;
      background: rgba(233,189,98,.07);
      border: 1px solid rgba(233,189,98,.14);
      border-radius: 11px;
      font-size: 10px;
    }

    .laayi-share-button {
      width: 100%;
      min-height: 47px;
      margin-top: 16px;
      padding: 10px 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 9px;
      color: #17140d;
      background: linear-gradient(135deg,#f8d98f,#d9a744);
      border: none;
      border-radius: 12px;
      font-family: inherit;
      font-size: 12px;
      font-weight: 900;
      cursor: pointer;
      transition: .2s ease;
    }

    .laayi-share-button:disabled { opacity: .65; cursor: wait; }
    .laayi-share-button:active { transform: scale(.98); }
    .laayi-share-button span { font-size: 17px; }

    .laayi-share-status {
      min-height: 18px;
      margin-top: 7px;
      color: #9eacb9;
      font-size: 9px;
    }

    @media (max-width: 360px) {
      .laayi-stats-box { padding: 18px 13px; }
      .laayi-stat-card { padding: 11px 3px; }
      .laayi-stat-number { font-size: 20px; }
      .laayi-result-card { padding: 18px 12px; }
      .laayi-result-card h2 { font-size: 21px; }
    }
  `;

  document.head.appendChild(style);
}

// =====================================
// پنجره آمار
// =====================================

function getStats() {
  const saved = getSavedData();
  return saved?.stats || getDefaultStats();
}

function getEffectiveCurrentStreak(stats) {
  if (!stats.lastPlayedDate) return 0;

  const yesterday = getPreviousDateKey(todayKey);

  if (
    stats.lastPlayedDate !== todayKey &&
    stats.lastPlayedDate !== yesterday
  ) {
    return 0;
  }

  return stats.currentStreak;
}

function createStatsModal() {
  if (document.getElementById("laayiStatsModal")) return;

  addDynamicStyles();

  const modal = document.createElement("div");
  modal.id = "laayiStatsModal";
  modal.className = "laayi-stats-backdrop";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", "آمار بازی");

  modal.innerHTML = `
    <div class="laayi-stats-box">
      <div class="laayi-stats-top">
        <div class="laayi-stats-title">
          <small>عملکرد فوتبالی تو</small>
          <h2>آمار بازی‌ها</h2>
        </div>
        <button class="laayi-stats-close" id="laayiStatsClose" type="button" aria-label="بستن">×</button>
      </div>

      <div class="laayi-stats-main">
        <div class="laayi-stats-main-label">درصد موفقیت</div>
        <div class="laayi-stats-percentage" id="laayiStatsPercentage">۰٪</div>
        <div class="laayi-stats-main-caption" id="laayiStatsCaption">هنوز بازی‌ای انجام ندادی</div>
        <div class="laayi-stats-bar">
          <div class="laayi-stats-bar-fill" id="laayiStatsBar"></div>
        </div>
      </div>

      <div class="laayi-stats-grid">
        <div class="laayi-stat-card">
          <div class="laayi-stat-icon">🎮</div>
          <strong class="laayi-stat-number" id="laayiStatsPlayed">۰</strong>
          <span class="laayi-stat-label">بازی انجام‌شده</span>
        </div>
        <div class="laayi-stat-card">
          <div class="laayi-stat-icon">🏆</div>
          <strong class="laayi-stat-number" id="laayiStatsWins">۰</strong>
          <span class="laayi-stat-label">برد</span>
        </div>
        <div class="laayi-stat-card">
          <div class="laayi-stat-icon">⚽</div>
          <strong class="laayi-stat-number" id="laayiStatsLosses">۰</strong>
          <span class="laayi-stat-label">باخت</span>
        </div>
        <div class="laayi-stat-card">
          <div class="laayi-stat-icon">🔥</div>
          <strong class="laayi-stat-number" id="laayiCurrentStreak">۰</strong>
          <span class="laayi-stat-label">برد متوالی فعلی</span>
        </div>
        <div class="laayi-stat-card">
          <div class="laayi-stat-icon">🥇</div>
          <strong class="laayi-stat-number" id="laayiBestStreak">۰</strong>
          <span class="laayi-stat-label">بهترین رکورد</span>
        </div>
      </div>

      <div class="laayi-stats-note" id="laayiStatsNote">
        هر روز بازی کن و رکوردت رو بهتر کن!
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  modal.querySelector("#laayiStatsClose").addEventListener("click", closeStatsModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) closeStatsModal();
  });
}

function renderStatsModal() {
  const stats = getStats();
  const played = stats.played;
  const wins = stats.wins;
  const losses = stats.losses;
  const currentStreak = getEffectiveCurrentStreak(stats);

  const percentage = played > 0
    ? Math.round((wins / played) * 100)
    : 0;

  const formatter = new Intl.NumberFormat("fa-IR");

  document.getElementById("laayiStatsPercentage").textContent = `${formatter.format(percentage)}٪`;
  document.getElementById("laayiStatsPlayed").textContent = formatter.format(played);
  document.getElementById("laayiStatsWins").textContent = formatter.format(wins);
  document.getElementById("laayiStatsLosses").textContent = formatter.format(losses);
  document.getElementById("laayiCurrentStreak").textContent = formatter.format(currentStreak);
  document.getElementById("laayiBestStreak").textContent = formatter.format(stats.bestStreak);
  document.getElementById("laayiStatsBar").style.width = `${percentage}%`;

  const caption = document.getElementById("laayiStatsCaption");
  const note = document.getElementById("laayiStatsNote");

  if (played === 0) {
    caption.textContent = "هنوز بازی‌ای انجام ندادی";
    note.innerHTML = "اولین چالش خودت رو شروع کن و رکوردت رو بساز!";
  } else if (percentage >= 80) {
    caption.textContent = "عملکرد فوق‌العاده!";
    note.innerHTML = "عملکردت عالیه! <strong>همین‌طور ادامه بده.</strong>";
  } else if (percentage >= 50) {
    caption.textContent = "عملکرد خوبی داری";
    note.innerHTML = "خوبه! با کمی تمرین می‌تونی <strong>بهتر هم بشی.</strong>";
  } else {
    caption.textContent = "هنوز جا برای پیشرفت داری";
    note.innerHTML = "هر روز یک فرصت جدیده؛ <strong>تسلیم نشو.</strong>";
  }
}

function openStatsModal() {
  createStatsModal();
  renderStatsModal();

  const modal = document.getElementById("laayiStatsModal");
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeStatsModal() {
  const modal = document.getElementById("laayiStatsModal");
  if (!modal) return;

  modal.classList.remove("active");
  document.body.style.overflow = "";
}

// =====================================
// کارت نتیجه و اشتراک‌گذاری
// =====================================

function getShareText() {
  const resultText = won
    ? "🎉 من چالش امروز LAAYI رو بردم!"
    : "⚽ این بار نتونستم جواب چالش LAAYI رو پیدا کنم!";

  const attemptText = won
    ? `تعداد حدس‌ها: ${guesses.length} از ${MAX_GUESSES}`
    : `تعداد حدس‌ها: ${MAX_GUESSES} از ${MAX_GUESSES}`;

  return [
    "⚽ LAAYI | ۶ حدس، یک لایی!",
    "",
    resultText,
    attemptText,
    `جواب امروز: ${answer.name}`,
    "",
    "تو هم شانست رو امتحان کن!",
    window.location.href
  ].join("\n");
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";

  document.body.appendChild(textarea);
  textarea.select();

  let copied = false;

  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }

  textarea.remove();

  if (!copied) {
    throw new Error("کپی متن انجام نشد.");
  }

  return true;
}

async function shareResult() {
  const button = document.getElementById("shareResultButton");
  const status = document.getElementById("shareResultStatus");

  if (!button || !status) return;

  const shareText = getShareText();
  const shareData = {
    title: "نتیجه بازی LAAYI",
    text: shareText,
    url: window.location.href
  };

  button.disabled = true;
  status.textContent = "در حال آماده‌سازی نتیجه...";

  try {
    if (navigator.share) {
      await navigator.share(shareData);
      status.textContent = "نتیجه برای اشتراک‌گذاری آماده شد.";
    } else {
      await copyText(shareText);
      status.textContent = "متن نتیجه کپی شد؛ حالا می‌تونی برای دوستات بفرستی.";
    }
  } catch (error) {
    if (error.name === "AbortError") {
      status.textContent = "اشتراک‌گذاری لغو شد.";
      return;
    }

    try {
      await copyText(shareText);
      status.textContent = "متن نتیجه کپی شد؛ می‌تونی برای دوستات بفرستی.";
    } catch {
      status.textContent = "اشتراک‌گذاری در این مرورگر پشتیبانی نمی‌شه.";
    }
  } finally {
    button.disabled = false;
  }
}

function renderResultCard() {
  addDynamicStyles();

  resultSection.classList.remove("hidden");
  resultSection.classList.add("laayi-result");

  const stats = getStats();
  const currentStreak = getEffectiveCurrentStreak(stats);
  const resultEmoji = won ? "🏆" : "⚽";
  const title = won ? "لایی زدی!" : "این بار نشد!";
  const description = won
    ? `تبریک! جواب درست رو در ${guesses.length} حدس پیدا کردی.`
    : "۶ فرصتت تموم شد. فردا دوباره شانس خودت رو امتحان کن.";

  const streakText = won
    ? `🔥 بردهای متوالی فعلی: ${currentStreak} روز`
    : "فردا فرصت تازه‌ای برای شروع یک رکورد جدید داری.";

  const attemptValue = won
    ? `${guesses.length} / ${MAX_GUESSES}`
    : `${MAX_GUESSES} / ${MAX_GUESSES}`;

  resultSection.innerHTML = `
    <div class="laayi-result-card ${won ? "win" : "loss"}">
      <div class="laayi-result-icon">${resultEmoji}</div>
      <span class="laayi-result-eyebrow">نتیجه چالش روزانه LAAYI</span>
      <h2>${title}</h2>
      <p class="laayi-result-description">${description}</p>

      <div class="laayi-answer-box">
        <span class="laayi-answer-label">جواب مخفی امروز</span>
        <strong class="laayi-answer-name">${escapeHTML(answer.name)}</strong>
      </div>

      <div class="laayi-result-details">
        <div class="laayi-result-detail">
          <strong>${attemptValue}</strong>
          <span>تعداد حدس‌ها</span>
        </div>
        <div class="laayi-result-detail">
          <strong>${stats.wins}</strong>
          <span>تعداد بردهای تو</span>
        </div>
      </div>

      <div class="laayi-result-streak">${streakText}</div>

      <button class="laayi-share-button" id="shareResultButton" type="button">
        <span>↗</span>
        اشتراک‌گذاری نتیجه
      </button>

      <p class="laayi-share-status" id="shareResultStatus" aria-live="polite"></p>
    </div>
  `;

  document.getElementById("shareResultButton")
    .addEventListener("click", shareResult);
}

function renderSavedResult() {
  if (!gameOver) return;
  renderResultCard();
}

// =====================================
// پایان بازی
// =====================================

function finishGame(isWin) {
  if (gameOver) return;

  gameOver = true;
  won = isWin;

  input.disabled = true;
  submitButton.disabled = true;
  hideSuggestions();

  const result = recordGameResult(isWin);
  saveData(result.stats, result.statsRecordedFor);

  renderHints();
  renderResultCard();

  resultSection.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

// =====================================
// بازیابی بازی قبلی
// =====================================

function resetCurrentGame() {
  guesses = [];
  gameOver = false;
  won = false;
  activeSuggestionIndex = -1;

  hintsUsed = {
    nationality: false,
    position: false,
    club: false
  };

  hintsShown = {
    nationality: "",
    position: "",
    club: ""
  };

  input.disabled = false;
  submitButton.disabled = false;
  input.value = "";

  hideSuggestions();
  resultSection.classList.add("hidden");
  resultSection.classList.remove("laayi-result");
  resultSection.innerHTML = "";
  hintResult.classList.add("hidden");
  hintResult.textContent = "";
}

function loadGame() {
  const saved = getSavedData();
  if (!saved) return;

  if (saved.date !== todayKey || saved.dataVersion !== DATA_VERSION) {
    resetCurrentGame();

    let recordedFor = saved.statsRecordedFor;

    if (!recordedFor && saved.date === todayKey && saved.gameOver) {
      recordedFor = todayKey;
    }

    saveData(saved.stats, recordedFor);

    if (saved.date === todayKey) {
      showMessage("بانک بازی به‌روزرسانی شده؛ بازی از ابتدا شروع شد و آمار حفظ شد.");
    }

    return;
  }

  const usedIds = new Set();

  guesses = saved.guesses
    .map(id => Number(id))
    .filter(id => Number.isSafeInteger(id))
    .map(id => gamePlayers.find(player => player.id === id))
    .filter(Boolean)
    .filter(player => {
      if (usedIds.has(player.id)) return false;
      usedIds.add(player.id);
      return true;
    })
    .slice(0, MAX_GUESSES);

  hintsUsed = { ...saved.hintsUsed };
  hintsShown = { ...saved.hintsShown };

  if (hintsUsed.nationality && !hintsShown.nationality) {
    hintsShown.nationality = getNationalityHint();
  }

  if (hintsUsed.position && !hintsShown.position) {
    hintsShown.position = getPositionHint();
  }

  if (hintsUsed.club && !hintsShown.club) {
    hintsShown.club = getClubHint();
  }

  const answerWasGuessed = guesses.some(player => player.id === answer.id);

  gameOver = saved.gameOver || answerWasGuessed || guesses.length >= MAX_GUESSES;
  won = answerWasGuessed || (saved.gameOver && saved.won);

  if (gameOver) {
    input.disabled = true;
    submitButton.disabled = true;

    const result = recordGameResult(won);
    saveData(result.stats, result.statsRecordedFor);
  } else {
    saveData(saved.stats, saved.statsRecordedFor);
  }
}

// =====================================
// مقایسه ویژگی‌ها
// =====================================

function getMatchClass(value, target, groupValue = null, groupTarget = null) {
  if (value === target) return "exact";

  if (groupValue && groupTarget && groupValue === groupTarget) {
    return "close";
  }

  return "wrong";
}

function getPositionMatchClass(player) {
  if (player.type === "مربی" && answer.type === "مربی") {
    return "exact";
  }

  if (player.type === "مربی" || answer.type === "مربی") {
    return "wrong";
  }

  return getMatchClass(
    player.position,
    answer.position,
    player.positionGroup,
    answer.positionGroup
  );
}

// =====================================
// نمایش سن و فلش
// =====================================

function getAgeCell(age) {
  if (age === answer.age) {
    return `<td class="exact">${age}</td>`;
  }

  const difference = Math.abs(age - answer.age);
  const arrow = age < answer.age ? "↑" : "↓";
  const color = difference <= 3 ? "close" : "wrong";

  return `
    <td class="${color}">
      ${age}
      <span class="age-arrow">${arrow}</span>
    </td>
  `;
}

// =====================================
// نمایش تعداد فرصت‌ها
// =====================================

function renderAttempts() {
  const left = Math.max(0, MAX_GUESSES - guesses.length);
  remaining.textContent = left;
  circles.innerHTML = "";

  for (let i = 0; i < MAX_GUESSES; i++) {
    const circle = document.createElement("div");
    circle.className = "attempt-circle";

    if (i < guesses.length) {
      circle.classList.add("used");
      circle.textContent = "✓";
    }

    circles.appendChild(circle);
  }

  tableCount.textContent = `${guesses.length} از ${MAX_GUESSES}`;
}

// =====================================
// نمایش جدول مقایسه
// =====================================

function renderTable() {
  if (guesses.length === 0) {
    table.innerHTML = `
      <tr class="empty-row">
        <td colspan="7">
          هنوز حدسی ثبت نکردی.
          <br>
          اولین حدست رو وارد کن!
        </td>
      </tr>
    `;

    return;
  }

  table.innerHTML = guesses.map(player => `
    <tr>
      <td class="name-cell">${escapeHTML(player.name)}</td>
      <td class="${getMatchClass(player.type, answer.type)}">${escapeHTML(player.type)}</td>
      <td class="${getMatchClass(player.nationality, answer.nationality, player.continent, answer.continent)}">${escapeHTML(player.nationality)}</td>
      <td class="${getPositionMatchClass(player)}">${escapeHTML(player.position)}</td>
      <td class="${getMatchClass(player.club, answer.club)}">${escapeHTML(player.club)}</td>
      <td class="${getMatchClass(player.league, answer.league)}">${escapeHTML(player.league)}</td>
      ${getAgeCell(player.age)}
    </tr>
  `).join("");
}

// =====================================
// پیشنهاد نام‌ها؛ مرتب‌سازی هوشمند
// =====================================

function renderSuggestions() {
  activeSuggestionIndex = -1;

  if (gameOver) {
    hideSuggestions();
    return;
  }

  const search = normalize(input.value);
  const compactSearch = compactText(input.value);

  if (!search) {
    suggestionsBox.innerHTML = "";
    hideSuggestions();
    return;
  }

  const available = gamePlayers
    .filter(player => !guesses.some(guess => guess.id === player.id))
    .map(player => ({
      player,
      score: getSearchScore(player.name, search)
    }))
    .filter(item => Number.isFinite(item.score) || compactText(item.player.name).includes(compactSearch))
    .sort((a, b) => {
      if (a.score !== b.score) return a.score - b.score;
      return a.player.id - b.player.id;
    })
    .slice(0, MAX_SUGGESTIONS)
    .map(item => item.player);

  if (available.length === 0) {
    suggestionsBox.innerHTML = `
      <div class="suggestion-empty">موردی پیدا نشد؛ املای اسم رو بررسی کن.</div>
    `;
    suggestionsBox.classList.remove("hidden");
    suggestionsBox.setAttribute("aria-expanded", "true");
    return;
  }

  suggestionsBox.innerHTML = available.map(player => `
    <button
      class="suggestion-item"
      type="button"
      role="option"
      aria-selected="false"
      data-id="${player.id}"
    >
      <span>${escapeHTML(player.name)}</span>
      <span class="suggestion-type">${escapeHTML(player.type)}</span>
    </button>
  `).join("");

  suggestionsBox.classList.remove("hidden");
  suggestionsBox.setAttribute("aria-expanded", "true");
}

function selectSuggestion(id) {
  if (gameOver) return;

  const player = gamePlayers.find(item => item.id === Number(id));
  if (!player) return;

  input.value = player.name;
  hideSuggestions();
  input.focus();

  // مکان‌نما را به انتهای نام می‌برد تا ویرایش راحت‌تر باشد.
  try {
    input.setSelectionRange(input.value.length, input.value.length);
  } catch {
    // در بعضی مرورگرها این قابلیت برای ورودی پشتیبانی نمی‌شود.
  }
}

// =====================================
// نمایش و استفاده از سرنخ‌ها
// =====================================

function getNationalityHint() {
  return `ملیت چهره موردنظر: ${answer.nationality}`;
}

function getPositionHint() {
  if (answer.type === "مربی") {
    return "نقش چهره موردنظر: مربی فوتبال";
  }

  return `پست چهره موردنظر: ${answer.position}`;
}

function getClubHint() {
  const club = normalize(answer.club);

  if (club === "بازنشسته") {
    return "این چهره بازنشسته است و باشگاه فعالی ندارد.";
  }

  if (club === "بدون تیم") {
    return "این چهره در حال حاضر تیمی ندارد.";
  }

  if (!club || club === "نامشخص" || club === "unknown" || club === "null") {
    return "اطلاعات باشگاه برای این چهره ثبت نشده است.";
  }

  return `باشگاه چهره موردنظر: ${answer.club}`;
}

function renderHints() {
  const hintTypes = ["nationality", "position", "club"];
  hintResult.style.whiteSpace = "pre-line";

  const visibleHints = [];

  hintTypes.forEach(type => {
    const button = hintButtons[type];
    if (!button) return;

    const status = button.querySelector(".hint-status");

    if (hintsUsed[type]) {
      button.disabled = true;
      button.classList.add("used");

      if (status) status.textContent = "استفاده شد";
      if (hintsShown[type]) visibleHints.push(hintsShown[type]);
    } else {
      button.disabled = gameOver;
      button.classList.remove("used");

      if (status) {
        status.textContent = gameOver ? "بازی تمام شده" : "استفاده نشده";
      }
    }
  });

  if (visibleHints.length > 0) {
    hintResult.textContent = visibleHints.join("\n\n");
    hintResult.classList.remove("hidden");
  } else {
    hintResult.textContent = "";
    hintResult.classList.add("hidden");
  }
}

function useHint(type) {
  const button = hintButtons[type];
  if (!button) return;

  if (gameOver) {
    showMessage("بازی تموم شده و نمی‌تونی از سرنخ استفاده کنی.");
    return;
  }

  if (hintsUsed[type]) {
    showMessage("این سرنخ رو قبلاً استفاده کردی!");
    return;
  }

  let hintText = "";

  if (type === "nationality") hintText = getNationalityHint();
  else if (type === "position") hintText = getPositionHint();
  else if (type === "club") hintText = getClubHint();
  else return;

  hintsUsed[type] = true;
  hintsShown[type] = hintText;

  renderHints();
  saveData();
  showMessage("سرنخ جدید نمایش داده شد. ازش خوب استفاده کن!");
}

// =====================================
// ثبت حدس
// =====================================

function submitGuess() {
  if (gameOver) return;

  const name = input.value.trim();

  if (!name) {
    showMessage("اول اسم یک فوتبالیست یا مربی رو وارد کن.");
    return;
  }

  const player = findPlayer(name);

  if (!player) {
    showMessage("این اسم در فهرست بازی وجود نداره. از پیشنهادها انتخاب کن.");
    return;
  }

  if (guesses.some(item => item.id === player.id)) {
    showMessage("این اسم رو قبلاً وارد کردی!");
    return;
  }

  guesses.push(player);
  input.value = "";
  hideSuggestions();

  renderAttempts();
  renderTable();
  saveData();

  if (player.id === answer.id) {
    showMessage("جواب رو پیدا کردی!");
    finishGame(true);
    return;
  }

  if (guesses.length >= MAX_GUESSES) {
    finishGame(false);
    return;
  }

  showMessage("حدست ثبت شد. ویژگی‌ها رو در جدول بررسی کن.");
  // عمداً بعد از ثبت حدس فوکوس خودکار نمی‌کنیم تا کیبورد گوشی
  // بدون درخواست کاربر دوباره باز نشود.
}

// =====================================
// رویدادهای ورودی و کیبورد موبایل
// =====================================

input.addEventListener("input", renderSuggestions);

input.addEventListener("keydown", event => {
  // هنگام تایپ با کیبوردهای ترکیبی، Enter نباید زودتر اجرا شود.
  if (event.isComposing || event.keyCode === 229) return;

  const buttons = getSuggestionButtons();
  const suggestionsOpen = !suggestionsBox.classList.contains("hidden");

  if (event.key === "ArrowDown" && suggestionsOpen && buttons.length > 0) {
    event.preventDefault();
    setActiveSuggestion(activeSuggestionIndex + 1);
    return;
  }

  if (event.key === "ArrowUp" && suggestionsOpen && buttons.length > 0) {
    event.preventDefault();
    setActiveSuggestion(
      activeSuggestionIndex < 0
        ? buttons.length - 1
        : activeSuggestionIndex - 1
    );
    return;
  }

  if (event.key === "Enter") {
    event.preventDefault();

    if (activeSuggestionIndex >= 0 && buttons[activeSuggestionIndex]) {
      selectSuggestion(buttons[activeSuggestionIndex].dataset.id);
      return;
    }

    submitGuess();
    return;
  }

  if (event.key === "Escape") {
    hideSuggestions();
  }
});

suggestionsBox.addEventListener("click", event => {
  const button = event.target.closest("[data-id]");
  if (button) selectSuggestion(button.dataset.id);
});

submitButton.addEventListener("click", submitGuess);

clearButton.addEventListener("click", () => {
  input.value = "";
  hideSuggestions();
  showMessage("");
  input.focus();
});

// =====================================
// رویدادهای سرنخ‌ها
// =====================================

if (hintButtons.nationality) {
  hintButtons.nationality.addEventListener("click", () => useHint("nationality"));
}

if (hintButtons.position) {
  hintButtons.position.addEventListener("click", () => useHint("position"));
}

if (hintButtons.club) {
  hintButtons.club.addEventListener("click", () => useHint("club"));
}

// =====================================
// بستن پیشنهادها با لمس بیرون
// =====================================

document.addEventListener("click", event => {
  if (!event.target.closest(".search-section")) {
    hideSuggestions();
  }
});

// =====================================
// راهنمای بازی
// =====================================

if (helpButton && helpModal && closeModal) {
  helpButton.addEventListener("click", () => {
    helpModal.classList.remove("hidden");
  });

  closeModal.addEventListener("click", () => {
    helpModal.classList.add("hidden");
  });

  helpModal.addEventListener("click", event => {
    if (event.target === helpModal) {
      helpModal.classList.add("hidden");
    }
  });
}

// =====================================
// دکمه آمار
// =====================================

if (statsButton) {
  statsButton.addEventListener("click", openStatsModal);
}

// =====================================
// بستن پنجره‌ها با Escape
// =====================================

document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;

  const statsModal = document.getElementById("laayiStatsModal");

  if (statsModal?.classList.contains("active")) {
    closeStatsModal();
  }
});

// =====================================
// راه‌اندازی بازی
// =====================================

addDynamicStyles();
loadGame();
renderAttempts();
renderTable();
renderHints();
renderSavedResult();