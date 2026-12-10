/* ============================================================
   برومبتي — منطق الصفحة: عرض على دفعات، بحث، تصفية، نسخ
   ============================================================ */
(function () {
  "use strict";

  var cfg = window.SITE_CONFIG || { name: "مكتبة برومبتات", tagline: "", description: "", version: "" };
  var sections = window.SECTIONS || [];
  var prompts = window.PROMPTS || [];
  var CHUNK = 24;

  /* ---------- حقن الاسم من الإعدادات ---------- */
  document.title = cfg.title || (cfg.name + " · " + cfg.tagline);
  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", cfg.seoDescription || cfg.description);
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

  function esc(s) {
    return (s == null ? "" : String(s))
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  var secById = {};
  sections.forEach(function (s) { secById[s.id] = s; });

  /* ---------- فهرس البحث ---------- */
  var index = prompts.map(function (p) {
    return norm([p.title_ar, p.title_en, p.desc_ar, p.desc_en,
      (p.tags_ar || []).join(" "), (p.tags_en || []).join(" "), p.ar, p.en].join(" "));
  });

  /* ---------- عناصر ---------- */
  var navChips = document.getElementById("navChips");
  var filterRow = document.getElementById("filterRow");
  var grid = document.getElementById("grid");
  var meta = document.getElementById("resultsMeta");
  var sectionDesc = document.getElementById("sectionDesc");
  var emptyEl = document.getElementById("empty");
  var searchInput = document.getElementById("searchInput");
  var toast = document.getElementById("toast");
  var loadWrap = document.getElementById("loadWrap");
  var loadBtn = document.getElementById("loadBtn");

  var state = { q: "", section: "all", shown: CHUNK };
  var matches = [];

  function countIn(id) {
    var n = 0;
    for (var i = 0; i < prompts.length; i++) if (prompts[i].section === id) n++;
    return n;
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
  function addFilter(id, label, color, count) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "filter";
    b.dataset.section = id;
    if (color) b.style.setProperty("--sec", color);
    b.innerHTML = '<span class="swatch"></span><span>' + esc(label) + '</span><span class="count">' + count + "</span>";
    b.addEventListener("click", function () { setSection(id); });
    filterRow.appendChild(b);
  }
  addFilter("all", "كل الأقسام", "#FFC15E", prompts.length);
  sections.forEach(function (s) { addFilter(s.id, s.ar, s.color, countIn(s.id)); });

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

  /* ---------- بناء كارت ---------- */
  function createCard(p) {
    var sec = secById[p.section] || { ar: p.section, color: "#FFC15E" };
    var art = document.createElement("article");
    art.className = "card";
    art.style.setProperty("--sec", sec.color);
    art.dataset.section = p.section;
    art.dataset.lang = "ar";

    var tagsHtml = (p.tags_ar || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");

    art.innerHTML =
      '<div class="card-top">' +
        '<span class="pill"><span class="dot"></span>' + esc(sec.ar) + "</span>" +
        '<span class="idx">' + String(p._n).padStart(2, "0") + "</span>" +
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

    var copyBtn = art.querySelector(".btn-copy");
    copyBtn.addEventListener("click", function () {
      var lang = art.dataset.lang;
      copyText(lang === "en" ? p.en : p.ar).then(function (ok) {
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
        art.classList.remove("expanded");
        moreBtn.setAttribute("aria-expanded", "false");
        moreBtn.textContent = "عرض البرومبت كامل";
      }
      queueOverflowCheck(art);
    });

    var moreBtn = art.querySelector(".btn-more");
    moreBtn.addEventListener("click", function () {
      var open = !art.classList.contains("expanded");
      art.classList.toggle("expanded", open);
      moreBtn.setAttribute("aria-expanded", open ? "true" : "false");
      moreBtn.textContent = open ? "تصغير" : "عرض البرومبت كامل";
    });

    return art;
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

  /* ---------- زرار المشاركة ---------- */
  (function () {
    var btn = document.getElementById("shareBtn");
    var menu = document.getElementById("shareMenu");
    if (!btn || !menu) return;

    var canonical = document.querySelector('link[rel="canonical"]');
    var live = location.protocol === "http:" || location.protocol === "https:";
    var pageUrl = live ? (location.origin + location.pathname)
      : (canonical && canonical.href ? canonical.href : "");
    if (!pageUrl) pageUrl = "https://prompti.pages.dev/";

    var shareText = "٤٤٥ برومبت عربي جاهز للنسخ، مجاني وبدون تسجيل:";
    var shareMsg = shareText + " " + pageUrl;

    var wa = document.getElementById("shareWa");
    var fb = document.getElementById("shareFb");
    var xx = document.getElementById("shareX");
    var cp = document.getElementById("shareCopy");
    if (wa) wa.href = "https://wa.me/?text=" + encodeURIComponent(shareMsg);
    if (fb) fb.href = "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(pageUrl);
    if (xx) xx.href = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(shareText) +
      "&url=" + encodeURIComponent(pageUrl);

    function openMenu() {
      menu.hidden = false;
      btn.setAttribute("aria-expanded", "true");
    }
    function closeMenu() {
      if (menu.hidden) return;
      menu.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    }

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (menu.hidden) openMenu(); else closeMenu();
    });

    document.addEventListener("click", function (e) {
      if (menu.hidden) return;
      if (!menu.contains(e.target) && e.target !== btn) closeMenu();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });

    if (cp) {
      cp.addEventListener("click", function () {
        copyText(pageUrl).then(function (ok) {
          showToast(ok ? "تم نسخ لينك الموقع" : "مقدرتش أنسخ، حدد اللينك وانسخه يدويًا");
          closeMenu();
        });
      });
    }

    Array.prototype.forEach.call(menu.querySelectorAll("a.share-item"), function (a) {
      a.addEventListener("click", function () { setTimeout(closeMenu, 150); });
    });
  })();

  /* ---------- فورم «اطلب برومبت» ---------- */
  (function () {
    var modal = document.getElementById("requestModal");
    var openBtn = document.getElementById("requestBtn");
    var form = document.getElementById("requestForm");
    var doneBox = document.getElementById("reqDone");
    var errBox = document.getElementById("reqError");
    var submitBtn = document.getElementById("reqSubmit");
    var promptField = document.getElementById("reqPrompt");
    var detailsField = document.getElementById("reqDetails");
    var emailField = document.getElementById("reqEmail");
    var typeField = document.getElementById("reqType");
    var doneMsg = document.getElementById("reqDoneMsg");
    var reqCfg = cfg.requestForm || {};
    if (!modal || !openBtn || !form) return;

    var lastFocus = null;
    var busy = false;

    function openModal() {
      lastFocus = document.activeElement;
      form.hidden = false;
      doneBox.hidden = true;
      errBox.hidden = true;
      modal.hidden = false;
      document.body.classList.add("modal-open");
      setTimeout(function () { if (promptField) promptField.focus(); }, 50);
    }

    function closeModal() {
      if (busy) return;
      modal.hidden = true;
      document.body.classList.remove("modal-open");
      if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
    }

    function showError(msg) {
      errBox.textContent = msg;
      errBox.hidden = false;
    }

    openBtn.addEventListener("click", openModal);

    try {
      var qp = new URLSearchParams(window.location.search);
      if (qp.get("type") === "custom" && typeField) typeField.value = "custom";
    } catch (e) {}
    if (window.location.hash === "#request") { setTimeout(openModal, 80); }

    Array.prototype.forEach.call(modal.querySelectorAll("[data-close-request]"), function (el) {
      el.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (busy) return;
      errBox.hidden = true;

      var prompt = (promptField.value || "").trim();
      var details = (detailsField.value || "").trim();
      var email = (emailField.value || "").trim();
      var reqType = (typeField && typeField.value === "custom") ? "custom" : "library";

      if (prompt.length < 4) {
        showError("اكتب البرومبت اللي محتاجه الأول.");
        promptField.focus();
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        showError("الإيميل شكله مش مظبوط. صحّحه أو سيب الخانة فاضية.");
        emailField.focus();
        return;
      }
      if (reqType === "custom" && !email) {
        showError("الإيميل مطلوب في الطلب المدفوع، عشان نقدر نرد عليك بتأكيد السعر وطريقة الدفع.");
        emailField.focus();
        return;
      }
      if (!reqCfg.accessKey) {
        showError("الفورم لسه مش متظبط. جرّب تاني بعد شوية.");
        return;
      }

      var payload = {
        access_key: reqCfg.accessKey,
        subject: reqType === "custom" ? "طلب برومبت مخصوص (مدفوع) من الموقع" : "طلب برومبت للمكتبة (مجاني) من الموقع",
        from_name: "مكتبة برومبتات",
        "البرومبت المطلوب": prompt,
        "تفاصيل إضافية": details || "-",
        "نوع الطلب": reqType === "custom" ? "مدفوع (رد خلال ٢٤–٤٨ ساعة)" : "مجاني (للمكتبة)",
        "إيميل للرد": email || "مش متاح"
      };
      if (email) payload.replyto = email;

      busy = true;
      submitBtn.disabled = true;
      submitBtn.textContent = "بيتبعت…";

      fetch(reqCfg.endpoint || "https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (r) {
          return r.json().then(function (d) { return { ok: r.ok, data: d }; });
        })
        .then(function (res) {
          if (!res.ok || !res.data || res.data.success !== true) {
            throw new Error((res.data && res.data.message) || "send failed");
          }
          if (doneMsg) {
            doneMsg.innerHTML = reqType === "custom"
              ? "وصل طلبك، شكراً!<br>هنرد عليك على إيميلك بتأكيد السعر وطريقة الدفع في أقرب وقت."
              : "وصل طلبك، شكراً!<br>هنضيفه للمكتبة في أقرب وقت.";
          }
          form.reset();
          form.hidden = true;
          errBox.hidden = true;
          doneBox.hidden = false;
          showToast("وصل طلبك، شكراً!");
        })
        .catch(function () {
          showError("مقدرتش أبعت الطلب دلوقتي. جرّب تاني بعد شوية.");
        })
        .then(function () {
          busy = false;
          submitBtn.disabled = false;
          submitBtn.textContent = "ابعت الطلب";
        });
    });
  })();

  /* ---------- العرض ---------- */
  function appendCards(list) {
    var frag = document.createDocumentFragment();
    var created = [];
    for (var i = 0; i < list.length; i++) {
      var card = createCard(list[i]);
      frag.appendChild(card);
      created.push(card);
    }
    grid.appendChild(frag);
    requestAnimationFrame(function () {
      for (var j = 0; j < created.length; j++) queueOverflowCheck(created[j]);
    });
  }

  function render() {
    var q = norm(state.q);
    matches = [];
    for (var i = 0; i < prompts.length; i++) {
      if (state.section !== "all" && prompts[i].section !== state.section) continue;
      if (q && index[i].indexOf(q) === -1) continue;
      matches.push(prompts[i]);
    }

    state.shown = CHUNK;
    grid.innerHTML = "";
    appendCards(matches.slice(0, state.shown));
    updateChrome();
  }

  function updateChrome() {
    var remaining = matches.length - state.shown;
    emptyEl.hidden = matches.length !== 0;
    loadWrap.hidden = remaining <= 0;
    if (remaining > 0) {
      loadBtn.textContent = "اعرض " + Math.min(CHUNK, remaining) + " برومبت كمان";
    }

    var label = state.section === "all" ? "كل الأقسام" : (secById[state.section] ? secById[state.section].ar : "");
    var q = state.q.trim();
    meta.textContent = "بتشوف " + Math.min(state.shown, matches.length) + " من " + matches.length +
      (state.section === "all" ? " برومبت في كل الأقسام" : " برومبت في " + label) +
      (q ? ' · بحث: "' + q + '"' : "");

    if (state.section !== "all" && secById[state.section] && secById[state.section].desc) {
      sectionDesc.textContent = secById[state.section].desc;
      sectionDesc.hidden = false;
    } else {
      sectionDesc.hidden = true;
    }
  }

  loadBtn.addEventListener("click", function () {
    var from = state.shown;
    var to = Math.min(from + CHUNK, matches.length);
    appendCards(matches.slice(from, to));
    state.shown = to;
    updateChrome();
  });

  /* ---------- تفاعل البحث ---------- */
  var searchTimer;
  searchInput.addEventListener("input", function () {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      state.q = searchInput.value;
      render();
    }, 140);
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

  /* ---------- عدّاد الزيارات ---------- */
  (function () {
    var wrap = document.getElementById("visits");
    var num = document.getElementById("visitCount");
    if (!wrap || !num) return;
    var readOnly = location.search.indexOf("nocount") !== -1;
    var url = "https://abacus.jasoncameron.dev/" + (readOnly ? "get" : "hit") + "/prompti-ahmad/visits";
    fetch(url, { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && typeof d.value === "number") {
          num.textContent = d.value;
        }
      })
      .catch(function () {});

    /* ---------- عدّاد المصدر: ?ref=xxx ---------- */
    if (!readOnly) {
      var refMatch = location.search.match(/[?&]ref=([^&#]*)/);
      if (refMatch) {
        var ref = "";
        try { ref = decodeURIComponent(refMatch[1]); } catch (e) { ref = refMatch[1]; }
        ref = ref.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 20);
        if (ref) {
          fetch("https://abacus.jasoncameron.dev/hit/prompti-" + ref + "/visits", { cache: "no-store" })
            .catch(function () {});
        }
      }
    }
  })();

  /* ---------- أرقام الهيرو ---------- */
  var statCount = document.getElementById("statCount");
  var statSections = document.getElementById("statSections");
  if (statCount) statCount.textContent = prompts.length;
  if (statSections) statSections.textContent = sections.length;

  /* ---------- تشغيل ---------- */
  prompts.forEach(function (p, i) { p._n = i + 1; });
  syncControls();
  render();

  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      Array.prototype.forEach.call(grid.children, queueOverflowCheck);
    }, 150);
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      Array.prototype.forEach.call(grid.children, queueOverflowCheck);
    });
  }
})();
