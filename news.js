/* ============================================================================
   NEWS RENDER — turns window.NEWS (from news-data.js) into the homepage feed,
   newest first. Edit the data in news-data.js (or use edit.html), not this file.
   ========================================================================== */
(function () {
  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function label(d) {
    const m = /^(\d{4})-(\d{2})/.exec(d || "");
    return m ? MONTHS[parseInt(m[2], 10) - 1] + " " + m[1] : esc(d);
  }
  window.renderNews = function (id, limit) {
    const el = document.getElementById(id);
    if (!el) return;
    let list = (window.NEWS || []).slice().sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
    if (limit) list = list.slice(0, limit);
    el.innerHTML = list.map(n =>
      '<li><time datetime="' + esc(n.date) + '">' + label(n.date) + "</time><p>" + (n.text || "") + "</p></li>"
    ).join("");
  };
})();
