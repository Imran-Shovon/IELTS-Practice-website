# Mobile and desktop responsiveness audit

> **Status (21 Dec 2026): findings 1–5 are fixed, and finding 6 is fixed except the Practice Tests form at 1024px, which still shares space with its 288px panel.** Sticky toolbars sit below the mobile top bar (commit c98a0d9). Result actions wrap. The band chart ends with the score only and a 36px margin. Progress tables scroll inside their own wrappers. Task 1 graphs keep a readable minimum width and scroll sideways. The full sidebar now starts at 1024px, so tablets get the full content width. These fixes were checked in Edge at 320, 375, 768, 1024 and 1440px.

The application has a good responsive foundation. Most pages fit phone and desktop viewports, but mobile timer visibility, narrow-screen result actions, and chart/table readability need fixes. Desktop layouts generally fit, with a confirmed chart-label clipping issue.

## Review scope

- Reviewed the shared shell, navigation, global styles, UI controls, and the 28 page files present during the review.
- Used headless Microsoft Edge with viewport widths of **320, 375, 768, 1024, and 1440 CSS pixels**. The main route sweep used 900px height; focused checks also used 600px height to exercise scrolling.
- Browser measurements cover 24 main routes at the five widths, plus focused checks of the daily vocabulary page, exam confirmation, Writing Task 1 visuals, and expanded progress tables.
- Used synthetic accounts and data in an isolated local database copy. No production data or application behavior was changed.
- The workspace was being edited during this review. New word-bank imports intermittently prevented compilation. Login/signup and the speaking mock result page received source review, but their final supplemental browser checks did not complete. Daily vocabulary quiz/results states also remain unverified in the browser.
- This is an Edge viewport audit, not physical-device testing. Safari, mobile keyboards, device safe areas, screen-reader behavior, and all possible user-content lengths are not certified.

## Findings, in priority order

### 1. High: mobile header covers sticky practice and exam controls

**Affected:** Listening/Reading practice and full mock exam while scrolling on phones. Writing uses the same conflicting positioning and can be affected when its timer reaches the top.

The mobile header is sticky at `top: 0` with `z-30`. Practice, Writing, and exam toolbars also use `top: 0`, with lower stacking levels. At 375px width, the header occupied y=0–67px, while the practice toolbar occupied y=0–62px and the exam toolbar y=0–70px. Browser hit testing confirmed the header covered the toolbar.

This hides the countdown and makes the toolbar's controls inaccessible at that scroll position.

**Locations:**

- [Mobile header](src/app/(app)/layout.tsx#L68)
- [Practice toolbar](src/app/(app)/practice/[key]/workspace.tsx#L72)
- [Exam toolbar](src/app/(app)/exam/[id]/runner.tsx#L95)
- [Writing toolbar](src/app/(app)/writing/new/writing-practice.tsx#L285)

**Recommendation:** Share the mobile header height through a CSS variable and offset sticky toolbars below it. Reset that offset when the mobile header is hidden. Allow the exam toolbar to wrap on narrow screens.

### 2. Medium: writing and speaking result actions overflow at 320px

Both result pages put three actions inside an inner flex row without wrapping. The outer `PageHeader` permits wrapping, but its inner action group remains indivisible.

Measured document widths at a 320px viewport:

| Page | Document width | Overflow |
| --- | ---: | ---: |
| Writing result | 339px | 19px |
| Speaking result | 347px | 27px |

**Locations:** [Writing actions](src/app/(app)/writing/[id]/page.tsx#L68), [Speaking actions](src/app/(app)/speaking/[id]/page.tsx#L56).

**Recommendation:** Let the inner action group wrap, or stack the primary retry/rewrite action on small screens. Recheck at 320px and with enlarged text.

### 3. Medium: progress chart wastes mobile plot space and clips labels on desktop too

The band trend reserves a fixed **136px right margin** for direct labels at every width. At 320px, the chart itself was only **246px wide**, leaving a very narrow plotting area after margins and the Y axis.

When skills finish at the same score, their names are combined into one long label. A four-skill label extended beyond the visible chart at every tested width, including 1024px and 1440px. The card clips the excess, so the page can fit while the chart still loses information.

**Location:** [Band trend chart](src/app/(app)/progress/charts.tsx#L79), including the combined end-label construction above it.

**Recommendation:** Use the existing legend and tooltip on narrow screens, reduce the right margin, and hide or shorten direct labels. On desktop, avoid concatenating all coincident skill names into one unbounded label.

### 4. Medium: expanded progress tables clip columns at 320px

The optional band trend and weekly study tables do not have their own horizontal scrolling wrappers. Their enclosing cards use `overflow-hidden`.

At 320px width, a progress card had a 286px client width and 334px scroll width. The weekly table's right-hand columns were clipped. Some headings also ran together without useful column spacing.

The separate band-summary table and Practice Tests history already have horizontal scrolling; their offscreen columns are intentional and were not counted as page-wide overflow defects.

**Locations:** [Band trend table](src/app/(app)/progress/page.tsx#L194), [Weekly study table](src/app/(app)/progress/page.tsx#L309), [Shared card clipping](src/components/ui/card.tsx#L14).

**Recommendation:** Wrap each optional table in an `overflow-x-auto` container and give the table enough minimum width and cell spacing for legibility.

### 5. Medium: Writing Task 1 graph labels become too small on phones

The graph scales a `560 × 310` SVG into the card width. Its text remains 11–12 SVG units, so it shrinks with the whole image.

Measured line-chart text scaling:

| Viewport | SVG width | Effective size of a 12-unit label |
| --- | ---: | ---: |
| 320px | 220px | About 4.7px |
| 375px | 275px | About 5.9px |
| 768px | 364px | About 7.8px |

The graphic fits, but its numbers are difficult to read during the task.

**Location:** [Task visual SVG](src/components/task-visual.tsx#L127).

**Recommendation:** Provide an enlarge action or a horizontally scrollable graph with a readable minimum width. A data-table alternative would also help.

### 6. Low: tablet sidebar and early column breakpoints compress content

At 768px the full 256px sidebar appears, and main content receives 80px combined horizontal padding. This leaves **432px** for page content. Several forms have already switched to multiple columns at 640px; dashboard metrics switch to four columns at 768px.

No page-wide overflow was measured at 768px, but some controls and cards are unnecessarily narrow. At 1024px, the Practice Tests form also shares space with a fixed 288px conversion panel, leaving short visible select labels.

**Locations:** [Shell sidebar and padding](src/app/(app)/layout.tsx#L31), [Practice Tests columns](src/app/(app)/tests/page.tsx), [Dashboard metrics](src/app/(app)/page.tsx).

**Recommendation:** Consider enabling the full sidebar at 1024px, using a narrower tablet rail, or delaying dense multi-column layouts until the available content width supports them.

## What works well

- Mobile top navigation and five bottom tabs replace the sidebar below 768px.
- The main column uses `min-w-0`, and the content container has a desktop maximum width.
- Most forms and detail layouts stack on narrow screens.
- Images and audio players generally use the available width.
- Practice Tests history, the band-summary table, and the study calendar have local horizontal scrolling.
- Shared inputs and native selects use 16px text on phones. Several custom fields still use 14px; verify their focus/zoom behavior on real iPhones.
- Sidebar navigation has an independently scrolling region, useful on shorter desktop windows.
- No page-wide horizontal overflow was measured in the 24-route main sweep at 768px, 1024px, or 1440px. This does not exclude clipped content inside components, as the chart finding demonstrates.

## Device assessment

| Device size | Assessment |
| --- | --- |
| Narrow phone, 320px | Needs fixes: result action overflow, clipped progress tables, small graph labels, hidden sticky controls. |
| Phone, 375px | Main routes fit horizontally; sticky controls and chart readability remain problems. |
| Tablet, 768px | Functional, but sidebar and early column changes compress content; Task 1 graph text remains small. |
| Small desktop, 1024px | Layout generally fits. Some forms feel cramped; long band-chart labels clip. |
| Desktop, 1440px | Layout generally fits and uses space well. Long band-chart labels still clip. |

## Suggested fix order

1. Resolve the mobile header/toolbar overlap.
2. Wrap writing/speaking result actions.
3. Adapt progress chart labels and margins to available space.
4. Add scrolling wrappers and spacing to expanded progress tables.
5. Add a readable enlarged view for Task 1 graphs.
6. Refine tablet sidebar and column breakpoints.

Browser measurement JSON and screenshots from this review are under `.next/responsive-audit/` (ignored local artifacts). No application fixes were applied as part of this reporting task.
