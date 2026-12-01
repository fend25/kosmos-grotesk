(() => {
  const LATIN_PAIRS = ["TA", "TO", "PA", "VA", "KO", "XO", "FA", "AV", "Te", "Vo", "T.", "V."];

  const KERN_SECTIONS = [
    {
      section: "Прописные",
      groups: [
        { id: "T_A", title: "Т + А", cls: "L_T × R_A", d300: -80, d700: -64, pairs: ["ТА"] },
        { id: "T_Decyr", title: "Т + Д / Л", cls: "L_T × R_Decyr", d300: -54, d700: -46, pairs: ["ТД", "ТЛ", "ТЉ"] },
        { id: "T_O", title: "Т + О / С", cls: "L_T × R_O", d300: -32, d700: -28, pairs: ["ТО", "ТС", "ТЄ", "ТФ"] },
        { id: "T_Zecyr", title: "Т + З / Э", cls: "L_T × R_Zecyr", d300: -22, d700: -18, pairs: ["ТЗ", "ТЭ"] },
        { id: "T_Yacyr", title: "Т + Я", cls: "L_T × R_Yacyr", d300: -30, d700: -26, pairs: ["ТЯ"] },
        { id: "G_A", title: "Г + А", cls: "L_Gecyr × R_A", d300: -64, d700: -54, pairs: ["ГА", "ҐА", "ЃА"] },
        { id: "G_Decyr", title: "Г + Д / Л", cls: "L_Gecyr × R_Decyr", d300: -48, d700: -40, pairs: ["ГД", "ГЛ", "ҐД"] },
        { id: "G_O", title: "Г + О / С", cls: "L_Gecyr × R_O", d300: -26, d700: -22, pairs: ["ГО", "ГС", "ГЄ", "ГФ"] },
        { id: "P_A", title: "Р + А", cls: "L_P × R_A", d300: -58, d700: -54, pairs: ["РА"] },
        { id: "P_Decyr", title: "Р + Д / Л", cls: "L_P × R_Decyr", d300: -40, d700: -36, pairs: ["РД", "РЛ"] },
        { id: "U_A", title: "У + А", cls: "L_Ucyr × R_A", d300: -68, d700: -60, pairs: ["УА", "ЎА"] },
        { id: "U_Decyr", title: "У + Д / Л", cls: "L_Ucyr × R_Decyr", d300: -50, d700: -44, pairs: ["УД", "УЛ", "ЎД"] },
        { id: "U_O", title: "У + О / С", cls: "L_Ucyr × R_O", d300: -24, d700: -22, pairs: ["УО", "УС", "УЄ", "УФ"] },
        { id: "A_T", title: "А + Т / Ъ", cls: "L_A × R_T", d300: -80, d700: -64, pairs: ["АТ", "АЪ", "АЂ", "АЋ"] },
        { id: "A_Ucyr", title: "А + У", cls: "L_A × R_Ucyr", d300: -56, d700: -48, pairs: ["АУ", "АЎ"] },
        { id: "A_Checyr", title: "А + Ч", cls: "L_A × R_Checyr", d300: -36, d700: -30, pairs: ["АЧ"] },
        { id: "O_T", title: "О / Ф / Ю + Т", cls: "L_O × R_T", d300: -32, d700: -28, pairs: ["ОТ", "ФТ", "ЭТ", "ЮТ"] },
        { id: "O_Ucyr", title: "О / Ф / Ю + У", cls: "L_O × R_Ucyr", d300: -24, d700: -22, pairs: ["ОУ", "ФУ", "ЮУ"] },
        { id: "O_Serif", title: "О / Ю + В / Б", cls: "L_O × R_Serif", d300: -26, d700: -22, pairs: ["ОВ", "ОБ", "ФВ", "ЮВ"] },
        { id: "O_Zhecyr", title: "О / Ю + Ж", cls: "L_O × R_Zhecyr", d300: -22, d700: -22, pairs: ["ОЖ", "ФЖ", "ЮЖ"] },
        { id: "K_O", title: "К / Ж + О / С", cls: "L_K × R_O", d300: -30, d700: -30, pairs: ["КО", "ЖО", "КС", "ЖС"] },
        { id: "X_O", title: "Х + О / С", cls: "L_X × R_O", d300: -24, d700: -24, pairs: ["ХО", "ХС", "ХЄ", "ХФ"] },
        { id: "Decyr_T", title: "Д / Ц / Щ + Т", cls: "L_Decyr × R_T", d300: -58, d700: -50, pairs: ["ДТ", "ЦТ", "ЩТ"] },
        { id: "Decyr_Ucyr", title: "Д / Ц / Щ + У", cls: "L_Decyr × R_Ucyr", d300: -48, d700: -42, pairs: ["ДУ", "ЦУ", "ЩУ"] },
        { id: "Decyr_O", title: "Д / Ц / Щ + О", cls: "L_Decyr × R_O", d300: -16, d700: -14, pairs: ["ДО", "ЦО", "ЩО", "ДС"] },
        { id: "Soft_T", title: "Ь / Ъ + Т", cls: "L_Softcyr × R_T", d300: -44, d700: -58, pairs: ["ЬТ", "ЪТ", "ЉТ", "ЊТ"] },
        { id: "Soft_Ucyr", title: "Ь / Љ + У", cls: "L_Softcyr × R_Ucyr", d300: -36, d700: -46, pairs: ["ЬУ", "ЉУ", "ЊУ"] },
        { id: "B_A", title: "В / Б / З + А", cls: "L_B × R_A", d300: -4, d700: -6, pairs: ["ВА", "БА", "ЗА", "ЅА"] },
        { id: "B_Ucyr", title: "В / Б / З + У", cls: "L_B × R_Ucyr", d300: -18, d700: -14, pairs: ["ВУ", "БУ", "ЗУ"] }
      ]
    },
    {
      section: "Прописная + строчная",
      groups: [
        { id: "T_o", title: "Т + о / е / с", cls: "L_T × R_o", d300: -103, d700: -94, pairs: ["То", "Те", "Тс", "Тё", "Тф"] },
        { id: "T_a", title: "Т + а", cls: "L_T × R_a", d300: -88, d700: -86, pairs: ["Та"] },
        { id: "T_decyr", title: "Т + д / л", cls: "L_T × R_decyr", d300: -84, d700: -74, pairs: ["Тд", "Тл", "Тљ"] },
        { id: "T_n", title: "Т + н / п / и / р", cls: "L_T × R_n", d300: -79, d700: -68, pairs: ["Тн", "Тп", "Ти", "Тр", "Тв", "Тш"] },
        { id: "T_u", title: "Т + у", cls: "L_T × R_u", d300: -79, d700: -72, pairs: ["Ту", "Тў"] },
        { id: "T_zecyr", title: "Т + з / э", cls: "L_T × R_zecyr", d300: -84, d700: -74, pairs: ["Тз", "Тэ"] },
        { id: "T_zhecyr", title: "Т + ж", cls: "L_T × R_zhecyr", d300: -72, d700: -64, pairs: ["Тж"] },
        { id: "T_tecyr", title: "Т + т / ъ", cls: "L_T × R_tecyr", d300: -64, d700: -58, pairs: ["Тт", "Тъ"] },
        { id: "T_yacyr", title: "Т + я", cls: "L_T × R_yacyr", d300: -76, d700: -68, pairs: ["Тя"] },
        { id: "G_o", title: "Г + о / е / с", cls: "L_Gecyr × R_o", d300: -64, d700: -54, pairs: ["Го", "Ге", "Гс", "Гё", "Ґо"] },
        { id: "G_a", title: "Г + а", cls: "L_Gecyr × R_a", d300: -56, d700: -48, pairs: ["Га", "Ґа"] },
        { id: "G_decyr", title: "Г + д / л", cls: "L_Gecyr × R_decyr", d300: -60, d700: -50, pairs: ["Гд", "Гл", "Ґд"] },
        { id: "G_n", title: "Г + н / п / и / р", cls: "L_Gecyr × R_n", d300: -42, d700: -36, pairs: ["Гн", "Гп", "Ги", "Гр", "Гв"] },
        { id: "G_u", title: "Г + у", cls: "L_Gecyr × R_u", d300: -50, d700: -42, pairs: ["Гу", "Гў"] },
        { id: "U_o", title: "У + о / е / с", cls: "L_Ucyr × R_o", d300: -58, d700: -50, pairs: ["Уо", "Уе", "Ус", "Ўо"] },
        { id: "U_a", title: "У + а", cls: "L_Ucyr × R_a", d300: -54, d700: -48, pairs: ["Уа", "Ўа"] },
        { id: "U_decyr", title: "У + д / л", cls: "L_Ucyr × R_decyr", d300: -54, d700: -46, pairs: ["Уд", "Ул"] },
        { id: "P_o", title: "Р + о / е / с", cls: "L_P × R_o", d300: -18, d700: -12, pairs: ["Ро", "Ре", "Рс"] },
        { id: "P_decyr", title: "Р + д / л", cls: "L_P × R_decyr", d300: -24, d700: -20, pairs: ["Рд", "Рл"] },
        { id: "K_o", title: "К / Ж + о / е", cls: "L_K × R_o", d300: -23, d700: -14, pairs: ["Ко", "Жо", "Ке", "Же", "Кс"] }
      ]
    },
    {
      section: "Строчные",
      groups: [
        { id: "g_o", title: "г + о / е / с", cls: "L_gecyr × R_o", d300: -26, d700: -22, pairs: ["го", "ге", "гс", "ґо"] },
        { id: "g_a", title: "г + а", cls: "L_gecyr × R_a", d300: -22, d700: -18, pairs: ["га", "ґа"] },
        { id: "g_decyr", title: "г + д / л", cls: "L_gecyr × R_decyr", d300: -28, d700: -24, pairs: ["гд", "гл"] },
        { id: "t_o", title: "т + о / е / с", cls: "L_tecyr × R_o", d300: -20, d700: -18, pairs: ["то", "те", "тс"] },
        { id: "t_a", title: "т + а", cls: "L_tecyr × R_a", d300: -16, d700: -14, pairs: ["та"] },
        { id: "t_decyr", title: "т + д / л", cls: "L_tecyr × R_decyr", d300: -24, d700: -20, pairs: ["тд", "тл"] },
        { id: "o_x", title: "о / е / с + х", cls: "L_o × R_x", d300: -33, d700: -32, pairs: ["ох", "ех", "сх", "вх", "рх"] },
        { id: "o_zhecyr", title: "о / е / с + ж", cls: "L_o × R_zhecyr", d300: -22, d700: -24, pairs: ["ож", "еж", "сж", "вж", "рж"] },
        { id: "o_tecyr", title: "о / е / с + т", cls: "L_o × R_tecyr", d300: -18, d700: -16, pairs: ["от", "ет", "ст", "вт", "рт"] },
        { id: "o_checyr", title: "о / е / с + ч", cls: "L_o × R_checyr", d300: -14, d700: -12, pairs: ["оч", "еч", "сч", "вч", "рч"] },
        { id: "k_o", title: "к / ж + о / е", cls: "L_k × R_o", d300: -25, d700: -30, pairs: ["ко", "жо", "ке", "же", "кс"] },
        { id: "d_tecyr", title: "д / ц / щ + т", cls: "L_decyr × R_tecyr", d300: -26, d700: -22, pairs: ["дт", "цт", "щт"] }
      ]
    },
    {
      section: "Пунктуация, кавычки и тире",
      groups: [
        { id: "guil_A", title: "« + А", cls: "L_guillemet × R_A", d300: -34, d700: -28, pairs: ["«А"] },
        { id: "guil_T", title: "« + Т / У", cls: "L_guillemet × R_T", d300: -24, d700: -20, pairs: ["«Т", "«Ъ"] },
        { id: "T_guil", title: "Т + »", cls: "L_T × R_guillemet", d300: -44, d700: -38, pairs: ["Т»"] },
        { id: "G_guil", title: "Г + »", cls: "L_Gecyr × R_guillemet", d300: -38, d700: -32, pairs: ["Г»", "Ґ»"] },
        { id: "T_per", title: "Т + . / ,", cls: "L_T × R_period", d300: -96, d700: -96, pairs: ["Т.", "Т,"] },
        { id: "G_per", title: "Г + . / ,", cls: "L_Gecyr × R_period", d300: -88, d700: -84, pairs: ["Г.", "Г,", "Ґ."] },
        { id: "P_per", title: "Р + . / ,", cls: "L_P × R_period", d300: -114, d700: -98, pairs: ["Р.", "Р,"] },
        { id: "U_per", title: "У + . / ,", cls: "L_Ucyr × R_period", d300: -86, d700: -78, pairs: ["У.", "У,"] },
        { id: "G_hyp", title: "Г + — / -", cls: "L_Gecyr × R_hyphen", d300: -64, d700: -54, pairs: ["Г—", "Г-"] },
        { id: "hyp_T", title: "— / - + Т", cls: "L_hyphen × R_T", d300: -87, d700: -76, pairs: ["—Т", "-Т"] },
        { id: "hyp_U", title: "— / - + У", cls: "L_hyphen × R_Ucyr", d300: -64, d700: -54, pairs: ["—У", "-У"] }
      ]
    },
    {
      section: "Украинские Ї / ї (раздвижка точек диерезиса)",
      groups: [
        { id: "Iwide_Iwide", title: "Ї + Ї", cls: "L_Iwide × R_Iwide", d300: 109, d700: 140, pairs: ["ЇЇ"] },
        { id: "iwide_iwide", title: "ї + ї", cls: "L_iwide × R_iwide", d300: 92, d700: 148, pairs: ["її"] },
        { id: "T_iwide", title: "Т + ї", cls: "L_T × R_iwide", d300: 44, d700: 66, pairs: ["Тї"] },
        { id: "G_iwide", title: "Г / Ґ + ї", cls: "L_Gecyr × R_iwide", d300: 38, d700: 64, pairs: ["Гї", "Ґї", "Ѓї"] },
        { id: "U_iwide", title: "У / Ў + ї", cls: "L_Ucyr × R_iwide", d300: 38, d700: 58, pairs: ["Уї", "Ўї"] },
        { id: "B_iwide", title: "В / Б / З + ї", cls: "L_B × R_iwide", d300: 37, d700: 18, pairs: ["Вї", "Бї", "Зї"] },
        { id: "E_iwide", title: "Е + ї", cls: "L_E × R_iwide", d300: 25, d700: 52, pairs: ["Еї"] },
        { id: "H_iwide", title: "Н / І / П + ї", cls: "L_H × R_iwide", d300: 24, d700: 34, pairs: ["Нї", "Ії", "Пї", "Мї"] },
        { id: "K_iwide", title: "К / Ж + ї", cls: "L_K × R_iwide", d300: 22, d700: 40, pairs: ["Кї", "Жї"] },
        { id: "C_iwide", title: "С / Є + ї", cls: "L_C × R_iwide", d300: 14, d700: 28, pairs: ["Сї", "Єї"] },
        { id: "i_iwide", title: "і + ї", cls: "L_i × R_iwide", d300: 22, d700: 52, pairs: ["ії", "јї"] },
        { id: "iwide_i", title: "ї + і", cls: "L_iwide × R_i", d300: 7, d700: 52, pairs: ["їі", "їј"] },
        { id: "iwide_l", title: "ї + б / ђ / ћ", cls: "L_iwide × R_l", d300: 17, d700: 34, pairs: ["їб", "їђ", "їћ"] },
        { id: "par_Iwide", title: "( + Ї", cls: "parenleft × R_Iwide", d300: 32, d700: 56, pairs: ["(Ї"] },
        { id: "Iwide_par", title: "Ї + )", cls: "L_Iwide × parenright", d300: 32, d700: 56, pairs: ["Ї)"] },
        { id: "par_iwide", title: "( + ї", cls: "parenleft × R_iwide", d300: 45, d700: 80, pairs: ["(ї"] },
        { id: "iwide_par", title: "ї + )", cls: "L_iwide × parenright", d300: 45, d700: 80, pairs: ["ї)"] }
      ]
    }
  ];

  const ALL_GROUPS = KERN_SECTIONS.flatMap((s) => s.groups).map((g) => ({
    ...g,
    base300: g.d300,
    base700: g.d700,
    cur300: g.d300,
    cur700: g.d700,
    refs: null
  }));
  const GROUP_BY_ID = new Map(ALL_GROUPS.map((g) => [g.id, g]));

  const state = {
    mode: "before", // 'before' | 'after' | 'overlay'
    wght: 700,
    features: new Set(),
    microZoom: 12,
    localSs05: true,
    localSalt: true,
    customGridText: "бЙЁру",
    customPair: "Гд"
  };

  // Offscreen canvas for exact 1000-UPM advance width & kerning measurements
  const measureCanvas = document.createElement("canvas");
  const ctx = measureCanvas.getContext("2d");

  const dom = {
    fontStatus: document.getElementById("fontStatus"),
    modeSwitch: document.getElementById("modeSwitch"),
    weightSlider: document.getElementById("weightSlider"),
    weightValue: document.getElementById("weightValue"),
    weightPresets: document.getElementById("weightPresets"),
    reloadAfterBtn: document.getElementById("reloadAfterBtn"),
    featureBar: document.getElementById("featureBar"),
    legendCyan: document.getElementById("legendCyan"),
    legendCoral: document.getElementById("legendCoral"),
    statBV: document.getElementById("statBV"),
    microZoom: document.getElementById("microZoom"),
    localSs05: document.getElementById("localSs05"),
    localSalt: document.getElementById("localSalt"),
    customGridInput: document.getElementById("customGridInput"),
    svgBV: document.getElementById("svgBV"),
    svgMicro: document.getElementById("svgMicro"),
    svgAcute: document.getElementById("svgAcute"),
    svgSs05: document.getElementById("svgSs05"),
    svgSalt: document.getElementById("svgSalt"),
    svgCustom: document.getElementById("svgCustom"),
    lhBeforeBox: document.getElementById("lhBeforeBox"),
    lhAfterBox: document.getElementById("lhAfterBox"),
    lhTargetBox: document.getElementById("lhTargetBox"),
    lhBeforeStat: document.getElementById("lhBeforeStat"),
    lhAfterStat: document.getElementById("lhAfterStat"),
    lhTargetStat: document.getElementById("lhTargetStat"),
    kernBuildHint: document.getElementById("kernBuildHint"),
    kernGridLatin: document.getElementById("kernGridLatin"),
    kernWorkbench: document.getElementById("kernWorkbench"),
    copyKernDiffBtn: document.getElementById("copyKernDiffBtn"),
    resetKernSlidersBtn: document.getElementById("resetKernSlidersBtn"),
    customPairInput: document.getElementById("customPairInput"),
    customPairStat: document.getElementById("customPairStat"),
    activeFeaturesReadout: document.getElementById("activeFeaturesReadout"),
    specimenHeadline: document.getElementById("specimenHeadline"),
    specimenHeadlineMirror: document.getElementById("specimenHeadlineMirror"),
    specimenBody: document.getElementById("specimenBody"),
    specimenBodyMirror: document.getElementById("specimenBodyMirror")
  };

  function escapeXml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatFeatureSettings(extraFeature = null) {
    const set = new Set(state.features);
    if (extraFeature) set.add(extraFeature);
    if (set.size === 0) return "normal";
    return Array.from(set)
      .map((tag) => `"${tag}" 1`)
      .join(", ");
  }

  function activeFamily() {
    return state.mode === "after" ? "KosmosAfter" : "KosmosBefore";
  }

  function measureAdvanceUPM(text, family) {
    if (!text) return 0;
    ctx.fontKerning = "normal";
    ctx.font = `${state.wght} 1000px "${family}"`;
    return Math.round(ctx.measureText(text).width);
  }

  function measureLeftBearingUPM(char, family) {
    ctx.font = `${state.wght} 1000px "${family}"`;
    const m = ctx.measureText(char);
    const raw = -m.actualBoundingBoxLeft;
    if (Number.isFinite(raw) && raw > 5 && raw < 300) {
      return Math.round(raw);
    }
    return 80;
  }

  function avarFactor(wght) {
    const w = Math.min(700, Math.max(300, Number(wght) || 400));
    if (w <= 300) return 0;
    if (w <= 400) return ((w - 300) / 100) * 0.29;
    if (w <= 500) return 0.29 + ((w - 400) / 100) * 0.36;
    return 0.65 + ((w - 500) / 200) * 0.35;
  }

  function interpKern(k300, k700, wght = state.wght) {
    const v = Math.round(k300 + avarFactor(wght) * (k700 - k300));
    return Object.is(v, -0) ? 0 : v;
  }

  function measureKerningUPM(str, family, wght = state.wght) {
    const chars = Array.from(str);
    if (chars.length < 2) return 0;
    ctx.fontKerning = "normal";
    ctx.font = `${wght} 1000px "${family}"`;
    const full = ctx.measureText(str).width;
    let sum = 0;
    for (const ch of chars) {
      sum += ctx.measureText(ch).width;
    }
    const diff = Math.round(full - sum);
    return Object.is(diff, -0) ? 0 : diff;
  }

  // Standard 1000-UPM Millimeter Grid SVG builder
  function renderMillimeterSvg({
    xMin = -155,
    width = 1160,
    glyphItems = [],
    advanceMarkers = [],
    showTypoTarget = false,
    extraFeature = null
  }) {
    const yMin = -1030;
    const height = 1360;
    const xMax = xMin + width;
    const yMax = yMin + height;
    const xHeight = Math.round(486 + ((state.wght - 300) / 400) * 10);
    const feaCss = formatFeatureSettings(extraFeature);

    const lines = [];

    // Vertical grid lines (every 50 / 100 UPM)
    const startX = Math.ceil(xMin / 50) * 50;
    for (let x = startX; x <= xMax; x += 50) {
      if (x < 0) continue;
      const isOrigin = x === 0;
      const isMajor = x % 100 === 0;
      const stroke = isOrigin ? "#3b4961" : isMajor ? "#1f2735" : "#151b25";
      lines.push(
        `<line x1="${x}" y1="${yMin}" x2="${x}" y2="${yMax}" stroke="${stroke}" stroke-width="1" vector-effect="non-scaling-stroke"/>`
      );
    }

    // Horizontal grid lines (every 50 / 100 UPM in font coordinates)
    for (let yf = -300; yf <= 1000; yf += 50) {
      const ys = -yf;
      const isMajor = yf % 100 === 0;
      const stroke = isMajor ? "#1f2735" : "#151b25";
      lines.push(
        `<line x1="0" y1="${ys}" x2="${xMax}" y2="${ys}" stroke="${stroke}" stroke-width="1" vector-effect="non-scaling-stroke"/>`
      );
    }

    // Key metric lines
    const metrics = [
      { yf: 700, label: "700", stroke: showTypoTarget ? "rgba(251,113,133,0.65)" : "#334155", dash: showTypoTarget ? "5 3" : "" },
      { yf: xHeight, label: String(xHeight), stroke: "#2b3648", dash: "2 3" },
      { yf: 0, label: "0", stroke: "#4b5b76", dash: "" },
      { yf: -214, label: "-214", stroke: showTypoTarget ? "rgba(251,113,133,0.65)" : "#334155", dash: showTypoTarget ? "5 3" : "" }
    ];

    if (showTypoTarget) {
      metrics.unshift({ yf: 984, label: "984", stroke: "rgba(56,189,248,0.65)", dash: "5 3" });
      metrics.push({ yf: -292, label: "-292", stroke: "rgba(56,189,248,0.65)", dash: "5 3" });
    }

    for (const m of metrics) {
      const ys = -m.yf;
      const dashAttr = m.dash ? ` stroke-dasharray="${m.dash}"` : "";
      lines.push(
        `<line x1="-18" y1="${ys}" x2="${xMax}" y2="${ys}" stroke="${m.stroke}" stroke-width="1" vector-effect="non-scaling-stroke"${dashAttr}/>`,
        `<text x="-28" y="${ys + 22}" text-anchor="end" fill="#6d7c94" font-family="ui-monospace, Menlo, monospace" font-size="68">${m.label}</text>`
      );
    }

    // Advance-width vertical markers
    for (const adv of advanceMarkers) {
      lines.push(
        `<line x1="${adv.x}" y1="-760" x2="${adv.x}" y2="230" stroke="${adv.color}" stroke-width="1" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/>`
      );
    }

    // Glyph layers
    const texts = glyphItems.map((item) => {
      const style = [
        `font-family: '${item.family}', sans-serif`,
        `font-weight: ${state.wght}`,
        `font-variation-settings: 'wght' ${state.wght}`,
        `font-feature-settings: ${feaCss}`
      ].join("; ");
      return `<text class="svg-glyph ${item.cls}" x="${item.x}" y="0" font-size="1000" style="${style}">${escapeXml(item.text)}</text>`;
    });

    return `<svg viewBox="${xMin} ${yMin} ${width} ${height}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      ${lines.join("")}
      ${texts.join("")}
    </svg>`;
  }

  // High-zoom Microscope SVG on bottom-left stem corner (stemX, 0)
  function renderMicroscopeSvg() {
    const fam = activeFamily();
    const stemX = measureLeftBearingUPM("B", fam);
    const vHeight = state.microZoom === 24 ? 28 : 56;
    const vWidth = Math.round(vHeight * 1.85);
    const xMin = stemX - Math.round(vWidth * 0.38);
    const yMin = -Math.round(vHeight * 0.68);
    const xMax = xMin + vWidth;
    const yMax = yMin + vHeight;
    const feaCss = formatFeatureSettings();

    const lines = [];

    // 1-UPM vernier grid + 5-UPM + 10-UPM lines
    for (let x = Math.floor(xMin); x <= Math.ceil(xMax); x += 1) {
      const is10 = x % 10 === 0;
      const is5 = x % 5 === 0;
      const stroke = is10 ? "#283346" : is5 ? "#1b2331" : "#121721";
      lines.push(
        `<line x1="${x}" y1="${yMin}" x2="${x}" y2="${yMax}" stroke="${stroke}" stroke-width="1" vector-effect="non-scaling-stroke"/>`
      );
    }

    for (let yf = Math.floor(-yMax); yf <= Math.ceil(-yMin); yf += 1) {
      const ys = -yf;
      const isZero = yf === 0;
      const is10 = yf % 10 === 0;
      const is5 = yf % 5 === 0;
      const stroke = isZero ? "#4f6280" : is10 ? "#283346" : is5 ? "#1b2331" : "#121721";
      lines.push(
        `<line x1="${xMin}" y1="${ys}" x2="${xMax}" y2="${ys}" stroke="${stroke}" stroke-width="1" vector-effect="non-scaling-stroke"/>`
      );
    }

    // Highlight y = -1 line (where Bold В drops to)
    lines.push(
      `<line x1="${xMin}" y1="1" x2="${xMax}" y2="1" stroke="rgba(251,113,133,0.4)" stroke-dasharray="3 3" stroke-width="1" vector-effect="non-scaling-stroke"/>`
    );

    const layers =
      state.mode === "overlay"
        ? [
            { text: "В", family: "KosmosBefore", cls: "svg-layer-coral" },
            { text: "В", family: "KosmosAfter", cls: "svg-layer-cyan" }
          ]
        : [
            { text: "B", family: fam, cls: "svg-layer-cyan" },
            { text: "В", family: fam, cls: "svg-layer-coral" }
          ];

    const texts = layers.map((item) => {
      const style = [
        `font-family: '${item.family}', sans-serif`,
        `font-weight: ${state.wght}`,
        `font-variation-settings: 'wght' ${state.wght}`,
        `font-feature-settings: ${feaCss}`
      ].join("; ");
      return `<text class="svg-glyph ${item.cls}" x="0" y="0" font-size="1000" style="${style}">${item.text}</text>`;
    });

    const labelScale = vHeight / 192;
    const badge = `<g transform="translate(${xMin + vWidth * 0.03}, ${yMax - vHeight * 0.08}) scale(${labelScale})">
      <text x="0" y="0" fill="#8b9bb4" font-family="ui-monospace, Menlo, monospace" font-size="11">сетка: 1 / 5 / 10 UPM · y=0 базовая · x≈${stemX}</text>
    </g>`;

    return `<svg viewBox="${xMin} ${yMin} ${vWidth} ${vHeight}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      ${lines.join("")}
      ${texts.join("")}
      ${badge}
    </svg>`;
  }

  function renderAllSvgs() {
    const fam = activeFamily();
    const isOverlay = state.mode === "overlay";

    // Update top legend according to mode
    if (isOverlay) {
      dom.legendCyan.textContent = "After (after.woff2)";
      dom.legendCoral.textContent = "Before (before.woff2)";
    } else {
      dom.legendCyan.textContent = "Латиница (эталон)";
      dom.legendCoral.textContent = "Кириллица (тест)";
    }

    // 1. B vs В full glyph
    const wB = measureAdvanceUPM("B", fam);
    const wV = measureAdvanceUPM("В", fam);
    dom.statBV.textContent = isOverlay
      ? `В: ${measureAdvanceUPM("В", "KosmosBefore")} → ${measureAdvanceUPM("В", "KosmosAfter")}`
      : `w(B)=${wB} · w(В)=${wV}`;

    dom.svgBV.innerHTML = renderMillimeterSvg({
      xMin: -155,
      width: 1020,
      advanceMarkers: isOverlay
        ? [
            { x: measureAdvanceUPM("В", "KosmosBefore"), color: "rgba(251,113,133,0.6)" },
            { x: measureAdvanceUPM("В", "KosmosAfter"), color: "rgba(56,189,248,0.6)" }
          ]
        : [
            { x: wB, color: "rgba(56,189,248,0.55)" },
            { x: wV, color: "rgba(251,113,133,0.55)" }
          ],
      glyphItems: isOverlay
        ? [
            { text: "В", x: 0, family: "KosmosBefore", cls: "svg-layer-coral" },
            { text: "В", x: 0, family: "KosmosAfter", cls: "svg-layer-cyan" }
          ]
        : [
            { text: "B", x: 0, family: fam, cls: "svg-layer-cyan" },
            { text: "В", x: 0, family: fam, cls: "svg-layer-coral" }
          ]
    });

    // 2. Microscope
    dom.svgMicro.innerHTML = renderMicroscopeSvg();

    // 3. Uppercase Acute: A\u0301 vs А\u0301 О\u0301
    dom.svgAcute.innerHTML = renderMillimeterSvg({
      xMin: -155,
      width: 2450,
      showTypoTarget: true,
      glyphItems: isOverlay
        ? [
            { text: "А\u0301", x: 40, family: "KosmosBefore", cls: "svg-layer-coral" },
            { text: "А\u0301", x: 40, family: "KosmosAfter", cls: "svg-layer-cyan" },
            { text: "О\u0301", x: 820, family: "KosmosBefore", cls: "svg-layer-coral" },
            { text: "О\u0301", x: 820, family: "KosmosAfter", cls: "svg-layer-cyan" },
            { text: "Е\u0301", x: 1620, family: "KosmosBefore", cls: "svg-layer-coral" },
            { text: "Е\u0301", x: 1620, family: "KosmosAfter", cls: "svg-layer-cyan" }
          ]
        : [
            { text: "A\u0301", x: 40, family: fam, cls: "svg-layer-cyan" },
            { text: "А\u0301", x: 820, family: fam, cls: "svg-layer-coral" },
            { text: "О\u0301", x: 1600, family: fam, cls: "svg-layer-coral" }
          ]
    });

    // 4. ss05: I vs І Ї
    dom.svgSs05.innerHTML = renderMillimeterSvg({
      xMin: -155,
      width: 1750,
      extraFeature: state.localSs05 ? "ss05" : null,
      glyphItems: isOverlay
        ? [
            { text: "I", x: 80, family: "KosmosAfter", cls: "svg-layer-single" },
            { text: "І", x: 620, family: "KosmosBefore", cls: "svg-layer-coral" },
            { text: "І", x: 620, family: "KosmosAfter", cls: "svg-layer-cyan" },
            { text: "Ї", x: 1120, family: "KosmosBefore", cls: "svg-layer-coral" },
            { text: "Ї", x: 1120, family: "KosmosAfter", cls: "svg-layer-cyan" }
          ]
        : [
            { text: "I", x: 80, family: fam, cls: "svg-layer-cyan" },
            { text: "І", x: 620, family: fam, cls: "svg-layer-coral" },
            { text: "Ї", x: 1120, family: fam, cls: "svg-layer-coral" }
          ]
    });

    // 5. salt: a vs а
    dom.svgSalt.innerHTML = renderMillimeterSvg({
      xMin: -155,
      width: 1680,
      extraFeature: state.localSalt ? "salt" : null,
      glyphItems: isOverlay
        ? [
            { text: "a", x: 80, family: "KosmosAfter", cls: "svg-layer-single" },
            { text: "а", x: 820, family: "KosmosBefore", cls: "svg-layer-coral" },
            { text: "а", x: 820, family: "KosmosAfter", cls: "svg-layer-cyan" }
          ]
        : [
            { text: "a", x: 80, family: fam, cls: "svg-layer-cyan" },
            { text: "а", x: 820, family: fam, cls: "svg-layer-coral" }
          ]
    });

    // 6. Custom string + ascender/descender envelope
    const txt = state.customGridText || "бЙЁру";
    const estWidth = Math.max(1200, measureAdvanceUPM(txt, fam) + 260);
    dom.svgCustom.innerHTML = renderMillimeterSvg({
      xMin: -155,
      width: estWidth,
      showTypoTarget: true,
      glyphItems: isOverlay
        ? [
            { text: txt, x: 20, family: "KosmosBefore", cls: "svg-layer-coral" },
            { text: txt, x: 20, family: "KosmosAfter", cls: "svg-layer-cyan" }
          ]
        : [{ text: txt, x: 20, family: fam, cls: "svg-layer-single" }]
    });
  }

  function updateLineHeightReadouts() {
    const measureBox = (el) => {
      const cs = getComputedStyle(el);
      const borders = (parseFloat(cs.borderTopWidth) || 0) + (parseFloat(cs.borderBottomWidth) || 0);
      const h = el.getBoundingClientRect().height - borders;
      const fs = parseFloat(cs.fontSize) || 28;
      const linePx = h / 2;
      const ratio = (linePx / fs).toFixed(3);
      return `${linePx.toFixed(1)}px (${ratio}em)`;
    };
    dom.lhBeforeStat.textContent = measureBox(dom.lhBeforeBox);
    dom.lhAfterStat.textContent = measureBox(dom.lhAfterBox);
    dom.lhTargetStat.textContent = measureBox(dom.lhTargetBox);
  }

  function buildKerningTile(pair) {
    const kBefore = measureKerningUPM(pair, "KosmosBefore");
    const kAfter = measureKerningUPM(pair, "KosmosAfter");

    let label = "";
    let statusCls = "";
    if (state.mode === "overlay") {
      if (kBefore !== kAfter) {
        label = `${kBefore} → ${kAfter}`;
        statusCls = "is-diff";
      } else {
        label = `${kAfter}`;
        statusCls = kAfter !== 0 ? "is-kerned" : "";
      }
    } else {
      const val = state.mode === "after" ? kAfter : kBefore;
      label = `${val}`;
      statusCls = val !== 0 ? "is-kerned" : "";
    }

    return `<div class="kern-tile">
      <div class="overlay-stack kern-pair-view">
        <span class="layer-before font-before">${escapeXml(pair)}</span>
        <span class="layer-after font-after">${escapeXml(pair)}</span>
      </div>
      <span class="kern-val ${statusCls}">${label}</span>
    </div>`;
  }

  function buildLivePairHtml(pair, extraCls = "") {
    const chars = Array.from(pair);
    const c1 = escapeXml(chars[0] || "");
    const c2 = escapeXml(chars.slice(1).join(""));
    return `<div class="overlay-stack kern-live-pair ${extraCls}">
      <span class="layer-before font-before">${c1}${c2}</span>
      <span class="layer-after font-after"><span class="kern-c1">${c1}</span><span>${c2}</span></span>
    </div>`;
  }

  function initWorkbenchDom() {
    const html = KERN_SECTIONS.map((sec) => {
      const cardsHtml = sec.groups
        .map((raw) => {
          const g = GROUP_BY_ID.get(raw.id);
          const primary = g.pairs[0];
          const siblings = g.pairs.length > 1 ? g.pairs.slice(1) : [primary];
          const siblingsHtml = siblings
            .map(
              (p) => `<div class="kern-sibling-card" data-pair="${escapeXml(p)}">
                ${buildLivePairHtml(p)}
                <span class="kern-val">—</span>
              </div>`
            )
            .join("");

          return `<article class="kern-group-box" data-group-box="${g.id}">
            <div class="kern-group-head">
              <div>
                <span class="kern-group-title">${escapeXml(g.title)}</span>
                <span class="kern-group-classes">${escapeXml(g.cls)}</span>
              </div>
              <button type="button" class="kern-group-reset" data-reset-group="${g.id}" hidden title="Вернуть дефолт группы">↺</button>
            </div>
            <div class="kern-group-cards">
              <div class="kern-master-card" data-master-card="300">
                <div class="kern-master-top">
                  <span class="kern-wght-tag">300</span>
                  <span class="kern-val" data-master-val="300">0</span>
                </div>
                ${buildLivePairHtml(primary, "wght-300")}
                <input type="range" class="kern-slider" min="-140" max="160" step="1" value="${g.cur300}" data-group-id="${g.id}" data-master="300" aria-label="${escapeXml(g.title)} 300">
              </div>
              <div class="kern-master-card" data-master-card="700">
                <div class="kern-master-top">
                  <span class="kern-wght-tag">700</span>
                  <span class="kern-val" data-master-val="700">0</span>
                </div>
                ${buildLivePairHtml(primary, "wght-700")}
                <input type="range" class="kern-slider" min="-140" max="160" step="1" value="${g.cur700}" data-group-id="${g.id}" data-master="700" aria-label="${escapeXml(g.title)} 700">
              </div>
              ${siblingsHtml}
            </div>
          </article>`;
        })
        .join("");

      return `<div class="kern-section-title">${escapeXml(sec.section)}</div>
        <div class="kern-wb-grid">${cardsHtml}</div>`;
    }).join("");

    dom.kernWorkbench.innerHTML = html;

    for (const g of ALL_GROUPS) {
      const box = dom.kernWorkbench.querySelector(`[data-group-box="${g.id}"]`);
      const card300 = box.querySelector(`[data-master-card="300"]`);
      const card700 = box.querySelector(`[data-master-card="700"]`);
      const sibEls = Array.from(box.querySelectorAll(".kern-sibling-card")).map((el) => ({
        pair: el.dataset.pair,
        c1El: el.querySelector(".kern-c1"),
        valEl: el.querySelector(".kern-val")
      }));
      g.refs = {
        box,
        resetBtn: box.querySelector(`[data-reset-group="${g.id}"]`),
        card300,
        card700,
        c1_300: card300.querySelector(".kern-c1"),
        c1_700: card700.querySelector(".kern-c1"),
        val300: card300.querySelector(`[data-master-val="300"]`),
        val700: card700.querySelector(`[data-master-val="700"]`),
        slider300: card300.querySelector(`input[data-master="300"]`),
        slider700: card700.querySelector(`input[data-master="700"]`),
        sibEls
      };
    }
  }

  function formatMasterVal(valAfter, valBefore, edited) {
    if (state.mode === "before") {
      return { text: `${valBefore}`, cls: valBefore === 0 ? "is-zero" : "is-kerned" };
    }
    if (state.mode === "overlay" && valBefore !== valAfter) {
      return { text: `${valBefore}→${valAfter}`, cls: "is-diff" };
    }
    if (edited) {
      return { text: `${valAfter}`, cls: "is-diff" };
    }
    return { text: `${valAfter}`, cls: valAfter === 0 ? "is-zero" : "is-kerned" };
  }

  function syncGroupDom(g) {
    const r = g.refs;
    if (!r) return;
    const ed300 = g.cur300 !== g.base300;
    const ed700 = g.cur700 !== g.base700;
    const modified = ed300 || ed700;

    r.box.classList.toggle("is-modified", modified);
    r.resetBtn.hidden = !modified;
    r.card300.classList.toggle("is-edited", ed300);
    r.card700.classList.toggle("is-edited", ed700);

    if (Number(r.slider300.value) !== g.cur300) r.slider300.value = String(g.cur300);
    if (Number(r.slider700.value) !== g.cur700) r.slider700.value = String(g.cur700);

    r.c1_300.style.setProperty("--k", String(g.cur300));
    r.c1_700.style.setProperty("--k", String(g.cur700));

    const b300 = measureKerningUPM(g.pairs[0], "KosmosBefore", 300);
    const b700 = measureKerningUPM(g.pairs[0], "KosmosBefore", 700);
    const f300 = formatMasterVal(g.cur300, b300, ed300);
    const f700 = formatMasterVal(g.cur700, b700, ed700);

    r.val300.textContent = f300.text;
    r.val300.className = `kern-val ${f300.cls}`;
    r.val700.textContent = f700.text;
    r.val700.className = `kern-val ${f700.cls}`;

    const kCurWght = interpKern(g.cur300, g.cur700, state.wght);
    for (const sib of r.sibEls) {
      sib.c1El.style.setProperty("--k", String(kCurWght));
      const bSib = measureKerningUPM(sib.pair, "KosmosBefore", state.wght);
      const fSib = formatMasterVal(kCurWght, bSib, modified);
      sib.valEl.textContent = fSib.text;
      sib.valEl.className = `kern-val ${fSib.cls}`;
    }
  }

  function updateDiffToolbar() {
    const changed = ALL_GROUPS.filter((g) => g.cur300 !== g.base300 || g.cur700 !== g.base700);
    const count = changed.length;
    dom.copyKernDiffBtn.disabled = count === 0;
    dom.copyKernDiffBtn.classList.toggle("has-diff", count > 0);
    dom.copyKernDiffBtn.textContent = `Скопировать правки (${count})`;
    dom.resetKernSlidersBtn.hidden = count === 0;
  }

  function syncBaseFromCompiledFont() {
    const isBuilt = measureKerningUPM("Гї", "KosmosAfter", 700) !== 0;
    dom.kernBuildHint.textContent = isBuilt
      ? "Дефолты считаны из after.woff2 · правь 300 / 700 и нажми «Скопировать правки»"
      : "Предпросмотр дефолтов из kerning.plist · собери шрифт (just build) и нажми R, чтобы запечь их в after.woff2";

    for (const g of ALL_GROUPS) {
      const wasEdited300 = g.cur300 !== g.base300;
      const wasEdited700 = g.cur700 !== g.base700;
      g.base300 = isBuilt ? measureKerningUPM(g.pairs[0], "KosmosAfter", 300) : g.d300;
      g.base700 = isBuilt ? measureKerningUPM(g.pairs[0], "KosmosAfter", 700) : g.d700;
      if (!wasEdited300) g.cur300 = g.base300;
      if (!wasEdited700) g.cur700 = g.base700;
    }
  }

  function renderKerningGrids() {
    dom.kernGridLatin.innerHTML = LATIN_PAIRS.map((p) => buildKerningTile(p)).join("");
    for (const g of ALL_GROUPS) {
      syncGroupDom(g);
    }
    updateDiffToolbar();

    const cp = state.customPair || "";
    const kb = measureKerningUPM(cp, "KosmosBefore");
    const ka = measureKerningUPM(cp, "KosmosAfter");
    dom.customPairStat.textContent =
      state.mode === "overlay"
        ? `Before: ${kb} · After: ${ka} UPM`
        : `${state.mode === "after" ? ka : kb} UPM`;
  }

  function syncSpecimenMirrors() {
    dom.specimenHeadlineMirror.textContent = dom.specimenHeadline.textContent;
    dom.specimenBodyMirror.textContent = dom.specimenBody.textContent;
  }

  function applyGlobalStylesAndRender() {
    document.body.dataset.mode = state.mode;
    document.documentElement.style.setProperty("--wght", String(state.wght));
    const feaStr = formatFeatureSettings();
    document.documentElement.style.setProperty("--fea", feaStr);
    dom.activeFeaturesReadout.textContent = `wght: ${state.wght} · font-feature-settings: ${feaStr}`;

    renderAllSvgs();
    renderKerningGrids();
    updateLineHeightReadouts();
    syncSpecimenMirrors();
  }

  function setMode(mode) {
    state.mode = mode;
    for (const btn of dom.modeSwitch.querySelectorAll("button")) {
      btn.classList.toggle("active", btn.dataset.mode === mode);
    }
    applyGlobalStylesAndRender();
  }

  function setWeight(wght) {
    const clamped = Math.min(700, Math.max(300, Number(wght) || 400));
    state.wght = clamped;
    dom.weightSlider.value = String(clamped);
    dom.weightValue.textContent = String(clamped);
    for (const btn of dom.weightPresets.querySelectorAll("button")) {
      btn.classList.toggle("active", Number(btn.dataset.wght) === clamped);
    }
    applyGlobalStylesAndRender();
  }

  async function reloadAfterFont(showTimestamp = false) {
    try {
      dom.fontStatus.textContent = "обновление after.woff2…";
      const bust = Date.now();
      const freshFace = new FontFace(
        "KosmosAfter",
        `url("./fonts/after.woff2?v=${bust}") format("woff2")`,
        { weight: "300 700", style: "normal", display: "block" }
      );
      await freshFace.load();
      // Remove previously dynamically injected KosmosAfter faces so the fresh one wins
      for (const face of Array.from(document.fonts)) {
        if (face.family.replace(/["']/g, "") === "KosmosAfter") {
          document.fonts.delete(face);
        }
      }
      document.fonts.add(freshFace);
      await document.fonts.ready;

      syncBaseFromCompiledFont();
      const now = new Date().toLocaleTimeString("ru-RU", { hour12: false });
      dom.fontStatus.textContent = showTimestamp ? `after.woff2 обновлён в ${now}` : "WOFF2 загружены";
      applyGlobalStylesAndRender();
    } catch (err) {
      dom.fontStatus.textContent = "ошибка загрузки WOFF2";
      console.error(err);
    }
  }

  // Event bindings
  dom.modeSwitch.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-mode]");
    if (btn) setMode(btn.dataset.mode);
  });

  dom.weightSlider.addEventListener("input", (e) => setWeight(e.target.value));

  dom.weightPresets.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-wght]");
    if (btn) setWeight(btn.dataset.wght);
  });

  dom.reloadAfterBtn.addEventListener("click", () => reloadAfterFont(true));

  dom.featureBar.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-fea]");
    if (!btn) return;
    const tag = btn.dataset.fea;
    if (state.features.has(tag)) {
      state.features.delete(tag);
      btn.classList.remove("active");
    } else {
      state.features.add(tag);
      btn.classList.add("active");
    }
    applyGlobalStylesAndRender();
  });

  dom.microZoom.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-zoom]");
    if (!btn) return;
    state.microZoom = Number(btn.dataset.zoom);
    for (const b of dom.microZoom.querySelectorAll("button")) {
      b.classList.toggle("active", b === btn);
    }
    dom.svgMicro.innerHTML = renderMicroscopeSvg();
  });

  dom.localSs05.addEventListener("click", () => {
    state.localSs05 = !state.localSs05;
    dom.localSs05.classList.toggle("active", state.localSs05);
    dom.localSs05.textContent = state.localSs05 ? "ss05: вкл" : "ss05: выкл";
    renderAllSvgs();
  });

  dom.localSalt.addEventListener("click", () => {
    state.localSalt = !state.localSalt;
    dom.localSalt.classList.toggle("active", state.localSalt);
    dom.localSalt.textContent = state.localSalt ? "salt: вкл" : "salt: выкл";
    renderAllSvgs();
  });

  dom.customGridInput.addEventListener("input", (e) => {
    state.customGridText = e.target.value;
    renderAllSvgs();
  });

  dom.customPairInput.addEventListener("input", (e) => {
    state.customPair = e.target.value;
    renderKerningGrids();
  });

  dom.kernWorkbench.addEventListener("input", (e) => {
    const slider = e.target.closest("input.kern-slider");
    if (!slider) return;
    const g = GROUP_BY_ID.get(slider.dataset.groupId);
    if (!g) return;
    const val = Number(slider.value) || 0;
    if (slider.dataset.master === "300") g.cur300 = val;
    else g.cur700 = val;

    if (state.mode === "before") {
      setMode("after");
      return;
    }
    syncGroupDom(g);
    updateDiffToolbar();
  });

  dom.kernWorkbench.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-reset-group]");
    if (!btn) return;
    const g = GROUP_BY_ID.get(btn.dataset.resetGroup);
    if (!g) return;
    g.cur300 = g.base300;
    g.cur700 = g.base700;
    syncGroupDom(g);
    updateDiffToolbar();
  });

  dom.resetKernSlidersBtn.addEventListener("click", () => {
    for (const g of ALL_GROUPS) {
      g.cur300 = g.base300;
      g.cur700 = g.base700;
      syncGroupDom(g);
    }
    updateDiffToolbar();
  });

  dom.copyKernDiffBtn.addEventListener("click", async () => {
    const changed = ALL_GROUPS.filter((g) => g.cur300 !== g.base300 || g.cur700 !== g.base700);
    if (changed.length === 0) return;
    const lines = changed.map(
      (g) =>
        `- ${g.title} (${g.cls}): 300 = ${g.cur300} (было ${g.base300}), 700 = ${g.cur700} (было ${g.base700})`
    );
    await navigator.clipboard.writeText(lines.join("\n"));
    const prev = dom.copyKernDiffBtn.textContent;
    dom.copyKernDiffBtn.textContent = "Скопировано в буфер!";
    setTimeout(() => {
      if (dom.copyKernDiffBtn.textContent === "Скопировано в буфер!") {
        updateDiffToolbar();
      } else {
        void prev;
      }
    }, 1500);
  });

  dom.specimenHeadline.addEventListener("input", syncSpecimenMirrors);
  dom.specimenBody.addEventListener("input", syncSpecimenMirrors);

  window.addEventListener("resize", updateLineHeightReadouts);

  window.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.matches("input, textarea, [contenteditable='true']")) return;
    if (e.key === "1") setMode("before");
    else if (e.key === "2") setMode("after");
    else if (e.key === "3") setMode("overlay");
    else if (e.key === "r" || e.key === "R" || e.key === "к" || e.key === "К") {
      reloadAfterFont(true);
    }
  });

  initWorkbenchDom();

  // Initial boot once fonts load
  document.fonts.ready.then(() => {
    reloadAfterFont(false);
  });
})();
