{
const $ = i => document.getElementById(i), TAU = Math.PI * 2;
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), rnd = (a, b) => a + Math.random() * (b - a);
const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

/* ---------- words: edit these to change what the page says ---------- */
const C_ = 'Cheruthu', B_ = 'Baba';
const WISHES = [
  'May you always have a reason to smile like this.',
  'May every dream you’re secretly planning come true.',
  'May you reach every place on your travel list.',
  'May your phone bring you only good news.',
  'May your battery and your happiness never run out.',
  'May every photo of you come out perfect on the first click.',
  'However big you get, you’ll always be our Cheruthu.'
];
const TAPS = [
  'Hey! That tickles!',
  'One second, I’m just replying to this message…',
  'Today is MY day. You know that, right?',
  'Did you see my mehndi? Pretty, isn’t it?',
  'Where’s the cake? Someone said there’s cake.',
  'My golden watch says it’s exactly… birthday o’clock!',
  'My name means small. My plans are not.'
];
const BABA_TAPS = [
  'Yes, Cheruthu? Baba is right here.',
  'Who ate the sweets? Not me. Definitely not me.',
  'Keep smiling like that. That’s my birthday gift.',
  'You grew up, but you’re still Cheruthu to me.',
  'Come on, slowpoke! More surprises ahead!'
];
// The surprise: a box on the path, a masked visitor jumps out, the mask comes off.
const MEET = [
  [C_, 'Huh? Who left such a big box here? It has my name on it!'],
  [C_, 'It MOVED! Did you see that?!'],
  [C_, 'Okay, I’m opening it. One… two… three!'],
  ['???', 'SURPRISE! Your friendly neighbourhood Spider-Man is here!'],
  [C_, 'Spider-Man?! At my birthday? Wait a second… I know those curls!'],
  [B_, 'Haha, you caught me! Happy birthday, Cheruthu! Did you think I would miss this?'],
  [C_, 'BABA!! You came!'],
  [B_, 'And look at you, all dressed up! Come, walk with me. I have more to show you.']
];
const PLACES = [
  { id: 'start', name: 'Start', x: 0, off: 0, who: C_, say: 'We’re back at the start! Shall we walk again?', act: 'Let’s go!' },
  { id: 'pop', name: 'Balloons', x: 1000, off: -110, who: C_, say: 'Balloons! There’s a wish hiding in each one. Pop them!', act: 'Next place' },
  { id: 'dress', name: 'Dress up', x: 2000, off: 0, who: C_, say: 'My wardrobe! What should I wear today? You choose!', act: 'Open wardrobe' },
  { id: 'baba', name: 'A surprise', x: 2900, off: -80, who: B_, say: 'I was sitting in that box for so long, Cheruthu. My legs still hurt!', act: 'Walk with Baba' },
  { id: 'sweet', name: 'Sweets', x: 3800, off: 0, who: B_, say: 'Look up, Cheruthu! I ordered sweets from the sky. Can you catch 10?', act: 'Start catching' },
  { id: 'cake', name: 'Cake', x: 4800, off: -165, who: B_, say: 'Close your eyes and make a wish. Done? Now hold the button and blow!', act: 'Hold to blow' },
  { id: 'gift', name: 'Gift', x: 5800, off: -160, who: B_, say: 'This one is from me, Cheruthu. Open it!', act: 'Open the gift' }
];
const AT = {}; PLACES.forEach((p, i) => AT[p.id] = i);
const SWEET = 3800, BLOW = PLACES[AT.cake].x - 150, MEETX = 2820, MAX = 5960, MIN = -150;

/* ---------- pictures ---------- */
const ICON = [
  '<path d="M4 15L15 5l11 10v11H4z" fill="#f7a3c0"/><path d="M2 16L15 4l13 12" fill="none" stroke="#8c1236" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 26v-7h6v7z" fill="#8c1236"/>',
  '<ellipse cx="15" cy="12" rx="9" ry="11" fill="#d3213f"/><path d="M13 23h4l-2-3zM15 23q4 3 0 6" fill="#d3213f" stroke="#8c1236" stroke-width="1.300"/><ellipse cx="12" cy="8" rx="2.500" ry="3.500" fill="#fff" opacity=".6"/>',
  '<path d="M4 24L3 9l7 6 5-10 5 10 7-6-1 15z" fill="#f0b932" stroke="#a87414" stroke-width="1.500" stroke-linejoin="round"/><circle cx="15" cy="19" r="2.500" fill="#d3213f"/>',
  '<circle cx="15" cy="16" r="11" fill="#f0a42e"/><circle cx="11" cy="12" r="1.600" fill="#fbe08f"/><circle cx="18" cy="10" r="1.600" fill="#fbe08f"/><circle cx="20" cy="17" r="1.600" fill="#c9741a"/><circle cx="13" cy="20" r="1.600" fill="#c9741a"/><path d="M14 14l3 2-3 2z" fill="#6f9a3e"/>',
  '<path d="M4 17h22v10H4z" fill="#f7a3c0"/><path d="M4 17h22v3q-3 4-5.500 0-3 4-5.500 0-3 4-5.500 0Q7 24 4 20z" fill="#fff" stroke="#e4b3c5" stroke-width=".8"/><path d="M15 17V9" stroke="#d3213f" stroke-width="3"/><path d="M15 9q-4-3 0-8 4 5 0 8z" fill="#f0b932"/>',
  '<path d="M5 14h20v13H5z" fill="#d3213f"/><path d="M3 9h24v6H3z" fill="#f05a78"/><path d="M13 9h4v18h-4z" fill="#f0b932"/><path d="M15 9Q5 8 8 3q4-2 7 6 3-8 7-6 3 5-7 6z" fill="none" stroke="#f0b932" stroke-width="2.500"/>'
];
const FACE = '<path d="M5 28Q5 19 15 19T25 28Z" fill="#f0665f"/><circle cx="15" cy="13" r="8" fill="#d39a70"/><path d="M6 14Q3 10 5 7 5 3 10 3 14 0 19 2 25 3 25 8 27 11 24 14 23 9 18 9 11 11 8 9 7 11 6 14Z" fill="#17131b"/><g fill="none" stroke="#3a3346" stroke-width="1.500"><circle cx="11.500" cy="13.500" r="2.600"/><circle cx="18.500" cy="13.500" r="2.600"/></g><path d="M12 18q3 2 6 0" stroke="#3a1a14" stroke-width="1.500" fill="none" stroke-linecap="round"/>';
ICON.splice(3, 0, '<path d="M4 11h22v16H4z" fill="#8a5fb0"/><path d="M2 6h26v7H2z" fill="#a77fcb"/><path d="M11.500 17q0-3.500 3.500-3.500t3.500 3.200q0 2-2.300 3-1.200.6-1.200 2.300" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round"/><circle cx="15" cy="25" r="1.600" fill="#fff"/>');
const SWEETS = [
  '<circle r="25" fill="#f0a42e"/><path d="M-25 0A25 25 0 0 0 24 8Q4 20-25 0Z" fill="#c9741a" opacity=".55"/><g fill="#fbe08f"><circle cx="-9" cy="-11" r="3"/><circle cx="6" cy="-15" r="3"/><circle cx="13" cy="-3" r="3"/><circle cx="-3" cy="2" r="3"/><circle cx="-16" cy="1" r="3"/></g><path d="M-2-8l8 3-7 4z" fill="#6f9a3e"/>',
  '<path d="M-27 9Q-22-19 9-23Q28-23 25-12Q4-7-7 15Q-20 25-27 9Z" fill="#e9a233"/><path d="M-27 9Q-20 25-7 15Q4-7 25-12Q8 0 0 18Q-18 34-27 9Z" fill="#b9691a"/><path d="M-15 0l4 3M-4-9l4 3M8-15l4 2" stroke="#fbe08f" stroke-width="4" stroke-linecap="round"/>',
  '<path d="M-18 2H18L12 27H-12Z" fill="#d3213f"/><path d="M-9 3l3 23M0 3v23M9 3l-3 23" stroke="#8c1236" stroke-width="2"/><path d="M-23 4Q-27-9-13-11Q-11-25 2-25Q14-24 13-11Q27-9 23 4Z" fill="#ffd9e6"/><path d="M-23 4Q-6-2 6-11Q12-15 13-11Q27-9 23 4Z" fill="#f7a3c0"/><circle cy="-27" r="6" fill="#d3213f"/>',
  '<g transform="rotate(14)"><rect x="-19" y="-27" width="38" height="54" rx="4" fill="#5b2c1a"/><path d="M-15-22h13v11h-13zM2-22h13v11H2zM-15-8h13V3h-13zM2-8h13V3H2z" fill="#7f4327"/><path d="M-21 2L21-4V29H-21Z" fill="#d3213f"/><path d="M-21 9L21 3V8L-21 14Z" fill="#f0b932"/></g>'
];
const COL = [['#d3213f', '#96102c'], ['#f58fb4', '#d25c8b'], ['#f0b932', '#c68a17'], ['#ffffff', '#e2cfd9'], ['#2f8f78', '#1f6b59']];
const balloon = c => `<svg viewBox="0 0 92 128"><path d="M46 4C18 4 6 28 8 52C10 80 32 102 46 108C60 102 82 80 84 52C86 28 74 4 46 4Z" fill="${c[0]}"/><path d="M84 52C82 80 60 102 46 108C32 102 18 90 12 72C40 92 70 72 76 24C82 32 85 42 84 52Z" fill="${c[1]}" opacity=".6"/><path d="M39 118L46 105L53 118Z" fill="${c[1]}"/><path d="M22 44Q24 22 40 16" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".7"/></svg>`;
// [x, y, colour] around the place centre
const BAL = [[-222, 150, 0], [-138, 92, 2], [-46, 126, 1], [46, 90, 4], [136, 132, 0], [28, 244, 3], [126, 274, 2]];
const ITEMS = [['wings', 'Wings', '-50 160 420 260'], ['shades', 'Sunglasses', '92 128 150 80'], ['crown', 'Crown', '96 -14 144 90'], ['jasmine', 'Jasmine flowers', '30 96 92 106'], ['hat', 'Party hat', '110 -66 124 136']];

/* ---------- build the places ---------- */
PLACES.forEach((p, i) => document.querySelector(`[data-i="${i}"]`).style.left = p.x + 'px');
$('s1').innerHTML = `<svg class="art" width="1" height="720"><g fill="none" stroke="#8c1236" stroke-width="1.600" opacity=".65">${BAL.map(([x, y], i) => `<path id="str${i}" d="M${x + 46} ${y + 116}Q${x + 70} ${y + 260} 150 590"/>`).join('')}</g>
  <path d="M86 694L98 590H204L216 694Z" fill="#b9753a"/><path d="M98 590H124L112 694H86Z" fill="#8f5524"/><path d="M95 616H208M91 650H212" stroke="#8f5524" stroke-width="4"/><path d="M90 576H212V600H90Z" fill="#fff"/><path d="M90 576h15v24H90zM120 576h15v24h-15zM150 576h15v24h-15zM180 576h15v24h-15z" fill="#f07ca2"/><path d="M150 594q-26-24-30 0 8 12 30 0 26-24 30 0-8 12-30 0" fill="#d3213f"/></svg>` +
  BAL.map(([x, y, c], i) => `<button class="pop" data-b="${i}" aria-label="Balloon ${i + 1}" style="left:${x}px;top:${y}px"><div class="sway" style="animation-delay:${-i * .7}s">${balloon(COL[c])}</div></button>`).join('');
$('s2').innerHTML = `<svg class="art" width="1" height="720"><path d="M-226 706V112M226 706V112" stroke="#8f5524" stroke-width="15" stroke-linecap="round"/><path d="M-230 700V112M222 700V112" stroke="#b9753a" stroke-width="6" stroke-linecap="round"/><path d="M-226 138Q0 192 226 138" stroke="#fff8ea" stroke-width="5" fill="none"/>
  ${[-226, 226].map(x => `<circle cx="${x}" cy="104" r="15" fill="#d3213f"/><circle cx="${x - 4}" cy="99" r="5" fill="#f58fa4"/>`).join('')}</svg>` +
  ITEMS.map(([k, n, v], i) => { const x = -172 + i * 86, y = 138 + 27 * (1 - (x / 226) ** 2); return `<button class="item" data-w="${k}" aria-pressed="false" aria-label="${n}" style="left:${x - 43}px;top:${y - 6}px"><svg viewBox="0 0 86 104"><path d="M43 4V28" stroke="#fff8ea" stroke-width="3"/><rect x="37" y="0" width="12" height="20" rx="3" fill="#f0b932" stroke="#a87414"/><svg x="3" y="26" width="80" height="76" viewBox="${v}">${PEOPLE.wear[k]}</svg></svg></button>`; }).join('') +
  `<button id="robe" aria-label="Open the wardrobe"><svg viewBox="0 0 128 262"><path d="M10 250h16v12H10zM102 250h16v12h-16z" fill="#6d3d1a"/><rect x="2" y="14" width="124" height="240" rx="8" fill="#b9753a"/><path d="M2 22Q2 14 10 14H26V254H10Q2 254 2 246Z" fill="#8f5524"/><path d="M-4 14Q64-18 132 14V24H-4Z" fill="#8f5524"/><path d="M64 0q-14-13-16 0 4 8 16 16 12-8 16-16-2-13-16 0" fill="#d3213f"/><rect x="14" y="36" width="47" height="204" rx="5" fill="#f7c9d8"/><rect x="67" y="36" width="47" height="204" rx="5" fill="#f7c9d8"/><path d="M22 110L50 60M22 134L56 72M76 116L104 66" stroke="#fff" stroke-width="7" opacity=".7" stroke-linecap="round"/><circle cx="57" cy="146" r="4.500" fill="#f0b932"/><circle cx="71" cy="146" r="4.500" fill="#f0b932"/></svg></button>`;
$('s3').innerHTML = `<svg class="art" width="1" height="720"><path d="M-214 704V214M214 704V214" stroke="#8f5524" stroke-width="13" stroke-linecap="round"/><path d="M-217 700V214M211 700V214" stroke="#b9753a" stroke-width="5" stroke-linecap="round"/><path d="M-214 226Q0 262 214 226" stroke="#fff8ea" stroke-width="4" fill="none"/>${[...'ALIYA'].map((l, i) => { const u = -148 + i * 74, y = 226 + 18 * (1 - (u / 214) ** 2), k = COL[[0, 4, 2, 1, 0][i]]; return `<path d="M${u - 30} ${y}H${u + 30}L${u} ${y + 68}Z" fill="${k[0]}"/><path d="M${u - 30} ${y}h16l14 68z" fill="${k[1]}" opacity=".6"/><text x="${u}" y="${y + 33}" text-anchor="middle" font-family="Baloo Chettan 2" font-weight="800" font-size="30" fill="${i === 2 ? '#8c1236' : '#fff'}">${l}</text>`; }).join('')}</svg><button id="mystery" aria-label="The mystery box"><svg viewBox="0 0 190 300" width="190" height="300"><ellipse cx="95" cy="296" rx="96" ry="9" fill="#5b1730" opacity=".25"/><rect x="8" y="52" width="174" height="244" rx="8" fill="#8a5fb0"/><path d="M8 60H44V296H16Q8 296 8 288Z" fill="#5f3d82"/><path d="M82 52h28v244H82z" fill="#f0b932"/><path d="M82 52h9v244h-9z" fill="#c68a17"/><rect x="-2" y="26" width="194" height="40" rx="8" fill="#a77fcb"/><path d="M-2 34q0-8 8-8H36V66H6q-8 0-8-8z" fill="#6f4a94"/><path d="M82 26h28v40H82z" fill="#ffd05a"/><path d="M95 28C52 30 34 12 48-2 68-12 88 6 95 28 104 6 124-12 142-2 156 12 138 30 95 28Z" fill="#f0b932"/><circle cx="95" cy="25" r="11" fill="#ffd05a"/><text x="95" y="212" text-anchor="middle" font-family="Baloo Chettan 2" font-weight="800" font-size="110" fill="#fff" stroke="#5f3d82" stroke-width="5" paint-order="stroke">?</text></svg></button>`;
$('s4').innerHTML = `<svg class="art" width="1" height="720">${[[-150, 162, .9], [20, 146, 1.150], [170, 172, .85]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-84 24Q-92-8-58-12Q-50-50-10-44Q16-66 42-36Q78-38 80-6Q98 22 66 28H-64Q-80 30-84 24Z" fill="#fff4ee"/><path d="M-84 24Q-90 4-74-6Q-60 14-20 10Q30 18 80-6Q98 22 66 28H-64Q-80 30-84 24Z" fill="#f9b8bd"/></g>`).join('')}</svg>`;
const candle = (x, y, i) => `<g><rect x="${x - 6}" y="${y - 44}" width="12" height="46" rx="3" fill="${i % 2 ? '#f0b932' : '#fff'}"/><path d="M${x - 6} ${y - 32}l12-7M${x - 6} ${y - 18}l12-7M${x - 6} ${y - 4}l12-7" stroke="#d3213f" stroke-width="3"/><path d="M${x} ${y - 44}v-6" stroke="#3a1624" stroke-width="2"/><g class="flame" id="fl${i}"><circle cx="${x}" cy="${y - 64}" r="25" fill="#ffd977" opacity=".26"/><path d="M${x} ${y - 48}q-14-9 0-34q14 25 0 34z" fill="#ff9a2e"/><path d="M${x} ${y - 49}q-7-5 0-18q7 13 0 18z" fill="#fff3b0"/></g></g>`;
const icing = (x, w, y, n) => { let d = `M${x} ${y}H${x + w}V${y + 16}`; for (let i = n; i > 0; i--) d += `q${-w / n / 2} ${i % 2 ? 40 : 24} ${-w / n} 0`; return d + 'Z'; };
$('s5').innerHTML = `<svg class="art" width="1" height="720"><g transform="translate(0 706) scale(.8) translate(0 -706)">
  <path d="M-138 596H138L124 706H-124Z" fill="#fff4f8"/><g fill="#f07ca2" opacity=".6">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${-126 + i * 46} 596h23l-2 110h-21z"/>`).join('')}<path d="M-135 620H135L132 643H-132ZM-129 666H129L127 689H-127Z"/></g><path d="M-138 596H-100L-92 706H-124Z" fill="#7d1c45" opacity=".25"/>
  <ellipse cx="0" cy="596" rx="146" ry="13" fill="#fff"/><ellipse cx="0" cy="592" rx="118" ry="9" fill="#e6cfd9"/>
  <rect x="-108" y="504" width="216" height="90" rx="10" fill="#f7a3c0"/><path d="M-108 514H-74V594H-98Q-108 594-108 584Z" fill="#d56c95" opacity=".6"/><path d="${icing(-110, 220, 500, 7)}" fill="#fffaf4"/>
  <rect x="-78" y="424" width="156" height="80" rx="9" fill="#fffaf4"/><path d="M-78 430H-52V502H-78Z" fill="#dcc3cf" opacity=".7"/><path d="${icing(-80, 160, 420, 5)}" fill="#d3213f"/>
  <text x="2" y="492" text-anchor="middle" font-family="Baloo Chettan 2" font-weight="800" font-size="31" fill="#8c1236">Aliya</text>
  ${[-84, -50, -16, 18, 52, 86].map(x => `<circle cx="${x}" cy="578" r="8" fill="#d3213f"/><circle cx="${x - 2}" cy="575" r="2.500" fill="#fff"/>`).join('')}
  ${[-62, -31, 0, 31, 62].map((x, i) => candle(x, 422, i)).join('')}</g></svg>`;
$('s6').innerHTML = `<button id="box" aria-label="Open the gift"><svg viewBox="0 0 230 226" width="184" height="181"><ellipse cx="115" cy="222" rx="112" ry="9" fill="#0a1230" opacity=".4"/><rect x="18" y="86" width="194" height="136" rx="8" fill="#d3213f"/><path d="M18 90H62V222H26Q18 222 18 214Z" fill="#960f2d" opacity=".7"/><rect x="96" y="86" width="38" height="136" fill="#f0b932"/><path d="M96 86h12v136H96z" fill="#c68a17"/>
  <g id="lid"><rect x="6" y="52" width="218" height="44" rx="8" fill="#f0516f"/><path d="M6 60Q6 52 14 52H54V96H14Q6 96 6 88Z" fill="#b51a3a" opacity=".6"/><rect x="96" y="52" width="38" height="44" fill="#ffd05a"/><path d="M114 54C60 58 30 34 48 12C70-8 104 18 114 54C124 18 160-8 182 12C200 34 168 58 114 54Z" fill="#f0b932"/><path d="M112 50C84 46 58 36 64 24C76 14 100 28 112 50C126 28 152 14 166 24C172 36 144 46 116 50Z" fill="#a86f0c"/><circle cx="115" cy="50" r="13" fill="#ffd05a"/></g></svg></button><h2 id="fin" hidden>Happy birthday, Aliya!</h2>`;
$('cat').innerHTML = CAT.html;
$('map').innerHTML = PLACES.map((p, i) => `<button data-go="${i}" aria-label="${p.name}"><svg viewBox="0 0 30 30">${ICON[i]}</svg></button>`).join('');
const girl = PEOPLE.person($('hero').firstElementChild, 'girl', still), baba = PEOPLE.person($('baba').firstElementChild, 'baba', still);
const start_ = o => JSON.parse(JSON.stringify(o));
let fit = start_(LOOKS.hill.fit), bfit = { top: 'glass', bottom: 'arches', face: 'mask' };
girl.dress(fit); baba.dress(bfit);

/* ---------- state ---------- */
let x = 0, tx = null, vel = 0, dir = 1, phase = 0, hop = 0, hv = 0, pose = 'phone', mood = '', moodT = 0, cam = 0, camV = 0, here = 0, key = 0, time = 0;
let popped = [], done = [], out = 0, blowing = false, wind = 0, shakes = 0, opened = false, lamps = 0, tapN = 0;
let robe = false, who = 'girl', slot = 'look';
let joined = false, talk = null, speaker = C_, talkT = 0;
const B = { x: 2980, v: 0, ph: 0, dir: -1, pose: 'rest', mood: '', t: 0, hop: 0, hv: 0, n: 0 };
const K = { s: 'sit', x: 1500, y: 700, v: 0, ph: 0, dir: 1, t: 0, fx: 0, fy: 0, pets: 0, d: 1 };
let game = null, left = 10;
let sharp = 2, slow = 0; // canvas sharpness drops if the phone is struggling
let vw, vh, S, OY, viewW, dpr, baseY = 0, lift = 0, liftTo = 0; // lift: the scene slides up while the wardrobe is open
const bg = $('bg'), fx = $('fx'), c = bg.getContext('2d'), f = fx.getContext('2d');
function say(t, who = C_) {
  const l = $('line'); if (l.textContent === t && speaker === who) return; speaker = who; talkT = Math.min(3, .8 + t.length * .035);
  l.textContent = t; $('who').textContent = who; $('say').dataset.who = who === C_ ? C_ : B_; l.classList.remove('in'); void l.offsetWidth; l.classList.add('in');
}
const feel = (p, m, s) => { pose = p; mood = m; moodT = s; };
const feelB = (p, m, s) => { B.pose = p; B.mood = m; B.t = s; };
const jump = () => { if (hop === 0) hv = 560; }, jumpB = () => { if (B.hop === 0) B.hv = 520; };
const is = id => here === AT[id], has = id => done.includes(AT[id]);
function finish(id) { if (!has(id)) { done.push(AT[id]); marks(); } }
function marks() { document.querySelectorAll('[data-go]').forEach((b, i) => { b.classList.toggle('ok', done.includes(i) || i === 0); i === here ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); }); }
function label() {
  let t = PLACES[here].act;
  if (talk) t = 'Next';
  else if (is('dress') && has('dress')) t = 'Next place';
  else if (is('sweet')) t = game ? `${10 - left} of 10` : has('sweet') ? 'Next place' : t;
  else if (is('cake') && out >= 5) t = 'Next place';
  else if (is('gift') && opened) t = 'Read the letter';
  $('act').textContent = t;
}
function setY() { OY = baseY - lift; $('scale').style.transform = `translate(${vw / 2}px,${OY.toFixed(2)}px) scale(${S})`; }
function resize() {
  vw = innerWidth; vh = innerHeight; dpr = Math.min(devicePixelRatio || 1, sharp);
  for (const k of [bg, fx]) { k.width = vw * dpr; k.height = vh * dpr; }
  const ui = vh <= 520 ? 84 : 206;
  S = Math.min(vh <= 520 ? (vh - ui - 18) / 700 : (vh - ui - 84) / 612, vw / 470); baseY = OY = vh - ui - 18 - 700 * S; if (robe) liftTo = Math.max(0, $('sheet').offsetHeight + 16 - (ui + 18)); viewW = vw / S;
  setY();
}

/* ---------- sound: a small music box ---------- */
let ac, vol, on = true, loopAt = 0, step = 0;
function wake() { if (ac) { if (ac.state === 'suspended') ac.resume(); return; } try { ac = new (window.AudioContext || webkitAudioContext)(); vol = ac.createGain(); vol.gain.value = on ? .5 : 0; vol.connect(ac.destination); loopAt = ac.currentTime + .1; } catch (e) { ac = null; } }
function note(fr, at, len = 1, g = .2, type = 'sine') { if (!ac) return; const o = ac.createOscillator(), o2 = ac.createOscillator(), a = ac.createGain(), b = ac.createGain(); o.type = type; o.frequency.value = fr; o2.frequency.value = fr * 3; b.gain.value = .18; a.gain.setValueAtTime(0, at); a.gain.linearRampToValueAtTime(g, at + .008); a.gain.exponentialRampToValueAtTime(.0008, at + len); o.connect(a); o2.connect(b).connect(a); a.connect(vol); o.start(at); o2.start(at); o.stop(at + len); o2.stop(at + len); }
const hz = m => 440 * 2 ** ((m - 69) / 12), ding = (...m) => ac && m.forEach((n, i) => note(hz(n), ac.currentTime + i * .07, .7, .16));
function puff(len = .12, g = .3, fr = 1800) { if (!ac) return; const b = ac.createBuffer(1, ac.sampleRate * len, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2; const s = ac.createBufferSource(), q = ac.createBiquadFilter(), a = ac.createGain(); q.type = 'lowpass'; q.frequency.value = fr; a.gain.value = g; s.buffer = b; s.connect(q).connect(a).connect(vol); s.start(); }
const TUNE = [[67, .75], [67, .25], [69, 1], [67, 1], [72, 1], [71, 2], [67, .75], [67, .25], [69, 1], [67, 1], [74, 1], [72, 2], [67, .75], [67, .25], [79, 1], [76, 1], [72, 1], [71, 1], [69, 2], [77, .75], [77, .25], [76, 1], [72, 1], [74, 1], [72, 3]];
function song() { if (!ac) return; let t = ac.currentTime + .5; for (const [m, d] of TUNE) { note(hz(m + 5), t, 1.500, .26); note(hz(m - 7), t, 1.100, .09); t += d * .46; } loopAt = t + 1.500; }
const WALK = [60, 64, 67, 72, 69, 67, 64, 67, 57, 60, 64, 69, 67, 64, 60, 64, 65, 69, 72, 77, 76, 72, 69, 72, 67, 71, 74, 79, 76, 74, 71, 67];
function music() { if (!ac || document.hidden) return; if (loopAt < ac.currentTime) loopAt = ac.currentTime + .05; while (loopAt < ac.currentTime + .3) { note(hz(WALK[step % 32] + 12), loopAt, .9, .05); if (step % 8 === 0) note(hz(WALK[step % 32] - 12), loopAt, 1.800, .08); step++; loopAt += .27; } }

/* ---------- confetti, fireworks ---------- */
let bits = [], rockets = [], webs = [];
const PARTY = ['#d3213f', '#f7a3c0', '#f0b932', '#ffffff', '#4fb79b'];
function confetti(px, py, n = 40, v = 420) { if (still) n = Math.min(n, 12); for (let i = 0; i < n; i++) { const a = rnd(0, TAU), s = rnd(.2, 1) * v; bits.push({ x: px, y: py, vx: Math.cos(a) * s, vy: Math.sin(a) * s - v * .5, g: 620, d: 1.8, life: rnd(1.200, 2.600), c: PARTY[i % 5], r: rnd(4, 8), a: rnd(0, 6), w: rnd(-9, 9), k: 0 }); } }
function hearts(px, py, n = 7) { for (let i = 0; i < n; i++) bits.push({ x: px + rnd(-34, 34) * S, y: py + rnd(-10, 20) * S, vx: rnd(-26, 26), vy: rnd(-150, -70), g: -20, d: .9, life: rnd(1, 1.900), c: i % 2 ? '#d3213f' : '#f58fb4', r: rnd(6, 12), k: 2, a: rnd(0, 6) }); }
function burst(px, py) { const col = PARTY[Math.random() * 5 | 0], n = still ? 20 : 64, heart = Math.random() < .35; for (let i = 0; i < n; i++) { const a = i / n * TAU; let vx, vy; if (heart) { vx = 16 * Math.sin(a) ** 3 * 15; vy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 15; } else { const s = i % 2 ? 260 : 160; vx = Math.cos(a) * s; vy = Math.sin(a) * s; } bits.push({ x: px, y: py, vx, vy, g: 60, d: 1.700, life: rnd(1.100, 1.700), c: i % 4 ? col : '#fff3c9', r: 3, k: 1 }); } puff(.5, .22, 500); }
const rocket = (px, py) => { if (rockets.length < 8) rockets.push({ x: px, y: vh * .75, ty: py }); };
function drawFx(dt) {
  f.setTransform(dpr, 0, 0, dpr, 0, 0); f.clearRect(0, 0, vw, vh);
  rockets = rockets.filter(r => { r.y -= dt * 900; f.strokeStyle = '#ffe9b0'; f.lineWidth = 3; f.beginPath(); f.moveTo(r.x, r.y); f.lineTo(r.x, r.y + 26); f.stroke(); if (r.y <= r.ty) { burst(r.x, r.ty); return false; } return true; });
  webs = webs.filter(w => { w.t -= dt; const X = sx(B.x) + B.dir * 34 * S, Y = sy(318), k = Math.min(1, (.7 - w.t) * 7), ex = X + B.dir * vw * .4 * k, ey = Y - (Y + 40) * k; f.globalAlpha = Math.min(1, w.t * 4); f.strokeStyle = '#fff'; f.lineWidth = 3; f.beginPath(); f.moveTo(X, Y); f.quadraticCurveTo((X + ex) / 2, (Y + ey) / 2 + 26 * w.t, ex, ey); f.stroke(); f.lineWidth = 1.500; for (let i = 1; i < 9; i++) { const u = i / 9 * k; f.beginPath(); f.arc(X + (ex - X) * u, Y + (ey - Y) * u + 5, 5, 0, 3.200); f.stroke(); } f.globalAlpha = 1; return w.t > 0; });
  bits = bits.filter(b => { b.life -= dt; if (b.life <= 0) return false; const k = Math.exp(-b.d * dt); b.vx *= k; b.vy = b.vy * k + b.g * dt; b.x += b.vx * dt; b.y += b.vy * dt; f.globalAlpha = Math.min(1, b.life * 1.600); f.fillStyle = b.c; if (b.k === 2) { const q = b.r, hx = b.x + Math.sin(b.life * 5 + b.a) * 5; f.beginPath(); f.moveTo(hx, b.y + q); f.bezierCurveTo(hx - q * 2, b.y - q * .4, hx - q * .8, b.y - q * 1.500, hx, b.y - q * .5); f.bezierCurveTo(hx + q * .8, b.y - q * 1.500, hx + q * 2, b.y - q * .4, hx, b.y + q); f.fill(); } else if (b.k) { f.beginPath(); f.arc(b.x, b.y, b.r, 0, TAU); f.fill(); } else { b.a += b.w * dt; f.save(); f.translate(b.x, b.y); f.rotate(b.a); f.fillRect(-b.r / 2, -b.r / 3, b.r, b.r * .66 * Math.abs(Math.cos(b.a))); f.restore(); } return true; });
  f.globalAlpha = 1;
}
const sx = wx => vw / 2 + (wx - cam) * S, sy = wy => OY + wy * S;

/* ---------- landscape: morning, sunset, night ---------- */
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const PAL = {
  top: ['#a9d8dc', '#f28a8f', '#0f1b3f'], mid: ['#d9eee6', '#ffbe94', '#34295f'], low: ['#fff3ea', '#ffe3ad', '#a8527c'],
  h0: ['#b9d9cf', '#eba79b', '#4d3c6e'], h1: ['#8fc0a8', '#c97f86', '#33305f'], h2: ['#5fa07f', '#8d6070', '#222853'], h3: ['#3d8262', '#5d4f5c', '#172145'],
  tree: ['#2d6b50', '#443f4f', '#101a3a'], row: ['#68ab83', '#7c6270', '#22305a'], grass: ['#73b45a', '#8c8a4e', '#23405a'], turf: ['#4e9146', '#646b3e', '#183049'],
  w: ['#fff8fa', '#ffeade', '#a9a0c6'], p: ['#f58fb4', '#ee7f92', '#8a4f8c'], trunk: ['#8b6544', '#6b4640', '#141c3a']
};
for (const k in PAL) PAL[k] = PAL[k].map(hex);
let tod = 0; const C = {};
function colours() { const i = Math.min(1, tod | 0), t = tod - i; for (const k in PAL) { const a = PAL[k][i], b = PAL[k][i + 1]; C[k] = `rgb(${a.map((v, j) => Math.round(lerp(v, b[j], t)))})`; } }
const HILLS = [{ p: .08, y: 420, a: 130, f: .0032, s: 1, k: 'h0' }, { p: .16, y: 500, a: 95, f: .0043, s: 4, k: 'h1' }, { p: .3, y: 580, a: 66, f: .0056, s: 9, k: 'h2' }, { p: .5, y: 645, a: 34, f: .0068, s: 2, k: 'h3' }];
const hy = (h, u) => h.y - h.a * (.55 * Math.sin(u * h.f + h.s) + .3 * Math.sin(u * h.f * 2.300 + h.s * 2) + .15 * Math.sin(u * h.f * 5.100 + h.s));
const hash = n => { const v = Math.sin(n * 127.100) * 43758.5; return v - Math.floor(v); };
const PALMS = [-560, -410, 380, 540, 640, 1350, 1640, 1720, 2390, 2560, 3270, 3420, 4260, 4400, 5260, 5390, 6200, 6360];
function palm(px, i) {
  const h = 330 + hash(i) * 130, lean = (hash(i + 9) - .5) * 120, tx = px + lean, ty = 690 - h, sw = still ? 0 : Math.sin(time * .9 + i) * 5;
  c.strokeStyle = C.trunk; c.lineWidth = 15; c.lineCap = 'round'; c.beginPath(); c.moveTo(px, 696); c.quadraticCurveTo(px + lean * .1, 690 - h * .55, tx, ty); c.stroke();
  c.fillStyle = C.tree;
  for (let j = 0; j < 9; j++) { const a = -Math.PI * 1.120 + j * Math.PI * 1.240 / 8, L = 128 + hash(i * 7 + j) * 26, ex = tx + Math.cos(a) * L + sw, ey = ty + Math.sin(a) * L * .62 + 46, mx = tx + Math.cos(a) * L * .55, my = ty + Math.sin(a) * L * .85 - 18; c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(mx, my - 14, ex, ey); c.quadraticCurveTo(mx, my + 22, tx, ty); c.fill(); }
  c.fillStyle = C.trunk; for (const d of [-9, 5]) { c.beginPath(); c.arc(tx + d, ty + 10, 10, 0, TAU); c.fill(); }
}
function scene() {
  colours();
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  const g = c.createLinearGradient(0, 0, 0, OY + 620 * S); g.addColorStop(0, C.top); g.addColorStop(.55, C.mid); g.addColorStop(1, C.low); c.fillStyle = g; c.fillRect(0, 0, vw, vh);
  const night = clamp(tod - 1, 0, 1), half = viewW / 2;
  c.setTransform(dpr * S, 0, 0, dpr * S, dpr * vw / 2, dpr * OY);
  if (night > .1) for (let i = 0; i < 110; i++) { c.globalAlpha = night * (.45 + .5 * (still ? 1 : Math.abs(Math.sin(time * .8 + i)))); c.fillStyle = i % 6 ? '#fff' : '#ffe3a0'; c.beginPath(); c.arc((hash(i) - .5) * viewW * 1.050, -OY / S + hash(i + 300) * (OY / S + 430), 1 + hash(i + 50) * 2.200, 0, TAU); c.fill(); }
  c.globalAlpha = 1;
  const sunY = lerp(150, 430, smooth(tod / 1.400)), sX = Math.min(half * .62, 420);
  if (night < 1) { c.globalAlpha = 1 - night; c.fillStyle = 'rgba(255,247,214,.35)'; c.beginPath(); c.arc(sX, sunY, 92, 0, TAU); c.fill(); c.fillStyle = '#fff6d2'; c.beginPath(); c.arc(sX, sunY, 58, 0, TAU); c.fill(); }
  if (night > 0) { c.globalAlpha = night; const my = lerp(400, 250, night); c.fillStyle = '#fff3d6'; c.beginPath(); c.arc(sX, my, 40, 0, TAU); c.fill(); c.fillStyle = '#ecd9b8'; for (const [a, b, r] of [[-12, -8, 9], [12, 10, 7], [6, -18, 5]]) { c.beginPath(); c.arc(sX + a, my + b, r, 0, TAU); c.fill(); } }
  c.globalAlpha = 1;
  HILLS.forEach((h, n) => {
    const o = cam * h.p; c.fillStyle = C[h.k]; c.beginPath(); c.moveTo(-half - 20, 900);
    const u0 = Math.floor((o - half - 20) / 14) * 14; for (let u = u0; u < o + half + 40; u += 14) c.lineTo(u - o, hy(h, u)); c.lineTo(half + 40, 900); c.fill();
    if (n === 2) { c.fillStyle = C.tree; c.globalAlpha = .5; for (let i = Math.floor((o - half) / 46) - 1; i < (o + half) / 46 + 1; i++) { const r = 14 + hash(i) * 20, u = i * 46 + hash(i + 5) * 24; c.beginPath(); c.arc(u - o, hy(h, u) - r * .3, r, 0, TAU); c.arc(u - o + r, hy(h, u) + 2, r * .8, 0, TAU); c.fill(); } c.globalAlpha = 1; }
    if (n === 3) { c.strokeStyle = C.row; c.lineWidth = 9; c.lineCap = 'round'; c.setLineDash([20, 13]); for (let r = 0; r < 4; r++) { c.lineDashOffset = o; c.beginPath(); for (let u = u0; u < o + half + 40; u += 14) c.lineTo(u - o, hy(h, u) + 14 + r * 20); c.stroke(); } c.setLineDash([]); }
    if (n < 3) { const m = c.createLinearGradient(0, h.y - 40, 0, h.y + 170); const w = tod < 1 ? '255,250,244' : '255,200,205', q = (n === 0 ? .55 : .4) * (1 - night * .75); m.addColorStop(0, `rgba(${w},0)`); m.addColorStop(1, `rgba(${w},${q})`); c.fillStyle = m; c.beginPath(); c.moveTo(-half - 20, 900); for (let u = u0; u < o + half + 40; u += 14) c.lineTo(u - o, hy(h, u)); c.lineTo(half + 40, 900); c.fill(); }
  });
  if (lamps > 0) for (let i = 0; i < 22; i++) { const v = 18 + hash(i) * 22, y = 560 - ((lamps * v + hash(i + 40) * 760) % 760), a = night * clamp(lamps / 4, 0, 1) * clamp((560 - y) / 90, 0, 1) * clamp((y - 215) / 70, 0, 1), px = (hash(i + 80) - .5) * viewW + Math.sin(time * .5 + i) * 14, k = .5 + hash(i + 20) * .7; c.globalAlpha = a; c.fillStyle = 'rgba(255,190,90,.2)'; c.beginPath(); c.arc(px, y, 40 * k, 0, TAU); c.fill(); c.fillStyle = '#ffb347'; c.beginPath(); c.moveTo(px - 15 * k, y - 18 * k); c.quadraticCurveTo(px, y - 34 * k, px + 15 * k, y - 18 * k); c.lineTo(px + 11 * k, y + 18 * k); c.lineTo(px - 11 * k, y + 18 * k); c.fill(); c.fillStyle = '#fff0b8'; c.beginPath(); c.arc(px, y + 9 * k, 7 * k, 0, TAU); c.fill(); }
  c.globalAlpha = 1;
  const L = cam - half, B = (vh - OY) / S + 10; c.translate(-cam, 0);
  PALMS.forEach((p, i) => { if (Math.abs(p - cam) < half + 260) palm(p, i); });
  // grass bank, then the gingham path taken from the skirt
  c.fillStyle = C.grass; c.beginPath(); c.moveTo(L - 20, B); for (let u = Math.floor(L / 12) * 12 - 12; u < L + viewW + 24; u += 12) c.lineTo(u, 672 + (u / 12 % 2 ? 7 : 0) + Math.sin(u * .02) * 4); c.lineTo(L + viewW + 20, B); c.fill();
  const y0 = 690, rows = 4, q = 28; c.fillStyle = C.w; c.fillRect(L - 5, y0, viewW + 10, rows * q);
  c.beginPath(); for (let u = Math.floor(L / 28) * 28; u < L + viewW + 28; u += 28) c.arc(u + 14, y0 + rows * q, 14, 0, Math.PI); c.fill();
  c.fillStyle = C.p; c.globalAlpha = .55; for (let u = Math.floor(L / 56) * 56; u < L + viewW; u += 56) c.fillRect(u, y0, q, rows * q); for (let r = 0; r < rows; r += 2) c.fillRect(L - 5, y0 + r * q, viewW + 10, q); c.globalAlpha = 1;
  for (let i = Math.floor(L / 37) - 1; i < (L + viewW) / 37 + 1; i++) { const u = i * 37 + hash(i) * 20, y = 836 + hash(i + 3) * 170; c.fillStyle = C.turf; c.beginPath(); c.moveTo(u - 9, y); c.lineTo(u - 6, y - 17); c.lineTo(u, y - 3); c.lineTo(u + 3, y - 22); c.lineTo(u + 8, y); c.fill(); if (i % 3 === 0) { c.fillStyle = i % 2 ? C.w : C.p; for (let a = 0; a < 5; a++) { c.beginPath(); c.arc(u + 18 + Math.cos(a * 1.257) * 6, y - 14 + Math.sin(a * 1.257) * 6, 4.600, 0, TAU); c.fill(); } c.fillStyle = '#f0b932'; c.beginPath(); c.arc(u + 18, y - 14, 3.600, 0, TAU); c.fill(); } }
}

/* ---------- places ---------- */
$('mystery').onclick = () => { if (talk) nextLine(); else tx = MEETX; };
const limit = () => joined ? MAX : MEETX; // Baba waits here, nobody walks past
function go(i) { stopGame(); closeRobe(); if (talk) return; tx = Math.min(PLACES[i].x + PLACES[i].off, limit()); wake(); }
function enter(i) {
  here = i; marks(); label(); const p = PLACES[i], id = p.id; if (id === 'dress') $('hanger').hidden = false; $('hanger').classList.toggle('low', id === 'gift' || id === 'start');
  if (id === 'baba' && !joined) return;
  if (id === 'pop' && popped.length === 7) say('All popped! Every one of those wishes is yours now.');
  else if (id === 'sweet' && has('sweet')) say('No more sweets, Cheruthu! Keep some space for the cake.', B_);
  else if (id === 'cake' && out >= 5) say('Your wish is on its way. Shh, don’t tell anyone. Not even Baba!', B_);
  else if (id === 'gift' && opened) say('Tap the sky, Cheruthu. The fireworks are all yours tonight!', B_);
  else say(p.say, p.who);
  if (p.who === B_) feelB(id === 'sweet' ? 'up' : 'point', 'smile', 2.600);
}
function meet() { talk = { i: -1 }; tx = null; key = 0; drag = false; closeRobe(); drop(); marks(); nextLine(); }
const rattle = () => { const b = $('mystery'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); puff(.15, .4, 420); };
function reveal(quick) { $('mystery').classList.add('burst'); $('baba').style.visibility = ''; $('mystery').disabled = true; if (quick) $('mystery').hidden = true; else setTimeout(() => $('mystery').hidden = true, 500); }
function babaIcon() { const b = document.querySelector(`[data-go="${AT.baba}"]`); b.firstElementChild.innerHTML = FACE; b.setAttribute('aria-label', 'Baba'); }
function nextLine() {
  const now = performance.now(); if (now - talk.at < 350) return; talk.at = now; talk.i++; const L = MEET[talk.i];
  if (!L) { talk = null; joined = true; babaIcon(); finish('baba'); label(); go(AT.sweet); return; }
  say(L[1], L[0]); label();
  [() => { feel('point', 'smile', 2); rattle(); },
    () => { feel('shy', '', 2.500); jump(); rattle(); ding(50, 49); },
    () => { feel('up', 'smile', 6); rattle(); ding(60, 64, 67); },
    () => { reveal(); feelB('cheer', '', 4); B.hv = 760; jump(); feel('cheer', 'smile', 1.200); confetti(sx(B.x), sy(480), 110, 780); puff(.3, .6, 1400); ding(72, 76, 79, 84, 88); },
    () => { feel('shy', '', 9); feelB('rest', '', 9); },
    () => { baba.twirl(() => { bfit = start_(BABA_LOOKS.glass.fit); baba.dress(bfit); confetti(sx(B.x), sy(360), 40, 420); }); feelB('cheer', 'happy', 3.500); ding(79, 84, 88, 91); },
    () => { feel('cheer', 'happy', 3); jump(); jumpB(); hearts(sx(2900), sy(400), 16); hearts(sx(2900), sy(300), 8); ding(79, 84, 88); },
    () => feelB('point', 'smile', 30)][talk.i]();
}
function pop(i) {
  if (popped.includes(i)) return; popped.push(i); const b = document.querySelector(`[data-b="${i}"]`), r = b.getBoundingClientRect();
  confetti(r.left + r.width / 2, r.top + r.height / 2, 34); puff(.12, .5); ding(72 + popped.length * 2, 79 + popped.length * 2);
  hidePop(i); say(WISHES[popped.length - 1]); feel('cheer', 'happy', 1.300); jump();
  if (popped.length === 7) { finish('pop'); setTimeout(() => confetti(vw / 2, vh * .35, 90, 700), 300); }
}
const hidePop = i => { document.querySelector(`[data-b="${i}"]`).style.display = 'none'; $('str' + i).style.display = 'none'; };

/* wardrobe: every slot is changed on its own, for her and (once he is found) for Baba */
const SLOTS = { girl: [['look', 'Full looks'], ['top', 'Tops'], ['bottom', 'Bottoms'], ['jacket', 'Jackets'], ['hair', 'Hair'], ['glasses', 'Glasses'], ['extra', 'Extras']], baba: [['look', 'Full looks'], ['top', 'Shirts'], ['bottom', 'Bottoms'], ['face', 'Face']] };
const CROP = { look: '0 -4 330 560', top: '62 222 212 180', bottom: '52 322 226 226', jacket: '62 204 212 212', hair: '10 14 290 330', glasses: '76 78 186 160', face: '56 0 220 256', extra: '10-46 310 440' };
const OUTFIT = { wings: 'Wings! Now I can fly to the cake.', shades: 'Too cool to be called small.', crown: 'Queen Cheruthu has arrived. You may bow.', jasmine: 'Mmm, fresh jasmine. I smell like a festival!', hat: 'Now it’s officially a party.', phones: 'Testing, testing… one, two, birthday!', lanyard: 'ID card on. Very official.', owl: 'My little owl pendant. It tells the time too!', scarf: 'A little bandana, a lot of style.', jhumka: 'Jhumkas on. Listen to them jingle!', hoodie: 'Jacket on. So cosy!', coat: 'Waistcoat on. Very smart.', none: 'Jacket off. Ahh, fresh air!', pony: 'Hair up, ready to go!', open: 'Hair down. Hair flip!', bun: 'A neat little bun. Classy!', round: 'Round shades. Full artist mode.', black: 'Too cool to be called small.' };
const PRAISE = ['Ooh, I love this one!', 'Twirl! How do I look?', 'This is so me.', 'Okay, this one needs a photo.', 'Mix and match, my own style!'];
const FACES = { mask: 'Thwip! Spider Baba is on duty.', glasses: 'Glasses on. Now I can see how small you are.', shades: 'Shades on. Who is this film star?', none: 'No glasses. Cheruthu, where did you go?' };
let nPraise = 0;
const isOn = (s, k) => { const F = who === 'girl' ? fit : bfit, L = who === 'girl' ? LOOKS : BABA_LOOKS; return s === 'look' ? JSON.stringify(F) === JSON.stringify(L[k].fit) : s === 'extra' ? F.extra.includes(k) : F[s] === k; };
function withItem(s, k) { // the outfit after picking k
  const her = who === 'girl', F = start_(her ? fit : bfit);
  if (s === 'look') return start_((her ? LOOKS : BABA_LOOKS)[k].fit);
  if (s !== 'extra') { F[s] = k; return F; }
  F.extra = F.extra.includes(k) ? F.extra.filter(e => e !== k) : [...F.extra.filter(e => !(['crown', 'hat', 'phones'].includes(k) && ['crown', 'hat', 'phones'].includes(e)) && !(['owl', 'lanyard'].includes(k) && ['owl', 'lanyard'].includes(e))), k]; return F;
}
function rope() { for (const [n] of ITEMS) { const v = n === 'shades' ? fit.glasses === 'black' : fit.extra.includes(n), b = document.querySelector(`.item[data-w="${n}"]`); b.classList.toggle('gone', v); b.setAttribute('aria-pressed', v); } }
function drawRobe(keep) {
  const at = $('dresses').scrollLeft, her = who === 'girl', set = slot === 'look' ? (her ? LOOKS : BABA_LOOKS) : (her ? CLOSET : BABA_CLOSET)[slot];
  $('people').hidden = !joined; $('people').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.who === who)); $('robeName').hidden = joined;
  $('slots').innerHTML = SLOTS[who].map(([k, n]) => `<button data-s="${k}" aria-pressed="${k === slot}">${n}</button>`).join('');
  $('dresses').innerHTML = Object.keys(set).map(k => { const F = withItem(slot, k); if (slot === 'extra' && !F.extra.includes(k)) F.extra.push(k); if (slot === 'top') F.jacket = 'none'; return `<button data-k="${k}" aria-pressed="${isOn(slot, k)}">${PEOPLE.build(who, F).replace('viewBox="0 0 320 560"', `viewBox="${CROP[slot]}"`).replace('<g data-p="phone">', '<g style="display:none">')}${set[k].name}</button>`; }).join('');
  $('dresses').scrollLeft = keep ? at : 0;
}
function openRobe() { if (game || talk) return; wake(); if (is('dress') && Math.abs(x - 2000) > 60) tx = 2000; else if (!is('dress')) tx = null; key = 0; robe = true; slot = 'look'; who = 'girl'; $('ui').style.visibility = 'hidden'; drawRobe(); $('sheet').classList.add('on'); resize(); ding(67, 72, 76); }
function closeRobe() { if (!robe) return; robe = false; liftTo = 0; $('sheet').classList.remove('on'); $('ui').style.visibility = ''; }
function pick(s, k, quiet) {
  const her = who === 'girl', off = s === 'extra' && fit.extra.includes(k), next = withItem(s, k), L = (her ? LOOKS : BABA_LOOKS)[k];
  if (her) { fit = next; rope(); } else bfit = next;
  const F = next, P = her ? girl : baba, px = her ? x : B.x, show = () => { P.dress(F); if (!off) confetti(sx(px), sy(450), 24, 330); };
  if (['look', 'top', 'bottom', 'jacket'].includes(s) || k === 'mask') P.twirl(show); else show();
  off ? ding(72) : ding(72, 79, 84); finish('dress'); label();
  if (her) { feel(k === 'crown' || k === 'wings' ? 'cheer' : 'shy', 'happy', 1.800); if (s === 'extra' && !off) jump(); say(off ? 'Off it goes. What’s next?' : s === 'look' ? L.say : s === 'glasses' && k === 'none' ? 'No glasses. Hello, world!' : (s !== 'top' && s !== 'bottom' && OUTFIT[k]) || PRAISE[nPraise++ % 5]); }
  else { feelB(k === 'mask' || k === 'spider' ? 'up' : 'cheer', 'happy', 1.800); jumpB(); say(s === 'look' ? L.say : FACES[k] || 'You have good taste, Cheruthu!', B_); if (bfit.face === 'mask') thwip(); }
  $('robeSay').textContent = $('line').textContent;
}
const wear = k => { who = 'girl'; if (k === 'shades') pick('glasses', fit.glasses === 'black' ? 'none' : 'black'); else pick('extra', k); if (robe) drawRobe(1); };
$('dresses').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k; if (isOn(slot, k) && slot !== 'extra') return; pick(slot, k); drawRobe(1); $('dresses').querySelector(`[data-k="${k}"]`).focus({ preventScroll: true }); };
$('slots').onclick = e => { const b = e.target.closest('[data-s]'); if (!b) return; slot = b.dataset.s; const at = $('slots').scrollLeft; drawRobe(); $('slots').scrollLeft = at; const n = $('slots').querySelector(`[data-s="${slot}"]`); n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest', inline: 'nearest' }); };
$('people').onclick = e => { const b = e.target.closest('[data-who]'); if (b) { who = b.dataset.who; slot = 'look'; drawRobe(); $('robeSay').textContent = who === 'girl' ? 'What should I wear?' : 'You choose, Cheruthu. I trust you!'; } };
$('shutRobe').onclick = closeRobe; $('robe').onclick = openRobe; $('hanger').onclick = () => robe ? closeRobe() : openRobe();

/* the cat: sit > run > leap > held (pet, pet again to put down) > follow */
const catState = s => { K.s = s; K.t = 0; K.fx = K.x; K.fy = K.y; $('pet').hidden = s !== 'held'; $('cat').hidden = s === 'held'; };
function meow() { if (!ac) return; const t = ac.currentTime, o = ac.createOscillator(), a = ac.createGain(), q = ac.createBiquadFilter(); o.type = 'sawtooth'; q.type = 'bandpass'; q.Q.value = 3; o.frequency.setValueAtTime(520, t); o.frequency.linearRampToValueAtTime(820, t + .13); o.frequency.exponentialRampToValueAtTime(430, t + .5); q.frequency.setValueAtTime(900, t); q.frequency.linearRampToValueAtTime(1900, t + .16); q.frequency.linearRampToValueAtTime(800, t + .5); a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(.22, t + .06); a.gain.exponentialRampToValueAtTime(.001, t + .52); o.connect(q).connect(a).connect(vol); o.start(t); o.stop(t + .55); }
function purr() { if (!ac) return; const t = ac.currentTime, o = ac.createOscillator(), l = ac.createOscillator(), a = ac.createGain(), m = ac.createGain(); o.type = 'triangle'; o.frequency.value = 95; l.frequency.value = 24; m.gain.value = .12; a.gain.value = .13; l.connect(m).connect(a.gain); o.connect(a).connect(vol); o.start(t); l.start(t); o.stop(t + 1.100); l.stop(t + 1.100); }
const drop = () => { if (K.s === 'held') { K.x = x; K.y = 580; catState('down'); } };
$('cat').onclick = () => { if (game || talk) { meow(); return; } if (K.s === 'sit' || K.s === 'follow') { catState('run'); meow(); say('Aww, kitty! Come here, come to me!'); feel('wave', 'smile', 1.500); } };
$('pet').onclick = () => { K.pets++; if (K.pets % 3) { purr(); hearts(sx(x), sy(480), 8); say(K.pets % 3 === 1 ? 'Purrrr… so soft! Listen, the cat is purring.' : 'Okay, one more cuddle and then you walk, kitty.'); feel('phone', 'happy', 1.600); } else { meow(); drop(); say('Down you go! Come, walk with us.'); } };
function runCat(dt) {
  K.t += dt; const side = Math.sign(K.x - x) || 1; let want = 0;
  if (K.s === 'run') { const d = x + side * 74 - K.x; want = Math.sign(d) * Math.min(520, Math.abs(d) * 6 + 60 + Math.abs(vel)); if (Math.abs(K.x - x) < 90) { catState('leap'); K.dir = -side; } }
  if (K.s === 'leap') { const t = Math.min(1, K.t / .5), e = smooth(t); K.x = lerp(K.fx, x + dir * 6, e); K.y = lerp(700, 560, e) - Math.sin(t * Math.PI) * 90; if (t >= 1) { catState('held'); hearts(sx(x), sy(470), 12); purr(); feel('phone', 'happy', 1.800); say(joined && K.pets ? 'Baba, look! The cat likes me more than you.' : 'Got you! Tap the cat to pet it.'); K.pets = 0; } }
  if (K.s === 'down') { const t = Math.min(1, K.t / .45); K.x = lerp(K.fx, x - 95, t); K.y = lerp(K.fy, 700, t * t) - Math.sin(t * Math.PI) * 40; K.dir = -1; if (t >= 1) { K.y = 700; catState('follow'); } }
  if (K.s === 'held') { K.x = x; K.y = 580; K.v = 0; return; }
  if (K.s === 'follow') { const d = clamp(x - 118, MIN - 60, MAX) - K.x; want = Math.abs(d) < 14 && Math.abs(vel) < 20 ? 0 : clamp(d * 5 + vel, -760, 760); }
  K.v += (want - K.v) * (1 - Math.exp(-dt * 10)); if (K.s === 'run' || K.s === 'follow') K.x += K.v * dt;
  const moving = K.s === 'leap' || K.s === 'down' || Math.abs(K.v) > 26; if (moving && Math.abs(K.v) > 26) K.dir = Math.sign(K.v); else if (K.s === 'follow') K.dir = 1;
  K.ph += Math.abs(K.v) * dt * .055; K.d += (K.dir - K.d) * (1 - Math.exp(-dt * 14));
  KP.sit.style.display = moving ? 'none' : ''; KP.walk.style.display = moving ? '' : 'none';
  if (moving) { const air = K.s === 'leap' || K.s === 'down'; KP.legs.forEach((l, i) => l.setAttribute('transform', `rotate(${(air ? (i % 2 ? -34 : 34) : Math.sin(K.ph + (i === 0 || i === 3 ? 0 : Math.PI)) * 27).toFixed(1)} ${l.dataset.x} 62)`)); KP.tail2.setAttribute('transform', `rotate(${(Math.sin(time * 6) * 7).toFixed(1)} 20 58)`); }
  else { KP.tail.setAttribute('transform', `rotate(${(still ? 0 : Math.sin(time * 2.200) * 9).toFixed(1)} 74 80)`); KP.head.setAttribute('transform', `rotate(${(still ? 0 : Math.sin(time * 1.100) * 4).toFixed(1)} 38 56)`); }
  const sq = Math.abs(K.d) < .1 ? .1 : Math.abs(K.d); KP.svg.style.transform = `scaleX(${((K.d < 0 ? -1 : 1) * sq).toFixed(3)})`;
  $('catBox').style.transform = `translate3d(${K.x.toFixed(2)}px,${(K.y + 4 - (moving && K.s !== 'leap' ? Math.abs(Math.sin(K.ph)) * 5 : 0)).toFixed(2)}px,0)`;
}
const KP = { svg: $('cat').firstElementChild, legs: [...$('cat').querySelectorAll('[data-l]')] }; $('cat').querySelectorAll('[data-c]').forEach(n => KP[n.dataset.c] = n);

/* sweets, cake, gift */
function startGame() { drop(); left = 10; game = { t: 0, list: [] }; tx = null; label(); say('Move left and right, or drag your finger. Go, Cheruthu, go!', B_); feelB('clap', 'smile', 99); }
function stopGame() { if (!game) return; game = null; $('drops').innerHTML = ''; B.t = .01; label(); }
function runGame(dt) {
  game.t -= dt; const w = Math.min(viewW / 2 - 50, 340), G = SWEET;
  if (game.t <= 0) { game.t = .75; const e = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); e.setAttribute('class', 'drop'); e.setAttribute('viewBox', '-34 -34 68 68'); e.innerHTML = SWEETS[Math.random() * 4 | 0]; $('drops').append(e); game.list.push({ e, x: G + rnd(-w, w), y: 160, v: rnd(170, 240), w: rnd(1, 3), a: rnd(-60, 60) }); }
  for (const d of game.list) {
    d.y += d.v * dt; d.x += Math.sin(time * d.w + d.a) * 26 * dt; d.e.style.transform = `translate(${d.x}px,${d.y}px) rotate(${d.a + d.y * .3}deg)`;
    if (d.y > 420 && d.y < 610 && Math.abs(d.x - x) < 80) { d.dead = 1; left--; label(); confetti(sx(d.x), sy(d.y), 8, 200); ding(84 - left); mood = 'happy'; moodT = .5; jumpB(); if (left === 5) say('Halfway! Left… no, right! You’re doing great!', B_); if (left <= 0) break; }
    else if (d.y > 700) d.dead = 1;
    if (d.dead) d.e.remove();
  }
  game.list = game.list.filter(d => !d.dead);
  if (left <= 0) { stopGame(); finish('sweet'); label(); say('10 already?! Save at least one for your Baba!', B_); feel('cheer', 'happy', 2.500); feelB('cheer', 'happy', 2.500); jump(); jumpB(); ding(72, 76, 79, 84, 88); confetti(vw / 2, vh * .35, 90, 700); }
}
const COUNT = ['One!', 'Two! Keep blowing!', 'Three! Come on!', 'Four! Last one!'];
function blowOut() {
  const n = $('fl' + out); if (!n) return; n.classList.add('out'); out++; puff(.3, .3, 900);
  if (out < 5) { say(COUNT[out - 1], B_); feelB('clap', 'smile', 1.200); return; }
  blowing = false; finish('cake'); label(); say('Yaaay! Happy birthday, Cheruthu!', B_); feel('cheer', 'happy', 6); feelB('cheer', 'happy', 6); jump(); jumpB(); song(); confetti(vw / 2, vh * .4, 120, 800);
  for (let i = 0; i < 5; i++) setTimeout(() => rocket(rnd(.15, .85) * vw, rnd(.1, .35) * vh), 900 + i * 900);
  setTimeout(() => { if (is('cake')) say('Thank you! The first piece of cake is for Baba.'); }, 4500);
}
function gift() {
  if (opened) return showLetter();
  if (Math.abs(x - PLACES[AT.gift].x) > 260) return go(AT.gift);
  const b = $('box'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); shakes++; puff(.15, .3, 500); ding(64 + shakes * 5);
  if (shakes === 1) { say('Something is moving inside! Baba, what is it?'); feel('shy', 'smile', 1.200); return; }
  if (shakes === 2) { say('I’m not telling! One more time!', B_); feelB('clap', 'smile', 1.500); return; }
  openBox(); finish('gift'); feel('cheer', 'happy', 3); feelB('cheer', 'happy', 3); jump(); const r = b.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + 60, 120, 800); hearts(r.left + r.width / 2, r.top + 40, 14); ding(72, 76, 79, 84); setTimeout(showLetter, 1500);
}
function thwip() { webs.push({ t: .7, a: rnd(-.5, .5) }); puff(.18, .5, 3200); }
function openBox() { opened = true; $('box').classList.add('open'); $('fin').hidden = false; lamps = Math.max(lamps, .01); label(); }
function showLetter() { if (!$('letter').open) $('letter').showModal(); }
$('close').onclick = () => $('letter').close();
$('letter').addEventListener('close', () => { say('Tap the sky, Cheruthu. The fireworks are all yours tonight!', B_); feelB('up', 'smile', 4); song(); if (!still) for (let i = 0; i < 8; i++) setTimeout(() => rocket(rnd(.12, .88) * vw, rnd(.1, .4) * vh), i * 600); });

/* ---------- controls ---------- */
addEventListener('pointerdown', wake, true);
let drag = false;
const aim = e => cam + (e.clientX - vw / 2) / S;
$('stage').addEventListener('pointerdown', e => { if (e.target.closest('button')) return; if (talk || robe) return; if (opened && is('gift') && e.clientY < vh * .5) { rocket(e.clientX, e.clientY); return; } drag = true; tx = clamp(aim(e), MIN, limit()); });
addEventListener('pointermove', e => { if (drag) tx = clamp(aim(e), MIN, limit()); });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { drag = false; key = 0; blowing = false; });
for (const [id, d] of [['left', -1], ['right', 1]]) { $(id).addEventListener('pointerdown', () => { key = d; tx = null; }); $(id).addEventListener('click', e => { if (e.detail === 0) tx = clamp(x + d * 160, MIN, limit()); }); $(id).addEventListener('contextmenu', e => e.preventDefault()); }
addEventListener('keydown', e => { if ($('letter').open || robe) { if (robe && e.key === 'Escape') closeRobe(); return; } const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { key = d; tx = null; e.preventDefault(); } });
addEventListener('keyup', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') key = 0; blowing = false; });
addEventListener('blur', () => { key = 0; blowing = false; });
$('stage').addEventListener('wheel', e => { tx = clamp((tx ?? x) + (e.deltaY + e.deltaX) * 1.200, MIN, limit()); }, { passive: true });
$('act').addEventListener('contextmenu', e => e.preventDefault());
const blowStart = () => { if (is('cake') && out < 5) { drop(); blowing = true; tx = Math.abs(x - BLOW) > 30 ? BLOW : null; } };
$('act').addEventListener('pointerdown', blowStart);
$('act').addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') blowStart(); });
$('act').onclick = () => { wake(); if (talk) nextLine(); else if (is('dress') && !has('dress')) openRobe(); else if (is('sweet') && !has('sweet')) { if (!game) startGame(); } else if (is('cake') && out < 5) { /* held, not clicked */ } else if (is('gift')) gift(); else go(here + 1); };
$('map').onclick = e => { const b = e.target.closest('[data-go]'); if (b) go(+b.dataset.go); };
$('s1').onclick = e => { const b = e.target.closest('[data-b]'); if (b) pop(+b.dataset.b); };
$('s2').onclick = e => { const b = e.target.closest('[data-w]'); if (b) wear(b.dataset.w); };
$('box').onclick = gift;
$('touch').onclick = () => { if (talk) return nextLine(); say(TAPS[tapN % TAPS.length]); const p = [['cheer', 'happy'], ['phone', ''], ['cheer', 'smile'], ['wave', 'smile'], ['shy', 'smile'], ['wave', 'happy'], ['shy', 'happy']][tapN++ % 7]; feel(p[0], p[1], 1.800); jump(); ding(76 + tapN % 5, 83); };
$('tapBaba').onclick = () => { if (talk) return nextLine(); if (!joined) return; if (bfit.face === 'mask') { say('Thwip! Thwip! Did you see that web?', B_); feelB('up', '', 1.500); jumpB(); thwip(); return; } say(BABA_TAPS[B.n % BABA_TAPS.length], B_); const p = [['wave', 'smile'], ['rest', 'happy'], ['cheer', 'happy'], ['clap', 'smile'], ['point', 'smile']][B.n++ % 5]; feelB(p[0], p[1], 2); jumpB(); ding(64 + B.n % 5, 71); };
$('snd').onclick = () => { on = !on; $('snd').setAttribute('aria-pressed', on); if (vol) vol.gain.value = on ? .5 : 0; };

/* ---------- main loop ---------- */
let last = 0;
const ease = (dt, k) => 1 - Math.exp(-dt * k);
const poke = (el, tf) => { el.style.transform = tf; };
const ST = [...document.querySelectorAll('.st')];
function hopStep(o, dt) { if (o.hv || o.hop) { o.hop += o.hv * dt; o.hv -= 1900 * dt; if (o.hop <= 0) o.hop = o.hv = 0; } }
function runBaba(dt) {
  // waits at the bunting until they meet, then always stays on her right and shows the way
  let want = 0;
  if (joined) {
    const near = Math.abs(PLACES[here].x + PLACES[here].off * .5 - x) < 330, p = PLACES[here];
    const spot = robe && Math.abs(vel) < 60 ? x + (is('dress') ? -140 : 125) : near && (game || Math.abs(vel) < 140) && { dress: p.x - 140, baba: p.x + 80, sweet: p.x + Math.min(viewW / 2 - 90, 300), cake: p.x + 165, gift: p.x + 165 }[p.id];
    const goal = spot || Math.min(x + 135, MAX + 165), d = goal - B.x;
    want = Math.abs(d) < 4 && Math.abs(vel) < 20 ? 0 : clamp(d * 4.500 + (spot ? 0 : vel), -820, 820);
  }
  B.v += (want - B.v) * ease(dt, 8); B.x += B.v * dt; if (joined && Math.abs(B.x - x) > 1500) B.x = x + 400;
  const sp = Math.abs(B.v); if (sp > 45) B.dir = Math.sign(B.v); else B.dir = x < B.x ? -1 : 1;
  B.ph += sp * dt * .029; hopStep(B, dt); if (B.t > 0 && (B.t -= dt) <= 0) { B.pose = 'rest'; B.mood = ''; }
  const talking = speaker === B_ && talkT > 0;
  baba.draw(dt, time + 1.300, { speed: B.v, ph: B.ph, pose: B.t > 0 ? B.pose : 'rest', mood: B.t > 0 ? B.mood : (talking && time * 5 % 2 < 1) ? 'smile' : '', dir: B.dir, hop: B.hop, talk: talking });
  poke($('baba'), `translate3d(${B.x.toFixed(2)}px,694px,0)`);
}
function frame(ms) {
  const dt = Math.min(.05, (ms - last) / 1000 || .016); last = ms; time += dt; talkT -= dt;
  slow = dt > .03 ? slow + 1 : Math.max(0, slow - 1); if (slow > 50 && sharp > 1) { sharp = 1; slow = 0; resize(); }
  // speed eases in and out instead of switching on and off
  const far = tx !== null && !drag && Math.abs(tx - x) > 900, top = game ? 470 : far ? 640 : 330; let want = 0;
  if (robe && Math.abs(x - 2000) < 5) tx = null;
  if (key && !talk && !robe) want = key * top; else if (tx !== null) { const d = tx - x; want = clamp(d * 5.500, -top, top); if (Math.abs(d) < 3) { tx = null; want = 0; } }
  vel += (want - vel) * ease(dt, game ? 14 : 9); if (!want && Math.abs(vel) < 4) vel = 0;
  x += vel * dt; const w = Math.min(viewW / 2 - 50, 340), lo = game ? SWEET - w : MIN, hi = game ? SWEET + w : limit(); if (x < lo || x > hi) { x = clamp(x, lo, hi); vel = 0; }
  if (Math.abs(vel) > 30) dir = Math.sign(vel); else if (!key && here >= AT.baba && tx === null && !game) dir = 1;
  phase += Math.abs(vel) * dt * .031;
  if (!joined && !talk && x > MEETX - 6) { here = AT.baba; meet(); }
  const H = { hop, hv }; hopStep(H, dt); hop = H.hop; hv = H.hv;
  if (moodT > 0 && (moodT -= dt) <= 0) { mood = ''; pose = 'phone'; }
  let near = 0; PLACES.forEach((p, i) => { if (Math.abs(p.x + p.off * .5 - x) < 300) near = i + 1; });
  if (near && near - 1 !== here) enter(near - 1); if (game) runGame(dt);
  if (blowing && Math.abs(vel) < 30) { wind += dt; $('act').style.setProperty('--p', wind / .55 * 100 + '%'); if (wind > .55) { wind = 0; blowOut(); } } else wind = 0;
  if (!blowing) $('act').style.setProperty('--p', '0%');
  const p = PLACES[here], pull = game ? 1 : smooth((330 - Math.abs(p.x + p.off * .5 - x)) / 200), ahead = clamp(vel / 330, -1, 1) * Math.min(60, viewW * .1) + (joined ? 60 : 0), goal = robe && joined ? (x + B.x) / 2 : lerp(x + ahead, p.x, pull);
  const om = far ? 9 : 6; camV += ((goal - cam) * om * om - 2 * om * camV) * dt; cam += camV * dt; // critically damped camera
  tod = cam < 3000 ? 0 : cam < 3700 ? (cam - 3000) / 700 : cam < 4500 ? 1 + (cam - 3700) / 800 : 2;
  if (Math.abs(lift - liftTo) > .2) { lift += (liftTo - lift) * ease(dt, 8); setY(); } else if (lift !== liftTo) { lift = liftTo; setY(); }
  if (lamps > 0) lamps += dt;
  poke($('world'), `translate3d(${(-cam).toFixed(2)}px,0,0)`); poke($('hero'), `translate3d(${x.toFixed(2)}px,700px,0)`);
  ST.forEach((e, i) => { const hide = Math.abs(PLACES[i].x - cam) > viewW / 2 + 280; if (e.hidden !== hide) e.hidden = hide; });
  const talking = speaker === C_ && talkT > 0;
  const act = game ? 'basket' : K.s === 'held' ? 'cat' : blowing ? 'blow' : moodT > 0 ? pose : 'phone';
  girl.draw(dt, time, { speed: vel, ph: phase, pose: act, mood: blowing ? 'blow' : mood || (game || (talking && time * 5 % 2 < 1) ? 'smile' : ''), dir, hop, talk: talking });
  runBaba(dt); runCat(dt); scene(); drawFx(dt); music(); requestAnimationFrame(frame);
}
function start(d) {
  resize();
  const old = d && d.v === 3 && d.fit; if (old && CLOSET.top[d.fit.top]) { fit = d.fit; bfit = d.bfit; girl.dress(fit); baba.dress(bfit); rope(); }
  $('baba').style.visibility = 'hidden';
  if (d && typeof d.x === 'number' && d.v === 3) {
    x = cam = d.x; joined = !!d.joined; popped = d.popped || []; done = d.done || []; out = d.out || 0; popped.forEach(hidePop);
    for (let i = 0; i < out; i++) $('fl' + i).classList.add('out'); if (d.opened) openBox(); if (joined) { reveal(true); babaIcon(); B.x = x + 135; } $('hanger').hidden = !joined && x < 1700; if (d.cat) { K.x = x - 118; catState('follow'); }
    PLACES.forEach((p, i) => { if (Math.abs(p.x - x) < 350) here = i; }); if (here) enter(here);
  }
  marks(); label(); requestAnimationFrame(frame);
}
addEventListener('resize', resize);
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ v: 3, x, popped, done, out, opened, joined, fit, bfit, cat: K.s !== 'sit' }));
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
}
