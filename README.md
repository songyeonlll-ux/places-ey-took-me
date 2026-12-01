# Places EY Took Me

A personal map of Songyeon Lim's years at EY. The farewell email is the ticket. This page is the trip.

The site is static. No build step, no backend.

## Preview

From this folder:

```bash
python3 -m http.server
```

Open `http://localhost:8000`.

## Edit the journey

Every stop lives in the `trips` array at the top of `script.js`. The page is drawn from that list. Change a city, a date, a note, or a client there. You should not have to touch the markup.

`site.yearsLabel` is `"5+"`. Cities, chapters, and industries are counted from the stops that actually render. The year figure is not counted, because the summer-program dates are still unknown and a computed span would be a guess.

### Dates you still need

The two summer programs are on the map with `dateLabel: "TBD"`.

```js
// TODO: Add the FIN program date, then set verified: true.
// TODO: Add the WIT program date, then set verified: true.
```

Put the real label in `dateLabel` (and `date` / `year` if you have them). Leave `dateLabel` as `"TBD"`, or set it to `null` to hide the date, until you know. Do not invent one.

### The internship

The internship entry is in the list and hidden. City, year, client, and industry are not filled in.

```js
// TODO: Add internship city
// TODO: Add internship year
// TODO: Add client/industry if applicable
```

When it is ready, set `city`, `state`, `lat`, `lon`, and `render: true`. The Internship filter appears on its own once a visible stop carries the `internship` tag.

### What visitors never see

`verified` is for you.

- `true` — the date, client, or place was confirmed
- `false` — the timing is approximate, or a date is still TBD

Comments in the list are marked `VERIFIED`, `APPROXIMATE`, or `TODO`. None of that is printed on the page.

`render: false` keeps a stop in the file and off the map.

### Filters

A stop can have more than one tag:

`undergrad`, `internship`, `sap`, `studio`, `client-travel`, `internal`, `next`

`next` is the chapter after EY. It stays out of the city, chapter, and industry counts.

### The same city, twice

Chicago and Hoboken are separate chapters, not one pin. Give the later stop `echoes: "the-earlier-id"` and the map draws a short line between those two moments. The flight path still follows time order.

Coordinates are the real places. Markers for the same city are nudged apart on the map so both can be clicked. You do not need to fake the latitude.

## The email

`email-hero.svg` is the boarding pass, editable. From it come two images, both 1200×640:

- `email-hero.gif` is what the email uses. The route fills in stop by stop, a small passport stamp lands on the stub, and the pass settles back. It plays three times, then rests on the finished pass.
- `email-hero.png` is the same pass, still.

Outlook for Windows shows only the first frame of a GIF. That first frame is the finished pass, identical to the PNG, so nobody sees half a ticket. Outlook on Mac, the web, and phones play the animation.

`email-snippet.html` is the Outlook-safe table that links the GIF. Replace every `YOUR_DEPLOYED_SITE_URL` with the hosted address, no trailing slash. The image has to be reachable at `YOUR_DEPLOYED_SITE_URL/email-hero.gif`. If you'd rather send a still, change `email-hero.gif` to `email-hero.png` in that file.

After editing `email-hero.svg`, rebuild both images from this folder:

```bash
python3 tools/make-email-art.py
```

It needs Google Chrome, Pillow (`pip3 install pillow`), and an internet connection for the fonts. It takes about two minutes. In the email the images display at 600px wide, so they stay sharp on retina screens.

## This site is public

Anyone with the link can read the page and its source. Clients are described by industry, and no engagement code names appear anywhere in the files, comments included. Keep it that way when you edit `trips`.

`index.html` asks search engines not to index the page (`<meta name="robots" content="noindex">`). That keeps it out of search results. It does not make the page private.

## Deploy to GitHub Pages

1. On github.com, create a new **public** repository, for example `places-ey-took-me`. Leave it empty: no README, no license.
2. From this folder:

   ```bash
   git remote add github https://github.com/YOUR_GITHUB_USERNAME/places-ey-took-me.git
   git push github HEAD:main
   ```

3. In the repository: **Settings → Pages → Build and deployment → Deploy from a branch → `main` → `/ (root)` → Save.**
4. After a minute or two, the site is live at `https://YOUR_GITHUB_USERNAME.github.io/places-ey-took-me`. Use that as `YOUR_DEPLOYED_SITE_URL`.

Open `https://YOUR_GITHUB_USERNAME.github.io/places-ey-took-me/email-hero.gif` in a browser before you send the email. If the GIF shows, the email image will too.

`.nojekyll` tells GitHub Pages to serve the files as they are. Paths are relative. There is nothing to compile.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The boarding pass and the page shell |
| `styles.css` | Layout and type |
| `script.js` | The journey, and the drawing |
| `land.js` | A simplified U.S. coastline, from Natural Earth 50m (public domain) |
| `email-hero.svg` | Email art, editable |
| `email-hero.gif` | Email art, animated. The email uses this one |
| `email-hero.png` | Email art, still |
| `email-snippet.html` | Table markup to paste into the email |
| `tools/make-email-art.py` | Rebuilds the GIF and PNG from the SVG |
| `assets/favicon.svg` | The tab icon |
| `.nojekyll` | Makes GitHub Pages serve the files as-is |

`land.js` is the outline of the country. Edit `script.js` to change the story.
