/* SACA TWR — 3D out-of-the-window view from the control tower (three.js, served locally).
   Reads the simulation through window.TWRAPI; the 2D view stays the default and is one tap away. */
import * as THREE from '/twr/three.module.min.js';

const API = window.TWRAPI;
const G = API.geo;
const FT = 0.3048;
const TOWER = { x: -70, y: 1245, h: 45 };            // tower in the middle of Apron 3 (north edge), cab 45 m: aprons, then taxiways, then runways
const P = (x, y, h = 0) => new THREE.Vector3(x, h, -y);

let host, renderer, scene, camera, overlay, octx, ui, active = false, built = false;
let yaw = 0, pitch = 0, fov = 62, follow = false, labels = true;
const models = new Map();
const lastAlt = new Map();

function lookAt(x, y, h = 0) {
  const dx = x - TOWER.x, dz = -y + TOWER.y; const dist = Math.hypot(dx, dz);
  yaw = Math.atan2(-dx, -dz); pitch = Math.atan2(h - TOWER.h, dist);
}

/* ---------------- scene ---------------- */
function flat(w, l, color, x, y, h, rotY) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(l, w), new THREE.MeshLambertMaterial({ color }));
  m.rotation.x = -Math.PI / 2; const g = new THREE.Group(); g.add(m); g.position.copy(P(x, y, h)); g.rotation.y = rotY || 0; scene.add(g); return g;
}
function seg(x1, y1, x2, y2, w, color, h) {
  const l = Math.hypot(x2 - x1, y2 - y1); const ang = Math.atan2(y2 - y1, x2 - x1);
  return flat(w, l, color, (x1 + x2) / 2, (y1 + y2) / 2, h, ang);
}
function textPlane(txt, w, h, color) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d');
  g.fillStyle = color || '#f4f4f0'; g.font = 'bold 96px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 128, 68);
  const tex = new THREE.CanvasTexture(c); tex.anisotropy = 4;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; const grp = new THREE.Group(); grp.add(m); return grp;
}
function build() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color('#9fc4df');
  scene.fog = new THREE.Fog('#c8d6dc', 6000, 42000);
  scene.add(new THREE.HemisphereLight('#dfefff', '#b49a6a', 1.1));
  const sun = new THREE.DirectionalLight('#fff4df', 2.2); sun.position.set(-3000, 6000, 2000); scene.add(sun);
  // ground and sky
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(120000, 120000), new THREE.MeshLambertMaterial({ color: '#cdb487' }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.2; scene.add(ground);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(50000, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying float h; void main(){ h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'varying float h; void main(){ vec3 lo = vec3(0.83,0.86,0.86); vec3 hi = vec3(0.36,0.60,0.84); gl_FragColor = vec4(mix(lo, hi, clamp(h*3.0,0.0,1.0)),1.0); }' }));
  scene.add(sky);
  // airfield graded area
  flat(2200, 5200, '#c4ad80', 0, 250, 0.05);
  // aprons
  flat(310, 350, '#8e8d86', 2125, 1095, 0.15); flat(310, 680, '#8e8d86', 1580, 1095, 0.15);
  flat(290, 2460, '#8e8d86', -70, 1085, 0.15); flat(290, 630, '#8e8d86', -1765, 1085, 0.15);
  // taxiways
  const TW = '#55585a', YL = '#e2b93b';
  seg(-2050, G.A_Y, 2250, G.A_Y, 23, TW, 0.25); seg(-G.HALF, G.B_Y, G.HALF, G.B_Y, 23, TW, 0.25);
  for (const k in G.XW) { const xa = G.nodes[k + '_A'].x; seg(xa, G.A_Y, G.XW[k], G.B_Y, 23, TW, 0.25); seg(G.XW[k], G.B_Y, G.XW[k], G.RY.S, 23, TW, 0.25); }
  seg(-2050, G.A_Y, 2250, G.A_Y, 0.5, YL, 0.38); seg(-G.HALF, G.B_Y, G.HALF, G.B_Y, 0.5, YL, 0.38);
  for (const k in G.XW) { const xa = G.nodes[k + '_A'].x; seg(xa, G.A_Y, G.XW[k], G.B_Y, 0.5, YL, 0.38); seg(G.XW[k], G.B_Y, G.XW[k], G.RY.S, 0.5, YL, 0.38); }
  for (const s of Object.values(G.STANDS)) { seg(s.x, G.A_Y, s.x, s.y + 30, 0.5, YL, 0.38); }
  // runways
  for (const st of ['N', 'S']) {
    const y = G.RY[st];
    seg(-G.HALF - 60, y, G.HALF + 60, y, 45, '#3a3d40', 0.3);
    seg(-G.HALF, y + 21.5, G.HALF, y + 21.5, 0.9, '#f0f0ea', 0.45); seg(-G.HALF, y - 21.5, G.HALF, y - 21.5, 0.9, '#f0f0ea', 0.45);
    for (let x = -G.HALF + 150; x < G.HALF - 150; x += 60) seg(x, y, x + 30, y, 0.9, '#f0f0ea', 0.45);
    for (const side of [-1, 1]) for (let i = 0; i < 6; i++) { const yy = y + (i + 0.5) * 3.2 * side; seg(G.HALF - 55, yy, G.HALF - 10, yy, 1.8, '#f0f0ea', 0.45); seg(-G.HALF + 10, yy, -G.HALF + 55, yy, 1.8, '#f0f0ea', 0.45); }
    const n28 = st === 'N' ? '28R' : '28L', n10 = st === 'N' ? '10L' : '10R';
    const t1 = textPlane(n28, 26, 13); t1.position.copy(P(G.HALF - 90, y, 0.5)); t1.rotation.y = Math.PI / 2; scene.add(t1);
    const t2 = textPlane(n10, 26, 13); t2.position.copy(P(-G.HALF + 90, y, 0.5)); t2.rotation.y = -Math.PI / 2; scene.add(t2);
    // approach and edge lights
    const lm = new THREE.MeshBasicMaterial({ color: '#fff7d6' });
    const lg = new THREE.SphereGeometry(0.6, 6, 4);
    for (let x = -G.HALF; x <= G.HALF; x += 60) for (const s2 of [-24, 24]) { const l = new THREE.Mesh(lg, lm); l.position.copy(P(x, y + s2, 0.5)); scene.add(l); }
  }
  // holding point bars
  for (const k in G.XW) for (const h of ['_HN', '_HM', '_HS']) { const n = G.nodes[k + h]; seg(n.x - 12, n.y, n.x + 12, n.y, 1.5, YL, 0.45); }
  // buildings north of the aprons
  const bm = (c) => new THREE.MeshLambertMaterial({ color: c });
  const box = (x, y, w, d, h, c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), bm(c)); m.position.copy(P(x, y, h / 2)); scene.add(m); };
  box(0, 1380, 1100, 120, 22, '#d9d3c4'); box(-700, 1360, 180, 80, 16, '#cfc8b8'); box(1600, 1360, 500, 90, 18, '#d6d0c2');
  box(2150, 1350, 260, 90, 24, '#bfc5c9'); box(-1760, 1340, 420, 110, 20, '#b8bec2'); box(-1200, 1360, 200, 70, 12, '#cbc4b4');

  // VOR
  const vor = new THREE.Mesh(new THREE.CylinderGeometry(8, 8, 4, 16), bm('#f2f2f2')); vor.position.copy(P(G.GPE.x, G.GPE.y, 2)); scene.add(vor);
  // distant hills for depth
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, r = 26000 + (i * 7919 % 5000); const hgt = 250 + (i * 3571 % 500); const m = new THREE.Mesh(new THREE.ConeGeometry(2600 + (i * 1237 % 1800), hgt, 6), bm('#b89f74')); m.position.set(Math.cos(a) * r, hgt / 2 - 5, Math.sin(a) * r); scene.add(m); }
  built = true;
}

/* ---------------- aircraft models ---------------- */
/* ---------------- aircraft models (procedural, built from the real dimensions of each type) ---------------- */
const LIV = { SVA: ['#1d4f8f', '#3a8fd6'], FAD: ['#78b843', '#2f6e1c'], NAS: ['#b5352a', '#e2a33b'], RJA: ['#26364a', '#b8952e'], UAE: ['#c0392b', '#2b2b2b'], QTR: ['#6d2140', '#9a9a9a'], HZ: ['#c23b2a', '#1d4f8f'], RSF: ['#59616b', '#3d444c'] };
// len, span, fuselage diameter, wing sweep (deg), root / tip chord, wing position (fraction from nose), engines [span fraction], kind
const TYPES = {
  A320: { len: 37.6, span: 35.8, d: 3.95, sweep: 25, root: 6.1, tip: 1.6, wx: 0.42, eng: [0.34], fin: 6.3, kind: 'jet' },
  A321: { len: 44.5, span: 35.8, d: 3.95, sweep: 25, root: 6.1, tip: 1.6, wx: 0.44, eng: [0.34], fin: 6.3, kind: 'jet' },
  A20N: { len: 37.6, span: 35.8, d: 3.95, sweep: 25, root: 6.1, tip: 1.6, wx: 0.42, eng: [0.34], fin: 6.3, kind: 'jet', big: 1.15 },
  B738: { len: 39.5, span: 35.8, d: 3.76, sweep: 25, root: 6.2, tip: 1.4, wx: 0.43, eng: [0.3], fin: 6.5, kind: 'jet' },
  B77W: { len: 73.9, span: 64.8, d: 6.2, sweep: 31.6, root: 11.5, tip: 2.6, wx: 0.42, eng: [0.32], fin: 10, kind: 'jet', big: 1.45 },
  B788: { len: 56.7, span: 60.1, d: 5.9, sweep: 32, root: 10, tip: 2.0, wx: 0.42, eng: [0.3], fin: 9, kind: 'jet', big: 1.3 },
  A333: { len: 63.7, span: 60.3, d: 5.64, sweep: 30, root: 10.5, tip: 2.5, wx: 0.43, eng: [0.32], fin: 9.4, kind: 'jet', big: 1.25 },
  A388: { len: 72.7, span: 79.8, d: 7.1, sweep: 33.5, root: 17, tip: 4, wx: 0.45, eng: [0.26, 0.45], fin: 12, kind: 'jet', big: 1.2 },
  B744: { len: 70.7, span: 64.4, d: 6.5, sweep: 37.5, root: 14, tip: 4, wx: 0.45, eng: [0.4, 0.69], fin: 10.6, kind: 'jet', big: 1.05, hump: true },
  A343: { len: 63.7, span: 60.3, d: 5.64, sweep: 30, root: 10.5, tip: 2.5, wx: 0.43, eng: [0.33, 0.6], fin: 9.4, kind: 'jet', big: 0.85 },
  C130: { len: 29.8, span: 40.4, d: 4.3, sweep: 0, root: 4.9, tip: 2.7, wx: 0.44, eng: [0.27, 0.53], fin: 6.5, kind: 'cargo', mil: true, prop: 2.05 },
  C172: { len: 8.3, span: 11, d: 1.15, sweep: 0, root: 1.6, tip: 1.2, wx: 0.3, kind: 'high', fin: 1.6 },
  C208: { len: 11.5, span: 15.9, d: 1.6, sweep: 0, root: 1.98, tip: 1.3, wx: 0.33, kind: 'high', fin: 2.2, turbo: true },
  P28A: { len: 7.3, span: 10.7, d: 1.15, sweep: 0, root: 1.6, tip: 1.6, wx: 0.32, kind: 'low', fin: 1.3 },
  DA42: { len: 8.6, span: 13.5, d: 1.2, sweep: 2, root: 1.6, tip: 0.9, wx: 0.36, kind: 'twin', fin: 1.6, ttail: true },
  BE20: { len: 13.3, span: 16.6, d: 1.6, sweep: 2, root: 2.2, tip: 1.2, wx: 0.38, kind: 'twin', fin: 2.4, ttail: true },
};
function liveryTex(cs, cfg) {
  const L = LIV[/^HZ/.test(cs) ? 'HZ' : cs.slice(0, 3)] || ['#4a6b8a', '#9fb3c4'];
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d');
  const U = (u) => u * c.width, V = (v) => (1 - v) * c.height;       // u around the fuselage, v from tail (0) to nose (1)
  g.fillStyle = cfg.mil ? '#a7adb4' : '#f5f6f4'; g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = cfg.mil ? '#959ba2' : '#c9ccd0'; g.fillRect(U(0.08), 0, U(0.34), c.height);  // belly
  for (const side of cfg.mil ? [] : [0.5, 0.0, 1.0]) {                                // cheat line under the windows on both sides
    g.fillStyle = L[0]; g.fillRect(U(side - 0.035), V(0.97), U(0.03), V(0.0) - V(0.97));
    g.fillStyle = L[1]; g.fillRect(U(side - 0.05), V(0.97), U(0.012), V(0.0) - V(0.97));
  }
  if (cfg.kind === 'jet') {
    g.fillStyle = '#1d2229';
    for (const side of [0.545, 0.955]) for (let v = 0.16; v < 0.86; v += cfg.len > 50 ? 0.008 : 0.016) g.fillRect(U(side - 0.006), V(v + 0.004), U(0.012), V(0) - V(0.006));
    for (const side of [0.545, 0.955]) for (let v = 0.12; v < 0.86; v += 0.24) g.fillRect(U(side - 0.012), V(v + 0.012), U(0.024), V(0) - V(0.018)); // doors
  }
  // cockpit glazing
  g.fillStyle = '#141a21';
  for (const side of [0.56, 0.94]) { g.beginPath(); g.moveTo(U(side - 0.03), V(0.952)); g.lineTo(U(side + 0.03), V(0.952)); g.lineTo(U(side + 0.045), V(0.968)); g.lineTo(U(side - 0.015), V(0.972)); g.closePath(); g.fill(); }
  g.fillRect(U(0.7), V(0.966), U(0.1), V(0) - V(0.012));
  const tex = new THREE.CanvasTexture(c); tex.anisotropy = 8; tex.colorSpace = THREE.SRGBColorSpace; return tex;
}
function fuselage(cfg, tex) {
  const L = cfg.len, R = cfg.d / 2, pts = [];
  const N = 48;
  for (let i = 0; i <= N; i++) {
    const t = i / N; // 0 tail .. 1 nose
    let r;
    if (t < 0.22) r = R * (0.12 + 0.88 * Math.pow(t / 0.22, 0.7));              // tail cone
    else if (t > (cfg.kind === 'jet' || cfg.kind === 'cargo' ? 0.9 : 0.8)) { const big = cfg.kind === 'jet' || cfg.kind === 'cargo'; const k = (t - (big ? 0.9 : 0.8)) / (big ? 0.1 : 0.2); r = R * Math.sqrt(Math.max(0, 1 - k * k)) * (big ? 1 : 0.9); if (!big) r = Math.max(r, R * 0.35 * (1 - k)); }
    else r = R;
    pts.push(new THREE.Vector2(Math.max(0.001, r), (t - 0.5) * L));
  }
  const geo = new THREE.LatheGeometry(pts, 28); geo.rotateZ(-Math.PI / 2);
  // raise the tail cone (upswept rear fuselage)
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i); const t = x / L + 0.5; if (t < 0.25) pos.setY(i, pos.getY(i) + R * 0.55 * Math.pow(1 - t / 0.25, 1.6)); }
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45, metalness: 0.15 }));
}
function planform(semi, root, tip, sweepDeg, thick, mat) {
  // wing panel in the X (chord, + forward) / Z (span) plane
  const off = Math.tan(sweepDeg * Math.PI / 180) * semi;
  const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(-off, semi); sh.lineTo(-off - tip, semi); sh.lineTo(-root, 0); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: thick, bevelEnabled: true, bevelThickness: thick * 0.4, bevelSize: Math.min(tip, root) * 0.08, bevelSegments: 2 });
  geo.rotateX(Math.PI / 2); geo.translate(0, thick / 2, 0);
  return new THREE.Mesh(geo, mat);
}
function makeModel(a) {
  const ALIAS_T = { B747: 'B744', B74F: 'B744', B748: 'B744', A340: 'A343', A346: 'A343', C30J: 'C130', C17: 'C130' };
  const cfg = TYPES[a.type] || TYPES[ALIAS_T[a.type]] || (a.wake === 'H' ? TYPES.B77W : a.wake === 'L' ? TYPES.C172 : TYPES.A320);
  const L = cfg.len, R = cfg.d / 2, semi = cfg.span / 2;
  const liv = LIV[/^HZ/.test(a.cs) ? 'HZ' : a.cs.slice(0, 3)] || ['#4a6b8a', '#9fb3c4'];
  const white = new THREE.MeshStandardMaterial({ color: cfg.mil ? '#a7adb4' : '#eef0ee', roughness: 0.5, metalness: 0.2, side: THREE.DoubleSide });
  const metal = new THREE.MeshStandardMaterial({ color: '#b8bdc2', roughness: 0.35, metalness: 0.6, side: THREE.DoubleSide });
  const dark = new THREE.MeshStandardMaterial({ color: '#22262b', roughness: 0.6 });
  const tailM = new THREE.MeshStandardMaterial({ color: liv[0], roughness: 0.45, metalness: 0.15, side: THREE.DoubleSide });
  const g = new THREE.Group();
  g.add(fuselage(cfg, liveryTex(a.cs, cfg)));
  // wings
  const wx = L * (0.5 - cfg.wx) + cfg.root * 0.5;            // leading edge of the root (x, from the centre)
  const high = cfg.kind === 'high' || cfg.kind === 'cargo';
  const wy = high ? R * 0.95 : -R * 0.55;
  const thick = Math.max(0.12, cfg.root * 0.07);
  for (const sgn of [1, -1]) {
    const w = planform(semi - R * 0.6, cfg.root, cfg.tip, cfg.sweep, thick, cfg.kind === 'jet' ? metal : white);
    w.position.set(wx, wy, sgn * R * 0.6); if (sgn < 0) w.scale.z = -1;
    w.rotation.x = sgn * (cfg.kind === 'cargo' ? 0.0 : high ? 0.02 : cfg.kind === 'jet' ? -0.09 : -0.06);     // dihedral
    g.add(w);
    if (cfg.kind === 'jet') { // winglet
      const off = Math.tan(cfg.sweep * Math.PI / 180) * (semi - R * 0.6);
      const wl = new THREE.Mesh(new THREE.BoxGeometry(cfg.tip * 0.9, cfg.span * 0.04, 0.12), tailM); wl.position.set(wx - off - cfg.tip * 0.5, wy + Math.sin(0.09) * semi + cfg.span * 0.02, sgn * (semi - 0.05)); wl.rotation.z = 0.35; g.add(wl);
      // engines
      for (const f of cfg.eng) {
        const ez = sgn * semi * f; const ex = wx - Math.tan(cfg.sweep * Math.PI / 180) * (semi * f) + cfg.root * 0.35 * (cfg.big || 1);
        const er = R * 0.42 * (cfg.big || 1), el = cfg.root * 0.62 * (cfg.big || 1);
        const nac = new THREE.Mesh(new THREE.CylinderGeometry(er, er * 0.82, el, 20, 1, true), white); nac.rotation.z = Math.PI / 2; nac.position.set(ex, wy - er * 1.05 + Math.sin(0.09) * semi * f, ez); g.add(nac);
        const fan = new THREE.Mesh(new THREE.CircleGeometry(er * 0.92, 20), dark); fan.rotation.y = Math.PI / 2; fan.position.set(ex + el / 2 - 0.05, nac.position.y, ez); g.add(fan);
        const cone = new THREE.Mesh(new THREE.ConeGeometry(er * 0.55, el * 0.35, 16), metal); cone.rotation.z = Math.PI / 2; cone.position.set(ex - el / 2 - el * 0.12, nac.position.y, ez); g.add(cone);
        const lip = new THREE.Mesh(new THREE.TorusGeometry(er * 0.95, er * 0.07, 8, 24), metal); lip.rotation.y = Math.PI / 2; lip.position.set(ex + el / 2, nac.position.y, ez); g.add(lip);
        const py = new THREE.Mesh(new THREE.BoxGeometry(el * 0.7, er * 0.9, 0.25), white); py.position.set(ex - el * 0.1, nac.position.y + er * 0.9, ez); g.add(py);
      }
    }
    if (cfg.kind === 'twin') { // turboprop / piston twin nacelles
      const ez = sgn * semi * 0.33, ex = wx + cfg.root * 0.25;
      const nac = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.32, R * 0.22, cfg.root * 1.6, 14), white); nac.rotation.z = Math.PI / 2; nac.position.set(ex, wy, ez); g.add(nac);
      const disc = new THREE.Mesh(new THREE.CircleGeometry(cfg.span * 0.11, 24), new THREE.MeshBasicMaterial({ color: '#333', transparent: true, opacity: 0.25, side: THREE.DoubleSide })); disc.rotation.y = Math.PI / 2; disc.position.set(ex + cfg.root * 0.82, wy, ez); disc.userData.prop = true; g.add(disc);
    }
    if (cfg.kind === 'cargo') { // four turboprops (C-130)
      for (const f of cfg.eng) {
        const ez = sgn * semi * f, ex = wx + cfg.root * 0.15;
        const nac = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.2, R * 0.16, cfg.root * 1.5, 14), white); nac.rotation.z = Math.PI / 2; nac.position.set(ex, wy - R * 0.12, ez); g.add(nac);
        const disc = new THREE.Mesh(new THREE.CircleGeometry(cfg.prop, 28), new THREE.MeshBasicMaterial({ color: '#2a2a2a', transparent: true, opacity: 0.28, side: THREE.DoubleSide })); disc.rotation.y = Math.PI / 2; disc.position.set(ex + cfg.root * 0.78, wy - R * 0.12, ez); g.add(disc);
        const sp = new THREE.Mesh(new THREE.ConeGeometry(R * 0.12, R * 0.3, 12), dark); sp.rotation.z = -Math.PI / 2; sp.position.set(ex + cfg.root * 0.82, wy - R * 0.12, ez); g.add(sp);
      }
    }
    if (high && cfg.kind !== 'cargo') { // wing strut
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, Math.hypot(semi * 0.55, R * 1.6), 6), metal);
      st.position.set(wx - cfg.root * 0.4, 0, sgn * (semi * 0.3)); st.rotation.x = sgn * Math.atan2(semi * 0.55, R * 1.6); g.add(st);
    }
  }
  if (cfg.hump) {
    const hump = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 16), new THREE.MeshStandardMaterial({ map: liveryTex(a.cs, cfg), roughness: 0.45, metalness: 0.15 }));
    hump.scale.set(L * 0.17, R * 0.62, R * 0.78); hump.position.set(L * 0.26, R * 0.62, 0); g.add(hump);
    const uw = new THREE.MeshStandardMaterial({ color: '#1d2229' });
    for (const sgn of [1, -1]) for (let i = 0; i < 9; i++) { const w = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.45, 0.05), uw); const x = L * 0.16 + i * 1.6; const t = (x - L * 0.26) / (L * 0.17); w.position.set(x, R * 0.62 + R * 0.62 * Math.sqrt(Math.max(0, 1 - t * t)) * 0.55, sgn * R * 0.78 * Math.sqrt(Math.max(0.05, 1 - t * t)) * 0.83); g.add(w); }
  }
  if (cfg.kind === 'cargo') for (const sgn of [1, -1]) { const sp = new THREE.Mesh(new THREE.CapsuleGeometry(R * 0.28, L * 0.25, 4, 12), white); sp.rotation.z = Math.PI / 2; sp.position.set(-L * 0.02, -R * 0.72, sgn * R * 0.92); g.add(sp); }
  // horizontal stabiliser and fin
  const hs = cfg.span * (cfg.kind === 'jet' ? 0.18 : 0.17), hr = cfg.root * (cfg.kind === 'jet' ? 0.6 : 0.7);
  const hy = cfg.ttail ? R + cfg.fin * 0.95 : R * 0.35 + (cfg.kind === 'jet' ? R * 0.35 : 0);
  for (const sgn of [1, -1]) { const h = planform(hs, hr, hr * 0.45, cfg.sweep ? cfg.sweep + 4 : 3, Math.max(0.08, hr * 0.06), cfg.kind === 'jet' ? metal : white); h.position.set(-L * 0.5 + hr * 1.15, hy, sgn * 0.01); if (sgn < 0) h.scale.z = -1; h.rotation.x = sgn * -0.08; g.add(h); }
  const fr = cfg.root * (cfg.kind === 'jet' ? 0.95 : 0.9);
  const fs = new THREE.Shape(); const fo = Math.tan((cfg.sweep ? cfg.sweep + 12 : 25) * Math.PI / 180) * cfg.fin;
  fs.moveTo(0, 0); fs.lineTo(-fo, cfg.fin); fs.lineTo(-fo - fr * 0.45, cfg.fin); fs.lineTo(-fr, 0); fs.closePath();
  const fg = new THREE.ExtrudeGeometry(fs, { depth: Math.max(0.1, fr * 0.05), bevelEnabled: false }); fg.translate(0, 0, -Math.max(0.1, fr * 0.05) / 2);
  const fin = new THREE.Mesh(fg, tailM); fin.position.set(-L * 0.5 + fr * 1.05, R * 0.55, 0); g.add(fin);
  // propeller for single-engine aircraft
  if (cfg.kind === 'high' || cfg.kind === 'low') { const disc = new THREE.Mesh(new THREE.CircleGeometry(cfg.turbo ? 1.35 : 0.95, 24), new THREE.MeshBasicMaterial({ color: '#333', transparent: true, opacity: 0.25, side: THREE.DoubleSide })); disc.rotation.y = Math.PI / 2; disc.position.set(L * 0.5 + 0.1, 0, 0); g.add(disc); const sp = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.4, 12), tailM); sp.rotation.z = -Math.PI / 2; sp.position.set(L * 0.5 + 0.2, 0, 0); g.add(sp); }
  // landing gear
  const gearH = cfg.kind === 'jet' ? R * 0.75 + (cfg.big ? 0.6 : 0.4) : cfg.kind === 'cargo' ? 0.5 : 0.7;
  const gear = new THREE.Group(); const tyre = new THREE.MeshStandardMaterial({ color: '#111', roughness: 0.9 });
  const wheel = (x, z, n) => { const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.1 * (cfg.big || 1), 0.1, gearH, 6), metal); leg.position.set(x, -R - gearH / 2 + 0.3, z); gear.add(leg); for (let i = 0; i < n; i++) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.45 * (cfg.kind === 'jet' ? (cfg.big || 1) : 0.6), 0.45 * (cfg.kind === 'jet' ? (cfg.big || 1) : 0.6), 0.35, 14), tyre); w.rotation.x = Math.PI / 2; w.position.set(x + (i - (n - 1) / 2) * 1.3, -R - gearH + 0.3, z); gear.add(w); } };
  wheel(L * 0.38, 0, 1); const mz = cfg.kind === 'cargo' ? R * 0.92 : cfg.kind === 'high' ? semi * 0.18 : Math.max(R * 0.9, semi * 0.16); wheel(wx - cfg.root * 0.6, mz, cfg.big ? 3 : 1); wheel(wx - cfg.root * 0.6, -mz, cfg.big ? 3 : 1);
  g.add(gear);
  // lights: navigation (red left, green right), white strobes, red beacon
  const lamp = (c, x, y, z, r) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x, y, z); g.add(m); return m; };
  const tipX = wx - Math.tan(cfg.sweep * Math.PI / 180) * semi - cfg.tip * 0.5;
  const sz = Math.max(0.15, cfg.span * 0.006);
  lamp('#ff2a2a', tipX, wy + (cfg.kind === 'jet' ? Math.sin(0.09) * semi : 0), -semi, sz);  // left (port) = -Z side when nose is +X
  lamp('#2aff5a', tipX, wy + (cfg.kind === 'jet' ? Math.sin(0.09) * semi : 0), semi, sz);
  const strobes = [lamp('#ffffff', tipX - 0.3, wy + (cfg.kind === 'jet' ? Math.sin(0.09) * semi : 0), -semi + 0.1, sz * 1.2), lamp('#ffffff', tipX - 0.3, wy + (cfg.kind === 'jet' ? Math.sin(0.09) * semi : 0), semi - 0.1, sz * 1.2)];
  const beacon = lamp('#ff3020', 0, R + sz, 0, sz * 1.3);
  const sh = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.3, depthWrite: false }));
  sh.rotation.x = -Math.PI / 2; sh.scale.set(L * 0.5, cfg.span * 0.42, 1); scene.add(sh);
  g.userData = { lift: R + gearH - 0.3, span: cfg.span, shadow: sh, gear, strobes, beacon, len: L };
  g.traverse((o) => { if (o.isMesh) o.castShadow = false; });
  scene.add(g); return g;
}

/* ---------------- frame ---------------- */
function size() {
  const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
  if (renderer.domElement.width !== Math.floor(w * renderer.getPixelRatio()) || renderer.domElement.height !== Math.floor(h * renderer.getPixelRatio())) {
    renderer.setSize(w, h, false); renderer.domElement.style.width = w + 'px'; renderer.domElement.style.height = h + 'px';
    const dpr = Math.min(2, window.devicePixelRatio || 1); overlay.width = w * dpr; overlay.height = h * dpr; overlay.style.width = w + 'px'; overlay.style.height = h + 'px';
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
}
const proj = [];
function frame() {
  if (!active || !built) return;
  size();
  const list = API.aircraft(); const seen = new Set();
  for (const a of list) {
    seen.add(a.cs);
    let m = models.get(a.cs); if (!m) { m = makeModel(a); models.set(a.cs, m); }
    const agl = Math.max(0, (a.alt - G.ELEV) * FT);
    m.position.copy(P(a.x, a.y, agl + m.userData.lift));
    const v = API.vec(a.hdg); m.rotation.set(0, Math.atan2(v.y, v.x), 0, 'YXZ');
    const prev = lastAlt.get(a.cs); lastAlt.set(a.cs, a.alt);
    const vs = prev === undefined ? 0 : a.alt - prev; m.rotateZ(Math.max(-0.08, Math.min(0.2, vs * 0.04)) * (a.ground ? 0 : 1));
    if (a.st === 'roll' && a.spd > 120) m.rotateZ(0.08);
    const u = m.userData, tt = performance.now() / 1000;
    u.gear.visible = a.ground || agl < 450;
    u.beacon.visible = a.st !== 'parked' && a.st !== 'stand' && (tt * 1.1 + m.id) % 1 < 0.15;
    const strobeOn = !a.ground || a.st === 'roll' || a.st === 'lu' ? (tt + m.id * 0.37) % 1.2 < 0.06 : false;
    u.strobes.forEach((x) => { x.visible = strobeOn; });
    const sh = m.userData.shadow; sh.visible = agl < 300; sh.position.set(m.position.x, 0.55, m.position.z); sh.rotation.z = m.rotation.y; sh.material.opacity = 0.28 * Math.max(0, 1 - agl / 300);
  }
  for (const [cs, m] of models) if (!seen.has(cs)) { scene.remove(m); scene.remove(m.userData.shadow); models.delete(cs); lastAlt.delete(cs); }
  // camera
  if (follow) { const s = list.find((a) => a.sel); if (s) { const t = P(s.x, s.y, Math.max(0, (s.alt - G.ELEV) * FT)); const dx = t.x - TOWER.x, dz = t.z + TOWER.y; yaw = Math.atan2(-dx, -dz); pitch = Math.atan2(t.y - TOWER.h, Math.hypot(dx, dz)); } }
  camera.position.copy(P(TOWER.x, TOWER.y, TOWER.h)); camera.rotation.set(pitch, yaw, 0, 'YXZ');
  if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); }
  renderer.render(scene, camera);
  // labels
  const dpr = overlay.width / Math.max(1, host.clientWidth); const W = host.clientWidth, H = host.clientHeight;
  octx.setTransform(dpr, 0, 0, dpr, 0, 0); octx.clearRect(0, 0, W, H); proj.length = 0;
  labels = API.labels();
  for (const a of list) {
    const m = models.get(a.cs); if (!m) continue;
    const p = m.position.clone(); p.y += m.userData.span * 0.35; p.project(camera);
    if (p.z > 1 || p.x < -1.1 || p.x > 1.1 || p.y < -1.1 || p.y > 1.1) continue;
    const sx = (p.x + 1) / 2 * W, sy = (1 - p.y) / 2 * H; proj.push({ cs: a.cs, x: sx, y: sy });
    if (!labels && !a.sel) continue;
    const col = a.sel ? '#ffd24a' : a.emer || a.rcf ? '#ff5d4f' : a.freq === 'GND' ? '#5be37d' : a.freq === 'TWR' ? '#4fc3ff' : '#c9d3dc';
    const l2 = a.ground ? `${a.type} ${a.st === 'disabled' ? 'DISABLED' : a.st.toUpperCase()}` : `${(a.emer || (a.rcf ? '7600' : ''))} ${String(Math.round(a.alt / 100)).padStart(3, '0')} ${Math.round(a.spd)}kt`.trim();
    octx.font = '600 12px ui-monospace,Menlo,Consolas,monospace';
    const w = Math.max(octx.measureText(a.cs).width, octx.measureText(l2).width) + 10;
    octx.strokeStyle = col; octx.lineWidth = 1; octx.beginPath(); octx.moveTo(sx, sy); octx.lineTo(sx + 10, sy - 14); octx.stroke();
    octx.fillStyle = '#0b1716cc'; octx.fillRect(sx + 10, sy - 42, w, 30);
    octx.fillStyle = col; octx.fillText(a.cs, sx + 15, sy - 29); octx.fillStyle = '#d6e6e2'; octx.font = '11px ui-monospace,Menlo,Consolas,monospace'; octx.fillText(l2, sx + 15, sy - 16);
    if (a.req) { octx.strokeStyle = '#ffd24a'; octx.strokeRect(sx + 9, sy - 43, w + 2, 32); }
  }
  // heading / zoom read-out
  const hdg = ((-yaw * 180 / Math.PI) + 102 - 90 + 720) % 360;
  octx.fillStyle = '#0b1716aa'; octx.fillRect(W / 2 - 70, 6, 140, 20); octx.fillStyle = '#e6edea'; octx.font = '12px ui-monospace,Menlo,Consolas,monospace'; octx.textAlign = 'center';
  octx.fillText(`HDG ${String(Math.round(hdg) % 360).padStart(3, '0')}° · ×${(50 / fov).toFixed(1)}`, W / 2, 20); octx.textAlign = 'left';
}

/* ---------------- controls ---------------- */
function controls() {
  const ptrs = new Map(); let drag = null, pinch = null, moved = false;
  const el = overlay;
  el.addEventListener('pointerdown', (e) => { el.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.offsetX, y: e.offsetY }); moved = false; if (ptrs.size === 1) drag = { x: e.offsetX, y: e.offsetY, yaw, pitch }; else if (ptrs.size === 2) { const [p, q] = [...ptrs.values()]; pinch = { d: Math.hypot(p.x - q.x, p.y - q.y), fov }; drag = null; } });
  el.addEventListener('pointermove', (e) => { if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, { x: e.offsetX, y: e.offsetY });
    if (pinch && ptrs.size === 2) { const [p, q] = [...ptrs.values()]; fov = Math.max(4, Math.min(75, pinch.fov * pinch.d / Math.max(10, Math.hypot(p.x - q.x, p.y - q.y)))); moved = true; }
    else if (drag) { const dx = e.offsetX - drag.x, dy = e.offsetY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) { moved = true; follow = false; setFollowBtn(); } const k = (fov * Math.PI / 180) / Math.max(200, host.clientHeight); yaw = drag.yaw + dx * k; pitch = Math.max(-1.2, Math.min(0.9, drag.pitch + dy * k)); } });
  el.addEventListener('pointerup', (e) => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = null;
    if (!moved) { let best = null, bd = 40; for (const p of proj) { const d = Math.hypot(p.x - e.offsetX, p.y - e.offsetY); if (d < bd) { bd = d; best = p; } } API.select(best ? best.cs : null); }
    drag = null; });
  el.addEventListener('wheel', (e) => { e.preventDefault(); fov = Math.max(4, Math.min(75, fov * (e.deltaY < 0 ? 1 / 1.15 : 1.15))); }, { passive: false });
}
let followBtn;
function setFollowBtn() { if (followBtn) followBtn.style.borderColor = follow ? '#ffd24a' : ''; }
function buildUi() {
  ui = document.createElement('div'); ui.className = 'v3dui';
  const b = (t, fn) => { const x = document.createElement('button'); x.textContent = t; x.onclick = fn; ui.appendChild(x); return x; };
  const ops = () => (API.ex && API.ex.ops === '10' ? '10' : '28');
  b('RUNWAYS', () => { follow = false; setFollowBtn(); fov = 62; lookAt(-70, 250); });
  b('FINAL', () => { follow = false; setFollowBtn(); fov = 18; if (ops() === '28') lookAt(G.HALF + 7000, 0, 300); else lookAt(-G.HALF - 7000, 0, 300); });
  b('DEP END', () => { follow = false; setFollowBtn(); fov = 30; if (ops() === '28') lookAt(G.HALF, G.RY.N); else lookAt(-G.HALF, G.RY.N); });
  b('APRON', () => { follow = false; setFollowBtn(); fov = 55; lookAt(900, 1050); });
  followBtn = b('FOLLOW', () => { follow = !follow; setFollowBtn(); if (follow) fov = Math.min(fov, 20); });
  b('🔭 +', () => { fov = Math.max(4, fov / 1.4); });
  b('−', () => { fov = Math.min(75, fov * 1.4); });
  host.appendChild(ui);
}

function show(el) {
  host = el; host.innerHTML = '';
  if (!renderer) {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', logarithmicDepthBuffer: true });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    camera = new THREE.PerspectiveCamera(fov, 1, 1, 60000);
    overlay = document.createElement('canvas'); octx = overlay.getContext('2d');
    overlay.style.position = 'absolute'; overlay.style.left = '0'; overlay.style.top = '0'; overlay.style.touchAction = 'none';
    build(); lookAt(-70, 250); controls();
  }
  host.appendChild(renderer.domElement); host.appendChild(overlay); buildUi();
  active = true; size();
}
function hide() { active = false; }

window.TWR3D = { show, hide, frame };
