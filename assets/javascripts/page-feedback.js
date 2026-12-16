/* ---------------------------------------------------------------
   'Suggest a change' links.

   1. A pencil beside every section heading (H2-H4), shown on hover,
      like the permalink mark. It opens an email naming that section.
   2. A box at the foot of every page, opening an email naming the
      page.

   Both open Gmail's compose window in a new browser tab. The page
   box also offers a mailto: link for the computer's email app.

   Each email is pre-filled with the page and section titles (with
   their numbers), a link to the section on the live site, and a
   short form to fill in. The address is extra.feedback_email in
   mkdocs.yml, passed in by overrides/main.html.

   Companion styles: docs/assets/stylesheets/extra.css (.sg-suggest,
   .sg-feedback).
   --------------------------------------------------------------- */

(function () {
  var info = window.SG_SITE_INFO || {};
  var EMAIL = info.feedbackEmail;
  if (!EMAIL) return;

  // The Feedback page has its own button; skip it.
  if (/\/feedback\/?$/.test(location.pathname)) return;

  function text(el) {
    var copy = el.cloneNode(true);
    copy.querySelectorAll(".headerlink, .sg-suggest, .sg-updated").forEach(function (e) { e.remove(); });
    return copy.textContent.replace(/\s+/g, " ").trim();
  }

  // Link to the live site, not the local preview.
  function liveUrl(hash) {
    var canon = document.querySelector('link[rel="canonical"]');
    var base = canon ? canon.href : location.href.split("#")[0];
    return base + (hash ? "#" + hash : "");
  }

  function message(subjectWhat, lines) {
    return {
      subject: "Style Guide feedback: " + subjectWhat,
      body: lines.concat([
        "",
        "Type of feedback (typo / unclear rule / disagreement / new suggestion / question):",
        "",
        "Your suggestion or example:",
        "",
        ""
      ]).join("\n")
    };
  }

  // Gmail's compose window, opened in a new browser tab.
  function gmail(m) {
    return "https://mail.google.com/mail/?view=cm&fs=1" +
      "&to=" + encodeURIComponent(EMAIL) +
      "&su=" + encodeURIComponent(m.subject) +
      "&body=" + encodeURIComponent(m.body);
  }

  // The computer's own email app (Outlook, Mail ...), as a fallback.
  function mailto(m) {
    return "mailto:" + EMAIL +
      "?subject=" + encodeURIComponent(m.subject) +
      "&body=" + encodeURIComponent(m.body);
  }

  function newTab(a) {
    a.target = "_blank";
    a.rel = "noopener";
  }

  function init() {
    var article = document.querySelector(".md-content__inner");
    if (!article || article.querySelector(".sg-feedback")) return;

    var h1 = article.querySelector("h1");
    var pageTitle = h1 ? text(h1) : document.title;

    // 1. Pencil beside each section heading (not on Home, which has no rules)
    var isHome = !!article.querySelector(".sg-hero");
    if (!isHome) article.querySelectorAll("h2[id], h3[id], h4[id]").forEach(function (h) {
      if (h.closest(".sg-hero, .admonition, details")) return;
      var section = text(h);
      var a = document.createElement("a");
      a.className = "sg-suggest";
      a.href = gmail(message(section, [
        "Page: " + pageTitle,
        "Section: " + section,
        "Link: " + liveUrl(h.id)
      ]));
      newTab(a);
      a.title = "Suggest a change to this section";
      a.setAttribute("aria-label", "Suggest a change to section " + section);
      a.textContent = "✎"; // pencil
      h.appendChild(a);
    });

    // 2. Box at the foot of the page
    var box = document.createElement("aside");
    box.className = "sg-feedback";
    var p = document.createElement("p");
    p.appendChild(document.createTextNode("Spotted a mistake, or is a rule unclear? "));
    var a = document.createElement("a");
    var pageMsg = message(pageTitle, ["Page: " + pageTitle, "Link: " + liveUrl("")]);
    a.href = gmail(pageMsg);
    newTab(a);
    a.textContent = "Suggest a change to this page";
    p.appendChild(a);
    p.appendChild(document.createTextNode(" (opens Gmail in a new tab, or "));
    var app = document.createElement("a");
    app.href = mailto(pageMsg);
    app.textContent = "use your email app";
    p.appendChild(app);
    p.appendChild(document.createTextNode("). For one section, click the ✎ beside its heading. "));
    if (info.feedbackPage) {
      var more = document.createElement("a");
      more.href = info.feedbackPage;
      more.textContent = "How feedback is handled";
      p.appendChild(more);
      p.appendChild(document.createTextNode("."));
    }
    box.appendChild(p);

    var anchor = article.querySelector("aside.md-source-file");
    if (anchor) article.insertBefore(box, anchor);
    else article.appendChild(box);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
