# Flashcard Study App — Design Specification

## 1. Overview & Visual Direction

- **Target Deliverable:** Single standalone HTML file (`output/index.html`) with inline `<style>` and `<script>`. Zero frameworks, zero external CSS/JS/font requests, works directly via `file://`.
- **Aesthetic:** Calm, crisp, centered study card interface on a soft neutral canvas. Generous whitespace, high-contrast typography, clear distinction between the **Question** and **Answer** faces, and unmistakable primary navigation (`Next` / `Restart`).
- **Scope Discipline:** Only the single-deck study flow is in scope (one card visible at a time, flip to reveal/hide answer, progress indicator, `Next` / `Restart` button). No extra settings, timers, scoring, or multi-deck chrome.

---

## 2. Page Layout & Centered Composition

- **Viewport Container (`body` / `<main>`):**
  - `min-height: 100vh; min-height: 100dvh;`
  - `display: flex; flex-direction: column; align-items: center; justify-content: center;`
  - Outer padding: `24px` on desktop/tablet (`>= 480px`), `16px` on mobile (`< 480px`).
  - Background color: `#F4F6F9`.
- **App Wrapper (`<main class="study-app">`):**
  - `width: 100%; max-width: 560px;`
  - Vertical stack (`display: flex; flex-direction: column; align-items: stretch;`).
- **Structure (Top to Bottom):**
  1. **Header Row** (`margin-bottom: 16px`):
     - Flex row (`display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;`).
     - Left: App Title (`<h1>Flashcard Study</h1>`).
     - Right: Progress Indicator pill (`Card 1 of 3`).
  2. **Flashcard Stage & Card** (`margin-bottom: 24px`):
     - Full width of `.study-app` (`100%`, up to `560px`).
     - Fixed comfortable height or minimum height (`min-height: 320px` on `>= 480px`; `min-height: 260px` on `< 480px`) so flipping between a short question and a longer answer does not shift surrounding controls.
  3. **Controls Row**:
     - Centered flex container (`display: flex; justify-content: center;`).
     - Contains one primary button (`Next`, which becomes `Restart` on the final card).

---

## 3. Color Palette

All foreground/background pairings meet WCAG 2.1 AA contrast (`>= 4.5:1` for normal text, `>= 3:1` for UI borders/focus indicators).

| Token | Hex / Value | Usage |
| --- | --- | --- |
| `--bg-page` | `#F4F6F9` | Page canvas background |
| `--bg-card-front` | `#FFFFFF` | Question card surface |
| `--bg-card-back` | `#F0F5FF` | Answer card surface (clearly differentiates flipped state) |
| `--border-card-front` | `#E2E8F0` | 1px border on Question card |
| `--border-card-back` | `#BFDBFE` | 1px border on Answer card |
| `--text-primary` | `#0F172A` | Title, Question text, Answer text |
| `--text-secondary` | `#334155` | Progress pill text, Question badge text |
| `--text-muted` | `#64748B` | Card interaction hint text |
| `--bg-badge-front` | `#F1F5F9` | `QUESTION` micro-label background |
| `--bg-badge-back` | `#DBEAFE` | `ANSWER` micro-label background |
| `--text-badge-back` | `#1D4ED8` | `ANSWER` micro-label text |
| `--bg-progress` | `#FFFFFF` | Progress pill background (`1px solid #CBD5E1`) |
| `--accent-primary` | `#2563EB` | Primary button fill (`Next` / `Restart`) & focus ring |
| `--accent-hover` | `#1D4ED8` | Primary button hover fill |
| `--accent-active` | `#1E40AF` | Primary button pressed fill |
| `--text-on-accent` | `#FFFFFF` | Primary button text |

---

## 4. Typography

- **Font Stack (System UI only):**
  `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`
- **Type Scale:**
  - **App Title (`<h1>`):** `1.125rem` (`18px`), weight `700`, line-height `1.3`, color `#0F172A`, margin `0`.
  - **Progress Indicator (`Card X of Y`):** `0.875rem` (`14px`), weight `600`, `font-variant-numeric: tabular-nums`, line-height `1.2`, color `#334155`.
  - **Side Badge (`QUESTION` / `ANSWER`):** `0.75rem` (`12px`), weight `700`, `text-transform: uppercase`, `letter-spacing: 0.08em`, line-height `1`.
  - **Question Text:** `clamp(1.25rem, 2.5vw, 1.5rem)` (`20px`–`24px`), weight `600`, line-height `1.4`, color `#0F172A`, `text-align: center`, `overflow-wrap: break-word`.
  - **Answer Text:** `clamp(1.0625rem, 2vw, 1.25rem)` (`17px`–`20px`), weight `500`, line-height `1.5`, color `#0F172A`, `text-align: center`, `overflow-wrap: break-word`.
  - **Card Flip Hint:** `0.8125rem` (`13px`), weight `400`, line-height `1.3`, color `#64748B`.
  - **Action Button (`Next` / `Restart`):** `1rem` (`16px`), weight `600`, line-height `1`.

---

## 5. Components, Spacing, Borders & Shadows

### 5.1 Progress Indicator
- Format: **`Card {current} of {total}`** (e.g., `Card 1 of 3`).
- Rendered as a pill (`background: #FFFFFF`, `border: 1px solid #CBD5E1`, `border-radius: 9999px`, `padding: 6px 14px`).
- Include `aria-live="polite"` so advancing or restarting announces the updated card position to screen readers.

### 5.2 Flashcard Component
- **Element:** Use a native `<button type="button" class="flashcard">` so click, tap, `Enter`, and `Space` all work natively with zero custom keydown hacks.
  - Because `<button>` only permits phrasing content in valid HTML, use `<span class="...">` elements (styled with `display: block` / `display: inline-flex`) inside the card rather than `<div>`, `<p>`, or `<h2>`.
- **Dimensions & Surface:**
  - `width: 100%; min-height: 320px;` (`260px` on `< 480px`).
  - `border-radius: 16px;`
  - `padding: 28px 32px;` (`20px 20px` on `< 480px`).
  - `cursor: pointer;`
  - Resting shadow: `0 10px 25px -5px rgba(15, 23, 42, 0.08), 0 4px 10px -6px rgba(15, 23, 42, 0.04)`.
- **Internal Layout (3-zone vertical flex):**
  - `display: flex; flex-direction: column; align-items: center; justify-content: space-between; gap: 20px;`
  - **Top zone:** Side badge pill (`padding: 5px 12px; border-radius: 9999px;`):
    - Question side: text `QUESTION`, bg `#F1F5F9`, text `#334155`.
    - Answer side: text `ANSWER`, bg `#DBEAFE`, text `#1D4ED8`.
  - **Middle zone:** Card content (`flex: 1; display: flex; align-items: center; justify-content: center; max-width: 44ch;`), vertically and horizontally centered.
  - **Bottom zone:** Interaction hint:
    - Question side: `Click or press Space to reveal answer`
    - Answer side: `Click or press Space to see question`
- **Flip Visuals & Motion:**
  - Use a CSS 3D flip (`perspective: 1200px` on wrapper, `transform-style: preserve-3d`, `transition: transform 0.45s cubic-bezier(0.4, 0, 0.2, 1)`, `backface-visibility: hidden` on front/back faces; back face pre-rotated `rotateY(180deg)`).
  - Toggle `aria-hidden="true"` on the inactive face (`back` when unflipped, `front` when flipped) and update `aria-pressed` (`"false"` on Question, `"true"` on Answer) and `aria-label` (e.g., `"Card 1 of 3, Question: ... Activate to flip to answer"`).
  - **Critical Anti-Flash Rule on Advance/Restart:** When clicking `Next` or `Restart` while `isFlipped === true`, **do not** animate `rotateY(180deg)` back to `0deg` after swapping the next card's text (which would briefly expose the next card's Answer mid-flip). Instead, apply a temporary `.no-transition` class (or reset `transition: none`, flip state to `false`, force reflow, then restore transition) so the new card appears immediately on its **Question** side.
  - **Reduced Motion (`@media (prefers-reduced-motion: reduce)`):** Disable 3D rotation and hover lift transitions; switch cleanly between Question and Answer faces via `display` or instant opacity change.

### 5.3 Primary Action Button (`Next` / `Restart`)
- **Element:** `<button type="button" class="action-btn">`.
- **Dimensions & Styling:**
  - `min-height: 44px; min-width: 148px; padding: 12px 28px;`
  - `border: none; border-radius: 10px;`
  - `background: #2563EB; color: #FFFFFF;`
  - `box-shadow: 0 2px 6px rgba(37, 99, 235, 0.25);`
  - `cursor: pointer;`
  - `transition: background-color 0.15s ease, transform 0.1s ease, box-shadow 0.15s ease;`
- **Label Rules:**
  - Cards `0` through `cards.length - 2`: **`Next`**
  - Final card (`cards.length - 1`): **`Restart`**

---

## 6. Interactive States (Hover, Active, Focus)

| Control | State | Visual Behavior |
| --- | --- | --- |
| **Flashcard** | Hover | `transform: translateY(-2px)` on wrapper (subtle lift) and shadow strengthens to `0 16px 32px -8px rgba(15, 23, 42, 0.12), 0 6px 14px -6px rgba(15, 23, 42, 0.06)`. |
| **Flashcard** | Active / Press | Lift resets (`translateY(0)`). |
| **Flashcard** | Focus (`:focus-visible`) | `outline: 3px solid #2563EB; outline-offset: 4px;` (visible against `#F4F6F9`). |
| **Action Button** | Hover | `background: #1D4ED8;` `box-shadow: 0 4px 10px rgba(29, 78, 216, 0.3);` |
| **Action Button** | Active / Press | `background: #1E40AF; transform: translateY(1px);` |
| **Action Button** | Focus (`:focus-visible`) | `outline: 3px solid #2563EB; outline-offset: 3px;` |

*Do not suppress focus outlines globally; use `:focus-visible` so keyboard users always see a crisp focus indicator while mouse clicks stay clean.*

---

## 7. Exact User Flow & State Machine

State consists of:
- `cards`: Array of at least 3 distinct `{ question, answer }` objects.
- `currentIndex`: Integer in `[0, cards.length - 1]`, initialized to `0`.
- `isFlipped`: Boolean, initialized to `false`.

1. **Initial Load:**
   - `currentIndex = 0`, `isFlipped = false`.
   - Progress shows `Card 1 of 3` (or `Card 1 of N`).
   - Card displays Card 1's **Question** (`QUESTION` badge, white surface `#FFFFFF`).
   - Action button displays **`Next`**.
2. **Flip Card (Click / Tap / `Enter` / `Space` on Card):**
   - `isFlipped` toggles (`false -> true` or `true -> false`).
   - When `true`: displays current card's **Answer** (`ANSWER` badge, soft blue surface `#F0F5FF`).
   - When `false`: displays current card's **Question** (`QUESTION` badge, white surface `#FFFFFF`).
   - Progress text and button label do not change.
3. **Advance (`Next` clicked/activated while `currentIndex < cards.length - 1`):**
   - `currentIndex` increments by `1`.
   - `isFlipped` is unconditionally reset to `false` (using the no-flash reset).
   - Card displays the new card's **Question**.
   - Progress updates to `Card {currentIndex + 1} of {cards.length}`.
   - If `currentIndex === cards.length - 1`, button text changes from `Next` to **`Restart`**.
4. **Restart (`Restart` clicked/activated while `currentIndex === cards.length - 1`):**
   - `currentIndex` resets to `0`.
   - `isFlipped` is unconditionally reset to `false` (using the no-flash reset).
   - Card displays Card 1's **Question**.
   - Progress resets to `Card 1 of {cards.length}`.
   - Button text changes from `Restart` back to **`Next`**.

---

## 8. Responsive Behavior

- **Desktop & Tablet (`>= 480px`):**
  - `.study-app` max-width `560px`, centered vertically and horizontally in viewport.
  - Card `min-height: 320px`, padding `28px 32px`.
  - Action button centered below the card (`min-width: 148px`, auto width).
- **Mobile (`< 480px`, tested down to `320px`–`375px` width):**
  - Body horizontal/vertical padding reduces to `16px`.
  - Header gap `8px`; title (`1rem`) and progress pill (`0.8125rem`) stay on one row when space permits and wrap cleanly if needed.
  - Card `min-height: 260px`, padding `20px`.
  - Card text scales smoothly via `clamp(...)` and wraps safely (`overflow-wrap: break-word`) with no horizontal overflow.
  - Action button becomes full-width (`width: 100%; min-height: 48px;`) for ergonomic thumb tapping while keeping everything visible above the fold on standard mobile viewports (e.g., `375x667`).
