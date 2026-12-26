const GRID_SIZE = 8;
const TOUCH_OFFSET_CELLS = 2.15;
const TOUCH_DRAG_MULTIPLIER_X = 1.25;
const TOUCH_DRAG_MULTIPLIER_Y = 1.75;
const SNAP_RADIUS = 1.5;
const BOARD_EDGE_MARGIN = 0.5;
const RESET_CONFIRM_SECONDS = 5;
const DEFAULT_HAPTICS = 1;
const HAPTICS_MIN = 0;
const HAPTICS_MAX = 2;
const HAPTICS_STEP = 0.25;
const DEFAULT_THEME = "default";
const AVAILABLE_THEMES = ["default"];
const LANG = window.BLOCKSMITH_LANG;

const STORAGE_KEYS = {
  best: "blocksmith_best",
  bestCombo: "blocksmith_best_combo",
  sound: "blocksmith_sound",
  haptics: "blocksmith_haptics",
  mode: "blocksmith_mode",
  theme: "blocksmith_theme",
  zenSeen: "blocksmith_zen_seen",
  stateClassic: "blocksmith_state_classic",
  stateZen: "blocksmith_state_zen"
};

const DIRS = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1]
];

const SOUND_FILES = {
  pickup: "sounds/pickup.ogg",
  place: "sounds/place.ogg",
  invalid: "sounds/invalidX.ogg",
  clear: "sounds/clear.ogg",
  combo: "sounds/combo.ogg",
  allClear: "sounds/allclear.ogg",
  refill: "sounds/refill.ogg",
  rescue: "sounds/rescue.ogg",
  gameOver: "sounds/gameover.ogg"
};

const COLORS = [
  "#38bdf8",
  "#facc15",
  "#4ade80",
  "#fb923c",
  "#a78bfa",
  "#f472b6",
  "#f87171",
  "#2dd4bf"
];

const SHAPES = [
  [[0, 0]],
  [[0, 0], [0, 1]],
  [[0, 0], [1, 0]],
  [[0, 0], [0, 1], [0, 2]],
  [[0, 0], [1, 0], [2, 0]],
  [[0, 0], [0, 1], [0, 2], [0, 3]],
  [[0, 0], [1, 0], [2, 0], [3, 0]],
  [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]],
  [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]],
  [[0, 0], [0, 1], [1, 0], [1, 1]],
  [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]],
  [[0, 0], [1, 0], [2, 0], [2, 1]],
  [[0, 1], [1, 1], [2, 0], [2, 1]],
  [[0, 0], [0, 1], [1, 0], [2, 0]],
  [[0, 0], [0, 1], [1, 1], [2, 1]],
  [[0, 0], [0, 1], [0, 2], [1, 0]],
  [[0, 0], [0, 1], [0, 2], [1, 2]],
  [[0, 0], [1, 0], [1, 1], [1, 2]],
  [[0, 2], [1, 0], [1, 1], [1, 2]],
  [[0, 0], [1, 0], [1, 1]],
  [[0, 1], [1, 0], [1, 1]],
  [[0, 0], [0, 1], [1, 0]],
  [[0, 0], [0, 1], [1, 1]],
  [[0, 0], [0, 1], [0, 2], [1, 0], [2, 0]],
  [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]],
  [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]],
  [[0, 2], [1, 2], [2, 0], [2, 1], [2, 2]],
  [[0, 0], [0, 1], [0, 2], [1, 1]],
  [[0, 1], [1, 0], [1, 1], [1, 2]],
  [[0, 0], [1, 0], [1, 1], [2, 0]],
  [[0, 1], [1, 0], [1, 1], [2, 1]],
  [[0, 0], [0, 1], [1, 1], [1, 2]],
  [[0, 1], [0, 2], [1, 0], [1, 1]],
  [[0, 1], [1, 0], [1, 1], [2, 0]],
  [[0, 0], [1, 0], [1, 1], [2, 1]],
  [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]],
  [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1]]
];

const SHAPE_META = SHAPES.map((coords) => {
  const localSet = new Set(coords.map(([r, c]) => `${r},${c}`));
  let perimeter = 0;
  for (const [r, c] of coords) {
    for (const [dr, dc] of DIRS) {
      if (!localSet.has(`${r + dr},${c + dc}`)) perimeter += 1;
    }
  }
  return { coords, localSet, perimeter };
});

const themeLinkEl = document.getElementById("theme-link");
const brandEl = document.getElementById("brand");
const boardWrapEl = document.getElementById("board-wrap");
const boardEl = document.getElementById("board");
const fxLayerEl = document.getElementById("fx-layer");
const trayEl = document.getElementById("tray");
const scoreLabelEl = document.getElementById("score-label");
const scoreEl = document.getElementById("score");
const bestEl = document.getElementById("best");
const bestBoxEl = document.getElementById("best-box");
const bestLabelEl = document.getElementById("best-label");
const bestComboMiniEl = document.getElementById("best-combo-mini");
const comboBadgeEl = document.getElementById("combo-badge");
const comboTextEl = document.getElementById("combo-text");
const comboGraceTextEl = document.getElementById("combo-grace-text");
const comboBarFillEl = document.getElementById("combo-bar-fill");
const comboToastEl = document.getElementById("combo-toast");
const recordToastEl = document.getElementById("record-toast");
const gameOverEl = document.getElementById("game-over");
const gameOverTitleEl = document.getElementById("game-over-title");
const finalScoreLabelEl = document.getElementById("final-score-label");
const finalBestBoxEl = document.getElementById("final-best-box");
const finalBestLabelEl = document.getElementById("final-best-label");
const finalBestComboBoxEl = document.getElementById("final-best-combo-box");
const finalBestComboLabelEl = document.getElementById("final-best-combo-label");
const finalScoreEl = document.getElementById("final-score");
const finalBestEl = document.getElementById("final-best");
const finalBestComboEl = document.getElementById("final-best-combo");
const zenModalEl = document.getElementById("zen-modal");
const zenModalTitleEl = document.getElementById("zen-modal-title");
const zenInfoListEl = document.getElementById("zen-info-list");
const zenInfoBtn = document.getElementById("zen-info-btn");
const zenOkBtn = document.getElementById("zen-ok-btn");
const settingsModalEl = document.getElementById("settings-modal");
const settingsModalTitleEl = document.getElementById("settings-modal-title");
const settingsBtn = document.getElementById("settings-btn");
const settingsOkBtn = document.getElementById("settings-ok-btn");
const resetProgressBtn = document.getElementById("reset-progress-btn");
const resetModalEl = document.getElementById("reset-modal");
const resetModalTitleEl = document.getElementById("reset-modal-title");
const resetModalDescEl = document.getElementById("reset-modal-desc");
const resetCancelBtn = document.getElementById("reset-cancel-btn");
const resetConfirmBtn = document.getElementById("reset-confirm-btn");
const hapticsLabelEl = document.getElementById("haptics-label");
const hapticsValueEl = document.getElementById("haptics-value");
const hapticsSliderEl = document.getElementById("haptics-slider");
const hapticsOffLabelEl = document.getElementById("haptics-off-label");
const hapticsDefaultLabelEl = document.getElementById("haptics-default-label");
const hapticsMaxLabelEl = document.getElementById("haptics-max-label");
const modeBtn = document.getElementById("mode-btn");
const soundBtn = document.getElementById("sound-btn");
const restartBtn = document.getElementById("restart-btn");
const playAgainBtn = document.getElementById("play-again-btn");

const soundCache = {};
const missingSounds = new Set();

let mode = loadMode();
let soundEnabled = loadSoundEnabled();
let hapticLevel = loadHaptics();
let activeTheme = loadTheme();
let grid = [];
let cellEls = [];
let slots = [null, null, null];
let score = 0;
let best = loadBest();
let bestCombo = loadBestCombo();
let combo = 0;
let comboGrace = 0;
let beatBestScoreThisRun = false;
let beatBestComboThisRun = false;
let isGameOver = false;
let dragState = null;
let resetCountdown = 0;
let resetTimerId = null;
let shakeTimerId = null;

function getComboMaxGrace(currentCombo) {
  if (currentCombo <= 0) return 0;
  return 1 + Math.floor(Math.log2(currentCombo));
}

function formatText(template, vars = {}) {
  let text = template;
  for (const key of Object.keys(vars)) {
    text = text.replaceAll(`{${key}}`, String(vars[key]));
  }
  return text;
}

function haptic(pattern) {
  if (hapticLevel <= 0) return;
  try {
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      const scaled = Array.isArray(pattern)
        ? pattern.map((ms, idx) => (idx % 2 === 0 ? Math.max(1, Math.round(ms * hapticLevel)) : ms))
        : Math.max(1, Math.round(pattern * hapticLevel));
      navigator.vibrate(scaled);
    }
  } catch {}
}

function applyLanguage() {
  document.documentElement.lang = LANG.code;
  document.title = LANG.title;
  brandEl.textContent = LANG.brand;
  modeBtn.title = LANG.modeTitle;
  zenInfoBtn.title = LANG.zenInfoTitle;
  soundBtn.title = LANG.soundTitle;
  restartBtn.title = LANG.restartTitle;
  settingsBtn.title = LANG.settingsTitle;
  settingsModalTitleEl.textContent = LANG.settingsModalTitle;
  settingsOkBtn.textContent = LANG.settingsDoneButton;
  hapticsLabelEl.textContent = LANG.hapticsLabel;
  hapticsOffLabelEl.textContent = LANG.hapticsOff;
  hapticsDefaultLabelEl.textContent = LANG.hapticsDefaultLabel;
  hapticsMaxLabelEl.textContent = LANG.hapticsMaxLabel;
  resetProgressBtn.textContent = LANG.resetProgressButton;
  resetModalTitleEl.textContent = LANG.resetModalTitle;
  resetModalDescEl.textContent = LANG.resetModalDesc;
  resetCancelBtn.textContent = LANG.resetCancelButton;
  scoreLabelEl.textContent = LANG.scoreLabel;
  zenModalTitleEl.textContent = LANG.zenModalTitle;
  zenOkBtn.textContent = LANG.zenModalButton;
  gameOverTitleEl.textContent = LANG.gameOverTitle;
  finalScoreLabelEl.textContent = LANG.scoreLabel;
  finalBestLabelEl.textContent = LANG.bestLabel;
  finalBestComboLabelEl.textContent = LANG.bestComboLabel;
  playAgainBtn.textContent = LANG.playAgainButton;

  zenInfoListEl.innerHTML = "";
  for (const item of LANG.zenModalItems) {
    const li = document.createElement("li");
    li.textContent = item;
    zenInfoListEl.appendChild(li);
  }
}

function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

function removeStorage(key) {
  try {
    localStorage.removeItem(key);
  } catch {}
}

function loadBest() {
  return parseInt(readStorage(STORAGE_KEYS.best) || "0", 10) || 0;
}

function saveBest(val) {
  writeStorage(STORAGE_KEYS.best, String(val));
}

function loadBestCombo() {
  return parseInt(readStorage(STORAGE_KEYS.bestCombo) || "0", 10) || 0;
}

function saveBestCombo(val) {
  writeStorage(STORAGE_KEYS.bestCombo, String(val));
}

function loadSoundEnabled() {
  return readStorage(STORAGE_KEYS.sound) !== "0";
}

function saveSoundEnabled(val) {
  writeStorage(STORAGE_KEYS.sound, val ? "1" : "0");
}

function normalizeHaptics(value) {
  const clamped = Math.min(HAPTICS_MAX, Math.max(HAPTICS_MIN, value));
  return Math.round(clamped / HAPTICS_STEP) * HAPTICS_STEP;
}

function loadHaptics() {
  const raw = readStorage(STORAGE_KEYS.haptics);
  if (raw === null) return DEFAULT_HAPTICS;
  const parsed = parseFloat(raw);
  if (!Number.isFinite(parsed)) return DEFAULT_HAPTICS;
  return normalizeHaptics(parsed);
}

function saveHaptics(val) {
  writeStorage(STORAGE_KEYS.haptics, String(val));
}

function updateHapticsUI() {
  hapticsSliderEl.value = String(hapticLevel);
  const progress = ((hapticLevel - HAPTICS_MIN) / (HAPTICS_MAX - HAPTICS_MIN)) * 100;
  hapticsSliderEl.style.setProperty("--range-progress", `${progress}%`);
  hapticsValueEl.textContent = hapticLevel <= 0 ? LANG.hapticsOff : `${Math.round(hapticLevel * 100)}%`;
}

function handleHapticsInput() {
  const next = normalizeHaptics(parseFloat(hapticsSliderEl.value));
  if (next === hapticLevel) return;
  hapticLevel = next;
  saveHaptics(hapticLevel);
  updateHapticsUI();
  haptic(14);
}

function openSettingsModal() {
  updateHapticsUI();
  settingsModalEl.classList.remove("hidden");
}

function closeSettingsModal() {
  settingsModalEl.classList.add("hidden");
}

function stopResetTimer() {
  if (resetTimerId !== null) {
    clearInterval(resetTimerId);
    resetTimerId = null;
  }
}

function updateResetConfirmBtn() {
  if (resetCountdown > 0) {
    resetConfirmBtn.disabled = true;
    resetConfirmBtn.textContent = formatText(LANG.resetConfirmWait, { seconds: resetCountdown });
  } else {
    resetConfirmBtn.disabled = false;
    resetConfirmBtn.textContent = LANG.resetConfirmButton;
  }
}

function openResetModal() {
  closeSettingsModal();
  stopResetTimer();
  resetCountdown = RESET_CONFIRM_SECONDS;
  updateResetConfirmBtn();
  resetModalEl.classList.remove("hidden");
  resetTimerId = setInterval(() => {
    resetCountdown -= 1;
    if (resetCountdown <= 0) {
      resetCountdown = 0;
      stopResetTimer();
    }
    updateResetConfirmBtn();
  }, 1000);
}

function closeResetModal() {
  stopResetTimer();
  resetModalEl.classList.add("hidden");
}

function confirmResetProgress() {
  if (resetCountdown > 0) return;
  closeResetModal();
  removeStorage(STORAGE_KEYS.best);
  removeStorage(STORAGE_KEYS.bestCombo);
  removeStorage(STORAGE_KEYS.stateClassic);
  removeStorage(STORAGE_KEYS.stateZen);
  removeStorage(STORAGE_KEYS.zenSeen);
  best = 0;
  bestCombo = 0;
  startGame();
  showToast(LANG.toastProgressReset, false);
}

function loadMode() {
  return readStorage(STORAGE_KEYS.mode) === "zen" ? "zen" : "classic";
}

function saveMode(val) {
  writeStorage(STORAGE_KEYS.mode, val);
}

function loadTheme() {
  const saved = readStorage(STORAGE_KEYS.theme);
  return AVAILABLE_THEMES.includes(saved) ? saved : DEFAULT_THEME;
}

function applyTheme(themeName) {
  const next = AVAILABLE_THEMES.includes(themeName) ? themeName : DEFAULT_THEME;
  activeTheme = next;
  if (themeLinkEl) {
    themeLinkEl.href = `themes/${next}.css`;
  }
  writeStorage(STORAGE_KEYS.theme, next);
}

function loadZenSeen() {
  return readStorage(STORAGE_KEYS.zenSeen) === "1";
}

function saveZenSeen() {
  writeStorage(STORAGE_KEYS.zenSeen, "1");
}

function getStateKey(targetMode) {
  return targetMode === "zen" ? STORAGE_KEYS.stateZen : STORAGE_KEYS.stateClassic;
}

function saveGameState() {
  const payload = {
    grid,
    slots,
    score,
    combo,
    comboGrace,
    beatBestScoreThisRun,
    beatBestComboThisRun,
    isGameOver
  };
  writeStorage(getStateKey(mode), JSON.stringify(payload));
}

function isValidSlot(slot) {
  if (slot === null) return true;
  if (!slot || typeof slot !== "object") return false;
  if (!Array.isArray(slot.coords) || slot.coords.length === 0) return false;
  if (typeof slot.color !== "string") return false;
  if (typeof slot.rows !== "number" || typeof slot.cols !== "number") return false;
  return slot.coords.every((pair) => Array.isArray(pair) && pair.length === 2 && typeof pair[0] === "number" && typeof pair[1] === "number");
}

function loadGameState(targetMode) {
  const raw = readStorage(getStateKey(targetMode));
  if (!raw) return null;
  try {
    const data = JSON.parse(raw);
    if (!data || typeof data !== "object") return null;
    if (data.isGameOver) return null;
    if (!Array.isArray(data.grid) || data.grid.length !== GRID_SIZE) return null;
    for (const row of data.grid) {
      if (!Array.isArray(row) || row.length !== GRID_SIZE) return null;
      for (const cell of row) {
        if (cell !== null && typeof cell !== "string") return null;
      }
    }
    if (!Array.isArray(data.slots) || data.slots.length !== 3) return null;
    if (!data.slots.every(isValidSlot)) return null;
    if (typeof data.score !== "number" || typeof data.combo !== "number" || typeof data.comboGrace !== "number") {
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

function playSound(name) {
  if (!soundEnabled || missingSounds.has(name)) return;
  const src = SOUND_FILES[name];
  if (!src) return;
  let baseAudio = soundCache[name];
  if (!baseAudio) {
    baseAudio = new Audio(src);
    baseAudio.preload = "auto";
    baseAudio.addEventListener("error", () => {
      missingSounds.add(name);
      delete soundCache[name];
    });
    soundCache[name] = baseAudio;
  }
  try {
    const audio = baseAudio.cloneNode();
    audio.volume = 0.7;
    const promise = audio.play();
    if (promise && typeof promise.catch === "function") {
      promise.catch(() => {});
    }
  } catch {}
}

function updateSoundUI() {
  soundBtn.textContent = soundEnabled ? "🔊" : "🔇";
  soundBtn.classList.toggle("muted", !soundEnabled);
}

function updateModeUI() {
  const isZen = mode === "zen";
  modeBtn.textContent = isZen ? LANG.modeZen : LANG.modeClassic;
  modeBtn.classList.toggle("zen", isZen);
  zenInfoBtn.classList.toggle("hidden", !isZen);
  bestBoxEl.classList.toggle("muted-stat", isZen);
  bestLabelEl.textContent = isZen ? LANG.unrankedLabel : LANG.bestLabel;
}

function openZenModal() {
  zenModalEl.classList.remove("hidden");
}

function closeZenModal() {
  zenModalEl.classList.add("hidden");
}

function cloneGrid(targetGrid) {
  return targetGrid.map((row) => row.slice());
}

function shuffleArray(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getShapeDimensions(coords) {
  let maxR = 0;
  let maxC = 0;
  for (const [r, c] of coords) {
    if (r > maxR) maxR = r;
    if (c > maxC) maxC = c;
  }
  return { rows: maxR + 1, cols: maxC + 1 };
}

function buildPieceData(coords, forcedColor = null) {
  const color = forcedColor || COLORS[Math.floor(Math.random() * COLORS.length)];
  const { rows, cols } = getShapeDimensions(coords);
  return { coords, color, rows, cols };
}

function pickDistinctColor(excludeSet) {
  const available = COLORS.filter((c) => !excludeSet.has(c));
  const pool = available.length > 0 ? available : COLORS;
  return pool[Math.floor(Math.random() * pool.length)];
}

function canPlaceOnGrid(targetGrid, coords, startRow, startCol) {
  for (const [dr, dc] of coords) {
    const r = startRow + dr;
    const c = startCol + dc;
    if (r < 0 || r >= GRID_SIZE || c < 0 || c >= GRID_SIZE) return false;
    if (targetGrid[r][c] !== null) return false;
  }
  return true;
}

function canPlace(piece, startRow, startCol) {
  return canPlaceOnGrid(grid, piece.coords, startRow, startCol);
}

function findNearestValidAnchor(piece, left, top, width, height, metrics) {
  const boardLeft = metrics.originX;
  const boardTop = metrics.originY;
  const boardRight = metrics.originX + GRID_SIZE * metrics.step - metrics.gap;
  const boardBottom = metrics.originY + GRID_SIZE * metrics.step - metrics.gap;
  const margin = metrics.step * BOARD_EDGE_MARGIN;
  const centerX = left + width / 2;
  const centerY = top + height / 2;

  if (
    centerX < boardLeft - margin ||
    centerX > boardRight + margin ||
    centerY < boardTop - margin ||
    centerY > boardBottom + margin
  ) {
    return null;
  }

  const floatRow = (top - metrics.originY) / metrics.step;
  const floatCol = (left - metrics.originX) / metrics.step;
  const roundRow = Math.round(floatRow);
  const roundCol = Math.round(floatCol);

  if (canPlace(piece, roundRow, roundCol)) {
    return { row: roundRow, col: roundCol };
  }

  const clampedRow = Math.min(GRID_SIZE - piece.rows, Math.max(0, roundRow));
  const clampedCol = Math.min(GRID_SIZE - piece.cols, Math.max(0, roundCol));

  if (canPlace(piece, clampedRow, clampedCol)) {
    return { row: clampedRow, col: clampedCol };
  }

  const maxDistSq = SNAP_RADIUS * SNAP_RADIUS;
  let bestAnchor = null;
  let bestExactDistSq = Infinity;

  for (let r = 0; r <= GRID_SIZE - piece.rows; r++) {
    for (let c = 0; c <= GRID_SIZE - piece.cols; c++) {
      const cdr = r - clampedRow;
      const cdc = c - clampedCol;
      if (cdr * cdr + cdc * cdc > maxDistSq) continue;
      if (!canPlace(piece, r, c)) continue;
      const edr = r - floatRow;
      const edc = c - floatCol;
      const exactDistSq = edr * edr + edc * edc;
      if (exactDistSq < bestExactDistSq) {
        bestExactDistSq = exactDistSq;
        bestAnchor = { row: r, col: c };
      }
    }
  }

  return bestAnchor;
}

function simulateMove(targetGrid, coords, startRow, startCol) {
  const next = cloneGrid(targetGrid);
  for (const [dr, dc] of coords) {
    next[startRow + dr][startCol + dc] = "X";
  }

  const fullRows = [];
  const fullCols = [];
  for (let r = 0; r < GRID_SIZE; r++) {
    if (next[r].every((cell) => cell !== null)) fullRows.push(r);
  }
  for (let c = 0; c < GRID_SIZE; c++) {
    let full = true;
    for (let r = 0; r < GRID_SIZE; r++) {
      if (next[r][c] === null) {
        full = false;
        break;
      }
    }
    if (full) fullCols.push(c);
  }

  for (const r of fullRows) {
    for (let c = 0; c < GRID_SIZE; c++) next[r][c] = null;
  }
  for (const c of fullCols) {
    for (let r = 0; r < GRID_SIZE; r++) next[r][c] = null;
  }

  return { nextGrid: next, clearedLines: fullRows.length + fullCols.length };
}

function countFilledCells(targetGrid) {
  let count = 0;
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (targetGrid[r][c] !== null) count += 1;
    }
  }
  return count;
}

function countIsolatedHoles(targetGrid) {
  let holes = 0;
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (targetGrid[r][c] !== null) continue;
      let surrounded = true;
      for (const [dr, dc] of DIRS) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < GRID_SIZE && nc >= 0 && nc < GRID_SIZE && targetGrid[nr][nc] === null) {
          surrounded = false;
          break;
        }
      }
      if (surrounded) holes += 1;
    }
  }
  return holes;
}

function countNearFullLines(targetGrid) {
  let near = 0;
  for (let r = 0; r < GRID_SIZE; r++) {
    let filled = 0;
    for (let c = 0; c < GRID_SIZE; c++) {
      if (targetGrid[r][c] !== null) filled += 1;
    }
    if (filled === GRID_SIZE - 1) near += 1;
  }
  for (let c = 0; c < GRID_SIZE; c++) {
    let filled = 0;
    for (let r = 0; r < GRID_SIZE; r++) {
      if (targetGrid[r][c] !== null) filled += 1;
    }
    if (filled === GRID_SIZE - 1) near += 1;
  }
  return near;
}

function computeSnugness(targetGrid, meta, startRow, startCol) {
  let weightedContact = 0;
  let blockEdges = 0;
  for (const [dr, dc] of meta.coords) {
    const nr = startRow + dr;
    const nc = startCol + dc;
    for (const [vr, vc] of DIRS) {
      if (meta.localSet.has(`${dr + vr},${dc + vc}`)) continue;
      const ar = nr + vr;
      const ac = nc + vc;
      if (ar < 0 || ar >= GRID_SIZE || ac < 0 || ac >= GRID_SIZE) {
        weightedContact += 0.65;
      } else if (targetGrid[ar][ac] !== null) {
        weightedContact += 1.0;
        blockEdges += 1;
      }
    }
  }
  const snugRatio = meta.perimeter > 0 ? weightedContact / meta.perimeter : 0;
  const blockRatio = meta.perimeter > 0 ? blockEdges / meta.perimeter : 0;
  return { snugRatio, blockRatio };
}

function evaluateShape(targetGrid, shapeIndex, holesBefore, nearBefore) {
  const meta = SHAPE_META[shapeIndex];
  const coords = meta.coords;
  let bestScore = -Infinity;
  let bestMove = null;
  let bestSnug = 0;
  let bestLines = 0;

  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (!canPlaceOnGrid(targetGrid, coords, r, c)) continue;
      const { nextGrid, clearedLines } = simulateMove(targetGrid, coords, r, c);
      const { snugRatio, blockRatio } = computeSnugness(targetGrid, meta, r, c);
      const holesAfter = countIsolatedHoles(nextGrid);
      const holeDelta = holesBefore - holesAfter;
      const nearAfter = countNearFullLines(nextGrid);
      const nearDelta = nearAfter - nearBefore;
      const remainingFilled = countFilledCells(nextGrid);

      let fitScore = 0;

      if (snugRatio >= 0.99 && blockRatio >= 0.5) {
        fitScore += 62 + coords.length * 6;
      } else if (snugRatio >= 0.85 && blockRatio >= 0.45) {
        fitScore += 42 + coords.length * 4;
      } else if (snugRatio >= 0.72 && blockRatio >= 0.35) {
        fitScore += 24 + coords.length * 2.5;
      } else if (snugRatio >= 0.58) {
        fitScore += 10 + snugRatio * 12;
      } else {
        fitScore += snugRatio * 8;
      }

      if (clearedLines > 0) {
        fitScore += clearedLines * 24 + (clearedLines >= 2 ? clearedLines * 14 : 0);
      }

      if (remainingFilled === 0) {
        fitScore += 90;
      }

      if (holeDelta > 0) {
        fitScore += holeDelta * 22;
      } else if (holeDelta < 0) {
        fitScore += holeDelta * 16;
      }

      if (nearDelta > 0) {
        fitScore += nearDelta * 6;
      }

      if (coords.length === 1 && holeDelta <= 0 && clearedLines === 0) {
        fitScore -= 14;
      }

      if (coords.length === 9 && remainingFilled > 34) {
        fitScore -= 18;
      }

      fitScore += Math.random() * 4;

      if (fitScore > bestScore) {
        bestScore = fitScore;
        bestSnug = snugRatio;
        bestLines = clearedLines;
        bestMove = { r, c, nextGrid, clearedLines, snugRatio };
      }
    }
  }

  if (!bestMove) return null;
  return { shapeIndex, coords, bestScore, bestSnug, bestLines, bestMove };
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickWeightedCandidate(sorted, isZen) {
  const top = sorted[0];
  if (top.bestSnug >= 0.85 || top.bestLines >= 2) {
    const elite = sorted.slice(0, Math.min(3, sorted.length));
    const weights = elite.map((item, idx) => (idx === 0 ? (isZen ? 12 : 9) : idx === 1 ? 3 : 1));
    return weightedChoice(elite, weights);
  }
  const sliceLen = Math.min(isZen ? 4 : 5, sorted.length);
  const pool = sorted.slice(0, sliceLen);
  const weights = pool.map((_, idx) => Math.max(1, sliceLen - idx + 1));
  return weightedChoice(pool, weights);
}

function weightedChoice(items, weights) {
  let total = 0;
  for (const w of weights) total += w;
  let roll = Math.random() * total;
  for (let i = 0; i < items.length; i++) {
    roll -= weights[i];
    if (roll <= 0) return items[i];
  }
  return items[items.length - 1];
}

function generateSmartTray() {
  const isZen = mode === "zen";
  let simGrid = cloneGrid(grid);
  const pickedIndices = new Set();
  const trayColors = shuffleArray(COLORS);
  const result = [];

  for (let slot = 0; slot < 3; slot++) {
    const filled = countFilledCells(simGrid);
    const slotColor = trayColors[slot % trayColors.length];

    if (filled < 6 && slot < 2) {
      const starterPool = [];
      for (let i = 0; i < SHAPES.length; i++) {
        if (pickedIndices.has(i)) continue;
        const len = SHAPES[i].length;
        if (len >= 3 && len <= 5 && canFitAnywhere(simGrid, { coords: SHAPES[i] })) {
          starterPool.push(i);
        }
      }
      if (starterPool.length > 0) {
        const chosenIdx = pickRandom(starterPool);
        pickedIndices.add(chosenIdx);
        const coords = SHAPES[chosenIdx];
        result.push(buildPieceData(coords, slotColor));
        const info = evaluateShape(simGrid, chosenIdx, countIsolatedHoles(simGrid), countNearFullLines(simGrid));
        if (info) simGrid = info.bestMove.nextGrid;
        continue;
      }
    }

    const holesBefore = countIsolatedHoles(simGrid);
    const nearBefore = countNearFullLines(simGrid);
    const candidates = [];

    for (let i = 0; i < SHAPES.length; i++) {
      const info = evaluateShape(simGrid, i, holesBefore, nearBefore);
      if (info) candidates.push(info);
    }

    if (candidates.length === 0) {
      result.push(buildPieceData(SHAPES[0], slotColor));
      continue;
    }

    const fresh = candidates.filter((c) => !pickedIndices.has(c.shapeIndex));
    const pool = fresh.length > 0 ? fresh : candidates;
    pool.sort((a, b) => b.bestScore - a.bestScore);

    let chosen;
    if (!isZen && slot === 2 && filled < 32 && Math.random() < 0.08) {
      const wildPool = pool.slice(Math.floor(pool.length / 2));
      chosen = wildPool.length > 0 ? pickRandom(wildPool) : pool[0];
    } else {
      chosen = pickWeightedCandidate(pool, isZen);
    }

    pickedIndices.add(chosen.shapeIndex);
    result.push(buildPieceData(chosen.coords, slotColor));
    simGrid = chosen.bestMove.nextGrid;
  }

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function rescueStuckTray() {
  const rescuedIndices = [];
  let simGrid = cloneGrid(grid);
  const usedColors = new Set();

  for (let i = 0; i < 3; i++) {
    const piece = slots[i];
    if (piece && canFitAnywhere(grid, piece)) {
      usedColors.add(piece.color);
    }
  }

  for (let i = 0; i < 3; i++) {
    const piece = slots[i];
    if (!piece) continue;
    if (canFitAnywhere(grid, piece)) continue;

    const holesBefore = countIsolatedHoles(simGrid);
    const nearBefore = countNearFullLines(simGrid);
    const candidates = [];

    for (let s = 0; s < SHAPES.length; s++) {
      const info = evaluateShape(simGrid, s, holesBefore, nearBefore);
      if (info) candidates.push(info);
    }

    const nextColor = pickDistinctColor(usedColors);
    usedColors.add(nextColor);

    if (candidates.length === 0) {
      slots[i] = buildPieceData(SHAPES[0], nextColor);
      rescuedIndices.push(i);
      continue;
    }

    candidates.sort((a, b) => b.bestScore - a.bestScore);
    const chosen = candidates[0];
    slots[i] = buildPieceData(chosen.coords, nextColor);
    simGrid = chosen.bestMove.nextGrid;
    rescuedIndices.push(i);
  }

  return rescuedIndices;
}

function initBoardDOM() {
  boardEl.innerHTML = "";
  fxLayerEl.innerHTML = "";
  cellEls = [];
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      const el = document.createElement("div");
      el.className = "cell";
      boardEl.appendChild(el);
      cellEls.push(el);
    }
  }
}

function getCellEl(r, c) {
  return cellEls[r * GRID_SIZE + c];
}

function renderBoard() {
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      const el = getCellEl(r, c);
      el.classList.remove("preview", "will-clear");
      const color = grid[r][c];
      if (color) {
        if (el.dataset.clearTimer) {
          clearTimeout(Number(el.dataset.clearTimer));
          delete el.dataset.clearTimer;
        }
        el.classList.remove("clearing");
        el.style.removeProperty("--clear-color");
        el.classList.add("filled");
        el.style.background = color;
      } else {
        el.classList.remove("filled");
        el.style.background = "";
      }
    }
  }
}

function buildPieceEl(piece, cellSize, gap) {
  const el = document.createElement("div");
  el.className = "piece";
  el.style.gridTemplateColumns = `repeat(${piece.cols}, ${cellSize}px)`;
  el.style.gridTemplateRows = `repeat(${piece.rows}, ${cellSize}px)`;
  el.style.gap = `${gap}px`;

  const occupied = new Set(piece.coords.map(([r, c]) => `${r},${c}`));
  for (let r = 0; r < piece.rows; r++) {
    for (let c = 0; c < piece.cols; c++) {
      const cell = document.createElement("div");
      if (occupied.has(`${r},${c}`)) {
        cell.className = "block";
        cell.style.background = piece.color;
      }
      el.appendChild(cell);
    }
  }
  return el;
}

function renderTray(rescuedIndices = [], animateSpawn = false) {
  trayEl.innerHTML = "";
  const approxGameWidth = Math.min(window.innerWidth, 497) - 28;
  const approxSlotWidth = Math.floor((approxGameWidth - 20) / 3);
  const maxSpan = Math.max(72, approxSlotWidth - 18);

  for (let i = 0; i < 3; i++) {
    const slotEl = document.createElement("div");
    slotEl.className = "slot";
    if (rescuedIndices.includes(i)) {
      slotEl.classList.add("rescued");
    } else if (animateSpawn && slots[i]) {
      slotEl.classList.add("spawn-pop");
    }
    const piece = slots[i];
    if (!piece) {
      slotEl.classList.add("empty");
    } else {
      const maxDim = Math.max(piece.rows, piece.cols);
      const previewGap = maxDim >= 5 ? 2 : 3;
      const cellSize = Math.min(23, Math.floor((maxSpan - (maxDim - 1) * previewGap) / maxDim));
      slotEl.appendChild(buildPieceEl(piece, cellSize, previewGap));
      slotEl.addEventListener("pointerdown", (e) => startDrag(e, i, slotEl));
    }
    trayEl.appendChild(slotEl);
  }
}

function updateScoreUI() {
  scoreEl.textContent = score;
  const isZen = mode === "zen";
  bestEl.textContent = isZen ? "∞" : best;

  if (!isZen && bestCombo > 0) {
    bestComboMiniEl.textContent = formatText(LANG.maxComboMini, { combo: bestCombo });
    bestComboMiniEl.classList.remove("hidden");
  } else {
    bestComboMiniEl.classList.add("hidden");
  }

  if (combo > 0) {
    const maxGrace = Math.max(1, getComboMaxGrace(combo));
    const clampedGrace = Math.max(0, Math.min(maxGrace, comboGrace));
    const pct = (clampedGrace / maxGrace) * 100;
    comboBadgeEl.classList.remove("hidden");
    comboBadgeEl.classList.toggle("urgent", clampedGrace <= 1);
    comboTextEl.textContent = `x${combo}`;
    comboGraceTextEl.textContent = `${clampedGrace}/${maxGrace}`;
    comboBarFillEl.style.width = `${pct}%`;
  } else {
    comboBadgeEl.classList.add("hidden");
    comboBadgeEl.classList.remove("urgent");
  }
}

function pulseElement(el) {
  el.classList.remove("record-pulse");
  void el.offsetWidth;
  el.classList.add("record-pulse");
}

function triggerBoardShake(isLarge) {
  boardWrapEl.classList.remove("shake-sm", "shake-lg");
  void boardWrapEl.offsetWidth;
  boardWrapEl.classList.add(isLarge ? "shake-lg" : "shake-sm");
  if (shakeTimerId !== null) clearTimeout(shakeTimerId);
  shakeTimerId = setTimeout(() => {
    boardWrapEl.classList.remove("shake-sm", "shake-lg");
    shakeTimerId = null;
  }, isLarge ? 380 : 260);
}

function triggerAllClearFlash() {
  boardWrapEl.classList.remove("all-clear-flash");
  void boardWrapEl.offsetWidth;
  boardWrapEl.classList.add("all-clear-flash");
  setTimeout(() => {
    boardWrapEl.classList.remove("all-clear-flash");
  }, 580);
}

function spawnParticlesAt(cx, cy, color, count, minDist, maxDist, minSize, maxSize, isConfetti = false) {
  for (let i = 0; i < count; i++) {
    const p = document.createElement("div");
    p.className = isConfetti ? "particle confetti" : "particle";
    const angle = Math.random() * Math.PI * 2;
    const dist = minDist + Math.random() * (maxDist - minDist);
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist + (isConfetti ? 28 + Math.random() * 24 : 10);
    const size = minSize + Math.random() * (maxSize - minSize);
    const rot = (Math.random() * 2 - 1) * 240;
    const dur = Math.round((isConfetti ? 560 : 380) + Math.random() * 220);

    p.style.left = `${cx}px`;
    p.style.top = `${cy}px`;
    p.style.width = `${size}px`;
    p.style.height = `${isConfetti ? size * 0.65 : size}px`;
    p.style.setProperty("--p-color", color);
    p.style.setProperty("--dx", `${dx.toFixed(1)}px`);
    p.style.setProperty("--dy", `${dy.toFixed(1)}px`);
    p.style.setProperty("--rot", `${rot.toFixed(0)}deg`);
    p.style.setProperty("--p-dur", `${dur}ms`);

    fxLayerEl.appendChild(p);
    setTimeout(() => p.remove(), dur + 40);
  }
}

function spawnLineFlash(isRow, index, wrapRect) {
  const firstRect = getCellEl(isRow ? index : 0, isRow ? 0 : index).getBoundingClientRect();
  const lastRect = getCellEl(isRow ? index : GRID_SIZE - 1, isRow ? GRID_SIZE - 1 : index).getBoundingClientRect();
  const flash = document.createElement("div");
  flash.className = isRow ? "line-flash" : "line-flash vertical";
  flash.style.left = `${firstRect.left - wrapRect.left}px`;
  flash.style.top = `${firstRect.top - wrapRect.top}px`;
  flash.style.width = `${lastRect.right - firstRect.left}px`;
  flash.style.height = `${lastRect.bottom - firstRect.top}px`;
  fxLayerEl.appendChild(flash);
  setTimeout(() => flash.remove(), 340);
}

function spawnAllClearConfetti(wrapRect) {
  const cx = wrapRect.width / 2;
  const cy = wrapRect.height / 2;
  for (let i = 0; i < 26; i++) {
    const color = COLORS[i % COLORS.length];
    spawnParticlesAt(cx, cy, color, 1, 70, 175, 7, 13, true);
  }
}

function showToast(text, isZen = false) {
  comboToastEl.textContent = text;
  comboToastEl.classList.toggle("zen-toast", isZen);
  comboToastEl.classList.remove("show");
  void comboToastEl.offsetWidth;
  comboToastEl.classList.add("show");
}

function showRecordToast(text) {
  recordToastEl.textContent = text;
  recordToastEl.classList.remove("show");
  void recordToastEl.offsetWidth;
  recordToastEl.classList.add("show");
}

function measureBoard() {
  const first = cellEls[0].getBoundingClientRect();
  const second = cellEls[1].getBoundingClientRect();
  const cellSize = first.width;
  const step = second.left - first.left;
  const gap = step - cellSize;
  return { originX: first.left, originY: first.top, cellSize, gap, step };
}

function startDrag(e, slotIndex, slotEl) {
  const piece = slots[slotIndex];
  if (!piece || dragState || isGameOver) return;
  e.preventDefault();
  playSound("pickup");
  haptic(8);

  const metrics = measureBoard();
  const wrapperEl = document.createElement("div");
  wrapperEl.className = "floating-piece";
  wrapperEl.appendChild(buildPieceEl(piece, metrics.cellSize, metrics.gap));
  document.body.appendChild(wrapperEl);

  const width = piece.cols * metrics.cellSize + (piece.cols - 1) * metrics.gap;
  const height = piece.rows * metrics.cellSize + (piece.rows - 1) * metrics.gap;
  const isTouch = e.pointerType === "touch";
  const touchOffset = isTouch ? height / 2 + metrics.cellSize * TOUCH_OFFSET_CELLS : 0;

  slotEl.classList.add("dragging-source");

  dragState = {
    slotIndex,
    slotEl,
    piece,
    floatingEl: wrapperEl,
    metrics,
    width,
    height,
    isTouch,
    startClientX: e.clientX,
    startClientY: e.clientY,
    startCenterX: e.clientX,
    startCenterY: e.clientY - touchOffset,
    anchor: null
  };

  moveDrag(e);
}

function moveDrag(e) {
  if (!dragState) return;
  const {
    floatingEl,
    width,
    height,
    isTouch,
    startClientX,
    startClientY,
    startCenterX,
    startCenterY,
    metrics,
    piece
  } = dragState;

  const dx = e.clientX - startClientX;
  const dy = e.clientY - startClientY;
  const multX = isTouch ? TOUCH_DRAG_MULTIPLIER_X : 1;
  const multY = isTouch ? TOUCH_DRAG_MULTIPLIER_Y : 1;
  const left = startCenterX + dx * multX - width / 2;
  const top = startCenterY + dy * multY - height / 2;

  floatingEl.style.transform = `translate3d(${left}px, ${top}px, 0)`;

  renderBoard();

  const anchor = findNearestValidAnchor(piece, left, top, width, height, metrics);
  if (anchor) {
    dragState.anchor = anchor;
    highlightPreview(piece, anchor.row, anchor.col);
  } else {
    dragState.anchor = null;
  }
}

function endDrag() {
  if (!dragState) return;
  const { slotIndex, slotEl, piece, floatingEl, anchor } = dragState;
  floatingEl.remove();
  slotEl.classList.remove("dragging-source");
  dragState = null;

  if (anchor && canPlace(piece, anchor.row, anchor.col)) {
    placePiece(piece, anchor.row, anchor.col, slotIndex);
  } else {
    playSound("invalid");
    renderBoard();
  }
}

function findPotentialClears(piece, startRow, startCol) {
  const placed = new Set(piece.coords.map(([dr, dc]) => `${startRow + dr},${startCol + dc}`));
  const rows = [];
  const cols = [];

  for (let r = 0; r < GRID_SIZE; r++) {
    let full = true;
    for (let c = 0; c < GRID_SIZE; c++) {
      if (grid[r][c] === null && !placed.has(`${r},${c}`)) {
        full = false;
        break;
      }
    }
    if (full) rows.push(r);
  }

  for (let c = 0; c < GRID_SIZE; c++) {
    let full = true;
    for (let r = 0; r < GRID_SIZE; r++) {
      if (grid[r][c] === null && !placed.has(`${r},${c}`)) {
        full = false;
        break;
      }
    }
    if (full) cols.push(c);
  }

  return { rows, cols };
}

function highlightPreview(piece, startRow, startCol) {
  for (const [dr, dc] of piece.coords) {
    const el = getCellEl(startRow + dr, startCol + dc);
    el.classList.add("preview");
    el.style.background = piece.color;
  }

  const { rows, cols } = findPotentialClears(piece, startRow, startCol);
  for (const r of rows) {
    for (let c = 0; c < GRID_SIZE; c++) {
      getCellEl(r, c).classList.add("will-clear");
    }
  }
  for (const c of cols) {
    for (let r = 0; r < GRID_SIZE; r++) {
      getCellEl(r, c).classList.add("will-clear");
    }
  }
}

function calculateLineBonus(lineCount, currentCombo) {
  const baseClear = lineCount === 1 ? 10 : 10 * lineCount * (lineCount - 1);
  return baseClear * currentCombo;
}

function isBoardEmpty() {
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (grid[r][c] !== null) return false;
    }
  }
  return true;
}

function triggerPlacePop(piece, startRow, startCol, skipSet) {
  for (const [dr, dc] of piece.coords) {
    const idx = (startRow + dr) * GRID_SIZE + (startCol + dc);
    if (skipSet.has(idx)) continue;
    const el = cellEls[idx];
    el.classList.remove("just-placed");
    void el.offsetWidth;
    el.classList.add("just-placed");
    if (el.dataset.placeTimer) clearTimeout(Number(el.dataset.placeTimer));
    const timerId = setTimeout(() => {
      el.classList.remove("just-placed");
      delete el.dataset.placeTimer;
    }, 220);
    el.dataset.placeTimer = String(timerId);
  }
}

function placePiece(piece, startRow, startCol, slotIndex) {
  for (const [dr, dc] of piece.coords) {
    grid[startRow + dr][startCol + dc] = piece.color;
  }
  score += piece.coords.length;
  slots[slotIndex] = null;

  const fullRows = [];
  const fullCols = [];

  for (let r = 0; r < GRID_SIZE; r++) {
    if (grid[r].every((cell) => cell !== null)) fullRows.push(r);
  }
  for (let c = 0; c < GRID_SIZE; c++) {
    let full = true;
    for (let r = 0; r < GRID_SIZE; r++) {
      if (grid[r][c] === null) {
        full = false;
        break;
      }
    }
    if (full) fullCols.push(c);
  }

  const toClear = new Set();
  const lineCount = fullRows.length + fullCols.length;
  if (lineCount > 0) {
    combo += 1;
    comboGrace = getComboMaxGrace(combo);
    const bonus = calculateLineBonus(lineCount, combo);
    score += bonus;

    for (const r of fullRows) {
      for (let c = 0; c < GRID_SIZE; c++) toClear.add(r * GRID_SIZE + c);
    }
    for (const c of fullCols) {
      for (let r = 0; r < GRID_SIZE; r++) toClear.add(r * GRID_SIZE + c);
    }

    const wrapRect = boardWrapEl.getBoundingClientRect();
    const shardsPerCell = lineCount >= 2 ? 3 : 5;

    for (const r of fullRows) {
      spawnLineFlash(true, r, wrapRect);
    }
    for (const c of fullCols) {
      spawnLineFlash(false, c, wrapRect);
    }

    for (const idx of toClear) {
      const r = Math.floor(idx / GRID_SIZE);
      const c = idx % GRID_SIZE;
      const oldColor = grid[r][c];
      const el = cellEls[idx];
      const rect = el.getBoundingClientRect();
      const cx = rect.left - wrapRect.left + rect.width / 2;
      const cy = rect.top - wrapRect.top + rect.height / 2;
      spawnParticlesAt(cx, cy, oldColor, shardsPerCell, 22, 64, 5, 11);

      grid[r][c] = null;
      el.style.setProperty("--clear-color", oldColor);
      el.style.background = "";
      el.classList.remove("filled", "clearing", "just-placed");
      void el.offsetWidth;
      el.classList.add("clearing");
      if (el.dataset.clearTimer) clearTimeout(Number(el.dataset.clearTimer));
      const timerId = setTimeout(() => {
        el.classList.remove("clearing");
        el.style.removeProperty("--clear-color");
        delete el.dataset.clearTimer;
      }, 290);
      el.dataset.clearTimer = String(timerId);
    }

    if (isBoardEmpty()) {
      score += 300;
      playSound("allClear");
      haptic([24, 30, 32, 30, 48]);
      triggerBoardShake(true);
      triggerAllClearFlash();
      spawnAllClearConfetti(wrapRect);
      showToast(formatText(LANG.toastAllClear, { points: bonus + 300 }));
    } else if (combo > 1) {
      playSound("combo");
      haptic([20, 28, 30]);
      triggerBoardShake(combo >= 5 || lineCount >= 3);
      showToast(formatText(LANG.toastCombo, { combo, points: bonus }));
    } else if (lineCount > 1) {
      playSound("combo");
      haptic([20, 28, 30]);
      triggerBoardShake(lineCount >= 3);
      showToast(formatText(LANG.toastLines, { lines: lineCount, points: bonus }));
    } else {
      playSound("clear");
      haptic([16, 24, 20]);
      showToast(formatText(LANG.toastPoints, { points: bonus }));
    }
  } else {
    playSound("place");
    haptic(14);
    if (comboGrace > 0) {
      comboGrace -= 1;
      if (comboGrace === 0) combo = 0;
    }
  }

  let brokeScoreRecord = false;
  let brokeComboRecord = false;

  if (mode === "classic") {
    if (score > best) {
      if (best > 0 && !beatBestScoreThisRun) {
        brokeScoreRecord = true;
        beatBestScoreThisRun = true;
      }
      best = score;
      saveBest(best);
    }
    if (combo > bestCombo) {
      if (bestCombo > 0 && !beatBestComboThisRun) {
        brokeComboRecord = true;
        beatBestComboThisRun = true;
      }
      bestCombo = combo;
      saveBestCombo(bestCombo);
    }
  }

  let refilled = false;
  if (slots.every((s) => s === null)) {
    slots = generateSmartTray();
    playSound("refill");
    refilled = true;
  }

  let rescued = [];
  if (!hasAnyValidMove()) {
    if (mode === "zen") {
      rescued = rescueStuckTray();
      if (rescued.length > 0) {
        playSound("rescue");
        haptic([14, 24, 14]);
        showToast(LANG.toastRescued, true);
      }
    } else {
      isGameOver = true;
      playSound("gameOver");
      haptic([40, 40, 60]);
      setTimeout(showGameOver, lineCount > 0 ? 320 : 120);
    }
  }

  renderBoard();
  triggerPlacePop(piece, startRow, startCol, toClear);
  renderTray(rescued, refilled);
  updateScoreUI();

  if (brokeScoreRecord && brokeComboRecord) {
    showRecordToast(LANG.toastNewBestBoth);
    pulseElement(bestBoxEl);
    pulseElement(comboBadgeEl);
    haptic([18, 22, 24, 22, 34]);
  } else if (brokeScoreRecord) {
    showRecordToast(LANG.toastNewBestScore);
    pulseElement(bestBoxEl);
    haptic([18, 22, 30]);
  } else if (brokeComboRecord) {
    showRecordToast(formatText(LANG.toastNewBestCombo, { combo }));
    pulseElement(bestBoxEl);
    pulseElement(comboBadgeEl);
    haptic([18, 22, 30]);
  }

  saveGameState();
}

function canFitAnywhere(targetGrid, piece) {
  if (!piece) return false;
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (canPlaceOnGrid(targetGrid, piece.coords, r, c)) return true;
    }
  }
  return false;
}

function hasAnyValidMove() {
  for (const piece of slots) {
    if (canFitAnywhere(grid, piece)) return true;
  }
  return false;
}

function showGameOver() {
  finalScoreEl.textContent = score;
  finalBestEl.textContent = best;
  finalBestComboEl.textContent = `x${bestCombo}`;
  finalBestBoxEl.classList.toggle("new-record", beatBestScoreThisRun);
  finalBestComboBoxEl.classList.toggle("new-record", beatBestComboThisRun);
  gameOverEl.classList.remove("hidden");
}

function startGame() {
  grid = Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(null));
  score = 0;
  combo = 0;
  comboGrace = 0;
  beatBestScoreThisRun = false;
  beatBestComboThisRun = false;
  isGameOver = false;
  dragState = null;
  gameOverEl.classList.add("hidden");
  initBoardDOM();
  slots = generateSmartTray();
  renderBoard();
  renderTray([], true);
  updateModeUI();
  updateSoundUI();
  updateScoreUI();
  saveGameState();
}

function loadOrStartMode() {
  const saved = loadGameState(mode);
  if (!saved) {
    startGame();
    return;
  }
  grid = saved.grid;
  slots = saved.slots;
  score = saved.score;
  combo = saved.combo;
  comboGrace = saved.comboGrace;
  beatBestScoreThisRun = Boolean(saved.beatBestScoreThisRun);
  beatBestComboThisRun = Boolean(saved.beatBestComboThisRun);
  isGameOver = false;
  dragState = null;
  gameOverEl.classList.add("hidden");
  initBoardDOM();

  if (slots.every((s) => s === null)) {
    slots = generateSmartTray();
  }

  let rescued = [];
  if (!hasAnyValidMove()) {
    if (mode === "zen") {
      rescued = rescueStuckTray();
    } else {
      isGameOver = true;
      showGameOver();
    }
  }

  renderBoard();
  renderTray(rescued, true);
  updateModeUI();
  updateSoundUI();
  updateScoreUI();
  saveGameState();
}

function toggleMode() {
  if (dragState) endDrag();
  mode = mode === "classic" ? "zen" : "classic";
  saveMode(mode);
  loadOrStartMode();
  if (mode === "zen" && !loadZenSeen()) {
    saveZenSeen();
    openZenModal();
  }
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  saveSoundEnabled(soundEnabled);
  updateSoundUI();
}

applyTheme(activeTheme);
applyLanguage();
updateHapticsUI();
window.addEventListener("pointermove", moveDrag);
window.addEventListener("pointerup", endDrag);
window.addEventListener("pointercancel", endDrag);
window.addEventListener("resize", () => {
  if (!dragState) renderTray();
});
modeBtn.addEventListener("click", toggleMode);
zenInfoBtn.addEventListener("click", openZenModal);
zenOkBtn.addEventListener("click", closeZenModal);
zenModalEl.addEventListener("click", (e) => {
  if (e.target === zenModalEl) closeZenModal();
});
settingsBtn.addEventListener("click", openSettingsModal);
settingsOkBtn.addEventListener("click", closeSettingsModal);
settingsModalEl.addEventListener("click", (e) => {
  if (e.target === settingsModalEl) closeSettingsModal();
});
resetProgressBtn.addEventListener("click", openResetModal);
resetCancelBtn.addEventListener("click", closeResetModal);
resetConfirmBtn.addEventListener("click", confirmResetProgress);
resetModalEl.addEventListener("click", (e) => {
  if (e.target === resetModalEl) closeResetModal();
});
hapticsSliderEl.addEventListener("input", handleHapticsInput);
soundBtn.addEventListener("click", toggleSound);
restartBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);

loadOrStartMode();
