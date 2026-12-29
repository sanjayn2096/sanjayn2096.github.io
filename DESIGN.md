# Portfolio design

White page, near-black ink, and full-width colour fields: two taken from the apps themselves, and one blue for AI agent work. The projects supply the colour; everything else stays quiet. This direction comes from the two apps' own theme files, not from a survey of other sites.

## Colour
| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` | #ffffff | #141218 | page ground |
| `--ink` | #17141c | #f4f1f6 | text, primary button |
| `--soft` | #5b5663 | #b3adbb | secondary text |
| `--line` | #dedbe2 | #37333d | rules |
| `--chef` | #ffd54f | same | Sous Chef band (`kSousChefPrimaryYellow`) |
| `--wander` | #3b3050 | same | WanderStories band (`twilight`) |
| `.agent` | #1d4ed8 | same | Job Search Agent band and email |
| `--clay` | #b5654b | same | WanderStories buttons inside the mock-ups |

Text on yellow is always #17141c; text on twilight is always #fbf6ef.

## Type
Hanken Grotesk (variable, self-hosted) for the site. Fraunces appears only inside the WanderStories screens, because that app uses it.
Sizes: 14, 16, 17, 20, 28, 40, 52 (fluid). Body is 17/1.6, at most 62 characters a line.

## Spacing and shape
4px base. Bands pad 56 to 112px. Content is 1296px wide. Buttons are pills; phones have a 38px radius. No shadows outside the phones.

## Components
- Primary button: ink fill. Secondary: ink outline. Both 48px high, 3px focus ring.
- Phone: 280px wide. Real captures are `<img class="cap">`; the WanderStories screens are HTML/CSS in `.screen` until real captures exist.
- Job: company and dates on the left, results on the right.

## Imagery
Sous Chef screens cropped from its Google Play listing, and a globe drawn in WanderStories' own colours. WanderStories sample photos are from Unsplash. Portrait: 112px circle above the headline. Link previews use `img/share.png` (1200 x 630).
