---
title: "Sunny Clock"
introduction: "Offline Android game that teaches children to read and set an analog clock. Built in Godot 4, with eleven levels and a bonus, animated characters and a story that ties them together."
summary: "Offline Android game that teaches children to read and set an analog clock. Built in Godot 4, with eleven levels and a bonus, animated characters and a story that ties them together."
seoTitle: "Sunny Clock: Educational Game in Godot 4"
seoDescription: "Offline Android game that teaches children to read and set an analog clock. Built in Godot 4, with eleven levels and a story that ties them together."
mainTag: side project
tags:
  - Godot 4
  - GDScript
  - Android
  - Game Design
  - Localization
---

## Goals and Requirements

There are plenty of apps for kids. Good luck finding one with no ads, no "buy diamonds to open the chest", no "three free levels, then ask your parents", and with learning content that someone has actually checked. So when it came to teaching the clock, I thought: why not build it myself?

Initial requirements:

- Teach reading and setting the time step by step, from building the clock face to whole sentences like "set the clock to quarter past six"
- Work fully offline, with no accounts, ads, analytics or purchases
- After a mistake, give a hint that gets clearer with each try
- Voice every instruction in three languages, so a child who cannot read yet can still play

## Game Design

Teddy's guide clock falls apart at the start of a hike, and the child rebuilds it with Sunny's help. The game is one hike from morning to night: each of the 11 levels is a stop on the trail and teaches one step, from putting the clock face together to setting a time the game reads out loud. Each level unlocks the next, and a bonus level opens once the trail is done.

![build, quarter and minute-dot levels](/images/work/sunny-clock/build-read-count.jpg "Building the clock, reading quarter hours and counting the minute dots")

## Tech Stack

| Tool                                                                                                                                                              | What it does                                                                                |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| [![Godot 4.7](https://img.shields.io/badge/Godot%204.7-478CBF?logo=godotengine&logoColor=fff&style=flat-square)](https://godotengine.org/)                        | Game engine, scenes, animation rigs and the Android export                                  |
| [![GDScript](https://img.shields.io/badge/GDScript-355570?style=flat-square)](https://docs.godotengine.org/)                                                      | Game logic: clock rules, curriculum, scoring, saves and screens                             |
| [![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=fff&style=flat-square)](https://www.python.org/)                                      | Scripts that assemble the layered level art and character rigs and generate the voice clips |
| [![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=fff&style=flat-square)](https://astro.build/)                                            | The landing page in three languages                                                         |
| [![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?logo=githubactions&logoColor=fff&style=flat-square)](https://github.com/features/actions) | CI that imports resources, checks generated content and runs the headless test suite        |

## Challenges and Solutions

> Challenge 1: Building a whole game, step by step

Story first, then a rough demo, and only then art, voice and polish. I started in React and soon moved to Godot 4, which handles touch and animated characters far better.

A game this size falls apart without rules. Every screen has a design note, and every task gets its own branch, a review and the full test suite before it lands as one commit. Headless Godot tests check the clock logic, content and whole level flows in CI, and after each visual change a script renders every screen in all three languages, so I can review them side by side.

> Challenge 2: Bringing the characters to life

Not everything could be solved in code, so I picked up design tools. I drew the clock in Photoshop and Teddy in Affinity as layered files, and scripts cut them into the parts the game animates.

![trail, lantern path and gate](/images/work/sunny-clock/trail-map.jpg "The trail map and two of the levels")

## Landing Page

An Astro site in three languages, with the characters animated from the game's own rigs. It is live at [sunnyclock.annaburd.me](https://sunnyclock.annaburd.me).

## Key Takeaways 🍬

### Results Achieved

The game is finished and in playtesting: 11 levels, a bonus and a story in three languages. No ads, no purchases, no tracking. It doesn't even ask for internet access.

### Why I Built It

I love two things: helping kids learn and building software, and Sunny Clock is where they meet. I made it for the little ones close to me, and my inner child loved every minute of it. Now it's for any child who wants to learn the clock. There's nothing in it but learning and play.
