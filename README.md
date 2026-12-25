# Who Is Really in Control?

[Play the story](https://who-is-really-in-control.cogait-2785.chatgpt.site/)

You dispatch buses during a flood in Bellhaven. An AI proposes routes, checks the river and asks for your approval. What happens when the system gets a reading wrong?

Across six chapters, your choices change the evidence available to you and the narration you hear. The final chapter lets you explore three possible futures for human oversight.

## Run locally

The site uses plain HTML, CSS and JavaScript. It needs no build, account, API keys or external services. With Python 3 installed, run this command from the folder containing index.html.

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

Open [the story](http://127.0.0.1:3000) in a recent browser. To deploy, copy the contents of this directory to a static web host. Keep both `assets/` and `narration/` beside `index.html`.

## Play

Use a mouse, touch, or Tab and Enter. Use the arrow keys on the oversight slider. The round menu button opens the chapter list, motion setting and restart control. Use the section links to share a chapter directly. Each choice updates the current chapter and any later sections that depend on it. Esc closes the list. Sound starts off. Choose **Start with narration** for the first chapter or **Listen** to hear the section currently on screen, including the opening. **Read instead** keeps the story silent. When enabled, voice playback follows the chapters as you scroll. Playback pauses when the tab becomes hidden.

The header offers pause, replay, captions and mute. The menu includes an independent ambience toggle. The narrator introduces the options and responds to each choice. Your radio checks and staffing decisions change later lines. Playback follows the most recent action, and Replay repeats the current passage. Let the slider settle to hear one of three futures. Three chapter-five reports use a second voice. Captions follow the recorded voice in each chapter. Each spoken passage is an AI-generated recording prepared with OpenAI Sound. The local MP3s live in narration/. Playback controls and chapter selection are in narration.js, with caption cues in lines.js. The initial motion setting follows the operating system. Choices stay in memory until restart or refresh. A chapter can be revisited at any time. Skipping ahead assumes no prior checks unless the visitor has already made them.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure, audio controls and color filter for the artwork |
| `style.css` | Light theme, responsive layout and transitions |
| `story.js` | Branches, decision state and interactive diagrams |
| `motion.js` | Particle effects, globe and ambient score |
| `narration.js` and `lines.js` | Playback and timed captions |
| `narration/` | All 52 spoken passages |
| `assets/` | Artwork, fonts and font licenses |

## Story and art

Bellhaven, the dispatcher, AI statements, timings and incident data are fictional. The future curves illustrate alternative assumptions about expertise and oversight. They do not estimate real capabilities or probabilities. The decision paths are scripted in story.js and run in the browser. Motion, the network projection and Web Audio sound design live in motion.js.

The portrait and city were generated for this project using ChatGPT Images. The icon, map overlays and charts are original vector graphics. Newsreader and DM Sans are locally hosted subsets from Google Fonts. The SIL Open Font License files are included in assets.
