// Everyone (and everything) the police might bring in. Drawn on 220 x 400, feet at y = 392.
const K = '#2a2632'
const S = (d, f = 'none', w = 4, x = '') => `<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}" ${x}/>`
const O = (cx, cy, rx, ry = rx, f = 'none', w = 4) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${K}" stroke-width="${w}"/>`
const B = (cx, cy, rx, ry = rx, f = K) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}"/>`
const L = (d, c = K, w = 4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`
const ring = (n, fn) => Array.from({ length: n }, (_, i) => fn(Math.cos(i / n * 6.283), Math.sin(i / n * 6.283))).join('')
const flip = s => `<g transform="translate(220 0) scale(-1 1)">${s}</g>`
const both = s => s + flip(s)
const eyes = (y = 96, dx = 16, r = 4) => B(110 - dx, y, r, r * 1.2) + B(110 + dx, y, r, r * 1.2)

export const human = ({ top, legs = '#3b4358', skin = '#efc3a1', shoes = '#2a2632' }) =>
  S('M78 270L74 376H104L110 300L116 376H146L142 270Z', legs) + S('M70 376H105V392H60C58 382 62 378 70 376ZM150 376H115V392H160C162 382 158 378 150 376Z', shoes)
  + both(S('M72 176C46 190 40 232 44 286L62 288C64 250 70 230 80 214Z', top) + O(53, 294, 11, 12, skin)) + S('M94 140V168H126V140Z', skin)
  + S('M94 162C76 166 66 174 66 190L70 290H150L154 190C154 174 144 166 126 162C120 174 100 174 94 162Z', top)

export { S, O, B, L, K, both }
export const lenFace = () => both(S('M62 84C34 70 28 122 58 124Z', '#efc3a1') + L('M54 92C44 92 44 112 54 112', K, 3))
  + S('M110 14C152 14 172 70 170 108C168 146 144 168 110 168C76 168 52 146 50 108C48 70 68 14 110 14Z', '#efc3a1')
  + L('M76 52C80 40 88 32 96 28', '#fff', 6)
  + both(O(88, 92, 19, 19, '#fff') + B(91, 93, 6, 7) + L('M66 70C72 58 92 56 104 66', '#4a2f28', 13) + L('M70 74l-4 -8M82 68l-2 -9M94 68l1 -9', '#4a2f28', 5))
  + S('M110 128C86 116 58 126 50 146C44 164 60 178 74 168C80 152 96 146 110 146C124 146 140 152 146 168C160 178 176 164 170 146C162 126 134 116 110 128Z', '#6a4236')
  + O(110, 116, 15, 14, '#dc5a47')
export const len = () => human({ top: '#4f5a52', legs: '#57483f' }) + S('M88 176H132M80 200H140', 'none', 3) + lenFace()

export const dotFace = () => S('M110 26C168 26 184 76 182 112C180 158 150 178 110 178C70 178 40 158 38 112C36 76 52 26 110 26Z', '#c98a3e') + ring(20, (c, k) => O(110 + c * 68, 104 + k * 72, 13, 13, '#e2c79a', 3))
  + both(L('M54 130C40 150 36 170 40 210', '#f0c94a', 19) + L('M46 140l12 8M40 158l14 6M36 176l14 4M36 194l14 2', '#b98a1e', 4) + S('M32 206h18l4 26h-26Z', '#5f8fc4', 3))
  + O(110, 104, 57, 60, '#f6cfb4')
  + both(O(76, 128, 17, 16, '#e5604d', 3) + `<rect x="62" y="72" width="38" height="36" rx="4" fill="#d9ecf2" stroke="${K}" stroke-width="5"/>` + B(84, 92, 5, 6)) + L('M100 88h20')
  + S('M80 138C98 150 122 150 140 138C138 160 82 160 80 138Z', '#fff', 3) + L('M94 145v11M110 148v11M126 145v11', K, 2)
  + S('M104 98C98 116 100 128 112 130C130 132 156 126 176 116C178 112 176 108 172 108C152 114 128 116 122 112L118 98Z', '#e88a72')
  + S('M52 70L110 -26L168 70C150 56 70 56 52 70Z', '#5b8a72') + S('M48 62C80 46 140 46 172 62L172 78C140 62 80 62 48 78Z', '#7fb068', 3) + O(110, -26, 15, 15, '#fff')
export const dot = () => '<g transform="translate(13 47) scale(.88)">' + human({ top: '#e4a93a', legs: '#4b77aa', shoes: '#d9533f' }) + L('M110 176V286', K, 3) + [200, 230, 260].map(y => O(118, y, 4, 4, '#7c4a2a', 2)).join('') + dotFace() + '</g>'

const hats = [
  () => S('M58 56C54 14 166 14 162 56Z', '#6b7285') + S('M52 56C80 44 150 44 186 60C176 72 150 62 110 62C84 62 64 66 52 56Z', '#4e5568'),
  () => S('M54 60C50 0 170 0 166 60Z', '#d9533f') + S('M48 50H172V68H48Z', '#fff') + O(110, 4, 14, 14, '#fff'),
  () => S('M60 58C60 24 80 8 110 8C140 8 160 24 160 58Z', '#e4b04a') + S('M38 62C70 46 150 46 182 62C180 72 40 72 38 62Z', '#e4b04a') + S('M66 42H154V52H66Z', '#7c4a2a', 3),
]
export const owlFace = (n = 0) => S('M110 30C160 30 176 66 172 104C168 148 146 170 110 172C74 170 52 148 48 104C44 66 60 30 110 30Z', '#b98a5a')
  + S('M110 74C98 44 54 50 56 92C58 128 88 150 110 164C132 150 162 128 164 92C166 50 122 44 110 74Z', '#fdf7ea') + both(O(86, 94, 17, 18, K, 0) + B(80, 87, 5, 6, '#fff') + B(91, 101, 2.4, 2.4, '#fff')) + S('M104 106H116C118 118 114 130 108 134C104 126 102 116 104 106Z', '#e8a98e', 3) + hats[n % 3]()
export const owl = (n = 0) => both(L('M92 352V378M80 388l12 -10l12 10M92 378v12', '#e4a93a', 7)) + S('M74 168C52 220 54 310 58 356H162C166 310 168 220 146 168Z', '#7d6a58') + L('M110 178V352', K, 3) + [220, 260, 300].map(y => O(120, y, 5, 5, '#e4b04a', 2)).join('')
  + both(S('M76 180C50 192 42 230 44 268L68 272C68 240 72 220 82 206Z', '#7d6a58') + S('M44 266L30 312L46 300L50 320L58 302L70 314L68 270Z', '#b98a5a', 3))
  + S('M66 162C90 180 130 180 154 162L158 178C130 198 90 198 62 178Z', '#d9533f') + S('M124 184L142 250L118 254L108 188Z', '#d9533f') + owlFace(n)

const art = {
  len, dot, owl,
  pie: () => S('M36 296H184L174 392H156L150 312H70L64 392H46Z', '#a8683c') + S('M28 250H192L172 296H48Z', '#c9ced6') + S('M24 250C30 206 70 188 110 188C150 188 190 206 196 250Z', '#e4a94f') + [0, 1, 2, 3, 4, 5, 6, 7].map(i => O(34 + i * 21.7, 250, 13, 10, '#d3913a', 3)).join('') + L('M84 214q6 8 0 16M110 206q6 8 0 18M136 214q6 8 0 16', '#8a5a34', 5) + L('M84 176q-10 -12 0 -24q10 -12 0 -24M136 176q-10 -12 0 -24q10 -12 0 -24', '#fff', 5),
  pig: () => S('M66 330V392H92V336ZM154 330V392H128V336Z', '#e8a2a0') + S('M66 378H92V392H64ZM154 378H128V392H156Z', '#6e4a48') + O(110, 276, 66, 74, '#f2b5b0') + L('M168 246C190 240 190 262 176 260C166 256 178 240 194 246', '#e8a2a0', 7) + O(110, 176, 54, 50, '#f2b5b0') + both(S('M72 142C54 112 58 100 64 98C84 104 96 118 98 128Z', '#e8a2a0')) + eyes(166, 24, 5) + O(110, 192, 24, 17, '#e8a2a0') + B(102, 192, 4, 6) + B(118, 192, 4, 6) + L('M92 216q18 10 36 0', K, 3),
  cactus: () => S('M62 312H158L148 392H72Z', '#c9614a') + S('M54 296H166V318H54Z', '#d9775f') + S('M76 298V150C76 104 144 104 144 150V298Z', '#6fa05a') + S('M76 236H48C30 236 26 222 26 206V176C26 158 48 158 48 176V208H76ZM144 220H172C190 220 194 206 194 190V150C194 132 172 132 172 150V192H144Z', '#6fa05a') + L('M94 130V290M126 130V290M110 120V290', '#4d7a40', 4) + L('M66 160l-10 -4M66 260l-10 4M154 160l10 -4M154 270l10 4M36 158l-4 -10M184 130l4 -10M110 104v-10', K, 3) + O(110, 106, 13, 11, '#e88aa0', 3) + eyes(180, 14, 4) + L('M100 200q10 -6 20 0', K, 3),
  chocs: () => S('M110 214C90 150 14 152 14 234C14 300 70 340 110 384C150 340 206 300 206 234C206 152 130 150 110 214Z', '#d9533f', 5) + S('M110 238C94 186 34 186 34 240C34 290 78 322 110 358C142 322 186 290 186 240C186 186 126 186 110 238Z', '#fbe9d8', 3) + [[66, 230], [96, 262], [152, 230], [126, 264], [70, 272], [110, 310], [150, 276]].map(([x, y], i) => O(x, y, 15, 12, i % 3 ? '#6e4228' : '#f3dcc0', 3) + L(`M${x - 7} ${y - 3}q7 6 14 0`, i % 3 ? '#a8683c' : '#c98a5a', 3)).join('') + S('M150 170l30 -34l8 30l28 8l-40 22Z', '#f0b63c'),
  seal: () => S('M44 392C30 330 60 250 74 200C78 150 142 150 146 200C160 250 176 330 200 352L212 380L176 376L150 392Z', '#7f8a9c') + S('M84 240C74 300 80 350 92 390H140C146 340 146 290 136 240Z', '#a9b3c2', 3) + both(S('M66 280L28 336L74 322Z', '#6c7689')) + eyes(188, 18, 6) + O(100, 208, 13, 9, '#a9b3c2', 3) + O(120, 208, 13, 9, '#a9b3c2', 3) + B(110, 200, 6, 4) + L('M88 206l-24 -4M88 211l-24 4M132 206l24 -4M132 211l24 4', K, 2.4) + O(110, 122, 32, 32, '#fff') + S('M110 90C96 104 96 140 110 154C124 140 124 104 110 90Z', '#d9533f', 3),
  cat: () => S('M60 392C40 330 62 260 82 234H138C158 260 180 330 160 392Z', '#d98a4e') + L('M160 372C204 372 206 310 186 296', '#d98a4e', 17) + S('M62 176L50 108L92 134ZM158 176L170 108L128 134Z', '#d98a4e') + S('M110 124C160 124 178 158 172 192C166 230 140 246 110 246C80 246 54 230 48 192C42 158 60 124 110 124Z', '#e09a5e') + L('M110 126v22M94 128v18M126 128v18M50 180h16M50 194h18M170 180h-16M170 194h-18M70 300h20M66 324h20M150 300h-20M154 324h-20', '#a85f2f', 6) + both(S('M72 172Q86 156 100 172Q86 184 72 172Z', '#d9e07a', 3) + B(86, 171, 3, 6)) + S('M104 186H116L110 194Z', '#d9533f', 2) + S('M66 200C90 214 130 214 154 200C150 240 70 240 66 200Z', '#fff') + L('M82 208v20M96 211v22M110 212v23M124 211v22M138 208v20', K, 2.6),
  fruit: () => S('M36 300H184V314H172L178 392H160L154 314H66L60 392H42L48 314H36Z', '#a8683c') + S('M50 246H170C168 280 140 298 110 298C80 298 52 280 50 246Z', '#5f8fc4') + O(74, 226, 24, 23, '#d9533f') + O(146, 226, 24, 23, '#d9533f') + O(110, 222, 25, 24, '#f2a765') + O(92, 192, 23, 22, '#f2a765') + O(130, 190, 23, 22, '#d9533f') + L('M74 204l5 -12M146 204l5 -12M130 168l5 -12', K, 4) + S('M134 160q18 -12 24 0q-10 10 -24 0Z', '#7fb068', 3) + S('M42 246H178V256H42Z', '#4b77aa'),
  roses: () => S('M60 330H160L150 392H70Z', '#c9614a') + S('M40 330C12 300 24 250 50 244C40 200 80 170 110 180C140 166 184 200 172 244C200 250 208 300 180 330Z', '#5b8a52') + [[70, 226], [112, 206], [152, 230], [56, 280], [98, 262], [138, 284], [170, 286], [104, 312]].map(([x, y]) => O(x, y, 17, 16, '#e5604d', 3) + L(`M${x} ${y}c4 -6 9 2 3 6c-9 4 -14 -6 -6 -11c10 -6 18 4 11 13`, '#9c3427', 3)).join(''),
  skeleton: () => { const limbs = ['M96 268L92 376H76M124 268L128 376H144', 'M66 172L56 230L62 284M154 172L164 230L158 284', 'M110 150V256', 'M66 166H154', ...[186, 206, 226].map(y => `M76 ${y}Q110 ${y + 14} 144 ${y}`)]; return limbs.map(d => L(d, K, 18)).join('') + limbs.map(d => L(d, '#f8f5ea', 10)).join('') + S('M80 250H140L128 282H92Z', '#f8f5ea') + S('M110 40C150 40 164 70 160 102C158 118 146 122 142 128V150H78V128C74 122 62 118 60 102C56 70 70 40 110 40Z', '#f8f5ea') + both(O(90, 96, 13, 15, K, 0)) + S('M110 108l-7 14h14Z', K, 0) + L('M92 136v14M104 136v14M116 136v14M128 136v14', K, 3) + S('M150 292h54v38h-54Z', '#fff', 3) + '<text x="177" y="316" text-anchor="middle" class="tag" font-size="14">FUN!</text>' },
  snowman: () => O(110, 320, 74, 72, '#fff') + O(110, 212, 54, 52, '#fff') + O(110, 120, 42, 42, '#fff') + both(B(94, 112, 7, 7)) + S('M106 122L160 132L108 136Z', '#e88a3a', 3) + [138, 142, 144, 142, 138].map((y, i) => B(92 + i * 9, y + 6, 3, 3)).join('') + S('M66 86H154V96H66ZM80 88V40H140V88Z', '#2f2d3a') + S('M70 158C90 172 130 172 150 158L154 174C130 188 90 188 66 174Z', '#d9533f') + L('M58 206L16 176M24 182l-4 -16M162 206L204 176M196 182l4 -16', '#7c4a2a', 7) + B(110, 206, 5, 5) + B(110, 230, 5, 5),
  plant: () => S('M64 312H156L146 392H74Z', '#5f8fc4') + S('M56 298H164V318H56Z', '#7aa6d6') + [-64, -40, -16, 10, 36, 62].map((r, i) => `<g transform="translate(110 300) rotate(${r})">${S('M0 0C-26 -50 -24 -130 0 -190C24 -130 26 -50 0 0Z', i % 2 ? '#6fa05a' : '#5b8a52')}${L('M0 -10V-170M0 -50l-14 -14M0 -50l14 -14M0 -90l-14 -14M0 -90l14 -14', '#3f6a38', 3)}</g>`).join(''),
  shed: () => S('M30 392V206H190V392Z', '#8fb8c9') + S('M16 212L110 120L204 212Z', '#d9533f') + both(S('M46 232H96V286H46Z', '#fdf3c4') + L('M71 232V286M46 259H96', K, 3) + S('M46 232H64C64 252 58 262 46 268ZM96 232H78C78 252 84 262 96 268Z', '#d9533f', 3) + S('M42 286H100V296H42Z', '#fff', 3)) + S('M88 392V318H132V392Z', '#7c4a2a') + B(122, 358, 4, 4, '#f0b63c') + S('M150 160V112H172V182Z', '#b4573f'),
  cake: () => S('M50 316H170L158 392H62Z', '#a8683c') + S('M22 300H198V316H22Z', '#e9e6e0') + S('M38 236H182V300H38Z', '#f2b5b0') + S('M58 188H162V236H58Z', '#fbe9d8') + S('M38 236C48 256 58 256 66 240C76 262 92 262 100 240C110 258 126 258 134 240C142 262 160 260 166 240C172 252 180 250 182 236Z', '#fff', 3) + [72, 91, 110, 129, 148].map((x, i) => S(`M${x - 4} 188V${154 - (i % 2) * 8}H${x + 4}V188Z`, ['#5f8fc4', '#d9533f'][i % 2], 3) + S(`M${x} ${148 - (i % 2) * 8}C${x - 9} ${136 - (i % 2) * 8} ${x} ${128 - (i % 2) * 8} ${x} ${118 - (i % 2) * 8}C${x + 2} ${128 - (i % 2) * 8} ${x + 9} ${136 - (i % 2) * 8} ${x} ${148 - (i % 2) * 8}Z`, '#f0b63c', 3)).join(''),
  mop: () => L('M116 40L104 250', '#c98a3e', 12) + S('M66 252C66 232 146 232 146 252L150 272H62Z', '#d9533f') + [0, 1, 2, 3, 4, 5, 6, 7].map(i => L(`M${68 + i * 11} 274C${52 + i * 14} 310 ${60 + i * 12} 340 ${36 + i * 21} 384`, i % 2 ? '#e9e6e0' : '#fff', 15)).join('') + L('M36 390H190', '#7fb6d6', 7),
  butter: () => S('M30 310H190L176 340H44Z', '#c9ced6') + S('M52 256L140 240L172 256V304L84 316L52 302Z', '#f7d774') + L('M52 256L84 270L172 256M84 270V316', K, 4) + S('M30 340H190V392H30Z', '#a8683c') + L('M60 284l16 6', '#d9a93c', 5) + L('M168 250L206 200', '#c9ced6', 9),
  butterflies: () => S('M56 392V300C56 226 164 226 164 300V392Z', '#dcecf0') + S('M44 380H176V396H44Z', '#a8683c') + O(110, 232, 9, 9, '#a8683c') + [[92, 290, -14, 1], [132, 326, 18, .9], [88, 350, 6, .75], [40, 200, -20, .9], [176, 170, 20, 1]].map(([x, y, r, k], i) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${S('M0 0C-10 -26 -34 -22 -28 -4C-34 14 -12 18 0 2C12 18 34 14 28 -4C34 -22 10 -26 0 0Z', ['#e88a3a', '#5f8fc4', '#d9533f'][i % 3], 3)}${L('M0 -10V12M0 -10l-7 -12M0 -10l7 -12', K, 4)}</g>`).join(''),
  plum: () => human({ top: '#2f2d3a', legs: '#2f2d3a' }) + S('M96 160H124V174H96Z', '#fff', 3) + both(S('M64 84C46 78 46 112 62 112Z', '#f3cdb0')) + S('M110 26C146 26 158 64 156 98C154 134 136 152 110 152C84 152 66 134 64 98C62 64 74 26 110 26Z', '#f3cdb0') + both(S('M64 92C54 74 62 58 72 56C72 72 72 84 68 98Z', '#e9e6e0', 3) + O(92, 92, 14, 14, '#ffffffaa', 3)) + L('M106 92h8', K, 3) + eyes(93, 18, 3.4) + L('M110 98C104 108 106 112 114 112', K, 3) + S('M86 122C98 142 122 142 134 122Z', '#fff', 3) + L('M98 124v11M110 124v14M122 124v11', K, 2),
  colin: () => human({ top: '#3f6ea8', legs: '#2f4766' }) + S('M136 190H190V260H136Z', '#b5533c') + L('M150 190L92 166', '#7c3527', 7) + S('M110 34C146 34 156 64 154 98C152 134 134 152 110 152C86 152 68 134 66 98C64 64 74 34 110 34Z', '#d9a27c') + S('M64 92C48 60 66 24 98 28C118 10 160 26 158 60C164 74 160 88 154 94C150 74 140 66 128 68C112 72 84 60 74 72C70 78 70 86 64 92Z', '#8a5a34') + eyes(98, 17) + both(L('M82 86C86 80 96 80 102 84', '#5e3b20', 7) + L('M84 108q8 7 16 1', K, 2.5)) + O(110, 110, 8, 9, '#cf8d6b', 3) + S('M110 124C98 116 84 122 72 114C74 130 96 136 110 130C124 136 146 130 148 114C136 122 122 116 110 124Z', '#8a5a34', 3),
  pym: () => S('M110 150C70 160 56 250 44 392H176C164 250 150 160 110 150Z', '#2c2934') + both(S('M86 186C60 210 66 250 96 256L104 240C88 236 86 220 96 204Z', '#38343f')) + O(110, 250, 14, 10, '#eec9b2') + S('M118 246L146 230L152 252Z', '#fff', 3) + O(110, 104, 38, 44, '#eec9b2') + S('M110 40C66 40 54 90 52 176C66 178 74 170 76 160C74 120 80 88 110 84C140 88 146 120 144 160C146 170 154 178 168 176C166 90 154 40 110 40Z', '#2c2934') + S('M84 82C92 70 128 70 136 82C128 88 92 88 84 82Z', '#e9e6e0', 3) + eyes(104, 14, 3.4) + L('M88 92l12 4M132 92l-12 4', K, 3) + L('M100 130q10 -6 20 0', K, 3) + B(94, 114, 2.4, 4, '#7fb6d6'),
  horse: () => S('M70 230C60 280 66 330 66 392H92V320H128V392H154C154 330 160 280 150 230Z', '#a8683c') + S('M66 372H92V392H62ZM128 372H154L158 392H128Z', '#2a2632') + S('M72 160C52 200 54 250 72 270H148C166 250 168 200 148 160Z', '#a8683c') + both(S('M80 60C70 40 74 22 82 14C94 28 98 42 98 54Z', '#a8683c')) + S('M94 52C68 58 66 92 72 122C76 146 70 160 70 178C70 206 150 206 150 178C150 160 144 146 148 122C154 92 152 58 126 52Z', '#b97845') + S('M100 60C98 100 102 140 96 176H124C118 140 122 100 120 60Z', '#f4e7d2', 3) + S('M70 170C70 206 150 206 150 170C130 160 90 160 70 170Z', '#e2c2a4') + both(B(92, 180, 5, 7) + B(82, 98, 6, 8) + B(80, 95, 2, 2, '#fff')) + S('M90 56C96 32 110 30 110 22C114 30 126 34 130 56C120 50 118 70 110 54C104 72 98 52 90 56Z', '#3b2a22') + L('M96 192q14 6 28 0', K, 3),
  scarecrow: () => L('M110 160V392', '#8a5a34', 12) + L('M14 196H206', '#8a5a34', 10) + S('M44 180H176L184 214H150L154 310L136 296L122 314L108 298L92 314L66 304L70 214H36Z', '#5b8a72') + S('M112 230h26v26h-26Z', '#e4b04a', 3) + both(L('M36 196l-20 -12M36 198l-24 0M36 202l-20 12', '#e4b04a', 5)) + O(110, 110, 42, 46, '#e6c78c') + both(L('M72 80l-20 22M74 90l-16 30M78 74l-26 8', '#e4b04a', 6)) + O(94, 104, 8, 8, K, 0) + L('M118 98l14 12M132 98l-14 12', K, 4) + O(110, 120, 8, 8, '#d9533f', 3) + L('M86 136q24 16 48 0M92 134v8M102 138v8M118 138v8M128 134v8', K, 3) + S('M60 74L160 66L150 56L134 24L92 28L78 62Z', '#6e4a38') + L('M80 58L148 52', '#d9533f', 6),
  bike: () => O(52, 322, 46, 66, 'none', 9) + O(166, 322, 46, 66, 'none', 9) + L('M52 322L96 230H146L104 322ZM96 230L104 322M146 230L166 322', '#d9533f', 9) + L('M88 208L96 232', K, 6) + S('M68 200H108C110 210 96 212 84 212C74 212 66 208 68 200Z', '#6e4a38') + L('M146 232L138 180', K, 6) + S('M138 184C120 160 96 168 92 184C90 200 104 204 108 194', 'none', 8) + S('M138 184C156 160 184 168 188 184C190 200 176 204 172 194', 'none', 8) + O(140, 196, 14, 14, '#f7d774') + O(114, 168, 8, 7, '#c9ced6', 3) + O(104, 322, 12, 12, '#c9ced6'),
  cauliflower: () => S('M40 260H180V280H168L176 392H156L150 290H70L64 392H44L52 280H40Z', '#a8683c') + both(S('M108 256C40 262 18 210 30 150C44 170 60 160 68 190C80 220 100 230 108 256Z', '#6fa05a')) + [[76, 176, 28], [110, 158, 34], [146, 176, 28], [90, 208, 28], [130, 208, 28], [110, 190, 26]].map(a => O(a[0], a[1], a[2], a[2] * .92, '#f6f1de')).join('') + L('M92 156q8 -8 16 0M118 168q8 -8 16 0M80 196q8 -8 16 0M112 206q8 -8 16 0', '#cfc7a6', 4) + both(S('M106 258C60 262 40 236 38 206C62 214 92 226 106 258Z', '#7fb068')) + S('M96 262l-8 44l18 -10l4 14l4 -14l18 10l-8 -44Z', '#d9533f') + O(110, 258, 22, 22, '#d9533f') + O(110, 258, 13, 13, '#fff', 3) + `<text x="110" y="265" text-anchor="middle" class="tag" font-size="19">1st</text>`,
  tea: () => S('M34 210H186V226H34ZM34 316H186V332H34Z', '#a8683c') + L('M42 226V376M178 226V376', '#a8683c', 9) + O(46, 382, 11, 11, '#c9ced6') + O(174, 382, 11, 11, '#c9ced6') + S('M74 208C58 176 74 138 110 138C146 138 162 176 146 208Z', '#fff') + S('M88 142C92 122 128 122 132 142Z', '#fff') + O(110, 122, 7, 7, '#d9533f', 3) + S('M150 190C172 188 170 160 188 154L178 146C160 150 162 172 150 172Z', '#fff') + L('M70 160C40 150 42 200 74 194', K, 9) + L('M70 160C40 150 42 200 74 194', '#fff', 3) + L('M72 172Q110 186 148 172', '#5f8fc4', 7) + both(O(72, 312, 28, 7, '#fff') + S('M54 284H90C90 304 82 310 72 310C62 310 54 304 54 284Z', '#fff')) + S('M94 300h32v14h-32Z', '#e4b04a'),
  statue: () => S('M44 320H176V336H164V376H180V392H40V376H56V336H44Z', '#a9aeb0') + `<text x="110" y="362" text-anchor="middle" class="tag" font-size="15">OUR FOUNDER</text>` + S('M74 170C54 210 58 280 64 320H156C162 280 166 210 146 170C130 160 90 160 74 170Z', '#c7cccc') + L('M90 176C84 220 96 280 90 318M128 176C136 230 122 280 130 318', '#8d9496', 4) + S('M146 180C176 170 184 130 186 96L170 92C166 126 156 144 138 156Z', '#c7cccc') + O(180, 86, 12, 14, '#c7cccc') + S('M80 60L140 56L148 96L140 128L122 148H98L80 128L72 96Z', '#d6dada') + L('M84 86l20 4M136 86l-20 4', '#8d9496', 6) + L('M110 90L102 116H114M96 130H126', '#8d9496', 4) + S('M76 66C70 44 90 34 110 36C132 34 150 44 144 66C132 54 90 56 76 66Z', '#b7bdbd') + S('M96 34C90 18 104 10 116 14C120 6 134 8 134 16L144 20L134 22C130 34 110 38 96 34Z', '#6f7683', 3) + B(127, 15, 2, 2, '#fff') + L('M88 44v14', '#fff', 6),
  baby: () => S('M40 230C36 300 80 316 110 316C150 316 186 296 184 230Z', '#5f8fc4') + S('M110 230C110 170 140 140 186 146C192 180 190 210 184 230Z', '#4b77aa') + L('M40 232L18 190H4', K, 7) + O(72, 356, 32, 34, 'none', 6) + O(152, 356, 32, 34, 'none', 6) + L('M72 356L100 314M152 356L124 314', K, 5) + O(96, 190, 42, 42, '#f3cdb0') + S('M58 176C54 140 80 134 98 136C122 136 142 150 134 178C118 156 76 156 58 176Z', '#fff') + B(80, 188, 4, 5) + B(108, 188, 4, 5) + O(94, 208, 13, 8, '#fff', 3) + O(94, 208, 5, 5, '#d9533f', 3) + S('M46 228C60 220 130 218 142 230V244H46Z', '#fff'),
  goat: () => S('M60 220C44 250 50 290 60 300V392H80V310H140V392H160V300C172 286 174 250 158 220Z', '#efe9dc') + S('M58 376H82V392H56ZM138 376H162L164 392H138Z', '#3b2a22') + S('M76 130C60 170 58 220 74 250H146C162 220 160 170 144 130Z', '#efe9dc') + both(S('M88 70C78 40 52 30 40 48C58 46 66 66 76 86Z', '#b59b72') + S('M74 100L34 108C42 126 62 126 78 116Z', '#e2d6c0')) + S('M76 90C84 66 136 66 144 90C148 126 134 168 110 172C86 168 72 126 76 90Z', '#f7f2e6') + both(O(92, 110, 8, 6, '#e4b04a', 3) + L('M88 110h8', K, 4)) + S('M98 150L110 158L122 150L110 144Z', '#c98f86', 3) + S('M98 170C100 190 108 206 110 212C114 204 120 190 122 170Z', '#cfc4ad', 3) + S('M130 160l24 -10l6 14l-26 8Z', '#fff', 3),
  hatstand: () => L('M110 40V350', '#7c4a2a', 13) + L('M110 340L60 388M110 340L160 388M110 340V390', '#7c4a2a', 11) + both(L('M110 84C70 84 66 60 66 50M110 130C80 130 74 112 74 104', '#7c4a2a', 9)) + S('M36 52C36 20 92 20 92 52ZM24 52H104V60H24Z', '#2f2d3a') + S('M150 56C140 100 144 220 128 250C150 262 180 262 196 250C184 210 186 100 162 56Z', '#c98a3e') + L('M156 80L160 250', K, 3) + S('M70 110C56 160 66 220 58 250L78 254C82 210 84 160 82 112Z', '#d9533f') + O(110, 34, 9, 9, '#7c4a2a'),
  walrus: () => S('M40 392C6 380 6 260 60 220H160C214 260 214 380 180 392Z', '#8f6b5e') + both(S('M44 300C16 330 14 372 22 392H62C66 360 60 324 44 300Z', '#7c5a4f')) + S('M58 150C58 90 162 90 162 150C172 200 164 240 110 240C56 240 48 200 58 150Z', '#a07a6b') + eyes(148, 28, 5) + both(O(90, 184, 26, 22, '#d9b7a3') + L('M74 180l-34 -8M74 188l-36 4M76 196l-30 14', K, 2.6) + S('M88 202L92 270L104 204Z', '#fff')) + S('M98 164H122L110 176Z', K, 2) + B(82, 182, 2, 2) + B(92, 190, 2, 2) + B(128, 190, 2, 2) + B(138, 182, 2, 2) + S('M78 112C80 88 140 88 142 112L150 116H70Z', '#d9533f'),
  breakfast: () => S('M20 280H200V296H186L192 392H174L166 296H54L46 392H28L34 296H20Z', '#a8683c') + S('M16 268H204L190 282H30Z', '#e9e6e0') + S('M74 176C74 130 92 104 110 104C128 104 146 130 146 176Z', '#f3d9b8') + S('M66 176H154C154 210 132 220 120 224V246H144V262H76V246H100V224C88 220 66 210 66 176Z', '#5f8fc4') + L('M72 192Q110 206 148 192', '#fff', 6) + S('M156 262V214L172 204L188 214V262Z', '#e4b04a') + S('M26 262C20 236 40 222 56 232C66 244 60 262 50 264Z', '#c9614a') + L('M52 238L68 218', '#fff', 8) + L('M66 216l6 6', K, 4) + S('M70 122L60 60L74 58L86 116Z', '#e4b04a', 3) + O(192, 240, 0, 0) + L('M14 266V214M10 214q-2 -26 4 -26q8 0 4 26', '#c9ced6', 6),
  coot: () => S('M44 300H176V392H44Z', '#a8683c') + L('M44 330H176M44 362H176', K, 3) + S('M64 296C70 280 92 280 96 262H112C112 280 92 288 98 300ZM122 296C126 280 144 280 132 258H148C152 280 160 288 158 300Z', '#9db07a') + S('M30 214C18 190 14 174 6 178C12 214 34 260 84 268C140 276 176 240 170 194C168 176 172 160 172 148L132 150C130 176 116 190 88 194C66 196 48 206 30 214Z', '#33313d') + O(150, 134, 32, 30, '#33313d') + S('M160 108C176 106 184 118 182 132L212 142C200 156 176 152 164 144Z', '#fff') + O(152, 126, 6, 6, '#d9533f', 3) + L('M60 226C86 240 118 232 134 208', '#5c5969', 6),
  trout: () => S('M20 180C20 120 200 120 200 180V260C200 320 20 320 20 260Z', '#8a5a34') + S('M160 212L196 184C192 204 192 226 198 246Z', '#7d9a8c') + S('M28 222C54 172 122 168 164 214C124 264 54 268 28 222Z', '#a9c2b0') + S('M92 180L112 156L126 184ZM94 254L108 276L122 252Z', '#7d9a8c') + S('M28 222C36 228 46 228 52 224M66 198C76 212 76 230 66 246', 'none', 3) + O(54, 210, 7, 7, '#fff', 3) + B(54, 210, 3, 3) + [[86, 206], [104, 222], [122, 206], [92, 236], [138, 222]].map(a => B(a[0], a[1], 4, 4, '#d9533f')).join('') + S('M70 284H150V302H70Z', '#e4b04a', 3) + `<text x="110" y="298" text-anchor="middle" class="tag" font-size="13">BIG KEVIN</text>`,
  lamp: () => S('M74 378H146V392H74Z', '#b08a3e') + L('M110 376V170', '#b08a3e', 10) + S('M66 70H154L186 178H34Z', '#f7d774') + L('M66 70L50 178M96 70L88 178M124 70L132 178M154 70L170 178', '#d9a93c', 3) + both(L('M40 178v14M64 178v14M88 178v14', '#d9533f', 5)) + O(110, 196, 13, 16, '#fff6c9', 3) + L('M138 180V228', K, 3) + B(138, 232, 5, 5) + L('M30 214l-16 14M190 214l16 14M24 130H4M196 130H216', '#f0b63c', 6),
  hive: () => S('M44 300H176V316H164V392H146V316H74V392H56V316H44Z', '#a8683c') + S('M40 300C28 276 40 262 46 260C34 240 48 224 56 222C50 200 66 190 76 188C78 164 94 152 110 152C126 152 142 164 144 188C154 190 170 200 164 222C172 224 186 240 174 260C180 262 192 276 180 300Z', '#e4b04a') + L('M46 260Q110 276 174 260M56 222Q110 236 164 222M76 188Q110 198 144 188', '#a87722', 5) + O(110, 252, 15, 14, K, 0) + [[30, 170], [186, 150], [200, 220], [22, 236], [120, 120]].map(a => O(a[0] - 3, a[1] - 9, 5, 7, '#fff', 2) + O(a[0], a[1], 11, 8, '#f7d774', 3) + L(`M${a[0] - 3} ${a[1] - 6}v12M${a[0] + 4} ${a[1] - 6}v12`, K, 3)).join(''),
  puppy: () => S('M70 270C50 320 56 370 62 392H158C164 370 170 320 150 270Z', '#d9a864') + S('M88 290C80 330 88 360 96 392H124C132 360 140 330 132 290Z', '#fff5e2') + O(76, 384, 18, 11, '#fff5e2') + O(144, 384, 18, 11, '#fff5e2') + O(110, 224, 56, 54, '#d9a864') + both(S('M66 184C34 170 22 220 34 256C46 268 62 250 66 224Z', '#8a5a34')) + S('M96 172C90 206 88 216 80 238C80 270 140 270 140 238C132 216 130 206 124 172Z', '#fff5e2', 0) + both(B(88, 220, 11, 13) + B(85, 215, 4, 5, '#fff')) + B(110, 238, 9, 6) + S('M102 252C102 274 118 274 118 252Z', '#e4746a', 3) + L('M94 250q8 6 16 0q8 6 16 0', K, 3) + S('M68 276Q110 296 152 276L154 288Q110 308 66 288Z', '#d9533f'),
}

// `looks` says how much each of Doug's drawings resembles the suspect.
export const SUSPECTS = [
  { id: 'len', name: 'Len Pocket', crook: 1, looks: {},
    line: '“I was in all night. With the windows shut. And a pillow over my head.”' },
  { id: 'plum', name: 'Reverend Plum', looks: { egghead: 2, bowl: 2, saucers: 2, jug: 1, pearly: 4, stiff: 1, almond: 1, baby: 1 },
    line: '“I forgive you all. I’d like that written down, with the time.”', head: 'VICAR HELD OVER CLOCK HAND', sub: '‘He was very nice about it,’ says arresting officer',
    body: 'Reverend Plum was led from choir practice in handcuffs on Wednesday. The choir finished the verse. Police say the likeness was “close enough around the teeth”.' },
  { id: 'colin', name: 'Colin, postman', looks: { handlebar: 3, caterpillar: 3, bags: 4, button: 1, saucers: 1, hooked: 1, five: 2 },
    line: '“I’ve got four hundred letters in here and one of them’s for you.”', head: 'POSTMAN ARRESTED MID-ROUND', sub: 'Half of Mill Lane still waiting on its birthday cards',
    body: 'Colin was stopped at number 14 and asked to put down the bag. He was asked to pick it up again when somebody noticed it was the mail.' },
  { id: 'pym', name: 'Mrs. Pym', looks: { widow: 6, almond: 1, stiff: 3, crowsfeet: 2, hooked: 1 },
    line: '“I have never climbed a mountain in my life. Who is saying this?”', head: 'WIDOW, 81, DENIES SCALING TOWER', sub: 'Police ‘seized on the mountain’, admits sergeant',
    body: 'Mrs. Pym told the court she had been at home with a jigsaw. The jigsaw was of a mountain, which did not help.' },
  { id: 'horse', name: 'Duchess', looks: { long: 7, almond: 1, chip: 1, runny: 2, frog: 1 },
    line: 'Duchess has asked for a solicitor and an apple.', head: 'HORSE CHARGED WITH CLOCK THEFT', sub: '‘She had the face for it,’ says police artist',
    body: 'Duchess, 11, was unable to account for her movements on Tuesday night. She will be tried by a jury of her peers as soon as eleven more can be found.' },
  { id: 'scarecrow', name: 'A scarecrow', looks: { corn: 5, crowsfeet: 5, button: 2, stiff: 1, five: 1 },
    line: 'He hasn’t said a word. Sergeant Moss says that’s how you know.', head: 'SCARECROW ‘REFUSING TO COOPERATE’', sub: 'Suspect stared at wall for nine hours, say police',
    body: 'Officers describe him as the coolest customer they have ever interviewed. The field he was taken from has since been eaten.' },
  { id: 'bike', name: 'A bicycle', looks: { handlebar: 4, bulbous: 1, runny: 3, chiseled: 1 },
    line: 'Found leaning against the station. Bold.', head: 'BICYCLE CAUGHT AFTER SHORT CHASE', sub: 'Constable on foot ‘no match for it downhill’',
    body: 'The bicycle was finally cornered at the bottom of Church Hill, where it had fallen over. A bell found on the suspect has been taken as evidence.' },
  { id: 'cauliflower', name: 'A cauliflower', looks: { cauli: 6, almond: 2, corn: 2, caterpillar: 1 },
    line: 'Won first prize on Saturday. Says it’s been set up by the marrow.', head: 'PRIZE CAULIFLOWER IN CUSTODY', sub: 'Growers’ society ‘stunned’, marrow ‘unavailable for comment’',
    body: 'The cauliflower, 9 days old, was taken from the village hall with its rosette still on. Bail was refused after it was described as “already going a bit brown”.' },
  { id: 'tea', name: 'A tea trolley', looks: { saucers: 4, jug: 3, bowl: 1, silver: 4, button: 0 },
    line: 'It was in the interview room already. It’s been listening.', head: 'STATION TEA TROLLEY WAS ‘INSIDE JOB’', sub: 'Officers go without for a second day',
    body: 'The trolley had been in the room for every interview since 2009. “We told it everything,” said a visibly parched Sergeant Moss.' },
  { id: 'statue', name: 'The town founder', looks: { chiseled: 7, coot: 2, stiff: 2, widow: 1, eagle: 1 },
    line: 'Dead since 1702, and still no alibi.', head: 'STATUE OF FOUNDER ARRESTED', sub: 'Took six officers and a crane',
    body: 'Obadiah Tick, who founded Lower Tickham and has been standing in the middle of it ever since, was always looking straight at the scene. “Casing it,” say police.' },
  { id: 'baby', name: 'Baby Desmond', looks: { baby: 7, runny: 1, bags: 1, five: 2, frog: 1 },
    line: '“{Thing}.”', head: 'BABY CONFESSES', sub: 'It was his first word, says proud mother',
    body: 'Desmond, 10 months, was shown a picture of a {thing} and said “{thing}”. Police call it one of the fastest confessions on record. He was asleep before he could sign it.' },
  { id: 'goat', name: 'Barbara', looks: { goatee: 7, eagle: 1, almond: 1, chip: 2 },
    line: 'Barbara has eaten her statement.', head: 'GOAT EATS EVIDENCE AGAINST GOAT', sub: 'Case ‘getting thinner by the hour’',
    body: 'By lunchtime Barbara had eaten the arrest warrant, the lineup cards and part of Constable Finch’s sleeve. She remains the main suspect in all of those.' },
  { id: 'hatstand', name: 'A hat stand', looks: { hooked: 7, bowl: 1 },
    line: 'Wearing a coat, a scarf and a hat. Clearly about to leave.', head: 'MAN IN HAT TURNS OUT TO BE HAT STAND', sub: 'Interview had been ‘going well’ until then',
    body: 'Police spoke to the suspect for three hours before Constable Finch hung up his jacket. The hat stand is not thought to have been involved.' },
  { id: 'walrus', name: 'A walrus', looks: { walrus: 7, trout: 2, handlebar: 0 },
    line: 'The nearest sea is 90 miles away. Nobody’s asked yet.', head: 'WALRUS HELPS POLICE WITH INQUIRIES', sub: 'Mainly by blocking the corridor',
    body: 'It is not known where the walrus came from. “We put up a poster of a walrus and a walrus came in,” said Sergeant Moss. “You don’t question that.”' },
  { id: 'breakfast', name: 'Somebody’s breakfast', looks: { egghead: 4, chops: 6, silver: 1, chip: 4 },
    line: 'Going cold. That’s a sign of guilt.', head: 'FULL BREAKFAST DETAINED', sub: 'Guest in room 6 ‘only went for the salt’',
    body: 'The breakfast was surrounded at the Railway Hotel shortly after nine. The egg cracked under questioning. The toast soldiers have declined to give evidence.' },
  { id: 'coot', name: 'A coot', looks: { coot: 6, eagle: 4, crowsfeet: 3 },
    line: 'Keeps making one noise. We think it’s a name.', head: 'COOT QUESTIONED AT POND', sub: 'Ducks ‘saw nothing’',
    body: 'Officers waded out at dawn. The coot, who is not bald, says it is sick of the whole expression and will be speaking to a lawyer about that as well.' },
  { id: 'trout', name: 'Big Kevin', looks: { trout: 7, frog: 2, almond: 0 },
    line: 'Mounted on a plaque since 1988. Wouldn’t meet our eye.', head: 'PUB TROUT NOT AS INNOCENT AS IT LOOKS', sub: 'Regulars at The Winding Key ‘always wondered’',
    body: 'Big Kevin was taken down from above the fireplace on Wednesday. Behind him police found a trout-shaped clean patch, and nothing else at all.' },
  { id: 'lamp', name: 'A lamp', looks: { bulbous: 6, burning: 5 },
    line: 'We shone a light in its face. It shone one back.', head: 'LAMP CRACKS UNDER QUESTIONING', sub: 'Interview ends in darkness',
    body: 'Police sat the lamp under a second lamp and waited. It went on like that for some time. Mrs. Dool of Mill Lane would like at least one of them back.' },
  { id: 'hive', name: 'About 9,000 bees', looks: { beehive: 7, burning: 1 },
    line: 'They’ve each been given a number to hold.', head: '9,000 BEES ARRESTED, ONE BY ONE', sub: 'Fingerprinting ‘slow’',
    body: 'The bees were processed through the night. None would say who was in charge, though several pointed at the same bee, and then danced about it.' },
  { id: 'puppy', name: 'Biscuit', looks: { puppy: 7, runny: 1, bags: 1 },
    line: 'He did something. Look at him. Probably not this.', head: 'WHO’S A BAD BOY?', sub: 'Biscuit, 5 months, ‘looks guilty all the time’',
    body: 'Biscuit rolled over for police almost at once. He has admitted to a slipper, two cushions and a sausage. He says he doesn’t know anything about this.' },
  { id: 'dot', name: 'Dot Marsh', crook: 2, looks: {}, line: '“I’m just out for my walk. Is that an S? I hadn’t noticed.”' },
  { id: 'owl', name: 'A small man in a coat', crook: 3, looks: {}, line: '“Who?”' },
  { id: 'pie', name: 'A pie', looks: { pie: 6, bun: 2, butter: 2, plum: 1 },
    line: 'Still warm. So it can’t have been out all night. Or can it?', head: 'PIE HELD, THEN HELD AGAIN BY SOMEBODY HUNGRY', sub: 'Evidence ‘down to the crust’, says sergeant',
    body: 'The pie was brought in whole on Tuesday. By the time a lawyer arrived there was a slice missing. Constable Finch has been asked to breathe out.' },
  { id: 'pig', name: 'Trevor', looks: { pigtails: 7, peaches: 1, nosy: 2 },
    line: 'Seen from behind it’s uncanny.', head: 'PIG IDENTIFIED BY REAR', sub: '‘Never forget a tail,’ says witness',
    body: 'Trevor was picked out from the back by an officer holding the poster upside down. He was offered a phone call, and ate it.' },
  { id: 'cactus', name: 'A cactus', looks: { cactus: 7, green: 2 },
    line: 'Three officers tried to handcuff it. Three officers are at the hospital.', head: 'CACTUS RESISTS ARREST', sub: 'By standing still',
    body: 'It took all morning to bring the suspect in and most of the afternoon to get it off Constable Finch. It has been described as “prickly”, by him, repeatedly.' },
  { id: 'chocs', name: 'A box of chocolates', looks: { heart: 5, almond: 3, thumbs: 1 },
    line: 'Two of them are missing. They must have been the lookouts.', head: 'CHOCOLATES CRACK UNDER HEAT', sub: 'Interview room radiator blamed',
    body: 'Police had hoped to question them one at a time. By four o’clock there was only one of them, quite large. Nobody has admitted to eating the hazelnut.' },
  { id: 'seal', name: 'A seal', looks: { seal: 7, beady: 2, cold: 1 },
    line: 'Won’t say a thing. Keeps clapping.', head: 'SEAL’S LIPS SEALED', sub: 'Paper apologizes for headline',
    body: 'The seal has not answered a single question, though it did balance several of them on its nose. The walrus from last week has offered to translate.' },
  { id: 'cat', name: 'Marmalade', looks: { cat: 7, stars: 1, crowsfeet: 1 },
    line: 'He’s been smiling since we brought him in. It’s getting to people.', head: 'CAT GRINS THROUGH NINE-HOUR INTERVIEW', sub: 'Vanished from locked cell, except the grin',
    body: 'Officers are asking the public to look out for a cat, or failing that, some teeth. Marmalade’s owner says he does this when he’s been at the cheese.' },
  { id: 'fruit', name: 'A bowl of fruit', looks: { apples: 4, peaches: 5, plum: 5 },
    line: 'All pointing at each other.', head: 'FRUIT TURNS ON FRUIT', sub: 'Peach ‘bruised’ after night in cells',
    body: 'The apple has blamed the plum, the plum has blamed the peach, and the peach has gone soft. Police believe one of them may be wax.' },
  { id: 'roses', name: 'A rose bush', looks: { rosy: 7, green: 2, cactus: 1 },
    line: 'Smells innocent. That’s how they get you.', head: 'ROSE BUSH DUG UP FOR QUESTIONING', sub: 'Mrs. Pym ‘will be writing to somebody’',
    body: 'The bush had stood outside Mrs. Pym’s for 40 years without so much as a parking ticket. It has been put in a bucket and told not to leave town.' },
  { id: 'skeleton', name: 'The school skeleton', looks: { bones: 7, pearly: 2, thumbs: 1 },
    line: 'Hasn’t eaten a thing since we got him here.', head: 'SKELETON FOUND IN CLOSET', sub: 'It is where the school keeps it',
    body: 'Mr. Bones of Room 4 was led out in front of a class of nine-year-olds, who cheered. He is said to have gone to pieces on the stairs.' },
  { id: 'snowman', name: 'A snowman', looks: { cold: 7, beady: 3, ski: 1 },
    line: 'Sweating. Look at him.', head: 'SUSPECT ESCAPES UNDER CELL DOOR', sub: 'Police seek hat, carrot',
    body: 'The snowman was left alone in a warm room for ten minutes. When officers came back there was only a scarf and a wet floor. The mop has been arrested as an accomplice.' },
  { id: 'plant', name: 'A houseplant', looks: { green: 6, lily: 4, feather: 2, corn: 1 },
    line: 'Been in reception since May. Heard everything, watered twice.', head: 'STATION PLANT ‘KNEW TOO MUCH’', sub: 'Second inside job this month',
    body: 'First the tea trolley, now this. “It was always listening,” said Sergeant Moss, who has asked for the filing cabinet to be looked into as well.' },
  { id: 'shed', name: 'A garden shed', looks: { windows: 5, brick: 4 },
    line: 'We could only bring it in by taking the wall off.', head: 'SHED ARRESTED WITH MAN STILL INSIDE', sub: '‘I was potting,’ says man',
    body: 'Mr. Dool of Mill Lane was driven eleven miles in his own shed before anyone knocked. He says the view was lovely and he would like to go home.' },
  { id: 'cake', name: 'A birthday cake', looks: { light: 7, pie: 1, butter: 1, stars: 1 },
    line: 'Says it’s only one today. It’s a likely story.', head: 'BIRTHDAY CAKE SURROUNDED', sub: 'By eight children, then by police',
    body: 'Officers burst in during the singing. The candles were blown out by a man with a megaphone. A small girl named Ivy has asked to speak to whoever is in charge.' },
  { id: 'mop', name: 'A mop', looks: { mop: 7, cold: 0 },
    line: 'Leaning on the wall like it owns the place.', head: 'MOP WIPES SCENE OF ALL EVIDENCE', sub: 'Floor ‘never looked better’',
    body: 'Forensics arrived to find the whole street spotless. The mop had been left alone with it for an hour. “We’re fools,” said Sergeant Moss.' },
  { id: 'butter', name: 'Some butter', looks: { butter: 7, bun: 3 },
    line: 'Slipped through our fingers twice already.', head: 'BUTTER SLIPS CUSTODY', sub: 'Third time today',
    body: 'Police have now caught the same butter three times and dropped it three times, twice face down. A bread roll has been brought in to keep hold of it.' },
  { id: 'butterflies', name: 'Five butterflies', looks: { butterflies: 7, feather: 1 },
    line: 'We had six. Please don’t open that.', head: 'BUTTERFLIES RELEASED ON BAIL, WINDOW', sub: 'Conditions include ‘coming back’',
    body: 'All five were let out on the promise that they would return on Monday. Sergeant Moss has since been told how long butterflies tend to live, and has gone home early.' },
]
export const byId = Object.fromEntries(SUSPECTS.map(s => [s.id, s]))
export const picture = (id, n) => `<g stroke-linecap="round" stroke-linejoin="round">${art[id](n)}</g>`

export const score = (s, said) => [...said].reduce((n, id) => n + (s.looks[id] || 0), 0)
// How much the thief looks like the drawing. A bird on the head or a walrus on the lip counts
// against, however true the words were.
const MINOR = ['trout', 'silver', 'pearly', 'stiff', 'crowsfeet', 'bags', 'five', 'chip', 'butterflies', 'cold', 'seal', 'plum']
export const crookScore = (c, said) => [...said].reduce((n, id) => {
  if (id === 'frog') return n - (said.has('lily') ? 0 : c.fixed ? 8 : 1)
  return n + (c.looks[id] ?? (MINOR.includes(id) ? -1 : -3))
}, 0)
// The four closest matches to the drawing. The thief only comes in if they really look like it.
export function arrest(said, c, rnd = Math.random) {
  const four = SUSPECTS.filter(s => !s.crook).map(s => ({ s, n: score(s, said) + rnd() * .5 })).sort((a, b) => b.n - a.n).slice(0, 4).map(r => r.s)
  if (c.thief && crookScore(c, said) >= c.needs) four[3] = byId[c.thief]
  for (let i = 3; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [four[i], four[j]] = [four[j], four[i]] }
  return four
}
