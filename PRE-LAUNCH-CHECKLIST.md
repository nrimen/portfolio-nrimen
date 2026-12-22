# Before pushing to GitHub and Vercel

## Must fill in
- [ ] `sites.quantic` in `src/content.js`: The Quantic Factory website
- [ ] `sites.allence` in `src/content.js`: Allence Tunisie website
- [ ] `links.linkedin`: confirm `https://www.linkedin.com/in/nour-el-imen` is your real profile URL
- [ ] `links.devto`: your dev.to username, or delete the line and the "and dev.to" in `writing.intro` (EN and FR)
- [ ] `public/assets/cv/`: replace both PDFs with your final CVs (same file names)

## Check for accuracy and confidentiality (Kiffcom)
- [ ] The six "numbers" in `stats`: "1 Chrome extension published on the Web Store", "4 AI detection cases", "3 real-time protocols", "1+ years"
- [ ] Project texts (IAM, IoT, OSS/BSS): nothing a client or Kiffcom would not want public
- [ ] Project durations ("3 months, ongoing", "5 months") go stale: update or turn into dates
- [ ] "Ongoing" badge only on projects you are still working on

## Decide
- [ ] Testimonials: leave empty, or ask 2 to 3 people first. Empty state shows an invitation.
- [ ] Testimonial form: mail link by default. Optional: a free Formspree form, then put its URL in `links.formEndpoint`
- [ ] "Beyond code" section: what to change? IEEE RAS ESPRIT Student Branch role (2022) to add?
- [ ] Phone number and email are inside the CV PDFs, which anyone can download

## Polish for sharing
- [ ] Social preview: add `public/og.png` (1200x630) and in `index.html`: `<meta property="og:image" content="https://YOUR-DOMAIN/og.png">`, `og:url`, and `<link rel="canonical" href="https://YOUR-DOMAIN/">`
- [ ] Favicon: currently a generic "NH" icon, replace if you want
- [ ] `description` / `og:description` in `index.html` read well to you
- [ ] New blog thumbnails: check they load (they come from Medium)

## GitHub and Vercel
- [ ] `.gitignore` already excludes `node_modules` and `dist`. No secrets in the project.
- [ ] `git init && git add . && git commit -m "Portfolio" && git branch -M main`
- [ ] Create the repo on GitHub, then `git remote add origin <url> && git push -u origin main`
- [ ] Vercel: Add New > Project > import repo > Deploy
- [ ] Optional: custom domain in Vercel > Settings > Domains
- [ ] After deploy: open on phone, switch EN/FR, light/dark, click every link and the CV button
