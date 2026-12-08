/* ============================================================
   برومبتي — منطق الصفحة: عرض، بحث، تصفية، نسخ
   ============================================================ */
(function () {
  "use strict";

  var cfg = window.SITE_CONFIG || { name: "مكتبة برومبتات", tagline: "", description: "", version: "" };
  var sections = window.SECTIONS || [];
  var prompts = window.PROMPTS || [];

  /* ---------- حقن الاسم من الإعدادات ---------- */
  document.title = cfg.name + " · " + cfg.tagline;
  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", cfg.description);
  bindText("[data-site-name]", cfg.name);
  bindText("[data-site-tagline]", cfg.tagline);
  bindText("[data-site-desc]", cfg.description);
  bindText("[data-site-version]", cfg.version);

  function bindText(sel, value) {
    Array.prototype.forEach.call(document.querySelectorAll(sel), function (el) {
      el.textContent = value;
    });
  }

  /* ---------- أدوات بحث ---------- */
  function norm(s) {
    return (s || "")
      .toString()
      .toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640\u200c\u200f\u200e]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/\s+/g, " ")
      .trim();
  }

  var secById = {};
  sections.forEach(function (s) { secById[s.id] = s; });

  /* ---------- بناء أزرار الأقسام ---------- */
  var navChips = document.getElementById("navChips");
  var filterRow = document.getElementById("filterRow");
  var grid = document.getElementById("grid");
  var meta = document.getElementById("resultsMeta");
  var emptyEl = document.getElementById("empty");
  var searchInput = document.getElementById("searchInput");
  var toast = document.getElementById("toast");

  var state = { q: "", section: "all" };

  function countIn(id) {
    return prompts.filter(function (p) { return p.section === id; }).length;
  }

  /* شرائح الهيدر */
  var navAll = document.createElement("button");
  navAll.type = "button";
  navAll.className = "nav-chip";
  navAll.textContent = "كل البرومبتات";
  navAll.dataset.section = "all";
  navAll.addEventListener("click", function () { setSection("all"); });
  navChips.appendChild(navAll);

  sections.forEach(function (s) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "nav-chip";
    b.textContent = s.ar;
    b.dataset.section = s.id;
    b.addEventListener("click", function () { setSection(s.id); });
    navChips.appendChild(b);
  });

  /* فلاتر المكتبة */
  var allBtn = document.createElement("button");
  allBtn.type = "button";
  allBtn.className = "filter";
  allBtn.dataset.section = "all";
  allBtn.innerHTML = '<span class="swatch" style="--sec:#FFC15E"></span><span>كل الأقسام</span><span class="count">' + prompts.length + "</span>";
  allBtn.addEventListener("click", function () { setSection("all"); });
  filterRow.appendChild(allBtn);

  sections.forEach(function (s) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "filter";
    b.dataset.section = s.id;
    b.style.setProperty("--sec", s.color);
    b.innerHTML =
      '<span class="swatch"></span><span>' + s.ar + '</span><span class="count">' + countIn(s.id) + "</span>";
    b.addEventListener("click", function () { setSection(s.id); });
    filterRow.appendChild(b);
  });

  function setSection(id) {
    state.section = id;
    syncControls();
    render();
    if (id !== "all") {
      var target = document.getElementById("library");
      if (target && target.getBoundingClientRect().top < 0) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function syncControls() {
    Array.prototype.forEach.call(document.querySelectorAll(".filter"), function (b) {
      b.setAttribute("aria-pressed", b.dataset.section === state.section ? "true" : "false");
    });
    Array.prototype.forEach.call(document.querySelectorAll(".nav-chip"), function (b) {
      b.setAttribute("aria-selected", b.dataset.section === state.section ? "true" : "false");
    });
  }

  /* ---------- بناء الكروت ---------- */
  var cards = [];

  prompts.forEach(function (p, i) {
    var sec = secById[p.section] || { ar: p.section, color: "#FFC15E" };
    var art = document.createElement("article");
    art.className = "card";
    art.style.setProperty("--sec", sec.color);
    art.dataset.section = p.section;
    art.dataset.lang = "ar";

    var searchBlob = norm(
      [p.title_ar, p.title_en, p.desc_ar, p.desc_en, (p.tags_ar || []).join(" "), (p.tags_en || []).join(" "), p.ar, p.en].join(" ")
    );
    art.dataset.blob = searchBlob;

    var tagsHtml = (p.tags_ar || [])
      .map(function (t) { return "<li>" + esc(t) + "</li>"; })
      .join("");

    art.innerHTML =
      '<div class="card-top">' +
        '<span class="pill"><span class="dot"></span>' + esc(sec.ar) + "</span>" +
        '<span class="idx">' + String(i + 1).padStart(2, "0") + "</span>" +
      "</div>" +
      "<h3>" + esc(p.title_ar) + "</h3>" +
      '<p class="desc">' + esc(p.desc_ar) + "</p>" +
      '<div class="prompt">' +
        '<pre class="prompt-text p-ar" dir="rtl">' + esc(p.ar) + "</pre>" +
        '<pre class="prompt-text p-en" dir="ltr" hidden>' + esc(p.en) + "</pre>" +
      "</div>" +
      '<button class="btn-more" type="button" aria-expanded="false">عرض البرومبت كامل</button>' +
      '<div class="card-actions">' +
        '<button class="btn-copy" type="button">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 5.5A2.5 2.5 0 0 0 12.5 3H6.5A2.5 2.5 0 0 0 4 5.5v6A2.5 2.5 0 0 0 6.5 14"/></svg>' +
          "<span>نسخ البرومبت</span>" +
        "</button>" +
        '<button class="btn-ghost btn-lang" type="button" aria-pressed="false">English</button>' +
      "</div>" +
      '<ul class="tags">' + tagsHtml + "</ul>";

    /* نسخ */
    var copyBtn = art.querySelector(".btn-copy");
    copyBtn.addEventListener("click", function () {
      var lang = art.dataset.lang;
      var text = lang === "en" ? p.en : p.ar;
      copyText(text).then(function (ok) {
        if (!ok) { showToast("مقدرتش أنسخ، حدد النص وانسخه يدوياً"); return; }
        copyBtn.classList.add("copied");
        copyBtn.querySelector("span").textContent = "تم النسخ";
        setTimeout(function () {
          copyBtn.classList.remove("copied");
          copyBtn.querySelector("span").textContent = "نسخ البرومبت";
        }, 1600);
        showToast(lang === "en" ? "تم نسخ النسخة الإنجليزية" : "تم نسخ البرومبت");
      });
    });

    /* تبديل اللغة */
    var langBtn = art.querySelector(".btn-lang");
    langBtn.addEventListener("click", function () {
      var toEn = art.dataset.lang !== "en";
      art.dataset.lang = toEn ? "en" : "ar";
      art.querySelector(".p-ar").hidden = toEn;
      art.querySelector(".p-en").hidden = !toEn;
      langBtn.textContent = toEn ? "عربي" : "English";
      langBtn.setAttribute("aria-pressed", toEn ? "true" : "false");
      var moreBtn = art.querySelector(".btn-more");
      if (art.classList.contains("expanded")) {
        // أعد قياس الطول في اللغة الجديدة
        art.classList.remove("expanded");
        moreBtn.setAttribute("aria-expanded", "false");
        moreBtn.textContent = "عرض البرومبت كامل";
      }
      queueOverflowCheck(art);
    });

    /* عرض الكامل */
    var moreBtn = art.querySelector(".btn-more");
    moreBtn.addEventListener("click", function () {
      var open = !art.classList.contains("expanded");
      art.classList.toggle("expanded", open);
      moreBtn.setAttribute("aria-expanded", open ? "true" : "false");
      moreBtn.textContent = open ? "تصغير" : "عرض البرومبت كامل";
    });

    grid.appendChild(art);
    cards.push(art);
  });

  function esc(s) {
    return (s == null ? "" : String(s))
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function queueOverflowCheck(card) {
    requestAnimationFrame(function () {
      var pre = card.querySelector(".prompt-text:not([hidden])");
      var moreBtn = card.querySelector(".btn-more");
      if (!pre || !moreBtn) return;
      var overflowing = pre.scrollHeight > pre.clientHeight + 2;
      moreBtn.style.display = (overflowing || card.classList.contains("expanded")) ? "block" : "none";
    });
  }

  /* ---------- نسخ ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  var toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2000);
  }

  /* ---------- تصفية ---------- */
  function render() {
    var q = norm(state.q);
    var visible = 0;
    cards.forEach(function (card) {
      var okSection = state.section === "all" || card.dataset.section === state.section;
      var okQuery = !q || card.dataset.blob.indexOf(q) !== -1;
      var show = okSection && okQuery;
      card.hidden = !show;
      if (show) visible++;
    });

    emptyEl.hidden = visible !== 0;

    var label = state.section === "all" ? "كل الأقسام" : (secById[state.section] ? secById[state.section].ar : "");
    meta.textContent = visible === prompts.length && !q
      ? "بتشوف كل البرومبتات (" + prompts.length + ") في " + label
      : "بتشوف " + visible + " من " + prompts.length + (q ? ' · بحث: "' + state.q.trim() + '"' : "");

    if (visible) {
      requestAnimationFrame(function () {
        cards.forEach(function (c) { if (!c.hidden) queueOverflowCheck(c); });
      });
    }
  }

  searchInput.addEventListener("input", function () {
    state.q = searchInput.value;
    render();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
    if (e.key === "Escape" && document.activeElement === searchInput) {
      searchInput.value = "";
      state.q = "";
      render();
      searchInput.blur();
    }
  });

  document.getElementById("resetBtn").addEventListener("click", function () {
    searchInput.value = "";
    state.q = "";
    setSection("all");
  });

  /* ---------- أرقام الهيرو ---------- */
  var statCount = document.getElementById("statCount");
  var statSections = document.getElementById("statSections");
  if (statCount) statCount.textContent = prompts.length;
  if (statSections) statSections.textContent = sections.length;

  /* ---------- تشغيل ---------- */
  syncControls();
  render();
  window.addEventListener("resize", function () {
    cards.forEach(function (c) { if (!c.hidden) queueOverflowCheck(c); });
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      cards.forEach(function (c) { if (!c.hidden) queueOverflowCheck(c); });
    });
  }
})();
