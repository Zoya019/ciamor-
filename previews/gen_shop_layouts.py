# Generates previews/shop-layouts.html: 4 shop-section layouts with a switcher.
import html
import os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'shop-layouts.html')

# Placeholder catalogue. Only "Hydrating Face Scrub" is real (it's on the jar label).
P = [
  dict(id='scrub',  name='Hydrating Face Scrub', real=True,  benefit='Gentle polish for dry, tight skin', dosha='Vata',  step='Cleanse', concern=['dry']),
  dict(id='oil',    name='[Face oil]',           real=False, benefit='[CLIENT: one-line benefit]',        dosha='Vata',  step='Nourish', concern=['dry','dull']),
  dict(id='gel',    name='[Cooling gel]',        real=False, benefit='[CLIENT: one-line benefit]',        dosha='Pitta', step='Treat',   concern=['red','breakout']),
  dict(id='mist',   name='[Face mist]',          real=False, benefit='[CLIENT: one-line benefit]',        dosha='Pitta', step='Cleanse', concern=['red']),
  dict(id='clay',   name='[Clay mask]',          real=False, benefit='[CLIENT: one-line benefit]',        dosha='Kapha', step='Treat',   concern=['oily','breakout']),
  dict(id='wash',   name='[Face wash]',          real=False, benefit='[CLIENT: one-line benefit]',        dosha='Kapha', step='Cleanse', concern=['oily','dull']),
]
HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>'

def card(p, opt, extra_cls='', show_benefit=True, step_no=None):
    """One product card. Same structure in every option so the comparison is about LAYOUT."""
    alt = 'Hydrating Face Scrub jar' if p['real'] else 'Product jar (placeholder)'
    step = f'<span class="pc__step"><em>{step_no:02d}</em> {p["step"]}</span>' if step_no else ''
    return f'''
          <li class="pc {extra_cls}" data-concern="{' '.join(p['concern'])}">
            <a class="pc__media" href="#" tabindex="-1" aria-hidden="true">
              <img src="assets/images/home/product-jar.webp" alt="" loading="lazy" width="900" height="972">
            </a>
            <button class="pc__wish" type="button" aria-pressed="false" aria-label="Save {html.escape(p['name'])} to wishlist">{HEART}</button>
            <div class="pc__info">
              {step}<span class="pc__dosha pc__dosha--{p['dosha'].lower()}">{p['dosha']}</span>
              <h3 class="pc__name"><a href="#">{html.escape(p['name'])}</a></h3>
              {f'<p class="pc__benefit">{html.escape(p["benefit"])}</p>' if show_benefit else ''}
              <p class="pc__meta"><span class="pc__price">$XX</span> <span class="pc__size">· [50 ml]</span> <span class="pc__rating"><span class="stars" aria-hidden="true">★</span> 4.8 <span class="visually-hidden">out of 5</span></span></p>
            </div>
            <button class="pc__add" type="button" data-name="{html.escape(p['name'])}">Add to bag <span aria-hidden="true">+</span></button>
          </li>'''

HEAD = lambda title, sub: f'''
        <header class="sl-head">
          <div>
            <span class="eyebrow">Bestsellers</span>
            <h2 class="section-title">{title}</h2>
            {sub}
          </div>
          <a href="#" class="link-arrow sl-all">Shop all products <span class="link-arrow__icon" aria-hidden="true">→</span></a>
        </header>'''
RATING = '<p class="sl-rating"><span class="stars" aria-hidden="true">★★★★★</span> 4.8 average · 2,300+ verified reviews <!-- [CLIENT] verify --></p>'

# ---------- A · Feature + grid ----------
A = f'''
    <section class="section sl sl--a" data-opt="a" aria-label="Option A: feature and grid">
      <div class="container">{HEAD('Our bestselling <em>rituals</em>', RATING)}
        <div class="a-layout">
          <article class="a-feature">
            <img src="assets/images/home/quiz-cream-on-skin.webp" alt="" loading="lazy">
            <div class="a-feature__body">
              <span class="a-feature__tag">Most loved</span>
              <h3 class="a-feature__name">Hydrating Face Scrub</h3>
              <p class="a-feature__line">[CLIENT: why people love it, one line]</p>
              <div class="a-feature__row">
                <span class="a-feature__price">$XX · [50 ml]</span>
                <button class="btn btn--light js-add" type="button" data-name="Hydrating Face Scrub">Add to bag</button>
              </div>
            </div>
          </article>
          <ul class="a-grid">{''.join(card(p,'a',show_benefit=False) for p in P[1:5])}
          </ul>
        </div>
        <nav class="a-concerns" aria-label="Shop by concern">
          <span>Shop by concern</span>
          <a href="#">Dryness</a><a href="#">Redness</a><a href="#">Breakouts</a><a href="#">Oiliness</a><a href="#">Dullness</a>
        </nav>
      </div>
    </section>'''

# ---------- B · Concern chips filter ----------
CH = [('all','All bestsellers',''),('dry','Dry &amp; tight','Vata'),('red','Red &amp; reactive','Pitta'),('breakout','Breakouts','Pitta'),('oily','Oily &amp; congested','Kapha'),('dull','Dull','Kapha · Vata')]
chips = ''.join(f'<button class="b-chip" type="button" data-filter="{k}" aria-pressed="{str(k=="all").lower()}">{l}{f"<small>{d}</small>" if d else ""}</button>' for k,l,d in CH)
B = f'''
    <section class="section sl sl--b" data-opt="b" aria-label="Option B: shop by concern">
      <div class="container">{HEAD('What is your skin <em>asking for?</em>', '<p class="section-lead">Pick what you feel. We’ll show the ritual made for it, and the dosha behind it.</p>')}
        <div class="b-chips" role="group" aria-label="Filter by skin concern">{chips}</div>
        <p class="b-status" aria-live="polite">Showing all bestsellers</p>
        <ul class="b-grid">{''.join(card(p,'b') for p in P)}
        </ul>
        <p class="b-quiz">Not sure? <a href="#" class="link-arrow">Take the 2-minute Skin Quiz <span class="link-arrow__icon" aria-hidden="true">→</span></a></p>
      </div>
    </section>'''

# ---------- C · Ritual steps per dosha ----------
RIT = {'vata':[P[0],P[2],P[1]], 'pitta':[P[3],P[2],P[1]], 'kapha':[P[5],P[4],P[1]]}
seg = ''.join(f'<button class="c-seg" type="button" role="tab" aria-selected="{str(k=="vata").lower()}" data-dosha="{k}">{k.title()}<small>{s}</small></button>' for k,s in [('vata','dry · tight'),('pitta','hot · red'),('kapha','oily · dull')])
panels = ''
for k, items in RIT.items():
    steps = ''.join(card(dict(p, step=st), 'c', step_no=i+1) for i,(p,st) in enumerate(zip(items,['Cleanse','Treat','Nourish'])))
    panels += f'''
        <div class="c-panel" data-dosha="{k}" {'' if k=='vata' else 'hidden'}>
          <ol class="c-steps">{steps}
          </ol>
          <div class="c-set">
            <p><strong>The full {k.title()} ritual</strong> · 3 steps · <span class="c-set__price">$XX</span> <s>$XX</s></p>
            <button class="btn btn--primary js-add" type="button" data-name="{k.title()} ritual set">Add the ritual <span class="btn__arrow" aria-hidden="true">↗</span></button>
          </div>
        </div>'''
C = f'''
    <section class="section sl sl--c" data-opt="c" aria-label="Option C: ritual by dosha">
      <div class="container">{HEAD('Three steps. <em>One ritual.</em>', '<p class="section-lead">Every bestseller belongs to a ritual. Choose your skin, see the whole routine.</p>')}
        <div class="c-segs" role="tablist" aria-label="Choose your skin">{seg}</div>{panels}
      </div>
    </section>'''

# ---------- D · Quiet grid ----------
D = f'''
    <section class="section sl sl--d" data-opt="d" aria-label="Option D: quiet grid">
      <div class="container">{HEAD('Our bestselling <em>rituals</em>', RATING)}
        <ul class="d-grid">{''.join(card(p,'d') for p in P[:4])}
        </ul>
        <nav class="d-cats" aria-label="Shop by category">
          <a href="#">Cleansers <sup>[n]</sup></a><a href="#">Serums &amp; oils <sup>[n]</sup></a><a href="#">Moisturisers <sup>[n]</sup></a><a href="#">Masks <sup>[n]</sup></a><a href="#">Sets <sup>[n]</sup></a>
        </nav>
      </div>
    </section>'''

page = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <!-- PREVIEW PAGE: 4 layouts for the Bestsellers / Shop section. Not part of the live homepage.
       Generated; edit previews/shop-layouts.css for styles. -->
  <base href="../">
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex">
  <title>Shop section layouts · Ciamor preview</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/tokens.css">
  <link rel="stylesheet" href="css/base.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/sections/trust.css">
  <link rel="stylesheet" href="previews/shop-layouts.css">
</head>
<body>
  <main>
    <p class="sl-note">Preview · Shop section, 4 layouts. Product names, prices and benefits are placeholders.</p>
    {A}{B}{C}{D}
  </main>

  <nav class="option-switch" aria-label="Shop layout options">
    <span>Shop</span>
    <button type="button" data-option="a">A · Feature</button>
    <button type="button" data-option="b">B · Concern</button>
    <button type="button" data-option="c">C · Ritual</button>
    <button type="button" data-option="d">D · Quiet grid</button>
  </nav>

  <script src="js/motion.js"></script>
  <script src="previews/shop-layouts.js"></script>
</body>
</html>
'''
open(OUT,'w').write(page)
print('ok')
