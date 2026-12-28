/* The characters and their clothes, drawn as layers. rig.js makes them move.
   Clothes are separate pieces, so any top goes with any bottom, jacket, hair and glasses.
   To add a piece, add one line to CLOSET (and to LOOKS for a full outfit).
     cut:    shirt | round          long: 1 = hangs over the hips
     sleeve: roll | elbow | half | short
     shape:  skirt | long | slim | straight | wide | mundu      print: a name from PRINT  */
const CLOSET = {
  top: {
    white: { name: 'White shirt', cut: 'shirt', sleeve: 'roll', fill: '#fffaf8', straps: 1 },
    uniform: { name: 'Uniform shirt', cut: 'shirt', sleeve: 'roll', fill: '#f4efdc' },
    gold: { name: 'Gold blouse', cut: 'round', sleeve: 'elbow', print: 'brocade', trim: '#d9a94a' },
    check: { name: 'Red check top', cut: 'round', long: 1, sleeve: 'short', print: 'check', trim: '#1d1216' },
    tee: { name: 'Colour tee', cut: 'round', long: 1, sleeve: 'half', fill: '#f8efe6', trim: '#eaddd0', art: 1 }
  },
  bottom: {
    skirt: { name: 'Pink check skirt', shape: 'skirt', print: 'gingham', shade: '#c9417a', trim: '#f07ca2' },
    trousers: { name: 'Uniform trousers', shape: 'straight', fill: '#2b272d', trim: '#19161b' },
    saree: { name: 'Gold saree', shape: 'long', print: 'brocade', shade: '#b98a35', trim: '#d9a94a', drape: 1 },
    jeans: { name: 'Black jeans', shape: 'slim', fill: '#2c2a31', trim: '#17161a' },
    denim: { name: 'Blue wide jeans', shape: 'wide', fill: '#a9c6e2', trim: '#7ea3c8' }
  },
  jacket: { none: { name: 'No jacket' }, hoodie: { name: 'Hoodie jacket' }, coat: { name: 'Black waistcoat' } },
  hair: { pony: { name: 'Ponytail' }, open: { name: 'Hair open' }, bun: { name: 'Bun' } },
  glasses: { none: { name: 'No glasses' }, black: { name: 'Black shades' }, round: { name: 'Round shades' } },
  extra: { lanyard: { name: 'ID card' }, phones: { name: 'Headphones' }, jhumka: { name: 'Jhumkas' }, owl: { name: 'Owl pendant' }, scarf: { name: 'Bandana' }, jasmine: { name: 'Jasmine' }, crown: { name: 'Crown' }, hat: { name: 'Party hat' }, wings: { name: 'Wings' } }
};
const LOOKS = {
  hill: { name: 'Hill day', fit: { top: 'white', bottom: 'skirt', jacket: 'none', hair: 'pony', glasses: 'none', extra: [] }, say: 'My hill day look! Misty hills, here I come.' },
  uniform: { name: 'Uniform', fit: { top: 'uniform', bottom: 'trousers', jacket: 'coat', hair: 'open', glasses: 'none', extra: ['lanyard', 'phones'] }, say: 'Hello listeners, it’s my birthday today!' },
  saree: { name: 'Saree', fit: { top: 'gold', bottom: 'saree', jacket: 'none', hair: 'open', glasses: 'none', extra: ['jhumka'] }, say: 'Saree mode! Don’t I look elegant?' },
  little: { name: 'Throwback', fit: { top: 'check', bottom: 'jeans', jacket: 'hoodie', hair: 'pony', glasses: 'black', extra: ['owl'] }, say: 'Throwback! Even little me was this cool.' },
  tee: { name: 'Colour tee', fit: { top: 'tee', bottom: 'denim', jacket: 'none', hair: 'open', glasses: 'round', extra: ['scarf'] }, say: 'Colourful and comfy. Just like me!' }
};
const BABA_CLOSET = {
  top: { glass: { name: 'Colour shirt', cut: 'shirt', long: 1, sleeve: 'short', print: 'glass', trim: '#f0665f' }, linen: { name: 'Cream shirt', cut: 'shirt', long: 1, sleeve: 'roll', fill: '#e9dcc0', stitch: 1 } },
  bottom: { arches: { name: 'Arch trousers', shape: 'wide', print: 'arches', trim: '#4a3f8f' }, mundu: { name: 'Mundu', shape: 'mundu', fill: '#fffdf6', shade: '#c9bfa8', trim: '#3f4550' } },
  face: { glasses: { name: 'Glasses' }, shades: { name: 'Sunglasses' }, mask: { name: 'Spider mask' }, none: { name: 'Nothing' } }
};
const BABA_LOOKS = {
  glass: { name: 'Colour shirt', fit: { top: 'glass', bottom: 'arches', face: 'glasses' }, say: 'My favourite shirt. Every colour in one place!' },
  mundu: { name: 'Mundu', fit: { top: 'linen', bottom: 'mundu', face: 'shades' }, say: 'Mundu and shades. Festival ready!' },
  spider: { name: 'Spider Baba', fit: { top: 'linen', bottom: 'arches', face: 'mask' }, say: 'Thwip! Spider Baba is on duty.' }
};
const PEOPLE = (() => {
  const SKIN = { girl: { a: '#fcdcc2', b: '#f6cba9', c: '#e2a583', line: '#a4553d' }, baba: { a: '#d9a278', b: '#c98f65', c: '#a66c46', line: '#5f3320' } };
  const lerp = (a, b, t) => a + (b - a) * t;
  let uid = 0; const nid = p => p + (++uid).toString(36);
  const flower = (x, y, r = 5) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse cy="${-r * .8}" rx="${r * .55}" ry="${r * .85}" transform="rotate(${a})" fill="#fffdf0" stroke="#dcd6b4" stroke-width=".6"/>`).join('')}<circle r="${r * .3}" fill="#f3d36a"/></g>`;
  const shadesOn = `<path d="M124 156L104 164" stroke="#1c1216" stroke-width="6" stroke-linecap="round"/><path d="M124 150Q152 144 178 151L180 160Q184 157 187 160L189 151Q210 145 234 150L232 172Q228 190 210 189Q192 188 188 168Q184 164 180 168Q176 190 152 190Q130 190 126 172Z" fill="#1c1216"/><path d="M132 157Q152 152 172 158L170 172Q165 184 152 184Q136 184 133 172ZM194 158Q212 153 227 156L225 171Q221 183 210 183Q198 183 195 170Z" fill="#6a3348"/><path d="M140 176L156 157M202 176L216 157" stroke="#fff" stroke-width="5" opacity=".3" stroke-linecap="round"/>`;
  const wear = {
    crown: `<path d="M118 62L108 14L140 38L168 2L194 36L228 14L218 62Q168 48 118 62Z" fill="#f3c23c" stroke="#b67a12" stroke-width="2.500" stroke-linejoin="round"/><path d="M118 62L115 47Q168 32 221 47L218 62Q168 48 118 62Z" fill="#d99a23"/><circle cx="168" cy="2" r="7" fill="#d3213f"/><circle cx="108" cy="14" r="5.500" fill="#fff"/><circle cx="228" cy="14" r="5.500" fill="#fff"/><path d="M168 38l7 7-7 7-7-7z" fill="#d3213f"/><circle cx="140" cy="49" r="4" fill="#fff"/><circle cx="196" cy="49" r="4" fill="#fff"/>`,
    hat: `<path d="M126 62L172-42L212 58Q170 44 126 62Z" fill="#2f8f78"/><path d="M172-42L212 58Q196 51 184 50Z" fill="#1f6f5c"/><path d="M160-14L184-10M147 14L196 18M135 42L206 42" stroke="#fff" stroke-width="7" opacity=".9"/><path d="M126 62Q170 44 212 58" stroke="#f3c23c" stroke-width="10" fill="none" stroke-linecap="round"/><g stroke="#d3213f" stroke-width="7" stroke-linecap="round"><path d="M172-42l-14-10M172-42l0-18M172-42l15-9M172-42l-13 6M172-42l13 6"/></g>`,
    shades: shadesOn,
    jasmine: `<path d="M92 118C70 122 62 146 66 176" stroke="#6b8f3c" stroke-width="5" fill="none"/>${[[98, 114, 9], [84, 118, 9], [92, 128, 8], [73, 129, 9], [82, 139, 8], [66, 143, 9], [75, 154, 8], [63, 159, 9], [71, 170, 8], [62, 176, 8], [66, 187, 7]].map(f => flower(...f)).join('')}`,
    wings: `<g stroke="#fff" stroke-width="3"><path d="M128 280C70 190-30 178-34 236C-37 286 50 306 128 296Z" fill="#ffb3cf"/><path d="M128 292C70 300 8 330 26 374C44 408 108 356 132 312Z" fill="#ffd36b"/><path d="M200 280C256 190 350 184 352 240C354 288 272 306 200 296Z" fill="#ffb3cf"/><path d="M200 292C256 300 316 332 298 374C280 406 220 356 198 312Z" fill="#ffd36b"/></g><g fill="#fff" opacity=".75"><circle cx="-6" cy="236" r="10"/><circle cx="26" cy="228" r="7"/><circle cx="324" cy="240" r="10"/><circle cx="292" cy="230" r="7"/><circle cx="48" cy="364" r="7"/><circle cx="276" cy="364" r="7"/></g>`
  };


  /* ---- drawing helpers. `kit` collects the gradients and patterns one outfit needs ---- */
  const mix = (h, k, to = [30, 8, 28]) => '#' + [1, 3, 5].map((i, j) => Math.round(lerp(parseInt(h.slice(i, i + 2), 16), to[j], k)).toString(16).padStart(2, '0')).join('');
  const line = (d, c, w = 2, o = 1, x = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ''} ${x}/>`;
  const stitch = (d, c = '#fff', w = 1.300, o = .8) => line(d, c, w, o, 'stroke-dasharray="3.500 2.600"');
  // a cloth fold that is thin at both ends, with a lit edge beside it
  const fold = (x1, y1, cx, cy, x2, y2, w = 5, c = '#2a0a24', o = .22) => `<path d="M${x1} ${y1}Q${cx + w} ${cy} ${x2} ${y2}Q${cx - w} ${cy} ${x1} ${y1}Z" fill="${c}" opacity="${o}"/><path d="M${x1 + 2} ${y1 + 2}Q${cx + w + 4} ${cy} ${x2 + 2} ${y2 - 2}Q${cx + w + 1} ${cy} ${x1 + 2} ${y1 + 2}Z" fill="#fff" opacity="${o * 1.300}"/>`;
  const button = (x, y, c = '#fff', r = 2.800, l = '#0006') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${l}" stroke-width="1"/><circle cx="${x - .9}" cy="${y}" r=".55" fill="${l}"/><circle cx="${x + .9}" cy="${y}" r=".55" fill="${l}"/>`;
  function kitFor() {
    const id = nid('k'), defs = [`<linearGradient id="${id}v"><stop offset="0" stop-color="#2a0a24" stop-opacity=".36"/><stop offset=".3" stop-color="#2a0a24" stop-opacity="0"/><stop offset=".74" stop-color="#2a0a24" stop-opacity="0"/><stop offset="1" stop-color="#2a0a24" stop-opacity=".2"/></linearGradient><filter id="${id}s" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4"/></filter><filter id="${id}w" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".9 .16" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1.700 -.72"/></filter>`];
    const K = { id, defs, vol: `url(#${id}v)`, soft: `filter="url(#${id}s)"` };
    K.grad = (stops, o = 'x1="0" y1="0" x2="0" y2="1"') => { const g = nid('g'); defs.push(`<linearGradient id="${g}" ${o}>${stops.map(([a, c, q = 1]) => `<stop offset="${a}" stop-color="${c}" stop-opacity="${q}"/>`).join('')}</linearGradient>`); return `url(#${g})`; };
    K.glow = (c, q = 1) => { const g = nid('g'); defs.push(`<radialGradient id="${g}"><stop offset="0" stop-color="${c}" stop-opacity="${q}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`); return `url(#${g})`; };
    K.print = (name, tf = '') => { const [w, h, d] = PRINT[name], g = nid('p'); defs.push(`<pattern id="${g}" width="${w}" height="${h}" patternUnits="userSpaceOnUse" patternTransform="${tf}">${d}</pattern>`); return `url(#${g})`; };
    K.fill = (o, tf) => o.print ? K.print(o.print, tf) : o.fill;
    // one solid piece: colour, things painted inside it, soft volume, ink outline
    K.piece = (d, fill, ink, inner = '', w = 2.200, vol = true) => { const c = nid('c'); defs.push(`<clipPath id="${c}"><path d="${d}"/></clipPath>`); return `<path d="${d}" fill="${fill}"/><g clip-path="url(#${c})">${inner}${vol ? `<path d="${d}" fill="${K.vol}"/>` : ''}</g>${w ? line(d, ink, w) : ''}`; };
    K.weave = (d, o = .3) => `<path d="${d}" fill="#fff" filter="url(#${id}w)" opacity="${o}"/>`;
    return K;
  }
  const inkOf = o => o.ink || (o.print ? { gingham: '#b23367', check: '#4a0a16', brocade: '#9a6d24', glass: '#0f1433', arches: '#0a0710', marl: '#54303d' }[o.print] : mix(o.fill, o.fill < '#6' ? .6 : .46));

  /* ---- cloth prints ---- */
  const PRINT = {
    gingham: [16, 16, '<path d="M0 0H16V16H0z" fill="#fff8fa"/><path d="M0 0H8V16H0zM0 0H16V8H0z" fill="#f07ca2" opacity=".5"/><path d="M0 0H8V8H0z" fill="#dd4f80" opacity=".45"/><path d="M2 0V16M4 0V16M6 0V16M0 2H16M0 4H16M0 6H16" stroke="#fff" stroke-width=".5" opacity=".55"/>'],
    check: [18, 18, '<path d="M0 0H18V18H0z" fill="#d11f33"/><path d="M0 0H8V18H0zM0 0H18V8H0z" fill="#1a0d12" opacity=".58"/><path d="M0 0H8V8H0z" fill="#12070b" opacity=".6"/><path d="M13 0V18M0 13H18" stroke="#ff8a7a" stroke-width=".9" opacity=".75"/><path d="M4 0V18M0 4H18" stroke="#e24a55" stroke-width=".7" opacity=".6"/>'],
    brocade: [32, 36, '<path d="M0 0H32V36H0z" fill="#fbf0d4"/><path d="M0 0L16 18 0 36M32 0L16 18 32 36" stroke="#ecd49c" stroke-width="1" fill="none"/><g fill="#dcae52"><path d="M16 5q5 5 0 11q-5-6 0-11z"/><path d="M16 11q7-2 9 3q-6 3-9-3zM16 11q-7-2-9 3q6 3 9-3z"/><path d="M0 23q5 5 0 11zM32 23q-5 5 0 11z"/><path d="M0 29q7-2 9 3q-6 3-9-3zM32 29q-7-2-9 3q6 3 9-3z"/></g><g fill="#c48f33"><circle cx="16" cy="18" r="1.600"/><circle cx="0" cy="36" r="1.600"/><circle cx="32" cy="36" r="1.600"/><circle cx="0" cy="0" r="1.600"/><circle cx="32" cy="0" r="1.600"/></g><path d="M8 24q4 0 4 4M24 24q-4 0-4 4M8 6q4 0 4-4M24 6q-4 0-4-4" stroke="#dcae52" stroke-width="1.200" fill="none"/>'],
    glass: [56, 52, '<path d="M0 0H56V52H0z" fill="#161c44"/><path d="M3 4L25 2 31 14 12 21Z" fill="#f3b62c"/><path d="M3 4L25 2 14 10Z" fill="#ffd878"/><path d="M34 3L53 5 50 13 37 12Z" fill="#f0665f"/><path d="M34 3L53 5 40 8Z" fill="#ff968c"/><path d="M36 16L53 17 46 28 33 24Z" fill="#ea5550"/><path d="M36 16L53 17 41 21Z" fill="#ff8a80"/><path d="M3 23L12 25 9 34 2 33Z" fill="#4a8fd0"/><path d="M3 23L12 25 5 29Z" fill="#86bdf0"/><path d="M15 25L30 20 34 30 19 36Z" fill="#f0665f"/><path d="M15 25L30 20 21 29Z" fill="#ff968c"/><path d="M36 30L52 32 54 44 40 47 31 38Z" fill="#f3b62c"/><path d="M36 30L52 32 41 38Z" fill="#ffd878"/><path d="M4 38L20 40 28 49 6 49Z" fill="#2fa38c"/><path d="M4 38L20 40 9 44Z" fill="#6fd0bb"/><path d="M22 38L28 37 34 47 30 49Z" fill="#4a8fd0"/><path d="M49 20L55 22 54 29 48 29Z" fill="#f9e08a"/><path d="M14 11l5-3 4 4-5 3zM42 38l5-2 2 4-5 2z" fill="#2b5fa3"/>'],
    arches: [44, 62, '<path d="M0 0H44V62H0z" fill="#17131f"/><g fill="none" stroke="#6a5bc0" stroke-width="2"><path d="M2 62V34Q4 16 22 6 40 16 42 34V62M9 62V38Q11 26 22 19 33 26 35 38V62"/><circle cx="22" cy="33" r="8"/><path d="M22 25V41M14 33H30M16.500 27.500l11 11M27.500 27.500l-11 11M16 62V50Q22 42 28 50V62" stroke-width="1.300"/></g><circle cx="22" cy="33" r="2.400" fill="#d9a94a"/><circle cx="22" cy="12" r="1.600" fill="#d9a94a"/><path d="M5 60V36Q7 20 22 11" stroke="#a99bf0" stroke-width=".7" fill="none"/>'],
    marl: [24, 24, '<path d="M0 0H24V24H0z" fill="#d3bfc6"/><g stroke="#8f6673" stroke-width="1.300" stroke-linecap="round"><path d="M2 3h3M10 2h2M17 5h4M5 9h4M14 10h2M21 12h2M1 15h2M9 16h4M17 17h3M4 21h3M13 22h3M20 22h2"/></g><g stroke="#f3e9ec" stroke-width="1.300" stroke-linecap="round"><path d="M7 5h3M14 4h2M1 7h2M11 8h2M18 9h3M4 13h3M13 14h3M6 18h2M14 19h2M21 18h2"/></g><path d="M4 0V24M8 0V24M12 0V24M16 0V24M20 0V24M0 0V24" stroke="#fff" stroke-width=".6" opacity=".25"/>'],
    zari: [16, 14, '<path d="M0 0H16V14H0z" fill="#d9a441"/><path d="M8 1.500l5 5.500-5 5.500-5-5.500z" fill="#fbe7ad" stroke="#a06f1c" stroke-width=".9"/><circle cx="8" cy="7" r="1.500" fill="#b5172f"/><path d="M0 0H16M0 14H16" stroke="#a06f1c" stroke-width="1.600"/><circle cx="0" cy="7" r="1.400" fill="#fbe7ad"/><circle cx="16" cy="7" r="1.400" fill="#fbe7ad"/>']
  };

  // a skirt made of real pleats: every pleat carries its own turned copy of the print
  function pleats(K, B, { t, b, n, ink, band = 0, bulge = 9, sh = '#2a0a24', lace }) {
    const X = (i, q) => lerp(lerp(t[0], t[1], i / n), lerp(b[0], b[1], i / n), q), Y = q => lerp(t[2], b[2], q), sag = i => Math.sin(i / n * Math.PI) * 7;
    let s = '', hem = '';
    if (lace) for (let i = 0; i < n * 2; i++) { const x0 = X(i / 2, 1), x1 = X((i + 1) / 2, 1), y = b[2] + sag(i / 2) - 4; s += `<path d="M${x0} ${y - 6}V${y + 9}Q${(x0 + x1) / 2} ${y + 23} ${x1} ${y + 9}V${y - 6}Z" fill="#fff" stroke="#e0b9c8" stroke-width="1.200"/><circle cx="${(x0 + x1) / 2}" cy="${y + 10}" r="1.700" fill="#f3c6d6"/>`; }
    for (let i = 0; i < n; i++) {
      const a = X(i, 0), a2 = X(i + 1, 0), c = X(i, 1), c2 = X(i + 1, 1), y0 = t[2], y1 = b[2] + sag(i), y2 = b[2] + sag(i + 1), ang = Math.atan2(-((c + c2) / 2 - (a + a2) / 2), b[2] - t[2]) * 57.300, mx = (X(i, .5) + X(i + 1, .5)) / 2;
      const side = `M${a} ${y0}Q${X(i, .45) - (i < n / 2 ? 3 : -3)} ${Y(.45)} ${c} ${y1}Q${(c + c2) / 2} ${(y1 + y2) / 2 + bulge} ${c2} ${y2}Q${X(i + 1, .45) - (i + 1 < n / 2 ? 3 : -3)} ${Y(.45)} ${a2} ${y0}Z`;
      const zig = band ? `<path d="M${X(i, 1 - band) - 2} ${Y(1 - band) + sag(i)}Q${mx} ${Y(1 - band) + (y1 + y2) / 2 - b[2] + bulge} ${X(i + 1, 1 - band) + 2} ${Y(1 - band) + sag(i + 1)}L${c2 + 3} ${y2 + 14}L${c - 3} ${y1 + 14}Z" fill="${K.print('zari', `rotate(${ang.toFixed(1)}) translate(${c.toFixed(1)} 0)`)}"/>` : '';
      s += K.piece(side, K.fill(B, `translate(${mx} ${y0}) rotate(${ang.toFixed(1)}) translate(-8 0)`), ink, `${zig}<path d="M${a - 1} ${y0}L${c - 2} ${y1 + 14}L${lerp(c, c2, .34)} ${y1 + 14}Q${lerp(X(i, .5), X(i + 1, .5), .14)} ${Y(.5)} ${a + 1} ${y0}Z" fill="${sh}" opacity=".27"/><path d="M${lerp(a, a2, .6)} ${y0 + 8}Q${lerp(X(i, .5), X(i + 1, .5), .66)} ${Y(.5)} ${lerp(c, c2, .62)} ${y1 + 14}H${lerp(c, c2, .84)}Q${lerp(X(i, .5), X(i + 1, .5), .8)} ${Y(.5)} ${lerp(a, a2, .7)} ${y0 + 8}Z" fill="#fff" opacity=".28"/>`, 1.500, false);
      hem += `${i ? 'L' : 'M'}${c + 1} ${y1 - 5}Q${(c + c2) / 2} ${(y1 + y2) / 2 + bulge - 5} ${c2 - 1} ${y2 - 5}`;
    }
    const all = `M${t[0]} ${t[2]}L${b[0]} ${b[2]}V${b[2] + 16}H${b[1]}V${b[2]}L${t[1]} ${t[2]}Z`, c = nid('c'); K.defs.push(`<clipPath id="${c}"><path d="M${t[0]} ${t[2]}L${b[0]} ${b[2]}Q${(b[0] + b[1]) / 2} ${b[2] + 26} ${b[1]} ${b[2]}L${t[1]} ${t[2]}Z"/></clipPath>`);
    return s + `<g clip-path="url(#${c})"><path d="${all}" fill="${K.vol}"/><path d="M${t[0] - 10} ${t[2]}H${t[1] + 10}V${t[2] + 22}H${t[0] - 10}Z" fill="${K.grad([[0, sh, .42], [1, sh, 0]])}"/></g>${band ? '' : stitch(hem, '#fff', 1.400, .9)}`;
  }

  /* ---- the clothes: each returns the pieces that hang on a part of the body ---- */
  const BODY = 'M144 237C126 241 113 250 111 268C113 286 122 296 125 310C127 324 128 336 128 349Q165 360 204 349C204 336 205 322 207 310C210 296 218 286 219 268C217 250 206 241 190 237';
  const LONG = 'M144 237C126 241 113 250 111 268C113 286 122 296 125 310C125 336 121 366 115 393Q140 403 166 403T218 392C212 366 207 336 207 310C210 296 218 286 219 268C217 250 206 241 190 237';
  const bodyFolds = long => fold(121, 268, 134, 286, 132, 318, 5) + fold(209, 268, 199, 288, 203, 316, 4) + fold(130, 338, 146, 332, 158, 318, 3, '#2a0a24', .18) + fold(202, 340, 188, 332, 180, 320, 3, '#2a0a24', .18) + (long ? fold(136, 340, 130, 366, 126, 396, 5) + fold(194, 336, 202, 366, 204, 394, 5) + fold(160, 350, 156, 376, 154, 400, 4, '#2a0a24', .15) : '');
  function top(K, T, B, ink) {
    const f = K.fill(T), long = !!T.long, base = long ? LONG : BODY, d = base + (T.cut === 'shirt' ? 'L166 292L144 237Z' : 'Q167 270 144 237Z'), end = long ? 400 : 354, dark = T.print === 'glass' ? '#0009' : ink;
    let inner = (T.fill && !T.art ? K.weave(d, .14) : '') + bodyFolds(long), over = '';
    if (T.cut === 'shirt') {
      inner += `<path d="M160 290L161 ${end + 6}H175L174 290Z" fill="${f}"/><path d="M160 290L161 ${end + 6}H165L164 290Z" fill="#2a0a24" opacity=".16"/>` + stitch(`M163.500 298V${end}M172.500 298V${end}`, dark, 1, .5);
      over += [308, 327, 346, 365, 384].filter(y => y < end - 4).map(y => line(`M168 ${y - 3.500}v7`, dark, .9, .6) + button(168, y, T.stitch ? '#7a5230' : '#fff')).join('');
      const collar = 'M145 233Q132 240 128 253L150 288Q158 292 166 291Q152 268 145 233ZM188 233Q202 240 206 253L184 287Q176 292 167 291Q182 268 188 233Z';
      over += `<path d="M130 256L151 292L166 294L183 291L204 256L208 262L186 298L166 299L147 297L125 262Z" fill="#2a0a24" opacity=".2"/>` + K.piece(collar, f, ink, `<path d="M145 233Q152 268 166 291L158 291Q144 270 139 238Z" fill="#fff" opacity=".35"/>`, 2) + stitch('M133 253L151 282M201 253L183 282', dark, 1.100, .5);
      if (!T.straps && !T.stitch) { over += K.piece('M184 300H203V321Q194 328 184 321Z', f, ink, '', 1.400, false) + stitch('M186 304H201', dark, 1, .5); if (T.fill === '#f4efdc') over += '<path d="M191 292V306" stroke="#2f62d0" stroke-width="3" stroke-linecap="round"/><path d="M191 292v3" stroke="#f0b932" stroke-width="3"/>' + K.piece('M112 262Q124 250 134 250L132 243Q118 247 111 258Z', f, ink, '', 1.500, false) + button(120, 253, '#e0a92e', 2.200); }
    } else {
      if (T.print === 'check') { inner += [134, 142, 190, 198].map(x => line(`M${x} 262V${end}`, '#14060a', 1.200, .5)).join('') + `<path d="M112 350Q166 366 220 350V358Q166 374 112 358Z" fill="#14060a" opacity=".45"/>`; let r = ''; for (let i = 0; i < 9; i++) { const x = 113 + i * 11.800, y = 390 + Math.sin(i / 9 * Math.PI) * 9; r += `<path d="M${x} ${y - 5}Q${x + 1} ${y + 9} ${x + 6} ${y + 9}T${x + 12} ${y - 4}Z" fill="#1d1216" stroke="#4a0a16"/><circle cx="${x + 6}" cy="${y + 3}" r="1.200" fill="#d8c5cb"/>`; } over += r + [290, 308, 326].map(y => button(167, y, '#1d1216', 3, '#d8c5cb')).join('') + line('M167 268V336', '#14060a', 1.500, .7); }
      if (T.print === 'brocade') { over += line('M140 240Q167 280 194 240', '#8d2036', 9) + line('M140 240Q167 280 194 240', '#e3b04c', 5.500) + stitch('M140 240Q167 280 194 240', '#fff4cf', 2, 1); for (let i = 0; i <= 8; i++) { const u = i / 8, x = lerp(141, 193, u), y = 242 + Math.sin(u * Math.PI) * 24; over += `<circle cx="${x}" cy="${y}" r="2" fill="#ffeab0" stroke="#9a6d24" stroke-width=".8"/>`; } over += `<path d="M126 342Q166 354 206 342V350Q166 362 127 350Z" fill="${K.print('zari')}" stroke="${ink}" stroke-width="1.400"/>`; }
      else over += line('M142 239Q167 274 192 239', T.trim, 7) + line('M142 239Q167 274 192 239', ink, 1.200, .5) + stitch('M138 243Q167 284 196 243', ink, 1.100, .55);
    }
    if (T.art) { // hand-painted word and doodles
      const w = (p, c) => line(p, '#3a1624', 7.500, .22, 'transform="translate(1.500 2)"') + line(p, c, 6);
      over += w('M139 336v-15M139 326q6-10 10 0v10M149 326q6-10 10 0v10', '#1f7a6d') + w('M178 322v14M178 329a7 7.500 0 1 0-1 4', '#d3213f') + w('M194 312v24M194 329a6 7.500 0 1 0-1 4', '#2b6fc0') + w('M200 330h11a6 7 0 1 0-3 6', '#a3173c') +
        line('M140 304q5-12 10 0t10 0 10 0 10-1 10 0 10-2', '#e8562f', 4.500) + line('M140 298q5-12 10 0t10 0 10 0 10-1 10 0 10-2', '#f0b932', 2.500) + '<circle cx="146" cy="354" r="7" fill="#f0b932"/><circle cx="146" cy="354" r="3" fill="#fff"/><path d="M164 348l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#8a5fb0"/><path d="M190 350q8-8 14 0-4 12-14 16-8-8-10-14 4-8 10-2z" fill="#d3213f"/><path d="M127 372q10-8 20 0t20 0 20 0 20 0" stroke="#2b6fc0" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M125 382q10-8 20 0t20 0 20 0 24 0" stroke="#1f7a6d" stroke-width="3" fill="none" stroke-linecap="round"/><g fill="#f58fb4"><circle cx="134" cy="286" r="3"/><circle cx="200" cy="286" r="3"/><circle cx="208" cy="372" r="2.500"/></g>';
    }
    if (T.stitch) { over += line('M118 366Q166 380 215 366M116 388Q166 402 217 387', '#a48a5a', 1.600); for (let i = 0; i < 12; i++) { const x = 122 + i * 8, y = 376 + Math.sin((i + .5) / 12 * Math.PI) * 10; over += `<path d="M${x} ${y - 5}l4 5-4 5-4-5z" fill="${i % 2 ? '#a48a5a' : '#8c4a32'}"/><circle cx="${x + 4}" cy="${y}" r="1" fill="#8c4a32"/>`; } over += [272, 283, 294].map(y => line(`M136 ${y}l5 4 5-4M188 ${y}l5 4 5-4`, '#a48a5a', 1.600)).join(''); }
    if (T.print === 'glass') over += line('M116 390Q166 402 217 389', T.trim, 3.500);
    if (T.straps) over += [['M126 247C120 280 125 312 129 342', 1], ['M205 247C211 280 207 312 203 342', 0]].map(([p, n]) => line(p, '#5f3614', 9) + line(p, '#a8703f', 6.500) + stitch(p, '#f1cf9d', 1, .9) + `<rect x="${n ? 118 : 203}" y="286" width="11" height="13" rx="2.500" fill="#f0c04a" stroke="#8a5a14" stroke-width="1.400"/><rect x="${n ? 121 : 206}" y="289.500" width="5" height="6" rx="1" fill="#8a5a14"/>`).join('');
    if (B.shape === 'skirt') over += K.piece('M127 336Q166 349 205 336L206 351Q166 364 126 351Z', '#ee6f99', '#a32c5d', '<path d="M126 336Q166 349 206 336V341Q166 354 126 341Z" fill="#fff" opacity=".35"/>', 1.800) + stitch('M128 349Q166 361 204 349', '#fff', 1.100, .8) + K.piece('M183 350Q170 338 168 346T183 353Q196 362 199 354T183 350ZM181 353L174 378L182 372L186 354ZM185 353L194 376L186 373L182 354Z', '#f58fb4', '#a32c5d', '', 1.500, false) + '<circle cx="183" cy="351" r="4" fill="#ee6f99" stroke="#a32c5d" stroke-width="1.300"/>';
    return K.piece(d, f, ink, inner) + over;
  }
  function drape(K) { // the saree across her chest
    const ink = '#9a6d24', f = K.print('brocade', 'rotate(-28)');
    let s = K.piece('M188 238L213 246Q219 290 208 324Q178 360 128 374L124 342Q176 316 188 238Z', f, ink, [0, 1, 2, 3].map(i => fold(194 + i * 5, 242, 196 + i * 5, 306, 128, 348 + i * 7, 4, '#6b4410', .28)).join(''));
    s += `<path d="M188 238Q176 316 124 342L125 349Q184 322 195 240Z" fill="${K.print('zari', 'rotate(-40)')}" stroke="${ink}" stroke-width="1.300"/>`;
    return s + K.piece('M126 340Q178 330 208 342L211 368Q168 394 119 380Q121 358 126 340Z', f, ink, [0, 1, 2, 3, 4].map(i => fold(124 - i * 3, 348 + i * 12, 168, 358 + i * 13, 212, 346 + i * 10, 4, '#6b4410', .24)).join(''));
  }
  const pallu = K => { const ink = '#9a6d24'; let s = ''; for (let i = 0; i < 6; i++) s += line(`M${219 + i * 6} 500q-2 8 0 15`, '#d9a441', 2) + `<circle cx="${219 + i * 6}" cy="517" r="2.600" fill="#b5172f"/>`; return s + K.piece('M201 240L220 252C238 326 252 420 252 498Q234 508 214 502C218 430 214 330 200 262Z', K.print('brocade'), ink, `<path d="M208 446L256 440V512H208Z" fill="${K.print('zari')}"/><path d="M208 412L256 408V418L208 422Z" fill="${K.print('zari')}"/>` + fold(208, 262, 226, 380, 226, 500, 5, '#6b4410', .3) + fold(214, 262, 238, 380, 240, 500, 4, '#6b4410', .25)); };
  function jacketOf(K, j) {
    if (j === 'hoodie') {
      const f = K.print('marl'), ink = '#54303d', pocket = (d, l) => K.piece(d, f, ink, '', 1.700) + stitch(l, ink, 1.200, .7);
      let rib = ''; for (let i = 0; i < 9; i++) rib += line(`M${113 + i * 4} 392l-1 14M${188 + i * 4} 393l1 14`, ink, 1.200, .5);
      const L = 'M143 235C122 240 109 252 107 272C110 288 120 296 123 310C122 340 117 374 112 404Q130 412 147 409C150 370 152 330 151 312C150 290 148 262 143 235Z', R = 'M191 235C212 240 222 252 224 272C221 288 212 296 209 310C210 340 215 374 221 404Q204 412 189 409C186 370 184 330 185 312C186 290 188 262 191 235Z';
      const zip = d => line(d, '#2f1a22', 4.500) + line(d, '#e8dcd2', 2.400, 1, 'stroke-dasharray="1.500 2"');
      return { top: [L, R].map(d => K.piece(d, f, ink, fold(122, 262, 134, 300, 128, 350, 6) + fold(212, 262, 200, 300, 206, 350, 5) + `<path d="M108 390H226V414H108Z" fill="#54303d" opacity=".25"/>`)).join('') + rib + pocket('M118 356L140 346L145 384L115 386Z', 'M121 358L138 350') + pocket('M216 356L195 346L190 384L219 386Z', 'M213 358L197 350') + zip('M146 254C150 290 153 312 149 408') + zip('M189 254C185 290 183 312 187 408') + '<rect x="183" y="300" width="6" height="11" rx="2" fill="#e8dcd2" stroke="#2f1a22"/>' + line('M143 262q-5 38-1 62M192 262q5 34 1 56', '#241820', 3.200) + '<path d="M140 322h5l1 9h-7zM191 316h5l1 9h-7z" fill="#e0a92e" stroke="#8a5a14"/>',
        back: K.piece('M117 263C106 226 126 206 166 206C207 206 226 226 215 263Q200 272 186 253Q166 236 148 253Q133 272 117 263Z', f, ink, fold(124, 250, 126, 226, 150, 212, 5) + fold(208, 250, 208, 226, 182, 212, 5)) + K.piece('M130 255C124 230 140 218 166 218C194 218 208 230 202 255Q194 250 186 244Q166 232 148 244Q138 250 130 255Z', '#9b7380', ink, `<ellipse cx="166" cy="246" rx="34" ry="16" fill="#3a1624" opacity=".4"/>`, 1.600) };
    }
    if (j === 'coat') {
      const ink = '#0f0d12', f = K.grad([[0, '#3d3944'], [1, '#232027']]), d = 'M144 235L127 245Q118 254 119 270C121 286 126 296 128 308C127 340 124 374 121 400L144 409L167 398L190 409L212 400C209 374 207 340 206 308C208 296 213 286 215 270Q215 254 207 245L190 235L168 300Z';
      const pin = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => line(`M${122 + i * 10} 240V410`, '#fff', .7, .13)).join(''), lapel = 'M144 235L131 249L138 266L132 272L166 304L168 300ZM190 235L203 249L196 266L202 272L170 304L168 300Z';
      return { top: K.piece(d, f, ink, pin + fold(130, 290, 140, 330, 134, 380, 5, '#000', .4) + fold(204, 290, 196, 330, 202, 380, 5, '#000', .4)) + line('M168 303V398', ink, 2) + K.piece(lapel, '#34303a', ink, '', 1.700, false) + stitch('M135 250L142 266M199 250L192 266', '#8b8595', 1, .7) + [318, 337, 356, 375].map(y => button(173, y, '#c9a45a', 3.200, '#5f4413')).join('') + [['M131 346h19v6h-19z'], ['M183 346h19v6h-19z'], ['M183 310h15v5h-15z']].map(([p]) => K.piece(p, '#1b181f', '#68626f', '', 1.100, false)).join('') + line('M176 337Q186 356 194 346', '#e0b550', 1.800) + '<path d="M184 310l3-8 4 3 3-5 3 10z" fill="#d3213f" stroke="#7d0d2a"/>', back: '' };
    }
    return { top: '', back: '' };
  }
  function sleeve(K, T, jacket, ink) {
    const F = 'M-14-9C-24 5-22 32-16 52Q0 60 16 52C20 32 19 5 10-11Q-2-20-14-9Z';
    if (jacket === 'hoodie') { const f = K.print('marl'), i = '#54303d'; let r = ''; for (let n = 0; n < 6; n++) r += line(`M${-9 + n * 4} 77v9`, i, 1.200, .6); return K.piece('M-15-10C-26 6-23 34-18 52C-16 64-14 72-13 80H13C14 70 17 62 18 50C21 32 20 4 10-12Q-2-20-15-10Z', f, i, fold(-13, 44, 0, 50, 14, 44, 3) + fold(-14, 56, 0, 62, 14, 55, 3) + fold(-8, -6, -14, 16, -12, 40, 4)) + K.piece('M-14 75Q0 79 14 75L12 87Q0 91-12 87Z', '#a9848f', i, r, 1.700); }
    const f = K.fill(T), s = T.sleeve, d = { roll: F, elbow: F, half: 'M-15-9C-29 4-30 28-25 45Q0 54 23 45C26 25 21 2 10-11Q-2-20-15-9Z', short: 'M-14-9C-24 2-25 20-21 34Q0 43 19 34C22 19 19 2 10-11Q-2-20-14-9Z' }[s];
    let o = K.piece(d, f, ink, fold(-7, -8, -15, 12, -12, 40, 4) + fold(6, -6, 12, 12, 9, 34, 3));
    if (s === 'roll') o += K.piece('M-18 40Q0 50 18 40L17 57Q0 66-17 57Z', f, ink, '<path d="M-18 40Q0 50 18 40V46Q0 56-18 46Z" fill="#fff" opacity=".3"/>', 1.800) + stitch('M-16 53Q0 62 16 53', ink, 1.100, .5) + line('M-17 48Q0 57 17 48', ink, 1, .4);
    if (s === 'elbow') o += `<path d="M-17 40Q0 50 17 40L16 54Q0 63-16 54Z" fill="${K.print('zari')}" stroke="${ink}" stroke-width="1.600"/>`;
    if (s === 'half') o += line('M-24 41Q0 50 22 41', T.trim, 5) + stitch('M-24 38Q0 47 22 38', ink, 1, .5) + line('M-18 12q6-8 10 0t10 0', '#2b6fc0', 3) + '<circle cx="6" cy="26" r="4" fill="#d3213f"/>';
    if (s === 'short') o += T.print === 'glass' ? line('M-20 31Q0 40 18 31', T.trim, 4.500) : [0, 1, 2, 3].map(i => `<path d="M${-21 + i * 10} 33Q${-20 + i * 10} 45 ${-16 + i * 10} 45T${-10 + i * 10} 34Z" fill="#1d1216" stroke="#4a0a16"/>`).join('');
    return o;
  }
  function bottoms(K, B, S) {
    const ink = inkOf(B), f = K.fill(B), sk = SKIN_LEG(K, S);
    if (B.shape === 'skirt') return { edge: y => [lerp(130, 84, (y - 340) / 126), lerp(202, 246, (y - 340) / 126)], hip: pleats(K, B, { t: [130, 202, 340], b: [83, 247, 462], n: 8, ink, lace: 1, sh: '#8a1145' }), leg: sk + K.piece('M-10 138Q0 142 11 138L10 173H-9Z', '#fff', '#b9a3b0', line('M-6 144V172M-1 145V172M4 145V172M8 144V172', '#c9b7c2', 1, .7) + '<path d="M-12 143Q0 148 12 143V148Q0 153-12 148Z" fill="#f07ca2"/>', 1.700), shoe: 'sneaker' };
    if (B.shape === 'long') return { edge: y => [lerp(130, 80, (y - 340) / 172), lerp(202, 250, (y - 340) / 172)], hip: pleats(K, B, { t: [130, 202, 340], b: [78, 252, 508], n: 10, ink, band: .15, bulge: 6, sh: '#6b4410' }), leg: sk, shoe: 'sandal' };
    if (B.shape === 'mundu') {
      const d = 'M125 338H207C217 386 226 440 229 494Q198 508 166 500Q134 510 103 497C106 440 115 386 125 338Z';
      return { edge: y => [lerp(125, 104, (y - 338) / 158), lerp(207, 228, (y - 338) / 158)], hip: K.piece(d, K.grad([[0, '#fffef9'], [1, '#f4ecd9']]), '#8d7f62', K.weave(d, .1) + '<path d="M125 338C115 386 106 440 103 497L132 502C128 440 132 386 142 338Z" fill="#8d7f62" opacity=".28"/>' + fold(138, 350, 160, 400, 206, 372, 6, '#6b5c3c', .22) + fold(132, 380, 164, 440, 212, 412, 7, '#6b5c3c', .2) + fold(126, 420, 160, 474, 216, 452, 6, '#6b5c3c', .16) + fold(150, 345, 146, 420, 142, 500, 5, '#6b5c3c', .2) + `<path d="M184 338C196 390 204 440 205 506H232C228 440 218 386 207 338Z" fill="#fffdf6"/><path d="M184 338C196 390 204 440 205 506" stroke="#b9a983" stroke-width="2" fill="none"/><path d="M187 338C199 390 207 440 208 506H221C218 440 210 390 196 338Z" fill="${K.print('zari')}"/><path d="M200 338C214 390 222 440 225 506H228C225 440 216 386 204 338Z" fill="#b5172f"/><path d="M100 484Q134 498 166 488Q198 496 232 480V496Q198 510 166 502Q134 512 100 499Z" fill="#d9a441"/>` + line('M100 484Q134 498 166 488Q198 496 232 480', '#9a6d24', 1.300)) + K.piece('M124 334Q166 348 208 334L209 350Q166 364 123 350Z', '#fffdf6', '#8d7f62', fold(130, 342, 166, 354, 204, 342, 4, '#6b5c3c', .25), 1.800), leg: sk, shoe: 'sandal' };
    }
    const wide = B.shape === 'wide', slim = B.shape === 'slim', jean = slim || B.fill === '#a9c6e2';
    const L = slim ? 'M-23-8C-22 40-14 70-14 90C-14 120-11 145-10 166Q1 170 13 166C14 142 16 118 15 90C17 66 23 40 24-8Z' : wide ? 'M-25-8C-24 40-21 80-24 110C-26 140-29 160-29 178Q3 190 36 178C34 158 29 130 26 104C23 80 25 40 26-8Z' : 'M-23-8C-22 40-16 70-16 94C-17 130-18 155-18 176Q2 184 22 176C21 150 19 120 18 94C19 66 23 40 24-8Z';
    const gold = '#e0a04a', wash = '#fff', low = slim ? 164 : 176;
    let inn = fold(-12, 78, 2, 86, 14, 80, 4) + fold(-13, 96, 0, 100, 14, 93, 3) + fold(-10, 20, -4, 60, -8, 130, 4, '#2a0a24', .16);
    if (jean) inn += `<ellipse cx="3" cy="44" rx="9" ry="40" fill="${wash}" opacity="${slim ? .1 : .3}" ${K.soft}/><ellipse cx="2" cy="104" rx="8" ry="18" fill="${wash}" opacity="${slim ? .1 : .28}" ${K.soft}/>` + K.weave(L, slim ? .12 : .34) + stitch(`M${slim ? -11 : -18} 10L${slim ? -8 : -22} ${low}`, gold, 1.300, .9); else if (!B.print) inn += line(`M3 0L5 ${low}`, '#fff', 1.600, .18) + line(`M5 0L7 ${low}`, '#000', 1.600, .3);
    let leg = K.piece(L, f, ink, inn);
    if (slim) leg += stitch('M-9 160Q1 164 12 160', gold, 1.300); else if (wide && jean) { for (let i = 0; i < 16; i++) leg += line(`M${-28 + i * 4.200} ${179 + Math.sin(i / 15 * 3.140) * 6}l${i % 2 ? 1 : -1} 5`, '#dfeaf5', 1.500); leg += stitch('M-28 170Q3 182 35 170', gold, 1.300); } else if (wide) leg += line('M-28 173Q3 185 35 173', B.trim, 5) + stitch('M-28 166Q3 178 34 166', '#d9a94a', 1.600); else leg += stitch('M-17 169Q2 177 21 169', '#8b8595', 1.200);
    let hip = K.piece('M127 336H206C208 350 209 362 208 372Q188 384 167 372Q146 386 125 372C124 360 125 350 127 336Z', f, ink, (jean ? K.weave('M124 334H210V386H124Z', slim ? .12 : .34) : '') + fold(160, 360, 150, 364, 134, 356, 4) + fold(174, 360, 186, 364, 200, 356, 4)) + line('M167 350V371', ink, 1.600) + (jean ? stitch('M171 350Q174 364 168 369M132 350Q136 364 150 352M202 350Q198 364 184 352', gold, 1.300) + '<circle cx="138" cy="353" r="1.600" fill="#d97b3a"/><circle cx="196" cy="353" r="1.600" fill="#d97b3a"/>' : line('M133 350L140 366M201 350L194 366', '#fff', 1.200, .3));
    hip += K.piece('M126 334Q166 347 207 334L208 347Q166 360 125 347Z', jean ? f : '#1a1619', ink, '', 1.600) + (jean ? stitch('M127 345Q166 357 206 345', gold, 1.200) + button(168, 347, '#d99a4a', 3.600, '#7a4a14') : '<rect x="159" y="342" width="17" height="13" rx="2" fill="none" stroke="#d9a94a" stroke-width="2.600"/>') + [140, 154, 184, 197].map(x => `<rect x="${x - 2}" y="${339 + Math.sin((x - 126) / 81 * 3.140) * 6}" width="4" height="14" fill="${jean ? B.fill : '#2b272d'}" stroke="${ink}" stroke-width="1"/>`).join('');
    return { hip, leg, shoe: 'sneaker', over: !slim, stiff: 1 };
  }

  /* ---- skin parts ---- */
  const SKIN_LEG = (K, S) => K.piece('M-17-12C-18 40-13 70-13 90C-15 118-9 145-8 172H9C11 145 16 118 14 90C16 66 19 40 18-12Z', K.grad([[0, S.a], [1, S.b]], 'x1="0" x2="1"'), S.line, `<path d="M-20-12C-18 40-13 70-13 90C-15 118-9 145-8 172H-3C-4 145-9 118-7 90C-6 60-10 30-9-12Z" fill="${S.c}" opacity=".7"/><ellipse cx="3" cy="87" rx="7" ry="5" fill="#ef8f7c" opacity=".35"/>` + line('M-4 95Q3 99 9 94', S.line, 1.300, .5), 1.900, false);
  const SKIN_ARM = (K, S) => K.piece('M-12-8C-14 18-11 34-11 48C-12 64-8 80-7 97H8C9 80 13 64 12 48C13 34 14 16 12-8Q0-17-12-8Z', K.grad([[0, S.a], [1, S.b]], 'x1="0" x2="1"'), S.line, `<path d="M-15-8C-14 18-11 34-11 48C-12 64-8 80-7 97H-3C-4 80-7 64-6 48C-6 34-8 14-6-10Z" fill="${S.c}" opacity=".7"/>` + line('M2 47q5 3 8 0', S.line, 1.200, .5), 1.900, false);
  function hands(K, S, mehndi) {
    const fin = (list, w) => list.map(([x, y, X, Y]) => line(`M${x} ${y}L${X} ${Y}`, S.line, w + 3)).join(''), fil = (list, w) => list.map(([x, y, X, Y]) => line(`M${x} ${y}L${X} ${Y}`, S.b, w)).join('');
    const m = '#a5381c', art = mehndi ? line('M-3 8q4-6 7 0t-3 6q-5 0-4-5M-6 4h13M-5 1.500h11', m, 1.200) + [[-5, 17], [0, 18], [4, 17]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1" fill="${m}"/>`).join('') + line('M-6 20l-1 6M-1 21v7M4 20v6', m, 1, .9) : '';
    const palm = K.piece('M-7-6H8C9 2 12 6 11 13Q9 21 1 21T-9 14C-10 6-8 0-7-6Z', S.b, S.line, `<path d="M-11-6H-4C-5 4-7 10-3 21H-12Z" fill="${S.c}" opacity=".5"/>`, 1.800, false);
    const rel = [[-6, 14, -7, 26], [-2, 16, -3, 30], [3, 16, 2, 30], [7, 14, 6, 26]], th = [[8, 5, 13, 16]], op = [[-6, 12, -11, 27], [-2, 14, -4, 33], [3, 14, 4, 33], [7, 12, 12, 27]], to = [[8, 6, 19, 11]];
    const mk = (f, t) => fin(f, 5) + fil(f, 5) + palm + fin(t, 5) + fil(t, 5) + `<path d="M-6 0H7V16H-7Z" fill="${S.b}"/>` + art + f.map(([, , X, Y]) => `<ellipse cx="${X}" cy="${Y + .5}" rx="1.500" ry="1.900" fill="${mehndi ? '#d3213f' : S.a}"/>`).join('');
    return { relax: mk(rel, th), open: mk(op, to) };
  }
  function shoe(K, S, kind, her) {
    if (kind === 'sandal') return K.piece('M-9-14H9C9 0 12 6 21 11Q30 15 29 21H-10Q-13 6-9-14Z', S.b, S.line, `<path d="M-13-14H-3C-5 0-8 10-4 22H-14Z" fill="${S.c}" opacity=".6"/>`, 1.900, false) + line('M24 16v4M20 14v5', S.line, 1.100, .6) + K.piece('M-12 19Q8 23 31 19Q32 27 27 27H-9Q-13 27-12 19Z', her ? '#a06f1c' : '#6d4423', '#3f2410', '', 1.700, false) + (her ? line('M-10 6Q2 2 12 6M4 20Q10 8 20 12', '#e3b04c', 4) + line('M-10 6Q2 2 12 6M4 20Q10 8 20 12', '#8a5a14', 1, .6) + '<circle cx="13" cy="11" r="3.200" fill="#d3213f" stroke="#8a5a14"/>' : line('M2 20Q8 7 22 14M-10 12Q0 8 8 14', '#4a2a13', 5.500) + stitch('M2 20Q8 7 22 14', '#c99455', 1.100));
    const up = her ? '#fffdfd' : '#f6efe0', ac = her ? '#d3213f' : '#3f6f95', ink = her ? '#8d6f7d' : '#6b5b45';
    return K.piece('M-12-6Q-15 12-12 22H29Q33 10 19 5Q12 2 9-7Q-2-1-12-6Z', up, ink, `<path d="M-16-8H-7Q-9 10-6 24H-16Z" fill="${ac}" opacity=".9"/><path d="M16 22Q18 10 34 12V24H16Z" fill="${mix(up, .1)}"/><path d="M-4 22Q4 6 12 22" stroke="${ac}" stroke-width="3.500" fill="none"/>`, 1.900, false) + stitch('M16 21Q18 11 27 10', ink, 1, .7) + K.piece('M-13 18Q8 22 31 18Q33 28 27 28H-9Q-14 28-13 18Z', her ? '#d3213f' : '#fff', her ? '#7d0d2a' : ink, '<path d="M-14 17Q8 21 32 17V21Q8 25-14 21Z" fill="#fff" opacity=".8"/>', 1.700, false) + line('M5 1l7-3M9 6l7-3M13 9l6-3', ac, 2.200) + line('M-11-5Q-2 0 8-6', her ? '#f7a3c0' : ink, 2.600);
  }

  /* ---- hair: masses filled with many strands that follow the flow ---- */
  function strands(A, B, n, cols, w = 1.700, o = .5) { let s = ''; n = Math.ceil(n * .62); for (let i = 0; i <= n; i++) { const j = Math.sin(i * 12.900) * .5, u = Math.max(0, Math.min(1, (i + j * .9) / n)), p = A.map((a, k) => [lerp(a[0], B[k][0], u) + j * 4, lerp(a[1], B[k][1], u) + j * 3]); s += line(`M${p[0]}C${p[1]} ${p[2]} ${p[3]}`.replace(/(\.\d)\d+/g, '$1'), cols[i % cols.length], w * [.8, 2.300, .6, 1.300, 3, .7, 1.700][i % 7], o * [1, .45, 1.100, .7, .5, 1, .55][i % 7]); } return s; }
  const HC = ['#120709', '#5a323e', '#170a0f', '#7d4959', '#1a0c12', '#6b3b47', '#0f0608'], HINK = '#14070c';
  function hairOf(K, style) {
    const g = K.grad([[0, '#40222d'], [.5, '#2b161e'], [1, '#4a2733']]), p = (d, st, w = 2.200) => K.piece(d, g, HINK, st, w, false), H = {};
    if (style === 'pony') H.back = { rest: [[112, 118], [76, 122], [58, 158], [56, 204], [58, 246], [56, 290], [48, 336]], svg: p('M112 104C62 98 32 142 42 200C49 240 26 268 32 330C44 322 52 310 56 298C56 318 52 336 44 352C64 346 78 330 84 312C86 324 84 334 80 344C100 324 110 284 106 244C104 206 122 184 130 160Z', strands([[114, 104], [30, 96], [40, 220], [34, 326]], [[130, 158], [104, 190], [116, 280], [82, 342]], 22, HC) + strands([[104, 108], [60, 116], [62, 190], [54, 300]], [[110, 112], [74, 126], [74, 190], [66, 300]], 3, ['#d29aa6'], 2.200, .4)) + K.piece('M100 100Q116 96 124 108Q130 130 122 148Q110 152 102 140Q94 118 100 100Z', '#ee6f99', '#a32c5d', line('M104 106Q114 120 108 144M112 102Q122 120 116 148', '#a32c5d', 1.700, .7) + line('M108 103Q118 120 112 146', '#fff', 1.500, .6), 1.800) };
    if (style === 'open') {
      H.back = { rest: [[168, 120], [168, 170], [168, 220], [168, 270], [168, 320], [168, 366]], svg: p('M84 120C54 170 68 226 56 282C52 314 60 336 52 356C70 356 80 346 86 334C88 350 86 360 80 372C100 368 114 354 122 336C124 348 122 358 118 368C136 354 140 320 140 290L142 220H214L218 300C218 326 224 340 222 356C234 348 240 338 244 326C248 336 248 344 246 352C264 334 266 300 260 262C254 220 270 176 254 120Z', strands([[96, 110], [48, 180], [82, 250], [56, 352]], [[150, 120], [128, 200], [140, 270], [120, 364]], 20, HC) + strands([[200, 120], [214, 190], [212, 270], [224, 350]], [[250, 110], [270, 190], [248, 260], [252, 340]], 14, HC) + line('M76 172C68 214 80 250 70 306M256 176C260 220 250 250 256 300', '#d29aa6', 3, .35)) };
      H.lock = { rest: [[116, 176], [108, 214], [108, 250], [108, 290], [104, 340]], svg: p('M108 170C92 222 110 262 96 316C93 332 98 342 94 352C106 348 112 340 116 330C117 338 116 344 114 350C130 330 136 296 131 258C128 232 124 212 122 190Z', strands([[108, 172], [92, 230], [110, 270], [94, 348]], [[122, 190], [128, 230], [138, 280], [114, 346]], 10, HC)) };
    }
    if (style === 'bun') H.back = { stiff: 1, rest: [[118, 108], [96, 98], [74, 88]], svg: p('M120 92C110 46 56 46 50 88C46 128 96 140 122 114Z', strands([[118, 94], [96, 44], [54, 56], [54, 92]], [[118, 112], [98, 100], [82, 84], [92, 72]], 12, HC) + line('M60 84Q64 62 88 62', '#d29aa6', 4, .45)) + K.piece('M103 76Q122 92 112 122Q104 122 99 116Q110 94 98 80Z', '#d3213f', '#7d0d2a', line('M104 82Q114 98 106 118', '#fff', 1.400, .6), 1.600) + flower(66, 58, 8) + flower(80, 50, 6) };
    H.crownBack = K.piece('M82 152C76 78 120 42 172 44C230 46 262 92 253 148C251 164 246 176 236 184L112 206C92 192 84 172 82 152Z', '#1b0d13', HINK, '', 0, false);
    const m1 = 'M184 60C176 100 152 124 128 136C117 156 122 188 114 222C103 208 100 184 105 158C97 156 90 163 88 180C73 150 71 122 79 100C93 56 134 34 184 39Z', m2 = 'M180 39C232 36 264 74 262 122C264 158 255 190 241 218C244 186 241 156 230 134C208 122 190 98 184 60Z', m3 = 'M185 66C192 104 214 126 221 142Q227 160 221 180Q214 154 200 136Q184 112 183 66Z';
    H.front = p(m1, strands([[184, 38], [120, 32], [62, 78], [88, 178]], [[185, 62], [176, 100], [134, 126], [114, 220]], 26, HC) + `<path d="M88 112L96 98L99 108L108 86L113 98L124 74L130 88L143 66L150 78L164 60L172 70L176 58Q120 50 88 112Z" fill="#e0a9b6" opacity=".42"/>`) + p(m2, strands([[182, 38], [242, 34], [272, 92], [244, 212]], [[185, 62], [190, 100], [216, 126], [238, 180]], 20, HC) + `<path d="M196 62L206 74L210 66L220 84L225 78L233 98L239 94L246 116Q236 72 196 62Z" fill="#e0a9b6" opacity=".38"/>`) + p(m3, strands([[184, 66], [190, 104], [206, 122], [220, 176]], [[186, 66], [198, 108], [220, 130], [222, 176]], 4, HC), 1.600) + line('M104 164C100 176 102 192 108 204M246 186C250 178 252 168 252 158', '#8a5061', 1.500, .7);
    return H;
  }
  function babaHair(K) {
    const g = K.grad([[0, '#34303d'], [1, '#110f16']]), ink = '#07060a', d = 'M100 174C70 156 60 118 74 90C62 62 92 26 126 30C140 4 188 0 208 18C242 14 270 48 260 80C274 102 264 134 247 153C246 132 240 118 230 108C218 120 200 116 191 102C178 118 148 124 126 114C114 126 109 144 108 164Z';
    let s = ''; const C = [[90, 92, 17], [112, 62, 18], [146, 46, 18], [182, 42, 18], [214, 54, 18], [240, 84, 17], [124, 92, 15], [158, 82, 16], [194, 80, 16], [222, 92, 14], [88, 130, 14], [248, 118, 12], [168, 106, 11], [104, 150, 10], [134, 34, 11], [204, 28, 11], [102, 78, 12], [130, 72, 12], [168, 62, 13], [204, 72, 12], [230, 70, 12], [160, 30, 12], [184, 24, 10], [104, 44, 11], [78, 108, 11], [96, 114, 11], [140, 104, 10], [208, 102, 10], [252, 98, 11], [110, 128, 9], [186, 96, 9], [238, 108, 9]];
    for (const [x, y, r] of C) { const a = Math.round(Math.sin(x * 3.100 + y) * 70), arc = (k, c, w, o, dy = 0) => line(`M${-r * k} ${r * k * .5 + dy}C${-r * k * 1.100} ${-r * k * .7} ${r * k * .5} ${-r * k * 1.200} ${r * k} ${-r * k * .1 + dy}`, c, w, o); s += `<g transform="translate(${x} ${y}) rotate(${a})">${arc(1.150, '#07060a', 3.400, .7, 3)}${arc(1.080, '#5d566e', 2.400, .8)}${arc(.8, '#2d2836', 3, .9, 1)}${arc(.72, '#4a4358', 1.700, .9)}${arc(.42, '#6b647c', 1.500, .6, 2)}${a < 30 ? line(`M${-r * .6} ${-r * .52}Q${-r * .1} ${-r * .95} ${r * .45} ${-r * .62}`, '#a9a1bb', 1.500, .55) : ''}</g>`; }
    const nape = K.piece('M112 140C82 160 88 186 72 200C82 206 90 202 94 196C90 214 78 222 80 236C94 236 100 226 102 216C104 230 100 240 106 250C120 240 128 214 122 184Z', g, ink, line('M100 170C94 186 96 200 90 214M112 186C108 204 112 220 108 236M106 160C98 180 104 196 98 210M118 180C116 204 118 216 112 236', '#6a6474', 2.200, .75), 2, false);
    return { back: { rest: [[110, 150], [104, 180], [100, 206], [96, 244]], svg: nape }, crownBack: K.piece('M88 150C82 86 122 46 172 46C226 46 254 90 244 130Q240 156 232 166L112 184Q92 172 88 150Z', '#110e14', ink, '', 0, false), front: K.piece(d, g, ink, s + '<path d="M108 164C109 144 114 126 126 114C148 124 178 118 191 102C200 116 218 120 230 108L232 98C214 108 198 100 190 88C174 106 148 110 122 102C104 118 100 140 98 160Z" fill="#07060a" opacity=".5"/>', 2.200, false) };
  }

  /* ---- the still part of the face (eyes and mouth are painted live, see drawFace) ---- */
  const FACE_D = { girl: 'M108 130C105 176 118 206 152 225Q172 236 194 223C226 203 237 172 235 130C232 92 205 76 172 76C135 76 110 95 108 130Z', baba: 'M106 126C103 176 112 206 146 226Q172 238 200 224C230 206 238 174 236 126C232 90 205 74 172 74C135 74 110 92 106 126Z' };
  function faceOf(K, who, S) {
    const her = who === 'girl', d = FACE_D[who], ear = K.piece('M110 158C99 150 89 160 93 176C96 190 105 196 112 191Z', S.b, S.line, `<path d="M104 164q-8 6 0 18" stroke="${S.c}" stroke-width="5" fill="none"/>`, 1.900, false) + line('M106 166q-8 4-2 15', S.line, 1.500, .6);
    let inn = her ? `<path d="M100 70H240V130Q226 138 212 124Q196 114 184 94Q168 124 128 142L118 216Q98 190 98 120Z" fill="${S.c}" opacity=".5" ${K.soft}/><path d="M100 70H240V122Q226 128 214 116Q196 106 184 86Q168 116 126 134L112 210Q98 190 98 120Z" fill="${S.c}" opacity=".45"/>` : `<path d="M96 70H242V126Q214 130 196 114Q170 130 130 124Q118 136 116 170L122 222Q96 190 96 120Z" fill="${S.c}" opacity=".62"/>`;
    inn += `<ellipse cx="178" cy="214" rx="26" ry="16" fill="#fff" opacity=".16" ${K.soft}/><path d="M112 176C120 208 146 226 172 230Q150 236 130 222T108 176Z" fill="${S.c}" opacity=".55"/>`;
    if (!her) { inn += '<path d="M105 152C106 198 120 216 146 227Q172 240 200 225C228 208 237 180 237 150L230 172C224 190 214 196 204 192Q182 186 160 193C138 198 122 188 115 166Z" fill="#17100f" opacity=".4"/>'; for (let i = 0; i < 120; i++) { const u = i / 119, a = Math.PI * (1.030 - u * 1.060), r = .8 + (Math.sin(i * 78.200) * .5 + .5) * .2, x = 171 + Math.cos(a) * 66 * r, y = 156 + Math.sin(a) * 76 * r; inn += line(`M${x.toFixed(1)} ${y.toFixed(1)}l${((171 - x) * .07).toFixed(1)} 6`, '#17100f', 1.200, .5); } }
    const g = nid('g'); K.defs.push(`<radialGradient id="${g}" cx=".6" cy=".55" r=".65"><stop offset="0" stop-color="${mix(S.a, .28, [255, 255, 255])}"/><stop offset=".6" stop-color="${S.a}"/><stop offset="1" stop-color="${S.b}"/></radialGradient>`);
    return { face: K.piece(d, `url(#${g})`, S.line, inn, 2.200, false), ear: ear + (her ? '<circle cx="103" cy="194" r="4.500" fill="#f3c23c" stroke="#8a5a14" stroke-width="1.300"/><circle cx="101.500" cy="192.500" r="1.400" fill="#fff"/>' : '<circle cx="104" cy="192" r="3.500" fill="#1b1a20"/><circle cx="103" cy="191" r="1" fill="#fff"/>') };
  }

  const MASK = `<path d="M140 212L136 250Q166 272 198 250L194 212Z" fill="#b3142e"/><path d="M138 236q28 14 58 0M140 246q26 14 56 0" stroke="#7d0d20" stroke-width="3" fill="none"/><path d="M88 132C82 66 120 28 172 28C228 28 260 68 254 136C250 190 224 228 184 242C146 238 100 206 88 132Z" fill="#dc1f3c"/><path d="M88 132C82 66 120 28 172 28C130 50 112 100 122 160C128 200 150 230 184 242C146 238 100 206 88 132Z" fill="#a31029" opacity=".6"/><g fill="none" stroke="#4d0713" stroke-width="2.200"><path d="M184 176C178 130 176 80 172 28M184 176C164 130 140 80 126 44M184 176C206 134 220 84 222 48M184 176C150 196 122 200 104 188M184 176C164 206 150 222 146 230M184 176L184 242M184 176C202 206 212 218 216 226M184 176C214 194 236 194 246 180"/><path d="M106 78Q146 92 172 72Q206 90 244 84M150 128Q168 138 180 128Q196 138 210 130M128 214Q160 200 184 210Q212 200 236 206M112 196Q150 184 184 194Q220 184 246 186" opacity=".9"/></g><path d="M104 128Q132 130 174 164Q168 196 142 194Q112 190 104 128Z" fill="#17121a"/><path d="M116 144Q140 150 162 168Q156 184 142 183Q122 180 116 144Z" fill="#f4f7fb"/><path d="M252 128Q226 130 194 164Q198 194 220 192Q246 186 252 128Z" fill="#17121a"/><path d="M243 144Q222 150 205 168Q208 182 220 181Q237 178 243 144Z" fill="#f4f7fb"/><path d="M122 154Q138 158 152 168" stroke="#fff" stroke-width="3" opacity=".9"/>`;
  const ON = {
    jhumka: ['<path d="M147 243Q166 284 187 243" stroke="#d99a23" stroke-width="6" fill="none"/><path d="M147 243Q166 284 187 243" stroke="#ffe08a" stroke-width="2" stroke-dasharray="2 4" fill="none"/>', '<g fill="#e8b23c" stroke="#a87414"><circle cx="103" cy="192" r="5"/><path d="M93 210Q94 198 103 198T113 210Z"/><circle cx="96" cy="213" r="2"/><circle cx="103" cy="214" r="2"/><circle cx="110" cy="213" r="2"/></g>'],
    owl: ['<path d="M147 243Q150 300 167 330Q186 300 187 243" stroke="#6d4a2a" stroke-width="2" fill="none"/><path d="M155 332Q155 324 160 327 167 331 174 327 179 324 179 332V346Q178 358 167 358T155 346Z" fill="#7a5230"/><circle cx="167" cy="345" r="8.500" fill="#fffdf2" stroke="#d9a94a" stroke-width="1.500"/><path d="M167 340v5l4 2" stroke="#3a1624" stroke-width="1.500" fill="none"/><circle cx="162" cy="332" r="2.300" fill="#ffe08a"/><circle cx="172" cy="332" r="2.300" fill="#ffe08a"/>', ''],
    lanyard: ['<path d="M144 240Q150 300 170 344M190 240Q186 300 172 344" stroke="#2f62d0" stroke-width="7" fill="none"/><path d="M171 340v14" stroke="#8d93a0" stroke-width="4"/><rect x="157" y="352" width="29" height="38" rx="4" fill="#fff" stroke="#aab3c4" stroke-width="1.500"/><path d="M157 356q0-4 4-4h21q4 0 4 4v5h-29z" fill="#2f62d0"/><circle cx="171" cy="370" r="5" fill="#e3a47f"/><path d="M163 382h17" stroke="#aab3c4" stroke-width="3"/>', ''],
    phones: ['', '<path d="M96 158C82 40 246 22 252 150" stroke="#1c1a20" stroke-width="10" fill="none"/><path d="M98 116C104 44 230 32 246 112" stroke="#5a5764" stroke-width="3" fill="none"/><ellipse cx="100" cy="172" rx="21" ry="27" fill="#1c1a20"/><ellipse cx="97" cy="172" rx="13" ry="18" fill="#c8c2b0"/><ellipse cx="96" cy="172" rx="7" ry="10" fill="#8f8a7a"/><path d="M243 150q15 4 14 24t-16 22z" fill="#1c1a20"/>'],
    crown: ['', wear.crown], hat: ['', wear.hat], jasmine: ['', wear.jasmine],
    scarf: ['<path d="M188 340L208 338C222 376 228 420 214 462C196 452 184 424 186 396Z" fill="#1c1a20"/><path d="M194 352C208 384 212 420 208 448" stroke="#fff" stroke-width="2.500" stroke-dasharray="1 6" stroke-linecap="round" fill="none"/><g fill="none" stroke="#fff" stroke-width="2"><path d="M194 384q8-4 9 4t-7 6M202 410q8-4 9 4t-7 6M198 366q6-3 7 3"/></g><circle cx="198" cy="342" r="8" fill="#1c1a20" stroke="#fff" stroke-width="1.500"/>', '']
  };
  const GLASS = {
    none: '', black: shadesOn, shades: shadesOn.replaceAll('#6a3348', '#2c2a33').replaceAll('<path d="M124 156', '<path d="M124 150H234" stroke="#d9a94a" stroke-width="4"/><path d="M124 156'),
    round: '<path d="M130 160L105 166M174 163Q183 156 190 163" stroke="#c99a3a" stroke-width="3.500" fill="none" stroke-linecap="round"/><circle cx="152" cy="168" r="23" fill="#3b3550" opacity=".88"/><circle cx="210" cy="168" r="21" fill="#3b3550" opacity=".88"/><g fill="none" stroke="#c99a3a" stroke-width="3.500"><circle cx="152" cy="168" r="23"/><circle cx="210" cy="168" r="21"/></g><path d="M140 176L156 154M200 176L214 155" stroke="#fff" stroke-width="5" opacity=".35" stroke-linecap="round"/>',
    glasses: '<path d="M126 158L104 164" stroke="#3a3346" stroke-width="6" stroke-linecap="round"/><g fill="#cfe0f5" fill-opacity=".2" stroke="#3a3346" stroke-width="6"><path d="M126 154Q150 144 174 154Q178 190 151 191Q124 190 126 154Z"/><path d="M190 154Q212 145 234 154Q236 189 212 190Q188 189 190 154Z"/></g><path d="M174 160Q182 154 190 160" stroke="#3a3346" stroke-width="6" fill="none"/><path d="M134 180L148 158M198 180L210 158" stroke="#fff" stroke-width="4" opacity=".4" stroke-linecap="round"/>', mask: ''
  };


  /* ---- live face, painted on a small canvas. p: open, happy, gx, gy, brow, mouth, smile, o, blush ---- */
  const FBOX = [104, 116, 152, 126];
  function drawFace(c, who, p) {
    const her = who === 'girl', EY = her ? 168 : 168, ink = her ? '#241016' : '#17100f';
    const eye = (x, w, h, out) => {
      const o = Math.max(0, Math.min(1.150, p.open)), shut = lerp(7, -11, p.happy), T = lerp(shut, -h, o) * 1.333, U = lerp(shut + .5, h * lerp(.86, .55, p.happy), o) * 1.333, cy = EY + lerp(4, 3, o), gx = p.gx * 5, gy = p.gy * 4;
      const topL = () => { c.moveTo(x - w, cy + (out < 0 ? 0 : 2)); c.bezierCurveTo(x - w * .74, cy + T, x + w * .66, cy + T, x + w, cy + (out > 0 ? 0 : 2)); };
      if (o > .04) {
        c.save(); c.beginPath(); topL(); c.bezierCurveTo(x + w * .72, cy + U, x - w * .66, cy + U, x - w, cy + 2); c.clip();
        c.fillStyle = '#fffdfb'; c.fillRect(x - w - 4, EY - 40, w * 2 + 8, 80);
        const ix = x + 2 + gx, iy = EY + gy, rx = w * (her ? .8 : .7), ry = h * (her ? .92 : .84); let g = c.createLinearGradient(0, iy - ry, 0, iy + ry); g.addColorStop(0, '#210b0c'); g.addColorStop(.42, her ? '#5a2718' : '#2c140e'); g.addColorStop(.78, her ? '#a8582a' : '#54291a'); g.addColorStop(1, her ? '#e39a52' : '#8a4f2c');
        c.fillStyle = g; c.beginPath(); c.ellipse(ix, iy, rx, ry, 0, 0, 7); c.fill(); c.save(); c.clip(); c.lineWidth = .9; for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283, q = i % 2 ? 'rgba(255,205,140,.45)' : 'rgba(40,12,8,.4)'; c.strokeStyle = q; c.beginPath(); c.moveTo(ix + Math.cos(a) * rx * .45, iy + Math.sin(a) * ry * .45); c.lineTo(ix + Math.cos(a) * rx * .9, iy + Math.sin(a) * ry * .9); c.stroke(); }
        g = c.createRadialGradient(ix, iy + ry * .75, 0, ix, iy + ry * .75, rx * .9); g.addColorStop(0, 'rgba(255,214,150,.75)'); g.addColorStop(1, 'rgba(255,190,110,0)'); c.fillStyle = g; c.fillRect(ix - rx, iy - ry, rx * 2, ry * 2); c.restore();
        c.strokeStyle = '#210b0d'; c.lineWidth = 2; c.beginPath(); c.ellipse(ix, iy, rx - .8, ry - .8, 0, 0, 7); c.stroke(); c.fillStyle = '#12060a'; c.beginPath(); c.ellipse(ix, iy - 1, rx * .42, ry * .45, 0, 0, 7); c.fill();
        g = c.createLinearGradient(0, cy + T * .75 - 1, 0, cy + T * .75 + 15); g.addColorStop(0, 'rgba(60,20,50,.55)'); g.addColorStop(1, 'rgba(60,20,50,0)'); c.fillStyle = g; c.fillRect(x - w - 4, cy + T * .75 - 3, w * 2 + 8, 18);
        c.fillStyle = '#fff'; c.beginPath(); c.ellipse(ix + rx * .36, iy - ry * .42, rx * .32, ry * .27, -.4, 0, 7); c.fill(); c.beginPath(); c.arc(ix - rx * .4, iy + ry * .4, rx * .17, 0, 7); c.fill(); c.globalAlpha = .7; c.beginPath(); c.arc(ix + rx * .3, iy + ry * .52, rx * .1, 0, 7); c.fill(); c.globalAlpha = 1; c.restore();
        c.strokeStyle = her ? '#8f4a3c' : '#4a2618'; c.lineWidth = 1.500; c.globalAlpha = Math.min(1, o * 1.300); c.beginPath(); c.moveTo(x - w * .6, cy + U * .68); c.quadraticCurveTo(x, cy + U * .82, x + w * .66, cy + U * .66); c.stroke();
        c.lineWidth = 1.400; c.globalAlpha = .55 * o; c.beginPath(); c.moveTo(x - w * .8, cy + T * .75 - 1); c.quadraticCurveTo(x, cy + T * .75 - 9, x + w * .8, cy + T * .75 - 1); c.stroke(); c.globalAlpha = 1;
      }
      c.strokeStyle = c.fillStyle = ink; c.lineCap = 'round'; c.lineWidth = her ? 3.200 : 2.600; c.beginPath(); topL(); c.stroke(); // upper lash line, thicker in the middle
      c.beginPath(); topL(); c.bezierCurveTo(x + w * .6, cy + T - (her ? 6 : 3.500), x - w * .68, cy + T - (her ? 6 : 3.500), x - w, cy); c.fill();
      if (her) for (let i = 0; i < 3; i++) { const X = x + out * (w - 1 - i * 3.200), Y = cy + T * .2 * i * (o > .3 ? 1 : .5) - i * 2 * o; c.lineWidth = 2.500 - i * .4; c.beginPath(); c.moveTo(X, Y); c.quadraticCurveTo(X + out * 5, Y - 1 - 3 * p.open, X + out * (8 - i * .6), Y - 7 * lerp(p.happy > .5 ? .2 : -.5, 1, o)); c.stroke(); }
      // brow
      const by = EY - (her ? 34 : 33) - p.brow * 5 - p.happy * 2, bw = w * (her ? 1.050 : 1.280); c.lineWidth = 1; c.fillStyle = her ? '#3b2029' : '#17100f'; c.beginPath(); c.moveTo(x + out * bw, by + 6); c.quadraticCurveTo(x + out * bw * .2, by - 8, x - out * bw, by + 3 + p.sad * -5); c.quadraticCurveTo(x - out * bw * .98, by + (her ? 7 : 10) + p.sad * -5, x - out * bw * .8, by + (her ? 6.500 : 9.500) + p.sad * -4); c.quadraticCurveTo(x + out * bw * .2, by - (her ? 2 : -1), x + out * bw, by + 6); c.fill();
    };
    c.save(); c.lineJoin = 'round';
    for (const [x, r] of [[130, 17], [217, 11]]) { const g = c.createRadialGradient(x, 196, 0, x, 196, r); g.addColorStop(0, `rgba(240,95,95,${(her ? .42 : .2) + p.blush * .3})`); g.addColorStop(1, 'rgba(240,95,95,0)'); c.fillStyle = g; c.save(); c.translate(x, 196); c.scale(1, .62); c.translate(-x, -196); c.beginPath(); c.arc(x, 196, r, 0, 7); c.fill(); c.restore(); if (her) { c.strokeStyle = `rgba(214,72,84,${.35 + p.blush * .4})`; c.lineWidth = 1.500; c.lineCap = 'round'; for (const k of x < 200 ? [-6, 0, 6] : [-5, 0]) { c.beginPath(); c.moveTo(x + k + 2, 192); c.lineTo(x + k - 2, 199); c.stroke(); } } }
    if (her) { eye(151, 18, 20.500, -1); eye(208, 15.500, 20.500, 1); } else { eye(151, 15.500, 14.500, -1); eye(209, 14, 14.500, 1); }
    c.strokeStyle = her ? '#b8694f' : '#6b3a24'; c.lineCap = 'round'; c.lineWidth = 2; c.beginPath(); if (her) { c.moveTo(186, 185); c.quadraticCurveTo(190, 189, 185, 190.500); } else { c.moveTo(184, 172); c.quadraticCurveTo(196, 188, 189, 191); c.quadraticCurveTo(183, 193, 180, 190); } c.stroke(); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(184, her ? 183 : 182, 1.600, 0, 7); c.fill();
    // mouth
    const mx = 181.500, my = 205, W = lerp(lerp(12, 18, p.smile), 6.500, p.o), cy = my - 2 * p.smile * (1 - p.o), op = p.mouth * 20 + p.o * 7, lip = her ? '#d02443' : '#b85c50', lipD = her ? '#8c1230' : '#6b2a20', cv = lerp(5, 9, p.smile) * (1 - p.o);
    if (!her) { c.fillStyle = '#17100f'; c.beginPath(); c.moveTo(157, 203); c.quadraticCurveTo(168, 191, 181, 196); c.quadraticCurveTo(194, 191, 206, 201); c.quadraticCurveTo(194, 200, 181, 201); c.quadraticCurveTo(169, 200, 157, 203); c.fill(); c.globalAlpha = .92; c.beginPath(); c.moveTo(167, 219 + op * .55); c.quadraticCurveTo(181, 213 + op * .55, 196, 218 + op * .55); c.quadraticCurveTo(197, 238 + op * .2, 181, 239 + op * .2); c.quadraticCurveTo(166, 237 + op * .2, 167, 219 + op * .55); c.fill(); c.globalAlpha = 1; }
    if (op < 1.500) { c.fillStyle = lip; c.beginPath(); c.moveTo(mx - W, cy); c.quadraticCurveTo(mx - W * .4, cy - 1 - (her ? 2 : 0), mx, cy + cv * .5 - 1); c.quadraticCurveTo(mx + W * .4, cy - 1 - (her ? 2 : 0), mx + W, cy); c.quadraticCurveTo(mx, cy + cv * 2 + (her ? 5 : 3), mx - W, cy); c.fill(); c.strokeStyle = lipD; c.lineWidth = 1.800; c.beginPath(); c.moveTo(mx - W - 2, cy - 1.500); c.quadraticCurveTo(mx, cy + cv * 1.500, mx + W + 2, cy - 1.500); c.stroke(); if (her) { c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(mx + 3, cy + cv * .9 + 2.500, 4, 1.200, 0, 0, 7); c.fill(); } }
    else { const sh = () => { c.beginPath(); c.moveTo(mx - W, cy); c.bezierCurveTo(mx - W * .5, cy + cv * .5 - p.o * 6, mx + W * .5, cy + cv * .5 - p.o * 6, mx + W, cy); c.bezierCurveTo(mx + W * .95, cy + op * 1.300 + cv * .5, mx - W * .95, cy + op * 1.300 + cv * .5, mx - W, cy); c.closePath(); }; c.save(); sh(); c.fillStyle = '#6d0c22'; c.fill(); c.clip(); if (p.o < .5) { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(mx - W, cy - 2); c.lineTo(mx + W, cy - 2); c.quadraticCurveTo(mx, cy + cv + Math.min(6, op * .5) + 2, mx - W, cy - 2); c.fill(); } c.fillStyle = '#ee6f7f'; c.beginPath(); c.ellipse(mx + 1, cy + op + cv * .4 + 2, W * .62, op * .5, 0, 0, 7); c.fill(); c.restore(); c.strokeStyle = lip; c.lineWidth = her ? 3.200 : 2.400; sh(); c.stroke(); c.strokeStyle = lipD; c.lineWidth = 1.200; c.beginPath(); c.moveTo(mx - W - 1.500, cy - 1); c.bezierCurveTo(mx - W * .5, cy + cv * .5 - p.o * 6 - 1, mx + W * .5, cy + cv * .5 - p.o * 6 - 1, mx + W + 1.500, cy - 1); c.stroke(); }
    c.restore();
  }

  /* ---- a whole outfit as a list of layers, back to front ---- */
  function layers(who, fit) {
    const her = who === 'girl', S = SKIN[who], K = kitFor(), C = her ? CLOSET : BABA_CLOSET, T = C.top[fit.top], B = C.bottom[fit.bottom], ink = inkOf(T), extra = fit.extra || [], has = k => extra.includes(k), mask = fit.face === 'mask';
    const J = jacketOf(K, fit.jacket), b = bottoms(K, B, S), H = her ? hairOf(K, fit.hair) : babaHair(K), F = faceOf(K, who, S), hd = hands(K, S, her), arm = SKIN_ARM(K, S) + sleeve(K, T, fit.jacket, ink), foot = shoe(K, S, b.shoe, her);
    const watch = (a, d, e) => K.piece('M-9 80Q0 84 10 80V88Q0 92-9 88Z', a, mix(a, .5), '', 1.200, false) + `<rect x="-7" y="78" width="14" height="13" rx="3.500" fill="${d}" stroke="${mix(a, .5)}" stroke-width="1.300"/><rect x="-4.500" y="80.500" width="9" height="8" rx="1.500" fill="${e}"/>` + line('M0 81.500v3.200l2.200 1.200', '#fff', 1);
    const beads = [-8, -4, 0, 4, 8].map(x => `<circle cx="${x}" cy="${87 - x * x / 40}" r="3" fill="#221318"/><circle cx="${x - .8}" cy="${86 - x * x / 40}" r=".9" fill="#a58b94"/>`).join('');
    const bangles = B.drape ? [66, 71, 76].map((y, i) => line(`M-10 ${y}Q0 ${y + 4} 11 ${y}`, i % 2 ? '#d3213f' : '#e3b04c', 3) + line(`M-6 ${y + 1}Q0 ${y + 3} 4 ${y + 1}`, '#fff', .9, .7)).join('') : '';
    const L = [], add = (id, kind, box, svg, o = {}) => { if (svg) L.push({ id, kind, box, svg, ...o }); };
    const HB = [40, -70, 250, 330];
    if (has('wings')) add('wings', 'wings', [-46, 170, 412, 230], wear.wings);
    if (H.back) add('tail', 'strand', her ? (fit.hair === 'open' ? [40, 96, 240, 284] : [20, 40, 120, 320]) : [62, 130, 70, 130], H.back.svg, { rest: H.back.rest, stiff: H.back.stiff, anchor: 'head', slide: her && fit.hair !== 'open' });
    add('handF', 'handF', [-18, -12, 42, 54], hd.relax, { open: hd.open }); add('armF', 'armF', [-36, -26, 72, 128], arm + bangles + (her ? beads : watch('#1b1a20', '#8b8f9a', '#26303f')));
    const footL = n => add('foot' + n, 'foot' + n, [-20, -18, 58, 50], foot), legL = n => add('leg' + n, 'leg' + n, [-38, -16, 82, 210], b.leg);
    for (const n of ['F', 'N']) b.over ? (footL(n), legL(n)) : (legL(n), footL(n));
    add('neck', 'neck', [138, 196, 56, 104], K.piece('M150 200L145 243Q150 286 166 300Q182 286 189 243L184 200Z', S.b, S.line, `<path d="M146 212Q168 238 190 206V236Q168 256 146 236Z" fill="${S.c}" opacity=".8"/>` + line('M152 258l8 5M181 258l-8 5', S.line, 1.300, .45), 1.600, false));
    add('bottom', b.stiff ? 'hip' : 'skirt', b.stiff ? [112, 326, 108, 64] : [58, 330, 216, 204], b.hip, { edge: b.edge });
    add('top', 'torso', [100, 226, 130, 188], top(K, T, B, ink) + (B.drape ? drape(K) : '') + J.top);
    if (B.drape) add('pallu', 'strand', [192, 232, 72, 294], pallu(K), { rest: [[210, 250], [220, 300], [226, 350], [230, 400], [232, 450], [233, 510]], anchor: 'chest' });
    add('neckwear', 'torso', [136, 226, 60, 172], (her ? (has('jhumka') || has('owl') ? '' : line('M149 243Q166 278 184 243', '#8a5a14', 2.400) + line('M149 243Q166 278 184 243', '#f3c95a', 1.300) + '<circle cx="166" cy="262" r="4" fill="#e0a92e" stroke="#8a5a14"/><circle cx="165" cy="261" r="1.200" fill="#fff"/>') : line('M149 242Q166 276 186 242', '#8b8f9a', 3.500) + line('M149 242Q166 276 186 242', '#eef1f5', 1.600, 1, 'stroke-dasharray="2 2.500"')) + extra.map(k => k !== 'scarf' && ON[k] ? ON[k][0] : '').join(''));
    if (has('scarf')) add('scarf', 'strand', [178, 328, 44, 140], ON.scarf[0], { rest: [[198, 342], [200, 370], [202, 400], [205, 430], [208, 460]], anchor: 'hip' });
    if (J.back) add('hood', 'torso', [100, 200, 130, 74], J.back);
    if (H.lock) add('lock', 'strand', [82, 160, 60, 200], H.lock.svg, { rest: H.lock.rest, anchor: 'head' });
    if (!mask) add('hback', 'head', [74, 36, 192, 180], H.crownBack, { depth: -.3 });
    add('face', 'head', [84, 66, 160, 172], F.face, { depth: .45 });
    if (mask) add('mask', 'head', [80, 20, 184, 252], MASK, { depth: .6 }); else {
      add('feat', 'head', FBOX, '', { depth: 1 }); L.push({ id: 'feat', kind: 'head', box: FBOX, live: true, depth: 1 });
      add('ear', 'head', [84, 146, 36, 58], F.ear, { depth: -.1 }); add('bangs', 'head', [54, -4, 224, 236], H.front, { depth: .7, sway: 1 });
      const gl = her ? GLASS[fit.glasses] : GLASS[fit.face]; add('glass', 'head', [96, 136, 146, 62], gl, { depth: 1.100 });
    }
    if (her) add('hats', 'head', HB, extra.map(k => ON[k] ? ON[k][1] : '').join(''), { depth: .4 });
    if (her) add('kitty', 'torso', [112, 218, 122, 150], `<g transform="translate(120 226)">${CAT.held}</g>`, { when: 'cat' });
    add('handN', 'handN', [-18, -12, 42, 54], hd.relax, { open: hd.open }); add('armN', 'armN', [-36, -26, 72, 128], arm + bangles + (her ? watch('#d99a23', '#f3c94e', '#47501f') : watch('#1b1a20', '#8b8f9a', '#26303f').replace(/.*/s, beads)));
    if (her) { let w = ''; for (let r = 0; r < 4; r++) for (let i = 0; i < 11; i++) w += line(`M${110 + i * 12 + r % 2 * 6} ${312 + r * 13}q6-5 11 0`, r % 2 ? '#8a5423' : '#f0c07c', 3.200, .8); add('basket', 'torso', [90, 222, 166, 152], line('M110 302Q172 226 234 302', '#6d3d1a', 10) + line('M110 302Q172 226 234 302', '#c98a48', 6) + stitch('M110 302Q172 226 234 302', '#6d3d1a', 5, .5) + K.piece('M104 298H240L224 360Q172 372 120 360Z', '#cf8f48', '#6d3d1a', w) + K.piece('M96 288Q172 300 248 288L246 308Q172 320 98 308Z', K.print('gingham'), '#a32c5d', '', 1.800), { when: 'basket' }); }
    return { list: L, defs: K.defs.join(''), edge: b.edge };
  }

  /* ---- a still picture of the outfit, for the wardrobe ---- */
  const faces = {};
  function stillFace(who) { if (!faces[who]) { const v = document.createElement('canvas'), q = 3; v.width = FBOX[2] * q; v.height = FBOX[3] * q; const c = v.getContext('2d'); c.scale(q, q); c.translate(-FBOX[0], -FBOX[1]); drawFace(c, who, { open: 1, happy: 0, gx: .1, gy: 0, brow: 0, sad: 0, mouth: 0, smile: .5, o: 0, blush: 0 }); faces[who] = v.toDataURL(); } return faces[who]; }
  const PLACE = { armN: 'translate(126 262) rotate(8)', armF: 'translate(204 262) rotate(-10)', handN: 'translate(113 353) rotate(2)', handF: 'translate(220 352) rotate(-4)', legN: 'translate(150 350)', legF: 'translate(182 350)', footN: 'translate(150 519)', footF: 'translate(182 519)' };
  function build(who, fit) {
    const { list, defs } = layers(who, fit);
    return `<svg viewBox="0 0 320 560" aria-hidden="true"><defs>${defs}</defs><ellipse cx="165" cy="546" rx="84" ry="11" fill="#5b1730" opacity=".25"/>${list.filter(l => !l.when).map(l => `<g${PLACE[l.kind] ? ` transform="${PLACE[l.kind]}"` : ''}${/F$/.test(l.kind) ? ' style="filter:brightness(.86)"' : ''}>${l.live ? `<image href="${stillFace(who)}" x="${FBOX[0]}" y="${FBOX[1]}" width="${FBOX[2]}" height="${FBOX[3]}"/>` : l.svg}</g>`).join('')}</svg>`;
  }
  return { wear, build, layers, drawFace, FBOX, px: 2 };
})();
