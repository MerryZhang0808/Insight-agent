# Page Patterns

Use this file as a living reference for reusable page-level patterns. Add only lessons that generalize beyond a single project.

## Pattern: Light Dossier

Use for vendor/protocol deep dives where Merry needs dense evidence, timeline, facts, and judgment on one or a few pages.

Typical structure:

- Short title and positioning line.
- Fact strip or timeline.
- Two to four evidence blocks.
- One strong conclusion block.
- Source tags kept close to the claims they support.

Works well when the page is more like a research card than a keynote slide.

## Pattern: Merry White Research Slide

Use when Merry wants a single-page research slide that can be directly reviewed by leadership: dense but readable, judgment-first, with diagrams/tables used to compress reasoning rather than decorate.

Typical structure:

- Top: small context line plus one large judgment title. The title should name the object and its role, scenario, or strategic direction, not just the topic.
- Body: two or three clear zones. Common layouts include left 1/3 context + right 2/3 mechanism, or top problem statement + bottom three evolution directions.
- Evidence/logic: use compact tables, labeled flow diagrams, layered stacks, or side-by-side cards. Each block should answer a different question, such as "where it fits", "why it matters", "what must evolve", or "what OS must govern".
- Bottom: short source strip or one-line conclusion. Keep it visually quieter than the main judgment unless it is the page's final takeaway.

Style rules:

- Prefer a white background with report-like structure: thin borders, section dividers, compact tables, and light fills.
- Avoid decorative gradients, large shadows, nested cards, and webpage/dashboard chrome. The page should feel like an analytical slide, not a landing page.
- Make diagrams vector-like and editable when possible, but keep the diagram in service of the reasoning path. Do not make a complete architecture map if the page only needs to prove one relationship.
- Use one dominant red judgment system across the page; do not mix multiple saturated palettes.

Color segmentation for Merry's research slides:

- Deep red (`#C40000`, `#8A0000`): page title, core judgment, critical risk, hard boundary, "must solve" points.
- Neutral gray (`#F6F7F8`, `#D8DEE3`, `#5B6670`): ordinary structure, background zones, table cells, secondary explanations.
- Light red (`#FFF0F0`, `#E6A0A0`): problems, constraints, governance gaps, audit/risk areas.
- Light amber (`#FFF7E6`, `#F59E0B`): enhancement direction, capability补齐, planning suggestions, generation/engine modules.
- Blue-gray (`#EDF3F8`, `#4F6478`): external interfaces, protocol boundaries, OS/system layers, a small number of technical keywords.
- Body text should stay black/charcoal. If a color does not encode meaning, remove it or turn it gray.

Content density rules:

- Dense pages are acceptable, but hierarchy must be obvious within three seconds: title judgment, major sections, then supporting cells.
- Prefer shorter labels plus concrete examples over abstract labels alone. For example, pair "Entity 标准对象层" with "订单、行程、商品、内容、地点、会话".
- When a page contains "current state + trend + recommendation", make the recommendation visually stronger than the market background.
- Avoid repeating the same claim in multiple zones. Let each zone own a different layer of the argument.

## Pattern: Protocol Map

Use when the page must show where mechanisms sit in an agent stack.

Typical structure:

- Left or top: layered stack or interface map.
- Right or bottom: legend explaining protocol / specification / platform pattern / cross-cutting layer.
- Use arrows only when direction matters.
- Avoid pretending the map is a strict OSI-like layer model if the real relationship is multi-surface.

## Pattern: Timeline With Meaning

Use when development trajectory is the insight, not just chronology.

Typical structure:

- Timeline nodes with dates.
- Phase labels that explain why each period matters.
- Quantitative adoption or ecosystem signals embedded in the relevant phase.
- A final "what this trajectory implies" block.

## Pattern: Comparison Matrix

Use when the user is confused by similar-sounding mechanisms.

Typical structure:

- Rows: mechanisms.
- Columns: interface surface, unit of abstraction, runtime role, what it does not solve, maturity.
- Keep cells short; push nuance into callouts.

## Pattern: Executive Synthesis Spine

Use after a report has accumulated several evidence and mechanism pages but still reads as a collection of cases.

Typical four-part reasoning spine:

- Common mechanism: normalize different cases into one shared process or control loop.
- Difference model: compare routes by one consistent variable such as evolution object, risk radius, maturity, or lifecycle stage.
- Trend and bottleneck: state the common direction, maturity difference, and current constraint.
- Planning implication: translate the bottleneck into shared infrastructure, staged permissions, and delivery priorities.

This is not a fixed four-slide template. Use it as a compression test. If the report cannot produce these four judgments, return to evidence normalization and route clustering before adding more case pages.

Do not let case names become the primary headings of the synthesis spine. Cases should support the judgment rather than define the report structure.

## Pattern: Light Dossier Boundary Page

Use when a page needs to explain the useful boundary of a technical mechanism: what fits, what does not fit, and how key vendors differ.

This pattern works especially well for OS/platform protocols, intent frameworks, skill ecosystems, agent access layers, or other mechanisms where Merry wants to avoid a vague "it can do everything" story.

Typical three-column structure:

- Left: adoption scope. Show the practical scenarios that fit the mechanism first, grouped by low-cost / medium-cost / high-risk boundary rather than abstract principles.
- Center: boundary logic. Explain why those scenarios fit by naming the compression criteria, such as single goal, structured parameters, risk tier, and returnable result; pair this with "over-boundary" signals like multi-step state machines, irreversible actions, unclear responsibility, and lost user relationship.
- Right: vendor capability comparison. Use a short matrix where rows are reusable capability dimensions and columns are the vendors/platforms being compared. Prefer five or fewer rows.
- Bottom/right callout: one synthesized judgment sentence that connects capability differences to strategic route differences.

Content separation rules:

- Do not repeat the same idea as "not suitable" in both the left scope column and the center boundary column. Let the left column name adoption scope; let the center column explain the mechanism.
- Do not repeat platform capability names in the center if the right matrix already compares capabilities. The center should be diagnostic, not vendor-specific.
- For long conclusion sentences, preserve judgment but reduce visual weight with a smaller font and relaxed line height.

Visual guidance for Merry's light dossier preference:

- Use white background, red as the primary judgment color, neutral gray for ordinary/supporting information, and a small amount of amber for caution/partial-support notes.
- Avoid broad green/orange/red "traffic light" panels unless the page is explicitly a status dashboard.
- If using support labels in comparison tables, keep "strong/support/partial" chips muted; the table should read like analysis, not a QA checklist.

## Pattern: Control Point Page

Use for AG-UI-like topics where the insight is human oversight, approval, interruption, or observability.

Typical structure:

- Agent runtime in the center.
- Control points around it: observe, approve, edit, interrupt, resume, audit.
- Show what happens if the control point is missing.

## Lesson Capture Format

When updating `output/page-review-log.md`, use:

```markdown
## YYYY-MM-DD · page-XX-{slug}

- Page goal:
- Merry feedback:
- Changes made:
- Reusable lesson:
- Should update skill reference? yes/no
```

Only update this file when the lesson is general. Project-specific opinions belong in `output/page-review-log.md`.
