# Agency portfolio

The agency's website, in French, Arabic and English. A static site: every page is rendered at build time.

## Run it

```sh
npm install
npm run dev
npm run build         # static site in build/client, and a list of what is missing before going online
npm run build:local   # the same, linked to the other projects' previews on this computer: never publish it
npm run preview       # http://localhost:4173, serves the last build
npm run lint
```

## The work it shows

| Section | Projects | Where they live |
|---|---|---|
| Our software | Sahla, Stokaty, online shops | `appointment-system`, `inventory` and `e-commerce`, each in `apps/landing` |
| Concept projects | Six trades. They leave the home page once `gallerySite` is set | Here, in `src/projects/` |
| Example sites | Eight trades | `landing-gallery` |

Sites that live elsewhere have their public address in `src/config.ts` (`productSites`, `gallerySite`).
While an address is empty, the card has no link and says "online soon".

The pictures in `public/gallery/` are copies of `landing-gallery/public/previews/`.
