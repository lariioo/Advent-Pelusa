const STORAGE_OPENED = "pelusa-opened-days";
const STORAGE_REVEALED = "pelusa-revealed-days";
const STORAGE_PICKED = "pelusa-picked-days";
const STORAGE_WELCOME_SEEN = "pelusa-welcome-seen";

/** Dies d'antiguitat abans d'obrir i desvelar automàticament (2 = avui i ahir depenen de la caché) */
const AUTO_OPEN_GRACE_DAYS = 2;

const calendarEl = document.getElementById("calendar");
const welcomeCurtain = document.getElementById("welcomeCurtain");
const welcomeCloseBtn = document.getElementById("welcomeCloseBtn");
const demoShowIntroBtn = document.getElementById("demoShowIntroBtn");
const demoShowCurtainOnlyBtn = document.getElementById("demoShowCurtainOnlyBtn");
const demoOpenAllBtn = document.getElementById("demoOpenAllBtn");
const demoResetMysteriesBtn = document.getElementById("demoResetMysteriesBtn");
const statusPill = document.getElementById("statusPill");
const calendarCountdown = document.getElementById("calendarCountdown");
const countdownTargetText = document.getElementById("countdownTargetText");
const countdownTime = document.getElementById("countdownTime");
const calendarHint = document.getElementById("calendarHint");
const lockedToast = document.getElementById("lockedToast");
const modal = document.getElementById("modal");
const modalBackdrop = modal.querySelector(".modal-backdrop");
const modalCard = modal.querySelector(".modal-card");
const modalDay = document.getElementById("modalDay");
const modalTitle = document.getElementById("modalTitle");
const modalDetail = document.getElementById("modalDetail");
const modalNote = document.getElementById("modalNote");
const modalSpotlight = modal.querySelector(".modal-spotlight");
const modalBurst = document.getElementById("modalBurst");
const modalChoices = document.getElementById("modalChoices");
const modalMedia = document.getElementById("modalMedia");
const modalImage = document.getElementById("modalImage");
const modalEmblem = document.getElementById("modalEmblem");
const modalRevealHint = document.getElementById("modalRevealHint");
const modalShareStoryBtn = document.getElementById("modalShareStory");
const modalShareStoryLabel = document.getElementById("modalShareStoryLabel");
const resetDemoBtn = document.getElementById("resetDemoProgress");
const demoPanel = document.getElementById("demoPanel");
const demoPrevDayBtn = document.getElementById("demoPrevDay");
const demoNextDayBtn = document.getElementById("demoNextDay");
const demoDayReadout = document.getElementById("demoDayReadout");
const demoDaySlider = document.getElementById("demoDaySlider");
const demoAutoOpenPrev = document.getElementById("demoAutoOpenPrev");
const demoLockNoImgBtn = document.getElementById("demoLockNoImgBtn");
const demoUnlockAllBtn = document.getElementById("demoUnlockAllBtn");
const demoLockAllBtn = document.getElementById("demoLockAllBtn");
const demoCloseAllBtn = document.getElementById("demoCloseAllBtn");
const demoDayPills = document.getElementById("demoDayPills");
const snow = document.getElementById("snow");

/** Caos fijo por defecto: posiciones mezcladas, días reales intactos */
const DEFAULT_LAYOUT = [14, 3, 21, 8, 1, 17, 24, 11, 5, 19, 2, 15, 9, 22, 6, 13, 18, 4, 23, 10, 16, 7, 20, 12];

/** 24 casillas empaquetadas en una rejilla 6×5 (escritorio) con algunas anchas, altas y una grande */
const GRID_SLOTS_DESKTOP = [
  { col: 0, row: 0, w: 1, h: 1 },
  { col: 1, row: 0, w: 2, h: 1 },
  { col: 3, row: 0, w: 1, h: 1 },
  { col: 4, row: 0, w: 1, h: 2 },
  { col: 5, row: 0, w: 1, h: 1 },
  { col: 0, row: 1, w: 1, h: 1 },
  { col: 1, row: 1, w: 1, h: 1 },
  { col: 2, row: 1, w: 1, h: 1 },
  { col: 3, row: 1, w: 1, h: 1 },
  { col: 5, row: 1, w: 1, h: 1 },
  { col: 0, row: 2, w: 1, h: 1 },
  { col: 1, row: 2, w: 1, h: 1 },
  { col: 2, row: 2, w: 2, h: 2 },
  { col: 4, row: 2, w: 1, h: 1 },
  { col: 5, row: 2, w: 1, h: 1 },
  { col: 0, row: 3, w: 1, h: 1 },
  { col: 1, row: 3, w: 1, h: 1 },
  { col: 4, row: 3, w: 1, h: 1 },
  { col: 5, row: 3, w: 1, h: 1 },
  { col: 0, row: 4, w: 2, h: 1 },
  { col: 2, row: 4, w: 1, h: 1 },
  { col: 3, row: 4, w: 1, h: 1 },
  { col: 4, row: 4, w: 1, h: 1 },
  { col: 5, row: 4, w: 1, h: 1 },
];

/** 24 casillas empaquetadas en una rejilla vertical 4×7 para móvil */
const GRID_SLOTS_MOBILE = [
  { col: 0, row: 0, w: 1, h: 1 },
  { col: 1, row: 0, w: 2, h: 1 },
  { col: 3, row: 0, w: 1, h: 1 },
  { col: 0, row: 1, w: 1, h: 1 },
  { col: 1, row: 1, w: 1, h: 1 },
  { col: 2, row: 1, w: 1, h: 1 },
  { col: 3, row: 1, w: 1, h: 2 },
  { col: 0, row: 2, w: 1, h: 1 },
  { col: 1, row: 2, w: 1, h: 1 },
  { col: 2, row: 2, w: 1, h: 1 },
  { col: 0, row: 3, w: 1, h: 1 },
  { col: 1, row: 3, w: 2, h: 1 },
  { col: 3, row: 3, w: 1, h: 1 },
  { col: 0, row: 4, w: 1, h: 2 },
  { col: 1, row: 4, w: 1, h: 1 },
  { col: 2, row: 4, w: 1, h: 1 },
  { col: 3, row: 4, w: 1, h: 1 },
  { col: 1, row: 5, w: 1, h: 1 },
  { col: 2, row: 5, w: 1, h: 1 },
  { col: 3, row: 5, w: 1, h: 1 },
  { col: 0, row: 6, w: 1, h: 1 },
  { col: 1, row: 6, w: 1, h: 1 },
  { col: 2, row: 6, w: 1, h: 1 },
  { col: 3, row: 6, w: 1, h: 1 },
];

const mobileMediaQuery = window.matchMedia("(max-width: 720px)");

/** @type {{ meta: any, prizes: any[] }} */
let data = null;
let currentModalDay = null;
let currentModalPrize = null;
let openingDay = null;
let isRevealingMystery = false;
let mysteryClicks = 0;

/** @type {number | null} null = lliure, 0 = abans d'advent, 1..24 = dia simulat */
let demoSimDay = null;
const demoUnlockedSet = new Set(Array.from({ length: 24 }, (_, i) => i + 1));

let countdownIntervalId = null;
let lastMadridDayKey = null;
let lockedHintDay = null;
let lockedToastTimer = null;
let lockedToastHideTimer = null;

function calendarTimeZone(meta = data?.meta) {
  return typeof meta?.timezone === "string" && meta.timezone.trim() ? meta.timezone.trim() : "Europe/Madrid";
}

function madridParts(date = new Date(), timeZone = calendarTimeZone()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const get = (type) => Number(parts.find((p) => p.type === type)?.value);
  return {
    year: get("year"),
    month: get("month"),
    day: get("day"),
    hour: get("hour") % 24,
    minute: get("minute"),
    second: get("second"),
  };
}

function madridDayKey(date = new Date()) {
  const p = madridParts(date);
  return `${p.year}-${p.month}-${p.day}`;
}

function madridMidnightUtcMs(year, month, day, timeZone = calendarTimeZone()) {
  const targetAsUtc = Date.UTC(year, month - 1, day, 0, 0, 0);
  let utcMs = targetAsUtc;
  for (let i = 0; i < 2; i += 1) {
    const p = madridParts(new Date(utcMs), timeZone);
    const shownAsUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    utcMs += targetAsUtc - shownAsUtc;
  }
  return utcMs;
}

function msUntilNextMadridMidnight(nowDate = new Date(), timeZone = calendarTimeZone()) {
  const p = madridParts(nowDate, timeZone);
  const nextUtc = new Date(Date.UTC(p.year, p.month - 1, p.day + 1, 0, 0, 0));
  const targetMs = madridMidnightUtcMs(
    nextUtc.getUTCFullYear(),
    nextUtc.getUTCMonth() + 1,
    nextUtc.getUTCDate(),
    timeZone
  );
  return Math.max(0, targetMs - nowDate.getTime());
}

function getNextUnlockInfo(meta = data?.meta, nowDate = new Date()) {
  if (!meta) return null;
  const now = madridParts(nowDate);
  const year = Number(meta.year) || now.year;

  if (isDemoActive(meta)) {
    if (demoSimDay === 0) {
      if (now.year < year || (now.year === year && now.month < 12)) {
        return { day: 1, remainingMs: Math.max(0, madridMidnightUtcMs(year, 12, 1) - nowDate.getTime()) };
      }
      return { day: 1, remainingMs: 3 * 86_400_000 + msUntilNextMadridMidnight(nowDate) };
    }
    if (demoSimDay !== null && demoSimDay >= 1 && demoSimDay < 24) {
      return { day: demoSimDay + 1, remainingMs: msUntilNextMadridMidnight(nowDate) };
    }
    if (demoSimDay === 24) return null;

    for (let d = 1; d <= 24; d += 1) {
      if (!demoUnlockedSet.has(d)) {
        return { day: d, remainingMs: msUntilNextMadridMidnight(nowDate) };
      }
    }
    return null;
  }

  if (now.year < year || (now.year === year && now.month < 12)) {
    return { day: 1, remainingMs: Math.max(0, madridMidnightUtcMs(year, 12, 1) - nowDate.getTime()) };
  }
  if (now.year === year && now.month === 12 && now.day < 24) {
    const nextDay = now.day + 1;
    return { day: nextDay, remainingMs: Math.max(0, madridMidnightUtcMs(year, 12, nextDay) - nowDate.getTime()) };
  }
  return null;
}

function getRemainingMsForDay(day, meta = data?.meta, nowDate = new Date()) {
  if (!meta) return null;
  const now = madridParts(nowDate);
  const year = Number(meta.year) || now.year;

  if (isDemoActive(meta)) {
    if (demoSimDay === 0) {
      if (now.year < year || (now.year === year && now.month < 12)) {
        return Math.max(0, madridMidnightUtcMs(year, 12, day) - nowDate.getTime());
      }
      return (day - 1 + 3) * 86_400_000 + msUntilNextMadridMidnight(nowDate);
    }
    if (demoSimDay !== null && demoSimDay >= 1 && demoSimDay < 24 && day > demoSimDay) {
      return (day - demoSimDay - 1) * 86_400_000 + msUntilNextMadridMidnight(nowDate);
    }
    const nextInfo = getNextUnlockInfo(meta, nowDate);
    if (nextInfo && nextInfo.day === day) {
      return nextInfo.remainingMs;
    }
    return null;
  }

  const ms = madridMidnightUtcMs(year, 12, day) - nowDate.getTime();
  return ms > 0 ? ms : null;
}

function splitDuration(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

function renderCountdownParts(ms) {
  const { days, hours, minutes, seconds } = splitDuration(ms);
  const chunks = [];
  if (days > 0) {
    chunks.push(`<span class="countdown-unit">${days}<small>d</small></span>`);
  }
  chunks.push(
    `<span class="countdown-unit">${pad2(hours)}<small>h</small></span>`,
    `<span class="countdown-unit">${pad2(minutes)}<small>m</small></span>`,
    `<span class="countdown-unit">${pad2(seconds)}<small>s</small></span>`
  );
  return chunks.join("");
}

function formatLockedDayMessage(day, ms) {
  if (ms === null || ms <= 0) {
    return `El dia ${day} encara no toca.`;
  }
  const { days, hours, minutes, seconds } = splitDuration(ms);
  if (days >= 1) {
    const dayWord = days === 1 ? "1 dia" : `${days} dies`;
    const verb = days === 1 ? "Falta" : "Falten";
    if (hours > 0) return `${verb} ${dayWord} i ${hours}h pel dia ${day}.`;
    return `${verb} ${dayWord} pel dia ${day}.`;
  }
  if (hours >= 1) {
    return `El dia ${day} s'obre d'aquí a ${hours}h ${pad2(minutes)}m.`;
  }
  if (minutes >= 1) {
    return `El dia ${day} s'obre d'aquí a ${minutes}m ${pad2(seconds)}s.`;
  }
  return `El dia ${day} s'obre d'aquí a ${seconds}s!`;
}

function hideLockedToast() {
  if (lockedToastTimer) {
    window.clearTimeout(lockedToastTimer);
    lockedToastTimer = null;
  }
  if (lockedToastHideTimer) {
    window.clearTimeout(lockedToastHideTimer);
    lockedToastHideTimer = null;
  }
  if (!lockedToast) return;
  lockedToast.classList.remove("is-visible");
  lockedToast.hidden = true;
}

function showLockedToast(message) {
  if (!lockedToast) return;
  if (lockedToastTimer) window.clearTimeout(lockedToastTimer);
  if (lockedToastHideTimer) window.clearTimeout(lockedToastHideTimer);

  lockedToast.textContent = message;
  lockedToast.hidden = false;
  void lockedToast.offsetWidth;
  lockedToast.classList.add("is-visible");

  lockedToastTimer = window.setTimeout(() => {
    lockedToastTimer = null;
    lockedToast.classList.remove("is-visible");
    lockedToastHideTimer = window.setTimeout(() => {
      lockedToastHideTimer = null;
      lockedToast.hidden = true;
    }, 240);
  }, 2600);
}

function updateCountdownUi() {
  if (!data || !calendarCountdown) return;

  const nowDate = new Date();
  const currentKey = madridDayKey(nowDate);
  if (!isDemoActive(data.meta) && lastMadridDayKey && currentKey !== lastMadridDayKey) {
    lastMadridDayKey = currentKey;
    lockedHintDay = null;
    hideLockedToast();
    renderCalendar();
    return;
  }
  lastMadridDayKey = currentKey;

  const info = getNextUnlockInfo(data.meta, nowDate);
  if (!info) {
    calendarCountdown.hidden = true;
    return;
  }

  calendarCountdown.hidden = false;

  const opened = loadOpened();
  const available = Array.from({ length: 24 }, (_, i) => i + 1).filter((d) => canOpenDay(d, data.meta));
  const openedAvailable = available.filter((d) => isDayOpen(d, data.meta, opened));
  const isWaiting = available.length === 0 || openedAvailable.length >= available.length;
  calendarCountdown.classList.toggle("is-waiting", isWaiting);

  if (countdownTargetText) {
    countdownTargetText.textContent = info.day === 1 ? "Comença · Dia 1" : `Proper · Dia ${info.day}`;
  }
  if (countdownTime) {
    countdownTime.innerHTML = renderCountdownParts(info.remainingMs);
  }

  if (lockedHintDay !== null && !canOpenDay(lockedHintDay, data.meta)) {
    const msg = formatLockedDayMessage(lockedHintDay, getRemainingMsForDay(lockedHintDay, data.meta, nowDate));
    calendarHint.textContent = msg;
    if (lockedToast && !lockedToast.hidden) {
      lockedToast.textContent = msg;
    }
  }
}

function startCountdownLoop() {
  if (countdownIntervalId !== null) {
    window.clearInterval(countdownIntervalId);
  }
  lastMadridDayKey = madridDayKey();
  updateCountdownUi();
  countdownIntervalId = window.setInterval(updateCountdownUi, 1000);
}

function loadDayList(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map(Number).filter(Boolean) : [];
  } catch {
    return [];
  }
}

function saveDayList(key, days) {
  try {
    localStorage.setItem(key, JSON.stringify([...new Set(days)].sort((a, b) => a - b)));
  } catch {
    // Ignorar si localStorage no està disponible
  }
}

function loadOpened() {
  return loadDayList(STORAGE_OPENED);
}

function saveOpened(days) {
  saveDayList(STORAGE_OPENED, days);
}

function loadRevealed() {
  return loadDayList(STORAGE_REVEALED);
}

function saveRevealed(days) {
  saveDayList(STORAGE_REVEALED, days);
}

function loadPicked() {
  return loadDayList(STORAGE_PICKED);
}

function savePicked(days) {
  saveDayList(STORAGE_PICKED, days);
}

function mysteryImageFor(prize) {
  return typeof prize?.mysteryImage === "string" ? prize.mysteryImage.trim() : "";
}

function mainImageFor(prize) {
  return typeof prize?.image === "string" ? prize.image.trim() : "";
}

function storyImageFor(prize) {
  if (typeof prize?.storyImage === "string" && prize.storyImage.trim()) {
    return prize.storyImage.trim();
  }
  return mainImageFor(prize);
}

function isChoicePending(day, prize) {
  if (isAutoOpenedDay(day)) return false;
  return Boolean(prize?.pickOne) && !loadPicked().includes(day);
}

function isMysteryPending(day, prize) {
  if (isAutoOpenedDay(day)) return false;
  return Boolean(mysteryImageFor(prize)) && !loadRevealed().includes(day);
}

function isAnySecretPending(day, prize) {
  return isChoicePending(day, prize) || isMysteryPending(day, prize);
}

function choicePreviewImageFor(prize) {
  if (typeof prize?.choicePreviewImage === "string" && prize.choicePreviewImage.trim()) {
    return prize.choicePreviewImage.trim();
  }
  if (typeof data?.meta?.choicePreviewImage === "string" && data.meta.choicePreviewImage.trim()) {
    return data.meta.choicePreviewImage.trim();
  }
  return "";
}

function visibleImageForDay(day, prize) {
  if (isChoicePending(day, prize)) return choicePreviewImageFor(prize);
  if (isMysteryPending(day, prize)) return mysteryImageFor(prize);
  return mainImageFor(prize);
}

function visibleTitleForDay(day, prize) {
  if (isChoicePending(day, prize)) return "Tria una opció";
  if (isMysteryPending(day, prize)) return "Què deu ser?";
  return prize?.title || `Dia ${day}`;
}

function demoMode() {
  const params = new URLSearchParams(location.search);
  return params.get("demo") === "1" || params.get("preview") === "1";
}

function isDemoActive(meta = data?.meta) {
  return Boolean(meta?.debugUnlockAll || demoMode());
}

function canOpenDay(dayNumber, meta) {
  if (isDemoActive(meta)) {
    return demoUnlockedSet.has(dayNumber);
  }

  const now = madridParts();
  const year = Number(meta.year) || now.year;

  if (now.year > year) return true;
  if (now.year < year) return false;
  if (now.month < 12) return false;
  return dayNumber <= now.day;
}

function isAutoOpenedDay(dayNumber, meta = data?.meta) {
  if (!meta) return false;
  if (isDemoActive(meta)) {
    return (
      Boolean(demoAutoOpenPrev?.checked) &&
      demoSimDay !== null &&
      demoSimDay >= 1 &&
      demoSimDay <= 24 &&
      dayNumber <= demoSimDay - AUTO_OPEN_GRACE_DAYS
    );
  }

  const now = madridParts();
  const year = Number(meta.year) || now.year;

  if (now.year > year) return true;
  if (now.year < year) return false;
  if (now.month < 12) return false;
  return dayNumber <= now.day - AUTO_OPEN_GRACE_DAYS;
}

function isDayOpen(dayNumber, meta = data?.meta, opened = loadOpened()) {
  if (!canOpenDay(dayNumber, meta)) return false;
  return isAutoOpenedDay(dayNumber, meta) || opened.includes(dayNumber);
}

function isTodayDay(dayNumber, meta) {
  if (isDemoActive(meta)) {
    return demoSimDay !== null && demoSimDay >= 1 && demoSimDay <= 24 && dayNumber === demoSimDay;
  }
  const now = madridParts();
  const year = Number(meta.year) || now.year;
  return now.year === year && now.month === 12 && now.day === dayNumber;
}

function prizeFor(day) {
  return data.prizes.find((p) => Number(p.day) === day);
}

function layoutOrder() {
  const raw = data?.meta?.layoutOrder;
  if (Array.isArray(raw) && raw.length === 24) {
    const nums = raw.map(Number);
    const set = new Set(nums);
    if (nums.every((n) => n >= 1 && n <= 24) && set.size === 24) return nums;
  }
  return DEFAULT_LAYOUT;
}

function slotGeometry(slotIndex) {
  const slots = mobileMediaQuery.matches ? GRID_SLOTS_MOBILE : GRID_SLOTS_DESKTOP;
  return slots[slotIndex] || { col: slotIndex % 6, row: Math.floor(slotIndex / 6), w: 1, h: 1 };
}

function dayAriaLabel(day, prize, openable, isOpen) {
  if (!openable) return `Dia ${day}, encara tancat`;
  if (!isOpen) return `Dia ${day}, disponible`;
  return `Dia ${day}, obert: ${visibleTitleForDay(day, prize)}`;
}

function emblemKindForPrize(day, prize) {
  const text = `${prize?.title || ""} ${prize?.detail || ""}`.toLowerCase();
  if (day === 24 || /viatge|viaje|vol|escapada/.test(text)) return "trip";
  if (/foto|collage|àlbum|album/.test(text)) return "photo";
  if (/joc|juego|cart/.test(text)) return "game";
  if (/cupó|cupon|cupón|peli|massatge|masaje|plan/.test(text)) return "ticket";
  if (/esmorzar|desayuno|xocolata|chocolate|manta|cafè|cafe/.test(text)) return "mug";
  if (/sopar|cena|dinar|smash|capadoccia|burger|restaurant/.test(text)) return "cloche";
  if (/kinder|chocobon|milkybar|lleng|claus|kojak|raffaello|pringles|dolç|xuxe|chuche/.test(text)) return "candy";
  return "gift";
}

function emblemSvgForPrize(day, prize) {
  const kind = emblemKindForPrize(day, prize);
  let inner = "";

  switch (kind) {
    case "candy":
      inner = `
        <g transform="rotate(-10 24 24)" stroke="#2b2826" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 18 L15 24 L6 30 Z" fill="#e8c59e" />
          <path d="M42 18 L33 24 L42 30 Z" fill="#e8c59e" />
          <rect x="13" y="14" width="22" height="20" rx="10" fill="#c95d53" />
          <path d="M18.5 18.5 C21 16.8 24.5 16.8 27 18.5" fill="none" stroke="#f2ebe0" stroke-width="2.5" />
        </g>`;
      break;
    case "ticket":
      inner = `
        <g transform="rotate(-6 24 24)" stroke="#2b2826" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <path d="M7 15 H41 V20.8 A3.4 3.4 0 0 0 41 27.2 V33 H7 V27.2 A3.4 3.4 0 0 0 7 20.8 Z" fill="#e8c59e" />
          <line x1="17" y1="18.5" x2="17" y2="29.5" stroke="#2b2826" stroke-width="2" stroke-dasharray="2.5 3" />
          <path d="M29 27.8 C29 27.8 24.2 24.7 24.2 21.8 C24.2 20.2 25.5 19.1 27 19.1 C27.9 19.1 28.6 19.6 29 20.3 C29.4 19.6 30.1 19.1 31 19.1 C32.5 19.1 33.8 20.2 33.8 21.8 C33.8 24.7 29 27.8 29 27.8 Z" fill="#c95d53" stroke-width="2.2" />
        </g>`;
      break;
    case "mug":
      inner = `
        <g stroke="#2b2826" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <path d="M32 21 H36 A4.5 4.5 0 0 1 36 30 H32" fill="none" />
          <path d="M12 18 H32 V29 A7.5 7.5 0 0 1 24.5 36.5 H19.5 A7.5 7.5 0 0 1 12 29 Z" fill="#f2ebe0" />
          <path d="M18.5 13 C17.5 11 19.5 9.5 18.5 7.5" fill="none" stroke="#e8c59e" stroke-width="2.6" />
          <path d="M25.5 13 C24.5 11 26.5 9.5 25.5 7.5" fill="none" stroke="#e8c59e" stroke-width="2.6" />
          <path d="M22 30.2 C22 30.2 18 27.5 18 25 C18 23.6 19.1 22.6 20.4 22.6 C21.2 22.6 21.7 23 22 23.6 C22.3 23 22.8 22.6 23.6 22.6 C24.9 22.6 26 23.6 26 25 C26 27.5 22 30.2 22 30.2 Z" fill="#c95d53" stroke-width="2.1" />
        </g>`;
      break;
    case "cloche":
      inner = `
        <g stroke="#2b2826" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="24" cy="13" r="3" fill="#e8c59e" />
          <path d="M10 31 A14 14 0 0 1 38 31 Z" fill="#f2ebe0" />
          <path d="M16 25.5 A9 9 0 0 1 22 20" fill="none" stroke="#8da89c" stroke-width="2.4" />
          <rect x="7" y="31" width="34" height="5" rx="2.5" fill="#e8c59e" />
        </g>`;
      break;
    case "photo":
      inner = `
        <g transform="rotate(-6 24 24)" stroke="#2b2826" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <rect x="11" y="8" width="26" height="32" rx="3" fill="#f2ebe0" />
          <rect x="15" y="12" width="18" height="18" rx="1.5" fill="#8da89c" stroke-width="2.4" />
          <path d="M24 25.4 C24 25.4 19.6 22.5 19.6 19.8 C19.6 18.4 20.7 17.4 22.1 17.4 C22.9 17.4 23.6 17.8 24 18.5 C24.4 17.8 25.1 17.4 25.9 17.4 C27.3 17.4 28.4 18.4 28.4 19.8 C28.4 22.5 24 25.4 24 25.4 Z" fill="#c95d53" stroke-width="2.1" />
        </g>`;
      break;
    case "game":
      inner = `
        <g transform="rotate(8 24 24)">
          <rect x="11" y="11" width="26" height="26" rx="5.5" fill="#f2ebe0" stroke="#2b2826" stroke-width="3" />
          <circle cx="18" cy="18" r="2.3" fill="#2b2826" />
          <circle cx="30" cy="18" r="2.3" fill="#2b2826" />
          <circle cx="24" cy="24" r="2.6" fill="#c95d53" />
          <circle cx="18" cy="30" r="2.3" fill="#2b2826" />
          <circle cx="30" cy="30" r="2.3" fill="#2b2826" />
        </g>`;
      break;
    case "trip":
      inner = `
        <g stroke="#2b2826" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="24" cy="25" r="13.5" fill="#e8c59e" />
          <path d="M9 23.5 L39 12 L28.5 37.5 L21.8 27.8 Z" fill="#f2ebe0" />
          <path d="M39 12 L21.8 27.8" fill="none" stroke-width="2.4" />
        </g>`;
      break;
    default:
      inner = `
        <g stroke="#2b2826" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <rect x="12" y="22" width="24" height="17" rx="2.5" fill="#f2ebe0" />
          <rect x="10" y="17" width="28" height="6" rx="2" fill="#e8c59e" />
          <rect x="21.5" y="17" width="5" height="22" fill="#c95d53" />
          <path d="M24 17 C19 17 16 13.5 18 11 C20 8.5 23.5 12 24 17 Z M24 17 C29 17 32 13.5 30 11 C28 8.5 24.5 12 24 17 Z" fill="#c95d53" />
        </g>`;
      break;
  }

  return `<svg class="day-back-emblem" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${inner}</svg>`;
}

function choiceCardsEmblemSvg() {
  return `<svg class="day-back-emblem" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
    <g stroke="#2b2826" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      <rect x="7" y="10" width="21" height="28" rx="4" transform="rotate(-10 17.5 24)" fill="#e8c59e" />
      <rect x="20" y="10" width="21" height="28" rx="4" transform="rotate(10 30.5 24)" fill="#c95d53" />
      <path d="M28.5 20.5 C28.5 18.8 30 17.8 31.4 18.2 C32.8 18.6 33.2 20.2 32 21.3 C31 22.2 30.5 22.8 30.5 24.2" fill="none" stroke="#f2ebe0" stroke-width="2.5" />
      <circle cx="30.4" cy="27.5" r="1.3" fill="#f2ebe0" stroke="none" />
    </g>
  </svg>`;
}

function choiceCardArtSvg(variant = 0) {
  const ribbonFill = variant === 0 ? "#c95d53" : "#e8c59e";
  const boxTopFill = variant === 0 ? "#e8c59e" : "#f2ebe0";
  const badgeMark = variant === 0 ? "✦" : "★";
  return `<svg viewBox="0 0 72 72" aria-hidden="true" focusable="false">
    <g stroke="#2b2826" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="36" cy="37" r="26" fill="rgba(240, 201, 160, 0.14)" stroke="rgba(240, 201, 160, 0.45)" stroke-width="1.6" stroke-dasharray="4 4" />
      <rect x="17" y="33" width="38" height="25" rx="4.5" fill="#f2ebe0" />
      <rect x="14" y="25" width="44" height="9.5" rx="3.5" fill="${boxTopFill}" />
      <rect x="32" y="25" width="8" height="33" fill="${ribbonFill}" />
      <path d="M36 25 C28 25 23 19.5 26.5 15.5 C29.5 12 35 17 36 25 Z M36 25 C44 25 49 19.5 45.5 15.5 C42.5 12 37 17 36 25 Z" fill="${ribbonFill}" />
    </g>
    <circle cx="53" cy="18" r="8" fill="#e8c59e" stroke="#2b2826" stroke-width="2.4" />
    <text x="53" y="21.5" text-anchor="middle" fill="#2b2826" font-family="var(--font-display)" font-weight="800" font-size="11">${badgeMark}</text>
  </svg>`;
}

function renderDayBack(backEl, day, prize, { hideSpoiler = false } = {}) {
  if (hideSpoiler) {
    backEl.classList.remove("has-img", "has-emblem");
    backEl.innerHTML = `<span class="day-back-glow" aria-hidden="true"></span>`;
    return;
  }

  const choicePending = isChoicePending(day, prize);
  const imgPath = visibleImageForDay(day, prize);
  const title = visibleTitleForDay(day, prize);
  const sparklesHtml = `
    <span class="day-back-sparkles" aria-hidden="true">
      <svg class="sparkle sparkle-a" viewBox="0 0 16 16" focusable="false">
        <path d="M8 1 L9.7 6.3 L15 8 L9.7 9.7 L8 15 L6.3 9.7 L1 8 L6.3 6.3 Z" />
      </svg>
      <svg class="sparkle sparkle-b" viewBox="0 0 16 16" focusable="false">
        <path d="M8 1 L9.7 6.3 L15 8 L9.7 9.7 L8 15 L6.3 9.7 L1 8 L6.3 6.3 Z" />
      </svg>
      <span class="sparkle sparkle-c"></span>
    </span>
  `;

  const renderEmblemFallback = () => {
    backEl.classList.remove("has-img");
    backEl.classList.add("has-emblem");
    backEl.innerHTML = `
      ${sparklesHtml}
      <span class="day-back-num">${day}</span>
      ${choicePending ? choiceCardsEmblemSvg() : emblemSvgForPrize(day, prize)}
      <span class="day-back-label">${escapeHtml(title)}</span>
    `;
  };

  if (imgPath) {
    backEl.classList.add("has-img");
    backEl.classList.remove("has-emblem");
    backEl.innerHTML = `
      ${sparklesHtml}
      <span class="day-back-num">${day}</span>
      <img class="day-back-img" src="${escapeHtml(imgPath)}" alt="" decoding="async" />
      <span class="day-back-label">${escapeHtml(title)}</span>
    `;
    const imgEl = backEl.querySelector(".day-back-img");
    imgEl?.addEventListener("error", renderEmblemFallback, { once: true });
  } else {
    renderEmblemFallback();
  }
}

function refreshDayCell(day, options = {}) {
  const cell = calendarEl.querySelector(`[data-day="${day}"]`);
  if (!cell) return;
  const prize = prizeFor(day);
  const isOpen = cell.classList.contains("is-open");
  cell.classList.toggle("is-mystery-pending", isOpen && !options.hideSpoiler && isAnySecretPending(day, prize));
  const backEl = cell.querySelector(".day-back");
  if (backEl) renderDayBack(backEl, day, prize, options);
  cell.setAttribute("aria-label", dayAriaLabel(day, prize, canOpenDay(day, data.meta), isOpen));
}

function renderCalendar() {
  lockedHintDay = null;
  hideLockedToast();
  const opened = loadOpened();
  const meta = data.meta;
  const order = layoutOrder();
  calendarEl.innerHTML = "";

  order.forEach((day, slotIndex) => {
    const { col, row, w, h } = slotGeometry(slotIndex);
    const openable = canOpenDay(day, meta);
    const isOpen = isDayOpen(day, meta, opened);
    const prize = prizeFor(day);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "day";
    btn.setAttribute("role", "listitem");
    btn.style.gridColumn = `${col + 1} / span ${w}`;
    btn.style.gridRow = `${row + 1} / span ${h}`;
    btn.style.setProperty("--col", String(col));
    btn.style.setProperty("--row", String(row));
    btn.style.setProperty("--span-col", String(w));
    btn.style.setProperty("--span-row", String(h));
    btn.style.setProperty("--idle-delay", `${-((day * 1.37) % 4.6).toFixed(2)}s`);
    btn.style.setProperty("--idle-dur", `${(3.2 + ((day * 0.61) % 1.5)).toFixed(2)}s`);
    btn.style.setProperty("--idle-tilt", day % 2 === 0 ? "3.2deg" : "-3.2deg");
    btn.dataset.day = String(day);
    btn.dataset.tint = String((day - 1) % 6);
    btn.dataset.span = `${w}x${h}`;

    if (!openable) btn.classList.add("is-locked");
    if (isOpen) btn.classList.add("is-open");
    if (isOpen && isAnySecretPending(day, prize)) btn.classList.add("is-mystery-pending");
    if (isTodayDay(day, meta)) btn.classList.add("is-today");

    btn.setAttribute("aria-label", dayAriaLabel(day, prize, openable, isOpen));

    const backEl = document.createElement("div");
    backEl.className = "day-back";
    backEl.setAttribute("aria-hidden", "true");
    renderDayBack(backEl, day, prize, { hideSpoiler: !isOpen });

    const flapEl = document.createElement("div");
    flapEl.className = "day-flap";
    flapEl.innerHTML = `<span class="day-num">${day}</span>`;

    btn.append(backEl, flapEl);
    btn.addEventListener("click", () => onDayClick(day));
    calendarEl.appendChild(btn);
  });

  updateStatus();
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function updateStatus() {
  const now = madridParts();
  const meta = data.meta;
  const year = Number(meta.year) || now.year;
  const opened = loadOpened();
  const available = Array.from({ length: 24 }, (_, i) => i + 1).filter((d) => canOpenDay(d, meta));
  const openedAvailable = available.filter((d) => isDayOpen(d, meta, opened));

  let message;
  if (isDemoActive(meta)) {
    if (demoSimDay === 0) {
      message = `S'obre l'1 de desembre de ${year} (hora de Madrid)`;
    } else if (demoSimDay !== null && demoSimDay >= 1 && demoSimDay <= 24) {
      message = `Avui ${demoSimDay} des · ${openedAvailable.length}/${available.length} obertes`;
    } else {
      message = `Mode demo · ${available.length}/24 desbloquejades · ${openedAvailable.length} obertes`;
    }
  } else if (now.year < year || (now.year === year && now.month < 12)) {
    message = `S'obre l'1 de desembre de ${year} (hora de Madrid)`;
  } else if (now.year === year && now.month === 12 && now.day <= 24) {
    message = `Avui ${now.day} des · ${openedAvailable.length}/${available.length} obertes`;
  } else {
    message = `Calendari ${year} · ${openedAvailable.length}/24 obertes`;
  }

  statusPill.textContent = message;

  if (available.length === 0) {
    calendarHint.textContent = "Les finestretes continuen tancades fins a l'1 de desembre. Paciència, Pelusa.";
  } else if (openedAvailable.length < available.length) {
    calendarHint.textContent = "Toca una finestreta disponible per aixecar-la.";
  } else {
    calendarHint.textContent = "Toca qualsevol finestreta oberta per tornar a veure el regal.";
  }

  syncDemoPanelUi();
  updateCountdownUi();
}

function syncDemoPanelUi() {
  if (!demoPanel || !data || !isDemoActive(data.meta)) return;

  if (demoDayReadout) {
    if (demoSimDay === 0) {
      demoDayReadout.textContent = "Abans d'advent (0 des)";
    } else if (demoSimDay !== null && demoSimDay >= 1 && demoSimDay <= 24) {
      demoDayReadout.textContent = `Dia ${demoSimDay} de desembre`;
    } else if (demoUnlockedSet.size === 24) {
      demoDayReadout.textContent = "Tots desbloquejats";
    } else if (demoUnlockedSet.size === 0) {
      demoDayReadout.textContent = "Tots bloquejats";
    } else {
      demoDayReadout.textContent = `${demoUnlockedSet.size}/24 desbloquejats`;
    }
  }

  if (demoDaySlider) {
    const sliderVal = demoSimDay === null ? (demoUnlockedSet.size === 0 ? 0 : 25) : demoSimDay;
    demoDaySlider.value = String(sliderVal);
  }

  if (demoDayPills) {
    demoDayPills.querySelectorAll("[data-demo-day]").forEach((btn) => {
      const d = Number(btn.dataset.demoDay);
      const unlocked = demoUnlockedSet.has(d);
      const isSimToday = demoSimDay !== null && demoSimDay === d;
      btn.classList.toggle("is-unlocked", unlocked);
      btn.classList.toggle("is-locked", !unlocked);
      btn.classList.toggle("is-sim-today", isSimToday);
      btn.setAttribute("aria-pressed", String(unlocked));
      btn.title = unlocked ? `Dia ${d}: desbloquejat (toca per bloquejar)` : `Dia ${d}: bloquejat (toca per desbloquejar)`;
    });
  }
}

function applyDemoSimulatedDay(sliderVal) {
  const val = Math.max(0, Math.min(25, Number(sliderVal)));
  openingDay = null;
  if (!modal.hidden) closeModal();

  if (val === 0) {
    demoSimDay = 0;
    demoUnlockedSet.clear();
    if (demoAutoOpenPrev?.checked) saveOpened([]);
  } else if (val >= 1 && val <= 24) {
    demoSimDay = val;
    demoUnlockedSet.clear();
    for (let d = 1; d <= val; d += 1) demoUnlockedSet.add(d);
    if (demoAutoOpenPrev?.checked) {
      saveOpened([]);
    }
  } else {
    demoSimDay = null;
    demoUnlockedSet.clear();
    for (let d = 1; d <= 24; d += 1) demoUnlockedSet.add(d);
  }

  renderCalendar();
}

function buildDemoDayPills() {
  if (!demoDayPills) return;
  demoDayPills.innerHTML = "";
  for (let d = 1; d <= 24; d += 1) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "demo-day-pill is-unlocked";
    btn.dataset.demoDay = String(d);
    btn.textContent = String(d);
    btn.addEventListener("click", () => {
      if (demoUnlockedSet.has(d)) {
        demoUnlockedSet.delete(d);
      } else {
        demoUnlockedSet.add(d);
      }
      if (demoSimDay !== null && d !== demoSimDay) {
        demoSimDay = null;
      }
      renderCalendar();
    });
    demoDayPills.appendChild(btn);
  }
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function onDayClick(day) {
  if (openingDay !== null) return;

  const meta = data.meta;
  const cell = calendarEl.querySelector(`[data-day="${day}"]`);
  if (!canOpenDay(day, meta)) {
    lockedHintDay = day;
    const msg = formatLockedDayMessage(day, getRemainingMsForDay(day, meta));
    calendarHint.textContent = msg;
    shakeHint();

    if (cell && !prefersReducedMotion()) {
      cell.animate(
        [
          { transform: "translateX(0)" },
          { transform: "translateX(-4px)" },
          { transform: "translateX(4px)" },
          { transform: "translateX(-2px)" },
          { transform: "translateX(0)" },
        ],
        { duration: 260, easing: "ease-in-out" }
      );
    }

    const hintRect = calendarHint.getBoundingClientRect();
    const hintVisible = hintRect.top >= 8 && hintRect.bottom <= window.innerHeight - 8;
    if (!hintVisible) {
      showLockedToast(msg);
    }
    return;
  }

  lockedHintDay = null;
  hideLockedToast();

  const prize = prizeFor(day);
  const opened = loadOpened();
  const already = isDayOpen(day, meta, opened);

  if (!already) {
    opened.push(day);
    saveOpened(opened);
    cell?.classList.remove("is-locked");
    cell?.classList.add("is-opening", "is-open");
    refreshDayCell(day, { hideSpoiler: true });
    updateStatus();

    const delay = prefersReducedMotion() ? 0 : 720;
    openingDay = day;
    window.setTimeout(() => {
      cell?.classList.remove("is-opening");
      openingDay = null;
      refreshDayCell(day);
      openModal(day, prize, cell, { isFirstOpen: true });
    }, delay);
    return;
  }

  openModal(day, prize, cell, { isFirstOpen: false });
  updateStatus();
}

function spawnModalBurst(mode = "normal") {
  if (!modalBurst || prefersReducedMotion()) return;
  modalBurst.innerHTML = "";

  const counts = { spark: 8, boop: 12, normal: 16, grand: 26 };
  const count = counts[mode] || 16;
  const colors = ["#e8c59e", "#c95d53", "#f2ebe0", "#8da89c", "#ffd9a8"];
  const shapes = ["is-star", "is-pill", "is-dot"];

  for (let i = 0; i < count; i += 1) {
    const p = document.createElement("span");
    const shape = shapes[i % shapes.length];
    p.className = `burst-particle ${shape}`;

    const baseAngle = (Math.PI * 2 * i) / count;
    const angle = baseAngle + (Math.random() - 0.5) * 0.35;
    const minDist = mode === "grand" ? 75 : mode === "spark" ? 45 : 60;
    const maxDist = mode === "grand" ? 165 : mode === "spark" ? 95 : 130;
    const dist = minDist + Math.random() * (maxDist - minDist);

    const tx = Math.round(Math.cos(angle) * dist);
    const ty = Math.round(Math.sin(angle) * dist - (mode === "grand" ? 12 : 6));
    const rot = Math.round((Math.random() - 0.5) * 260);
    const dur = (0.55 + Math.random() * 0.35).toFixed(2);
    const delay = (Math.random() * 0.08).toFixed(2);

    p.style.setProperty("--tx", `${tx}px`);
    p.style.setProperty("--ty", `${ty}px`);
    p.style.setProperty("--rot", `${rot}deg`);
    p.style.setProperty("--dur", `${dur}s`);
    p.style.setProperty("--delay", `${delay}s`);
    p.style.setProperty("--p-color", colors[i % colors.length]);

    modalBurst.appendChild(p);
  }
}

function shakeHint() {
  calendarHint.animate(
    [
      { transform: "translateX(0)" },
      { transform: "translateX(-6px)" },
      { transform: "translateX(6px)" },
      { transform: "translateX(0)" },
    ],
    { duration: 280, easing: "ease-in-out" }
  );
}

function setModalMysteryState(isMystery) {
  modalMedia.classList.toggle("is-mystery", isMystery);
  modalRevealHint.hidden = !isMystery;
  if (isMystery) {
    modalMedia.setAttribute("role", "button");
    modalMedia.setAttribute("tabindex", "0");
    modalMedia.setAttribute("aria-label", "Toca la imatge per descobrir el regal");
  } else {
    modalMedia.removeAttribute("role");
    modalMedia.removeAttribute("tabindex");
    modalMedia.removeAttribute("aria-label");
  }
}

const MYSTERY_STEPS = [
  { hint: "Toca per descobrir-ho", detail: "Toca la silueta misteriosa per desvelar el regal." },
  { hint: "2 tocs més…", detail: "Alguna cosa es mou allà dins!" },
  { hint: "Últim toc!", detail: "Ja gairebé hi som… un toc més!" },
];

function renderModalContent(day, prize) {
  const choicePending = isChoicePending(day, prize);
  const mysteryPending = isMysteryPending(day, prize);
  modalDay.textContent = choicePending
    ? `Dia ${day} · Elecció`
    : mysteryPending
      ? `Dia ${day} · Misteri`
      : `✦ Dia ${day} ✦`;

  if (modalShareStoryBtn) {
    modalShareStoryBtn.hidden = true;
    modalShareStoryBtn.disabled = false;
  }
  if (modalShareStoryLabel) {
    modalShareStoryLabel.textContent = "Pujar a Instagram Stories";
  }

  if (choicePending) {
    if (modalSpotlight) delete modalSpotlight.dataset.mysteryStep;
    modalTitle.textContent = "Tria la teva sort!";
    modalDetail.textContent = "Dues cartes misterioses… Quina amaga el teu regal d'avui?";
    modalNote.textContent = "";
    modalMedia.hidden = true;
    setModalMysteryState(false);

    if (modalChoices) {
      modalChoices.hidden = false;
      const customCards = Array.isArray(prize?.choiceImages)
        ? prize.choiceImages
        : Array.isArray(data?.meta?.choiceImages)
          ? data.meta.choiceImages
          : [];

      modalChoices.querySelectorAll(".choice-card").forEach((card, idx) => {
        card.disabled = false;
        card.classList.remove("is-picked", "is-dismissed");
        const artEl = card.querySelector(".choice-card-art");
        if (!artEl) return;

        const customSrc = typeof customCards[idx] === "string" ? customCards[idx].trim() : "";
        if (customSrc) {
          artEl.innerHTML = `<img class="choice-card-img" src="${escapeHtml(customSrc)}" alt="" decoding="async" />`;
          artEl.querySelector("img")?.addEventListener(
            "error",
            () => {
              artEl.innerHTML = choiceCardArtSvg(idx);
            },
            { once: true }
          );
        } else {
          artEl.innerHTML = choiceCardArtSvg(idx);
        }
      });
    }
    return;
  }

  if (modalChoices) {
    modalChoices.hidden = true;
  }

  if (mysteryPending) {
    const step = MYSTERY_STEPS[Math.min(mysteryClicks, MYSTERY_STEPS.length - 1)];
    modalTitle.textContent = "Què deu ser…?";
    modalDetail.textContent = step.detail;
    modalNote.textContent = "";
    modalImage.onerror = null;
    modalImage.src = mysteryImageFor(prize);
    modalImage.alt = `Regal misteriós del dia ${day}`;
    modalImage.hidden = false;
    if (modalEmblem) {
      modalEmblem.hidden = true;
      modalEmblem.innerHTML = "";
    }
    modalMedia.hidden = false;
    setModalMysteryState(true);
    modalRevealHint.textContent = step.hint;
    if (modalSpotlight) modalSpotlight.dataset.mysteryStep = String(mysteryClicks);
    return;
  }

  if (modalSpotlight) delete modalSpotlight.dataset.mysteryStep;
  modalTitle.textContent = prize?.title || `Sorpresa del dia ${day}`;
  modalDetail.textContent = prize?.detail || "";
  modalNote.textContent = prize?.note || "";

  const showEmblemInModal = () => {
    modalImage.onerror = null;
    modalImage.removeAttribute("src");
    modalImage.alt = "";
    modalImage.hidden = true;
    if (modalEmblem) {
      modalEmblem.innerHTML = emblemSvgForPrize(day, prize);
      modalEmblem.hidden = false;
    }
    modalMedia.hidden = false;
  };

  const imagePath = mainImageFor(prize);
  if (imagePath) {
    modalImage.onerror = showEmblemInModal;
    modalImage.src = imagePath;
    modalImage.alt = prize?.title ? `Imatge de ${prize.title}` : `Imatge del dia ${day}`;
    modalImage.hidden = false;
    if (modalEmblem) {
      modalEmblem.hidden = true;
      modalEmblem.innerHTML = "";
    }
    modalMedia.hidden = false;
  } else {
    showEmblemInModal();
  }

  if (modalShareStoryBtn && (prize?.shareToStories || day === 12)) {
    modalShareStoryBtn.hidden = false;
  }

  setModalMysteryState(false);
}

function chooseMysteryCard(pickedCard) {
  if (isRevealingMystery || currentModalDay === null || !isChoicePending(currentModalDay, currentModalPrize)) return;

  const day = currentModalDay;
  const prize = currentModalPrize;
  const picked = loadPicked();
  picked.push(day);
  savePicked(picked);

  const finishChoice = () => {
    isRevealingMystery = false;
    modalSpotlight?.classList.remove("is-charging", "is-revealing", "is-card-flipping");
    if (modalSpotlight) {
      void modalSpotlight.offsetWidth;
      modalSpotlight.classList.add("is-card-flipping");
    }

    if (currentModalDay === day) {
      renderModalContent(day, prize);
      spawnModalBurst(isMysteryPending(day, prize) ? "spark" : "grand");
    }
    refreshDayCell(day);
  };

  isRevealingMystery = true;
  spawnModalBurst("spark");
  modalTitle.textContent = "Bona elecció…!";
  modalDetail.textContent = "Descobrint què hi ha darrere…";

  if (modalChoices) {
    modalChoices.querySelectorAll(".choice-card").forEach((card) => {
      card.disabled = true;
      if (card === pickedCard) {
        card.classList.add("is-picked");
      } else {
        card.classList.add("is-dismissed");
      }
    });
  }

  modalSpotlight?.classList.remove("is-revealing", "is-charging", "is-card-flipping");
  void modalSpotlight?.offsetWidth;
  modalSpotlight?.classList.add("is-charging");

  window.setTimeout(finishChoice, prefersReducedMotion() ? 220 : 660);
}

async function sharePrizeImageToStory() {
  if (!currentModalPrize || !modalShareStoryBtn) return;

  const imagePath = storyImageFor(currentModalPrize);
  const defaultLabel = "Pujar a Instagram Stories";

  if (!imagePath) {
    if (modalShareStoryLabel) {
      modalShareStoryLabel.textContent = "Afegeix la imatge a assets/prizes/collage_story.png";
    }
    return;
  }

  try {
    modalShareStoryBtn.disabled = true;
    if (modalShareStoryLabel) modalShareStoryLabel.textContent = "Preparant imatge…";

    const response = await fetch(imagePath, { cache: "no-cache" });
    if (!response.ok) {
      throw new Error(`No s'ha trobat la imatge (${response.status})`);
    }

    const blob = await response.blob();
    const extMatch = imagePath.split("?")[0].match(/\.(png|jpe?g|webp)$/i);
    const ext = extMatch ? extMatch[1].toLowerCase() : "png";
    const mimeType =
      blob.type && blob.type.startsWith("image/")
        ? blob.type
        : ext === "jpg" || ext === "jpeg"
          ? "image/jpeg"
          : ext === "webp"
            ? "image/webp"
            : "image/png";

    const fileName = `collage.${ext === "jpeg" ? "jpg" : ext}`;
    const file = new File([blob], fileName, { type: mimeType });

    if (typeof navigator.canShare === "function" && navigator.canShare({ files: [file] })) {
      await navigator.share({
        files: [file],
        title: currentModalPrize.title || "Collage Pelusa",
      });
      if (modalShareStoryLabel) modalShareStoryLabel.textContent = defaultLabel;
    } else {
      // Fallback en ordinador o navegadors que no suporten compartir fitxers directament: descarregar la imatge
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 3000);

      if (modalShareStoryLabel) {
        modalShareStoryLabel.textContent = "Imatge descarregada! Puja-la a Stories";
      }
    }
  } catch (err) {
    if (err?.name === "AbortError") {
      // L'usuari ha tancat el menú de compartir sense triar app
      if (modalShareStoryLabel) modalShareStoryLabel.textContent = defaultLabel;
    } else {
      console.warn("No s'ha pogut carregar o compartir la imatge:", err);
      if (modalShareStoryLabel) {
        modalShareStoryLabel.textContent = `Falta posar ${imagePath}`;
      }
    }
  } finally {
    modalShareStoryBtn.disabled = false;
  }
}

function pulseMysteryStep(step) {
  spawnModalBurst("spark");
  if (!modalMedia || prefersReducedMotion()) return;
  const keyframes =
    step === 1
      ? [
          { transform: "scale(1) rotate(0deg)" },
          { transform: "scale(1.09) rotate(-5deg)" },
          { transform: "scale(1.05) rotate(4deg)" },
          { transform: "scale(1.02) rotate(0deg)" },
        ]
      : [
          { transform: "scale(1.02) rotate(0deg)" },
          { transform: "scale(1.14) rotate(-8deg)" },
          { transform: "scale(1.1) rotate(8deg)" },
          { transform: "scale(1.06) rotate(-4deg)" },
          { transform: "scale(1.04) rotate(0deg)" },
        ];
  modalMedia.animate(keyframes, { duration: step === 1 ? 360 : 440, easing: "cubic-bezier(0.22, 1.28, 0.36, 1)" });
}

function revealMysteryPrize() {
  if (isRevealingMystery || currentModalDay === null || !isMysteryPending(currentModalDay, currentModalPrize)) return;

  mysteryClicks += 1;
  if (mysteryClicks < 3) {
    renderModalContent(currentModalDay, currentModalPrize);
    pulseMysteryStep(mysteryClicks);
    return;
  }

  const day = currentModalDay;
  const prize = currentModalPrize;
  const revealed = loadRevealed();
  revealed.push(day);
  saveRevealed(revealed);

  const finishReveal = () => {
    isRevealingMystery = false;
    mysteryClicks = 0;
    modalSpotlight?.classList.remove("is-charging");
    void modalSpotlight?.offsetWidth;
    modalSpotlight?.classList.add("is-revealing");

    if (currentModalDay === day) {
      renderModalContent(day, prize);
      spawnModalBurst("grand");
    }
    refreshDayCell(day);
  };

  if (prefersReducedMotion()) {
    finishReveal();
    return;
  }

  isRevealingMystery = true;
  modalRevealHint.hidden = true;
  modalDetail.textContent = "Allà va…!";
  modalSpotlight?.classList.remove("is-revealing", "is-charging");
  void modalSpotlight?.offsetWidth;
  modalSpotlight?.classList.add("is-charging");

  window.setTimeout(finishReveal, 480);
}

function setModalOriginFromCell(cell) {
  if (!modalCard) return;
  if (!cell || prefersReducedMotion()) {
    modalCard.style.setProperty("--from-x", "0px");
    modalCard.style.setProperty("--from-y", "24px");
    modalCard.style.setProperty("--from-scale", "0.9");
    return;
  }

  const rect = cell.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const vx = window.innerWidth / 2;
  const vy = window.innerHeight / 2;

  modalCard.style.setProperty("--from-x", `${Math.round(cx - vx)}px`);
  modalCard.style.setProperty("--from-y", `${Math.round(cy - vy)}px`);
  modalCard.style.setProperty("--from-scale", "0.22");
}

let modalCelebrateTimer = null;

function openModal(day, prize, sourceCell = null, { isFirstOpen = false } = {}) {
  isRevealingMystery = false;
  mysteryClicks = 0;
  currentModalDay = day;
  currentModalPrize = prize;
  if (modalCelebrateTimer) {
    window.clearTimeout(modalCelebrateTimer);
    modalCelebrateTimer = null;
  }
  if (modalCard) {
    modalCard.dataset.tint = String((day - 1) % 6);
    modalCard.classList.remove("is-celebrating");
    void modalCard.offsetWidth;
    modalCard.classList.add("is-celebrating");
    modalCelebrateTimer = window.setTimeout(() => {
      modalCard.classList.remove("is-celebrating");
      modalCelebrateTimer = null;
    }, 900);
  }
  modalSpotlight?.classList.remove("is-revealing", "is-charging", "is-card-flipping");
  if (modalBurst) modalBurst.innerHTML = "";
  renderModalContent(day, prize);
  setModalOriginFromCell(sourceCell || calendarEl.querySelector(`[data-day="${day}"]`));

  modal.hidden = false;
  modal.scrollTop = 0;
  document.body.classList.add("is-modal-open");

  if (!isAnySecretPending(day, prize)) {
    window.setTimeout(() => {
      if (!modal.hidden && currentModalDay === day) {
        spawnModalBurst(isFirstOpen ? "grand" : "normal");
      }
    }, 140);
  }

  if (isChoicePending(day, prize)) {
    modalChoices?.querySelector(".choice-card")?.focus();
  } else if (isMysteryPending(day, prize)) {
    modalMedia?.focus();
  } else {
    modal.querySelector(".modal-close")?.focus();
  }
}

function closeModal() {
  if (modalCelebrateTimer) {
    window.clearTimeout(modalCelebrateTimer);
    modalCelebrateTimer = null;
  }
  isRevealingMystery = false;
  mysteryClicks = 0;
  modal.hidden = true;
  document.body.classList.remove("is-modal-open");
  modalCard?.classList.remove("is-celebrating");
  modalSpotlight?.classList.remove("is-revealing", "is-charging", "is-card-flipping");
  if (modalBurst) modalBurst.innerHTML = "";
  if (modalSpotlight) delete modalSpotlight.dataset.mysteryStep;
  currentModalDay = null;
  currentModalPrize = null;
}

function boopPrizeMedia() {
  if (!modalMedia || prefersReducedMotion() || isRevealingMystery) return;
  spawnModalBurst("boop");
  modalMedia.animate(
    [
      { transform: "scale(1) rotate(0deg)" },
      { transform: "scale(0.92) rotate(-5deg)" },
      { transform: "scale(1.12) translateY(-6px) rotate(5deg)" },
      { transform: "scale(0.98) translateY(0) rotate(-2deg)" },
      { transform: "scale(1) rotate(0deg)" },
    ],
    { duration: 460, easing: "cubic-bezier(0.22, 1.35, 0.36, 1)" }
  );
}

function hasSeenWelcomeCurtain() {
  try {
    return localStorage.getItem(STORAGE_WELCOME_SEEN) === "1";
  } catch {
    return false;
  }
}

function markWelcomeCurtainSeen() {
  try {
    localStorage.setItem(STORAGE_WELCOME_SEEN, "1");
  } catch {
    // Ignorar si localStorage no està disponible
  }
}

let curtainOpenTimer = null;
let curtainHideTimer = null;

function clearCurtainTimers() {
  if (curtainOpenTimer) {
    window.clearTimeout(curtainOpenTimer);
    curtainOpenTimer = null;
  }
  if (curtainHideTimer) {
    window.clearTimeout(curtainHideTimer);
    curtainHideTimer = null;
  }
}

function hideCurtainImmediately() {
  clearCurtainTimers();
  if (!welcomeCurtain) return;
  welcomeCurtain.hidden = true;
  welcomeCurtain.classList.remove("is-opening", "is-dismissing", "is-curtain-only");
  document.body.classList.remove("is-curtain-open");
}

function prepareInitialCurtain() {
  if (!welcomeCurtain) return;
  const seen = hasSeenWelcomeCurtain();
  if (seen && prefersReducedMotion()) return;

  clearCurtainTimers();
  welcomeCurtain.classList.remove("is-opening", "is-dismissing");
  welcomeCurtain.classList.toggle("is-curtain-only", seen);
  welcomeCurtain.hidden = false;
  if (!seen) {
    document.body.classList.add("is-curtain-open");
  }
}

function showWelcomeCurtain({ force = false, curtainOnly = null } = {}) {
  if (!welcomeCurtain) return;
  clearCurtainTimers();

  const isCurtainOnly = curtainOnly ?? (!force && hasSeenWelcomeCurtain());
  if (isCurtainOnly) {
    if (prefersReducedMotion()) {
      hideCurtainImmediately();
      return;
    }

    welcomeCurtain.classList.remove("is-opening", "is-dismissing");
    welcomeCurtain.classList.add("is-curtain-only");
    welcomeCurtain.hidden = false;
    document.body.classList.remove("is-curtain-open");
    void welcomeCurtain.offsetWidth;

    curtainOpenTimer = window.setTimeout(() => {
      curtainOpenTimer = null;
      if (welcomeCurtain.hidden) return;
      welcomeCurtain.classList.add("is-opening");
      curtainHideTimer = window.setTimeout(() => {
        hideCurtainImmediately();
      }, 1020);
    }, 80);
    return;
  }

  welcomeCurtain.classList.remove("is-opening", "is-dismissing", "is-curtain-only");
  welcomeCurtain.hidden = false;
  document.body.classList.add("is-curtain-open");

  if (prefersReducedMotion()) {
    welcomeCurtain.classList.add("is-opening");
    return;
  }

  void welcomeCurtain.offsetWidth;

  // Petita pausa amb la cortina tancada abans d'obrir-se
  curtainOpenTimer = window.setTimeout(() => {
    curtainOpenTimer = null;
    if (welcomeCurtain.hidden) return;
    welcomeCurtain.classList.add("is-opening");
  }, 240);
}

function closeWelcomeCurtain() {
  if (!welcomeCurtain || welcomeCurtain.hidden || welcomeCurtain.classList.contains("is-dismissing")) return;
  clearCurtainTimers();
  markWelcomeCurtainSeen();

  if (prefersReducedMotion()) {
    hideCurtainImmediately();
    return;
  }

  welcomeCurtain.classList.add("is-dismissing");
  curtainHideTimer = window.setTimeout(() => {
    hideCurtainImmediately();
  }, 460);
}

function wireUi() {
  // Bloquear zoom con pellizco (pinch) y doble toque rápido en iOS Safari / Android
  document.addEventListener(
    "gesturestart",
    (e) => {
      e.preventDefault();
    },
    { passive: false }
  );

  document.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches && e.touches.length > 1) {
        e.preventDefault();
      }
    },
    { passive: false }
  );

  document.addEventListener(
    "dblclick",
    (e) => {
      e.preventDefault();
    },
    { passive: false }
  );

  document.getElementById("scrollToCalendar")?.addEventListener("click", () => {
    document.getElementById("calendario")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  modalMedia.addEventListener("click", () => {
    if (modalMedia.classList.contains("is-mystery")) {
      revealMysteryPrize();
    } else if (!modalMedia.hidden) {
      boopPrizeMedia();
    }
  });

  modalMedia.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && modalMedia.classList.contains("is-mystery")) {
      e.preventDefault();
      revealMysteryPrize();
    }
  });

  modalChoices?.querySelectorAll(".choice-card").forEach((card) => {
    card.addEventListener("click", () => {
      chooseMysteryCard(card);
    });
  });

  modal.querySelectorAll("[data-close]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  modalShareStoryBtn?.addEventListener("click", () => {
    sharePrizeImageToStory();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (welcomeCurtain && !welcomeCurtain.hidden && !welcomeCurtain.classList.contains("is-curtain-only")) {
        closeWelcomeCurtain();
      } else if (!modal.hidden) {
        closeModal();
      }
    }
  });

  welcomeCloseBtn?.addEventListener("click", () => {
    closeWelcomeCurtain();
  });

  demoShowIntroBtn?.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_WELCOME_SEEN);
    showWelcomeCurtain({ force: true });
  });

  demoShowCurtainOnlyBtn?.addEventListener("click", () => {
    showWelcomeCurtain({ curtainOnly: true });
  });

  demoOpenAllBtn?.addEventListener("click", () => {
    if (demoUnlockedSet.size === 0) {
      demoSimDay = null;
      for (let d = 1; d <= 24; d += 1) demoUnlockedSet.add(d);
    }
    saveOpened([...demoUnlockedSet]);
    openingDay = null;
    if (!modal.hidden) closeModal();
    renderCalendar();
  });

  demoResetMysteriesBtn?.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_REVEALED);
    localStorage.removeItem(STORAGE_PICKED);
    if (!modal.hidden) closeModal();
    renderCalendar();
  });

  mobileMediaQuery.addEventListener("change", () => {
    if (data) renderCalendar();
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && data) {
      updateCountdownUi();
    }
  });

  resetDemoBtn?.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_OPENED);
    localStorage.removeItem(STORAGE_REVEALED);
    localStorage.removeItem(STORAGE_PICKED);
    localStorage.removeItem(STORAGE_WELCOME_SEEN);
    if (demoAutoOpenPrev) demoAutoOpenPrev.checked = true;
    openingDay = null;
    demoSimDay = null;
    demoUnlockedSet.clear();
    for (let d = 1; d <= 24; d += 1) demoUnlockedSet.add(d);
    if (!modal.hidden) closeModal();
    renderCalendar();
    showWelcomeCurtain({ force: true });
    calendarHint.textContent = "Progrés reiniciat. Ja pots tornar a obrir els dies!";
  });

  buildDemoDayPills();

  demoDaySlider?.addEventListener("input", (e) => {
    applyDemoSimulatedDay(Number(e.target.value));
  });

  demoPrevDayBtn?.addEventListener("click", () => {
    const cur = demoSimDay === null ? 25 : demoSimDay;
    const next = cur <= 0 ? 25 : cur - 1;
    applyDemoSimulatedDay(next);
  });

  demoNextDayBtn?.addEventListener("click", () => {
    const cur = demoSimDay === null ? 25 : demoSimDay;
    const next = cur >= 25 ? 0 : cur + 1;
    applyDemoSimulatedDay(next);
  });

  demoAutoOpenPrev?.addEventListener("change", () => {
    if (demoSimDay !== null) {
      applyDemoSimulatedDay(demoSimDay);
    }
  });

  demoLockNoImgBtn?.addEventListener("click", () => {
    demoSimDay = null;
    demoUnlockedSet.clear();
    for (let d = 1; d <= 24; d += 1) {
      const prize = prizeFor(d);
      if (mainImageFor(prize) || mysteryImageFor(prize)) {
        demoUnlockedSet.add(d);
      }
    }
    renderCalendar();
  });

  demoUnlockAllBtn?.addEventListener("click", () => {
    demoSimDay = null;
    demoUnlockedSet.clear();
    for (let d = 1; d <= 24; d += 1) demoUnlockedSet.add(d);
    renderCalendar();
  });

  demoLockAllBtn?.addEventListener("click", () => {
    demoSimDay = 0;
    demoUnlockedSet.clear();
    renderCalendar();
  });

  demoCloseAllBtn?.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_OPENED);
    localStorage.removeItem(STORAGE_REVEALED);
    localStorage.removeItem(STORAGE_PICKED);
    if (demoAutoOpenPrev && demoSimDay !== null) {
      demoAutoOpenPrev.checked = false;
    }
    openingDay = null;
    if (!modal.hidden) closeModal();
    renderCalendar();
  });
}

function fillHero() {
  const meta = data.meta;
  document.getElementById("brand").textContent = meta.brand || "Pelusa";
  document.getElementById("heroLine").textContent = meta.heroLine || "";
  document.getElementById("heroTag").textContent = meta.tagline || "";
  document.getElementById("footerNote").textContent = meta.footerNote || "";
  document.getElementById("heroKicker").textContent = `Advent ${meta.year}`;
  document.title = meta.brand || "Calendari advent Pelusa";
}

function makeSnow() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const count = window.innerWidth < 700 ? 18 : 28;
  for (let i = 0; i < count; i += 1) {
    const flake = document.createElement("span");
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.animationDuration = `${7 + Math.random() * 10}s`;
    flake.style.animationDelay = `${-Math.random() * 12}s`;
    flake.style.opacity = String(0.25 + Math.random() * 0.5);
    flake.style.transform = `scale(${0.6 + Math.random() * 1.2})`;
    snow.appendChild(flake);
  }
}

function preloadPrizeImages() {
  const urls = new Set();

  for (const prize of data?.prizes || []) {
    if (typeof prize?.mysteryImage === "string" && prize.mysteryImage.trim()) {
      urls.add(prize.mysteryImage.trim());
    }
    if (typeof prize?.image === "string" && prize.image.trim()) {
      urls.add(prize.image.trim());
    }
  }

  for (const url of urls) {
    const img = new Image();
    img.src = url;
  }
}

let lastPerkedDay = null;

function triggerRandomOpenedPerk() {
  if (
    prefersReducedMotion() ||
    document.hidden ||
    !modal.hidden ||
    (welcomeCurtain && !welcomeCurtain.hidden) ||
    openingDay !== null
  ) {
    return;
  }

  const candidates = Array.from(
    calendarEl.querySelectorAll(".day.is-open:not(.is-opening):not(.is-mystery-pending):not(.is-perking)")
  ).filter((el) => {
    const r = el.getBoundingClientRect();
    return r.bottom > 40 && r.top < window.innerHeight - 40;
  });

  if (candidates.length === 0) return;

  const pool = candidates.length > 1 ? candidates.filter((el) => el.dataset.day !== lastPerkedDay) : candidates;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  if (!pick) return;

  lastPerkedDay = pick.dataset.day || null;
  pick.classList.add("is-perking");
  window.setTimeout(() => {
    pick.classList.remove("is-perking");
  }, 900);
}

function startOpenedPerkLoop() {
  const scheduleNext = () => {
    const wait = 2400 + Math.random() * 1700;
    window.setTimeout(() => {
      triggerRandomOpenedPerk();
      scheduleNext();
    }, wait);
  };
  scheduleNext();
}

async function init() {
  prepareInitialCurtain();
  wireUi();
  makeSnow();

  try {
    const res = await fetch("prizes.json", { cache: "no-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = await res.json();
  } catch (err) {
    hideCurtainImmediately();
    statusPill.textContent = "No s'ha pogut carregar prizes.json";
    calendarHint.textContent = "Revisa que el fitxer prizes.json estigui al costat d'index.html.";
    console.error(err);
    return;
  }

  preloadPrizeImages();
  fillHero();
  const demoActive = isDemoActive(data.meta);
  if (resetDemoBtn) {
    resetDemoBtn.hidden = !demoActive;
  }
  if (demoPanel) {
    demoPanel.hidden = !demoActive;
  }
  renderCalendar();
  startCountdownLoop();
  showWelcomeCurtain();
  startOpenedPerkLoop();
}

init();
