# Binary Payment Schemes: Moral Hazard and Loss Aversion

> **Herweg, Müller & Weinschenk (2010)**  
> *American Economic Review*, Vol. 100, No. 5, pp. 2451–2477

A presentation website for the AER paper, built for classroom use with a dark academic aesthetic.

---

## 🚀 How to Deploy on GitHub Pages

### Step 1 — Create a repository
1. Go to [github.com](https://github.com) and click **New repository**
2. Name it `binary-payment-schemes` (or anything you like)
3. Set it to **Public**
4. Click **Create repository**

### Step 2 — Upload files
Upload all files **preserving the folder structure**:

```
your-repo/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    └── js/
        └── main.js
```

You can drag-and-drop the entire folder in the GitHub web interface,  
or use Git:

```bash
git init
git add .
git commit -m "Initial commit: presentation site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### Step 3 — Enable GitHub Pages
1. Go to your repository → **Settings** → **Pages**
2. Under **Source**, select **Deploy from a branch**
3. Choose **main** branch, **/ (root)** folder
4. Click **Save**

Your site will be live at:  
`https://YOUR_USERNAME.github.io/YOUR_REPO/`

(Usually takes 1–2 minutes to deploy.)

---

## 📁 File Structure

| File | Purpose |
|------|---------|
| `index.html` | Main single-page presentation |
| `assets/css/style.css` | All styles (dark academic theme) |
| `assets/js/main.js` | Navigation, scroll spy, progress bar |

---

## 🎨 Design Notes

- **Theme**: Dark academic — deep charcoal background, cream text, gold accents
- **Typography**: EB Garamond (headings) + Crimson Pro (body) + JetBrains Mono (code/formulas)
- **Navigation**: Fixed sidebar with scroll-spy active highlighting
- **Progress bar**: Gold reading progress indicator at the top of the page
- **Responsive**: Collapses to hamburger menu on mobile/tablet

---

## 📖 Content Sections

| Section | Content |
|---------|---------|
| **Overview** | Title, authors, abstract, JEL codes |
| **The Puzzle** | Theory vs. practice gap, Salanié quote |
| **The Model** | Setup, preferences, KR framework, assumptions |
| **Main Results** | Props 1–5, numerical example table |
| **Impl. Problems** | Props 6–7, stochastic contracts, Blackwell failure |
| **Literature** | KR vs. Bell comparison, related papers |
| **Conclusion** | Findings, caveats, final quote |

---

## 📝 Citation

```
Herweg, Fabian, Daniel Müller, and Philipp Weinschenk. 2010.
"Binary Payment Schemes: Moral Hazard and Loss Aversion."
American Economic Review 100 (5): 2451–2477.
```
