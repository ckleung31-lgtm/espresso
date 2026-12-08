// ========================================
// Green Door Coffee
// espresso/data.js
// ========================================

const ESPRESSO_DATA = {
  ristretto: {
    ratio: 1.5, temp: 93, preInfusion: 3, totalTime: 25, pressure: 9,
    flowNote: "研磨度：Espresso 基準（適合短 shot 及奶啡）。<br>Grind: Espresso baseline (great for short shots & milk)."
  },
  classic: {
    ratio: 2.0, temp: 94, preInfusion: 3, totalTime: 28, pressure: 9,
    flowNote: "研磨度：Espresso 基準。<br>Grind: Espresso baseline."
  },
  allonge: {
    ratio: 2.5, temp: 94, preInfusion: 3, totalTime: 31, pressure: 9,
    flowNote: "研磨度：比 Classic 稍粗少許，以保持水流順暢。<br>Grind: Slightly coarser than Classic for better flow."
  },
  turbo: {
    ratio: 2.0, temp: 96, preInfusion: 0, totalTime: 17, pressure: 6,
    flowNote: "研磨度：比 Allongé 明顯偏粗（接近手沖幼度）。<br>Grind: Noticeably coarser (closer to filter fine)."
  }
};

function getEspressoRecipe(cupStyle) {
  return ESPRESSO_DATA[cupStyle] || null;
}

const CUP_STYLE_LABEL = {
  ristretto: { zh: "Ristretto", en: "Ristretto（1:1.5）" },
  classic:   { zh: "Classic",   en: "Classic（1:2）" },
  allonge:   { zh: "Allongé",   en: "Allongé（1:2.5）" },
  turbo:     { zh: "Turbo",     en: "Turbo（高流速）" }
};