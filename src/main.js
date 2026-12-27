import '@fontsource/gaegu/latin-700.css'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource/abril-fatface/latin-400.css'
import '@fontsource/old-standard-tt/latin-400.css'
import '@fontsource/old-standard-tt/latin-700.css'
import './style.css'
import { SAYS, combosIn, sergeantReads, voice } from './words.js'
import { CASES } from './cases.js'
import { sketch, PENCIL_DEFS } from './draw.js'
import { arrest, picture, byId } from './suspects.js'
import { doug, moss, station, bricks, lineupWall, faces } from './scenes.js'
import { lastCase } from './last.js'
import { you } from './you.js'
import { play, toggle } from './sound.js'

const stage = document.getElementById('stage')
document.body.insertAdjacentHTML('afterbegin', PENCIL_DEFS)
// Not innerWidth: on a phone it grows to take in the stage, which is still full size when this first runs.
const { documentElement: page } = document
const fit = () => { const k = Math.min(page.clientWidth / 1280, page.clientHeight / 800); stage.style.transform = `scale(${k}) translate(-50%, -50%)` }
addEventListener('resize', fit); fit()

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const quick = location.hash === '#debug' ? .05 : 1
const wait = ms => new Promise(r => setTimeout(r, ms * quick))
const $ = s => stage.querySelector(s)
const pic = (said, red = true) => `<svg viewBox="0 0 400 480" role="img" aria-label="Doug’s drawing">${sketch(said, combosIn(said), red)}</svg>`
const person = (id, bare) => bare ? picture(id) : `<svg viewBox="0 0 220 400" aria-hidden="true">${picture(id, game?.night ?? 0)}</svg>`
const small = s => s.replace(/^(A|The|Somebody’s|Some|Five|About) /, m => m.toLowerCase())
const plain = s => s.replace(/[‘’]/g, "'") // Gaegu's curly quotes come with a big gap
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1)

// The pencil lines never quite hold still.
if (!calm) { let n = 0; setInterval(() => document.getElementById('boil').setAttribute('seed', [3, 8, 14][n++ % 3]), 320) }

let game, primary, sound = true, titleTimer
const fresh = c => ({ c, night: 0, said: new Set(c.fixed), seen: new Set(), slot: 0, wrong: [], four: [] })
const fill = t => t.replace('{thing}', game.c.thing).replace('{Thing}', game.c.thing[0].toUpperCase() + game.c.thing.slice(1)).replace('{thing}', game.c.thing)
const say3 = t => voice(game.c.voice ?? 'he', t)

// Finished cases are remembered, drawings and all.
const KEY = 'sketchy'
let done = {}
try { done = JSON.parse(localStorage.getItem(KEY)) ?? {} } catch { /* private window: it just won't remember */ }
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(done)) } catch { /* same */ } }
const next = () => CASES.find(c => !done[c.n])
function start(c) {
  game = fresh(c)
  if (!c.last) return sighting()
  game.last = lastCase({ scene, $, stage, play, wait, pic, person, plain, saved: done[c.n]?.own, c, finish: { news: lastNews, done: r => { done[c.n] = r; keep(); wall() } } })
  game.last.mirror()
}

function scene(cls, html, go) {
  clearInterval(titleTimer)
  stage.innerHTML = `<div class="scene ${cls}">${html}<button class="mute">${sound ? 'Sound on' : 'Sound off'}</button></div>`
  $('.mute').onclick = e => { sound = toggle(); e.target.textContent = sound ? 'Sound on' : 'Sound off' }
  primary = go
  const b = $('#go'); if (b && go) b.onclick = () => { play('tap'); go() }
}
addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.tagName !== 'BUTTON' && $('#go')) $('#go').click()
  const n = +e.key; if (n) stage.querySelectorAll('.say, .sus')[n - 1]?.click()
})

function title() {
  const odd = [['egghead', 'beehive', 'saucers', 'runny', 'jug', 'handlebar'], ['long', 'widow', 'puppy', 'bulbous', 'corn', 'goatee'], ['baby', 'coot', 'eagle', 'button', 'burning', 'five'], ['chiseled', 'bowl', 'almond', 'hooked', 'cauli', 'walrus', 'chip']]
  let i = 0
  scene('title', `${station(180)}
    <h1>Sketchy</h1><p>You saw who did it. Doug will draw exactly what you say.</p>
    ${CASES.some(c => done[c.n]) ? `<div class="old"><b>Closed cases</b>${CASES.filter(c => done[c.n]).map(c => `<button data-n="${c.n}">${c.n}. ${c.name}</button>`).join('')}</div>` : ''}
    <div class="sheet" id="paper" style="left:560px;top:84px;width:440px;height:528px;transform:rotate(1.2deg)"></div>
    <div class="abs" style="left:936px;top:262px;width:346px">${doug()}</div>
    <button class="go abs" id="go" style="left:80px;top:408px">${!next() ? 'See the wall' : next().n > 1 ? `Case ${next().n}: ${next().name}` : 'Be a witness'}</button>`, () => next() ? start(next()) : wall())
  stage.querySelectorAll('.old button').forEach(b => b.onclick = () => { play('tap'); start(CASES[b.dataset.n - 1]) })
  const show = () => { $('#paper').innerHTML = pic(new Set(odd[i++ % odd.length])) }
  show(); titleTimer = setInterval(show, 3200)
}

async function sighting() {
  const c = game.c, n = Math.min(game.night, 5)
  scene('dark', `${c.scene(n)}<div class="card">${game.night ? '' : `<b>Case ${c.n}: ${c.name}</b>`}<div>${c.nights[n][0]}</div><button class="go" id="go">Keep walking</button></div>`, async () => {
    const root = $('.dark'), thief = $('.thief')
    $('.card').remove(); primary = null
    await wait(500); thief.classList.add('out'); play('feet'); stage.querySelectorAll(`.part${n}`).forEach(e => e.remove())
    await wait(1500); play('buzz')
    for (const ms of [70, 120, 60, 200]) { root.classList.toggle('lit'); await wait(ms) }
    root.classList.add('lit'); await wait(3200)
    root.classList.remove('lit'); play('pop'); await wait(350)
    thief.classList.add('away'); play('feet'); await wait(1100)
    root.insertAdjacentHTML('beforeend', `<div class="card"><div>${c.nights[n][1]} ${game.night ? '' : c.seen}</div><button class="go" id="go">Tell the police</button></div>`)
    $('#go').onclick = () => { play('tap'); game.slot = 0; interview() }
  })
}

const HAND = `<svg viewBox="0 0 120 120"><g stroke="#2a2632" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M6 8L20 12L92 84L78 98L8 24Z" fill="#f0b63c"/><path d="M6 8L20 12L8 24Z" fill="#fbf9f2"/><path d="M52 56C70 40 90 46 104 64L120 84V120H92C70 112 52 92 52 56Z" fill="#f0c3a0"/><path d="M56 70L74 64M62 84L80 74" fill="none"/></g></svg>`
function interview() {
  const hello = game.night ? game.c.again : game.c.hello
  scene('', `${station()}
    <div class="abs" style="left:4px;top:250px;width:346px;height:452px;overflow:hidden">${doug()}</div>
    <div class="bubble" id="doug" style="left:26px;top:52px;width:316px;min-height:132px">${plain(hello)}</div>
    <div class="sheet" id="paper" style="left:378px;top:88px;width:460px;height:552px">${pic(game.said)}</div>
    <div id="hand" style="left:560px;top:330px">${HAND}</div>
    <div class="ask" id="ask"></div>`)
  ask()
}
const answered = s => game.seen.has(s.id)
function ask() {
  const SLOTS = game.c.slots
  const s = SLOTS[game.slot], has = s.says.some(p => game.said.has(p.id))
  const left = SLOTS.findIndex((x, i) => i > game.slot && !answered(x)), any = left < 0 ? SLOTS.findIndex(x => !answered(x)) : left
  const next = any >= 0 && any !== game.slot ? any : -1
  const ready = SLOTS.every(answered)
  $('#ask').innerHTML = `<div class="tabs">${SLOTS.map((x, i) => `<button class="${i === game.slot ? 'here' : answered(x) ? 'done' : ''}" data-i="${i}">${x.tab}</button>`).join('')}</div>
    <h2>${say3(s.ask)}</h2><div class="${s.many ? 'many' : ''}">${s.says.map(p => `<button class="say ${game.said.has(p.id) ? 'on' : ''}" data-id="${p.id}" aria-pressed="${game.said.has(p.id)}">“${say3(p.say)}”</button>`).join('')}
    <button class="say skip ${answered(s) && !has ? 'on' : ''}" data-id="">${s.many ? 'That’s everything.' : 'I didn’t notice.'}</button></div>
    ${ready && game.said.size ? `<button class="go" id="go">${say3('That’s him')}</button>` : answered(s) && next >= 0 ? `<button class="go plain" id="go">Next: ${SLOTS[next].tab.toLowerCase()}</button>` : ''}`
  stage.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { play('tap'); game.slot = +b.dataset.i; ask() })
  stage.querySelectorAll('.say').forEach(b => b.onclick = () => say(s, b.dataset.id))
  if ($('#go')) $('#go').onclick = () => { play('tap'); if (ready) poster(); else { game.slot = next; ask() } }
}
let drawing = 0
async function say(s, id) {
  const before = new Set(combosIn(game.said).map(c => c.id)), mine = s.says.map(p => p.id).filter(x => game.said.has(x))
  game.seen.add(s.id)
  let line = say3(SAYS[id]?.doug ?? s.skip), added = [], removed = false
  if (!id) { mine.forEach(x => game.said.delete(x)); removed = mine.length > 0; if (s.many && removed) line = 'Rubbed those out. There’ll be a smudge.' }
  else if (game.said.has(id)) { game.said.delete(id); removed = true; line = 'Rubbed out. There’ll be a smudge.'; if (!mine.length) game.seen.delete(s.id) }
  else {
    if (s.many) { if (mine.length >= s.many) { game.said.delete(mine[0]); removed = true } } else mine.forEach(x => game.said.delete(x))
    game.said.add(id); added.push(id)
  }
  const fresh = combosIn(game.said).filter(c => !before.has(c.id))
  if (fresh.length) { line = say3(fresh[0].doug); added.push(...fresh.map(c => c.id)) }
  $('#paper').innerHTML = pic(game.said); $('#doug').textContent = plain(line); ask()
  const turn = ++drawing
  if (added.length) {
    play('scratch'); if (fresh.length) play('combo')
    if (!calm) for (const a of added) $(`#paper [data-part="${a}"]`)?.querySelectorAll('*').forEach(e => { if (e.pathLength && !e.hasAttribute('stroke-dasharray')) { e.setAttribute('pathLength', 1); e.parentNode.classList.add('new') } })
    const part = $(`#paper [data-part="${id}"]`), hand = $('#hand')
    if (part && !calm) { const b = part.getBBox(); hand.style.left = 378 + (b.x + b.width / 2) * 1.15 + 'px'; hand.style.top = 88 + (b.y + b.height / 2) * 1.15 + 'px'; hand.classList.add('busy') }
    await wait(1000)
    if (turn !== drawing) return
    $('#hand')?.classList.remove('busy')
    stage.querySelectorAll('#paper .new').forEach(g => { g.classList.remove('new'); g.querySelectorAll('[pathLength]').forEach(e => e.removeAttribute('pathLength')) })
  } else if (removed) play('rub')
}

const wanted = (style, cls = '') => `<div class="sheet poster ${cls}" style="${style}"><h3>WANTED</h3>${pic(game.said)}<small>For stealing ${game.c.stolen[Math.min(game.night, 5)]}</small></div>`
function poster() {
  scene('', `${bricks()}${wanted('left:640px;top:38px;width:470px', 'slap')}
    <div class="abs" style="left:60px;top:300px;width:330px;height:402px;overflow:hidden">${moss()}</div>
    <div class="bubble" style="left:60px;top:70px;width:500px;font-size:29px">${plain(say3(sergeantReads(game.said)))}</div>
    <button class="go abs" id="go" style="left:64px;top:722px">Round them up</button>`, () => { game.four = arrest(game.said, game.c); lineup() })
  setTimeout(() => play('stamp'), 200)
}

function lineup() {
  let picked
  scene('', `${lineupWall()}${wanted('left:22px;top:70px;width:204px;zoom:1', 'mini')}
    ${game.four.map((s, i) => `<button class="sus" style="left:${268 + i * 250}px" data-i="${i}">${person(s.id)}<b>${i + 1}. ${s.name}</b></button>`).join('')}
    <div class="bar"><p><b>Sergeant Moss</b>Four arrests before lunch, all of them the image of your drawing. Which one did you see?</p><button class="go plain" id="none">None of them</button></div>`)
  play('flash')
  stage.querySelectorAll('.sus').forEach(b => b.onclick = () => {
    play('tap'); picked = game.four[b.dataset.i]
    stage.querySelectorAll('.sus').forEach(x => x.classList.toggle('on', x === b))
    $('.bar').innerHTML = `<p><b>${picked.name}</b>${fill(picked.line)}</p><button class="go" id="go">That’s the one</button><button class="go plain" id="none">None of them</button>`
    $('#go').onclick = () => { play('stamp'); news(picked) }
    $('#none').onclick = () => { play('stamp'); news() }
  })
  $('#none').onclick = () => { play('stamp'); news() }
}

function news(s) {
  const c = game.c, day = c.days[Math.min(game.night, 5)], there = game.four.some(x => x.id === c.thief), won = s?.id === c.thief
  if (s && !won) game.wrong.push(s.name)
  const others = list(game.four.map(x => small(x.name)))
  const story = won ? c.win
    : s ? { ...s, body: fill(s.body), p2: there ? c.aside : c.still }
      : there ? { head: 'WITNESS LOOKS THIEF IN EYE, SHRUGS', sub: c.shrug, body: `All four suspects were released on ${day === 'Another day' || day === 'Some other day' || day === 'A later day' ? 'the usual terms' : day} after the only witness could not place any of them. ${c.walks}`, p2: 'Police would like to stress that the drawing was a good one.' }
        : { head: 'FOUR FREED WITHOUT CHARGE', sub: 'Police sorry for ‘any inconvenience, or stabling’', body: `The witness was certain it was none of them. Apologies have been sent to ${others}.`, p2: 'Sketch artist Doug Fenn stands by his work. “I drew what I was told,” he said. “I always do.”' }
  scene('desk', `<article class="news"><div class="mast">The Tickham Times</div><div class="date"><span>${day}</span><span>${won ? c.won : c.time}</span><span>Price: go on, then</span></div>
    <h2>${story.head}</h2><h4>${story.sub}</h4>
    <div class="cols"><figure class="photo"><div>${person(s?.id ?? (there ? c.thief : game.four[0].id))}</div>${s ? s.name + ', yesterday' : there ? c.gone : 'One of those released'}</figure>
    <div><p class="p1">${story.body}</p><p style="margin-top:10px">${story.p2}</p></div>
    <aside><figure><div style="height:216px;background:#fbf9f2">${pic(game.said)}</div>The police drawing</figure><b>Weather</b>Some, later.<b>Lost</b>One spoon. See Doug.</aside></div></article>
    <button class="go abs" id="go" style="right:150px;bottom:16px">${won ? 'Close the case' : 'That night'}</button>`, () => { if (won) theEnd(); else { game.night++; sighting() } })
  play('paper'); setTimeout(() => play(won ? 'good' : 'hmm'), 450)
}

function theEnd() {
  const c = game.c, n = game.night + 1, w = [...new Set(game.wrong)].map(small), after = CASES[c.n]
  done[c.n] = { said: [...game.said], nights: n, wrong: w }; keep()
  scene('end', `<h2>Case closed</h2>
    <div class="note">${say3(n === 1 ? 'You got him on the first night. Doug says it was all in the shading.' : `You got him in ${n} nights.`)}${w.length ? ` Wrongly accused along the way: ${list(w)}.` : ''}<br><br>${c.close}</div>
    <div class="pair" style="left:556px"><div>${faces[c.thief]()}</div><p>What you saw</p></div>
    <div class="pair" style="left:900px"><div style="background:var(--paper)">${pic(game.said)}</div><p>What Doug drew</p></div>
    <button class="go abs" id="go" style="left:74px;top:566px">Case ${after.n}: ${after.name}</button><button class="go plain abs" id="home" style="left:74px;top:646px">Back to the station</button>`, () => start(after))
  $('#home').onclick = () => { play('tap'); title() }
}

function lastNews(r) {
  scene('desk', `<article class="news"><div class="mast">The Tickham Times</div><div class="date"><span>Tuesday</span><span>Crayons: all present</span><span>Price: go on, then</span></div>
    <h2>CRAYON WAS BEHIND EAR</h2><h4>‘The other ear,’ says Doug Fenn, who had checked the first one</h4>
    <div class="cols"><figure class="photo"><div>${you(r.now)}</div>Unknown passer-by, no longer wanted</figure>
    <div><p class="p1">Every officer in Lower Tickham had been looking for the crayon since Friday, several of them directly at it. It was pointed out in the end by a passer-by nobody recognized, and whom nobody would like to meet again after dark.</p><p style="margin-top:10px">Mrs. Pym says she stands by her description. “It was very like somebody,” she told us.</p></div>
    <aside><figure><div style="height:216px;background:#fbf9f2">${pic(new Set(r.said), false)}</div>The police drawing</figure><b>Weather</b>Some, as promised.<b>Found</b>One spoon. Doug had that, too.</aside></div></article>
    <button class="go abs" id="go" style="right:150px;bottom:16px">Say goodbye to Doug</button>`, () => game.last.portrait())
  play('paper'); setTimeout(() => play('good'), 450)
}

// Every drawing Doug did for you, on the station wall.
function wall() {
  const mine = done[4]
  scene('wall', `${bricks()}<h2>Lower Tickham is safe</h2>
    ${CASES.map((c, i) => { const d = done[c.n]; return d ? `<button class="sheet frame" data-n="${c.n}" style="left:${62 + i * 298}px;transform:rotate(${[-1.6, 1.2, -.8, 1.500][i]}deg)">${pic(new Set(c.last ? d.said.filter(x => x !== 'chip') : d.said))}<b>${c.last ? 'You' : byId[c.thief].name === 'A small man in a coat' ? 'The owl' : byId[c.thief].name}</b><small>${c.last ? (d.tries ? `Nearly arrested ${d.tries === 1 ? 'once' : d.tries === 2 ? 'twice' : d.tries + ' times'}` : 'Never even suspected') : d.nights === 1 ? 'Caught on the first night' : `Caught in ${d.nights} nights`}</small></button>` : '' }).join('')}
    <p>${(() => { const w = [...new Set(CASES.flatMap(c => done[c.n]?.wrong ?? []))]; return w.length ? `With apologies to ${list(w)}.` : 'Nobody was wrongly arrested, which the sergeant says is a first.' })()} Pick a drawing to do that case again.</p>
    <button class="go abs" id="go" style="left:62px;top:716px">Back to the station</button>`, title)
  stage.querySelectorAll('.frame').forEach(b => b.onclick = () => { play('tap'); start(CASES[b.dataset.n - 1]) })
}

if (location.hash === '#debug') window.__sk = { get game() { return game }, get done() { return done }, CASES, start: n => start(CASES[n - 1]), set(n, ids) { game = { ...fresh(CASES[n - 1]), said: new Set([...(CASES[n - 1].fixed ?? []), ...ids]), seen: new Set(CASES[n - 1].slots.map(s => s.id)) } }, sighting, interview, poster, lineup: ids => { game.four = ids ? ids.map(i => byId[i]) : arrest(game.said, game.c); lineup() }, news: id => news(byId[id]), theEnd, title, wall }
title()
