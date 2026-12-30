# Portfolio design

Neutral and quiet. The projects' own screenshots and photos carry the only other colour on the page.

## Typefaces (two, no more)
- **Outfit**, a geometric sans: headings, the name in the header, large figures.
- **Inter**: everything else, including labels.

Both are self-hosted. The illustrated app screens use the same two.

## Colour
| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` | #fafaf7 | #17181b | page |
| `--panel` | #f0f0eb | #1f2125 | alternate sections |
| `--card` | #ffffff | #2a2c31 | spare card surface |
| `--ink` | #18191c | #f3f3f0 | text, secondary button outline |
| `--soft` | #46484f | #c6c7cc | secondary text |
| `--line` | #d6d6cf | #3c3f46 | rules |
| `--accent` | #1d4ed8 | #9dbbff | links, hover and focus, primary buttons. Nothing else |

All page text is at least 7:1 against its background; the accent is at least 5:1.

## Spacing and components
4px base, 1296px content width, sections pad 56 to 112px. Body 17/1.6, at most 75 characters a line.
One primary button per section; the rest are outlined. Buttons are 48px high with a 3px accent focus ring.

## Imagery
Sous Chef screens come from its Google Play listing. Odysseus screens are the real interface with sample jobs. WanderStories is an illustration; travel photos are from Unsplash. Link previews use `img/share.png` (1200 x 630).

## Content
Say what each project does and show verified numbers. No code links or architecture.

## Motion
`scroll.js` pins My Work and opens one project at a time as the page scrolls; titles are buttons that jump to a project. With reduced motion, no JavaScript, very short screens or print, every project stays open.
