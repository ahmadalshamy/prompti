/* نسخ البرومبت من صفحات المهام */
(function () {
  "use strict";
  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".copy-btn");
    if (!btn) return;
    var block = btn.closest(".pblock");
    var pre = block && block.querySelector(".pblock-text");
    if (!pre) return;
    var text = pre.textContent;
    var done = function () {
      btn.textContent = "تم النسخ";
      btn.classList.add("copied");
      setTimeout(function () { btn.textContent = "نسخ"; btn.classList.remove("copied"); }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(text, done); });
    } else { fallback(text, done); }
  });
  function fallback(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); done(); } catch (err) {}
    document.body.removeChild(ta);
  }
})();
