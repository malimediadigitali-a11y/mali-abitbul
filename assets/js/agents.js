/* סוכן אחד, חמישה כלי AI: הכלים מקיפים את הקוד, והחץ הפעיל מראה מי עובד עכשיו.
   בנוי ב-CSS ו-SVG בלבד, ולכן עובד גם בלי WebGL. */
{
  const A = document.getElementById("ag"), svg = A.querySelector("svg"), tm = A.querySelector(".tm"), box = A.querySelector(".tb3"), now = A.querySelector(".now");
  const T = [...A.querySelectorAll(".tl3")], L = [...A.querySelectorAll("li")], n = T.length, NS = "http://www.w3.org/2000/svg";
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches, STEP = 2.3, TOTAL = STEP * (n + 1.6);
  const el = (p, a) => { const e = document.createElementNS(NS, "path"); for (const k in a) e.setAttribute(k, a[k]); p.append(e); return e; };
  // every arrow has a dark lower copy, which gives it thickness
  const arrow = w => { const g = document.createElementNS(NS, "g"); svg.append(g); const o = { "fill": "none", "stroke-linecap": "round", "stroke-width": w }; return { g, d1: el(g, { ...o, stroke: "#1A051E" }), d2: el(g, o), h1: el(g, { fill: "#1A051E" }), h2: el(g, {}) }; };
  const ring = T.map(() => arrow(4)), out = T.map(() => arrow(5)), packet = el(svg, { fill: "#fff" });
  const q = (a, c, b, t) => [0, 1].map(i => (1 - t) ** 2 * a[i] + 2 * (1 - t) * t * c[i] + t * t * b[i]);
  const tri = (p, ang, s, dy = 0) => { const f = (r, a) => (p[0] + Math.cos(ang + a) * r).toFixed(1) + " " + (p[1] + dy + Math.sin(ang + a) * r).toFixed(1); return `M${f(s, 0)}L${f(s, 2.35)}L${f(s, -2.35)}Z`; };
  function draw(o, a, c, b, color, head, flow, both) {
    const e = q(a, c, b, .97), s = q(a, c, b, .03), path = dy => `M${s[0]} ${s[1] + dy}Q${c[0]} ${c[1] + dy} ${e[0]} ${e[1] + dy}`, an = Math.atan2(b[1] - c[1], b[0] - c[0]), an0 = Math.atan2(a[1] - c[1], a[0] - c[0]);
    o.d1.setAttribute("d", path(3)); o.d2.setAttribute("d", path(0)); o.d2.setAttribute("stroke", color);
    o.d2.setAttribute("stroke-dasharray", flow === null ? "none" : "9 11"); o.d2.setAttribute("stroke-dashoffset", flow === null ? 0 : -flow);
    const H = (dy, z) => tri(b, an, head, dy) + (both ? tri(a, an0, head, dy) : ""); o.h1.setAttribute("d", H(3)); o.h2.setAttribute("d", H(0)); o.h2.setAttribute("fill", color);
  }
  let cur = -9;
  function state(k) {                       // -1 start, 0..n-1 tools, n done
    if (k === cur) return; cur = k;
    L.forEach((l, i) => { l.classList.toggle("ty", i <= k + 1); l.classList.toggle("on", i === k + 1 && k >= 0 && k < n); });
    T.forEach((t, i) => t.classList.toggle("on", i === k));
    now.textContent = k < 0 ? "הסוכן מקבל משימה" : k < n ? `${T[k].dataset.n} ${T[k].dataset.he}` : "המשימה הושלמה";
  }
  function frame(t) {
    const W = A.clientWidth, H = A.clientHeight, s = T[0].offsetWidth, cx = W / 2, cy = H / 2, bw = tm.offsetWidth / 2, bh = tm.offsetHeight / 2;
    const lg = A.querySelector(".lg") ? 14 : 0, Rx = Math.min(W / 2 - s * .56, bw + s * 1.5), pw = v => Math.sign(v) * Math.abs(v) ** .66, Ry = H / 2 - s * .62 - lg;
    const u = still ? TOTAL - .5 : t % TOTAL, k = Math.min(n, Math.floor(u / STEP - .5)), f = (u / STEP - .5) - k; state(k);
    const sway = Math.sin(t * .5) * 9 - 6; box.style.transform = `rotateY(${sway}deg) rotateX(${4 + Math.sin(t * .37) * 3}deg)`; box.style.setProperty("--dx", (sway > 0 ? -1 : 1) * (2 + Math.abs(sway) * .25) + "px");
    const P = T.map((e, i) => {
      const a = -Math.PI / 2 + i / n * Math.PI * 2 + (still ? 0 : t * .13), z = Math.sin(a), sc = 1 + z * .1 + (i === k ? .12 : 0), p = [cx + pw(Math.cos(a)) * Rx, cy + pw(Math.sin(a)) * Ry - lg * .5];
      e._s = (e._s || 1) + (sc - (e._s || 1)) * (still ? 1 : .12);
      e.style.transform = `translate(${p[0]}px,${p[1]}px) scale(${e._s})`; const b = e.firstElementChild;
      b.style.setProperty("--ry", Math.cos(a) * -30 + Math.sin(t * .9 + i) * 8 + "deg"); b.style.setProperty("--rx", Math.sin(a) * 18 + Math.cos(t * .7 + i * 2) * 5 + "deg");
      return p;
    });
    const edge = (p, d) => { const x = cx - p[0], y = cy - p[1], l = Math.hypot(x, y); return [p[0] + x / l * d, p[1] + y / l * d]; };
    P.forEach((p, i) => {
      const b = P[(i + 1) % n], m = [(p[0] + b[0]) / 2 - cx, (p[1] + b[1]) / 2 - cy], c = [cx + m[0] * 1.24, cy + m[1] * 1.24], ro = s * .68;
      const cut = (o, to) => { const x = to[0] - o[0], y = to[1] - o[1], l = Math.hypot(x, y); return [o[0] + x / l * ro, o[1] + y / l * ro]; };
      const hand = i === k && f > .72 && k < n - 1; draw(ring[i], cut(p, c), c, cut(b, c), hand ? "#fff" : i < k ? "#D82878" : "#8C3A95", 9, still ? null : t * 26);
      const e1 = edge(p, s * .66), dx = p[0] - cx, dy = p[1] - cy, g = Math.min((bw + 14) / Math.abs(dx || 1e-3), (bh + 12) / Math.abs(dy || 1e-3)), e0 = [cx + dx * g, cy + dy * g], on = i === k, len = Math.hypot(e1[0] - e0[0], e1[1] - e0[1]);
      out[i].g.style.display = g < 1 && len > 12 && (e1[0] - e0[0]) * dx + (e1[1] - e0[1]) * dy > 0 ? "" : "none";
      const mid = [(e0[0] + e1[0]) / 2, (e0[1] + e1[1]) / 2]; draw(out[i], e0, mid, e1, on ? "#FF5FA5" : i < k ? "#D82878" : "#C8C9C9", on ? 11 : 8, on && !still ? (f < .5 ? 1 : -1) * t * 60 : null, true);
      if (on && !still) { const v = f < .5 ? f * 2 : 2 - f * 2, w = q([cx + dx * g * .96, cy + dy * g * .96], mid, e1, v); packet.setAttribute("d", tri(w, Math.atan2(dy, dx) + (f < .5 ? 0 : Math.PI), 10)); }
    });
    packet.style.display = k >= 0 && k < n && !still ? "" : "none";
  }
  if (still) { frame(0); addEventListener("resize", () => frame(0)); }
  else {
    let vis = true; new IntersectionObserver(([e]) => vis = e.isIntersecting).observe(A);
    const t0 = performance.now(); (function loop(t) { requestAnimationFrame(loop); if (vis && !document.hidden) frame(Math.max(0, t - t0) / 1000); })(t0);
  }
}
