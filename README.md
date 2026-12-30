# reisifookus.ee

Estonian travel blog with Booking.com affiliate links. Built with [Astro](https://astro.build) from the [AstroWind](https://github.com/arthelokyo/astrowind) template (MIT, see `LICENSE.md`).

## Write a post

Copy `src/data/post/naidispostitus.mdx`, rename it (the file name becomes the address), remove `draft: true` and write. `category` must be one of the titles in `src/data/categories.ts`. Posts are credited to Sergei Ivanov unless they set `author`; bylines link to the author's section on the about page (`src/data/authors.ts`).

Booking.com boxes. Posts that use one automatically get a partner-link note under the title:

```mdx
<BookingBox type="sihtkoht" koht="Lissabon" />
<BookingBox type="hotell" nimi="Hotelli nimi" url="https://www.booking.com/hotel/pt/..." />
<BookingBox type="lennud" />
```

`pealkiri`, `tekst` and `nupp` replace the default texts. Paste hotel addresses straight from the browser: the affiliate ID is added, and any other ID in the address is removed.

## Settings

- `src/config.yaml`: affiliate ID (`affiliate.booking.aid`) and label, site name, search description
- `src/data/categories.ts`: categories
- `src/navigation.ts`: menu and footer

## Commands

| Command         | Purpose                         |
| --------------- | ------------------------------- |
| `npm install`   | Install dependencies            |
| `npm run dev`   | Local preview at localhost:4321 |
| `npm run build` | Build the site to `dist/`       |
| `npm run check` | Types, ESLint and Prettier      |

## Cloudflare Pages

Connect the repository with build command `npm run build` and output directory `dist`.
