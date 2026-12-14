# User guide and manual tests

## What changed

- The live preview uses ODK Web Forms 1.2.0. New in the preview (from its
  change log): guidance hints (under "Details"), range tick marks, tick
  labels, the range picker and placeholder, pages one at a time
  (`style: pages`), the `quick` appearance, better error text and a new ODK
  blue.
- The "blue" accent is the new ODK blue (`#0a80a3`).
- The help (question types, fields, guides) follows the ODK documents of
  2026-12-11.

## Manual tests

1. Open a form. Select a question in the canvas. The preview scrolls to the
   same question.
2. Give a question a hint and a guidance hint. Select it. The preview still
   follows the selection. Open "Details" in the preview: the guidance shows.
3. Add a range question with start, end and step. The preview shows the
   slider. Make the start larger than the end: the preview shows an error
   and the builder keeps the last good preview.
4. Settings → Appearance: select purple, then blue, in light and in dark.
   The preview buttons, links and selected options use the accent colour.
5. Make a form error that shows the red banner (for example a constraint
   with a message, then Submit). The banner stays inside the preview pane.
6. Open the help drawer. The footer credits the ODK documents (Get ODK Inc.,
   CC BY 4.0).
