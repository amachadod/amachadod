# The Oficio film

`oficio-film.mp4` is the full film with sound (45 seconds). `oficio.webp` is the short silent version on the profile.

The film is drawn by code. `source/film.json` holds every word and number, `source/index.html` draws each frame, and `source/render.mjs` films it:

```
npm install playwright && npx playwright install chromium
node source/render.mjs --out film.mp4
```

It needs Node.js 20+ and ffmpeg, renders in 4K without sound, and takes about 20 minutes. All data shown is fictional. The font is Host Grotesk (SIL Open Font License).

## Oficio Growth

`oficio-growth.webp` is the short silent version of the second film. It is drawn by code in the same way. The full film with sound is on the [Oficio Growth page](https://amachadod.github.io/oficio-growth/).
