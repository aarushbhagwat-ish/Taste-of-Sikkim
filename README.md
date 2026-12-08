# The Taste of Sikkim - Website

College project: a website for **The Taste of Sikkim**, a Tibetan and Sikkimese cafe on New Shimla Road, BCS, Shimla (Himachal Pradesh).

## Pages
- `index.html` - Home (hero, live open/closed badge, highlights)
- `about.html` - About the cafe
- `menu.html` - Interactive menu (category filters + search) and the original printed menu cards
- `gallery.html` - Food showcase and cafe showcase with a lightbox viewer
- `contact.html` - Address, hours, map and enquiry form (no phone number shown)

## Tech
HTML5, CSS3 (responsive, mobile-first), vanilla JavaScript. Google Fonts: Cormorant Garamond and Nunito. No frameworks, no build step.

## Contact form
The form is wired for [Formspree](https://formspree.io). Create a free form there and replace `YOUR_FORM_ID` in the `data-endpoint` attribute in `contact.html`.

## Hosting on GitHub Pages
1. Create a new public repository, e.g. `taste-of-sikkim`.
2. Upload all files from this folder (keep `index.html` at the top level).
3. Repository **Settings > Pages > Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder = `/ (root)`.
4. Your site goes live at `https://<your-username>.github.io/taste-of-sikkim/`.
