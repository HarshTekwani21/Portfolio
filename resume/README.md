# Resume

`cv.tex` is the single source of truth for `cv.pdf`. The site's Resume button serves `public/cv.pdf`.

## How it builds

On every push that touches `resume/**`, the `Build Resume PDF` GitHub Actions workflow (`.github/workflows/resume.yml`) compiles `cv.tex` with `latexmk` inside the `xu-cheng/latex-action` container, copies the artifact to `public/cv.pdf`, and commits it back with `[skip ci]` so Pages redeploys without a loop.

## Rebuilding locally

Pick whichever is easiest:

**Overleaf (no install)** — upload `cv.tex`, hit Recompile, download the PDF, replace `public/cv.pdf`.

**MiKTeX / TeX Live (local)** —

```
cd resume
latexmk -pdf -interaction=nonstopmode cv.tex
cp cv.pdf ../public/cv.pdf
```

**Docker (local, no install)** —

```
docker run --rm -v "$PWD/resume:/data" -w /data texlive/texlive:latest-basic latexmk -pdf -interaction=nonstopmode cv.tex
cp resume/cv.pdf public/cv.pdf
```

## Editing

Keep it to **2 pages maximum** and, if the second page is used, fill it (avoid a half-empty page 2). Trim or add project bullets to balance.
