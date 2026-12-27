# France & Outre-Mer

A one-page travel guide to seven destinations in mainland France and its overseas territories, from the Alps to Tahiti.

**[Visit the site](https://frenchwebsite-nine.vercel.app)**

It covers the Alps, Normandy, Saint-Martin, Aquitaine, Tahiti, Brittany and Provence. Each section has places to stay, events, sights and restaurants. The headings and introduction are in French, and most of the details are in English.

## How it's built

The site is a React app. All the travel content is in one file, [`src/data/regions.js`](src/data/regions.js), and the same `RegionSection` component displays every destination. To add a region, you add an entry to that file. The navigation menu and the page update from it.

- Images have alt text and load only as you scroll to them
- Sections and navigation are labeled for screen readers
- There is no backend

## Run it

```bash
npm install
npm start
```

Then open http://localhost:3000.

Hotel ratings, events and addresses were gathered by hand and can go out of date, so check them before you travel.
