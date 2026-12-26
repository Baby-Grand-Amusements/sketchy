import { SLOTS, SAYS } from './words.js'
import { night, street, garden } from './scenes.js'
const base = Object.fromEntries(SLOTS.map(s => [s.id, s]))
const slot = (id, ids, more = {}) => ({ ...base[id], id, ...more, says: ids.map(i => SAYS[i]) })

export const CASES = [
  {
    n: 1, name: 'The Town Clock', man: 'man', gone: 'A man, leaving', got: 'Len Pocket', shrug: '‘I was standing right there,’ says man', walks: 'One is said to have looked very surprised, and then walked off quite fast.', seen: 'You got a good look at him. Hold on to it.', close: 'Say it differently and somebody else gets arrested.', thing: 'clock', thief: 'len', voice: 'he', needs: 9, scene: night, days: ['Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Another day'],
    looks: { egghead: 3, bowl: 3, saucers: 3, button: 3, jug: 3, handlebar: 3, caterpillar: 2 },
    slots: SLOTS,
    hello: 'I’m Doug. You talk, I draw. The police pick up whoever looks most like the picture, so I do it exactly as you say it.',
    again: 'Back again? I kept the old drawing. Go by how it looks, not how it sounds. The police only get the picture.',
    nights: [
      ['It’s Tuesday, nearly midnight. You’re walking home past the clock tower when somebody comes out of it.', 'He’s taken the big hand off the town clock. It’s been nearly twelve ever since.'],
      ['Wednesday, nearly midnight. Probably. You take the same way home.', 'Now he’s got the little hand as well. Nobody in Lower Tickham knows what time it is at all.'],
      ['Thursday. It’s dark, so it’s either late or early.', 'He’s taken the numbers. The town clock is now a large plate.'],
      ['Friday, some time after dinner.', 'That was the whole clock.'],
      ['Saturday. There’s a hole where the clock was. It’s quite peaceful.', 'He’s come back for the bell.'],
      ['Another night. There’s nothing left in the tower to steal.', 'He’s just out for a walk now. With tea.'],
    ],
    stolen: ['the big hand of the town clock', 'both hands of the town clock', 'most of the town clock', 'the town clock', 'the town clock and its bell', 'the town clock, and also for loitering'],
    time: 'Time: not known', won: 'Time: back soon',
    aside: 'A bald man who had been standing beside the suspect was thanked for his time and sent home.', still: 'The clock is still missing. Police say that is “the next thing” they will look into.',
    win: { head: 'CLOCK THIEF: ‘IT BONGS’', sub: 'Len Pocket has lived beside the tower for 31 years and slept through none of them', body: 'He had asked the council about the noise in 1995, in 2003, and every Tuesday since. On hearing this the town took a vote. The clock is going back up, and from now on it will keep quiet between ten at night and seven in the morning.', p2: 'Mr. Pocket has returned everything and offered to do the winding. He was asleep on the station bench when we went to press.' },
  },
  {
    n: 2, name: 'The Missing Letters', man: 'woman', gone: 'A woman, leaving', got: 'Dot Marsh', shrug: '‘I had a letter in each hand,’ says woman', walks: 'One of them asked whether anybody was using the W off the front of the witness box.', seen: 'You got a good look at her. So did Mrs. Pym.', close: 'The frog has settled in at the pond on Mill Lane. She is said to be very happy.', thing: 'letter', thief: 'dot', voice: 'she', needs: 14, scene: street, fixed: ['frog'], days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Some other day'],
    looks: { pie: 3, widow: 3, windows: 3, ski: 3, corn: 3, apples: 3, pearly: 3, lily: 1 },
    slots: [
      slot('head', ['moon', 'heart', 'pie', 'thunder'], { ask: 'Shape of the face?' }),
      slot('hair', ['bun', 'widow', 'mop', 'beehive']),
      slot('eyes', ['foureyes', 'stars', 'almond', 'windows']),
      slot('nose', ['cactus', 'ski', 'nosy', 'brick'], { ask: 'And the nose?' }),
      slot('ears', ['pigtails', 'hoops', 'corn', 'burning'], { tab: 'Sides', ask: 'What was going on at the sides?', skip: 'Nothing at the sides. Streamlined.' }),
      slot('cheeks', ['rosy', 'peaches', 'apples', 'bones'], { tab: 'Cheeks', ask: 'Any cheeks?', skip: 'No cheeks. She’ll struggle with soup.' }),
      slot('mouth', ['cat', 'pearly', 'seal', 'plum'], { skip: 'No mouth. She’ll be hard to interview.' }),
      slot('extra', ['chip', 'butterflies', 'lily', 'crowsfeet', 'cold', 'bags']),
    ],
    hello: 'Mrs. Pym saw her too. She was in first, and she’s sure there was a frog in the throat. She says I’m not to rub it out.',
    again: 'I kept the old one. I still can’t rub the frog out, Mrs. Pym checks. It’d have to want to leave.',
    nights: [
      ['Monday night on Mill Lane. All the shops are shut, but somebody’s coming down a ladder.', 'She’s had the S off the fish shop. It’s now a FI H shop, and it smells just the same.'],
      ['Tuesday night on Mill Lane. You’ve brought a flashlight. You’ve forgotten the batteries.', 'There goes the O out of TOYS.'],
      ['Wednesday night. Mill Lane is getting harder to read.', 'Both Rs from the barber. His sign now says BA BE, and he’s fully booked.'],
      ['Thursday night. The whole street has started locking up its vowels.', 'She took the Y off the bakery. It was the wrong thing to guard.'],
      ['Friday night. Somebody’s left a ladder out for her, to be polite.', 'That’s a P, an A and an M, all off the camping shop.'],
      ['Another night on Mill Lane.', 'She came back for a comma. There wasn’t one.'],
    ],
    stolen: ['one S', 'an S and an O', 'an S, an O and two Rs', 'five letters, some of them good ones', 'eight letters and a ladder', 'eight letters, and asking about commas'],
    time: 'Now with 26 letters', won: 'Letters returned',
    aside: 'A woman in a pointed hat, who had been standing beside the suspect, was given a lift home with her ladder.', still: 'The letters are still missing. Residents are asked to speak clearly until further notice.',
    win: { head: 'LETTER THIEF WANTED TO SAY SORRY', sub: 'Dot Marsh reversed over her sister’s prize pumpkin in August', body: 'The two have not spoken since. Pam won’t open her mail, so Dot decided to put it up in letters big enough to see from Pam’s kitchen. She had not quite finished, so the shops of Mill Lane lent her the rest.', p2: 'The sign went up at noon: SORRY PAM. Pam came out, read it twice, and asked who was going to pay for the ladder. They were last seen having lunch.' },
  },
  {
    n: 3, name: 'The Washing Line', man: 'small man', gone: 'A small man, leaving', got: 'an owl', shrug: '‘Who?’ says man', walks: 'One turned his head all the way round to watch the door, which nobody thought to mention until later.', seen: 'You got a good look at him. Hold on to it.', close: 'The owl has been offered a job on nights.', thing: 'sock', thief: 'owl', voice: 'he', needs: 11, scene: garden, days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'A later day'],
    looks: { heart: 3, beady: 3, hooked: 3, green: 3, nightowl: 3, crowsfeet: 1, feather: 1 },
    slots: [
      slot('head', ['baby', 'moon', 'heart', 'pie']),
      slot('hair', ['bun', 'bowl', 'feather', 'mop'], { ask: 'Anything on the head?', skip: 'Just the head, then. Very clean.' }),
      slot('eyes', ['saucers', 'foureyes', 'beady', 'eagle']),
      slot('nose', ['button', 'brick', 'runny', 'hooked']),
      slot('ears', ['burning', 'cauli', 'jug', 'hoops']),
      slot('hands', ['light', 'green', 'thumbs', 'butter'], { tab: 'Hands', ask: 'Did you see his hands?', skip: 'No hands. That does make it a cleverer crime.' }),
      slot('mouth', ['cat', 'plum', 'trout', 'seal']),
      slot('extra', ['chip', 'cold', 'nightowl', 'butterflies', 'crowsfeet', 'five']),
    ],
    hello: 'Before you start: features only, please. No “I think it was a such-and-such.” That’s for the detectives. What did he look like?',
    again: 'He’s wearing a different hat every time, so never mind the hat. You’re allowed to not notice things, you know.',
    nights: [
      ['Sunday night on Church Hill. There’s washing on the line, and somebody small in a very large coat.', 'That’s every sock off the line. He went over the fence without touching it.'],
      ['Monday night. Your neighbor has stopped hanging out socks.', 'So he’s taken the woolly hats. He seems to be wearing one.'],
      ['Tuesday night. It’s mostly tea cozies left.', 'It’s no tea cozies left.'],
      ['Wednesday night. Constable Finch is guarding the line himself.', 'He’s taken Constable Finch’s scarf. Constable Finch was in it.'],
      ['Thursday night. There’s just the one duvet out.', 'He took the duvet. It was bigger than he was.'],
      ['Another night on Church Hill. The line’s empty.', 'He’s brought one sock back. Wrong size, by the look of it.'],
    ],
    stolen: ['every sock on Church Hill', 'socks and hats', 'socks, hats and tea cozies', 'a constable’s scarf', 'a duvet, in broad moonlight', 'returning a sock'],
    time: 'Socks: none', won: 'Socks: ask the owl',
    aside: 'A small man in a coat, who had been standing beside the suspect, was let go and left by the window.', still: 'The washing is still missing. Readers are advised to stay in and keep their feet up.',
    win: { head: 'SMALL MAN IN COAT ‘IS AN OWL’', sub: 'Police admit nobody had looked under the hat', body: 'Officers followed a trail of socks all the way up the clock tower, where they found five owlets, each asleep in one. It had been a cold week. The owl is thought to have moved in when the bongs stopped.', p2: 'Church Hill has voted to leave the washing out. The coat has been returned, and then, after a short discussion, given back.' },
  },
  { n: 4, name: 'The Red Crayon', thing: 'crayon', last: true, looks: {}, needs: 99, got: 'nobody' },
]
export const slotIds = c => c.slots.flatMap(s => s.says.map(p => p.id))
