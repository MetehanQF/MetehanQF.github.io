# portfolio.metehantech.com

Personal portfolio of Metehan Öztürk — Electrical & Electronics Engineering student.
Live at **https://portfolio.metehantech.com** (https://metehanqf.github.io redirects there).
The front page, https://metehantech.com, is the [MetehanTech portal](https://github.com/MetehanQF/metehantech-portal).

Plain HTML, CSS and JavaScript with no build step, served by GitHub Pages.
English and Turkish, light and dark theme.

## Structure

```
index.html            page skeleton
assets/js/data.js     all content: projects, software, skills, about, texts (EN + TR)
assets/js/main.js     rendering, language and theme switching, filters
assets/css/style.css  design
assets/css/fonts.css  self-hosted fonts (Inter, Space Grotesk, JetBrains Mono — SIL OFL 1.1)
assets/img/           project images, avatar, logo, social preview
```

## Editing

Everything visible on the page lives in [`assets/js/data.js`](assets/js/data.js).

- **Add a project:** copy an entry in `projects` (engineering) or `software`, change `repo` to the
  repository name and fill in the English and Turkish text. Card images are 960×600 WebP files in
  `assets/img/projects/`.
- **Add a CV:** put the PDF under `assets/cv/` and set `profile.cv`, e.g.
  `cv: { en: "assets/cv/Metehan_Ozturk_CV_EN.pdf", tr: "assets/cv/Metehan_Ozturk_CV_TR.pdf" }`.
  A "Download CV" button appears in the hero and contact sections.
- **Show an email address:** set `profile.email`.

Public repositories that are not listed in `data.js` (and are not forks) appear automatically in a
"More on GitHub" section, fetched live from the GitHub API.

## Language links

The page follows the visitor's browser language. To force one, link with a query string:

- English: https://portfolio.metehantech.com/?lang=en
- Turkish: https://portfolio.metehantech.com/?lang=tr

## Local preview

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.
