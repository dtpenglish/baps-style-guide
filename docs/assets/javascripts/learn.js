/* Learn: the beginner courses (docs/learn/).
   Saves the tick box at the end of each lesson in the browser
   (localStorage 'sg-learn': { course: { n: boxes, done: [indexes] } }),
   shows 'n of N done' under the course title, and shows each course's
   progress beside its link on the Learn start page and the Home card.
   Page parts are set up through window.sgOnPage (see extra.js). */
(function () {
  "use strict";
  var KEY = "sg-learn";

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function save(data) {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* private mode */ }
  }

  // 'writing' for …/learn/writing/, '' for the start page, null elsewhere
  function course(path) {
    var m = /\/learn\/(?:([a-z-]+)\/)?(?:index\.html)?$/.exec(path);
    return m ? (m[1] || "") : null;
  }

  function label(entry) {
    if (!entry || !entry.done || !entry.done.length) return "Not started";
    if (entry.done.length >= entry.n) return "Completed";
    return entry.done.length + " of " + entry.n + " done";
  }

  // On a course page: restore the ticks, save changes, show progress
  function coursePage(slug) {
    var article = document.querySelector("article.md-content__inner");
    if (!article || article.querySelector(".sg-learn-progress")) return;
    var boxes = article.querySelectorAll(".task-list-item input[type=checkbox]");
    if (!boxes.length) return;
    var data = load();
    var done = (data[slug] && data[slug].done) || [];

    var line = document.createElement("div");
    line.className = "sg-learn-progress";
    line.innerHTML = '<span class="sg-learn-bar"><span></span></span><span class="sg-learn-count" aria-live="polite"></span>' +
      '<button type="button" class="sg-learn-reset">Clear my ticks</button>';
    var h1 = article.querySelector("h1");
    var bar = article.querySelector(".sg-pagebar");
    var after = bar || h1;
    if (after && after.parentNode) after.parentNode.insertBefore(line, after.nextSibling);
    else article.insertBefore(line, article.firstChild);

    function show() {
      var n = 0;
      boxes.forEach(function (b) { if (b.checked) n++; });
      line.querySelector(".sg-learn-bar > span").style.width = (100 * n / boxes.length) + "%";
      line.querySelector(".sg-learn-count").textContent =
        n === boxes.length ? "All " + n + " done – course completed" : n + " of " + boxes.length + " done";
      line.querySelector(".sg-learn-reset").hidden = n === 0;
    }
    function store() {
      var d = load(), list = [];
      boxes.forEach(function (b, i) { if (b.checked) list.push(i); });
      d[slug] = { n: boxes.length, done: list };
      save(d);
      show();
    }
    boxes.forEach(function (b, i) {
      b.disabled = false;
      b.checked = done.indexOf(i) !== -1;
      b.addEventListener("change", store);
    });
    line.querySelector(".sg-learn-reset").addEventListener("click", function () {
      boxes.forEach(function (b) { b.checked = false; });
      store();
    });
    // keep the number of boxes current, so the start page can show 'n of N'
    var d = load();
    if (!d[slug] || d[slug].n !== boxes.length) {
      d[slug] = { n: boxes.length, done: done.filter(function (i) { return i < boxes.length; }) };
      save(d);
    }
    show();
  }

  // On the Learn start page and the Home page: progress beside each course link
  function statuses() {
    var data = load();
    document.querySelectorAll("article.md-content__inner a[href]").forEach(function (a) {
      if (a.hash || a.querySelector(".sg-learn-status")) return;
      if (a.nextElementSibling && a.nextElementSibling.classList.contains("sg-learn-status")) return;
      var slug = course(a.pathname);
      if (!slug) return;
      if (!a.closest(".sg-courses, li[data-sg-area=learn]")) return;
      var entry = data[slug];
      if (!entry && !a.closest(".sg-courses")) return;   // Home card: only once started
      var s = document.createElement("span");
      s.className = "sg-learn-status" + (entry && entry.done.length >= entry.n && entry.n ? " sg-learn-status--done" : "");
      s.textContent = label(entry);
      a.parentNode.insertBefore(s, a.nextSibling);
    });
  }

  function init() {
    var slug = course(location.pathname);
    if (slug) coursePage(slug);
    else if (slug === "" || document.querySelector(".sg-hero")) statuses();
  }
  if (window.sgOnPage) window.sgOnPage(init);
  else document.addEventListener("DOMContentLoaded", init);
})();
