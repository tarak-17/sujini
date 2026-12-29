# Daniel & Grace — Christian Wedding Invitation (React + Vite)

An interactive, animated wedding invitation built with **React 18** and **Vite**.
Chapel-door opening, wax-seal monogram, scripture verses, live countdown,
swipeable event & photo cards, animated map, and an RSVP form.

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

Put files in the **`public/`** folder, then reference them:

- **Photos** — in `src/config.js`, set a photo's `bg` to
  `"center/cover no-repeat url('photo1.jpg')"`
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
    ├── index.css         # all styles
    ├── svg.js            # decorative SVG + helpers
    ├── usePetals.js      # falling-petal effect
    └── components/
        ├── Reveal.jsx    # scroll reveal + typewriter
        ├── Carousel.jsx
        ├── Gate.jsx      # opening chapel doors
        ├── Hero.jsx
        ├── Verse.jsx
        ├── SaveTheDate.jsx
        ├── Story.jsx
        ├── Events.jsx
        ├── Gallery.jsx
        ├── Reception.jsx
        ├── Location.jsx
        ├── Rsvp.jsx
        └── Closing.jsx
```
