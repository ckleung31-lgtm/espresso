// ========================================
// Green Door Coffee
// espresso/renderer.js
// ========================================

function renderEspresso(resultEl, brew) {

  const cup   = CUP_STYLE_LABEL[brew.cupStyle] || { zh: brew.cupStyle, en: brew.cupStyle };
  const flav  = FLAVOR_LABEL[brew.flavor] || { zh: brew.flavor, en: brew.flavor };

  // 預浸備註
  const preInfusionNote = brew.preInfusion > 0
    ? `如咖啡機冇預浸功能，可略過。<br>If your machine has no pre-infusion, skip this step.`
    : `建議唔用預浸（Turbo 風格）。<br>No pre-infusion recommended (Turbo style).`;

  // 壓力備註
  const pressureNote = `如咖啡機冇壓力調節，可略過。<br>If your machine has no pressure control, skip this.`;

  resultEl.innerHTML = `
    <div class="result-section">
      <div class="section-title">杯型 · Cup Style</div>
      <div class="analysis-highlight">
        ${cup.zh} · ${cup.en}
      </div>
    </div>

    <div class="result-section">
      <div class="section-title">風味意向 · Flavour Intention</div>
      <div class="analysis-highlight">
        ${flav.zh} · ${flav.en}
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
        </div>

        <div class="recipe-item">
          <h3>壓力 · Pressure</h3>
          <p>${brew.pressure} bar</p>
          <p class="note">${pressureNote}</p>
        </div>

        <div class="recipe-item">
          <h3>流量 · Flow Rate</h3>
          <p>${brew.flowRate} ml/s</p>
        </div>

      </div>
    </div>

    <div class="result-section">
      <div class="section-title">研磨度 · Grind</div>
      <div class="analysis">
        <p>
          Espresso 研磨度冇統一標準，請按萃取時間與流速自行調整。
          <br>
          Espresso grind has no universal standard. Adjust by extraction time and flow.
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
          按杯型決定粉液比，按風味意向微調水溫、預浸與時間。
          <br>
          Cup style sets the ratio; flavour intention fine-tunes temperature, pre-infusion and time.
        </p>
        <div class="analysis-highlight">
          先固定粉量，再以流速與時間判斷研磨度，避免一次改太多變數。
          <br>
          Fix the dose first, then adjust grind by flow and time — change one variable at a time.
        </div>
      </div>
    </div>
  `;
}