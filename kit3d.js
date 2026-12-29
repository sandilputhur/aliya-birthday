/* A small workshop for 3D models. Everything 3D on this page is modelled in code with these tools:
   simple shapes, soft clay (blob), painted pictures (paint), and a Kit that glues many parts into a few meshes. */
const KIT = (() => {
  const T = window.THREE, PI = Math.PI, TAU = PI * 2;
  if (!T) return null;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  const rnd = n => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
  const times = (n, f) => Array.from({ length: n }, (_, i) => f(i));

  /* ---- shapes ---- */
  function box(w, h, d, r = 2, s = 2) { // a box with soft edges
    r = Math.min(r, w / 2, h / 2, d / 2); if (r <= .01) return new T.BoxGeometry(w, h, d);
    const n = s * 2 + 1, g = new T.BoxGeometry(1, 1, 1, n, n, n), P = g.attributes.position, N = g.attributes.normal, q = .5 / n, H = [w / 2 - r, h / 2 - r, d / 2 - r];
    for (let i = 0; i < P.count; i++) { const p = [P.getX(i), P.getY(i), P.getZ(i)], m = p.map(v => v - Math.sign(v) * q), l = Math.hypot(...m) || 1; for (let k = 0; k < 3; k++) { m[k] /= l; p[k] = H[k] * Math.sign(p[k]) + m[k] * r; } P.setXYZ(i, ...p); N.setXYZ(i, ...m); }
    return g;
  }
  const ball = (r = 1, a = 24, b = 16) => new T.SphereGeometry(r, a, b);
  const cyl = (r0, r1, h, n = 24, open = false) => new T.CylinderGeometry(r1, r0, h, n, 1, open); // r0 at the bottom, r1 at the top
  const cone = (r, h, n = 24) => new T.ConeGeometry(r, h, n);
  const caps = (r, h, n = 14) => new T.CapsuleGeometry(r, h, 6, n);
  const ring = (R, r, a = 32, b = 10, arc = TAU) => new T.TorusGeometry(R, r, b, a, arc);
  const lathe = (pts, n = 32, a = 0, len = TAU) => new T.LatheGeometry(pts.map(p => new T.Vector2(...p)), n, a, len);
  const tube = (pts, r, n = 24, m = 8, close = false) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p)), close), n, r, m, close);
  function rod(a, b, r, r1 = r, n = 10) { const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A), g = new T.CylinderGeometry(r1, r, d.length(), n); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize())); g.translate(...A.add(B).multiplyScalar(.5).toArray()); return g; }
  function plate(pts, d = 4, bevel = 0, holes = []) { // a flat outline with thickness, centred on z
    const S = new T.Shape(pts.map(p => new T.Vector2(...p))); for (const h of holes) S.holes.push(new T.Path(h.map(p => new T.Vector2(...p))));
    const g = new T.ExtrudeGeometry(S, { depth: d, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 10 }); g.translate(0, 0, -d / 2); return g;
  }
  function star(n, R, r, d = 3, bevel = .8) { return plate(times(n * 2, i => { const a = PI / 2 + i * PI / n, q = i % 2 ? r : R; return [Math.cos(a) * q, Math.sin(a) * q]; }), d, bevel); }
  // a sheet given by a function of u,v (0..1)
  function sheet(f, nu = 16, nv = 16) {
    const p = [], uv = [], ix = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { p.push(...f(i / nu, j / nv)); uv.push(i / nu, j / nv); if (i < nu && j < nv) { const a = j * (nu + 1) + i; ix.push(a, a + 1, a + nu + 1, a + 1, a + nu + 2, a + nu + 1); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
  }

  /* ---- clay: balls and sausages that melt into each other ----
     ['s',x,y,z,r]  ['e',x,y,z,rx,ry,rz]  ['c',x,y,z,x2,y2,z2,r,r2] */
  function blob(parts, k = 6, n = 34) {
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], grow = (p, r) => p.forEach((v, i) => { const q = Array.isArray(r) ? r[i] : r; lo[i] = Math.min(lo[i], v - q); hi[i] = Math.max(hi[i], v + q); });
    for (const p of parts) p[0] === 's' ? grow(p.slice(1, 4), p[4]) : p[0] === 'e' ? grow(p.slice(1, 4), p.slice(4, 7)) : (grow(p.slice(1, 4), p[7]), grow(p.slice(4, 7), p[8] ?? p[7]));
    const size = Math.max(...hi.map((v, i) => v - lo[i])), h = size / n; for (let i = 0; i < 3; i++) { lo[i] -= h * 2.2 + k * .3; hi[i] += h * 2.2 + k * .3; }
    const D = hi.map((v, i) => Math.ceil((v - lo[i]) / h) + 1), [X, Y, Z] = D;
    const f = (x, y, z) => { let d = 1e9; for (const p of parts) { let e; const a = x - p[1], b = y - p[2], c = z - p[3]; if (p[0] === 's') e = Math.sqrt(a * a + b * b + c * c) - p[4]; else if (p[0] === 'e') { const u = a / p[4], v = b / p[5], w = c / p[6], q = Math.sqrt(u * u + v * v + w * w), g = Math.sqrt(u * u / (p[4] * p[4]) + v * v / (p[5] * p[5]) + w * w / (p[6] * p[6])); e = g < 1e-6 ? -Math.min(p[4], p[5], p[6]) : q * (q - 1) / g; } else { const A = p[4] - p[1], B = p[5] - p[2], C = p[6] - p[3], t = clamp((a * A + b * B + c * C) / (A * A + B * B + C * C || 1), 0, 1), u = a - A * t, v = b - B * t, w = c - C * t; e = Math.sqrt(u * u + v * v + w * w) - lerp(p[7], p[8] ?? p[7], t); } if (d > 1e8) d = e; else { const m = Math.max(k - Math.abs(d - e), 0) / (k || 1); d = Math.min(d, e) - m * m * k * .25; } } return d; };
    const V = new Float32Array(X * Y * Z), at = (x, y, z) => x + X * (y + Y * z); for (let z = 0; z < Z; z++) for (let y = 0; y < Y; y++) for (let x = 0; x < X; x++) V[at(x, y, z)] = f(lo[0] + x * h, lo[1] + y * h, lo[2] + z * h);
    const id = new Int32Array(X * Y * Z).fill(-1), pos = [], nor = [], ix = [], E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]];
    for (let z = 0; z < Z - 1; z++) for (let y = 0; y < Y - 1; y++) for (let x = 0; x < X - 1; x++) {
      const c = []; let m = 0; for (let i = 0; i < 8; i++) { c[i] = V[at(x + (i & 1), y + (i >> 1 & 1), z + (i >> 2))]; if (c[i] < 0) m++; } if (!m || m === 8) continue;
      let a = 0, b = 0, d = 0, q = 0; for (const [i, j] of E) if ((c[i] < 0) !== (c[j] < 0)) { const t = c[i] / (c[i] - c[j]); a += lerp(i & 1, j & 1, t); b += lerp(i >> 1 & 1, j >> 1 & 1, t); d += lerp(i >> 2, j >> 2, t); q++; }
      const p = [lo[0] + (x + a / q) * h, lo[1] + (y + b / q) * h, lo[2] + (z + d / q) * h], e = h * .4, g = [f(p[0] + e, p[1], p[2]) - f(p[0] - e, p[1], p[2]), f(p[0], p[1] + e, p[2]) - f(p[0], p[1] - e, p[2]), f(p[0], p[1], p[2] + e) - f(p[0], p[1], p[2] - e)], l = Math.hypot(...g) || 1, o = f(...p); id[at(x, y, z)] = pos.length / 3; for (let i = 0; i < 3; i++) { nor.push(g[i] / l); pos.push(p[i] - g[i] / l * clamp(o, -h, h)); }
    }
    const S = [1, X, X * Y]; for (let z = 1; z < Z - 1; z++) for (let y = 1; y < Y - 1; y++) for (let x = 1; x < X - 1; x++) { const o = at(x, y, z), i0 = V[o] < 0; for (let a = 0; a < 3; a++) { if (i0 === (V[o + S[a]] < 0)) continue; const b = S[(a + 1) % 3], c = S[(a + 2) % 3], q = [id[o], id[o - b], id[o - b - c], id[o - c]]; if (q.some(v => v < 0)) continue; i0 ? ix.push(q[0], q[1], q[2], q[0], q[2], q[3]) : ix.push(q[0], q[2], q[1], q[0], q[3], q[2]); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); g.setIndex(ix); return g;
  }

  /* ---- paint: pictures drawn on a canvas ---- */
  function paint(w, h, draw, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; if (Array.isArray(rep)) t.repeat.set(...rep); } return t; }
  const FONT = (s, w = 800) => `${w} ${s}px "Baloo Chettan 2","Noto Sans Arabic",sans-serif`;

  /* ---- materials, shared by everything ---- */
  const std = o => new T.MeshStandardMaterial({ vertexColors: true, ...o });
  const MAT = {
    matte: std({ roughness: .86 }), soft: std({ roughness: .55 }), gloss: std({ roughness: .2, envMapIntensity: 1.1 }), metal: std({ roughness: .3, metalness: .85 }), chrome: std({ roughness: .12, metalness: 1 }),
    glass: std({ roughness: .06, metalness: .2, transparent: true, opacity: .32, depthWrite: false }), glow: new T.MeshBasicMaterial({ vertexColors: true }), leaf: std({ roughness: .8, side: T.DoubleSide }), cloth: std({ roughness: .9, side: T.DoubleSide }),
    toy: new T.MeshPhysicalMaterial({ vertexColors: true, roughness: .34, clearcoat: .7, clearcoatRoughness: .18 }), toyMetal: new T.MeshPhysicalMaterial({ vertexColors: true, roughness: .26, metalness: .75, clearcoat: .6, clearcoatRoughness: .15 })
  };
  const tmp = new T.Color(), M4 = new T.Matrix4(), N3 = new T.Matrix3(), v3 = new T.Vector3(), eul = new T.Euler(), qua = new T.Quaternion();
  function matrix({ p = [0, 0, 0], r = [0, 0, 0], s = 1 } = {}) { return new T.Matrix4().compose(new T.Vector3(...p), new T.Quaternion().setFromEuler(new T.Euler(...r)), Array.isArray(s) ? new T.Vector3(...s) : new T.Vector3(s, s, s)); }

  class Kit {
    constructor(plain = 'matte') { this.plain = plain; this.q = new Map(); this.extra = []; this.stack = [new T.Matrix4()]; }
    // everything added inside fn is moved, turned and scaled together
    at(o, fn) { this.stack.push(this.stack.at(-1).clone().multiply(matrix(o))); fn(this); this.stack.pop(); return this; }
    both(fn) { for (const s of [-1, 1]) fn(s, this); return this; }
    // colour: '#abc', ['#bottom', '#top'] for a soft fade, or a function (x, y, z) => '#abc' for spots and stripes
    add(g, col = '#fff', o = {}) {
      const m = o.m || this.plain, key = typeof m === 'string' ? m : m.uuid; let b = this.q.get(key); if (!b) this.q.set(key, b = { m: typeof m === 'string' ? MAT[m] : m, p: [], n: [], u: [], c: [], i: [], k: 0 });
      M4.copy(this.stack.at(-1)).multiply(matrix(o)); N3.getNormalMatrix(M4); const flip = M4.determinant() < 0, P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, two = Array.isArray(col), fn = typeof col === 'function'; let a, z, y0 = 0, y1 = 1;
      a = new T.Color(two ? col[0] : fn ? '#fff' : col); if (two) { z = new T.Color(col[1]); g.computeBoundingBox(); y0 = g.boundingBox.min.y; y1 = g.boundingBox.max.y; }
      const [ku, kv] = o.uv || [1, 1];
      for (let i = 0; i < P.count; i++) { v3.fromBufferAttribute(P, i); if (fn) a.set(col(v3.x, v3.y, v3.z)); const t = two ? (v3.y - y0) / (y1 - y0 || 1) : 0; v3.applyMatrix4(M4); b.p.push(v3.x, v3.y, v3.z); v3.fromBufferAttribute(N, i).applyMatrix3(N3).normalize(); b.n.push(v3.x, v3.y, v3.z); U ? b.u.push(U.getX(i) * ku, U.getY(i) * kv) : b.u.push(0, 0); tmp.copy(a); if (two) tmp.lerp(z, t); b.c.push(tmp.r, tmp.g, tmp.b); }
      const I = g.index, n = I ? I.count : P.count; for (let i = 0; i < n; i += 3) { const x = I ? I.getX(i) : i, y = I ? I.getX(i + 1) : i + 1, w = I ? I.getX(i + 2) : i + 2; flip ? b.i.push(b.k + x, b.k + w, b.k + y) : b.i.push(b.k + x, b.k + y, b.k + w); }
      b.k += P.count; g.dispose(); return this;
    }
    // a part with its own picture on it
    pic(g, tex, o = {}) { const m = tex.isMaterial ? tex : new T.MeshStandardMaterial({ map: tex, roughness: o.rough ?? .6, metalness: o.metal || 0, transparent: !!o.clear, alphaTest: o.cut || 0, side: o.two ? T.DoubleSide : T.FrontSide, polygonOffset: !!o.lay, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); if (tex.isMaterial) return this.add(g, '#fff', { ...o, m }); const x = new T.Mesh(g, m); x.applyMatrix4(new T.Matrix4().copy(this.stack.at(-1)).multiply(matrix(o))); x.castShadow = !o.clear; x.receiveShadow = true; this.extra.push(x); return this; }
    build(shadow = true) {
      const G = new T.Group(); for (const b of this.q.values()) { const g = new T.BufferGeometry(); for (const [n, a, s] of [['position', b.p, 3], ['normal', b.n, 3], ['uv', b.u, 2], ['color', b.c, 3]]) g.setAttribute(n, new T.Float32BufferAttribute(a, s)); g.setIndex(b.i); const m = new T.Mesh(g, b.m); m.castShadow = shadow && b.m !== MAT.glass && b.m !== MAT.glow; m.receiveShadow = shadow && b.m !== MAT.glow; G.add(m); }
      for (const e of this.extra) { if (!shadow) e.castShadow = e.receiveShadow = false; G.add(e); } return G;
    }
  }
  const kit = p => new Kit(p), make = (fn, p) => { const k = new Kit(p); fn(k); return k.build(); };

  /* letters with thickness: many thin copies, the last one in front */
  function word(txt, size, col, side, { d = 8, w = 0, weight = 800, line = '', x = 0 } = {}) {
    const c = document.createElement('canvas'), q = 2, X = c.getContext('2d'); X.font = FONT(size * q, weight); const W = Math.ceil(X.measureText(txt).width / q + size * .5), H = Math.ceil(size * 1.5); c.width = W * q; c.height = H * q;
    const mk = (f, l) => { const e = document.createElement('canvas'); e.width = c.width; e.height = c.height; const Y = e.getContext('2d'); Y.font = FONT(size * q, weight); Y.textAlign = 'center'; Y.textBaseline = 'middle'; Y.lineJoin = 'round'; if (l || line) { Y.strokeStyle = l || line; Y.lineWidth = size * q * .16; Y.strokeText(txt, W * q / 2, H * q * .56); } Y.fillStyle = f; Y.fillText(txt, W * q / 2, H * q * .56); const t = new T.CanvasTexture(e); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
    const G = new T.Group(), g = new T.PlaneGeometry(W, H), a = new T.MeshStandardMaterial({ map: mk(side, line && side), alphaTest: .4, roughness: .6, side: T.DoubleSide }), b = new T.MeshStandardMaterial({ map: mk(col), alphaTest: .4, roughness: .45 }), n = Math.max(2, Math.round(d / 1.4)); for (let i = 0; i < n; i++) { const m = new T.Mesh(g, a); m.position.z = -d + d * i / n; if (!i) m.castShadow = true; G.add(m); } const f = new T.Mesh(g, b); f.receiveShadow = true; G.add(f); if (w && W > w) G.scale.setScalar(w / W); G.userData.w = W; return G;
  }

  /* soft light from all around: a little painted studio */
  function studio(renderer, sky = '#bfe3f5', mid = '#fff3e2', floor = '#d9b98c') {
    const s = new T.Scene(), g = new T.SphereGeometry(50, 32, 24), P = g.attributes.position, c = []; const a = new T.Color(sky), b = new T.Color(mid), d = new T.Color(floor); for (let i = 0; i < P.count; i++) { const y = P.getY(i) / 50; tmp.copy(b); y > 0 ? tmp.lerp(a, smooth(y * 1.4)) : tmp.lerp(d, smooth(-y * 4)); c.push(tmp.r, tmp.g, tmp.b); } g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); s.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
    const lamp = (x, y, z, w, h, p) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(p, p, p * .96), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); }; lamp(-18, 24, 22, 18, 12, 7); lamp(26, 14, 12, 7, 20, 4); lamp(0, 32, -14, 26, 6, 3);
    const p = new T.PMREMGenerator(renderer), t = p.fromScene(s, .03).texture; p.dispose(); return t;
  }
  /* a small picture of a model, for menus and albums. The model is thrown away afterwards */
  let P = null;
  function snap(g, w = 200, h = 200, up = .2, near = .93) {
    if (!P) { const r = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }), s = new T.Scene(), l = new T.DirectionalLight('#fff', 2.4); r.setPixelRatio(1); r.toneMapping = T.NeutralToneMapping; s.environment = studio(r); s.environmentIntensity = .75; l.position.set(1, 1.6, 2); s.add(l); P = { r, s, c: new T.PerspectiveCamera(24, 1, 10, 4000) }; }
    const S = new T.Box3().setFromObject(g).getBoundingSphere(new T.Sphere()), d = S.radius / Math.sin(12 * PI / 180) * near; P.r.setSize(w, h, false); P.c.aspect = w / h; P.c.updateProjectionMatrix(); P.s.add(g); P.c.position.set(S.center.x + d * .3, S.center.y + d * up, S.center.z + d * .93); P.c.lookAt(S.center); P.r.render(P.s, P.c); P.s.remove(g); free(g); return P.r.domElement.toDataURL('image/png');
  }
  function free(o) { o.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.material && !Object.values(MAT).includes(m.material)) { if (m.material.map) m.material.map.dispose(); m.material.dispose(); } }); if (o.parent) o.parent.remove(o); }
  return { T, PI, TAU, clamp, lerp, smooth, rnd, times, box, ball, cyl, cone, caps, ring, lathe, tube, rod, plate, star, sheet, blob, paint, FONT, MAT, kit, make, Kit, matrix, word, studio, snap, free };
})();
