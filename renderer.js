// ========================================
// Green Door Coffee
// espresso/renderer.js
// ========================================

function renderEspresso(resultEl, brew) {
  const cup = CUP_STYLE_LABEL[brew.cupStyle] || { zh: brew.cupStyle, en: brew.cupStyle };

  const preInfusionNote = brew.preInfusion > 0
    ? `如咖啡機冇預浸功能，可略過。<br>If your machine has no pre-infusion, skip this step.`
    : `建議唔用預浸（Turbo 風格）。<br>No pre-infusion recommended (Turbo style).`;

  const pressureNote = `如咖啡機冇壓力調節，可略過。<br>If your machine has no pressure control, skip this.`;

  resultEl.innerHTML = `
    <div class="result-section">
      <div class="section-title">杯型 · Cup Style</div>
      <div class="analysis-highlight">
        ${cup.zh} · ${cup.en}
      </div>
    </div>

    <div class="result-section">
      <div class="section-title">沖煮參數 · Brewing Parameters</div>
      <div class="recipe-grid">

        <div class="recipe-item">
          <h3>粉量 · Dose</h3>
          <p>${brew.dose.toFixed(1)}g</p>
        </div>

        <div class="recipe-item">
          <h3>產出液重 · Yield</h3>
          <p>${brew.yieldG.toFixed(1)}g</p>
        </div>

        <div class="recipe-item">
          <h3>粉液比 · Brew Ratio</h3>
          <p>1:${brew.ratio}</p>
        </div>

        <div class="recipe-item">
          <h3>水溫 · Temperature</h3>
          <p>${brew.temp}°C</p>
        </div>

        <div class="recipe-item">
          <h3>預浸 · Pre-infusion</h3>
          <p>${brew.preInfusion > 0 ? brew.preInfusion + "s" : "略過 · Skip"}</p>
          <p class="note">${preInfusionNote}</p>
        </div>

        <div class="recipe-item">
          <h3>總萃取時間 · Total Time</h3>
          <p>${brew.totalTime}s</p>
          <p class="note">包含預浸時間。<br>Includes pre-infusion.</p>
        </div>

        <div class="recipe-item">
          <h3>壓力 · Pressure</h3>
          <p>${brew.pressure} bar</p>
          <p class="note">${pressureNote}</p>
        </div>

        <div class="recipe-item">
          <h3>流速 · Flow Rate</h3>
          <p>${brew.flowRate} g/s</p>
          <p class="note">液重 ÷ 萃取秒數（扣除預浸）。<br>Yield / extraction time (excl. pre-infusion).</p>
        </div>

      </div>
    </div>

    <div class="result-section">
      <div class="section-title">研磨度提示 · Grind Adjustments</div>
      <div class="analysis">
        <p>
          請根據上述的「總時間」與「流速」自行微調磨豆機。
          <br>
          Adjust your grinder based on the target time and flow rate above.
        </p>
        <div class="analysis-highlight">
          ${brew.flowNote}
        </div>
      </div>
    </div>

    <div class="result-section">
      <div class="section-title">沖煮理念 · Brewing Philosophy</div>
      <div class="analysis">
        <p>
          先固定粉量，再以流速與時間判斷研磨度，避免一次改太多變數。
          <br>
          Fix the dose first, then adjust grind by flow and time — change one variable at a time.
        </p>
      </div>
    </div>
  `;
}