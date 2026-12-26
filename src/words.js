// Everything you can say to Doug, what he says back, and how the sergeant reads the result out.
// `sarge` is a noun for heads ("an egg") and a "with ..." phrase for everything else.
export const SLOTS = [
  { id: 'head', tab: 'Head', ask: 'Start with the head. What sort was it?', skip: 'No head. Unusual, but I don’t judge.', says: [
    { id: 'egghead', say: 'He was a bit of an egghead.', doug: 'An egg. Soft-boiled, by the look of him.', sarge: 'an egg' },
    { id: 'long', say: 'He had a long face.', doug: 'Oh, I love doing these. Is he fast?', sarge: 'a horse' },
    { id: 'baby', say: 'He was baby-faced.', doug: 'Stealing, at that age. Where are the parents?', sarge: 'a baby' },
    { id: 'chiseled', say: 'He had chiseled features.', doug: 'I’ve left the chisel in. It looked load-bearing.', sarge: 'a statue' },
  ] },
  { id: 'hair', tab: 'Hair', ask: 'And what was going on up top?', skip: 'Nothing up top. Got it.', says: [
    { id: 'bowl', say: 'He had a bowl cut.', doug: 'Mixing bowl. Two-liter, I’d say.', sarge: 'a mixing bowl on top' },
    { id: 'coot', say: 'He was bald as a coot.', doug: 'There’s the coot. I don’t know what you mean by bald, they’re covered in feathers.', sarge: 'a bird sitting on him' },
    { id: 'beehive', say: 'He had a beehive.', doug: 'Brave man. That’d make anyone run.', sarge: 'bees' },
    { id: 'widow', say: 'He had a widow’s peak.', doug: 'She’s got a lovely view from up there, at least.', sarge: 'a widow standing on a mountain' },
  ] },
  { id: 'eyes', tab: 'Eyes', ask: 'Tell me about the eyes.', skip: 'No eyes. So he won’t have seen you either.', says: [
    { id: 'saucers', say: 'He had eyes like saucers.', doug: 'I’ve put tea in. You didn’t say not to.', sarge: 'a cup of tea for each eye' },
    { id: 'eagle', say: 'He was eagle-eyed.', doug: 'Ooh. He can see my lunch from there.', sarge: 'the eyes of an eagle' },
    { id: 'almond', say: 'His eyes were almond-shaped.', doug: 'May contain nuts. I’ll write that on the back.', sarge: 'nuts where the eyes go' },
    { id: 'puppy', say: 'He had puppy-dog eyes.', doug: 'Two puppies. This is the best day I’ve had in years.', sarge: 'two puppies looking out of him' },
  ] },
  { id: 'nose', tab: 'Nose', ask: 'What was the nose doing?', skip: 'No nose. I won’t make the joke.', says: [
    { id: 'button', say: 'He had a button nose.', doug: 'Four holes. It’s off a good coat, that.', sarge: 'a coat button for a nose' },
    { id: 'hooked', say: 'He had a hooked nose.', doug: 'Brass. I’ve hung my scarf on it.', sarge: 'somewhere to hang your scarf' },
    { id: 'runny', say: 'His nose was running.', doug: 'Good pace on it, too. It’ll be miles away by now.', sarge: 'a nose that may have left without him' },
    { id: 'bulbous', say: 'He had a bulbous nose.', doug: 'Sixty watt.', sarge: 'a nose that’s been left on' },
  ] },
  { id: 'ears', tab: 'Ears', ask: 'Did he have ears at all?', skip: 'No ears. Then no use shouting after him.', says: [
    { id: 'jug', say: 'He had jug ears.', doug: 'One’s milk, one’s cream. Don’t ask me which.', sarge: 'ears you could pour from' },
    { id: 'cauli', say: 'He had cauliflower ears.', doug: 'Do you know, I’m quite hungry.', sarge: 'vegetables on both sides' },
    { id: 'corn', say: 'He was all ears.', doug: 'Two ears. Of corn. That’s all of them.', sarge: 'ears, the corn kind' },
    { id: 'burning', say: 'His ears were burning.', doug: 'I got to use the red crayon! Should we have called someone?', sarge: 'both ears on fire' },
  ] },
  { id: 'whiskers', tab: 'Whiskers', ask: 'Any whiskers?', skip: 'Clean shaven. Or eleven.', says: [
    { id: 'handlebar', say: 'He had a handlebar mustache.', doug: 'With a bell. Safety first.', sarge: 'handlebars, and a bell' },
    { id: 'walrus', say: 'He had a walrus mustache.', doug: 'He won’t sit still, but I think I’ve got him.', sarge: 'a walrus on his lip' },
    { id: 'goatee', say: 'He had a goatee.', doug: 'She’s only little. She’s holding on by the horns.', sarge: 'a small goat hanging off the chin' },
    { id: 'chops', say: 'He had mutton chops.', doug: 'Medium rare. I did say I was hungry.', sarge: 'a chop on each cheek' },
  ] },
  { id: 'mouth', tab: 'Mouth', ask: 'What about the mouth?', skip: 'No mouth. He’ll be hard to interview.', says: [
    { id: 'trout', say: 'He had a bit of a trout pout.', doug: 'River trout. Good size. Put up a fight.', sarge: 'a trout' },
    { id: 'silver', say: 'He was silver-tongued.', doug: 'That’s a dessert spoon, if anyone’s counting them.', sarge: 'a spoon for a tongue' },
    { id: 'pearly', say: 'He showed his pearly whites.', doug: 'Real ones, too. That’ll be a different crime.', sarge: 'somebody’s good necklace for teeth' },
    { id: 'stiff', say: 'He kept a stiff upper lip.', doug: 'Pine. I’ve checked it with a level.', sarge: 'a plank for a lip' },
  ] },
  { id: 'extra', tab: 'Anything else', many: 3, ask: 'Anything else? You can have up to three.', skip: 'Right you are.', says: [
    { id: 'caterpillar', say: 'His eyebrows were like caterpillars.', doug: 'They’ll be butterflies by the trial.', sarge: 'caterpillars above the eyes' },
    { id: 'crowsfeet', say: 'He had crow’s feet.', doug: 'Just the feet. I didn’t ask about the rest of the crow.', sarge: 'bird feet on his face' },
    { id: 'bags', say: 'He had bags under his eyes.', doug: 'Matching set. He’s planning a trip.', sarge: 'luggage' },
    { id: 'five', say: 'He had a five o’clock shadow.', doug: 'It’s a nice clock. Lovely long shadow, that time of day.', sarge: 'a clock on his chin' },
    { id: 'chip', say: 'He had a chip on his shoulder.', doug: 'Just the one? People usually want a few.', sarge: 'a chip on his shoulder, salted' },
    { id: 'frog', say: 'He had a frog in his throat.', doug: 'She seems happy enough.', sarge: 'a frog' },
  ] },
]

// Phrases that turn up from the second case on. Everything is written as "he"; `voice` changes it.
const MORE = [
  { slot: 'head', id: 'pie', say: 'He was pie-faced.', doug: 'Steak and kidney. I’ve let the steam out.', sarge: 'a pie' },
  { slot: 'head', id: 'moon', say: 'He was moon-faced.', doug: 'It’s only a crescent tonight, so I’ve done a crescent.', sarge: 'the moon' },
  { slot: 'head', id: 'thunder', say: 'He had a face like thunder.', doug: 'Cover the biscuits, it’s about to come down.', sarge: 'some weather' },
  { slot: 'head', id: 'heart', say: 'He had a heart-shaped face.', doug: 'Arrow and everything. Did he mention me?', sarge: 'a valentine' },
  { slot: 'hair', id: 'bun', say: 'His hair was in a bun.', doug: 'Sesame. I asked them to leave out the pickle.', sarge: 'lunch on top' },
  { slot: 'hair', id: 'mop', say: 'He had a mop of hair.', doug: 'Mind the floor, it’s still wet.', sarge: 'a wet mop' },
  { slot: 'hair', id: 'feather', say: 'He was feather-brained.', doug: 'They’re coming out of the top. I’d see someone about that.', sarge: 'feathers coming out of the lid' },
  { slot: 'eyes', id: 'windows', say: 'His eyes were windows to the soul.', doug: 'Double-glazed. I’ve given the soul some curtains.', sarge: 'two windows, curtains open' },
  { slot: 'eyes', id: 'foureyes', say: 'He had four eyes.', doug: 'One, two, three, four. You’d think he’d have seen you.', sarge: 'twice the usual eyes' },
  { slot: 'eyes', id: 'stars', say: 'He had stars in his eyes.', doug: 'Lovely. Hot, though. About ten thousand degrees.', sarge: 'two actual stars' },
  { slot: 'eyes', id: 'beady', say: 'He had beady eyes.', doug: 'On a string, so he won’t lose them.', sarge: 'big black beads for eyes' },
  { slot: 'nose', id: 'ski', say: 'He had a ski-jump nose.', doug: 'Look at that little fellow go. Eight point five.', sarge: 'a nose you could go down on skis' },
  { slot: 'nose', id: 'cactus', say: 'He had a very sharp nose.', doug: 'Don’t let him kiss anybody.', sarge: 'a cactus, about where you’d expect a nose' },
  { slot: 'nose', id: 'brick', say: 'He was hard-nosed.', doug: 'Good solid brick. You could build on that.', sarge: 'a brick for a nose' },
  { slot: 'nose', id: 'nosy', say: 'He was a bit nosy.', doug: 'Five. More than a bit, I’d say.', sarge: 'five noses' },
  { slot: 'ears', id: 'pigtails', say: 'He had pigtails.', doug: 'With the pigs. I wasn’t going to cut them off.', sarge: 'the back halves of two pigs' },
  { slot: 'ears', id: 'hoops', say: 'He had hoops in his ears.', doug: 'Regulation height. Two points.', sarge: 'a basketball hoop on each side' },
  { slot: 'cheeks', id: 'apples', say: 'He had apple cheeks.', doug: 'Two apples. That’s him sorted with doctors.', sarge: 'an apple on each cheek' },
  { slot: 'cheeks', id: 'rosy', say: 'He had rosy cheeks.', doug: 'Mind the thorns. I didn’t.', sarge: 'roses on both sides' },
  { slot: 'cheeks', id: 'bones', say: 'He had very high cheekbones.', doug: 'I’ve put them as high as they’ll go.', sarge: 'a couple of loose bones' },
  { slot: 'cheeks', id: 'peaches', say: 'He was all peaches and cream.', doug: 'I didn’t have a bowl, so it’s gone everywhere.', sarge: 'dessert on both cheeks' },
  { slot: 'mouth', id: 'cat', say: 'He was grinning like a Cheshire cat.', doug: 'He won’t come off now. He’s comfy.', sarge: 'a cat where the mouth goes' },
  { slot: 'mouth', id: 'seal', say: 'His lips were sealed.', doug: 'Common seal. I gave it a ball so it’d hold still.', sarge: 'a seal on the lips' },
  { slot: 'mouth', id: 'plum', say: 'He had a plum in his mouth.', doug: 'Whole. I’d keep an eye on that.', sarge: 'his mouth full' },
  { slot: 'hands', id: 'green', say: 'He had green fingers.', doug: 'Ferns, mostly. They’ve taken well.', sarge: 'leaves out of both sleeves' },
  { slot: 'hands', id: 'light', say: 'He was light-fingered.', doug: 'Ten little candles. Is it somebody’s birthday?', sarge: 'candles for fingers' },
  { slot: 'hands', id: 'butter', say: 'He had butterfingers.', doug: 'Salted. He won’t get far with a doorknob.', sarge: 'butter for hands' },
  { slot: 'hands', id: 'thumbs', say: 'He was all thumbs.', doug: 'Five on each. Terrible for piano, great for hitchhiking.', sarge: 'nothing but thumbs' },
  { slot: 'extra', id: 'lily', say: 'He had lily-white skin.', doug: 'There’s your lily. It comes with a pad.', sarge: 'a pond' },
  { slot: 'extra', id: 'butterflies', say: 'He had butterflies in his stomach.', doug: 'I’ve let them out. It seemed kinder.', sarge: 'butterflies getting out' },
  { slot: 'extra', id: 'cold', say: 'He gave me the cold shoulder.', doug: 'Minus six. The penguin came with it.', sarge: 'one frozen shoulder, penguin on it' },
  { slot: 'extra', id: 'nightowl', say: 'He was a bit of a night owl.', doug: 'I’ve given it a little hat, for bed.', sarge: 'an owl' },
]
export const SAYS = Object.fromEntries([...SLOTS.flatMap(s => s.says.map(p => ({ ...p, slot: s.id }))), ...MORE].map(p => [p.id, p]))

const VOICES = {
  he: s => s,
  she: s => s.replace(/\bHe\b/g, 'She').replace(/\bhe\b/g, 'she').replace(/\bHis\b/g, 'Her').replace(/\b(his|him)\b/g, 'her'),
  they: s => s.replace(/\bHe was\b/g, 'They were').replace(/\bHe\b/g, 'They').replace(/\bhe\b/g, 'they').replace(/\bHis\b/g, 'Their').replace(/\bhis\b/g, 'their').replace(/\bhim\b/g, 'them'),
}
export const voice = (who, s) => VOICES[who](s)

// Two phrases that make a third thing.
export const COMBOS = [
  { id: 'hoarse', of: ['long', 'frog'], doug: 'A frog in his throat, with that face? He’ll be a little hoarse.' },
  { id: 'nights', of: ['baby', 'five'], doug: 'A baby with a five o’clock shadow. He works nights, poor thing. I’ve given him a tie.' },
  { id: 'escape', of: ['runny', 'handlebar'], doug: 'Oh no. The nose has found the handlebars. He’s got away on it.' },
  { id: 'smoke', of: ['beehive', 'burning'], doug: 'Smoke makes bees sleepy, so they’ve all nodded off. Aw.' },
  { id: 'stir', of: ['saucers', 'silver'], doug: 'Well, now he’s got tea and a spoon. I’ve added a biscuit.' },
  { id: 'nibble', of: ['cauli', 'goatee'], doug: 'She’s reached the cauliflower. I couldn’t stop her.' },
  { id: 'peckish', of: ['coot', 'trout'], doug: 'The coot has seen the trout. I’ve given him a napkin.' },
  { id: 'gone', of: ['eagle', 'caterpillar'], doug: 'There were two caterpillars. Then I did the eagle eyes. Now there’s one.' },
  { id: 'lilypad', of: ['frog', 'lily'], doug: 'Oh, the frog’s seen the lily pad. Off she goes. That’s cleared the throat right up.' },
  { id: 'gulp', of: ['frog', 'butterflies'], doug: 'There were three butterflies. The frog says there were always two.' },
  { id: 'nectar', of: ['beehive', 'rosy'], doug: 'The bees have found the roses. Everyone’s happy.' },
  { id: 'popcorn', of: ['thunder', 'corn'], doug: 'Lightning’s hit the corn. Popcorn! Help yourself.' },
  { id: 'clean', of: ['mop', 'windows'], doug: 'I gave the windows a wipe while the mop was out.' },
  { id: 'melt', of: ['burning', 'cold'], doug: 'Hot ears, cold shoulder. The penguin’s in a puddle now. He’s fine.' },
  { id: 'toast', of: ['bun', 'butter'], doug: 'He’s buttered his own bun. Got to respect that.' },
]
export const combosIn = said => COMBOS.filter(c => c.of.every(id => said.has(id)))

const order = p => ['hair', 'eyes', 'nose', 'ears', 'cheeks', 'whiskers', 'mouth', 'hands', 'extra'].indexOf(p.slot)
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1)
export function sergeantReads(said) {
  const head = [...said].map(id => SAYS[id]).find(p => p.slot === 'head')
  const rest = [...said].map(id => SAYS[id]).filter(p => p.id !== head?.id && !(p.id === 'frog' && said.has('lily'))).sort((a, b) => order(a) - order(b)).map(p => p.sarge)
  const shown = rest.slice(0, 4), more = rest.length > 4 ? ' And it goes on.' : ''
  return `Right. We’re after ${head ? head.sarge : 'nobody in particular'}${shown.length ? ' with ' + list(shown) : ''}.${more}`
}
