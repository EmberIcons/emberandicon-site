/* Ember & Icon: renders the video list from videos.json.
   Privacy: no YouTube iframe is loaded until a visitor clicks a video's play button.
   Thumbnails come from YouTube's image server only when the page is shown. */
(function () {
  "use strict";

  var SERIES_FALLBACK = "more";

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (text) e.textContent = text;
    return e;
  }

  function playButton(v) {
    var btn = el("button", {
      "class": "thumb",
      "type": "button",
      "aria-label": "Play video: " + v.title
    });
    var img = el("img", {
      "src": "https://i.ytimg.com/vi/" + encodeURIComponent(v.id) + "/hqdefault.jpg",
      "alt": "",
      "loading": "lazy",
      "decoding": "async",
      "width": "480",
      "height": "360"
    });
    btn.appendChild(img);
    btn.appendChild(el("span", { "class": "play", "aria-hidden": "true" }));
    btn.addEventListener("click", function () {
      var frame = el("iframe", {
        "src": "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.id) + "?autoplay=1&rel=0",
        "title": v.title,
        "loading": "lazy",
        "allow": "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
        "referrerpolicy": "strict-origin-when-cross-origin",
        "allowfullscreen": ""
      });
      var wrap = btn.parentNode;
      wrap.replaceChild(frame, btn);
      frame.focus();
    });
    return btn;
  }

  function card(v) {
    var art = el("article", { "class": "video-card", "id": "v-" + v.id });
    var box = el("div", { "class": "player" });
    box.appendChild(playButton(v));
    art.appendChild(box);
    var h = el("h3", { "class": "video-title" });
    var a = v.page
      ? el("a", { "href": "episodes/" + encodeURIComponent(v.page) + ".html" }, v.title)
      : el("a", { "href": "https://www.youtube.com/shorts/" + encodeURIComponent(v.id), "rel": "noopener" }, v.title);
    h.appendChild(a);
    art.appendChild(h);
    var links = el("p", { "class": "card-links" });
    if (v.page) {
      links.appendChild(el("a", { "href": "episodes/" + encodeURIComponent(v.page) + ".html" }, "Read the guide"));
      links.appendChild(document.createTextNode(" · "));
    }
    links.appendChild(el("a", { "href": "https://www.youtube.com/watch?v=" + encodeURIComponent(v.id), "rel": "noopener" }, "Watch on YouTube"));
    art.appendChild(links);
    return art;
  }

  function grid(list) {
    var g = el("div", { "class": "video-grid" });
    list.forEach(function (v) { g.appendChild(card(v)); });
    return g;
  }

  function renderNewest(target, data) {
    var n = parseInt(target.getAttribute("data-count") || "6", 10);
    target.appendChild(grid(data.videos.slice(0, n)));
  }

  function renderSeries(target, data) {
    var known = {};
    data.series.forEach(function (s) { known[s.id] = true; });
    var groups = data.series.map(function (s) {
      return { s: s, list: data.videos.filter(function (v) { return v.series === s.id; }) };
    });
    var other = data.videos.filter(function (v) { return !known[v.series]; });
    if (other.length) groups.push({ s: { id: SERIES_FALLBACK, name: "More videos" }, list: other });

    var nav = el("nav", { "class": "series-nav", "aria-label": "Series" });
    var ul = el("ul");
    groups.forEach(function (g) {
      if (!g.list.length) return;
      var li = el("li");
      li.appendChild(el("a", { "href": "#" + g.s.id }, g.s.name + " (" + g.list.length + ")"));
      ul.appendChild(li);
    });
    nav.appendChild(ul);
    target.appendChild(nav);

    groups.forEach(function (g) {
      if (!g.list.length) return;
      var sec = el("section", { "class": "series", "id": g.s.id });
      var h = el("h2", null, g.s.name);
      sec.appendChild(h);
      if (g.s.youtubePlaylist) {
        var p = el("p", { "class": "series-link" });
        p.appendChild(el("a", {
          "href": "https://www.youtube.com/playlist?list=" + encodeURIComponent(g.s.youtubePlaylist),
          "rel": "noopener"
        }, "View this playlist on YouTube"));
        sec.appendChild(p);
      }
      sec.appendChild(grid(g.list));
      target.appendChild(sec);
    });
  }

  function fail(target) {
    var p = el("p", { "class": "note" }, "The video list could not be loaded here. ");
    p.appendChild(el("a", { "href": "https://www.youtube.com/@EmberAndIcon", "rel": "noopener" },
      "Watch all videos on our YouTube channel."));
    target.appendChild(p);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var newest = document.getElementById("newest");
    var series = document.getElementById("by-series");
    if (!newest && !series) return;
    fetch("videos.json", { cache: "no-cache" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (data) {
        if (newest) renderNewest(newest, data);
        if (series) renderSeries(series, data);
      })
      .catch(function () {
        if (newest) fail(newest);
        if (series) fail(series);
      });
  });
})();
