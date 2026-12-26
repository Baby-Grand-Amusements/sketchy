// Every sound is made here. Nothing plays until the first click.
let ac, out, on = true
const start = () => { if (!ac) { ac = new AudioContext(); out = ac.createGain(); out.gain.value = .5; out.connect(ac.destination) } if (ac.state === 'suspended') ac.resume(); return on }
export const toggle = () => { on = !on; return on }
const noise = (t, dur, freq, q, vol, type = 'bandpass') => {
  const b = ac.createBuffer(1, ac.sampleRate * dur, ac.sampleRate), d = b.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain()
  s.buffer = b; f.type = type; f.frequency.value = freq; f.Q.value = q
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * .3); g.gain.linearRampToValueAtTime(0, t + dur)
  s.connect(f).connect(g).connect(out); s.start(t)
}
const tone = (t, freq, dur, vol, type = 'sine', to = freq) => {
  const o = ac.createOscillator(), g = ac.createGain()
  o.type = type; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(to, t + dur)
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur)
  o.connect(g).connect(out); o.start(t); o.stop(t + dur)
}
const S = {
  scratch: t => { for (let i = 0; i < 7; i++) noise(t + i * .12 + Math.random() * .03, .09, 2600 + Math.random() * 1600, 1.4, .22) },
  rub: t => { for (let i = 0; i < 4; i++) noise(t + i * .09, .08, 700, 1, .2) },
  tap: t => tone(t, 320, .06, .18, 'triangle', 220),
  stamp: t => { tone(t, 120, .16, .6, 'sine', 50); noise(t, .08, 500, .7, .4) },
  buzz: t => { [0, .13, .2, .42].forEach(d => tone(t + d, 110, .08, .12, 'sawtooth')) },
  pop: t => { noise(t, .06, 3000, .6, .5); tone(t, 500, .1, .2, 'square', 90) },
  feet: t => { for (let i = 0; i < 7; i++) tone(t + i * .15, 160 - i * 6, .06, .3 - i * .035, 'triangle', 70) },
  flash: t => { noise(t, .2, 5000, .5, .35, 'highpass'); tone(t, 2200, .3, .05, 'sine', 3400) },
  paper: t => { noise(t, .25, 1800, .5, .3); noise(t + .18, .18, 2600, .6, .2) },
  good: t => [392, 494, 587, 784].forEach((f, i) => tone(t + i * .13, f, .5, .2, 'triangle')),
  hmm: t => { tone(t, 220, .25, .16, 'triangle', 196); tone(t + .26, 175, .45, .16, 'triangle', 165) },
  combo: t => [659, 880, 1109].forEach((f, i) => tone(t + .75 + i * .08, f, .22, .12, 'triangle')),
}
export const play = n => { if (start()) S[n](ac.currentTime + .01) }
