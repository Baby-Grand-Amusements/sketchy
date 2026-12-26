// You, and everything in the lost property box. `fits` is what Mrs. Pym would still call you,
// `looks` is what Sergeant Moss would find in the drawing. Same 220 x 400 sheet as the suspects.
import { human, S, O, B, L, K, both } from './suspects.js'
const H = '#5a3826', SK = '#d9a37c', DK = '#c4855e'
const eye = (x, y, r = 5) => B(x, y, r, r * 1.2)
const p = (id, name, art, more = {}) => ({ id, name, art, ...more })

export const PARTS = [
  { id: 'hair', tab: 'Hair', ask: 'Your hair', own: [
    p('messy', 'All over the place', () => S('M52 110C30 74 44 34 80 38C90 14 126 14 138 34C176 32 190 74 168 110C166 92 158 82 148 78C138 88 128 74 118 82C108 72 98 88 86 80C70 80 58 94 52 110Z', H) + L('M80 38q8 10 6 22M138 34q-8 12 -4 24M110 24v18', K, 3), { fits: ['mop'] }),
    p('knot', 'Tied up', () => O(110, 22, 24, 20, H) + L('M96 22q14 -14 26 0q-4 12 -14 6', K, 3) + S('M52 98C48 56 78 40 110 40C142 40 172 56 168 98C152 70 130 64 110 64C90 64 68 70 52 98Z', H), { fits: ['bun'] }),
    p('fringe', 'Cut at home', () => S('M50 122C40 54 70 32 110 32C150 32 180 54 170 122H156V82H64V122Z', H) + L('M84 46v24M110 42v28M136 46v24', K, 3), { fits: ['bowl'] }),
  ], box: [
    p('realmop', 'A mop', () => L('M118 34L146 -34', K, 13) + L('M118 34L146 -34', '#c98a3e', 7) + [0, 1, 2, 3, 4].map(i => both(L(`M${106 - i * 9} 46C${88 - i * 11} 60 ${72 - i * 8} 80 ${70 - i * 9} ${74 + i * 16}`, K, 14) + L(`M${106 - i * 9} 46C${88 - i * 11} 60 ${72 - i * 8} 80 ${70 - i * 9} ${74 + i * 16}`, '#f3efe2', 8))).join('') + S('M76 34H144L150 54H70Z', '#d9533f'), { looks: ['mop'] }),
    p('burger', 'A burger', () => S('M52 60H168V74C168 82 52 82 52 74Z', '#e4a94f') + S('M46 46H174V62H46Z', '#8a4a2c') + S('M46 40q16 14 32 0q16 14 32 0q16 14 32 0q16 14 32 0v8H46Z', '#7fb068', 3) + S('M50 40C46 -8 174 -8 170 40Z', '#e4a94f') + L('M84 14l6 3M108 8h7M134 14l-5 4M100 24l6 2M124 26l6 -2', '#fff', 4), { looks: ['bun'] }),
    p('mixing', 'A mixing bowl', () => S('M56 72C54 2 166 2 164 72Z', '#e9eee6') + S('M57 54C58 44 60 38 63 32H157C160 38 162 44 163 54Z', '#5f8fc4', 3) + S('M46 66H174V80H46Z', '#e9eee6') + S('M86 20H134V10H86Z', '#e9eee6'), { looks: ['bowl'] }),
    p('curls', 'A curly wig', () => [[52, 108], [46, 84], [54, 58], [72, 38], [96, 26], [124, 26], [148, 38], [166, 58], [174, 84], [168, 108], [76, 60], [98, 50], [122, 50], [144, 60]].map(([x, y]) => O(x, y, 18, 17, '#e88a3a')).join(''), { fits: ['mop'] }),
    p('cone', 'A traffic cone', () => S('M78 62L102 -30H118L142 62Z', '#e8743a') + S('M88 24H132L138 44H82Z', '#fff', 3) + S('M54 58H166V74H54Z', '#e8743a')),
  ] },
  { id: 'eyes', tab: 'Eyes', ask: 'Your eyes', own: [
    p('specs', 'Glasses', () => both(`<rect x="64" y="80" width="38" height="32" rx="9" fill="#fff" stroke="${K}" stroke-width="5"/>` + eye(86, 97)) + L('M102 92h16'), { fits: ['foureyes'] }),
    p('wide', 'Very awake', () => both(O(86, 96, 19, 20, '#fff') + eye(88, 97, 6) + L('M72 68q12 -8 26 -2', H, 5)), { fits: ['saucers'] }),
    p('small', 'Small and dark', () => both(eye(90, 97, 4) + L('M78 80h22', H, 5)), { fits: ['beady'] }),
  ], box: [
    p('joke', 'Joke-shop eyes', () => both(O(86, 82, 20, 13, '#fff') + O(86, 110, 20, 13, '#fff') + eye(88, 82) + eye(88, 110)), { looks: ['foureyes'] }),
    p('cups', 'Two cups of tea', () => both(O(82, 97, 27, 23, '#fff') + O(82, 97, 16, 14, '#fff', 3) + B(82, 97, 11, 9, '#a8683c')), { looks: ['saucers'] }),
    p('beads', 'Two black beads', () => both(B(86, 96, 20, 20) + B(79, 89, 5, 6, '#fff')) + L('M100 96h20'), { looks: ['beady'] }),
    p('goggles', 'Swimming goggles', () => L('M52 92H168', '#d9533f', 9) + both(O(84, 96, 24, 21, '#bfe3ee', 6) + eye(87, 97, 6)) + L('M106 94h8', K, 6), { fits: ['foureyes', 'saucers'] }),
    p('patch', 'An eye patch', () => L('M56 70L166 106', K, 5) + eye(134, 97) + S('M68 82H108C108 112 98 118 88 118C76 118 68 108 68 82Z', K)),
  ] },
  { id: 'nose', tab: 'Nose', ask: 'Your nose', own: [
    p('dot', 'Small and round', () => O(110, 116, 10, 9, DK), { fits: ['button'] }),
    p('turned', 'Turned up', () => S('M103 98C106 112 98 120 104 126C114 132 132 124 138 108C128 114 118 112 117 100', DK), { fits: ['ski'] }),
    p('big', 'Plenty of it', () => O(110, 114, 21, 18, DK) + L('M100 108q2 -6 8 -6', '#fff', 3), { fits: ['bulbous'] }),
  ], box: [
    p('coat', 'A coat button', () => O(110, 114, 18, 18, '#5f8fc4') + O(110, 114, 12, 12, '#5f8fc4', 2) + [[105, 109], [115, 109], [105, 119], [115, 119]].map(([x, y]) => B(x, y, 2.6)).join(''), { looks: ['button'] }),
    p('slope', 'A toy ski slope', () => S('M100 96C98 118 108 130 128 126C146 122 158 112 164 102L160 96C144 108 122 110 118 96Z', '#fff') + L('M140 96l18 -9M150 90l-4 -10l8 -7', K, 3) + B(157, 68, 5, 5, '#d9533f'), { looks: ['ski'] }),
    p('bulb', 'A light bulb', () => S('M100 92H120V104H100Z', '#c9ced6') + O(110, 122, 18, 19, '#f7e08a') + L('M104 120l4 6l4 -6l4 6', '#d9a93c', 3) + L('M82 122h-8M138 122h8M90 140l-6 5M130 140l6 5', '#f0b63c', 4), { looks: ['bulbous'] }),
    p('clown', 'A clown nose', () => O(110, 114, 19, 18, '#e5483a') + B(103, 107, 4, 4, '#fff'), { fits: ['button', 'bulbous'] }),
    p('carrot', 'A carrot', () => S('M103 102C118 98 152 112 176 122C150 128 118 132 104 126C98 120 98 108 103 102Z', '#e88a3a') + L('M122 104v8M140 118v7', K, 3)),
  ] },
  { id: 'mouth', tab: 'Mouth', ask: 'Your mouth', own: [
    p('grin', 'A big smile', () => S('M82 136C98 142 122 142 138 136C136 160 84 160 82 136Z', '#fff') + L('M96 141v13M110 142v15M124 141v13', K, 2), { fits: ['pearly'] }),
    p('pout', 'A good pout', () => S('M90 146C98 134 104 134 110 139C116 134 122 134 130 146C122 160 98 160 90 146Z', '#c9566a') + L('M92 146q18 5 36 0', K, 3), { fits: ['trout'] }),
    p('flat', 'Not saying', () => L('M90 146H130', K, 5), { fits: ['stiff'] }),
  ], box: [
    p('pearls', 'A string of pearls', () => [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => O(78 + i * 8, 138 + Math.sin(i / 8 * 3.14) * 14, 6, 6, '#fff', 3)).join(''), { looks: ['pearly'] }),
    p('fish', 'A trout', () => S('M66 144C86 124 124 126 144 142L166 130V160L144 148C124 164 86 162 66 144Z', '#8fa7b8') + B(80, 141, 3, 3) + [[100, 140], [114, 148], [126, 140]].map(([x, y]) => B(x, y, 3, 3, '#d9533f')).join(''), { looks: ['trout'] }),
    p('plank', 'A piece of wood', () => S('M70 134H150V154H70Z', '#c98a3e') + L('M80 141h30M118 147h22', '#8a5a34', 3) + B(76, 144, 2, 2) + B(144, 144, 2, 2), { looks: ['stiff'] }),
    p('teeth', 'False teeth', () => S('M76 132C94 126 126 126 144 132V158C126 166 94 166 76 158Z', '#e88a92') + S('M82 138H138V153H82Z', '#fff', 3) + L('M82 145.500H138M96 138v15M110 138v15M124 138v15', K, 2), { fits: ['pearly'] }),
    p('tache', 'A false mustache', () => S('M110 132C96 124 74 128 62 146C80 148 100 148 110 142C120 148 140 148 158 146C146 128 124 124 110 132Z', K) + L('M100 156q10 4 20 0', K, 4)),
  ] },
]
export const allOf = s => [...s.own, ...s.box]
export const partOf = (slot, id) => allOf(PARTS.find(s => s.id === slot)).find(x => x.id === id)
const head = f => both(O(54, 104, 12, 16, SK)) + O(110, 104, 57, 62, SK) + both(B(74, 128, 10, 7, '#e58f73')) + partOf('eyes', f.eyes).art() + partOf('mouth', f.mouth).art() + partOf('nose', f.nose).art() + partOf('hair', f.hair).art()
export const youFace = (f, vb = '28 -44 164 224') => `<svg viewBox="${vb}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${head(f)}</svg>`
export const you = f => `<svg viewBox="0 -44 220 444" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${human({ top: '#7d6bb0', legs: '#4b5a78', skin: SK, shoes: '#d9533f' })}${head(f)}</svg>`
