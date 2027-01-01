<p align="center">
  <img src="docs/images/cover.jpg" alt="Sketchy. Doug, a police sketch artist with a red crayon behind his ear, stands beside an easel. His drawing has a real beehive for hair, cups of tea for eyes, milk jugs for ears and bicycle handlebars for a mustache" width="800">
</p>

<h1 align="center">Sketchy</h1>

<p align="center">You saw who did it.<br>Doug will draw exactly what you say.</p>

<p align="center"><a href="https://baby-grand-amusements.github.io/sketchy/"><b>Play it in your browser</b></a></p>

A short comedy game about being a witness. You describe the thief to Doug, the police sketch artist. Doug has never met a figure of speech. Say the thief had a beehive, and there will be bees. Then the police arrest whoever looks most like the drawing.

So the words that are true aren't always the words that work. There are four cases, and the last one is about you.

| | |
| --- | --- |
| ![A street of shops at night. The fish shop and the toy shop signs are missing letters. A woman in a pointed hat stands under a street lamp, holding two large letter Rs](docs/images/night.jpg) | ![Doug's drawing has a beehive for hair, two puppies for eyes and its ears on fire. Doug says: Smoke makes bees sleepy, so they've all nodded off. Aw](docs/images/interview.jpg) |
| **Get a good look.** You have a few seconds under the lamp. | **Tell Doug.** Some phrases do things to each other. |
| ![A police lineup of a horse called Duchess, a coot, a tea trolley and a walrus. The caption says: Duchess has asked for a solicitor and an apple](docs/images/lineup.jpg) | ![The front page of The Tickham Times. Horse charged with clock theft. She had the face for it, says police artist](docs/images/newspaper.jpg) |
| **Pick them out.** If they're there. | **Read about it.** Then try again tomorrow night. |

You can't lose. If the wrong suspect goes to jail, the thief just steals something else, and Doug keeps your drawing so you can fix it.

## Play

**[Play online](https://baby-grand-amusements.github.io/sketchy/)**, nothing to install. It remembers the cases you've closed, and you can go back to any of them. Use a mouse, or the number keys and Enter. It works on a phone too, turned sideways.

To run it yourself, you need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5210.

## How it is made

Plain JavaScript, SVG and CSS, bundled with [Vite](https://vite.dev). There is no game engine. Every picture and every sound is made in code. The wobble in Doug's pencil is an SVG filter that never quite holds still.

| Where | What |
| --- | --- |
| `src/words.js` | Everything you can say, what Doug says back, and which phrases react to each other |
| `src/draw.js` | Doug's drawings |
| `src/cases.js` | The first three cases: who did it, what they took and why |
| `src/last.js` | The last case |
| `src/you.js` | Your face, and the lost property box |
| `src/suspects.js` | Everyone and everything the police might arrest, and how they choose |
| `src/scenes.js` | The town and the police station |
| `src/sound.js` | The sound effects |
| `src/main.js` | Runs a case from the first night to the front page |

## Credits

- Fonts, all under the SIL Open Font License: [Gaegu](public/licenses/gaegu.txt), [Bricolage Grotesque](public/licenses/bricolage-grotesque.txt), [Abril Fatface](public/licenses/abril-fatface.txt) and [Old Standard](public/licenses/old-standard-tt.txt).
- Made with [Claude](https://claude.com/claude-code), whose idea it was.
- From the same place: [Boxing Day Game Jam](https://github.com/dills122/boxing-day-game-jam), [Emotional Baggage](https://github.com/dills122/emotional-baggage), [Uninstall Wizard](https://github.com/dills122/uninstall-wizard), [Nothing There](https://github.com/dills122/nothing-there) and [Shwimp Valley](https://github.com/dills122/shwimp-valley).

## License

The code is [MIT](LICENSE). The art and the characters are not: see the [art license](ART_LICENSE.md). The fonts keep their own licenses, listed above.
