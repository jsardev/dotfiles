---
name: jsardev-design-init
description: JSARDev Design stage 1 — start a design project in OpenPencil. Takes a product description, asks only for missing facts, creates or opens the Cloud document, and builds the Mood board page from real references using inspo/designtaste. Use when starting a new design project or when the Mood board page does not exist yet.
---

# JSARDev Design — Init

Stage 1 of the JSARDev Design pipeline: brief + Mood board. End this stage by asking the user to choose references. Do not create directions, tokens or components.

## 1. Resolve the Cloud document

- Check `list_workspaces` and `list_documents`. Work in the workspace at design.jsarnowski.com; if several workspaces are returned, ask one question.
- Resolution order: document named by the user → document already open for this project → exact name match in the workspace → otherwise ask one question. Never silently create a duplicate.
- For a new project, create the document in the Cloud workspace (`create_document`, kind `design`), named `<Product> — design` from the brief's product name (confirm the name in the brief round if it is unclear), and open its link in the T3 Code in-app browser when available so the editor is active. Never create or save a local `.fig` file.
- If the chosen document already has a `Mood board` page, do not create another one: route to `jsardev-design-directions` when it has a selection, otherwise resume and update the existing page in place.
- Note the `document_id`. Pass it explicitly to every OpenPencil tool call.

## 2. Brief — ask only for missing facts

Write the brief from the invocation first. Ask one round of at most five questions only for facts that are missing and change the design; give a recommended answer to each. If the description already answers a field, do not ask it again. State any assumption you made.

Mandatory fields, asked in this priority order when missing:

1. **Product & real facts** — what it is, what it does, real claims/numbers/assets available. Never invent metrics, testimonials or logos.
2. **Key screen** — the one screen the directions will show (e.g. landing hero, dashboard, onboarding). If the user does not name one, propose the obvious one and confirm.
3. **Platform** — ask whenever the invocation does not state it explicitly; never assume Desktop silently. Options:
   - **Desktop** (web or desktop app) — viewport `1440×1024` unless told otherwise;
   - **Mobile** (app or web) — viewport `390×844` unless told otherwise;
   - **Other** (tablet, TV…) — the user names the viewport.
   If the product spans desktop and mobile, ask which one the key screen is for. Record only Desktop / Mobile / Other, not web-vs-app distinctions.
4. **Theme modes** — Light, Dark, or both. Always ask this in the brief even if the rest is given; it counts toward the five-question cap.
5. **Tone / vibe** — concrete (editorial, warm, technical, playful, austere…), not "clean and modern".

Optional fields — if missing, do not spend a question on them; state the assumption in the brief:

- **Audience & job** — who uses it and what they are trying to do.
- **Language of the UI copy** — default: the conversation language unless the product says otherwise.
- **Copy frame** — voice, core vocabulary (what things are called), casing for labels/headings. Input for `better-writing` later.
- **Brand color** — default "from chosen direction".
- **Material** — real screenshots, photos, copy or none; default none.
- **Avoid / anti-references** — what to stay away from (styles, competitors, clichés); default none.

Ask a short follow-up round (at most two questions) only when an answer is contradictory or opens a decision that changes the design; otherwise proceed with stated assumptions.

Write the brief in the conversation language. As soon as the brief is settled — before searching for references — create the page lazily with `create_page { name: "Mood board" }` if needed and write the `Design brief` Spec via `create_spec`, opening the Markdown with `# Design brief` (the heading names the Spec layer). Include: brief fields, platform and viewport, theme modes, brand color status, language, copy frame, avoid list, date. Update it after the references are added.

## 3. Gather real references

Use the configured MCP servers; never search from memory and never invent a screenshot or palette.

- `inspo__search_screens` — primary source. Run 2–3 targeted queries from the brief (industry/style/vibe/platform) with `detail: "standard"` or `"full"`. For Mobile briefs pass `device: "mobile"`; for Desktop use the default `device: "desktop"`. For the strongest candidates, call `inspo__get_design_system` for fonts, palette and type ramp, and `inspo__find_similar` if you need neighbours.
- `designtaste__search_sites` — curated websites that fit the category/vibe, for Desktop screenshot references. Use `designtaste__search_fonts` when you need to check a font or find a free/open face. For Mobile briefs use designtaste only for fonts and palettes, never as screenshot cards (its captures are desktop-only).

Keep the search budget to about ten search tool calls before picking. Pick **4–6 references**: mostly peers from the same category plus at least one adjacent or unexpected reference. Every reference must match the brief's platform — no cross-device exceptions; adjacent references differ by category or vibe, not device.

For each finalist, fetch the screenshot and look at it before building the card (view the image or `magpie-vision__analyze_image`). Reject and replace a reference when:

- it is the wrong device or aspect ratio,
- it does not show the key-screen kind of content,
- the screenshot is unreadable (cookie wall, blur, placeholder, mostly empty, clipped).

If an image cannot be fetched or inspected, drop it — never guess. Record rejected candidates with a one-line reason in the `Reference selection` Spec.

For each accepted reference record: title/source URL, screenshot image URL, palette from the tool (hex values — do not eyedrop), fonts, and two short note lists: **Borrow** and **Skip**.

## 4. Build the `Mood board` page

- The page exists from step 2. If it already exists, update it in place and never duplicate cards.
- Keep the `Design brief` Spec up to date.
- Lay out reference cards on a tidy grid with 32 px padding and 32 px gaps on a 1440-wide canvas:
  - Desktop brief: 3 columns, landscape cards;
  - Mobile brief: 4 columns, portrait cards in phone proportions (~390×844);
  - do not mix card proportions on one board.
- Each card contains:
  - screenshot as an image fill (set via `set_image_fill`; fetch the image bytes from the tool-provided URL to a temporary file/data URL when needed),
  - title and the live source URL as text,
  - palette swatches with hex values,
  - font names,
  - **Borrow** bullets and **Skip** bullets.
- If an image cannot be embedded, keep the card with a link and say so in the report; never fake a screenshot.
- Add a `Spec` block `Reference selection` with: candidate ordering and what each reference contributes, `Recommended picks:` 2–3 references, and `Rejected:` candidates with reasons.
- Export the Mood board with `export_image` and inspect it for overflow, broken wrapping, missing images or clipping; fix what is broken before stopping.

## 5. Stop

Before reporting, verify the self-check:

- brief is complete, including platform and viewport;
- 4–6 references in the right composition (peers + at least one adjacent), every one platform-matched and visually checked;
- the Mood board was exported and inspected;
- `Design brief` and `Reference selection` Specs are written, including recommended picks and rejected candidates.

Report the document/page, the references with one-line strengths and the recommended picks, and ask the user to pick 2–3 references they want to drive the directions (or name what to reject). If the user replies in this session, record their choice in `Reference selection` as `Selected references: <list>`; otherwise `jsardev-design-directions` records it when the user replies. If the user rejects all references, re-gather with a note of the rejection instead of duplicating cards. Do not start `jsardev-design-directions` work in this stage.
