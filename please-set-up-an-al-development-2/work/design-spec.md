# Flashcard Study App — Design Specification

## Direction

Use a calm, minimal study layout with one clear task at a time. The page should feel centered and focused, with generous whitespace, a readable type scale, and a single accent color for interactive elements. Keep the implementation compatible with one standalone HTML file and avoid external assets or dependencies.

## Layout and hierarchy

- Use a full-page app shell with a soft, neutral background.
- Center the content horizontally and vertically when there is enough viewport height; on short screens, allow natural vertical scrolling with comfortable top and bottom padding.
- Constrain the main content to a readable max width, approximately 36rem.
- Present the app title above the study content, followed by a short instruction such as “Click the card to reveal the answer.”
- Place the progress indicator above the card so the current position is visible before the main interaction.
- Place the primary navigation control below the card, aligned with the card’s content column.
- Maintain a clear visual order: title/instruction → progress → flashcard → Next/Restart.

## Flashcard states

- The card is a prominent, rounded panel with a subtle border and shadow, sized consistently across cards so the page does not jump when content changes.
- The front state displays a small “Question” label and the current question as the main content.
- The back state displays a small “Answer” label and the current answer as the main content.
- Keep the label visually secondary and the question/answer text dominant. Allow text to wrap naturally; do not truncate study content.
- Make the entire visible card surface the flip target, with a pointer cursor on pointer devices and an obvious focus treatment when keyboard focus is supported.
- A short, restrained flip transition may be used to communicate the state change, but the content must remain understandable without animation.

## Flip interaction

- Clicking or activating the card toggles between Question and Answer for the current card.
- The card must not expose both sides as readable content at once.
- The initial state and every newly selected card are always Question-side up.
- If a flip animation is used, respect reduced-motion preferences by shortening or removing it.
- The card’s accessible name or status should communicate whether it is showing the question or answer and that it can be activated to flip.

## Progress and navigation

- Show progress in plain language, for example `Card 1 of 3`.
- Use muted text for progress so it supports, rather than competes with, the card.
- Use one prominent button below the card. Label it `Next` until the final card, then change it to `Restart`.
- The button should have a large touch target (at least approximately 44px high), strong contrast, a visible hover state, and a clearly visible keyboard-focus outline.
- Activating `Next` advances one card and resets the new card to the Question side.
- Activating `Restart` returns to card 1, shows its Question, updates progress, and restores the `Next` label.

## Responsive behavior

- Design for phone widths first: the content column should fit within the viewport with at least 16px horizontal padding.
- The card and button should use fluid width up to the desktop max width; neither should cause horizontal scrolling.
- Keep the card readable on narrow screens with responsive padding and a minimum height, but let its height grow for longer questions or answers.
- Keep the primary button full-width or nearly full-width on phones, and a comfortable fixed/limited width on larger screens.
- Avoid relying on hover for meaning or access. All important states must be visible and usable with touch and keyboard.

## Accessibility-friendly states

- Use real button semantics for the Next/Restart control.
- Make the card keyboard-operable if it is an interaction target; use a semantic control or an equivalent focusable element with an accessible label.
- Provide a strong `:focus-visible` treatment for both card and button; do not remove the browser focus indication without replacing it.
- Maintain sufficient color contrast for body text, labels, progress, button text, and focus indicators.
- Do not communicate Question versus Answer by color alone; retain the visible labels.
- Announce meaningful updates for assistive technology where practical, especially the new card number and whether the card is showing the Question or Answer.
- Keep motion optional through `prefers-reduced-motion`.
- Ensure text remains readable when enlarged and controls remain usable without precision pointing.

## Visual consistency rules

- Use one font stack, a small spacing scale, and consistent corner radii across the shell, card, and button.
- Reserve the accent color for the main action and interactive emphasis; use neutral surfaces for the page and card.
- Keep decorative treatment secondary to the question, answer, progress, and navigation.
- Do not add features or screens beyond the approved single-page study flow.
