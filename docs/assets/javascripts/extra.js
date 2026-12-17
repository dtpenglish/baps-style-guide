/* ---------------------------------------------------------------
   sgOnPage(fn): run fn on this page and again after every instant
   page change (theme feature navigation.instant, which swaps the
   page body without reloading). The site's scripts set up their page
   parts with it; listeners that must exist once are added outside it.
   Also keeps <body data-sg-area> (hooks/areas.py) in step with the
   page, from its <meta name="sg-area">, since <body> is not swapped.
   --------------------------------------------------------------- */

window.sgOnPage = function (fn) {
  function run() { try { fn(); } catch (e) { if (window.console) console.error(e); } }
  var d$ = window.document$;
  if (d$ && typeof d$.subscribe === "function") { d$.subscribe(run); return; }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
};

// Go to a page of the guide the way a click on a link would, so the
// theme's instant navigation is used when it is on.
window.sgGo = function (url) {
  var a = document.createElement("a");
  a.href = url;
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  a.remove();
};

window.sgOnPage(function () {
  var m = document.querySelector('meta[name="sg-area"]');
  if (m) document.body.setAttribute("data-sg-area", m.getAttribute("content"));
});

/* ---------------------------------------------------------------
   Horizontal scroll arrows on the top tab bar.
   Injects two arrow buttons over the tab list and toggles their
   visibility based on whether the list can scroll left / right.
   Companion stylesheet: docs/assets/stylesheets/extra.css
   --------------------------------------------------------------- */

(function () {
  function init() {
    var tabs = document.querySelector(".md-tabs");
    if (!tabs) return;
    var list = tabs.querySelector(".md-tabs__list");
    if (!list) return;

    // Avoid duplicate injection if init runs twice (e.g. instant nav).
    if (tabs.querySelector(".md-tabs__scroll-arrow")) return;

    var leftBtn = document.createElement("button");
    leftBtn.className = "md-tabs__scroll-arrow md-tabs__scroll-arrow--left";
    leftBtn.setAttribute("aria-label", "Scroll tabs left");
    leftBtn.setAttribute("type", "button");
    leftBtn.innerHTML = "‹"; // ‹

    var rightBtn = document.createElement("button");
    rightBtn.className = "md-tabs__scroll-arrow md-tabs__scroll-arrow--right";
    rightBtn.setAttribute("aria-label", "Scroll tabs right");
    rightBtn.setAttribute("type", "button");
    rightBtn.innerHTML = "›"; // ›

    tabs.appendChild(leftBtn);
    tabs.appendChild(rightBtn);

    function refresh() {
      var canLeft = list.scrollLeft > 4;
      var canRight = list.scrollLeft < list.scrollWidth - list.clientWidth - 4;
      leftBtn.style.display = canLeft ? "flex" : "none";
      rightBtn.style.display = canRight ? "flex" : "none";
    }

    leftBtn.addEventListener("click", function () {
      list.scrollBy({ left: -240, behavior: "smooth" });
    });
    rightBtn.addEventListener("click", function () {
      list.scrollBy({ left: 240, behavior: "smooth" });
    });

    list.addEventListener("scroll", refresh, { passive: true });
    window.addEventListener("resize", refresh);

    // Initial check after fonts/icons render.
    setTimeout(refresh, 150);
    setTimeout(refresh, 500);
  }

  window.sgOnPage(init);
})();

/* ---------------------------------------------------------------
   Sidebar: the open page's entry shows its section list. Clicking
   that entry again folds the list, so the chapter list is visible
   without scrolling; another click unfolds it.
   Companion stylesheet: extra.css.
   --------------------------------------------------------------- */

(function () {
  function init() {
    var toc = document.querySelector(".md-nav--primary .md-nav--secondary");
    if (!toc) return;
    var item = toc.parentElement;            // li.md-nav__item--active
    var link = item.querySelector(":scope > a.md-nav__link");
    if (!link || item.classList.contains("sg-toc-owner")) return;

    item.classList.add("sg-toc-owner");
    if (item.parentElement) item.parentElement.classList.add("sg-toc-parent");
    link.setAttribute("aria-expanded", "true");
    link.title = "Click to hide or show this page's sections";

    link.addEventListener("click", function (e) {
      // Ctrl/Cmd-click etc. still open the page normally.
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      var closed = item.classList.toggle("sg-toc-closed");
      link.setAttribute("aria-expanded", closed ? "false" : "true");
      link.scrollIntoView({ block: "nearest" });
    });
  }

  window.sgOnPage(init);
})();

/* ---------------------------------------------------------------
   Sidebar: keep the highlighted section in view. As the reader
   scrolls the page, the theme highlights the current section in the
   left sidebar but does not scroll the sidebar to it when the page's
   sections are listed there (toc.integrate). This scrolls the sidebar
   so the highlighted entry stays visible – unless the pointer is over
   the sidebar, so a reader browsing the list is not interrupted.
   --------------------------------------------------------------- */

(function () {
  function init() {
    var wrap = document.querySelector(".md-sidebar--primary .md-sidebar__scrollwrap");
    var toc = wrap && wrap.querySelector(".md-nav--secondary");
    if (!toc) return;

    var hovering = false;
    wrap.addEventListener("mouseenter", function () { hovering = true; });
    wrap.addEventListener("mouseleave", function () { hovering = false; });

    var pending = false;
    function follow() {
      pending = false;
      if (hovering) return;
      var links = toc.querySelectorAll(".md-nav__link--active");
      var active = links[links.length - 1];   // the deepest highlighted entry
      if (!active) {                             // top of the page: nothing highlighted yet
        if (window.scrollY < 50) wrap.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (!active.offsetParent) return;          // hidden, e.g. section list folded
      var box = wrap.getBoundingClientRect();
      var r = active.getBoundingClientRect();
      var top = box.top + box.height * 0.2;      // comfortable band: 20%–80% of the sidebar
      var bottom = box.top + box.height * 0.8;
      if (r.top >= top && r.bottom <= bottom) return;
      var target = wrap.scrollTop + (r.top - box.top) - box.height * 0.35;
      wrap.scrollTo({ top: Math.max(0, target), behavior: "smooth" });
    }

    new MutationObserver(function () {
      if (!pending) { pending = true; requestAnimationFrame(follow); }
    }).observe(toc, { subtree: true, attributes: true, attributeFilter: ["class"] });
  }

  window.sgOnPage(init);
})();

/* ---------------------------------------------------------------
   'Go to section' box in the header, and 'Updated in 1.xx' marks.
   Both read assets/sections.json, written at build time by
   hooks/heading_numbers.py. Off on the print page, so neither
   reaches the PDF.
   --------------------------------------------------------------- */

(function () {
  if (document.getElementById("print-site-page") || /\/print_page\/?$/.test(location.pathname)) return;

  var cfgEl = document.getElementById("__config");
  var base = ".";
  try { base = JSON.parse(cfgEl.textContent).base || "."; } catch (e) {}
  var root = new URL(base.replace(/\/?$/, "/"), location.href);

  var dataPromise = null;
  function data() {
    if (!dataPromise) {
      dataPromise = fetch(new URL("assets/sections.json", root))
        .then(function (r) { return r.ok ? r.json() : { sections: [], updated: {} }; })
        .catch(function () { return { sections: [], updated: {} }; });
    }
    return dataPromise;
  }
  window.sgSectionData = data;   // shared with reader-tools.js

  /* --- Go to section ------------------------------------------- */
  function goto() {
    var search = document.querySelector(".md-header__inner .md-search");
    if (!search || document.querySelector(".sg-goto")) return;

    var form = document.createElement("form");
    form.className = "sg-goto";
    form.setAttribute("role", "search");
    form.innerHTML =
      '<input type="text" inputmode="decimal" autocomplete="off" spellcheck="false" ' +
      'list="sg-goto-list" placeholder="Go to 3.5.1" aria-label="Go to a section by its number" ' +
      'title="Type a section number, such as 3.5.1.3, and press Enter">' +
      '<datalist id="sg-goto-list"></datalist>';
    search.parentNode.insertBefore(form, search);
    var input = form.querySelector("input");
    var list = form.querySelector("datalist");

    var filled = false;
    function fill() {
      if (filled) return;
      filled = true;
      data().then(function (d) {
        var frag = document.createDocumentFragment();
        d.sections.forEach(function (s) {
          var o = document.createElement("option");
          o.value = s.n;
          o.label = s.n + " " + s.t;
          o.textContent = s.t;
          frag.appendChild(o);
        });
        list.appendChild(frag);
      });
    }
    input.addEventListener("focus", fill);

    function fail(msg) {
      input.value = "";
      input.placeholder = msg;
      form.classList.add("sg-goto--miss");
      setTimeout(function () {
        form.classList.remove("sg-goto--miss");
        input.placeholder = "Go to 3.5.1";
      }, 1800);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var m = input.value.match(/\d+(?:\.\d+)*/);
      if (!m) return fail("Type a number");
      data().then(function (d) {
        var byNum = {};
        d.sections.forEach(function (s) { byNum[s.n] = s; });
        var n = m[0];
        while (n && !byNum[n]) n = n.replace(/\.?\d+$/, "");   // fall back to the parent section
        if (!n) return fail("No section " + m[0]);
        window.sgGo(new URL(byNum[n].u, root).href);
      });
    });

    // '.' or Ctrl+G from anywhere (not while typing) focuses the box
    document.addEventListener("keydown", function (e) {
      var t = e.target;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if ((e.key === "g" && (e.ctrlKey || e.metaKey)) || (e.key === "." && !e.ctrlKey && !e.metaKey && !e.altKey)) {
        e.preventDefault();
        e.stopPropagation();   // '.' is also the theme's 'next page' key
        input.focus();
      }
    });
  }

  /* --- Updated in 1.xx ----------------------------------------- */
  function marks() {
    var article = document.querySelector("article.md-content__inner");
    if (!article) return;
    var page = decodeURI(location.pathname).slice(decodeURI(root.pathname).length).replace(/index\.html$/, "");
    data().then(function (d) {
      (d.updated[page] || []).forEach(function (u) {
        var h = u.id ? document.getElementById(u.id) : article.querySelector("h1");
        if (!h || h.querySelector(".sg-updated")) return;
        var a = document.createElement("a");
        a.className = "sg-updated";
        a.href = new URL("changelog/#" + u.c, root).href;
        a.textContent = "Updated in " + u.v;
        var p = u.d.split("-");
        var months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
        a.title = "Changed in version " + u.v + ", " + (+p[2]) + " " + months[+p[1] - 1] + " " + p[0] + " – see the changelog";
        var link = h.querySelector(".headerlink");
        h.insertBefore(a, link);
      });
    });
  }

  function init() { goto(); marks(); }
  window.sgOnPage(init);
})();
