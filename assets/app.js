/* PickFrame: catalogue, frame drawing, builder, cart and page logic. No build step. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- catalogue ---------------- */

  const MOULDINGS = [
    { id: "oak-slim", name: "Oak Slim", material: "Wood", colour: "Natural", wood: "Solid European oak, oiled", width: 2.0, depth: 2.4, rebate: 0.8, perCm: 8,
      m: { top: "#cfa979", side: "#b78d5e", bottom: "#94703f", lip: "#7a5a32" }, art: "shower",
      lede: "A narrow oak profile for prints, drawings and photographs. Oiled by hand, so the grain stays in view." },
    { id: "walnut-box", name: "Walnut Box", material: "Wood", colour: "Dark", wood: "American black walnut, waxed", width: 2.5, depth: 4.0, rebate: 2.2, perCm: 12,
      m: { top: "#6e4c34", side: "#5a3d29", bottom: "#45301f", lip: "#36251a" }, art: "fireworks",
      lede: "A deep box profile with room behind the glass for textiles, tickets or anything with a little depth." },
    { id: "gallery-black", name: "Gallery Black", material: "Wood", colour: "Black", wood: "Ash, painted satin black", width: 2.0, depth: 3.2, rebate: 1.2, perCm: 9,
      m: { top: "#3b3835", side: "#2b2927", bottom: "#1d1c1b", lip: "#121110" }, art: "sunset",
      lede: "The plain black frame of gallery walls. A flat face that steps back from strong colour." },
    { id: "gallery-white", name: "Gallery White", material: "Wood", colour: "White", wood: "Ash, painted chalk white", width: 2.0, depth: 3.2, rebate: 1.2, perCm: 9,
      m: { top: "#fbfaf6", side: "#ebe8e1", bottom: "#d6d2c9", lip: "#c4bfb4" }, art: "flowers",
      lede: "A soft white profile for botanical plates and line work on pale walls." },
    { id: "brass-line", name: "Brass Line", material: "Metal", colour: "Brass", wood: "Brushed brass-finish aluminium", width: 1.0, depth: 2.0, rebate: 0.7, perCm: 11,
      m: { top: "#dcc285", side: "#c2a15e", bottom: "#9c7e40", lip: "#7d6430" }, art: "pheasant",
      lede: "A one centimetre metal line in a warm brushed finish. Close to no frame at all." },
    { id: "ash-float", name: "Ash Float", material: "Wood", colour: "Natural", wood: "Pale ash, clear matte lacquer", width: 1.5, depth: 3.5, rebate: 2.0, perCm: 13, noMat: true,
      m: { top: "#e4d2b2", side: "#d1bb95", bottom: "#b69e77", lip: "#9c8460" }, art: "sunset",
      lede: "A float profile that leaves a gap around the work, so the edges of canvas and paper show." },
    { id: "pine-wide", name: "Pine Wide", material: "Wood", colour: "Natural", wood: "Knot-free pine, honey oil", width: 4.0, depth: 2.2, rebate: 0.9, perCm: 10,
      m: { top: "#dfbd8e", side: "#c9a271", bottom: "#a98352", lip: "#8f6b3d" }, art: "fireworks",
      lede: "A wide, flat pine face that gives posters and large prints a confident edge." },
    { id: "charcoal-box", name: "Charcoal Box", material: "Wood", colour: "Dark", wood: "Oak, stained charcoal", width: 3.0, depth: 4.5, rebate: 2.6, perCm: 12,
      m: { top: "#57534f", side: "#45423f", bottom: "#33312e", lip: "#262422" }, art: "shower",
      lede: "Stained oak with the grain still showing, in a deep box for objects and layered work." },
    { id: "aluminium-line", name: "Aluminium Line", material: "Metal", colour: "Silver", wood: "Brushed aluminium", width: 1.0, depth: 2.0, rebate: 0.7, perCm: 9,
      m: { top: "#dededb", side: "#c6c6c2", bottom: "#a6a6a1", lip: "#8b8b86" }, art: "flowers",
      lede: "A thin, cool metal edge for photographs and maps." },
  ];

  const ART = {
    shower: { src: "assets/img/sudden-shower-ohashi.jpg", alt: "Woodblock print of travellers crossing a wooden bridge in heavy rain",
      credit: "Utagawa Hiroshige, Sudden Shower over Shin-Ōhashi Bridge and Atake, 1857" },
    fireworks: { src: "assets/img/ryogoku-fireworks.jpg", alt: "Woodblock print of fireworks over a bridge and boats on a river at night",
      credit: "Utagawa Hiroshige, Fireworks at Ryōgoku Bridge, 1858" },
    flowers: { src: "assets/img/native-flowers-plate.jpg", alt: "Botanical plate of a pink flowering stem beside a long green leaf",
      credit: "Plate from The Native Flowers and Ferns of the United States, 1878" },
    sunset: { src: "assets/img/sunset-on-the-mountain.jpg", alt: "Oil sketch of tall poplars before a mountain lit pink at sunset",
      credit: "Henri Duhem, Coucher de soleil sur la montagne" },
    pheasant: { src: "assets/img/golden-pheasant.jpg", alt: "Woodblock print of a golden pheasant among bracken ferns",
      credit: "Utagawa Hiroshige, Golden Pheasant and Bracken Ferns, about 1830s" },
  };

  const SIZES = [
    { id: "a4", label: "A4", w: 21, h: 29.7 },
    { id: "a3", label: "A3", w: 29.7, h: 42 },
    { id: "30x40", label: "30 × 40 cm", w: 30, h: 40 },
    { id: "40x50", label: "40 × 50 cm", w: 40, h: 50 },
    { id: "50x70", label: "50 × 70 cm", w: 50, h: 70 },
    { id: "61x91", label: "61 × 91 cm", w: 61, h: 91 },
  ];
  const MATS = [
    { id: "none", label: "No mat", cm: 0, colour: null },
    { id: "white-5", label: "White, 5 cm", cm: 5, colour: "#f1f1ec" },
    { id: "ivory-5", label: "Ivory, 5 cm", cm: 5, colour: "#ebe0c8" },
    { id: "white-8", label: "White, 8 cm", cm: 8, colour: "#f1f1ec" },
  ];
  const GLAZING = [
    { id: "glass", label: "Clear glass", note: "2 mm float glass, included", rate: 1600 },
    { id: "acrylic", label: "Acrylic", note: "Shatter resistant and lighter, for children's rooms and large sizes", rate: 2200 },
    { id: "museum", label: "Museum glass", note: "Anti-reflective, filters most UV light", rate: 9500 },
  ];
  const LIMITS = { min: 10, max: 120 };
  const FREE_SHIPPING = 3000;
  const SHIPPING = 199;
  const ORDER_EMAIL = "orders@pickframe.example";

  const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
  const plain = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
  const fmt = (n) => money.format(n);
  const cm = (n) => String(Math.round(n * 10) / 10);
  const byId = (id) => MOULDINGS.find((m) => m.id === id);
  const matOf = (id) => MATS.find((x) => x.id === id) || MATS[0];
  const glazingOf = (id) => GLAZING.find((x) => x.id === id) || GLAZING[0];
  const sizeLabel = (w, h) => `${cm(w)} × ${cm(h)} cm`;

  function priceFor(m, w, h, matCm, glazingId) {
    const ow = w + matCm * 2, oh = h + matCm * 2;
    const moulding = (2 * (ow + oh) + 8 * m.width) * m.perCm;
    const glass = (ow * oh) / 10000 * glazingOf(glazingId).rate;
    const mat = matCm ? (ow * oh) / 10000 * 1200 : 0;
    return Math.round((moulding + glass + mat + 250) / 10) * 10;
  }
  const fromPrice = (m) => priceFor(m, 21, 29.7, 0, "glass");

  /* ---------------- icons ---------------- */

  const ICONS = {
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    minus: '<path d="M5 12h14"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  };
  const icon = (n) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

  /* ---------------- the frame ---------------- */

  // Builds a frame once inside a stage, then updates it in place so changes animate.
  function makeFrame(stage, { arts = Object.keys(ART), lazy = true, tilt = false } = {}) {
    stage.innerHTML = `
      <div class="frame">${tilt ? '<div class="glare" aria-hidden="true"></div>' : ""}
        <div class="mat"><div class="art">${arts.map((k, i) =>
          `<img src="${ART[k].src}" alt="${ART[k].alt}" data-art="${k}" ${lazy || i > 0 ? 'loading="lazy"' : ""} decoding="async">`).join("")}</div></div>
      </div>`;
    const frame = stage.querySelector(".frame");
    const mat = stage.querySelector(".mat");
    let cur = null;

    function fit() {
      if (!cur) return;
      const cs = getComputedStyle(stage);
      const availW = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const availH = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      if (availW <= 0 || availH <= 0) return;
      const mc = matOf(cur.mat).cm;
      const outerW = cur.w + mc * 2 + cur.m.width * 2;
      const outerH = cur.h + mc * 2 + cur.m.width * 2;
      const s = Math.min(availW / outerW, availH / outerH);
      frame.style.width = `${outerW * s}px`;
      frame.style.height = `${outerH * s}px`;
      frame.style.setProperty("--fw", `${Math.max(3, cur.m.width * s)}px`);
      mat.style.setProperty("--mp", `${mc * s}px`);
    }
    function set(o) {
      const prevId = cur && cur.m.id;
      cur = { ...cur, ...o };
      const m = cur.m;
      if (prevId && prevId !== m.id && !calm) frame.animate([{ scale: 0.965 }, { scale: 1 }], { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
      frame.style.setProperty("--m-top", m.m.top);
      frame.style.setProperty("--m-side", m.m.side);
      frame.style.setProperty("--m-bottom", m.m.bottom);
      frame.style.setProperty("--m-lip", m.m.lip);
      const mt = matOf(cur.mat);
      mat.dataset.hasMat = String(mt.cm > 0);
      if (mt.colour) mat.style.setProperty("--mat-color", mt.colour); else mat.style.removeProperty("--mat-color");
      const art = cur.art || m.art;
      stage.querySelectorAll("img[data-art]").forEach((img) => {
        const on = img.dataset.art === art;
        img.dataset.on = String(on);
        if (on) img.loading = "eager";
      });
      fit();
    }
    if ("ResizeObserver" in window) new ResizeObserver(fit).observe(stage);
    else window.addEventListener("resize", fit);
    if (tilt && !calm && matchMedia("(pointer: fine)").matches) {
      stage.addEventListener("pointermove", (e) => {
        const b = stage.getBoundingClientRect();
        const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
        frame.style.setProperty("--ry", `${x * 7}deg`);
        frame.style.setProperty("--rx", `${-y * 7}deg`);
        frame.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
        frame.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
      });
      stage.addEventListener("pointerleave", () => { frame.style.setProperty("--rx", "0deg"); frame.style.setProperty("--ry", "0deg"); });
    }
    return { set };
  }

  /* ---------------- cart (browser storage, guarded) ---------------- */

  const KEY = "pickframe.cart.v2";
  let memoryCart = [];
  function readCart() {
    try {
      const raw = localStorage.getItem(KEY);
      const items = raw ? JSON.parse(raw) : [];
      return Array.isArray(items) ? items.filter((i) => byId(i.id)) : [];
    } catch (e) { return memoryCart; }
  }
  function writeCart(items) {
    memoryCart = items;
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { /* storage blocked: keep in memory */ }
    updateCartCount();
  }
  const unitPrice = (i) => priceFor(byId(i.id), i.w, i.h, matOf(i.mat).cm, i.glazing);
  function totals(items) {
    const subtotal = items.reduce((s, i) => s + unitPrice(i) * i.qty, 0);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : SHIPPING;
    return { subtotal, shipping, total: subtotal + shipping, count: items.reduce((s, i) => s + i.qty, 0) };
  }
  function addToCart(item) {
    const items = readCart();
    const key = [item.id, item.w, item.h, item.mat, item.glazing].join("|");
    const found = items.find((i) => i.key === key);
    if (found) found.qty = Math.min(20, found.qty + item.qty); else items.push({ ...item, key });
    writeCart(items);
  }
  function updateCartCount() {
    const { count } = totals(readCart());
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      const before = Number(el.textContent);
      el.textContent = String(count);
      if (count > before && !calm && el.animate) el.animate([{ scale: 1.6 }, { scale: 1 }], { duration: 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
    });
  }

  let toastTimer;
  function toast(html) {
    let el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast"; el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.innerHTML = html; el.dataset.show = "true";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (el.dataset.show = "false"), 3600);
  }

  /* ---------------- the builder (home showcase and product page) ---------------- */

  function makeBuilder(root, state, onChange) {
    const q = (s) => root.querySelector(s);
    const sizes = q("[data-sizes]"), mats = q("[data-mats]"), glz = q("[data-glazing]");
    const custom = q("[data-custom]"), inW = q("[data-w]"), inH = q("[data-h]"), note = q("[data-size-note]");

    sizes.innerHTML = SIZES.filter((s) => s.id !== "61x91" || root.dataset.full).map((s) =>
      `<button type="button" class="chip" data-size="${s.id}" aria-pressed="false">${s.label}</button>`).join("") +
      `<button type="button" class="chip" data-size="custom" aria-pressed="false">Custom size</button>`;
    mats.innerHTML = MATS.map((x) => `<button type="button" class="chip" data-mat="${x.id}" aria-pressed="false">${x.label}</button>`).join("");
    if (glz) glz.innerHTML = GLAZING.map((g) => `<button type="button" class="chip" data-glazing="${g.id}" aria-pressed="false">${g.label}</button>`).join("");

    function readCustom() {
      const w = parseFloat(String(inW.value).replace(",", ".")), h = parseFloat(String(inH.value).replace(",", "."));
      const ok = w >= LIMITS.min && w <= LIMITS.max && h >= LIMITS.min && h <= LIMITS.max;
      note.dataset.error = String(!ok);
      note.textContent = ok ? "The size of the print itself. The mat and frame go around it." : `Width and height between ${LIMITS.min} and ${LIMITS.max} cm.`;
      return ok ? { w: Math.round(w * 10) / 10, h: Math.round(h * 10) / 10 } : null;
    }
    function sync() {
      state.valid = true;
      if (state.size === "custom") {
        const v = readCustom();
        if (v) { state.w = v.w; state.h = v.h; } else state.valid = false;
      }
      custom.dataset.open = String(state.size === "custom");
      sizes.querySelectorAll("[data-size]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.size === state.size)));
      mats.querySelectorAll("[data-mat]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mat === state.mat)));
      if (glz) glz.querySelectorAll("[data-glazing]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.glazing === state.glazing)));
      onChange();
    }
    sizes.addEventListener("click", (e) => {
      const b = e.target.closest("[data-size]"); if (!b) return;
      state.size = b.dataset.size;
      if (state.size === "custom") {
        if (!inW.value) inW.value = state.w;
        if (!inH.value) inH.value = state.h;
        setTimeout(() => inW.focus(), 0);
      } else {
        const s = SIZES.find((x) => x.id === state.size); state.w = s.w; state.h = s.h;
      }
      sync();
    });
    [inW, inH].forEach((i) => i.addEventListener("input", sync));
    mats.addEventListener("click", (e) => { const b = e.target.closest("[data-mat]"); if (b) { state.mat = b.dataset.mat; sync(); } });
    if (glz) glz.addEventListener("click", (e) => { const b = e.target.closest("[data-glazing]"); if (b) { state.glazing = b.dataset.glazing; sync(); } });
    if (state.size === "custom") { inW.value = state.w; inH.value = state.h; }
    return { sync };
  }

  function specText(m, s) {
    const mt = matOf(s.mat);
    const ow = s.w + mt.cm * 2 + m.width * 2, oh = s.h + mt.cm * 2 + m.width * 2;
    return `${m.name} · ${sizeLabel(s.w, s.h)} print · ${mt.cm ? mt.label.toLowerCase() + " mat" : "no mat"} · ${sizeLabel(ow, oh)} outside`;
  }

  /* ---------------- moulding profiles, drawn end on ---------------- */

  function profileSVG(m, scale) {
    const W = m.width * scale, D = m.depth * scale, R = m.rebate * scale, rw = Math.min(0.6 * scale, W * 0.5);
    const pts = `0,0 ${W},0 ${W},${D} ${rw},${D} ${rw},${D - R} 0,${D - R}`;
    return `<svg width="${W}" height="${D}" viewBox="0 0 ${W} ${D}" aria-hidden="true">
      <polygon points="${pts}" fill="${m.m.side}"/>
      <rect x="0" y="0" width="${W}" height="${Math.max(4, scale * 0.18)}" fill="${m.m.top}"/>
      <rect x="${W - Math.max(3, scale * 0.12)}" y="0" width="${Math.max(3, scale * 0.12)}" height="${D}" fill="${m.m.bottom}"/>
    </svg>`;
  }

  /* ---------------- chrome for inner pages ---------------- */

  function renderBar() {
    const el = document.querySelector("[data-bar]");
    if (!el) return;
    const page = document.body.dataset.page;
    const cur = (k) => (page === k ? ' aria-current="page"' : "");
    el.innerHTML = `
      <a class="brand wordmark" href="index.html">PickFrame</a>
      <nav class="nav" aria-label="Main">
        <a class="link-hide" href="shop.html"${cur("shop")}>Frames</a>
        <a class="link-hide" href="index.html#prices">Sizes and prices</a>
        <a class="link-hide" href="index.html#questions">Questions</a>
        <a class="cart-action" href="cart.html"${cur("cart")}>Cart <span class="cart-count" data-cart-count>0</span></a>
      </nav>`;
  }

  function renderFoot() {
    const el = document.querySelector("[data-foot]");
    if (!el) return;
    el.className = "inner-foot";
    el.innerHTML = `
      <div class="foot-top">
        <ul>
          <li><a href="shop.html">All frames</a></li>
          <li><a href="index.html#pick">Pick your frame</a></li>
          <li><a href="index.html#prices">Sizes and prices</a></li>
          <li><a href="index.html#questions">Questions</a></li>
        </ul>
        <p class="foot-contact">Orders and questions<br><a href="mailto:${ORDER_EMAIL}">${ORDER_EMAIL}</a></p>
      </div>
      <p class="foot-name wordmark" aria-hidden="true">PickFrame</p>
      <p class="foot-legal">© 2026 PickFrame. Prices in Indian rupees. Prints shown are public domain; <a href="index.html#credits">credits</a>.</p>`;
  }

  function productCard(m) {
    return `
      <a class="product-card" href="product.html?id=${m.id}">
        <div class="thumb" data-fx="drift"><div class="stage" data-card="${m.id}"></div></div>
        <div class="row"><span class="name">${m.name}</span><span>from ${fmt(fromPrice(m))}</span></div>
        <div class="meta">${m.wood}, ${cm(m.width)} cm face</div>
      </a>`;
  }
  function mountCards(root) {
    root.querySelectorAll("[data-card]").forEach((st) => {
      const m = byId(st.dataset.card);
      makeFrame(st, { arts: [m.art] }).set({ m, w: 30, h: 40, mat: m.noMat ? "none" : "white-5" });
    });
  }

  /* ---------------- motion helpers ---------------- */

  // Counts a price from its last value to the new one.
  function tweenPrice(el, to) {
    const from = el._v == null ? to : el._v;
    el._v = to;
    cancelAnimationFrame(el._raf);
    if (calm || from === to) { el.textContent = fmt(to); return; }
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / 420);
      el.textContent = fmt(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))));
      if (p < 1) el._raf = requestAnimationFrame(step);
    };
    el._raf = requestAnimationFrame(step);
  }

  // A slim bar slides in once the hero has left the screen.
  function miniBar() {
    const bar = document.querySelector("[data-minibar]"), hero = document.querySelector("[data-story]");
    if (!bar || !hero || !("IntersectionObserver" in window)) return;
    new IntersectionObserver(([en]) => {
      const show = !en.isIntersecting;
      bar.dataset.show = String(show);
      bar.inert = !show;
    }).observe(hero);
  }

  function reveal() {
    const els = document.querySelectorAll("[data-reveal], .h2");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -12% 0px" });
    els.forEach((e) => io.observe(e));
  }

  function scrollScale() {
    if (calm) {
      document.querySelectorAll("video[autoplay]").forEach((v) => { v.removeAttribute("autoplay"); v.pause(); v.controls = true; });
      return;
    }
    const foot = document.querySelector(".foot-name");
    let ticking = false;
    function run() {
      ticking = false;
      const vh = innerHeight;
      if (foot) {
        const r = foot.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh - r.top) / vh));
        foot.style.transform = `scale(${0.94 + p * 0.06})`;
      }
    }
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
    run();
  }

  // Scroll story: a print on the bench is framed in five chapters, then hung among others.
  function story() {
    const sec = document.querySelector("[data-story]");
    if (!sec) return;
    const stage = sec.querySelector(".story-stage"), obj = sec.querySelector(".obj");
    const print = obj.querySelector(".print"), board = obj.querySelector(".mat-board"), glass = obj.querySelector(".glass"), streak = obj.querySelector(".streak");
    const [bt, br, bb, bl] = obj.querySelectorAll(".rail");
    const chaps = [...sec.querySelectorAll(".chap")], caption = sec.querySelector(".obj-caption");
    const gal = [...sec.querySelectorAll("[data-g]")].map((st) => {
      const [id, art] = st.dataset.g.split("|");
      return { el: st.parentElement, f: makeFrame(st, { arts: [art] }), m: byId(id), mat: id === "brass-line" || id === "gallery-white" ? "white-5" : "none" };
    });
    const clamp = (v) => Math.min(1, Math.max(0, v));
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const mix = (a, b, t) => a + (b - a) * t;
    const dark = [24, 23, 21], light = [214, 211, 203];
    // [fade-in start, fade-out start] in story progress; the first shows from the top, the last never leaves
    const windows = [[-1, 0.1], [0.14, 0.34], [0.38, 0.52], [0.56, 0.66], [0.78, 2]];
    const live = !calm;
    if (live) sec.classList.add("live", "scene", "is-live");
    let g = {};

    function layout() {
      const vw = innerWidth, vh = innerHeight, small = vw < 861;
      const ratio = print.naturalWidth ? print.naturalWidth / print.naturalHeight : 1030 / 1500;
      const ph = small ? Math.min(vh * 0.34, (vw * 0.56) / ratio) : Math.min(vh * 0.54, (vw * 0.3) / ratio);
      const pw = ph * ratio, f = ph * 0.075, mm = ph * 0.13;
      const W = pw + 2 * mm + 2 * f, H = ph + 2 * mm + 2 * f;
      g = { vw, vh, ph, pw, f, mm, W, H,
        c1: small ? [vw * 0.5, vh * 0.66] : [vw * 0.64, vh * 0.52],
        c2: small ? [vw * 0.5, vh * 0.7] : [vw * 0.66, vh * 0.5],
        s2: small ? 0.62 : 0.6 };
      obj.style.width = `${W}px`; obj.style.height = `${H}px`;
      Object.assign(print.style, { width: `${pw}px`, height: `${ph}px`, left: `${(W - pw) / 2}px`, top: `${(H - ph) / 2}px` });
      bt.style.clipPath = `polygon(0 0, 100% 0, calc(100% - ${f}px) 100%, ${f}px 100%)`;
      bb.style.clipPath = `polygon(${f}px 0, calc(100% - ${f}px) 0, 100% 100%, 0 100%)`;
      bl.style.clipPath = `polygon(0 0, 100% ${f}px, 100% calc(100% - ${f}px), 0 100%)`;
      br.style.clipPath = `polygon(0 ${f}px, 100% 0, 100% 100%, 0 calc(100% - ${f}px))`;
      // gallery spots around the finished frame: [x, y, height] as viewport fractions
      const spots = small
        ? [[0.13, 0.6, 0.12], [0.87, 0.6, 0.12], [0.15, 0.88, 0.1], [0.85, 0.88, 0.1]]
        : [[0.43, 0.3, 0.2], [0.89, 0.28, 0.24], [0.88, 0.76, 0.18], [0.44, 0.74, 0.17]];
      gal.forEach((it, k) => {
        const [x, y, hh] = spots[k];
        const h = vh * hh, w = h * 0.8;
        it.dir = x < 0.5 ? -1 : 1;
        Object.assign(it.el.style, { width: `${w}px`, height: `${h}px`, left: `${x * vw - w / 2}px`, top: `${y * vh - h / 2}px` });
        it.f.set({ m: it.m, w: 30, h: 40, mat: it.mat });
      });
      run(cur);
    }

    // Progress glides toward the scroll position (spring-like smoothing) so wheel steps never jerk the scene.
    let cur = null, raf = 0;
    const target = () => { const r = sec.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)); };
    function tick() {
      const t = target();
      cur = cur == null ? t : cur + (t - cur) * 0.14;
      if (Math.abs(t - cur) < 0.0004) cur = t;
      run(cur);
      raf = cur === t ? 0 : requestAnimationFrame(tick);
    }
    function run(prog) {
      // the still version stops at the finished frame, before the pull back
      const p = live ? (prog == null ? target() : prog) : 0.67;
      const { W, H, pw, ph, f, mm, vw, vh } = g;
      // chapter 1: the print settles on the bench
      const k1 = ease(clamp(p / 0.1));
      print.style.transform = `rotate(${-6 + 6 * k1}deg) translateY(${(1 - k1) * 24}px)`;
      // chapter 3: the mat grows; frame and glass sit around it
      const m = ease(clamp((p - 0.36) / 0.16)), mp = mm * m;
      const ix = (W - pw) / 2 - mp, iy = (H - ph) / 2 - mp, iw = pw + 2 * mp, ih = ph + 2 * mp;
      Object.assign(board.style, { left: `${ix}px`, top: `${iy}px`, width: `${iw}px`, height: `${ih}px`, opacity: m > 0 ? "1" : "0" });
      Object.assign(glass.style, { left: `${ix}px`, top: `${iy}px`, width: `${iw}px`, height: `${ih}px` });
      const ox = ix - f, oy = iy - f, ow = iw + 2 * f, oh = ih + 2 * f;
      Object.assign(bt.style, { left: `${ox}px`, top: `${oy}px`, width: `${ow}px`, height: `${f}px` });
      Object.assign(bb.style, { left: `${ox}px`, top: `${oy + oh - f}px`, width: `${ow}px`, height: `${f}px` });
      Object.assign(bl.style, { left: `${ox}px`, top: `${oy}px`, width: `${f}px`, height: `${oh}px` });
      Object.assign(br.style, { left: `${ox + ow - f}px`, top: `${oy}px`, width: `${f}px`, height: `${oh}px` });
      // chapter 2: four lengths slide in from the four edges, one after another
      [[bt, 0, -1], [br, 1, 0], [bb, 0, 1], [bl, 0, 1]].forEach(([el, dx, dy], i) => {
        const b = ease(clamp((p - 0.13 - i * 0.04) / 0.14));
        el.style.visibility = b > 0 ? "visible" : "hidden";
        el.style.transform = `translate(${(1 - b) * dx * vw}px, ${(1 - b) * dy * vh}px)`;
      });
      // chapter 4: the glass slides down, then light crosses it
      const gl = ease(clamp((p - 0.54) / 0.08));
      glass.style.opacity = String(gl);
      glass.style.transform = `translateY(${-(1 - gl) * H * 0.5}px)`;
      streak.style.transform = `translateX(${mix(-140, 360, clamp((p - 0.6) / 0.1))}%) skewX(-12deg)`;
      // chapter 5: the camera pulls back, the bench becomes a wall, other frames are hung
      const z = ease(clamp((p - 0.68) / 0.14));
      const cx = mix(g.c1[0], g.c2[0], z), cy = mix(g.c1[1], g.c2[1], z), sc = mix(1, g.s2, z);
      if (live) obj.style.transform = `translate(${cx - W / 2}px, ${cy - H / 2}px) scale(${sc})`;
      const lt = clamp((p - 0.68) / 0.1);
      stage.style.backgroundColor = live ? `rgb(${dark.map((d, i) => Math.round(mix(d, light[i], lt))).join(",")})` : "";
      sec.dataset.light = String(lt > 0.5);
      gal.forEach((it, k) => {
        const q = ease(clamp((p - 0.74 - k * 0.035) / 0.12));
        it.el.style.opacity = String(q);
        it.el.style.visibility = q > 0 ? "visible" : "hidden";
        it.el.style.transform = `translate(${(1 - q) * it.dir * 40}vw, ${(1 - q) * 40}px) rotate(${(1 - q) * it.dir * 6}deg)`;
      });
      const cap = clamp((p - 0.84) / 0.06);
      Object.assign(caption.style, { opacity: String(cap), left: `${cx}px`, top: `${cy + (H * sc) / 2 + 16}px` });
      // chapter text: fade and rise in, fade and rise out
      if (live) chaps.forEach((el, i) => {
        const [a, b] = windows[i];
        const vin = a < 0 ? 1 : clamp((p - a) / 0.03), vout = 1 - clamp((p - b) / 0.03);
        const v = Math.min(vin, vout);
        el.style.opacity = String(v);
        el.style.visibility = v <= 0 ? "hidden" : "visible";
        el.style.setProperty("--dy", `${vin < 1 ? (1 - vin) * 40 : -(1 - vout) * 40}px`);
      });
    }

    if (live) addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
    addEventListener("resize", () => requestAnimationFrame(layout));
    if (!print.complete) print.addEventListener("load", layout, { once: true });
    layout();
  }

  // Scroll-linked effects for any element with data-fx. Positions are read every frame,
  // so lists re-rendered by filters or cart edits pick the effect up on their own.
  // Transform only, never opacity: content stays readable wherever the page is opened.
  function scrollFx() {
    if (calm) return;
    const clamp = (v) => Math.min(1, Math.max(0, v));
    const out = (t) => 1 - Math.pow(1 - t, 3);
    let queued = false;
    function run() {
      queued = false;
      const vh = innerHeight;
      document.querySelectorAll("[data-fx]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const enter = out(clamp((vh - r.top) / (vh * 0.7)));
        const pass = clamp((vh - r.top) / (vh + r.height));
        switch (el.dataset.fx) {
          case "rise":
            for (const k of el.children) {
              const kr = k.getBoundingClientRect();
              const e = out(clamp((vh - kr.top + 80) / (vh * 0.35)));
              k.style.transform = `translateY(${(1 - e) * 72}px)`;
            }
            break;
          case "parallax":
            el.style.transform = `translateY(${(pass - 0.5) * (+el.dataset.speed || 0.15) * vh}px)`;
            break;
          case "zoom":
            el.style.transform = `scale(${1 + 0.24 * (1 - enter)})`;
            break;
          case "hang":
            el.style.transform = `translateY(${(1 - enter) * 90}px) scale(${0.88 + 0.12 * enter}) rotate(${(1 - enter) * -2}deg)`;
            break;
          case "drift":
            el.style.setProperty("--py", `${(pass - 0.5) * -12}%`);
            break;
          case "print": {
            // paper feeds down out of the slot; the slot masks the part still inside the printer
            const u = out(clamp((vh - r.top) / (vh * 0.6)));
            el.firstElementChild.style.transform = `translateY(${-(1 - u) * 22}%)`;
            // its lines print one by one as the paper comes out
            const lines = el.querySelectorAll("li");
            lines.forEach((li, i) => { li.dataset.on = String(u >= 0.25 + (i / lines.length) * 0.7); });
            break;
          }
        }
      });
    }
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    new MutationObserver(queue).observe(document.body, { childList: true, subtree: true });
    run();
  }

  // The moulding rack: while the section is pinned, scrolling down walks sideways along all nine profiles.
  function rackScene() {
    const sec = document.querySelector("[data-hscroll]");
    if (!sec || calm) return;
    const pin = sec.querySelector(".rack-pin"), rack = sec.querySelector("[data-rack]");
    sec.classList.add("live", "scene", "is-live");
    let dist = 0;
    function layout() {
      const cs = getComputedStyle(pin);
      const inner = pin.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      dist = Math.max(0, rack.scrollWidth - inner + innerWidth * 0.12);
      sec.style.height = `${innerHeight + dist * 1.15}px`;
      run();
    }
    function run() {
      const r = sec.getBoundingClientRect(), vw = innerWidth;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      rack.style.transform = `translateX(${-p * dist}px)`;
      for (const el of rack.children) {
        const b = el.getBoundingClientRect();
        const k = Math.max(0, 1 - Math.abs((b.left + b.right) / 2 - vw / 2) / (vw * 0.4));
        el.style.transform = `scale(${1 + 0.18 * k * k})`;
      }
    }
    let queued = false;
    addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; run(); }); } }, { passive: true });
    addEventListener("resize", () => requestAnimationFrame(layout));
    layout();
  }

  // Workshop scene: while pinned, the receipt feeds out of the printer one day at a time and the
  // matching day lights up on the left. On phones it runs unpinned as the printer scrolls into view.
  function works() {
    const sec = document.querySelector("[data-works]");
    if (!sec) return;
    const printer = sec.querySelector(".printer"), slip = printer.querySelector(".slip");
    const groups = [...slip.querySelectorAll("[data-group]")], days = [...sec.querySelectorAll(".days li")];
    const lines = [...slip.querySelectorAll("li")], result = slip.querySelector(".result"), bg = sec.querySelector(".works-bg");
    const clamp = (v) => Math.min(1, Math.max(0, v));
    let live = false;
    if (calm) { bg.removeAttribute("autoplay"); bg.pause(); }

    function layout() {
      live = !calm && innerWidth >= 861;
      sec.classList.toggle("live", live);
      sec.classList.toggle("scene", live);
      sec.classList.toggle("is-live", live);
      printer.style.transform = "";
      if (live) printer.style.transform = `scale(${Math.min(1, (innerHeight - 150) / (slip.offsetHeight + 14))})`;
      run();
    }
    function run() {
      let f;
      if (calm) f = 1;
      else if (live) { const r = sec.getBoundingClientRect(); f = clamp((-r.top / (r.height - innerHeight)) / 0.88); }
      else { const r = printer.getBoundingClientRect(); f = clamp((innerHeight - r.top) / (innerHeight * 0.9)); }
      // the paper rises out of the slot below it, first line leading; unpinned it only rises a little,
      // so nothing sits hidden at rest
      slip.style.transform = `translateY(${(1 - f) * (live ? 86 : 18)}%)`;
      lines.forEach((li, i) => { li.dataset.on = String(f >= ((i + 0.6) / lines.length) * 0.94); });
      const day = Math.min(groups.length - 1, Math.floor(f * groups.length * 0.999));
      const state = (i) => (i < day ? "done" : i === day ? "now" : "next");
      groups.forEach((g, i) => { g.dataset.state = state(i); });
      days.forEach((d, i) => { d.dataset.state = f >= 0.995 ? "done" : state(i); });
      result.dataset.on = String(f >= 0.99);
      if (!calm) bg.style.transform = `scale(${1.18 - 0.18 * f})`;
    }
    let queued = false;
    addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; run(); }); } }, { passive: true });
    addEventListener("resize", () => requestAnimationFrame(layout));
    layout();
  }

  /* ---------------- pages ---------------- */

  function initHome() {
    const state = { id: "oak-slim", size: "40x50", w: 40, h: 50, mat: "white-5", glazing: "glass", art: "shower", valid: true };
    const walls = [...document.querySelectorAll("[data-wall]")].map((wall) => ({
      frame: makeFrame(wall.querySelector(".stage"), { lazy: false, tilt: true }),
      spec: wall.querySelector("[data-spec]"),
      credit: wall.querySelector("[data-credit]"),
      art: wall.dataset.wall,
    }));
    const tabs = document.querySelector("[data-tabs]");
    const show = document.querySelector("[data-builder]");
    const picks = ["oak-slim", "walnut-box", "gallery-black", "gallery-white", "brass-line"];
    tabs.innerHTML = picks.map((id) => `<button type="button" class="tab" role="tab" aria-selected="${id === state.id}" data-id="${id}">${byId(id).name}</button>`).join("");

    function paint() {
      const m = byId(state.id);
      walls.forEach((w) => {
        w.frame.set({ m, w: state.w, h: state.h, mat: state.mat, art: w.art });
        w.spec.textContent = specText(m, state);
        w.credit.textContent = ART[w.art].credit;
      });
      show.querySelector("[data-name]").textContent = m.name;
      show.querySelector("[data-lede]").textContent = m.lede;
      show.querySelector("[data-spec-line]").textContent = `${m.wood} · face ${cm(m.width)} cm · depth ${cm(m.depth)} cm`;
      const price = priceFor(m, state.w, state.h, matOf(state.mat).cm, state.glazing);
      const priceEl = show.querySelector("[data-price]");
      if (state.valid) tweenPrice(priceEl, price); else { priceEl.textContent = ""; priceEl._v = null; }
      show.querySelector("[data-add]").disabled = !state.valid;
      show.querySelector("[data-details]").href = `product.html?id=${m.id}&size=${state.size}&mat=${state.mat}` + (state.size === "custom" ? `&w=${state.w}&h=${state.h}` : "");
      tabs.querySelectorAll(".tab").forEach((t) => t.setAttribute("aria-selected", String(t.dataset.id === state.id)));
    }
    const builder = makeBuilder(show, state, paint);
    tabs.addEventListener("click", (e) => {
      const t = e.target.closest(".tab"); if (!t) return;
      state.id = t.dataset.id;
      if (byId(state.id).noMat) state.mat = "none";
      builder.sync();
    });
    tabs.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const i = picks.indexOf(state.id) + (e.key === "ArrowRight" ? 1 : -1);
      state.id = picks[(i + picks.length) % picks.length];
      builder.sync();
      tabs.querySelector(`[data-id="${state.id}"]`).focus();
    });
    show.querySelector("[data-add]").addEventListener("click", () => {
      const m = byId(state.id);
      addToCart({ id: m.id, w: state.w, h: state.h, mat: state.mat, glazing: state.glazing, qty: 1 });
      toast(`<span>${m.name}, ${sizeLabel(state.w, state.h)}, added</span><a href="cart.html">View cart</a>`);
    });

    builder.sync();

    // mouldings drawn end on
    const rack = document.querySelector("[data-rack]");
    const scale = innerWidth < 700 ? 34 : 52;
    rack.innerHTML = MOULDINGS.map((m) => `
      <a class="profile" href="product.html?id=${m.id}">
        ${profileSVG(m, scale)}
        <span><span class="name">${m.name}</span><br><span class="meta">${cm(m.width)} × ${cm(m.depth)} cm<br>from ${fmt(fromPrice(m))}</span></span>
      </a>`).join("");

    // a framed botanical plate beside the prices
    const pf = document.querySelector("[data-prices-frame]");
    if (pf) makeFrame(pf, { arts: ["flowers"], tilt: true }).set({ m: byId("gallery-white"), w: 40, h: 50, mat: "white-5" });

    // prices like a menu, all for an A3 print
    const a3 = SIZES[1], oak = byId("oak-slim");
    const base = priceFor(oak, a3.w, a3.h, 0, "glass");
    const groups = [
      { title: "Frames for an A3 print, ₹", items: MOULDINGS.map((m) => ({ name: `<a href="product.html?id=${m.id}&size=a3">${m.name}</a>`, price: plain.format(priceFor(m, a3.w, a3.h, 0, "glass")), desc: `${m.wood}, with clear glass, backing and D-rings` })) },
      { title: "Mats, added to an A3 frame, ₹", items: MATS.slice(1).map((x) => ({ name: x.label, price: "+ " + plain.format(priceFor(oak, a3.w, a3.h, x.cm, "glass") - base), desc: "Acid-free board with a bevelled window that overlaps the print by 3 mm" })) },
      { title: "Glazing, for an A3 frame, ₹", items: GLAZING.map((g) => ({ name: g.label, price: g.id === "glass" ? "Included" : "+ " + plain.format(priceFor(oak, a3.w, a3.h, 0, g.id) - base), desc: g.note })) },
      { title: "Delivery, ₹", items: [
        { name: "Standard delivery", price: plain.format(SHIPPING), desc: "Packed in corner guards and a double-wall box" },
        { name: `Orders over ${plain.format(FREE_SHIPPING)}`, price: "Free", desc: "Counted on the frames in one order" } ] },
    ];
    document.querySelector("[data-menu]").innerHTML = groups.map((g) => `
      <div class="menu-group"><h3>${g.title}</h3><ul data-fx="rise">${g.items.map((i) => `
        <li class="menu-item"><div class="row"><span>${i.name}</span><span>${i.price}</span></div><p>${i.desc}</p></li>`).join("")}</ul></div>`).join("");
  }

  function initShop() {
    const params = new URLSearchParams(location.search);
    const filters = { material: new Set(params.get("material") ? [params.get("material")] : []), colour: new Set(), width: "all" };
    const band = (m) => (m.width <= 1.5 ? "slim" : m.width <= 2.5 ? "medium" : "wide");
    const groups = [{ key: "material", title: "Material", values: ["Wood", "Metal"] }, { key: "colour", title: "Colour", values: ["Natural", "Dark", "Black", "White", "Brass", "Silver"] }];
    const f = document.querySelector("[data-filters]");
    f.innerHTML = groups.map((g) => `<fieldset><legend>${g.title}</legend>${g.values.map((v) =>
      `<label><input type="checkbox" name="${g.key}" value="${v}"${filters[g.key].has(v) ? " checked" : ""}>${v}<span class="count">${MOULDINGS.filter((m) => m[g.key] === v).length}</span></label>`).join("")}</fieldset>`).join("") +
      `<fieldset><legend>Face width</legend>${[["all", "Any width"], ["slim", "Up to 1.5 cm"], ["medium", "2 to 2.5 cm"], ["wide", "3 cm and wider"]].map(([v, l]) =>
        `<label><input type="radio" name="width" value="${v}"${v === "all" ? " checked" : ""}>${l}</label>`).join("")}</fieldset>`;
    const grid = document.querySelector("[data-grid]"), count = document.querySelector("[data-count]"), sort = document.querySelector("[data-sort]");
    function render() {
      let list = MOULDINGS.filter((m) => (!filters.material.size || filters.material.has(m.material)) && (!filters.colour.size || filters.colour.has(m.colour)) && (filters.width === "all" || band(m) === filters.width));
      const s = sort.value;
      list = list.slice().sort((a, b) => s === "price-asc" ? fromPrice(a) - fromPrice(b) : s === "price-desc" ? fromPrice(b) - fromPrice(a) : s === "width" ? a.width - b.width : MOULDINGS.indexOf(a) - MOULDINGS.indexOf(b));
      count.textContent = `${list.length} ${list.length === 1 ? "frame" : "frames"}`;
      grid.innerHTML = list.length ? list.map(productCard).join("") : `<div class="empty" style="grid-column:1/-1">No frame matches all of these. <button type="button" class="remove" data-clear>Clear the filters</button></div>`;
      mountCards(grid);
    }
    f.addEventListener("change", (e) => {
      const t = e.target;
      if (t.name === "width") filters.width = t.value; else t.checked ? filters[t.name].add(t.value) : filters[t.name].delete(t.value);
      render();
    });
    grid.addEventListener("click", (e) => {
      if (!e.target.closest("[data-clear]")) return;
      filters.material.clear(); filters.colour.clear(); filters.width = "all";
      f.querySelectorAll("input").forEach((i) => (i.checked = i.value === "all"));
      render();
    });
    sort.addEventListener("change", render);
    render();
  }

  function initProduct() {
    const p = new URLSearchParams(location.search);
    const m = byId(p.get("id")) || MOULDINGS[0];
    const sizeParam = p.get("size");
    const state = { size: SIZES.some((s) => s.id === sizeParam) || sizeParam === "custom" ? sizeParam : "40x50", w: 40, h: 50,
      mat: MATS.some((x) => x.id === p.get("mat")) ? p.get("mat") : m.noMat ? "none" : "white-5", glazing: "glass", qty: 1, valid: true };
    if (state.size === "custom") { state.w = parseFloat(p.get("w")) || 40; state.h = parseFloat(p.get("h")) || 50; }
    else { const s = SIZES.find((x) => x.id === state.size); state.w = s.w; state.h = s.h; }

    document.title = `${m.name} frame, cut to size · PickFrame`;
    document.querySelector("[data-crumb]").textContent = m.name;
    document.querySelector("[data-name]").textContent = m.name;
    document.querySelector("[data-lede]").textContent = m.lede;
    document.querySelector("[data-spec-line]").textContent = `${m.wood} · face ${cm(m.width)} cm · depth ${cm(m.depth)} cm`;
    document.querySelector("[data-specs]").innerHTML = [
      ["Moulding", m.wood], ["Face width", `${cm(m.width)} cm`], ["Depth", `${cm(m.depth)} cm`], ["Rebate depth", `${cm(m.rebate)} cm`],
      ["Backing", "Acid-free board, held by turn buttons"], ["Hanging", "D-rings and cord, fitted"], ["Sizes", `${LIMITS.min} to ${LIMITS.max} cm each side`],
    ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");

    const wall = document.querySelector("[data-wall]");
    const frame = makeFrame(wall.querySelector(".stage"), { arts: [m.art], lazy: false, tilt: true });
    const root = document.querySelector("[data-builder]");
    function paint() {
      frame.set({ m, w: state.w, h: state.h, mat: state.mat });
      wall.querySelector("[data-spec]").textContent = specText(m, state);
      wall.querySelector("[data-credit]").textContent = "Print shown: " + ART[m.art].credit;
      const unit = priceFor(m, state.w, state.h, matOf(state.mat).cm, state.glazing);
      const priceEl = root.querySelector("[data-price]");
      if (state.valid) tweenPrice(priceEl, unit * state.qty); else { priceEl.textContent = ""; priceEl._v = null; }
      root.querySelector("[data-qty]").textContent = String(state.qty);
      root.querySelector("[data-glazing-note]").textContent = glazingOf(state.glazing).note;
      root.querySelector("[data-add]").disabled = !state.valid;
    }
    makeBuilder(root, state, paint).sync();
    root.querySelector("[data-minus]").addEventListener("click", () => { state.qty = Math.max(1, state.qty - 1); paint(); });
    root.querySelector("[data-plus]").addEventListener("click", () => { state.qty = Math.min(20, state.qty + 1); paint(); });
    root.querySelector("[data-add]").addEventListener("click", () => {
      addToCart({ id: m.id, w: state.w, h: state.h, mat: state.mat, glazing: state.glazing, qty: state.qty });
      toast(`<span>${state.qty} × ${m.name}, ${sizeLabel(state.w, state.h)}, added</span><a href="cart.html">View cart</a>`);
    });

    const rel = document.querySelector("[data-related]");
    rel.innerHTML = MOULDINGS.filter((x) => x.id !== m.id).sort((a, b) => (b.material === m.material) - (a.material === m.material)).slice(0, 3).map(productCard).join("");
    mountCards(rel);
  }

  function initCart() {
    const list = document.querySelector("[data-cart-list]");
    const summary = document.querySelector("[data-summary]");
    function render() {
      const items = readCart(), t = totals(items);
      if (!items.length) {
        list.innerHTML = `<div class="empty-cart"><div class="thumb"><div class="stage" data-empty-frame></div></div>
          <div><h2 class="h2">Nothing on the wall yet</h2><p>Pick a moulding and the size of your print, and it will wait here until you send the order.</p>
          <a class="btn btn-ink" href="index.html#pick">Pick your frame ${icon("arrow")}</a></div></div>`;
        makeFrame(list.querySelector("[data-empty-frame]"), { arts: ["pheasant"] }).set({ m: byId("brass-line"), w: 20, h: 50, mat: "white-5" });
        summary.hidden = true; return;
      }
      summary.hidden = false;
      list.innerHTML = items.map((i) => {
        const m = byId(i.id), mt = matOf(i.mat), g = glazingOf(i.glazing);
        return `<article class="cart-item" data-key="${i.key}">
          <div class="thumb"><div class="stage" data-mini></div></div>
          <div>
            <h2><a href="product.html?id=${m.id}">${m.name}</a></h2>
            <div class="meta">${sizeLabel(i.w, i.h)} print · ${mt.cm ? mt.label + " mat" : "No mat"} · ${g.label}</div>
            <div class="actions">
              <div class="qty"><button type="button" data-act="minus" aria-label="One fewer">${icon("minus")}</button><output>${i.qty}</output><button type="button" data-act="plus" aria-label="One more">${icon("plus")}</button></div>
              <button type="button" class="remove" data-act="remove">Remove</button>
            </div>
          </div>
          <div class="line-price">${fmt(unitPrice(i) * i.qty)}</div>
        </article>`;
      }).join("");
      list.querySelectorAll(".cart-item").forEach((el, k) => {
        const i = items[k], m = byId(i.id);
        makeFrame(el.querySelector("[data-mini]"), { arts: [m.art] }).set({ m, w: i.w, h: i.h, mat: i.mat });
      });
      document.querySelector("[data-sub]").textContent = fmt(t.subtotal);
      document.querySelector("[data-ship]").textContent = t.shipping ? fmt(t.shipping) : "Free";
      document.querySelector("[data-total]").textContent = fmt(t.total);
      const left = FREE_SHIPPING - t.subtotal;
      document.querySelector("[data-ship-note]").textContent = left > 0 ? `${fmt(left)} more and delivery is free` : "Delivery is free on this order";
    }
    list.addEventListener("click", (e) => {
      const b = e.target.closest("[data-act]"); if (!b) return;
      const key = b.closest(".cart-item").dataset.key;
      let items = readCart(); const it = items.find((x) => x.key === key); if (!it) return;
      if (b.dataset.act === "plus") it.qty = Math.min(20, it.qty + 1);
      if (b.dataset.act === "minus") it.qty = Math.max(1, it.qty - 1);
      if (b.dataset.act === "remove") items = items.filter((x) => x.key !== key);
      writeCart(items); render();
    });
    document.querySelector("[data-checkout]").addEventListener("submit", (e) => {
      e.preventDefault();
      const form = e.currentTarget; if (!form.reportValidity()) return;
      const items = readCart(), t = totals(items), d = Object.fromEntries(new FormData(form));
      const lines = items.map((i) => `${i.qty} × ${byId(i.id).name}, ${sizeLabel(i.w, i.h)} print, ${matOf(i.mat).label}, ${glazingOf(i.glazing).label}: ${fmt(unitPrice(i) * i.qty)}`);
      const body = [`Name: ${d.name}`, `Phone: ${d.phone}`, `Address: ${d.address}, ${d.city} ${d.pin}`, "", ...lines, "", `Delivery: ${t.shipping ? fmt(t.shipping) : "Free"}`, `Total: ${fmt(t.total)}`].join("\n");
      location.href = `mailto:${ORDER_EMAIL}?subject=${encodeURIComponent("Frame order from " + d.name)}&body=${encodeURIComponent(body)}`;
    });
    render();
  }

  /* ---------------- boot ---------------- */

  document.addEventListener("DOMContentLoaded", () => {
    miniBar();
    renderBar();
    renderFoot();
    const page = document.body.dataset.page;
    if (page === "home") { initHome(); story(); rackScene(); works(); }
    if (page === "shop") initShop();
    if (page === "product") initProduct();
    if (page === "cart") initCart();
    document.querySelectorAll("[data-icon]").forEach((el) => (el.outerHTML = icon(el.dataset.icon)));
    updateCartCount();
    reveal();
    scrollScale();
    scrollFx();
  });
  addEventListener("storage", (e) => { if (e.key === KEY) updateCartCount(); });
})();
