---
title: "Vở ô ly: Handwriting Worksheets"
introduction: "Handwriting practice for Vietnamese first graders. Type any word, sentence or poem and print a tracing sheet that follows the official school handwriting model."
summary: "Handwriting practice for Vietnamese first graders. Type any word, sentence or poem and print a tracing sheet that follows the official school handwriting model."
seoTitle: "Vở ô ly: Vietnamese Handwriting Worksheets"
mainTag: side project
tags:
  - SvelteKit
  - Typography
  - IndexedDB
  - Vitest
  - Playwright
---

## Goals and Requirements

Vietnamese handwriting is really hard to learn. The practice books I found in bookstores get difficult fast and say little about how letters connect. So a child writes one letter, doesn't know where the pen goes next, and starts going in circles or trying one direction after another.

What helped was tracing something fun: songs, rhymes, even scary stories. Print the text, trace the lines without lifting the pen, and that's it. The method is simple, and it worked. I made this app to print those sheets, with letters that follow the official school model and connect the way schools teach it.

Initial requirements:

- Turn any text into a tracing sheet
- Print the ô ly grid, the fine squares of Vietnamese school notebooks, to scale on A4
- Follow the Ministry of Education handwriting model (Decision 31/2002/QĐ-BGD&ĐT) for letter heights and proportions
- Connect the letters in a word the way schools teach it

## What It Does

The app prints tracing sheets from your own text or from a curated library of riddles, rhymes and folk songs, sorted by difficulty and topic. You can adjust the grid, letter size, font and tracing style. And since it's a web app, there's nothing to install.

![worksheet generator](/images/work/vo-o-ly/worksheet.jpg "The worksheet generator with a folk rhyme on a 5 ô ly grid")

Later, one question kept coming up: "How do I write this?" So I added a second mode, designed for phones. It shows any word full screen on the ô ly grid, as a model to copy.

![words on a phone](/images/work/vo-o-ly/word-phones.webp "Three words on the ô ly grid, shown on a phone")

## Development Approach

I started with the handwriting itself: what the official model says, how school notebooks differ, and which fonts exist. I wrote down the findings and decisions, then built the app in small phases, each ending with type checks and tests passing.

The code keeps the handwriting rules, the fonts and the paper grid separate, so I can add or replace a font without touching the drawing code.

## Tech Stack

For this app, speed and ease of development mattered more than the exact stack, so I picked tools I could build with quickly.

| Tool                                                                                                                                     | What it does                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| [![Svelte 5](https://img.shields.io/badge/Svelte%205-FF3E00?logo=svelte&logoColor=fff&style=flat-square)](https://svelte.dev/)           | Components and state for the generator, Font Lab and library                                    |
| [![SvelteKit](https://img.shields.io/badge/SvelteKit-FF3E00?logo=svelte&logoColor=fff&style=flat-square)](https://kit.svelte.dev/)       | Routing and a fully static, prerendered build with no server                                    |
| [![fontkit](https://img.shields.io/badge/fontkit-555?style=flat-square)](https://github.com/foliojs/fontkit)                             | Reading font metrics, coverage and glyph outlines, in a web worker so the page stays responsive |
| [![IndexedDB](https://img.shields.io/badge/IndexedDB-555?style=flat-square)](https://github.com/jakearchibald/idb)                       | Storing uploaded fonts and your own texts in the browser                                        |
| [![Vitest](https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=fff&style=flat-square)](https://vitest.dev/)                 | Unit tests, including the letter connection checks                                              |
| [![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=fff&style=flat-square)](https://playwright.dev/) | End-to-end tests and print checks                                                               |
| [![Netlify](https://img.shields.io/badge/Netlify-00C7B7?logo=netlify&logoColor=fff&style=flat-square)](https://www.netlify.com/)         | Hosting                                                                                         |

## Challenges and Solutions

> Challenge 1: Fonts that do not join letters

The font closest to Vietnamese school handwriting doesn't join its letters. Type a word, and the letters stand apart or meet in the wrong place. The connecting shapes are inside the font, though, so I worked out how they are stored and wrote rules for when to use each one.

I checked the rules against two printed workbooks, including the official first-grade one. Automated tests check the connections in almost 300 words: the pen has to leave each letter where the next one begins. To compare fonts and check the connections by eye, I built a separate page, Font Lab.

![Font Lab with letter connections and model lines](/images/work/vo-o-ly/font-lab.jpg "Font Lab: alternating colors show where letters connect, and the model lines show the expected heights")

> Challenge 2: Letters at the right height on the right paper

The official model sets the height of every letter in grid squares. In first grade, a small "a" is two squares tall and a "b" is five. I matched the fonts to the grid, and everything is drawn in millimeters. Every printed page has a 1 cm mark at the bottom, so anyone can check the scale with a ruler.

## Key Takeaways 🍬

### Results Achieved

The app helped my first grader: handwriting homework went from a 1.5-hour struggle to a pleasant 25 minutes.

Other people have started finding it through search and using it too, without any advertising.

### Lessons Learned

Writing down the research and decisions before coding paid off. Most of the hard questions were about handwriting, and when a printed workbook disagreed with my first version, I could change direction quickly.

### Giving Back

As a developer, I often use open source projects. Anyone can use this app, and that's my small way of giving something back.
