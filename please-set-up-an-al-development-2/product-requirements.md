# Product Requirements

## Status

Baseline approved for implementation from the boss’s assignment.

## Product goal

Create a clean, centered, single-page flashcard study app that lets a user review a small set of question-and-answer cards one at a time, reveal answers by flipping a card, move through the deck, and restart it after the final card.

## In scope

- One standalone HTML file containing the complete app.
- An in-file array of at least three flashcards; every flashcard has a Question and an Answer.
- Displaying one flashcard at a time, initially showing its Question.
- Clicking the displayed card to flip it between the Question and Answer views.
- A `Next` control that advances to the following card.
- Resetting the card to its Question view whenever the user advances to another card.
- A progress indicator such as `Card 1 of 3` that identifies the current position and total card count.
- Changing `Next` to `Restart` on the last card.
- Returning to the first card, showing its Question, and restoring the normal progression when `Restart` is clicked.
- A clean, centered visual layout suitable for a basic study interaction.

## Out of scope

- Multiple pages or routing.
- A backend, database, login, account, or cloud synchronization.
- User-created, edited, saved, or imported flashcards.
- Search, categories, scoring, timers, spaced repetition, or study history.
- External APIs, libraries, build tooling, or separate CSS/JavaScript files.
- Audio, images, animations beyond what is needed to communicate the card flip, or accessibility enhancements beyond normal usable HTML controls unless separately requested.

## Assumptions

- The app is opened directly as a local HTML file in a modern browser.
- The initial flashcard content is static and may be chosen by the implementation team, provided it includes at least three clear Question/Answer pairs.
- “Clicking the card” means clicking the visible card area, not only a small label or icon.
- The app should remain usable on a phone-sized viewport without horizontal scrolling or clipped primary controls.
- The assignment does not require persistence between page loads.

## Testable acceptance criteria

1. The deliverable is exactly one self-contained HTML file that opens in a modern browser without a build step.
2. The source contains an array with at least three flashcards, and each item has a non-empty Question and Answer.
3. On initial load, exactly one card is visible and its Question is shown; its Answer is not shown at the same time.
4. Clicking the card changes the displayed side to its Answer. Clicking the card again returns it to the Question.
5. Clicking `Next` advances to the next flashcard and resets that card to its Question view, even if the previous card was showing its Answer.
6. The progress indicator shows the current card number and total number of cards accurately after initial load and after every navigation action.
7. On the last card, the navigation control is labeled `Restart` rather than `Next`.
8. Clicking `Restart` returns the user to card 1, shows its Question, updates progress to `Card 1 of <total>`, and changes the control back to `Next` unless the deck contains only one card (the deck must contain at least three).
9. The layout is visually clean and centered, and at a phone-sized viewport the card, progress indicator, and primary control are visible and usable without horizontal scrolling.
10. No out-of-scope functionality or external dependency is required for the core flow.

## Working agreement

The Product Manager will keep this document current as decisions are made. Changes to scope, priority, or acceptance criteria must be written here so the Designer, Programmer, and QA Tester work from the same source.

## Open questions

None blocking implementation. The team may choose the sample flashcard topics and the exact clean visual styling while preserving the scope and acceptance criteria above.
