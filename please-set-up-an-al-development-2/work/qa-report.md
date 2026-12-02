# QA Report — Flashcard Study App

Date: 2026-12-01
Target: `outputs/index.html`
Method: Static inspection, JavaScript syntax check, and local source validation. A live browser pass was attempted, but the available in-app browser rejected `file:` URL navigation under its security policy.

## Summary

Overall result: **PASS — no implementation defects found by the available checks.**

All requested behaviors are implemented in the single HTML file. Live browser interaction and pixel-level phone rendering could not be exercised in this environment; the responsive result below is therefore based on source inspection.

## Feature results

| Feature | Status | Steps / checks | Expected | Actual | Severity |
|---|---|---|---|---|---|
| 3+ Q&A cards | PASS | Inspected `flashcards` array and counted entries/fields. | At least 3 cards, each with a Question and Answer. | 3 cards are present; all have non-empty `question` and `answer` values. | — |
| Question-first display | PASS | Inspected initial markup and initial state (`currentIndex = 0`, `showingAnswer = false`). | One card starts on its Question side. | Initial label is `Question`, progress is `Card 1 of 3`, and render logic selects the question. | — |
| Click/keyboard flip | PASS (static) | Inspected semantic card control and click handler. | Clicking or activating the card toggles Question/Answer. | The card is a `button`; browser button keyboard activation is supported, and its click handler toggles `showingAnswer` before re-rendering. | — |
| Next navigation | PASS (static) | Inspected `next-button` click handler. | Next advances exactly one card. | The handler increments `currentIndex` until the last card. | — |
| Reset to Question on Next | PASS (static) | Inspected navigation state update. | Moving to another card shows its Question. | Navigation sets `showingAnswer = false` before `renderCard()`. | — |
| Progress indicator | PASS (static) | Inspected initial markup and `renderCard()`. | Show accurate current card and total after navigation. | Progress is rendered as `Card ${currentIndex + 1} of ${flashcards.length}` and is `aria-live="polite"`. | — |
| Restart on last card | PASS (static) | Inspected button-label and last-card navigation branches. | Last card shows `Restart`; activation returns to card 1 and restores `Next`. | Label changes to `Restart` at the final index; activation sets index to 0, resets to Question, and re-renders `Next`. | — |
| Clean centered layout | PASS (static) | Inspected CSS layout and hierarchy. | Focused, centered layout with readable card and clear controls. | Body uses centered grid placement; main content is constrained to `36rem`; title, instruction, progress, card, and primary button follow the specified order. | — |
| Phone-width responsiveness | PASS (source inspection; live render unavailable) | Inspected viewport meta, min-width, padding, fluid widths, and media rules. | No horizontal scrolling; card and primary control remain usable on phone widths. | Viewport meta is present; body has 16px horizontal padding; main/card/button use fluid `width: 100%`; card text wraps; short-height screens use natural top alignment. | — |

## Additional checks

- JavaScript syntax check passed with `node --check` on the extracted script.
- No external script, stylesheet, library, or API dependency is referenced.
- Focus-visible styles are provided for the card and navigation button.
- Reduced-motion handling is provided through `prefers-reduced-motion`.
- `outputs/index.html` was not modified during this audit.

## Environment limitation

The available in-app browser rejected opening the local HTML file because `file:` navigation is blocked by browser security policy. Therefore, no live click, keyboard, screenshot, or viewport resize result is claimed here. The only follow-up recommended is a manual browser smoke test of the same flows at desktop and phone widths when a local-file browser target is available.
