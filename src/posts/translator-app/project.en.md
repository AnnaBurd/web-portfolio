---
title: "AI Translator for Geology Documents"
introduction: "Web app for translating petroleum-geology documents between Russian and Vietnamese, DOCX files included. Built in 2023 and modernized in 2026, it uses language models and a private dataset of example translations to get the terminology right."
summary: "Web app for translating petroleum-geology documents between Russian and Vietnamese, DOCX files included. Built with React, Express, MongoDB and switchable LLM providers."
seoTitle: "Russian-Vietnamese AI Translator for Geology"
seoDescription: "Web app that translates petroleum-geology documents between Russian and Vietnamese, DOCX files included. Built with React, Express, MongoDB and LLMs."
mainTag: side project
tags:
  - Web App
  - React
  - Node.js
  - MongoDB
  - LLM
  - TypeScript
  - Tailwind
---

[logo]: https://raw.githubusercontent.com/AnnaBurd/translator-app-ts-front/492b9d9e7c1deacd02e615f8c5ffb2988676da7e/public/icon.svg "Translator App Logo"

## Goals and Requirements

In 2023, general-purpose machine translation handled everyday text well but got petroleum-geology terms wrong, so translated documents needed heavy manual correction. The app translates these documents with consistent industry terminology.

Requirements:

- Correct terminology for petroleum geology
- Each user sees only their own documents
- DOCX files keep their page layout
- A simple interface for users with any level of technical experience
- User accounts, roles and usage limits managed by an administrator

## How It Works

### Translation

I built a dataset of Russian–Vietnamese sentence pairs from geology documents. VBA macros and JS scripts extracted the pairs, and I cleaned them up by hand. The pairs are stored as embeddings in MongoDB Atlas, and Atlas Vector Search finds the closest matches. For each paragraph, the API adds those pairs and a short glossary to the prompt, so the model sticks to established terms.

Model requests go through a rate-limited queue and are retried with exponential backoff when the provider throttles them. All models are called through a single OpenAI-compatible client, so switching between Gemini, OpenAI and other providers requires no code changes.

![Vietnamese source and Russian translation side by side](/images/work/translator-app/editor.jpg)

### DOCX files

The browser unzips the document and reads its XML paragraph by paragraph. Each translation is written back into the same place in the XML, so paragraph styles and page layout are preserved.

### Accounts

The Express API stores users and documents in MongoDB. Sign-in uses JWT access and refresh tokens, routes are protected by role, and password resets and notifications go out by email. The API is documented with Swagger and runs in a Docker container.

Each user's dashboard lists their documents, token usage and monthly activity.

![Demo dashboard with Vietnamese–Russian and Russian–Vietnamese documents](/images/work/translator-app/dashboard.jpg)

The admin page lists all accounts with their usage. The administrator can block an account or change its limit.

![Admin dashboard showing accounts and token usage](/images/work/translator-app/admin-dashboard.jpg)

The administrator also picks the translation model and sets a monthly token budget.

![Gemini model settings and monthly token budget](/images/work/translator-app/model-settings.jpg)

## Tech Stack

Full dependency lists with exact versions are in the [front-end package.json](https://github.com/AnnaBurd/translator-app-ts-front/blob/main/package.json) and the [back-end package.json](https://github.com/AnnaBurd/translator-app-ts-api/blob/main/package.json).

### Backend:

| Tool                                                                                                                                                                                              | What it does                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| [![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff&style=flat-square)](https://www.typescriptlang.org/)                                                  | The whole code base                                |
| [![Node.js](https://img.shields.io/badge/Node.js-393?logo=nodedotjs&logoColor=fff&style=flat-square)](https://nodejs.org/)                                                                        | Runtime for the API                                |
| [![Express](https://img.shields.io/badge/Express-000?logo=express&logoColor=fff&style=flat-square)](https://expressjs.com/)                                                                       | REST API: auth, users, documents, translation      |
| [![JSON Web Tokens](https://img.shields.io/badge/JSON%20Web%20Tokens-000?logo=jsonwebtokens&logoColor=fff&style=flat-square)](https://jwt.io/)                                                    | Access and refresh tokens                          |
| [![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=fff&style=flat-square)](https://www.mongodb.com/)                                                                  | Users, documents, usage records and profile photos |
| [![Mongoose](https://img.shields.io/badge/Mongoose-F04D35?logo=mongoosedotws&logoColor=fff&style=flat-square)](https://mongoosejs.com/)                                                           | Schemas and queries for MongoDB                    |
| [![Atlas Vector Search](https://img.shields.io/badge/Atlas%20Vector%20Search-00684A?logo=mongodb&logoColor=fff&style=flat-square)](https://www.mongodb.com/products/platform/atlas-vector-search) | Similarity search over the example translations    |
| [![OpenAI API](https://img.shields.io/badge/OpenAI%20API-412991?style=flat-square)](https://platform.openai.com/docs/api-reference)                                                               | One client for Gemini, OpenAI and other providers  |
| [![Workers AI](https://img.shields.io/badge/Workers%20AI-F38020?logo=cloudflare&logoColor=fff&style=flat-square)](https://developers.cloudflare.com/workers-ai/)                                  | bge-m3 embeddings for the example pairs            |
| [![Resend](https://img.shields.io/badge/Resend-000?logo=resend&logoColor=fff&style=flat-square)](https://resend.com/)                                                                             | Password reset and notification emails             |
| [![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=fff&style=flat-square)](https://www.docker.com/)                                                                      | Container for deployment                           |
| [![Render](https://img.shields.io/badge/Render-46E3B7?logo=render&logoColor=000&style=flat-square)](https://render.com/)                                                                          | Hosting for the API                                |
| [![Swagger](https://img.shields.io/badge/Swagger-85EA2D?logo=swagger&logoColor=000&style=flat-square)](https://swagger.io/)                                                                       | API documentation                                  |

### Frontend:

| Tool                                                                                                                                             | What it does                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------- |
| [![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff&style=flat-square)](https://www.typescriptlang.org/) | The whole code base                                |
| [![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=fff&style=flat-square)](https://vitejs.dev/)                               | Dev server and build                               |
| [![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=000&style=flat-square)](https://reactjs.org/)                           | Editor, dashboards, profile and admin pages        |
| [![JSZip](https://img.shields.io/badge/JSZip-555?style=flat-square)](https://stuk.github.io/jszip/)                                              | Unzipping and rebuilding DOCX files in the browser |
| [![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?logo=chartdotjs&logoColor=fff&style=flat-square)](https://www.chartjs.org/)            | Usage chart on the user dashboard                  |
| [![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?logo=tailwindcss&logoColor=fff&style=flat-square)](https://tailwindcss.com/) | Mobile-first styles                                |
| [![Figma](https://img.shields.io/badge/Figma-F24E1E?logo=figma&logoColor=fff&style=flat-square)](https://www.figma.com/)                         | Interface design                                   |

## Challenges and Solutions

> Challenge 1: Getting the terminology right

Nothing improved translations as reliably as better examples, so most of the effort went into the dataset described above. After that, I compared prompt structures, example counts and models, weighing translation quality against the cost per request.

> Challenge 2: Keeping up with the tools

In 2023, LangChain was still at version 0.0.x and changed every few weeks. When the documentation fell short, I read the source code.

In 2026, I moved the app off Azure. Atlas Vector Search replaced LangChain, FAISS and TensorFlow, so the examples now sit next to the rest of the data. Profile photos moved from Blob Storage into MongoDB, and emails now go through Resend.

## Key Takeaways 🍬

### Results Achieved

The app helped with commercial translation work in 2023 and 2024. Since the 2026 update, it runs on a smaller stack that is easier to maintain.

### Lessons Learned

Language models evolved faster than the app. In 2023, adding similar example translations to the prompt made the biggest difference. Today, general-purpose models handle much more of the terminology on their own, so for a tool like this I would start with an open-source model fine-tuned on the same dataset.

Keep the model behind a thin interface. Providers, model names and prices change every few months. Here, switching models is a single setting, and the rest of the app stays the same.

Documentation pays off. Coming back to the code years later was much faster wherever decisions had been written down.
