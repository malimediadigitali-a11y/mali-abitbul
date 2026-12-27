/* מנוע התלת ממד של האתר.
   רעיון אחד: מאות משולשי "פליי" מהלוגו של מלי, שמסתדרים מחדש לצורה של כל שירות.
   כל אלמנט עם data-f בדף הוא עוגן: המשולשים עפים אליו ובונים בו את הצורה. */

const N = 420, LOOSE = 34, TAU = Math.PI * 2;
const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
const cv = document.getElementById("gl");
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();

/* ---------- shapes: each returns N items {x,y,z in -1..1, s size, r rotation, c colour 0..3} ---------- */
const fill = (list, near = 1.15) => { while (list.length < N) { const a = rnd() * TAU, b = rnd() * 2 - 1; list.push({ x: Math.cos(a) * near, y: b, z: Math.sin(a) * near, s: .035, r: a, c: 1 + (list.length % 3) }); } return list.slice(0, N); };
function mosaic(A, B, C, n, z, c) {               // a big triangle tiled with small ones
  const out = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n - i; j++) {
    const u = (i + 1 / 3) / n, v = (j + 1 / 3) / n, w = 1 - u - v;
    out.push({ x: A[0] * w + B[0] * u + C[0] * v, y: A[1] * w + B[1] * u + C[1] * v, z, s: 1.02 / n, r: -.03, c });
  }
  return out;
}
const outline = (w, h, count, z, c, s = .055) => Array.from({ length: count }, (_, i) => {
  const P = 2 * (w + h); let d = i / count * P, x, y, r;
  if (d < w) { x = -w / 2 + d; y = h / 2; r = 0; } else if ((d -= w) < h) { x = w / 2; y = h / 2 - d; r = -Math.PI / 2; }
  else if ((d -= h) < w) { x = w / 2 - d; y = -h / 2; r = Math.PI; } else { d -= w; x = -w / 2; y = -h / 2 + d; r = Math.PI / 2; }
  return { x, y, z, s, r, c };
});
const ring = (R, count, x, y, z, c, s = .05) => Array.from({ length: count }, (_, i) => { const a = i / count * TAU; return { x: x + Math.cos(a) * R, y: y + Math.sin(a) * R, z, s, r: a + Math.PI / 2, c }; });

const SHAPES = {
  logo() {
    const m = [[-.98, .84], [.24, .17], [-.86, -.96]], p = [[-.22, 1], [1, .37], [-.1, -.8]];
    return fill([...mosaic(...m, 14, .16, 0), ...mosaic(...m, 14, .02, 0), ...mosaic(...p, 14, -.2, 1), ...mosaic(...p, 14, -.34, 1)]);
  },
  funnel() {
    const o = [], R = [1, .9, .79, .68, .57, .46, .36, .27, .2, .15, .13, .13], sum = R.reduce((a, b) => a + b);
    R.forEach((q, k) => { const n = Math.round(q / sum * (N - 8)); for (let i = 0; i < n; i++) { const a = i / n * TAU + k * .3; o.push({ x: Math.cos(a) * q, y: .92 - k * .165, z: Math.sin(a) * q, s: .06, r: -Math.PI / 2, c: k < 3 ? 1 : k < 6 ? 3 : k < 9 ? 0 : 2 }); } });
    return fill(o, .1);
  },
  bars() {
    const o = [], H = [4, 6, 9, 12, 15];
    H.forEach((h, b) => { for (let y = 0; y < h; y++) for (let i = 0; i < 9; i++) o.push({ x: -.84 + b * .42 + (i % 3 - 1) * .1, y: -.95 + y * .13, z: ((i / 3 | 0) - 1) * .1, s: .052, r: Math.PI / 2, c: b === 4 ? 0 : b === 3 ? 3 : 1 }); });
    return fill(o);
  },
  feed() {
    const o = [];
    for (let t = 0; t < 12; t++) for (let i = 0; i < 35; i++) o.push({ x: (t % 3 - 1) * .62 + (i % 5 - 2) * .105, y: ((t / 3 | 0) - 1.5) * -.52 + ((i / 5 | 0) - 3) * .066, z: [.22, -.05, .1, -.15, .28, 0, .12, -.08, .2, -.18, .06, .24][t], s: .044, r: 0, c: [0, 1, 3, 1, 2, 0, 3, 0, 1, 2, 1, 0][t] });
    return o;
  },
  phone() {
    const o = [...outline(1.06, 1.94, 92, .1, 1), ...outline(1.06, 1.94, 92, -.02, 1), ...outline(.3, .05, 16, .12, 2, .03).map(q => ({ ...q, y: q.y + .82 }))];
    return fill([...o, ...mosaic([-.3, .42], [.42, 0], [-.3, -.42], 14, .14, 0), ...mosaic([-.3, .42], [.42, 0], [-.3, -.42], 14, 0, 0)]);
  },
  camera() {
    const o = [];
    for (const z of [.18, .02, -.14]) o.push(...outline(1.9, 1.22, 62, z, 1).map(q => ({ ...q, y: q.y - .12 })));
    for (const [R, n, z, c] of [[.5, 44, .3, 2], [.5, 44, .44, 0], [.38, 34, .5, 0], [.25, 24, .5, 3], [.12, 12, .5, 2]]) o.push(...ring(R, n, 0, -.12, z, c));
    o.push(...outline(.56, .22, 34, .05, 1).map(q => ({ ...q, y: q.y + .64 })), ...outline(.2, .1, 14, .24, 0, .035).map(q => ({ ...q, x: q.x + .7, y: q.y + .3 })));
    return fill(o);
  },
  heart() {
    let o, g = .09; // finest grid that still fits the swarm
    do { o = []; g += .002; for (let k = 0; k < 2; k++) for (let y = 1.05; y > -1.1; y -= g) for (let x = -1.1 + (Math.round(y / g) & 1) * g / 2; x < 1.1; x += g) {
      const a = x * 1.12, b = y * 1.12 + .14, q = a * a + b * b - .82; if (q * q * q - a * a * b * b * b < 0) o.push({ x, y, z: k * .2 - .1, s: g * .5, r: 0, c: k ? 0 : 1 });
    } } while (o.length > N);
    return fill(o);
  },
  timeline() {
    const o = [], clip = [[0, 11, 0], [13, 24, 3], [26, 35, 0], [4, 18, 1], [20, 31, 1], [0, 8, 2], [10, 29, 2], [2, 34, 3]], row = [0, 0, 0, 1, 1, 2, 2, 3];
    clip.forEach(([a, b, c], k) => { for (let x = a; x < b; x++) for (let d = 0; d < 4; d++) o.push({ x: -1.02 + x * .06, y: .6 - row[k] * .4 + ((d % 2) - .5) * .13 + (row[k] === 3 ? Math.sin(x * 1.1) * .06 : 0), z: (d > 1 ? .12 : 0), s: .04, r: 0, c }); });
    return fill(o);
  },
  stairs() {
    const o = [];
    for (let k = 0; k < 7; k++) for (let y = 0; y <= k; y++) for (let i = 0; i < 15; i++) o.push({ x: -.9 + k * .3 + (i % 3 - 1) * .09, y: -.8 + y * .25, z: ((i / 3 | 0) - 2) * .15, s: .052, r: Math.PI / 4, c: k === 6 ? 0 : y === k ? 2 : 1 });
    return fill(o);
  },
  lattice() {
    const o = [];
    for (let x = 0; x < 7; x++) for (let y = 0; y < 7; y++) for (let z = 0; z < 7; z++) { const e = [x, y, z].filter(q => q === 0 || q === 6).length, m = Math.max(Math.abs(x - 3), Math.abs(y - 3), Math.abs(z - 3)); o.push({ x: (x - 3) * .23, y: (y - 3) * .23, z: (z - 3) * .23, s: e > 1 ? .058 : m < 2 ? .07 : .026, r: 0, c: e > 1 ? 1 : m < 2 ? 0 : 3 }); }
    return fill(o, 1.02);
  },
  network() {
    const o = [], P = [[-.9, .72, .1], [.92, .6, -.2], [-.98, -.5, -.15], [.95, -.62, .2], [0, 1, -.25], [.05, -1, .15]];
    for (let i = 0; i < 60; i++) o.push({ x: (i % 4 - 1.5) * .13, y: ((i / 4 | 0) % 5 - 2) * .13, z: ((i / 20 | 0) - 1) * .13, s: .066, r: 0, c: 0 });
    P.forEach((p, k) => { for (let i = 0; i < 24; i++) o.push({ x: p[0] + (i % 4 - 1.5) * .095, y: p[1] + ((i / 4 | 0) % 3 - 1) * .095, z: p[2] + ((i / 12 | 0) - .5) * .095, s: .047, r: 0, c: k % 2 ? 1 : 2 }); });
    P.forEach(p => { const a = Math.atan2(p[1], p[0]); for (let i = 0; i < 36; i++) o.push({ x: 0, y: 0, z: 0, p, u: i / 36, s: .02, r: a, c: 3 }); });
    return o;
  },
  wave() { return Array.from({ length: N }, (_, i) => ({ x: -1.05 + (i % 28) * .078, y: 0, z: ((i / 28 | 0) - 7) * .14, s: .045, r: Math.PI / 2, c: [0, 3, 1, 2][(i / 28 | 0) % 4] })); }
};
const cache = {}; const shape = k => cache[k] ||= SHAPES[k]();
const SPIN = { funnel: .35, lattice: .3 }, TILT = { wave: .5, stairs: .28, bars: .2, funnel: .34, feed: .1, timeline: .12, lattice: .4, network: .12 }, TURN = { stairs: -.6, bars: -.5, feed: -.42, phone: -.42, camera: -.42, timeline: -.35, heart: -.3, logo: -.16, network: -.3 };
/* colours 0..3 by background */
const PAL = { plum: ["#E42A80", "#C8C9C9", "#FFFFFF", "#8C3A95"], mag: ["#FFFFFF", "#49144F", "#F3C6DB", "#7A1D5E"], deep: ["#E42A80", "#C8C9C9", "#FFFFFF", "#7B2F86"] };

const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const RGB = Object.fromEntries(Object.entries(PAL).map(([k, v]) => [k, v.map(rgb)]));
const FOV = 30, D = 14, img = document.querySelector("img.me3");

/* ---------- engine 1: WebGL ---------- */
async function webgl() {
  const probe = document.createElement("canvas").getContext("webgl2"); if (!probe) return null;
  probe.getExtension("WEBGL_lose_context")?.loseContext();
  const THREE = await import("./three.module.min.js");
  let R; try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: "high-performance" }); } catch { return null; }
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.15;
  const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(FOV, 1, .1, 100); cam.position.z = D;
  { // studio reflections
    const e = new THREE.Scene(), p = (c, i, x, y, z, w, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); };
    e.background = new THREE.Color("#4b4550"); p("#ffffff", 7, 0, 6, 3, 8, 3); p("#ff86bd", 2.6, -6, 0, 3, 3, 7); p("#ffffff", 4, 6, 1, 4, 2, 7); p("#9a8aa6", 2.4, 0, -6, 0, 9, 5);
    const g = new THREE.PMREMGenerator(R); S.environment = g.fromScene(e, .03).texture; g.dispose();
  }
  const key = new THREE.DirectionalLight("#fff", 2.4); key.position.set(3, 5, 8); S.add(key);
  const pink = new THREE.PointLight("#ff9cc8", 26, 30); pink.position.set(-6, -2, 4); S.add(pink);
  const tri = new THREE.Shape(); // rounded play triangle, unit size
  { const P = [[-.8, .95], [.95, 0], [-.8, -.95]], q = .16; P.forEach((c, i) => { const a = P[(i + 2) % 3], b = P[(i + 1) % 3], m = (u, v) => [u[0] + (v[0] - u[0]) * q, u[1] + (v[1] - u[1]) * q], s = m(c, a), t = m(c, b); i ? tri.lineTo(...s) : tri.moveTo(...s); tri.quadraticCurveTo(...c, ...t); }); tri.closePath(); }
  const geo = new THREE.ExtrudeGeometry(tri, { depth: .5, bevelEnabled: true, bevelThickness: .14, bevelSize: .1, bevelSegments: 2, curveSegments: 3 }); geo.center();
  const mat = new THREE.MeshStandardMaterial({ metalness: .38, roughness: .24, envMapIntensity: 1.1 });
  const mesh = [new THREE.InstancedMesh(geo, mat, N), new THREE.InstancedMesh(geo, mat, LOOSE)], grp = mesh.map(m => { m.frustumCulled = false; const g = new THREE.Group(); g.add(m); S.add(g); return g; });
  let me = null;
  if (img) new THREE.TextureLoader().load(img.currentSrc || img.src, t => {
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    me = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: .4, toneMapped: false })); me.renderOrder = 2; S.add(me); img.style.opacity = 0;
  });
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P3 = new THREE.Vector3(), S3 = new THREE.Vector3(), K = new THREE.Color();
  return {
    size(W, H, d) { R.setPixelRatio(d); R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); },
    group(k, x, y, z, s, a, b, c) { grp[k].position.set(x, y, z); grp[k].scale.setScalar(s); grp[k].rotation.set(a, b, c); },
    item(k, i, x, y, z, s, a, b, c, C) { E.set(a, b, c); M.compose(P3.set(x, y, z), Q.setFromEuler(E), S3.setScalar(s)); mesh[k].setMatrixAt(i, M); mesh[k].setColorAt(i, K.setRGB(C[0] / 255, C[1] / 255, C[2] / 255, THREE.SRGBColorSpace)); },
    render(r, W, H, U, turn) {
      for (const m of mesh) m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = true;
      if (me) { me.visible = r.bottom > 0 && r.top < H; me.scale.set(r.width * U, r.height * U, 1); me.position.set((r.left + r.width / 2 - W / 2) * U, -(r.top + r.height / 2 - H / 2) * U, 0); me.rotation.y = turn; }
      R.render(S, cam);
    }
  };
}

/* ---------- engine 2: plain canvas, for browsers without WebGL ---------- */
async function plain() {
  const g = cv.getContext("2d"); if (!g) return null;
  if (img) { try { await img.decode(); } catch {} }
  const q = .13, P = [[-.88, 1.04], [1.05, 0], [-.88, -1.04]], hex = [];
  P.forEach((c, i) => { for (const o of [P[(i + 2) % 3], P[(i + 1) % 3]]) hex.push([c[0] + (o[0] - c[0]) * q, c[1] + (o[1] - c[1]) * q]); });
  const V = [...hex.map(p => [p[0] * .86, p[1] * .86, .39]), ...hex.map(p => [p[0], p[1], .22]), ...hex.map(p => [p[0], p[1], -.39])];
  const F = [[0, 1, 2, 3, 4, 5], [17, 16, 15, 14, 13, 12]]; for (const b of [0, 6]) for (let i = 0; i < 6; i++) { const j = (i + 1) % 6; F.push([b + i, b + 6 + i, b + 6 + j, b + j]); }
  const NR = F.map(f => { const [a, b, c] = f.map(i => V[i]), u = b.map((v, i) => v - a[i]), w = c.map((v, i) => v - a[i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...n), o = f.reduce((s, i) => [s[0] + V[i][0], s[1] + V[i][1], s[2] + V[i][2]], [0, 0, 0]), z = n[0] * o[0] + n[1] * o[1] + n[2] * o[2] < 0 ? -1 : 1; return n.map(v => v / l * z); });
  const rot = (a, b, c) => { const A = Math.cos(a), sa = Math.sin(a), B = Math.cos(b), sb = Math.sin(b), Z = Math.cos(c), sc = Math.sin(c); return [B * Z, -B * sc, sb, A * sc + sa * Z * sb, A * Z - sa * sc * sb, -sa * B, sa * sc - A * Z * sb, sa * Z + A * sc * sb, A * B]; };
  const mul = (m, n) => { const o = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o.push(m[i * 3] * n[j] + m[i * 3 + 1] * n[j + 3] + m[i * 3 + 2] * n[j + 6]); return o; };
  const G = [{}, {}], L = [.36, .54, .76], items = Array.from({ length: N + LOOSE }, () => ({ c: [0, 0, 0] })), X = new Float32Array(18), Y = new Float32Array(18);
  let dp = 1, w, h;
  function draw(o, U) {
    const m = o.m, s = o.s, C = o.c;
    for (let i = 0; i < 18; i++) { const v = V[i], z = o.z + (m[6] * v[0] + m[7] * v[1] + m[8] * v[2]) * s, k = D / (D - z) / U; X[i] = w / 2 + (o.x + (m[0] * v[0] + m[1] * v[1] + m[2] * v[2]) * s) * k; Y[i] = h / 2 - (o.y + (m[3] * v[0] + m[4] * v[1] + m[5] * v[2]) * s) * k; }
    for (let f = 1; f <= F.length; f++) {
      const j = f % F.length, n = NR[j], nx = m[0] * n[0] + m[1] * n[1] + m[2] * n[2], ny = m[3] * n[0] + m[4] * n[1] + m[5] * n[2], nz = m[6] * n[0] + m[7] * n[1] + m[8] * n[2];
      if (nx * -o.x + ny * -o.y + nz * (D - o.z) <= 0) continue;
      const d = Math.max(0, nx * L[0] + ny * L[1] + nz * L[2]), t = .5 + d * .56, sp = Math.pow(d, 14) * 42, I = F[j];
      g.fillStyle = `rgb(${C[0] * t + sp | 0},${C[1] * t + sp | 0},${C[2] * t + sp | 0})`; g.beginPath(); g.moveTo(X[I[0]], Y[I[0]]); for (let a = 1; a < I.length; a++) g.lineTo(X[I[a]], Y[I[a]]); g.fill();
    }
  }
  return {
    lite: true,
    size(W, H, d) { dp = Math.min(d, 1.5); w = W; h = H; cv.width = W * dp; cv.height = H * dp; g.setTransform(dp, 0, 0, dp, 0, 0); },
    group(k, x, y, z, s, a, b, c) { G[k] = { x, y, z, s, m: rot(a, b, c) }; },
    item(k, i, x, y, z, s, a, b, c, C) { const t = G[k], m = t.m, o = items[k * N + i]; o.x = t.x + (m[0] * x + m[1] * y + m[2] * z) * t.s; o.y = t.y + (m[3] * x + m[4] * y + m[5] * z) * t.s; o.z = t.z + (m[6] * x + m[7] * y + m[8] * z) * t.s; o.s = s * t.s; o.m = mul(m, rot(a, b, c)); o.c[0] = C[0]; o.c[1] = C[1]; o.c[2] = C[2]; o.front = k === 1 && o.z > 0; },
    render(r, W, H, U) {
      g.clearRect(0, 0, w, h); const on = r && r.bottom > 0 && r.top < h; items.sort0 ||= items.slice(); const a = items.sort0.sort((p, q) => p.z - q.z);
      for (const o of a) if (!(on && o.front)) draw(o, U);
      if (on) { g.drawImage(img, r.left, r.top, r.width, r.height); img.style.opacity = 0; for (const o of a) if (o.front) draw(o, U); }
    }
  };
}

/* ---------- the swarm itself, shared by both engines ---------- */
const eng = await webgl() || await plain();
if (eng) run();

function run() {
  const small = innerWidth < 800; let dpr = Math.min(devicePixelRatio || 1, small ? 1.6 : 1.75);
  const st = Array.from({ length: N }, () => ({ x: (rnd() - .5) * 6, y: (rnd() - .5) * 5, z: rnd() * 5 - 1, s: 0, r: rnd() * TAU, v: .035 + rnd() * .055, k: rnd() * TAU, c: [255, 255, 255] }));
  const lo = Array.from({ length: LOOSE }, (_, i) => ({ a: i / LOOSE * TAU, y: (rnd() - .5) * 1.9, q: 1.05 + rnd() * .45, s: .03 + rnd() * .055, w: .1 + rnd() * .12, k: rnd() * TAU, c: RGB.plum[i % 3] }));
  let W, H, U; // U: world units per css pixel at z=0
  function size() { W = document.documentElement.clientWidth; H = cv.clientHeight; eng.size(W, H, dpr); U = 2 * D * Math.tan(FOV * Math.PI / 360) / H; }
  size(); addEventListener("resize", () => { size(); if (still) frame(0); });
  const anchors = [...document.querySelectorAll("[data-f]")], ptr = { x: 0, y: 0 };
  if (matchMedia("(pointer:fine)").matches) addEventListener("pointermove", e => { ptr.x = e.clientX / innerWidth - .5; ptr.y = e.clientY / innerHeight - .5; });
  let cur = null, px = 0, py = 0, ps = 1, first = true, morph = 0, spin = 0, last = 0;

  function pick() {
    let best = null, bv = 0;
    for (const a of anchors) { const r = a.getBoundingClientRect(), v = Math.max(0, Math.min(r.bottom, H) - Math.max(r.top, 0)) * (r.width > 0 ? 1 : 0); if (v > bv) { bv = v; best = { a, r }; } }
    return best;
  }
  function frame(now) {
    const t = still ? 2 : now / 1000, dt = Math.min(.05, t - last || .016); last = t;
    const b = pick(); cv.style.visibility = b ? "visible" : "hidden"; if (!b) return;
    const A = b.a.dataset, f = A.f;
    if (f !== cur) { cur = f; morph = 1; }
    const X = (b.r.left + b.r.width / 2 - W / 2) * U, Y = -(b.r.top + b.r.height / 2 - H / 2) * U, SZ = Math.min(b.r.width, b.r.height) / 2 * U * (+A.k || .86);
    const e = still || first ? 1 : 1 - Math.pow(.0004, dt); px += (X - px) * (A.pin ? 1 : Math.max(e, .3)); py += (Y - py) * (still || first ? 1 : .5); ps += (SZ - ps) * e; first = false;
    morph *= Math.pow(.12, dt); spin += dt * (SPIN[f] || 0);
    eng.group(0, px, py, A.back ? -1.6 : 0, ps, (TILT[f] || 0) + ptr.y * .35 + Math.sin(t * .5) * .05, (TURN[f] || 0) * (SPIN[f] ? 0 : 1) + spin % TAU + ptr.x * .6 + Math.sin(t * .4) * .14, 0);
    if (!SPIN[f]) spin *= .94;
    const g = shape(f), C = RGB[A.tone || "plum"];
    for (let i = 0; i < N; i++) {
      const o = st[i], g0 = g[i]; let { x, y, z, s, c } = g0;
      if (g0.p) { const u = .24 + ((g0.u + t * .12) % 1) * .62; x = g0.p[0] * u; y = g0.p[1] * u; z = g0.p[2] * u; s = .018 + .016 * Math.sin(u * Math.PI); c = (g0.u * 36 | 0) % 6 ? 3 : 0; }
      if (f === "wave") y = Math.sin(x * 5 - t * 2.2) * .22 * Math.cos(z * 1.6) + Math.sin(z * 4 + t * 1.3) * .1;
      else if (f === "timeline") { const h = Math.max(0, 1 - Math.abs(x - ((t * .32) % 2.4 - 1.2)) * 7); z += h * .22; s *= 1 + h * .5; }
      else if (f === "feed") z += Math.sin(t * 1.1 + (i / 35 | 0) * 1.3) * .07;
      else if (f === "heart") s *= 1 + Math.max(0, Math.sin(t * 2.4)) * .12;
      else if (f === "bars") s *= 1 + Math.max(0, Math.sin(t * 1.6 - y * 2.4)) * .16;
      else if (f === "funnel") y -= ((t * .16 + i * .37) % 1) * .1;
      const v = still ? 1 : 1 - Math.pow(1 - o.v, dt * 60), w = still ? 0 : morph * .02;
      o.x += (x - o.x) * v + Math.sin(o.k + t * 3) * w; o.y += (y - o.y) * v + Math.cos(o.k * 2 + t * 3) * w; o.z += (z - o.z) * v + Math.sin(o.k * 3 + t * 2) * w * 2;
      o.s += (s - o.s) * v; o.r += (g0.r - o.r) * v; for (let n = 0; n < 3; n++) o.c[n] += (C[c][n] - o.c[n]) * v;
      const far = Math.min(1.6, Math.hypot(x - o.x, y - o.y, z - o.z));
      eng.item(0, i, o.x, o.y, o.z, o.s, far * 2.2, far * 2.8, o.r, o.c);
    }
    eng.group(1, px, py, 0, ps * (A.back ? .8 : 1), .12, ptr.x * .4, -.12);
    for (let i = 0; i < LOOSE; i++) { const o = lo[i], a = o.a + t * o.w * 1.6; eng.item(1, i, Math.cos(a) * o.q, o.y + Math.sin(t * .6 + o.k) * .06, Math.sin(a) * o.q, o.s, t * o.w * 3 + o.k, a, o.k, o.c); }
    eng.render(img && img.getBoundingClientRect(), W, H, U, still ? 0 : ptr.x * .12);
    document.documentElement.classList.add("gl");
  }
  if (still) { const go = () => requestAnimationFrame(() => frame(0)); setTimeout(go, 50); setTimeout(go, 900); addEventListener("scroll", go, { passive: true }); addEventListener("shape", go); return; }
  let prev = 0, slow = 0, count = 0;
  (function loop(n) {
    requestAnimationFrame(loop); if (document.hidden) return; frame(n);
    if (prev && ++count > 20 && count < 120) { slow += n - prev > 34; if (slow > 45 && dpr > 1) { dpr = 1; size(); count = 200; } } prev = n;
  })(0);
}
