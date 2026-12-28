/* משפך למידה: כלי ה-AI נכנסים מלמעלה, עוברים שלושה שלבי למידה, ולמטה יוצא סוכן שעובד.
   ציור תלת מימד על canvas דו ממדי, ולכן עובד גם בלי WebGL. */
{
  const A = document.getElementById("fn"), cv = A.querySelector("canvas"), g = cv.getContext("2d");
  const S = [...A.querySelectorAll("li")], cap = A.querySelector(".out"), still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const TAU = Math.PI * 2, TILT = .3, GAP = 2.9, DROP = 5.4, STV = [.25, .49, .73], names = A.dataset.names.split(",");
  const mk = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d")); return c; };
  const glow = (c, a) => mk(128, 128, x => { const q = x.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(.35, `rgba(${c},${a * .35})`); q.addColorStop(1, `rgba(${c},0)`); x.fillStyle = q; x.fillRect(0, 0, 128, 128); });
  const GM = glow("255,60,150", .9), GV = glow("170,80,200", .55), GW = glow("255,225,240", 1);

  // glyph atlas, one row per colour
  const CODE = ["await agent.learn(team);  ", "const task = pick(work);  ", "prompt.test().improve();  ", "agent.build({ tools });  ", "workflow.run();  "];
  const CH = [...new Set(CODE.join(""))].filter(c => c !== " "), COL = ["#B77BC6", "#E563A8", "#FF5CA6", "#FFD9EA"], CW = 32, CHH = 44;
  const atlas = mk(CH.length * CW, COL.length * CHH, x => { x.font = `600 32px ui-monospace,Consolas,Menlo,monospace`; x.textAlign = "center"; x.textBaseline = "middle"; COL.forEach((c, j) => { x.fillStyle = c; CH.forEach((k, i) => x.fillText(k, i * CW + CW / 2, j * CHH + CHH / 2)); }); });

  // glass orbs carrying the logos
  const D = 240, orbs = names.map(() => null);
  names.forEach((n, i) => { const im = new Image(); im.onload = () => { orbs[i] = mk(D, D, x => {
    const c = D / 2, r = 96; let q = x.createRadialGradient(c, c, r * .9, c, c, c); q.addColorStop(0, "rgba(255,92,166,.75)"); q.addColorStop(1, "rgba(255,92,166,0)"); x.fillStyle = q; x.fillRect(0, 0, D, D);
    q = x.createRadialGradient(c - 26, c - 34, 10, c, c, r); q.addColorStop(0, "#fff"); q.addColorStop(.72, "#fff"); q.addColorStop(.92, "#EADDEE"); q.addColorStop(1, "#C9A9D2"); x.fillStyle = q; x.beginPath(); x.arc(c, c, r, 0, TAU); x.fill();
    const k = Math.min(112 / im.width, 104 / im.height); x.drawImage(im, c - im.width * k / 2, c - im.height * k / 2, im.width * k, im.height * k);
    q = x.createLinearGradient(0, c - r, 0, c - r * .35); q.addColorStop(0, "rgba(255,255,255,.95)"); q.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = q; x.beginPath(); x.ellipse(c, c - r * .66, r * .6, r * .26, 0, 0, TAU); x.fill();
  }); if (still) frame(0); }; im.src = A.dataset.src + n.toLowerCase() + ".png"; });

  let W, H, P, B, cx, R, y0, y1, rows, step, gs, small;
  const rad = v => R * (.06 + .94 * Math.pow(1 - v, 2.15)), Y = v => y0 + (y1 - y0) * v;
  function size() {
    W = A.clientWidth; H = A.clientHeight; P = Math.min(devicePixelRatio || 1, 2); small = W < 430; B = matchMedia("(max-width:900px)").matches ? 26 : 120; cv.width = (W + 2 * B) * P; cv.height = (H + 2 * B) * P;
    cx = W * (small ? .42 : .43); R = Math.min(W * .355, H * .34); y0 = H * .2; y1 = H * .8; step = small ? 7.4 : 8.6; gs = (small ? 12 : 14) / 32;
    rows = []; const n = small ? 13 : 15;
    for (let i = 0; i < n; i++) { const v = .05 + i / (n - 1) * .9, r = rad(v), N = Math.max(5, Math.round(r * TAU / step)), s = CODE[Math.min(4, Math.floor(v * 5))]; rows.push({ v, r, N, s, ph: i * 1.7, w: .1 + .55 * v * v }); }
    S.forEach((l, i) => { l.style.top = Y(STV[i]) + "px"; l.style.left = cx + rad(STV[i]) + (small ? 26 : 44) + "px"; }); cap.style.left = cx + "px";
  }
  const dust = Array.from({ length: 90 }, (_, i) => ({ a: i * 2.4, o: (i * .618) % 1, s: .07 + (i % 7) * .012 }));
  const dot = (im, x, y, s, a) => { g.globalAlpha = a; g.drawImage(im, x - s, y - s, s * 2, s * 2); };
  function ring(v, front, lit, w) {
    const r = rad(v), y = Y(v), a = front ? 0 : Math.PI, e = (dy, c, al, lw) => { g.globalAlpha = al; g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.ellipse(cx, y + dy, r, r * TILT, 0, a, a + Math.PI); g.stroke(); };
    if (front) e(w * 1.1, "#7A1F55", .9, w); e(0, lit > .5 ? "#FF8CC0" : "#D82878", (front ? .75 : .3) + lit * .25, w * (1 + lit * .7)); if (front) e(-w * .3, "#fff", .25 + lit * .7, Math.max(1, w * .3));
  }
  function text(front, near) {
    for (const o of rows) {
      const y = Y(o.v), base = o.ph + T * o.w; let heat = 0; for (const n of near) heat = Math.max(heat, 1 - Math.abs(n - o.v) / .09);
      const ci = heat > .35 ? 3 : o.v < .3 ? 0 : o.v < .6 ? 1 : 2;
      for (let j = 0; j < o.N; j++) {
        const c = o.s[j % o.s.length]; if (c === " " || j > o.N - 3 && o.N > 14) continue;
        const a = base + j / o.N * TAU, z = Math.cos(a); if (z > 0 !== front || Math.abs(z) < .07) continue;
        const sn = Math.sin(a); g.globalAlpha = front ? .35 + .65 * z : .1 + .16 * -z;
        g.setTransform(P * gs * z, -P * gs * TILT * sn, 0, P * gs, P * (B + cx + o.r * sn), P * (B + y + o.r * TILT * z));
        g.drawImage(atlas, CH.indexOf(c) * CW, ci * CHH, CW, CHH, -CW / 2, -CHH / 2, CW, CHH);
      }
    }
    g.setTransform(P, 0, 0, P, B * P, B * P);
  }
  function orb(o) {
    if (!orbs[o.i]) return; const s = (small ? 27 : 34) * o.s / .8;
    g.globalAlpha = o.al; g.drawImage(orbs[o.i], o.x - s, o.y - s, s * 2, s * 2);
    const na = o.al * Math.max(0, 1 - o.v / .14); if (na > .02) { g.globalAlpha = na; g.font = `700 ${small ? 13 : 15}px Assistant,sans-serif`; g.textAlign = "center"; g.textBaseline = "top"; g.lineWidth = 5; g.lineJoin = "round"; g.strokeStyle = "#2E0B33"; const ty = o.y + s * .84; g.strokeText(names[o.i], o.x, ty); g.fillStyle = "#fff"; g.fillText(names[o.i], o.x, ty); }
  }
  // the brand's play triangle as a solid, turning piece
  function agent(y, k, sp) {
    const s = (small ? 17 : 22) * (1 + k * .3), d = s * .3, c = Math.cos(sp), n = Math.sin(sp), pt = [[-.62, -.95], [1.05, 0], [-.62, .95]];
    const pr = (p, z) => { const X = p[0] * s * c + z * n, Z = z * c - p[0] * s * n; return [cx + X, y + p[1] * s + Z * .22, Z]; }, F = pt.map(p => pr(p, d)), B = pt.map(p => pr(p, -d));
    const f = [{ p: F, c: "#FF4D9A" }, { p: B, c: "#D82878" }]; for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; f.push({ p: [F[i], F[j], B[j], B[i]], c: ["#FFB3D4", "#A81C5D", "#8E2F9C"][i] }); }
    f.map(q => (q.z = q.p.reduce((a, b) => a + b[2], 0) / q.p.length, q)).sort((a, b) => a.z - b.z).forEach(q => { g.globalAlpha = 1; g.fillStyle = g.strokeStyle = q.c; g.lineWidth = 1; g.beginPath(); q.p.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); g.stroke(); });
  }
  let T = 0;
  function frame(t) {
    T = t; const CYC = GAP * names.length, L = []; let hit = 0;
    names.forEach((n, i) => {
      const u = ((t + 3.4 - i * GAP) % CYC + CYC) % CYC, base = i / names.length * TAU + t * .22; let v = 0, a = base, al = 1, s = 1;
      if (u < DROP) { const k = u / DROP; v = Math.pow(k, 1.25) * .98; a = base + 7.5 * k * k; s = 1 - .52 * v; al = Math.min(1, (1 - k) / .06); }
      else { const h = u - DROP; hit = Math.max(hit, Math.exp(-h * 2.6)); al = Math.min(1, Math.max(0, (h - .6) / .8)); s = .6 + .4 * al; }
      const r = rad(v), z = Math.cos(a); L.push({ i, v, a, al, s: s * (1 + .13 * z), z, x: cx + r * Math.sin(a), y: Y(v) + r * TILT * z - (v ? 0 : 0), fall: u < DROP });
    });
    const fall = L.filter(o => o.fall && o.v > .02), near = fall.map(o => o.v), lit = STV.map(s => Math.max(0, ...near.map(n => 1 - Math.abs(n - s) / .13)));
    g.setTransform(P, 0, 0, P, B * P, B * P); g.globalCompositeOperation = "source-over"; g.clearRect(-B, -B, W + 2 * B, H + 2 * B);
    g.globalCompositeOperation = "lighter"; dot(GV, cx, y0 + H * .1, small ? R * 1.35 : R * 1.65, .7); dot(GM, cx, y1, R * .8, .4 + hit * .4);
    g.globalCompositeOperation = "source-over";
    const by = H * (small ? .885 : .89), q = g.createLinearGradient(0, Y(.6), 0, by); q.addColorStop(0, "rgba(255,140,192,0)"); q.addColorStop(1, `rgba(255,140,192,${.5 + hit * .5})`); g.globalAlpha = 1; g.fillStyle = q; g.beginPath(); g.moveTo(cx - 3, Y(.6)); g.lineTo(cx + 3, Y(.6)); g.lineTo(cx + 9, by); g.lineTo(cx - 9, by); g.fill();
    text(false, near); ring(0, false, 0, 3); STV.forEach((v, i) => ring(v, false, lit[i], 2));
    L.filter(o => !o.fall || o.v < .02).filter(o => o.z < 0).sort((a, b) => a.z - b.z).forEach(orb);
    text(true, near); STV.forEach((v, i) => ring(v, true, lit[i], small ? 2.5 : 3)); ring(0, true, .2, small ? 3 : 4);
    g.globalCompositeOperation = "lighter";
    for (const d of dust) { const v = (d.o + t * d.s) % 1, a = d.a + v * v * 9 + t * .3, r = rad(v) * 1.02, z = Math.cos(a); dot(GW, cx + r * Math.sin(a), Y(v) + r * TILT * z, 2 + 2.4 * v, (z > 0 ? .9 : .3) * Math.min(1, v * 6, (1 - v) * 7)); }
    for (const o of fall) for (let k = 1; k < 16; k++) { const v = Math.max(0, o.v - k * .009), a = o.a - k * .085, r = rad(v); dot(GM, cx + r * Math.sin(a), Y(v) + r * TILT * Math.cos(a), (small ? 15 : 19) * o.s * (1 - k / 18), .5 * o.al * (1 - k / 16)); }
    g.globalCompositeOperation = "source-over";
    STV.forEach((v, i) => { const x = cx + rad(v) + 5, e = cx + rad(v) + (small ? 20 : 36); g.globalAlpha = .5 + lit[i] * .5; g.strokeStyle = lit[i] > .3 ? "#FF8CC0" : "#C8C9C9"; g.lineWidth = 1.5 + lit[i]; g.beginPath(); g.moveTo(x, Y(v)); g.lineTo(e, Y(v)); g.stroke(); S[i].classList.toggle("on", lit[i] > .3); });
    L.filter(o => o.fall && o.v >= .02 || o.z >= 0).sort((a, b) => a.z - b.z).forEach(orb);
    g.globalCompositeOperation = "lighter"; dot(GM, cx, by, 60 + hit * 50, .45 + hit * .5); g.globalCompositeOperation = "source-over"; agent(by, hit, still ? .5 : Math.sin(t * .8) * .75 + .1); g.globalAlpha = 1;
  }
  size(); new ResizeObserver(() => { size(); frame(T); }).observe(A);
  if (still) frame(0);
  else { let vis = true; new IntersectionObserver(([e]) => vis = e.isIntersecting).observe(A); const t0 = performance.now(); (function loop(t) { requestAnimationFrame(loop); if (vis && !document.hidden) frame(Math.max(0, t - t0) / 1000); })(t0); }
}
