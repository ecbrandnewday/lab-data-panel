const COMMON_LAB_GROUPS = [
  {
    id: "diabetes",
    code: "A",
    title: "糖尿病 / 血糖相關",
    hint: "常用血糖與糖化血色素",
    items: [
      { id: "acSugar", label: "AC sugar", unit: "mg/dL", placeholder: "80", spaceBeforeUnit: true, aliases: ["ac"] },
      { id: "pcSugar", label: "PC sugar", unit: "mg/dL", placeholder: "140", spaceBeforeUnit: true, aliases: ["pc"] },
      { id: "hba1c", label: "HbA1c", unit: "%", placeholder: "7", spaceBeforeUnit: false, aliases: ["a1c"] },
    ],
  },
  {
    id: "cbc",
    code: "B",
    title: "血球 / CBC",
    hint: "血球計數與紅血球指標",
    items: [
      { id: "wbc", label: "WBC", unit: "/μL", placeholder: "7200", spaceBeforeUnit: true, aliases: ["white blood cell"] },
      { id: "hb", label: "Hb", unit: "g/dL", placeholder: "13.2", spaceBeforeUnit: true, aliases: ["hemoglobin"] },
      { id: "hct", label: "Hct", unit: "%", placeholder: "40", spaceBeforeUnit: false, aliases: ["hematocrit"] },
      { id: "platelet", label: "Platelet", unit: "/μL", placeholder: "250000", spaceBeforeUnit: true, aliases: ["plt"] },
      { id: "mcv", label: "MCV", unit: "fL", placeholder: "88", spaceBeforeUnit: true, aliases: [] },
    ],
  },
  {
    id: "ironPanel",
    code: "C",
    title: "鐵質 / 貧血評估",
    hint: "鐵儲存與運送能力",
    items: [
      { id: "iron", label: "Iron", unit: "μg/dL", placeholder: "72", spaceBeforeUnit: true, aliases: [] },
      { id: "ferritin", label: "Ferritin", unit: "ng/mL", placeholder: "45", spaceBeforeUnit: true, aliases: [] },
      { id: "tibc", label: "TIBC", unit: "μg/dL", placeholder: "320", spaceBeforeUnit: true, aliases: [] },
    ],
  },
  {
    id: "lipid",
    code: "D",
    title: "血脂肪",
    hint: "膽固醇與三酸甘油脂",
    items: [
      {
        id: "totalCholesterol",
        label: "Total cholesterol",
        unit: "mg/dL",
        placeholder: "180",
        spaceBeforeUnit: true,
        aliases: ["cholesterol", "tc"],
      },
      { id: "ldl", label: "LDL", unit: "mg/dL", placeholder: "98", spaceBeforeUnit: true, aliases: [] },
      { id: "hdl", label: "HDL", unit: "mg/dL", placeholder: "52", spaceBeforeUnit: true, aliases: [] },
      { id: "tg", label: "TG", unit: "mg/dL", placeholder: "130", spaceBeforeUnit: true, aliases: ["triglyceride"] },
    ],
  },
  {
    id: "metabolic",
    code: "E",
    title: "肝腎功能 / 發炎 / 代謝",
    hint: "肝酵素、腎功能與發炎指標",
    items: [
      { id: "ast", label: "AST", unit: "U/L", placeholder: "28", spaceBeforeUnit: true, aliases: ["got"] },
      { id: "alt", label: "ALT", unit: "U/L", placeholder: "34", spaceBeforeUnit: true, aliases: ["gpt"] },
      { id: "creatinine", label: "Creatinine", unit: "mg/dL", placeholder: "1.2", spaceBeforeUnit: true, aliases: ["cr"] },
      { id: "egfr", label: "eGFR", unit: "mL/min/1.73m²", placeholder: "76", spaceBeforeUnit: true, aliases: [] },
      { id: "crp", label: "CRP", unit: "mg/L", placeholder: "3.6", spaceBeforeUnit: true, aliases: [] },
      { id: "uricAcid", label: "Uric acid", unit: "mg/dL", placeholder: "6.4", spaceBeforeUnit: true, aliases: ["ua"] },
    ],
  },
  {
    id: "other",
    code: "F",
    title: "其他常用",
    hint: "門診常見補充檢驗",
    items: [
      { id: "tsh", label: "TSH", unit: "μIU/mL", placeholder: "2.1", spaceBeforeUnit: true, aliases: ["thyroid"] },
      { id: "psa", label: "PSA", unit: "ng/mL", placeholder: "0.8", spaceBeforeUnit: true, aliases: [] },
    ],
  },
];

const ADVANCED_LAB_GROUPS = [
  {
    id: "endocrine",
    title: "內分泌",
    hint: "甲狀腺與胰島素相關",
    items: [
      { id: "freeT4", label: "Free T4", unit: "ng/dL", placeholder: "1.2", spaceBeforeUnit: true, aliases: ["ft4", "thyroxine"] },
      { id: "insulin", label: "Insulin", unit: "μIU/mL", placeholder: "8.5", spaceBeforeUnit: true, aliases: ["iri"] },
      { id: "cPeptide", label: "C-peptide", unit: "ng/mL", placeholder: "2.4", spaceBeforeUnit: true, aliases: ["cp"] },
    ],
  },
  {
    id: "renalPlus",
    title: "腎功能補充",
    hint: "腎功能與尿蛋白補充指標",
    items: [
      { id: "bun", label: "BUN", unit: "mg/dL", placeholder: "18", spaceBeforeUnit: true, aliases: ["urea"] },
      { id: "cystatinC", label: "Cystatin C", unit: "mg/L", placeholder: "0.92", spaceBeforeUnit: true, aliases: [] },
      { id: "urineAcr", label: "Urine ACR", unit: "mg/g", placeholder: "22", spaceBeforeUnit: true, aliases: ["acr", "albumin creatinine ratio"] },
    ],
  },
  {
    id: "liverPlus",
    title: "肝功能補充",
    hint: "膽道與肝合成功能",
    items: [
      { id: "alp", label: "ALP", unit: "U/L", placeholder: "84", spaceBeforeUnit: true, aliases: ["alk-p"] },
      { id: "ggt", label: "Gamma-GT", unit: "U/L", placeholder: "32", spaceBeforeUnit: true, aliases: ["ggt"] },
      { id: "albumin", label: "Albumin", unit: "g/dL", placeholder: "4.1", spaceBeforeUnit: true, aliases: ["alb"] },
      { id: "totalBilirubin", label: "Total bilirubin", unit: "mg/dL", placeholder: "0.8", spaceBeforeUnit: true, aliases: ["t-bil", "bilirubin"] },
    ],
  },
  {
    id: "inflammationImmune",
    title: "發炎 / 免疫",
    hint: "發炎與免疫活性評估",
    items: [
      { id: "esr", label: "ESR", unit: "mm/hr", placeholder: "18", spaceBeforeUnit: true, aliases: ["sed rate"] },
      { id: "rf", label: "RF", unit: "IU/mL", placeholder: "10", spaceBeforeUnit: true, aliases: ["rheumatoid factor"] },
      { id: "procalcitonin", label: "Procalcitonin", unit: "ng/mL", placeholder: "0.05", spaceBeforeUnit: true, aliases: ["pct"] },
    ],
  },
  {
    id: "electrolyte",
    title: "電解質",
    hint: "常見電解質與礦物質",
    items: [
      { id: "sodium", label: "Sodium", unit: "mmol/L", placeholder: "139", spaceBeforeUnit: true, aliases: ["na"] },
      { id: "potassium", label: "Potassium", unit: "mmol/L", placeholder: "4.1", spaceBeforeUnit: true, aliases: ["k"] },
      { id: "calcium", label: "Calcium", unit: "mg/dL", placeholder: "9.1", spaceBeforeUnit: true, aliases: ["ca"] },
      { id: "magnesium", label: "Magnesium", unit: "mg/dL", placeholder: "2.0", spaceBeforeUnit: true, aliases: ["mg"] },
    ],
  },
  {
    id: "urine",
    title: "尿液相關",
    hint: "尿液化學與沉渣指標",
    items: [
      { id: "urineProtein", label: "Urine protein", unit: "mg/dL", placeholder: "15", spaceBeforeUnit: true, aliases: ["upro"] },
      { id: "urineGlucose", label: "Urine glucose", unit: "mg/dL", placeholder: "0", spaceBeforeUnit: true, aliases: ["u-glu"] },
      { id: "urineRbc", label: "Urine RBC", unit: "/HPF", placeholder: "2", spaceBeforeUnit: true, aliases: ["rbc urine"] },
    ],
  },
  {
    id: "tumorMarker",
    title: "腫瘤標記",
    hint: "常見腫瘤標記補充",
    items: [
      { id: "cea", label: "CEA", unit: "ng/mL", placeholder: "2.3", spaceBeforeUnit: true, aliases: [] },
      { id: "ca199", label: "CA 19-9", unit: "U/mL", placeholder: "12", spaceBeforeUnit: true, aliases: ["ca19-9"] },
      { id: "afp", label: "AFP", unit: "ng/mL", placeholder: "4.2", spaceBeforeUnit: true, aliases: [] },
    ],
  },
  {
    id: "additional",
    title: "其他",
    hint: "營養與血栓相關補充",
    items: [
      { id: "vitaminB12", label: "Vitamin B12", unit: "pg/mL", placeholder: "520", spaceBeforeUnit: true, aliases: ["b12"] },
      { id: "folate", label: "Folate", unit: "ng/mL", placeholder: "8.4", spaceBeforeUnit: true, aliases: ["folic acid"] },
      { id: "dDimer", label: "D-dimer", unit: "mg/L FEU", placeholder: "0.34", spaceBeforeUnit: true, aliases: ["ddimer"] },
    ],
  },
];

const ALL_LAB_GROUPS = [
  ...COMMON_LAB_GROUPS.map((group) => ({ ...group, scope: "common" })),
  ...ADVANCED_LAB_GROUPS.map((group) => ({ ...group, scope: "advanced" })),
];

const state = Object.fromEntries(
  ALL_LAB_GROUPS.flatMap((group) => group.items.map((item) => [item.id, ""]))
);

const itemIndex = new Map();
const fieldRowMap = new Map();
const fieldInputMap = new Map();
const advancedCardMap = new Map();

ALL_LAB_GROUPS.forEach((group) => {
  group.items.forEach((item) => {
    itemIndex.set(item.id, {
      ...item,
      groupId: group.id,
      groupTitle: group.title,
      groupScope: group.scope,
      searchText: [item.label, group.title, group.hint, ...(item.aliases || [])].join(" ").toLowerCase(),
    });
  });
});

const commonGroupsRoot = document.querySelector("#common-groups");
const advancedGroupsRoot = document.querySelector("#advanced-groups");
const advancedCategoryFilters = document.querySelector("#advanced-category-filters");
const advancedPanel = document.querySelector("#advanced-panel");
const advancedBackdrop = document.querySelector("#advanced-backdrop");
const advancedClose = document.querySelector("#advanced-close");
const advancedSearch = document.querySelector("#advanced-search");
const advancedSummary = document.querySelector("#advanced-summary");
const advancedEmpty = document.querySelector("#advanced-empty");

const outputText = document.querySelector("#output-text");
const filledCount = document.querySelector("#filled-count");
const copyButton = document.querySelector("#copy-button");
const clearButton = document.querySelector("#clear-button");
const toast = document.querySelector("#toast");

let activeAdvancedCategory = "all";
let copyResetTimer = null;
let toastTimer = null;
let advancedToggle = null;
let advancedCount = null;

function createFieldRow(item, scope) {
  const row = document.createElement("label");
  row.className = `field-row${scope === "advanced" ? " field-row--advanced" : ""}`;
  row.setAttribute("for", item.id);
  row.dataset.itemId = item.id;
  row.dataset.scope = scope;

  row.innerHTML = `
    <span class="field-row__label">
      <span class="field-row__headline">
        <span class="field-row__name">${item.label}</span>
        <span class="field-row__status" aria-hidden="true">已填</span>
      </span>
      <span class="field-row__unit">單位：${item.unit}</span>
    </span>
    <input
      id="${item.id}"
      name="${item.id}"
      class="field-input"
      type="text"
      inputmode="decimal"
      autocomplete="off"
      spellcheck="false"
      placeholder="${item.placeholder}"
      aria-label="${item.label}"
    />
  `;

  const input = row.querySelector(".field-input");
  fieldRowMap.set(item.id, row);
  fieldInputMap.set(item.id, input);
  return row;
}

function createGroupCard(group) {
  const card = document.createElement("section");
  const isAdvanced = group.scope === "advanced";
  card.className = `group-card${isAdvanced ? " group-card--advanced" : ""}`;
  card.setAttribute("aria-labelledby", `group-title-${group.id}`);
  card.dataset.groupId = group.id;
  card.dataset.scope = group.scope;

  const header = document.createElement("div");
  header.className = "group-card__header";

  const heading = document.createElement("div");
  heading.className = "group-card__heading";
  heading.innerHTML = `
    <h3 id="group-title-${group.id}" class="group-card__title">${group.title}</h3>
  `;

  header.append(heading);

  const fieldList = document.createElement("div");
  fieldList.className = "field-list";

  group.items.forEach((item) => {
    fieldList.appendChild(createFieldRow(item, group.scope));
  });

  if (group.id === "other" && group.scope === "common") {
    fieldList.appendChild(createAdvancedLauncher());
  }

  card.append(header, fieldList);
  return card;
}

function createAdvancedLauncher() {
  const wrapper = document.createElement("div");
  wrapper.className = "advanced-launcher";
  wrapper.innerHTML = `
    <button
      id="advanced-toggle"
      class="advanced-launcher__button"
      type="button"
      aria-expanded="false"
      aria-controls="advanced-panel"
    >
      <span class="advanced-launcher__title">進階檢驗</span>
      <span class="advanced-launcher__caption">更多補充與細項檢驗，點選後展開</span>
      <span class="advanced-launcher__meta">
        <small id="advanced-count">已填 0 項</small>
      </span>
    </button>
  `;

  advancedToggle = wrapper.querySelector("#advanced-toggle");
  advancedCount = wrapper.querySelector("#advanced-count");
  return wrapper;
}

function renderCommonGroups() {
  const fragment = document.createDocumentFragment();

  ALL_LAB_GROUPS.filter((group) => group.scope === "common").forEach((group) => {
    fragment.appendChild(createGroupCard(group));
  });

  commonGroupsRoot.appendChild(fragment);
}

function renderAdvancedGroups() {
  const fragment = document.createDocumentFragment();

  ALL_LAB_GROUPS.filter((group) => group.scope === "advanced").forEach((group) => {
    const card = createGroupCard(group);
    advancedCardMap.set(group.id, card);
    fragment.appendChild(card);
  });

  advancedGroupsRoot.appendChild(fragment);
}

function renderAdvancedCategoryFilters() {
  const categories = [{ id: "all", title: "全部" }, ...ADVANCED_LAB_GROUPS.map((group) => ({ id: group.id, title: group.title }))];
  const fragment = document.createDocumentFragment();

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `filter-chip${category.id === activeAdvancedCategory ? " is-active" : ""}`;
    button.dataset.category = category.id;
    button.textContent = category.title;
    fragment.appendChild(button);
  });

  advancedCategoryFilters.appendChild(fragment);
}

function composeOutput() {
  const entries = [];

  ALL_LAB_GROUPS.forEach((group) => {
    group.items.forEach((item) => {
      const value = state[item.id];

      if (!value) {
        return;
      }

      const segment = item.spaceBeforeUnit
        ? `${item.label} ${value} ${item.unit}`
        : `${item.label} ${value}${item.unit}`;

      entries.push(segment);
    });
  });

  return entries;
}

function resetCopyButton() {
  copyButton.textContent = "複製文字";
  copyButton.classList.remove("button--success");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 1800);
}

function syncGroupStates() {
  let advancedFilled = 0;

  itemIndex.forEach((item, itemId) => {
    if (item.groupScope === "advanced" && state[itemId]) {
      advancedFilled += 1;
    }
  });

  if (advancedCount) {
    advancedCount.textContent = `已填 ${advancedFilled} 項`;
  }

  if (advancedToggle) {
    advancedToggle.classList.toggle("has-values", advancedFilled > 0);
  }
}

function syncFieldStates() {
  fieldRowMap.forEach((row, itemId) => {
    const hasValue = Boolean(state[itemId]);
    row.classList.toggle("is-filled", hasValue);
  });
}

function updateAdvancedFilters() {
  const query = advancedSearch.value.trim().toLowerCase();
  let visibleItemCount = 0;

  ADVANCED_LAB_GROUPS.forEach((group) => {
    const card = advancedCardMap.get(group.id);
    let groupVisibleCount = 0;

    group.items.forEach((item) => {
      const row = fieldRowMap.get(item.id);
      const meta = itemIndex.get(item.id);
      const matchesCategory = activeAdvancedCategory === "all" || activeAdvancedCategory === group.id;
      const matchesSearch = !query || meta.searchText.includes(query);
      const isVisible = matchesCategory && matchesSearch;

      row.hidden = !isVisible;
      if (isVisible) {
        groupVisibleCount += 1;
      }
    });

    card.hidden = groupVisibleCount === 0;
    visibleItemCount += groupVisibleCount;
  });

  advancedEmpty.hidden = visibleItemCount > 0;
  advancedSummary.textContent = query || activeAdvancedCategory !== "all"
    ? `符合條件 ${visibleItemCount} 項，輸入後會同步加入下方輸出區。`
    : `共 ${ADVANCED_LAB_GROUPS.reduce((count, group) => count + group.items.length, 0)} 項進階檢驗，可搜尋補充與細項檢驗。`;
}

function updateOutput() {
  const entries = composeOutput();
  const hasEntries = entries.length > 0;

  filledCount.textContent = `已輸入 ${entries.length} 項`;
  outputText.textContent = hasEntries
    ? entries.join("; ")
    : "請輸入檢驗數值，這裡會自動產生可複製的文字";
  outputText.classList.toggle("is-placeholder", !hasEntries);
  copyButton.disabled = !hasEntries;
  clearButton.disabled = !hasEntries;

  syncFieldStates();
  syncGroupStates();
  updateAdvancedFilters();

  if (!hasEntries) {
    window.clearTimeout(copyResetTimer);
    resetCopyButton();
  }
}

function sanitizeValue(rawValue) {
  return rawValue.trim();
}

function handleInput(event) {
  const { id, value } = event.target;

  if (!itemIndex.has(id)) {
    return;
  }

  const sanitizedValue = sanitizeValue(value);

  if (value !== sanitizedValue) {
    event.target.value = sanitizedValue;
  }

  state[id] = sanitizedValue;

  if (copyButton.classList.contains("button--success")) {
    resetCopyButton();
  }

  updateOutput();
}

async function copyOutput() {
  const text = outputText.textContent;

  if (!text || copyButton.disabled) {
    return;
  }

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const fallbackInput = document.createElement("textarea");
      fallbackInput.value = text;
      fallbackInput.setAttribute("readonly", "true");
      fallbackInput.style.position = "absolute";
      fallbackInput.style.left = "-9999px";
      document.body.appendChild(fallbackInput);
      fallbackInput.select();
      document.execCommand("copy");
      document.body.removeChild(fallbackInput);
    }

    copyButton.textContent = "已複製";
    copyButton.classList.add("button--success");
    showToast("已複製到剪貼簿");

    window.clearTimeout(copyResetTimer);
    copyResetTimer = window.setTimeout(() => {
      resetCopyButton();
    }, 1800);
  } catch (error) {
    console.error("Copy failed", error);
    showToast("複製失敗，請再試一次");
  }
}

function clearAllValues() {
  Object.keys(state).forEach((key) => {
    state[key] = "";
  });

  fieldInputMap.forEach((input) => {
    input.value = "";
  });

  updateOutput();
  fieldInputMap.values().next().value?.focus();
  showToast("已清空全部欄位");
}

function openAdvancedPanel() {
  advancedPanel.classList.add("is-open");
  advancedPanel.setAttribute("aria-hidden", "false");
  advancedToggle?.setAttribute("aria-expanded", "true");
  document.body.classList.add("panel-open");
  window.setTimeout(() => advancedSearch.focus(), 120);
}

function closeAdvancedPanel() {
  advancedPanel.classList.remove("is-open");
  advancedPanel.setAttribute("aria-hidden", "true");
  advancedToggle?.setAttribute("aria-expanded", "false");
  document.body.classList.remove("panel-open");
}

function toggleAdvancedPanel() {
  if (advancedPanel.classList.contains("is-open")) {
    closeAdvancedPanel();
    return;
  }

  openAdvancedPanel();
}

function handleAdvancedFilterClick(event) {
  const target = event.target.closest(".filter-chip");

  if (!target) {
    return;
  }

  activeAdvancedCategory = target.dataset.category;

  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.classList.toggle("is-active", chip.dataset.category === activeAdvancedCategory);
  });

  updateAdvancedFilters();
}

function bindEvents() {
  document.body.addEventListener("input", handleInput);
  copyButton.addEventListener("click", copyOutput);
  clearButton.addEventListener("click", clearAllValues);

  advancedToggle?.addEventListener("click", toggleAdvancedPanel);
  advancedClose.addEventListener("click", closeAdvancedPanel);
  advancedBackdrop.addEventListener("click", closeAdvancedPanel);
  advancedSearch.addEventListener("input", updateAdvancedFilters);
  advancedCategoryFilters.addEventListener("click", handleAdvancedFilterClick);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && advancedPanel.classList.contains("is-open")) {
      closeAdvancedPanel();
    }
  });
}

renderCommonGroups();
renderAdvancedGroups();
renderAdvancedCategoryFilters();
bindEvents();
updateOutput();
