// ==========================================
// 九年級生物暑輔互動教學平台 - 核心程式 (V2 實戰版)
// ==========================================
// 若已部署 Google Apps Script，請將網頁應用程式網址貼在下方：
// 留空時自動啟用「本機多視窗即時模擬同步模式」（開兩個分頁即可實測戰情室！）
const GAS_WEB_APP_URL = "";
const TEACHER_PIN = "8088";
const DEFAULT_CLASSES = ["暑輔A班", "暑輔B班", "901班"];

const LS_CONFIGS_KEY = "g9_bio_configs_v2";
const LS_RECORDS_KEY = "g9_bio_records_v2";
const LS_LAST_CLASS_KEY = "g9_bio_last_class_v2";
const LS_LAST_CHAPTER_KEY = "g9_bio_last_chapter_v2";
const ASSET_VERSION = "20261208_v10";

let appData = null;
let currentMode = "student"; // 'student' | 'teacher'
let currentClassName = "暑輔A班";
let currentSeat = "01";
let currentChapterId = "up_ch1";
let currentChapterGroupId = "up";
let currentUnitIndex = 0;
let currentQuestionIndex = 0;

// 教師端狀態
let revealedBlankSet = new Set();
let totalFocusBlanks = 0;
let showTeacherClues = false;
let showTeacherSolution = false;
let isAnonMode = false;
let cloudPollTimer = null;
let localPollTimer = null;
let uiTickTimer = null;
let lastLocalConfigSnap = "";
let lastLocalRecordSnap = "";
const canvasControllers = {};

// ------------------------------------------
// 工具函式
// ------------------------------------------
function padSeat(n) {
  const num = parseInt(n, 10);
  if (isNaN(num)) return "01";
  return num < 10 ? "0" + num : String(num);
}

function normalizeText(str) {
  return String(str || "")
    .trim()
    .replace(/\s+/g, "")
    .replace(/台/g, "臺");
}

function parseSeatList(str) {
  if (!str) return [];
  const nums = String(str)
    .split(/[,，、\s]+/)
    .map(s => parseInt(s.trim(), 10))
    .filter(n => !isNaN(n) && n >= 1 && n <= 45);
  return Array.from(new Set(nums)).sort((a, b) => a - b);
}

function showToast(msg) {
  const el = document.getElementById("toastBar");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove("show"), 2600);
}

function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add("open");
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove("open");
}

function defaultClassConfig() {
  return {
    maxSeats: 35,
    skipSeats: [],
    leaveSeats: [],
    focusMode: "chip", // 'chip' | 'typing'
    unlockAll: false,
    lowAccThreshold: 65,
    requiredMap: {},
    screenLocked: false,
    lockMessage: "請先抬頭看大螢幕，聽老師講解！",
    timerDuration: 300,
    timerEndAt: 0,
    timerPausedLeft: 0
  };
}

// ------------------------------------------
// 本機設定與紀錄存取（支援多視窗即時同步）
// ------------------------------------------
function loadAllConfigs() {
  let stored = {};
  try {
    stored = JSON.parse(localStorage.getItem(LS_CONFIGS_KEY) || "{}");
  } catch (_) {}
  DEFAULT_CLASSES.forEach(cls => {
    if (!stored[cls]) stored[cls] = defaultClassConfig();
  });
  return stored;
}

function saveAllConfigs(allConfigs) {
  localStorage.setItem(LS_CONFIGS_KEY, JSON.stringify(allConfigs));
}

function getClassConfig(className) {
  const all = loadAllConfigs();
  return Object.assign(defaultClassConfig(), all[className] || {});
}

function updateClassConfig(className, patch, syncCloud = true) {
  const all = loadAllConfigs();
  all[className] = Object.assign(defaultClassConfig(), all[className] || {}, patch);
  saveAllConfigs(all);
  if (syncCloud && GAS_WEB_APP_URL) {
    postToGas({
      action: "saveConfig",
      className: className,
      config: all[className]
    });
  }
  return all[className];
}

function loadAllRecords() {
  try {
    return JSON.parse(localStorage.getItem(LS_RECORDS_KEY) || "{}");
  } catch (_) {
    return {};
  }
}

function saveAllRecords(allRecords) {
  localStorage.setItem(LS_RECORDS_KEY, JSON.stringify(allRecords));
}

function getStudentUnitRecord(className, unitId, seatKey) {
  const all = loadAllRecords();
  const unitMap = (all[className] && all[className][unitId]) || {};
  const rec = unitMap[seatKey];
  if (rec) return rec;
  return {
    focusState: "idle", // 'idle' | 'doing' | 'done'
    focusInputs: [],
    questions: {},
    updatedAt: ""
  };
}

function saveStudentUnitRecord(className, unitId, seatKey, rec, syncCloud = true) {
  const all = loadAllRecords();
  if (!all[className]) all[className] = {};
  if (!all[className][unitId]) all[className][unitId] = {};
  rec.updatedAt = new Date().toLocaleTimeString("zh-TW", { hour12: false });
  all[className][unitId][seatKey] = rec;
  saveAllRecords(all);

  if (syncCloud && GAS_WEB_APP_URL) {
    postToGas({
      action: "syncStudent",
      className: className,
      seat: seatKey,
      unitId: unitId,
      focusState: rec.focusState,
      questions: rec.questions
    });
  }
}

function getRequiredIds(unit, cfg) {
  if (cfg.requiredMap && Array.isArray(cfg.requiredMap[unit.id])) {
    return cfg.requiredMap[unit.id];
  }
  const cnt = unit.defaultRequiredCount || unit.questions.length;
  return unit.questions.slice(0, cnt).map(q => q.id);
}

function getValidSeats(cfg) {
  const maxN = Math.min(45, Math.max(1, parseInt(cfg.maxSeats, 10) || 35));
  const skipSet = new Set((cfg.skipSeats || []).map(n => parseInt(n, 10)));
  const seats = [];
  for (let i = 1; i <= maxN; i++) {
    if (!skipSet.has(i)) seats.push(padSeat(i));
  }
  return seats;
}

// ------------------------------------------
// GAS 雲端通訊（附 8 秒超時降級保護）
// ------------------------------------------
function postToGas(payload) {
  if (!GAS_WEB_APP_URL) return Promise.resolve(false);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  setSyncIndicator("🟡 雲端同步中...");

  return fetch(GAS_WEB_APP_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
    signal: controller.signal
  })
    .then(() => {
      clearTimeout(timer);
      setSyncIndicator("🟢 雲端已同步");
      return true;
    })
    .catch(err => {
      clearTimeout(timer);
      console.warn("GAS 寫入降級為本機快取：", err);
      setSyncIndicator("🟠 本機暫存（網路較慢）");
      return false;
    });
}

async function pullFromGas(className) {
  if (!GAS_WEB_APP_URL) return false;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const url = `${GAS_WEB_APP_URL}?action=getAll&class=${encodeURIComponent(className)}&_t=${Date.now()}`;
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    const data = await res.json();
    if (data && data.status === "success") {
      if (data.allConfigs && Object.keys(data.allConfigs).length > 0) {
        const localAll = loadAllConfigs();
        Object.keys(data.allConfigs).forEach(k => {
          localAll[k] = Object.assign(defaultClassConfig(), data.allConfigs[k]);
        });
        saveAllConfigs(localAll);
      }
      if (data.records) {
        const allRecs = loadAllRecords();
        allRecs[className] = data.records;
        saveAllRecords(allRecs);
      }
      setSyncIndicator("🟢 雲端即時連線中");
      return true;
    }
  } catch (err) {
    clearTimeout(timer);
    console.warn("GAS 讀取降級：", err);
    setSyncIndicator("🟠 本機模式（未連雲端）");
  }
  return false;
}

function setSyncIndicator(text) {
  const el = document.getElementById("syncStatus");
  if (el) el.textContent = text;
}

// ------------------------------------------
// 應用程式主入口
// ------------------------------------------
async function initApp(mode) {
  currentMode = mode;

  // 綁定明亮／深色雙主題切換
  setupThemeToggle();

  // 綁定通用關閉 Modal 按鈕
  document.querySelectorAll("[data-close]").forEach(btn => {
    btn.addEventListener("click", () => closeModal(btn.dataset.close));
  });

  // 教師端零閃屏 PIN 鎖處理
  if (currentMode === "teacher") {
    setupTeacherPinGate();
  }

  // 解析網址參數（支援 ?mode=student、?class=xxx、?ch=up_ch1、?reset=1）
  const params = new URLSearchParams(window.location.search);
  if (currentMode === "student" && params.get("mode") === "student") {
    document.body.classList.add("student-lock-mode");
  }

  const allConfigs = loadAllConfigs();
  const paramClass = params.get("class");
  if (paramClass) {
    if (!allConfigs[paramClass]) {
      allConfigs[paramClass] = defaultClassConfig();
      saveAllConfigs(allConfigs);
    }
    currentClassName = paramClass;
  } else {
    currentClassName = localStorage.getItem(LS_LAST_CLASS_KEY) || Object.keys(allConfigs)[0] || "暑輔A班";
  }

  // 解析目標章節（網址 ?ch= > 本機記憶 > 預設上冊 CH1）
  const manifest = getChapterManifest();
  const requestedCh = params.get("ch") || localStorage.getItem(LS_LAST_CHAPTER_KEY) || manifest.defaultChapterId;
  const resolvedMeta = findChapterMeta(requestedCh);
  if (resolvedMeta && resolvedMeta.chapter.status === "ready") {
    currentChapterId = resolvedMeta.chapter.id;
    currentChapterGroupId = resolvedMeta.group.id;
  } else {
    const defMeta = findChapterMeta(manifest.defaultChapterId);
    currentChapterId = defMeta ? defMeta.chapter.id : "up_ch1";
    currentChapterGroupId = defMeta ? defMeta.group.id : "up";
  }

  // 載入指定章節題庫（優先讀取 JS 註冊表，支援免伺服器 file://，備援 fetch JSON）
  const loaded = await loadChapterDataById(currentChapterId);
  if (!loaded) {
    showToast("⚠️ 讀取題庫失敗，請確認 exam_data/ch1_data.js 是否存在");
    return;
  }
  appData = loaded;

  updateChapterHeaderUI();
  renderChapterSwitcher();

  // 年級複習專區預留提示
  document.querySelectorAll("[data-grade-zone]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.dataset.gradeZone === "g9") return;
      showToast(`📌 ${btn.textContent.replace("（預留）", "")} 已預留擴充位置，未來可隨時上架題庫！`);
    });
  });

  // 先嘗試從雲端拉一次最新設定與紀錄
  await pullFromGas(currentClassName);

  if (currentMode === "student") {
    initStudentMode(params.get("reset") === "1");
  } else {
    initTeacherMode();
  }

  lastLocalConfigSnap = localStorage.getItem(LS_CONFIGS_KEY) || "";
  lastLocalRecordSnap = localStorage.getItem(LS_RECORDS_KEY) || "";

  // 跨分頁即時監聽（同電腦開教師端＋學生端分頁可立即連動）
  const handleLocalStorageSync = () => {
    const curCfgSnap = localStorage.getItem(LS_CONFIGS_KEY) || "";
    const curRecSnap = localStorage.getItem(LS_RECORDS_KEY) || "";
    if (curCfgSnap === lastLocalConfigSnap && curRecSnap === lastLocalRecordSnap) return;
    lastLocalConfigSnap = curCfgSnap;
    lastLocalRecordSnap = curRecSnap;

    if (currentMode === "teacher") {
      renderTeacherClassSelect();
      renderTeacherReqCircles();
      updateTeacherLockScreenBtn();
      renderDashboard();
    } else {
      refreshStudentFromConfig();
    }
  };

  window.addEventListener("storage", e => {
    if (e.key === LS_RECORDS_KEY || e.key === LS_CONFIGS_KEY) {
      handleLocalStorageSync();
    }
  });

  // 免伺服器 file:// 雙分頁備援輪詢（每 1.5 秒檢查本機變動，確保所有瀏覽器皆即時同步）
  if (!GAS_WEB_APP_URL) {
    localPollTimer = setInterval(handleLocalStorageSync, 1500);
  } else {
    // 若有設定 GAS，啟動背景雲端自動刷新（每 8 秒）
    cloudPollTimer = setInterval(async () => {
      await pullFromGas(currentClassName);
      if (currentMode === "teacher") {
        updateTeacherLockScreenBtn();
        renderDashboard();
      } else {
        refreshStudentFromConfig();
      }
    }, 8000);
  }

  // 每秒更新課堂倒數計時器顯示
  uiTickTimer = setInterval(updateTimerUI, 1000);
  updateTimerUI();
}

// ==========================================
// 📂 章節切換架構（上冊 CH1～CH5 ／ 下冊 CH1～CH4 ／ 跨科）
// ==========================================
function getChapterManifest() {
  if (window.CHAPTER_MANIFEST && Array.isArray(window.CHAPTER_MANIFEST.groups)) {
    return window.CHAPTER_MANIFEST;
  }
  return {
    defaultChapterId: "up_ch1",
    groups: [
      {
        id: "up",
        label: "📗 上冊（CH1～CH5）",
        shortLabel: "上冊",
        chapters: [
          {
            id: "up_ch1",
            code: "CH1",
            shortTitle: "CH1 科學方法與生命特性",
            fullTitle: "上冊 CH1 科學方法與生命特性",
            status: "ready",
            script: "exam_data/ch1_data.js",
            json: "exam_data/ch1_data.json"
          }
        ]
      }
    ]
  };
}

function findChapterMeta(chId) {
  const manifest = getChapterManifest();
  for (const group of manifest.groups) {
    for (const chapter of group.chapters) {
      if (chapter.id === chId) {
        return { group, chapter };
      }
    }
  }
  return null;
}

function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[data-chapter-src="${src}"]`);
    if (existing) {
      resolve(true);
      return;
    }
    const s = document.createElement("script");
    s.src = `${src}?v=${ASSET_VERSION}`;
    s.dataset.chapterSrc = src;
    s.onload = () => resolve(true);
    s.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(s);
  });
}

async function loadChapterDataById(chId) {
  window.CHAPTER_DATA_REGISTRY = window.CHAPTER_DATA_REGISTRY || {};
  if (window.CHAPTER_DATA_REGISTRY[chId]) {
    return window.CHAPTER_DATA_REGISTRY[chId];
  }
  if (chId === "up_ch1" && window.CHAPTER_DATA) {
    window.CHAPTER_DATA_REGISTRY[chId] = window.CHAPTER_DATA;
    return window.CHAPTER_DATA;
  }
  const meta = findChapterMeta(chId);
  if (!meta || meta.chapter.status !== "ready") return null;

  if (meta.chapter.script) {
    try {
      await loadScriptOnce(meta.chapter.script);
      if (window.CHAPTER_DATA_REGISTRY[chId]) {
        return window.CHAPTER_DATA_REGISTRY[chId];
      }
    } catch (err) {
      console.warn("動態載入章節 JS 失敗，改以 JSON 備援：", err);
    }
  }
  if (meta.chapter.json) {
    try {
      const res = await fetch(`${meta.chapter.json}?v=${ASSET_VERSION}`);
      if (res.ok) {
        const data = await res.json();
        window.CHAPTER_DATA_REGISTRY[chId] = data;
        return data;
      }
    } catch (err) {
      console.error("讀取章節 JSON 失敗：", err);
    }
  }
  return null;
}

function updateChapterHeaderUI() {
  const chapterEl = document.getElementById("chapterTitle");
  if (chapterEl && appData && appData.chapter) {
    chapterEl.textContent =
      currentMode === "teacher"
        ? `九年級複習專區｜${appData.chapter}`
        : appData.chapter;
  }
  const previewLink = document.getElementById("studentPreviewLink");
  if (previewLink) {
    previewLink.href = `index.html?preview=1&ch=${encodeURIComponent(currentChapterId)}&class=${encodeURIComponent(currentClassName)}`;
  }
}

function renderChapterSwitcher() {
  const groupWrap = document.getElementById("chapterGroupTabs");
  const pillWrap = document.getElementById("chapterPills");
  if (!groupWrap || !pillWrap) return;

  const manifest = getChapterManifest();
  const activeGroup =
    manifest.groups.find(g => g.id === currentChapterGroupId) || manifest.groups[0];

  groupWrap.innerHTML = "";
  manifest.groups.forEach(group => {
    const readyCount = group.chapters.filter(c => c.status === "ready").length;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `chapter-group-btn ${group.id === activeGroup.id ? "active" : ""}`;
    btn.textContent = readyCount > 0 ? `${group.label} · ${readyCount}/${group.chapters.length}` : group.label;
    btn.addEventListener("click", () => {
      currentChapterGroupId = group.id;
      renderChapterSwitcher();
    });
    groupWrap.appendChild(btn);
  });

  pillWrap.innerHTML = "";
  activeGroup.chapters.forEach(ch => {
    const isReady = ch.status === "ready";
    const isActive = ch.id === currentChapterId;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `chapter-pill ${isActive ? "active" : ""} ${isReady ? "ready" : "upcoming"}`;
    btn.innerHTML = `
      <span>${escapeHtml(ch.shortTitle)}</span>
      <span class="chapter-status-badge ${isReady ? "ready" : "soon"}">${isReady ? "已上架" : "建置中"}</span>
    `;
    btn.addEventListener("click", () => switchChapter(ch.id));
    pillWrap.appendChild(btn);
  });
}

async function switchChapter(chId) {
  const meta = findChapterMeta(chId);
  if (!meta) return;
  if (meta.chapter.status !== "ready") {
    showToast(`📌 「${meta.chapter.fullTitle}」題庫建置中，即將上架！`);
    return;
  }
  if (chId === currentChapterId && appData) {
    renderChapterSwitcher();
    return;
  }

  const data = await loadChapterDataById(chId);
  if (!data) {
    showToast(`⚠️ 載入「${meta.chapter.fullTitle}」失敗，請稍後再試`);
    return;
  }

  currentChapterId = chId;
  currentChapterGroupId = meta.group.id;
  appData = data;
  currentUnitIndex = 0;
  currentQuestionIndex = 0;
  localStorage.setItem(LS_LAST_CHAPTER_KEY, currentChapterId);

  updateChapterHeaderUI();
  renderChapterSwitcher();
  renderUnitTabs();

  if (currentMode === "student") {
    loadStudentUnit(0);
    updateWrongBookBadge();
  } else {
    loadTeacherUnit(0);
  }
  showToast(`📚 已切換至「${meta.chapter.fullTitle}」`);
}

function buildPassageHtml(q) {
  if (!q.passage) return "";
  const titleHtml = q.groupTitle
    ? `<div class="q-passage-title">📄 ${escapeHtml(q.groupTitle)}</div>`
    : "";
  return `
    <div class="q-passage-box">
      ${titleHtml}
      <div class="q-passage-text">${escapeHtml(q.passage)}</div>
    </div>
  `;
}

function buildQuestionMediaHtml(q) {
  let tableHtml = "";
  if (q.table) {
    const capHtml = q.table.caption
      ? `<div class="table-caption">${escapeHtml(q.table.caption)}</div>`
      : "";
    const ths = q.table.headers.map(h => `<th>${escapeHtml(h)}</th>`).join("");
    const trs = q.table.rows
      .map(r => `<tr>${r.map(c => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`)
      .join("");
    const noteHtml = q.table.note
      ? `<div class="table-note">📌 ${escapeHtml(q.table.note)}</div>`
      : "";
    tableHtml = `
      <div class="data-table-wrap">
        ${capHtml}
        <table class="data-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>
        ${noteHtml}
      </div>
    `;
  }

  let imgHtml = "";
  if (q.image) {
    const imgCapHtml = q.imageCaption
      ? `<div class="table-caption">${escapeHtml(q.imageCaption)}</div>`
      : "";
    imgHtml = `<div class="q-image-box">${imgCapHtml}<img src="${escapeHtml(q.image)}" alt="題目附圖"></div>`;
  }

  if (tableHtml && imgHtml) {
    return `<div class="q-media-dual">${tableHtml}${imgHtml}</div>`;
  }
  return imgHtml + tableHtml;
}

// ==========================================
// 教師端 8088 PIN 安全門禁
// ==========================================
function setupThemeToggle() {
  const btn = document.getElementById("themeToggleBtn");
  const apply = theme => {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      if (btn) btn.textContent = "☀️ 明亮模式";
    } else {
      document.documentElement.removeAttribute("data-theme");
      if (btn) btn.textContent = "🌙 深色模式";
    }
  };
  apply(localStorage.getItem("g9_bio_theme") || "light");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem("g9_bio_theme", next);
    apply(next);
  });
}

function getTeacherPin() {
  return localStorage.getItem("teacher_global_pin") || TEACHER_PIN;
}

function setupTeacherPinGate() {
  const modal = document.getElementById("pinLockModal");
  const input = document.getElementById("pinInput");
  const errEl = document.getElementById("pinError");
  const submitBtn = document.getElementById("pinSubmitBtn");

  if (sessionStorage.getItem("bio_teacher_auth_passed") === "true") {
    document.documentElement.classList.remove("pin-locked");
    if (modal) modal.classList.remove("open");
    return;
  }

  const verify = () => {
    if (input.value.trim() === getTeacherPin()) {
      sessionStorage.setItem("bio_teacher_auth_passed", "true");
      document.documentElement.classList.remove("pin-locked");
      modal.classList.remove("open");
      resizeAllCanvases();
      showToast("✅ 教師身分驗證通過");
    } else {
      errEl.textContent = "❌ 密碼不正確，請重新輸入！";
      input.value = "";
      input.focus();
    }
  };

  submitBtn.addEventListener("click", verify);
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") verify();
  });
  setTimeout(() => input && input.focus(), 60);
}

// ==========================================
// 學生端完整邏輯
// ==========================================
function initStudentMode(forceReset) {
  renderStudentClassSelect();
  renderStudentSeatSelect(forceReset);
  bindStudentEvents();
  renderUnitTabs();
  loadStudentUnit(0);
  updateWrongBookBadge();
  applyStudentScreenLock();
}

function renderStudentClassSelect() {
  const sel = document.getElementById("classSelect");
  if (!sel) return;
  const all = loadAllConfigs();
  sel.innerHTML = "";
  Object.keys(all).forEach(cls => {
    const opt = document.createElement("option");
    opt.value = cls;
    opt.textContent = cls;
    if (cls === currentClassName) opt.selected = true;
    sel.appendChild(opt);
  });
}

function renderStudentSeatSelect(forceReset = false) {
  const sel = document.getElementById("seatSelect");
  if (!sel) return;
  const cfg = getClassConfig(currentClassName);
  const seats = getValidSeats(cfg);
  sel.innerHTML = "";

  seats.forEach(s => {
    const opt = document.createElement("option");
    opt.value = s;
    opt.textContent = `${s} 號`;
    sel.appendChild(opt);
  });

  if (forceReset) {
    currentSeat = seats[0] || "01";
    sessionStorage.removeItem("g9_bio_student_seat");
    showToast("🔄 已重置為新座號狀態");
  } else {
    const saved = sessionStorage.getItem("g9_bio_student_seat");
    currentSeat = saved && seats.includes(saved) ? saved : seats[0] || "01";
  }
  sel.value = currentSeat;
}

function bindStudentEvents() {
  document.getElementById("classSelect").addEventListener("change", async e => {
    currentClassName = e.target.value;
    localStorage.setItem(LS_LAST_CLASS_KEY, currentClassName);
    await pullFromGas(currentClassName);
    renderStudentSeatSelect(false);
    loadStudentUnit(currentUnitIndex);
    updateWrongBookBadge();
  });

  document.getElementById("seatSelect").addEventListener("change", e => {
    currentSeat = e.target.value;
    sessionStorage.setItem("g9_bio_student_seat", currentSeat);
    loadStudentUnit(currentUnitIndex);
    updateWrongBookBadge();
  });

  document.getElementById("openWrongBookBtn").addEventListener("click", () => {
    renderWrongBookModal();
    openModal("wrongBookModal");
  });
}

function refreshStudentFromConfig() {
  const unit = appData.units[currentUnitIndex];
  renderStudentClassSelect();
  renderStudentCircleNav(unit);
  applyStudentScreenLock();
  updateTimerUI();
}

function applyStudentScreenLock() {
  const overlay = document.getElementById("studentScreenLockOverlay");
  const msgEl = document.getElementById("studentLockMessage");
  if (!overlay) return;
  const cfg = getClassConfig(currentClassName);
  if (cfg.screenLocked) {
    if (msgEl) msgEl.textContent = cfg.lockMessage || "請先抬頭看大螢幕，聽老師講解！";
    overlay.classList.add("active");
  } else {
    overlay.classList.remove("active");
  }
}

function renderUnitTabs() {
  const container = document.getElementById("unitTabs");
  if (!container) return;
  container.innerHTML = "";
  appData.units.forEach((u, idx) => {
    const btn = document.createElement("button");
    btn.className = `unit-tab ${idx === currentUnitIndex ? "active" : ""}`;
    btn.textContent = `${u.title} (${u.questions.length}題)`;
    btn.onclick = () => {
      if (currentMode === "student") {
        loadStudentUnit(idx);
      } else {
        loadTeacherUnit(idx);
      }
    };
    container.appendChild(btn);
  });
}

function loadStudentUnit(idx) {
  currentUnitIndex = idx;
  currentQuestionIndex = 0;
  renderUnitTabs();

  const unit = appData.units[idx];
  renderStudentCircleNav(unit);
  renderStudentQuestion(unit, 0);
}

// ---------- 學生端：圓圈題號差異化 ＋ 先作答→錯題兩步驟拆解 ----------
function renderStudentCircleNav(unit) {
  const wrap = document.getElementById("circleNavWrap");
  if (!wrap) return;

  const cfg = getClassConfig(currentClassName);
  const reqIds = new Set(getRequiredIds(unit, cfg));
  const rec = getStudentUnitRecord(currentClassName, unit.id, currentSeat);

  const reqQuestions = [];
  const bonusQuestions = [];
  unit.questions.forEach((q, idx) => {
    if (reqIds.has(q.id)) reqQuestions.push({ q, idx });
    else bonusQuestions.push({ q, idx });
  });

  const makeCircleHtml = ({ q, idx }) => {
    const qRec = rec.questions[q.id] || { status: "idle" };
    const st = qRec.status || "idle";
    const isCur = idx === currentQuestionIndex ? "current" : "";
    const hasFlag = qRec.flagged ? "has-flag" : "";
    const label = st === "stuck" ? `${idx + 1}!` : `${idx + 1}`;
    return `<button class="q-circle st-${st} ${isCur} ${hasFlag}" data-qidx="${idx}" title="第 ${idx + 1} 題${hasFlag ? "（🚩已標記不懂）" : ""}">${label}</button>`;
  };

  let html = `
    <div class="circle-group">
      <span class="group-tag req-tag">🎯 基本必做 (${reqQuestions.length}題)</span>
      ${reqQuestions.map(makeCircleHtml).join("")}
    </div>
  `;

  if (bonusQuestions.length > 0) {
    html += `
      <div class="circle-group">
        <span class="group-tag bonus-tag">⭐ 進階挑戰 (${bonusQuestions.length}題)</span>
        ${bonusQuestions.map(makeCircleHtml).join("")}
      </div>
    `;
  }

  wrap.innerHTML = html;
  wrap.querySelectorAll(".q-circle").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.qidx, 10);
      currentQuestionIndex = idx;
      renderStudentCircleNav(unit);
      renderStudentQuestion(unit, idx);
    });
  });
}

function renderStudentQuestion(unit, qIdx) {
  const q = unit.questions[qIdx];
  const body = document.getElementById("questionBody");
  const cfg = getClassConfig(currentClassName);
  const isReq = getRequiredIds(unit, cfg).includes(q.id);
  const rec = getStudentUnitRecord(currentClassName, unit.id, currentSeat);

  if (!rec.questions[q.id]) {
    rec.questions[q.id] = {
      status: "doing",
      firstCorrect: null,
      firstChoice: null,
      clueSolved: false,
      retryWrongCount: 0,
      lastChoice: null,
      flagged: false
    };
    saveStudentUnitRecord(currentClassName, unit.id, currentSeat, rec, true);
    renderStudentCircleNav(unit);
  } else if (rec.questions[q.id].status === "idle") {
    rec.questions[q.id].status = "doing";
    saveStudentUnitRecord(currentClassName, unit.id, currentSeat, rec, true);
    renderStudentCircleNav(unit);
  }

  const qRec = rec.questions[q.id];
  const isDone = qRec.status === "first_pass" || qRec.status === "corrected";
  const inScaffold = qRec.firstCorrect === false && !isDone;

  const passageHtml = buildPassageHtml(q);
  const mediaHtml = buildQuestionMediaHtml(q);
  const qBadgeLabel = q.subLabel ? `${unit.title} ｜ ${q.subLabel}` : `${unit.title} ｜ 第 ${qIdx + 1} 題`;

  // 主選項區（若還在首答，直接可點；若首答錯進入兩步驟拆解，由下方步驟 2 接手重選）
  let mainOptionsHtml = "";
  if (!inScaffold) {
    const opts = q.options
      .map(o => {
        let cls = "";
        if (isDone) {
          if (o.isCorrect) cls = "selected-correct";
          else if (o.id === qRec.firstChoice && !qRec.firstCorrect) cls = "selected-wrong";
        }
        return `<button class="option-btn main-opt-btn ${cls}" data-oid="${o.id}" ${isDone ? "disabled" : ""}>${escapeHtml(o.text)}</button>`;
      })
      .join("");
    mainOptionsHtml = `<div class="option-grid">${opts}</div>`;
  }

  // 狀態回饋區
  let feedbackHtml = "";
  if (qRec.status === "first_pass") {
    feedbackHtml = `
      <div class="feedback-banner fb-success">
        <strong>🟩 一次過關！太棒了！</strong>
        <div class="core-note-pill">📌 核心一句話：${escapeHtml(q.coreNote || "")}</div>
        <div style="margin-top:10px; display:flex; gap:8px; flex-wrap:wrap;">
          <button id="toggleOptionalDetailBtn" class="btn-outline" style="padding:6px 12px; font-size:0.86rem;">🔍 查看破題線索與完整解析</button>
          ${makeNextBtnHtml(unit, qIdx)}
        </div>
        <div id="optionalDetailBox" style="display:none; margin-top:10px; padding-top:10px; border-top:1px dashed #10b981; color:#1e293b;">
          <div><strong>破題關鍵：</strong>${escapeHtml((q.clues.find(c => c.isCorrect) || {}).text || "")}</div>
          <div style="margin-top:4px;"><strong>完整解析：</strong>${escapeHtml(q.explanation)}</div>
        </div>
      </div>
    `;
  } else if (qRec.status === "corrected") {
    feedbackHtml = `
      <div class="feedback-banner fb-info">
        <strong>🟦 訂正過關！你已經抓到這題的關鍵了！</strong>
        <div style="margin-top:6px; color:#1e293b;"><strong>完整解析：</strong>${escapeHtml(q.explanation)}</div>
        <div class="core-note-pill">★ 紙本講義標記口訣：${escapeHtml(q.coreNote || "")}</div>
        <div style="margin-top:10px; display:flex; gap:8px; flex-wrap:wrap;">
          ${makeNextBtnHtml(unit, qIdx)}
        </div>
      </div>
    `;
  }

  // 兩步驟破題鷹架（首答錯後才展開！）
  let scaffoldHtml = "";
  if (inScaffold) {
    const lastOpt = q.options.find(o => o.id === qRec.lastChoice);
    const wrongMsg = lastOpt
      ? `❌ 你剛才選了 (${lastOpt.id})：${lastOpt.feedback || "這個選項不對喔，我們一起用兩步驟找關鍵！"}`
      : "❌ 這個選項不對喔，我們一起用兩步驟找關鍵！";

    const cluesHtml = q.clues
      .map(c => {
        const cls = qRec.clueSolved && c.isCorrect ? "selected-correct" : "";
        return `<button class="clue-btn ${cls}" data-cid="${c.id}" data-correct="${c.isCorrect}" data-fb="${escapeHtml(c.feedback)}">${escapeHtml(c.text)}</button>`;
      })
      .join("");

    const retryOptsHtml = q.options
      .map(o => {
        const disabled = !qRec.clueSolved ? "disabled" : "";
        const wasWrong = o.id === qRec.firstChoice || (o.id === qRec.lastChoice && !o.isCorrect);
        const cls = wasWrong ? "selected-wrong" : "";
        return `<button class="option-btn retry-opt-btn ${cls}" data-oid="${o.id}" ${disabled}>${escapeHtml(o.text)}</button>`;
      })
      .join("");

    scaffoldHtml = `
      <div class="feedback-banner fb-error">
        <strong>${escapeHtml(wrongMsg)}</strong>
        ${qRec.status === "stuck" ? '<div style="margin-top:4px; font-size:0.86rem;">⚠️ 系統已通知老師你這題需要協助，也可以再對照線索試一次喔！</div>' : ""}
      </div>

      <div class="scaffold-box">
        <div class="scaffold-header">🪜 錯題兩步驟破題拆解（先抓關鍵字 → 再重新選答案）</div>

        <div class="step-box">
          <div class="step-title">第 1 步：點選這題最關鍵的破題線索 ${qRec.clueSolved ? "✅ 已找到線索！" : "（點對解鎖重選）"}</div>
          <div class="clue-grid">${cluesHtml}</div>
          <div id="clueFeedback" style="margin-top:9px; font-weight:700; color:${qRec.clueSolved ? "#059669" : "#475569"};">
            ${qRec.clueSolved ? escapeHtml((q.clues.find(c => c.isCorrect) || {}).feedback || "") : ""}
          </div>
        </div>

        <div class="step-box" id="step2RetryBox" style="opacity:${qRec.clueSolved ? "1" : "0.52"};">
          <div class="step-title">第 2 步：帶著剛才找到的線索，重新選出正確答案</div>
          <div class="option-grid">${retryOptsHtml}</div>
        </div>
      </div>
    `;
  }

  body.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
      <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
        <span style="background:#1e293b; color:white; padding:4px 12px; border-radius:6px; font-size:0.85rem; font-weight:800;">
          ${escapeHtml(qBadgeLabel)}
        </span>
        <span class="group-tag ${isReq ? "req-tag" : "bonus-tag"}">
          ${isReq ? "🎯 基本必做" : "⭐ 進階挑戰"}
        </span>
      </div>
      <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
        <button id="flagQuestionBtn" class="flag-btn ${qRec.flagged ? "flagged" : ""}" type="button">
          ${qRec.flagged ? "🚩 已標記不懂（點此取消）" : "🚩 這題我還是有點不懂"}
        </button>
        <span style="color:#64748b; font-size:0.88rem; font-weight:700;">${escapeHtml(q.source || "")}</span>
      </div>
    </div>

    ${passageHtml}
    <p class="q-stem">${escapeHtml(q.stem)}</p>
    ${mediaHtml}
    ${mainOptionsHtml}
    ${scaffoldHtml}
    ${feedbackHtml}
  `;

  // 綁定「🚩 這題我還是有點不懂」插旗切換鈕
  const flagBtn = document.getElementById("flagQuestionBtn");
  if (flagBtn) {
    flagBtn.addEventListener("click", () => {
      const latest = getStudentUnitRecord(currentClassName, unit.id, currentSeat);
      if (!latest.questions[q.id]) return;
      latest.questions[q.id].flagged = !latest.questions[q.id].flagged;
      saveStudentUnitRecord(currentClassName, unit.id, currentSeat, latest, true);
      renderStudentCircleNav(unit);
      renderStudentQuestion(unit, qIdx);
      updateWrongBookBadge();
      showToast(latest.questions[q.id].flagged ? "🚩 已悄悄標記不懂，老師會在儀表板看到喔！" : "已取消「有點不懂」標記");
    });
  }

  // 綁定首答事件
  body.querySelectorAll(".main-opt-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const oid = btn.dataset.oid;
      const opt = q.options.find(o => o.id === oid);
      if (!opt) return;

      const latest = getStudentUnitRecord(currentClassName, unit.id, currentSeat);
      const qr = latest.questions[q.id];
      qr.firstChoice = oid;
      qr.lastChoice = oid;

      if (opt.isCorrect) {
        qr.firstCorrect = true;
        qr.status = "first_pass";
        showToast("🟩 一次過關！");
      } else {
        qr.firstCorrect = false;
        qr.status = "wrong";
        qr.clueSolved = false;
        showToast("🪜 答錯了，請用兩步驟找破題線索！");
      }
      saveStudentUnitRecord(currentClassName, unit.id, currentSeat, latest, true);
      renderStudentCircleNav(unit);
      renderStudentQuestion(unit, qIdx);
      updateWrongBookBadge();
    });
  });

  // 綁定步驟 1 線索事件
  body.querySelectorAll(".clue-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const isCorrect = btn.dataset.correct === "true";
      const fbEl = document.getElementById("clueFeedback");
      fbEl.textContent = btn.dataset.fb;

      if (isCorrect) {
        const latest = getStudentUnitRecord(currentClassName, unit.id, currentSeat);
        latest.questions[q.id].clueSolved = true;
        saveStudentUnitRecord(currentClassName, unit.id, currentSeat, latest, false);
        renderStudentQuestion(unit, qIdx);
      } else {
        btn.classList.add("selected-wrong");
        fbEl.style.color = "#dc2626";
      }
    });
  });

  // 綁定步驟 2 重選事件
  body.querySelectorAll(".retry-opt-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const oid = btn.dataset.oid;
      const opt = q.options.find(o => o.id === oid);
      if (!opt) return;

      const latest = getStudentUnitRecord(currentClassName, unit.id, currentSeat);
      const qr = latest.questions[q.id];
      qr.lastChoice = oid;

      if (opt.isCorrect) {
        qr.status = "corrected";
        showToast("🟦 訂正過關！");
      } else {
        qr.retryWrongCount = (qr.retryWrongCount || 0) + 1;
        qr.status = "stuck";
        showToast("⚠️ 還是不對喔，已通知老師關注並請再試一次");
      }
      saveStudentUnitRecord(currentClassName, unit.id, currentSeat, latest, true);
      renderStudentCircleNav(unit);
      renderStudentQuestion(unit, qIdx);
      updateWrongBookBadge();
    });
  });

  // 綁定一次過關後的選看解析鈕與下一題鈕
  const optDetailBtn = document.getElementById("toggleOptionalDetailBtn");
  if (optDetailBtn) {
    optDetailBtn.addEventListener("click", () => {
      const box = document.getElementById("optionalDetailBox");
      const open = box.style.display === "block";
      box.style.display = open ? "none" : "block";
      optDetailBtn.textContent = open ? "🔍 查看破題線索與完整解析" : "🔼 收合解析";
    });
  }

  const nextBtn = document.getElementById("nextQuestionBtn");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const nextIdx = (qIdx + 1) % unit.questions.length;
      currentQuestionIndex = nextIdx;
      renderStudentCircleNav(unit);
      renderStudentQuestion(unit, nextIdx);
    });
  }
}

function makeNextBtnHtml(unit, qIdx) {
  if (qIdx < unit.questions.length - 1) {
    return `<button id="nextQuestionBtn" class="btn-primary" style="padding:6px 14px; font-size:0.88rem;">➡️ 前往第 ${qIdx + 2} 題</button>`;
  }
  return `<span style="font-size:0.86rem; color:#047857; font-weight:800;">🏁 已是本單元最後一題（可點上方「📕 錯題標記」檢視）</span>`;
}

// ---------- 📕 極簡本堂錯題紙本標記卡（0 流量、0 token） ----------
function collectStudentWrongItems() {
  const items = [];
  if (!appData) return items;
  appData.units.forEach(u => {
    const rec = getStudentUnitRecord(currentClassName, u.id, currentSeat);
    u.questions.forEach((q, idx) => {
      const qr = rec.questions && rec.questions[q.id];
      if (qr && (qr.firstCorrect === false || qr.flagged === true)) {
        items.push({
          unitTitle: u.title,
          qNum: idx + 1,
          subLabel: q.subLabel || `第 ${idx + 1} 題`,
          source: q.source || "",
          status: qr.status,
          firstCorrect: qr.firstCorrect,
          flagged: !!qr.flagged,
          firstChoice: qr.firstChoice,
          coreNote: q.coreNote || q.explanation
        });
      }
    });
  });
  return items;
}

function updateWrongBookBadge() {
  const btn = document.getElementById("openWrongBookBtn");
  if (!btn) return;
  const count = collectStudentWrongItems().length;
  btn.textContent = `📕 錯題標記 (${count})`;
}

function renderWrongBookModal() {
  const box = document.getElementById("wrongBookList");
  if (!box) return;
  const items = collectStudentWrongItems();
  if (items.length === 0) {
    box.innerHTML = `<div class="feedback-banner fb-success">🎉 目前沒有首答錯題或標記不懂的題目！繼續保持喔！</div>`;
    return;
  }

  box.innerHTML = items
    .map(
      it => `
      <div class="wrong-item-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
          <strong style="color:#991b1b;">★ ${escapeHtml(it.unitTitle)} ${escapeHtml(it.subLabel || `第 ${it.qNum} 題`)}（${escapeHtml(it.source)}）</strong>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${it.flagged ? '<span style="font-size:0.78rem; font-weight:800; padding:2px 8px; border-radius:999px; background:#fef3c7; color:#92400e;">🚩 自標不懂</span>' : ""}
            <span style="font-size:0.8rem; font-weight:800; padding:2px 8px; border-radius:999px; background:${it.status === "corrected" || it.status === "first_pass" ? "#e0f2fe" : "#fee2e2"}; color:${it.status === "corrected" || it.status === "first_pass" ? "#075985" : "#991b1b"};">
              ${it.status === "first_pass" ? "🟩 一次過關" : it.status === "corrected" ? "🟦 已訂正過關" : "🟥 尚未訂正"}
            </span>
          </div>
        </div>
        ${it.firstCorrect === false ? `<div style="font-size:0.84rem; color:#64748b; margin-top:3px;">首次誤選：(${escapeHtml(it.firstChoice || "-")})</div>` : ""}
        <div class="core-note-pill" style="margin-top:6px;">✏️ 口訣：${escapeHtml(it.coreNote)}</div>
      </div>
    `
    )
    .join("");
}

// ==========================================
// 教師端完整邏輯
// ==========================================
function initTeacherMode() {
  renderTeacherClassSelect();
  initCanvasBoard("teacherFocusBoard", "teacherFocusCanvas");
  initCanvasBoard("teacherQuizBoard", "teacherQuizCanvas");
  bindTeacherEvents();
  renderUnitTabs();
  loadTeacherUnit(0);
}

function renderTeacherClassSelect() {
  const sel = document.getElementById("teacherClassSelect");
  if (!sel) return;
  const all = loadAllConfigs();
  sel.innerHTML = "";
  Object.keys(all).forEach(cls => {
    const opt = document.createElement("option");
    opt.value = cls;
    opt.textContent = `${cls} (${all[cls].maxSeats || 35}人)`;
    if (cls === currentClassName) opt.selected = true;
    sel.appendChild(opt);
  });
}

function bindTeacherEvents() {
  // 班級切換
  document.getElementById("teacherClassSelect").addEventListener("change", async e => {
    currentClassName = e.target.value;
    localStorage.setItem(LS_LAST_CLASS_KEY, currentClassName);
    updateChapterHeaderUI();
    await pullFromGas(currentClassName);
    updateTeacherLockScreenBtn();
    renderTeacherReqCircles();
    renderDashboard();
    updateTimerUI();
  });

  // 教師講義重點：一步一步顯示下一格 / 收回上一格 / 一鍵全部顯示 / 全部隱藏
  document.getElementById("revealNextBlankBtn").addEventListener("click", () => {
    for (let i = 0; i < totalFocusBlanks; i++) {
      if (!revealedBlankSet.has(i)) {
        revealedBlankSet.add(i);
        renderTeacherHandoutFocus(appData.units[currentUnitIndex]);
        return;
      }
    }
    showToast("✅ 本單元重點空格已全部顯示完畢！");
  });

  document.getElementById("revealPrevBlankBtn").addEventListener("click", () => {
    for (let i = totalFocusBlanks - 1; i >= 0; i--) {
      if (revealedBlankSet.has(i)) {
        revealedBlankSet.delete(i);
        renderTeacherHandoutFocus(appData.units[currentUnitIndex]);
        return;
      }
    }
  });

  document.getElementById("revealAllBlanksBtn").addEventListener("click", () => {
    for (let i = 0; i < totalFocusBlanks; i++) revealedBlankSet.add(i);
    renderTeacherHandoutFocus(appData.units[currentUnitIndex]);
    showToast("👁️ 已一鍵顯示全部重點紅字答案");
  });

  document.getElementById("hideAllBlanksBtn").addEventListener("click", () => {
    revealedBlankSet.clear();
    renderTeacherHandoutFocus(appData.units[currentUnitIndex]);
    showToast("🙈 已全部隱藏回空白講義版");
  });

  // 教師專屬：⏸️ 遠端鎖屏專心聽講
  document.getElementById("toggleScreenLockBtn").addEventListener("click", () => {
    const cfg = getClassConfig(currentClassName);
    const nextLocked = !cfg.screenLocked;
    const msgInput = document.getElementById("lockMsgInput");
    const msg = (msgInput && msgInput.value.trim()) || "請先抬頭看大螢幕，聽老師講解！";
    updateClassConfig(currentClassName, { screenLocked: nextLocked, lockMessage: msg }, true);
    updateTeacherLockScreenBtn();
    showToast(nextLocked ? "🔒 全班平板已鎖屏！學生將看到專心聽講畫面" : "▶️ 已解除全班鎖屏，學生可繼續作答");
  });

  // 教師專屬：⏱️ 同步倒數計時器
  document.querySelectorAll("[data-timer-min]").forEach(btn => {
    btn.addEventListener("click", () => {
      const secs = parseInt(btn.dataset.timerMin, 10) * 60;
      updateClassConfig(currentClassName, { timerDuration: secs, timerEndAt: 0, timerPausedLeft: secs }, true);
      updateTimerUI();
      showToast(`⏱️ 已設定計時 ${btn.dataset.timerMin} 分鐘（點「▶️ 開始」啟動）`);
    });
  });

  document.getElementById("timerStartPauseBtn").addEventListener("click", () => {
    const cfg = getClassConfig(currentClassName);
    const now = Date.now();
    if (cfg.timerEndAt && cfg.timerEndAt > now) {
      // 執行暫停
      const leftSec = Math.max(0, Math.ceil((cfg.timerEndAt - now) / 1000));
      updateClassConfig(currentClassName, { timerEndAt: 0, timerPausedLeft: leftSec }, true);
      showToast("⏸️ 計時已暫停");
    } else {
      // 執行開始／繼續
      const secs = cfg.timerPausedLeft > 0 ? cfg.timerPausedLeft : cfg.timerDuration || 300;
      updateClassConfig(currentClassName, { timerEndAt: now + secs * 1000, timerPausedLeft: 0 }, true);
      showToast("▶️ 課堂倒數計時開始！");
    }
    updateTimerUI();
  });

  document.getElementById("timerResetBtn").addEventListener("click", () => {
    const cfg = getClassConfig(currentClassName);
    const dur = cfg.timerDuration || 300;
    updateClassConfig(currentClassName, { timerEndAt: 0, timerPausedLeft: dur }, true);
    updateTimerUI();
    showToast("🔄 計時器已重置");
  });

  // 必做題快選預設鈕
  document.querySelectorAll("[data-req-preset]").forEach(btn => {
    btn.addEventListener("click", () => {
      const unit = appData.units[currentUnitIndex];
      const preset = btn.dataset.reqPreset;
      const ids =
        preset === "all"
          ? unit.questions.map(q => q.id)
          : unit.questions.slice(0, parseInt(preset, 10)).map(q => q.id);
      const cfg = getClassConfig(currentClassName);
      const nextMap = Object.assign({}, cfg.requiredMap, { [unit.id]: ids });
      updateClassConfig(currentClassName, { requiredMap: nextMap }, true);
      renderTeacherReqCircles();
      renderDashboard();
      showToast(`🎯 已設定本單元必做題：共 ${ids.length} 題`);
    });
  });

  // 匿名投影切換
  document.getElementById("toggleAnonBtn").addEventListener("click", () => {
    isAnonMode = !isAnonMode;
    const btn = document.getElementById("toggleAnonBtn");
    btn.textContent = isAnonMode ? "🙈 匿名投影：開（已隱藏座號）" : "🙈 匿名投影：關";
    btn.classList.toggle("active-toggle", isAnonMode);
    renderDashboard();
  });

  // 立即刷新戰情室
  document.getElementById("refreshDashboardBtn").addEventListener("click", async () => {
    await pullFromGas(currentClassName);
    renderDashboard();
    showToast("🔄 戰情室已更新至最新狀態");
  });

  // 開啟 ⚙️ 班級與課堂設定後台
  document.getElementById("openSettingsBtn").addEventListener("click", openSettingsModal);
  document.getElementById("saveSettingsBtn").addEventListener("click", saveSettingsFromModal);
  document.getElementById("addClassBtn").addEventListener("click", () => {
    const input = document.getElementById("newClassNameInput");
    const name = input.value.trim();
    if (!name) {
      showToast("⚠️ 請輸入班級名稱");
      return;
    }
    const all = loadAllConfigs();
    if (!all[name]) {
      all[name] = defaultClassConfig();
      saveAllConfigs(all);
    }
    currentClassName = name;
    localStorage.setItem(LS_LAST_CLASS_KEY, currentClassName);
    input.value = "";
    renderTeacherClassSelect();
    openSettingsModal();
    renderTeacherReqCircles();
    renderDashboard();
    showToast(`✅ 已新增並切換至「${name}」`);
  });

  document.getElementById("clearLocalClassRecordsBtn").addEventListener("click", () => {
    if (!confirm(`確定要清空「${currentClassName}」的本機作答模擬紀錄嗎？`)) return;
    const allRecs = loadAllRecords();
    delete allRecs[currentClassName];
    saveAllRecords(allRecs);
    renderDashboard();
    showToast(`🗑️ 已清空「${currentClassName}」本機紀錄`);
  });

  // 📱 學生專屬連結 Modal
  document.getElementById("openStudentLinkBtn").addEventListener("click", () => {
    const base = window.location.href.replace(/dashboard\.html.*$/i, "index.html");
    const shareUrl = `${base}?mode=student&class=${encodeURIComponent(currentClassName)}&ch=${encodeURIComponent(currentChapterId)}&reset=1`;
    document.getElementById("studentShareUrlInput").value = shareUrl;
    openModal("studentLinkModal");
  });

  document.getElementById("copyStudentUrlBtn").addEventListener("click", () => {
    const inp = document.getElementById("studentShareUrlInput");
    inp.select();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(inp.value).then(() => showToast("📋 已複製學生專屬連結！"));
    } else {
      document.execCommand("copy");
      showToast("📋 已複製學生專屬連結！");
    }
  });
}

function updateTeacherLockScreenBtn() {
  const btn = document.getElementById("toggleScreenLockBtn");
  const msgInput = document.getElementById("lockMsgInput");
  if (!btn) return;
  const cfg = getClassConfig(currentClassName);
  if (cfg.screenLocked) {
    btn.textContent = "▶️ 解除鎖屏（目前全班鎖定中）";
    btn.classList.add("locked-active");
  } else {
    btn.textContent = "⏸️ 全班專心聽講（鎖屏）";
    btn.classList.remove("locked-active");
  }
  if (msgInput && cfg.lockMessage && document.activeElement !== msgInput) {
    msgInput.value = cfg.lockMessage;
  }
}

function formatMMSS(totalSec) {
  const s = Math.max(0, Math.floor(totalSec));
  const mm = String(Math.floor(s / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

function updateTimerUI() {
  const cfg = getClassConfig(currentClassName);
  const now = Date.now();
  const isRunning = cfg.timerEndAt && cfg.timerEndAt > now;
  const isEnded = cfg.timerEndAt && cfg.timerEndAt <= now && cfg.timerEndAt > 0;

  let leftSec = cfg.timerDuration || 300;
  if (isRunning) {
    leftSec = Math.ceil((cfg.timerEndAt - now) / 1000);
  } else if (isEnded) {
    leftSec = 0;
  } else if (cfg.timerPausedLeft > 0) {
    leftSec = cfg.timerPausedLeft;
  }

  // 教師端計時器畫面
  const tDisp = document.getElementById("teacherTimerDisplay");
  const tBtn = document.getElementById("timerStartPauseBtn");
  if (tDisp) {
    tDisp.textContent = isEnded ? "00:00" : formatMMSS(leftSec);
    tDisp.classList.toggle("warn", isRunning && leftSec <= 60 && leftSec > 0);
    tDisp.classList.toggle("ended", isEnded);
  }
  if (tBtn) {
    tBtn.textContent = isRunning ? "⏸️ 暫停" : "▶️ 開始";
    tBtn.className = isRunning ? "btn-warning" : "btn-success";
    tBtn.style.padding = "6px 12px";
    tBtn.style.fontSize = "0.84rem";
  }

  // 學生端頂部計時膠囊
  const sPill = document.getElementById("studentTimerPill");
  if (sPill) {
    if (isRunning || isEnded) {
      sPill.classList.add("visible");
      sPill.classList.toggle("warn", isRunning && leftSec <= 60 && leftSec > 0);
      sPill.classList.toggle("ended", isEnded);
      sPill.textContent = isEnded ? "⏰ 時間到！" : `⏱️ ${formatMMSS(leftSec)}`;
    } else {
      sPill.classList.remove("visible", "warn", "ended");
    }
  }
}

function openSettingsModal() {
  const cfg = getClassConfig(currentClassName);
  document.getElementById("settingsClassLabel").textContent = currentClassName;
  document.getElementById("cfgMaxSeats").value = cfg.maxSeats || 35;
  document.getElementById("cfgSkipSeats").value = (cfg.skipSeats || []).join(", ");
  document.getElementById("cfgLeaveSeats").value = (cfg.leaveSeats || []).join(", ");
  document.getElementById("cfgThreshold").value = cfg.lowAccThreshold || 65;
  openModal("settingsModal");
}

function saveSettingsFromModal() {
  const maxSeats = Math.min(45, Math.max(1, parseInt(document.getElementById("cfgMaxSeats").value, 10) || 35));
  const skipSeats = parseSeatList(document.getElementById("cfgSkipSeats").value);
  const leaveSeats = parseSeatList(document.getElementById("cfgLeaveSeats").value);
  const lowAccThreshold = Math.min(95, Math.max(20, parseInt(document.getElementById("cfgThreshold").value, 10) || 65));

  updateClassConfig(
    currentClassName,
    { maxSeats, skipSeats, leaveSeats, lowAccThreshold },
    true
  );

  renderTeacherClassSelect();
  renderDashboard();
  closeModal("settingsModal");
  showToast(`💾 已儲存「${currentClassName}」設定（上限 ${maxSeats} 人）`);
}

function loadTeacherUnit(idx) {
  currentUnitIndex = idx;
  currentQuestionIndex = 0;
  revealedBlankSet = new Set();
  showTeacherClues = false;
  showTeacherSolution = false;
  renderUnitTabs();
  updateTeacherLockScreenBtn();

  const unit = appData.units[idx];
  document.getElementById("focusTitle").textContent = unit.focusTitle || `📖 講義重點整理 ${unit.title}`;

  renderTeacherReqCircles();
  renderTeacherHandoutFocus(unit);
  renderTeacherQuestionNav(unit);
  renderTeacherQuestion(unit, 0);
  renderDashboard();

  clearCanvasById("teacherFocusCanvas");
  clearCanvasById("teacherQuizCanvas");
  setTimeout(resizeAllCanvases, 60);
}

// ---------- 教師必做題圓圈快選 ----------
function renderTeacherReqCircles() {
  const wrap = document.getElementById("teacherReqCircles");
  if (!wrap || !appData) return;
  const unit = appData.units[currentUnitIndex];
  const cfg = getClassConfig(currentClassName);
  const reqSet = new Set(getRequiredIds(unit, cfg));

  wrap.innerHTML = "";
  unit.questions.forEach((q, idx) => {
    const btn = document.createElement("button");
    const isReq = reqSet.has(q.id);
    btn.className = `req-toggle-circle ${isReq ? "is-req" : "is-bonus"}`;
    btn.textContent = idx + 1;
    btn.title = isReq ? `第 ${idx + 1} 題：目前為基本必做（點擊改為進階）` : `第 ${idx + 1} 題：目前為進階挑戰（點擊改為必做）`;
    btn.addEventListener("click", () => {
      if (reqSet.has(q.id)) reqSet.delete(q.id);
      else reqSet.add(q.id);
      const nextIds = unit.questions.filter(item => reqSet.has(item.id)).map(item => item.id);
      const nextMap = Object.assign({}, cfg.requiredMap, { [unit.id]: nextIds });
      updateClassConfig(currentClassName, { requiredMap: nextMap }, true);
      renderTeacherReqCircles();
      renderDashboard();
    });
    wrap.appendChild(btn);
  });
}

// ---------- 教師講義原貌重點框（一步一步顯示 / 單格點擊 / 一鍵全顯示，支援巢狀表格與附圖） ----------
function renderTeacherHandoutFocus(unit) {
  const box = document.getElementById("teacherFocusBox");
  const nextBtn = document.getElementById("revealNextBlankBtn");
  if (!box) return;

  let blankCounter = 0;
  const renderBlanks = text =>
    escapeHtml(text).replace(/\{\{([^}]+)\}\}/g, (_, ans) => {
      const idx = blankCounter++;
      const isRev = revealedBlankSet.has(idx);
      const minW = Math.max(64, ans.length * 26 + 24);
      return `<button type="button" class="handout-blank ${isRev ? "revealed" : ""}" data-bidx="${idx}" style="min-width:${minW}px;" title="點擊切換顯示／隱藏解答"><span class="handout-blank-idx">${idx + 1}</span>${ans}</button>`;
    });

  const parts = [];
  (unit.focusLines || []).forEach(line => {
    parts.push(`<div class="handout-line">${renderBlanks(line)}</div>`);
  });

  const focusTblList = [];
  if (unit.focusTable) focusTblList.push(unit.focusTable);
  if (Array.isArray(unit.focusTables)) focusTblList.push(...unit.focusTables);

  focusTblList.forEach(tbl => {
    const ths = (tbl.headers || []).map(h => `<th>${renderBlanks(h)}</th>`).join("");
    const trs = (tbl.rows || [])
      .map(r => `<tr>${r.map(c => `<td>${renderBlanks(c)}</td>`).join("")}</tr>`)
      .join("");
    parts.push(`
      <div class="data-table-wrap" style="margin:10px 0 12px;">
        <table class="data-table handout-focus-table">
          <thead><tr>${ths}</tr></thead>
          <tbody>${trs}</tbody>
        </table>
      </div>
    `);
  });

  if (unit.focusImage) {
    parts.push(`<div class="handout-focus-img"><img src="${escapeHtml(unit.focusImage)}" alt="重點整理附圖"></div>`);
  }

  (unit.focusLinesAfter || []).forEach(line => {
    parts.push(`<div class="handout-line">${renderBlanks(line)}</div>`);
  });

  totalFocusBlanks = blankCounter;
  box.innerHTML = parts.join("");

  box.querySelectorAll(".handout-blank").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.bidx, 10);
      if (revealedBlankSet.has(idx)) revealedBlankSet.delete(idx);
      else revealedBlankSet.add(idx);
      renderTeacherHandoutFocus(unit);
    });
  });

  const ctrlRow = document.querySelector(".handout-ctrl-row");
  const hintEl = document.getElementById("focusBoxHint");
  if (totalFocusBlanks === 0) {
    if (ctrlRow) ctrlRow.style.display = "none";
    if (hintEl) {
      hintEl.textContent = unit.focusImage
        ? "📌 本區為講義圖示重點整理（無紅字填空格），可直接開啟上方畫筆於圖上標記講解！"
        : "📌 本區為題組整合演練（無重點填空格），可直接搭配下方雙層戰情室與大螢幕題組講解白板使用。";
    }
  } else {
    if (ctrlRow) ctrlRow.style.display = "flex";
    if (nextBtn) {
      nextBtn.textContent = `➡️ 顯示下一格 (${revealedBlankSet.size}/${totalFocusBlanks})`;
    }
    if (hintEl) {
      hintEl.textContent = "💡 提示：直接點任一黃色底線空格可單獨開關該格紅字答案，或按上方「➡️ 顯示下一格」一步一步揭曉（搭配紙本講義抄寫）。";
    }
  }
  setTimeout(resizeAllCanvases, 50);
}

// ---------- 教師雙層即時戰情室 ----------
function renderDashboard() {
  if (!appData) return;
  const unit = appData.units[currentUnitIndex];
  const cfg = getClassConfig(currentClassName);
  const validSeats = getValidSeats(cfg);
  const leaveSet = new Set((cfg.leaveSeats || []).map(padSeat));
  const presentSeats = validSeats.filter(s => !leaveSet.has(s));
  const reqIds = getRequiredIds(unit, cfg);

  const allRecs = loadAllRecords();
  const unitRecords = (allRecs[currentClassName] && allRecs[currentClassName][unit.id]) || {};

  document.getElementById("dashClassBadge").textContent =
    `｜${currentClassName}（實到 ${presentSeats.length} 人／請假 ${leaveSet.size} 人）`;
  document.getElementById("thresholdLabel").textContent = cfg.lowAccThreshold || 65;

  // 統計 KPI
  let startedCount = 0;
  let reqAllDoneCount = 0;
  presentSeats.forEach(s => {
    const rec = unitRecords[s];
    if (!rec || !rec.questions) return;
    const hasAnyActivity = Object.values(rec.questions).some(q => q && q.status && q.status !== "idle");
    if (hasAnyActivity) startedCount++;
    if (reqIds.length > 0) {
      const passedReq = reqIds.every(qid => {
        const st = rec.questions && rec.questions[qid] && rec.questions[qid].status;
        return st === "first_pass" || st === "corrected";
      });
      if (passedReq) reqAllDoneCount++;
    }
  });

  document.getElementById("kpiStrip").innerHTML = `
    <div class="kpi-card">
      <div class="kpi-num">${presentSeats.length}</div>
      <div class="kpi-label">實到應作答人數</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-num" style="color:#f97316;">${leaveSet.size}</div>
      <div class="kpi-label">今日請假（已扣除）</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-num" style="color:var(--primary);">${startedCount} / ${presentSeats.length}</div>
      <div class="kpi-label">已開始作答人數</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-num" style="color:#10b981;">${reqAllDoneCount} / ${presentSeats.length}</div>
      <div class="kpi-label">必做題 (${reqIds.length}題) 全過關</div>
    </div>
  `;

  // Layer 1：各題首次答對率＋二錯卡關＋最多誤選
  const accGrid = document.getElementById("accuracyGrid");
  const threshold = cfg.lowAccThreshold || 65;

  accGrid.innerHTML = unit.questions
    .map((q, idx) => {
      let attempted = 0;
      let firstRight = 0;
      let corrected = 0;
      let stuck = 0;
      let flaggedCount = 0;
      const wrongChoiceCounts = {};

      presentSeats.forEach(s => {
        const rec = unitRecords[s];
        const qr = rec && rec.questions && rec.questions[q.id];
        if (!qr) return;
        if (qr.flagged) flaggedCount++;
        if (qr.firstCorrect === null || qr.firstCorrect === undefined) return;
        attempted++;
        if (qr.firstCorrect === true) {
          firstRight++;
        } else {
          if (qr.firstChoice) {
            wrongChoiceCounts[qr.firstChoice] = (wrongChoiceCounts[qr.firstChoice] || 0) + 1;
          }
          if (qr.status === "corrected") corrected++;
          if (qr.status === "stuck" || (qr.retryWrongCount || 0) > 0) stuck++;
        }
      });

      const pct = attempted > 0 ? Math.round((firstRight / attempted) * 100) : null;
      const isLow = pct !== null && pct < threshold;
      const barColor = pct === null ? "#94a3b8" : isLow ? "#ef4444" : pct >= 85 ? "#10b981" : "#0d9488";
      const isReq = reqIds.includes(q.id);

      // 找出最多人誤選的誘答選項
      let topWrongHtml = "";
      const wrongEntries = Object.entries(wrongChoiceCounts).sort((a, b) => b[1] - a[1]);
      if (wrongEntries.length > 0 && attempted > 0) {
        const [optId, cnt] = wrongEntries[0];
        const wPct = Math.round((cnt / attempted) * 100);
        topWrongHtml = `<span class="misconception-badge">🎯 最多誤選：(${optId}) ${wPct}% (${cnt}人)</span>`;
      }

      const flagHtml =
        flaggedCount > 0
          ? `<span class="flag-badge">🚩 仍有點不懂：${flaggedCount} 人</span>`
          : "";

      return `
        <div class="acc-card ${isLow ? "low-acc" : ""}" data-jump-q="${idx}">
          <div class="acc-card-top">
            <div>
              <strong>${escapeHtml(q.subLabel || `第 ${idx + 1} 題`)}</strong>
              <span class="group-tag ${isReq ? "req-tag" : "bonus-tag"}" style="margin-left:4px;">${isReq ? "必做" : "進階"}</span>
            </div>
            <span class="acc-pct" style="color:${barColor};">${pct === null ? "—" : pct + "%"}</span>
          </div>
          <div class="acc-bar-track">
            <div class="acc-bar-fill" style="width:${pct === null ? 0 : pct}%; background:${barColor};"></div>
          </div>
          <div class="acc-meta">
            <span>已作答：${attempted} 人（首答對 ${firstRight}｜訂正過 ${corrected}）</span>
            <span>${stuck > 0 ? `<strong style="color:#dc2626;">⚠️ 二錯卡關：${stuck} 人</strong>` : "二錯卡關：0 人"}</span>
            ${isLow ? '<strong style="color:#dc2626;">🔥 首答率偏低，建議全班講解！</strong>' : ""}
            ${topWrongHtml}
            ${flagHtml}
          </div>
        </div>
      `;
    })
    .join("");

  accGrid.querySelectorAll("[data-jump-q]").forEach(card => {
    card.addEventListener("click", () => {
      const qIdx = parseInt(card.dataset.jumpQ, 10);
      currentQuestionIndex = qIdx;
      showTeacherClues = false;
      showTeacherSolution = false;
      renderTeacherQuestionNav(unit);
      renderTeacherQuestion(unit, qIdx);
      clearCanvasById("teacherQuizCanvas");
      // 順手把鎖屏提示語預填成目前要講解的題號（未鎖屏時）
      const latestCfg = getClassConfig(currentClassName);
      const msgInput = document.getElementById("lockMsgInput");
      if (msgInput && !latestCfg.screenLocked) {
        msgInput.value = `請先抬頭看大螢幕，聽老師講解第 ${qIdx + 1} 題！`;
      }
      document.getElementById("teacherQuizBoard").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Layer 2：35人（可調）×（重點＋各題）即時矩陣
  const matrixGrid = document.getElementById("seatMatrixGrid");
  matrixGrid.innerHTML = validSeats
    .map((seatKey, idx) => {
      const isLeave = leaveSet.has(seatKey);
      const rec = unitRecords[seatKey] || { focusState: "idle", questions: {} };
      const seatDisplay = isAnonMode ? `學生 #${idx + 1}` : `${seatKey} 號`;

      const focusCls =
        rec.focusState === "done"
          ? "st-first_pass"
          : rec.focusState === "doing"
            ? "st-doing"
            : "";

      const qDots = unit.questions
        .map((q, qIdx) => {
          const qr = rec.questions && rec.questions[q.id];
          const st = (qr && qr.status) || "idle";
          const hasFlag = qr && qr.flagged ? "has-flag" : "";
          const txt = st === "stuck" ? `${qIdx + 1}!` : `${qIdx + 1}`;
          return `<span class="mini-dot st-${st} ${hasFlag}" title="第 ${qIdx + 1} 題：${statusLabel(st)}${hasFlag ? "｜🚩學生標記仍有點不懂" : ""}">${txt}</span>`;
        })
        .join("");

      return `
        <div class="seat-row-card ${isLeave ? "is-leave" : ""}">
          <div class="seat-row-head">
            <button class="seat-num-btn" data-detail-seat="${seatKey}">${seatDisplay}</button>
            <button class="leave-toggle-btn ${isLeave ? "on-leave" : ""}" data-leave-seat="${seatKey}">
              ${isLeave ? "🟧 請假中" : "設請假"}
            </button>
          </div>
          ${
            isLeave
              ? '<div style="font-size:0.82rem; color:#c2410c; font-weight:700;">已扣除不計入分母</div>'
              : `<div class="seat-dots-row">${qDots}</div>`
          }
        </div>
      `;
    })
    .join("");

  // 一鍵切換請假
  matrixGrid.querySelectorAll("[data-leave-seat]").forEach(btn => {
    btn.addEventListener("click", () => {
      const seatNum = parseInt(btn.dataset.leaveSeat, 10);
      const latestCfg = getClassConfig(currentClassName);
      const set = new Set((latestCfg.leaveSeats || []).map(n => parseInt(n, 10)));
      if (set.has(seatNum)) set.delete(seatNum);
      else set.add(seatNum);
      updateClassConfig(
        currentClassName,
        { leaveSeats: Array.from(set).sort((a, b) => a - b) },
        true
      );
      renderDashboard();
    });
  });

  // 點座號看個人作答明細
  matrixGrid.querySelectorAll("[data-detail-seat]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (isAnonMode) {
        showToast("🙈 目前為匿名投影模式，請先關閉匿名再檢視個人明細");
        return;
      }
      openSeatDetailModal(btn.dataset.detailSeat, unit, unitRecords[btn.dataset.detailSeat]);
    });
  });
}

function statusLabel(st) {
  const map = {
    idle: "未開始",
    doing: "進行中",
    wrong: "首答錯（訂正中）",
    stuck: "二錯卡關（需協助）",
    corrected: "訂正過關",
    first_pass: "一次過關"
  };
  return map[st] || "未開始";
}

function openSeatDetailModal(seatKey, unit, rec) {
  document.getElementById("seatDetailTitle").textContent = `👤 ${currentClassName} ${seatKey} 號 — ${unit.title} 作答明細`;
  const body = document.getElementById("seatDetailBody");

  const rows = unit.questions
    .map((q, idx) => {
      const qr = rec && rec.questions && rec.questions[q.id];
      const st = (qr && qr.status) || "idle";
      const firstInfo =
        qr && qr.firstChoice
          ? `首次選 (${qr.firstChoice})｜${qr.firstCorrect ? "✅對" : "❌錯"}`
          : "尚未作答";
      const stuckInfo = qr && qr.retryWrongCount > 0 ? `（二錯 ${qr.retryWrongCount} 次）` : "";
      const flagInfo = qr && qr.flagged ? ' <span style="color:#d97706; font-weight:800;">｜🚩 標記仍有點不懂</span>' : "";
      return `
        <div style="padding:10px 12px; border:1px solid var(--border); border-radius:8px; margin-bottom:8px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
          <div>
            <strong>${escapeHtml(q.subLabel || `第 ${idx + 1} 題`)}</strong> <span style="font-size:0.84rem; color:var(--text-muted);">(${escapeHtml(q.source || "")})</span>
            <div style="font-size:0.85rem; color:var(--text-body);">${firstInfo} ${stuckInfo}${flagInfo}</div>
          </div>
          <span class="mini-dot focus-pill st-${st}" style="height:auto; padding:4px 10px;">${statusLabel(st)}</span>
        </div>
      `;
    })
    .join("");

  body.innerHTML = `
    ${rows}
    <div style="font-size:0.8rem; color:var(--text-muted); text-align:right; margin-top:8px;">
      最後更新：${(rec && rec.updatedAt) || "尚無紀錄"}
    </div>
  `;
  openModal("seatDetailModal");
}

// ---------- 區塊 4：教師大螢幕題目講解區 ----------
function renderTeacherQuestionNav(unit) {
  const nav = document.getElementById("questionNav");
  if (!nav) return;
  nav.innerHTML = "";
  unit.questions.forEach((q, idx) => {
    const btn = document.createElement("button");
    btn.className = `unit-tab ${idx === currentQuestionIndex ? "active" : ""}`;
    btn.textContent = q.subLabel || `第 ${idx + 1} 題`;
    btn.onclick = () => {
      currentQuestionIndex = idx;
      showTeacherClues = false;
      showTeacherSolution = false;
      renderTeacherQuestionNav(unit);
      renderTeacherQuestion(unit, idx);
      clearCanvasById("teacherQuizCanvas");
    };
    nav.appendChild(btn);
  });
}

function renderTeacherQuestion(unit, qIdx) {
  const q = unit.questions[qIdx];
  const body = document.getElementById("questionBody");
  if (!body) return;

  const passageHtml = buildPassageHtml(q);
  const mediaHtml = buildQuestionMediaHtml(q);
  const qBadgeLabel = q.subLabel ? `${unit.title} ｜ ${q.subLabel}` : `${unit.title} ｜ 第 ${qIdx + 1} 題`;

  const optionsHtml = q.options
    .map(o => {
      const cls = showTeacherSolution && o.isCorrect ? "selected-correct" : "";
      const fbLine = showTeacherSolution
        ? `<div style="font-size:0.84rem; color:#475569; margin-top:4px; font-weight:normal;">↳ ${escapeHtml(o.feedback || "")}</div>`
        : "";
      return `<div class="option-btn ${cls}" style="cursor:default;">${escapeHtml(o.text)}${fbLine}</div>`;
    })
    .join("");

  const clueBlock = showTeacherClues
    ? `
      <div class="scaffold-box" style="margin-top:14px;">
        <div class="scaffold-header">🔍 破題關鍵線索（引導全班一起抓關鍵字）</div>
        <div class="clue-grid">
          ${q.clues
            .map(
              c =>
                `<div class="clue-btn ${c.isCorrect ? "selected-correct" : ""}" style="cursor:default;">
                   ${escapeHtml(c.text)}
                   <div style="font-size:0.82rem; color:#475569; margin-top:4px; font-weight:normal;">${escapeHtml(c.feedback)}</div>
                 </div>`
            )
            .join("")}
        </div>
      </div>
    `
    : "";

  const solBlock = showTeacherSolution
    ? `
      <div class="feedback-banner fb-success" style="margin-top:14px;">
        <strong>✅ 完整解析：</strong>${escapeHtml(q.explanation)}
        <div class="core-note-pill">★ 紙本講義標記口訣：${escapeHtml(q.coreNote || "")}</div>
      </div>
    `
    : "";

  body.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
      <span style="background:#1e293b; color:white; padding:4px 12px; border-radius:6px; font-size:0.86rem; font-weight:800;">
        ${escapeHtml(qBadgeLabel)}（${escapeHtml(q.source || "")}）
      </span>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button id="tToggleClueBtn" class="btn-outline" style="padding:6px 12px; font-size:0.86rem;">
          ${showTeacherClues ? "🔼 隱藏破題線索" : "🔍 顯示破題線索"}
        </button>
        <button id="tToggleSolBtn" class="btn-primary" style="padding:6px 12px; font-size:0.86rem;">
          ${showTeacherSolution ? "🙈 隱藏正解與解析" : "👁️ 揭曉正解與逐項除錯"}
        </button>
      </div>
    </div>

    ${passageHtml}
    <p class="q-stem" style="font-size:1.18rem;">${escapeHtml(q.stem)}</p>
    ${mediaHtml}
    <div class="option-grid">${optionsHtml}</div>
    ${clueBlock}
    ${solBlock}
  `;

  document.getElementById("tToggleClueBtn").addEventListener("click", () => {
    showTeacherClues = !showTeacherClues;
    renderTeacherQuestion(unit, qIdx);
    setTimeout(resizeAllCanvases, 50);
  });

  document.getElementById("tToggleSolBtn").addEventListener("click", () => {
    showTeacherSolution = !showTeacherSolution;
    renderTeacherQuestion(unit, qIdx);
    setTimeout(resizeAllCanvases, 50);
  });

  setTimeout(resizeAllCanvases, 50);
}

// ==========================================
// 通用雙白板畫布控制器（重點區＋題目區皆可用畫筆！）
// ==========================================
function initCanvasBoard(wrapperId, canvasId) {
  const wrapper = document.getElementById(wrapperId);
  const canvas = document.getElementById(canvasId);
  const toolbar = document.querySelector(`.pen-toolbar[data-canvas="${canvasId}"]`);
  if (!wrapper || !canvas || !toolbar) return;

  const ctx = canvas.getContext("2d");
  const state = {
    isDrawingMode: false,
    isDrawing: false,
    penColor: "#ef4444",
    penWidth: 4,
    isEraser: false
  };

  function resize() {
    const rect = wrapper.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    canvas.width = rect.width;
    canvas.height = rect.height;
  }

  function clear() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  const toggleBtn = toolbar.querySelector(".pen-toggle-btn");
  toggleBtn.addEventListener("click", () => {
    state.isDrawingMode = !state.isDrawingMode;
    state.isEraser = false;
    if (state.isDrawingMode) {
      resize();
      canvas.classList.add("drawing-active");
      toggleBtn.classList.add("active");
      toggleBtn.textContent = "✍️ 畫筆標記中（點此切回滑鼠）";
    } else {
      canvas.classList.remove("drawing-active");
      toggleBtn.classList.remove("active");
      toggleBtn.textContent = "✍️ 開啟畫筆（目前：點擊模式）";
    }
  });

  toolbar.querySelectorAll(".color-dot").forEach(dot => {
    dot.addEventListener("click", () => {
      toolbar.querySelectorAll(".color-dot").forEach(d => d.classList.remove("active"));
      dot.classList.add("active");
      state.penColor = dot.dataset.color;
      state.isEraser = false;
      state.penWidth = state.penColor.includes("rgba") ? 18 : 4;
      if (!state.isDrawingMode) toggleBtn.click();
    });
  });

  toolbar.querySelector(".eraser-btn").addEventListener("click", () => {
    state.isEraser = true;
    if (!state.isDrawingMode) toggleBtn.click();
  });

  toolbar.querySelector(".clear-canvas-btn").addEventListener("click", clear);

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  }

  function startDraw(e) {
    if (!state.isDrawingMode) return;
    state.isDrawing = true;
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  }

  function draw(e) {
    if (!state.isDrawing || !state.isDrawingMode) return;
    e.preventDefault();
    const pos = getPos(e);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (state.isEraser) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = 24;
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = state.penColor;
      ctx.lineWidth = state.penWidth;
    }
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  }

  function endDraw() {
    state.isDrawing = false;
  }

  canvas.addEventListener("mousedown", startDraw);
  canvas.addEventListener("mousemove", draw);
  canvas.addEventListener("mouseup", endDraw);
  canvas.addEventListener("mouseout", endDraw);

  canvas.addEventListener("touchstart", startDraw, { passive: false });
  canvas.addEventListener("touchmove", draw, { passive: false });
  canvas.addEventListener("touchend", endDraw);

  canvasControllers[canvasId] = { resize, clear };
  window.addEventListener("resize", resize);
  resize();
}

function resizeAllCanvases() {
  Object.values(canvasControllers).forEach(ctrl => ctrl.resize());
}

function clearCanvasById(canvasId) {
  if (canvasControllers[canvasId]) canvasControllers[canvasId].clear();
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
