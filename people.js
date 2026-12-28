/* The characters. Each one is a single SVG posed by rotating its limbs.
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
  const SKIN = { girl: ['#f8d2b2', '#f3c8a6', '#dfa27f', '#e3a47f'], baba: ['#d39a70', '#c98f65', '#a96f49', '#ad7049'] };
  const dark = '#241016';
  const eye = (x, w, h) => `<ellipse cx="${x}" cy="167" rx="${w}" ry="${h}" fill="#fff"/><ellipse cx="${x + 2}" cy="168" rx="${w - 3}" ry="${h - 2}" fill="#4a2218"/><ellipse cx="${x + 2}" cy="176" rx="${w - 6}" ry="${h * .45}" fill="#a8562f"/><ellipse cx="${x + 2}" cy="167" rx="${w - 9}" ry="${h * .45}" fill="#1d0c10"/><ellipse cx="${x + 6}" cy="160" rx="4.600" ry="5" fill="#fff"/><circle cx="${x - 3}" cy="176" r="2.600" fill="#fff"/>`;
  const lash = (x, w, y, wing) => `<path d="M${x - w - 2} ${y + 15}Q${x - w + 4} ${y + 1} ${x + 2} ${y}Q${x + w - 1} ${y + 1} ${x + w + 2} ${y + 15}Q${x + w - 5} ${y + 6} ${x} ${y + 5.500}Q${x - w + 5} ${y + 6} ${x - w - 2} ${y + 15}Z" fill="${dark}" stroke="${dark}" stroke-width="2.500" stroke-linejoin="round"/>${wing ? `<path d="${wing < 0 ? `M${x - w} 158l-8-6M${x - w + 2} 152l-6-7` : `M${x + w} 158l7-6M${x + w - 2} 152l5-7`}" stroke="${dark}" stroke-width="2.600" stroke-linecap="round"/>` : ''}<path d="M${x - w + 5} 188Q${x} 191 ${x + w - 5} 188" stroke="#a5604a" stroke-width="1.800" fill="none" stroke-linecap="round"/>`;
  const flower = (x, y, r = 5) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse cy="${-r * .8}" rx="${r * .55}" ry="${r * .85}" transform="rotate(${a})" fill="#fffdf0" stroke="#dcd6b4" stroke-width=".6"/>`).join('')}<circle r="${r * .3}" fill="#f3d36a"/></g>`;
  const shadesOn = `<path d="M124 156L104 164" stroke="#1c1216" stroke-width="6" stroke-linecap="round"/><path d="M124 150Q152 144 178 151L180 160Q184 157 187 160L189 151Q210 145 234 150L232 172Q228 190 210 189Q192 188 188 168Q184 164 180 168Q176 190 152 190Q130 190 126 172Z" fill="#1c1216"/><path d="M132 157Q152 152 172 158L170 172Q165 184 152 184Q136 184 133 172ZM194 158Q212 153 227 156L225 171Q221 183 210 183Q198 183 195 170Z" fill="#6a3348"/><path d="M140 176L156 157M202 176L216 157" stroke="#fff" stroke-width="5" opacity=".3" stroke-linecap="round"/>`;
  const wear = {
    crown: `<path d="M118 62L108 14L140 38L168 2L194 36L228 14L218 62Q168 48 118 62Z" fill="#f3c23c" stroke="#b67a12" stroke-width="2.500" stroke-linejoin="round"/><path d="M118 62L115 47Q168 32 221 47L218 62Q168 48 118 62Z" fill="#d99a23"/><circle cx="168" cy="2" r="7" fill="#d3213f"/><circle cx="108" cy="14" r="5.500" fill="#fff"/><circle cx="228" cy="14" r="5.500" fill="#fff"/><path d="M168 38l7 7-7 7-7-7z" fill="#d3213f"/><circle cx="140" cy="49" r="4" fill="#fff"/><circle cx="196" cy="49" r="4" fill="#fff"/>`,
    hat: `<path d="M126 62L172-42L212 58Q170 44 126 62Z" fill="#2f8f78"/><path d="M172-42L212 58Q196 51 184 50Z" fill="#1f6f5c"/><path d="M160-14L184-10M147 14L196 18M135 42L206 42" stroke="#fff" stroke-width="7" opacity=".9"/><path d="M126 62Q170 44 212 58" stroke="#f3c23c" stroke-width="10" fill="none" stroke-linecap="round"/><g stroke="#d3213f" stroke-width="7" stroke-linecap="round"><path d="M172-42l-14-10M172-42l0-18M172-42l15-9M172-42l-13 6M172-42l13 6"/></g>`,
    shades: shadesOn,
    jasmine: `<path d="M92 118C70 122 62 146 66 176" stroke="#6b8f3c" stroke-width="5" fill="none"/>${[[98, 114, 9], [84, 118, 9], [92, 128, 8], [73, 129, 9], [82, 139, 8], [66, 143, 9], [75, 154, 8], [63, 159, 9], [71, 170, 8], [62, 176, 8], [66, 187, 7]].map(f => flower(...f)).join('')}`,
    wings: `<g stroke="#fff" stroke-width="3"><path d="M128 280C70 190-30 178-34 236C-37 286 50 306 128 296Z" fill="#ffb3cf"/><path d="M128 292C70 300 8 330 26 374C44 408 108 356 132 312Z" fill="#ffd36b"/><path d="M200 280C256 190 350 184 352 240C354 288 272 306 200 296Z" fill="#ffb3cf"/><path d="M200 292C256 300 316 332 298 374C280 406 220 356 198 312Z" fill="#ffd36b"/></g><g fill="#fff" opacity=".75"><circle cx="-6" cy="236" r="10"/><circle cx="26" cy="228" r="7"/><circle cx="324" cy="240" r="10"/><circle cx="292" cy="230" r="7"/><circle cx="48" cy="364" r="7"/><circle cx="276" cy="364" r="7"/></g>`
  };

  /* ---- cloth ---- */
  const PRINT = {
    gingham: [16, 16, '<path d="M0 0H16V16H0z" fill="#fff6f9"/><path d="M0 0H8V16H0zM0 0H16V8H0z" fill="#f07ca2" opacity=".55"/>'],
    check: [15, 15, '<path d="M0 0H15V15H0z" fill="#d11f33"/><path d="M0 0H7.500V15H0zM0 0H15V7.500H0z" fill="#1a0d12" opacity=".62"/>'],
    brocade: [30, 34, '<path d="M0 0H30V34H0z" fill="#fbf2da"/><g fill="none" stroke="#dcb868" stroke-width="1.700" stroke-linecap="round"><path d="M7 5q7 0 6 6t-7 4q-3-3 1-5M22 22q7 0 6 6t-7 4q-3-3 1-5M7 15q-1 8 7 10M22 5q-3 5 1 9"/></g><g fill="#e6c987"><circle cx="20" cy="8" r="1.800"/><circle cx="6" cy="26" r="1.800"/></g>'],
    glass: [56, 52, '<path d="M0 0H56V52H0z" fill="#1c2350"/><path d="M3 4L25 2 31 14 12 21Z" fill="#f3b62c"/><path d="M34 3L53 5 50 13 37 12Z" fill="#f0665f"/><path d="M36 16L53 17 46 28 33 24Z" fill="#f0665f"/><path d="M3 23L12 25 9 34 2 33Z" fill="#4a8fd0"/><path d="M15 25L30 20 34 30 19 36Z" fill="#f0665f"/><path d="M36 30L52 32 54 44 40 47 31 38Z" fill="#f3b62c"/><path d="M4 38L20 40 28 49 6 49Z" fill="#f0665f"/><path d="M22 38L28 37 34 47 30 49Z" fill="#4a8fd0"/><path d="M49 20L55 22 54 29 48 29Z" fill="#f9e08a"/><path d="M14 11l5-3 4 4-5 3zM42 38l5-2 2 4-5 2z" fill="#2b5fa3"/>'],
    arches: [44, 62, '<path d="M0 0H44V62H0z" fill="#17131f"/><g fill="none" stroke="#5a4da3" stroke-width="2.200"><path d="M2 62V34Q4 16 22 6 40 16 42 34V62M9 62V38Q11 26 22 19 33 26 35 38V62"/><circle cx="22" cy="33" r="8"/><path d="M22 25V41M14 33H30M16.500 27.500l11 11M27.500 27.500l-11 11M16 62V50Q22 42 28 50V62" stroke-width="1.500"/></g>'],
    marl: [24, 24, '<path d="M0 0H24V24H0z" fill="#d3bfc6"/><g stroke="#8f6673" stroke-width="1.500" stroke-linecap="round"><path d="M2 3h3M10 2h2M17 5h4M5 9h4M14 10h2M21 12h2M1 15h2M9 16h4M17 17h3M4 21h3M13 22h3M20 22h2"/></g><g stroke="#f3e9ec" stroke-width="1.500" stroke-linecap="round"><path d="M7 5h3M14 4h2M1 7h2M11 8h2M18 9h3M4 13h3M13 14h3M6 18h2M14 19h2M21 18h2"/></g>']
  };
  const full = 'M-13-10C-22 4-21 32-16 50Q0 59 16 50C19 30 18 4 9-11Q-2-18-13-10Z';
  const dim = 'fill="#1d0a24" opacity=".2"';

  function cloth(T, B, jacket, u, skin) {
    const [, S2, S3] = skin, defs = [], fillOf = (o, k) => { if (!o.print) return o.fill; const [w, h, d] = PRINT[o.print]; defs.push(`<pattern id="${k}${u}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${d}</pattern>`); return `url(#${k}${u})`; };
    const tf = fillOf(T, 't'), bf = fillOf(B, 'b'), jf = jacket === 'hoodie' ? fillOf({ print: 'marl' }, 'j') : '#29262d';
    const g = {}, legs = ['slim', 'straight', 'wide'].includes(B.shape), sh = B.shade;
    const both = (d, f, far) => `<path d="${d}" fill="${f}"/>${far ? `<path d="${d}" ${dim}/>` : ''}`;
    const near = far => B.shape === 'wide' ? (far ? `<path d="M-25-8L-26 90H34L22-8Z" fill="#0b0714" opacity=".3"/>` : '') : '';
    g.thigh = far => legs ? both(B.shape === 'wide' ? 'M-24-2L-18 94H20L24-2Z' : 'M-21-2L-13 94H15L21-2Z', bf, far) : both('M-14-4L-12 94H13L16-4Z', far ? S3 : S2);
    const shin = { slim: 'M-13-8L-10 82H13L14-8Z', straight: 'M-14-8L-15 86Q2 91 20 86L15-8Z', wide: 'M-18-8L-25 90Q2 98 32 90L20-8Z' }[B.shape];
    g.shin = far => legs ? both(shin, bf, far) + near(far) + (B.shape === 'slim' ? '' : `<path d="${B.shape === 'wide' ? 'M-24 85Q2 93 31 85' : 'M-14 82Q2 87 19 82'}" stroke="${B.trim}" stroke-width="3" fill="none"/>`) : `<path d="M-11-8L-8 84H9L12-8Z" fill="${far ? S3 : S2}"/>` + (B.shape === 'skirt' ? '<path d="M-9 66H10V86H-9Z" fill="#fff"/>' : '');
    g.over = B.shape === 'wide' || B.shape === 'straight';
    const fold = (d, c = sh) => `<path d="${d}" stroke="${c}" stroke-width="2.500" opacity=".4" fill="none" stroke-linecap="round"/>`;
    g.bottom = legs ? `<path d="M129 336H204L206 366Q186 374 167 370Q148 374 127 366Z" fill="${bf}"/><path d="M130 340Q166 350 203 340" stroke="${B.trim}" stroke-width="6" fill="none"/>`
      : B.shape === 'skirt' ? `<path d="M132 338L200 338C214 380 238 424 248 462Q234 476 219 467Q202 480 185 469Q166 482 147 469Q128 480 111 467Q95 474 82 460C96 420 118 380 132 338Z" fill="${bf}"/><path d="M132 338C118 380 96 420 82 460Q95 474 111 467C116 420 128 376 140 340Z" fill="${sh}" opacity=".24"/>${fold('M160 350C156 390 150 430 147 468M182 350C188 390 188 430 185 468M196 350C208 390 216 430 219 466')}`
      : B.shape === 'long' ? `<path d="M132 338L200 338C216 390 246 452 256 512Q232 524 210 516Q188 526 166 517Q142 526 120 516Q96 522 74 510C86 452 116 390 132 338Z" fill="${bf}"/><path d="M132 338C116 390 86 452 74 510Q96 522 120 516C118 456 128 390 142 340Z" fill="${sh}" opacity=".26"/>${fold('M158 350C152 410 146 470 142 514M182 350C190 410 192 470 188 516M196 352C214 410 224 460 228 512')}<path d="M75 505Q96 517 120 511Q142 521 166 512Q188 521 210 511Q232 519 255 507" stroke="${B.trim}" stroke-width="6" fill="none"/>`
      : `<path d="M126 338H206C216 386 226 440 228 486Q198 502 166 494Q134 504 104 490C106 440 116 386 126 338Z" fill="${bf}"/><path d="M126 338C116 386 106 440 104 490Q118 496 130 497C126 440 130 386 140 340Z" fill="${sh}" opacity=".45"/><path d="M196 342C208 390 216 440 217 491M204 342C216 390 224 440 226 487" stroke="${B.trim}" stroke-width="5" fill="none"/><path d="M190 342C200 390 208 440 208 494" stroke="#d99a3a" stroke-width="2" fill="none"/><path d="M106 482Q136 495 166 486Q198 494 227 478" stroke="${B.trim}" stroke-width="5" fill="none"/><path d="M132 372Q166 420 206 386M126 402Q166 452 212 420" stroke="${sh}" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>`;
    // body
    const neck = T.cut === 'shirt' ? 'L166 290L144 238Z' : 'Q167 268 144 238Z';
    const lo = T.long ? 'L125 345Q121 372 116 392Q166 405 217 391Q212 372 207 345' : 'L129 348Q165 359 203 348';
    g.top = `<path d="M144 238C124 243 114 252 112 270L126 302${lo}L206 302L218 270C216 252 208 243 190 238${neck}" fill="${tf}"/><path d="M118 256L112 270L126 302${T.long ? 'L125 345Q121 372 116 392Q130 397 146 399C148 360 142 320 130 250Z' : 'L129 348Q138 351 148 352C138 320 134 284 130 250Z'}" ${dim}/>`;
    if (T.cut === 'shirt') g.top += `<path d="M144 236L130 250L165 298L166 288ZM188 236L202 250L167 298L166 288Z" fill="${tf}" stroke="#0004" stroke-width="1.600" stroke-linejoin="round"/><path d="M166 298L167 ${T.long ? 398 : 352}" stroke="#0004" stroke-width="2"/>${[312, 332, 352, 372].slice(0, T.long ? 4 : 2).map(y => `<circle cx="171" cy="${y}" r="2.300" fill="#fff" stroke="#0004"/>`).join('')}`;
    else g.top += `<path d="M144 238Q167 268 190 238" stroke="${T.trim}" stroke-width="5" fill="none"/>`;
    if (T.straps) g.top += '<path d="M127 247C122 280 126 310 130 340M203 247C208 280 206 310 202 340" stroke="#9a6236" stroke-width="5" fill="none"/><path d="M129 338Q165 350 203 338L204 349Q165 361 128 349Z" fill="#f07ca2"/>';
    if (T.art) g.top += `<g font-family="Baloo Chettan 2" font-weight="800" text-anchor="middle"><text y="336" font-size="25">${[['m', 146, '#1f7a6d'], ['a', 166, '#d3213f'], ['d', 182, '#2b6fc0'], ['e', 197, '#a3173c']].map(([c, x, f]) => `<tspan x="${x}" fill="${f}">${c}</tspan>`).join('')}</text></g><path d="M144 306q5-13 10 0t10 0 10 0 10-2 10 0" stroke="#e8562f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M145 306q4-7 8 0M174 306q4-7 8-1" stroke="#2b6fc0" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    if (T.stitch) g.top += '<path d="M119 366Q166 379 213 366M117 386Q166 399 215 386" stroke="#a48a5a" stroke-width="2" fill="none"/><path d="M121 377Q166 390 212 377" stroke="#a48a5a" stroke-width="7" fill="none" stroke-dasharray="3 5"/>';
    if (T.long && T.cut === 'round') g.top += '<path d="M150 356q-3 20-6 40M186 356q4 20 6 38" stroke="#0003" stroke-width="2.500" fill="none" stroke-linecap="round"/>';
    if (B.drape) g.top += `<path d="M190 240L210 247Q214 290 204 326Q176 356 130 366L126 338Q176 316 190 240Z" fill="#fffaf0"/><path d="M130 340Q180 330 206 344L212 392Q160 424 108 408Q114 370 130 340Z" fill="#fffaf0"/><path d="M196 246Q196 312 130 350M203 250Q206 326 126 362M128 366Q172 366 208 352M120 386Q168 392 212 368M112 402Q168 412 214 384" stroke="#dcb868" stroke-width="2.600" fill="none"/><path d="M204 244L222 258C238 330 246 420 240 500L214 506C218 430 214 330 200 262Z" fill="#fff6e2" stroke="#e4cc94" stroke-width="1.500"/><path d="M211 290l19-4M215 320l21-4M217 350l23-4M218 380l24-4M219 410l24-4M218 440l25-4M217 470l25-4" stroke="#dcb868" stroke-width="2.600"/>`;
    g.back = '';
    if (jacket === 'hoodie') {
      g.top += `<path d="M142 236C120 242 110 252 108 272L123 306L114 402Q130 410 146 407L152 312L148 248Z" fill="${jf}"/><path d="M114 402L123 306L108 272L114 256C122 290 128 330 126 407Z" ${dim}/><path d="M192 236C212 242 220 252 222 272L209 306L219 402Q204 410 190 407L184 312L186 248Z" fill="${jf}"/><path d="M147 250L152 312L146 407M187 250L184 312L190 407" stroke="#4d2c39" stroke-width="4" fill="none"/><path d="M144 262q-4 40-1 66M192 262q4 36 1 60" stroke="#241820" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M118 372l22-22M214 372l-18-22" stroke="#8f6673" stroke-width="3" stroke-linecap="round"/>`;
      g.back = `<path d="M118 262C108 226 128 208 166 208C206 208 224 226 214 262Q200 270 186 252Q166 236 148 252Q134 270 118 262Z" fill="${jf}"/><path d="M130 254C124 230 140 218 166 218C194 218 208 230 202 254Q194 250 186 244Q166 232 148 244Q138 250 130 254Z" fill="#a37c88"/>`;
    }
    if (jacket === 'coat') g.top += `<path d="M143 236L126 246Q118 254 120 270L128 304L122 400Q166 412 211 400L206 304L214 270Q214 254 207 246L191 236L168 296Z" fill="${jf}"/><path d="M126 246Q118 254 120 270L128 304L122 400Q134 404 146 406C140 350 138 290 134 243Z" fill="#000" opacity=".28"/><path d="M168 296V407" stroke="#4a4650" stroke-width="2"/><path d="M143 236L168 296L191 236" stroke="#4a4650" stroke-width="3" fill="none"/>${[312, 334, 356, 378].map(y => `<circle cx="173" cy="${y}" r="2.600" fill="#6a6572"/>`).join('')}<path d="M184 322h16M134 366h18M184 366h16" stroke="#4a4650" stroke-width="2.500" stroke-linecap="round"/>`;
    // sleeves: [on upper arm, on forearm]
    g.sleeve = far => {
      if (jacket === 'hoodie') return [both(full, jf, far) + `<path d="M-13-6C-21 8-20 34-16 50L-7 53C-12 34-12 10-5-10Z" ${dim}/>`, both('M-15 44Q0 38 15 44L12 80H-11Z', jf, far) + '<path d="M-12 78H13" stroke="#4d2c39" stroke-width="7"/>'];
      const s = T.sleeve, bare = y => `<path d="M-10 ${y}L-10 52Q0 57 10 52L11 ${y}Z" fill="${far ? S3 : S2}"/>`;
      const cutAt = { roll: full, elbow: full, half: 'M-14-10C-27 4-28 26-23 42Q0 51 21 42C24 24 20 2 9-11Q-2-18-14-10Z', short: 'M-13-10C-21 2-22 20-19 33Q0 41 18 33C20 19 18 2 9-11Q-2-18-13-10Z' }[s];
      const edge = { roll: '', elbow: 'M-16 47Q0 56 16 47', half: 'M-23 40Q0 49 21 40', short: 'M-19 30Q0 38 18 30' }[s];
      return [(s === 'half' || s === 'short' ? bare(14) : '') + both(cutAt, tf, far) + `<path d="M-13-8C-21 4-20 20-17 32L-8 34C-13 20-12 6-5-12Z" ${dim}/>` + (s === 'roll' ? `<path d="M-17 41Q0 51 17 41L16 55Q0 63-16 55Z" fill="${tf}" stroke="#0003" stroke-width="1.600"/>${far ? `<path d="M-17 41Q0 51 17 41L16 55Q0 63-16 55Z" ${dim}/>` : ''}` : `<path d="${edge}" stroke="${T.trim}" stroke-width="5" fill="none"/>`), ''];
    };
    g.defs = defs.join(''); return g;
  }

  /* ---- hair and things on the head ---- */
  const wave = (d, c, w = 3.5, o = .7) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" opacity="${o}"/>`;
  const BACK = {
    pony: `<path d="M112 104C62 98 34 142 44 200C50 238 28 268 36 326C52 316 60 300 63 286C68 306 66 324 60 344C92 322 106 284 104 244C103 206 122 184 130 160Z" fill="url(#hair)"/>` + wave('M88 122C60 138 56 176 64 212C70 244 60 270 54 296M100 140C78 160 78 196 84 224C88 250 82 280 74 304', '#7a4555', 3),
    open: `<path d="M84 120C56 170 70 226 58 282C54 312 62 334 56 352C76 354 84 340 88 330C90 346 88 356 84 366C112 362 128 336 130 300L140 220H214L220 300C222 320 228 330 226 342C250 332 262 300 258 262C254 220 268 176 254 120Z" fill="url(#hair)"/>` + wave('M84 160C70 210 86 250 74 300M98 190C88 240 104 280 92 330M244 170C254 220 240 260 246 300', '#7a4555', 3),
    bun: `<path d="M118 92C108 50 60 52 56 88C52 124 96 136 118 112Z" fill="url(#hair)"/>` + wave('M100 72C78 68 68 84 74 104M104 88C90 86 84 94 88 106', '#8a5061', 3) + '<path d="M106 80Q114 96 108 116" stroke="#d3213f" stroke-width="8" fill="none" stroke-linecap="round"/>'
  };
  const LOCK = `<path d="M108 176C94 222 112 262 98 316C96 330 100 338 98 346C122 334 134 300 130 258C128 232 122 214 120 196Z" fill="url(#hair)"/>` + wave('M112 214C108 252 118 280 108 318', '#7a4555', 3);
  const HAIR = `<path d="M184 62C176 100 152 124 128 136C118 154 121 186 115 218C104 206 101 184 105 158C97 156 90 162 88 176C74 148 72 122 80 100C94 58 134 36 182 40Z" fill="url(#hair)"/><path d="M180 40C230 38 262 74 260 122C262 156 254 186 241 214C243 184 240 154 230 134C208 122 190 98 184 62Z" fill="url(#hair)"/><path d="M186 70C194 104 214 126 220 142Q225 158 221 176Q214 152 200 134Q186 112 184 70Z" fill="#2c1820"/>` + wave('M96 118C104 84 132 62 164 58M106 128C116 100 140 80 168 74M204 58C230 68 246 92 248 122M202 76C220 90 236 108 241 134', '#8a5061', 3.5, .75) + wave('M96 100Q124 66 160 62', '#d29aa6', 5, .55);
  const HAIR2 = `<path d="M100 172C72 156 62 118 76 90C64 62 92 28 126 32C140 6 186 2 206 20C240 16 268 48 258 80C272 102 262 132 246 150C245 130 240 116 230 106C218 118 200 114 191 100C178 116 148 122 126 112C114 124 109 142 108 162Z" fill="url(#hair2)"/><path d="M126 112C148 122 178 116 191 100C196 92 194 84 190 80C176 98 148 104 122 98Z" fill="#0c0a10" opacity=".5"/>` + wave('M88 104C88 76 108 52 136 52M106 100C112 78 134 64 160 66M150 38C172 26 196 32 206 44M176 60C200 56 226 66 236 92M212 40C234 44 246 60 246 80M96 134C90 124 90 116 94 108', '#6a6474', 4, .7);
  const NAPE = `<path d="M112 140C82 160 88 186 72 200C82 206 90 202 94 196C90 214 78 222 80 236C94 236 100 226 102 216C104 230 100 240 106 250C120 240 128 214 122 184Z" fill="url(#hair2)"/>` + wave('M100 170C94 186 96 200 90 214M112 186C108 204 112 220 108 236', '#6a6474', 3);
  const BEARD = `<path d="M105 152C106 198 120 216 146 227Q172 240 200 225C228 208 237 180 237 150L230 172C224 190 214 196 204 192Q182 186 160 193C138 198 122 188 115 166Z" fill="#17100f" opacity=".42"/><path d="M158 202Q168 191 181 195Q193 191 205 200Q193 198 181 200Q170 199 158 202Z" fill="#17100f"/><path d="M166 219Q181 212 197 218Q198 238 180 238Q165 236 166 219Z" fill="#17100f" opacity=".9"/>`;
  const MASK = `<path d="M140 212L136 250Q166 272 198 250L194 212Z" fill="#b3142e"/><path d="M138 236q28 14 58 0M140 246q26 14 56 0" stroke="#7d0d20" stroke-width="3" fill="none"/><path d="M88 132C82 66 120 28 172 28C228 28 260 68 254 136C250 190 224 228 184 242C146 238 100 206 88 132Z" fill="#dc1f3c"/><path d="M88 132C82 66 120 28 172 28C130 50 112 100 122 160C128 200 150 230 184 242C146 238 100 206 88 132Z" fill="#a31029" opacity=".6"/><g fill="none" stroke="#4d0713" stroke-width="2.200"><path d="M184 176C178 130 176 80 172 28M184 176C164 130 140 80 126 44M184 176C206 134 220 84 222 48M184 176C150 196 122 200 104 188M184 176C164 206 150 222 146 230M184 176L184 242M184 176C202 206 212 218 216 226M184 176C214 194 236 194 246 180"/><path d="M106 78Q146 92 172 72Q206 90 244 84M150 128Q168 138 180 128Q196 138 210 130M128 214Q160 200 184 210Q212 200 236 206M112 196Q150 184 184 194Q220 184 246 186" opacity=".9"/></g><path d="M104 128Q132 130 174 164Q168 196 142 194Q112 190 104 128Z" fill="#17121a"/><path d="M116 144Q140 150 162 168Q156 184 142 183Q122 180 116 144Z" fill="#f4f7fb"/><path d="M252 128Q226 130 194 164Q198 194 220 192Q246 186 252 128Z" fill="#17121a"/><path d="M243 144Q222 150 205 168Q208 182 220 181Q237 178 243 144Z" fill="#f4f7fb"/><path d="M122 154Q138 158 152 168" stroke="#fff" stroke-width="3" opacity=".9"/>`;
  const ON = {
    jhumka: ['<path d="M147 243Q166 284 187 243" stroke="#d99a23" stroke-width="6" fill="none"/><path d="M147 243Q166 284 187 243" stroke="#ffe08a" stroke-width="2" stroke-dasharray="2 4" fill="none"/>', '<g fill="#e8b23c" stroke="#a87414"><circle cx="103" cy="192" r="5"/><path d="M93 210Q94 198 103 198T113 210Z"/><circle cx="96" cy="213" r="2"/><circle cx="103" cy="214" r="2"/><circle cx="110" cy="213" r="2"/><path d="M233 210Q234 199 240 199T248 210Z"/></g>'],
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

  /* ---- whole figure ---- */
  let count = 0;
  function build(who, fit) {
    const u = ++count, her = who === 'girl', K = her ? CLOSET : BABA_CLOSET, skin = SKIN[who], [SK, S2, S3, SH] = skin, mask = fit.face === 'mask', extra = fit.extra || [];
    const g = cloth(K.top[fit.top], K.bottom[fit.bottom], fit.jacket, u, skin), has = k => extra.includes(k), on = i => extra.map(k => ON[k] ? ON[k][i] : '').join('');
    const hand = `<path d="M-9 90C-12 100-10 113-3 117C4 120 11 114 11 104L9 90Z" fill="${S2}"/><path d="M9 97q7 3 5 11" stroke="${S2}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-3 109v7M3 109v7" stroke="${SH}" stroke-width="1.300" stroke-linecap="round"/>`;
    const beads = [-8, -4, 0, 4, 8].map(c => `<circle cx="${c}" cy="${87 - c * c / 40}" r="3" fill="#221318"/>`).join('');
    const watch = (a, b, c) => `<rect x="-10" y="82" width="20" height="7" rx="2" fill="${a}"/><rect x="-7" y="79.500" width="13" height="12" rx="3" fill="${b}" stroke="${a}"/><rect x="-4" y="82.500" width="7" height="6" rx="1" fill="${c}"/>`;
    const arm = (id, x, near) => { const [a, b] = g.sleeve(!near); return `<g transform="translate(${x} 262)"><g data-p="${id}u"><g data-p="${id}f"><path d="M-9 46L-8 94H8L10 46Z" fill="${S2}"/><path d="M-9 46L-8 94H-3L-3 46Z" fill="${S3}"/>${hand}${her === near ? (her ? watch('#d99a23', '#f3c94e', '#47501f') : watch('#1b1a20', '#8b8f9a', '#1b1a20')) : beads}
      ${her && near ? `<path d="M-4 98q4-5 7 0t-2 6" stroke="#a83a1c" stroke-width="1.600" fill="none" stroke-linecap="round"/><circle cx="-2" cy="107" r="1.100" fill="#a83a1c"/><g data-p="phone"><g transform="translate(3 112) rotate(100)"><rect x="-13" y="-46" width="28" height="56" rx="7" fill="#eadfd3" stroke="#fff" stroke-width="2.500"/><rect x="-9" y="-42" width="20" height="17" rx="5" fill="#cbb79f"/><circle cx="-4" cy="-37" r="3.400" fill="#33262a"/><circle cx="-4" cy="-29.500" r="3.400" fill="#33262a"/><circle cx="4" cy="-33" r="3.400" fill="#33262a"/><circle cx="1" cy="-10" r="7" fill="none" stroke="#fff" stroke-width="2"/></g><path d="M-9 104Q-2 100 8 105" stroke="${S2}" stroke-width="7" stroke-linecap="round" fill="none"/></g>` : ''}${b}</g>${a}</g></g>`; };
    const sole = her ? '#d3213f' : '#f3ead8', shoe = her ? '#fff' : '#f6efe0', lace = her ? '#d3213f' : '#3f6f95';
    const leg = (id, x, f) => { const s = g.shin(f), foot = `<path d="M-12 82Q-13 104-10 106H27Q31 96 18 90L10 81Q0 87-12 82Z" fill="${shoe}" stroke="#0003" stroke-width="1.200"/>${her ? '' : '<path d="M-11 92Q0 88 6 104H-10Z" fill="#3f6f95"/>'}<path d="M-11 102H28Q29 108 24 108H-8Q-12 108-11 102Z" fill="${sole}" stroke="#0002"/><path d="M8 88l6-3M12 92l6-3" stroke="${lace}" stroke-width="2" stroke-linecap="round"/>`; return `<g transform="translate(${x} 350)"><g data-p="${id}u">${g.thigh(f)}<g data-p="${id}k"><g transform="translate(0 90)">${g.over ? foot + s : s + foot}</g></g></g></g>`; };
    const face = her ? 'M108 130C105 176 118 206 152 225Q172 236 194 223C226 203 237 172 235 130C232 92 205 76 172 76C135 76 110 95 108 130Z' : 'M106 126C103 176 112 206 146 226Q172 238 200 224C230 206 238 174 236 126C232 90 205 74 172 74C135 74 110 92 106 126Z';
    const lip = her ? ['#cf1f3d', '#8c1230'] : ['#c4675a', '#7d3227'];
    return `<svg viewBox="0 0 320 560" aria-hidden="true"><defs>${g.defs}<clipPath id="c${u}"><path d="${face}"/></clipPath></defs>
    <ellipse data-p="shadow" cx="165" cy="546" rx="84" ry="11" fill="#5b1730" opacity=".28"/><g data-p="all">${has('wings') ? wear.wings : ''}
    ${her ? `<g data-p="tail">${BACK[fit.hair]}</g>` : ''}${arm('b', 204, false)}${leg('g', 182, true)}${leg('l', 150, false)}
    <path d="M150 208L146 244L166 292L188 244L184 208Z" fill="${S3}"/><g data-p="skirt">${g.bottom}</g>${g.top}
    ${her ? (has('jhumka') || has('owl') ? '' : '<path d="M150 243Q166 275 183 243" stroke="#d99a23" stroke-width="1.700" fill="none"/><circle cx="166" cy="260" r="3" fill="#e0a92e"/>') : '<path d="M149 242Q166 276 186 242" stroke="#d9dde4" stroke-width="3.500" fill="none"/><path d="M149 242Q166 276 186 242" stroke="#8b8f9a" stroke-width="1.200" stroke-dasharray="2 3" fill="none"/>'}${on(0)}${g.back}
    <g data-p="head">${her ? (fit.hair === 'open' ? LOCK : '') + '<path d="M82 150C76 78 120 44 172 46C230 48 262 92 254 152C252 176 246 192 238 204L104 204C90 190 84 170 82 150Z" fill="#21121a"/>' : NAPE + (mask ? '' : '<path d="M88 150C82 86 122 46 172 46C226 46 254 90 248 146L240 180H104Z" fill="#110e14"/>')}
      <path d="${face}" fill="${SK}"/><g clip-path="url(#c${u})">${her ? `<path d="M100 70H240V128Q226 134 214 122Q196 112 184 92Q168 122 128 140L118 214Q100 190 98 120Z" fill="${SH}" opacity=".62"/><ellipse cx="131" cy="195" rx="15" ry="8.500" fill="#f58b8b" opacity=".5"/><ellipse cx="222" cy="195" rx="12" ry="8.500" fill="#f58b8b" opacity=".5"/>` : `<path d="M96 70H242V126Q214 128 196 112Q170 128 130 122Q118 134 116 170L122 222Q96 190 96 120Z" fill="${SH}" opacity=".62"/>${BEARD}`}</g>
      <g data-p="open">${her ? eye(151, 17, 20) + eye(208, 15.5, 20) + lash(151, 17, 145, -1) + lash(208, 15.5, 145, 1) : eye(151, 14.5, 15) + eye(209, 13.5, 15) + lash(151, 14.5, 151) + lash(209, 13.5, 151)}</g>
      <path data-p="shut" style="display:none" d="M135 172Q151 154 167 172M194 172Q208 154 222 172" fill="none" stroke="${dark}" stroke-width="4.500" stroke-linecap="round"/>
      <path d="${her ? 'M134 137Q149 128 166 134M195 134Q210 128 224 137' : 'M128 140Q148 127 168 137M193 137Q210 128 228 140'}" stroke="${her ? '#3b2029' : '#17100f'}" stroke-width="${her ? 4 : 7}" fill="none" stroke-linecap="round"/><path d="M185 184q5 4-1 6" stroke="${her ? '#cf8763' : '#8a5231'}" stroke-width="2.400" fill="none" stroke-linecap="round"/>
      <g data-p="m0">${her ? `<path d="M168 205Q176 202 181 204Q187 202 194 204Q182 217 168 205Z" fill="${lip[0]}"/><path d="M164 203Q180 210 198 202" stroke="${lip[1]}" stroke-width="2.200" fill="none" stroke-linecap="round"/>` : `<path d="M166 205Q181 215 198 203Q182 206 166 205Z" fill="${lip[0]}" stroke="${lip[1]}" stroke-width="2" stroke-linejoin="round"/>`}</g>
      <g data-p="m1" style="display:none"><path d="M163 201Q181 206 199 200Q198 220 182 221Q166 220 163 201Z" fill="#8c1230" stroke="${lip[0]}" stroke-width="3.500" stroke-linejoin="round"/><path d="M168 203Q181 207 194 202L193 206Q181 210 169 207Z" fill="#fff"/><path d="M172 217Q182 209 191 216Q182 222 172 217Z" fill="#f2788a"/></g>
      <ellipse data-p="m2" style="display:none" cx="185" cy="209" rx="6.500" ry="7.500" fill="#8c1230" stroke="${lip[0]}" stroke-width="3.500"/>
      <path d="M110 160C99 152 91 162 95 176C98 188 106 193 112 189Z" fill="${S2}"/><path d="M106 166q-7 4-1 14" stroke="${SH}" stroke-width="2" fill="none"/>${her ? '<circle cx="103" cy="193" r="4.500" fill="#f3c23c" stroke="#b67a12"/>' : '<circle cx="104" cy="191" r="3.500" fill="#1b1a20"/>'}
      ${mask ? MASK : her ? HAIR + (fit.glasses === 'none' ? '' : GLASS[fit.glasses]) + on(1) : GLASS[fit.face] + HAIR2}</g>
    ${her ? `<g data-p="kitty" style="display:none"><g transform="translate(120 226)">${CAT.held}</g></g>` : ''}${arm('a', 126, true)}
    ${her ? `<g data-p="basket" style="display:none"><path d="M112 300Q172 230 232 300" stroke="#a8692f" stroke-width="7" fill="none"/><path d="M104 298H240L224 360Q172 372 120 360Z" fill="#cf8f48"/><path d="M108 316H236M113 334H231M118 350H226" stroke="#a8692f" stroke-width="4"/><path d="M98 290H246V306H98Z" fill="#f7a3c0" stroke="#fff" stroke-width="2"/></g>` : ''}</g></svg>`;
  }

  // arm angles: near upper, near fore, far upper, far fore, head tilt, lean
  const POSE = {
    phone: [-14, -108, -4, -100, 5, 0], rest: [7, -14, -9, -16, 0, 0], wave: [10, -12, -140, -28, -5, -2], cheer: [118, 30, -118, -30, -4, 0],
    basket: [-14, -72, 6, 38, 0, 0], cat: [16, -106, -12, 74, 5, 0], blow: [22, -98, -22, -30, 8, 9], shy: [-22, -128, 14, 118, 7, 0],
    point: [10, -14, -96, -8, 3, 2], up: [12, -16, -142, -12, -9, -2], clap: [-34, -84, -22, -58, 3, 1]
  };
  const HOLD = { basket: 1, cat: 1 };
  const D = Math.PI * 2;

  function person(el, who, still) {
    let P = {}, face = '', blink = 1 + Math.random() * 3;
    const cur = POSE[who === 'girl' ? 'phone' : 'rest'].slice(), spring = () => ({ a: 0, v: 0 }), tail = spring(), hem = spring(), sq = spring();
    let turn = 1, spin = 0, swap = null, wasUp = 0, walkW = 0;
    const show = (e, v) => { if (e) { const d = v ? '' : 'none'; if (e.style.display !== d) e.style.display = d; } };
function dress(fit) { el.innerHTML = build(who, fit); P = { svg: el.firstElementChild }; el.querySelectorAll('[data-p]').forEach(n => P[n.dataset.p] = n); face = ''; }
    const step = (s, target, k, c, dt) => { s.v += ((target - s.a) * k - s.v * c) * dt; s.a += s.v * dt; return s.a; };
    const rot = (e, a, x = 0, y = 0) => e && e.setAttribute('transform', `rotate(${a.toFixed(2)} ${x} ${y})`);
    function mood(f) {
      if (f === face) return; face = f; const closed = f === 'happy' || f === 'blink' || f === 'blow';
      show(P.open, !closed); show(P.shut, closed); [P.m0, P.m1, P.m2].forEach((m, i) => show(m, i === (f === 'happy' || f === 'smile' ? 1 : f === 'blow' ? 2 : 0)));
    }
    function draw(dt, t, s) { // s: speed (units/s), ph, pose, mood, dir, hop, talk
      walkW += (Math.min(1, Math.abs(s.speed) / 230) - walkW) * (1 - Math.exp(-dt * 12));
      const W = walkW, sn = Math.sin(s.ph), cs = Math.cos(s.ph), calm = still ? 0 : 1, p = POSE[s.pose].slice();
      if (s.pose === 'wave') p[3] += Math.sin(t * 10) * 20 * calm;
      if (s.pose === 'cheer') { p[0] += Math.sin(t * 8) * 9 * calm; p[2] -= Math.sin(t * 8) * 9 * calm; }
      if (s.pose === 'clap') { p[1] += Math.sin(t * 16) * 13 * calm; p[3] -= Math.sin(t * 16) * 13 * calm; }
      if (s.pose === 'cat') p[1] += Math.sin(t * 2.600) * 5 * calm;
      if (s.talk) p[4] += Math.sin(t * 6) * 2.200 * calm;
      const k = 1 - Math.exp(-dt * 9); p.forEach((v, i) => cur[i] += (v - cur[i]) * k);
      const h = HOLD[s.pose] ? .12 : 1, mix = (a, b) => a + (b - a) * W * h;
      rot(P.au, mix(cur[0], sn * 32)); rot(P.af, mix(cur[1], -20 - Math.max(0, -sn) * 26), 0, 48);
      rot(P.bu, mix(cur[2], -sn * 32)); rot(P.bf, mix(cur[3], -20 - Math.max(0, sn) * 26), 0, 48);
      const A = 23 * W; // stride with a bending knee
      rot(P.lu, -sn * A); rot(P.lk, Math.max(0, cs) * 42 * W + 3 * W, 0, 90); rot(P.gu, sn * A); rot(P.gk, Math.max(0, -cs) * 42 * W + 3 * W, 0, 90);
      const breath = Math.sin(t * 2.100) * calm;
      rot(P.head, cur[4] + Math.sin(t * 1.300) * 1.400 * calm + Math.sin(s.ph * 2) * 1.600 * W, 165, 232);
      rot(P.tail, step(tail, W * 13 + Math.sin(s.ph * 2) * 5 * W + Math.sin(t * 1.700) * 2.500 * calm + s.hop * .16, 60, 7, dt), 108, 120);
      rot(P.skirt, step(hem, sn * 3.500 * W + 2.500 * W, 80, 9, dt), 165, 340);
      if (wasUp > 2 && s.hop <= 2) sq.v = 1.900; wasUp = s.hop; const q = step(sq, 0, 260, 17, dt);
      const bob = -Math.abs(cs) * 8 * W + breath * 1.300 * (1 - W);
      P.all.setAttribute('transform', `translate(165 ${(546 + Math.min(0, bob) - s.hop).toFixed(2)}) scale(${(1 + q * .6).toFixed(4)} ${(1 - q + breath * .003).toFixed(4)}) rotate(${(cur[5] + 3.500 * W).toFixed(2)}) translate(-165 -546)`);
      P.shadow.setAttribute('rx', (84 - s.hop * .3).toFixed(1));
      turn += (s.dir - turn) * (1 - Math.exp(-dt * 14)); let f = turn;
      if (spin > 0) { spin -= dt / .7; if (swap && spin < .5) { swap(); swap = null; } if (spin <= 0) { spin = 0; if (swap) { swap(); swap = null; } } const e = spin * spin * (3 - 2 * spin); f = turn * Math.cos(e * D * 2); }
      if (Math.abs(f) < .08) f = f < 0 ? -.08 : .08; P.svg.style.transform = `scaleX(${f.toFixed(3)})`;
      show(P.phone, s.pose === 'phone' && W < .4); show(P.basket, s.pose === 'basket'); show(P.kitty, s.pose === 'cat');
      blink -= dt; if (blink < -.13) blink = 2 + Math.random() * 3; mood(s.mood || (blink < 0 ? 'blink' : ''));
    }
    return { dress, draw, twirl(fn) { if (swap) swap(); if (still) return fn(); spin = 1; swap = fn; } };
  }
  return { person, wear, build };
})();
