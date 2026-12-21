/* Dressingo Toptan — English pages script (static EN section). Reads data/catalog.json. */
(function () {
  'use strict';
  var WA = '905334491040', KEY = 'dt_cart_v1';
  var BASE = '../';
  var GLETTER = {"\u0623":1,"\u0628":2,"\u062c":3,"\u062f":4,"\u0647":5,"\u0648":6,"\u0632":7,"\u062d":8};
  var NEW24 = {"900":1,"901":1,"902":1,"918":1,"929":1,"940":1,"942":1,"723":1,"340":1,"205":1,"960":1,"354":1,"061":1,"091":1,"2078":1,"532":1,"529":1,"574":1,"346":1,"355":1,"8945-7":1,"021":1,"4101":1,"335":1};
  var CAT_EN = {women:"Women's pyjamas & homewear",men:"Men's pyjamas & sets",modest:"Women's sets & dresses",sets:"Satin sleep sets & robes",shorts:"Satin sets",lingerie:"Lingerie",socks:"Socks",women_underwear:"Women's underwear",men_underwear:"Men's underwear",kids:"Kids",broken_series:"Outlet & broken series"};
  var GROUP_EN = {
    "\u0623\u0637\u0642\u0645 \u0634\u0648\u0631\u062a \u0648\u0643\u0627\u0628\u0631\u064a \u0631\u062c\u0627\u0644\u064a\u0629":"Men's shorts & capri sets",
    "\u0623\u0637\u0642\u0645 \u0646\u0633\u0627\u0626\u064a\u0629":"Women's sets",
    "\u0623\u0648\u062a\u0644\u062a \u0631\u062c\u0627\u0644\u064a\u0629 \u2014 \u0628\u0648\u0643\u0633\u0631\u0627\u062a \u0631\u062c\u0627\u0644\u064a\u0629":"Men's outlet — boxers",
    "\u0623\u0648\u062a\u0644\u062a \u0631\u062c\u0627\u0644\u064a\u0629 \u2014 \u062a\u064a\u0634\u064a\u0631\u062a \u062f\u0627\u062e\u0644\u064a \u0631\u062c\u0627\u0644\u064a\u0629":"Men's outlet — vests",
    "\u0623\u0648\u062a\u0644\u062a \u0631\u062c\u0627\u0644\u064a\u0629 \u2014 \u062d\u0631\u0627\u0631\u064a \u0648\u062a\u0627\u064a\u062a \u0631\u062c\u0627\u0644\u064a\u0629":"Men's outlet — thermals & leggings",
    "\u0623\u0648\u062a\u0644\u062a \u0631\u062c\u0627\u0644\u064a\u0629 \u2014 \u062f\u0627\u062e\u0644\u064a \u0631\u062c\u0627\u0644\u064a\u0629":"Men's outlet — underwear",
    "\u0623\u0648\u062a\u0644\u062a \u0631\u062c\u0627\u0644\u064a\u0629 \u2014 \u0633\u0644\u064a\u0628 \u0631\u062c\u0627\u0644\u064a\u0629":"Men's outlet — slips",
    "\u0623\u0648\u062a\u0644\u062a \u0631\u062c\u0627\u0644\u064a\u0629 \u2014 \u0641\u0627\u0646\u064a\u0644\u0627\u062a \u062d\u0645\u0627\u0644\u0627\u062a \u0631\u062c\u0627\u0644\u064a\u0629":"Men's outlet — tank tops",
    "\u0623\u0648\u062a\u0644\u062a \u0646\u0633\u0627\u0626\u064a\u0629 \u2014 \u0628\u0648\u062f\u064a \u0646\u0633\u0627\u0626\u064a\u0629":"Women's outlet — bodysuits",
    "\u0623\u0648\u062a\u0644\u062a \u0646\u0633\u0627\u0626\u064a\u0629 \u2014 \u062a\u0627\u0646\u063a\u0627 \u0648\u0633\u062a\u0631\u064a\u0646\u063a \u0646\u0633\u0627\u0626\u064a\u0629":"Women's outlet — thongs & strings",
    "\u0623\u0648\u062a\u0644\u062a \u0646\u0633\u0627\u0626\u064a\u0629 \u2014 \u062a\u064a\u0634\u064a\u0631\u062a \u062f\u0627\u062e\u0644\u064a \u0646\u0633\u0627\u0626\u064a\u0629":"Women's outlet — vests",
    "\u0623\u0648\u062a\u0644\u062a \u0646\u0633\u0627\u0626\u064a\u0629 \u2014 \u062d\u0631\u0627\u0631\u064a \u0648\u062a\u0627\u064a\u062a \u0646\u0633\u0627\u0626\u064a\u0629":"Women's outlet — thermals & leggings",
    "\u0623\u0648\u062a\u0644\u062a \u0646\u0633\u0627\u0626\u064a\u0629 \u2014 \u062f\u0627\u062e\u0644\u064a \u0646\u0633\u0627\u0626\u064a\u0629":"Women's outlet — underwear",
    "\u0623\u0648\u062a\u0644\u062a \u0646\u0633\u0627\u0626\u064a\u0629 \u2014 \u0633\u062a\u064a\u0627\u0646 \u0648\u0628\u0631\u0627 \u0646\u0633\u0627\u0626\u064a\u0629":"Women's outlet — bras",
    "\u0623\u0648\u062a\u0644\u062a \u0646\u0633\u0627\u0626\u064a\u0629 \u2014 \u0641\u0627\u0646\u064a\u0644\u0627\u062a \u062d\u0645\u0627\u0644\u0627\u062a \u0646\u0633\u0627\u0626\u064a\u0629":"Women's outlet — tank tops",
    "\u0623\u0648\u062a\u0644\u062a \u0646\u0633\u0627\u0626\u064a\u0629 \u2014 \u0643\u0631\u0648\u0628 \u062a\u0648\u0628 \u0648\u0634\u064a\u0627\u0644 \u0646\u0633\u0627\u0626\u064a\u0629":"Women's outlet — crop tops & shawls",
    "\u0623\u0648\u062a\u0644\u062a \u0646\u0633\u0627\u0626\u064a\u0629 \u2014 \u0643\u0644\u0633\u0648\u0646 \u0648\u0633\u0644\u064a\u0628 \u0646\u0633\u0627\u0626\u064a\u0629":"Women's outlet — panties & briefs",
    "\u0623\u0648\u062a\u0644\u062a \u0646\u0633\u0627\u0626\u064a\u0629 \u2014 \u0645\u0634\u062f\u0627\u062a \u0648\u0643\u0648\u0631\u0633\u064a\u0647 \u0646\u0633\u0627\u0626\u064a\u0629":"Women's outlet — shapers & corsets",
    "\u0628\u0648\u062f\u064a \u0644\u0627\u0646\u062c\u0631\u064a \u0646\u0633\u0627\u0626\u064a\u0629":"Women's lingerie bodysuit",
    "\u0628\u0648\u062f\u064a \u0646\u0633\u0627\u0626\u064a\u0629":"Women's bodysuit",
    "\u0628\u0648\u0643\u0633\u0631\u0627\u062a \u0631\u062c\u0627\u0644\u064a\u0629":"Men's boxers",
    "\u0628\u064a\u062c\u0627\u0645\u0627\u062a \u0631\u062c\u0627\u0644\u064a\u0629":"Men's pyjamas",
    "\u0628\u064a\u062c\u0627\u0645\u0627\u062a \u0634\u062a\u0648\u064a \u0646\u0633\u0627\u0626\u064a\u0629":"Women's winter pyjamas",
    "\u0628\u064a\u062c\u0627\u0645\u0627\u062a \u0645\u0646\u0632\u0644\u064a\u0629 \u0646\u0633\u0627\u0626\u064a\u0629":"Women's home pyjamas",
    "\u0628\u064a\u062c\u0627\u0645\u0629 3 \u0642\u0637\u0639 \u0646\u0633\u0627\u0626\u064a\u0629":"Women's 3-piece pyjama set",
    "\u0628\u064a\u062c\u0627\u0645\u0629 \u0646\u0633\u0627\u0626\u064a\u0629":"Women's pyjama",
    "\u062a\u0627\u0646\u063a\u0627 \u0648\u0633\u062a\u0631\u064a\u0646\u063a \u0646\u0633\u0627\u0626\u064a\u0629":"Women's thong & string",
    "\u062a\u0648\u0646\u064a\u0643":"Tunic",
    "\u062a\u064a\u0634\u064a\u0631\u062a \u062f\u0627\u062e\u0644\u064a \u0623\u0637\u0641\u0627\u0644":"Kids' vest",
    "\u062a\u064a\u0634\u064a\u0631\u062a \u062f\u0627\u062e\u0644\u064a \u0631\u062c\u0627\u0644\u064a\u0629":"Men's vest",
    "\u062a\u064a\u0634\u064a\u0631\u062a \u062f\u0627\u062e\u0644\u064a \u0646\u0633\u0627\u0626\u064a\u0629":"Women's vest",
    "\u062c\u0648\u0627\u0631\u0628 \u0631\u062c\u0627\u0644\u064a\u0629":"Men's socks",
    "\u062c\u0648\u0627\u0631\u0628 \u0646\u0633\u0627\u0626\u064a\u0629":"Women's socks",
    "\u062c\u064a\u0628\u0648\u0646 \u0648\u062a\u0646\u0648\u0631\u0629 \u062f\u0627\u062e\u0644\u064a\u0629":"Women's half-slip & petticoat",
    "\u062c\u064a\u0644\u064a\u0647 (\u0635\u062f\u064a\u0631\u064a)":"Vest (waistcoat)",
    "\u062d\u0631\u0627\u0631\u064a \u0648\u062a\u0627\u064a\u062a \u0623\u0637\u0641\u0627\u0644":"Kids' thermals & leggings",
    "\u062d\u0631\u0627\u0631\u064a \u0648\u062a\u0627\u064a\u062a \u0631\u062c\u0627\u0644\u064a\u0629":"Men's thermals & leggings",
    "\u062d\u0631\u0627\u0631\u064a \u0648\u062a\u0627\u064a\u062a \u0646\u0633\u0627\u0626\u064a\u0629":"Women's thermals & leggings",
    "\u0633\u062a\u064a\u0627\u0646 \u0648\u0628\u0631\u0627 \u0646\u0633\u0627\u0626\u064a\u0629":"Women's bras",
    "\u0633\u0644\u064a\u0628 \u0631\u062c\u0627\u0644\u064a\u0629":"Men's slips",
    "\u0637\u0642\u0645 3 \u0642\u0637\u0639":"3-piece set",
    "\u0637\u0642\u0645 \u0628\u0633\u062a\u064a\u064a\u0631 \u0644\u0627\u0646\u062c\u0631\u064a \u0646\u0633\u0627\u0626\u064a\u0629":"Women's lingerie bustier set",
    "\u0637\u0642\u0645 \u062c\u0627\u0631\u062a\u064a\u0631 (\u0644\u0627\u0646\u062c\u0631\u064a) \u0646\u0633\u0627\u0626\u064a\u0629":"Women's garter (lingerie) set",
    "\u0637\u0642\u0645 \u0634\u0648\u0631\u062a 3 \u0642\u0637\u0639 \u0646\u0633\u0627\u0626\u064a\u0629":"Women's 3-piece shorts set",
    "\u0637\u0642\u0645 \u0634\u0648\u0631\u062a \u0646\u0633\u0627\u0626\u064a\u0629":"Women's shorts set",
    "\u0637\u0642\u0645 \u0642\u0637\u0639\u062a\u064a\u0646":"2-piece set",
    "\u0637\u0642\u0645 \u0642\u0637\u0639\u062a\u064a\u0646 \u0646\u0633\u0627\u0626\u064a\u0629":"Women's 2-piece set",
    "\u0637\u0642\u0645 \u0644\u0627\u0646\u062c\u0631\u064a \u0646\u0633\u0627\u0626\u064a\u0629":"Women's lingerie set",
    "\u0641\u0627\u0646\u064a\u0644\u0627\u062a \u062d\u0645\u0627\u0644\u0627\u062a \u0631\u062c\u0627\u0644\u064a\u0629":"Men's tank tops",
    "\u0641\u0627\u0646\u064a\u0644\u0627\u062a \u062d\u0645\u0627\u0644\u0627\u062a \u0646\u0633\u0627\u0626\u064a\u0629":"Women's tank tops",
    "\u0641\u0633\u062a\u0627\u0646 3 \u0642\u0637\u0639":"3-piece dress set",
    "\u0641\u0633\u062a\u0627\u0646 \u0642\u0637\u0639\u062a\u064a\u0646":"2-piece dress set",
    "\u0642\u0645\u0635\u0627\u0646 \u0646\u0648\u0645 \u062f\u0627\u0646\u062a\u064a\u0644":"Lace nightgowns",
    "\u0642\u0645\u0635\u0627\u0646 \u0646\u0648\u0645 \u0646\u0633\u0627\u0626\u064a\u0629":"Women's nightgowns",
    "\u0642\u0645\u0635\u0627\u0646 \u0646\u0648\u0645 \u0648\u0645\u0644\u0627\u0628\u0633 \u0645\u0646\u0632\u0644\u064a\u0629":"Nightgowns & homewear",
    "\u0642\u0645\u064a\u0635 \u0646\u0648\u0645 \u0637\u0648\u064a\u0644 \u0646\u0633\u0627\u0626\u064a\u0629":"Women's long nightgown",
    "\u0642\u0645\u064a\u0635 \u0646\u0648\u0645 \u0642\u0635\u064a\u0631 \u0646\u0633\u0627\u0626\u064a\u0629":"Women's short nightgown",
    "\u0643\u0631\u0648\u0628 \u062a\u0648\u0628 \u0648\u0634\u064a\u0627\u0644 \u0646\u0633\u0627\u0626\u064a\u0629":"Women's crop top & shawl",
    "\u0643\u0644\u0633\u0648\u0646 \u0648\u0633\u0644\u064a\u0628 \u0646\u0633\u0627\u0626\u064a\u0629":"Women's panties & briefs",
    "\u0645\u0634\u062f\u0627\u062a \u0648\u0643\u0648\u0631\u0633\u064a\u0647 \u0631\u062c\u0627\u0644\u064a\u0629":"Men's shapers & corsets",
    "\u0645\u0634\u062f\u0627\u062a \u0648\u0643\u0648\u0631\u0633\u064a\u0647 \u0646\u0633\u0627\u0626\u064a\u0629":"Women's shapers & corsets",
    "\u0645\u0644\u0627\u0628\u0633 \u062d\u0648\u0627\u0645\u0644 \u0648\u0646\u0641\u0627\u0633":"Maternity & nursing wear",
    "\u0645\u0644\u0627\u0628\u0633 \u0645\u0646\u0632\u0644\u064a\u0629 \u0646\u0633\u0627\u0626\u064a\u0629":"Women's homewear"
  };
  function gName(g) { return GROUP_EN[g] || CAT_EN[g] || 'Wholesale model'; }
  var COLOR_EN = {"أسود": "Black", "أبيض": "White", "رمادي": "Gray", "كحلي": "Navy", "ألوان مشكّلة": "Assorted colours", "بيج": "Beige", "بني": "Brown", "أحمر": "Red", "أوف وايت": "Off-white", "بني فاتح": "Light Brown", "وردي": "Pink", "كريمي": "Cream", "أزرق": "Blue", "فحمي": "Charcoal", "زهري": "Rose", "بنفسجي": "Purple", "بودرة": "Powder Pink", "خمري": "Burgundy", "أخضر": "Green", "ليلكي": "Lilac", "حجري": "Stone", "فيروزي": "Turquoise", "نيلي": "Indigo", "عاجي": "Ivory", "فروي": "Furry", "زيتي": "Olive", "سلموني": "Salmon", "أزرق فاتح": "Light Blue", "قرميدي": "Terracotta", "دخاني": "Smoky", "فوشيا": "Fuchsia", "خردلي": "Mustard", "أصفر": "Yellow", "برتقالي": "Orange", "Red": "Red", "Black": "Black", "Ecru": "Ecru", "Royal Blue": "Royal Blue", "Pink": "Pink", "Multicolour Ecru": "Multicolour Ecru", "Ecru-Red": "Ecru-Red", "Ecru-Lilac": "Ecru-Lilac", "Ecru-Salmon": "Ecru-Salmon", "Ecru-Green": "Ecru-Green", "Green": "Green", "Mint Green": "Mint Green", "Nude": "Nude", "Leopard Black": "Leopard Black", "Navy": "Navy", "Purple": "Purple", "Powder Pink": "Powder Pink", "Multicolour Nude": "Multicolour Nude", "mustard": "Mustard"};
  function colorsEn(c) {
    if (!c) return '';
    return String(c).split(/[،,]/).map(function (x) { x = x.trim(); return COLOR_EN[x] || x; }).filter(Boolean).join(', ');
  }
  var FABRIC_EN = {"إيلاستين 10%": "Elastane 10%", "اويشو": "Oysho", "بامبو": "Bamboo", "بامبو 45% · قطن 45% · إيلاستين 10%": "Bamboo 45% · Cotton 45% · Elastane 10%", "بامبو 80% · بولي أميد 18%": "Bamboo 80% · Polyamide 18%", "بامبو 80% · بولي أميد 20%": "Bamboo 80% · Polyamide 20%", "بامبو 90% · إيلاستين 10%": "Bamboo 90% · Elastane 10%", "برشوت": "Parachute", "بريميوم اويشو": "Premium Oysho", "بولار (فليس)": "Polar fleece", "بولي أميد 35% · بوليستر 30% · فيلوفت 30% · إيلاستين 5%": "Polyamide 35% · Polyester 30% · Velour 30% · Elastane 5%", "بولي أميد 85% · إيلاستين 15%": "Polyamide 85% · Elastane 15%", "بولي أميد 95% · إيلاستين 5%": "Polyamide 95% · Elastane 5%", "بوليستر 48% · فسكوز 48%": "Polyester 48% · Viscose 48%", "بوليستر 90% · إيلاستين 10%": "Polyester 90% · Elastane 10%", "بوليستر 92% · إيلاستين 8%": "Polyester 92% · Elastane 8%", "بوليستر 96% · إيلاستين 4%": "Polyester 96% · Elastane 4%", "بوليستر حراري 62% · فسكوز 35% · إيلاستين 3%": "Thermal polyester 62% · Viscose 35% · Elastane 3%", "ترموسوفت": "Thermosoft", "جينز": "Denim", "دانتيل · بولي أميد وإيلاستين": "Lace · polyamide and elastane", "دانتيل وشبك · بولي أميد وإيلاستين": "Lace and mesh · polyamide and elastane", "ستان": "Satin", "ستان · بوليستر وإيلاستين": "Satin · polyester and elastane", "سويت": "Sweatshirt fabric", "شانل": "Chanel", "صوفيا": "Sofia", "طقم كومبين": "Combine set", "فسكوز 90% · إيلاستين 10%": "Viscose 90% · Elastane 10%", "فسكوز 92% · إيلاستين 8%": "Viscose 92% · Elastane 8%", "فيلوفت بوليستر 96% · إيلاستين 4%": "Polyester velour 96% · Elastane 4%", "قطن": "Cotton", "قطن 100%": "Cotton 100%", "قطن 45% · إيلاستين 10%": "Cotton 45% · Elastane 10%", "قطن 45% · مودال 45%": "Cotton 45% · Modal 45%", "قطن 48% · مودال 48% · إيلاستين 4%": "Cotton 48% · Modal 48% · Elastane 4%", "قطن 80% · بولي أميد 18%": "Cotton 80% · Polyamide 18%", "قطن 85% · إيلاستين 15%": "Cotton 85% · Elastane 15%", "قطن 90% · إيلاستين 10%": "Cotton 90% · Elastane 10%", "قطن 96% · إيلاستين 4%": "Cotton 96% · Elastane 4%", "قطن إنترلوك": "Interlock cotton", "قطن بيما 43% · مودال ميكرو 43% · إيلاستين 14%": "Pima cotton 43% · Micro modal 43% · Elastane 14%", "قطن ريب": "Ribbed cotton", "قطن سوفت": "Soft cotton", "قطيفة جانجان": "Patterned velour", "قطيفة فرنسية": "French velour", "كبيتوني": "Quilted (capitone)", "مايكرو سوفت": "Micro soft", "مخمل": "Velvet", "مودال": "Modal", "مودال 45% · قطن 45% · إيلاستين 10%": "Modal 45% · Cotton 45% · Elastane 10%", "مودال ميكرو 85% · كشمير 9% · إيلاستين 6%": "Micro modal 85% · Cashmere 9% · Elastane 6%", "مودال ميكرو 90% · إيلاستين 10%": "Micro modal 90% · Elastane 10%", "مودال ميكرو 95% · ليكرا 5%": "Micro modal 95% · Lycra 5%", "ميكروفايبر (من اسم الموديل بالكتالوج)": "Microfiber (from the catalogue model name)", "ميلان": "Milan", "وافل": "Waffle"};
  function fabricEn(f) {
    if (!f) return '';
    var t = String(f).trim();
    if (FABRIC_EN[t]) return FABRIC_EN[t];
    return t.split(' · ').map(function (x) { x = x.trim(); return FABRIC_EN[x] || x; }).join(' · ');
  }
  var SIZES_EN = {"ون سايز": "One size", "BATTAL = مقاسات كبيرة": "BATTAL = plus sizes"};
  function sizesEn(s) {
    if (!s) return '';
    var t = String(s).trim();
    if (SIZES_EN[t]) return SIZES_EN[t];
    return t.replace(/سنة/g, 'yrs').replace(/ون سايز/g, 'One size').replace(/مقاسات كبيرة/g, 'plus sizes');
  }
  function sizeToks(s) {
    var e = sizesEn(s);
    if (!e) return [];
    if (e === 'One size' || e.indexOf('BATTAL') === 0) return [e];
    return e.toUpperCase().split(/[\-–\/,\s·]+/).filter(function (x) { return x && x !== 'YRS' && x !== '='; });
  }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function $(id) { return document.getElementById(id); }
  function fmtP(v) { return (Math.round((+v || 0) * 100) / 100).toFixed(2) + '$'; }
  function serN(m) { return m.sizes ? String(m.sizes).split(/[\-–\/,\s·]+/).filter(Boolean).length : 0; }
  function serTxt(m) { if (m.cat === 'socks') return 'dozen (12 pairs)'; var n = m.n || serN(m); if (!n) return ''; return n + (n === 1 ? ' piece' : ' pieces'); }
  function unitEn(m) {
    var u = m.u || '';
    if (u === '\u0644\u0644\u0637\u0642\u0645') { var mm = String(m.g || '').match(/(\d+)\s*\u0642\u0637\u0639/); return 'per set' + (mm ? ' · ' + mm[1] + ' pcs' : ''); }
    if (u === '\u0644\u0644\u062f\u0632\u064a\u0646\u0629') return 'per dozen · 12 pairs';
    if (u.indexOf('\u0644\u0628\u0627\u0643\u062c') === 0) return 'per pack';
    return 'per piece';
  }
  function priceBit(m) {
    if (m.p == null) return '<div class="cp"><span class="cpask">Price on request</span></div>';
    var n = serN(m), s = '<div class="cp"><b>' + fmtP(m.p) + '</b><i>' + esc(unitEn(m)) + '</i>';
    if (m.u !== '\u0644\u0644\u062f\u0632\u064a\u0646\u0629' && n > 1) s += '<em>Series ' + fmtP(m.p * n) + '</em>';
    return s + '</div>';
  }
  function cRead() {
    var a = null;
    try { a = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { a = null; }
    if (!Array.isArray(a)) a = [];
    return a.filter(function (x) { return x && x.id; }).slice(0, 60);
  }
  function cWrite(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} cUI(); }
  function cHas(id) { return cRead().some(function (x) { return x.id === id; }); }
  function cUI() {
    var a = cRead();
    document.querySelectorAll('.cart-n').forEach(function (n) { n.textContent = a.length ? String(a.length) : ''; n.hidden = !a.length; });
    document.querySelectorAll('.cart-add').forEach(function (b) { var on = cHas(b.dataset.id); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.textContent = on ? '✓ In cart' : '+ Add to cart'; });
  }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('.cart-add');
    if (b) {
      e.preventDefault();
      var a = cRead(), id = b.dataset.id;
      if (a.some(function (x) { return x.id === id; })) a = a.filter(function (x) { return x.id !== id; });
      else a.push({ id: id, c: b.dataset.code || '', k: b.dataset.cat || '', q: 1 });
      cWrite(a);
    }
  });
  function card(m, catTitle) {
    var c = esc(m.c), t = esc(catTitle), g = gName(m.g) || catTitle;
    var im = (m.img || [])[0];
    var badge = (m.new && NEW24[m.c]) ? '<span class="nbadge">New</span>' : '';
    return '<article class="card" data-code="' + c + '">' +
      '<a class="ph" href="model.html?c=' + encodeURIComponent(m.id) + '">' + badge +
      (im ? '<img src="' + BASE + esc(im) + '" alt="Model ' + c + ' — ' + esc(g) + '" loading="lazy" decoding="async" width="' + (m.w || 480) + '" height="' + (m.h || 600) + '">' : '<span class="ph-noimg"><span class="pni-code" dir="ltr">' + c + '</span></span>') +
      '</a>\n <div class="cb">\n  <p class="code"><a href="model.html?c=' + encodeURIComponent(m.id) + '">Code <b dir="ltr">' + c + '</b></a></p>\n  <p class="cat-l">' + esc(g) + '</p>\n  ' +
      (colorsEn(m.colors) ? '<div class="cf"><span>' + esc(colorsEn(m.colors)) + '</span></div>\n  ' : '') + priceBit(m) + '\n  <ul class="meta">' +
      (serTxt(m) ? '<li><span>Series</span> <b>' + esc(serTxt(m)) + '</b></li>' : '') +
      (m.sizes ? '<li><span>Sizes</span> <b dir="ltr">' + esc(sizesEn(m.sizes)) + '</b></li>' : '') +
      '</ul>\n  <button type="button" class="cart-add" data-id="' + esc(m.id) + '" data-code="' + c + '" data-cat="' + t + '">' + (cHas(m.id) ? '✓ In cart' : '+ Add to cart') + '</button>\n </div>\n</article>';
  }
  function get(p) { return fetch(p, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
  function load() {
    return Promise.all([get(BASE + 'data/catalog.json'), get(BASE + 'data/prices.json').catch(function () { return null; }), get(BASE + 'data/groups.json').catch(function () { return null; })]).then(function (r) {
      var cat = r[0], pr = r[1], gp = r[2];
      if (cat && pr) {
        var U = pr.units || [], P = pr.p || {}, SZ = pr.sizes || {};
        (cat.models || []).forEach(function (m) {
          var a = P[String(m.c || '').toUpperCase()];
          if (a) { if (a[0]) m.p = a[0]; if (a[1]) m.u = U[a[1] - 1] || m.u; if (a[2]) m.n = a[2]; }
          if (SZ[m.c]) m.sizes = SZ[m.c];
          if (m.new && !NEW24[m.c]) m.new = 0;
        });
      }
      if (cat && gp && gp.groups && gp.codes) {
        var byCode = {}, gk;
        for (gk in gp.codes) { if (!Object.prototype.hasOwnProperty.call(gp.codes, gk)) continue; (gp.codes[gk] || []).forEach(function (x) { byCode[String(x).toUpperCase()] = gk; }); }
        (cat.models || []).forEach(function (m) { var k = byCode[String(m.c || '').toUpperCase()]; m.gn = GLETTER[(gp.groups || {})[k]] || 0; });
      }
      return cat;
    });
  }
  function initGrid(cat) {
    var grid = $('grid'); if (!grid || !grid.dataset.cat) return;
    var key = grid.dataset.cat, cats = {}; (cat.cats || []).forEach(function (c) { cats[c.key] = c; });
    var isNew = key === 'new';
    var cool = (cat.models || []).filter(function (m) { return !m.off && (isNew ? (m.new && m.cat !== 'kids') : m.cat === key); });
    var c = cats[key] || { title: key }; var title = isNew ? 'New arrivals' : (CAT_EN[key] || c.title);
    var h1 = document.querySelector('.cat-hero h1'); if (h1) h1.textContent = title;
    var sub = $('cat-sub'); if (sub) sub.textContent = cool.length + ' models · wholesale from Istanbul · prices in USD';
    var shown = 24, q = $('q'), list = cool;
    var sizes = {}; cool.forEach(function (m) { sizeToks(m.sizes).forEach(function (s) { sizes[s] = 1; }); });
    var fbox = $('fx');
    if (fbox) {
      var so = Object.keys(sizes).slice(0, 14);
      fbox.innerHTML = '<button type="button" class="fchip on" data-sz="">All sizes</button>' + so.map(function (s) { return '<button type="button" class="fchip" data-sz="' + esc(s) + '">' + esc(s) + '</button>'; }).join('');
      fbox.addEventListener('click', function (e) { var b = e.target.closest('.fchip'); if (!b) return; fbox.querySelectorAll('.fchip').forEach(function (x) { x.classList.toggle('on', x === b); }); draw(); });
    }
    function activeSize() { var b = fbox && fbox.querySelector('.fchip.on'); return b ? b.dataset.sz : ''; }
    function match(m) {
      var sz = activeSize();
      if (sz && sizeToks(m.sizes).indexOf(sz) < 0) return false;
      var v = q && q.value.trim(); if (!v) return true;
      return String(m.c).toLowerCase().indexOf(v.toLowerCase()) >= 0 || gName(m.g).toLowerCase().indexOf(v.toLowerCase()) >= 0;
    }
    function draw() {
      list = cool.filter(match);
      grid.innerHTML = list.slice(0, shown).map(function (m) { return card(m, isNew ? (CAT_EN[m.cat] || (cats[m.cat] || {}).title || '') : title); }).join('');
      var mb = $('more-btn'); if (mb) { var hide = list.length <= shown; mb.parentNode.hidden = hide; mb.hidden = hide; mb.style.display = hide ? 'none' : ''; if (mb.parentNode) mb.parentNode.style.display = hide ? 'none' : ''; mb.textContent = 'Show more (' + Math.min(24, Math.max(0, list.length - shown)) + ' of ' + list.length + ' models)'; }
      var em = $('empty'); if (em) em.hidden = list.length > 0;
      cUI();
    }
    if (q) { var qt = 0; q.addEventListener('input', function () { clearTimeout(qt); qt = setTimeout(function () { shown = 24; draw(); }, 180); }); }
    var mb = $('more-btn'); if (mb) mb.addEventListener('click', function () { shown += 24; draw(); });
    draw();
  }
  function initHome(cat) {
    var nr = $('en-new'); if (!nr) return;
    var cats = {}; (cat.cats || []).forEach(function (c) { cats[c.key] = c; });
    var vis = (cat.models || []).filter(function (m) { return !m.off && m.cat !== 'kids'; });
    var out = [];
    (cat.cats || []).forEach(function (c) { if (c.key === 'kids') return; var k = vis.filter(function (m) { return m.cat === c.key && m.new; }).slice(0, 3); k.forEach(function (m) { out.push(card(m, CAT_EN[m.cat] || c.title)); }); });
    if (!out.length) vis.slice(0, 24).forEach(function (m) { out.push(card(m, CAT_EN[m.cat] || '')); });
    nr.innerHTML = out.slice(0, 24).join('');
    var fc = $('en-facts'); if (fc) fc.textContent = ((cat.models || []).filter(function (m) { return !m.off; }).length).toLocaleString('en-US');
    var f = $('hsearch'), sec = $('srch-res');
    if (f && sec) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var v = ($('hq').value || '').trim().toLowerCase(); if (!v) { sec.hidden = true; return; }
        var hit = vis.filter(function (m) { var nv = v.replace(/[\s\-_]/g, ''); return String(m.c).toLowerCase().replace(/[\s\-_]/g, '').indexOf(nv) >= 0 || gName(m.g).toLowerCase().indexOf(v) >= 0; });
        $('srch-h').textContent = hit.length ? 'Results for "' + v + '": ' + hit.length + ' models' : 'No results for "' + v + '"';
        $('srch-grid').innerHTML = hit.slice(0, 24).map(function (m) { return card(m, CAT_EN[m.cat] || ''); }).join('');
        sec.hidden = false; cUI();
      });
    }
  }
  function initModel(cat) {
    var box = $('mp-body'); if (!box) return;
    var id = ''; try { id = new URLSearchParams(location.search).get('c') || ''; } catch (e) {}
    var ms = cat.models || [], cats = {}; (cat.cats || []).forEach(function (c) { cats[c.key] = c; });
    var m = ms.filter(function (x) { return !x.off && (x.id === id || String(x.c).toUpperCase() === String(id).toUpperCase()); })[0];
    if (!m) { box.innerHTML = '<h1 class="mp-h">Model not found</h1><p>It may have been removed from the catalogue. Send us the code on WhatsApp.</p><p><a class="btn-wa" href="https://wa.me/' + WA + '" target="_blank" rel="noopener">Ask on WhatsApp</a></p>'; return; }
    var t = CAT_EN[m.cat] || (cats[m.cat] || {}).title || '', g = gName(m.g) || t;
    document.title = 'Code ' + m.c + ' — ' + g + ' | Dressingo Toptan';
    var cr = $('mp-crumb'); if (cr) cr.innerHTML = '<a href="index.html">Home</a> ‹ <a href="' + esc(m.cat) + '.html">' + esc(t) + '</a> ‹ Code <span dir="ltr">' + esc(m.c) + '</span>';
    var dl = ''; function row(k, v, ltr) { if (v) dl += '<div><dt>' + k + '</dt> <dd' + (ltr ? ' dir="ltr"' : '') + '>' + esc(v) + '</dd></div>'; }
    row('Sizes', sizesEn(m.sizes), 1);
    var st = serTxt(m); if (st) row('Series', m.cat === 'socks' ? st : st + ', one piece of each size');
    row('Fabric', fabricEn(m.fabric)); row('Colours', colorsEn(m.colors));
    if (m.p != null) row('Wholesale price', fmtP(m.p) + ' ' + unitEn(m));
    var im = m.img || [], w = m.w || 480, h = m.h || 600;
    var link = location.origin + location.pathname + '?c=' + encodeURIComponent(m.id);
    var wtx = 'Hello Dressingo, wholesale price for this model please: code ' + m.c + (t ? ' (' + t + ')' : '') + '\n' + link;
    var on = cHas(m.id);
    box.innerHTML = '<h1 class="mp-h">Code <span dir="ltr">' + esc(m.c) + '</span> — ' + esc(g) + ((m.new && NEW24[m.c]) ? ' <span class="nbadge in">New</span>' : '') + '</h1>' +
      '<p class="mp-g">' + esc(g) + ' · ' + esc(t) + '</p>' +
      '<div class="mp-imgs">' + im.map(function (s, i) { return '<img src="' + BASE + esc(s) + '" alt="Model ' + esc(m.c) + ' — photo ' + (i + 1) + '" width="' + w + '" height="' + h + '" loading="' + (i ? 'lazy' : 'eager') + '" decoding="async">'; }).join('') + '</div>' +
      '<dl class="mp-dl">' + dl + '</dl>' +
      '<div class="mp-act"><button type="button" class="cart-add" data-id="' + esc(m.id) + '" data-code="' + esc(m.c) + '" data-cat="' + esc(t) + '">' + (on ? '✓ In cart' : '+ Add to cart') + '</button>' +
      '<a class="btn-wa" href="https://wa.me/' + WA + '?text=' + encodeURIComponent(wtx) + '" target="_blank" rel="noopener">Ask about this model</a></div>' +
      '<p class="mp-terms">Minimum order: one carton — estimated about 50 to 80 pieces or 30 kg. Prices are in USD as shown and subject to change. Larger quantities get a better price. Each factory is packed in its own carton — factories are not mixed in one carton.</p>';
    cUI();
  }
  function initCart(cat) {
    var box = $('cart-list'); if (!box) return;
    try {
      var qc = new URLSearchParams(location.search).get('c');
      if (qc) {
        var seeded = cRead();
        qc.split(',').forEach(function (id) { id = id.trim(); if (id && !seeded.some(function (x) { return x.id === id; })) seeded.push({ id: id, q: 1 }); });
        try { localStorage.setItem(KEY, JSON.stringify(seeded)); } catch (e) {}
        var uq = new URL(location.href); uq.searchParams.delete('c'); if (history.replaceState) history.replaceState(null, '', uq.pathname + uq.search + uq.hash);
      }
    } catch (e) {}
    var byId = {}, cats = {}; (cat.cats || []).forEach(function (c) { cats[c.key] = c; }); (cat.models || []).forEach(function (m) { byId[m.id] = m; });
    var f = $('cart-form'), err = $('cart-err'), wa = $('o-wa'), sent = $('sent');
    function val(id) { var x = $(id); return x ? String(x.value || '').trim() : ''; }
    function items() { return cRead().filter(function (x) { return byId[x.id]; }).map(function (x) { var m = byId[x.id]; return { id: x.id, c: m.c, k: gName(m.g) || CAT_EN[m.cat] || '', q: x.q || 1, n: x.n || '' }; }); }
    function waText() {
      var it = items(), t = 'Hello Dressingo 👋\nI would like to order these wholesale models:\n\n';
      it.forEach(function (x, i) { t += (i + 1) + ') Code ' + x.c + (x.k ? ' (' + x.k + ')' : '') + ' × ' + x.q + ' series' + (x.n ? ' — ' + x.n : '') + '\n'; });
      if (!it.length) t += '(no models selected yet)\n';
      var nm = val('o-name'), ph = val('o-phone'), em = val('o-email'), co = val('o-country'), ci = val('o-city'), no = val('o-note');
      t += '\n' + (nm ? 'Name: ' + nm + '\n' : '') + (ph ? 'Phone: ' + ph + '\n' : '') + (em ? 'Email: ' + em + '\n' : '') + ((co || ci) ? 'Country: ' + [co, ci].filter(Boolean).join(' – ') + '\n' : '') + (no ? 'Note: ' + no + '\n' : '');
      return t;
    }
    function sync() { if (wa) wa.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(waText()); var h = $('o-ids'); if (h) h.value = items().map(function (x) { return x.c; }).join(','); }
    function draw() {
      var it = items();
      if (!it.length) { box.innerHTML = '<li class="cart-empty">Your cart is empty. Open any section and tap “Add to cart” under the models you want.</li>'; sync(); return; }
      box.innerHTML = it.map(function (x) {
        var m = byId[x.id] || {}, im = (m.img || [])[0] || '';
        return '<li class="cart-row" data-id="' + esc(x.id) + '">' + (im ? '<img src="' + BASE + esc(im) + '" alt="" width="64" height="85" loading="lazy">' : '') +
          '<div class="cart-info"><b dir="ltr">' + esc(x.c) + '</b><small>' + esc(x.k) + '</small>' +
          '<label class="cart-q"><span>Series</span><input type="number" inputmode="numeric" min="1" max="99" value="' + (x.q || 1) + '" data-f="q"></label></div>' +
          '<button type="button" class="cart-rm" aria-label="Remove ' + esc(x.c) + '">×</button>' +
          '<input class="cart-n2" type="text" maxlength="80" placeholder="Note (optional)" value="' + esc(x.n || '') + '" data-f="n"></li>';
      }).join('');
      sync();
    }
    box.addEventListener('click', function (e) { var b = e.target.closest('.cart-rm'); if (!b) return; var id = b.closest('.cart-row').dataset.id; cWrite(cRead().filter(function (x) { return x.id !== id; })); draw(); });
    box.addEventListener('input', function (e) { var t = e.target, r = t.closest('.cart-row'); if (!r) return; var a = cRead(); a.forEach(function (x) { if (x.id === r.dataset.id) { if (t.dataset.f === 'q') x.q = Math.max(1, Math.min(99, parseInt(t.value, 10) || 1)); if (t.dataset.f === 'n') x.n = String(t.value).slice(0, 80); } }); cWrite(a); sync(); });
    if (f) {
      f.noValidate = true;
      f.addEventListener('input', function () { sync(); if (err) err.hidden = true; });
      f.addEventListener('submit', function (e) {
        e.preventDefault(); err.hidden = true;
        var nm = val('o-name'), ph = val('o-phone');
        if (!nm || ph.replace(/[^\d]/g, '').length < 6) { err.textContent = 'Please enter your name and a valid phone number.'; err.hidden = false; return; }
        var it = items(); if (!it.length && !val('o-note')) { err.textContent = 'Your cart is empty. Add models or write the codes in the note.'; err.hidden = false; return; }
        var btn = $('o-send'); btn.disabled = true; btn.textContent = 'Sending…';
        var cs = $('o-consent');
        var body = { channel: 'form', consent: !!(cs && cs.checked), page: String(location.href).slice(0, 160), name: val('o-name'), phone: val('o-phone'), email: val('o-email'), country: val('o-country'), city: val('o-city'), note: val('o-note'), items: it.map(function (x) { return { c: x.c, k: x.k, q: x.q, n: x.n }; }), hp: (f.querySelector('[name=hp]') || {}).value || '' };
        var done = function (ok) {
          btn.disabled = false; btn.textContent = 'Send order';
          if (ok) { cWrite([]); f.hidden = true; document.querySelector('.cart-box').hidden = true; if (sent) sent.classList.add('on'); }
          else { err.textContent = 'We could not send the order just now. Please try again, or tap “Send on WhatsApp”.'; err.hidden = false; }
        };
        try { fetch(f.getAttribute('action'), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), mode: 'cors' }).then(function (r) { return r.json(); }).then(function (j) { done(!!(j && j.ok)); }).catch(function () { done(false); }); } catch (e4) { done(false); }
      });
    }
    draw();
  }
  load().then(function (cat) {
    initGrid(cat); initHome(cat); initModel(cat); initCart(cat); cUI();
  }).catch(function () {});
})();

/* floating WhatsApp + remove header WhatsApp link (mirrors AR pages / engage.js) */
(function () {
  try {
    var WA = '905334491040';
    var kill = function () {
      Array.prototype.forEach.call(document.querySelectorAll('header.top .top-wa'), function (a) { if (a.parentNode) a.parentNode.removeChild(a); });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kill); else kill();
    if (document.getElementById('dgWaFab')) return;
    var a = document.createElement('a');
    a.id = 'dgWaFab'; a.className = 'wa-fab';
    a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent('Hello Dressingo, I want the catalog and wholesale prices.');
    a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', 'Order on WhatsApp');
    a.setAttribute('data-wa', '1');
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
    (document.body || document.documentElement).appendChild(a);
  } catch (e) {}
})();
