---
title: "Web3 Hash Lab"
introduction: "Interactive notes on how blockchains, cryptography and quantum computing work. Every idea comes with a demo to play with."
summary: "Interactive notes on how blockchains, cryptography and quantum computing work. Every idea comes with a demo to play with."
seoTitle: "Web3 Hash Lab: Interactive Blockchain Demos"
mainTag: side project
tags:
  - Interactive
  - Cryptography
  - Blockchain
  - Quantum Computing
  - React
---

## Goals and Requirements

It started with [Anders Brownworth's blockchain demo](https://andersbrownworth.com/blockchain/). I rebuilt it step by step to see how a blockchain works inside, and the questions grew like a hydra: cut off one head and three more appear. Why is a key pair safe? How does the cryptography under it work? What would a quantum computer break?

Each question became a new part of the site. I started in February 2026 and have been adding to it ever since.

Initial requirements:

- Put a live demo next to every idea, so the effect of any change is visible right away
- Use real hashes and real key pairs
- Keep the pages fast as the site grows

## What's Inside

The blockchain part lets visitors mine a block, then edit an old one and watch every block after it break. They can also create a key pair, sign a transaction and check the signature. The keys are real, while the signature is simplified to keep the idea easy to follow.

![distributed blockchain with three peers](/images/work/web3-hash-lab/distributed-chain.webp "Each peer keeps its own copy, so an edited chain no longer matches the others")

The math part goes from remainders and primes to the theorems behind key pairs, with small calculators to experiment with.

![prime spiral](/images/work/web3-hash-lab/prime-spiral.webp "Prime numbers stand out when integers are written in a spiral")

The cryptography part shows how Diffie-Hellman, RSA, elliptic curves and AES work. In one demo, two people agree on a shared secret by mixing colors. Another shows how two points on a curve add up to a third.

![Diffie-Hellman key exchange](/images/work/web3-hash-lab/diffie-hellman.webp "Both sides end up with the same color and the same number")

The quantum part is a full course in 24 chapters. It follows [John Watrous's video course](https://www.youtube.com/playlist?list=PLOFEBzvs-VvqKKMXX4vbi4EB1uaErFMSO) and adds demos, such as a drag-and-drop circuit editor and a step-by-step walkthrough of quantum teleportation.

![teleportation circuit](/images/work/web3-hash-lab/teleportation.webp "Quantum teleportation with a step-by-step walkthrough")

## Tech Stack

| Tool                                                                                                                                                          | What it does                                                                     |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| [![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=000&style=flat-square)](https://react.dev/)                                          | Every interactive panel, circuit and calculator, with React Router for the pages |
| [![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=fff&style=flat-square)](https://vitejs.dev/)                                            | Builds the site and turns every page into static HTML                            |
| [![KaTeX](https://img.shields.io/badge/KaTeX-008080?style=flat-square)](https://katex.org/)                                                                   | Formulas, drawn in the browser from TeX source                                   |
| [![HeroUI](https://img.shields.io/badge/HeroUI-000?style=flat-square)](https://www.heroui.com/)                                                               | Accessible inputs, buttons, accordions and tabs                                  |
| [![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?logo=tailwindcss&logoColor=fff&style=flat-square)](https://tailwindcss.com/)              | Layout and styling                                                               |
| [![JSXGraph](https://img.shields.io/badge/JSXGraph-555?style=flat-square)](https://jsxgraph.org/)                                                             | Interactive plots and geometry                                                   |
| [![Web Workers](https://img.shields.io/badge/Web%20Workers-555?style=flat-square)](https://developer.mozilla.org/docs/Web/API/Web_Workers_API)                | Mining, factoring and other slow demos run off the main thread                   |
| [![Node test runner](https://img.shields.io/badge/Node%20test%20runner-393?logo=nodedotjs&logoColor=fff&style=flat-square)](https://nodejs.org/api/test.html) | Tests for the demos' math                                                        |
| [![Netlify](https://img.shields.io/badge/Netlify-00C7B7?logo=netlify&logoColor=fff&style=flat-square)](https://www.netlify.com/)                              | Hosting                                                                          |

## Challenges and Solutions

> Challenge 1: Keeping long pages fast

The quantum course is long and full of formulas and demos. Sections further down the page are rendered only when the visitor scrolls near them, which cut the initial layout time from 576 ms to 66 ms.

Slow demos, such as mining a block, run in web workers, so the page stays responsive while they work.

> Challenge 2: Letting search engines see everything

A search engine doesn't click buttons or open panels, so everything worth finding has to be in the HTML from the start. The build prerenders every page to static HTML.

That HTML can't grow forever either: Google reads only the first 2 MB of a page. The largest page of the quantum course weighed 5.3 MB, mostly because of the formulas. Now the HTML holds only their TeX source, KaTeX draws them in the browser, and the page is down to 1.35 MB. If any page goes over 2 MB, the build fails.

## Key Takeaways 🍬

### Results Achieved

What began as one demo is now eight pages, from a single hash to quantum error correction. Every page is also published as Markdown, so AI tools can read the notes too.

### Lessons Learned

Almost a year of work and thinking, and a project I'm proud of. The main lesson: you only understand a hard topic once you build it with your own hands. When a demo computes the right answer and the tests confirm it, I know I've got it.
