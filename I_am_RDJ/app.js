/* I_am_RDJ: "RDJ" decodes into "RAJ PATEL". Plain JavaScript, no dependencies. */
(function () {
  "use strict";
  var SHORT = "RDJ", FULL = "RAJ PATEL", GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}[]#$%&*+=?";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var word = document.getElementById("word"), sub = document.getElementById("sub"), flipLabel = document.getElementById("flipLabel"),
      nameEl = document.getElementById("name"), stage = document.getElementById("stage");
  var showing = SHORT, busy = false;

  function setSub(full) {
    while (sub.firstChild) sub.removeChild(sub.firstChild);
    if (full) {
      sub.appendChild(document.createTextNode("Hi, I'm "));
      var b = document.createElement("b"); b.textContent = "Raj Patel"; sub.appendChild(b);
      sub.appendChild(document.createTextNode(", also known as RDJ."));
    } else {
      sub.appendChild(document.createTextNode("RDJ is the handle I use for "));
      var b2 = document.createElement("b"); b2.textContent = "Raj Patel"; sub.appendChild(b2); sub.appendChild(document.createTextNode("."));
    }
  }

  /* scramble from one string to another: each position resolves left to right after a short random delay */
  function morph(from, to, done) {
    var len = Math.max(from.length, to.length), start = [], frame = 0, i;
    for (i = 0; i < len; i++) start.push(Math.floor(i * 3 + Math.random() * 8));
    busy = true; word.classList.add("busy");
    (function tick() {
      var out = "", complete = 0;
      for (i = 0; i < len; i++) {
        var t = to.charAt(i);
        if (frame >= start[i] + 10) { out += t; complete++; }
        else if (t === " " && to.length > from.length && frame > start[i]) { out += " "; }
        else out += GLYPHS.charAt(Math.floor(Math.random() * GLYPHS.length));
      }
      word.textContent = out.replace(/\s+$/, "");
      frame++;
      if (complete === len) { word.textContent = to; busy = false; word.classList.remove("busy"); if (done) done(); }
      else requestAnimationFrame(tick);
    })();
  }

  function go(target) {
    if (busy || target === showing) return;
    var from = showing; showing = target;
    flipLabel.textContent = target === FULL ? "Back to RDJ" : "Reveal the full name";
    setSub(target === FULL);
    if (reduce) { word.textContent = target; return; }
    morph(from, target);
  }
  function toggle() { go(showing === SHORT ? FULL : SHORT); }

  document.getElementById("flip").addEventListener("click", toggle);
  nameEl.addEventListener("click", toggle);
  document.addEventListener("keydown", function (e) {
    var t = e.target.tagName;
    if (e.code === "Space" && t !== "BUTTON" && t !== "A" && t !== "INPUT") { e.preventDefault(); toggle(); }
  });
  nameEl.setAttribute("tabindex", "0"); nameEl.setAttribute("role", "button");
  nameEl.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); toggle(); } });

  /* 3D tilt toward the pointer */
  if (!reduce && window.matchMedia("(pointer: fine)").matches) {
    stage.addEventListener("pointermove", function (e) {
      var r = nameEl.getBoundingClientRect(), x = (e.clientX - (r.left + r.width / 2)) / window.innerWidth, y = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      nameEl.style.transform = "perspective(900px) rotateY(" + (x * 14).toFixed(2) + "deg) rotateX(" + (-y * 14).toFixed(2) + "deg)";
    });
    stage.addEventListener("pointerleave", function () { nameEl.style.transform = ""; });
  }

  /* floating glyph rain background */
  var cv = document.getElementById("bg"), cx = cv.getContext("2d"), W, H, cols = [], run = true, raf;
  function size() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2); W = window.innerWidth; H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.floor(W / 34); cols = [];
    for (var i = 0; i < n; i++) cols.push({ x: i * 34 + 8, y: Math.random() * H, v: .4 + Math.random() * .9, c: Math.random() < .5 ? "#22d3ee" : "#a78bfa" });
  }
  function draw() {
    cx.clearRect(0, 0, W, H); cx.font = "16px ui-monospace, Menlo, Consolas, monospace";
    for (var i = 0; i < cols.length; i++) {
      var c = cols[i]; cx.globalAlpha = .16; cx.fillStyle = c.c;
      cx.fillText("RAJPATEL".charAt((i + Math.floor(c.y / 30)) % 8), c.x, c.y);
      if (!reduce) { c.y += c.v; if (c.y > H + 20) c.y = -20; }
    }
    if (run && !reduce) raf = requestAnimationFrame(draw);
  }
  size(); draw(); window.addEventListener("resize", function () { size(); if (reduce) draw(); });
  document.addEventListener("visibilitychange", function () { if (document.hidden) { run = false; cancelAnimationFrame(raf); } else { run = true; if (!reduce) draw(); } });

  /* intro: show RDJ, then decode to the full name once */
  if (!reduce) setTimeout(function () { go(FULL); }, 1300);
})();
