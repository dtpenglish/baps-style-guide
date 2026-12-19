/* Check a Passage (docs/learn/check.md).
   Plain pattern matching in the reader's browser: no AI, no server,
   and the pasted text is never sent or saved anywhere.

   The word lists and each rule's section (number, title, address) come
   from assets/checker.json, written at build time by hooks/checker.py
   from the guide's own tables. The patterns are below, in rules():
   each is rule(category, ref, pattern, test) where 'ref' is a key in
   REFS in hooks/checker.py and test(match, ctx) returns null (no
   finding) or { msg, fix }. Earlier rules win where two overlap.
   Every finding is a point to check, not a verdict.

   Page parts are set up through window.sgOnPage (see extra.js). */
(function () {
  "use strict";

  var cfgEl = document.getElementById("__config");
  var base = ".";
  try { base = JSON.parse(cfgEl.textContent).base || "."; } catch (e) { /* default */ }
  var root = new URL(base.replace(/\/?$/, "/"), location.href);
  var dataPromise = null;
  function loadData() {
    if (!dataPromise) {
      dataPromise = fetch(new URL("assets/checker.json", root))
        .then(function (r) { if (!r.ok) throw new Error("no data"); return r.json(); });
    }
    return dataPromise;
  }

  var CATS = [
    ["spelling", "Spelling"],
    ["punct", "Punctuation"],
    ["numbers", "Numbers and dates"],
    ["caps", "Capitals"],
    ["indic", "Indic words"],
    ["wording", "Wording"]
  ];

  var MONTHS = "January|February|March|April|May|June|July|August|September|October|November|December";
  var SPEECH = /\b(said|says|say|asked|asks|replied|answered|told|shouted|called|exclaimed|whispered|added|continued|explained|prayed|wrote|remarked|declared)\b/i;
  var SMALL = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9 };
  var TEENS = { eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19,
                twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
  var WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function words(s) { return (s.trim().match(/\S+/g) || []).length; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function sameCase(model, word) { return /^[A-Z]/.test(model) ? cap(word) : word; }

  /* ---------------------------------------------------------------
     Rules
     --------------------------------------------------------------- */
  function rules(data) {
    var list = [];
    function rule(cat, ref, re, test) { list.push({ cat: cat, ref: ref, re: re, test: test }); }

    // ---- Numbers and dates (dates first: they contain small numerals)
    rule("numbers", "dmy", new RegExp("\\b(" + MONTHS + ")\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s+(\\d{4})\\b", "g"), function (m) {
      return { msg: "Dates run day month year, with no ordinal and no comma.", fix: m[2] + " " + m[1] + " " + m[3] };
    });
    rule("numbers", "dmy", new RegExp("\\b(\\d{1,2})(?:st|nd|rd|th)\\s+(?:of\\s+)?(" + MONTHS + ")\\b(?:,?\\s+(\\d{4})\\b)?", "g"), function (m) {
      return { msg: "No ordinal (st, nd, rd, th) in a date.", fix: m[1] + " " + m[2] + (m[3] ? " " + m[3] : "") };
    });
    rule("numbers", "dmy", new RegExp("\\b(\\d{1,2})\\s+(" + MONTHS + "),\\s+(\\d{4})\\b", "g"), function (m) {
      return { msg: "No comma inside a date.", fix: m[1] + " " + m[2] + " " + m[3] };
    });
    rule("numbers", "dmy", new RegExp("\\b(" + MONTHS + ")\\s+(\\d{1,2})(?:st|nd|rd|th)?\\b(?![\\d,.]*\\d)", "g"), function (m) {
      return { msg: "The day comes before the month, with no ordinal.", fix: m[2] + " " + m[1] };
    });
    rule("numbers", "dmy", /\b\d{1,2}[\/.]\d{1,2}[\/.]\d{2,4}\b/g, function () {
      return { msg: "Write the date out with the month in full: day month year." };
    });
    rule("numbers", "fromto", /\b(from|between)\s+(\d{1,4})\s?[–-]\s?(\d{1,4})\b/gi, function (m) {
      var joiner = m[1].toLowerCase() === "from" ? " to " : " and ";
      return { msg: "Don't combine ‘" + m[1].toLowerCase() + "’ with a range dash. Use the word pair or the dash, not both.",
               fix: m[1] + " " + m[2] + joiner + (m[3].length < m[2].length ? m[2].slice(0, m[2].length - m[3].length) + m[3] : m[3]) };
    });
    rule("numbers", "daterange", /\b(1\d|20)(\d\d)[–-](\d\d)\b(?![–-]|\d)/g, function (m) {
      return { msg: "Give both years of a range in full.", fix: m[1] + m[2] + "–" + m[1] + m[3] };
    });
    rule("numbers", "vsyear", /\b(Vikram Samvat|Samvat|VS|V\.S)\s+(\d{4})\b/g, function (m) {
      return { msg: "Vikram Samvat years are written ‘V.S.’ and the year.", fix: "V.S. " + m[2] };
    });
    rule("numbers", "periods", /\b(\d{1,2}):(\d{2})\s?(a\.m\.|p\.m\.|am|pm|AM|PM|A\.M\.|P\.M\.)(?![A-Za-z])/g, function (m) {
      return { msg: "A full stop, not a colon, between hours and minutes; ‘a.m.’ and ‘p.m.’ lowercase, with full stops.",
               fix: m[1] + "." + m[2] + " " + m[3].replace(/\./g, "").toLowerCase().split("").join(".") + "." };
    });
    rule("numbers", "periods", /\b(\d{1,2}(?:\.\d{2})?)\s?(am|pm|AM|PM|A\.M\.|P\.M\.)(?![A-Za-z])/g, function (m) {
      return { msg: "Times of day take ‘a.m.’ and ‘p.m.’ – lowercase, with full stops, after a space.",
               fix: m[1] + " " + m[2].replace(/\./g, "").toLowerCase().split("").join(".") + "." };
    });
    rule("numbers", "periods", /\b12\s+(noon|midnight)\b/gi, function (m) {
      return { msg: "Write ‘noon’ and ‘midnight’ in words, without ‘12’.", fix: m[1].toLowerCase() };
    });
    rule("numbers", "numerals", /\bpercent\b/gi, function () {
      return { msg: "‘Per cent’ is two words.", fix: "per cent" };
    });
    rule("numbers", "numerals", /(\d)\s?%/g, function (m) {
      return { msg: "In running text write ‘per cent’; the % sign is for tables.", fix: m[1] + " per cent" };
    });
    rule("numbers", "grouping", /\b(lakhs?|crores?)\b/gi, function () {
      return { msg: "International digit grouping (thousand, million) is preferred to lakh and crore." };
    });
    rule("numbers", "sentstart", /(^|[.!?][”’"']?\s+)(\d[\d,]*)(?=\s+[A-Za-z])/g, function (m, ctx) {
      if (m[1] === "" && /^\d+[.)]/.test(ctx.text)) return null;      // a numbered list item
      return { s: m.index + m[1].length, e: m.index + m[0].length,
               msg: "A sentence does not begin with a numeral. Spell the number out, or recast the sentence so that it comes later." };
    });
    rule("numbers", "numrule", /\b(?:[1-9]|10)\b/g, function (m, ctx) {
      var t = ctx.text, s = m.index, e = s + m[0].length;
      var before = t.slice(Math.max(0, s - 24), s), after = t.slice(e, e + 24);
      if (/[\d.,:\/–-]$/.test(before) || /^[.,:\/–-]?\d/.test(after) || /^[-–]/.test(after)) return null;
      if (/^\s?(%|per cent|percent|a\.m|p\.m|am\b|pm\b|km|kg|g\b|m\b|cm|mm|ft|in\b|lb|°|years? old|million|billion|lakh|crore|st\b|nd\b|rd\b|th\b)/i.test(after)) return null;
      if (!/^\s+[a-z]/.test(after)) return null;                       // not followed by an ordinary word
      if (new RegExp("^\\s+(" + MONTHS + ")\\b").test(after)) return null;
      var prev = (before.match(/([A-Za-z.]+)\s*$/) || [])[1] || "";
      if (!prev) return null;                                          // sentence start: the rule above
      if (/^(chapter|part|page|pages|p\.?|pp\.?|verse|verses|no\.?|number|figure|table|plate|appendix|age|aged|of|volume|vol\.?|step|lesson|rule|grade|class|standard|room|gate|section|point|item|day|week|line|level|stage|phase)$/i.test(prev)) return null;
      if (/^[A-Z]/.test(prev)) return null;                            // Loya 7, Gadhada I 7, a name
      return { msg: "Spell out one to ten in narrative prose. Numerals stay for ages, measurements, and a passage that compares several counts of one kind.",
               fix: WORDS[+m[0]] };
    });
    rule("numbers", "numrule", /\b(eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(?:[- ](one|two|three|four|five|six|seven|eight|nine))?\b(?!\s+(?:hundred|thousand|million|billion))/gi, function (m, ctx) {
      if (ctx.inSpeech(m.index)) return null;                          // round numbers in speech go in words
      if (ctx.sentenceStart(m.index)) return null;
      var n = TEENS[m[1].toLowerCase()] + (m[2] && TEENS[m[1].toLowerCase()] >= 20 ? SMALL[m[2].toLowerCase()] : 0);
      if (m[2] && TEENS[m[1].toLowerCase()] < 20) return null;
      return { msg: "Numerals from 11 onwards in narrative prose.", fix: String(n) };
    });

    // ---- Hindu-calendar dates
    var months = (data.months || []).join("|") || "[A-Z][a-z]+";
    function tithiName(name) {
      var hit = (data.tithi || []).filter(function (p) { return p[0] === name; })[0];
      return hit ? hit[1] : name;
    }
    rule("numbers", "variants", /\b(sudi|vadi)\b/gi, function (m) {
      return { msg: "The SAP forms are ‘sud’ and ‘vad’ (italic, lowercase).", fix: m[1].toLowerCase().slice(0, 3) };
    });
    rule("numbers", "sudvad", new RegExp("\\b(" + months + ")\\s+(Sud|Vad|SUD|VAD)\\b", "g"), function (m) {
      return { s: m.index + m[0].length - m[2].length, e: m.index + m[0].length,
               msg: "‘Sud’ and ‘vad’ are lowercase and italic, including in dates.", fix: m[2].toLowerCase() };
    });
    rule("numbers", "tithirule", new RegExp("\\b(?:" + months + ")\\s+(?:sud|vad)\\s+([a-z]+)\\b", "gi"), function (m) {
      if (!/^[a-z]/.test(m[1])) return null;
      return { s: m.index + m[0].length - m[1].length, e: m.index + m[0].length,
               msg: "A tithi is roman and capitalized.", fix: tithiName(cap(m[1])) };
    });
    rule("numbers", "hindudate", new RegExp("\\b(?:" + months + ")\\s+(?:sud|vad)\\s+(\\d{1,2})\\b", "gi"), function (m) {
      return { s: m.index + m[0].length - m[1].length, e: m.index + m[0].length,
               msg: "Name the tithi (Padvo, Bij, … Punam); don't number it." };
    });
    (data.tithi || []).forEach(function (p) {
      rule("numbers", "variants", new RegExp("\\b" + esc(p[0]) + "\\b", "g"), function () {
        return { msg: "The SAP form is ‘" + p[1] + "’. Keep a source's own spelling only where it is quoted exactly.", fix: p[1] };
      });
    });

    // ---- Spelling
    var IZE = "agon|antagon|apolog|author|bapt|capital|categor|central|character|civil|colon|commercial|computer|critic|crystall|custom|digit|dramat|econom|emphas|energ|equal|evangel|external|familiar|fantas|fertil|final|formal|general|global|harmon|hospital|human|hypnot|ideal|immun|industrial|initial|internal|italic|jeopard|legal|liberal|local|magnet|marginal|material|maxim|mechan|memor|minim|mobil|modern|monopol|moral|national|natural|neutral|normal|optim|organ|patron|penal|personal|popular|priorit|privat|public|rational|real|recogn|reorgan|revolution|romantic|scrutin|sensit|social|special|spiritual|stabil|standard|steril|subsid|summar|symbol|sympath|synchron|terror|theor|tranquill|urban|util|vandal|verbal|victim|visual|vocal|western";
    rule("spelling", "ize", new RegExp("\\b(" + IZE + ")is(e|es|ed|ing|ation|ations|er|ers)\\b", "gi"), function (m) {
      return { msg: "Oxford spelling takes -ize.", fix: m[1] + "iz" + m[2] };
    });
    rule("spelling", "ise", /\b(advert|adv|ar|compr|comprom|dev|disgu|exerc|rev|superv|surpr|telev)iz(e|es|ed|ing)\b/gi, function (m) {
      return { msg: "This word keeps -ise: it is part of the word, not the suffix.", fix: m[1] + "is" + m[2] };
    });
    rule("spelling", "ise", /\b(anal|paral)yz(e|es|ed|ing)\b/gi, function (m) {
      return { msg: "The -yse verbs keep their British spelling.", fix: m[1] + "ys" + m[2] };
    });
    (data.british || []).forEach(function (p) {
      rule("spelling", "british", new RegExp("\\b" + esc(p[0]) + "(s?)\\b", "gi"), function (m) {
        if (m[0].toLowerCase() === p[1].toLowerCase()) return null;     // 'towards' is not 'toward' + s
        return { msg: "British form" + (p[2] ? " (" + p[2] + ")" : "") + ".", fix: sameCase(m[0], p[1]) + m[1] };
      });
    });
    rule("spelling", "past", /\b(?:(?:has|have|had|having|he|she|they|we|I|you|who|and|also|never|soon|quickly|then)\s+learned\b|learned\s+(?:to|that|how|from|about|it|them|this|by|of|what|when|why)\b)/g, function (m) {
      return { msg: "The verb is ‘learnt’; ‘learned’ is the adjective (a learned scholar).", fix: m[0].replace("learned", "learnt") };
    });
    rule("spelling", "past", /\b(burned|dreamed|spelled)\b/gi, function (m) {
      return { msg: "The British past form ends in -t.", fix: sameCase(m[1], { burned: "burnt", dreamed: "dreamt", spelled: "spelt" }[m[1].toLowerCase()]) };
    });
    (data.spell || []).forEach(function (p) {
      var lower = /^[a-z]/.test(p[0]);
      rule("indic", "spellings", new RegExp("\\b" + (lower ? "[" + p[0][0] + p[0][0].toUpperCase() + "]" + esc(p[0].slice(1)) : esc(p[0])) + "\\b", "g"), function (m) {
        var fix = lower ? sameCase(m[0], p[1]) : p[1];
        if (fix === m[0]) return null;
        return { msg: "The accepted spelling is ‘" + p[1] + "’" + (p[2] ? " (" + p[2] + ")" : "") + ".", fix: fix };
      });
    });

    // ---- Indic words, names, and shastras
    rule("indic", "diacritics", /[A-Za-z]*[āīūṛṝḷṅñṭḍṇśṣḥṃĀĪŪṚṬḌṆŚṢ][A-Za-zāīūṛṝḷṅñṭḍṇśṣḥṃĀĪŪṚṬḌṆŚṢ]*/g, function (m) {
      if (m[0] === "Brahmā") return null;                              // the one exception, 5.2.3
      return { msg: "No diacritics in headings, text, legends, or names. They are kept only in transliterated verses.",
               fix: m[0].normalize("NFD").replace(/[̀-ͯ]/g, "") };
    });
    rule("indic", "honorific", /\bHis Divine Holiness\b/g, function () {
      return { msg: "‘His Divine Holiness’ is not used.", fix: "His Holiness (or Param Pujya)" };
    });
    rule("indic", "akshar", /\bAksharPurushottam\b/g, function () {
      return { msg: "Never run the two words together.", fix: "Akshar-Purushottam (or Akshar Purushottam)" };
    });
    rule("indic", "sadhus", /\b([A-Z][a-z]+)ji Swami\b/g, function (m) {
      return { msg: "A sadhu's name takes -das or no suffix, not -ji.", fix: m[1] + "das Swami (or " + m[1] + " Swami)" };
    });
    rule("indic", "format", /\b(Vachanamrut|Shikshapatri|Swamini Vato|Bhagavad Gita|Gita)\s?[,:]\s?(?=(?:Gadhada|Sarangpur|Kariyani|Loya|Panchala|Vartal|Amdavad|Jetalpur|verse|\d))/g, function (m) {
      return { msg: "No punctuation between a shastra title and its reference.", fix: m[1] + " " };
    });
    rule("indic", "vach", /\bGadhada\s+(I{1,3})\s?[.,:\/-]\s?(\d+)\b/g, function (m) {
      return { msg: "No punctuation between the section and the discourse number.", fix: "Gadhada " + m[1] + " " + m[2] };
    });
    rule("indic", "es", /\b([A-Za-z]+(?:sh|ch))s\b/g, function (m) {
      return { msg: "A word ending in -sh or -ch takes -es in the plural.", fix: m[1] + "es" };
    });
    rule("indic", "shastra", /\b(Vachanamrut|Shikshapatri|Swamini Vato|Bhagavad Gita|Mahabharat|Ramayan|Shrimad Bhagvat|Upanishads?)\b/g, function (m, ctx) {
      if (!ctx.italics || !ctx.italic(m.index)) return null;
      return { msg: "A shastra title is roman and capitalized, not italic.", fix: m[0] + " (roman)" };
    });
    rule("indic", "sudvad", new RegExp("\\b(?:" + months + ")\\s+(sud|vad)\\b", "g"), function (m, ctx) {
      var s = m.index + m[0].length - 3;
      if (!ctx.italics || ctx.italic(s)) return null;
      return { s: s, e: s + 3, msg: "‘Sud’ and ‘vad’ are italic, including in dates.", fix: m[1] + " (italic)" };
    });
    (data.words || []).forEach(function (w) {
      rule("indic", "wordlist", new RegExp("\\b(?:" + w.f.map(esc).join("|") + ")\\b", "g"), function (m, ctx) {
        if (!ctx.italics) return null;
        var it = ctx.italic(m.index);
        if (w.i && !it) return { msg: "The Indic Word List sets this word italic.", fix: m[0] + " (italic)" };
        if (!w.i && it) return { msg: "The Indic Word List sets this word roman – no italics.", fix: m[0] + " (roman)" };
        return null;
      });
    });

    // ---- Capitals
    rule("caps", "pronouns", /\b(He|His|Him|Himself|You|Your|Yours|Yourself|Thy|Thee|Thou)\b/g, function (m, ctx) {
      if (ctx.sentenceStart(m.index)) return null;
      return { msg: "If this refers to God or a guru: such pronouns are lowercase.", fix: m[0].toLowerCase() };
    });
    rule("caps", "lower", /\b(temples?)\b/gi, function (m, ctx) {
      var next = ctx.text.slice(m.index + m[0].length).match(/^\s+[A-Z]/);
      if (/^T/.test(m[0]) && !ctx.sentenceStart(m.index)) return null;  // part of a name
      if (next && /^T/.test(m[0])) return null;
      return { msg: "Prefer ‘mandir’ to ‘temple’ for a Hindu place of worship, wherever possible.", fix: sameCase(m[0], m[0].toLowerCase().replace("temple", "mandir")) };
    });
    rule("caps", "lower", /\b(?:the|a|an|this|that|these|those|each|every|our|their|his|her|its|many|all|some|several|young|new|old)\s+(Devotees?|Shastras?|Scriptures?|Sadhus|Mandirs?|Temples?|Swamis|Gurus)\b/g, function (m) {
      return { s: m.index + m[0].length - m[1].length, e: m.index + m[0].length,
               msg: "A common noun is lowercase unless it is part of a name or an approved designation.", fix: m[1].toLowerCase() };
    });
    rule("caps", "office", /\bthe\s+(Prime Minister|Chief Minister|President|Governor|Mayor|Chairman|Principal|Minister)\b(?!\s+(?:of\b|[A-Z]))/g, function (m) {
      return { s: m.index + m[0].length - m[1].length, e: m.index + m[0].length,
               msg: "A title of office standing alone is lowercase; it is capitalized before a name.", fix: m[1].toLowerCase() };
    });
    rule("caps", "bookparts", /\b(chapter|appendix|figure|table|plate|part)\s+(\d+|[IVXLC]+\b|[A-Z]\b)/g, function (m) {
      return { msg: "A part of a book named by its number or letter is capitalized.", fix: cap(m[1]) + " " + m[2] };
    });

    // ---- Punctuation
    rule("punct", "periods", /\b(Mr|Mrs|Dr)\./g, function (m) {
      return { msg: "A contraction (Mr, Mrs, Dr) takes no full stop.", fix: m[1] };
    });
    rule("punct", "periods", /\b(?:(?:[A-Z]\.){3,}|U\.S\.|U\.K\.|U\.N\.)/g, function (m) {
      return { msg: "No full stops in an acronym or initialism.", fix: m[0].replace(/\./g, "") };
    });
    rule("punct", "latin", /\b(e\.g\.|i\.e\.),/g, function (m) {
      return { msg: "No comma after ‘" + m[1] + "’.", fix: m[1] };
    });
    rule("punct", "latin", /\b(eg|ie)\b\.?(?=[,:]?\s)/g, function (m) {
      return { msg: "Write it with full stops.", fix: m[1] === "eg" ? "e.g." : "i.e." };
    });
    rule("punct", "latin", /[A-Za-z]\s+(e\.g\.|i\.e\.)/g, function (m) {
      return { s: m.index + 1, e: m.index + m[0].length, msg: "A comma goes before ‘" + m[1] + "’.", fix: ", " + m[1] };
    });
    rule("punct", "latin", /\band\s+etc\b\.?/gi, function () {
      return { msg: "Never ‘and etc.’", fix: "etc." };
    });
    rule("punct", "latin", /\betc\b(?!\.)/g, function () {
      return { msg: "‘etc.’ takes a full stop.", fix: "etc." };
    });
    rule("punct", "dashes", /\s?—\s?/g, function () {
      return { msg: "The spaced en dash is preferred for a break. An em dash is permitted only if the whole book uses it.", fix: " – " };
    });
    rule("punct", "dashes", /(?<=[A-Za-z0-9,”’"'])\s+--?\s+(?=[A-Za-z“‘"'])/g, function () {
      return { msg: "A break takes a spaced en dash, not a hyphen.", fix: " – " };
    });
    rule("punct", "dashes", /(?<![\d-])(\d{1,4})-(\d{1,4})(?![\d-]|\s?-)/g, function (m) {
      return { msg: "A number range takes an unspaced en dash, not a hyphen.", fix: m[1] + "–" + m[2] };
    });
    rule("punct", "dashes", /(\d)\s+–\s+(\d)/g, function (m) {
      return { msg: "A range takes an unspaced en dash.", fix: m[1] + "–" + m[2] };
    });
    rule("punct", "apos", /\b(\d{4})[’']s\b/g, function (m) {
      return { msg: "A plural takes no apostrophe.", fix: m[1] + "s" };
    });
    rule("punct", "poss2", /\b(sadhus|devotees|swamis|gurus|boys|girls|students|parents|teachers|volunteers|villagers|editors|authors|readers)[’']s\b/gi, function (m) {
      return { msg: "A plural ending in s takes the apostrophe only.", fix: m[1] + "’" };
    });
    rule("punct", "poss2", /\b(children|women|men|people)s[’']/gi, function (m) {
      return { msg: "A plural not ending in s takes an apostrophe and s.", fix: m[1] + "’s" };
    });
    rule("punct", "poss1", /\b([A-Z][a-z]+s)[’'](?=[\s.,;:!?]|$)/g, function (m, ctx) {
      if (/^(States|Nations|Upanishads|Vedas|Puranas|Emirates|Netherlands|Philippines)$/.test(m[1])) return null;
      if (/\b(the|these|those|all|both|many|two|three|four|five|six|seven|eight|nine|ten)\s+$/i.test(ctx.text.slice(Math.max(0, m.index - 8), m.index))) return null;
      if (ctx.sentenceStart(m.index)) return null;
      if (ctx.q.charAt(m.index + m[0].length - 1) !== "’") return null;
      return { msg: "If this is one person or thing, the possessive takes an apostrophe and s, even after a final s.", fix: m[1] + "’s" };
    });
    rule("punct", "closing", /“([^“”]{1,400})”([?!])/g, function (m) {
      return { s: m.index + m[0].length - 2, e: m.index + m[0].length,
               msg: "If the " + (m[2] === "?" ? "question" : "exclamation") + " mark belongs to the quoted words, it goes inside the closing mark.", fix: m[2] + "”" };
    }, true);
    rule("punct", "gloss", /“([^“”]{1,40})”/g, function (m, ctx) {
      if (words(m[1]) > 3) return null;
      var around = ctx.text.slice(Math.max(0, m.index - 30), m.index + m[0].length + 30);
      if (SPEECH.test(around)) return null;
      var end = /[.,]$/.test(m[1]);
      return { msg: "If this is a highlighted word, a gloss, or a motto, it takes single marks" + (end ? ", with the full stop or comma outside" : "") + ". Double marks are for speech.",
               fix: "‘" + m[1].replace(/[.,]$/, "") + "’" + (end ? m[1].slice(-1) : "") };
    }, true);
    rule("punct", "speech", /‘([^‘]{20,400}?[.,!?])’(?![A-Za-z])/g, function (m) {
      if (words(m[1]) < 5) return null;
      return { msg: "If this is direct speech, it takes double marks. Single marks are for highlighted words and glosses.", fix: "“" + m[1] + "”" };
    }, true);
    rule("punct", "closing", /‘([^‘’]{1,40})([.,])’(?![A-Za-z])/g, function (m) {
      if (words(m[1]) > 4) return null;
      return { msg: "After a quoted word or phrase, the full stop or comma goes outside the closing mark.", fix: "‘" + m[1] + "’" + m[2] };
    }, true);
    rule("punct", "oxford", /(^|[^,;:.!?]\s)([A-Za-z’'-]+), ([A-Za-z’'-]+(?: [A-Za-z’'-]+)?) (and|or) [A-Za-z’'-]+/g, function (m, ctx) {
      var s = m.index + m[1].length;
      if (ctx.sentenceStart(s)) return null;                           // However, he and she …
      if (/^(the|a|an|he|she|they|we|it|i|you|his|her|their|its|our|my|this|that|these|those|there|but|so|then|when|while|which|who|whom|whose|as|if|because|although|though|after|before|however|and|or|for|to|in|on|at|with|by|from|not|is|was|were|are|has|had|have)\b/i.test(m[3])) return null;
      return { s: s, e: m.index + m[0].length,
               msg: "If this is a list of three or more, add a comma before ‘" + m[4] + "’ (the Oxford comma).",
               fix: m[2] + ", " + m[3] + ", " + m[4] + " …" };
    });
    rule("punct", "spacing", /([A-Za-z,;:.!?”’)]) {2,}(?=\S)/g, function (m) {
      return { msg: "One space, never two.", fix: m[1] + " " };
    });
    rule("punct", "spacing", /[A-Za-z0-9”’)]\s+([,;:!?]|\.(?!\.))/g, function (m) {
      return { msg: "No space before this mark.", fix: m[0].charAt(0) + m[1] };
    });

    // ---- Wording
    rule("wording", "contr", /\b[A-Za-z]+(?:n[’']t|[’']ll|[’']ve|[’']re)\b|\b(?:I[’']m|I[’']d|it[’']s|that[’']s|there[’']s|he[’']s|she[’']s|let[’']s|what[’']s|who[’']s|we[’']d|they[’']d|you[’']d|he[’']d|she[’']d)\b/gi, function (m, ctx) {
      if (ctx.inSpeech(m.index)) return null;
      return { msg: "No contractions in narration. They are fine in dialogue, where natural to the speaker." };
    });
    rule("wording", "clear", /\b(kids?|a lot of|lots of|stuff)\b/gi, function (m, ctx) {
      if (ctx.inSpeech(m.index)) return null;
      return { msg: "Colloquial – it does not suit narration. Keep it for dialogue where the speaker would use it." };
    });
    rule("wording", "clear", /\b(thou|thee|thy|thine|hath|doth|verily|unto)\b/gi, function (m, ctx) {
      if (ctx.inSpeech(m.index)) return null;
      return { msg: "An archaism – it belongs only in quotations from older texts." };
    });
    rule("wording", "claims", /\b(historic|unprecedented|world-famous|world[’']s\s+(?:largest|biggest|first|greatest|tallest))\b/gi, function () {
      return { msg: "A claim like this stands only where a reliable source supports it. Otherwise describe what happened." };
    });
    rule("wording", "renderings", /\b(do|does|did|doing|done)\s+(the\s+)?darshan\b/gi, function (m) {
      var have = { "do": "have", does: "has", did: "had", doing: "having", done: "had" }[m[1].toLowerCase()];
      return { msg: "‘Have darshan (of)’, not ‘do darshan’.", fix: sameCase(m[1], have) + " darshan" };
    });
    rule("wording", "renderings", /\b(do|does|did|doing)\s+satsang\b/gi, function (m) {
      var v = { "do": "practise", does: "practises", did: "practised", doing: "practising" }[m[1].toLowerCase()];
      return { msg: "‘Practise satsang’, not ‘do satsang’.", fix: sameCase(m[1], v) + " satsang" };
    });
    rule("wording", "renderings", /\b(do|does|did|doing|perform|performs|performed|performing)\s+bhakti\b/gi, function (m) {
      var k = m[1].toLowerCase();
      var v = /s$/.test(k) ? "offers" : /(did|ed)$/.test(k) ? "offered" : /ing$/.test(k) ? "offering" : "offer";
      return { msg: "‘Offer bhakti (to God)’, not ‘do’ or ‘perform bhakti’.", fix: sameCase(m[1], v) + " bhakti" };
    });
    rule("wording", "distinct", /\bsalvation\b/gi, function (m) {
      return { msg: "Use ‘liberation’; avoid ‘salvation’.", fix: sameCase(m[0], "liberation") };
    });
    rule("wording", "pleon", /\b(discuss(?:ed|es|ing)?|mention(?:ed|s|ing)?)\s+about\b/gi, function (m) {
      return { msg: "The verb needs no ‘about’.", fix: m[1] };
    });
    rule("wording", "pleon", /\b(return(?:ed|s|ing)?)\s+back\b/gi, function (m) {
      return { msg: "‘Return’ already means ‘go back’.", fix: m[1] };
    });
    rule("wording", "pleon", /\b(reach(?:ed|es|ing)?)\s+at\b/gi, function (m) {
      return { msg: "‘Reach’ takes no ‘at’.", fix: m[1] };
    });
    rule("wording", "pleon", /(?<!\bin\s)\b(order(?:ed|s|ing))\s+for\b/gi, function (m) {
      return { msg: "‘Order’ takes no ‘for’ when it means asking for something.", fix: m[1] };
    });
    rule("wording", "wordfor", /\bask(?:ed|s|ing)?\s+a\s+question\s+to\b/gi, function () {
      return { msg: "A word-for-word phrase: ‘asked the sadhu a question’, not ‘asked a question to the sadhu’." };
    });
    rule("wording", "bysitting", /\bby\s+(sitting|standing)\b/gi, function () {
      return { msg: "If this only describes a position, not a means, write ‘seated’ or ‘sitting’ without ‘by’." };
    });
    rule("wording", "allnot", /\b(all|every|everyone|everybody)\b[^.!?]{0,60}?\b(?:did|do|does|is|are|was|were|has|have|had|will|would|could|can)\s+not\b/gi, function () {
      return { msg: "‘All … not’ can read as ‘not all’. If you mean none, put the negative on the subject: ‘None of …’, ‘No …’." };
    });
    rule("wording", "back", /\b(years?|months?|weeks?|days?)\s+back\b/gi, function (m) {
      return { msg: "‘Ago’, not ‘back’.", fix: m[1] + " ago" };
    });
    rule("wording", "cousin", /\bcousin[- ](?:sister|brother)s?\b/gi, function () {
      return { msg: "Write ‘cousin’." , fix: "cousin" };
    });
    [["needful", /\b(do the needful|kindly revert)\b/gi],
     ["prepone", /\bprepon(?:e|ed|es|ing)\b/gi],
     ["station", /\bout of station\b/gi],
     ["passout", /\bpass(?:ed|es|ing)?\s+out\s+(?:from|of|in)\b/gi],
     ["goodname", /\bgood name\b/gi],
     ["native", /\bnative place\b/gi],
     ["business", /\b(the undersigned|please find attached|herewith)\b/gi],
     ["sameto", /\bsame to same\b/gi],
     ["tilldate", /\b(till date|came to know|come to know|as per)\b/gi]
    ].forEach(function (p) {
      rule("wording", p[0], p[1], function () {
        return { msg: "An Indian-English phrasing that editors change. The section gives the standard English form." };
      });
    });

    return list;
  }

  /* ---------------------------------------------------------------
     Reading the text box: paragraphs of text, with italic marked
     --------------------------------------------------------------- */
  var BLOCK = /^(P|DIV|LI|H[1-6]|TR|BLOCKQUOTE|UL|OL|TABLE|SECTION|ARTICLE)$/;

  function isItalic(el) {
    if (/^(I|EM|CITE)$/.test(el.tagName)) return true;
    var st = (el.getAttribute && el.getAttribute("style")) || "";
    return /font-style\s*:\s*italic/i.test(st);
  }

  // Walk any DOM (the box, or pasted HTML) into [{ runs: [[text, italic], ...] }]
  function paragraphs(rootEl) {
    var paras = [], cur = [];
    function push() { if (cur.length) { paras.push(cur); } cur = []; }
    (function walk(node, italic) {
      node.childNodes.forEach(function (n) {
        if (n.nodeType === 3) {
          var text = n.nodeValue.replace(/[\r\n\t ]+/g, " ");
          if (text) cur.push([text, italic]);
        } else if (n.nodeType === 1) {
          if (/^(STYLE|SCRIPT|HEAD|META|TITLE|XML)$/.test(n.tagName)) return;
          if (n.tagName === "BR") { push(); return; }
          var block = BLOCK.test(n.tagName);
          if (block) push();
          var st = (n.getAttribute("style") || "");
          var it = /font-style\s*:\s*normal/i.test(st) ? false : (italic || isItalic(n));
          walk(n, it);
          if (block) push();
        }
      });
    })(rootEl, false);
    push();
    return paras.map(function (runs) {
      var text = "", ital = [];
      runs.forEach(function (r) {
        for (var i = 0; i < r[0].length; i++) ital.push(r[1]);
        text += r[0];
      });
      // trim, keeping the italic flags aligned
      var lead = text.length - text.replace(/^\s+/, "").length;
      var end = text.replace(/\s+$/, "").length;
      return { text: text.slice(lead, end), ital: ital.slice(lead, end) };
    }).filter(function (p) { return p.text; });
  }

  // Straight quotes -> curly, one character for one, so positions hold
  function curl(t) {
    return t.replace(/"/g, function (c, i) {
      return i === 0 || /[\s(\[–—]/.test(t.charAt(i - 1)) ? "“" : "”";
    }).replace(/'/g, function (c, i) {
      var prev = t.charAt(i - 1);
      return (i === 0 || /[\s(\[–—“]/.test(prev)) ? "‘" : "’";
    });
  }

  /* ---------------------------------------------------------------
     Analysis
     --------------------------------------------------------------- */
  function analyse(paras, list, italics) {
    var all = [];
    paras.forEach(function (p, pi) {
      var q = curl(p.text);
      var speech = [];                       // inside double marks?
      var open = false;
      for (var i = 0; i < q.length; i++) {
        if (q.charAt(i) === "“") open = true;
        speech.push(open);
        if (q.charAt(i) === "”") open = false;
      }
      var ctx = {
        text: p.text, q: q, italics: italics,
        italic: function (i) { return !!p.ital[i]; },
        inSpeech: function (i) { return !!speech[i]; },
        sentenceStart: function (i) {
          var raw = q.slice(0, i).replace(/\s+$/, "");
          if (/[“‘]$/.test(raw)) return true;                           // the first word of quoted speech
          var before = raw.replace(/[\s(\[]+$/, "");
          return before === "" || /[.!?:…]$/.test(before) || /[.!?][”’]$/.test(before);
        }
      };
      var found = [];
      list.forEach(function (r) {
        var src = r.re.source.indexOf("“") !== -1 || r.re.source.indexOf("‘") !== -1 || r.re.source.indexOf("’") !== -1 ? q : p.text;
        r.re.lastIndex = 0;
        var m;
        while ((m = r.re.exec(src))) {
          if (m[0] === "") { r.re.lastIndex++; continue; }
          var res = r.test(m, ctx);
          if (!res) continue;
          var s = res.s != null ? res.s : m.index;
          var e = res.e != null ? res.e : m.index + m[0].length;
          while (s < e && /\s/.test(p.text.charAt(s))) s++;
          while (e > s && /\s/.test(p.text.charAt(e - 1))) e--;
          if (e <= s) continue;
          if (found.some(function (f) { return s < f.e && e > f.s; })) continue;   // earlier rules win
          found.push({ p: pi, s: s, e: e, cat: r.cat, ref: r.ref, msg: res.msg, fix: res.fix || "", text: p.text.slice(s, e) });
        }
      });
      found.sort(function (a, b) { return a.s - b.s; });
      all = all.concat(found);
    });
    // straight quotation marks: one note for the whole passage
    var straight = paras.reduce(function (n, p) { return n + (p.text.match(/["']/g) || []).length; }, 0);
    return { findings: all, straight: straight };
  }

  /* ---------------------------------------------------------------
     The page
     --------------------------------------------------------------- */
  var SAMPLE = '<p>The youth festival began on November 14th, 2025 and lasted 3 days. A team of 40 volunteers organised the program, and twelve sadhus travelled from Sarangpur to guide them. Each morning the kids did darshan of the murtis in the temple. A senior sadhu discussed about <em>seva</em> and <em>bhakti</em> with them - and He answered every question.</p>' +
    '<p>"Why do we celebrate Diwali"? asked one of the girls. The sadhu didn\'t hurry. He read from the <em>Vachanamrut</em> (Vachanamrut, Gadhada I.54) and explained the word "dharma." In the evening the cooks served rice, dal and puris to 600 guests at 7:30 pm. The festival ended on Kartak Sud poonam.</p>';

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function build(host, data) {
    var list = rules(data);
    var hidden = {};          // category -> hidden?
    var last = null;

    host.innerHTML = "";
    var box = el("div", "sg-chk__input");
    box.contentEditable = "true";
    box.setAttribute("role", "textbox");
    box.setAttribute("aria-multiline", "true");
    box.setAttribute("aria-label", "Text to check");
    box.setAttribute("data-placeholder", "Paste or type your text here. Text pasted from Word keeps its italics.");
    box.spellcheck = false;

    var bar = el("div", "sg-chk__bar");
    var go = el("button", "md-button md-button--primary sg-chk__go", "Check the text");
    go.type = "button";
    var sample = el("button", "sg-chk__link", "Try a sample");
    sample.type = "button";
    var clear = el("button", "sg-chk__link", "Clear");
    clear.type = "button";
    var itLabel = el("label", "sg-chk__ital");
    var itBox = el("input");
    itBox.type = "checkbox";
    itLabel.appendChild(itBox);
    itLabel.appendChild(document.createTextNode(" Check italics"));
    itLabel.title = "Turn this on when the text in the box shows its italics – for example, when pasted from Word.";
    bar.appendChild(go); bar.appendChild(sample); bar.appendChild(clear); bar.appendChild(itLabel);

    var note = el("p", "sg-chk__note");
    var out = el("div", "sg-chk__out");
    out.setAttribute("aria-live", "polite");
    host.appendChild(box); host.appendChild(bar); host.appendChild(note); host.appendChild(out);

    function setNote(text) { note.textContent = text || ""; note.hidden = !text; }
    setNote("");

    // Paste: keep paragraphs and italics, drop everything else
    box.addEventListener("paste", function (ev) {
      var cd = ev.clipboardData;
      if (!cd) return;
      ev.preventDefault();
      var html = cd.getData("text/html"), paras, formatted = false;
      if (html) {
        var doc = new DOMParser().parseFromString(html, "text/html");
        paras = paragraphs(doc.body);
        formatted = true;
      } else {
        var holder = document.createElement("div");
        cd.getData("text/plain").split(/\r?\n/).forEach(function (line) {
          var p = document.createElement("p"); p.textContent = line; holder.appendChild(p);
        });
        paras = paragraphs(holder);
      }
      var frag = document.createDocumentFragment();
      paras.forEach(function (p) {
        var node = document.createElement("p"), i = 0;
        while (i < p.text.length) {
          var j = i;
          while (j < p.text.length && !!p.ital[j] === !!p.ital[i]) j++;
          var piece = document.createTextNode(p.text.slice(i, j));
          if (p.ital[i]) { var em = document.createElement("em"); em.appendChild(piece); node.appendChild(em); }
          else node.appendChild(piece);
          i = j;
        }
        frag.appendChild(node);
      });
      var wasEmpty = !box.textContent.trim();
      var sel = window.getSelection();
      if (!wasEmpty && sel && sel.rangeCount && box.contains(sel.anchorNode)) {
        var range = sel.getRangeAt(0);
        range.deleteContents();
        range.insertNode(frag);
        sel.collapseToEnd();
      } else {
        box.innerHTML = "";
        box.appendChild(frag);
      }
      if (wasEmpty) {
        itBox.checked = formatted;
        setNote(formatted
          ? "Pasted with its formatting, so italics will be checked. Untick ‘Check italics’ if the italics were lost on the way."
          : "Pasted as plain text, so italics are not checked. Paste from Word to check them.");
      }
    });

    sample.addEventListener("click", function () {
      box.innerHTML = SAMPLE;
      itBox.checked = true;
      setNote("A sample with deliberate faults. Its italics are checked.");
      run();
    });
    clear.addEventListener("click", function () {
      box.innerHTML = ""; out.innerHTML = ""; setNote(""); last = null; hidden = {}; box.focus();
    });
    go.addEventListener("click", run);
    itBox.addEventListener("change", function () { if (last) run(); });

    function run() {
      var paras = paragraphs(box);
      if (!paras.length) { out.innerHTML = ""; setNote("Paste or type some text first."); return; }
      last = { paras: paras, res: analyse(paras, list, itBox.checked) };
      render();
      out.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    function refLink(key) {
      var r = data.refs[key];
      if (!r) return null;
      var a = el("a", "sg-chk__ref", (r.n ? r.n + " " : "") + r.t);
      a.href = new URL(r.u, root).href;
      return a;
    }

    function render() {
      var paras = last.paras, res = last.res;
      var shown = res.findings.filter(function (f) { return !hidden[f.cat]; });
      shown.forEach(function (f, i) { f.n = i + 1; });
      out.innerHTML = "";

      var count = paras.reduce(function (n, p) { return n + words(p.text); }, 0);
      var head = el("p", "sg-chk__summary");
      head.textContent = res.findings.length
        ? res.findings.length + (res.findings.length === 1 ? " point" : " points") + " to check in " + count + " words."
        : "Nothing found in " + count + " words. That means no pattern matched – not that the text is free of faults.";
      out.appendChild(head);

      if (res.findings.length) {
        var chips = el("div", "sg-chk__chips");
        CATS.forEach(function (c) {
          var n = res.findings.filter(function (f) { return f.cat === c[0]; }).length;
          if (!n) return;
          var b = el("button", "sg-chk__chip sg-chk--" + c[0], c[1] + " " + n);
          b.type = "button";
          b.setAttribute("aria-pressed", hidden[c[0]] ? "false" : "true");
          b.title = hidden[c[0]] ? "Show these" : "Hide these";
          b.addEventListener("click", function () { hidden[c[0]] = !hidden[c[0]]; render(); });
          chips.appendChild(b);
        });
        out.appendChild(chips);
      }

      // the text, with each point marked
      var view = el("div", "sg-chk__text");
      paras.forEach(function (p, pi) {
        var node = el("p"), pos = 0;
        function plain(to) {
          var i = pos;
          while (i < to) {
            var j = i;
            while (j < to && !!p.ital[j] === !!p.ital[i]) j++;
            var piece = document.createTextNode(p.text.slice(i, j));
            if (p.ital[i]) { var em = el("em"); em.appendChild(piece); node.appendChild(em); } else node.appendChild(piece);
            i = j;
          }
          pos = to;
        }
        shown.filter(function (f) { return f.p === pi; }).forEach(function (f) {
          plain(f.s);
          var mark = el("mark", "sg-chk__mark sg-chk--" + f.cat);
          mark.tabIndex = 0;
          mark.setAttribute("data-n", f.n);
          mark.title = f.msg;
          var inner = p.ital[f.s] ? el("em", null, f.text) : document.createTextNode(f.text);
          mark.appendChild(inner);
          mark.appendChild(el("sup", "sg-chk__num", String(f.n)));
          node.appendChild(mark);
          pos = f.e;
        });
        plain(p.text.length);
        view.appendChild(node);
      });
      out.appendChild(view);

      if (shown.length) {
        var ol = el("ol", "sg-chk__list");
        shown.forEach(function (f) {
          var li = el("li", "sg-chk__item sg-chk--" + f.cat);
          li.id = "sg-chk-" + f.n;
          li.appendChild(el("span", "sg-chk__quote", f.text));
          if (f.fix) {
            li.appendChild(document.createTextNode(" → "));
            li.appendChild(el("span", "sg-chk__fix", f.fix));
          }
          li.appendChild(el("span", "sg-chk__msg", f.msg));
          var link = refLink(f.ref);
          if (link) li.appendChild(link);
          ol.appendChild(li);
        });
        out.appendChild(ol);
      }

      if (res.straight) {
        var q = el("p", "sg-chk__extra");
        q.textContent = "Also: " + res.straight + " straight quotation " + (res.straight === 1 ? "mark or apostrophe" : "marks or apostrophes") +
          " ( ' or \" ). The guide uses typographers' (curly) marks throughout. ";
        var ql = refLink("quotes");
        if (ql) q.appendChild(ql);
        out.appendChild(q);
      }
      var foot = el("p", "sg-chk__extra");
      foot.textContent = "Each point is something to check, not a verdict. The linked section decides. The checker reads patterns, not meaning – it cannot judge tone, fidelity to a source, or clumsy English.";
      out.appendChild(foot);
    }

    // a mark and its list item point to each other
    out.addEventListener("click", function (ev) {
      var mark = ev.target.closest && ev.target.closest(".sg-chk__mark");
      if (mark) { flash(document.getElementById("sg-chk-" + mark.getAttribute("data-n")), true); return; }
      var item = ev.target.closest && ev.target.closest(".sg-chk__item");
      if (item && !ev.target.closest("a")) {
        flash(out.querySelector('.sg-chk__mark[data-n="' + item.id.replace("sg-chk-", "") + '"]'), true);
      }
    });
    out.addEventListener("keydown", function (ev) {
      if (ev.key !== "Enter") return;
      var mark = ev.target.closest && ev.target.closest(".sg-chk__mark");
      if (mark) flash(document.getElementById("sg-chk-" + mark.getAttribute("data-n")), true);
    });
    function flash(node, scroll) {
      if (!node) return;
      out.querySelectorAll(".sg-chk--on").forEach(function (n) { n.classList.remove("sg-chk--on"); });
      node.classList.add("sg-chk--on");
      if (scroll) node.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function init() {
    var host = document.getElementById("sg-checker");
    if (!host || host.getAttribute("data-ready")) return;
    host.setAttribute("data-ready", "1");
    loadData().then(function (data) { build(host, data); }).catch(function () {
      host.textContent = "The checker could not load its word lists. Reload the page; if it still fails, the page works only on the website, not from a saved file.";
    });
  }
  if (window.sgOnPage) window.sgOnPage(init);
  else document.addEventListener("DOMContentLoaded", init);
})();
