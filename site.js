/* Ember & Icon: progressive enhancement only.
   The full episode catalog is already in the page HTML (works with JavaScript off).
   With JavaScript on, this adds: series filter pills, search, a click-to-load video on "Start here",
   and a copy button for the RSS address.
   Privacy: no YouTube iframe is loaded until a visitor clicks play. */
(function () {
  "use strict";

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (text) e.textContent = text;
    return e;
  }

  function enhanceCatalog(root) {
    var cards = Array.prototype.slice.call(root.querySelectorAll(".cat-card"));
    var sections = Array.prototype.slice.call(root.querySelectorAll("[data-series-section]"));
    if (!cards.length) return;
    var tools = el("div", { "class": "catalog-tools", "role": "group", "aria-label": "Filter episodes" });
    var status = el("p", { "class": "catalog-status", "role": "status", "aria-live": "polite" });
    var current = "all";
    var query = "";

    function apply() {
      var shown = 0;
      cards.forEach(function (c) {
        var okSeries = current === "all" || c.getAttribute("data-series") === current;
        var okText = !query || (c.getAttribute("data-search") || "").indexOf(query) !== -1;
        var show = okSeries && okText;
        c.hidden = !show;
        if (show) shown++;
      });
      sections.forEach(function (s) {
        s.hidden = !s.querySelector(".cat-card:not([hidden])");
      });
      status.textContent = shown === cards.length ? "Showing all " + shown + " episodes." : "Showing " + shown + " of " + cards.length + " episodes.";
    }

    var pills = [];
    function addPill(id, label) {
      var b = el("button", { "type": "button", "class": "pill", "aria-pressed": id === "all" ? "true" : "false" }, label);
      b.addEventListener("click", function () {
        current = id;
        pills.forEach(function (p) { p.setAttribute("aria-pressed", p === b ? "true" : "false"); });
        apply();
      });
      pills.push(b);
      tools.appendChild(b);
    }
    addPill("all", "All");
    sections.forEach(function (s) {
      var h = s.querySelector(".series-title");
      addPill(s.getAttribute("data-series-section"), h ? h.textContent : s.getAttribute("data-series-section"));
    });
    var search = el("input", { "type": "search", "class": "catalog-search", "placeholder": "Search episodes", "aria-label": "Search episodes" });
    search.addEventListener("input", function () { query = search.value.trim().toLowerCase(); apply(); });
    tools.appendChild(search);

    var nav = root.querySelector(".series-nav");
    if (nav) { nav.parentNode.insertBefore(tools, nav); nav.hidden = true; } else { root.insertBefore(tools, root.firstChild); }
    root.insertBefore(status, tools.nextSibling);
    apply();
  }

  function enhanceStart(box) {
    var link = box.querySelector("a");
    var id = box.getAttribute("data-yt");
    if (!link || !id) return;
    link.addEventListener("click", function (ev) {
      ev.preventDefault();
      var frame = el("iframe", {
        "src": "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0",
        "title": box.getAttribute("data-title") || "Ember & Icon video",
        "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
        "referrerpolicy": "strict-origin-when-cross-origin",
        "allowfullscreen": ""
      });
      box.replaceChild(frame, link);
      frame.focus();
    });
  }

  function enhanceFeed(input) {
    var btn = el("button", { "type": "button", "class": "copy-btn" }, "Copy");
    var done = el("span", { "role": "status", "aria-live": "polite" });
    btn.addEventListener("click", function () {
      function ok() { done.textContent = "Copied"; setTimeout(function () { done.textContent = ""; }, 2000); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(input.value).then(ok, function () { input.select(); });
      } else { input.select(); try { document.execCommand("copy"); ok(); } catch (e) { /* user can copy by hand */ } }
    });
    input.addEventListener("focus", function () { input.select(); });
    input.parentNode.appendChild(btn);
    input.parentNode.appendChild(done);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var cat = document.getElementById("catalog");
    if (cat) enhanceCatalog(cat);
    var start = document.querySelector(".player-box[data-yt]");
    if (start) enhanceStart(start);
    var feed = document.getElementById("feed-url");
    if (feed) enhanceFeed(feed);
  });
})();
