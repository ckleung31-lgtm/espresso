// ========================================
// Green Door Coffee
// espresso/app.js
// ========================================

(function () {

  const cupStyleEl    = document.getElementById("cupStyle");
  const doseInput     = document.getElementById("doseInput");
  const flavorSelect  = document.getElementById("flavorSelect");
  const resultEl      = document.getElementById("result");
  const placeholderEl = document.getElementById("resultPlaceholder");

  const DOSE_MIN = 15;
  const DOSE_MAX = 22;
  const DOSE_DEFAULT = 18.0;

  // 安全地讀取數值（處理逗號、空白、超出範圍）
  function getDose() {
    let raw = String(doseInput.value).replace(",", ".");
    let value = parseFloat(raw);

    if (isNaN(value)) value = DOSE_DEFAULT;

    // Clamp 限制在 15 - 22
    value = Math.min(DOSE_MAX, Math.max(DOSE_MIN, value));
    return Math.round(value * 10) / 10;
  }

  function calculateBrew(recipe, dose, cupStyle, flavor) {
    const yieldG = Math.round(dose * recipe.ratio * 10) / 10;
    return {
      cupStyle,
      flavor,
      dose,
      yieldG,
      ratio: recipe.ratio,
      temp: recipe.temp,
      preInfusion: recipe.preInfusion,
      totalTime: recipe.totalTime,
      pressure: recipe.pressure,
      flowNote: recipe.flowNote,
      flowRate: recipe.totalTime > 0
        ? Math.round((yieldG / recipe.totalTime) * 100) / 100
        : 0
    };
  }

  function update() {
    const cupStyle = cupStyleEl.value;
    const flavor   = flavorSelect.value;
    const dose     = getDose();

    // 注意：呢度絕對唔好寫 doseInput.value = dose.toFixed(1);
    // 否則會干擾手機鍵盤打字。

    const recipe = getEspressoRecipe(cupStyle, flavor);

    if (!recipe) {
      placeholderEl.style.display = "";
      resultEl.innerHTML = "";
      return;
    }

    const brew = calculateBrew(recipe, dose, cupStyle, flavor);
    placeholderEl.style.display = "none";

    if (typeof renderEspresso === "function") {
      renderEspresso(resultEl, brew);
    } else {
      resultEl.textContent = dose + "g → " + brew.yieldG + "g";
    }
  }

  // ======================================
  // EVENT LISTENERS
  // ======================================
  cupStyleEl.addEventListener("change", update);
  flavorSelect.addEventListener("change", update);

  // 1. 打字時：純粹監聽，唔改 value，唔阻止輸入
  doseInput.addEventListener("input", function () {
    if (doseInput.value.trim() !== "") {
      update();
    }
  });

  // 2. 離開輸入框時：先至統一轉做 1 位小數
  doseInput.addEventListener("blur", function () {
    const finalDose = getDose();
    doseInput.value = finalDose.toFixed(1);
    update();
  });

  // 初始化
  doseInput.value = DOSE_DEFAULT.toFixed(1);
  update();

})();