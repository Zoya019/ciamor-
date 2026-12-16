# Ciamor: Design Decisions Log

Running record of what was decided, why, and what's still open.
Newest entries go at the top of each section. Status: ✅ agreed · ⏳ waiting on Zoya · 🧾 waiting on client.

---

## Open questions for Zoya ⏳

Zoya asked for the full page in one pass ("take the Figma design system, make it better, with animations").
Where a question was still open, I used my earlier recommendation, marked **(defaulted)** below. Overrule any of them.

1. **Secondary hero CTA:** *not added.* The hero is fixed, per Zoya. Still recommended (text link) if she wants it later.
2. **Section order (defaulted):** Trust → Bestsellers → Dosha → Quiz → Reviews → Ingredients → Story → Footer (newsletter inside).
3. **Simplified dosha section (defaulted):** built as 3 expanding panels (see below). Split-door kept in `archive/`.
4. **Type scale (defaulted):** a hero-matched fluid scale (`--text-*`) was added. The docx `--fs-*` scale is kept only for the hero hotspot and the archive.
5. **Logo gold vs. star gold:** still open. Stars use `--color-star` `#C4933F`. Swapping to `#AA8124` is a one-line token change.
6. **Announcement bar (defaulted):** "Not sure where to start? Find your dosha with the Skin Quiz" (phones: link only). 🧾 client to confirm.
7. **NEW: Product card hover.** Quick-add (Subscribe & save / One-time + Add to bag) slides up over the photo on hover/focus. On touch screens only the button shows. Is the subscribe option wanted on the card, or only on the product page?

---

## Hero spacing tightened + trust strip darkened ✅ (Dec 2026, Zoya: "too spacious")
- **Hero copy rhythm** (desktop): label→headline 12px, headline→line 16px, line→buttons 24px, button↔link 24px (was 16/24/32/32). Phones a step tighter. The copy now reads as one block instead of four floating pieces.
- **Trust strip: text and hairlines darkened** (Zoya clarified: not the background). Text is now full deep brown `--color-text-primary` (was the 72% faded secondary); hairlines use new token `--color-line-strong` (brown at 45%, was 18%). Background stays page beige. (A dark-band version was briefly live and reverted.)
- **Pause button removed** (Zoya's call). It still loops automatically, pauses on hover, and reduced-motion users get a still list. ⚠️ Honest note: WCAG 2.2.2 asks for a pause control on anything that moves for more than 5s, and touch / keyboard users can't hover. The slow speed and reduced-motion fallback lower the risk, but it isn't strictly compliant. `js/sections/trust.js` deleted.

## Hero: one-line subtext + cream hint + hotspot on phones ✅ (Dec 2026, Zoya)
- **Subtext is one line:** "Find your dosha, then the ritual your skin is asking for." It replaces Zoya's three-line copy (at her request) and names the site's aim: quiz first, then the ritual.
- **Hint next to the cream:** "Hover the cream" on mouse screens, "Tap the cream" on touch screens. Fades in after the hero copy, disappears for good once the swatch has been opened, so it never nags.
- **The hotspot is now a real `<button>`** with `aria-expanded`. Works by hover (mouse), tap (phones) and Enter/Space (keyboard). Tap outside or Escape closes it.
- **Phones get the hotspot** (the reference hid it): the photo crop slides to 64% so her cheek is on screen. Tapping opens the five benefits as a list under the swatch, and the hero copy fades out meanwhile so the two never overlap.
- **Short phones (≤ 700px tall):** eyebrow hidden, smaller headline and swatch. **Very short (≤ 600px, e.g. iPhone SE):** subtext hidden too, and the hint loses its line. Headline + quiz button are the essentials.
- Benefit labels are still "Feature One–Five": client to supply (see Client to-dos).

## Hero polish ✅ (Dec 2026, Zoya: "keep the layout, make it more professional")

Zoya looked at 8 alternative heroes (`previews/hero-layouts.html`, `previews/hero-minimal.html`) and kept her own layout. Refinements:

| Change | Principle / why |
|---|---|
| Shade moved to **bottom-left, behind the copy** (radial pool + light bottom lift). Old overlay darkened the *right* side, where there's no text | Contrast goes where the words are; her eyes and cheek stay bright. |
| Text column starts on **the logo's left edge** (36 / 24 / 18px) instead of 4% | One vertical alignment line through nav and hero = calmer, more "designed". |
| Headline breaks **"Skin that speaks / *for itself*"**, italic accent, 40→72px fluid | Same italic-accent voice as every section title; 2 short lines stay left of her lips instead of running across them. |
| Subtext as one paragraph, max ~38 characters per line, `text-wrap: pretty` | The 3 forced line breaks read like a poem/list; a measured paragraph reads as a pitch. Same words, Zoya's copy. |
| Small **"Ayurvedic skincare"** label above the headline | International visitors don't know the brand; the category must be clear in 1 second. |
| **"Shop bestsellers"** quiet text link next to the quiz button | Handoff-approved secondary route for returning customers; underlined text so the quiz button stays dominant. |
| Buttons/links 48px tall | Comfortable tap targets (WCAG 2.5.8 minimum is 24px; Apple/Google guidance ~44–48px). |
| Gentle load-in: label → headline → text → buttons rise in 150ms apart | Premium feel without delay; off under reduced motion. |
| **Hotspot pinned to her cheek** (`js/hotspot-anchor.js`, `data-anchor="0.618 0.443"`) | The old fixed 58%/30% drifted onto her nose/lip on iPads and tall screens. |
| Hotspot **keyboard-accessible** (Tab focuses it, focus = hover reveal) | Hover-only content excluded keyboard users. |
| Portrait tablets crop at 62% | Keeps her cheek and the hotspot inside the frame. |

Still 🧾: the five hotspot labels ("Feature One…Five") need real copy from the client.

---

## Trust strip + hero edge ✅ (Dec 2026, Zoya)

| Decision | Why |
|---|---|
| Trust strip = **option C "whisper marquee"** (of 4 shown in `previews/trust-strip.html`) | Keeps the motion but loses the weight: ~22px italic serif instead of 44px, muted, 70s loop, hairlines that stop at the content edge, pause button built into the line. |
| **Hero bottom fade removed: sharp edge** | Zoya: the blurry beige fade looked muddy. A clean photo edge is more editorial. (`.hero__bg`/`.hero__overlay` masks and `.hero__blend` deleted.) |
| **Announcement bar + hero = exactly one screen** | `height: calc(100svh - var(--announce-h))`. The photo's edge lands on the fold at every size (checked 1920×1080, 1440×900, 1280×720, iPad, iPhone 13, iPhone SE). `svh` stops it jumping when phone toolbars hide. Min height 480px. |
| New token `--announce-h: 40px` | The hero maths and the announcement bar share one number. |
| Nav fixes found while testing | Phones: nav sat at `top: 0` and hid the announcement bar → now sits under it. Tablets: `top: 28px` covered it too → `36px` like desktop. Hamburger now kicks in at **960px** (was 767px): at iPad width the six links ran into the logo. |
| ⚠️ Still from the reference, not changed | On phones the cart/search/account icons are hidden (only the hamburger shows). For a shop, the **cart icon should stay visible on mobile**. Recommend fixing in the nav pass. |

---

## Full homepage v1: one pass from the Figma ✅ (built Dec 2026, awaiting review)

Source: Figma `Ciamor` file, frame `83:54` (1440 × 12158). Its **design system** was used, not copied pixel-for-pixel, as Zoya asked.

### What the Figma audit found (and what I did)
| Finding in the Figma | Decision |
|---|---|
| Section headings mix Poppins (dosha, quiz) and Cormorant (shop, ingredients, reviews) | **All headings Cormorant** (matches the hero); Poppins for body/UI. One voice. |
| Product names / prices at 24px: louder than the 15px hero body | Normalised to the hero scale (`--text-body` / `--text-ui`). The photo sells; the text labels. |
| Footer appears to use Inter | Off-system; footer uses Poppins. |
| Review stars black here, brown there | All stars use `--color-star` (gold). |
| Card corner radii vary (0, 6px, pills) | **Sharp cards + sharp buttons** (Zoya's editorial preference); round only for pills, icon buttons and the glass footer panel. |
| Dosha still laid out as the 5-screen split-door | Replaced with 3 expanding panels (agreed direction). |
| Quiz image carries an **Adobe Stock watermark** | **Not used.** The cream-on-skin photo from the footer moved to the quiz block; footer uses the leaf photo instead. |
| Glass pills, image-led bands, beige/off-white rhythm | Kept: these are the strongest parts of the Figma and now formal components. |

### Research (Awwwards / Framer / Codrops) → what was adopted
Looked at: Garoa Skincare (Awwwards), the TrueKind case study (Codrops, Awwwards SOTD), Framer templates *Skincare & Spa*, *Lune*, *GLOSS CULT*, *Lumé*, *Ondine*, plus Colorlib / DesignRush 2026 beauty roundups.
- **Serif display + quiet sans + lots of air** is the shared language of premium skincare. Adopted (already Zoya's system).
- **Motion is "reveal", not "spectacle":** word-by-word heading rises, image curtain wipes, slow parallax on full-bleed photos, hover-lift on products. Adopted, all in `js/motion.js`, all off under `prefers-reduced-motion`.
- **Marquee trust strip** (Framer templates) adopted, *with a pause button* (WCAG 2.2.2), which most templates skip.
- **Expanding panels** (accordion-of-images) is a common Awwwards pattern for "pick one of N"; it fits the 3 doshas better than 5 pinned screens.
- **Ingredient transparency** (TrueKind, roundups): ingredients get names, traditional use and which dosha they serve, with **no efficacy claims**.
- **Rejected:** smooth-scroll libraries (Lenis/Locomotive), pinned sections, custom cursors. They fight the "no scroll hijacking" rule and hurt accessibility.

### Section-by-section
| Section | Key choice | Why |
|---|---|---|
| Trust bar | Cormorant marquee, alternating italic, gold ✦; pause button; on `--color-bg-primary` | Continues the hero's bottom fade seamlessly; italic rhythm feels editorial, not "badge row". |
| Bestsellers | Tabs: All / By category / By concern (**"Shop by Dosha" tab dropped**); snap carousel; quick-add on hover | Dosha shopping lives in the next section; repeating it was the handoff's own complaint. |
| Dosha | Dark leaf intro band → 3 photo panels overlapping it; hover/focus widens a panel and reveals ritual + ingredients + Shop link. Phones/touch: stacked, always open | Teaches in one screen, no scroll-jack. New copy makes each dosha clearly different (dry & tight / warm & breakout-prone / oily & congested). |
| Skin Quiz | Photo with curtain reveal + floating "Vata · Pitta · Kapha" chip; 3 numbered steps; CTA | Its job is *how the quiz works*. "Which dosha am I" stays with the dosha section, so they don't repeat. |
| Reviews | Big 4.8, full-bleed carousel, one video card | Placed after the quiz pitch, where doubt is highest. Placeholders are clearly labelled; **no invented names or quotes**. |
| Ingredients | 3 tall photo cards (Neem, Wild Turmeric, Aloe Vera) with glass name pills | Traditional use only. "Backed by science" headline from the reference changed to "grown by nature" because we have no studies to cite. |
| Story | Full-bleed photo band, text on the left | Brand tagline as the headline ("Just nature, nothing else."). |
| Footer | Newsletter merged in; frosted glass panel over leaves; 4 link columns; region/currency selector | Premium footers lead with the list sign-up; region selector because the audience is international. |

### Built-in fixes vs. the reference's later sections
Undefined CSS variables, review cards with no desktop width, brown stars, lorem ipsum, ₹ currency: all gone in the rebuild.

### Engineering notes
- New files: `css/components.css` (shared buttons, eyebrows, pills, carousel controls, motion CSS), `js/motion.js` (reveals, split headings, parallax, toast), `js/carousel.js` (any `[data-carousel]`).
- `html.js` class is set in `<head>`: content is only hidden-for-animation if JS is running, so nothing disappears if a script fails.
- Carousel cards that start off-screen are revealed together with their carousel (bug caught in testing: cards 5–6 stayed invisible).
- Announcement bar locked to the reference's 40px so the nav/hero sit exactly where they did.
- Verified at 375 / 768 / 1280 / 1440: no JS errors, no broken images, no sideways scroll; tabs (arrow keys), carousels, quick-add, toast, dosha panels and newsletter validation all tested in a real browser.
- Env: `www.figma.com` added to the "ciamor" cloud environment's allowed hosts to download the Figma images.

### New tokens (all in `tokens.css`)
`--color-bg-alt` `#F4F0EC` (sampled from the Figma), `--color-surface`, `--color-ink`, `--color-accent-dark`, `--color-line`;
fluid type `--text-display / h2 / h3 / lead`, fixed `--text-body 15 / ui 14 / sm 13 / fine 12 / xs 11`, `--text-accent`, `--text-numeral`, `--text-icon`;
`--space-1…10`, `--section-pad`, `--gutter`, `--container`; radii; two shadows; `--ease-*` and `--dur-*`. Full reference: **`DESIGN-SYSTEM.md`**.

---

## Setup ✅

| Decision | Why |
|---|---|
| Repo is `Zoya019/ciamor-` (not `ciamor-website`) | Zoya created it. Trailing hyphen flagged and kept unless she renames it. |
| Vanilla HTML/CSS/JS, one CSS file per section | Zoya can read and edit everything; sections can't break each other. |
| `reference/ciamor-reference.html` is byte-identical to the original | It's the record of Zoya's design. Never edit it. |
| Only **one** base64 image existed (hero photo) | The handoff expected several; the other images were all external URLs. |
| Hero now uses `assets/images/hero-model.webp` (100 KB) instead of the extracted PNG (1.7 MB) | Zoya supplied the WebP. Same picture (avg. difference ≈1/255, invisible), 17× smaller. |
| Live preview on **Vercel** at https://ciamor.vercel.app, connected to GitHub (every push to `main` auto-deploys) | Chosen over GitHub Pages: preview link updates by itself after each section; no build step needed (preset "Other"). |
| Claude's cloud session uses a personal "ciamor" environment that can reach only `ciamor.vercel.app` | So each deploy can be checked live after pushing, without widening network access for Zoya's other projects. |
| Split-door dosha section archived in `archive/dosha-split-door/` as a runnable standalone page | Portfolio piece. Verified the doors still open on scroll, no JS errors. |

### New tokens added during the port
| Token | Value | Why |
|---|---|---|
| `--color-brand-green` / `-gold` / `-ink` | `#516325` / `#AA8124` / `#41392E` | Colours of the official logo, for reference. (Replaced the stand-in `--color-logo-green`.) |
| `--color-white-rgb` | `255, 255, 255` | For transparent whites (`rgba(var(--color-white-rgb), 0.12)`). A hex token can't take an alpha in plain CSS. |
| `--color-text-primary-rgb` | `88, 63, 48` | Same, for the brown hairline borders. |
| `--color-shade-rgb` | `20, 12, 6` | Near-black brown used by hero overlay, hotspot spotlight, mobile menu. |

---

## Real assets swapped in ✅

| Change | Why |
|---|---|
| Hand-rebuilt SVG logo + HTML tagline → **official `assets/images/logo.svg`** (as an `<img>`, 52px tall desktop / 44px mobile) | The real brand file. The stand-in depended on the font loading and had the wrong drop/sprout shapes. The official lockup includes the tagline, so the separate tagline text and its CSS were removed. On mobile it reads better than the old white tagline did. This is the one intentional visual change to the "final" nav. Before/after in `docs/screenshots/logo-before-after.png`. |
| Cream hotspot image added: `assets/images/cream-smear.png` (858×858, transparent) | Was missing from the reference. Hotspot now works as designed. |

## Announcement bar + Navbar + Hero: ported ✅

**Verified pixel-exact:** screenshots of reference vs. port at 375 / 768 / 1280 / 1440, animations frozen →
**0 pixels differ** at every width.

Changes made during the port (none visible to a mouse user):
- Raw colours → tokens with identical values.
- Removed dead code: `.logo-text` rules (matched nothing; the logo is an SVG), `mix-blend-mode: normal` / `isolation` on the headline, `!important` on hero colours, and the inline `style` on the CTA arrow (moved into `hero.css`, same 13px).
- **Accessibility added:** keyboard focus rings (`:focus-visible`, white over the photo); `aria-expanded` + Escape-to-close + focus management on the mobile menu; `aria-hidden` on decorative SVGs/arrow; `<main>` landmark; `prefers-reduced-motion` stops the hotspot pulse.
- Logo SVG left as-is (hex colours inside SVG attributes). It's an asset, not section CSS.

Known issues carried over from the reference (not fixed, because the hero is "final"):
- ~~The cream hotspot image doesn't exist~~ → fixed, Zoya supplied it.
- Hotspot labels are "Feature One … Feature Five" placeholders.
- The hotspot only works on hover, so keyboard and screen-reader users can't reach it. Fine for decoration, but if the five features matter they need to exist as real text somewhere.

---

## Dosha section: simplify ✅ (built as 3 expanding panels, see above)

From the handoff review: keep the *education*, drop the *scroll hijack*.
- ❌ 5 pinned screens: first product at ~screen 7; only the mouse wheel is handled (keyboard, Page Down, scrollbar and touch all break it).
- ❌ Repeats the "Discovered your Dosha?" tab in the shop section.
- ❌ Vata "Sensitive" vs. Pitta "Sensitive, Reactive" means users can't tell them apart.
- ➡️ One section: Vata / Pitta / Kapha side by side, one clear line each (dry & tight / hot, red, breakout-prone / oily & congested), "Shop [Dosha]" link each, plus "Not sure? Take the Skin Quiz". Normal scrolling.

---

## Research summary: homepage structure ✅ (applied in v1)

> Evidence quality: mostly agency blogs and vendor case studies (quiz-tool companies selling quizzes).
> No public A/B data from Curology, Prose, etc. Treat these as industry convention, not proof.

**1. The homepage is a router, not a billboard.** DTC beauty homepages send visitors down 2–3 purchase paths fast and push long brand storytelling lower down. Baymard: show differentiators without overwhelming.
→ *Adopt:* hero offers Quiz + Shop; brand story near the bottom.

**2. Quiz-led brands don't make the quiz the only door.** Prose, Geologie and others send most *paid* traffic straight to the quiz URL, skipping the homepage. So homepage visitors skew organic/returning, and many already know what they want. Inkey moved its quiz CTA higher and kept shopping open.
→ *Adopt:* secondary "Shop Bestsellers" CTA; products early. 🧾 Client note: ad traffic should land on the quiz page, not the homepage.

**3. Products within the first 1–2 scrolls.** The reference has the first product at ~screen 7, the biggest structural problem.
→ *Adopt:* Bestsellers directly after the trust bar.

**4. Unfamiliar frameworks get one compact teaching moment.** Forest Essentials, Shankara, Moksa and Rituals keep dosha education short on the homepage and hand depth to a quiz/dedicated page.
→ *Adopt:* the simplified 3-column dosha section.

**5. Proof sits close to the decision.** Stars on product cards; a reviews block right after products/quiz, where doubt peaks.
→ *Adopt:* Reviews moved above Ingredients.

**6. Footers are utility + trust.** Newsletter, shop links, help (shipping, returns, FAQ, contact), legal (privacy, terms, cookies), social, payment icons, currency/region selector, copyright. For an international store, currency/region and shipping/returns matter more than usual.
→ *Adopt*, with the newsletter as the footer's top band.

### Proposed section order (changes from the handoff in **bold**)
1. Announcement bar ✅
2. Navbar ✅
3. Hero ✅ + secondary Shop CTA
4. Trust bar (currency fixed)
5. **Bestsellers** (moved up)
6. Dosha explainer (simplified)
7. Skin Quiz feature block
8. **Reviews** (moved above Ingredients)
9. Ingredients
10. About / brand story teaser
11. **Newsletter + Footer merged**

### Challenges to the handoff
- **"Shop by Dosha" tab duplicates the dosha section.** Confirmed in the reference: it's the "Discovered your Dosha? Find your Ritual" block. Recommend dropping the tab.
- **Dosha section + Quiz block sit back-to-back and both push the quiz.** OK only if the jobs differ (dosha = "what are the three"; quiz = "how it works: steps, ~2 min, what you get"). If they converge, merge them.
- **Standalone newsletter section is padding.** Merge into the footer.

Sources: [Splitbase](https://splitbase.com/blog/beauty-ecommerce-optimization) ·
[Baymard DTC benchmark](https://baymard.com/blog/dtc-benchmark) ·
[Contentsquare / Inkey](https://contentsquare.com/customers/inkey/) ·
[Octane AI / Geologie](https://www.octaneai.com/case-studies/geologie) (vendor) ·
[ConvertFlow / Prose](https://www.convertflow.com/blog/prose-funnel-teardown) ·
[involve.me](https://www.involve.me/blog/quiz-for-skincare-brands) (vendor) ·
[Forest Essentials](https://forestessentialsindia.com/decode-your-dosha) ·
[Rituals](https://www.rituals.com/en-us/mag-ayurveda-balance.html) ·
[UXPin footers](https://www.uxpin.com/studio/blog/footer-design-basics/)

---

## Bugs found in the reference's later sections (fix when rebuilding each)

- **Undefined CSS variables:** `--color-text-soft`, `--color-accent-dark`, `--color-bg-card`, `--color-card-bg` are used but never defined, so those styles silently fall back.
- **Review cards have no size on desktop:** `--card-width` / `--card-height` are only set inside `@media (max-width: 640px)`.
- **Stars use `--color-accent` (brown), not `--color-star` (gold).**
- **Trust bar + reviews marquees never pause:** no `prefers-reduced-motion` handling and no pause control (WCAG 2.2.2 for content moving > 5s).
- **Product carousel arrows** (`←` `→`) have no accessible names; the wishlist "♡" isn't a button.
- **Hover-only interactions** (product overlay with Add to Bag, review video flip) are unreachable on touch and keyboard.

---

## Client to-dos 🧾

| Item | Where | Note |
|---|---|---|
| Free-shipping threshold in the right currency | Trust bar | Reference says "₹999"; audience is international. Will ship as `Free Shipping Above $XX`. |
| Verify "Dermatologist Tested" | Trust bar | Needs evidence before launch. |
| Verify "Loved by 10,000+ Customers" | Trust bar | Needs a real number. |
| Verify "Cruelty Free & Vegan" | Trust bar | Usually tied to a certification (e.g. Leaping Bunny, Vegan Society). Which one, if any? |
| Verify "100% Natural Ayurvedic Ingredients" | Trust bar | "100% natural" is a regulated/contested claim in some markets. |
| Confirm "30-Day Easy Returns" policy | Trust bar | Must match the real returns policy. |
| Verify "4.8 average · 2,300+ verified reviews" | Shop header | Needs a real source (review platform). |
| Announcement bar copy | Top of page | Placeholder: "Not sure where to start? Find your dosha with the Skin Quiz". |
| Quiz length + what you get | Quiz block | Says "Free · Takes a few minutes". Need the real number of questions/minutes. |
| Newsletter offer | Footer | "10% off your first order" is a placeholder. Also connect a real email provider (Klaviyo/Mailchimp): the form only validates today. |
| Real reviews (text + video, with consent) | Reviews | Cards say "Verified customer review goes here". Pull from the review platform. |
| Brand story copy | Story band | Drafted from the tagline; client to confirm or replace. |
| Shipping regions / currencies | Footer selector | US, UK, EU, CA, AU listed as a guess. |
| Ingredient copy | Ingredients | Traditional-use wording only, no efficacy claims. Client's regulatory person should still review. |
| Trust bar: "Ships Internationally" | Trust bar | Confirm, and to where. |
| Cream hotspot: 5 real feature labels | Hero | Currently "Feature One…Five". |
| ~~Official logo as a vector file~~ | Nav | ✅ Supplied. |
| **Hero image is AI-generated (Gemini watermark)** | Hero | See "Images to replace". Decide: real photoshoot, or licensed AI image + disclosure. |
| Product data (names, prices, ratings, images) | Shop | All placeholder. |

---

## Images to replace before launch

| Image | Where | Problem |
|---|---|---|
| `assets/images/hero-model.webp` | Hero | **AI-generated:** has Google Gemini's sparkle watermark in the bottom-right corner (mostly hidden by the hero's bottom fade, but it's there). Don't edit the mark out. For a skincare brand whose headline is "Skin that speaks for itself", an AI face is a real risk: ad regulators (e.g. UK ASA) treat retouched/generated skin in cosmetics ads as potentially misleading. Also still only **1376×768**, so soft on large screens. Needs a real photograph (≥2560px wide), or a client decision to use AI imagery with appropriate rights/disclosure. |
| `assets/images/cream-smear.png` | Hero hotspot | Supplied by Zoya. Confirm source/licence (is it a stock image?). |
| `i.pinimg.com/736x/44/56/b9/4456b9ee4f97e0d601fe777534a03640.jpg` | Dosha slide 1 (archived) | Pinterest hotlink: licensing + will break. |
| `i.pinimg.com/1200x/b3/a7/de/b3a7de5e4cbe04eabf212acbf5bbc02e.jpg` | Dosha / Vata (archived) | Pinterest hotlink, tagged placeholder. |
| `i.pinimg.com/1200x/d4/51/90/d45190e1ecfececb980773269ecd7648.jpg` | Dosha / Pitta (archived) | Pinterest hotlink. |
| `i.pinimg.com/736x/7a/f6/a1/7af6a1393823c55d46eae227fcdd0f85.jpg` | Dosha / Kapha (archived) | Pinterest hotlink, tagged placeholder. |
| `i.pinimg.com/1200x/65/e2/61/65e2610e83946d9efe705d00f4be48e0.jpg` | Dosha quiz slide (archived) | Pinterest hotlink, tagged placeholder. |
| `placehold.co/…?text=Vata/Pitta/Kapha+Image` (3) | Dosha slides (archived) | Placeholder service. |
| `placehold.co/…?text=Product+1…7` | Shop carousel | Placeholder. Need product photography. |
| `placehold.co/…?text=Face+Cleansers / Scrubs / Masks` | Shop: Categories tab | Placeholder. |
| `placehold.co/…?text=Vata/Pitta/Kapha+Collection` | Shop: Dosha tab | Placeholder. |
| `placehold.co/…?text=Video+Review` + MDN `flower.mp4` | Reviews | Placeholder poster and sample video. Need real customer video (with consent). |

| `assets/images/home/product-podium.webp` | Product cards | **AI-generated** (Gemini sparkle). Real product photography needed. Same jar on every card for now. |
| `assets/images/home/product-jar.webp` | Product cards | Cut-out of the real jar from the Figma. Fine as a stand-in; need one per product. |
| `assets/images/home/story-model.webp` | Story band | Only 1200px wide for a full-bleed band: soft on big screens. Model photo, so check rights/release. |
| `assets/images/home/ingredient-aloe.webp`, `-neem`, `-turmeric` | Ingredients | From the Figma: confirm licences. |
| `assets/images/home/dosha-*.webp`, `dosha-intro-leaves.webp`, `quiz-cream-on-skin.webp`, `review-video-poster.webp` | Dosha, quiz, footer, reviews | From the Figma: confirm licences for every one. |
| Figma quiz image (not in repo) | n/a | **Adobe Stock watermark.** Deliberately not used. If wanted, license it properly. |

The Pinterest images only live in `archive/` and `reference/` now. They must not be carried into any new live section.
