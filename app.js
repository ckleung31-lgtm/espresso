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

  function getDose() {
    let value = parseFloat(doseInput.value);
    if (isNaN(value)) value = DOSE_DEFAULT;
    value = Math.min(DOSE_MAX, Math.max(DOSE_MIN, value));
    // 1 位小數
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
      // 流速 ml/s（以 yield / 總時間估算，預浸時間唔計入注水段）
      flowRate: recipe.totalTime > 0
        ? Math.round((yieldG / recipe.totalTime) * 100) / 100
        : 0
    };
  }

  function update() {
    const cupStyle = cupStyleEl.value;
    const flavor   = flavorSelect.value;
    const dose     = getDose();

    doseInput.value = dose.toFixed(1);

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

  cupStyleEl.addEventListener("change", update);
  flavorSelect.addEventListener("change", update);

  doseInput.addEventListener("input", function () {
    const raw = parseFloat(doseInput.value);
    if (isNaN(raw)) return;
    if (raw < DOSE_MIN || raw > DOSE_MAX) return;
    update();
  });

  doseInput.addEventListener("blur", update);

  doseInput.value = DOSE_DEFAULT.toFixed(1);
  update();

})();