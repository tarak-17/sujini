# Sujani & Suresh — Christian Wedding Invitation (React + Vite)

An interactive, animated wedding invitation built with **React 18** and **Vite**.
Photographic church doors, wax-seal monogram, scripture verses, live countdown,
swipeable event & photo cards, directions to both venues.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL it prints (usually http://localhost:5173).

## Edit your details

Almost everything lives in **`src/config.js`** — names, parents, date, events,
venue, verses, story, photos. Change that one file and the whole invite updates.

## Add photos & music

Put photos in **`public/photos/`** and music in **`public/`**, then reference them:

- **Photos** — in `src/config.js`, set a photo's `src` to
  its path, e.g. `'photos/us-1.jpg'`.
- **Music** — set `songSrc: 'song.mp3'` in `src/config.js`

## Build for hosting (Netlify, etc.)

```bash
npm run build
```

This creates a **`dist/`** folder. Drag that folder onto
[app.netlify.com/drop](https://app.netlify.com/drop) to go live.

## Project structure

```
wedding-invite-react/
├── index.html            # Vite entry (loader + #root)
├── package.json
├── vite.config.js
├── public/               # your photos, song.mp3, etc.
└── src/
    ├── main.jsx          # React entry
    ├── App.jsx           # state + layout
    ├── config.js         # ← EDIT YOUR WEDDING DETAILS HERE
    ├── loader.js             # loading heart
    ├── fonts.css             # self-hosted fonts
    ├── index.css         # all styles
    ├── svg.js            # small helpers
    ├── assets/           # doors, aisle, seal, flowers, paper
    ├── usePetals.js      # falling-petal effect
    └── components/
        ├── Reveal.jsx    # scroll reveal
        ├── Carousel.jsx
        ├── Countdown.jsx
        ├── Gate.jsx      # opening chapel doors
        ├── Hero.jsx
        ├── Verse.jsx
        ├── SaveTheDate.jsx
        ├── Story.jsx
        ├── Events.jsx    # morning arch, sun path, evening arch
        ├── Fireworks.jsx
        ├── Gallery.jsx
        └── Closing.jsx
```
# sujini
