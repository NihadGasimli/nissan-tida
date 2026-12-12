(() => {
"use strict";

const tabButtons = document.querySelectorAll(".segmented-tabs__btn");
const personalPanel = document.getElementById("panel-personal");
const contactPanel = document.getElementById("panel-contact");
const refreshBtn = document.getElementById("refreshBtn");

const previewModal = document.getElementById("previewModal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalOkBtn = document.getElementById("modalOkBtn");

function openModal(title, message) {
  modalTitle.textContent = title;
  modalBody.textContent = message;
  previewModal.classList.remove("is-hidden");
}

function closeModal() {
  previewModal.classList.add("is-hidden");
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.tab;
    tabButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });

    if (target === "personal") {
      personalPanel.classList.remove("is-hidden");
      contactPanel.classList.add("is-hidden");
    } else {
      contactPanel.classList.remove("is-hidden");
      personalPanel.classList.add("is-hidden");
    }
  });
});

const dashboardView = document.getElementById("dashboardView");
const demoView = document.getElementById("demoView");
const projectSelect = document.getElementById("projectSelect");
const demoPrevBtn = document.getElementById("demoPrevBtn");
const demoNextBtn = document.getElementById("demoNextBtn");
const detailProjectTitle = document.getElementById("detailProjectTitle");
const detailBuildingVal = document.getElementById("detailBuildingVal");
const detailEntranceVal = document.getElementById("detailEntranceVal");
const detailFloorVal = document.getElementById("detailFloorVal");
const detailApartmentVal = document.getElementById("detailApartmentVal");
const detailRoomsVal = document.getElementById("detailRoomsVal");
const detailOuterAreaVal = document.getElementById("detailOuterAreaVal");
const detailInnerAreaVal = document.getElementById("detailInnerAreaVal");
const detailPriceVal = document.getElementById("detailPriceVal");
const detailRoomsList = document.getElementById("detailRoomsList");
const detailBackBtn = document.getElementById("detailBackBtn");
const detailHomeBtn = document.getElementById("detailHomeBtn");
const detailPlanBtn = document.getElementById("detailPlanBtn");
const demoActionsEl = document.querySelector(".demo-actions");
const demoTimerFooter = document.getElementById("demoTimerFooter");
const demoTimerLabel = document.getElementById("demoTimerLabel");
const demoTimerValue = document.getElementById("demoTimerValue");

let demoStopwatchInterval = null;
let demoStopwatchStartMs = 0;
let isDemoMode = true;

const startBtn = document.getElementById("startBtn");
const saleOverlay = document.getElementById("saleOverlay");
const saleOverlayPre = document.getElementById("saleOverlayPre");
const saleOverlayCountdown = document.getElementById("saleOverlayCountdown");
const saleOverlayTimer = document.getElementById("saleOverlayTimer");
const saleOverlayClock = document.getElementById("saleOverlayClock");
const countdownRing = document.getElementById("countdownRing");
const countdownNum = document.getElementById("countdownNum");
const saleCard = document.getElementById("saleCard");
const demoCard = document.getElementById("demoCard");
const RING_CIRCUMFERENCE = 326.73;
let saleTimerInterval = null;

function formatStopwatch(ms) {
  const totalTenths = Math.floor(ms / 100);
  const tenths = totalTenths % 10;
  const totalSeconds = Math.floor(totalTenths / 10);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${tenths} san`;
}

function startDemoStopwatch() {
  if (demoStopwatchInterval) {
    clearInterval(demoStopwatchInterval);
  }
  demoStopwatchStartMs = performance.now();

  if (isDemoMode) {
    if (demoTimerFooter) demoTimerFooter.classList.add("is-hidden");
  } else {
    if (demoTimerFooter) demoTimerFooter.classList.remove("is-hidden", "is-finished");
    if (demoTimerLabel) demoTimerLabel.textContent = "Keçən vaxt:";
    if (demoTimerValue) demoTimerValue.textContent = "00:00.0 san";
  }

  demoStopwatchInterval = setInterval(() => {
    const elapsed = performance.now() - demoStopwatchStartMs;
    if (!isDemoMode && demoTimerValue) {
      demoTimerValue.textContent = formatStopwatch(elapsed);
    }
  }, 100);
}

function stopDemoStopwatch() {
  if (!demoStopwatchInterval) return 0;
  clearInterval(demoStopwatchInterval);
  demoStopwatchInterval = null;
  const elapsed = performance.now() - demoStopwatchStartMs;
  if (!isDemoMode) {
    if (demoTimerValue) demoTimerValue.textContent = formatStopwatch(elapsed);
    if (demoTimerLabel) demoTimerLabel.textContent = "Nəticə (tamamlanma vaxtı):";
    if (demoTimerFooter) demoTimerFooter.classList.add("is-finished");
  }
  return elapsed;
}

function hideDemoStopwatch() {
  if (demoStopwatchInterval) {
    clearInterval(demoStopwatchInterval);
    demoStopwatchInterval = null;
  }
  if (demoTimerFooter) {
    demoTimerFooter.classList.add("is-hidden");
    demoTimerFooter.classList.remove("is-finished");
  }
}

function enableSaleCard() {
  if (!saleCard) return;
  saleCard.classList.remove("dash-card--disabled");
  saleCard.removeAttribute("aria-disabled");
  saleCard.setAttribute("tabindex", "0");
  saleCard.setAttribute("role", "button");
}

function formatOverlayClock(ms) {
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function showSaleTimer() {
  if (saleOverlayCountdown) saleOverlayCountdown.classList.add("is-hidden");
  if (saleOverlayPre) saleOverlayPre.classList.add("is-hidden");
  if (saleOverlayTimer) saleOverlayTimer.classList.remove("is-hidden");
  if (saleOverlay) saleOverlay.classList.add("sale-overlay--started");
}

function startCountdown() {
  if (!saleOverlayPre || !saleOverlayCountdown || !countdownRing || !countdownNum) return;
  saleOverlayPre.classList.add("is-hidden");
  saleOverlayCountdown.classList.remove("is-hidden");

  let remaining = 5;
  countdownNum.textContent = remaining;
  countdownRing.style.transition = "none";
  countdownRing.style.strokeDashoffset = "0";
  void countdownRing.offsetWidth;
  countdownRing.style.transition = "stroke-dashoffset 1s linear";

  const tick = () => {
    remaining -= 1;
    countdownRing.style.strokeDashoffset = String(RING_CIRCUMFERENCE * ((5 - remaining) / 5));
    if (remaining > 0) {
      countdownNum.textContent = remaining;
    } else {
      clearInterval(cdInterval);
      enableSaleCard();
      showSaleTimer();
    }
  };

  const cdInterval = setInterval(tick, 1000);
}

if (startBtn) {
  startBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    startCountdown();
  });
}

const addressProjectTitle = document.getElementById("addressProjectTitle");
const buildingError = document.getElementById("buildingError");
const buildingSelect = document.getElementById("buildingSelect");
const entranceSelect = document.getElementById("entranceSelect");
const floorSelect = document.getElementById("floorSelect");
const apartmentSelect = document.getElementById("apartmentSelect");
const addressResetBtn = document.getElementById("addressResetBtn");
const addressSearchBtn = document.getElementById("addressSearchBtn");
const addressEmptyState = document.getElementById("addressEmptyState");
const addressTableWrap = document.getElementById("addressTableWrap");
const addressTableBody = document.getElementById("addressTableBody");
const paymentBreadcrumbProject = document.getElementById("paymentBreadcrumbProject");
const methodBreadcrumbProject = document.getElementById("methodBreadcrumbProject");
const methodBreadcrumbPayment = document.getElementById("methodBreadcrumbPayment");
const methodError = document.getElementById("methodError");
const paymentRadios = document.querySelectorAll('input[name="paymentMethod"]');
const methodRadios = document.querySelectorAll('input[name="selectionMethod"]');
const methodActiveCard = document.querySelector(".method-card--active");
const lockTimerEls = document.querySelectorAll("[data-lock-timer]");
const demoScreens = {
  project: document.getElementById("demoStep1"),
  payment: document.getElementById("demoStep1Payment"),
  method: document.getElementById("demoStep1Method"),
  building: document.getElementById("demoStep2"),
  result: document.getElementById("demoStep3"),
};
const stepItems = document.querySelectorAll(".stepbar__item");
const stepLines = document.querySelectorAll(".stepbar__line");

const step1Error = document.getElementById("step1Error");
const paymentError = document.getElementById("paymentError");
const keypadModal = document.getElementById("keypadModal");
const keypadModalTitle = document.getElementById("keypadModalTitle");
const keypadCloseBtn = document.getElementById("keypadCloseBtn");
const keypadFieldsEl = document.getElementById("keypadFields");
const keypadDigitsEl = document.getElementById("keypadDigits");
const keypadLettersEl = document.getElementById("keypadLetters");
const keypadLettersLabel = document.getElementById("keypadLettersLabel");
const keypadBackspaceBtn = document.getElementById("keypadBackspaceBtn");
const keypadClearBtn = document.getElementById("keypadClearBtn");
const keypadSubmitBtn = document.getElementById("keypadSubmitBtn");

const numpadCapModal = document.getElementById("numpadCaptchaModal");
const numpadCapSubtitle = document.getElementById("numpadCapSubtitle");
const numpadCapGrid = document.getElementById("numpadCapGrid");
const numpadCapError = document.getElementById("numpadCapError");
const numpadCapSubmitBtn = document.getElementById("numpadCapSubmitBtn");
const numpadCapCloseBtn = document.getElementById("numpadCapCloseBtn");
const numpadCapSlots = [0,1,2,3,4,5,6,7].map((i) => document.getElementById(`ncs${i}`));
let activeNumpadCap = null;

const birthCaptchaModal = document.getElementById("birthCaptchaModal");
const birthCaptchaTitle = document.getElementById("birthCaptchaTitle");
const birthCaptchaCloseBtn = document.getElementById("birthCaptchaCloseBtn");
const birthCaptchaError = document.getElementById("birthCaptchaError");
const birthCaptchaSubmitBtn = document.getElementById("birthCaptchaSubmitBtn");
const bcDayEl = document.getElementById("bcDay");
const bcMonthEl = document.getElementById("bcMonth");
const bcYearEl = document.getElementById("bcYear");
let activeBirthCaptcha = null;

const AZ_MONTHS = [
  "yanvar",
  "fevral",
  "mart",
  "aprel",
  "may",
  "iyun",
  "iyul",
  "avqust",
  "sentyabr",
  "oktyabr",
  "noyabr",
  "dekabr",
];

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

let activeKeypadSession = null;

function closeKeypadCaptcha() {
  keypadModal.classList.add("is-hidden");
  activeKeypadSession = null;
}

function renderKeypadState() {
  if (!activeKeypadSession) return;
  const { fields, values, activeIndex, fieldEls, inputEls } = activeKeypadSession;
  const activeField = fields[activeIndex];

  fieldEls.forEach((el, idx) => {
    el.classList.toggle("is-active", idx === activeIndex);
    inputEls[idx].value = values[fields[idx].id];
  });

  const allowDigits = activeField && activeField.type === "digits";
  const allowLetters = activeField && activeField.type === "letters";
  const allowMonths = activeField && activeField.type === "month-buttons";

  keypadDigitsEl.querySelectorAll(".keypad-key").forEach((btn) => {
    btn.disabled = !allowDigits;
  });

  keypadLettersEl.querySelectorAll(".keypad-key").forEach((btn) => {
    btn.disabled = !allowLetters && !allowMonths;
  });
}

function findNextEditableIndex(fields, fromIndex, direction) {
  let idx = fromIndex + direction;
  while (idx >= 0 && idx < fields.length) {
    if (!fields[idx].locked) return idx;
    idx += direction;
  }
  return -1;
}

function handleKeypadChar(char, charType) {
  if (!activeKeypadSession) return;
  const { fields, values, activeIndex } = activeKeypadSession;
  const currentField = fields[activeIndex];
  if (!currentField || currentField.locked || currentField.type !== charType) return;

  const currentVal = values[currentField.id];
  if (currentVal.length < currentField.maxLength) {
    values[currentField.id] = currentVal + char;
  }

  if (values[currentField.id].length >= currentField.maxLength) {
    const nextIdx = findNextEditableIndex(fields, activeIndex, 1);
    if (nextIdx !== -1) {
      activeKeypadSession.activeIndex = nextIdx;
    }
  }

  renderKeypadState();
}

/**
 * Reusable keypad captcha modal for multi-step verification flows.
 */
function openKeypadCaptcha(config) {
  const values = {};
  const fieldEls = [];
  const inputEls = [];

  keypadModalTitle.textContent = config.title;
  keypadFieldsEl.innerHTML = "";
  keypadDigitsEl.innerHTML = "";
  keypadLettersEl.innerHTML = "";

  config.fields.forEach((field) => {
    values[field.id] = field.initialValue || "";

    const wrapper = document.createElement("div");
    wrapper.className = "keypad-field";

    const label = document.createElement("label");
    label.className = "keypad-field__label";
    label.textContent = field.label;

    const input = document.createElement("input");
    input.type = "text";
    input.className = "keypad-field__input";
    input.readOnly = true;
    input.tabIndex = -1;
    input.setAttribute("aria-label", field.label);

    wrapper.appendChild(label);
    wrapper.appendChild(input);
    keypadFieldsEl.appendChild(wrapper);

    fieldEls.push(wrapper);
    inputEls.push(input);
  });

  const firstEditableIndex = Math.max(
    0,
    config.fields.findIndex((field) => !field.locked)
  );

  shuffleArray(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]).forEach((digit) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "keypad-key";
    btn.textContent = digit;
    btn.addEventListener("click", () => handleKeypadChar(digit, "digits"));
    keypadDigitsEl.appendChild(btn);
  });

  const hasMonthButtons = config.fields.some((f) => f.type === "month-buttons");

  if (hasMonthButtons) {
    if (keypadLettersLabel) keypadLettersLabel.textContent = "Aylar";
    keypadLettersEl.classList.add("keypad-grid--months");
    shuffleArray(AZ_MONTHS).forEach((month) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "keypad-key keypad-key--month";
      btn.textContent = month;
      btn.addEventListener("click", () => {
        if (!activeKeypadSession) return;
        const { fields, values, activeIndex } = activeKeypadSession;
        const cur = fields[activeIndex];
        if (!cur || cur.type !== "month-buttons") return;
        values[cur.id] = month;
        const nextIdx = findNextEditableIndex(fields, activeIndex, 1);
        if (nextIdx !== -1) activeKeypadSession.activeIndex = nextIdx;
        renderKeypadState();
      });
      keypadLettersEl.appendChild(btn);
    });
  } else {
    if (keypadLettersLabel) keypadLettersLabel.textContent = "Hərflər";
    keypadLettersEl.classList.remove("keypad-grid--months");
    shuffleArray(config.lettersPool).forEach((letter) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "keypad-key";
      btn.textContent = letter;
      btn.addEventListener("click", () => handleKeypadChar(letter, "letters"));
      keypadLettersEl.appendChild(btn);
    });
  }

  activeKeypadSession = {
    fields: config.fields,
    values,
    activeIndex: firstEditableIndex,
    firstEditableIndex,
    fieldEls,
    inputEls,
    validate: config.validate,
    onSuccess: config.onSuccess,
    onError: config.onError,
  };

  renderKeypadState();
  keypadModal.classList.remove("is-hidden");
}

keypadBackspaceBtn.addEventListener("click", () => {
  if (!activeKeypadSession) return;
  const { fields, values, activeIndex } = activeKeypadSession;
  const currentField = fields[activeIndex];

  if (!currentField.locked && values[currentField.id].length > 0) {
    values[currentField.id] = currentField.type === "month-buttons" ? "" : values[currentField.id].slice(0, -1);
  } else {
    const prevIdx = findNextEditableIndex(fields, activeIndex, -1);
    if (prevIdx !== -1) {
      activeKeypadSession.activeIndex = prevIdx;
      const prevField = fields[prevIdx];
      values[prevField.id] = values[prevField.id].slice(0, -1);
    }
  }

  renderKeypadState();
});

keypadClearBtn.addEventListener("click", () => {
  if (!activeKeypadSession) return;
  activeKeypadSession.fields.forEach((field) => {
    if (!field.locked) {
      activeKeypadSession.values[field.id] = "";
    }
  });
  activeKeypadSession.activeIndex = activeKeypadSession.firstEditableIndex;
  renderKeypadState();
});

keypadSubmitBtn.addEventListener("click", () => {
  if (!activeKeypadSession) return;
  const { values, validate, onSuccess, onError } = activeKeypadSession;
  const isValid = validate(values);
  closeKeypadCaptcha();

  if (isValid) {
    onSuccess();
  } else {
    onError();
  }
});

keypadCloseBtn.addEventListener("click", closeKeypadCaptcha);

function buildMonthLettersPool(monthStr) {
  return [...new Set(monthStr.split(""))];
}

const CAPTCHA_STORAGE_KEY = "demoCaptchaEnabled";
const CAPTCHA_MODE_KEY = "demoCaptchaMode";
const BIRTH_DATE_KEY = "demoBirthDate";
const captchaToggle = document.getElementById("captchaToggle");
const captchaModeRow = document.getElementById("captchaModeRow");
const captchaModeRadios = document.querySelectorAll('input[name="captchaMode"]');
const birthDateWrap = document.getElementById("birthDateWrap");
const birthDateSelects = document.getElementById("birthDateSelects");
const birthDaySelect = document.getElementById("birthDaySelect");
const birthMonthSelect = document.getElementById("birthMonthSelect");
const birthYearSelect = document.getElementById("birthYearSelect");
const captchaSettingsError = document.getElementById("captchaSettingsError");

function isCaptchaEnabled() {
  return captchaToggle ? captchaToggle.checked : true;
}

function getCaptchaMode() {
  const checked = document.querySelector('input[name="captchaMode"]:checked');
  return checked ? checked.value : "game";
}

function getSelectedBirthDate() {
  if (!birthDaySelect || !birthMonthSelect || !birthYearSelect) return "";
  const d = birthDaySelect.value;
  const m = birthMonthSelect.value;
  const y = birthYearSelect.value;
  if (!d || !m || !y) return "";
  return `${y}-${m}-${d}`;
}

function populateBirthDayOptions(maxDays = 31) {
  if (!birthDaySelect) return;
  const prev = birthDaySelect.value;
  birthDaySelect.innerHTML = '<option value="" selected disabled hidden>Gün</option>';
  for (let d = 1; d <= maxDays; d += 1) {
    const val = String(d).padStart(2, "0");
    const opt = document.createElement("option");
    opt.value = val;
    opt.textContent = val;
    birthDaySelect.appendChild(opt);
  }
  if (prev && Number(prev) <= maxDays) {
    birthDaySelect.value = prev;
  }
}

function populateBirthDateSelects() {
  if (!birthDaySelect || !birthMonthSelect || !birthYearSelect) return;
  populateBirthDayOptions(31);

  AZ_MONTHS.forEach((monthName, idx) => {
    const val = String(idx + 1).padStart(2, "0");
    const label = monthName.charAt(0).toUpperCase() + monthName.slice(1);
    const opt = document.createElement("option");
    opt.value = val;
    opt.textContent = `${val} - ${label}`;
    birthMonthSelect.appendChild(opt);
  });

  const currentYear = new Date().getFullYear();
  for (let y = currentYear; y >= 1940; y -= 1) {
    const opt = document.createElement("option");
    opt.value = String(y);
    opt.textContent = String(y);
    birthYearSelect.appendChild(opt);
  }
}

populateBirthDateSelects();

function syncBirthDaysForMonth() {
  if (!birthMonthSelect || !birthYearSelect) return;
  const m = Number(birthMonthSelect.value);
  const y = Number(birthYearSelect.value) || 2024;
  if (!m) {
    populateBirthDayOptions(31);
    return;
  }
  const daysInMonth = new Date(y, m, 0).getDate();
  populateBirthDayOptions(daysInMonth);
}

function clearCaptchaSettingsError() {
  if (captchaSettingsError) {
    captchaSettingsError.classList.add("is-hidden");
    captchaSettingsError.textContent = "";
  }
  if (birthDateSelects) {
    birthDateSelects.classList.remove("is-invalid");
  }
}

function syncCaptchaSettingsUI() {
  const enabled = isCaptchaEnabled();
  const mode = getCaptchaMode();
  const needsBirthDate = mode === "birth" || mode === "random" || mode === "numpad";

  if (captchaModeRow) {
    captchaModeRow.classList.toggle("is-disabled", !enabled);
  }
  if (birthDateWrap) {
    birthDateWrap.classList.toggle("is-hidden", !needsBirthDate);
  }
  if (!needsBirthDate || !enabled) {
    clearCaptchaSettingsError();
  }
}

if (captchaToggle) {
  const saved = localStorage.getItem(CAPTCHA_STORAGE_KEY);
  captchaToggle.checked = saved === null ? true : saved === "true";

  const savedMode = localStorage.getItem(CAPTCHA_MODE_KEY) || "game";
  captchaModeRadios.forEach((radio) => {
    radio.checked = radio.value === savedMode;
  });

  const savedBirthDate = localStorage.getItem(BIRTH_DATE_KEY);
  if (savedBirthDate && /^\d{4}-\d{2}-\d{2}$/.test(savedBirthDate)) {
    const [sy, sm, sd] = savedBirthDate.split("-");
    if (birthYearSelect) birthYearSelect.value = sy;
    if (birthMonthSelect) birthMonthSelect.value = sm;
    syncBirthDaysForMonth();
    if (birthDaySelect) birthDaySelect.value = sd;
  }

  const handleBirthSelectChange = () => {
    syncBirthDaysForMonth();
    const fullDate = getSelectedBirthDate();
    if (fullDate) {
      localStorage.setItem(BIRTH_DATE_KEY, fullDate);
    } else {
      localStorage.removeItem(BIRTH_DATE_KEY);
    }
    clearCaptchaSettingsError();
  };

  [birthDaySelect, birthMonthSelect, birthYearSelect].forEach((sel) => {
    if (sel) sel.addEventListener("change", handleBirthSelectChange);
  });

  captchaToggle.addEventListener("change", () => {
    localStorage.setItem(CAPTCHA_STORAGE_KEY, String(captchaToggle.checked));
    syncCaptchaSettingsUI();
  });

  captchaModeRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      localStorage.setItem(CAPTCHA_MODE_KEY, getCaptchaMode());
      clearCaptchaSettingsError();
      syncCaptchaSettingsUI();
    });
  });

  syncCaptchaSettingsUI();
}

function getExpectedCaptchaDate() {
  let mode = getCaptchaMode();
  if (mode === "random") {
    mode = Math.random() < 0.5 ? "birth" : "game";
  }

  if (mode === "game") {
    return {
      title: "Oyun tarixini aşağıdakı düymələr vasitəsilə daxil edin",
      expectedDay: "16",
      expectedMonth: AZ_MONTHS[11],
      expectedYear: "2026",
      isBirthMode: false,
    };
  }

  const birthDate = getSelectedBirthDate();
  if (mode === "birth" && birthDate) {
    const [year, month, day] = birthDate.split("-");
    return {
      title: "Doğum tarixinizi seçin",
      expectedDay: day,
      expectedMonth: AZ_MONTHS[Number(month) - 1],
      expectedYear: year,
      isBirthMode: true,
    };
  }

  return {
    title: "Oyun tarixini aşağıdakı düymələr vasitəsilə daxil edin",
    expectedDay: "16",
    expectedMonth: AZ_MONTHS[11],
    expectedYear: "2026",
    isBirthMode: false,
  };
}

function numpadCapBuildGrid(pressHandler) {
  const digits = shuffleArray([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  numpadCapGrid.innerHTML = "";
  digits.forEach((d) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "numpad-cap__key";
    btn.textContent = d;
    btn.addEventListener("click", () => pressHandler(String(d)));
    numpadCapGrid.appendChild(btn);
  });
  const delBtn = document.createElement("button");
  delBtn.type = "button";
  delBtn.className = "numpad-cap__key numpad-cap__key--del";
  delBtn.innerHTML = "&#8592;";
  delBtn.addEventListener("click", numpadCapDelete);
  numpadCapGrid.appendChild(delBtn);

  const clrBtn = document.createElement("button");
  clrBtn.type = "button";
  clrBtn.className = "numpad-cap__key numpad-cap__key--clr";
  clrBtn.innerHTML = "&#10005;";
  clrBtn.addEventListener("click", numpadCapClear);
  numpadCapGrid.appendChild(clrBtn);
}

function numpadCapResetSlots() {
  numpadCapSlots.forEach((s, i) => {
    s.textContent = "_";
    s.classList.remove("is-filled", "is-active");
  });
  numpadCapSlots[0].classList.add("is-active");
}

function numpadCapPress(digit) {
  if (!activeNumpadCap) return;
  const { filled } = activeNumpadCap;
  if (filled.length >= 8) return;
  filled.push(digit);
  const idx = filled.length - 1;
  numpadCapSlots[idx].textContent = digit;
  numpadCapSlots[idx].classList.remove("is-active");
  numpadCapSlots[idx].classList.add("is-filled");
  if (idx + 1 < numpadCapSlots.length) numpadCapSlots[idx + 1].classList.add("is-active");
}

function numpadCapDelete() {
  if (!activeNumpadCap || activeNumpadCap.filled.length === 0) return;
  const { filled } = activeNumpadCap;
  const idx = filled.length - 1;
  if (idx + 1 < numpadCapSlots.length) numpadCapSlots[idx + 1].classList.remove("is-active");
  numpadCapSlots[idx].textContent = "_";
  numpadCapSlots[idx].classList.remove("is-filled");
  numpadCapSlots[idx].classList.add("is-active");
  filled.pop();
}

function numpadCapClear() {
  if (!activeNumpadCap) return;
  activeNumpadCap.filled.length = 0;
  numpadCapResetSlots();
}

function closeNumpadCaptcha() {
  if (numpadCapModal) numpadCapModal.classList.add("is-hidden");
  activeNumpadCap = null;
}

function openNumpadCaptcha({ errorEl, onSuccess }) {
  const bd = getSelectedBirthDate();
  const askBirth = bd && Math.random() < 0.5;

  let expectedStr, subtitle;
  if (askBirth) {
    const [y, m, d] = bd.split("-");
    expectedStr = d + m + y;
    subtitle = "Zəhmət olmasa, doğum tarixinizi daxil edin (GG.AA.İİİİ)";
  } else {
    expectedStr = "16122026";
    subtitle = "Zəhmət olmasa, oyun tarixini daxil edin (16.12.2026)";
  }

  if (numpadCapSubtitle) numpadCapSubtitle.textContent = subtitle;
  if (numpadCapError) {
    numpadCapError.textContent = "";
    numpadCapError.classList.add("is-hidden");
  }

  numpadCapResetSlots();
  numpadCapBuildGrid(numpadCapPress);

  activeNumpadCap = { expected: expectedStr, filled: [], errorEl, onSuccess };
  if (numpadCapModal) numpadCapModal.classList.remove("is-hidden");
}

if (numpadCapCloseBtn) numpadCapCloseBtn.addEventListener("click", closeNumpadCaptcha);

if (numpadCapSubmitBtn) {
  numpadCapSubmitBtn.addEventListener("click", () => {
    if (!activeNumpadCap) return;
    const { filled, expected, errorEl, onSuccess } = activeNumpadCap;
    if (filled.length < 8) {
      numpadCapError.textContent = "Tarixi tam daxil edin (8 rəqəm).";
      numpadCapError.classList.remove("is-hidden");
      return;
    }
    if (filled.join("") === expected) {
      numpadCapError.textContent = "";
      numpadCapError.classList.add("is-hidden");
      errorEl.classList.add("is-hidden");
      errorEl.textContent = "";
      closeNumpadCaptcha();
      onSuccess();
    } else {
      numpadCapError.textContent = "Daxil edilən tarix yanlışdır. Yenidən cəhd edin.";
      numpadCapError.classList.remove("is-hidden");
      activeNumpadCap.filled.length = 0;
      numpadCapResetSlots();
      numpadCapBuildGrid(numpadCapPress);
    }
  });
}

document.addEventListener("keydown", (e) => {
  if (numpadCapModal && !numpadCapModal.classList.contains("is-hidden")) {
    e.preventDefault();
  }
}, true);

function closeBirthCaptchaModal() {
  if (birthCaptchaModal) birthCaptchaModal.classList.add("is-hidden");
  activeBirthCaptcha = null;
}

function openBirthSelectCaptcha({ title, expectedDay, expectedMonth, expectedYear, errorEl, onSuccess }) {
  if (birthCaptchaTitle) birthCaptchaTitle.textContent = title;
  if (birthCaptchaError) {
    birthCaptchaError.textContent = "";
    birthCaptchaError.classList.add("is-hidden");
  }

  if (bcDayEl) {
    bcDayEl.innerHTML = '<option value="" selected disabled hidden>Gün</option>';
    for (let d = 1; d <= 31; d += 1) {
      const val = String(d).padStart(2, "0");
      const opt = document.createElement("option");
      opt.value = val;
      opt.textContent = val;
      bcDayEl.appendChild(opt);
    }
  }

  if (bcMonthEl) {
    bcMonthEl.innerHTML = '<option value="" selected disabled hidden>Ay</option>';
    AZ_MONTHS.forEach((m) => {
      const opt = document.createElement("option");
      opt.value = m;
      opt.textContent = m.charAt(0).toUpperCase() + m.slice(1);
      bcMonthEl.appendChild(opt);
    });
  }

  if (bcYearEl) {
    bcYearEl.innerHTML = '<option value="" selected disabled hidden>İl</option>';
    const curYear = new Date().getFullYear();
    for (let y = curYear; y >= 1940; y -= 1) {
      const opt = document.createElement("option");
      opt.value = String(y);
      opt.textContent = String(y);
      bcYearEl.appendChild(opt);
    }
  }

  activeBirthCaptcha = { expectedDay, expectedMonth, expectedYear, errorEl, onSuccess };
  if (birthCaptchaModal) birthCaptchaModal.classList.remove("is-hidden");
}

if (birthCaptchaCloseBtn) {
  birthCaptchaCloseBtn.addEventListener("click", closeBirthCaptchaModal);
}

if (birthCaptchaSubmitBtn) {
  birthCaptchaSubmitBtn.addEventListener("click", () => {
    if (!activeBirthCaptcha) return;
    const { expectedDay, expectedMonth, expectedYear, errorEl, onSuccess } = activeBirthCaptcha;
    const selDay = bcDayEl ? bcDayEl.value : "";
    const selMonth = bcMonthEl ? bcMonthEl.value : "";
    const selYear = bcYearEl ? bcYearEl.value : "";
    if (selDay === expectedDay && selMonth === expectedMonth && selYear === expectedYear) {
      if (birthCaptchaError) {
        birthCaptchaError.textContent = "";
        birthCaptchaError.classList.add("is-hidden");
      }
      errorEl.classList.add("is-hidden");
      errorEl.textContent = "";
      closeBirthCaptchaModal();
      onSuccess();
    } else {
      if (birthCaptchaError) {
        birthCaptchaError.textContent = "Daxil edilən tarix yanlışdır. Zəhmət olmasa yenidən cəhd edin.";
        birthCaptchaError.classList.remove("is-hidden");
      }
    }
  });
}

function openDateCaptcha({ lockDay = false, lockMonth = false, errorEl, onSuccess }) {
  if (!isCaptchaEnabled()) {
    errorEl.classList.add("is-hidden");
    errorEl.textContent = "";
    onSuccess();
    return;
  }

  const mode = getCaptchaMode();

  if (mode === "numpad") {
    openNumpadCaptcha({ errorEl, onSuccess });
    return;
  }

  const { title, expectedDay, expectedMonth, expectedYear, isBirthMode } = getExpectedCaptchaDate();

  if (isBirthMode) {
    openKeypadCaptcha({
      title,
      fields: [
        { id: "day", label: "Gün", type: "digits", maxLength: 2 },
        { id: "month", label: "Ay", type: "month-buttons", maxLength: expectedMonth.length },
        { id: "year", label: "İl", type: "digits", maxLength: 4 },
      ],
      lettersPool: [],
      validate: (values) =>
        values.day === expectedDay &&
        values.month === expectedMonth &&
        values.year === expectedYear,
      onSuccess: () => {
        errorEl.classList.add("is-hidden");
        errorEl.textContent = "";
        onSuccess();
      },
      onError: () => {
        errorEl.textContent = "Daxil edilən tarix yanlışdır. Zəhmət olmasa yenidən cəhd edin.";
        errorEl.classList.remove("is-hidden");
      },
    });
    return;
  }

  openKeypadCaptcha({
    title,
    fields: [
      {
        id: "day",
        label: "Gün",
        type: "digits",
        maxLength: 2,
        initialValue: lockDay ? expectedDay : "",
        locked: lockDay,
      },
      {
        id: "month",
        label: "Ay",
        type: "letters",
        maxLength: expectedMonth.length,
        initialValue: lockMonth ? expectedMonth : "",
        locked: lockMonth,
      },
      { id: "year", label: "İl", type: "digits", maxLength: 4 },
    ],
    lettersPool: buildMonthLettersPool(expectedMonth),
    validate: (values) =>
      values.day === expectedDay &&
      values.month === expectedMonth &&
      values.year === expectedYear,
    onSuccess: () => {
      errorEl.classList.add("is-hidden");
      errorEl.textContent = "";
      onSuccess();
    },
    onError: () => {
      errorEl.textContent = "Daxil edilən tarix yanlışdır. Zəhmət olmasa yenidən cəhd edin.";
      errorEl.classList.remove("is-hidden");
    },
  });
}

let activeDemoSessionId = null;
const verifiedSteps = {
  project: false,
  payment: false,
  method: false,
  building: false,
};

function resetVerifiedSteps() {
  verifiedSteps.project = false;
  verifiedSteps.payment = false;
  verifiedSteps.method = false;
  verifiedSteps.building = false;
}

function openDateCaptchaForStep1() {
  openDateCaptcha({
    lockDay: false,
    errorEl: step1Error,
    onSuccess: () => {
      verifiedSteps.project = true;
      goToDemoScreen("payment");
    },
  });
}

function openDateCaptchaForPayment() {
  openDateCaptcha({
    lockDay: true,
    errorEl: paymentError,
    onSuccess: () => {
      verifiedSteps.payment = true;
      goToDemoScreen("method");
    },
  });
}

function openDateCaptchaForMethod() {
  openDateCaptcha({
    lockMonth: true,
    errorEl: methodError,
    onSuccess: () => {
      verifiedSteps.method = true;
      goToDemoScreen("building");
    },
  });
}

// === Apartment types ===
const S = {
  // Binəqədi YK
  a: { rooms: 3, outerArea: "88.9 m²", area: "75.2 m²", price: "101,520 AZN", breakdown: [{ name: "Xarici perimetr üzrə sahə", area: "88.9 m²" }, { name: "DƏDRX üzrə çıxarış sahəsi", area: "75.2 m²" }] },
  b: { rooms: 3, outerArea: "91.2 m²", area: "76.7 m²", price: "103,545 AZN", breakdown: [{ name: "Xarici perimetr üzrə sahə", area: "91.2 m²" }, { name: "DƏDRX üzrə çıxarış sahəsi", area: "76.7 m²" }] },
  c: { rooms: 3, outerArea: "87.7 m²", area: "73.4 m²", price: "99,090 AZN", breakdown: [{ name: "Xarici perimetr üzrə sahə", area: "87.7 m²" }, { name: "DƏDRX üzrə çıxarış sahəsi", area: "73.4 m²" }] },
  d: { rooms: 4, outerArea: "119.5 m²", area: "99 m²", price: "133,650 AZN", breakdown: [{ name: "Xarici perimetr üzrə sahə", area: "119.5 m²" }, { name: "DƏDRX üzrə çıxarış sahəsi", area: "99 m²" }] },
  e: { rooms: 3, outerArea: "85.2 m²", area: "72.9 m²", price: "98,415 AZN", breakdown: [{ name: "Xarici perimetr üzrə sahə", area: "85.2 m²" }, { name: "DƏDRX üzrə çıxarış sahəsi", area: "72.9 m²" }] },
  f: { rooms: 5, outerArea: "184.2 m²", area: "156.5 m²", price: "211,275 AZN", breakdown: [{ name: "Xarici perimetr üzrə sahə", area: "184.2 m²" }, { name: "DƏDRX üzrə çıxarış sahəsi", area: "156.5 m²" }] },
  g: { rooms: 3, outerArea: "88.5 m²", area: "74 m²", price: "99,900 AZN", breakdown: [{ name: "Xarici perimetr üzrə sahə", area: "88.5 m²" }, { name: "DƏDRX üzrə çıxarış sahəsi", area: "74 m²" }] },
  // Şirvan YK
  p: { rooms: 2, outerArea: "71.20 m²", area: "57.70 m²", price: "54,815 AZN", breakdown: [{ name: "Xarici perimetr üzrə sahə", area: "71.20 m²" }, { name: "DƏDRX üzrə çıxarış sahəsi", area: "57.70 m²" }] },
  q: { rooms: 3, outerArea: "88.10 m²", area: "72.80 m²", price: "69,160 AZN", breakdown: [{ name: "Xarici perimetr üzrə sahə", area: "88.10 m²" }, { name: "DƏDRX üzrə çıxarış sahəsi", area: "72.80 m²" }] },
  r: { rooms: 3, outerArea: "91.50 m²", area: "75.20 m²", price: "71,440 AZN", breakdown: [{ name: "Xarici perimetr üzrə sahə", area: "91.50 m²" }, { name: "DƏDRX üzrə çıxarış sahəsi", area: "75.20 m²" }] },
  s: { rooms: 3, outerArea: "92.50 m²", area: "76.70 m²", price: "72,865 AZN", breakdown: [{ name: "Xarici perimetr üzrə sahə", area: "92.50 m²" }, { name: "DƏDRX üzrə çıxarış sahəsi", area: "76.70 m²" }] },
  t: { rooms: 4, outerArea: "120.90 m²", area: "98.70 m²", price: "93,765 AZN", breakdown: [{ name: "Xarici perimetr üzrə sahə", area: "120.90 m²" }, { name: "DƏDRX üzrə çıxarış sahəsi", area: "98.70 m²" }] },
  u: { rooms: 4, outerArea: "137.10 m²", area: "114.60 m²", price: "108,870 AZN", breakdown: [{ name: "Xarici perimetr üzrə sahə", area: "137.10 m²" }, { name: "DƏDRX üzrə çıxarış sahəsi", area: "114.60 m²" }] },
};

function _fl(start, end, apts) {
  const r = {};
  for (let i = start; i <= end; i++) r[i] = apts;
  return r;
}

const BINEQEDI_DATA = {
  1: {
    3: _fl(2, 9, { 1: S.f, 2: S.g }),
    5: _fl(2, 9, { 1: S.g, 2: S.f }),
  },
  2: {
    7: _fl(1, 12, { 1: S.a, 2: S.b, 3: S.b, 4: S.a }),
  },
  5: {
    17: {
      6: { 2: S.b, 3: S.b }, 7: { 2: S.b, 3: S.b }, 8: { 2: S.b, 3: S.b },
      11: { 2: S.b, 3: S.b, 4: S.a },
      12: { 1: S.a, 2: S.b, 3: S.b, 4: S.a },
    },
  },
  8: {
    612: _fl(1, 12, { 1: S.a, 2: S.b, 3: S.b, 4: S.a }),
  },
  9: {
    600: { 1: { 1: S.e, 3: S.d }, 9: { 1: S.e, 3: S.d } },
    602: { 1: { 1: S.d, 3: S.e }, 9: { 1: S.d, 3: S.e } },
  },
  12: {
    12: _fl(1, 9, { 1: S.e, 3: S.d }),
    14: _fl(1, 9, { 1: S.d, 3: S.e }),
  },
  13: {
    11: _fl(1, 9, { 1: S.d, 3: S.e }),
    13: _fl(1, 9, { 1: S.e, 3: S.d }),
  },
  14: {
    7: { 1: { 1: S.a, 2: S.b }, 2: { 1: S.a, 2: S.b, 3: S.b, 4: S.c }, ..._fl(3, 12, { 1: S.a, 2: S.b, 3: S.b, 4: S.a }) },
  },
  15: {
    9: { 2: { 1: S.c, 2: S.b, 3: S.b, 4: S.c }, ..._fl(3, 12, { 1: S.a, 2: S.b, 3: S.b, 4: S.a }) },
  },
  16: {
    10: { 1: { 1: S.b, 2: S.a }, 2: { 1: S.c, 2: S.b, 3: S.b, 4: S.a }, ..._fl(3, 12, { 1: S.a, 2: S.b, 3: S.b, 4: S.a }) },
  },
  17: {
    21: _fl(1, 12, { 1: S.a, 2: S.b, 3: S.b, 4: S.a }),
  },
  18: {
    23: _fl(1, 9, { 1: S.d, 3: S.e }),
    25: _fl(1, 9, { 1: S.e, 3: S.d }),
  },
  19: {
    27: _fl(1, 9, { 1: S.d, 3: S.e }),
    29: _fl(1, 9, { 1: S.e, 3: S.d }),
  },
  20: {
    31: _fl(1, 12, { 1: S.a, 2: S.b, 3: S.b, 4: S.a }),
  },
  21: {
    33: _fl(1, 9, { 1: S.d, 3: S.e }),
    35: _fl(1, 9, { 1: S.e, 3: S.d }),
  },
  22: {
    37: _fl(1, 12, { 1: S.a, 2: S.b, 3: S.b, 4: S.a }),
  },
  23: {
    30: _fl(1, 12, { 1: S.a, 2: S.b, 3: S.b, 4: S.a }),
  },
  24: {
    22: _fl(1, 9, { 1: S.d, 3: S.e }),
    24: _fl(1, 9, { 1: S.e, 3: S.d }),
  },
  25: {
    26: {
      1: { 3: S.e }, 2: { 3: S.e }, 3: { 3: S.e },
      4: { 1: S.d, 3: S.e }, 5: { 1: S.d, 3: S.e }, 6: { 1: S.d, 3: S.e },
      7: { 3: S.e }, 8: { 3: S.e }, 9: { 3: S.e },
    },
    28: {
      1: { 1: S.e }, 2: { 1: S.e }, 3: { 1: S.e },
      4: { 1: S.e, 3: S.d }, 5: { 1: S.e, 3: S.d }, 6: { 1: S.e, 3: S.d },
      7: { 1: S.e, 3: S.d }, 8: { 1: S.e, 3: S.d }, 9: { 1: S.e, 3: S.d },
    },
  },
  26: {
    32: { ..._fl(1, 6, { 1: S.a, 2: S.b, 3: S.b, 4: S.a }), 7: { 1: S.a, 2: S.b, 4: S.a }, ..._fl(8, 12, { 1: S.a, 2: S.b, 3: S.b, 4: S.a }) },
  },
  27: {
    14: _fl(1, 9, { 1: S.d, 3: S.e }),
    16: _fl(1, 9, { 1: S.e, 3: S.d }),
  },
  28: {
    18: _fl(1, 9, { 1: S.d, 3: S.e }),
    20: _fl(1, 9, { 1: S.e, 3: S.d }),
  },
};

const SIRVAN_DATA = {
  5: {
    31: { 2: { 1: S.t }, 3: { 1: S.t }, 4: { 1: S.t }, 5: { 1: S.t } },
    33: { 1: { 1: S.q, 3: S.t }, 6: { 3: S.t }, 7: { 3: S.t } },
  },
  6: {
    35: { 1: { 1: S.t }, 3: { 1: S.t }, 4: { 1: S.t } },
    37: { 2: { 2: S.p }, 7: { 3: S.t }, 9: { 1: S.q } },
  },
  7: {
    39: {
      2: { 4: S.r },
      4: { 2: S.s, 3: S.s, 4: S.r },
      5: { 2: S.s },
      6: { 3: S.s },
      8: { 4: S.r },
      10: { 3: S.s },
      12: { 3: S.s },
    },
  },
  8: {
    41: {
      1: { 1: S.t, 2: S.t, 3: S.t, 4: S.t, 6: S.t, 7: S.t, 9: S.t },
      3: { 5: S.q, 6: S.q, 9: S.q },
    },
    43: {
      1: { 1: S.q, 5: S.q, 6: S.q, 8: S.q },
      2: { 5: S.p, 9: S.p },
      3: { 1: S.t, 2: S.t, 4: S.t, 5: S.t, 6: S.t, 9: S.t },
    },
  },
  9: {
    45: { 1: { 1: S.t, 2: S.t, 4: S.t, 9: S.t } },
    47: { 3: { 1: S.t, 2: S.t, 3: S.t, 4: S.t, 5: S.t, 6: S.t, 7: S.t, 8: S.t, 9: S.t } },
  },
  11: {
    55: { 1: { 1: S.t, 5: S.t, 9: S.t }, 3: { 9: S.q } },
    57: { 3: { 7: S.t, 9: S.t } },
  },
  12: {
    59: { 1: { 3: S.q } },
    61: { 9: { 3: S.t } },
  },
  16: {
    111: { 1: { 5: S.u, 6: S.u, 8: S.u, 9: S.u } },
    113: { 3: { 2: S.u, 4: S.u, 6: S.u, 7: S.u, 9: S.u } },
  },
  17: {
    115: {
      3: { 1: S.r },
      8: { 1: S.r },
      10: { 4: S.r },
      11: { 1: S.r },
      12: { 1: S.r, 4: S.r },
    },
  },
  18: {
    105: { 1: { 1: S.t, 2: S.t, 5: S.t, 6: S.t, 7: S.t, 8: S.t, 9: S.t } },
    107: { 3: { 1: S.t, 3: S.t, 4: S.t, 5: S.t, 6: S.t, 8: S.t, 9: S.t } },
  },
  19: {
    109: {
      1: { 1: S.r, 3: S.s, 4: S.r },
      3: { 2: S.s },
      9: { 4: S.r },
      10: { 1: S.r },
      12: { 1: S.r, 3: S.s, 4: S.r },
    },
  },
  20: {
    83: {
      1: { 4: S.r },
      2: { 4: S.r },
      3: { 2: S.s, 4: S.r },
      5: { 4: S.r },
      6: { 4: S.r },
      7: { 3: S.s },
      8: { 1: S.r },
      9: { 1: S.r },
      10: { 1: S.r },
      11: { 1: S.r },
      12: { 1: S.r, 4: S.r },
    },
  },
  21: {
    85: {
      1: { 1: S.t }, 2: { 1: S.t }, 3: { 1: S.t },
      5: { 1: S.t, 3: S.q }, 6: { 1: S.t, 3: S.q }, 9: { 1: S.t, 3: S.q },
    },
    87: {
      1: { 3: S.t }, 2: { 3: S.t }, 5: { 3: S.t }, 7: { 3: S.t },
      8: { 1: S.q, 3: S.t }, 9: { 1: S.q, 3: S.t },
    },
  },
  22: {
    89: {
      1: { 1: S.t }, 2: { 1: S.t }, 3: { 1: S.t },
      5: { 1: S.t, 3: S.q },
      6: { 1: S.t }, 7: { 1: S.t }, 8: { 1: S.t }, 9: { 1: S.t },
    },
    91: {
      1: { 1: S.q, 3: S.t }, 2: { 1: S.q, 3: S.t },
      4: { 3: S.t }, 6: { 3: S.t }, 7: { 3: S.t }, 8: { 3: S.t },
      9: { 1: S.q },
    },
  },
  23: {
    93: {
      1: { 1: S.r },
      2: { 2: S.s, 3: S.s, 4: S.r },
      4: { 4: S.r },
      5: { 3: S.s },
      6: { 3: S.s },
      8: { 1: S.r },
      11: { 2: S.s },
      12: { 2: S.s, 4: S.r },
    },
  },
  24: {
    95: {
      1: { 1: S.t, 3: S.q }, 2: { 1: S.t, 3: S.q },
      3: { 1: S.t }, 4: { 1: S.t }, 5: { 1: S.t },
      7: { 1: S.t }, 8: { 1: S.t },
      9: { 1: S.t, 3: S.q },
    },
    97: {
      1: { 3: S.t }, 2: { 3: S.t },
      3: { 1: S.q, 3: S.t }, 4: { 1: S.q, 3: S.t }, 5: { 1: S.q, 3: S.t },
      6: { 1: S.q }, 7: { 1: S.q }, 8: { 1: S.q },
      9: { 1: S.q, 3: S.t },
    },
  },
  25: {
    99: {
      1: { 1: S.t }, 2: { 1: S.t }, 3: { 1: S.t },
      5: { 1: S.t }, 6: { 1: S.t },
      7: { 1: S.t, 3: S.q },
      8: { 1: S.t }, 9: { 1: S.t },
    },
    101: {
      1: { 3: S.t }, 2: { 3: S.t }, 5: { 3: S.t }, 6: { 3: S.t }, 7: { 3: S.t },
    },
  },
};

function getActiveApartmentsData() {
  const proj = projectSelect ? projectSelect.value : "";
  if (proj === "Binəqədi Yaşayış Kompleksi") return BINEQEDI_DATA;
  return SIRVAN_DATA;
}

let selectedApartmentData = null;

function clearAddressSelect(selectEl, disable = true) {
  selectEl.innerHTML = '<option value="" selected disabled hidden>Seçin</option>';
  selectEl.disabled = disable;
}

function populateSelectOptions(selectEl, values) {
  clearAddressSelect(selectEl, false);
  values.forEach((val) => {
    const opt = document.createElement("option");
    opt.value = String(val);
    opt.textContent = String(val);
    selectEl.appendChild(opt);
  });
}

function populateAddressSelects() {
  const buildings = Object.keys(getActiveApartmentsData()).map(Number).sort((a, b) => a - b);
  populateSelectOptions(buildingSelect, buildings);
  clearAddressSelect(entranceSelect, true);
  clearAddressSelect(floorSelect, true);
  clearAddressSelect(apartmentSelect, true);
}

populateAddressSelects();

function updateAddressSearchBtn() {
  const ready =
    buildingSelect.value &&
    entranceSelect.value &&
    floorSelect.value &&
    apartmentSelect.value;
  addressSearchBtn.disabled = !ready;
}

function resetAddressSearch() {
  buildingSelect.value = "";
  clearAddressSelect(entranceSelect, true);
  clearAddressSelect(floorSelect, true);
  clearAddressSelect(apartmentSelect, true);
  addressSearchBtn.disabled = true;
  buildingError.classList.add("is-hidden");
  buildingError.textContent = "";
  addressTableBody.innerHTML = "";
  addressTableWrap.classList.add("is-hidden");
  addressEmptyState.classList.remove("is-hidden");
  selectedApartmentData = null;
  if (currentDemoScreen === "building") {
    demoNextBtn.disabled = true;
  }
}

function openApartmentDetail() {
  if (!currentUser || !selectedApartmentData) return;
  if (
    !verifiedSteps.project ||
    !verifiedSteps.payment ||
    !verifiedSteps.method ||
    !verifiedSteps.building
  ) {
    return;
  }

  const elapsedMs = stopDemoStopwatch();
  const { project, building, entrance, floor, apartment, spec } = selectedApartmentData;

  if (elapsedMs > 0 && !isDemoMode) {
    submitLeaderboardScore(project);
  }

  detailProjectTitle.textContent = project;
  detailBuildingVal.textContent = building;
  detailEntranceVal.textContent = entrance;
  detailFloorVal.textContent = floor;
  detailApartmentVal.textContent = apartment;
  detailRoomsVal.textContent = String(spec.rooms);
  detailOuterAreaVal.textContent = spec.outerArea;
  detailInnerAreaVal.textContent = spec.area;
  detailPriceVal.textContent = spec.price;

  detailRoomsList.innerHTML = "";
  spec.breakdown.forEach((item) => {
    const li = document.createElement("li");
    li.className = "apt-info-glass__item";
    const span = document.createElement("span");
    span.textContent = item.name;
    const strong = document.createElement("strong");
    strong.textContent = item.area;
    li.appendChild(span);
    li.appendChild(strong);
    detailRoomsList.appendChild(li);
  });

  goToDemoScreen("result");
}

function showApartmentResult() {
  const b = buildingSelect.value;
  const e = entranceSelect.value;
  const f = floorSelect.value;
  const a = apartmentSelect.value;
  const _bd = getActiveApartmentsData()[Number(b)];
  const _ed = _bd && _bd[Number(e)];
  const _fd = _ed && _ed[Number(f)];
  const spec = (_fd && _fd[Number(a)]) || S.a;

  selectedApartmentData = {
    project: projectSelect.value,
    building: b,
    entrance: e,
    floor: f,
    apartment: a,
    spec,
  };

  addressTableBody.innerHTML = "";
  const tr = document.createElement("tr");
  tr.className = "is-selected";
  tr.title = "Mənzilə baxmaq üçün klikləyin";

  const cells = [b, e, f, a, String(spec.rooms), spec.area, spec.price];
  cells.forEach((val) => {
    const td = document.createElement("td");
    td.textContent = val;
    tr.appendChild(td);
  });

  tr.addEventListener("click", openApartmentDetail);

  addressTableBody.appendChild(tr);
  addressEmptyState.classList.add("is-hidden");
  addressTableWrap.classList.remove("is-hidden");

  demoNextBtn.disabled = false;
}

buildingSelect.addEventListener("change", () => {
  buildingError.classList.add("is-hidden");
  buildingError.textContent = "";

  if (buildingSelect.value) {
    const bData = getActiveApartmentsData()[Number(buildingSelect.value)];
    if (bData) {
      const entrances = Object.keys(bData).map(Number).sort((a, b) => a - b);
      populateSelectOptions(entranceSelect, entrances);
    } else {
      clearAddressSelect(entranceSelect, true);
    }
  } else {
    clearAddressSelect(entranceSelect, true);
  }

  clearAddressSelect(floorSelect, true);
  clearAddressSelect(apartmentSelect, true);
  updateAddressSearchBtn();
});

entranceSelect.addEventListener("change", () => {
  buildingError.classList.add("is-hidden");
  buildingError.textContent = "";

  if (entranceSelect.value) {
    const bData = getActiveApartmentsData()[Number(buildingSelect.value)];
    const eData = bData && bData[Number(entranceSelect.value)];
    if (eData) {
      const floors = Object.keys(eData).map(Number).sort((a, b) => a - b);
      populateSelectOptions(floorSelect, floors);
    } else {
      clearAddressSelect(floorSelect, true);
    }
  } else {
    clearAddressSelect(floorSelect, true);
  }

  clearAddressSelect(apartmentSelect, true);
  updateAddressSearchBtn();
});

floorSelect.addEventListener("change", () => {
  buildingError.classList.add("is-hidden");
  buildingError.textContent = "";

  if (floorSelect.value) {
    const bData = getActiveApartmentsData()[Number(buildingSelect.value)];
    const eData = bData && bData[Number(entranceSelect.value)];
    const fData = eData && eData[Number(floorSelect.value)];
    if (fData) {
      const apts = Object.keys(fData).map(Number).sort((a, b) => a - b);
      populateSelectOptions(apartmentSelect, apts);
    } else {
      clearAddressSelect(apartmentSelect, true);
    }
  } else {
    clearAddressSelect(apartmentSelect, true);
  }

  updateAddressSearchBtn();
});

apartmentSelect.addEventListener("change", () => {
  buildingError.classList.add("is-hidden");
  buildingError.textContent = "";
  updateAddressSearchBtn();
});

addressResetBtn.addEventListener("click", resetAddressSearch);

addressSearchBtn.addEventListener("click", () => {
  if (addressSearchBtn.disabled) return;
  openDateCaptcha({
    lockDay: true,
    lockMonth: true,
    errorEl: buildingError,
    onSuccess: () => {
      verifiedSteps.building = true;
      showApartmentResult();
    },
  });
});

let lockCountdownInterval = null;

function formatCountdown(seconds) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function stopLockCountdown() {
  if (lockCountdownInterval) {
    clearInterval(lockCountdownInterval);
    lockCountdownInterval = null;
  }
}

function startLockCountdown() {
  stopLockCountdown();
  let remaining = 30;
  lockTimerEls.forEach((el) => {
    el.textContent = formatCountdown(remaining);
  });

  lockCountdownInterval = setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      remaining = 0;
      stopLockCountdown();
    }
    lockTimerEls.forEach((el) => {
      el.textContent = formatCountdown(remaining);
    });
  }, 1000);
}

let currentDemoScreen = "project";

function getSelectedPaymentMethod() {
  const checked = document.querySelector('input[name="paymentMethod"]:checked');
  return checked ? checked.value : "";
}

function getSelectedMethod() {
  const checked = document.querySelector('input[name="selectionMethod"]:checked');
  return checked ? checked.value : "";
}

function getStepbarIndexForScreen(screen) {
  if (screen === "project" || screen === "payment" || screen === "method") return 1;
  if (screen === "building") return 2;
  return 3;
}

function goToDemoScreen(screen) {
  if (!currentUser) return;
  if (screen === "payment" && !verifiedSteps.project) return;
  if (screen === "method" && (!verifiedSteps.project || !verifiedSteps.payment)) return;
  if (screen === "building" && (!verifiedSteps.project || !verifiedSteps.payment || !verifiedSteps.method)) return;
  if (screen === "result" && (!verifiedSteps.project || !verifiedSteps.payment || !verifiedSteps.method || !verifiedSteps.building)) return;

  currentDemoScreen = screen;

  Object.entries(demoScreens).forEach(([key, el]) => {
    el.classList.toggle("is-hidden", key !== screen);
  });

  if (screen === "method") {
    startLockCountdown();
  } else {
    stopLockCountdown();
  }

  const step = getStepbarIndexForScreen(screen);

  stepItems.forEach((item) => {
    const itemStep = Number(item.dataset.step);
    item.classList.toggle("is-active", itemStep === step);
    item.classList.toggle("is-done", itemStep < step);
  });

  stepLines.forEach((line) => {
    const lineStep = Number(line.dataset.line);
    line.classList.toggle("is-done", lineStep < step);
  });

  if (projectSelect.value) {
    paymentBreadcrumbProject.textContent = projectSelect.value;
    methodBreadcrumbProject.textContent = projectSelect.value;
    addressProjectTitle.textContent = projectSelect.value;
  }

  const payment = getSelectedPaymentMethod();
  if (payment) {
    methodBreadcrumbPayment.textContent = payment;
  }

  if (screen === "result") {
    demoActionsEl.classList.add("is-hidden");
  } else {
    demoActionsEl.classList.remove("is-hidden");
  }

  if (screen === "project") {
    demoNextBtn.classList.remove("is-hidden");
    demoNextBtn.disabled = !projectSelect.value;
  } else if (screen === "payment") {
    demoNextBtn.classList.remove("is-hidden");
    demoNextBtn.disabled = !payment;
  } else if (screen === "method") {
    demoNextBtn.classList.remove("is-hidden");
    demoNextBtn.disabled = !getSelectedMethod();
  } else if (screen === "building") {
    demoNextBtn.classList.remove("is-hidden");
    demoNextBtn.disabled = !selectedApartmentData;
  } else {
    demoNextBtn.classList.add("is-hidden");
  }
}

function resetDemoWizardSelections() {
  resetVerifiedSteps();
  activeDemoSessionId = null;
  if (projectSelect) {
    projectSelect.value = "";
  }
  paymentRadios.forEach((radio) => {
    radio.checked = false;
  });
  methodRadios.forEach((radio) => {
    radio.checked = false;
  });
  step1Error.classList.add("is-hidden");
  step1Error.textContent = "";
  paymentError.classList.add("is-hidden");
  paymentError.textContent = "";
  methodError.classList.add("is-hidden");
  methodError.textContent = "";
  resetAddressSearch();
}

function openDemoWizard() {
  if (!currentUser) {
    openAuthModal();
    return;
  }

  const mode = getCaptchaMode();
  if (isCaptchaEnabled() && (mode === "birth" || mode === "random" || mode === "numpad") && !getSelectedBirthDate()) {
    if (captchaSettingsError) {
      captchaSettingsError.textContent =
        "Doğum tarixi, Numpad və ya Random seçildiyi üçün əvvəlcə doğum tarixinizi (Gün, Ay, İl) tam daxil edin.";
      captchaSettingsError.classList.remove("is-hidden");
    }
    if (birthDateSelects) {
      birthDateSelects.classList.add("is-invalid");
    }
    if (birthDaySelect) {
      birthDaySelect.focus();
    }
    return;
  }

  clearCaptchaSettingsError();
  dashboardView.classList.add("is-hidden");
  demoView.classList.remove("is-hidden");
  resetDemoWizardSelections();
  startDemoSession();
  goToDemoScreen("project");
  startDemoStopwatch();
}

function resetStartArea() {
  if (saleTimerInterval) {
    clearInterval(saleTimerInterval);
    saleTimerInterval = null;
  }
  if (saleCard) {
    saleCard.classList.add("dash-card--disabled");
    saleCard.setAttribute("aria-disabled", "true");
    saleCard.setAttribute("tabindex", "-1");
    saleCard.removeAttribute("role");
  }
  if (saleOverlay) saleOverlay.classList.remove("sale-overlay--started");
  if (saleOverlayPre) saleOverlayPre.classList.remove("is-hidden");
  if (saleOverlayCountdown) saleOverlayCountdown.classList.add("is-hidden");
  if (saleOverlayTimer) saleOverlayTimer.classList.add("is-hidden");
  if (countdownRing) {
    countdownRing.style.transition = "none";
    countdownRing.style.strokeDashoffset = "0";
  }
  if (countdownNum) countdownNum.textContent = "5";
}

function closeDemoWizard() {
  stopLockCountdown();
  hideDemoStopwatch();
  resetDemoWizardSelections();
  demoView.classList.add("is-hidden");
  dashboardView.classList.remove("is-hidden");
  resetStartArea();
  loadLeaderboard();
}

const mortgageLabel = document.getElementById("mortgageLabel");
const mortgageRadio = document.getElementById("mortgageRadio");

function updateMortgageAvailability() {
  const val = projectSelect.value;
  const allowed = val === "Şirvan Yaşayış Kompleksi" || val === "Yevlax Yaşayış Kompleksi";
  if (mortgageLabel) {
    mortgageLabel.classList.toggle("payment-option--disabled", !allowed);
    mortgageLabel.setAttribute("aria-disabled", String(!allowed));
  }
  if (mortgageRadio) {
    mortgageRadio.disabled = !allowed;
    if (!allowed && mortgageRadio.checked) {
      mortgageRadio.checked = false;
    }
  }
}

projectSelect.addEventListener("change", () => {
  step1Error.classList.add("is-hidden");
  step1Error.textContent = "";
  updateMortgageAvailability();
  populateAddressSelects();
  if (currentDemoScreen === "project") {
    demoNextBtn.disabled = !projectSelect.value;
  }
});

paymentRadios.forEach((radio) => {
  radio.addEventListener("change", () => {
    paymentError.classList.add("is-hidden");
    paymentError.textContent = "";
    if (currentDemoScreen === "payment") {
      demoNextBtn.disabled = !getSelectedPaymentMethod();
    }
  });
});

methodRadios.forEach((radio) => {
  radio.addEventListener("change", () => {
    methodError.classList.add("is-hidden");
    methodError.textContent = "";
    if (methodActiveCard) {
      methodActiveCard.classList.toggle("is-selected", radio.checked);
    }
    if (currentDemoScreen === "method") {
      demoNextBtn.disabled = !getSelectedMethod();
    }
  });
});

demoPrevBtn.addEventListener("click", () => {
  if (currentDemoScreen === "project") {
    closeDemoWizard();
  } else if (currentDemoScreen === "payment") {
    paymentError.classList.add("is-hidden");
    paymentError.textContent = "";
    goToDemoScreen("project");
  } else if (currentDemoScreen === "method") {
    methodError.classList.add("is-hidden");
    methodError.textContent = "";
    goToDemoScreen("payment");
  } else if (currentDemoScreen === "building") {
    goToDemoScreen("method");
  } else {
    goToDemoScreen("building");
  }
});

demoNextBtn.addEventListener("click", () => {
  if (currentDemoScreen === "project") {
    if (!projectSelect.value) return;
    openDateCaptchaForStep1();
    return;
  }
  if (currentDemoScreen === "payment") {
    if (!getSelectedPaymentMethod()) return;
    openDateCaptchaForPayment();
    return;
  }
  if (currentDemoScreen === "method") {
    if (!getSelectedMethod()) return;
    openDateCaptchaForMethod();
    return;
  }
  if (currentDemoScreen === "building") {
    openApartmentDetail();
  }
});

const siteLogoBtn = document.getElementById("siteLogoBtn");
if (siteLogoBtn) {
  siteLogoBtn.addEventListener("click", (event) => {
    event.preventDefault();
    closeDemoWizard();
  });
}

detailBackBtn.addEventListener("click", () => {
  goToDemoScreen("building");
});

if (detailHomeBtn) {
  detailHomeBtn.addEventListener("click", () => {
    closeDemoWizard();
  });
}

detailPlanBtn.addEventListener("click", () => {
  const planEl = document.querySelector(".apt-floorplan");
  if (planEl) {
    planEl.scrollIntoView({ behavior: "smooth", block: "center" });
  }
});

document.querySelectorAll(".dash-card").forEach((card) => {
  const handleOpen = () => {
    if (card.classList.contains("dash-card--disabled")) return;
    if (card.dataset.title === "Demo satış") {
      isDemoMode = true;
      openDemoWizard();
    } else if (card.dataset.title === "Satış tarixi") {
      isDemoMode = false;
      openDemoWizard();
    }
  };

  card.addEventListener("click", handleOpen);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleOpen();
    }
  });
});

document.querySelectorAll(".pill-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const action = btn.dataset.action;
    const topic = btn.dataset.topic;
    const typeText = action === "video" ? "Video təlimat" : "İstifadə təlimatı (PDF)";
    openModal(typeText, `"${topic}" üzrə ${typeText.toLowerCase()} nümunə interfeysdə bağlıdır.`);
  });
});

refreshBtn.addEventListener("click", () => {
  refreshBtn.classList.remove("is-spinning");
  void refreshBtn.offsetWidth;
  refreshBtn.classList.add("is-spinning");
});

refreshBtn.addEventListener("animationend", () => {
  refreshBtn.classList.remove("is-spinning");
});

modalCloseBtn.addEventListener("click", closeModal);
modalOkBtn.addEventListener("click", closeModal);
previewModal.addEventListener("click", (event) => {
  if (event.target === previewModal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (!keypadModal.classList.contains("is-hidden")) {
    if (event.key === "Escape") {
      closeKeypadCaptcha();
      return;
    }
    event.preventDefault();
    return;
  }

  if (event.key === "Escape" && !previewModal.classList.contains("is-hidden")) {
    closeModal();
  }
});

/* =========================================================
   Auth (Username / Password) & Leaderboard (Supabase)
   ========================================================= */
const authModal = document.getElementById("authModal");
const authTabLogin = document.getElementById("authTabLogin");
const authTabRegister = document.getElementById("authTabRegister");
const authForm = document.getElementById("authForm");
const authUsernameInput = document.getElementById("authUsernameInput");
const authPasswordInput = document.getElementById("authPasswordInput");
const authPasswordToggle = document.getElementById("authPasswordToggle");
const authError = document.getElementById("authError");
const authSubmitBtn = document.getElementById("authSubmitBtn");
const headerUsername = document.getElementById("headerUsername");
const logoutBtn = document.getElementById("logoutBtn");
const leaderboardBody = document.getElementById("leaderboardBody");
const leaderboardRefreshBtn = document.getElementById("leaderboardRefreshBtn");
const leaderboardFilter = document.getElementById("leaderboardFilter");

let activeLeaderboardFilter = "";

if (leaderboardFilter) {
  leaderboardFilter.addEventListener("click", (e) => {
    const btn = e.target.closest(".lb-filter-btn");
    if (!btn) return;
    activeLeaderboardFilter = btn.dataset.filter;
    leaderboardFilter.querySelectorAll(".lb-filter-btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    loadLeaderboard();
  });
}

const SESSION_KEY = "tidaSession";
const SESSION_TTL = 10 * 60 * 1000;

function saveSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify({ user, ts: Date.now() }));
}

function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const { user, ts } = JSON.parse(raw);
    if (Date.now() - ts > SESSION_TTL) {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
    return user;
  } catch { return null; }
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

let currentUser = loadSession();
let authMode = "login";

function setAuthError(message) {
  if (!authError) return;
  if (!message) {
    authError.textContent = "";
    authError.classList.add("is-hidden");
    return;
  }
  authError.textContent = message;
  authError.classList.remove("is-hidden");
}

function setAuthMode(mode) {
  authMode = mode === "register" ? "register" : "login";
  const isRegister = authMode === "register";

  authTabLogin.classList.toggle("is-active", !isRegister);
  authTabLogin.setAttribute("aria-selected", String(!isRegister));
  authTabRegister.classList.toggle("is-active", isRegister);
  authTabRegister.setAttribute("aria-selected", String(isRegister));

  authSubmitBtn.textContent = isRegister ? "Hesab yarat və daxil ol" : "Daxil ol";
  authPasswordInput.setAttribute("autocomplete", isRegister ? "new-password" : "current-password");
  setAuthError("");
}

function setPasswordVisibility(visible) {
  if (!authPasswordInput || !authPasswordToggle) return;
  authPasswordInput.type = visible ? "text" : "password";
  authPasswordToggle.setAttribute("aria-pressed", String(visible));
  authPasswordToggle.setAttribute("aria-label", visible ? "Şifrəni gizlət" : "Şifrəni göstər");

  const openEye = authPasswordToggle.querySelector(".auth-eye-open");
  const closedEye = authPasswordToggle.querySelector(".auth-eye-closed");
  if (openEye) openEye.classList.toggle("is-hidden", visible);
  if (closedEye) closedEye.classList.toggle("is-hidden", !visible);
}

function openAuthModal() {
  setAuthError("");
  setPasswordVisibility(false);
  authModal.classList.remove("is-hidden");
  setTimeout(() => authUsernameInput.focus(), 50);
}

async function recordLoginIP(userId, username) {
  try {
    const res = await fetch("https://api.ipify.org?format=json");
    const { ip } = await res.json();
    await window.supabaseClient.rpc("log_user_login", {
      p_user_id: userId,
      p_username: username,
      p_ip: ip,
    });
  } catch (_) {}
}

function closeAuthModal() {
  authModal.classList.add("is-hidden");
}

function updateHeaderUserUI() {
  if (currentUser) {
    headerUsername.textContent = currentUser.username;
    logoutBtn.classList.remove("is-hidden");
  } else {
    headerUsername.textContent = "Qonaq";
    logoutBtn.classList.add("is-hidden");
  }
}

function getCurrentCaptchaLabel() {
  if (!isCaptchaEnabled()) return "Captcha-sız";
  const mode = getCaptchaMode();
  if (mode === "birth") return "Doğum tarixi";
  if (mode === "numpad") return "Numpad";
  if (mode === "random") return "Random";
  return "Oyun tarixi";
}

function getCaptchaBadgeClass(label) {
  if (label === "Doğum tarixi") return "leaderboard-captcha-badge leaderboard-captcha-badge--birth";
  if (label === "Oyun tarixi") return "leaderboard-captcha-badge leaderboard-captcha-badge--game";
  if (label === "Numpad") return "leaderboard-captcha-badge leaderboard-captcha-badge--numpad";
  if (label === "Random") return "leaderboard-captcha-badge leaderboard-captcha-badge--random";
  if (label === "Captcha-sız") return "leaderboard-captcha-badge leaderboard-captcha-badge--none";
  return "leaderboard-captcha-badge";
}

function formatLeaderboardDuration(ms) {
  const totalSeconds = ms / 1000;
  if (totalSeconds < 60) {
    return `${totalSeconds.toFixed(1)} san`;
  }
  return formatStopwatch(ms);
}

async function startDemoSession() {
  if (!currentUser || !currentUser.session_token || !window.supabaseClient) return;
  activeDemoSessionId = null;

  const { data, error } = await window.supabaseClient.rpc("start_demo_session", {
    p_user_id: currentUser.id,
    p_session_token: currentUser.session_token,
  });

  if (error || !data?.ok || !data.session_id) {
    console.error("Demo sessiyası başlana bilmədi:", error || data?.error);
    return;
  }

  activeDemoSessionId = data.session_id;
}

async function submitLeaderboardScore(projectName) {
  if (!currentUser || !currentUser.session_token || !activeDemoSessionId || !window.supabaseClient) {
    return;
  }

  const sessionIdToSubmit = activeDemoSessionId;
  activeDemoSessionId = null;

  const captchaLabel = getCurrentCaptchaLabel();
  const paymentRaw = getSelectedPaymentMethod();
  const paymentLabel = paymentRaw === "mortgage" ? "İpoteka" : paymentRaw === "cash" ? "Nağd" : null;

  const { data, error } = await window.supabaseClient.rpc("submit_leaderboard_score", {
    p_user_id: currentUser.id,
    p_session_token: currentUser.session_token,
    p_session_id: sessionIdToSubmit,
    p_captcha_mode: captchaLabel,
    p_project_name: projectName || null,
    p_payment_method: paymentLabel,
  });

  if (error || !data?.ok) {
    console.error("Leaderboard nəticəsi yazılmadı:", error || data?.error);
    return;
  }

  loadLeaderboard();
}

async function loadLeaderboard() {
  if (!leaderboardBody) return;

  if (!window.supabaseClient) {
    leaderboardBody.innerHTML = '<p class="leaderboard-state leaderboard-state--error">Supabase bağlantısı tapılmadı.</p>';
    return;
  }

  if (leaderboardRefreshBtn) {
    leaderboardRefreshBtn.disabled = true;
  }

  let query = window.supabaseClient
    .from("leaderboard_entries")
    .select("id, username, duration_ms, captcha_mode, project_name, payment_method, created_at")
    .neq("captcha_mode", "Captcha-sız");

  if (activeLeaderboardFilter) {
    query = query.eq("captcha_mode", activeLeaderboardFilter);
  }

  const { data, error } = await query
    .order("duration_ms", { ascending: true })
    .order("created_at", { ascending: true })
    .limit(20);

  if (leaderboardRefreshBtn) {
    leaderboardRefreshBtn.disabled = false;
  }

  if (error) {
    console.error("Leaderboard yüklənmədi:", error);
    leaderboardBody.innerHTML = '<p class="leaderboard-state leaderboard-state--error">Liderlər cədvəli yüklənmədi. Supabase SQL quraşdırmasını yoxlayın.</p>';
    return;
  }

  if (!data || data.length === 0) {
    leaderboardBody.innerHTML = '<p class="leaderboard-state">Hələ nəticə yoxdur. İlk nəticəni siz qeydə alın!</p>';
    return;
  }

  leaderboardBody.innerHTML = "";
  data.forEach((entry, index) => {
    const rank = index + 1;
    const row = document.createElement("div");
    row.className = "leaderboard-row";
    if (currentUser && entry.username.toLowerCase() === currentUser.username.toLowerCase()) {
      row.classList.add("is-me");
    }

    const rankEl = document.createElement("span");
    rankEl.className = `leaderboard-rank${rank <= 3 ? ` leaderboard-rank--${rank}` : ""}`;
    rankEl.textContent = String(rank);

    const userEl = document.createElement("div");
    userEl.className = "leaderboard-user";

    const nameEl = document.createElement("div");
    nameEl.className = "leaderboard-user__name";
    nameEl.textContent = entry.username;

    const metaEl = document.createElement("div");
    metaEl.className = "leaderboard-user__meta";

    const badgeEl = document.createElement("span");
    badgeEl.className = getCaptchaBadgeClass(entry.captcha_mode);
    badgeEl.textContent = entry.captcha_mode;
    metaEl.appendChild(badgeEl);

    const extraParts = [entry.project_name, entry.payment_method].filter(Boolean);
    if (extraParts.length > 0) {
      const extraEl = document.createElement("span");
      extraEl.textContent = extraParts.join(" • ");
      metaEl.appendChild(extraEl);
    }

    userEl.appendChild(nameEl);
    userEl.appendChild(metaEl);

    const timeEl = document.createElement("span");
    timeEl.className = "leaderboard-time";
    timeEl.textContent = formatLeaderboardDuration(entry.duration_ms);

    row.appendChild(rankEl);
    row.appendChild(userEl);
    row.appendChild(timeEl);
    leaderboardBody.appendChild(row);
  });
}

if (authTabLogin && authTabRegister) {
  authTabLogin.addEventListener("click", () => setAuthMode("login"));
  authTabRegister.addEventListener("click", () => setAuthMode("register"));
}

if (authPasswordToggle) {
  authPasswordToggle.addEventListener("click", () => {
    const isCurrentlyVisible = authPasswordInput.type === "text";
    setPasswordVisibility(!isCurrentlyVisible);
  });
}

if (authForm) {
  authForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    setAuthError("");

    const username = authUsernameInput.value.trim();
    const password = authPasswordInput.value;

    if (username.length < 3) {
      setAuthError("İstifadəçi adı ən azı 3 simvol olmalıdır.");
      return;
    }

    if (password.length < 4) {
      setAuthError("Şifrə ən azı 4 simvol olmalıdır.");
      return;
    }

    if (!window.supabaseClient) {
      setAuthError("Supabase bağlantısı mövcud deyil.");
      return;
    }

    authSubmitBtn.disabled = true;
    const rpcName = authMode === "register" ? "register_user" : "login_user";

    const { data, error } = await window.supabaseClient.rpc(rpcName, {
      p_username: username,
      p_password: password,
    });

    authSubmitBtn.disabled = false;

    if (error) {
      console.error("Auth xətası:", error);
      setAuthError("Server xətası baş verdi. Supabase SQL skriptinin işə salındığından əmin olun.");
      return;
    }

    if (!data?.ok || !data.user) {
      setAuthError(data?.error || "Giriş mümkün olmadı.");
      return;
    }

    currentUser = data.user;
    saveSession(data.user);
    authPasswordInput.value = "";
    updateHeaderUserUI();
    closeAuthModal();
    loadLeaderboard();
    recordLoginIP(data.user.id, data.user.username);
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    currentUser = null;
    clearSession();
    closeDemoWizard();
    updateHeaderUserUI();
    setAuthMode("login");
    openAuthModal();
  });
}

if (leaderboardRefreshBtn) {
  leaderboardRefreshBtn.addEventListener("click", () => {
    loadLeaderboard();
  });
}

updateHeaderUserUI();
if (!currentUser) openAuthModal();
loadLeaderboard();

/* =========================================================
   F12 / DOM Tampering Protection
   ========================================================= */
document.addEventListener("contextmenu", (event) => {
  event.preventDefault();
});

document.addEventListener(
  "keydown",
  (event) => {
    const key = event.key ? event.key.toUpperCase() : "";
    if (
      key === "F12" ||
      (event.ctrlKey && event.shiftKey && (key === "I" || key === "J" || key === "C")) ||
      (event.ctrlKey && key === "U")
    ) {
      event.preventDefault();
      event.stopPropagation();
    }
  },
  true
);

const domGuardObserver = new MutationObserver(() => {
  if (!currentUser) {
    if (!document.body.contains(authModal)) {
      window.location.reload();
      return;
    }
    if (authModal.classList.contains("is-hidden")) {
      authModal.classList.remove("is-hidden");
    }
    if (authModal.style.display === "none" || authModal.style.visibility === "hidden") {
      authModal.style.display = "";
      authModal.style.visibility = "";
    }
    if (!demoView.classList.contains("is-hidden")) {
      demoView.classList.add("is-hidden");
      dashboardView.classList.remove("is-hidden");
    }
  }
});

domGuardObserver.observe(document.body, {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: ["class", "style"],
});

})();
