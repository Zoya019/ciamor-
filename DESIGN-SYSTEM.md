# Ciamor design system

The short version of how the site looks and moves. Every value lives in `css/tokens.css`;
shared pieces live in `css/components.css`. **Section CSS should only use tokens.**
If you need a new value, add a token, use it, and log it in `DECISIONS.md`.

The hero is the anchor. When in doubt, match the hero.

---

## 1. Colour

| Token | Value | Use |
|---|---|---|
| `--color-bg-primary` | `#E6DFD6` | Page background (warm beige) |
| `--color-bg-alt` | `#F4F0EC` | Alternate sections (reviews, story on phones), sampled from the Figma |
| `--color-surface` | `#FFFFFF` | Cards on light sections (review cards) |
| `--color-text-primary` | `#583F30` | Headings, main text |
| `--color-text-secondary` | brown @ 72% | Supporting copy, meta |
| `--color-accent` | `#6B4C3A` | Primary buttons, numerals |
| `--color-accent-dark` | `#4A3324` | Primary button hover |
| `--color-ink` | `#2B2118` | Shades over photos (via `--color-ink-rgb`), toast |
| `--color-line` | brown @ 18% | Hairlines, dividers, tab rail |
| `--color-star` | `#C4933F` | Rating stars (open question: switch to logo gold `--color-brand-gold #AA8124`?) |
| `--color-brand-green / gold / ink` | from `logo.svg` | Logo only |

Need transparency? Use the `-rgb` triplets: `rgba(var(--color-ink-rgb), 0.5)`.

**Contrast rule:** white text only sits on photos *with* an ink gradient under it (see dosha panels,
ingredient cards). Text never sits directly on a bright photo.

## 2. Type

Two families, two jobs:
- **Cormorant Garamond** (display): every heading, numbers, glass pills, review quotes. Italic `<em>` for the one word that carries the feeling ("Our bestselling *rituals*").
- **Poppins** (body/UI): paragraphs, buttons, labels, navigation.

| Token | Size | Use |
|---|---|---|
| `--text-display` | 44 → 76px (fluid) | Big statements (reserved) |
| `--text-h2` | 36 → 56px (fluid) | Section titles; tops out at the hero headline size |
| `--text-h3` | 26 → 36px (fluid) | Card / panel titles |
| `--text-lead` | 16 → 19px (fluid) | Intro paragraph under a title |
| `--text-accent` | 17 → 22px (fluid) | Serif pills, quiz chip, review quotes |
| `--text-numeral` | 28px | Italic step numbers 01 / 02 / 03 |
| `--text-body` | 15px | Body (= hero subtext) |
| `--text-ui` | 14px | Card copy, links, form fields |
| `--text-sm` | 13px | Buttons, meta (= hero CTA) |
| `--text-fine` | 12px | Legal, small print |
| `--text-xs` | 11px | Uppercase eyebrows, tracked `0.22em` |

"Fluid" = `clamp()`: the size grows smoothly with the screen, no breakpoints needed.
The old `--fs-*` scale stays only for the hero hotspot and `archive/`.

## 3. Space, layout, shape

- Spacing steps: `--space-1` (4px) … `--space-10` (128px), a 4px base.
- `--section-pad`: vertical padding for every section (72 → 140px).
- `--gutter` side padding, `--container` 1320px max width (`.container`).
- **Sharp by default** (`--radius-none`): buttons, cards, images. Round only for pills/chips (`--radius-pill`), round icon buttons, and the footer glass panel (`--radius-panel`).
- Shadows: `--shadow-card` (resting cards), `--shadow-float` (things that sit above a band: dosha panels, chips).

## 4. Motion

| Token | Value | Use |
|---|---|---|
| `--ease-out` | `(0.22, 1, 0.36, 1)` | Anything arriving |
| `--ease-in-out` | `(0.65, 0, 0.35, 1)` | Anything moving across (panels, curtains) |
| `--dur-fast` | 200ms | Hover colour |
| `--dur-base` | 450ms | Overlays, panels |
| `--dur-slow` | 900ms | Image zooms, panel widening |
| `--dur-reveal` | 1100ms | Scroll reveals |

**Rules:** motion reveals, it never blocks. No scroll-jacking, no pinned sections, no smooth-scroll library.
Everything is wrapped in `prefers-reduced-motion: no-preference`, so people who turn motion off get a still page with everything visible.

### Motion attributes (no JS to write)
| Attribute | Effect |
|---|---|
| `data-reveal` | Fades + rises when scrolled into view |
| `data-reveal="clip"` | Image curtain wipe + settle from zoom (put it on the wrapper of an `<img>`) |
| `data-split` | Heading rises word by word (screen readers still get the full sentence) |
| `data-stagger="90"` | On a parent: its `data-reveal` children arrive 90ms apart |
| `data-parallax="0.12"` | On a full-bleed background image: drifts slower than the page |

## 5. Components (`css/components.css`)

| Component | Class | Variants / states | Accessibility |
|---|---|---|---|
| Button | `.btn` | `--primary` (filled brown), `--outline`, `--light` (on dark photos). Hover: darker fill, arrow `.btn__arrow` rotates. | Real `<a>`/`<button>`; visible focus ring from `base.css` |
| Arrow link | `.link-arrow` | Underline shrinks + arrow nudges on hover | Text says where it goes ("Shop Pitta", never "Click here") |
| Eyebrow | `.eyebrow` | Small uppercase label above a title | Decorative wording only, never the only label |
| Section title | `.section-title` | `<em>` = italic accent word | One `h2` per section, `aria-labelledby` on the section |
| Section head | `.section-head` | `--center` | |
| Glass pill | `.glass-pill` | Frosted label on photos | Text, not an image |
| Stars | `.stars` | Gold | Paired with visually hidden "Rated 4.8 out of 5" |
| Carousel | `[data-carousel]` + `.scroller` + `.carousel-btn` + `.carousel-dots` | Prev/next disable at the ends; active dot stretches to a pill | Native scroll (swipe, trackpad and keyboard all work); buttons have `aria-label` |
| Tabs | `role="tablist"` (shop) | Underline slides to the active tab | Arrow keys / Home / End, roving tabindex |
| Toast | `ciamorToast('…')` | Slides up, auto-hides | `role="status"`, `aria-live="polite"` |
| Marquee | `.trust` | Pauses on hover and with its own button | WCAG 2.2.2 pause control; static under reduced motion |

## 6. Patterns used on the homepage

- **Image band with overlapping cards** (dosha): a dark photo band, with cards pulled up over its bottom edge with a negative margin.
- **Expanding panels** (dosha): `flex-grow` widens the hovered/focused panel; extra details open with the `grid-template-rows: 0fr → 1fr` trick (animates to natural height). On touch/phones: stacked and always open.
- **Quick-add overlay** (product card): slides up on hover/focus-within; touch screens show the button only.
- **Full-bleed carousel aligned to the container** (reviews): the track bleeds off the right edge but its first card lines up with the page grid.
- **Glass panel footer**: `backdrop-filter` blur over a photo, with newsletter first.

## 7. Do / don't

| ✅ Do | ❌ Don't |
|---|---|
| Use a token, or add one | Hardcode `#hex` or `font-size: 18px` in a section file |
| Put white text on a photo only with an ink gradient | Put text straight on a bright image |
| Use `data-reveal` for motion | Write a new scroll listener per section |
| Mark placeholders `[Product name]` / `[CLIENT: …]` | Invent reviews, names, certifications or claims |
| Keep cards and buttons sharp | Mix 6px, 12px and pill radii on cards |
