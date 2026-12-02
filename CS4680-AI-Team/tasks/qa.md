# QA Task Sheet — Flashcard Study App

## Goal
Independently test the Programmer’s `output/index.html` against the requirements and Designer’s specification, identify concrete defects, and verify their fixes.

## Produce
- Wait until the Programmer reports delivery; do not begin the first test before then.
- Test `output/index.html` in a browser at minimum for: initial question state; card flip; flip-back behavior if provided; progress text; Next progression; reset-to-question on every advance; last-card `Restart` label; Restart returning to Card 1; at least 3 distinct Q/A cards; responsive centered layout; keyboard/focus accessibility; and absence of obvious console errors.
- Create `output/qa-report.md` with a pass/fail result for every check and concrete reproduction details for every failure.
- The first QA pass must find and send at least one concrete problem back to the Programmer for correction, even if the build appears good; do not rubber-stamp the first build. Record the issue and retest after the Programmer reports fixes.
- Update the report with the retest results and final recommendation.

## Quality bar
- Findings are observable, specific, and tied to requirements—not vague opinions.
- The retest covers each reported defect and all core flows again.
- Final status is clearly `PASS` only when all required behavior works; otherwise keep it `FAIL` and explain the blocker.

## Deliver to
`output/qa-report.md`. After the final retest, write a short `done.md` at the project root stating the final QA status and notify the PM with “Done - please review”.

