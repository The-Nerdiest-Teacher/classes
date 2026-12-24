# Class website

The website my classes use: lessons, assignments, review pages and a Python
playground that runs in the browser. The first course is ICS3U (Ontario,
Introduction to Computer Science, Grade 11).

## How it is put together

- Plain HTML, CSS and JavaScript. There is nothing to build or install.
- `index.html` is the front page, with one card for each course.
- `ics3u/` holds the course: one page for each day (`day-01.html` to
  `day-90.html`), the assignments, the review pages and the course outline.
- `assets/course.js` lists the units and the lesson titles. The menus, the
  schedule and the previous and next links are all built from it.
- `assets/site.css` holds the look, including the colours for each unit's world.
- `assets/site.js` holds the menus and the Run button.
- `assets/pyodide/` is a copy of Pyodide, which is what lets Python run in the
  browser. See the README in that folder for the version and the licence.

## Changing a page

Edit the HTML file and commit. GitHub Pages puts the change online a minute or
two later.

## Keep out of this repository

This repository is public. Tests, answer keys and solutions must never be
added here.
