# ARDance26 – Academic Project Page

**Personalized Dance Synthesis Based on Physical and Cognitive Intensities**  
IEEE VR 2026

> Xulong Tang · Eun Yeo · Ruiyu Mao · Xiaohu Guo · Rawan Alghofaili  
> The University of Texas at Dallas · HeXD Lab

---

## 🚀 Deploy to GitHub Pages

### 1. Create a new repository

Go to [github.com/new](https://github.com/new) and create a repo named `ARDance26` (or any name you like).

### 2. Upload the files

Upload all files in this folder to the repository root, preserving the directory structure:

```
ARDance26/
├── index.html
├── README.md
└── static/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── main.js
    ├── images/
    │   ├── teaser.png
    │   ├── overview.png
    │   ├── exergame.png
    │   └── exp.png
    └── pdfs/
        ├── main.pdf
        └── supp.pdf
```

### 3. Add your assets

Place your image files in `static/images/` and PDFs in `static/pdfs/`.

### 4. Enable GitHub Pages

1. Go to your repo **Settings → Pages**
2. Under **Source**, select `Deploy from a branch`
3. Choose `main` branch, `/ (root)` folder
4. Click **Save**

Your site will be live at `https://<your-username>.github.io/<repo-name>/` within a minute or two.

---

## 📁 File Structure

| File | Purpose |
|------|---------|
| `index.html` | Main page markup |
| `static/css/style.css` | All styling (fonts, layout, colors) |
| `static/js/main.js` | Copy-to-clipboard + scroll reveal |
| `static/images/` | Figures: teaser, overview, exergame, exp |
| `static/pdfs/` | Paper PDF + supplementary PDF |

---

## ✏️ Customization

- **Colors / fonts**: Edit CSS variables at the top of `static/css/style.css`
- **Authors / links**: Edit the `<header>` section in `index.html`
- **Sections**: Each section has an `id` attribute for easy anchor linking
- **Video**: Replace the YouTube embed `src` in `index.html` with your video ID

---

## 📄 License

This page template is based on the [Academic Project Page Template](https://github.com/eliahuhorwitz/Academic-project-page-template) by Eliahu Horwitz, adopted from the [Nerfies](https://nerfies.github.io) project.  
Licensed under [CC BY-SA 4.0](http://creativecommons.org/licenses/by-sa/4.0/).
