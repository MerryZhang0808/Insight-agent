---
name: page-by-page-html
description: Use when Merry wants to create HTML visual materials one page at a time, discuss and revise each page interactively, and capture reusable page-design lessons into project notes or this skill. Best for exploratory report pages, protocol maps, deep-dive cards, infographics, and chapter-by-chapter HTML drafts rather than generating a complete deck in one pass.
---

# Page-by-Page HTML

## Purpose

This skill supports Merry's preferred exploratory workflow: generate one HTML page, review it together, revise it, then capture what was learned before moving to the next page.

Use it for:

- One-page HTML prototypes for a report, slide, infographic, protocol map, or deep-dive card.
- Iteratively building a larger HTML artifact page by page.
- Distilling reusable visual/content rules from each page into durable notes.

Do not use it for one-shot full deck generation. Use `content-designer` when the task is to consume `output/Research.md` and directly produce a complete `Slides.md` plus `presentation.html`.

## Loop Levels

Page-by-page is a local optimization loop. For multi-page insight reports, combine it with chapter synthesis and executive compression loops. Technical insight projects must read `../content-designer/insight-compression-methodology.md` before sustained page production.

### Loop A: Page Loop

Optimizes one page's thesis, evidence, structure, and visual clarity.

### Loop B: Chapter Synthesis Loop

After every 3-5 pages or one technical direction, pause page production and determine:

- Which technical routes have emerged?
- Do the routes use one consistent classification variable?
- Which pages are primary evidence, supplementary evidence, or redundant?
- What is the chapter's one-sentence industry judgment?
- What planning implication follows from the evidence?

If these questions cannot be answered, return to case normalization and mechanism clustering before generating more pages.

### Loop C: Executive Compression Loop

Before final visual closeout, test whether the material can express:

- one common mechanism;
- one difference or maturity model;
- the main industry trend and current bottleneck;
- one actionable roadmap or decision implication.

This is a synthesis test, not a mandatory four-page template.

## Working Loop

For each page, run this loop:

1. **Page brief**
   - Identify the page's role in the larger report.
   - Confirm the page type: `cover`, `map`, `timeline`, `comparison`, `deep-dive`, `mechanism`, `decision framework`, `summary`, or `other`.
   - Identify source files and claims that support the page.
   - Define the one-sentence takeaway Merry should judge.
   - State how this page advances the chapter thesis and whether it is a main-argument page or an evidence page.

2. **Page spec**
   - Write a compact spec before coding:
     - page title
     - core takeaway
     - information blocks
     - visual layout
     - source references
     - open risks or missing evidence
   - Keep this spec in the conversation unless Merry asks to save it.

3. **Single-page HTML**
   - Generate or update exactly one page HTML file.
   - Default path: `output/pages/page-XX-{slug}.html`.
   - If the project already has a stronger convention, follow it.
   - The page must be self-contained unless the project explicitly has an assets folder.

4. **Visual check**
   - Open or render the page when possible.
   - Check text overflow, spacing, hierarchy, mobile/desktop basics, source labels, and whether the page's core takeaway is visually obvious.

5. **Merry review**
   - Present the file path and a short review prompt.
   - Ask for page-level feedback: thesis, structure, density, visual feel, missing evidence.
   - Do not proceed to the next page until the current page direction is accepted or clearly paused.

6. **Revision**
   - Apply feedback to the same page file.
   - Keep the edit scoped to that page unless Merry asks to change global style.
   - Classify the feedback before editing: `thesis`, `evidence`, `information structure`, or `visual execution`.
   - If the same page reaches three revisions without convergence, stop visual editing and rewrite the page brief.
   - If the layout is replaced twice, treat the problem as information structure rather than trying a third visual treatment.

7. **Lesson capture**
   - Update project-level `output/page-review-log.md` with what changed and why.
   - Add reusable page-design lessons to `output/Run-Trace.md` as R4 candidates when the project has a Run-Trace file.
   - Update this skill's reference files only after the lesson is reusable across future projects and Merry has approved it, not merely specific to one topic.

8. **Synthesis checkpoint**
   - Trigger Loop B after 3-5 pages or the end of a technical direction.
   - Merge, downgrade, or remove pages that repeat the same evidence or judgment.
   - Do not continue generating case pages when the chapter cannot yet state its technical routes and one-sentence conclusion.

## Output Rules

- One page per turn unless Merry explicitly asks for multiple.
- Prefer direct HTML/CSS/JS in a single file for prototypes.
- Avoid external CDN by default. If an external library is necessary, state why before using it.
- Keep source-backed claims visible through concise source tags, footnotes, or a source strip.
- Never invent facts to fill a visual gap. Mark the gap or simplify the page.
- A page can be visually rich, but it must still be a research artifact: clarity beats decoration.

## Visual Modes

Choose the mode that fits the page:

- **Light dossier**: white/light background, dense research card, suitable for vendor/protocol deep dives.
- **Dark stage**: black/dark 16:9 presentation page, suitable for keynote-like delivery.
- **Canvas map**: one-page system map, layered architecture, protocol landscape, or relationship graph.
- **Long-scroll explainer**: when a page needs vertical reading rather than slide framing.

Do not force all pages into the existing Dark + Grid style. Select the style from the page's job.

## Page Acceptance Criteria

Before calling a page ready, check:

- The page has one dominant takeaway.
- The layout matches the information type.
- Important text is readable and not overflowing.
- Dense pages still have a clear scan path.
- Claims, numbers, and timelines are source-backed.
- The page can be discussed independently without requiring the whole report.
- The page has a clear role in the larger report and does not duplicate another page's narrative job.
- Any reusable lesson has been captured.
- Long-term lesson updates have Merry approval; otherwise they remain candidates in `output/Run-Trace.md` or `output/page-review-log.md`.

## References

Read `references/page-patterns.md` when choosing a page type, diagnosing a page, or deciding whether a lesson should be added to the skill.
