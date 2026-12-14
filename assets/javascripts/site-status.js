/* ---------------------------------------------------------------
   Version and sync badge in the header.

   Build data (version, commit, uncommitted / unpushed counts) comes
   from window.SG_SITE_INFO, written by overrides/main.html from
   hooks/site_info.py. The badge then asks GitHub for the latest
   commit on main and compares it with the commit this copy of the
   site was built from:

     Live site  - green  : matches GitHub
                  amber  : GitHub has a newer version being published
     Local copy - green  : matches GitHub, nothing waiting
                  amber  : local changes not yet on GitHub
                  red    : GitHub has newer changes; pull first
     Either     - grey   : GitHub could not be reached

   Companion styles: docs/assets/stylesheets/extra.css (.sg-status).
   --------------------------------------------------------------- */

(function () {
  var info = window.SG_SITE_INFO;
  if (!info || !info.version) return;

  var API = "https://api.github.com/repos/" + info.repo;
  var CACHE_KEY = "sg-sync-" + info.sha;
  var CACHE_MS = 2 * 60 * 1000;

  function short(sha) { return sha ? sha.slice(0, 7) : "unknown"; }
  function plural(n, word) { return n + " " + word + (n === 1 ? "" : "s"); }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function build() {
    var inner = document.querySelector(".md-header__inner");
    if (!inner || inner.querySelector(".sg-status")) return null;

    var wrap = el("div", "sg-status sg-status--grey");
    var btn = el("button", "sg-status__badge");
    btn.type = "button";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "Version and sync status");
    btn.appendChild(el("span", "sg-status__dot"));
    btn.appendChild(el("span", "sg-status__mode", info.mode === "live" ? "Live" : "Local"));
    btn.appendChild(el("span", "sg-status__version", "v" + info.version));
    var word = el("span", "sg-status__word", "Checking…");
    btn.appendChild(word);

    var panel = el("div", "sg-status__panel");
    panel.hidden = true;

    wrap.appendChild(btn);
    wrap.appendChild(panel);

    var anchor = inner.querySelector(".md-header__option") || inner.querySelector(".md-search");
    inner.insertBefore(wrap, anchor);

    btn.addEventListener("click", function (ev) {
      ev.stopPropagation();
      panel.hidden = !panel.hidden;
      btn.setAttribute("aria-expanded", String(!panel.hidden));
    });
    document.addEventListener("click", function (ev) {
      if (!wrap.contains(ev.target)) { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); }
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); }
    });

    return { wrap: wrap, word: word, panel: panel, btn: btn };
  }

  function render(ui, colour, wordText, headline, lines) {
    ui.wrap.className = "sg-status sg-status--" + colour;
    ui.word.textContent = wordText;
    ui.btn.title = headline;
    ui.panel.innerHTML = "";
    ui.panel.appendChild(el("p", "sg-status__headline", headline));
    var dl = el("dl", "sg-status__facts");
    lines.forEach(function (pair) {
      dl.appendChild(el("dt", null, pair[0]));
      dl.appendChild(el("dd", null, pair[1]));
    });
    ui.panel.appendChild(dl);
    var a = el("a", "sg-status__link", "What changed in this version →");
    a.href = info.changelog;
    ui.panel.appendChild(a);
  }

  function getJSON(url) {
    return fetch(url, { headers: { Accept: "application/vnd.github+json" } }).then(function (r) {
      return r.json().then(function (body) { return { status: r.status, body: body }; },
                           function () { return { status: r.status, body: null }; });
    });
  }

  function cached() {
    try {
      var c = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
      if (c && Date.now() - c.at < CACHE_MS) return Promise.resolve(c.result);
    } catch (e) { /* ignore */ }
    return null;
  }

  function store(result) {
    try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), result: result })); }
    catch (e) { /* ignore */ }
    return result;
  }

  /* Resolves to { remote: sha|null, relation: 'identical'|'behind'|'ahead'|'diverged'|'missing'|null, behindBy, aheadBy } */
  function checkGitHub() {
    var hit = cached();
    if (hit) return hit;
    return getJSON(API + "/commits/" + info.branch).then(function (res) {
      if (res.status !== 200 || !res.body || !res.body.sha) return store({ remote: null });
      var remote = res.body.sha;
      if (!info.sha || remote === info.sha) return store({ remote: remote, relation: "identical" });
      return getJSON(API + "/compare/" + remote + "..." + info.sha).then(function (cmp) {
        if (cmp.status === 404) return store({ remote: remote, relation: "missing" });
        if (cmp.status !== 200 || !cmp.body) return store({ remote: remote, relation: null });
        return store({ remote: remote, relation: cmp.body.status,
                       behindBy: cmp.body.behind_by || 0, aheadBy: cmp.body.ahead_by || 0 });
      });
    }).catch(function () { return { remote: null }; });
  }

  function facts(r) {
    var rows = [
      ["Version", info.version + (info.date ? " (" + info.date + ")" : "")],
      ["Built from", short(info.sha) + (info.built ? ", " + info.built : "")],
      ["GitHub main", r && r.remote ? short(r.remote) : "not reachable"]
    ];
    if (info.mode === "local") {
      rows.push(["Uncommitted files", String(info.uncommitted)]);
    }
    return rows;
  }

  function decide(ui, r) {
    var f = facts(r);
    if (!r || !r.remote) {
      render(ui, "grey", "Unknown",
        "Sync status unknown: GitHub could not be reached." +
        (info.mode === "local" && (info.uncommitted || info.unpushed)
          ? " This copy has local changes." : ""), f);
      return;
    }

    if (info.mode === "live") {
      if (r.relation === "identical") {
        render(ui, "green", "Up to date", "This is the published site. It matches the latest version on GitHub.", f);
      } else {
        render(ui, "amber", "Updating",
          "GitHub has a newer version that is being published. Refresh this page in a minute or two.", f);
      }
      return;
    }

    // Local preview
    var localChanges = info.uncommitted > 0;
    if (r.relation === "identical") {
      if (localChanges) {
        render(ui, "amber", "Not on GitHub",
          "Local preview. " + plural(info.uncommitted, "file") + " changed here and not yet committed or pushed to GitHub.", f);
      } else {
        render(ui, "green", "In sync", "Local preview. It matches the latest version on GitHub.", f);
      }
    } else if (r.relation === "behind" || r.relation === "diverged") {
      render(ui, "red", "Pull needed",
        "Local preview. GitHub has " + plural(r.behindBy || 1, "newer commit") +
        " not in this copy. Run 'git pull' before editing or pushing.", f);
    } else if (r.relation === "missing" || r.relation === "ahead") {
      var n = r.relation === "ahead" ? r.aheadBy : info.unpushed;
      render(ui, "amber", "Not pushed",
        "Local preview. This copy has changes that are not yet on GitHub" +
        (n ? " (" + plural(n, "commit") + ")" : "") +
        (localChanges ? ", plus " + plural(info.uncommitted, "uncommitted file") : "") +
        ". Pull, then push to publish them.", f);
    } else {
      render(ui, "grey", "Unknown", "Sync status could not be worked out.", f);
    }
  }

  function init() {
    var ui = build();
    if (!ui) return;
    render(ui, "grey", "Checking…", "Checking against GitHub…", facts(null));
    checkGitHub().then(function (r) { decide(ui, r); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
