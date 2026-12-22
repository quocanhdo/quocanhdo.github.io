# Quoc-Anh Do — personal academic website

This is the complete custom HTML version of Quoc-Anh Do’s website, including its six pages, research figures, paper PDFs, and CV.

## Open the website

Public website: [quocanhdo.github.io](https://quocanhdo.github.io/).

Repository: [quocanhdo/quocanhdo.github.io](https://github.com/quocanhdo/quocanhdo.github.io). GitHub Pages publishes the root of the `main` branch over HTTPS. Commits to `main` automatically update the website.

Open `index.html` in a browser. The site is static: it does not need an installation or build step.

For a local web server, run `python3 -m http.server 8765` in this folder and visit http://localhost:8765/.

## Where to edit

| File | Content |
| --- | --- |
| `index.html` | Home page and profile links |
| `research.html` | Papers, abstracts, media links, and figures |
| `teaching.html` | Teaching |
| `advising.html` | Advising |
| `travels.html` | Travel dates and conferences |
| `cv.html` | CV page, research funding, and professional affiliations |
| `files/cv.pdf` | Downloadable CV |
| `styles.css` | Colours, fonts, spacing, and layout |
| `site.js` | Filters and figure viewer |
| `assets/paper-figures/` | Research figures, including their notes |
| `files/` | Papers and other downloadable PDFs |

The HTML files are the saved, reviewable website. Edit the rendered page directly for an immediate change. The JSON files retain supporting content from construction; editing JSON alone does not update the HTML. Likewise, `travels-content.html` is a construction template; edit `travels.html` for the displayed page.

## Keep changes on GitHub

A repository is a project folder on GitHub. A commit is a named saved version. The History view shows earlier versions and allows you to inspect changes.

See [GITHUB-GUIDE.md](GITHUB-GUIDE.md) for the beginner walkthrough, including how to update the live GitHub Pages website.

The site’s text and downloadable research remain the work of their respective authors. Third-party figures and artwork retain their existing attribution.
