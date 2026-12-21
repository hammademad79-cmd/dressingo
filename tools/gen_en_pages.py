#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Generate the static English section /en/ (index, categories, cart, shipping, trust pages, model)."""
import io, json, os

BASE = 'https://hammademad79-cmd.github.io/dressingo/'
WA = '905334491040'
WA_ICON = ('<svg class="wa-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" '
           'd="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>')

CATS = [
    ('women', "Women's pyjamas & homewear"),
    ('men', "Men's pyjamas & sets"),
    ('modest', "Women's sets & dresses"),
    ('sets', 'Satin sleep sets & robes'),
    ('shorts', 'Satin sets'),
    ('lingerie', 'Lingerie'),
    ('women_underwear', "Women's underwear"),
    ('men_underwear', "Men's underwear"),
    ('socks', 'Socks'),
    ('broken_series', 'Outlet & broken series'),
]

def nav():
    return ''.join('<a href="%s.html">%s</a>' % (k, t) for k, t in CATS)

HEADER = '''<a class="skip" href="#main">Skip to content</a>
<header class="top">
 <a class="brand" href="index.html" aria-label="Dressingo home"><img class="logo" src="../img/logo-mark.svg" alt="" width="40" height="40"><span class="brand-t"><b>DRESSINGO</b><small>Wholesale online · Istanbul</small></span></a>
 <a class="top-link" href="shipping.html">Shipping</a>
 <a class="top-cart" href="cart.html" aria-label="Cart">Cart<b class="cart-n" hidden></b></a>
 <a class="top-wa" aria-label="Order on WhatsApp" href="https://wa.me/%(wa)s?text=Hello%%20Dressingo%%2C%%20I%%27m%%20a%%20shop%%20owner%%20and%%20I%%27d%%20like%%20the%%20catalogue%%20and%%20wholesale%%20prices." target="_blank" rel="noopener">%(ic)s<span>Order on WhatsApp</span></a>
 <nav class="catnav" aria-label="Catalogue sections">%(nav)s<a class="cn-sec" href="shipping.html">Shipping</a></nav>
</header>''' % {'wa': WA, 'ic': WA_ICON, 'nav': nav()}

FOOTER = '''<footer class="foot">
 <div class="foot-in">
  <div class="foot-col"><div class="foot-brand"><img class="logo" src="../img/logo-mark.svg" alt="" width="48" height="48" loading="lazy"><div><b>Dressingo Toptan</b><span>Online wholesale from Istanbul to the Arab world: pyjamas, lingerie, underwear, homewear, maternity wear and socks.</span></div></div></div>
  <div class="foot-col"><h3>Sections</h3><nav class="foot-nav" aria-label="Sections">%(nav)s</nav></div>
  <div class="foot-col"><h3>Contact</h3><ul class="foot-info"><li><span>WhatsApp:</span><a class="foot-c" href="https://wa.me/%(wa)s" target="_blank" rel="noopener" dir="ltr">+90 533 449 10 40</a></li><li><span>Reply hours:</span><b>Daily <span dir="ltr">10:00–21:00</span> (Istanbul)</b></li><li><span>Location:</span><b>Istanbul, Türkiye</b></li></ul><div class="foot-soc"><a href="https://www.instagram.com/dressingo.toptan/" target="_blank" rel="noopener">Instagram</a><a href="https://t.me/Dressingo_Toptan" target="_blank" rel="noopener">Telegram</a><a href="https://www.facebook.com/102001679302800" target="_blank" rel="noopener">Facebook</a><a href="https://www.snapchat.com/add/dressingotoptan" target="_blank" rel="noopener">Snapchat</a></div></div>
  <p class="foot-links"><a href="about.html">About us</a> · <a href="privacy.html">Privacy policy</a> · <a href="terms.html">Terms</a> · <a href="returns.html">Returns</a> · <a href="../index.html" hreflang="ar">العربية</a></p>
  <p class="foot-s">© 2026 Dressingo Toptan · Online wholesale · Istanbul, Türkiye</p>
 </div>
</footer>''' % {'wa': WA, 'nav': nav()}

def page(fname, title, desc, body, ar_file=None, robots='index, follow, max-image-preview:large', extra=''):
    canon = BASE + 'en/' + fname
    ar_link = (BASE + (ar_file or fname))
    html = '''<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>%(title)s</title>
<meta name="description" content="%(desc)s">
<meta name="robots" content="%(robots)s">
<meta name="theme-color" content="#0b0b0b">
<link rel="icon" href="../img/icon.png" sizes="192x192"><link rel="icon" href="../img/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="../img/apple-touch-icon.png">
<link rel="preload" href="../fonts/tajawal-bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../styles.css?v=15">
<link rel="canonical" href="%(canon)s">
<meta property="og:title" content="%(title)s">
<meta property="og:description" content="%(desc)s">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_US">
<meta property="og:url" content="%(canon)s">
<meta property="og:site_name" content="Dressingo Toptan">
<meta property="og:image" content="https://hammademad79-cmd.github.io/dressingo/og.jpg?v=2">
<link rel="alternate" hreflang="en" href="%(canon)s">
<link rel="alternate" hreflang="ar" href="%(ar)s">
<link rel="alternate" hreflang="x-default" href="%(ar)s">
</head>
<body>
%(header)s
<main id="main">
%(body)s
</main>
%(footer)s
<script src="../en.js?v=3" defer></script>
<script src="../lang-en.js?v=3" defer></script>
%(extra)s</body>
</html>
''' % dict(title=title, desc=desc, canon=canon, ar=ar_link, robots=robots, header=HEADER, footer=FOOTER, body=body, extra=extra)
    os.makedirs('en', exist_ok=True)
    io.open('en/' + fname, 'w', encoding='utf-8').write(html)

cat = json.load(open('data/catalog.json', encoding='utf-8'))
counts = {}
for m in cat['models']:
    if not m.get('off'):
        counts[m['cat']] = counts.get(m['cat'], 0) + 1
total = sum(counts.get(k, 0) for k, _ in CATS)

TILE_CATS = [
    ('women', "Women's pyjamas & homewear"),
    ('women_underwear', "Women's underwear"),
    ('shorts', 'Satin sets'),
    ('broken_series', 'Outlet & broken series'),
    ('men_underwear', "Men's underwear"),
    ('men', "Men's pyjamas & sets"),
    ('sets', 'Satin sleep sets & robes'),
    ('lingerie', 'Lingerie'),
    ('modest', "Women's sets & dresses"),
    ('socks', 'Socks'),
]
WA_TILE_TEXT = 'Hello%20Dressingo%2C%20I%27m%20a%20shop%20owner%20and%20I%27d%20like%20the%20catalogue%20and%20wholesale%20prices.'
tiles = ''.join('<a class="tile" data-tile="%s" href="%s.html"><img src="../img/cats/%s.webp" alt="%s — wholesale from Türkiye" width="450" height="352" loading="lazy" decoding="async"><span class="tile-t"><b>%s</b><small>%d models</small></span></a>' % (k, k, k, t, t.replace('&', '&amp;'), counts.get(k, 0)) for k, t in TILE_CATS)
wa_bar = '<a class="wa-bar" href="https://wa.me/%s?text=%s" target="_blank" rel="noopener"><span class="wa-bar-ic" aria-hidden="true">%s</span><span class="wa-bar-t"><b>Want to ask about a model?</b><small>Message us on WhatsApp</small></span><span class="wa-bar-b">WhatsApp</span></a>' % (WA, WA_TILE_TEXT, WA_ICON)
index_body = '''
<section class="hero">
 <div class="hero-in">
  <div class="hero-txt">
   <p class="eyebrow">Dressingo Toptan · online wholesale from Istanbul</p>
   <h1>Wholesale from Türkiye <br>to the Arab world</h1>
   <p class="lead">Pyjamas, lingerie, underwear, homewear, maternity wear and socks — Turkish made, for shop owners and boutiques. Partnerships with selected Turkish factories in Istanbul, supplied direct from the factory with no showrooms.</p>
   <div class="hero-cta"><a class="btn-wa big" href="#cats">Browse models</a>
   <a class="btn-ghost" href="https://wa.me/%(wa)s" target="_blank" rel="noopener">%(ic)s Order on WhatsApp</a></div>
   <form class="hsearch" id="hsearch" role="search"><label class="vh" for="hq">Search by code</label><input type="search" id="hq" name="q" inputmode="search" placeholder="Search by code, e.g. 4210-2" autocomplete="off"><button type="submit" class="btn-dark">Search</button></form>
   <ul class="facts"><li><b id="en-facts">%(total)d</b><span>models</span></li><li><b>Carton</b><span>minimum order</span></li><li><b>Shipping</b><span>to the Arab world</span></li></ul>
   <p class="hero-trust">Since 2020 · Video call before ordering · Payment in stages through your freight forwarder</p>
  </div>
 </div>
</section>
<section class="srch-res" id="srch-res" aria-live="polite" hidden><div class="srch-in"><h2 class="sec" id="srch-h">Search results</h2><div class="grid" id="srch-grid"></div></div></section>
<section class="newin" id="newin" aria-labelledby="new-h">
 <h2 id="new-h">New arrivals</h2>
 <p class="muted">Latest production — swipe for more</p>
 <div class="rail" id="new-rail-en"></div>
</section>
<div hidden><div class="grid" id="en-new"></div></div>
<section class="cats" id="cats" aria-labelledby="cats-h">
 <h2 id="cats-h">Sections</h2>
 <p class="muted">Choose a section and browse every model with its code.</p>
 <div class="tiles">%(tiles)s</div>
 %(wa_bar)s
</section>
<section class="how" id="how">
 <h2>How to order wholesale</h2>
 <ol class="steps">
  <li><b>Choose models</b><span>Tap “Add to cart” under each model you like, or write down the codes.</span></li>
  <li><b>Open “Cart” and send the order</b><span>With “Send order” or “Send on WhatsApp” in one message. Prices are shown on every card; we confirm colours and sizes on WhatsApp.</span></li>
  <li><b>We prepare the order and hand it to your shipper</b><span>We deliver your order to your freight forwarder in Istanbul, or recommend a reliable one for your country.</span></li>
 </ol>
 <ul class="terms">
  <li><b>Minimum order:</b> one carton — estimated about 50 to 80 pieces (more or less depending on the piece — as low as 20 for wedding dresses) or 30 kg and above.</li>
  <li><b>Price:</b> per piece or per set depending on the model (shown on each model page); socks are sold by the dozen (12 pairs).</li>
  <li><b>Series:</b> one piece of each size, unless stated otherwise.</li>
  <li><b>Groups:</b> each factory is packed in its own carton — factories are not mixed in one carton. The cart shows your progress per group.</li>
 </ul>
 <a class="btn-wa big" href="https://wa.me/%(wa)s" target="_blank" rel="noopener">%(ic)s Order on WhatsApp</a>
</section>
''' % dict(wa=WA, ic=WA_ICON, total=total, tiles=tiles, wa_bar=wa_bar)
TILES_COUNT_JS = """<script id="cats-tiles-count">
(function(){try{fetch('../data/catalog.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(d){if(!d||!d.models)return;var ts=document.querySelectorAll('#cats .tiles .tile[data-tile]');for(var i=0;i<ts.length;i++){var k=ts[i].getAttribute('data-tile'),n=0;for(var j=0;j<d.models.length;j++){var m=d.models[j];if(!m.off&&m.cat===k)n++;}var sm=ts[i].querySelector('small');if(sm)sm.textContent=n+' models';}}).catch(function(){});}catch(e){}})();
</script>
"""
EN_NEW_RAIL_JS = '''<script id="en-new-rail">
(function(){try{fetch('../data/catalog.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(d){if(!d||!d.models)return;var box=document.getElementById('new-rail-en');if(!box)return;var EN={women:"Women's pyjamas & homewear",men:"Men's pyjamas & sets",modest:"Women's sets & dresses",sets:"Satin sleep sets & robes",shorts:"Satin sets",lingerie:"Lingerie",socks:"Socks",women_underwear:"Women's underwear",men_underwear:"Men's underwear",broken_series:"Outlet & broken series"};var ms=d.models.filter(function(m){return !m.off&&m.new&&m.cat!=='kids'}).slice(0,6);box.innerHTML=ms.map(function(m){var im=(m.img||[])[0],lb=EN[m.cat]||'';return '<a class="nwc" href="model.html?c='+encodeURIComponent(m.id)+'"><span class="nwc-ph">'+(im?'<img src="../'+im+'" alt="Model '+m.c+' \u2014 '+lb+'" loading="lazy" decoding="async" width="'+(m.w||480)+'" height="'+(m.h||600)+'">':'')+'<span class="nwc-b">New</span></span><span class="nwc-t"><b class="nwc-c" dir="ltr">'+m.c+'</b><span class="nwc-k">'+lb+'</span></span></a>'}).join('');var ns=box.closest('.newin');if(ns)ns.hidden=!ms.length}).catch(function(){})}catch(e){}})();
</script>
'''
page('index.html', 'Dressingo Toptan | Turkish wholesale clothing from Istanbul — pyjamas, lingerie and underwear',
     'Dressingo Toptan: Turkish wholesale clothing from Istanbul for shop owners — pyjamas, lingerie, underwear and socks at wholesale prices — partnerships with selected Turkish factories in Istanbul, supplied direct from the factory with no showrooms. Choose your codes and order on WhatsApp.',
     index_body, extra=TILES_COUNT_JS + EN_NEW_RAIL_JS)

for k, t in CATS:
    body = '''<section class="cat-hero"><p class="crumb"><a href="index.html">Home</a> ‹ %(t)s</p><h1>%(t)s</h1><p id="cat-sub">%(n)d models · wholesale from Istanbul · prices in USD</p></section>
<div class="tools"><label class="search"><span class="vh">Search</span><input type="search" id="q" placeholder="Search by code or name…" autocomplete="off" dir="ltr"></label><div class="chips" hidden></div><div id="fx" class="fx"></div></div>
<p class="note">Tap “Add to cart” under any model you like, then open “Cart” at the top and send the order, or send it on WhatsApp in one message with all the codes. The piece price and the series price are shown on each card, and we reply with the available colours and sizes.</p>
<section class="grid" id="grid" data-cat="%(k)s"></section>
<p class="more-w"><button type="button" class="btn-ghost more-btn" id="more-btn">Show more</button></p>
<p class="empty" id="empty" hidden>No model matches that code or name. Try another word or ask us on WhatsApp.</p>
<section class="how">
 <h2>How to order %(t)s wholesale from Türkiye?</h2>
 <ol class="steps">
  <li><b>Choose models</b><span>Tap “Add to cart” under each model you like, or write down the codes.</span></li>
  <li><b>Open “Cart” and send the order</b><span>With “Send order” or “Send on WhatsApp” in one message. Prices are on every card; we confirm colours and sizes on WhatsApp.</span></li>
  <li><b>We prepare the order and hand it to your shipper</b><span>We deliver your order to your freight forwarder in Istanbul, or recommend a reliable one for your country.</span></li>
 </ol>
 <ul class="terms">
  <li><b>Minimum order:</b> one carton — estimated about 50 to 80 pieces (more or less depending on the piece — as low as 20 for wedding dresses) or 30 kg and above.</li>
  <li><b>Price:</b> per piece or per set depending on the model (shown on each model page); socks are sold by the dozen (12 pairs).</li>
  <li><b>Series:</b> one piece of each size, unless stated otherwise.</li>
  <li><b>Shipping:</b> we deliver to your freight forwarder in Istanbul, or recommend one with good reviews in your country.</li>
 </ul>
 <a class="btn-wa big" href="https://wa.me/%(wa)s" target="_blank" rel="noopener">%(ic)s Order on WhatsApp</a>
</section>''' % dict(k=k, t=t, n=counts.get(k, 0), wa=WA, ic=WA_ICON)
    page(k + '.html', t + ' wholesale from Türkiye | Dressingo Toptan', t + ' wholesale from Türkiye for shop owners — ' + str(counts.get(k, 0)) + ' models. Choose your codes and order on WhatsApp. Dressingo Toptan — Turkish wholesale clothing from Istanbul.', body, ar_file=k + '.html')

cart_body = '''<section class="cat-hero"><p class="crumb"><a href="index.html">Home</a> ‹ Cart</p><h1>Cart</h1><p>Review the models you chose, enter your name and phone, and send the order. Prices are shown on every card; we confirm details on WhatsApp.</p></section>
<div class="cart-wrap" id="cart-page">
 <div class="cart-sent" id="sent"><h2>✓ Your order was received, thank you</h2><p>We will contact you on the number you entered as soon as possible (daily 10:00–21:00 Istanbul time).</p><p><a class="btn-ghost" href="index.html">Back to the catalogue</a></p></div>
 <section class="cart-box" aria-labelledby="cart-h">
  <h2 id="cart-h" class="sec">Models <span class="cart-count" id="cart-count"></span></h2>
  <ul class="cart-list" id="cart-list"><li class="cart-empty">Your cart is empty.</li></ul>
 </section>
 <form class="cart-form" id="cart-form" action="https://dressingo-visits.sites.tab.bot/order" method="post" accept-charset="utf-8">
  <h2 class="sec">Your details</h2>
  <label><span>Name <i>*</i></span><input name="name" id="o-name" type="text" required maxlength="60" autocomplete="name" placeholder="Your name or shop name"></label>
  <label><span>Phone / WhatsApp <i>*</i></span><input name="phone" id="o-phone" type="tel" required maxlength="30" autocomplete="tel" dir="ltr" placeholder="+962 7x xxx xxxx"></label>
  <label><span>Email <small>(optional)</small></span><input name="email" id="o-email" type="email" maxlength="80" autocomplete="email" dir="ltr"></label>
  <div class="cart-2">
   <label><span>Country</span><input name="country" id="o-country" type="text" maxlength="40" autocomplete="country-name" placeholder="e.g. Jordan"></label>
   <label><span>City</span><input name="city" id="o-city" type="text" maxlength="40" autocomplete="address-level2" placeholder="e.g. Amman"></label>
  </div>
  <label><span>Note <small>(optional)</small></span><textarea name="note" id="o-note" rows="3" maxlength="400" placeholder="Colours, sizes, extra codes…"></textarea></label>
  <label class="cart-cons"><input type="checkbox" name="consent" id="o-consent" value="1"><span>Send me offers and new models on WhatsApp/email</span></label>
  <input type="hidden" name="ids" id="o-ids" value="">
  <label class="hp" aria-hidden="true">Leave this field empty<input name="hp" tabindex="-1" autocomplete="off"></label>
  <p class="cart-err" id="cart-err" role="alert" hidden></p>
  <div class="cart-act">
   <button type="submit" class="btn-dark" id="o-send">Send order</button>
   <a class="btn-wa" id="o-wa" href="https://wa.me/905334491040" target="_blank" rel="noopener">%(ic)s Send on WhatsApp</a>
  </div>
  <p class="muted cart-hint">“Send order” reaches our team right away; “Send on WhatsApp” opens a ready message with all the codes.</p>
 </form>
</div>''' % {'ic': WA_ICON}
page('cart.html', 'Cart | Dressingo Toptan', 'Wholesale order cart: review the models you chose and send your order to Dressingo Toptan.', cart_body, robots='noindex, follow')

model_body = '''<div class="mp" id="model-page">
 <p class="crumb" id="mp-crumb"></p>
 <div id="mp-body"></div>
</div>'''
page('model.html', 'Model | Dressingo Toptan', 'Wholesale model details from Dressingo Toptan — Turkish wholesale clothing from Istanbul.', model_body, robots='noindex, follow')

ship_body = '''<section class="cat-hero"><p class="crumb"><a href="index.html">Home</a> ‹ Shipping</p><h1>Shipping to your country</h1></section>
<article class="wrap" style="max-width:820px;margin:0 auto;padding:8px 16px 36px;line-height:1.95">
<p>We are in Istanbul and work with shop owners across the Arab world. We hand your order to the freight forwarder you choose in Istanbul — air, land or sea depending on your country — or recommend a forwarder with good reviews in your country. Those forwarders are independent companies responsible for the shipment, and we help you choose.</p>
<h2>Preparation time</h2>
<p>Ready stock is prepared in 24–48 hours; a model that needs production can take up to a week.</p>
<h2>Minimum order</h2>
<p>One carton — estimated about 50 to 80 pieces (more or less depending on the piece — as low as 20 for wedding dresses) or 30 kg and above. Each factory is packed in its own carton.</p>
<h2>Paying</h2>
<p>The payment method is agreed with you on WhatsApp.</p>
<h2>Questions</h2>
<p>WhatsApp: <a href="https://wa.me/905334491040" target="_blank" rel="noopener" dir="ltr">+90 533 449 10 40</a> — daily 10:00–21:00 Istanbul time.</p>
</article>'''
page('shipping.html', 'Shipping to your country from Istanbul: air, land or sea | Dressingo Toptan', 'Shipping wholesale orders from Istanbul to Arab countries: we hand your goods to your freight forwarder in Istanbul, or recommend forwarders with good reviews in your country.', ship_body, ar_file='shipping.html')

print('en pages generated:', len(os.listdir('en')))
