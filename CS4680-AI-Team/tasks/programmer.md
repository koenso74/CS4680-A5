# Programmer Task Sheet — Flashcard Study App

## Goal
Build the complete Flashcard Study App as one standalone HTML file, following the Designer’s specification.

## Produce
- Read `output/design-spec.md` before coding.
- Create `output/index.html` as the sole app deliverable; it must run by opening the file directly with no build step, server, or external dependency.
- Include an in-file array of at least 3 flashcards, each with a Question and an Answer.
- Render one card at a time, initially showing the Question.
- Make the card clickable/tappable and keyboard accessible so it flips to show the Answer and can flip back.
- Add a `Next` control that advances to the following card and resets the new card to its Question side.
- Show progress, e.g. `Card 1 of 3`.
- On the last card, change the control label to `Restart`; Restart returns to the first card with its Question visible and progress reset.
- Match the clean, centered design in `output/design-spec.md` and include sensible responsive and accessible behavior.

## Quality bar
- All required interactions work reliably without console errors.
- State transitions cannot leave the next card showing an Answer accidentally.
- The file is self-contained, readable, and usable with mouse, touch, and keyboard.
- No unrelated features or files are needed.

## Deliver to
`output/index.html`. After implementation, write a short `done.md` at the project root stating what was delivered and notify the PM with “Done - please review”.

