# Alpha Fitness Studio, idea two

This is where the gym's content is edited: the headline, programs, prices and the offer, opening hours, trainer and team, gym photos, Google reviews, member results and contact details. The website reads it from Sanity. Anything left empty keeps the text and photos already on the site.

## Set up

1. The Sanity project "Gym" (Project ID `y8ztmd1y`, dataset `production`) is already set in `studio/sanity.project.js` and near the end of `index.html` (`const SANITY`).
2. In https://www.sanity.io/manage, open the project, then API, then CORS origins. `https://hira04irshad.github.io` must be there (no credentials needed).
3. In this folder, run:

```
npm install
npx sanity login
npx sanity deploy
```

The Studio lives at https://alpha-fitness.sanity.studio. Deploying from here replaces the Studio that was deployed from idea one.

## Fill the Studio with what the site shows today

Run this once, after `npx sanity login`:

```
npx sanity exec scripts/seed-content.js --with-user-token
```

It copies the text, prices, offer, hours, trainer and team, photos, reviews, member results and contact details into Sanity, already published, so the site looks the same as before. Running it again changes nothing: a section that already has content is skipped.

## FAQ for the Ask us helper

The helper on the website already answers fees, timings, the offer, programs, the trainer, location and joining from the content above. Under "FAQ for the helper" you can add anything else, like parking or lockers: a question, the words people might type (English or Hinglish), and the answer. Tick "Show as a quick question button" to put it among the helper's buttons (up to 3). Questions neither part can answer go to the gym's WhatsApp.

Running the copy script above again adds three starter questions from facts already on the site (freezing a plan, the couples discount, online training) and leaves everything else as it is.

## Edit locally

```
npm run dev
```
