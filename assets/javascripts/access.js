/* ---------------------------------------------------------------
   Site access levels: Admin, Editor, User.

   The settings are extra.access in mkdocs.yml, passed in as
   window.SG_ACCESS by overrides/main.html:
     elements      – page elements that can be hidden: a label and
                     the CSS selectors they cover;
     editor_hidden – what Editors do not see;
     user_hidden   – what Users do not see (Admin sees everything);
     passcodes     – SHA-256 of 'sg-access:' + passcode, per level.

   An entry in a *_hidden list is one of:
     'editorial/numbers/' – one page (with its own files, such as the
                            PDFs under downloads/), path from the site root;
     'indesign/*'         – every page whose path starts with indesign/;
     'edit'               – an element name from 'elements'.

   The full list of pages is read from the site's navigation, so the
   Admin's list on the Site Access page always matches the guide.

   A visitor is a User until they enter a passcode on the Site
   Access page (docs/access.md); the level is kept in this browser.

   This only HIDES things. It is not security: every page, the
   PDF, and the GitHub repository remain publicly readable.

   Switched off for local files (the PDF build) and the print page,
   so the PDFs are always complete.
   --------------------------------------------------------------- */

(function () {
  var cfg = window.SG_ACCESS;
  if (!cfg || location.protocol === "file:") return;

  var rootURL = new URL((cfg.root || ".") + "/", location.href);
  if (location.pathname.indexOf(rootURL.pathname + "print_page") === 0) return;

  var KEY = "sg-access";
  var NAMES = { admin: "Admin", editor: "Editor", user: "User" };
  var ALWAYS = ["", "access/"];          // Home and Site Access are never hidden
  var elements = cfg.elements || {};
  var passcodes = cfg.passcodes || {};

  // ---- Level -----------------------------------------------------

  function readLevel() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
    // A stored level counts only while its passcode is unchanged.
    if (s && passcodes[s.level] && passcodes[s.level] === s.hash) return s.level;
    return "user";
  }
  function saveLevel(level, hash) {
    try {
      if (level === "user") localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, JSON.stringify({ level: level, hash: hash }));
    } catch (e) {}
  }

  var level = readLevel();
  function hiddenFor(lvl) { return lvl === "admin" ? [] : (cfg[lvl + "_hidden"] || []); }

  // ---- Paths -----------------------------------------------------

  // Path of a link relative to the site root, or null if outside the site.
  function rel(href) {
    var u;
    try { u = new URL(href, location.href); } catch (e) { return null; }
    if (u.origin !== rootURL.origin) return null;
    if (u.pathname.indexOf(rootURL.pathname) !== 0) return null;
    return decodeURI(u.pathname.slice(rootURL.pathname.length)).replace(/index\.html$/, "");
  }

  // ---- The guide's pages, from the navigation ---------------------

  function textOf(node) {
    var e = node && (node.querySelector(".md-ellipsis") || node);
    return e ? e.textContent.replace(/\s+/g, " ").trim() : "";
  }
  function parseList(ul) {
    var out = [];
    ul.querySelectorAll(":scope > li.md-nav__item").forEach(function (li) {
      var a = li.querySelector(":scope > a.md-nav__link");
      var label = li.querySelector(":scope > label.md-nav__link");
      var sub = li.querySelector(":scope > nav.md-nav:not(.md-nav--secondary) > ul.md-nav__list");
      if (sub) {
        out.push({ title: textOf(label || a), children: parseList(sub) });
      } else if (a) {
        out.push({ title: textOf(a), path: rel(a.getAttribute("href")) });
      }
    });
    return out;
  }
  var navRoot = document.querySelector(".md-nav--primary > ul.md-nav__list");
  var tree = navRoot ? parseList(navRoot) : [];
  var pages = [];
  (function collect(nodes) {
    nodes.forEach(function (n) {
      if (n.children) collect(n.children);
      else if (n.path !== null) pages.push(n.path);
    });
  })(tree);

  // The page a path belongs to: the longest page path it starts with.
  function owner(p) {
    var best = null;
    pages.forEach(function (q) {
      if (p.indexOf(q) === 0 && (best === null || q.length > best.length)) best = q;
    });
    return best;
  }
  function pathHidden(p, list) {
    if (p === null || ALWAYS.indexOf(p) !== -1) return false;
    var o = owner(p);
    if (o !== null && ALWAYS.indexOf(o) !== -1 && o !== "") return false;
    for (var i = 0; i < list.length; i++) {
      var e = list[i];
      if (elements[e]) continue;
      if (e.slice(-1) === "*") {
        var pre = e.slice(0, -1);
        if (pre && p.indexOf(pre) === 0) return true;
      } else if (o !== null && o === e) {
        return true;
      }
    }
    return false;
  }

  var myHidden = hiddenFor(level);
  function blocked(a) {
    var h = a.getAttribute("href");
    if (!h || h.charAt(0) === "#") return false;
    return pathHidden(rel(h), myHidden);
  }
  function allBlocked(el) {
    var links = el.querySelectorAll("a[href]");
    if (!links.length) return false;
    for (var i = 0; i < links.length; i++) if (!blocked(links[i])) return false;
    return true;
  }
  function hide(el) { el.classList.add("sg-access-hidden"); }

  // For reader-tools.js: is this link's page hidden at the reader's level?
  window.sgAccessBlocked = function (href) {
    if (!href || href.charAt(0) === "#") return false;
    return pathHidden(rel(href), myHidden);
  };

  // ---- Hiding ----------------------------------------------------

  // Page elements: one style rule each. Added again after an instant
  // page change, which drops head elements the new page lacks.
  function elementStyle() {
    if (document.getElementById("sg-access-style")) return;
    var rules = myHidden
      .filter(function (e) { return elements[e] && elements[e].hide; })
      .map(function (e) { return elements[e].hide + " { display: none !important; }"; });
    if (!rules.length) return;
    var style = document.createElement("style");
    style.id = "sg-access-style";
    style.textContent = rules.join("\n");
    document.head.appendChild(style);
  }

  // Lists of links (navigation, search results): hide an entry
  // whose links all lead to hidden pages.
  function sweepLists(scope) {
    scope.querySelectorAll("li").forEach(function (li) {
      if (allBlocked(li)) hide(li);
    });
  }

  // Page content: hide link-list entries (See Also, cards, Quick
  // Find, 'I need to…'); elsewhere keep the words but drop the link.
  function sweepContent(scope) {
    scope.querySelectorAll("li").forEach(function (li) {
      if (!allBlocked(li)) return;
      var groups = li.querySelector("ul, ol");
      var first = li.firstElementChild;
      var startsWithLink = first && first.tagName === "A" &&
        li.textContent.trim().indexOf(first.textContent.trim()) === 0;
      if (groups || startsWithLink || li.textContent.indexOf("→") !== -1) hide(li);
    });
    scope.querySelectorAll("a[href]").forEach(function (a) {
      if (!blocked(a) || a.closest(".sg-access-hidden")) return;
      if (a.classList.contains("md-button")) { hide(a); return; }
      var span = document.createElement("span");
      span.className = "sg-access-unlinked";
      span.innerHTML = a.innerHTML;
      a.replaceWith(span);
    });
  }

  function restrictedNotice() {
    var article = document.querySelector(".md-content article");
    if (!article) return;
    var h1 = article.querySelector("h1");
    var title = h1 ? h1.textContent.replace(/¶$/, "") : document.title;
    var accessUrl = new URL("access/", rootURL).href;
    article.innerHTML = "";
    var head = document.createElement("h1");
    head.textContent = title;
    var box = document.createElement("div");
    box.className = "admonition info";
    box.innerHTML =
      '<p class="admonition-title">Not available at your level</p>' +
      "<p>This part of the guide is not shown at the <strong>" + NAMES[level] +
      "</strong> level. If you need it, ask the Admin, or switch level on the " +
      '<a href="' + accessUrl + '">Site Access</a> page.</p>';
    article.appendChild(head);
    article.appendChild(box);
  }

  var watchingResults = false;
  function apply() {
    elementStyle();
    if (myHidden.length) {
      if (pathHidden(rel(location.href), myHidden)) restrictedNotice();
      document.querySelectorAll(".md-tabs, .md-nav--primary, .md-path").forEach(sweepLists);
      document.querySelectorAll(".md-footer__link").forEach(function (a) {
        if (blocked(a)) hide(a);
      });
      var content = document.querySelector(".md-content");
      if (content) sweepContent(content);

      // Search results are drawn as you type.
      var results = document.querySelector(".md-search-result__list");
      if (results && window.MutationObserver && !watchingResults) {
        watchingResults = true;   // the search box outlives page changes
        new MutationObserver(function () { sweepLists(results); })
          .observe(results, { childList: true, subtree: true });
      }
    }
    levelChip();
    accessPage();
  }

  // ---- Level chip in the header -----------------------------------

  function levelChip() {
    var inner = document.querySelector(".md-header__inner");
    if (!inner || inner.querySelector(".sg-level")) return;
    var chip = document.createElement("a");
    chip.className = "sg-level sg-level--" + level;
    chip.href = new URL("access/", rootURL).href;
    chip.title = "Your access level – click to change";
    chip.textContent = NAMES[level];
    var anchor = inner.querySelector(".md-header__option") || inner.querySelector(".md-search");
    if (anchor) inner.insertBefore(chip, anchor); else inner.appendChild(chip);
  }

  // ---- Site Access page --------------------------------------------

  function sha256(text) {
    if (!(window.crypto && crypto.subtle)) return Promise.reject(new Error("no-crypto"));
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) {
        return ("0" + b.toString(16)).slice(-2);
      }).join("");
    });
  }

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  // The selectable list: the navigation without Home and Site Access,
  // then the page elements.
  function selectable() {
    function prune(nodes) {
      var out = [];
      nodes.forEach(function (n) {
        if (n.children) {
          var c = prune(n.children);
          if (c.length) out.push({ title: n.title, children: c });
        } else if (n.path !== null && ALWAYS.indexOf(n.path) === -1) {
          out.push(n);
        }
      });
      return out;
    }
    var list = prune(tree);
    var names = Object.keys(elements);
    if (names.length) {
      list.push({
        title: "Page elements",
        children: names.map(function (e) { return { title: elements[e].label || e, element: e }; })
      });
    }
    return list;
  }
  function leaves(n) {
    if (!n.children) return [n];
    return n.children.reduce(function (acc, c) { return acc.concat(leaves(c)); }, []);
  }
  function leafHidden(leaf, list) {
    return leaf.element ? list.indexOf(leaf.element) !== -1 : pathHidden(leaf.path, list);
  }

  // Turn the hidden leaves into the shortest list: a group whose pages
  // are all hidden and share a folder no other page uses becomes 'folder/*'.
  function compress(nodes, isHidden) {
    var out = [];
    nodes.forEach(function (n) {
      var ls = leaves(n);
      var hiddenLs = ls.filter(isHidden);
      if (!hiddenLs.length) return;
      if (n.children && hiddenLs.length === ls.length && !ls[0].element) {
        var paths = ls.map(function (l) { return l.path; });
        var pre = paths.reduce(function (a, b) {
          var i = 0;
          while (i < a.length && i < b.length && a[i] === b[i]) i++;
          return a.slice(0, i);
        });
        pre = pre.slice(0, pre.lastIndexOf("/") + 1);
        var clash = pre && pages.some(function (q) {
          return q.indexOf(pre) === 0 && paths.indexOf(q) === -1;
        });
        if (pre && !clash) { out.push(pre + "*"); return; }
      }
      if (n.children) out = out.concat(compress(n.children, isHidden));
      else out.push(n.element || n.path);
    });
    return out;
  }

  function accessPage() {
    var app = document.getElementById("sg-access-app");
    if (!app) return;
    app.innerHTML = "";
    var isAdmin = level === "admin";
    var list = selectable();

    // Current level and switching.
    var cur = el("div", { class: "admonition note" });
    cur.appendChild(el("p", { class: "admonition-title" }, "Your level: " + NAMES[level]));
    var form = el("form", { class: "sg-access-form" });
    form.innerHTML =
      '<label>Passcode <input type="password" autocomplete="off" required></label> ' +
      '<button type="submit" class="md-button md-button--primary">Switch level</button> ' +
      (level !== "user" ? '<button type="button" class="md-button sg-access-reset">Return to User</button>' : "");
    var msg = el("p", { class: "sg-access-msg" });
    cur.appendChild(form);
    cur.appendChild(msg);
    app.appendChild(cur);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var code = form.querySelector("input").value;
      sha256("sg-access:" + code).then(function (hash) {
        var found = ["admin", "editor"].filter(function (l) { return passcodes[l] === hash; })[0];
        if (!found) { msg.textContent = "That passcode is not recognized."; return; }
        saveLevel(found, hash);
        location.reload();
      }, function () {
        msg.textContent = "This browser cannot check passcodes on this address. Use the live site or 127.0.0.1.";
      });
    });
    var reset = form.querySelector(".sg-access-reset");
    if (reset) reset.addEventListener("click", function () { saveLevel("user"); location.reload(); });

    // The full list: read-only marks, or tick boxes for the Admin.
    app.appendChild(el("h2", { id: "what-each-level-sees" },
      isAdmin ? "Admin: Choose What Each Level Sees" : "What Each Level Sees"));
    app.appendChild(el("p", {}, isAdmin
      ? "Every tab, Part, and chapter of the guide, and the page elements that can be hidden. " +
        "Tick what Editors and Users may see; a tick on a tab or Part ticks everything in it. " +
        "Home and this page are always shown, and the Admin always sees everything. " +
        "The settings live in <code>mkdocs.yml</code>: when you have finished, copy the two lines " +
        "below the list over the <code>editor_hidden:</code> and <code>user_hidden:</code> lines " +
        "under <code>extra: access:</code>, then rebuild and push the site."
      : "✅ shown · – hidden. Home and this page are always shown, and the Admin sees everything."));

    var wrap = el("div", { class: "md-typeset__table sg-access-pick" });
    var table = el("table", {},
      "<thead><tr><th>Part of the guide</th><th>Editor</th><th>User</th></tr></thead>");
    var tbody = el("tbody");
    table.appendChild(tbody);
    wrap.appendChild(table);
    app.appendChild(wrap);

    var rows = [];   // { node, depth, boxes: {editor, user} }
    (function addRows(nodes, depth) {
      nodes.forEach(function (n) {
        var tr = el("tr", { class: n.children ? "sg-access-group" : "" });
        var name = el("td", { style: "padding-left:" + (0.8 + depth * 1.1) + "em" });
        name.textContent = n.title;
        tr.appendChild(name);
        var row = { node: n, boxes: {} };
        ["editor", "user"].forEach(function (l) {
          var td = el("td");
          if (isAdmin) {
            var box = el("input", { type: "checkbox", "aria-label": NAMES[l] + ": " + n.title });
            row.boxes[l] = box;
            td.appendChild(box);
          } else {
            var ls = leaves(n), h = hiddenFor(l);
            var shown = ls.filter(function (x) { return !leafHidden(x, h); }).length;
            td.textContent = shown === ls.length ? "✅" : shown === 0 ? "–" : "some";
          }
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
        rows.push(row);
        if (n.children) addRows(n.children, depth + 1);
      });
    })(list, 0);

    if (!isAdmin) return;

    // Leaf state lives in a map; group boxes show it (ticked, unticked, or mixed).
    var state = { editor: new Map(), user: new Map() };
    ["editor", "user"].forEach(function (l) {
      var h = hiddenFor(l);
      rows.forEach(function (r) {
        if (!r.node.children) state[l].set(r.node, !leafHidden(r.node, h));
      });
    });

    var out = el("pre", { class: "sg-access-out" });
    var code = el("code");
    out.appendChild(code);

    function q(s) { return '"' + s + '"'; }
    function render() {
      ["editor", "user"].forEach(function (l) {
        rows.forEach(function (r) {
          var ls = leaves(r.node);
          var on = ls.filter(function (x) { return state[l].get(x); }).length;
          r.boxes[l].checked = on === ls.length;
          r.boxes[l].indeterminate = on > 0 && on < ls.length;
        });
      });
      var lines = ["editor", "user"].map(function (l) {
        var hidden = compress(list, function (x) { return !state[l].get(x); });
        return "    " + l + "_hidden: [" + hidden.map(q).join(", ") + "]";
      });
      code.textContent = lines.join("\n");
    }
    rows.forEach(function (r) {
      ["editor", "user"].forEach(function (l) {
        r.boxes[l].addEventListener("change", function () {
          var v = r.boxes[l].checked;
          leaves(r.node).forEach(function (x) { state[l].set(x, v); });
          render();
        });
      });
    });

    app.appendChild(el("p", {}, "<strong>Lines for <code>mkdocs.yml</code>:</strong>"));
    app.appendChild(out);
    var actions = el("p");
    var copy = el("button", { type: "button", class: "md-button" }, "Copy lines");
    actions.appendChild(copy);
    if (cfg.repoUrl) {
      actions.appendChild(document.createTextNode(" "));
      actions.appendChild(el("a", {
        class: "md-button", target: "_blank", rel: "noopener",
        href: cfg.repoUrl.replace(/\/$/, "") + "/edit/main/mkdocs.yml"
      }, "Open mkdocs.yml on GitHub"));
    }
    app.appendChild(actions);
    copy.addEventListener("click", function () {
      if (navigator.clipboard) navigator.clipboard.writeText(code.textContent).then(function () {
        copy.textContent = "Copied";
        setTimeout(function () { copy.textContent = "Copy lines"; }, 1500);
      });
    });
    render();

    // Admin: make a passcode.
    app.appendChild(el("h2", { id: "admin-change-a-passcode" }, "Admin: Change a Passcode"));
    app.appendChild(el("p", {},
      "Type a new passcode to get the line for <code>mkdocs.yml</code> (under <code>passcodes:</code>). " +
      "The passcode itself is never stored; share it with the people concerned yourself. " +
      "Changing a passcode returns everyone using the old one to the User level."));
    var hform = el("form", { class: "sg-access-form" });
    hform.innerHTML =
      '<label>Level <select><option value="admin">Admin</option><option value="editor" selected>Editor</option></select></label> ' +
      '<label>New passcode <input type="text" autocomplete="off" required></label> ' +
      '<button type="submit" class="md-button">Make line</button>';
    var hout = el("pre", { class: "sg-access-out" });
    var hcode = el("code");
    hout.appendChild(hcode);
    app.appendChild(hform);
    app.appendChild(hout);
    hform.addEventListener("submit", function (e) {
      e.preventDefault();
      var lvl = hform.querySelector("select").value;
      sha256("sg-access:" + hform.querySelector("input").value).then(function (h) {
        hcode.textContent = "      " + lvl + ": " + h;
      });
    });
  }

  window.sgOnPage(apply);   // again after each instant page change
})();
