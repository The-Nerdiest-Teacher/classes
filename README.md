# Class website

The website my classes use: lessons, assignments, review pages and a Python
playground that runs in the browser. The first course is ICS3U (Ontario,
Introduction to Computer Science, Grade 11), in French with an English version
under `en/`.

## How it is put together

- Plain HTML, CSS and JavaScript. No framework, and nothing to install.
- `index.html` is the front page, with one block for each course.
- `ics3u/` holds the course: the schedule, one page for each day (`day-01.html`
  to `day-80.html`), the assignments, the review pages and the course outline.
- `assets/site.css` is the whole look of the site. The settings are at the top.
- `assets/python.js` turns the code boxes into editors with a Run button.
- `assets/site.js` remembers the last lesson and keeps your place when you
  switch languages. Every page can be read without it.
- `assets/img/art-*.svg` are the drawings, one for each unit.
- `assets/pyodide/` is a copy of Pyodide, which is what lets Python run in the
  browser. See the README in that folder for the version and the licence.
- `assets/fonts/` holds Libre Franklin and JetBrains Mono (SIL Open Font License).

## Changing a page

Edit the HTML file and commit. GitHub Pages puts the change online a minute or
two later. Bigger changes are made in the source files, kept outside this
repository, which rebuild every page.

## Keep out of this repository

This repository is public. Tests, answer keys and solutions must never be
added here.
