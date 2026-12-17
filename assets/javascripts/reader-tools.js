/* ---------------------------------------------------------------
   Reader tools. None of them reaches the PDF (off on the print page,
   hidden in print).

   1. Previews: resting the pointer on a link to another section or
      chapter shows the start of that section (its rule box, or its
      first paragraphs) in a pop-up.
   2. Long tables (15 rows or more) get a filter box, and their header
      row stays in view while the table scrolls past. Quick Find gets
      a filter box for its entries.
   3. A 'Copy link' button beside every heading: copies the section's
      number, title, and live-site link, ready to paste.
   4. Keyboard shortcuts, listed by pressing ? (or the link in the
      footer).
   5. Home: 'Sections changed recently', from the latest changelog
      entries (the same data as the 'Updated in 1.xx' marks).
   6. 'Rules only' on chapters with rule boxes: hides everything but
      the rule boxes, the ✓ / ✗ example lists, and their headings.
      Remembered from page to page.
   7. 'Open all fold-outs': opens or closes every 'Show me' example
      and flowchart on the page.
   8. Reading settings (header button): colour (indigo, maroon,
      saffron, teal), mode (auto, light, dark – the theme's own switch),
      text size, page width, and spacing, saved in the reader's browser.
   9. Starred sections: a ☆ beside each heading; the list is under ★
      in the header and on Home, saved in the reader's browser.
  11. The current-section strip under the header.
  14. 'Print this chapter': prints the page as shown, fold-outs opened.

   Each page's parts are set up through window.sgOnPage (extra.js),
   so they come back after an instant page change; window and
   document listeners are added once, outside it.

   Reads assets/sections.json (written by hooks/heading_numbers.py)
   through window.sgSectionData, set by extra.js. Respects the access
   levels through window.sgAccessBlocked, set by access.js.
   Companion stylesheet: extra.css.
   --------------------------------------------------------------- */

(function () {
  if (document.getElementById("print-site-page") || /\/print_page\/?$/.test(location.pathname)) return;

  var cfgEl = document.getElementById("__config");
  var base = ".";
  try { base = JSON.parse(cfgEl.textContent).base || "."; } catch (e) {}
  var root = new URL(base.replace(/\/?$/, "/"), location.href);

  var MONTHS = ["January", "February", "March", "April", "May", "June", "July",
                "August", "September", "October", "November", "December"];
  var STRIP = ".headerlink, .sg-suggest, .sg-updated, .sg-copy, .sg-star";
  var article, isHome;

  function data() {
    return window.sgSectionData ? window.sgSectionData() : Promise.resolve({ sections: [], updated: {} });
  }
  function blocked(href) {
    return !!(window.sgAccessBlocked && window.sgAccessBlocked(href));
  }
  function fmtDate(iso) {
    var p = (iso || "").split("-");
    return p.length === 3 ? (+p[2]) + " " + MONTHS[+p[1] - 1] + " " + p[0] : iso;
  }
  // Lower case, no diacritics, straight quotes: 'Dasharatha' finds 'Daśaratha'
  function norm(s) {
    return (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[‘’]/g, "'").replace(/[“”]/g, '"').toLowerCase();
  }
  function esc(s) {
    return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  function headingText(h) {
    var c = h.cloneNode(true);
    c.querySelectorAll(STRIP).forEach(function (e) { e.remove(); });
    return c.textContent.replace(/\s+/g, " ").trim();
  }
  function typing(t) {
    return t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
  }
  // Bottom edge of the fixed header (and the tab bar under it), plus
  // the current-section strip on pages that have one (unless 'bare').
  var stripEl = null;
  function headerBottom(bare) {
    var b = 0;
    document.querySelectorAll(".md-header, .md-tabs").forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.height && r.top <= b + 2) b = Math.max(b, r.bottom);
    });
    if (stripEl && !bare) b += stripEl.offsetHeight || 26;
    return b;
  }
  function liveUrl(hash) {
    var canon = document.querySelector('link[rel="canonical"]');
    var pageUrl = canon ? canon.href : location.href.split("#")[0];
    return pageUrl + (hash ? "#" + hash : "");
  }

  /* --- Toast ---------------------------------------------------- */
  var toastEl, toastTimer;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "sg-toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("sg-toast--show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("sg-toast--show"); }, 2200);
  }

  /* --- 1. Previews ---------------------------------------------- */
  var preview = (function () {
    var pop, showTimer, hideTimer, current, cache = {};

    function target(a) {
      if (a.closest(".sg-preview, .sg-areas, .sg-chips, .md-source-file")) return null;
      if (a.matches(STRIP + ", .md-button, .footnote-ref, .footnote-backref, .md-content__button")) return null;
      if (a.target === "_blank") return null;
      var href = a.getAttribute("href");
      if (!href) return null;
      var u;
      try { u = new URL(href, location.href); } catch (e) { return null; }
      if (u.origin !== root.origin || u.pathname.indexOf(root.pathname) !== 0) return null;
      var p = u.pathname.slice(root.pathname.length);
      if (/\.[a-z0-9]{2,4}$/i.test(p) && !/\.html$/i.test(p)) return null;   // PDFs, workbooks, images
      if (/^(assets|downloads\/files|print_page)\//.test(p)) return null;
      if (u.pathname === location.pathname && !u.hash) return null;
      return u;
    }

    function load(u) {
      if (u.pathname === location.pathname) return Promise.resolve(document);
      var key = u.pathname;
      if (!cache[key]) {
        cache[key] = fetch(u.href.split("#")[0])
          .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
          .then(function (t) { return new DOMParser().parseFromString(t, "text/html"); });
        cache[key].catch(function () { delete cache[key]; });
      }
      return cache[key];
    }

    function isHeading(el) { return /^H[1-6]$/.test(el.tagName); }

    // The section a link points to: its heading, the blocks before its
    // first sub-heading, and the sub-headings' titles.
    function extract(doc, u) {
      var art = doc.querySelector("article.md-content__inner");
      if (!art) return null;
      var id = u.hash ? decodeURIComponent(u.hash.slice(1)) : "";
      var start = id ? doc.getElementById(id) : art.querySelector("h1");
      if (!start || !art.contains(start)) return null;
      var h1 = art.querySelector("h1");
      var out = { head: null, nodes: [], subs: [], page: h1 ? headingText(h1) : "" };
      if (isHeading(start)) {
        out.head = start;
        var lvl = +start.tagName.charAt(1);
        for (var n = start.nextElementSibling; n; n = n.nextElementSibling) {
          if (isHeading(n)) {
            if (+n.tagName.charAt(1) <= lvl) break;
            if (+n.tagName.charAt(1) === lvl + 1) out.subs.push(n);
            continue;
          }
          if (!out.subs.length) out.nodes.push(n);
        }
      } else {
        out.nodes.push(start);   // a footnote, a list item, a table row …
      }
      return out;
    }

    function cleanClone(node, pageUrl) {
      var c = node.cloneNode(true);
      c.querySelectorAll(STRIP + ", script, style, form, .mermaid, .sg-feedback").forEach(function (e) { e.remove(); });
      c.querySelectorAll("details").forEach(function (d) { if (d.querySelector(".mermaid")) d.remove(); });
      [c].concat([].slice.call(c.querySelectorAll("[id]"))).forEach(function (e) { e.removeAttribute("id"); });
      [["href", "a[href]"], ["src", "img[src]"]].forEach(function (pair) {
        c.querySelectorAll(pair[1]).forEach(function (e) {
          try { e.setAttribute(pair[0], new URL(e.getAttribute(pair[0]), pageUrl).href); } catch (x) {}
        });
      });
      if (c.matches && c.matches("a[href]")) {
        try { c.setAttribute("href", new URL(c.getAttribute("href"), pageUrl).href); } catch (x) {}
      }
      c.querySelectorAll("a[href]").forEach(function (a) {
        if (!blocked(a.href)) return;
        var s = document.createElement("span");
        s.innerHTML = a.innerHTML;
        a.replaceWith(s);
      });
      return c;
    }

    function render(info, u) {
      var pageUrl = u.href.split("#")[0];
      var frag = document.createDocumentFragment();
      var inPage = u.pathname === location.pathname;
      if (info.head && info.head.tagName !== "H1" && !inPage && info.page) {
        var pg = document.createElement("div");
        pg.className = "sg-preview__page";
        pg.textContent = info.page;
        frag.appendChild(pg);
      }
      if (info.head) {
        var t = document.createElement("div");
        t.className = "sg-preview__title";
        var hc = cleanClone(info.head, pageUrl);
        t.innerHTML = hc.innerHTML;
        frag.appendChild(t);
      }
      var len = 0, cut = false;
      for (var i = 0; i < info.nodes.length; i++) {
        var n = info.nodes[i];
        if (n.tagName === "P" && /^Last reviewed/.test(n.textContent.trim())) continue;
        if (n.matches("aside, .md-source-file, script, style, hr, .sg-feedback")) continue;
        if (len > 700) { cut = true; break; }
        var c = cleanClone(n, pageUrl);
        if (n.tagName === "LI" || n.tagName === "TR") {   // a single list item or row: keep its context
          var w = document.createElement(n.tagName === "LI" ? "ul" : "table");
          if (n.tagName === "TR") { var tb = document.createElement("tbody"); tb.appendChild(c); w.appendChild(tb); }
          else w.appendChild(c);
          c = w;
        }
        frag.appendChild(c);
        len += n.textContent.length;
      }
      if (info.subs.length && (len < 40 || !info.nodes.length)) {
        var ul = document.createElement("ul");
        ul.className = "sg-preview__subs";
        info.subs.slice(0, 10).forEach(function (s) {
          var li = document.createElement("li");
          li.textContent = headingText(s);
          ul.appendChild(li);
        });
        frag.appendChild(ul);
        if (info.subs.length > 10) cut = true;
      } else if (info.subs.length) {
        cut = true;
      }
      if (cut) {
        var more = document.createElement("p");
        more.className = "sg-preview__more";
        more.textContent = "More in the section – click the link to open it.";
        frag.appendChild(more);
      }
      return frag;
    }

    // Below the link if it fits, else above; if neither, on the roomier
    // side, cut to fit (the pop-up scrolls).
    function place(a) {
      var r = a.getBoundingClientRect();
      pop.style.maxHeight = "";
      var w = pop.offsetWidth, h = pop.offsetHeight;
      var below = window.innerHeight - r.bottom - 16;
      var above = r.top - headerBottom() - 16;
      var top;
      if (h <= below || below >= above) {
        if (h > below) pop.style.maxHeight = below + "px";
        top = r.bottom + 8;
      } else {
        if (h > above) { pop.style.maxHeight = above + "px"; h = above; }
        top = r.top - h - 8;
      }
      pop.style.left = Math.min(Math.max(8, r.left), window.innerWidth - w - 8) + "px";
      pop.style.top = top + "px";
    }

    function show(a, u) {
      if (!pop) {
        pop = document.createElement("div");
        pop.className = "md-typeset sg-preview";
        pop.setAttribute("role", "tooltip");
        pop.addEventListener("mouseenter", function () { clearTimeout(hideTimer); });
        pop.addEventListener("mouseleave", function () { hideSoon(); });
        document.body.appendChild(pop);
      }
      current = a;
      load(u).then(function (doc) {
        if (current !== a) return;
        var info = extract(doc, u);
        if (!info) return hide();
        pop.innerHTML = "";
        pop.appendChild(render(info, u));
        pop.scrollTop = 0;
        pop.classList.add("sg-preview--show");
        place(a);
      }, function () { if (current === a) hide(); });
    }

    function hide() {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
      current = null;
      if (pop) pop.classList.remove("sg-preview--show");
    }
    function hideSoon() {
      clearTimeout(hideTimer);
      hideTimer = setTimeout(hide, 250);
    }

    function init() {
      if (!article || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      article.addEventListener("mouseover", function (e) {
        var a = e.target.closest && e.target.closest("a[href]");
        if (!a || !article.contains(a)) return;
        clearTimeout(hideTimer);
        if (a === current) return;
        var u = target(a);
        if (!u) return;
        clearTimeout(showTimer);
        showTimer = setTimeout(function () { show(a, u); }, 400);
      });
      article.addEventListener("mouseout", function (e) {
        var a = e.target.closest && e.target.closest("a[href]");
        if (!a) return;
        if (e.relatedTarget && (a.contains(e.relatedTarget) || (pop && pop.contains(e.relatedTarget)))) return;
        clearTimeout(showTimer);
        if (a === current) hideSoon();
      });
      article.addEventListener("click", hide);
    }
    window.addEventListener("scroll", function () { if (current) hide(); }, { passive: true });

    return { init: init, hide: hide };
  })();

  /* --- 2. Filter boxes and fixed header rows on long tables ------ */
  var MIN_ROWS = 15;

  function filterBox(label, placeholder) {
    var bar = document.createElement("div");
    bar.className = "sg-tfilter";
    bar.innerHTML =
      '<input type="search" autocomplete="off" spellcheck="false" placeholder="' + placeholder +
      '" aria-label="' + label + '"><span class="sg-tfilter__count" aria-live="polite"></span>';
    return bar;
  }

  function wordsOf(v) { return norm(v).trim().split(/\s+/).filter(Boolean); }

  var stickyTop = null;
  function setStickyTop() {
    var v = Math.round(headerBottom()) + "px";
    if (v === stickyTop) return;
    stickyTop = v;
    document.documentElement.style.setProperty("--sg-head-top", v);
  }

  var sticky = [];   // the current page's long tables
  function fitTables() {
    setStickyTop();
    sticky.forEach(function (s) {
      s.wrap.classList.remove("sg-sticky");
      var room = s.wrap.parentNode.clientWidth;
      s.wrap.classList.toggle("sg-sticky", s.t.scrollWidth <= room + 1);
    });
  }
  window.addEventListener("resize", fitTables);

  function tables() {
    sticky = [];
    if (!article) return;
    article.querySelectorAll("table").forEach(function (t) {
      if (t.closest(".sg-lw-table, .sg-preview, details, .admonition")) return;
      var body = t.tBodies[0];
      if (!body || body.rows.length < MIN_ROWS || !t.tHead) return;
      var rows = [].slice.call(body.rows);
      var texts = rows.map(function (r) { return norm(r.textContent); });
      var wrap = t.closest(".md-typeset__scrollwrap") || t;

      var bar = filterBox("Filter the rows of this table", "Filter this table");
      wrap.parentNode.insertBefore(bar, wrap);
      var input = bar.querySelector("input");
      var count = bar.querySelector(".sg-tfilter__count");
      var none = document.createElement("tr");
      none.className = "sg-tfilter__none";
      none.hidden = true;
      none.innerHTML = '<td colspan="' + (t.tHead.rows[0] ? t.tHead.rows[0].cells.length : 1) + '"></td>';
      body.appendChild(none);
      count.textContent = rows.length + " rows";

      function run() {
        var w = wordsOf(input.value), shown = 0;
        rows.forEach(function (r, i) {
          var ok = w.every(function (x) { return texts[i].indexOf(x) !== -1; });
          r.hidden = !ok;
          if (ok) shown++;
        });
        count.textContent = w.length ? shown + " of " + rows.length + " rows" : rows.length + " rows";
        none.hidden = shown > 0;
        if (!shown) none.firstChild.textContent = "No rows match ‘" + input.value.trim() + "’.";
      }
      input.addEventListener("input", run);
      input.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && input.value) { input.value = ""; run(); e.stopPropagation(); }
      });
      sticky.push({ t: t, wrap: wrap });
    });

    // The header row stays in view only when the table fits the page
    // width: a table that scrolls sideways keeps its own scroll box.
    if (sticky.length) fitTables();
  }

  // Quick Find: filter the A–Z entries; a letter with none left is hidden.
  function quickFind() {
    if (!article || !/\/quick-find\/(index\.html)?$/.test(location.pathname)) return;
    var heads = [].slice.call(article.querySelectorAll("h2"));
    if (!heads.length) return;
    var groups = heads.map(function (h) {
      var ul = h.nextElementSibling;
      while (ul && ul.tagName !== "UL" && !/^H[1-6]$/.test(ul.tagName)) ul = ul.nextElementSibling;
      var items = ul && ul.tagName === "UL" ? [].slice.call(ul.children) : [];
      return { h: h, ul: ul, items: items, texts: items.map(function (li) { return norm(li.textContent); }) };
    }).filter(function (g) { return g.items.length; });
    var total = groups.reduce(function (n, g) { return n + g.items.length; }, 0);

    var bar = filterBox("Filter the entries of Quick Find", "Filter the entries");
    bar.classList.add("sg-tfilter--qf");
    article.insertBefore(bar, heads[0]);
    var input = bar.querySelector("input");
    var count = bar.querySelector(".sg-tfilter__count");
    var none = document.createElement("p");
    none.className = "sg-tfilter__empty";
    none.hidden = true;
    bar.insertAdjacentElement("afterend", none);
    count.textContent = total + " entries";

    function run() {
      var w = wordsOf(input.value), shown = 0;
      groups.forEach(function (g) {
        var any = false;
        g.items.forEach(function (li, i) {
          var ok = w.every(function (x) { return g.texts[i].indexOf(x) !== -1; });
          li.hidden = !ok;
          if (ok) { any = true; shown++; }
        });
        g.h.hidden = g.ul.hidden = !any;
      });
      count.textContent = w.length ? shown + " of " + total + " entries" : total + " entries";
      none.hidden = shown > 0;
      if (!shown) none.textContent = "No entries match ‘" + input.value.trim() + "’. Try the search box at the top of the page.";
    }
    input.addEventListener("input", run);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && input.value) { input.value = ""; run(); e.stopPropagation(); }
    });
  }

  /* --- 3. Copy link to a section ------------------------------- */
  var LINK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7a5 5 0 0 0 0 10h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1M8 13h8v-2H8v2m9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4a5 5 0 0 0 0-10Z"/></svg>';

  function copyText(plain, html) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = plain;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) {}
      ta.remove();
      return ok ? Promise.resolve() : Promise.reject(new Error("copy"));
    }
    if (navigator.clipboard && window.ClipboardItem && navigator.clipboard.write) {
      return navigator.clipboard.write([new ClipboardItem({
        "text/plain": new Blob([plain], { type: "text/plain" }),
        "text/html": new Blob([html], { type: "text/html" })
      })]).catch(function () {
        return navigator.clipboard.writeText(plain).catch(fallback);
      });
    }
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(plain).catch(fallback);
    return fallback();
  }

  function copySection(h) {
    var title = headingText(h);
    var url = liveUrl(h.tagName === "H1" ? "" : h.id);
    copyText(title + " – " + url, '<a href="' + esc(url) + '">' + esc(title) + "</a>").then(
      function () { toast("Link copied: " + title); },
      function () { toast("Could not copy – your browser blocked it."); });
  }

  function copyButtons() {
    if (!article || isHome) return;
    article.querySelectorAll("h1[id], h2[id], h3[id], h4[id]").forEach(function (h) {
      if (h.closest(".admonition, details, .sg-hero") || h.querySelector(".sg-copy")) return;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "sg-copy";
      b.title = "Copy a link to this section";
      b.setAttribute("aria-label", "Copy a link to section " + headingText(h));
      b.innerHTML = LINK_SVG;
      b.addEventListener("click", function (e) {
        e.preventDefault();
        copySection(h);
      });
      h.appendChild(b);
    });
  }

  /* --- 4. Keyboard shortcuts ----------------------------------- */
  var KEYS = [
    [["/"], ["s"], "Search the guide"],
    [["."], ["Ctrl", "G"], "Go to a section by its number"],
    [["n"], ["p"], "Next / previous chapter"],
    [["j"], ["k"], "Next / previous section on this page"],
    [["c"], null, "Copy a link to the section you are reading"],
    [["m"], null, "Star or unstar the section you are reading"],
    [["r"], null, "Rules only: show just the rule boxes and examples"],
    [["o"], null, "Open or close all fold-outs on the page"],
    [["t"], null, "Back to the top of the page"],
    [["?"], null, "Show or hide this list"],
    [["Esc"], null, "Close this list or a preview"]
  ];
  var helpEl;

  function kbd(keys) {
    return keys.map(function (k) { return "<kbd>" + esc(k) + "</kbd>"; }).join("+");
  }
  function help(open) {
    if (!helpEl) {
      helpEl = document.createElement("dialog");
      helpEl.className = "md-typeset sg-keys";
      helpEl.setAttribute("aria-labelledby", "sg-keys-title");
      helpEl.innerHTML =
        '<button type="button" class="sg-keys__close" aria-label="Close">×</button>' +
        '<h2 id="sg-keys-title" tabindex="-1" autofocus>Keyboard Shortcuts</h2>' +
        '<table class="sg-keys__table"><tbody>' +
        KEYS.map(function (k) {
          return "<tr><td>" + kbd(k[0]) + (k[1] ? " or " + kbd(k[1]) : "") + "</td><td>" + k[2] + "</td></tr>";
        }).join("") +
        "</tbody></table>" +
        '<p class="sg-keys__note">Shortcuts work when you are not typing in a box.</p>';
      helpEl.querySelector(".sg-keys__close").addEventListener("click", function () { helpEl.close(); });
      helpEl.addEventListener("click", function (e) { if (e.target === helpEl) helpEl.close(); });  // backdrop
      document.body.appendChild(helpEl);
    }
    if (open === undefined) open = !helpEl.open;
    if (open && !helpEl.open) helpEl.showModal();
    else if (!open && helpEl.open) helpEl.close();
  }

  function sectionHeads() {
    if (!article) return [];
    return [].slice.call(article.querySelectorAll("h2[id], h3[id]")).filter(function (h) {
      return h.offsetParent && !h.closest(".admonition, details");
    });
  }
  function currentHead() {
    var top = headerBottom() + 24, cur = article && article.querySelector("h1");
    if (!article) return null;
    article.querySelectorAll("h1, h2[id], h3[id], h4[id]").forEach(function (h) {
      if (h.offsetParent && !h.closest(".admonition, details") && h.getBoundingClientRect().top <= top) cur = h;
    });
    return cur;
  }
  function jump(dir) {
    var line = headerBottom() + 12, heads = sectionHeads(), next = null;
    if (dir > 0) {
      for (var i = 0; i < heads.length; i++) {
        if (heads[i].getBoundingClientRect().top > line + 4) { next = heads[i]; break; }
      }
    } else {
      for (var j = heads.length - 1; j >= 0; j--) {
        if (heads[j].getBoundingClientRect().top < line - 4) { next = heads[j]; break; }
      }
      if (!next) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    }
    if (!next) return;
    // Land just below the fixed header (the theme's own offset applies
    // only to the heading in the address bar).
    window.scrollTo({ top: window.scrollY + next.getBoundingClientRect().top - line, behavior: "smooth" });
    history.replaceState(null, "", "#" + next.id);
  }

  document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { preview.hide(); closePanel(); return; }
      if (e.ctrlKey || e.metaKey || e.altKey || typing(e.target)) return;
      if (document.querySelector('[data-md-toggle="search"]:checked')) return;
      switch (e.key) {
        case "?": help(); break;
        case "j": jump(1); break;
        case "k": jump(-1); break;
        case "t": window.scrollTo({ top: 0, behavior: "smooth" }); break;
        case "c": var h = currentHead(); if (h && !isHome) copySection(h); else return; break;
        case "m": var hm = currentHead(); if (hm && !isHome && hm.querySelector(".sg-star")) toggleStar(hm); else return; break;
        case "r": if (rulesBtn) setRules(!article.classList.contains("sg-rules-only")); else return; break;
        case "o": if (foldBtn) toggleFolds(); else return; break;
        default: return;
      }
      e.preventDefault();
      e.stopPropagation();
  });

  // A link in the footer, for readers who don't know about '?'
  function keys() {
    var copy = document.querySelector(".md-footer-meta .md-copyright");
    if (copy && !document.querySelector(".sg-keys-link")) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "sg-keys-link";
      b.innerHTML = "Keyboard shortcuts <kbd>?</kbd>";
      b.addEventListener("click", function () { help(true); });
      copy.appendChild(b);
    }
  }

  /* --- 5. Home: sections changed recently ----------------------- */
  function vparts(v) { return v.split(".").map(Number); }
  function cmpNums(a, b) {
    for (var i = 0; i < Math.max(a.length, b.length); i++) {
      var d = (a[i] || 0) - (b[i] || 0);
      if (d) return d;
    }
    return 0;
  }
  function numOf(t) { var m = /^(\d+(?:\.\d+)*)\s/.exec(t || ""); return m ? vparts(m[1]) : [999]; }

  function recent() {
    if (!isHome) return;
    var h = document.getElementById("whats-new");
    if (!h) return;
    data().then(function (d) {
      var items = [];
      Object.keys(d.updated || {}).forEach(function (url) {
        d.updated[url].forEach(function (u) {
          var href = new URL(url + (u.id ? "#" + u.id : ""), root).href;
          if (!blocked(href)) items.push({ href: href, t: u.t || u.p || url, p: u.p, v: u.v, d: u.d });
        });
      });
      if (!items.length) return;
      items.sort(function (a, b) {
        return cmpNums(vparts(b.v), vparts(a.v)) || cmpNums(numOf(a.t), numOf(b.t)) || a.t.localeCompare(b.t);
      });

      var box = document.createElement("div");
      box.className = "sg-recent";
      var lead = document.createElement("p");
      lead.className = "sg-recent__lead";
      lead.innerHTML = "<strong>Sections changed recently</strong> – each also carries an " +
        '<span class="sg-updated sg-updated--sample">Updated in 1.xx</span> mark beside its heading.';
      box.appendChild(lead);
      var ul = document.createElement("ul");
      items.forEach(function (it) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = it.href;
        a.textContent = it.t;
        li.appendChild(a);
        if (it.p && it.p !== it.t && !/^\d/.test(it.t)) {
          li.appendChild(document.createTextNode(" (" + it.p + ")"));
        }
        var meta = document.createElement("span");
        meta.className = "sg-recent__meta";
        meta.textContent = it.v;
        meta.title = "Changed in version " + it.v + ", " + fmtDate(it.d);
        li.appendChild(document.createTextNode(" "));
        li.appendChild(meta);
        ul.appendChild(li);
      });
      box.appendChild(ul);

      // Before 'Earlier versions are listed in the Changelog', or else
      // at the end of the What's New section.
      var n = h.nextElementSibling, at = null;
      while (n && !/^H[12]$/.test(n.tagName)) {
        if (n.tagName === "P" && /^Earlier versions/.test(n.textContent.trim())) { at = n; break; }
        n = n.nextElementSibling;
      }
      h.parentNode.insertBefore(box, at || n);
    });
  }

  /* --- Shared: saved settings, header buttons, pop-over panels ---- */
  function store(key, val) {
    try {
      if (arguments.length < 2) return JSON.parse(localStorage.getItem(key) || "null");
      if (val === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { return null; }
  }
  function pagePath() {
    return decodeURI(location.pathname).slice(decodeURI(root.pathname).length).replace(/index\.html$/, "");
  }
  function plainTitle(t) { return (t || "").replace(/^\d+(?:\.\d+)*\s+/, "").trim(); }

  var ICON = {
    size: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 4v3h5v12h3V7h5V4H2m19 5h-9v3h3v7h3v-7h3V9Z"/></svg>',
    starOff: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 15.39-3.76 2.27.99-4.28-3.32-2.88 4.38-.37L12 6.09l1.71 4.04 4.38.37-3.32 2.88.99 4.28M22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.45 4.73L5.82 21 12 17.27 18.18 21l-1.64-7.03L22 9.24Z"/></svg>',
    starOn: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.45 4.73L5.82 21 12 17.27Z"/></svg>'
  };

  var openPanel = null;
  function closePanel() {
    if (!openPanel) return;
    openPanel.panel.hidden = true;
    openPanel.btn.setAttribute("aria-expanded", "false");
    openPanel = null;
  }
  // A button in the header that opens a small panel below it.
  function headerTool(cls, label, icon, fill) {
    var inner = document.querySelector(".md-header__inner");
    if (!inner || inner.querySelector("." + cls)) return null;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "md-header__button md-icon sg-hbtn " + cls;
    btn.title = label;
    btn.setAttribute("aria-label", label);
    btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = icon;
    var before = inner.querySelector(".sg-goto") || inner.querySelector(".md-search");
    inner.insertBefore(btn, before);

    var panel = document.createElement("div");
    panel.className = "md-typeset sg-panel";
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", label);
    document.body.appendChild(panel);

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (openPanel && openPanel.panel === panel) return closePanel();
      closePanel();
      fill(panel);
      panel.hidden = false;
      var r = btn.getBoundingClientRect();
      panel.style.top = (headerBottom() + 4) + "px";
      panel.style.left = Math.max(8, Math.min(r.right - panel.offsetWidth, window.innerWidth - panel.offsetWidth - 8)) + "px";
      btn.setAttribute("aria-expanded", "true");
      openPanel = { panel: panel, btn: btn };
    });
    panel.addEventListener("click", function (e) { e.stopPropagation(); });
    return btn;
  }
  document.addEventListener("click", closePanel);
  window.addEventListener("resize", closePanel);

  /* --- 6. Rules only, and 7. Open all fold-outs ------------------ */
  var rulesBtn, foldBtn;

  function tagRules() {
    var kids = [].slice.call(article.children), count = 0;
    kids.forEach(function (k) {
      if (k.matches(".admonition.rule")) { k.classList.add("sg-keep"); count++; }
      else if (k.matches("ul, ol") && k.querySelector(":scope > li.sg-ex")) k.classList.add("sg-keep");
    });
    // A heading stays if a rule box or example list falls within its section.
    kids.forEach(function (k, i) {
      if (!/^H[2-6]$/.test(k.tagName)) return;
      var lvl = +k.tagName.charAt(1);
      for (var j = i + 1; j < kids.length; j++) {
        var n = kids[j];
        if (/^H[1-6]$/.test(n.tagName)) { if (+n.tagName.charAt(1) <= lvl) break; continue; }
        if (n.classList.contains("sg-keep")) { k.classList.add("sg-keep"); break; }
      }
    });
    return count;
  }

  function setRules(on) {
    if (!rulesBtn) return;
    article.classList.toggle("sg-rules-only", on);
    rulesBtn.setAttribute("aria-pressed", on ? "true" : "false");
    rulesBtn.textContent = on ? "Show everything" : "Rules only";
    rulesBtn.title = on ? "Show the explanations and fold-outs again (r)"
                        : "Show only the rule boxes and the ✓ / ✗ examples (r)";
    var note = article.querySelector(".sg-pagebar__note");
    if (note) note.hidden = !on;
    store("sg-rules-only", on ? true : null);
    preview.hide();
  }

  function foldsOpen() {
    var d = article.querySelectorAll("details");
    for (var i = 0; i < d.length; i++) if (!d[i].open) return false;
    return d.length > 0;
  }
  function updFold() {
    if (!foldBtn) return;
    var all = foldsOpen();
    foldBtn.textContent = all ? "Close all fold-outs" : "Open all fold-outs";
    foldBtn.setAttribute("aria-pressed", all ? "true" : "false");
  }
  function toggleFolds() {
    if (!foldBtn) return;
    var open = !foldsOpen();
    article.querySelectorAll("details").forEach(function (d) { d.open = open; });
    updFold();
  }

  function pageBar() {
    if (!article || isHome) return;
    var h1 = article.querySelector("h1");
    if (!h1 || article.querySelector(".sg-pagebar")) return;
    var hasRules = !!article.querySelector(":scope > .admonition.rule");
    var folds = article.querySelectorAll("details").length;

    var bar = document.createElement("div");
    bar.className = "sg-pagebar";
    h1.insertAdjacentElement("afterend", bar);

    if (hasRules) {
      var n = tagRules();
      rulesBtn = document.createElement("button");
      rulesBtn.type = "button";
      rulesBtn.className = "sg-pill";
      rulesBtn.addEventListener("click", function () { setRules(!article.classList.contains("sg-rules-only")); });
      bar.appendChild(rulesBtn);
      var note = document.createElement("span");
      note.className = "sg-pagebar__note";
      note.textContent = "Showing the " + n + " rule" + (n === 1 ? "" : "s") + " and their examples – explanations are hidden.";
      bar.appendChild(note);
      setRules(!!store("sg-rules-only"));
    }
    if (folds) {
      foldBtn = document.createElement("button");
      foldBtn.type = "button";
      foldBtn.className = "sg-pill sg-pill--folds";
      foldBtn.title = "Open or close every 'Show me' example and flowchart on this page (o)";
      foldBtn.addEventListener("click", toggleFolds);
      bar.insertBefore(foldBtn, bar.firstChild && hasRules ? bar.children[1] : null);
      article.addEventListener("toggle", updFold, true);
      updFold();
    }
    var pr = document.createElement("button");
    pr.type = "button";
    pr.className = "sg-pill sg-pill--print";
    pr.textContent = "Print this chapter";
    pr.title = "Print this page alone, with its fold-outs opened (or save it as a PDF from the print window)";
    pr.addEventListener("click", printChapter);
    bar.insertBefore(pr, bar.querySelector(".sg-pagebar__note"));
  }

  /* --- 8. Reading settings ------------------------------------- */
  var READ_DEFAULT = { colour: "indigo", size: 0, width: "standard", compact: false };
  var COLOURS = [["indigo", "#3f51b5", "Indigo"], ["maroon", "#7b1f3a", "Maroon"],
                 ["saffron", "#b34700", "Saffron"], ["teal", "#00695c", "Teal"]];
  var MODES = [["auto", "Auto", "Follow the computer's light or dark setting"],
               ["light", "Light"], ["dark", "Dark"]];
  function reading() { return Object.assign({}, READ_DEFAULT, store("sg-reading") || {}); }
  // (overrides/main.html applies the saved values in <head>, before the
  // page is drawn; this keeps them in step after a change.)
  function applyReading(r) {
    var de = document.documentElement;
    if (r.colour && r.colour !== "indigo") de.setAttribute("data-sg-colour", r.colour);
    else de.removeAttribute("data-sg-colour");
    de.setAttribute("data-sg-size", String(r.size));
    de.setAttribute("data-sg-width", r.width);
    de.setAttribute("data-sg-compact", r.compact ? "1" : "0");
  }
  applyReading(reading());

  // Light / dark / auto is the theme's own palette switch (the button
  // beside the access chip): its three hidden radio inputs, in the
  // order of theme.palette in mkdocs.yml.
  function modeInputs() { return document.querySelectorAll('[data-md-component="palette"] input'); }
  function currentMode() {
    var ins = modeInputs();
    for (var i = 0; i < ins.length; i++) if (ins[i].checked) return MODES[i] ? MODES[i][0] : "";
    // nothing chosen yet: the palette the page is using
    var media = document.body.getAttribute("data-md-color-media");
    for (var j = 0; j < ins.length; j++) {
      if (ins[j].getAttribute("data-md-color-media") === media) return MODES[j] ? MODES[j][0] : "";
    }
    return "auto";
  }
  function setMode(m) {
    var ins = modeInputs();
    for (var i = 0; i < MODES.length; i++) {
      if (MODES[i][0] !== m || !ins[i]) continue;
      // the theme listens for 'change'; a click would also close the panel
      ins[i].checked = true;
      ins[i].dispatchEvent(new Event("change", { bubbles: true }));
    }
  }

  function fillReading(panel) {
    var r = reading();
    function seg(label, key, opts) {
      return '<div class="sg-panel__row"><span class="sg-panel__label">' + label + '</span><span class="sg-seg">' +
        opts.map(function (o) {
          return '<button type="button" data-k="' + key + '" data-v="' + o[0] + '" aria-pressed="' +
            (String(r[key]) === String(o[0])) + '"' + (o[2] ? ' title="' + o[2] + '"' : "") + ">" + o[1] + "</button>";
        }).join("") + "</span></div>";
    }
    var mode = currentMode();
    panel.innerHTML =
      '<p class="sg-panel__title">Reading Settings</p>' +
      '<div class="sg-panel__row"><span class="sg-panel__label">Colour</span><span class="sg-swatches">' +
      COLOURS.map(function (c) {
        return '<button type="button" data-colour="' + c[0] + '" style="background:' + c[1] + '" title="' + c[2] +
          '" aria-label="' + c[2] + '" aria-pressed="' + (r.colour === c[0]) + '"></button>';
      }).join("") + "</span></div>" +
      (modeInputs().length >= MODES.length ?
        '<div class="sg-panel__row"><span class="sg-panel__label">Mode</span><span class="sg-seg">' +
        MODES.map(function (m) {
          return '<button type="button" data-mode="' + m[0] + '" aria-pressed="' + (mode === m[0]) + '"' +
            (m[2] ? ' title="' + m[2] + '"' : "") + ">" + m[1] + "</button>";
        }).join("") + "</span></div>" : "") +
      seg("Text size", "size", [[-1, "A−", "Smaller"], [0, "A", "Standard"], [1, "A+", "Larger"], [2, "A++", "Largest"]]) +
      seg("Page width", "width", [["standard", "Standard"], ["wide", "Wide"], ["full", "Full"]]) +
      seg("Spacing", "compact", [[false, "Normal"], [true, "Compact"]]) +
      '<div class="sg-panel__foot"><button type="button" class="sg-panel__reset">Reset</button>' +
      "<span>Saved in this browser only.</span></div>";
    panel.querySelectorAll("[data-colour]").forEach(function (b) {
      b.addEventListener("click", function () {
        var cur = reading();
        cur.colour = b.getAttribute("data-colour");
        store("sg-reading", cur);
        applyReading(cur);
        fillReading(panel);
      });
    });
    panel.querySelectorAll("[data-mode]").forEach(function (b) {
      b.addEventListener("click", function () {
        setMode(b.getAttribute("data-mode"));
        fillReading(panel);
      });
    });
    panel.querySelectorAll(".sg-seg button[data-k]").forEach(function (b) {
      b.addEventListener("click", function () {
        var cur = reading(), k = b.getAttribute("data-k"), v = b.getAttribute("data-v");
        cur[k] = k === "size" ? +v : k === "compact" ? v === "true" : v;
        store("sg-reading", cur);
        applyReading(cur);
        fillReading(panel);
      });
    });
    panel.querySelector(".sg-panel__reset").addEventListener("click", function () {
      store("sg-reading", null);
      applyReading(READ_DEFAULT);
      fillReading(panel);
    });
  }

  /* --- 9. Starred sections ------------------------------------- */
  function stars() { return store("sg-stars") || []; }
  function saveStars(list) { store("sg-stars", list.length ? list : null); }
  function headKey(h) { return pagePath() + (h.tagName === "H1" ? "" : "#" + h.id); }
  function isStarred(key) { return stars().some(function (s) { return s.u === key; }); }

  function setStarBtn(b, on, title) {
    b.classList.toggle("sg-star--on", on);
    b.innerHTML = on ? ICON.starOn : ICON.starOff;
    b.title = on ? "Remove from your starred sections (m)" : "Star this section – it is listed under ★ in the header (m)";
    b.setAttribute("aria-pressed", on ? "true" : "false");
    b.setAttribute("aria-label", (on ? "Unstar section " : "Star section ") + title);
  }

  function toggleStar(h) {
    var key = headKey(h), title = headingText(h), list = stars();
    var i = list.findIndex(function (s) { return s.u === key; });
    var page = article.querySelector("h1");
    if (i === -1) list.push({ u: key, t: title, p: page ? headingText(page) : document.title });
    else list.splice(i, 1);
    saveStars(list);
    var b = h.querySelector(".sg-star");
    if (b) setStarBtn(b, i === -1, title);
    toast(i === -1 ? "Starred: " + title : "Removed from starred: " + title);
  }

  function starButtons() {
    if (!article || isHome) return;
    // Keep saved stars on this page current: titles change, and a
    // renumbered section changes its anchor – find it by its title.
    var list = stars(), path = pagePath(), changed = false;
    list.forEach(function (s) {
      if (s.u.split("#")[0] !== path) return;
      var id = s.u.split("#")[1];
      var h = id ? document.getElementById(id) : article.querySelector("h1");
      if (!h) {
        var want = plainTitle(s.t);
        h = [].slice.call(article.querySelectorAll("h2[id], h3[id], h4[id]")).filter(function (x) {
          return plainTitle(headingText(x)) === want;
        })[0];
        if (!h) return;
        s.u = path + "#" + h.id;
        changed = true;
      }
      var t = headingText(h);
      if (t !== s.t) { s.t = t; changed = true; }
    });
    if (changed) saveStars(list);

    article.querySelectorAll("h1[id], h2[id], h3[id], h4[id]").forEach(function (h) {
      if (h.closest(".admonition, details, .sg-hero") || h.querySelector(".sg-star")) return;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "sg-star";
      setStarBtn(b, isStarred(headKey(h)), headingText(h));
      b.addEventListener("click", function (e) { e.preventDefault(); toggleStar(h); });
      h.appendChild(b);
    });
  }

  function sortedStars() {
    return stars().filter(function (s) { return !blocked(new URL(s.u, root).href); })
      .sort(function (a, b) { return cmpNums(numOf(a.t), numOf(b.t)) || a.t.localeCompare(b.t); });
  }

  function starLink(s) {
    var a = document.createElement("a");
    a.href = new URL(s.u, root).href;
    a.textContent = s.t;
    if (s.p && s.p !== s.t) a.title = s.p;
    return a;
  }

  function fillStars(panel) {
    var list = sortedStars();
    panel.innerHTML = '<p class="sg-panel__title">Starred Sections</p>';
    if (!list.length) {
      panel.insertAdjacentHTML("beforeend",
        '<p class="sg-panel__empty">None yet. Click the ☆ beside any heading – or press <kbd>m</kbd> – ' +
        "to keep a section here for quick return.</p>");
      return;
    }
    var ul = document.createElement("ul");
    ul.className = "sg-stars";
    list.forEach(function (s) {
      var li = document.createElement("li");
      li.appendChild(starLink(s));
      var x = document.createElement("button");
      x.type = "button";
      x.className = "sg-stars__remove";
      x.title = "Remove";
      x.setAttribute("aria-label", "Remove " + s.t);
      x.textContent = "×";
      x.addEventListener("click", function () {
        saveStars(stars().filter(function (o) { return o.u !== s.u; }));
        var h = s.u.split("#")[0] === pagePath() &&
          (s.u.indexOf("#") === -1 ? article.querySelector("h1") : document.getElementById(s.u.split("#")[1]));
        var b = h && h.querySelector(".sg-star");
        if (b) setStarBtn(b, false, headingText(h));
        fillStars(panel);
      });
      li.appendChild(x);
      ul.appendChild(li);
    });
    panel.appendChild(ul);
    panel.insertAdjacentHTML("beforeend", '<p class="sg-panel__note">Saved in this browser only.</p>');
  }

  // Home: the reader's starred sections, above Most-Used Rules
  function homeStars() {
    if (!isHome) return;
    var list = sortedStars();
    var anchor = document.getElementById("most-used-rules");
    if (!list.length || !anchor) return;
    var box = document.createElement("div");
    box.className = "sg-mystars";
    box.innerHTML = '<p class="sg-mystars__title"><strong>★ Your Starred Sections</strong></p>';
    var ul = document.createElement("ul");
    list.forEach(function (s) {
      var li = document.createElement("li");
      li.appendChild(starLink(s));
      ul.appendChild(li);
    });
    box.appendChild(ul);
    anchor.parentNode.insertBefore(box, anchor);
  }

  function headerTools() {
    headerTool("sg-hbtn--read", "Reading settings: colour, light or dark mode, text size, page width, spacing", ICON.size, fillReading);
    headerTool("sg-hbtn--stars", "Your starred sections", ICON.starOn, fillStars);
  }

  /* --- 11. Current-section strip ------------------------------- */
  // A thin bar under the header, over the text column, naming the
  // section being read and the sections it sits in:
  //   3.8.4 Edge Cases › 3.8.4.1 Don't Start a Sentence with a Numeral
  // Click a name to go to its heading.
  var strip = (function () {
    var heads = [], content = null, key = null, shown = false, pending = false;
    var node = document.createElement("nav");
    node.className = "sg-strip";
    node.setAttribute("aria-label", "Current section");
    node.innerHTML = '<div class="sg-strip__inner"></div>';
    node.style.visibility = "hidden";
    var inner = node.firstChild;

    function label(h) {
      var t = headingText(h), m = /^(\d+(?:\.\d+)*)\s+(.*)$/.exec(t);
      return m ? '<span class="sg-strip__num">' + esc(m[1]) + "</span>" + esc(m[2]) : esc(t);
    }
    function update() {
      pending = false;
      if (!stripEl) return;
      var top = headerBottom(true);
      var line = top + node.offsetHeight + 30, chain = [];
      for (var i = 0; i < heads.length; i++) {
        var h = heads[i];
        if (!h.offsetParent) continue;
        if (h.getBoundingClientRect().top > line) break;
        var lvl = +h.tagName.charAt(1);
        chain = chain.filter(function (c) { return c.lvl < lvl; });
        chain.push({ h: h, lvl: lvl });
      }
      var show = chain.length > 0;
      if (show !== shown) {
        shown = show;
        node.classList.toggle("sg-strip--show", show);
        node.style.visibility = show ? "" : "hidden";
      }
      var r = content.getBoundingClientRect();
      node.style.top = top + "px";
      node.style.left = r.left + "px";
      node.style.width = r.width + "px";
      var k = chain.map(function (c) { return c.h.id; }).join("|");
      if (k !== key) {
        key = k;
        inner.innerHTML = chain.map(function (c) {
          return '<a href="#' + encodeURIComponent(c.h.id) + '">' + label(c.h) + "</a>";
        }).join('<span class="sg-strip__sep" aria-hidden="true">›</span>') || "&nbsp;";
      }
      setStickyTop();   // after the text is in: the strip's height counts
    }
    function soon() { if (!pending) { pending = true; requestAnimationFrame(update); } }
    window.addEventListener("scroll", soon, { passive: true });
    window.addEventListener("resize", soon);

    // Set up for the current page: on, with its headings, or off.
    return function () {
      heads = !article || isHome ? [] :
        [].slice.call(article.querySelectorAll("h2[id], h3[id], h4[id]"))
          .filter(function (h) { return !h.closest(".admonition, details, .sg-hero"); });
      key = null;
      shown = false;
      node.classList.remove("sg-strip--show");
      node.style.visibility = "hidden";
      inner.innerHTML = "&nbsp;";
      if (heads.length < 3) {
        stripEl = null;
        node.remove();
        document.documentElement.removeAttribute("data-sg-strip");
      } else {
        stripEl = node;
        content = document.querySelector(".md-content");
        if (!node.parentNode) document.body.appendChild(node);
        document.documentElement.setAttribute("data-sg-strip", "");
        update();
      }
      stickyTop = null;
      setStickyTop();
    };
  })();

  /* --- 14. Print this chapter ---------------------------------- */
  // The printout shows the page as it is on screen (so 'Rules only'
  // prints just the rules), with every fold-out opened and a line at
  // the top naming the guide, its version, the date, and the link.
  var reopened = [];
  function openForPrint() {
    if (!article) return;
    // Flowcharts do not print (the theme draws them in a way print
    // drops); the Quick Decision table above each says the same.
    reopened = [].filter.call(article.querySelectorAll("details"), function (d) {
      return !d.open && !d.querySelector(".mermaid");
    });
    reopened.forEach(function (d) { d.open = true; });
    document.documentElement.classList.add("sg-printing");
    preview.hide();
    closePanel();
  }
  function closeAfterPrint() {
    document.documentElement.classList.remove("sg-printing");
    reopened.forEach(function (d) { d.open = false; });
    reopened = [];
    updFold();
  }
  window.addEventListener("beforeprint", function () { if (!reopened.length) openForPrint(); });
  window.addEventListener("afterprint", closeAfterPrint);

  function printChapter() {
    openForPrint();
    // a moment for opened flowcharts to draw
    setTimeout(function () { window.print(); }, 500);
  }

  function printHead() {
    if (!article || isHome || article.querySelector(".sg-printhead")) return;
    var info = window.SG_SITE_INFO || {};
    var d = new Date();
    var head = document.createElement("div");
    head.className = "sg-printhead";
    head.textContent = "BAPS SAP Style Guide" + (info.version ? " · Version " + info.version : "") +
      " · Printed " + d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear() + " · " + liveUrl("");
    article.insertBefore(head, article.firstChild);
  }

  function init() {
    article = document.querySelector("article.md-content__inner");
    isHome = !!document.querySelector(".sg-hero");
    rulesBtn = foldBtn = null;
    reopened = [];
    preview.hide();
    closePanel();
    strip();
    printHead();
    copyButtons();
    starButtons();
    pageBar();
    tables();
    quickFind();
    preview.init();
    keys();
    headerTools();
    recent();
    homeStars();
  }
  window.sgOnPage(init);   // again after each instant page change
})();
