// ========================================
// Green Door Coffee
// espresso/app.js
// ========================================

(function () {

  const cupStyleEl    = document.getElementById("cupStyle");
  const doseInput     = document.getElementById("doseInput");
  const resultEl      = document.getElementById("result");
  const placeholderEl = document.getElementById("resultPlaceholder");

  const DOSE_MIN = 15;
  const DOSE_MAX = 22;
  const DOSE_DEFAULT = 18.0;

  function getDose() {
    let raw = String(doseInput.value).replace(",", ".");
    let value = parseFloat(raw);

    if (isNaN(value)) value = DOSE_DEFAULT;
    value = Math.min(DOSE_MAX, Math.max(DOSE_MIN, value));
    return Math.round(value * 10) / 10;
  }

  function calculateBrew(recipe, dose, cupStyle) {
    const yieldG = Math.round(dose * recipe.ratio * 10) / 10;

    // 計算萃取流速 g/s（扣除預浸時間）
    const extractionTime = recipe.totalTime - recipe.preInfusion;
    const flowRate = extractionTime > 0
      ? Math.round((yieldG / extractionTime) * 100) / 100
      : 0;

    return {
      cupStyle,
      dose,
      yieldG,
      ratio: recipe.ratio,
      temp: recipe.temp,
      preInfusion: recipe.preInfusion,
      totalTime: recipe.totalTime,
      pressure: recipe.pressure,
      flowNote: recipe.flowNote,
      flowRate
    };
  }

  function update() {
    const cupStyle = cupStyleEl.value;
    const dose     = getDose();

    // 唔干擾打字
    const recipe = getEspressoRecipe(cupStyle);

    if (!recipe) {
      placeholderEl.style.display = "";
      resultEl.innerHTML = "";
      return;
    }

    const brew = calculateBrew(recipe, dose, cupStyle);
    placeholderEl.style.display = "none";

    if (typeof renderEspresso === "function") {
      renderEspresso(resultEl, brew);
    } else {
      resultEl.textContent = dose + "g → " + brew.yieldG + "g";
    }
  }

  cupStyleEl.addEventListener("change", update);

  doseInput.addEventListener("input", function () {
    if (doseInput.value.trim() !== "") {
      update();
    }
  });

  doseInput.addEventListener("blur", function () {
    const finalDose = getDose();
    doseInput.value = finalDose.toFixed(1);
    update();
  });

  doseInput.value = DOSE_DEFAULT.toFixed(1);
  update();

})();