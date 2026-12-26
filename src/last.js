// The last case. Somebody else is the witness, and they saw you.
import { SAYS, voice } from './words.js'
import { PARTS, allOf, partOf, you, youFace } from './you.js'
import { arrest, byId } from './suspects.js'
import { doug, moss, station, bricks, lineupWall } from './scenes.js'

export function lastCase({ scene, $, stage, play, wait, pic, person, plain, finish, saved, c }) {
  const pick = a => a[Math.floor(Math.random() * a.length)].id
  const me = { own: saved ?? Object.fromEntries(PARTS.map(s => [s.id, pick(s.own)])), now: null, tries: 0, said: new Set() }
  const phrase = s => partOf(s.id, me.own[s.id]).fits[0]
  const pym = `<svg viewBox="0 20 220 380" aria-hidden="true">${person('pym', true)}</svg>`

  // 1. What you look like.
  function mirror() {
    scene('mirror', `${bricks()}<div class="glass abs" style="left:96px;top:120px"><div id="me">${youFace(me.own)}</div></div>
      <div class="panel"><h2>Monday at the station. You stop at the mirror.</h2><p>Nothing’s been stolen for a week. This is what you look like, isn’t it?</p>
      ${PARTS.map(s => `<div class="row">${s.own.map(o => `<button class="pick" data-s="${s.id}" data-o="${o.id}">${thumb(s, o, me.own)}<span>${o.name}</span></button>`).join('')}</div>`).join('')}
      <button class="go" id="go">That’s me</button></div>`, crayon)
    const mark = () => stage.querySelectorAll('.pick').forEach(b => { const on = me.own[b.dataset.s] === b.dataset.o; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on) })
    stage.querySelectorAll('.pick').forEach(b => b.onclick = () => { play('tap'); me.own[b.dataset.s] = b.dataset.o; $('#me').innerHTML = youFace(me.own); mark() })
    mark()
  }
  const zoom = { hair: '34 -40 152 152', eyes: '50 42 120 104', nose: '66 64 108 94', mouth: '56 94 112 97' }
  const thumb = (s, o, face) => youFace({ ...face, [s.id]: o.id }, zoom[s.id])

  // 2. Mrs. Pym tells Doug about it.
  function crayon() {
    me.now = { ...me.own }
    const lines = [
      { doug: 'My red crayon’s gone. I had it Friday, and now I haven’t. It’s all right, though. For once there’s another witness.' },
      { pym: 'I saw them quite clearly. In and out of this station every day for weeks, talking about people’s noses.', doug: 'That does sound suspicious.' },
      { pym: 'They were moon-faced.', id: 'moon' },
      ...PARTS.map(s => ({ pym: voice('they', SAYS[phrase(s)].say), id: phrase(s) })),
      { pym: 'And they had a chip on their shoulder.', id: 'chip' },
      { pym: 'That’s them. I’d know them anywhere.', doug: 'You’ve gone quiet. Are you feeling all right?' },
    ]
    let i = 0
    me.said = new Set()
    scene('', `${station()}
      <div class="abs" style="left:4px;top:250px;width:346px;height:452px;overflow:hidden">${doug(false)}</div>
      <div class="bubble" id="doug" style="left:26px;top:52px;width:316px;min-height:132px"></div>
      <div class="sheet" id="paper" style="left:378px;top:88px;width:460px;height:552px"></div>
      <div class="abs" id="pym" style="left:968px;top:268px;width:252px">${pym}</div>
      <div class="bubble" id="says" style="left:872px;top:84px;width:372px;min-height:92px"></div>
      <button class="go abs" id="go" style="left:378px;top:676px">Go on</button>`, () => { if (++i < lines.length) show(); else box() })
    const show = () => {
      const l = lines[i]
      if (l.id) { me.said.add(l.id); play('scratch') }
      $('#paper').innerHTML = pic(me.said, false)
      $('#doug').textContent = plain(l.doug ?? voice('they', SAYS[l.id].doug))
      $('#says').textContent = plain(l.pym ?? ''); $('#says').style.visibility = l.pym ? '' : 'hidden'; $('#pym').style.visibility = i ? '' : 'hidden'
      if (i === lines.length - 1) $('#go').textContent = 'Leave quietly'
    }
    show()
  }
  const poster = (style, cls = '') => `<div class="sheet poster ${cls}" style="${style}"><h3>WANTED</h3>${pic(me.said, false)}<small>For stealing one red crayon</small></div>`

  // 3. The lost property box.
  let slot = 0
  function box(note) {
    scene('mirror', `${bricks()}${poster('left:36px;top:66px;width:232px', 'mini')}
      <div class="glass abs" style="left:306px;top:120px"><div id="me">${youFace(me.now)}</div></div>
      <div class="panel" id="panel"></div>
      <div class="bubble say-moss" style="left:36px;top:458px;width:232px">${plain(note ?? 'We’re lining up everyone who fits. You’re here anyway, so you’re one of them. Five minutes.')}</div>`, () => line())
    tabs()
  }
  function tabs() {
    const s = PARTS[slot], changed = PARTS.filter(x => me.now[x.id] !== me.own[x.id]).length
    $('#panel').innerHTML = `<h2>There’s a box of lost property behind the door.</h2><p>Mrs. Pym knows what she said. The sergeant only knows the drawing. Don’t match either of them.</p>
      <div class="tabs">${PARTS.map((x, i) => `<button class="${i === slot ? 'here' : me.now[x.id] !== me.own[x.id] ? 'done' : ''}" data-i="${i}">${x.tab}</button>`).join('')}</div>
      <p class="quote">Mrs. Pym: “${voice('they', SAYS[phrase(s)].say)}”</p>
      <div class="row four">${allOf(s).map(o => `<button class="pick ${me.now[s.id] === o.id ? 'on' : ''}" aria-pressed="${me.now[s.id] === o.id}" data-o="${o.id}">${thumb(s, o, me.now)}<span>${me.own[s.id] === o.id ? 'Your own' : s.own.includes(o) ? 'False: ' + o.name.toLowerCase() : o.name}</span></button>`).join('')}</div>
      <button class="go" id="go">${changed ? 'Stand in line' : 'Go as you are'}</button>`
    $('#panel').querySelectorAll('.tabs button').forEach(b => b.onclick = () => { play('tap'); slot = +b.dataset.i; tabs() })
    $('#panel').querySelectorAll('.pick').forEach(b => b.onclick = () => { play('tap'); me.now[s.id] = b.dataset.o; $('#me').innerHTML = youFace(me.now); tabs() })
    $('#go').onclick = () => { play('tap'); line() }
  }

  // 4. The lineup, from the wrong side.
  async function line(at = Math.floor(Math.random() * 4)) {
    const others = arrest(me.said, c).filter(s => s.id !== 'pym').slice(0, 3), row = [...others]
    row.splice(at, 0, null)
    const worn = PARTS.map(s => ({ s, id: phrase(s), o: partOf(s.id, me.now[s.id]) }))
    const heard = worn.filter(w => w.o.fits?.includes(w.id)), seen = worn.filter(w => w.o.looks?.includes(w.id))
    scene('', `${lineupWall()}${poster('left:22px;top:70px;width:204px', 'mini')}
      ${row.map((s, i) => `<div class="sus ${s ? '' : 'me'}" style="left:${268 + i * 250}px">${s ? person(s.id) : you(me.now)}<b>${i + 1}. ${s ? s.name : 'You'}</b></div>`).join('')}
      <div class="bar"><p><b>Mrs. Pym</b>Let me see. I’ll know them when I see them.</p></div>`)
    play('flash')
    const root = $('.scene')
    const tell = (who, text, btn = '') => { $('.bar').innerHTML = `<p><b>${who}</b>${text}</p>${btn}` }
    await wait(1700); if (!root.isConnected) return
    const back = note => { me.tries++; play('hmm'); $('.me').classList.add('on'); slot = PARTS.indexOf((heard[0] ?? seen[0]).s); $('#go').onclick = () => { play('tap'); box(note) } }
    if (heard.length) {
      tell('Mrs. Pym', heard.length === 4 ? 'That’s them! They haven’t even changed!' : `Wait. ${voice('they', SAYS[heard[0].id].say)} And look, there ${heard[0].s.id === 'eyes' || heard[0].id === 'pearly' ? 'they are' : 'it is'}!`, '<button class="go" id="go">Sneeze and leave</button>')
      return back('Something in your eye? Take your time. Mrs. Pym will be here all day. She’s brought a sandwich.')
    }
    tell('Mrs. Pym', 'No. I’ve never seen any of these in my life.')
    await wait(1900); if (!root.isConnected) return
    if (seen.length) {
      tell('Sergeant Moss', `Hang on. The drawing’s got ${SAYS[seen[0].id].sarge}. And so has number ${at + 1}.`, '<button class="go" id="go">Faint and leave</button>')
      return back('Feeling better? Good. Back in line in five minutes. I’ll be going by the drawing.')
    }
    tell('Sergeant Moss', `Well, it isn’t number ${at + 1}. Nobody up to no good would go out looking like that. And the moon’s got an alibi, it was out all night.`, '<button class="go" id="go">Say nothing</button>')
    play('good'); $('#go').onclick = () => { play('tap'); ear() }
  }

  // 5. Where it was.
  function ear() {
    scene('', `${station(180)}
      <div class="abs" id="d" style="left:120px;top:190px;width:392px;height:512px;overflow:hidden">${doug(false)}</div>
      <div class="bubble" id="doug" style="left:470px;top:70px;width:520px">I don't understand it. I've looked in the drawer, the other drawer, and the sandwich.</div>
      <div class="abs" style="left:1010px;top:330px;width:204px">${you(me.now)}</div>
      <button class="go abs" id="go" style="left:560px;top:600px">Point at his ear</button>`, async () => {
      $('#d').innerHTML = doug(); play('pop'); $('#go').remove()
      $('#doug').textContent = plain('Oh. It was behind my ear. Nobody asked if it was behind my ear. They only asked if I’d seen it.')
      await wait(calmer(3200)); if (!$('#d')) return
      $('.scene').insertAdjacentHTML('beforeend', '<button class="go abs" id="go" style="left:560px;top:600px">Read all about it</button>')
      $('#go').onclick = () => { play('tap'); finish.news(result()) }
    })
  }
  const calmer = ms => ms / 2
  const result = () => ({ own: me.own, now: me.now, tries: me.tries, said: [...me.said] })

  // 6. A proper portrait, in red and everything.
  function portrait() {
    const said = new Set(['moon', ...PARTS.map(phrase)])
    scene('', `${station(180)}
      <div class="sheet" id="paper" style="left:470px;top:84px;width:440px;height:528px;transform:rotate(1.2deg)">${pic(said)}</div>
      <div class="abs" style="left:936px;top:262px;width:346px">${doug()}</div>
      <div class="abs" style="left:150px;top:262px;width:238px">${you(me.own)}</div>
      <div class="bubble low" id="doug" style="left:930px;top:66px;width:320px">Sorry about all that. I've done you a proper one, with the red. It's the image of you.</div>
      <button class="go abs" id="go" style="left:548px;top:676px">Hang it on the wall</button>`, () => finish.done(result()))
    play('scratch')
  }
  return { mirror, crayon, box, line, ear, portrait, me }
}
