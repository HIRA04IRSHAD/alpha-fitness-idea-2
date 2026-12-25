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

## Edit locally

```
npm run dev
```
