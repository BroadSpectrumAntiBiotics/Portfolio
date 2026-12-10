# Arif – Portfolio

A personal portfolio site for **Arif**, an indie software/tool developer and student.  

Github Pages link: [Portfolio](https://broadspectrumantibiotics.github.io/Portfolio)

Special Domain link: [nazirova.com](https://nazirova.com)

---

## Features

- **Multi-page site**: Home, About, Projects, Gallery, Timeline, Now, Resume, Blog
- **Per-page accent colors** and distinct hero treatments (not a single global blue)
- Soft cards, rounded UI, and clearer visual hierarchy
- **Dark / light theme toggle** (persists preference)
- **Gallery lightbox** for images
- Interactive **gamified Resume** (RPG-style sheet, skill tree, quest log, achievements)
- Photos and text by the author himself (not placeholders)
- Responsive layout and mobile nav

Content on the site is the author’s own. AI was used only for design and layout help.

---

## Pages

| Page | Description |
|------|-------------|
| `index.html` | Hero intro, quick links to other sections |
| `about.html` | Background, interests, skills |
| `projects.html` | Coursework and personal experiments |
| `gallery.html` | Photo/screenshot grid with lightbox |
| `timeline.html` | Life timeline from age 6 to present |
| `now.html` | Current learning, building, reading, listening |
| `resume.html` | Interactive RPG-style terminal resume |
| `blog.html` | Short posts / notes |

---

## How to open

1. Use one of the links above for accessing the online version of the website.
2. For an offline review, you can use Github's native tools/buttons to download/clone the repository and check out the code in your own machine.

---

## Project structure

```
Portfolio/
├── index.html
├── about.html
├── projects.html
├── gallery.html
├── timeline.html
├── now.html
├── resume.html
├── blog.html
├── styles.css          # Shared styles + per-page accents + dark mode
├── script.js           # Theme toggle, mobile nav, lightbox, resume interactions
├── projectPhotos/
│   └── #photos that were taken during projects
├── assets/
│   ├── your-photo.png  # This is my own photo
│   ├── github.png      # Github's logo
│   ├── linkedin.png    # LinkedIn's logo
│   └── image.png       # A photo to describe repository sign
├── gallery/            # Gallery items
│   └── #photos that are used in gallery
└── README.md           # This README file
```

---

## Theme notes

- Default (light) and **dark mode** via the 🌙 button in the header.
- Each page sets its own accent and hero gradient via a body class (`page-home`, `page-about`, etc.).
- Resume page uses a darker base palette by design.

---

## Tech

- HTML5, CSS3 (custom properties, flex/grid), vanilla JavaScript
- Google Font: Poppins
- No frameworks or build tools
