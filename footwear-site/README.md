# SOLEFORM — Premium Footwear Website

A sleek, animated footwear brand website built with React + Vite featuring:

- **Threads WebGL background** — animated flowing lines that react to mouse movement
- **BounceCards** — elastic spring-animated shoe cards in the hero; click any card to open the product
- **Product Grid** with category filters, hover effects, and image zoom
- **Product Modal** — multi-image gallery, color swatches, tech specs, and Add to Cart
- **Marquee strip** — scrolling brand values ticker
- **Glassmorphism nav** — becomes frosted on scroll
- Dark premium aesthetic: `#080b10` base, cyan (`#00c8f0`) accent, gold (`#ffdc50`) highlights
- Fonts: Bebas Neue (display) · DM Sans (body) · Space Mono (labels)

---

## Tech Stack

| Package | Purpose |
|---------|---------|
| React 18 | UI framework |
| Vite 5 | Dev server + bundler |
| ogl | WebGL renderer for Threads |
| gsap | Bounce, slide, and hover animations |

---

## Run Locally

### Prerequisites
- Node.js **v18+** — download from https://nodejs.org
- Git — download from https://git-scm.com

### Steps

```bash
# 1. Clone your repository (after you push it to GitHub)
git clone https://github.com/YOUR_USERNAME/footwear-site.git
cd footwear-site

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Then open **http://localhost:5173** in your browser.

---

## Push to GitHub (First Time)

```bash
# Inside the footwear-site folder:

# 1. Initialize git
git init

# 2. Stage all files
git add .

# 3. Commit
git commit -m "Initial commit: SOLEFORM footwear website"

# 4. Create a new repo on github.com (name it footwear-site)
#    Then link it:
git remote add origin https://github.com/YOUR_USERNAME/footwear-site.git

# 5. Push
git branch -M main
git push -u origin main
```

---

## Deploy on GitHub Pages (Free Hosting)

### Step 1 — Install the deploy plugin
```bash
npm install --save-dev gh-pages
```

### Step 2 — Update vite.config.js
Add the `base` option (replace YOUR_USERNAME and footwear-site):
```js
export default defineConfig({
  plugins: [react()],
  base: '/footwear-site/',   // ← add this line
})
```

### Step 3 — Add deploy scripts to package.json
```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

### Step 4 — Deploy!
```bash
npm run deploy
```

Wait ~2 minutes, then visit:
`https://YOUR_USERNAME.github.io/footwear-site/`

### Step 5 — Enable Pages in GitHub settings
Go to your repo → **Settings** → **Pages** → Source: **Deploy from a branch** → Branch: **gh-pages** → Save.

---

## Project Structure

```
footwear-site/
├── index.html
├── vite.config.js
├── package.json
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx          ← all sections, data, modal
    ├── App.css          ← global styles + dark theme
    └── components/
        ├── Threads.jsx  ← WebGL animated background
        ├── Threads.css
        ├── BounceCards.jsx ← spring-animated card fan
        └── BounceCards.css
```

---

## Customise

| What | Where |
|------|-------|
| Shoe products (name, price, images, specs) | `PRODUCTS` array in `src/App.jsx` |
| Hero card fan transforms | `TRANSFORMS` array in `src/App.jsx` |
| Color palette | CSS variables in `src/App.css` (`:root`) |
| Thread color | `color` prop on `<Threads>` in hero — RGB 0–1 range |
| Animation speed/easing | `animationStagger` / `easeType` props on `<BounceCards>` |
