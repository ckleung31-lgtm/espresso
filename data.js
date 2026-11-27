// ========================================
// Green Door Coffee
// espresso/data.js
// 杯型 × 風味意向 → 參數
// ratio：粉液比 1:X；yield = dose × ratio
// preInfusion / totalTime：秒
// pressure：bar（冇壓力調節可略過）
// ========================================

const ESPRESSO_DATA = {

  ristretto: {
    clarity: {
      ratio: 1.5, temp: 93, preInfusion: 3, totalTime: 22, pressure: 9,
      flowNote: "低流速、穩定壓力 · Low flow, stable pressure"
    },
    balanced: {
      ratio: 1.5, temp: 93, preInfusion: 3, totalTime: 25, pressure: 9,
      flowNote: "穩定流速 · Stable flow"
    },
    body: {
      ratio: 1.5, temp: 92, preInfusion: 4, totalTime: 27, pressure: 9,
      flowNote: "稍慢流速、增加質感 · Slightly slower flow for texture"
    },
    funky: {
      ratio: 1.5, temp: 92, preInfusion: 4, totalTime: 27, pressure: 9,
      flowNote: "控制流速、保留發酵香 · Controlled flow to preserve fermentation"
    }
  },

  classic: {
    clarity: {
      ratio: 2.0, temp: 94, preInfusion: 3, totalTime: 27, pressure: 9,
      flowNote: "中流速、明亮果酸 · Medium flow, bright acidity"
    },
    balanced: {
      ratio: 2.0, temp: 93, preInfusion: 3, totalTime: 28, pressure: 9,
      flowNote: "標準流速 · Standard flow"
    },
    body: {
      ratio: 2.0, temp: 92, preInfusion: 4, totalTime: 30, pressure: 9,
      flowNote: "稍慢流速、厚身 · Slightly slower flow for body"
    },
    funky: {
      ratio: 2.0, temp: 92, preInfusion: 4, totalTime: 30, pressure: 9,
      flowNote: "控制流速、保留酒香 · Controlled flow to preserve funk"
    }
  },

  lungo: {
    clarity: {
      ratio: 3.0, temp: 95, preInfusion: 2, totalTime: 33, pressure: 9,
      flowNote: "高溫、稍粗研磨避免苦澀 · Higher temp, slightly coarser to avoid bitterness"
    },
    balanced: {
      ratio: 3.0, temp: 94, preInfusion: 3, totalTime: 34, pressure: 9,
      flowNote: "穩定流速 · Stable flow"
    },
    body: {
      ratio: 3.0, temp: 94, preInfusion: 4, totalTime: 36, pressure: 9,
      flowNote: "稍慢流速補回口感 · Slightly slower flow to recover body"
    },
    funky: {
      ratio: 3.0, temp: 94, preInfusion: 4, totalTime: 36, pressure: 9,
      flowNote: "控制流速、延長尾韻 · Controlled flow for longer finish"
    }
  },

  turbo: {
    clarity: {
      ratio: 2.0, temp: 96, preInfusion: 0, totalTime: 17, pressure: 6,
      flowNote: "高流速、低壓力 · High flow, lower pressure"
    },
    balanced: {
      ratio: 2.0, temp: 95, preInfusion: 0, totalTime: 18, pressure: 6,
      flowNote: "高流速 · High flow"
    },
    body: {
      ratio: 2.0, temp: 94, preInfusion: 0, totalTime: 20, pressure: 6,
      flowNote: "稍慢高流速 · Slightly slower high flow"
    },
    funky: {
      ratio: 2.0, temp: 94, preInfusion: 0, totalTime: 20, pressure: 6,
      flowNote: "高流速、保留發酵香 · High flow preserving funk"
    }
  },

  milk: {
    clarity: {
      ratio: 2.0, temp: 94, preInfusion: 3, totalTime: 28, pressure: 9,
      flowNote: "中流速、奶中仍見果酸 · Medium flow, acidity survives milk"
    },
    balanced: {
      ratio: 2.0, temp: 93, preInfusion: 3, totalTime: 29, pressure: 9,
      flowNote: "標準流速 · Standard flow"
    },
    body: {
      ratio: 2.0, temp: 92, preInfusion: 4, totalTime: 31, pressure: 9,
      flowNote: "稍慢流速、奶中仍厚身 · Slower flow for body through milk"
    },
    funky: {
      ratio: 2.0, temp: 92, preInfusion: 4, totalTime: 31, pressure: 9,
      flowNote: "控制流速、奶中保留酒香 · Controlled flow preserving funk in milk"
    }
  }

};

function getEspressoRecipe(cupStyle, flavor) {
  if (ESPRESSO_DATA[cupStyle] && ESPRESSO_DATA[cupStyle][flavor]) {
    return ESPRESSO_DATA[cupStyle][flavor];
  }
  return null;
}

// 杯型顯示名
const CUP_STYLE_LABEL = {
  ristretto: { zh: "Ristretto", en: "Ristretto（1:1.5）" },
  classic:   { zh: "Classic",   en: "Classic（1:2）" },
  lungo:     { zh: "Lungo",     en: "Lungo（1:3）" },
  turbo:     { zh: "Turbo",     en: "Turbo（高流速）" },
  milk:      { zh: "Milk-based", en: "Milk-based（加奶）" }
};

const FLAVOR_LABEL = {
  clarity:  { zh: "清晰果酸", en: "Bright / Clear Acidity" },
  balanced: { zh: "平衡",     en: "Balanced" },
  body:     { zh: "厚重朱古力", en: "Heavy Body / Chocolate" },
  funky:    { zh: "發酵感",   en: "Funky / Fermentation" }
};