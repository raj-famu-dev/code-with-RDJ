/* RDJ-Portfolio app. Plain JavaScript, no dependencies. Content comes from js/data.js (window.RDJ). */
(function () {
  "use strict";
  var D = window.RDJ;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- tiny safe DOM builder (never injects strings as HTML) ---------- */
  function h(tag, attrs) {
    var n = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (typeof v === "boolean" && k.indexOf("aria-") === 0) { n.setAttribute(k, String(v)); return; } /* ARIA states need "true"/"false" */
      if (v === false || v == null) return;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    });
    for (var i = 2; i < arguments.length; i++) add(n, arguments[i]);
    return n;
  }
  function add(n, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) c.forEach(function (x) { add(n, x); });
    else n.appendChild(typeof c === "object" ? c : document.createTextNode(String(c)));
  }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); return n; }
  function ext(url, text, cls) { return h("a", { href: url, target: "_blank", rel: "noopener noreferrer", class: cls || false, text: text }); }

  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* blocked */ } }
  };

  var toastT;
  function toast(msg) {
    var t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }
  function copy(text, ok) {
    function fallback() {
      var ta = h("textarea", { style: "position:fixed;opacity:0" }); ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast(ok || "Copied"); } catch (e) { toast("Copy failed. Select and copy manually."); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { toast(ok || "Copied"); }, fallback);
    else fallback();
  }
  function openUrl(u) { window.open(u, "_blank", "noopener,noreferrer"); }
  function mailto(subject, body) {
    return "mailto:" + D.email + "?subject=" + encodeURIComponent(subject || "") + "&body=" + encodeURIComponent(body || "");
  }

  /* ---------- theme ---------- */
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t); store.set("rdj-theme", t); netColors();
  }
  function toggleTheme() { setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"); }
  $("#themeBtn").addEventListener("click", toggleTheme);

  /* ---------- nav: menu, scroll progress, scroll spy ---------- */
  $("#menuBtn").addEventListener("click", function () {
    var open = $("#navLinks").classList.toggle("open"); this.setAttribute("aria-expanded", open);
  });
  $$("#navLinks a").forEach(function (a) { a.addEventListener("click", function () { $("#navLinks").classList.remove("open"); }); });
  window.addEventListener("scroll", function () {
    var d = document.documentElement; var p = d.scrollTop / Math.max(1, d.scrollHeight - d.clientHeight);
    $("#progress").style.width = (p * 100).toFixed(1) + "%";
  }, { passive: true });
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) $$("#navLinks a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    $$("main section[id]").forEach(function (s) { spy.observe(s); });
  }

  /* ---------- hero ---------- */
  var chan = [
    { id: "email", label: "Email", ic: "✉️", sub: D.email, act: function () { location.href = mailto("Hello Raj", ""); } },
    { id: "linkedin", label: "LinkedIn", ic: "💼", sub: "raj-patel-44a8a33b4", url: D.links.linkedin },
    { id: "github", label: "GitHub", ic: "🐙", sub: "raj-famu-dev", url: D.links.github },
    { id: "instagram", label: "Instagram", ic: "📸", sub: D.links.instagramHandle, url: D.links.instagram }
  ];
  ["📍 " + D.location, "🎓 B.S. Computer Science, FAMU", "🟢 Open to internships and co-op", "🌍 Remote or relocation OK"].forEach(function (t) { $("#heroFacts").appendChild(h("span", { class: "chip", text: t })); });
  $("#heroCta").appendChild(h("a", { class: "btn primary", href: mailto("Hello Raj", "Hi Raj,\n\n"), text: "✉️ Email me" }));
  $("#heroCta").appendChild(h("a", { class: "btn", href: "#projects", text: "See my projects" }));
  [chan[1], chan[2], chan[3]].forEach(function (c) { $("#heroCta").appendChild(ext(c.url, c.ic + " " + c.label, "btn")); });

  (function typewriter() {
    var el = $("#typed"), i = 0, j = 0, del = false;
    if (reduce) { el.textContent = D.roles[0]; return; }
    (function tick() {
      var s = D.roles[i];
      el.textContent = s.slice(0, j);
      if (!del && j === s.length) { del = true; return setTimeout(tick, 1700); }
      if (del && j === 0) { del = false; i = (i + 1) % D.roles.length; }
      j += del ? -1 : 1;
      setTimeout(tick, del ? 22 : 48);
    })();
  })();

  /* particle network */
  var cv = $("#net"), cx = cv.getContext("2d"), W = 0, H = 0, pts = [], mouse = { x: -999, y: -999 }, col = {}, running = true, raf;
  function netColors() {
    var cs = getComputedStyle(document.documentElement);
    col = { a: cs.getPropertyValue("--cyan").trim() || "#22d3ee", b: cs.getPropertyValue("--violet").trim() || "#a78bfa" };
  }
  function netSize() {
    var r = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.min(95, Math.max(28, Math.floor(W * H / 14000))); pts = [];
    for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: 1.4 + Math.random() * 1.6, c: i % 3 === 0 ? "b" : "a" });
  }
  function draw() {
    cx.clearRect(0, 0, W, H);
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      if (!reduce) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        var dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 14000) { var f = (1 - d2 / 14000) * .6; p.x += dx / Math.sqrt(d2 + 1) * f; p.y += dy / Math.sqrt(d2 + 1) * f; }
      }
      for (var k = i + 1; k < pts.length; k++) {
        var q = pts[k], ax = p.x - q.x, ay = p.y - q.y, dd = ax * ax + ay * ay;
        if (dd < 16000) { cx.globalAlpha = (1 - dd / 16000) * .35; cx.strokeStyle = col.a; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(q.x, q.y); cx.stroke(); }
      }
      var mx = p.x - mouse.x, my = p.y - mouse.y;
      if (mx * mx + my * my < 20000) { cx.globalAlpha = .55; cx.strokeStyle = col.b; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(mouse.x, mouse.y); cx.stroke(); }
      cx.globalAlpha = .9; cx.fillStyle = col[p.c]; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.2832); cx.fill();
    }
    cx.globalAlpha = 1;
    if (running && !reduce) raf = requestAnimationFrame(draw);
  }
  netColors(); netSize(); draw();
  window.addEventListener("resize", function () { netSize(); if (reduce) draw(); });
  $("#hero").addEventListener("pointermove", function (e) { var r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  $("#hero").addEventListener("pointerleave", function () { mouse.x = mouse.y = -999; });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) {
      var vis = es[0].isIntersecting;
      if (vis && !running) { running = true; if (!reduce) draw(); } else if (!vis) { running = false; cancelAnimationFrame(raf); }
    }).observe($("#hero"));
  }
  document.addEventListener("visibilitychange", function () { if (document.hidden) { running = false; cancelAnimationFrame(raf); } else if (!running) { running = true; if (!reduce) draw(); } });

  /* cursor glow + card spotlight */
  if (!reduce && window.matchMedia("(pointer: fine)").matches) {
    document.body.classList.add("has-glow");
    document.addEventListener("pointermove", function (e) {
      var g = $("#glow"); g.style.left = e.clientX + "px"; g.style.top = e.clientY + "px";
      var c = e.target.closest && e.target.closest(".card");
      if (c) { var r = c.getBoundingClientRect(); c.style.setProperty("--mx", (e.clientX - r.left) + "px"); c.style.setProperty("--my", (e.clientY - r.top) + "px"); }
    }, { passive: true });
  }

  /* ---------- about ---------- */
  function fmt(v, dec) { return v.toFixed(dec || 0); }
  D.stats.forEach(function (s) {
    $("#stats").appendChild(h("div", { class: "card stat lift" },
      h("b", { class: "grad", "data-to": s.value, "data-dec": s.decimals || 0, "data-suf": s.suffix || "", text: fmt(s.value, s.decimals) + (s.suffix || "") }),
      h("span", { text: s.label }), h("small", { text: s.sub })));
  });
  function countUp(el) {
    var to = parseFloat(el.dataset.to), dec = +el.dataset.dec, suf = el.dataset.suf;
    if (reduce) return;
    var t0 = performance.now(), dur = 1400;
    (function step(t) {
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(to * e, dec) + suf; if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  $("#summary").textContent = D.summary;
  D.additional.forEach(function (t) { $("#additional").appendChild(h("li", { text: t })); });
  D.highlights.forEach(function (x) { $("#highlights").appendChild(h("div", { class: "hl" }, h("i", { text: x.icon, "aria-hidden": "true" }), h("p", { text: x.text }))); });

  /* ---------- skills ---------- */
  var skillCat = "All", skillQ = "";
  function renderSkillBar() {
    var bar = clear($("#skillBar"));
    ["All"].concat(D.skills.categories).forEach(function (c) {
      bar.appendChild(h("button", { class: "chip", type: "button", "aria-pressed": c === skillCat, text: c, onclick: function () { skillCat = c; renderSkillBar(); renderSkills(); } }));
    });
    var s = h("input", { type: "search", placeholder: "Search skills...", "aria-label": "Search skills", value: skillQ });
    s.addEventListener("input", function () { skillQ = s.value.toLowerCase(); renderSkills(); });
    bar.appendChild(s);
  }
  function renderSkills() {
    var root = clear($("#skillGroups"));
    D.skills.categories.forEach(function (cat) {
      if (skillCat !== "All" && skillCat !== cat) return;
      var items = D.skills.items.filter(function (i) { return i.cat === cat; });
      var list = h("div", { class: "skill-list" });
      items.forEach(function (i) {
        var dim = skillQ && i.name.toLowerCase().indexOf(skillQ) < 0;
        var kids = [h("b", { text: i.name })];
        if (i.level) {
          kids.push(h("span", { class: "pips", role: "img", "aria-label": i.levelLabel }, [1, 2, 3].map(function (n) { return h("i", { class: n <= i.level ? "on" : "" }); })));
          kids.push(h("small", { text: i.levelLabel }));
        }
        if (i.evidence) kids.push(ext(D.repoTree + i.evidence, "repo ↗", "ev"));
        list.appendChild(h("div", { class: "skill" + (dim ? " dim" : "") }, kids));
      });
      root.appendChild(h("div", { class: "skill-group" }, h("h3", { text: cat }), list));
    });
  }
  renderSkillBar(); renderSkills();
  $("#levelNote").textContent = D.skills.levelNote;
  D.skills.alsoPracticed.forEach(function (a) {
    $("#also").appendChild(h("div", { class: "card lift" }, h("b", { text: a.name }), h("small", { text: a.note }), ext(D.repoTree + a.evidence, "See the code ↗")));
  });

  /* ---------- experience ---------- */
  var E = D.experience;
  $("#expHead").appendChild(h("div", null,
    h("div", { class: "eyebrow", text: E.period }), h("h3", { text: E.title }),
    h("p", { class: "where", text: E.company + " · " + E.place }), h("p", { text: E.intro, style: "color:var(--muted)" }),
    h("div", { class: "tags" }, E.transferable.map(function (t) { return h("span", { class: "chip", text: t }); }))));
  E.roles.forEach(function (r, idx) {
    var body = h("div", { class: "t-body" }, h("div", null, h("ul", null, r.bullets.map(function (b) { return h("li", { text: b }); }))));
    var item = h("div", { class: "t-item" });
    var btn = h("button", { class: "t-btn", type: "button", "aria-expanded": "false", onclick: function () {
      var open = item.classList.toggle("open"); btn.setAttribute("aria-expanded", open);
    } }, h("span", null, h("b", { text: r.title }), h("small", { text: r.period })), h("span", { class: "chev", "aria-hidden": "true", text: "⌄" }));
    item.appendChild(btn); item.appendChild(body); $("#timeline").appendChild(item);
    if (idx === E.roles.length - 1) { item.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
  });

  /* ---------- projects ---------- */
  var ptab = "resume", pq = "", ptag = "", pstat = "all";
  var statusName = { done: "Completed", spec: "Spec only", concept: "Concept only", queued: "Queued" };
  function projList() {
    return ptab === "resume" ? D.resumeProjects : D.repoProjects;
  }
  function renderProjBar() {
    var bar = clear($("#projBar")), list = projList(), freq = {};
    list.forEach(function (p) { p.tags.forEach(function (t) { freq[t] = (freq[t] || 0) + 1; }); });
    var tags = Object.keys(freq).sort(function (a, b) { return freq[b] - freq[a] || a.localeCompare(b); }).slice(0, 12);
    bar.appendChild(h("button", { class: "chip", type: "button", "aria-pressed": ptag === "", text: "All", onclick: function () { ptag = ""; renderProjBar(); renderProjects(); } }));
    tags.forEach(function (t) { bar.appendChild(h("button", { class: "chip", type: "button", "aria-pressed": ptag === t, text: t, onclick: function () { ptag = ptag === t ? "" : t; renderProjBar(); renderProjects(); } })); });
    if (ptab === "repo") {
      var sel = h("select", { "aria-label": "Filter by status", style: "width:auto" }, [["all", "Any status"], ["done", "Completed"], ["concept", "Concept only"], ["queued", "Queued"]].map(function (o) { return h("option", { value: o[0], text: o[1], selected: pstat === o[0] }); }));
      sel.addEventListener("change", function () { pstat = sel.value; renderProjects(); });
      bar.appendChild(sel);
    }
    var s = h("input", { type: "search", placeholder: "Search projects...", "aria-label": "Search projects", value: pq });
    s.addEventListener("input", function () { pq = s.value.toLowerCase(); renderProjects(); });
    bar.appendChild(s);
  }
  function projCard(p) {
    var isRepo = ptab === "repo";
    var badges = h("div", { class: "badges" });
    if (isRepo) {
      badges.appendChild(h("span", { class: "badge b-" + p.status, text: p.statusLabel }));
      badges.appendChild(h("span", { class: "badge b-" + (p.author === "mine" ? "mine" : "claude"), title: p.authorNote,
        text: p.author === "mine" ? "Written by me" : p.author === "claude" ? "Written with Claude" : "Mixed authorship" }));
    } else badges.appendChild(h("span", { class: "badge b-resume", text: "From my résumé" }));
    var det = null;
    var more = isRepo ? (p.facts || []).concat([p.authorNote]) : p.bullets;
    if (more.length) det = h("details", null, h("summary", { text: isRepo ? "Details and authorship" : "What I did" }), h("ul", null, more.map(function (b) { return h("li", { text: b }); })));
    var foot = h("div", { class: "foot" });
    if (isRepo) { foot.appendChild(ext(D.repoTree + p.folder, "Open folder ↗")); foot.appendChild(h("span", { class: "mono", style: "color:var(--faint)", text: p.folder.split("/").pop() })); }
    else foot.appendChild(h("span", { class: "tag", text: "Not in this repo. Ask me for a walkthrough." }));
    return h("article", { class: "card lift proj reveal in" },
      badges, h("h3", { text: p.title }), isRepo ? null : h("div", { class: "stack", text: p.stack }),
      isRepo ? h("p", { text: p.blurb }) : null,
      h("div", { class: "tags" }, p.tags.map(function (t) { return h("button", { class: "tag" + (t === ptag ? " on" : ""), type: "button", text: t, onclick: function () { ptag = ptag === t ? "" : t; renderProjBar(); renderProjects(); } }); })),
      det, foot);
  }
  function renderProjects() {
    var root = clear($("#projPanel")); root.setAttribute("aria-labelledby", "tab-" + ptab);
    var list = projList().filter(function (p) {
      if (ptag && p.tags.indexOf(ptag) < 0) return false;
      if (ptab === "repo" && pstat !== "all" && p.status !== pstat) return false;
      if (pq) { var hay = (p.title + " " + p.tags.join(" ") + " " + (p.stack || "") + " " + (p.blurb || "") + " " + (p.bullets || []).join(" ")).toLowerCase(); if (hay.indexOf(pq) < 0) return false; }
      return true;
    });
    if (!list.length) root.appendChild(h("div", { class: "empty", text: "No projects match. Try clearing a filter." }));
    list.forEach(function (p) { root.appendChild(projCard(p)); });
    var note = clear($("#projNote"));
    if (ptab === "resume") {
      note.appendChild(h("span", null, h("b", { text: "Résumé projects. " }), "Academic and personal builds from my résumé. They are not stored in this repository, so there is no link; I'm happy to walk through any of them."));
    } else {
      note.appendChild(h("span", null, h("b", { text: "How to read the badges. " }), "Completed means written, run and explained in a walkthrough. Spec only and Concept only mean a plan exists and no code does. Queued means not started. Written with Claude means an AI tutor helped write the code and the file says so in its first line."));
      note.appendChild(h("div", { class: "legend" }, h("span", null, h("span", { class: "badge b-done", text: "Completed" }), " has runnable, verified code"), h("span", null, h("span", { class: "badge b-concept", text: "Concept only" }), " plan, no code"), h("span", null, h("span", { class: "badge b-queued", text: "Queued" }), " not started")));
    }
  }
  $$(".tabs button").forEach(function (b) {
    b.addEventListener("click", function () {
      ptab = b.dataset.tab; ptag = ""; pstat = "all"; pq = "";
      $$(".tabs button").forEach(function (x) { x.setAttribute("aria-selected", x === b); });
      renderProjBar(); renderProjects();
    });
  });
  renderProjBar(); renderProjects();

  (function transparency() {
    var T = D.repoTransparency, a = (T.mineFiles / T.totalFiles * 100), b = 100 - a;
    var s = $("#split");
    s.style.setProperty("--a", a.toFixed(1) + "%"); s.style.setProperty("--b", b.toFixed(1) + "%");
    s.appendChild(h("h3", { text: "Transparency: who wrote the code in this repo" }));
    s.appendChild(h("div", { class: "bar", role: "img", "aria-label": T.mineFiles + " of " + T.totalFiles + " code files written by me" }, h("i"), h("i")));
    s.appendChild(h("div", { class: "key" }, h("span", null, h("i", { style: "background:var(--cyan)" }), T.mineFiles + " files by me (" + a.toFixed(0) + "%)"),
      h("span", null, h("i", { style: "background:var(--violet)" }), (T.totalFiles - T.mineFiles) + " files written with Claude, then run and verified (" + b.toFixed(0) + "%)")));
    s.appendChild(h("p", { class: "note", text: T.note + " Counted " + T.asOf + "." }));
  })();

  /* ---------- education ---------- */
  (function edu() {
    var F = D.education.famu, S = D.education.sheridan;
    $("#famu").appendChild(h("div", null, h("div", { class: "eyebrow", text: F.period }), h("h3", { text: F.degree }),
      h("p", { class: "meta", text: F.school + " · " + F.place + " · " + F.college }),
      h("div", { class: "gpa" }, h("div", null, h("b", { text: F.termGpa }), h("small", { text: "Term GPA · " + F.termLabel })), h("div", null, h("b", { text: F.cumGpa }), h("small", { text: "Cumulative GPA" })), h("div", null, h("b", { text: String(F.credits) }), h("small", { text: "Credit hours, all A" }))),
      h("table", { class: "courses" }, h("thead", null, h("tr", null, h("th", { text: "Course" }), h("th", { text: "Title" }), h("th", { text: "Cr." }), h("th", { text: "Grade" }))),
        h("tbody", null, F.courses.map(function (c) { return h("tr", null, h("td", { class: "mono", text: c.code }), h("td", { text: c.name }), h("td", { text: c.credits.toFixed(2) }), h("td", { class: "grade", text: c.grade })); })))));
    var tabs = h("div", { class: "yr-tabs", role: "tablist" }), panel = h("div", { class: "yr-panel", role: "tabpanel" });
    function show(i) {
      $$("button", tabs).forEach(function (b, k) { b.setAttribute("aria-selected", k === i); b.classList.toggle("on", k === i); });
      var y = S.years[i]; clear(panel).appendChild(h("div", null, h("p", { class: "mono", style: "color:var(--cyan);margin:0", text: y.period }), h("ul", null, y.bullets.map(function (b) { return h("li", { text: b }); }))));
    }
    S.years.forEach(function (y, i) { tabs.appendChild(h("button", { class: "chip", role: "tab", type: "button", "aria-selected": "false", text: y.label.split(" · ")[0], title: y.label, onclick: function () { show(i); } })); });
    $("#sheridan").appendChild(h("div", null, h("div", { class: "eyebrow", text: S.period }), h("h3", { text: S.degree }),
      h("p", { class: "meta", text: S.school + " · " + S.place }),
      h("div", { class: "gpa" }, h("div", null, h("b", { text: S.gpa }), h("small", { text: "Cumulative GPA" }))), tabs, panel));
    show(0);
    D.certifications.forEach(function (c) { $("#certs").appendChild(h("div", { class: "cert" }, h("i", { text: c.kind === "Course" ? "📜" : "🎤", "aria-hidden": "true" }), h("div", null, h("b", { text: c.title }), h("small", { text: c.issuer + " · " + c.kind })))); });
    D.education.school.forEach(function (c) { $("#school").appendChild(h("div", { class: "cert" }, h("i", { text: "🏫", "aria-hidden": "true" }), h("div", null, h("b", { text: c.title }), h("small", { text: c.place + " · " + c.note })))); });
  })();

  /* ---------- roadmap ---------- */
  (function roadmap() {
    var R = D.roadmap, done = R.items.filter(function (i) { return i.done; }).length, tot = R.items.length;
    $("#roadNote").textContent = R.note;
    var C = 2 * Math.PI * 80;
    $("#ring").innerHTML = '<svg width="200" height="200" viewBox="0 0 200 200" role="img" aria-label="' + done + ' of ' + tot + ' targets proven">' +
      '<circle cx="100" cy="100" r="80" fill="none" stroke="var(--line)" stroke-width="14"/>' +
      (done ? '<circle cx="100" cy="100" r="80" fill="none" stroke="var(--cyan)" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + (C * done / tot).toFixed(1) + ' ' + C.toFixed(1) + '"/>' : '') + '</svg>' +
      '<b>' + done + ' / ' + tot + '</b><small>targets proven</small>';
    R.items.forEach(function (i) {
      $("#rmList").appendChild(h("div", { class: "rm" }, h("span", { class: "n", text: i.done ? "✅" : "⬜" }), h("div", null, h("b", { text: i.target }), h("small", { text: "Proof that counts: " + i.proof }))));
    });
  })();

  /* ---------- contact ---------- */
  chan.forEach(function (c) {
    var inner = [h("span", { class: "ic", "aria-hidden": "true", text: c.ic }), h("span", null, h("b", { text: c.label }), h("small", { text: c.sub }))];
    var card;
    if (c.id === "email") {
      card = h("div", { class: "card lift channel" }, inner,
        h("button", { class: "btn copy", type: "button", text: "Copy", onclick: function () { copy(D.email, "Email copied"); } }),
        h("a", { class: "btn primary", href: mailto("Hello Raj", ""), text: "Write" }));
    } else {
      card = h("a", { class: "card lift channel", href: c.url, target: "_blank", rel: "noopener noreferrer" }, inner, h("span", { class: "go", "aria-hidden": "true", text: "↗" }));
    }
    $("#channels").appendChild(card);
  });
  $("#formTo").textContent = D.email;
  $("#form").addEventListener("submit", function (e) {
    e.preventDefault();
    var n = $("#fName").value.trim(), m = $("#fEmail").value.trim(), msg = $("#fMsg").value.trim(), topic = $("#fTopic").value;
    if (!n || !msg || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)) { toast("Please add your name, a valid email and a message."); return; }
    var body = "Hi Raj,\n\n" + msg + "\n\nBest,\n" + n + "\n" + m;
    copy(body, "Message copied. Opening your email app...");
    location.href = mailto(topic + " | from " + n, body);
  });
  [["Email", "mailto:" + D.email], ["LinkedIn", D.links.linkedin], ["GitHub", D.links.github], ["Instagram", D.links.instagram], ["Repository", D.links.repo]].forEach(function (l) {
    $("#footLinks").appendChild(l[1].indexOf("mailto") === 0 ? h("a", { class: "chip", href: l[1], text: l[0] }) : ext(l[1], l[0], "chip"));
  });

  /* ---------- reveal + count-up ---------- */
  var rev = $$(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in"); io.unobserve(e.target);
        $$("[data-to]", e.target).forEach(countUp);
      });
    }, { threshold: .12 });
    rev.forEach(function (r) { io.observe(r); });
  } else rev.forEach(function (r) { r.classList.add("in"); });

  /* ---------- terminal ---------- */
  var term = $("#term"), out = $("#termOut"), tin = $("#termIn"), hist = [], hp = 0;
  function tprint(content, cls) {
    var line = h("div", { class: cls || false });
    add(line, content); out.appendChild(line); out.scrollTop = out.scrollHeight;
  }
  function tlink(url, text) { return ext(url, text || url); }
  function toggleTerm(open) {
    var on = open == null ? !term.classList.contains("open") : open;
    term.classList.toggle("open", on); document.body.classList.toggle("term-open", on);
    if (on) { tin.focus(); if (!out.firstChild) boot(); }
  }
  function boot() {
    tprint("RDJ portfolio terminal v1.0", "t-ok");
    tprint(["Type ", h("b", { text: "help" }), " to see commands. Try ", h("b", { text: "projects" }), ", ", h("b", { text: "skills" }), " or ", h("b", { text: "sudo hire-me" }), "."], "t-dim");
  }
  var commands = {
    help: ["List commands", function () {
      tprint("Commands:");
      ["about", "skills", "experience", "projects [resume|repo]", "education", "certs", "roadmap", "contact", "open <email|linkedin|github|instagram|repo>", "theme", "clear", "exit", "sudo hire-me"].forEach(function (c) { tprint("  " + c); });
    }],
    about: ["Who is Raj?", function () { tprint(D.name + " (" + D.handle + "), " + D.location); tprint(D.summary, "t-dim"); }],
    whoami: ["Alias of about", function () { commands.about[1](); }],
    skills: ["Technical skills", function () {
      D.skills.categories.forEach(function (c) {
        tprint(c + ": " + D.skills.items.filter(function (i) { return i.cat === c; }).map(function (i) { return i.name + (i.levelLabel ? " (" + i.levelLabel + ")" : ""); }).join(", "));
      });
    }],
    experience: ["Work experience", function () {
      tprint(D.experience.title + ", " + D.experience.company + " · " + D.experience.place + " · " + D.experience.period, "t-ok");
      D.experience.roles.forEach(function (r) { tprint("  • " + r.title + " (" + r.period + ")"); });
    }],
    projects: ["Projects", function (a) {
      var which = a[0] === "repo" ? "repo" : "resume";
      tprint(which === "repo" ? "Repository labs:" : "Résumé projects:", "t-ok");
      (which === "repo" ? D.repoProjects : D.resumeProjects).forEach(function (p) { tprint("  • " + p.title + (p.statusLabel ? "  [" + p.statusLabel + "]" : "")); });
      tprint(which === "repo" ? "Try: projects resume" : "Try: projects repo", "t-dim");
    }],
    education: ["Education", function () {
      var F = D.education.famu, S = D.education.sheridan;
      tprint(F.degree + ", " + F.school + " (" + F.period + ") · GPA " + F.cumGpa);
      tprint(S.degree + ", " + S.school + " (" + S.period + ") · GPA " + S.gpa);
    }],
    certs: ["Certifications", function () { D.certifications.forEach(function (c) { tprint("  • " + c.title + " (" + c.issuer + ", " + c.kind + ")"); }); }],
    roadmap: ["12-month targets", function () { D.roadmap.items.forEach(function (i) { tprint((i.done ? "  ✅ " : "  ⬜ ") + i.target); }); tprint(D.roadmap.note, "t-dim"); }],
    contact: ["How to reach me", function () {
      tprint(["Email      ", tlink("mailto:" + D.email, D.email)]); tprint(["LinkedIn   ", tlink(D.links.linkedin, "raj-patel-44a8a33b4")]);
      tprint(["GitHub     ", tlink(D.links.github, "raj-famu-dev")]); tprint(["Instagram  ", tlink(D.links.instagram, D.links.instagramHandle)]);
    }],
    open: ["Open a link", function (a) {
      var map = { email: "mailto:" + D.email, linkedin: D.links.linkedin, github: D.links.github, instagram: D.links.instagram, repo: D.links.repo };
      var u = map[(a[0] || "").toLowerCase()];
      if (!u) return tprint("usage: open <email|linkedin|github|instagram|repo>", "t-err");
      tprint("opening " + a[0] + "...", "t-dim"); if (u.indexOf("mailto") === 0) location.href = u; else openUrl(u);
    }],
    theme: ["Toggle theme", function () { toggleTheme(); tprint("theme: " + document.documentElement.getAttribute("data-theme"), "t-dim"); }],
    clear: ["Clear screen", function () { clear(out); }],
    exit: ["Close terminal", function () { toggleTerm(false); }],
    sudo: ["???", function (a) {
      if ((a[0] || "") === "hire-me") {
        tprint("[sudo] verifying candidate...", "t-dim"); tprint("✔ coursework: 4.00 term GPA at FAMU", "t-ok"); tprint("✔ stack: Java, Spring Boot, Python, React, AWS", "t-ok"); tprint("✔ status: available for internships and co-op", "t-ok");
        tprint("Opening your email app. Say hi!", "t-prompt"); setTimeout(function () { location.href = mailto("Let's talk (via sudo hire-me)", "Hi Raj,\n\nI tried your terminal and it worked.\n"); }, 900);
      } else tprint("sudo: that command is not in the sudoers file. Try: sudo hire-me", "t-err");
    }]
  };
  function run(line) {
    var parts = line.trim().split(/\s+/), cmd = (parts.shift() || "").toLowerCase();
    tprint([h("span", { class: "t-prompt", text: "$ " }), line]);
    if (!cmd) return;
    if (commands[cmd] && Object.prototype.hasOwnProperty.call(commands, cmd)) commands[cmd][1](parts);
    else tprint("command not found: " + cmd + ". Type help.", "t-err");
  }
  tin.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { var v = tin.value; if (v.trim()) { hist.push(v); hp = hist.length; } tin.value = ""; run(v); }
    else if (e.key === "ArrowUp") { if (hp > 0) tin.value = hist[--hp]; e.preventDefault(); }
    else if (e.key === "ArrowDown") { tin.value = hp < hist.length - 1 ? hist[++hp] : (hp = hist.length, ""); e.preventDefault(); }
    else if (e.key === "Tab") {
      e.preventDefault(); var p = tin.value.toLowerCase(); if (!p) return;
      var m = Object.keys(commands).filter(function (c) { return c.indexOf(p) === 0; }); if (m.length === 1) tin.value = m[0];
    }
  });
  $("#termBtn").addEventListener("click", function () { toggleTerm(true); });
  $("#termX").addEventListener("click", function () { toggleTerm(false); });

  /* ---------- command palette ---------- */
  var pal = $("#pal"), palIn = $("#palIn"), palList = $("#palList"), palSel = 0, palItems = [];
  var actions = [
    { t: "Go to About", k: "section", f: function () { location.hash = "#about"; } },
    { t: "Go to Skills", k: "section", f: function () { location.hash = "#skills"; } },
    { t: "Go to Experience", k: "section", f: function () { location.hash = "#experience"; } },
    { t: "Go to Projects", k: "section", f: function () { location.hash = "#projects"; } },
    { t: "Go to Education", k: "section", f: function () { location.hash = "#education"; } },
    { t: "Go to Roadmap", k: "section", f: function () { location.hash = "#roadmap"; } },
    { t: "Go to Contact", k: "section", f: function () { location.hash = "#contact"; } },
    { t: "Send me an email", k: "action", f: function () { location.href = mailto("Hello Raj", ""); } },
    { t: "Copy my email address", k: "action", f: function () { copy(D.email, "Email copied"); } },
    { t: "Open LinkedIn", k: "link", f: function () { openUrl(D.links.linkedin); } },
    { t: "Open GitHub", k: "link", f: function () { openUrl(D.links.github); } },
    { t: "Open Instagram", k: "link", f: function () { openUrl(D.links.instagram); } },
    { t: "Open the repository", k: "link", f: function () { openUrl(D.links.repo); } },
    { t: "Toggle light or dark theme", k: "action", f: toggleTheme },
    { t: "Open the terminal", k: "action", f: function () { toggleTerm(true); } },
    { t: "Print this page (résumé view)", k: "action", f: function () { window.print(); } }
  ];
  function palRender() {
    var q = palIn.value.toLowerCase();
    palItems = actions.filter(function (a) { return a.t.toLowerCase().indexOf(q) >= 0; });
    palSel = Math.min(palSel, Math.max(0, palItems.length - 1));
    clear(palList);
    if (!palItems.length) palList.appendChild(h("div", { class: "empty", text: "No matching command" }));
    palItems.forEach(function (a, i) {
      var it = h("div", { class: "pal-item" + (i === palSel ? " sel" : ""), role: "option", "aria-selected": i === palSel }, h("span", { text: a.t }), h("small", { text: a.k }));
      it.addEventListener("click", function () { palRun(i); }); it.addEventListener("mousemove", function () { palSel = i; palMark(); });
      palList.appendChild(it);
    });
  }
  function palMark() { $$(".pal-item", palList).forEach(function (n, i) { n.classList.toggle("sel", i === palSel); n.setAttribute("aria-selected", i === palSel); }); }
  function palRun(i) { var a = palItems[i]; if (!a) return; palToggle(false); a.f(); }
  function palToggle(on) {
    pal.classList.toggle("open", on);
    if (on) { palIn.value = ""; palSel = 0; palRender(); palIn.focus(); }
  }
  $("#palBtn").addEventListener("click", function () { palToggle(true); });
  pal.addEventListener("click", function (e) { if (e.target === pal) palToggle(false); });
  palIn.addEventListener("input", function () { palSel = 0; palRender(); });
  palIn.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { palSel = (palSel + 1) % Math.max(1, palItems.length); palMark(); e.preventDefault(); }
    else if (e.key === "ArrowUp") { palSel = (palSel - 1 + palItems.length) % Math.max(1, palItems.length); palMark(); e.preventDefault(); }
    else if (e.key === "Enter") { palRun(palSel); }
  });

  if (!/Mac|iPhone|iPad/.test(navigator.platform || "")) $("#palKey").textContent = "Ctrl K";

  /* ---------- global keys ---------- */
  document.addEventListener("keydown", function (e) {
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target.tagName || ""));
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); palToggle(!pal.classList.contains("open")); }
    else if (e.key === "Escape") { palToggle(false); if (term.classList.contains("open")) toggleTerm(false); }
    else if (e.key === "`" && !typing) { e.preventDefault(); toggleTerm(); }
  });
})();
