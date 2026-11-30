(() => {
  const LATIN_PAIRS = ["TA", "TO", "PA", "VA", "KO", "XO", "FA", "AV", "Te", "Vo", "«A»", "T."];
  const CYR_PAIRS = [
    "ТА", "ТО", "РА", "УА", "КО", "ХО", "ВА", "ГД",
    "Го", "Га", "Ге", "Тд", "Тл", "Уд", "ДА", "ЛА",
    "Жо", "Чо", "«А»", "«Т»", "Т.", "Г.", "Р.", "А—Т"
  ];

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
    kernGridLatin: document.getElementById("kernGridLatin"),
    kernGridCyr: document.getElementById("kernGridCyr"),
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

  function measureKerningUPM(str, family) {
    const chars = Array.from(str);
    if (chars.length < 2) return 0;
    ctx.fontKerning = "normal";
    ctx.font = `${state.wght} 1000px "${family}"`;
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

  function buildKerningTile(pair, isCyrDiagnostic) {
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
        statusCls = isCyrDiagnostic && kAfter === 0 ? "is-zero" : kAfter !== 0 ? "is-kerned" : "";
      }
    } else {
      const val = state.mode === "after" ? kAfter : kBefore;
      label = `${val}`;
      statusCls = isCyrDiagnostic && val === 0 ? "is-zero" : val !== 0 ? "is-kerned" : "";
    }

    return `<div class="kern-tile">
      <div class="overlay-stack kern-pair-view">
        <span class="layer-before font-before">${escapeXml(pair)}</span>
        <span class="layer-after font-after">${escapeXml(pair)}</span>
      </div>
      <span class="kern-val ${statusCls}">${label}</span>
    </div>`;
  }

  function renderKerningGrids() {
    dom.kernGridLatin.innerHTML = LATIN_PAIRS.map((p) => buildKerningTile(p, false)).join("");
    dom.kernGridCyr.innerHTML = CYR_PAIRS.map((p) => buildKerningTile(p, true)).join("");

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

  // Initial boot once fonts load
  document.fonts.ready.then(() => {
    reloadAfterFont(false);
  });
})();
