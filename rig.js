/* The drawings get volume here too: a soft height map of every layer catches the light, and each layer drops a shadow on the ones below. */
/* Brings the characters to life. Every layer from people.js becomes a soft mesh that is bent a little each frame:
   legs plant their feet on the ground, arms bend as curves, hair and cloth follow with their own weight. */
PEOPLE.person = (() => {
  const TAU = Math.PI * 2, RAD = Math.PI / 180, BOX = [-120, -110, 570, 690], GROUND = 546;
  const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  const THIGH = 90, SHIN = 80, UPPER = 48, FORE = 44;
  // near upper, near fore, far upper, far fore, head tilt, lean, near hand, far hand, open hands (near, far)
  const POSE = {
    rest: [9, -18, -9, -17, 0, 0, -6, -4, 0, 0], wave: [10, -20, -112, -42, -6, -2, -4, 6, 0, 1], cheer: [128, 24, -128, -24, -5, -1, 10, -10, 1, 1],
    basket: [-14, -72, 6, 38, 1, 0, 0, 0, 0, 0], cat: [16, -106, -12, 74, 6, 0, 0, 0, 0, 0], blow: [-26, -116, -22, -30, 8, 9, 8, 0, 1, 0], shy: [-22, -128, 12, 20, 8, 0, 14, 0, 0, 0],
    dine: [-6, -72, 4, -76, 2, 1, 6, 0, 0, 0], eat: [-80, -92, 4, -76, 4, 2, 4, 0, 0, 0],
    point: [10, -20, -96, -6, 3, 2, -4, 0, 0, 0], up: [12, -24, -118, -34, -8, -2, -4, 0, 0, 1], clap: [-34, -84, -22, -58, 3, 1, 10, 0, 1, 1], hip: [34, -92, -10, -18, 5, 0, 30, -4, 0, 0]
  };
  const HOLD = { basket: 1, cat: 1 };
  const spring = (a = 0) => ({ a, v: 0 }), push = (s, to, k, c, dt) => { s.v += ((to - s.a) * k - s.v * c) * dt; s.a += s.v * dt; return s.a; };
  // smooth curve through points; returns position and direction at u (0..n-1)
  function curve(P, u, out) { const n = P.length - 1, i = clamp(Math.floor(u), 0, n - 1), t = u - i, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(n, i + 2)]; for (let k = 0; k < 2; k++) { const m = (c[k] - a[k]) / 2, q = (d[k] - b[k]) / 2, A = 2 * b[k] - 2 * c[k] + m + q, B = 3 * (c[k] - b[k]) - 2 * m - q; out[k] = ((A * t + B) * t + m) * t + b[k]; out[k + 2] = (3 * A * t + 2 * B) * t + m; } const l = Math.hypot(out[2], out[3]) || 1; out[2] /= l; out[3] /= l; return out; }

  function person(el, who, still) {
    const her = who === 'girl', SC = her ? .6875 : .76875, calm = still ? 0 : 1, canvas = document.createElement('canvas'), shade = document.createElement('div');
    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true });
    canvas.style.cssText = `position:absolute;left:${(BOX[0] - 165) * SC}px;top:${(BOX[1] - GROUND) * SC}px;width:${BOX[2] * SC}px;height:${BOX[3] * SC}px;pointer-events:none`;
    shade.style.cssText = `position:absolute;left:${-88 * SC}px;top:${-12 * SC}px;width:${176 * SC}px;height:${24 * SC}px;border-radius:50%;background:radial-gradient(closest-side,#4a1230 0,#4a1230aa 45%,#4a123000 100%);opacity:.42;pointer-events:none`;
    const faceC = document.createElement('canvas'), fc = faceC.getContext('2d'), FQ = 3; faceC.width = PEOPLE.FBOX[2] * FQ; faceC.height = PEOPLE.FBOX[3] * FQ;
    let prog, loc, vbo, ibo, faceTex, flat, deep = false, cache = new Map(), body = null, wanted = '', texScale = 2.200, px = 0;
    function init() {
      const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
      prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec4 a;uniform vec4 b;uniform float m;uniform vec2 d;varying vec2 u;void main(){u=a.zw;vec2 p=vec2(165.+(a.x-165.)*m,a.y)+d;p=(p-b.xy)/b.zw*2.-1.;gl_Position=vec4(p.x,-p.y,0.,1.);}')); deep = !!gl.getExtension('OES_standard_derivatives'); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, deep ? `#extension GL_OES_standard_derivatives : enable
precision highp float;uniform sampler2D t,h;uniform vec3 c;uniform vec2 z;uniform float k,o;varying vec2 u;
float H(vec2 p){vec2 q=p*z-.5,f=fract(q),i=q-f,f2=f*f,f3=f2*f,w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f2+3.*f3)/6.,w3=f3/6.,w2=1.-w0-w1-w3,a=w0+w1,b=w2+w3,p0=(i-.5+w1/a)/z,p1=(i+1.5+w3/b)/z;return a.y*(a.x*texture2D(h,p0).a+b.x*texture2D(h,vec2(p1.x,p0.y)).a)+b.y*(a.x*texture2D(h,vec2(p0.x,p1.y)).a+b.x*texture2D(h,p1).a);}
void main(){if(o>0.){float a=smoothstep(.12,.95,H(u))*o;gl_FragColor=vec4(vec3(.22,.05,.15)*a,a);return;}vec4 q=texture2D(t,u);if(k<=0.){gl_FragColor=vec4(q.rgb*c,q.a);return;}
float e=H(u);vec2 g=vec2(dFdx(e),dFdy(e))*k;vec3 n=normalize(vec3(-g,1.));float d=dot(n,vec3(.457,.567,.686)),s=smoothstep(-.12,.66,d);vec3 r=q.rgb*c;r=mix(r*vec3(.60,.45,.60),r,s)*(1.+.26*max(0.,d-.686));r+=q.a*(vec3(1.,.95,.86)*pow(max(dot(n,vec3(.36,.50,.787)),0.),26.)*.13*c+vec3(.55,.75,1.)*pow(1.-max(n.z,0.),2.5)*.22*step(g.x,9.)*max(0.,-n.x*.8+n.y*.3)*c);gl_FragColor=vec4(min(r,vec3(q.a)),q.a);}` : 'precision mediump float;uniform sampler2D t;uniform vec3 c;varying vec2 u;void main(){vec4 q=texture2D(t,u);gl_FragColor=vec4(q.rgb*c,q.a);}')); gl.linkProgram(prog); gl.useProgram(prog);
      loc = { a: gl.getAttribLocation(prog, 'a'), b: gl.getUniformLocation(prog, 'b'), m: gl.getUniformLocation(prog, 'm'), c: gl.getUniformLocation(prog, 'c'), d: gl.getUniformLocation(prog, 'd'), z: gl.getUniformLocation(prog, 'z'), k: gl.getUniformLocation(prog, 'k'), o: gl.getUniformLocation(prog, 'o') }; if (deep) { gl.uniform1i(gl.getUniformLocation(prog, 't'), 0); gl.uniform1i(gl.getUniformLocation(prog, 'h'), 1); }
      vbo = gl.createBuffer(); ibo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vbo); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo); gl.enableVertexAttribArray(loc.a); gl.vertexAttribPointer(loc.a, 4, gl.FLOAT, false, 0, 0); gl.uniform4f(loc.b, ...BOX); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.clearColor(0, 0, 0, 0); faceTex = texture(faceC);
    }
    function texture(src) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; }
    // a tiny, very soft copy of a layer: high in the middle, low at the edges
    function puffy(img, box) { let c = img, w = img.width, h = img.height; const cell = clamp(Math.min(box[2], box[3]) / 8, 2.6, 15), nx = Math.max(3, Math.round(box[2] / cell)), ny = Math.max(3, Math.round(box[3] / cell)); while (w > nx * 2 || h > ny * 2) { w = Math.max(nx, w >> 1); h = Math.max(ny, h >> 1); const v = document.createElement('canvas'); v.width = w; v.height = h; v.getContext('2d').drawImage(c, 0, 0, w, h); c = v; } const v = document.createElement('canvas'); v.width = nx; v.height = ny; v.getContext('2d').drawImage(c, 0, 0, nx, ny); return { tex: texture(v), nx, ny, cell }; }
    const picture = (svg, box, defs) => new Promise((ok, no) => { const i = new Image(), w = Math.ceil(box[2] * texScale), h = Math.ceil(box[3] * texScale); i.width = w; i.height = h; i.onload = () => { const v = document.createElement('canvas'); v.width = w; v.height = h; v.getContext('2d').drawImage(i, 0, 0, w, h); ok(v); }; i.onerror = no; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.join(' ')}" width="${w}" height="${h}"><defs>${defs}</defs>${svg}</svg>`); });
    const GRID = { strand: [6, 22], armN: [6, 26], armF: [6, 26], legN: [6, 30], legF: [6, 30], skirt: [18, 14], torso: [8, 14], head: [10, 12], hip: [4, 4], neck: [2, 6], wings: [6, 4] };
    function mesh(l) {
      const [nx, ny] = GRID[l.kind] || [2, 2], [x, y, w, h] = l.box, n = (nx + 1) * (ny + 1); l.rest0 = new Float32Array(n * 2); l.buf = new Float32Array(n * 4); const idx = [];
      for (let j = 0, k = 0; j <= ny; j++) for (let i = 0; i <= nx; i++, k++) { l.rest0[k * 2] = x + w * i / nx; l.rest0[k * 2 + 1] = y + h * j / ny; l.buf[k * 4 + 2] = i / nx; l.buf[k * 4 + 3] = j / ny; if (i < nx && j < ny) idx.push(k, k + 1, k + nx + 1, k + 1, k + nx + 2, k + nx + 1); }
      l.idx = new Uint16Array(idx); l.n = n;
      if (l.kind === 'strand') { // tie every corner of the mesh to its place along the strand
        const R = l.rest, N = 8, tmp = [0, 0, 0, 0], pts = []; for (let i = 0; i < N; i++) { curve(R, i / (N - 1) * (R.length - 1), tmp); pts.push([tmp[0], tmp[1]]); } l.pts = pts; l.tie = new Float32Array(n * 3); const S = 84;
        for (let k = 0; k < n; k++) { const X = l.rest0[k * 2], Y = l.rest0[k * 2 + 1]; let best = 1e9; for (let i = 0; i <= S; i++) { const u = i / S * (N - 1); curve(pts, u, tmp); const dx = X - tmp[0], dy = Y - tmp[1], d = dx * dx + dy * dy; if (d < best) { best = d; l.tie[k * 3] = u; l.tie[k * 3 + 1] = -dx * tmp[3] + dy * tmp[2]; l.tie[k * 3 + 2] = i === 0 || i === S ? dx * tmp[2] + dy * tmp[3] : 0; } } }
        l.sim = pts.map(() => null);
      }
      if (l.kind === 'skirt') l.cells = Array.from({ length: 7 * 6 }, () => ({ x: 0, y: 0, vx: 0, vy: 0 }));
    }
    function prep(fit) { // paints an outfit in the background so that changing is instant
      const key = JSON.stringify(fit); if (cache.has(key)) return cache.get(key);
      const o = PEOPLE.layers(who, fit), job = { key, list: o.list, edge: o.edge, ready: false };
      job.wait = Promise.all(o.list.map(async l => { if (l.live) return; [l.img, l.img2] = await Promise.all([picture(l.svg, l.box, o.defs), l.open ? picture(l.open, l.box, o.defs) : null]); })).then(() => { for (const l of o.list) { mesh(l); if (!l.live) l.tex = texture(l.img); if (deep && l.img) { l.soft = puffy(l.img, l.box); if (l.img2) l.soft2 = puffy(l.img2, l.box); } if (l.img2) l.tex2 = texture(l.img2); l.img = l.img2 = l.svg = null; } job.ready = true; if (wanted === key) wear(job); });
      cache.set(key, job); if (cache.size > 5) for (const [k, j] of cache) if (k !== key && k !== wanted && j !== body && j.ready) { j.list.forEach(l => { if (l.tex) gl.deleteTexture(l.tex); if (l.tex2) gl.deleteTexture(l.tex2); for (const s of [l.soft, l.soft2]) if (s) gl.deleteTexture(s.tex); }); cache.delete(k); break; }
      return job;
    }
    function wear(job) { const old = body; body = job; if (old) for (const l of job.list) { const o = old.list.find(q => q.id === l.id && q.kind === l.kind); if (o && o.cells) l.cells = o.cells; } if (!canvas.isConnected) { el.innerHTML = ''; el.append(shade, canvas); } }
    let lastFit;
    function dress(fit) { lastFit = JSON.parse(JSON.stringify(fit)); if (!gl) { el.innerHTML = PEOPLE.build(who, fit); return; } if (!body) el.innerHTML = PEOPLE.build(who, fit); wanted = JSON.stringify(fit); const j = prep(fit); if (j.ready) wear(j); }
    if (gl) { init(); canvas.addEventListener('webglcontextlost', e => e.preventDefault()); canvas.addEventListener('webglcontextrestored', () => { cache.clear(); body = null; faceKey = ''; init(); dress(lastFit); }); }

    /* ---- the state of the body ---- */
    const J = POSE.rest.map(v => spring(v)), KJ = [[130, 19], [95, 14], [130, 19], [95, 14], [60, 13], [70, 14], [70, 9], [70, 9]];
    const sq = spring(), hipS = spring(), chestS = spring(), headS = spring(), nod = spring(), sway = spring(), yaw = spring(1), gx = spring(), gy = spring(), hemS = spring(), F = { open: spring(1), happy: spring(), mouth: spring(), smile: spring(.4), o: spring(), brow: spring(), sad: spring(), blush: spring() };
    let walk = 0, run = 0, cyc = 0, wx = 0, spin = 0, swap = null, hop0 = 0, v0 = 0, m = 1, blink = 2, blinkT = -1, idle = 4, idlePose = '', wander = [0, 0], wanderT = 1, faceKey = '', lastMaps = null;
    const T = [0, 0, 0, 0], Q = [0, 0];
    function ankle(X, p, lift, out) { const a = p * RAD, s = Math.sin(a), c = Math.cos(a), px = p > 0 ? 22 : -11; out[0] = X + px + -px * c + 26 * s; out[1] = GROUND + -px * s - 26 * c - lift; return out; }
    function step(f, duty, reach) { // one foot, f = 0..1 through the step: on the ground, then swinging forward
      if (f < duty) { const u = f / duty; return [reach * (1 - 2 * u), u < .2 ? -20 * (1 - u / .2) : u > .5 ? 46 * ((u - .5) / .5) ** 1.700 : 0, 0]; }
      const u = (f - duty) / (1 - duty), e = u * u * (3 - 2 * u); return [reach * (2 * e - 1), lerp(46, -20, smooth(u * 1.150)), Math.sin(u * Math.PI) * (13 + run * 26)];
    }
    // a limb as a bent tube: d across, s along; the corner at L1 is rounded
    function tube(o, a1, L1, a2, R, s, d, out) {
      const s1 = -Math.sin(a1), c1 = Math.cos(a1), s2 = -Math.sin(a2), c2 = Math.cos(a2), ex = o[0] + s1 * L1, ey = o[1] + c1 * L1; let x, y, tx, ty;
      if (s < L1 - R) { x = o[0] + s1 * s; y = o[1] + c1 * s; tx = s1; ty = c1; } else if (s > L1 + R) { x = ex + s2 * (s - L1); y = ey + c2 * (s - L1); tx = s2; ty = c2; }
      else { const u = (s - L1 + R) / (2 * R), q = 1 - u; x = ex - s1 * R * q * q + s2 * R * u * u; y = ey - c1 * R * q * q + c2 * R * u * u; tx = lerp(s1, s2, u); ty = lerp(c1, c2, u); const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l; }
      out[0] = x + ty * d; out[1] = y - tx * d; return out;
    }

    function draw(dt, t, s) {
      if (!gl) { const w = Math.min(1, Math.abs(s.speed) / 230), svg = el.firstElementChild; if (svg) svg.style.transform = `translateY(${-s.hop - Math.abs(Math.sin(s.ph)) * 5 * w}px) scaleX(${s.dir})`; return; }
      if (!body) return;
      const speed = Math.abs(s.speed), v = s.speed / SC, acc = clamp((v - v0) / Math.max(dt, .004), -5000, 5000); v0 = v;
      walk += (smooth(speed / 150) - walk) * (1 - Math.exp(-dt * 10)); run += (smooth((speed - 380) / 260) - run) * (1 - Math.exp(-dt * 6));
      const stride = lerp(110, 203, Math.min(1, speed / 330)) + run * 170, duty = lerp(.58, .36, run), reach = Math.min(80, duty * stride / SC / 2); cyc = (cyc + speed * dt / stride) % 1; wx += v * dt;
      const ph = cyc * TAU, sn = Math.sin(ph), cs = Math.cos(ph), W = walk, breath = Math.sin(t * 1.900) * calm, slow = Math.sin(t * .62) * calm;

      /* turning: the face slides to the front, then the other side comes round */
      let yawTo = s.dir; if (spin > 0) { spin = Math.max(0, spin - dt / .95); if (swap && spin < .55) { swap(); swap = null; } const e = 1 - spin; yaw.a = s.dir * Math.cos(e * e * (3 - 2 * e) * TAU * 2); yaw.v = 0; } else push(yaw, yawTo, 190, 25, dt);
      const m0 = m; m = yaw.a < 0 ? -1 : 1; const facing = clamp(Math.abs(yaw.a), 0, 1.100);

      /* where the arms want to be */
      idle -= dt; let pose = s.pose; if (pose !== 'rest' || W > .1 || s.talk) { idlePose = ''; idle = Math.max(idle, 3); } else if (idle < 0) { idlePose = idlePose ? '' : still ? '' : ['hip', ''][Math.random() * 2 | 0]; idle = idlePose ? 3.500 : 4 + Math.random() * 4; } if (idlePose && her) pose = idlePose;
      const p = POSE[pose]; for (let i = 0; i < 8; i++) { let to = p[i]; if (pose === 'wave' && i === 3) to += Math.sin(t * 9) * 22 * calm; if (pose === 'cheer') { if (i === 0) to += Math.sin(t * 8) * 9 * calm; if (i === 2) to -= Math.sin(t * 8 + .4) * 9 * calm; } if (pose === 'clap') { if (i === 1) to += Math.sin(t * 15) * 14 * calm; if (i === 3) to -= Math.sin(t * 15) * 14 * calm; } if (pose === 'cat' && i === 1) to += Math.sin(t * 2.600) * 6 * calm; if (s.talk && i === 4) to += Math.sin(t * 4.300) * 2.600 * calm; if (s.talk && pose === 'rest') { if (i === 3) to -= (18 + Math.sin(t * 3.100) * 14) * calm; if (i === 7) to += Math.sin(t * 5) * 10 * calm; } push(J[i], to, KJ[i][0], KJ[i][1], dt); }
      const free = 1 - (HOLD[s.pose] ? .88 : 0), aw = W * free * (pose === 'rest' ? 1 : .75), swing = 26 + run * 20, bend = 20 + run * 40, idleArm = slow * 1.800 + breath * 1.200;
      const arm = (i, q) => { const u = lerp(J[i].a + idleArm, q * swing, aw), f = lerp(J[i + 1].a, -bend - Math.max(0, -q) * (22 + run * 8), aw); return [u * RAD, (u + f) * RAD]; };

      /* hips, spine, head */
      if (hop0 > 3 && s.hop <= 3) sq.v = 230; const hv = (s.hop - hop0) / Math.max(dt, .004) / SC; hop0 = s.hop; const air = smooth(s.hop / 30), squash = clamp(push(sq, 0, 300, 20, dt), -8, 26);
      const bobW = lerp(8 + 4.500 * Math.cos(2 * ph), 13 + 9 * Math.cos(2 * ph - 1.900), run), hipY = lerp(1.600 + breath * .7, bobW, W) * (1 - air) + squash, hipX = slow * 3.200 * (1 - W) + run * 4 * W;
      const lean = push(chestS, J[5].a * (1 - W) + W * (3.500 + run * 7) + clamp(acc * m * .0022, -5, 5), 110, 15, dt), hipA = (slow * 1.500 * (1 - W) + sn * 1.800 * W + lean * .3) * RAD, chestA = (lean - slow * 1.700 * (1 - W) - sn * 2.200 * W) * RAD, twist = cs * 5 * W;
      const grow = 1 + breath * .007, PX = 166, PY = 345;
      const hipMap = (x, y, o) => { const c = Math.cos(hipA), q = Math.sin(hipA), X = x - PX, Y = y - PY; o[0] = PX + hipX + X * c - Y * q; o[1] = PY + hipY + X * q + Y * c; return o; };
      const torso = (x, y, o) => { const w = smooth((PY - y) / 84), a = lerp(hipA, chestA, w), c = Math.cos(a), q = Math.sin(a), X = (x - PX) * lerp(1, grow, w), Y = (y - PY) * lerp(1, 1 + breath * .005, w); o[0] = PX + hipX + X * c - Y * q; o[1] = PY + hipY + X * q + Y * c; if (y > PY + 6) { const r = (y - PY) / 55; o[0] += hemS.a * r * r * .6; } return o; };
      const neck = torso(165, 236, [0, 0]);
      if (s.look) { wander[0] = clamp(s.look[0] * m, -1, 1); wander[1] = clamp(s.look[1], -1, 1); wanderT = 1; } else if ((wanderT -= dt) < 0) { wanderT = 1.200 + Math.random() * 2.800; wander = Math.random() < .5 ? [0, 0] : [Math.random() * 1.700 - .7, Math.random() * 1.100 - .6]; }
      const lx = push(gx, still ? 0 : wander[0] * (1 - W * .7), 210, 25, dt), ly = push(gy, still ? 0 : wander[1] * (1 - W * .7), 210, 25, dt);
      const tilt = push(headS, J[4].a + slow * 1.800 * (1 - W) + sn * 1.500 * W + lean * .35 + lx * 1.500, 95, 13, dt) * RAD, bounce = push(nod, -hv * .010 + Math.cos(2 * ph + .7) * 1.600 * W, 130, 13, dt);
      const turn = (facing - 1) * 11 + W * 4 + lx * 4.500, pitch = ly * 3.500 + bounce + breath * .5;
      const head = (x, y, depth, o) => { const X = x - 165, Y = y - 236, up = clamp((236 - y) / 190, 0, 1.200), r = clamp((x - 171) / 92, -1, 1), ball = 1 - r * r * .55; const X1 = X + turn * depth * ball, Y1 = Y + pitch * depth * ball * .8 + bounce * up, c = Math.cos(tilt), q = Math.sin(tilt); o[0] = neck[0] + X1 * c - Y1 * q; o[1] = neck[1] + X1 * q + Y1 * c; return o; };

      /* legs: find the ankles first, then bend the knees to reach them */
      const legs = {}; for (const [n, x0, f, sg] of [['N', 150, cyc, -1], ['F', 182, (cyc + .5) % 1, 1]]) {
        const st = step(f, duty, reach), X = lerp(lerp(165, x0, lerp(.8, 1, facing)), 166 + sg * 4 + st[0], W), pit = st[1] * W + air * (sg < 0 ? 34 : 22), a = ankle(X, pit, st[2] * W + air * (sg < 0 ? 16 : 5), [0, 0]), h = hipMap(x0 + sg * -twist * .5, 350, [0, 0]);
        let dx = a[0] - h[0], dy = a[1] - h[1]; const D = Math.hypot(dx, dy), d = clamp(D, 60, THIGH + SHIN - .4), th = Math.atan2(-dx, dy), A = Math.acos(clamp((THIGH * THIGH + d * d - SHIN * SHIN) / (2 * THIGH * d), -1, 1)), a1 = th - A, kx = h[0] - Math.sin(a1) * THIGH, ky = h[1] + Math.cos(a1) * THIGH, a2 = Math.atan2(-(a[0] - kx), a[1] - ky);
        legs[n] = { h, a1, a2, a: [kx - Math.sin(a2) * SHIN, ky + Math.cos(a2) * SHIN], pit: pit * RAD, sx: lerp(.62, 1, facing) };
      }
      const arms = { N: { o: torso(126 + twist, 262, [0, 0]), a: arm(0, sn), w: J[6].a, open: p[8] }, F: { o: torso(204 - twist, 262, [0, 0]), a: arm(2, -sn), w: J[7].a, open: p[9] } };
      push(hemS, -v * m * .012 - acc * m * .0012 + sn * 3 * W, 90, 9, dt);

      /* hair, scarf and pallu hang from the body and trail behind */
      const n = Math.max(1, Math.ceil(dt * 120)), hs = dt / n * 120, whirl = spin > 0 ? Math.sin(spin * Math.PI) : 0;
      for (const l of body.list) if (l.kind === 'strand') {
        const slide = l.slide ? (1 - Math.min(1, facing)) * 46 : 0, goal = l.pts.map(([x, y]) => { const o = l.anchor === 'head' ? head(x + slide, y, -.25, [0, 0]) : l.anchor === 'hip' ? hipMap(x, y, [0, 0]) : torso(x, Math.min(y, 262), [0, 0]); if (l.anchor === 'chest') o[1] += Math.max(0, y - 262); return [wx + m * (o[0] - 165), o[1] - s.hop / SC]; });
        if (!l.sim[0] || Math.abs(l.sim[0].x - goal[0][0]) > 260) l.sim = goal.map(([x, y]) => ({ x, y, px: x, py: y })); if (m !== m0 && !l.slide) { for (const q of l.sim) { q.x = 2 * wx - q.x; q.px = 2 * wx - q.px; } l.goal = null; } const from = l.goal || goal, N = goal.length; l.goal = goal;
        for (let j = 1; j <= n; j++) for (let i = 0; i < N; i++) { const q = l.sim[i], u = j / n, X = lerp(from[i][0], goal[i][0], u), Y = lerp(from[i][1], goal[i][1], u); if (i < 1) { q.x = q.px = X; q.y = q.py = Y; continue; } const r = i / (N - 1), k = (l.stiff ? .5 : lerp(.2, .02, Math.sqrt(r))) * hs, dm = Math.pow(l.stiff ? .8 : .965, hs), mv = Math.hypot(q.x - q.px, q.y - q.py), cap = Math.min(1, 7 * hs / (mv || 1)), vx = (q.x - q.px) * dm * cap, vy = (q.y - q.py) * dm * cap, gapX = X - q.x, gapY = Y - q.y, soft = 1 / (1 + Math.hypot(gapX, gapY) / 34); q.px = q.x; q.py = q.y; q.x += vx + gapX * k * soft + Math.sin(t * 1.700 + i * .7) * .012 * r * calm * hs + whirl * m * r * .6 * hs; q.y += vy + gapY * k * soft + lerp(.02, .16, 1 - soft) * hs * r; const b = l.sim[i - 1], L = Math.hypot(l.pts[i][0] - l.pts[i - 1][0], l.pts[i][1] - l.pts[i - 1][1]), ex = q.x - b.x, ey = q.y - b.y, D = Math.hypot(ex, ey) || 1; q.x = b.x + ex / D * L; q.y = b.y + ey / D * L; }
        l.now = l.sim.map(q => [165 + (q.x - wx) * m, q.y + s.hop / SC]);
      }
      /* skirt, saree and mundu: a small net of springs, pushed open by the knees */
      for (const l of body.list) if (l.kind === 'skirt') {
        const legX = (g, y) => tube(g.h, g.a1, THIGH, g.a2, 24, clamp(y - 350, 0, 168), 0, Q)[0];
        for (let r = 0; r < 6; r++) { const y = lerp(338, 516, r / 5), R = r / 5, a = legX(legs.N, y), b = legX(legs.F, y), [e0, e1] = l.edge(y), dR = Math.max(0, Math.max(a, b) + 23 - e1), dL = Math.min(0, Math.min(a, b) - 23 - e0), mid = ((a + b) / 2 - 166) * .35 * R;
          for (let c = 0; c < 7; c++) { const q = l.cells[r * 7 + c], u = c / 6, x = lerp(e0, e1, u), o = hipMap(x, y, [0, 0]); let tx = o[0] - x + mid + lerp(dL, dR, u) + whirl * (u - .5) * 58 * R, ty = o[1] - y - whirl * 26 * R * R - clamp(-hv * .045, -8, 26) * R - Math.abs(lerp(dL, dR, u)) * .1; tx += (-v * m * .030 - acc * m * .0024) * R * R + Math.sin(t * 2.100 + u * 5 + R * 2) * 1.500 * R * calm + Math.sin(ph * 2 + u * 6) * 3 * W * R; if (!r) { q.x = tx; q.y = ty; continue; } const k = lerp(420, 110, R), z = lerp(34, 11, R); q.vx += ((tx - q.x) * k - q.vx * z) * dt; q.vy += ((ty - q.y) * k - q.vy * z) * dt; q.x += q.vx * dt; q.y += q.vy * dt; const base = o[0] - x, hi = base + dR * u * u, lo = base + dL * (1 - u) * (1 - u); if (dR && q.x < hi) q.x = hi; if (dL && q.x > lo) q.x = lo; } }
      }

      /* the face */
      const md = s.mood; if ((blink -= dt) < 0) { blink = Math.random() < .2 ? .25 : 2 + Math.random() * 3.200; blinkT = 0; } let lid = 1; if (blinkT >= 0) { blinkT += dt; lid = blinkT < .07 ? 1 - blinkT / .07 : blinkT < .1 ? 0 : (blinkT - .1) / .12; if (lid >= 1 && blinkT > .1) { lid = 1; blinkT = -1; } }
      const talk = s.talk ? Math.max(0, Math.sin(t * 15) * .5 + Math.sin(t * 9.300 + 1) * .5 + .18) * .62 : 0, fs = (k, to, st = 170) => push(F[k], to, st, Math.sqrt(st) * 1.800, dt);
      fs('open', md === 'happy' || md === 'chew' || md === 'blow' ? 0 : md === 'smile' ? .96 : 1); fs('happy', md === 'happy' || md === 'chew' ? 1 : 0); fs('smile', md === 'happy' || md === 'chew' || md === 'smile' ? 1 : .45); fs('o', md === 'blow' ? 1 : 0); fs('mouth', md === 'blow' ? 0 : md === 'chew' ? .14 + .15 * Math.abs(Math.sin(t * 10)) : md === 'bite' ? .85 : Math.max(talk, md === 'happy' ? .75 : md === 'smile' && !s.talk ? .5 : 0), 420); fs('brow', md === 'happy' || md === 'smile' ? 1 : s.talk ? .5 + Math.sin(t * 2.300) * .5 : ly < -.3 ? .8 : 0); fs('sad', pose === 'shy' ? .8 : 0); fs('blush', md === 'happy' || pose === 'shy' ? 1 : 0);
      const face = { open: clamp(F.open.a, 0, 1.100) * lid, happy: clamp(F.happy.a, 0, 1), gx: lx * .9, gy: ly, brow: F.brow.a, sad: F.sad.a, mouth: clamp(F.mouth.a, 0, 1), smile: clamp(F.smile.a, 0, 1), o: clamp(F.o.a, 0, 1), blush: clamp(F.blush.a, 0, 1) }, key = Object.values(face).map(q => Math.round(q * 40)).join();

      shade.style.transform = `scale(${(1 - clamp(s.hop / 260, 0, .5)).toFixed(3)})`; canvas.style.transform = `translateY(${(-s.hop).toFixed(2)}px)`;
      if (s.hide) return;
      const scale = PEOPLE.px * SC; if (scale !== px) { px = scale; canvas.width = Math.round(BOX[2] * scale); canvas.height = Math.round(BOX[3] * scale); const want = clamp(scale * 1.200, 1.300, 3); if (want > texScale * 1.250) { texScale = want; cache.clear(); prep(lastFit); } }
      if (key !== faceKey) { faceKey = key; fc.setTransform(1, 0, 0, 1, 0, 0); fc.clearRect(0, 0, faceC.width, faceC.height); fc.setTransform(FQ, 0, 0, FQ, -PEOPLE.FBOX[0] * FQ, -PEOPLE.FBOX[1] * FQ); PEOPLE.drawFace(fc, who, face); gl.bindTexture(gl.TEXTURE_2D, faceTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, faceC); }

      /* bend every layer and paint it */
      gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform1f(loc.m, m); const [tr, tg, tb] = s.tint || [1, 1, 1], bang = push(sway, clamp(-v * m * .012 - acc * m * .0016, -9, 9), 85, 8, dt), flap = 1 - .1 * (1 + Math.sin(t * (4 + W * 5))) * calm;
      for (const l of body.list) {
        if (l.when && l.when !== s.pose) continue; const R = l.rest0, O = l.buf, side = l.kind.slice(-1), far = side === 'F' ? .86 : 1;
        for (let k = 0; k < l.n; k++) {
          const x = R[k * 2], y = R[k * 2 + 1];
          switch (l.kind) {
            case 'head': head(x, y, l.depth, Q); if (l.sway) { const w = clamp((y - 96) / 120, 0, 1.100); Q[0] += bang * w * w; } break;
            case 'neck': { torso(x, y, Q); const a = Q[0], b = Q[1], w = smooth((244 - y) / 40); head(x, y, 0, Q); Q[0] = lerp(a, Q[0], w); Q[1] = lerp(b, Q[1], w); break; }
            case 'torso': torso(x, y, Q); break; case 'hip': hipMap(x, y, Q); break;
            case 'wings': torso(166 + (x - 166) * flap, y, Q); break;
            case 'armN': case 'armF': { const a = arms[side]; tube(a.o, a.a[0], UPPER, a.a[1], 17, y, x, Q); break; }
            case 'handN': case 'handF': { const a = arms[side]; tube(a.o, a.a[0], UPPER, a.a[1], 17, UPPER + FORE, 0, Q); const b = a.a[1] + a.w * RAD, c = Math.cos(b), q = Math.sin(b); Q[0] += x * c - y * q; Q[1] += x * q + y * c; break; }
            case 'legN': case 'legF': { const g = legs[side]; tube(g.h, g.a1, THIGH, g.a2, 24, y, x, Q); if (body.edge === undefined && y > 100) { const r = (y - 100) / 80; Q[0] += hemS.a * r * r * .7; } break; }
            case 'footN': case 'footF': { const g = legs[side], c = Math.cos(g.pit), q = Math.sin(g.pit), X = x * g.sx; Q[0] = g.a[0] + X * c - y * q; Q[1] = g.a[1] + X * q + y * c; break; }
            case 'strand': { curve(l.now, l.tie[k * 3], T); const d = l.tie[k * 3 + 1], e = l.tie[k * 3 + 2]; Q[0] = T[0] - T[3] * d + T[2] * e; Q[1] = T[1] + T[2] * d + T[3] * e; break; }
            case 'skirt': { const [e0, e1] = l.edge(clamp(y, 338, 516)), u = clamp((x - e0) / (e1 - e0), 0, 1) * 6, r = clamp((y - 338) / 178, 0, 1) * 5, i = Math.min(5, u | 0), j = Math.min(4, r | 0), a = smooth(u - i), b = r - j, C = l.cells, q = j * 7 + i; const f = z => lerp(lerp(C[q][z], C[q + 1][z], a), lerp(C[q + 7][z], C[q + 8][z], a), b); Q[0] = x + f('x'); Q[1] = y + f('y'); break; }
          }
          O[k * 4] = Q[0]; O[k * 4 + 1] = Q[1];
        }
        const two = l.tex2 && arms[side].open && aw < .5, soft = two ? l.soft2 : l.soft; gl.bufferData(gl.ARRAY_BUFFER, O, gl.DYNAMIC_DRAW); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, l.idx, gl.DYNAMIC_DRAW);
        if (deep) { gl.uniform1f(loc.k, 0); if (soft) { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, soft.tex); gl.activeTexture(gl.TEXTURE0); gl.uniform2f(loc.z, soft.nx, soft.ny); // first its shadow, only on what is already painted
          gl.uniform1f(loc.o, .42); gl.uniform2f(loc.d, -4, 8); gl.blendFuncSeparate(gl.DST_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); gl.drawElements(gl.TRIANGLES, l.idx.length, gl.UNSIGNED_SHORT, 0); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.uniform2f(loc.d, 0, 0); gl.uniform1f(loc.k, px * soft.cell * 2.5); } gl.uniform1f(loc.o, 0); }
        gl.uniform3f(loc.c, tr * far, tg * far * (far < 1 ? .98 : 1), tb * far * (far < 1 ? 1.040 : 1)); gl.bindTexture(gl.TEXTURE_2D, l.live ? faceTex : two ? l.tex2 : l.tex); gl.drawElements(gl.TRIANGLES, l.idx.length, gl.UNSIGNED_SHORT, 0);
      }
    }
    return { dress, draw, prep(f) { if (gl) prep(f); }, twirl(fn) { if (swap) swap(); if (still) return fn(); spin = 1; swap = fn; } };
  }
  return person;
})();
