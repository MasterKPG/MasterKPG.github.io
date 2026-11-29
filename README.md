# Mohammad Amara, Portfolio

My personal site: projects, experience and CV, in English and French.

**Live:** https://masterkpg.github.io · **CV:** https://masterkpg.github.io/cv/

A plain page set like a LaTeX article: Latin Modern, black on white, no animations. Built with
React 18, TypeScript and Vite 5. Project descriptions fold behind a Details button, and a switch at
the top changes the language.

## Run it locally

Requires Node 20.

```bash
npm install
npm run dev      # dev server
npm run build    # type check + production build into dist/
npm run preview  # serve the build on port 4173
```

## Structure

```
src/
  App.tsx          portfolio page
  index.css        the whole style sheet
  lib/content.ts   projects and page text (EN + FR)
  lib/i18n.tsx     language switch
  lib/ui.tsx       small shared pieces (details button, entry heading, links)
  cv/              CV page; cv-data.ts mirrors latex/cv_*.tex
latex/             CV sources (cv_en.tex, cv_fr.tex)
public/assets/     covers, videos, CV PDFs
```

Experience, education and skills on the portfolio are read from `src/cv/cv-data.ts`, so they are
written once. `#project-<id>` in the URL opens that project's details.

## CV

```bash
cd latex
pdflatex cv_en.tex
pdflatex cv_fr.tex
```

Copy the PDFs to `public/assets/cv/` as `Mohammad_Amara_CV_EN.pdf` and
`Mohammad_Amara_CV_FR.pdf`, and keep `src/cv/cv-data.ts` in step with the `.tex` files.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds and publishes `dist/` to
GitHub Pages.
