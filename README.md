# Alpha Fitness, idea two

A one-page website for Alpha Fitness by Harsh Tomar, Pilibhit. A gold wall with black lettering, a 3D weight plate that keeps turning, photos of the gym and its team, and member results and reviews.

One plain HTML file with three.js and Google Fonts from a CDN, plus a Sanity Studio in `studio/`. Open `index.html` in a browser, or turn on GitHub Pages (main branch, root folder).

The booking form opens WhatsApp with the message written. The "Ask us" helper in the corner answers common questions (fees, timings, offer, programs, trainer, location, how to join) from the same details, so it follows whatever is published in Sanity. It has no AI and sends nothing anywhere; questions it can not answer go to the gym on WhatsApp. To change prices, opening hours, the offer, photos and other text, use the Sanity Studio: see `studio/README.md`. What is written in `index.html` shows until Sanity has content for it, or if Sanity can not be reached. Photos come from the gym's own Facebook page and Instagram. The map is drawn from OpenStreetMap data. If the site moves to its own address, change the addresses in the page head, so shared links and Google point to the right place.
