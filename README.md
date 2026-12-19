# Questions for an AI Researcher — College Session

A standalone, full-screen presentation deck for a live college session with an AI researcher. Every question gets its own slide across 25 slides, including section dividers and custom visual slides. It covers:

- Research as an undergraduate (Questions 1–6)
- Open source in the AI era (Questions 7–10)
- Perspectives on emerging ML fields — inference, evals, and harness engineering (Question 11)
- Lighter / opinion-based discussion (Questions 12–15)
- Student questions from Adarsh

## Run it

No dependencies or build step are needed. From this folder:

```bash
npm start
```

Or directly:

```bash
node server.mjs
```

Then open <http://localhost:4173>. To use another port, run `node server.mjs 8080`.

## Controls

| Action | Control |
| --- | --- |
| Next / previous slide | `→` / `←`, `Space`, `PageUp` / `PageDown`, or the footer arrows |
| First / last slide | `Home` / `End` |
| Slide overview | `O` or `G`, or the Overview button |
| Fullscreen | `F`, or the fullscreen button |
| Close overview | `Esc` or click outside the panel |
| Swipe | Swipe left / right on touch screens |

Slides are deep-linkable with `#slide=1` through `#slide=25`.

## Files

- `index.html` — the presentation shell
- `styles.css` — visual system, effects, transitions and responsive layout
- `app.js` — slide content, keyboard/touch navigation, fullscreen and overview
- `server.mjs` — tiny zero-dependency static server
- `favicon.svg` — site icon

## Deploy

It is a static site: deploy the folder to GitHub Pages, Netlify, Cloudflare Pages, Vercel, or any static host. The entry file is `index.html`.
