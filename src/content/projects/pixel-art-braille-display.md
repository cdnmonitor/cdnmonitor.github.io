---
title: Pixel Art Compatible Braille Display
summary: Chaining refreshable braille cells into a single 8 × 9 dot field lets a display draw a shape instead of only spelling out a word.
resumeSummary: 'A braille display that draws icons and shapes, not just text: twelve cells driven as one 8 × 8 field.'
year: 2023
role: Research + design
tags:
  - Braille
  - Accessibility
  - Hardware
order: 2
---

Dr. Etezad's lab at Chapman works on making refreshable braille displays cheap
enough to be ordinary. I worked on laying out pixel displays, specifically on what
its cells can show when they are treated as one field instead of one character at
a time.

## The problem

A refreshable braille display is a row of cells. Each cell has six pins in two
columns of three, and each cell shows one character. That is the right shape for
text and the wrong shape for almost everything else: a graph, a diagram, the
layout of a page, the outline of an object.

![One braille cell: two columns of three pins, four of them raised.](/img/braille-cell.svg)

## What was built

The key insight is that the cells already form a grid. Twelve of them, set edge
to edge, are eight dots across and nine dots down. Remove the last row and the
field is eight by eight, square, and the right place for pixel art.

| Cells | Field | What it holds |
| --- | --- | --- |
| 1 | 2 × 3 | one character |
| 12 | 8 × 9 | four cells by three, chained |
| 12 | 8 × 8 | the same, bottom row removed |

So the same hardware can spell three letters in a row, or draw a heart, a plus
sign, a star: one pin per pixel. Text and iconography stop being two devices.

![Four eight by eight braille grids, each drawing one icon in raised pins: a heart, a plus, a minus and a star.](/img/braille-icons.svg)

## Where it went

Two papers came out of the work:

- Cheng, Alexander, Garofalo, Shankland, Smith, **Bishai**, Sun, Etezad. “The
  Roadmap to an Improved Braille Display Design.” Student Scholar Symposium,
  Chapman University, 2023.
- **Bishai**, Sun, Parlette, Etezad. “AI-Powered Web Shape to Braille for the
  Visually Impaired.” 38th Annual CSUN Assistive Technology Conference, Anaheim.
