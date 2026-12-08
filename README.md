# Habib Raza — Personal Website

A clean, academic-style personal website for GitHub Pages. Plain HTML and CSS: nothing to install.

## Pages

| File | Page |
|---|---|
| `index.html` | Home: short introduction, photo, news |
| `bio.html` | Biography, profile (bio data), interests, skills, languages |
| `research.html` | Master's thesis, research projects, policy research (with Abstract buttons) |
| `experience.html` | Work experience, internships, volunteering and leadership |
| `international.html` | International experience by country |
| `education.html` | Degrees, scholarships, certificates |
| `cv.html` | Full CV (view and download) |

## Put it online

1. Sign in at github.com → **+** → **New repository**.
2. Name it exactly **`YOUR-USERNAME.github.io`**, choose **Public**, click **Create repository**.
3. Click **uploading an existing file**. Select everything *inside* this folder and drag it in. Click **Commit changes**.
4. **Settings → Pages** → Source: **Deploy from a branch**, branch **main**, folder **/ (root)** → **Save**.
5. After 1–2 minutes the site is live at **https://YOUR-USERNAME.github.io**

## Editing (on GitHub: open the file → ✏️ pencil → edit → Commit changes)

- **Photo:** upload a portrait photo named `profile.jpg` into the `images` folder.
- **CV:** upload a new PDF named `Habib_Raza_CV.pdf` into the `files` folder.
- **Name, email, LinkedIn, menu:** top of `assets/site.js`. Changes every page at once.
- **Add a paper or project:** in `research.html`, copy one `<article class="item"> … </article>` block. Instructions are written inside the file, including how to add a **Paper** button and how to switch on **Working Papers** and **Work in Progress** sections.
- **Add a job or role:** in `experience.html`, copy one `<article class="item"> … </article>` block.
- **Add news:** in `index.html`, add a new line at the top of the News list.
- **Colours:** top of `assets/style.css`.
