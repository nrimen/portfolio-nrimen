# Nour El Imen Hassine, portfolio

React (Vite) version of the portfolio. Same design, animations and content as the static HTML version.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build locally
```

Needs Node 20.19+ (or 22.12+).

## Where things live

| You want to change | Edit |
| --- | --- |
| Any text, links, projects, roadmap, FAQ, testimonials, company sites (EN + FR) | `src/content.js` |
| Colours, spacing, animations | `src/index.css` |
| Portrait, TSYP poster, company logos, CV PDFs | `public/assets/` |
| Page title, description, social preview | `index.html` |
| A section's behaviour | `src/components/` |

Replace files in `public/assets/` keeping the same names:
`portrait.jpg`, `tsyp-poster.jpg`, `logos/<kiffcom|quantic|allence|esprit|tsyp>.png` (svg, webp, jpg also work),
`cv/Nour_El_Imen_Hassine_CV_EN.pdf` and `..._FR.pdf`.

## Add a blog article

In `src/content.js`, add an item at the top of `writing.items` for both `en` and `fr`:

```js
{ ts: "2027-01-10", title: "...", date: "Jan 10, 2027", href: "https://medium.com/...", img: "https://miro.medium.com/...", description: "..." }
```

The carousel sorts by `ts`, newest first.

## Add a testimonial

When someone sends one through the form, paste it into `testimonials` (both languages):

```js
{ name: "Full Name", role: "Role, Company", text: "Their words." }
```

## Deploy

1. Push to GitHub.
2. On vercel.com choose Add New > Project > import the repo.
3. Vercel detects Vite: build `npm run build`, output `dist`. Click Deploy.

Every push to `main` redeploys automatically.
