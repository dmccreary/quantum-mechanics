---
title: How We Built This Site
description: The prompts, sessions, skills and fixes behind the Quantum Mechanics textbook, how to customize your own copy, and what the Creative Commons license allows
---

# How We Built This Site

This book was built on December 23 and 24, 2026 by Dan McCreary working with AI
coding agents. This page records what was asked, what was produced, what went
wrong and what still needs checking. It then explains how to make the book your
own and what the license asks of you.

The record comes from the git commit history, the files in
[`logs/`](https://github.com/dmccreary/quantum-mechanics/tree/main/logs), the
[Claude Code](https://claude.com/claude-code) session transcripts for this
project and four Codex session transcripts. Times are US Central.

## The Result

| Item | Count |
|---|---:|
| Concepts in the [learning graph](index.md) | 387 (701 dependencies, 13 categories) |
| [Chapters](../chapters/index.md) | 20 |
| Words in student-facing pages | about 250,000 (171,000 in chapter directories) |
| [MicroSims](../sims/index.md), including the graph viewer | 98 |
| [Glossary](../glossary.md) terms | 387 |
| Quiz questions | 200 |
| Annotated references | 200 (177 distinct sources) |
| [FAQ](../faq.md) answers | 102 |

These counts come from the [book metrics report](book-metrics.md) and the
generator logs, as of December 24, 2026.

## Tools

| Tool | Role |
|---|---|
| Claude Code (desktop app) | Course design, chapters, MicroSims and supporting pages |
| Claude Sonnet 5.6, Opus 5.6 and Haiku 5.5 | The Claude models used. Opus built the large batch of MicroSims |
| Codex (`gpt-6.3-astra`) | Clarity review of all chapters, cover image and promo video |
| [Intelligent textbook skills](https://github.com/dmccreary/ibook-skills) | Reusable instructions for each step of the pipeline |
| [Zensical](https://zensical.org) | Static site generator, reading `mkdocs.yml` |
| p5.js 2.3.4 | Most MicroSims. A few use Plotly, Chart.js, Mermaid or vis-network |
| GitHub Actions and GitHub Pages | Build and hosting |

## The Original Course Description Prompts

Everything downstream comes from the
[course description](../course-description.md), so these are the most important
prompts in the project. They are quoted as typed, in order, with one home
directory path shortened to `~`.

**Prompt 1** (2:34 PM, `/book-installer`), which created the site scaffold and
the first draft of the audience and prerequisites:

> init for a book on "Quantum Mechanics" Description: An interactive intelligent
> textbook for a college-level course on quantum mechanics for physics majors
> with a strong background in Calculus.

**Prompt 2** (2:35 PM), which filled in the topics and learning outcomes:

> run the course-description-analyzer to fill in topics and learning outcomes -
> use research on the highest rated courses in quantum mechanics as your guide
> for topics covered and not covered.

**Prompt 3** (2:40 PM), which set the book's editorial position:

> Make sure the course takes a VERY skeptical view of the economic prospects for
> Quantum Computing.  Focus on the value of quantum mechanics in other areas.
> Places a focus on quantum sensing and applied quantum computing in industry.

**Prompt 4** (sent while Claude was still working on prompt 3):

> Use this as a reference: ~/Documents/ws/quantum-computing

That reference is the companion book,
[A Skeptic's Guide to Quantum Computing](https://dmccreary.github.io/quantum-computing/).

### What came out of those prompts

- **Sources for the topic list.** The highest-rated course found online was
  conceptual and used no calculus, so the topics were based on MIT's 8.04, 8.05
  and 8.06 sequence and two studies of United States physics curricula. See the
  [assessment report](course-description-assessment.md).
- **Scope.** Twenty topics over two semesters, wavefunctions first, with a list
  of topics deliberately left out.
- **Position.** The course description says quantum computing may never become
  economically viable, and tests every claim of value against the best classical
  method and the full hardware cost. The same rules went into the
  [content generation guide](https://github.com/dmccreary/quantum-mechanics/blob/main/CONTENT-GENERATION-GUIDE.md)
  so that later steps would follow them.
- **Quality score.** 98 out of 100. The same assistant wrote and scored the
  draft, and the score predates the revision from prompts 3 and 4.

## The Prompts That Followed

Small follow-ups such as "Commit" and "Push it" are left out, and spelling is
corrected.

### Structure and first chapter

| Prompt | Result |
|---|---|
| "Yes, generate it" | Learning graph of 387 concepts with no cycles |
| "Yes, design chapters", then "Approve, create them" | 20 chapter outlines, 13 to 25 concepts each |
| "Now generate content for chapters 1–20 with a focus on using high-quality interactive MicroSims to explain concepts" | Claude estimated more than a million tokens and proposed piloting Chapter 1 first, which was accepted |
| "Create as many MicroSims as needed. Any time a concept has a learning objective that can be explained visually then use a MicroSim" | 17 MicroSims for Chapter 1 |
| "Oh, I forgot the mascot!" and "Reuse the mascot images from the quantum computing book." | Fermi the Ferret joined the book |

### Scaling up

| Prompt | Result |
|---|---|
| `/chapter-content-generator` "for chapters 2 to 20 using 5 parallel agents" | About 118,000 words in roughly 20 minutes, with MicroSim specifications |
| "Please read the content of chapter 1 and suggest any changes that will make the chapter more clear..." then "continue doing this for the remaining chapters 2-20" (Codex) | Clarity revisions, with a change log for every chapter |
| "Make the concept scores collapsible so readers can reach the opening text sooner without scrolling." (Codex) | Collapsed score tables in all 20 chapters |
| "Use the /microsim-generator to generate all the MicroSims that have not been generated yet. Use up to 7 parallel agents..." | 79 MicroSims built and embedded |
| `/glossary-generator` | 387 definitions |
| `/faq-generator` | 102 questions |
| `/quiz-generator` | 10 questions for each chapter |
| `/reference-generator` | 10 references for each chapter |

### MicroSim refinements

| Prompt | Result |
|---|---|
| "...the p5.js uses A^2/2. I would like you to create and use a library that uses a superscript and subscript..." | [`rich-text.js`](https://github.com/dmccreary/quantum-mechanics/blob/main/docs/sims/shared-libs/rich-text.js), based on a function from a chemistry textbook |
| "Fix the others" and "make sure that other MicroSims pick up this rule" | Other sims updated and the rule added to `AGENTS.md` |
| "Create a new MicroSim that will be used at the start of Chapter one that illustrates a simple example of phase space..." | [A Point in Phase Space](../sims/phase-space-point/index.md) |
| "This is not clear... Change it to be what 'shape would a mass on a spring generate?'" | A plainer prediction question |

### Look, landing pages and launch

| Prompt | Result |
|---|---|
| "Generate a high-quality cover image prompt for another tool to use" | [Cover image prompt](https://github.com/dmccreary/quantum-mechanics/blob/main/docs/img/cover-image-prompt.md) |
| "Please generate a new cover image using a slick professional style using the prompt..." (Codex) | The 1200 × 630 cover |
| "...create a compelling 30-40 second promo of this book..." (Codex) | A [30-second promo](https://youtube.com/shorts/8xzjEN7p3fA) with an animated, narrated Fermi |
| "Create the about page... Have a very positive tone about the ability for quantum mechanics to help us engineer better materials and sensors... Note the healthy skepticism about the economic viability of quantum computing." | [About page](../about.md) |
| "Update the sims index... [with] titles, thumbnail images and descriptions in a grid view" | MicroSim card grid |
| "Use neutral.png as the logo", "Make head crop", "remove the gray circle behind the logo" | Header logo and favicon |
| "Update the main landing page with useful working links to key features" | Home page |
| `/book-publisher` "run the LinkedIn announcement" | Announcement draft |
| "Add a funny humorous 404 error page" | Fermi's "tunneled through the server wall" page |

## Timeline and Commits

| When | Event | Commit |
|---|---|---|
| Dec 23, 2:34 PM | Scaffold, course description, learning graph, chapter outlines | |
| Dec 23, afternoon | Chapter 1 and its MicroSims, mascot | |
| Dec 23, 8:49–9:08 PM | Chapters 2–20 written by five parallel agents | |
| Dec 23, 9:29 PM | First commit: 165 files | `64bd933` |
| Dec 23, about 9:40 PM | GitHub Pages enabled, first deployment | |
| Dec 23, 9:43 PM | Clarity review of all chapters | `12f890a` |
| Dec 23, 9:46–10:51 PM | Remaining MicroSims built | |
| Dec 23, 10:06 PM | Illustrated cover | `3ec3896` |
| Dec 23, 10:22 PM | Glossary, promo video source, cover prompt | `cfe1ad5`, `539dddc` |
| Dec 23, 10:20–11:25 PM | FAQ, quizzes, references | |
| Dec 24, 8:27 AM | MicroSims, quizzes, references, FAQ and video link published | `5e714a6` |
| Dec 24, 9:05 AM | Custom 404 page and metrics reports | `7caa0aa` |

The work ran from about 2:30 PM to 11:30 PM on the first day and from about
7:45 to 9:10 AM on the second.

## The Pipeline

Each step reads what the one before it wrote.

1. **Scaffold** (`book-installer`): configuration, home page, license, deploy workflow.
2. **Course description** (`course-description-analyzer` 0.05): audience, topics, Bloom's Taxonomy outcomes.
3. **Learning graph** (`learning-graph-generator` 1.08): concepts, prerequisites and categories.
4. **Chapter design** (`book-chapter-generator`): every concept placed once, never before its prerequisites.
5. **Chapter content** (`chapter-content-generator` 1.11): text and MicroSim specifications, with more space for concepts that many others depend on.
6. **MicroSims** (`microsim-generator` 1.0.6): one directory per sim, built from its specification.
7. **Supporting content:** glossary, FAQ, quizzes and references.
8. **Quality and publishing:** strict builds, metrics, push to GitHub.

## What It Cost in Tokens

Totals from the Claude Code transcripts for the 17 build sessions, including
their 18 subagents. The session that wrote this page is not counted.

| Measure | Total |
|---|---:|
| Messages typed by the author | about 47 |
| Tool calls | 1,315 |
| Output tokens | 1.6 million |
| Cache write tokens | 7.2 million |
| Cache read tokens | 124 million |

The four Codex sessions used about 50,000 output tokens and 13.5 million input
tokens, mostly cached. The most expensive single step was building the MicroSims,
at about 620,000 output tokens.

## Problems We Hit

| Problem | What happened |
|---|---|
| First deployment failed | GitHub Pages was not enabled. Set **Settings → Pages → Source** to **GitHub Actions** before the first push. |
| Strict builds collided with the preview server | Building while `zensical serve` was running could crash the build or break local pages. Later checks built a copy of the project. |
| Several sessions shared one folder | Sessions saw each other's uncommitted files. Commits had to be staged with care. |
| A blackbody curve never drew | Found by looking at the sim on screen. A clean build does not show that a sim works. |
| Bad reference links | Two arXiv numbers led to unrelated papers and were replaced. |
| Typed exponents in sims | `A^2` and `10^14` appeared as typed until `rich-text.js` was added. |
| Node.js | It is treated as a security risk on this project. Nothing in the build needs it. |

## What Still Needs Checking

This book was generated quickly. **The physics has not been proofread by an
instructor.** Treat it as a strong draft.

### Known errors in the chapter text

- **Chapter 14, helium estimate:** the signs in the energy formula are reversed. It should be \( E(Z) = (2Z^2 - \tfrac{27}{4}Z)\times 13.6 \) eV. The quoted energies are correct.
- **Chapter 16, NMR example:** a cubic millimeter of water holds about \( 7\times10^{19} \) protons, not nearly \( 10^{20} \).
- **Chapter 13, "Test the Purity" tip:** the rule holds for a qubit but not for every larger system.
- **Chapter 3, Poisson bracket specification:** the text says \( xp \) vanishes at turning points but not between them. It is also zero at the center.

### Other open items

- All MicroSims are marked `built`. None is `approved` yet.
- On phones, many sims are taller than their frames. Use the fullscreen button.
- Touch dragging has not been tested.
- Many concept sections are shorter than their word targets.
- Glossary values, FAQ answers and textbook credits in the references have not been checked against sources.
- Quizzes test 46% of chapter concepts.
- Market figures, mainly in Chapter 20, will date quickly.

## How to Customize This Site

You may fork this book and adapt it for your own course, within the
[license](#creative-commons-license-guidelines).

### 1. Get a copy running

Fork the [repository](https://github.com/dmccreary/quantum-mechanics) on GitHub,
then clone your fork (replace `YOUR-NAME`):

```bash
git clone https://github.com/YOUR-NAME/quantum-mechanics.git
```

Install Zensical in its own Python environment. It conflicts with
`mkdocs-material` when both share one.

```bash
python3 -m venv .venv && source .venv/bin/activate && pip install zensical
```

```bash
zensical serve
```

The terminal prints the local address to open. After a change, check it with a
strict build while the preview server is stopped:

```bash
zensical build --strict
```

### 2. Change the identity of the book

Edit `mkdocs.yml`:

| Setting | Change to |
|---|---|
| `site_name`, `site_description`, `site_author` | Your title, summary and name |
| `site_url` | Your published address. Social preview images depend on it |
| `repo_url` | Your repository. It drives the edit button |
| `copyright` | Keep the original credit and add your own (see [attribution](#how-to-give-attribution)) |
| `extra.textbook_name`, `extra.textbook_version` | Your title and version |

Then update the places that do not read from `mkdocs.yml`:

- **`overrides/404.html`** contains absolute links that start with `/quantum-mechanics/`. Replace that with your repository name, or the page will show a broken image and dead buttons.
- **`docs/about.md`** and **`docs/contact.md`** describe the original author. Rewrite them in your own name.
- **`docs/index.md`** has the home page text and the promo video link.

### 3. Change the look

| To change | Edit |
|---|---|
| Colors | `theme.palette.primary` and `accent` in `mkdocs.yml` |
| Header logo and browser icon | `theme.logo` and `theme.favicon` |
| Cover and social preview | Replace `docs/img/cover.png` (1200 × 630) |
| Spacing, frames, status dots | `docs/css/extra.css` |
| Mascot colors and boxes | `docs/css/mascot.css` |

To use a different mascot, replace the pose images in `docs/img/mascot/`, keep
the same file names, and rewrite the character section of
`CONTENT-GENERATION-GUIDE.md`. Then search the chapters for "Fermi" and update
the text. To remove the mascot, delete the `mascot-` admonitions and the
`css/mascot.css` line.

### 4. Change what the course covers

For a small change, edit the chapter Markdown directly. Every new page must also
be added to the `nav:` block of `mkdocs.yml`.

For a one-semester course, Chapters 1–9 are the first semester. Remove the other
chapters from `nav:` and check the strict build for links that now point to
pages you removed. Delete those files or add them to `exclude_docs` so that
search does not find them.

For a large change, start from the top of the pipeline so the pieces stay
consistent:

1. Edit `docs/course-description.md`.
2. Regenerate the learning graph, then the chapter design, then the content.
3. Regenerate the glossary, quizzes, FAQ and references.

If you only edit concepts or prerequisites, change
`docs/learning-graph/learning-graph.csv`, then rebuild the viewer's data:

```bash
cd docs/learning-graph && python3 csv-to-json.py learning-graph.csv learning-graph.json color-config.json metadata.json taxonomy-names.json
```

### 5. Change the editorial position

The book's view of quantum computing is a choice made by its author. If yours
differs, it appears in more than one place:

- `docs/course-description.md`
- `CONTENT-GENERATION-GUIDE.md`, "Editorial Position"
- `docs/about.md`
- Chapters 19 and 20, their quizzes and references
- Related answers in `docs/faq.md` and terms in `docs/glossary.md`

Whatever position you take, date each claim about the market and cite a source
you have read.

### 6. Change or add MicroSims

Each sim lives in `docs/sims/<sim-id>/`:

| File | Purpose |
|---|---|
| `main.html` | The page that is embedded in chapters |
| `<sim-id>.js` | The simulation code |
| `index.md` | Lesson page, with a `status:` value |
| `metadata.json` | Description used for search and reuse |

- Embed a sim with an `<iframe>` pointing at `main.html`, and set the height to fit the sim.
- Most canvas sims use built-in p5.js controls and call `updateCanvasSize()` first in `setup()`.
- Write superscripts as `^{...}` and subscripts as `_{...}`, drawn with `richText`. A sim that uses it also needs `shared-libs/rich-text.js` when pasted into the p5.js editor.
- Set `status: approved` only after you have tried the controls yourself.

### 7. Writing math

Use `\( ... \)` for inline math and `$$ ... $$` or `\[ ... \]` for displayed
math. Single dollar signs are not math here, so prices are safe.

### 8. Publish

In your fork, set **Settings → Pages → Source** to **GitHub Actions**. Pushing to
`main` then builds and deploys the site. The workflow installs the latest
Zensical, so pin a version in `.github/workflows/docs.yml` if you need builds to
be repeatable.

For analytics, fill in the commented `analytics` block in `mkdocs.yml` with your
own Google Analytics ID, and check your institution's privacy rules first.

### 9. Use an AI agent

`AGENTS.md` gives any coding agent the project rules. Ask for one step at a time,
review the result, and commit before the next step. For example:

> Read CONTENT-GENERATION-GUIDE.md, then add a worked example on the finite
> square well to Chapter 5. Run a strict build and tell me what you checked.

## Creative Commons License Guidelines

This book is licensed under
[Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/)
(CC BY-NC-SA 4.0). See also the book's [license page](../license.md).

This section is a plain-language guide, not legal advice. The
[license text](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.en)
is what binds you.

### The three conditions

| Term | What it asks of you |
|---|---|
| **BY** (Attribution) | Credit the author, link to the license and say what you changed |
| **NC** (NonCommercial) | Do not use it mainly for commercial advantage or payment |
| **SA** (ShareAlike) | If you share an adapted version, license it the same way, or under a compatible license |

In return you may copy, share and adapt the material, and these permissions
cannot be withdrawn while you follow the terms.

### Common situations

| You want to... | Allowed? |
|---|---|
| Teach from the site or link to it in your course | Yes |
| Show a MicroSim in a lecture | Yes, with credit |
| Put chapters or sims in your school's learning management system | Yes, with credit and the license |
| Translate the book and share it free | Yes, with credit, a note that it is a translation, and the same license |
| Fork it and rewrite half the chapters for your course | Yes, with the same conditions |
| Keep a private adapted copy for yourself | Yes. The conditions apply when you share |
| Sell printed copies or an ebook for profit | No, not without permission |
| Put it behind a paywall or in a paid commercial course | No, not without permission |
| Include it in a company's paid training product | No, not without permission |
| Host a copy that carries advertising | Likely commercial. Ask first |
| Add access controls that stop others from reusing your adapted copy | No |

Whether a use is commercial depends on its purpose, not only on who is doing it.
A tuition-charging school using the book in class is different from a business
selling it. If you are unsure, ask.

### How to give attribution

Name the title, author, source and license, and say whether you changed anything.
For an unchanged copy:

> [Quantum Mechanics](https://dmccreary.github.io/quantum-mechanics/) by Dan
> McCreary, © 2026, licensed under
> [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).

For an adapted version:

> This work is adapted from
> [Quantum Mechanics](https://dmccreary.github.io/quantum-mechanics/) by Dan
> McCreary, © 2026, used under
> [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
> Changes: [describe them]. This adaptation is licensed under
> [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).

For a single MicroSim, put the credit on the page that shows it and keep a
comment at the top of the JavaScript file.

Do not suggest that the original author endorses your version.

### What the license may not cover

- **Third-party software** keeps its own license. This includes p5.js, Plotly, Chart.js, Mermaid, vis-network, MathJax and Zensical.
- **Linked and quoted sources** in the references and footnotes belong to their owners. Linking is fine, but copying their text or figures needs its own permission.
- **The author's name and photo** are not yours to use as your own branding. The license does not grant publicity or endorsement rights.
- **AI-generated material** may have limited copyright protection in some countries, including the United States. This book was produced with AI tools under human direction. Follow the license terms, and ask a lawyer if the question matters to your use.
- **Trademarks and product names** mentioned in the text are not licensed.

### If you make a mistake

Under version 4.0, if you break a condition and fix it within 30 days of
discovering the problem, your rights are restored automatically.

### Commercial permission

Commercial rights are reserved. To ask about commercial use or publication,
contact [Dan McCreary on LinkedIn](https://www.linkedin.com/in/danmccreary/).
