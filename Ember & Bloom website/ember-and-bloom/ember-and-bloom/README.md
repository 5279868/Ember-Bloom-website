# Ember & Bloom

Homepage for a fictional small-batch roastery and cafe in Portland, Oregon.
Frontend only: React state and local mock data, with no backend, no API calls and no real ordering or payment.

## Run it

**Just view it:** double-click `Ember-and-Bloom.html`. It holds the whole site in one file, with no installation and no internet needed.

**Edit the code (Windows):** double-click `start.bat`. It installs the packages the first time, starts the site and opens your browser. Changes you save in `src/` appear straight away. You need Node.js 20.19 or newer (22 LTS recommended).

**From a terminal, on any system:**

```bash
npm install     # first time only
npm start       # starts the site and opens the browser
```

Other commands:

```bash
npm run build        # production files in dist/
npm run preview      # serve dist/ locally
npm run standalone   # rebuild the one-file version into standalone/
npm run lint
```

`Ember-and-Bloom.html` is a snapshot. After changing the code, run `npm run standalone` and copy the new file over it.

## Stack

React 19, Vite, Tailwind CSS 4, Lucide React, Motion, Swiper. Fonts (Playfair Display and Inter) are installed from npm, so the site needs no network once built.

## Where things are

```
public/                  favicon, downloadable menu PDF
src/
  main.jsx               providers and entry point
  App.jsx                section order, which overlay is open, nav highlight
  index.css              design tokens (@theme), base styles, brick texture
  data/                  drinks, menu, products, locations, reviews, footer panels
  context/
    CartContext.jsx      cart reducer: add, change quantity, remove, undo, clear
    UIContext.jsx        open/close overlays, toast messages
  lib/                   prices, validation, opening hours, form and carousel hooks
  components/
    layout/              Navbar, Footer
    sections/            Hero, FeaturedDrinks, OriginStory, MenuHighlights,
                         SocialProof, Locations, ShopPreview, NewsletterLoyalty
    overlays/            nav drawer, cart, pickup order, full menu, shop, forms
    ui/                  Button, Field, Overlay, ProductCard, MapThumb and so on
  assets/images/         all photos, as WebP
```

## Common changes

- **Prices, items, hours:** edit the files in `src/data/`. If you change the menu, replace `public/ember-and-bloom-menu.pdf` too.
- **Colours and fonts:** edit the `@theme` block in `src/index.css`.
- **Photos:** replace a file in `src/assets/images/` and keep its name. The hero has two: `hero-barista.webp` (wide, keep the left third quiet for the headline) and `hero-barista-mobile.webp` (portrait).

## Behaviour worth knowing

- "Open until" labels, pickup times and tour dates are worked out in Portland time, whatever the visitor's time zone.
- The cart lives in React state, so reloading the page empties it.
- Checkout and every form stop at a confirmation that says nothing was sent.

## Image credits

| File | Source |
| --- | --- |
| hero-barista, hero-barista-mobile | [Start Bootstrap Business Casual](https://github.com/StartBootstrap/startbootstrap-business-casual) (MIT); desktop version extended on the left |
| coffee-cherries, roastery-drum | [one-click-hugo-cms](https://github.com/decaporg/one-click-hugo-cms) (MIT) |
| origin-beans, classic-drip, lavender-oat-latte | [cova](https://github.com/nadianeyl/cova) (MIT); the latte foam was recoloured lavender |
| matcha-rose-latte | [coffeescript-cafe](https://github.com/jjmginon/coffeescript-cafe) (MIT); foam recoloured green, rose petals added |
| cold-brew-flight | [CoffeeShop Landing Page](https://github.com/arnobt78/CoffeeShop-Landing-Page-1--NextJS-Frontend) (MIT) |
| bag-* | 3D renders made for this project |

The licence named is that of the repository each photo came from; those projects do not name the original photographers. Fine for coursework or a portfolio. Before commercial use, confirm the rights or swap in your own photos.

Press names appear as plain text rather than official logos. The quote, rating and reviews are sample content.
