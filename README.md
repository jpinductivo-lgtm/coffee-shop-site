
# Inductivo Coffee — 3‑Page Website (HTML, CSS, JS)

A simple, accessible, and responsive **coffee shop** site that demonstrates:

- Semantic HTML: `header`, `nav`, `main`, `section`, `article`, `footer`, `address`
- Design principles: **contrast, alignment, repetition, proximity**
- JavaScript features:
  - Mobile menu toggle
  - Dynamic greeting + live clock
  - Active nav by page
  - Client-side **form validation** (Contact)
- Basic SEO: titles, meta descriptions, canonical, social tags, `lang`, alt/figcaption (decorative in hero), skip link

## Pages
- `index.html` – Home (hero, favorites, story)
- `menu.html` – Menu (espresso, non-coffee, pastries)
- `contact.html` – Contact (form validation, address & hours)

## Run Locally
Open `index.html` in your browser.

## Deploy (GitHub Pages)
1. Create a repo (e.g., `coffee-shop-site`)
2. Push your files to `main`
3. In **Settings → Pages**: Source = `main` / **root**
4. Your live link will be: `https://YOUR_USERNAME.github.io/coffee-shop-site/`

> Update `<link rel="canonical">` and OG `url/image` values to your actual URL.

## Git Workflow (example)
```bash
cd coffee-shop-site
git init -b main
git add .
git commit -m "feat(site): initial coffee shop site (home, menu, contact)"

git checkout -b feature/seo-a11y
# make edits…
git commit -am "feat(seo,a11y): add canonical links, meta descriptions, skip link"

git checkout main
git merge --ff-only feature/seo-a11y || git merge --no-ff feature/seo-a11y
git branch -d feature/seo-a11y
```

## License
For educational use.
