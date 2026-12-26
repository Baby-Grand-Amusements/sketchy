import { len, lenFace, dot, dotFace, owl, owlFace } from './suspects.js'
const K = '#2a2632'
const S = (d, f = 'none', w = 5, x = '') => `<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}" ${x}/>`
const O = (cx, cy, rx, ry = rx, f = 'none', w = 5) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${K}" stroke-width="${w}"/>`
const L = (d, c = K, w = 5) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`
const wrap = (vb, s, cls = '') => `<svg viewBox="${vb}" class="${cls}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`

export const doug = (crayon = true) => wrap('0 0 360 560',
  S('M40 560C30 420 60 330 130 306H230C300 330 334 420 322 560Z', '#e4a93a')
  + S('M150 300L180 366L212 300Z', '#fbf9f2') + L('M180 366V560', K, 4) + [410, 460, 510].map(y => O(168, y, 6, 6, '#7c4a2a', 3)).join('')
  + S('M78 420C60 470 66 520 74 560', 'none') + S('M96 440h50v46h-50Z', '#d3962a', 4) + L('M106 440V410M120 440V402M134 440V414', '#4e5568', 7)
  + S('M150 262V310C166 328 196 328 212 310V262Z', '#e9b592')
  + (crayon ? '' : `<g transform="rotate(24 74 150)">${S('M66 116h15v70h-15Z', '#d9432f', 4)}${S('M66 116l7.5 -16l7.500 16Z', '#d9432f', 4)}</g>`)
  + O(84, 190, 18, 24, '#e9b592') + O(276, 190, 18, 24, '#e9b592')
  + S('M180 70C250 70 278 130 272 200C266 262 230 288 180 288C130 288 94 262 88 200C82 130 110 70 180 70Z', '#f0c3a0')
  + S('M86 178C62 150 60 104 92 96C90 62 130 44 154 58C174 36 218 40 226 62C264 56 290 92 274 122C296 140 290 170 274 178C272 150 262 132 244 128C214 140 170 120 150 118C120 122 92 140 86 178Z', '#8f8a94')
  + `<g class="blink">${O(140, 186, 7, 9, K, 0)}${O(220, 186, 7, 9, K, 0)}</g>`
  + O(140, 186, 34, 32, '#ffffff55') + O(220, 186, 34, 32, '#ffffff55') + L('M174 184q6 -6 12 0M106 182l-16 -4M254 182l16 -4')
  + L('M118 142q18 -12 38 -2M204 140q20 -10 38 2', '#6f6a75', 8)
  + S('M180 196C166 214 160 230 176 234C192 238 200 228 196 218', '#f0c3a0', 4) + `<path d="M184 218q10 -4 14 4q-4 10 -16 8Z" fill="#6b6771" opacity=".6"/>`
  + L('M146 252Q180 272 218 250') + S('M196 256C198 276 220 274 218 252Z', '#e4746a', 4)
  + (crayon ? `<g transform="rotate(-20 286 150)">${S('M240 146h82v12h-82Z', '#d9432f', 4)}${S('M322 146l16 6l-16 6Z', '#fbf9f2', 4)}</g>` : ''))

export const moss = () => wrap('0 0 360 560',
  S('M44 560C36 430 64 340 134 316H226C296 340 326 430 318 560Z', '#2f4766') + S('M146 312L180 372L214 312L180 326Z', '#fbf9f2') + S('M172 330H188L194 420L180 436L166 420Z', K, 3)
  + O(110, 420, 17, 17, '#f0b63c') + L('M232 400h48M232 414h48', '#f0b63c', 6) + S('M152 270V316C168 332 192 332 208 316V270Z', '#8a5a3f')
  + S('M92 150C70 190 70 260 96 280H264C290 260 290 190 268 150Z', '#2a2126') + S('M180 100C236 100 258 140 254 200C250 262 220 290 180 290C140 290 110 262 106 200C102 140 124 100 180 100Z', '#a16a4b')
  + `<g class="blink">${O(150, 196, 7, 8, K, 0)}${O(210, 196, 7, 8, K, 0)}</g>` + L('M132 172l34 4M228 172l-34 4', '#2a2126', 7) + L('M180 200C174 218 172 226 186 226', K, 4) + L('M156 256H206')
  + S('M84 130C84 84 130 64 180 64C230 64 276 84 276 130C250 112 110 112 84 130Z', '#2f4766') + S('M84 130C110 112 250 112 276 130L272 146C240 130 120 130 88 146Z', K) + O(180, 92, 14, 14, '#f0b63c', 4)
  + S('M236 440H330V560H236Z', '#c98a3e') + S('M246 452H320V560H246Z', '#fbf9f2', 3) + L('M256 474h52M256 492h52M256 510h36', '#8d8a92', 4))

// What he's got under his arm, night by night.
const loot = [
  () => `<g transform="translate(34 262) rotate(-66)">${S('M-10 60L-14 -90L0 -170L14 -90L10 60Z', K)}${O(0, 66, 17, 17, K)}${O(0, 66, 6, 6, '#f0b63c', 0)}</g>`,
  () => `<g transform="translate(40 270) rotate(-52)">${S('M-12 40L-22 -40L0 -90L22 -40L12 40Z', K)}${O(0, 46, 16, 16, K)}${O(0, 46, 6, 6, '#f0b63c', 0)}</g>`,
  () => S('M-14 350C-40 300 -10 250 24 240L50 240C78 256 84 310 62 350Z', '#c9b48a') + L('M20 248h34', '#7c4a2a', 7) + `<text x="24" y="318" text-anchor="middle" class="tag" font-size="42" transform="rotate(-14 24 318)">6</text><text x="70" y="250" class="tag" font-size="34" transform="rotate(20 70 250)">9</text><text x="-14" y="256" class="tag" font-size="34" transform="rotate(-24 -14 256)">4</text>`,
  () => O(30, 290, 64, 64, '#fbf3dc', 8) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<circle cx="${30 + Math.cos(i * .5236) * 50}" cy="${290 + Math.sin(i * .5236) * 50}" r="4" fill="${K}"/>`).join(''),
  () => S('M-24 340C-10 320 -14 230 26 226C66 230 62 320 78 340Z', '#d9a93c') + O(26, 350, 12, 10, K) + O(26, 218, 10, 9, '#d9a93c'),
  () => S('M20 250H64V292C64 306 20 306 20 292Z', '#fff') + L('M64 260q18 0 14 16q-2 12 -14 12') + L('M34 240q-6 -8 0 -16M50 240q-6 -8 0 -16', '#fff', 4),
]
const clockFace = n => {
  const x = 330, y = 206
  if (n >= 4) return O(x, y, 78, 78, '#141a30', 8)
  const nums = n >= 3 ? '' : [...Array(12)].map((_, i) => { const a = (i + 1) / 12 * 6.283 - 1.571; return `<text x="${x + Math.cos(a) * 60}" y="${y + Math.sin(a) * 60 + 7}" text-anchor="middle" class="tag" font-size="19">${i + 1}</text>` }).join('')
  return O(x, y, 78, 78, '#141a30', 8) + `<g class="part3">${O(x, y, 78, 78, '#fbf3dc', 8)}<g class="part2">${nums}</g>${n < 1 ? `<g class="part0">${S(`M${x} ${y}L${x - 26} ${y - 50}`, 'none', 7)}</g>` : ''}${n < 2 ? `<g class="part1">${S(`M${x} ${y}L${x - 4} ${y - 38}`, 'none', 10)}</g>` : ''}<circle cx="${x}" cy="${y}" r="6" fill="${K}"/></g>`
}
const windows = [[92, 470], [150, 470], [92, 560], [506, 500], [570, 500], [506, 590], [1090, 440], [1160, 440], [1160, 540]]
export const night = n => wrap('0 0 1280 800', `
  <rect width="1280" height="800" fill="#1d2748"/><circle cx="1180" cy="150" r="50" fill="#f3e3b3"/><circle cx="1160" cy="138" r="46" fill="#1d2748"/>
  ${[[80, 90], [180, 170], [520, 70], [640, 150], [770, 60], [900, 190], [990, 60], [1210, 220], [560, 250], [840, 300]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#f3e3b3"/>`).join('')}
  <path d="M0 660V430L60 380L120 430H210V660ZM470 660V460L540 400L620 460V660ZM1040 660V400L1130 330L1220 400H1280V660ZM620 660V520H760L800 480L850 520V660Z" fill="#151c37"/>
  ${windows.map(([x, y], i) => `<rect x="${x}" y="${y}" width="26" height="34" fill="${i % 4 === 1 ? '#f0b63c' : '#222c50'}"/>`).join('')}
  <path d="M220 660V120L330 26L440 120V660Z" fill="#33406d" stroke="${K}" stroke-width="6"/><path d="M204 124L330 14L456 124Z" fill="#7a3a3a" stroke="${K}" stroke-width="6"/>
  ${clockFace(n)}
  <path d="M286 660V560C286 520 374 520 374 560V660Z" fill="#10152b" stroke="${K}" stroke-width="6"/>
  <rect y="656" width="1280" height="144" fill="#2a3358"/>${[...Array(26)].map((_, i) => `<path d="M${i * 54 - 20 + (i % 2) * 14} ${690 + (i * 37) % 90}q14 -10 28 0" fill="none" stroke="#3a4570" stroke-width="4"/>`).join('')}
  <g class="lampost"><path d="M1040 720V110C1040 50 900 40 884 84" fill="none" stroke="#10152b" stroke-width="16"/><path d="M1014 720H1066" stroke="#10152b" stroke-width="22"/><path class="shade" d="M842 116L864 80H904L926 116Z" fill="#10152b"/><ellipse class="bulb" cx="884" cy="122" rx="28" ry="13" fill="#5b6180"/></g>
  <path class="beam" d="M856 122H912L1130 760H640Z" fill="#ffe9a8"/>
  <g class="thief"><g transform="translate(724 188) scale(1.42)">${len()}${loot[Math.min(n, 5)]()}</g></g>`, 'fill')

const lamp = `<g class="lampost"><path d="M1040 720V110C1040 50 900 40 884 84" fill="none" stroke="#10152b" stroke-width="16"/><path d="M1014 720H1066" stroke="#10152b" stroke-width="22"/><path d="M842 116L864 80H904L926 116Z" fill="#10152b"/><ellipse class="bulb" cx="884" cy="122" rx="28" ry="13" fill="#5b6180"/></g><path class="beam" d="M856 122H912L1130 760H640Z" fill="#ffe9a8"/>`
const thief = (who, holding, k = 1.42, y = 188) => `<g class="thief"><g transform="translate(${884 - 110 * k} ${y}) scale(${k})">${who}${holding}</g></g>`

// Case 2: the shop signs of Mill Lane, losing a letter or two a night.
const sign = (x, w, name, gone, n, y = 262) => {
  const step = (w - 24) / name.length
  return `<rect x="${x + 6}" y="${y}" width="${w - 12}" height="62" fill="#fbf3dc" stroke="${K}" stroke-width="5"/>` + [...name].map((ch, i) => { const at = gone[i]; return at === undefined || at >= n ? `<text class="tag${at === undefined ? '' : ' part' + at}" x="${x + 12 + step * (i + .5)}" y="${y + 46}" text-anchor="middle" font-size="42">${ch}</text>` : '' }).join('')
}
const shop = (x, w, wall, stripe) => `<rect x="${x}" y="230" width="${w}" height="430" fill="${wall}" stroke="${K}" stroke-width="5"/><path d="M${x + 14} 410H${x + w * .58}V600H${x + 14}Z" fill="#18203e" stroke="${K}" stroke-width="5"/><path d="M${x + w * .67} 410H${x + w - 14}V660H${x + w * .67}Z" fill="#222c50" stroke="${K}" stroke-width="5"/><path d="M${x} 330H${x + w}L${x + w - 8} 390H${x + 8}Z" fill="${stripe}" stroke="${K}" stroke-width="5"/>${[1, 3, 5].map(i => `<path d="M${x + w * i / 7} 332H${x + w * (i + 1) / 7}V388H${x + w * i / 7}Z" fill="#c9ced6" opacity=".55"/>`).join('')}`
const letter = (t, x, y, r) => `<text x="${x}" y="${y}" transform="rotate(${r} ${x} ${y})" text-anchor="middle" class="tag" font-size="84" style="fill:#f0b63c;stroke:${K};stroke-width:9;paint-order:stroke">${t}</text>`
const letters = [() => letter('S', 34, 300, -12), () => letter('O', 34, 300, -8), () => letter('R', 26, 300, -12) + letter('R', 192, 300, 10), () => letter('Y', 34, 300, -10), () => letter('P', 16, 300, -14) + letter('A', 198, 290, 8) + letter('M', 206, 356, 14), () => '']
export const street = n => wrap('0 0 1280 800', `<rect width="1280" height="800" fill="#1d2748"/><circle cx="560" cy="80" r="40" fill="#f3e3b3"/>
  ${[[80, 60], [200, 40], [470, 130], [690, 60], [760, 150], [1130, 90], [1220, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#f3e3b3"/>`).join('')}
  <path d="M640 660V300L820 170L1000 300V660Z" fill="#151c37"/><rect x="0" y="100" width="420" height="140" fill="#2a3560" stroke="${K}" stroke-width="5"/>
  ${sign(20, 380, 'CAMPING', { 1: 4, 2: 4, 3: 4 }, n, 138)}
  ${shop(0, 200, '#3a5a7a', '#5f8fc4')}${shop(200, 220, '#6e4a5e', '#d9533f')}${shop(420, 260, '#4c6a5e', '#7fb068')}${shop(1010, 270, '#7a5a3a', '#e4a93a')}
  ${sign(0, 200, 'FISH', { 2: 0 }, n)}${sign(200, 220, 'TOYS', { 1: 1 }, n)}${sign(420, 260, 'BARBER', { 2: 2, 5: 2 }, n)}${sign(1050, 230, 'BAKERY', { 5: 3 }, n)}
  <rect y="656" width="1280" height="144" fill="#2a3358"/><path d="M0 700H1280" stroke="#3a4570" stroke-width="5"/>${lamp}${thief(dot(), letters[Math.min(n, 5)]())}`, 'fill')

// Case 3: the washing on Church Hill.
const sock = (x, c, y = 236) => `<path d="M${x} ${y}h24v54l24 18q6 16 -10 18l-38 -16Z" fill="${c}" stroke="${K}" stroke-width="4"/><path d="M${x} ${y + 10}h24" stroke="#fff" stroke-width="5"/>`
const woolly = (x, c) => `<path d="M${x} 282C${x} 226 ${x + 60} 226 ${x + 60} 282Z" fill="${c}" stroke="${K}" stroke-width="4"/><rect x="${x - 5}" y="278" width="70" height="17" rx="6" fill="#fff" stroke="${K}" stroke-width="4"/>`
const bundle = [
  () => sock(-10, '#d9533f', 270) + sock(14, '#5f8fc4', 288) + sock(176, '#f0b63c', 270),
  () => `<g transform="translate(-30 60)">${woolly(0, '#7fb068')}</g><g transform="translate(150 70)">${woolly(0, '#d9533f')}</g>`,
  () => S('M-34 330C-34 262 46 262 46 330Z', '#7aa6d6') + S('M-38 326H50V342H-38Z', '#fff') + O(6, 272, 11, 11, '#d9533f'),
  () => S('M24 262C-10 280 -20 330 -10 372H16C12 330 24 300 44 284Z', '#2f4766') + L('M-8 360h22M-12 340h24', '#f0b63c', 6),
  () => S('M-60 380C-80 300 -30 262 40 256C70 280 70 350 40 380Z', '#fbf9f2') + L('M-40 330q30 -20 60 0q14 10 24 0', '#7aa6d6', 6),
  () => sock(0, '#d9533f', 280),
]
export const garden = n => wrap('0 0 1280 800', `<rect width="1280" height="800" fill="#1d2748"/><circle cx="640" cy="120" r="66" fill="#f3e3b3"/><circle cx="622" cy="104" r="10" fill="#e0cf9b"/><circle cx="660" cy="140" r="14" fill="#e0cf9b"/>
  ${[[60, 60], [190, 110], [330, 50], [470, 150], [790, 70], [970, 50], [1150, 110], [1230, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#f3e3b3"/>`).join('')}
  <path d="M0 660V400L110 310L220 400V460H480V390L590 300L700 390V480H1070V380L1180 290L1280 372V660Z" fill="#151c37"/>${[[92, 440], [560, 430], [612, 430], [1160, 420]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="28" height="36" fill="${i === 1 ? '#f0b63c' : '#222c50'}"/>`).join('')}
  ${[...Array(22)].map((_, i) => `<path d="M${i * 60} 660V500l24 -20l24 20V660Z" fill="#33406d" stroke="${K}" stroke-width="4"/>`).join('')}<rect y="650" width="1280" height="150" fill="#2c4a48"/>${[...Array(30)].map((_, i) => `<path d="M${i * 44 + 8} ${690 + (i * 41) % 90}l6 -14l6 14" fill="none" stroke="#3f6660" stroke-width="4"/>`).join('')}
  <path d="M46 700V210M720 700V210" stroke="#7c4a2a" stroke-width="13"/><path d="M20 226H72M694 226H746" stroke="#7c4a2a" stroke-width="10"/><path d="M46 230Q380 262 720 230" fill="none" stroke="#c9ced6" stroke-width="4"/>
  ${n < 1 ? `<g class="part0">${sock(80, '#d9533f')}${sock(140, '#5f8fc4')}${sock(200, '#f0b63c')}${sock(258, '#7fb068', 240)}</g>` : ''}${n < 2 ? `<g class="part1"><g transform="translate(0 6)">${woolly(326, '#7fb068')}${woolly(406, '#d9533f')}</g></g>` : ''}
  ${n < 3 ? `<g class="part2"><path d="M496 300C496 236 568 236 568 300Z" fill="#7aa6d6" stroke="${K}" stroke-width="4"/><path d="M490 296H574V312H490Z" fill="#fff" stroke="${K}" stroke-width="4"/></g>` : ''}
  ${n < 5 ? `<g class="part4"><path d="M590 242L700 236V470Q640 490 590 468Z" fill="#fbf9f2" stroke="${K}" stroke-width="4"/><path d="M600 330q24 -16 46 0q22 14 46 -2" fill="none" stroke="#7aa6d6" stroke-width="6"/></g>` : ''}
  ${lamp}${thief(owl(n), bundle[Math.min(n, 5)]())}`, 'fill')

export const faces = { len: () => wrap('24 0 172 184', lenFace()), dot: () => wrap('8 -46 204 246', dotFace()), owl: () => wrap('24 -4 172 190', owlFace()) }
export const station = (dx = 0) => wrap('0 0 1280 800', `
  <rect width="1280" height="800" fill="#93bba6"/><rect y="470" width="1280" height="330" fill="#4c7a6a"/><rect y="458" width="1280" height="16" fill="#e9efe2" stroke="${K}" stroke-width="5"/>
  <g transform="translate(${dx} 0)"><path d="M430 640L470 60M752 640L712 60M591 40V80" stroke="#a8683c" stroke-width="18"/>
  <rect x="352" y="640" width="478" height="20" fill="#a8683c" stroke="${K}" stroke-width="5"/></g>
  <path d="M0 700H1280V800H0Z" fill="#a85f35"/><path d="M0 700H1280" stroke="${K}" stroke-width="6"/>
  <g transform="translate(60 716)"><path d="M0 14C0 -4 46 -4 46 14L42 60H4Z" fill="#fbf9f2" stroke="${K}" stroke-width="5"/><path d="M46 20q18 0 14 16q-4 12 -17 10" fill="none" stroke="${K}" stroke-width="5"/></g>
  <g transform="translate(300 744) rotate(-6)"><rect width="96" height="26" rx="4" fill="#5f8fc4" stroke="${K}" stroke-width="5"/><path d="M14 13H70" stroke="#fbf9f2" stroke-width="4"/></g>`, 'fill')
export const bricks = () => wrap('0 0 1280 800', `<rect width="1280" height="800" fill="#b4573f"/>${[...Array(17)].map((_, r) => `<path d="M0 ${r * 50}H1280" stroke="#8f3f2e" stroke-width="5"/>` + [...Array(14)].map((_, c) => `<path d="M${c * 100 + (r % 2) * 50} ${r * 50}v50" stroke="#8f3f2e" stroke-width="5"/>`).join('')).join('')}<rect y="700" width="1280" height="100" fill="#5f6b78"/><path d="M0 700H1280" stroke="${K}" stroke-width="6"/>`, 'fill')
export const lineupWall = () => wrap('0 0 1280 800', `<rect width="1280" height="800" fill="#dfe6da"/>${[...Array(6)].map((_, i) => `<path d="M250 ${120 + i * 84}H1280" stroke="#9fb3a8" stroke-width="4"/><text x="262" y="${112 + i * 84}" class="tag" font-size="17" fill="#6d857a">${7 - i} ft</text>`).join('')}<path d="M0 0H250V630H0Z" fill="#93bba6"/><path d="M250 0V630" stroke="${K}" stroke-width="6"/><rect y="630" width="1280" height="170" fill="#2f3550"/><path d="M0 630H1280" stroke="${K}" stroke-width="6"/>`, 'fill')
