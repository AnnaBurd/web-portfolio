# [Web Portfolio][url]

[![Pages of the site on a monitor, a laptop, a tablet and a phone](preview/mockup.webp)][url]

> A multilingual web portfolio, built with Next.js, TypeScript and Tailwind CSS.

[url]: https://annaburd.me/ "Visit the live site"

[![Netlify Status](https://api.netlify.com/api/v1/badges/616ca1c2-abb2-438f-93a5-a0c52a71104b/deploy-status)](https://app.netlify.com/sites/annaburd/deploys)
[![Checks](https://github.com/AnnaBurd/web-portfolio/actions/workflows/unit-tests.yaml/badge.svg?branch=main)](https://github.com/AnnaBurd/web-portfolio/actions/workflows/unit-tests.yaml)

There's no shortage of open-source portfolios for inspiration. You can explore, for example:

1. [emmabostian/developer-portfolios](https://github.com/emmabostian/developer-portfolios)
   > A long list of developer portfolios, good for an evening of scrolling.
2. [Evavic44/portfolio-ideas](https://github.com/Evavic44/portfolio-ideas)
   > More portfolio ideas, from developers and designers.
3. [Renovamen/playground-macos](https://github.com/Renovamen/playground-macos)
   > A portfolio that pretends to be macOS.

However, most of them are written in one language, usually English. I use three, so this one has **proper internationalization** from the first page to the last case study. On the downside, every text has to be written three times.

[**Visit Live Site**][url]

## Key Features

- i18n support
- Mobile-first responsive design
- Case studies in Markdown

## Designed with and Built with

All dependencies are in [package.json](package.json).

| Name                                                                                                                       | Usage                                              |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| ![TypeScript Badge](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff&style=flat-square)        | JavaScript with types                              |
| ![React Badge](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=000&style=flat-square)                       | User interface                                     |
| ![Next.js Badge](https://img.shields.io/badge/Next.js-000?logo=nextdotjs&logoColor=fff&style=flat-square)                  | Pages, images and link previews, built ahead       |
| ![i18next Badge](https://img.shields.io/badge/i18next-26A69A?logo=i18next&logoColor=fff&style=flat-square)                 | Translations                                       |
| ![Tailwind CSS Badge](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?logo=tailwindcss&logoColor=fff&style=flat-square) | Styles, with CSS modules for the bigger animations |
| ![Framer Badge](https://img.shields.io/badge/Framer%20Motion-0055FF?logo=framer&logoColor=fff&style=flat-square)           | The rolling smiley, magnetic icons and phone menu  |
| ![Headless UI Badge](https://img.shields.io/badge/Headless%20UI-66E3FF?logo=headlessui&logoColor=000&style=flat-square)    | Language menu                                      |
| ![Markdown Badge](https://img.shields.io/badge/Markdown-000?logo=markdown&logoColor=fff&style=flat-square)                 | Case studies                                       |
| ![Jest Badge](https://img.shields.io/badge/Jest-C21325?logo=jest&logoColor=fff&style=flat-square)                          | Tests, mostly for the texts and search snippets    |
| ![Figma Badge](https://img.shields.io/badge/Figma-F24E1E?logo=figma&logoColor=fff&style=flat-square)                       | Design                                             |

## Getting Started

You need Node.js 24 (see [.nvmrc](.nvmrc)).

| Command           | Action                                                                |
| :---------------- | :-------------------------------------------------------------------- |
| `npm install`     | Installs dependencies                                                 |
| `npm run dev`     | Starts local dev server at `localhost:3000`                           |
| `npm run build`   | Builds the production site                                            |
| `npm start`       | Serves the production build locally                                   |
| `npm run lint`    | Runs ESLint                                                           |
| `npm test`        | Runs the tests and watches for changes                                |
| `npm run mockups` | Makes [device mockups](scripts/mockups/README.md), like the one above |

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

The project uses the Next.js app router and file-based routing.

```text
src/
  app/[lang]/       home page and case studies
  app/components/   header, footer, reveal animations
  app/i18n/         languages and translations
  posts/            the case studies
  tests/
scripts/mockups/    puts screenshots into device frames
```

## Deployment

The site is deployed to Netlify. GitHub Actions check types, lint, tests and the build on every push to `main`, and pull requests also get a Lighthouse report.

## 👀 Want to contribute?

Found a typo in one of the three languages, or something that looks broken? [Open an issue](https://github.com/AnnaBurd/web-portfolio/issues).
