/* ============================================================
   App logic for every page of the site. Each HTML page says which
   page it is (data-page) and this file builds it from
   data/sessions.js. You normally never need to edit this file.
   ============================================================ */
(function () {
  "use strict";

  const SITE = window.SITE || {};
  const SESSIONS = (window.SESSIONS || []).slice().sort((a, b) => a.date.localeCompare(b.date) || (a.order || 0) - (b.order || 0));
  // label shown for a session: its own num if given, otherwise its position
  const numOf = (s) => (s && s.num) || pad(SESSIONS.indexOf(s) + 1);
  const app = document.getElementById("app");

  // ---------- icons ----------
  const STAR = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2c1 8 6 13 14 14-8 1-13 6-14 14-1-8-6-13-14-14 8-1 13-6 14-14z"/></svg>';
  const I = {
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z" fill="currentColor"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 5v12M6.5 11.5L12 17l5.5-5.5"/></svg>',
    bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 19V7M6.5 12.5L12 7l5.5 5.5"/></svg>'
  };
  const IDEA_ICONS = [I.bulb, I.layers, I.bolt, I.target];
  const ARROW = '<span class="arrow">→</span>';

  // ---------- helpers ----------
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const fmtDate = (iso) => {
    const d = new Date(iso + "T12:00:00");
    return isNaN(d) ? iso : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  };
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const pill = (text, icon) => `<span class="pill-word">${esc(text)}<span class="pill-ico">${icon || STAR}</span></span>`;
  const pillTitle = (title, hl) => {
    const i = hl ? title.toLowerCase().indexOf(hl.toLowerCase()) : -1;
    if (i < 0) return esc(title);
    return esc(title.slice(0, i)) + pill(title.slice(i, i + hl.length)) + esc(title.slice(i + hl.length));
  };
  const REDUCE = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem("dp:" + k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem("dp:" + k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };

  // every session gets an automatic Flashcards game built from its match pairs
  function allGames(s) {
    const g = (s.games || []).slice();
    const pairs = g.filter((x) => x.type === "match").flatMap((x) => x.pairs || []);
    if (pairs.length) g.push({ type: "flip", title: "Flashcards", intro: "Tap a card to flip it. See every card to complete the deck.", cards: pairs });
    return g;
  }
  const isDone = (sid, i) => store.get(sid + ":" + i + ":v") !== null;
  function progress(s) {
    const n = allGames(s).length; let d = 0;
    for (let i = 0; i < n; i++) if (isDone(s.id, i)) d++;
    return { d, n };
  }
  function totalProgress() {
    return SESSIONS.reduce((acc, s) => { const p = progress(s); acc.d += p.d; acc.n += p.n; return acc; }, { d: 0, n: 0 });
  }
  function ring(d, n, size) {
    const r = 15.9, pct = n ? d / n : 0;
    return `<svg class="ring" viewBox="0 0 36 36" width="${size}" height="${size}" aria-hidden="true">
      <circle cx="18" cy="18" r="${r}" class="ring-bg"/>
      <circle cx="18" cy="18" r="${r}" class="ring-fg" stroke-dasharray="${(pct * 100).toFixed(1)} 100"/></svg>`;
  }

  const coin = (n, cls) => `<div class="coin ${cls}" aria-hidden="true"><span>${esc(n)}</span></div>`;
  const GRAIN = `<div class="grain" aria-hidden="true"></div>`;

  function confetti(host) {
    if (REDUCE) return;
    const colors = ["#6c63c9", "#9f98e3", "#a7c0cd", "#23253a", "#cfcaf3", "#2f8f6b"];
    const layer = document.createElement("div");
    layer.className = "confetti";
    for (let i = 0; i < 90; i++) {
      const b = document.createElement("i");
      b.style.setProperty("--x", (Math.random() * 2 - 1) * 320 + "px");
      b.style.setProperty("--y", -(160 + Math.random() * 260) + "px");
      b.style.setProperty("--r", Math.random() * 720 - 360 + "deg");
      b.style.setProperty("--d", 0.9 + Math.random() * 0.9 + "s");
      b.style.background = colors[i % colors.length];
      if (i % 3 === 0) b.style.borderRadius = "50%";
      layer.appendChild(b);
    }
    host.appendChild(layer);
    setTimeout(() => layer.remove(), 2200);
  }

  function reveal(root) {
    const els = root.querySelectorAll("section, .scard, .side li, .srow, .gloss div, .about-card, .check-row, .pn, .source-note, .reveal-me");
    if (REDUCE || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    els.forEach((el, i) => { el.classList.add("reveal"); el.style.transitionDelay = (el.matches(".scard, .side li, .srow, .gloss div, .about-card, .check-row") ? (i % 6) * 80 : 0) + "ms"; io.observe(el); });
  }

  function tilt(el) {
    if (REDUCE || !matchMedia("(hover: hover)").matches) return;
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
      el.style.setProperty("--gx", (x + 0.5) * 100 + "%"); el.style.setProperty("--gy", (y + 0.5) * 100 + "%");
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  }

  // ---------- animation helpers ----------
  // split a headline's plain words into spans that drift into focus one by one
  function animateHeading(h) {
    if (!h || REDUCE) return;
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((ch) => {
        if (ch.nodeType === 3 && ch.textContent.trim()) {
          const frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const s = document.createElement("span"); s.className = "w"; s.style.setProperty("--i", i++); s.textContent = part; frag.appendChild(s);
          });
          ch.replaceWith(frag);
        } else if (ch.nodeType === 1 && ch.classList.contains("pill-word")) {
          ch.classList.add("w"); ch.style.setProperty("--i", i++);
        } else if (ch.nodeType === 1 && ch.tagName !== "BR") {
          walk(ch);
        }
      });
    };
    walk(h);
  }
  // numbers that count up when they come into view
  function countUp(root) {
    root.querySelectorAll("[data-count]").forEach((el) => {
      const end = +el.dataset.count, suffix = el.dataset.suffix || "";
      if (REDUCE || !("IntersectionObserver" in window)) { el.textContent = end + suffix; return; }
      el.textContent = "0" + suffix;
      const io = new IntersectionObserver((es) => {
        if (!es.some((x) => x.isIntersecting)) return;
        io.disconnect();
        const t0 = performance.now(), dur = 1200;
        const step = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(end * e) + suffix; if (k < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step);
      }, { threshold: 0.4 });
      io.observe(el);
    });
  }
  // a soft light that follows the cursor over the dark panels
  function spotlight(root) {
    if (REDUCE || !matchMedia("(hover: hover)").matches) return;
    root.querySelectorAll(".hero, .session-hero, .cta-band").forEach((el) => el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--sx", e.clientX - r.left + "px"); el.style.setProperty("--sy", e.clientY - r.top + "px");
    }));
  }
  function animate(root) {
    root.querySelectorAll(".hero h1, .session-hero h1, .page-head h1").forEach(animateHeading);
    countUp(root); spotlight(root); reveal(root);
  }

  // ---------- page context ----------
  const BODY = document.body;
  const PAGE = BODY.dataset.page || "home";
  const ROOT = BODY.dataset.root || "./";
  const topbar = document.getElementById("topbar");
  const tabbar = document.getElementById("tabbar");
  const footer = document.getElementById("footer");
  const link = {
    home: () => ROOT + "index.html",
    sessions: () => ROOT + "sessions/index.html",
    practice: () => ROOT + "practice/index.html",
    about: () => ROOT + "about/index.html",
    session: (s, hash) => ROOT + "sessions/" + s.id + ".html" + (hash ? "#" + hash : "")
  };
  const asset = (p) => ROOT + p;
  const sessLabel = (s) => (/^\d+$/.test(numOf(s)) ? "Session " + numOf(s) : numOf(s));
  const lastSession = () => { const id = store.get("last"); return SESSIONS.find((s) => s.id === id) || null; };
  const latest = SESSIONS[SESSIONS.length - 1];
  const NAV_ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 10.5L12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/></svg>',
    sessions: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 12.5h8M8 16h5"/></svg>',
    practice: I.target,
    about: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.8" r="1" fill="currentColor"/></svg>'
  };
  const NAV = [["home", "Home"], ["sessions", "Sessions"], ["practice", "Practice"], ["about", "About"]];

  // ---------- shared chrome: header, bottom tab bar, footer ----------
  function chrome() {
    const resume = lastSession();
    const target = resume || latest;
    const active = PAGE === "session" ? "sessions" : PAGE;
    topbar.innerHTML = `
      <a class="brand" href="${link.home()}" aria-label="${esc(SITE.course)} home">${STAR}<span>${esc(SITE.course)}</span></a>
      <nav class="nav" aria-label="Main">${NAV.map(([k, l]) => `<a href="${link[k]()}"${k === active ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</nav>
      <div class="top-actions">
        <a class="pass" href="${link.practice()}" title="10 points for every game you finish"><span>Pass</span><b>${points()} pts</b></a>
        ${target ? `<a class="btn small continue" href="${link.session(target)}">${resume ? "Continue" : "Latest session"} ${ARROW}</a>` : ""}
        <button class="menu-btn" aria-haspopup="dialog" aria-expanded="false">Menu</button>
      </div>`;
    topbar.querySelector(".menu-btn").addEventListener("click", openMenu);
    tabbar.innerHTML = NAV.map(([k, l]) => `<a href="${link[k]()}"${k === active ? ' aria-current="page"' : ""}>${NAV_ICONS[k]}<span>${l}</span></a>`).join("");
    footer.innerHTML = `
      <div class="foot-main">
        <b>${esc(SITE.student || "")}</b>
        <span>${esc(SITE.course || "")}, ${esc(SITE.school || "")}, ${esc(SITE.term || "")}</span>
      </div>
      <div class="foot-meta">
        ${SITE.updated ? `<span>Last updated ${esc(fmtDate(SITE.updated))}</span>` : ""}
        <a href="${link.about()}">About this site and its sources</a>
      </div>`;
  }

  // points for the pass: 10 per finished game
  function points() { return totalProgress().d * 10; }
  function refreshPass() { const b = topbar.querySelector(".pass b"); if (b) b.textContent = `${points()} pts`; }

  // full-screen menu ("floor plan") with every page and session
  function openMenu() {
    const btn = topbar.querySelector(".menu-btn");
    const el = document.createElement("div");
    el.className = "menu-overlay";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "Site menu");
    el.innerHTML = `
      <div class="menu-inner">
        <div class="menu-head"><span class="kicker">The floor plan</span><button class="menu-close" aria-label="Close menu">Close ×</button></div>
        <div class="menu-grid">
          <nav class="menu-main" aria-label="Pages">
            ${NAV.map(([k, l]) => `<a href="${link[k]()}">${l}</a>`).join("")}
          </nav>
          <div class="menu-sessions">
            ${SESSIONS.map((s) => { const p = progress(s); return `
              <a class="menu-sess" href="${link.session(s)}">
                <span class="ms-num">${esc(numOf(s))}</span>
                <span class="ms-main"><b>${esc(s.title)}</b><small>${esc(fmtDate(s.date))}, ${esc(s.speakers.split(",")[0])}</small></span>
                <span class="ms-prog">${p.d}/${p.n}</span>
              </a>`; }).join("")}
          </div>
        </div>
        <div class="menu-foot"><span>${esc(SITE.student || "")}</span><span>Pass: ${points()} points</span></div>
      </div>`;
    document.body.appendChild(el);
    document.body.classList.add("menu-open");
    btn.setAttribute("aria-expanded", "true");
    requestAnimationFrame(() => el.classList.add("in"));
    const close = () => {
      el.classList.remove("in");
      document.body.classList.remove("menu-open");
      btn.setAttribute("aria-expanded", "false");
      setTimeout(() => el.remove(), REDUCE ? 0 : 400);
      document.removeEventListener("keydown", onKey);
      btn.focus();
    };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    el.querySelector(".menu-close").addEventListener("click", close);
    el.addEventListener("click", (e) => { if (e.target === el) close(); });
    document.addEventListener("keydown", onKey);
    el.querySelector(".menu-close").focus();
  }

  // slide-by-slide deck viewer (pdf.js), falls back to the browser's PDF frame
  function slideViewer(host, url, title) {
    const fallback = () => { host.innerHTML = `<div class="slides-frame"><iframe src="${esc(url)}#view=FitH" title="Slides: ${esc(title)}" loading="lazy"></iframe></div>`; };
    host.innerHTML = `
      <div class="viewer">
        <div class="viewer-bar"><span class="viewer-count">Loading slides…</span><span class="viewer-title">${esc(title)}</span></div>
        <div class="viewer-stage" tabindex="0" aria-label="Slides: use the arrow keys or swipe">
          <button class="viewer-arrow prev" aria-label="Previous slide">‹</button>
          <canvas aria-hidden="true"></canvas>
          <button class="viewer-arrow next" aria-label="Next slide">›</button>
        </div>
        <input class="viewer-range" type="range" min="1" value="1" aria-label="Go to slide">
      </div>`;
    let doc = null, n = 1, busy = false, queued = null;
    const canvas = host.querySelector("canvas"), count = host.querySelector(".viewer-count"), range = host.querySelector(".viewer-range");
    const draw = async (k) => {
      if (!doc) return;
      n = Math.max(1, Math.min(doc.numPages, k));
      if (busy) { queued = n; return; }
      busy = true;
      try {
        const page = await doc.getPage(n);
        const w = host.querySelector(".viewer-stage").clientWidth;
        const base = page.getViewport({ scale: 1 });
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const vp = page.getViewport({ scale: (w / base.width) * dpr });
        canvas.width = vp.width; canvas.height = vp.height;
        canvas.style.width = "100%"; canvas.style.height = "auto";
        await page.render({ canvasContext: canvas.getContext("2d"), viewport: vp }).promise;
        count.textContent = `Slide ${n} of ${doc.numPages}`;
        range.value = n;
      } finally {
        busy = false;
        if (queued !== null) { const q = queued; queued = null; draw(q); }
      }
    };
    host.querySelector(".prev").addEventListener("click", () => draw(n - 1));
    host.querySelector(".next").addEventListener("click", () => draw(n + 1));
    range.addEventListener("input", () => draw(+range.value));
    const stage = host.querySelector(".viewer-stage");
    stage.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { draw(n + 1); e.preventDefault(); }
      if (e.key === "ArrowLeft") { draw(n - 1); e.preventDefault(); }
    });
    let sx = null;
    stage.addEventListener("pointerdown", (e) => { sx = e.clientX; });
    stage.addEventListener("pointerup", (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 50) draw(n + (e.clientX < sx ? 1 : -1)); sx = null; });
    import("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.min.mjs").then(async (pdfjs) => {
      pdfjs.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.mjs";
      doc = await pdfjs.getDocument(url).promise;
      range.max = doc.numPages;
      await draw(1);
    }).catch(fallback);
  }

  // floating rail (copy link + back to top), desktop only
  const rail = document.createElement("div");
  rail.className = "rail";
  rail.innerHTML = `<button data-act="copy" aria-label="Copy link to this page">${I.link}</button><button data-act="top" aria-label="Back to top">${I.up}</button><span class="rail-toast" role="status"></span>`;
  document.body.appendChild(rail);
  rail.addEventListener("click", async (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.act === "top") return window.scrollTo({ top: 0, behavior: "smooth" });
    const toast = rail.querySelector(".rail-toast");
    try { await navigator.clipboard.writeText(location.href); toast.textContent = "Link copied"; }
    catch (err) { toast.textContent = location.href; }
    rail.classList.add("show"); setTimeout(() => rail.classList.remove("show"), 1800);
  });

  // ---------- quick recall (home + practice) ----------
  const recallPool = SESSIONS.flatMap((s) => (s.games || []).filter((g) => g.type === "quiz")
    .flatMap((g) => (g.questions || []).map((q) => ({ q, s }))));
  const recallHTML = (label) => recallPool.length ? `
    <section class="recall">
      <span class="label">${label}</span>
      <div class="recall-grid">
        <div class="recall-panel">
          <div class="recall-q-mark" aria-hidden="true">?</div>
          <p>A random question from any of the ${SESSIONS.length} sessions. How many can you get in a row?</p>
          <div class="streak"><span>Streak</span><b id="streak">0</b></div>
          <button class="btn ghost" id="shuffle">New question <span class="arrow">↻</span></button>
        </div>
        <div class="recall-card" id="recall"></div>
      </div>
    </section>` : "";
  function initRecall() {
    const recall = app.querySelector("#recall");
    if (!recall) return;
    let streak = 0, last = -1;
    const next = () => {
      let k = Math.floor(Math.random() * recallPool.length);
      if (recallPool.length > 1 && k === last) k = (k + 1) % recallPool.length;
      last = k;
      const { q, s } = recallPool[k];
      recall.innerHTML = `
        <span class="schip">${esc(sessLabel(s))}<em>${esc(s.tabLabel || s.title)}</em></span>
        <div class="q-text">${esc(q.q)}</div>
        <div class="options">${q.options.map((o, i) => `<button class="opt" data-k="${i}">${esc(o)}</button>`).join("")}</div>
        <div class="why" hidden></div>`;
      recall.classList.remove("swap"); void recall.offsetWidth; recall.classList.add("swap");
      recall.querySelectorAll(".opt").forEach((b) => b.addEventListener("click", () => {
        const right = +b.dataset.k === q.answer;
        recall.querySelectorAll(".opt").forEach((o) => { o.disabled = true; if (+o.dataset.k === q.answer) o.classList.add("correct"); });
        if (!right) b.classList.add("wrong");
        streak = right ? streak + 1 : 0;
        const st = app.querySelector("#streak"); st.textContent = streak;
        st.classList.remove("pop"); void st.offsetWidth; st.classList.add("pop");
        if (right && streak % 3 === 0) confetti(recall);
        const why = recall.querySelector(".why");
        why.innerHTML = `${right ? "Correct. " : "Not quite. "}${esc(q.why || "")} <a href="${link.session(s, "play")}">Revise ${esc(s.tabLabel || "this session")} →</a>`;
        why.hidden = false;
      }));
    };
    app.querySelector("#shuffle").addEventListener("click", next);
    next();
  }

  const progressChip = (p, note) => `${ring(p.d, p.n, 34)}<span><b>${p.d}/${p.n}</b> games done${note ? `<small>${note}</small>` : ""}</span>`;

  // ---------- HOME ----------
  function renderHome() {
    const tones = ["dark", "mist", "lav", "mist-deep"];
    const tp = totalProgress();
    const resume = lastSession();
    let dismissed = false;
    try { dismissed = sessionStorage.getItem("dp:ann") === (latest && latest.id); } catch (e) { /* ignore */ }
    const firstNum = SESSIONS.find((s) => /^\d+$/.test(s.num || "")) || SESSIONS[0];

    app.innerHTML = `
      <div class="view">
        <div class="hero">
          ${latest && !dismissed ? `
          <div class="announce">
            <span class="ann-ico">${I.down}</span>
            <a href="${link.session(latest)}">New: <b>${esc(latest.tabLabel || latest.title)}</b>, ${esc(sessLabel(latest).toLowerCase())}</a>
            <button class="ann-x" aria-label="Dismiss">×</button>
          </div>` : ""}
          <div class="hero-progress" title="Games you've finished in this browser">${progressChip(tp, tp.d ? "Keep going" : "Play a game to start")}</div>
          ${STAR.replace("<svg", '<svg class="star"')}
          <h1>Every guest speaker, one <span class="pill-word"><span class="rot" aria-live="off">${["page", "game", "quiz", "idea"].map((w, i) => `<span class="${i === 0 ? "on" : ""}">${w}</span>`).join("")}</span><span class="pill-ico">${STAR}</span></span> at a time</h1>
          <p>${esc(SITE.tagline || "")}</p>
          <div class="actions center">
            ${resume ? `<a class="btn" href="${link.session(resume)}">Continue: ${esc(resume.tabLabel)} ${ARROW}</a>`
              : latest ? `<a class="btn" href="${link.session(latest)}">Start with the latest session ${ARROW}</a>` : ""}
            <a class="btn ghost" href="${link.sessions()}">All sessions <span class="arrow">↗</span></a>
          </div>
          ${GRAIN}
          <div class="glow" aria-hidden="true"></div>
          ${coin(firstNum ? numOf(firstNum) : "01", "a")}${coin(latest ? numOf(latest) : "01", "b")}
        </div>

        <section class="trust-strip" aria-label="About this site">
          <div><b data-count="${SESSIONS.length}">${SESSIONS.length}</b><span>sessions, each on its own page</span></div>
          <div><b data-count="${SESSIONS.reduce((a, s) => a + allGames(s).length, 0)}">${SESSIONS.reduce((a, s) => a + allGames(s).length, 0)}</b><span>games with explained answers</span></div>
          <div><b data-count="100" data-suffix="%">100%</b><span>of facts taken from the session decks</span></div>
          <div><b>0</b><span>trackers or accounts: progress stays on your device</span></div>
        </section>

        <section class="about">
          <span class="label">sessions<sup>[01]</sup></span>
          <div class="center-head">
            <h2>Don’t just ${pill("listen", I.play)} to the speakers</h2>
            <p class="lede">Every session of the semester turned into a page you can revise in five minutes: the key ideas, a few games and the original slides.</p>
            <a class="btn ghost" href="${link.sessions()}">Browse all sessions ${ARROW}</a>
          </div>
          <div class="orbit">
            <svg class="orbit-line" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">
              <path d="M-20 60 C 220 300, 420 -40, 640 150 S 1020 280, 1220 20" />
            </svg>
            <div class="stagger" id="stagger">
              ${SESSIONS.map((s, i) => { const p = progress(s); return `
                <a class="scard ${tones[i % tones.length]}" href="${link.session(s)}">
                  <span class="schip">${esc(sessLabel(s))}<em>${esc(fmtDate(s.date))}</em></span>
                  <h3>${esc(s.title)}</h3>
                  <span class="smeta">${esc(s.speakers)}</span>
                  <span class="sprog"><span style="width:${(p.d / Math.max(p.n, 1)) * 100}%"></span></span>
                  <span class="sprog-label">${p.d} of ${p.n} games played</span>
                  <span class="sgo" aria-hidden="true">↗</span>
                </a>`; }).join("")}
              <div class="scard ghost">
                <span class="schip">Up next<em>Next session</em></span>
                <h3>Next speaker</h3>
                <span class="smeta">A new page appears here after each session.</span>
              </div>
            </div>
            <div class="scroll-nav">
              <button class="round" data-dir="-1" aria-label="Scroll left">←</button>
              <button class="round dark" data-dir="1" aria-label="Scroll right">→</button>
            </div>
          </div>
        </section>

        ${recallHTML("quick recall<sup>[02]</sup>")}

        <section class="howto">
          <span class="label">inside each session<sup>[03]</sup></span>
          <div class="center-head">
            <h2>Every session, ready to ${pill("replay", I.down)}</h2>
          </div>
          <div class="diagram">
            <ul class="side left">
              <li><b>Key ideas</b><span>Four cards that sum up the talk</span></li>
              <li><b>Glossary</b><span>Every term from the session</span></li>
              <li><b>Sort, match, order</b><span>Short games that test understanding</span></li>
            </ul>
            <div class="device" aria-hidden="true">
              <div class="device-top"><span>${esc(latest ? sessLabel(latest) : "Session")}</span><span class="dots-mini"><i></i><i></i></span></div>
              <div class="device-title">Lock it<br>in ${STAR}</div>
              <div class="device-chips"><span class="on">Quiz</span><span>Match</span><span>Sort</span></div>
              <div class="device-q">Where should the next S$10,000 go?</div>
              <div class="device-opt">Channel A, ROI 4.0</div>
              <div class="device-opt ok">Channel B, marginal ROI 2.8</div>
              <div class="device-opt">Split it evenly</div>
              <div class="device-foot"><span>Best</span><span>6/6</span></div>
            </div>
            <ul class="side right">
              <li><b>Quick quiz</b><span>An explanation for every answer</span></li>
              <li><b>Original slides</b><span>The full deck, to scroll or download</span></li>
              <li><b>Progress</b><span>Every finished game fills your ring</span></li>
              <li><b>Flashcards</b><span>Flip through every term</span></li>
            </ul>
          </div>
        </section>

        <section class="author-card">
          <div class="author-mono" aria-hidden="true">${esc((SITE.student || "").split(" ").map((w) => w[0]).join(""))}</div>
          <div>
            <span class="label">made by</span>
            <h2>${esc(SITE.student || "")}</h2>
            <p class="lede">${esc(SITE.byline || "")}</p>
            <a class="btn ghost" href="${link.about()}">How this site was made ${ARROW}</a>
          </div>
        </section>
      </div>`;

    const ann = app.querySelector(".ann-x");
    if (ann) ann.addEventListener("click", () => {
      try { sessionStorage.setItem("dp:ann", latest.id); } catch (e) { /* ignore */ }
      app.querySelector(".announce").remove();
    });
    const words = app.querySelectorAll(".rot span");
    if (words.length && !REDUCE) {
      let w = 0;
      setInterval(() => { words[w].classList.remove("on"); w = (w + 1) % words.length; words[w].classList.add("on"); }, 2200);
    }
    const hero = app.querySelector(".hero");
    if (hero && !REDUCE) hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      hero.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    app.querySelectorAll(".scard:not(.ghost)").forEach(tilt);
    const stagger = app.querySelector("#stagger");
    app.querySelectorAll(".scroll-nav .round").forEach((b) =>
      b.addEventListener("click", () => stagger.scrollBy({ left: +b.dataset.dir * 300, behavior: "smooth" }))
    );
    initRecall();
    animate(app);
  }

  // ---------- SESSIONS INDEX ----------
  function renderSessions() {
    const topics = [...new Set(SESSIONS.flatMap((s) => s.topics || []))];
    let active = "All";
    app.innerHTML = `
      <div class="view">
        <header class="page-head">
          <span class="label">sessions<sup>[${SESSIONS.length}]</sup></span>
          <h1>Every session, ${pill("newest", I.down)} first</h1>
          <p class="lede">Each session has its own page with the key ideas, a glossary, games and the original slides. Filter by topic to revise one theme across the semester.</p>
          <div class="chips filter" role="group" aria-label="Filter by topic">
            ${["All", ...topics].map((t) => `<button class="chip" data-t="${esc(t)}" aria-pressed="${t === "All"}">${esc(t)}</button>`).join("")}
          </div>
        </header>
        <ol class="slist" id="slist"></ol>
      </div>`;
    const list = app.querySelector("#slist");
    const draw = () => {
      const rows = SESSIONS.slice().reverse().filter((s) => active === "All" || (s.topics || []).includes(active));
      list.innerHTML = rows.map((s) => { const p = progress(s); return `
        <li>
          <a class="srow" href="${link.session(s)}">
            <span class="snum">${esc(numOf(s))}</span>
            <span class="smain">
              <b>${esc(s.title)}</b>
              <span class="smeta2">${esc(fmtDate(s.date))} — ${esc(s.speakers)}${s.org && s.org !== SITE.school ? `, ${esc(s.org)}` : ""}</span>
              <span class="tags">${(s.topics || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</span>
            </span>
            <span class="sprog2">${ring(p.d, p.n, 30)}<span>${p.d}/${p.n}</span></span>
            <span class="sgo" aria-hidden="true">↗</span>
          </a>
        </li>`; }).join("");
    };
    app.querySelectorAll(".filter .chip").forEach((c) => c.addEventListener("click", () => {
      active = c.dataset.t;
      app.querySelectorAll(".filter .chip").forEach((x) => x.setAttribute("aria-pressed", String(x === c)));
      draw();
    }));
    draw();
    animate(app);
  }

  // ---------- SESSION PAGE ----------
  function renderSession(s) {
    const index = SESSIONS.indexOf(s);
    const games = allGames(s);
    const ideas = s.takeaways || [];
    const sp = progress(s);
    const gloss = (s.games || []).filter((g) => g.type === "match" && g.glossary !== false).flatMap((g) => g.pairs || []);
    const prev = SESSIONS[index - 1], next = SESSIONS[index + 1];
    store.set("last", s.id);
    const slides = s.slides ? asset(s.slides) : "";

    app.innerHTML = `
      <div class="view">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="${link.home()}">Home</a><span>/</span><a href="${link.sessions()}">Sessions</a><span>/</span><span aria-current="page">${esc(s.tabLabel || s.title)}</span></nav>
        <div class="session-hero">
          <span class="label">${esc(sessLabel(s).toLowerCase())}</span>
          <h1>${pillTitle(s.title, s.highlight)}</h1>
          <div class="facts">
            <span class="fact"><b>Date</b> ${esc(fmtDate(s.date))}</span>
            <span class="fact"><b>Speaker</b> ${esc(s.speakers)}</span>
            ${s.org ? `<span class="fact">${esc(s.org)}</span>` : ""}
          </div>
          <p class="lede">${esc(s.summary)}</p>
          <div class="actions">
            ${games.length ? `<a class="btn" href="#play">Play the games ${ARROW}</a>` : ""}
            ${slides ? `<a class="btn ghost" href="${esc(slides)}" target="_blank" rel="noopener">Open slides <span class="arrow">↗</span></a>` : ""}
          </div>
          ${GRAIN}
          ${coin(numOf(s), "b")}
        </div>

        <nav class="subnav" aria-label="On this page">
          ${s.notes ? `<a href="#notes">My notes</a>` : ""}
          ${ideas.length ? `<a href="#ideas">Key ideas</a>` : ""}
          ${gloss.length ? `<a href="#glossary">Glossary</a>` : ""}
          ${games.length ? `<a href="#play">Play</a>` : ""}
          ${slides ? `<a href="#slides">Slides</a>` : ""}
          <span class="subnav-prog" id="subprog">${ring(sp.d, sp.n, 22)}<span>${sp.d}/${sp.n}</span></span>
        </nav>

        ${s.notes || s.stuck ? `
        <section class="notes" id="notes">
          <div class="speaker-card">
            <div class="medal" aria-hidden="true"><span>${esc(s.speakers.split(",")[0].split(" ").map((w) => w[0]).join("").slice(0, 2))}</span></div>
            <span class="label">the speaker</span>
            <h3>${esc(s.speakers.split(",")[0])}</h3>
            <p>${esc(s.speakers.includes("with guest") ? s.speakers.replace(/^.*with guest /, "Guest: ") + (s.org ? ", " + s.org : "") : (s.org || ""))}</p>
          </div>
          <div class="notes-body">
            <span class="label">my notes</span>
            <span class="words-tag">In ${esc((SITE.student || "").split(" ")[0])}’s words</span>
            ${s.notes ? `<p class="notes-text">${esc(s.notes)}</p>` : ""}
            ${s.stuck ? `<figure class="stuck"><figcaption>The idea that stuck</figcaption><blockquote>${esc(s.stuck)}</blockquote></figure>` : ""}
          </div>
        </section>` : ""}

        ${ideas.length ? `
        <section class="services" id="ideas">
          <div class="panel">
            <span class="label on-panel">key ideas<sup>[${ideas.length}]</sup></span>
            <div class="capsule"><span class="cap-num">${esc(numOf(s))}</span><span class="cap-dot"></span></div>
            <span class="float f1"><i></i>${esc(s.speakers.split(",")[0])}</span>
            <span class="float f2">${esc(fmtDate(s.date))}</span>
            <span class="float f3">${I.down}<b>${ideas.length}</b> ideas</span>
            <span class="panel-foot">${I.pin}${esc(SITE.course || "")}, ${esc(SITE.school || "")}</span>
          </div>
          <div class="carousel">
            <div class="chips center" role="tablist" aria-label="Key ideas">
              ${ideas.map((t, i) => `<button class="chip" role="tab" data-idea="${i}" aria-selected="${i === 0}">${esc(t.title)}</button>`).join("")}
            </div>
            <div class="idea-stage" tabindex="0" aria-label="Key ideas: use the arrow keys or swipe">
              <button class="side-arrow" data-step="-1" aria-label="Previous idea">‹</button>
              <div class="idea" id="idea" aria-live="polite"></div>
              <button class="side-arrow" data-step="1" aria-label="Next idea">›</button>
            </div>
            <div class="dots" id="dots">${ideas.map((_, i) => `<span data-d="${i}"></span>`).join("")}</div>
          </div>
        </section>` : ""}

        ${gloss.length ? `
        <section id="glossary">
          <span class="label">glossary<sup>[${gloss.length}]</sup></span>
          <h2>Terms from this session</h2>
          <dl class="gloss">${gloss.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl>
        </section>` : ""}

        ${games.length ? `
        <section id="play">
          <span class="label">play<sup>[${games.length}]</sup></span>
          <div class="play-head">
            <h2>Lock it ${pill("in", I.play)}</h2>
            <div class="hero-progress static" id="sprog">${progressChip(sp)}</div>
          </div>
          <div class="game-shell">
            <div class="chips" role="group" aria-label="Choose a game">
              ${games.map((g, i) => `<button class="chip" data-g="${i}" aria-pressed="${i === 0}">${esc(g.title)}<span class="best" data-best="${i}"></span></button>`).join("")}
            </div>
            <div id="game"></div>
          </div>
        </section>` : ""}

        ${slides ? `
        <section id="slides">
          <span class="label">slides</span>
          <div class="split">
            <h2>The original deck</h2>
            <div class="actions end">
              <a class="btn ghost" href="${esc(slides)}" target="_blank" rel="noopener">Open in a new tab <span class="arrow">↗</span></a>
              <a class="btn ghost" href="${esc(slides)}" download>Download PDF <span class="arrow">↓</span></a>
            </div>
          </div>
          ${window.PREVIEW_MODE
            ? `<div class="slides-frame preview-note"><div>${pill("Preview")}<p>The full deck (${esc(s.slides.split("/").pop())}) is embedded here on the live site.</p></div></div>`
            : `<div id="viewer-host"></div>`}
        </section>` : ""}

        <aside class="source-note">
          ${I.bulb}
          <p><b>Source.</b> Every fact on this page comes from the ${esc(fmtDate(s.date))} session deck, credited to ${esc(s.speakers)}${s.org ? ` (${esc(s.org)})` : ""}. ${esc(s.sourceNote || "")}</p>
        </aside>

        <nav class="prevnext" aria-label="More sessions">
          ${prev ? `<a class="pn prev" href="${link.session(prev)}"><span>← ${esc(sessLabel(prev))}</span><b>${esc(prev.title)}</b></a>` : `<span></span>`}
          ${next ? `<a class="pn next" href="${link.session(next)}"><span>${esc(sessLabel(next))} →</span><b>${esc(next.title)}</b></a>`
            : `<a class="pn next" href="${link.practice()}"><span>Practice →</span><b>Revise across every session</b></a>`}
        </nav>
      </div>`;

    // slide viewer, loaded when the reader gets near it
    const vh = app.querySelector("#viewer-host");
    if (vh) {
      const start = () => slideViewer(vh, slides, s.title);
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { io.disconnect(); start(); } }, { rootMargin: "600px" });
        io.observe(vh);
      } else start();
    }

    // key ideas carousel
    if (ideas.length) {
      let cur = 0;
      const show = (i) => {
        cur = (i + ideas.length) % ideas.length;
        const t = ideas[cur];
        const box = app.querySelector("#idea");
        box.innerHTML = `
          <span class="idea-ico">${IDEA_ICONS[cur % IDEA_ICONS.length]}</span>
          <span class="idea-label">Key idea ${cur + 1} of ${ideas.length}</span>
          <h3>${esc(t.title)}</h3>
          <p>${esc(t.text)}</p>
          ${cur === ideas.length - 1 && games.length
            ? `<a class="btn ghost small" href="#play">Play the games ${ARROW}</a>`
            : `<button class="btn ghost small next-idea">Next idea ${ARROW}</button>`}`;
        box.classList.remove("swap"); void box.offsetWidth; box.classList.add("swap");
        const nx = box.querySelector(".next-idea");
        if (nx) nx.addEventListener("click", () => show(cur + 1));
        app.querySelectorAll("[data-idea]").forEach((c) => c.setAttribute("aria-selected", String(+c.dataset.idea === cur)));
        app.querySelectorAll("#dots span").forEach((d) => d.classList.toggle("on", +d.dataset.d === cur));
      };
      app.querySelectorAll("[data-idea]").forEach((c) => c.addEventListener("click", () => show(+c.dataset.idea)));
      app.querySelectorAll("[data-step]").forEach((b) => b.addEventListener("click", () => show(cur + +b.dataset.step)));
      app.querySelectorAll("#dots span").forEach((d) => d.addEventListener("click", () => show(+d.dataset.d)));
      const stage = app.querySelector(".idea-stage");
      stage.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { show(cur + 1); e.preventDefault(); }
        if (e.key === "ArrowLeft") { show(cur - 1); e.preventDefault(); }
      });
      let sx = null;
      stage.addEventListener("pointerdown", (e) => { sx = e.clientX; });
      stage.addEventListener("pointerup", (e) => {
        if (sx !== null && Math.abs(e.clientX - sx) > 50) show(cur + (e.clientX < sx ? 1 : -1));
        sx = null;
      });
      show(0);
    }

    if (!games.length) return;
    const chips = app.querySelectorAll("[data-g]");
    const refreshBest = () => {
      games.forEach((g, i) => {
        const b = store.get(s.id + ":" + i);
        app.querySelector(`[data-best="${i}"]`).textContent = b ? `✓ ${b}` : "";
      });
      const p = progress(s);
      app.querySelector("#sprog").innerHTML = progressChip(p);
      app.querySelector("#subprog").innerHTML = `${ring(p.d, p.n, 22)}<span>${p.d}/${p.n}</span>`;
      refreshPass();
    };
    const play = (i) => {
      chips.forEach((c) => c.setAttribute("aria-pressed", String(+c.dataset.g === i)));
      mountGame(document.getElementById("game"), games[i], s.id + ":" + i, refreshBest, i + 1 < games.length ? () => play(i + 1) : null);
    };
    chips.forEach((c) => c.addEventListener("click", () => play(+c.dataset.g)));
    refreshBest();
    play(0);
    animate(app);
  }

  // ---------- PRACTICE ----------
  function renderPractice() {
    const tp = totalProgress();
    app.innerHTML = `
      <div class="view">
        <header class="page-head">
          <span class="label">practice</span>
          <h1>Revise the whole ${pill("semester", I.target)}</h1>
          <p class="lede">Random questions from every session, and a checklist of every game so you can see what’s left before the final presentation.</p>
          <div class="hero-progress static big">${progressChip(tp, tp.d === tp.n && tp.n ? "Everything finished" : `${tp.n - tp.d} games to go`)}</div>
        </header>

        ${recallHTML("quick recall")}

        <section>
          <span class="label">checklist<sup>[${tp.n}]</sup></span>
          <h2>Every game, by session</h2>
          <div class="checklist">
            ${SESSIONS.map((s) => { const g = allGames(s); const p = progress(s); return `
              <div class="check-row">
                <a class="check-title" href="${link.session(s)}"><span class="snum">${esc(numOf(s))}</span><span><b>${esc(s.tabLabel || s.title)}</b><small>${esc(fmtDate(s.date))}</small></span></a>
                <div class="check-games">
                  ${g.map((x, i) => { const best = store.get(s.id + ":" + i); return `<a class="cgame${best ? " done" : ""}" href="${link.session(s, "play")}">${best ? "✓ " : ""}${esc(x.title)}${best ? `<em>${esc(best)}</em>` : ""}</a>`; }).join("")}
                </div>
                <span class="sprog2">${ring(p.d, p.n, 30)}<span>${p.d}/${p.n}</span></span>
              </div>`; }).join("")}
          </div>
        </section>
      </div>`;
    initRecall();
    animate(app);
  }

  // ---------- ABOUT ----------
  function renderAbout() {
    const speakers = SESSIONS.filter((s) => s.org && s.org !== SITE.school);
    app.innerHTML = `
      <div class="view">
        <header class="page-head">
          <span class="label">about</span>
          <h1>A revision hub, made with ${pill("care", STAR)}</h1>
          <p class="lede">${esc(SITE.byline || "")}</p>
        </header>

        <section class="member">
          <div class="member-card">
            <div class="mc-top"><span>${esc(SITE.school || "")}</span><span class="mc-chip" aria-hidden="true"></span></div>
            <div class="mc-name">${esc(SITE.student || "")}</div>
            <div class="mc-grid">
              <div><small>Course</small><b>${esc(SITE.course || "")}</b></div>
              <div><small>Term</small><b>${esc(SITE.term || "")}</b></div>
              <div><small>Sessions</small><b>${SESSIONS.length}</b></div>
              <div><small>Pass</small><b>${points()} pts</b></div>
            </div>
            <div class="mc-seal" aria-hidden="true">${esc((SITE.student || "").split(" ").map((w) => w[0]).join(""))}</div>
          </div>
          <div class="member-copy">
            <span class="label">why I made this</span>
            <h2>A study companion I actually wanted to use</h2>
            <p class="lede">Our brief was to build a website with a page for every session, using AI tools. I turned each lecture deck into the few ideas worth remembering, my own notes, and games that make them stick, so revising feels less like rereading slides.</p>
          </div>
        </section>

        <section class="about-grid">
          <article class="about-card">
            <h3>Who made it</h3>
            <p><b>${esc(SITE.student || "")}</b>, student at ${esc(SITE.school || "")}, for the ${esc(SITE.course || "")} course (${esc(SITE.term || "")}) taught by ${esc(SITE.instructor || "")}.</p>
            <p>The brief: build a website with a page for every session of the semester, each with an interactive way to consolidate what was learned.</p>
          </article>
          <article class="about-card">
            <h3>Where the content comes from</h3>
            <p>Every key idea, number and quiz answer is taken from the official session decks shared on the course Moodle, and each session page links to its deck so you can check.</p>
            <p>Guest sessions are credited to their speakers: ${speakers.map((s) => `${esc(s.speakers.replace(/^.*with guest /, ""))} (${esc(s.org)})`).join(", ")}.</p>
          </article>
          <article class="about-card">
            <h3>What was removed</h3>
            <p>Pages listing classmates’ names and presentation slots were removed from the Session 3 deck before publishing. Decks were compressed so they load quickly on phones. The Session 7 PowerPoint was converted to PDF, and hidden slides are not included.</p>
          </article>
          <article class="about-card">
            <h3>Privacy</h3>
            <p>No accounts, cookies, analytics or trackers. Your game progress and best scores are saved only in your own browser and never leave your device.</p>
          </article>
          <article class="about-card">
            <h3>How it’s built</h3>
            <p>Plain HTML, CSS and JavaScript, no framework. Built with Claude Code, stored on GitHub and published with Vercel, the workflow from the Vibe Coding session. A new session takes about five minutes to add.</p>
          </article>
          <article class="about-card">
            <h3>Accessibility</h3>
            <p>Every game works by tapping or with a keyboard, focus is always visible, colour is never the only signal and all motion stops if your device asks for reduced motion.</p>
          </article>
        </section>

        <section class="cta-band">
          <h2>Ready to revise?</h2>
          <div class="actions center">
            <a class="btn" href="${link.session(lastSession() || latest)}">${lastSession() ? "Continue where you left off" : "Start with the latest session"} ${ARROW}</a>
            <a class="btn ghost" href="${link.practice()}">Practice everything <span class="arrow">↗</span></a>
          </div>
        </section>
      </div>`;
    animate(app);
  }

  // ---------- game engine ----------
  function mountGame(root, g, key, onSave, nextGame) {
    const saveBest = (label, value) => {
      const prev = store.get(key + ":v");
      if (prev === null || value > prev) { store.set(key + ":v", value); store.set(key, label); }
      onSave();
    };
    const head = (right) => `<div class="game-head"><div><h3>${esc(g.title)}</h3><p>${esc(g.intro || "")}</p></div>${right || ""}</div>`;
    ({ quiz, match, order, flip, sort, budget }[g.type] || (() => (root.innerHTML = "<p>Unknown game type.</p>")))();

    // --- multiple-choice quiz ---
    function quiz() {
      const qs = g.questions || [];
      let i = 0, score = 0;
      const step = () => {
        if (i >= qs.length) return done();
        const q = qs[i];
        root.innerHTML = head(`<span class="score">${i + 1} / ${qs.length}</span>`) + `
          <div class="q-progress"><span style="width:${(i / qs.length) * 100}%"></span></div>
          <div class="q-text">${esc(q.q)}</div>
          <div class="options">${q.options.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div>
          <div class="why" hidden></div>
          <div class="row-end" hidden><button class="btn next">${i + 1 < qs.length ? "Next" : "See score"} ${ARROW}</button></div>`;
        root.querySelectorAll(".opt").forEach((b) => b.addEventListener("click", () => {
          const k = +b.dataset.k, right = k === q.answer;
          if (right) score++;
          root.querySelectorAll(".opt").forEach((o) => {
            o.disabled = true;
            if (+o.dataset.k === q.answer) o.classList.add("correct");
          });
          if (!right) b.classList.add("wrong");
          const why = root.querySelector(".why");
          why.textContent = (right ? "Correct. " : "Not quite. ") + (q.why || "");
          why.hidden = false;
          root.querySelector(".row-end").hidden = false;
          root.querySelector(".next").focus();
        }));
        root.querySelector(".next").addEventListener("click", () => { i++; step(); });
      };
      const done = () => {
        saveBest(`${score}/${qs.length}`, score / qs.length);
        result(`${score}/${qs.length}`, score === qs.length ? "Perfect — you’ve got this session down." : "Have another go to lock in the rest.", quiz, score === qs.length);
      };
      step();
    }

    // --- match pairs ---
    function match() {
      const pairs = g.pairs || [];
      const right = shuffle(pairs.map((p, i) => ({ text: p[1], i })));
      let sel = null, found = 0, tries = 0;
      root.innerHTML = head(`<span class="score" id="mscore">0 / ${pairs.length}</span>`) + `
        <div class="match">
          <div class="col">${pairs.map((p, i) => `<button class="tile term" data-i="${i}">${esc(p[0])}</button>`).join("")}</div>
          <div class="col">${right.map((r) => `<button class="tile def" data-i="${r.i}">${esc(r.text)}</button>`).join("")}</div>
        </div>`;
      root.querySelectorAll(".tile").forEach((t) => t.addEventListener("click", () => {
        if (t.disabled) return;
        if (!sel || sel.classList.contains(t.classList.contains("term") ? "term" : "def")) {
          if (sel) sel.classList.remove("sel");
          sel = t; t.classList.add("sel"); return;
        }
        tries++;
        if (sel.dataset.i === t.dataset.i) {
          [sel, t].forEach((x) => { x.classList.remove("sel"); x.classList.add("done"); x.disabled = true; });
          found++;
          root.querySelector("#mscore").textContent = `${found} / ${pairs.length}`;
          sel = null;
          if (found === pairs.length) {
            const acc = Math.round((pairs.length / tries) * 100);
            saveBest(`${acc}%`, acc);
            setTimeout(() => result(`${acc}%`, `Accuracy — ${tries} attempts for ${pairs.length} pairs.`, match, acc === 100), 450);
          }
        } else {
          [sel, t].forEach((x) => { x.classList.add("shake"); setTimeout(() => x.classList.remove("shake", "sel"), 380); });
          sel = null;
        }
      }));
    }

    // --- put steps in order ---
    function order() {
      const steps = g.steps || [];
      let cur = shuffle(steps.map((t, i) => ({ t, i })));
      if (steps.length > 1) while (cur.every((c, k) => c.i === k)) cur = shuffle(cur);
      let checks = 0;
      const draw = (marks) => {
        root.innerHTML = head(`<span class="score">${checks ? `check #${checks}` : "unsorted"}</span>`) + `
          <ol class="order">${cur.map((c, k) => `
            <li class="${marks ? (c.i === k ? "ok" : "no") : ""}" draggable="true" data-pos="${k}">
              <span class="grip" aria-hidden="true">⋮⋮</span>
              <span class="txt">${esc(c.t)}</span>
              <button class="mv" data-k="${k}" data-d="-1" aria-label="Move up" ${k === 0 ? "disabled" : ""}>↑</button>
              <button class="mv" data-k="${k}" data-d="1" aria-label="Move down" ${k === cur.length - 1 ? "disabled" : ""}>↓</button>
            </li>`).join("")}
          </ol>
          <div class="row-end order-foot"><span class="hint">Drag the rows, or use the arrows</span><button class="btn check">Check order <span class="arrow">✓</span></button></div>`;
        let from = null;
        root.querySelectorAll(".order li").forEach((li) => {
          li.addEventListener("dragstart", (e) => { from = +li.dataset.pos; li.classList.add("dragging"); e.dataTransfer.effectAllowed = "move"; try { e.dataTransfer.setData("text/plain", String(from)); } catch (x) { /* ignore */ } });
          li.addEventListener("dragend", () => li.classList.remove("dragging"));
          li.addEventListener("dragover", (e) => { e.preventDefault(); li.classList.add("over"); });
          li.addEventListener("dragleave", () => li.classList.remove("over"));
          li.addEventListener("drop", (e) => {
            e.preventDefault();
            const to = +li.dataset.pos;
            if (from === null || from === to) return;
            const [item] = cur.splice(from, 1); cur.splice(to, 0, item);
            from = null; draw(false);
          });
        });
        root.querySelectorAll(".mv").forEach((b) => b.addEventListener("click", () => {
          const k = +b.dataset.k, d = +b.dataset.d;
          [cur[k], cur[k + d]] = [cur[k + d], cur[k]];
          draw(false);
          const again = root.querySelector(`.mv[data-k="${k + d}"][data-d="${d}"]`);
          if (again && !again.disabled) again.focus();
        }));
        root.querySelector(".check").addEventListener("click", () => {
          checks++;
          if (cur.every((c, k) => c.i === k)) {
            saveBest(checks === 1 ? "1st try" : `${checks} tries`, -checks);
            result(checks === 1 ? "First try" : `${checks} tries`, "Every step is in the right place.", order, checks === 1);
          } else draw(true);
        });
      };
      draw(false);
    }

    // --- sort into buckets ---
    function sort() {
      const buckets = g.buckets || [];
      let pool = shuffle((g.items || []).map((it, i) => ({ t: it[0], b: it[1], i })));
      const placed = buckets.map(() => []);
      let sel = null, misses = 0;
      const total = pool.length;
      const draw = () => {
        const done = total - pool.length;
        root.innerHTML = head(`<span class="score">${done} / ${total}</span>`) + `
          <div class="sort-pool" aria-label="Items to sort">
            ${pool.length ? pool.map((p) => `<button class="sort-item${sel === p.i ? " sel" : ""}" draggable="true" data-i="${p.i}">${esc(p.t)}</button>`).join("")
              : `<span class="hint">All sorted.</span>`}
          </div>
          <p class="hint sort-hint">${pool.length ? (sel === null ? "Pick an item, then tap the bucket it belongs in. Or drag it." : "Now tap the bucket it belongs in.") : ""}</p>
          <div class="buckets" style="--n:${buckets.length}">
            ${buckets.map((b, k) => `
              <button class="bucket" data-b="${k}">
                <span class="bucket-name">${esc(b)}</span>
                <span class="bucket-items">${placed[k].map((p) => `<span class="chip-done">${esc(p.t)}</span>`).join("")}</span>
              </button>`).join("")}
          </div>`;
        root.querySelectorAll(".sort-item").forEach((el) => {
          el.addEventListener("click", () => { sel = +el.dataset.i; draw(); });
          el.addEventListener("dragstart", (e) => { sel = +el.dataset.i; try { e.dataTransfer.setData("text/plain", el.dataset.i); } catch (x) { /* ignore */ } });
        });
        root.querySelectorAll(".bucket").forEach((bk) => {
          const drop = () => {
            if (sel === null) return;
            const item = pool.find((p) => p.i === sel);
            if (!item) return;
            if (item.b === +bk.dataset.b) {
              pool = pool.filter((p) => p !== item); placed[item.b].push(item); sel = null;
              if (!pool.length) {
                const acc = Math.round((total / (total + misses)) * 100);
                saveBest(`${acc}%`, acc);
                draw();
                setTimeout(() => result(`${acc}%`, misses ? `${misses} wrong ${misses === 1 ? "drop" : "drops"} on the way.` : "Every item landed first time.", sort, misses === 0), 500);
                return;
              }
              draw();
            } else {
              misses++;
              bk.classList.remove("nope"); void bk.offsetWidth; bk.classList.add("nope");
            }
          };
          bk.addEventListener("click", drop);
          bk.addEventListener("dragover", (e) => { e.preventDefault(); bk.classList.add("over"); });
          bk.addEventListener("dragleave", () => bk.classList.remove("over"));
          bk.addEventListener("drop", (e) => { e.preventDefault(); bk.classList.remove("over"); drop(); });
        });
      };
      draw();
    }

    // --- budget simulator (diminishing returns: return = k * sqrt(spend)) ---
    function budget() {
      const ch = (g.channels || []).map((c) => ({ ...c, s: c.start || 0 }));
      const T = g.total, step = g.step || 5000, cur = g.currency || "$";
      const ret = (c, s) => c.k * Math.sqrt(Math.max(s, 0));
      const best = Math.sqrt(T * ch.reduce((a, c) => a + c.k * c.k, 0));
      const money = (n) => cur + Math.round(n).toLocaleString("en-US");
      let locked = false;
      const draw = () => {
        const used = ch.reduce((a, c) => a + c.s, 0), left = T - used;
        const total = ch.reduce((a, c) => a + ret(c, c.s), 0);
        const pct = Math.round((total / best) * 1000) / 10;
        const nexts = ch.map((c) => ret(c, c.s + step) - ret(c, c.s));
        const top = Math.max(...nexts);
        root.innerHTML = head(`<span class="score">${pct}% of best</span>`) + `
          <div class="budget">
            ${ch.map((c, i) => `
              <div class="bud-row">
                <div class="bud-name"><b>${esc(c.name)}</b><span>${money(c.s)}</span></div>
                <div class="bud-bar"><span style="width:${(c.s / T) * 100}%"></span></div>
                <div class="bud-next${nexts[i] === top ? " hot" : ""}">next ${money(step)} earns <b>${money(nexts[i])}</b></div>
                <div class="bud-btns">
                  <button class="mv" data-c="${i}" data-d="-1" aria-label="Take ${money(step)} from ${esc(c.name)}" ${c.s < step || locked ? "disabled" : ""}>−</button>
                  <button class="mv" data-c="${i}" data-d="1" aria-label="Add ${money(step)} to ${esc(c.name)}" ${left < step || locked ? "disabled" : ""}>+</button>
                </div>
              </div>`).join("")}
          </div>
          <div class="bud-foot">
            <div><span class="hint">Unallocated</span><b>${money(left)}</b></div>
            <div><span class="hint">Estimated return</span><b>${money(total)}</b></div>
            <button class="btn check" ${left !== 0 ? "disabled" : ""}>Lock in plan <span class="arrow">✓</span></button>
          </div>
          <p class="hint">Tip: take money from the channel whose next ${money(step)} earns least and give it to the one that earns most.</p>`;
        root.querySelectorAll(".bud-btns .mv").forEach((b) => b.addEventListener("click", () => {
          const c = ch[+b.dataset.c], d = +b.dataset.d;
          c.s = Math.max(0, c.s + d * step); draw();
        }));
        root.querySelector(".check").addEventListener("click", () => {
          saveBest(`${pct}%`, pct);
          result(`${pct}%`, pct >= 98 ? "Marginal returns are balanced. That’s the best split on this grid." : "Close. Keep moving money towards the channel whose next dollar earns most.", () => { ch.forEach((c) => (c.s = c.start || 0)); draw(); }, pct >= 98);
        });
      };
      draw();
    }

    // --- flashcards ---
    function flip() {
      let cards = (g.cards || []).slice(), i = 0;
      const seen = new Set();
      const draw = () => {
        const [front, back] = cards[i];
        root.innerHTML = head(`<span class="score">${i + 1} / ${cards.length}</span>`) + `
          <div class="flip-wrap">
            <button class="flip-card" aria-label="Flip card">
              <span class="flip-inner">
                <span class="face front"><span class="mono">term</span><b>${esc(front)}</b><small>tap to flip</small></span>
                <span class="face back"><span class="mono">meaning</span><b>${esc(back)}</b></span>
              </span>
            </button>
          </div>
          <div class="flip-nav">
            <button class="round dark" data-f="-1" aria-label="Previous card">←</button>
            <div class="flip-dots">${cards.map((_, k) => `<span class="${k === i ? "on" : ""} ${seen.has(k) ? "seen" : ""}"></span>`).join("")}</div>
            <button class="round dark" data-f="1" aria-label="Next card">→</button>
          </div>
          <div class="row-end center"><button class="btn ghost small shuffle">Shuffle deck <span class="arrow">↻</span></button></div>`;
        const card = root.querySelector(".flip-card");
        card.addEventListener("click", () => {
          card.classList.toggle("flipped");
          if (card.classList.contains("flipped")) {
            seen.add(i);
            root.querySelectorAll(".flip-dots span")[i].classList.add("seen");
            if (seen.size === cards.length && store.get(key + ":v") === null) {
              saveBest("all seen", 1);
              confetti(root);
            }
          }
        });
        root.querySelectorAll("[data-f]").forEach((b) => b.addEventListener("click", () => {
          i = (i + +b.dataset.f + cards.length) % cards.length; draw();
        }));
        root.querySelector(".shuffle").addEventListener("click", () => { cards = shuffle(cards); seen.clear(); i = 0; draw(); });
      };
      draw();
    }

    function result(big, text, again, perfect) {
      root.innerHTML = head() + `
        <div class="result">
          ${perfect ? `<span class="badge">${STAR} Perfect</span>` : ""}
          <div class="big">${esc(big)}</div>
          <p>${esc(text)}</p>
          <div class="result-actions">
            <button class="btn ghost again">Play again <span class="arrow">↻</span></button>
            ${nextGame ? `<button class="btn next-game">Next game ${ARROW}</button>` : ""}
          </div>
        </div>`;
      root.querySelector(".again").addEventListener("click", again);
      const ng = root.querySelector(".next-game");
      if (ng) ng.addEventListener("click", nextGame);
      if (perfect) confetti(root);
    }
  }

  // ---------- intro invitation (home only, once per browser session) ----------
  function intro() {
    let seen = false;
    try { seen = sessionStorage.getItem("dp:intro") === "1"; } catch (e) { /* ignore */ }
    if (seen) return;
    const el = document.createElement("div");
    el.className = "intro";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "Welcome");
    const initials = (SITE.student || "").split(" ").map((w) => w[0]).join("");
    el.innerHTML = `
      <div class="invite">
        <div class="seal" aria-hidden="true">${esc(initials)}</div>
        <span class="kicker">${esc(SITE.school || "")}, ${esc(SITE.term || "")}</span>
        <h1>The Digital<br>Platforms <em>Edit</em></h1>
        <p>${SESSIONS.length} sessions, ${SESSIONS.reduce((a, s) => a + allGames(s).length, 0)} games and every deck, curated by ${esc(SITE.student || "")}.</p>
        <button class="btn enter">Enter the edit ${ARROW}</button>
        <button class="skip-intro">Skip intro</button>
      </div>`;
    document.body.appendChild(el);
    document.body.classList.add("intro-open");
    const close = () => {
      try { sessionStorage.setItem("dp:intro", "1"); } catch (e) { /* ignore */ }
      el.classList.add("out");
      document.body.classList.remove("intro-open");
      setTimeout(() => el.remove(), REDUCE ? 0 : 950);
      document.removeEventListener("keydown", onKey);
    };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    el.querySelector(".enter").addEventListener("click", close);
    el.querySelector(".skip-intro").addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    el.querySelector(".enter").focus();
  }

  // ---------- boot ----------
  chrome();
  if (PAGE === "home") intro();
  if (PAGE === "home") {
    // old links like /#geo-china go to the session's own page
    const legacy = SESSIONS.find((s) => s.id === location.hash.slice(1).split("/")[0]);
    if (legacy) { location.replace(link.session(legacy, location.hash.includes("/play") ? "play" : "")); return; }
    renderHome();
    window.addEventListener("hashchange", () => {
      const s = SESSIONS.find((x) => x.id === location.hash.slice(1).split("/")[0]);
      if (s) location.replace(link.session(s));
    });
  } else if (PAGE === "sessions") {
    renderSessions();
  } else if (PAGE === "session") {
    const s = SESSIONS.find((x) => x.id === BODY.dataset.id);
    if (s) {
      renderSession(s);
      const el = location.hash && document.getElementById(location.hash.slice(1));
      if (el) el.scrollIntoView();
    } else {
      app.innerHTML = `<div class="view page-head"><h1>Session not found</h1><p class="lede">There is no session with this address yet. <a href="${link.sessions()}">See all sessions</a>.</p></div>`;
    }
  } else if (PAGE === "practice") {
    renderPractice();
  } else if (PAGE === "about") {
    renderAbout();
  }
})();
