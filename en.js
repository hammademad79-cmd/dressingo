/* Dressingo Toptan — English pages script (static EN section). Reads data/catalog.json. */
(function () {
  'use strict';
  var WA = '905334491040', KEY = 'dt_cart_v1';
  var BASE = '../';
  var GLETTER = {"\u0623":1,"\u0628":2,"\u062c":3,"\u062f":4,"\u0647":5,"\u0648":6,"\u0632":7,"\u062d":8};
  var NEW24 = {"1150-1":1,"1150-3":1,"1150-4":1,"1150-5":1,"1150-6":1,"1150-8":1,"1155-1":1,"1155-2":1,"1155-4":1,"1155-5":1,"1155-8":1,"1155-9":1,"2805-1":1,"2805-2":1,"2805-3":1,"2805-4":1,"2805-5":1,"2805-6":1,"4200-24":1,"4200-28":1,"4210-17":1,"4220-11":1,"4220-12":1,"4220-13":1,"4220-15":1,"4220-16":1,"4220-17":1,"4220-18":1,"4220-19":1,"5655-29":1,"5660-33":1,"7520-36":1,"7520-37":1,"7520-38":1,"7520-40":1,"7520-41":1,"7520-42":1,"7520-43":1,"7520-44":1,"7520-45":1,"7520-46":1,"7520-47":1,"7520-48":1,"7520-49":1,"7600-35":1,"7600-36":1,"7600-37":1,"7600-38":1,"7600-39":1,"7600-40":1,"7600-41":1,"7600-43":1,"7600-44":1,"7600-45":1,"7600-46":1,"7600-47":1,"7666-54":1,"7666-59":1,"7666-60":1,"7666-61":1,"7666-62":1,"7666-63":1,"7666-64":1,"7666-65":1,"7666-66":1,"8700-8":1,"8700-12":1,"8700-15":1,"8700-18":1,"8700-19":1,"8700-20":1,"8700-21":1,"8710-4":1,"8710-5":1,"8710-7":1,"8710-8":1,"8710-13":1,"8710-14":1,"8710-15":1,"8710-16":1,"8710-17":1,"8710-18":1,"8710-19":1,"8710-20":1,"8710-21":1,"8720-1":1,"8720-10":1,"8720-11":1,"8720-12":1,"8720-13":1,"8760-1":1,"8760-2":1,"8760-7":1,"8760-8":1,"8760-9":1,"8760-10":1,"8801-1":1,"8801-2":1,"8801-3":1,"8801-4":1,"8801-5":1,"8801-6":1,"8801-7":1,"8811-1":1,"8811-5":1,"8811-8":1,"8811-9":1,"8811-13":1,"8811-14":1,"8811-15":1,"8811-16":1,"8811-17":1,"8811-18":1,"8811-19":1,"8811-20":1,"8820-3":1,"8820-4":1,"8820-5":1,"8820-7":1,"8860-11":1,"8910-20":1,"8940-1":1,"8940-2":1,"8940-3":1,"8940-8":1,"8940-9":1,"8940-10":1,"8940-11":1,"8950-1":1,"8950-2":1,"8960-1":1,"8980-8":1,"8980-9":1,"8980-10":1,"8980-11":1,"8980-12":1,"8980-13":1,"8980-14":1,"8980-15":1,"8980-16":1,"8980-17":1,"6100-20":1,"6260-3":1,"6727-1":1,"6727-2":1,"6727-3":1,"6727-4":1,"6727-5":1,"6727-6":1,"6727-7":1,"6727-8":1,"6837-1":1};
  var CAT_EN = {women:"Women's pyjamas & homewear",men:"Men's pyjamas & sets",sets:"Satin sleep sets & robes",shorts:"Satin sets",lingerie:"Lingerie",socks:"Socks",women_underwear:"Women's underwear",men_underwear:"Men's underwear",kids:"Kids"};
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
  var FABRIC_EN = {"إيلاستين 10%": "Elastane 10%", "اويشو": "Oysho", "بامبو": "Bamboo", "بامبو 45% · قطن 45% · إيلاستين 10%": "Bamboo 45% · Cotton 45% · Elastane 10%", "بامبو 80% · بولي أميد 18%": "Bamboo 80% · Polyamide 18%", "بامبو 80% · بولي أميد 20%": "Bamboo 80% · Polyamide 20%", "بامبو 90% · إيلاستين 10%": "Bamboo 90% · Elastane 10%", "برشوت": "Parachute", "بريميوم اويشو": "Premium Oysho", "بولار (فليس)": "Polar fleece", "بولي أميد 35% · بوليستر 30% · فيلوفت 30% · إيلاستين 5%": "Polyamide 35% · Polyester 30% · Velour 30% · Elastane 5%", "بولي أميد 85% · إيلاستين 15%": "Polyamide 85% · Elastane 15%", "بولي أميد 95% · إيلاستين 5%": "Polyamide 95% · Elastane 5%", "بوليستر 48% · فسكوز 48%": "Polyester 48% · Viscose 48%", "بوليستر 90% · إيلاستين 10%": "Polyester 90% · Elastane 10%", "بوليستر 92% · إيلاستين 8%": "Polyester 92% · Elastane 8%", "بوليستر 96% · إيلاستين 4%": "Polyester 96% · Elastane 4%", "بوليستر حراري 62% · فسكوز 35% · إيلاستين 3%": "Thermal polyester 62% · Viscose 35% · Elastane 3%", "ترموسوفت": "Thermosoft", "جينز": "Denim", "دانتيل · بولي أميد وإيلاستين": "Lace · polyamide and elastane", "دانتيل وشبك · بولي أميد وإيلاستين": "Lace and mesh · polyamide and elastane", "ستان": "Satin", "ستان · بوليستر وإيلاستين": "Satin · polyester and elastane", "سويت": "Sweatshirt fabric", "شانل": "Chanel", "صوفيا": "Sofia", "طقم كومبين": "Combine set", "فسكوز 90% · إيلاستين 10%": "Viscose 90% · Elastane 10%", "فسكوز 92% · إيلاستين 8%": "Viscose 92% · Elastane 8%", "فيلوفت بوليستر 96% · إيلاستين 4%": "Polyester velour 96% · Elastane 4%", "قطن": "Cotton", "قطن 100%": "Cotton 100%", "قطن 45% · إيلاستين 10%": "Cotton 45% · Elastane 10%", "قطن 45% · مودال 45%": "Cotton 45% · Modal 45%", "قطن 48% · مودال 48% · إيلاستين 4%": "Cotton 48% · Modal 48% · Elastane 4%", "قطن 80% · بولي أميد 18%": "Cotton 80% · Polyamide 18%", "قطن 85% · إيلاستين 15%": "Cotton 85% · Elastane 15%", "قطن 90% · إيلاستين 10%": "Cotton 90% · Elastane 10%", "قطن 96% · إيلاستين 4%": "Cotton 96% · Elastane 4%", "قطن إنترلوك": "Interlock cotton", "قطن بيما 43% · مودال ميكرو 43% · إيلاستين 14%": "Pima cotton 43% · Micro modal 43% · Elastane 14%", "قطن ريب": "Ribbed cotton", "قطن سوفت": "Soft cotton", "قطيفة فرنسية": "French velour", "كبيتوني": "Quilted (capitone)", "مايكرو سوفت": "Micro soft", "مخمل": "Velvet", "مودال": "Modal", "مودال 45% · قطن 45% · إيلاستين 10%": "Modal 45% · Cotton 45% · Elastane 10%", "مودال ميكرو 85% · كشمير 9% · إيلاستين 6%": "Micro modal 85% · Cashmere 9% · Elastane 6%", "مودال ميكرو 90% · إيلاستين 10%": "Micro modal 90% · Elastane 10%", "مودال ميكرو 95% · ليكرا 5%": "Micro modal 95% · Lycra 5%", "ميكروفايبر (من اسم الموديل بالكتالوج)": "Microfiber (from the catalogue model name)", "ميلان": "Milan", "وافل": "Waffle"};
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
    var n = serN(m), s = '<div class="cp"><div class="cp-main"><b dir="ltr">' + fmtP(m.p) + '</b><i>' + esc(unitEn(m)) + '</i></div>';
    if (m.u !== '\u0644\u0644\u062f\u0632\u064a\u0646\u0629' && n > 1) s += '<div class="cp-ser"><span>Series total</span><b dir="ltr">' + fmtP(m.p * n) + '</b></div>';
    return s + '</div>';
  }
  function colSummaryEn(c) {
    var e = colorsEn(c);
    if (!e) return '';
    var a = e.split(',').map(function (x) { return x.trim(); }).filter(Boolean);
    if (!a.length) return '';
    if (a.length <= 2) return a.join(', ');
    return a[0] + ' +' + (a.length - 1) + ' colours';
  }
  function cRead() {
    var a = null;
    try { a = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { a = null; }
    if (!Array.isArray(a)) a = [];
    return a.filter(function (x) { return x && x.id; }).slice(0, 60);
  }
  function cWrite(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} cUI(); try { window.dispatchEvent(new Event('dg:cart')); } catch (e2) {} }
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
    var gchip = m.gn ? '<span class="gchip">Factory ' + m.gn + '</span>' : '';
    var fabTxt = m.fabric ? fabricEn(String(m.fabric).split('·')[0].replace(/\d+\s*%/g, '').trim()) : '';
    var colTxt = colSummaryEn(m.colors);
    var cfHtml = (fabTxt ? '<span>' + esc(fabTxt) + '</span>' : '') + (colTxt ? '<span>' + esc(colTxt) + '</span>' : '');
    return '<article class="card" data-code="' + c + '">' +
      '<a class="ph" href="model.html?c=' + encodeURIComponent(m.id) + '">' + badge + gchip +
      (im ? '<img src="' + BASE + esc(im) + '" alt="Model ' + c + ' — ' + esc(g) + '" loading="lazy" decoding="async" width="' + (m.w || 480) + '" height="' + (m.h || 600) + '">' : '<span class="ph-noimg"><span class="pni-code" dir="ltr">' + c + '</span></span>') +
      '</a>\n <div class="cb">\n  <p class="code"><a href="model.html?c=' + encodeURIComponent(m.id) + '">Code <b dir="ltr">' + c + '</b></a></p>\n  <p class="cat-l">' + esc(g) + '</p>\n  ' +
      (cfHtml ? '<div class="cf">' + cfHtml + '</div>\n  ' : '') + priceBit(m) + '\n  <ul class="meta">' +
      (serTxt(m) ? '<li><span>Series</span> <b>' + esc(serTxt(m)) + '</b></li>' : '') +
      (m.sizes ? '<li><span>Sizes</span> <b dir="ltr">' + esc(sizesEn(m.sizes)) + '</b></li>' : '') +
      '</ul>\n  <button type="button" class="cart-add" data-id="' + esc(m.id) + '" data-code="' + c + '" data-cat="' + t + '">' + (cHas(m.id) ? '✓ In cart' : '+ Add to cart') + '</button>\n </div>\n</article>';
  }
  function get(p) { return fetch(p, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
  function load() {
    return Promise.all([get(BASE + 'data/catalog.json'), get(BASE + 'data/prices.json').catch(function () { return null; }), get(BASE + 'data/groups.json').catch(function () { return null; })]).then(function (r) {
      var cat = r[0], pr = r[1], gp = r[2];
      if (cat && cat.models) { cat.models = cat.models.filter(function (m) { return m.cat !== 'broken_series'; }); cat.cats = (cat.cats || []).filter(function (c) { return c.key !== 'broken_series'; }); }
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
    var isNew = key === 'new', isAll = key === 'all';
    var CAT_ORDER = ['women','sets','shorts','lingerie','men','women_underwear','men_underwear','socks'];
    var AUD_MAP = { women_all: ['women','sets','shorts','lingerie','women_underwear'], men_all: ['men','men_underwear'], socks: ['socks'] };
    var cool = (cat.models || []).filter(function (m) {
      if (m.off) return false;
      if (isAll) return m.cat !== 'kids' && CAT_ORDER.indexOf(m.cat) >= 0;
      return isNew ? (m.new && m.cat !== 'kids') : m.cat === key;
    });
    if (isAll) cool.sort(function (a, b) { return CAT_ORDER.indexOf(a.cat) - CAT_ORDER.indexOf(b.cat); });
    var c = cats[key] || { title: key }; var title = isAll ? 'All products' : (isNew ? 'New arrivals' : (CAT_EN[key] || c.title));
    var h1 = document.querySelector('.cat-hero h1'); if (h1) h1.textContent = title;
    var sub = $('cat-sub'); if (sub) sub.textContent = isAll ? (cool.length + ' models · ' + CAT_ORDER.length + ' sections · direct from Istanbul factories') : (cool.length + ' models · wholesale from Istanbul · prices in USD');
    var shown = 24, q = $('q'), list = cool;
    var fbox = $('fx');
    var cbox = $('all-cats'), abox = $('all-aud'), ch = document.querySelector('.chips');
    var tl = document.querySelector('.tools');
    var PR_EN = { '0-5': 'Under $5', '5-10': '$5 – $10', '10-15': '$10 – $15', '15-25': '$15 – $25', '25+': 'Over $25' };
    var SORT_EN = { 'new': 'Newest first', 'plow': 'Price: low to high', 'phigh': 'Price: high to low' };
    var AUDS = [['','All'],['women_all','Women'],['men_all','Men'],['socks','Socks']];
    var state = { cat: '', aud: '', ncat: '', line: '', fab: '', col: '', sz: '', pr: '', fac: '', sort: '', nw: false, big: false };
    var colOf = function (m) { return colorsEn(m.colors).split(',').map(function (x) { return x.trim(); }).filter(Boolean); };
    var fabOf = function (m) { return m.fabric ? fabricEn(String(m.fabric).split('·')[0].replace(/\d+\s*%/g, '').trim()) : ''; };
    var priceMatch = function (p, rng) {
      if (!rng) return true; if (p == null) return false;
      if (rng === '0-5') return p < 5; if (rng === '5-10') return p >= 5 && p < 10;
      if (rng === '10-15') return p >= 10 && p < 15; if (rng === '15-25') return p >= 15 && p < 25;
      if (rng === '25+') return p >= 25; return true;
    };
    if (tl) {
      var srEl = tl.querySelector('.search');
      if (srEl && !srEl.parentNode.classList.contains('tools-top')) {
        var topW = document.createElement('div'); topW.className = 'tools-top';
        srEl.parentNode.insertBefore(topW, srEl); topW.appendChild(srEl);
        var tog = document.createElement('button');
        tog.type = 'button'; tog.id = 'fx-toggle'; tog.className = 'fx-toggle';
        tog.setAttribute('aria-expanded', 'false'); tog.setAttribute('aria-controls', 'fx');
        tog.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg><span>Filter &amp; Sort</span><b class="fx-badge" id="fx-badge" hidden>0</b>';
        topW.appendChild(tog);
        tog.addEventListener('click', function () {
          if (!fbox) return;
          var on = fbox.classList.toggle('is-open');
          tog.setAttribute('aria-expanded', on ? 'true' : 'false');
        });
      }
      if (fbox && !fbox.classList.contains('fx-panel')) fbox.classList.add('fx-panel');
      var bar = $('all-bar');
      if (!bar) {
        bar = document.createElement('div'); bar.id = 'all-bar'; bar.className = 'all-bar';
        bar.innerHTML = '<div class="all-bar-main"><span id="f-n" aria-live="polite"></span><button type="button" class="all-reset" id="f-reset" hidden>Clear filters</button></div><div class="active-tags" id="active-tags" hidden></div>';
        tl.appendChild(bar);
      } else if (!$('active-tags')) {
        var fn0 = $('f-n'), rs0 = $('f-reset');
        var mainW = document.createElement('div'); mainW.className = 'all-bar-main';
        if (fn0) mainW.appendChild(fn0); if (rs0) mainW.appendChild(rs0);
        var tgW = document.createElement('div'); tgW.id = 'active-tags'; tgW.className = 'active-tags'; tgW.hidden = true;
        bar.innerHTML = ''; bar.appendChild(mainW); bar.appendChild(tgW);
      }
    }
    var rst = $('f-reset');
    var fillEnFacets = function (subset) {
      if (!fbox) return;
      var fCnt = {}, cCnt = {}, sSet = {}, faCnt = {}, nb = 0, nn = 0;
      subset.forEach(function (m) {
        var f = fabOf(m); if (f) fCnt[f] = (fCnt[f] || 0) + 1;
        colOf(m).forEach(function (x) { cCnt[x] = (cCnt[x] || 0) + 1; });
        sizeToks(m.sizes).forEach(function (x) { sSet[x] = 1; });
        if (m.gn) faCnt[m.gn] = (faCnt[m.gn] || 0) + 1;
        if (/(^|[^A-Z])(3XL|4XL|5XL)/i.test(m.sizes || '')) nb++;
        if (m.new) nn++;
      });
      var fOpts = Object.keys(fCnt).filter(function (x) { return fCnt[x] >= 2; }).sort(function (a, b) { return fCnt[b] - fCnt[a]; });
      var cOpts = Object.keys(cCnt).filter(function (x) { return cCnt[x] >= 2; }).sort(function (a, b) { return cCnt[b] - cCnt[a]; });
      var sOpts = Object.keys(sSet).slice(0, 20);
      var faOpts = Object.keys(faCnt).sort(function (a, b) { return (+a) - (+b); });
      var fh = '';
      if (fOpts.length >= 2) fh += '<label class="fx-sel"><select id="f-fab" aria-label="Fabric"><option value="">All fabrics</option>' + fOpts.map(function (x) { return '<option value="' + esc(x) + '">' + esc(x) + ' (' + fCnt[x] + ')</option>'; }).join('') + '</select></label>';
      if (cOpts.length >= 2) fh += '<label class="fx-sel"><select id="f-col" aria-label="Color"><option value="">All colours</option>' + cOpts.map(function (x) { return '<option value="' + esc(x) + '">' + esc(x) + ' (' + cCnt[x] + ')</option>'; }).join('') + '</select></label>';
      if (sOpts.length >= 2) fh += '<label class="fx-sel"><select id="f-sz" aria-label="Size"><option value="">All sizes</option>' + sOpts.map(function (x) { return '<option value="' + esc(x) + '">' + esc(x) + '</option>'; }).join('') + '</select></label>';
      if (subset.length >= 2) fh += '<label class="fx-sel"><select id="f-pr" aria-label="Price"><option value="">All prices</option><option value="0-5">Under $5</option><option value="5-10">$5 – $10</option><option value="10-15">$10 – $15</option><option value="15-25">$15 – $25</option><option value="25+">Over $25</option></select></label>';
      if (faOpts.length >= 2) fh += '<label class="fx-sel"><select id="f-fac" aria-label="Factory"><option value="">All factories</option>' + faOpts.map(function (x) { return '<option value="' + esc(x) + '">Factory ' + esc(x) + ' (' + faCnt[x] + ')</option>'; }).join('') + '</select></label>';
      fh += '<label class="fx-sel fx-sort"><select id="f-sort" aria-label="Sort"><option value="">Sort: Default</option><option value="new">Newest first</option><option value="plow">Price: low to high</option><option value="phigh">Price: high to low</option></select></label>';
      var togs = '';
      if (nn >= 1 && nn < subset.length) togs += '<button type="button" class="fchip" id="f-new" aria-pressed="' + (state.nw ? 'true' : 'false') + '">New (' + nn + ')</button>';
      if (nb >= 2 && nb < subset.length) togs += '<button type="button" class="fchip" id="f-big" aria-pressed="' + (state.big ? 'true' : 'false') + '">Plus 3XL+ (' + nb + ')</button>';
      if (togs) fh += '<div class="all-togs">' + togs + '</div>';
      fbox.innerHTML = fh;
      [['f-fab','fab'],['f-col','col'],['f-sz','sz'],['f-pr','pr'],['f-fac','fac'],['f-sort','sort']].forEach(function (pair) {
        var el = $(pair[0]);
        if (!el) { if (pair[1] !== 'pr' && pair[1] !== 'sort') state[pair[1]] = ''; return; }
        if (state[pair[1]] && Array.prototype.some.call(el.options, function (o) { return o.value === state[pair[1]]; })) el.value = state[pair[1]];
        else state[pair[1]] = '';
        el.addEventListener('change', function () { state[pair[1]] = el.value; shown = 24; draw(); });
      });
      var bn = $('f-new'); if (bn) bn.addEventListener('click', function () { state.nw = !state.nw; bn.setAttribute('aria-pressed', state.nw ? 'true' : 'false'); shown = 24; draw(); }); else state.nw = false;
      var bb = $('f-big'); if (bb) bb.addEventListener('click', function () { state.big = !state.big; bb.setAttribute('aria-pressed', state.big ? 'true' : 'false'); shown = 24; draw(); }); else state.big = false;
    };
    var syncSub = function (ck) {
      if (!ch || !isAll) return;
      if (!ck) { ch.innerHTML = ''; ch.hidden = true; state.line = ''; return; }
      var gs = []; cool.forEach(function (m) { if (m.cat === ck && m.g && gs.indexOf(m.g) < 0) gs.push(m.g); });
      if (!gs.length) { ch.innerHTML = ''; ch.hidden = true; state.line = ''; return; }
      ch.innerHTML = '<button type="button" class="chip on" data-line="">All styles</button>' + gs.map(function (g) { return '<button type="button" class="chip" data-line="' + esc(g) + '">' + esc(gName(g)) + '</button>'; }).join('');
      ch.hidden = false; state.line = '';
    };
    var scopedEn = function () {
      if (!isAll) return cool;
      return cool.filter(function (m) {
        if (state.cat && m.cat !== state.cat) return false;
        if (state.aud && AUD_MAP[state.aud] && AUD_MAP[state.aud].indexOf(m.cat) < 0) return false;
        return true;
      });
    };
    if (isAll) {
      try { var up = new URLSearchParams(location.search); state.cat = up.get('cat') || ''; state.aud = up.get('aud') || ''; if (up.get('new') === '1') state.nw = true; if (up.get('q') && q) q.value = up.get('q'); } catch (e) {}
      var cnt = {}; cool.forEach(function (m) { cnt[m.cat] = (cnt[m.cat] || 0) + 1; });
      if (cbox) {
        cbox.innerHTML = '<button type="button" class="acat' + (state.cat ? '' : ' on') + '" data-acat="">All <small>' + cool.length + '</small></button>' +
          CAT_ORDER.filter(function (k) { return cnt[k]; }).map(function (k) { return '<button type="button" class="acat' + (state.cat === k ? ' on' : '') + '" data-acat="' + esc(k) + '">' + esc(CAT_EN[k] || k) + ' <small>' + cnt[k] + '</small></button>'; }).join('');
        cbox.addEventListener('click', function (e) {
          var b = e.target.closest('.acat'); if (!b) return;
          cbox.querySelectorAll('.acat').forEach(function (x) { x.classList.toggle('on', x === b); });
          state.cat = b.dataset.acat || '';
          if (abox && state.cat && state.aud && AUD_MAP[state.aud] && AUD_MAP[state.aud].indexOf(state.cat) < 0) {
            state.aud = ''; abox.querySelectorAll('.aaud').forEach(function (x) { x.classList.toggle('on', x.dataset.aud === ''); });
          }
          syncSub(state.cat); fillEnFacets(scopedEn()); shown = 24; draw();
        });
      }
      if (abox) {
        abox.innerHTML = AUDS.map(function (a) { return '<button type="button" class="aaud' + (state.aud === a[0] ? ' on' : '') + '" data-aud="' + esc(a[0]) + '">' + esc(a[1]) + '</button>'; }).join('');
        abox.addEventListener('click', function (e) {
          var b = e.target.closest('.aaud'); if (!b) return;
          abox.querySelectorAll('.aaud').forEach(function (x) { x.classList.toggle('on', x === b); });
          state.aud = b.dataset.aud || '';
          if (cbox && state.aud && state.cat && AUD_MAP[state.aud] && AUD_MAP[state.aud].indexOf(state.cat) < 0) {
            state.cat = ''; cbox.querySelectorAll('.acat').forEach(function (x) { x.classList.toggle('on', x.dataset.acat === ''); }); syncSub('');
          }
          fillEnFacets(scopedEn()); shown = 24; draw();
        });
      }
      syncSub(state.cat);
      fillEnFacets(scopedEn());
    } else {
      if (ch) {
        if (isNew) {
          var nc = {}; cool.forEach(function (m) { nc[m.cat] = (nc[m.cat] || 0) + 1; });
          var nOrd = CAT_ORDER.filter(function (k) { return nc[k]; });
          ch.innerHTML = '<button type="button" class="chip on" data-ncat="">All (' + cool.length + ')</button>' + nOrd.map(function (k) { return '<button type="button" class="chip" data-ncat="' + esc(k) + '">' + esc(CAT_EN[k] || k) + ' (' + nc[k] + ')</button>'; }).join('');
          ch.hidden = nOrd.length < 2;
        } else {
          var gs = []; cool.forEach(function (m) { if (m.g && gs.indexOf(m.g) < 0) gs.push(m.g); });
          ch.innerHTML = '<button type="button" class="chip on" data-line="">All styles</button>' + gs.map(function (g) { return '<button type="button" class="chip" data-line="' + esc(g) + '">' + esc(gName(g)) + '</button>'; }).join('');
          ch.hidden = !gs.length;
        }
      }
      fillEnFacets(cool);
    }
    if (ch) {
      ch.addEventListener('click', function (e) {
        var b = e.target.closest('.chip'); if (!b) return;
        ch.querySelectorAll('.chip').forEach(function (x) { x.classList.toggle('on', x === b); });
        if (isNew) state.ncat = b.dataset.ncat || '';
        else state.line = b.dataset.line || '';
        shown = 24; draw();
      });
    }
    var tagsEl = $('active-tags');
    if (tagsEl) {
      tagsEl.addEventListener('click', function (e) {
        var b = e.target.closest('.atag'); if (!b) return;
        var k = b.getAttribute('data-clr');
        if (k === 'q' && q) q.value = '';
        else if (k === 'cat') { state.cat = ''; if (cbox) cbox.querySelectorAll('.acat').forEach(function (x) { x.classList.toggle('on', x.dataset.acat === ''); }); syncSub(''); fillEnFacets(scopedEn()); }
        else if (k === 'aud') { state.aud = ''; if (abox) abox.querySelectorAll('.aaud').forEach(function (x) { x.classList.toggle('on', x.dataset.aud === ''); }); fillEnFacets(scopedEn()); }
        else if (k === 'ncat') { state.ncat = ''; if (ch) ch.querySelectorAll('.chip').forEach(function (x) { x.classList.toggle('on', x.dataset.ncat === ''); }); }
        else if (k === 'line') { state.line = ''; if (ch) ch.querySelectorAll('.chip').forEach(function (x) { x.classList.toggle('on', x.dataset.line === ''); }); }
        else if (k === 'nw' || k === 'big') { state[k] = false; var tb = $(k === 'nw' ? 'f-new' : 'f-big'); if (tb) tb.setAttribute('aria-pressed', 'false'); }
        else if (state.hasOwnProperty(k)) { state[k] = ''; var sel = $('f-' + k); if (sel) sel.value = ''; }
        shown = 24; draw();
      });
    }
    if (rst) rst.addEventListener('click', function () {
      if (q) q.value = '';
      state = { cat: '', aud: '', ncat: '', line: '', fab: '', col: '', sz: '', pr: '', fac: '', sort: '', nw: false, big: false };
      if (cbox) cbox.querySelectorAll('.acat').forEach(function (x) { x.classList.toggle('on', x.dataset.acat === ''); });
      if (abox) abox.querySelectorAll('.aaud').forEach(function (x) { x.classList.toggle('on', x.dataset.aud === ''); });
      if (isAll) { syncSub(''); fillEnFacets(cool); }
      else if (ch) ch.querySelectorAll('.chip').forEach(function (x) { x.classList.toggle('on', (x.dataset.line === '' || x.dataset.ncat === '')); });
      ['f-fab','f-col','f-sz','f-pr','f-fac','f-sort'].forEach(function (id) { var el = $(id); if (el) el.value = ''; });
      ['f-new','f-big'].forEach(function (id) { var el = $(id); if (el) el.setAttribute('aria-pressed', 'false'); });
      shown = 24; draw();
    });
    function match(m) {
      if (state.cat && m.cat !== state.cat) return false;
      if (state.ncat && m.cat !== state.ncat) return false;
      if (state.aud && AUD_MAP[state.aud] && AUD_MAP[state.aud].indexOf(m.cat) < 0) return false;
      if (state.line && m.g !== state.line) return false;
      if (state.fab && fabOf(m) !== state.fab) return false;
      if (state.col && colOf(m).indexOf(state.col) < 0) return false;
      if (state.pr && !priceMatch(m.p, state.pr)) return false;
      if (state.fac && String(m.gn || '') !== state.fac) return false;
      if (state.nw && !m.new) return false;
      if (state.big && !/(^|[^A-Z])(3XL|4XL|5XL)/i.test(m.sizes || '')) return false;
      if (state.sz && sizeToks(m.sizes).indexOf(state.sz) < 0) return false;
      var v = q && q.value.trim(); if (!v) return true;
      var lv = v.toLowerCase();
      if (String(m.c).toLowerCase().indexOf(lv) >= 0 || gName(m.g).toLowerCase().indexOf(lv) >= 0) return true;
      return (CAT_EN[m.cat] || '').toLowerCase().indexOf(lv) >= 0 || fabOf(m).toLowerCase().indexOf(lv) >= 0 || colorsEn(m.colors).toLowerCase().indexOf(lv) >= 0;
    }
    function draw() {
      list = cool.filter(match);
      if (state.sort === 'new') list = list.slice().sort(function (a, b) { return (b.new ? 1 : 0) - (a.new ? 1 : 0); });
      else if (state.sort === 'plow' || state.sort === 'phigh') {
        var sk = state.sort === 'plow' ? 1 : -1;
        list = list.slice().sort(function (a, b) { return ((a.p == null ? 1e9 : a.p) - (b.p == null ? 1e9 : b.p)) * sk; });
      }
      grid.innerHTML = list.slice(0, shown).map(function (m) { return card(m, (isNew || isAll) ? (CAT_EN[m.cat] || (cats[m.cat] || {}).title || '') : title); }).join('');
      var mb = $('more-btn'); if (mb) { var hide = list.length <= shown; mb.parentNode.hidden = hide; mb.hidden = hide; mb.style.display = hide ? 'none' : ''; if (mb.parentNode) mb.parentNode.style.display = hide ? 'none' : ''; mb.textContent = 'Show more (' + Math.min(24, Math.max(0, list.length - shown)) + ' of ' + list.length + ' models)'; }
      var qv = q && q.value.trim();
      var hasF = !!(state.cat || state.ncat || state.aud || state.line || state.fab || state.col || state.sz || state.pr || state.fac || state.sort || state.nw || state.big || qv);
      var fn = $('f-n');
      if (fn) fn.textContent = (list.length < cool.length || hasF) ? ('Showing ' + list.length + ' of ' + cool.length + ' models') : ('All models (' + cool.length + ')');
      if (rst) rst.hidden = !hasF;
      var pCnt = 0;
      ['fab','col','sz','pr','fac','sort'].forEach(function (k) { if (state[k]) pCnt++; });
      if (state.nw) pCnt++; if (state.big) pCnt++;
      var bd = $('fx-badge'); if (bd) { bd.textContent = String(pCnt); bd.hidden = !pCnt; }
      if (tagsEl) {
        var tgs = [];
        if (qv) tgs.push(['q', 'Search: ' + qv]);
        if (state.cat) tgs.push(['cat', CAT_EN[state.cat] || state.cat]);
        if (state.ncat) tgs.push(['ncat', CAT_EN[state.ncat] || state.ncat]);
        if (state.aud) { var al = AUDS.filter(function (x) { return x[0] === state.aud; })[0]; if (al) tgs.push(['aud', al[1]]); }
        if (state.line) tgs.push(['line', gName(state.line)]);
        if (state.fab) tgs.push(['fab', state.fab]);
        if (state.col) tgs.push(['col', state.col]);
        if (state.sz) tgs.push(['sz', 'Size ' + state.sz]);
        if (state.pr) tgs.push(['pr', PR_EN[state.pr] || state.pr]);
        if (state.fac) tgs.push(['fac', 'Factory ' + state.fac]);
        if (state.nw) tgs.push(['nw', 'New']);
        if (state.big) tgs.push(['big', '3XL+']);
        if (state.sort) tgs.push(['sort', SORT_EN[state.sort] || state.sort]);
        tagsEl.innerHTML = tgs.map(function (t) { return '<button type="button" class="atag" data-clr="' + esc(t[0]) + '"><span>' + esc(t[1]) + '</span><i aria-hidden="true">×</i></button>'; }).join('');
        tagsEl.hidden = !tgs.length;
      }
      var em = $('empty'); if (em) em.hidden = list.length > 0;
      cUI();
    }
    if (q) { var qt = 0; q.addEventListener('input', function () { clearTimeout(qt); qt = setTimeout(function () { shown = 24; draw(); }, 180); }); }
    var mb = $('more-btn'); if (mb) mb.addEventListener('click', function () { shown += 24; draw(); });
    draw();
  }
  function initNewSliderEn(mq, playBtn) {
    if (!mq || mq.dataset.dgSlider) return;
    mq.dataset.dgSlider = '1';
    var track = mq.querySelector('.rail-track'); if (!track) return;
    var reduced = false; try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    var pausedByUser = false, pausedByClick = false, holding = false, inView = true, raf = 0, resumeT = 0, pos = 0, lastT = 0;
    var dragging = false, dragMoved = false, startX = 0, startScroll = 0;
    function syncBtn() {
      var p = pausedByUser || pausedByClick;
      mq.classList.toggle('is-paused', p);
      if (playBtn) playBtn.setAttribute('aria-pressed', p ? 'true' : 'false');
    }
    function getHalf() { return Math.max(0, track.scrollWidth / 2); }
    function wrapPos(x) { var h = getHalf(); if (h <= 10) return x; while (x >= h) x -= h; while (x < 0) x += h; return x; }
    function canRun() { return inView && !document.hidden && !reduced && !pausedByUser && !pausedByClick && !holding && !dragging; }
    function stopLoop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } lastT = 0; }
    function scheduleResume() {
      clearTimeout(resumeT);
      if (pausedByUser || pausedByClick || reduced) return;
      resumeT = setTimeout(function () { holding = false; pos = mq.scrollLeft; startLoop(); }, 3000);
    }
    function step(ts) {
      if (!canRun()) { stopLoop(); return; }
      if (!lastT) lastT = ts;
      var dt = Math.min(48, Math.max(0, ts - lastT)); lastT = ts;
      var h = getHalf();
      if (h > mq.clientWidth + 10) { pos = wrapPos(pos + 0.036 * dt); mq.scrollLeft = pos; }
      raf = requestAnimationFrame(step);
    }
    function startLoop() { if (canRun() && !raf) { pos = mq.scrollLeft; lastT = 0; raf = requestAnimationFrame(step); } }
    if (playBtn && !playBtn.dataset.dgWired) {
      playBtn.dataset.dgWired = '1';
      playBtn.addEventListener('click', function () {
        if (pausedByUser || pausedByClick) { pausedByUser = false; pausedByClick = false; holding = false; clearTimeout(resumeT); pos = mq.scrollLeft; syncBtn(); startLoop(); }
        else { pausedByUser = true; clearTimeout(resumeT); syncBtn(); stopLoop(); }
      });
    }
    mq.addEventListener('pointerdown', function (e) {
      holding = true; clearTimeout(resumeT); stopLoop();
      if (e.pointerType === 'mouse' && e.button === 0) {
        dragging = true; dragMoved = false; startX = e.clientX; startScroll = mq.scrollLeft;
        mq.classList.add('is-dragging');
      }
    }, { passive: true });
    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 8) dragMoved = true;
      if (dragMoved) {
        var h = getHalf(), next = startScroll - dx;
        if (h > 10) next = wrapPos(next);
        mq.scrollLeft = next; pos = next;
      }
    }, { passive: true });
    function endDrag() {
      if (dragging) { dragging = false; mq.classList.remove('is-dragging'); if (dragMoved) setTimeout(function () { dragMoved = false; }, 60); }
      if (holding) scheduleResume();
    }
    window.addEventListener('pointerup', endDrag, { passive: true });
    window.addEventListener('pointercancel', endDrag, { passive: true });
    mq.addEventListener('touchstart', function () { holding = true; clearTimeout(resumeT); stopLoop(); }, { passive: true });
    mq.addEventListener('touchend', function () { scheduleResume(); }, { passive: true });
    mq.addEventListener('wheel', function () { holding = true; clearTimeout(resumeT); stopLoop(); pos = mq.scrollLeft; scheduleResume(); }, { passive: true });
    mq.addEventListener('scroll', function () {
      if (!raf) {
        var h = getHalf();
        if (h > mq.clientWidth + 10) {
          if (mq.scrollLeft >= h) mq.scrollLeft -= h;
          else if (mq.scrollLeft <= 0 && holding) mq.scrollLeft += h;
        }
        pos = mq.scrollLeft;
      }
    }, { passive: true });
    mq.addEventListener('click', function (e) {
      if (dragMoved) { e.preventDefault(); e.stopPropagation(); return; }
      if (e.target && e.target.closest && e.target.closest('.nwc')) {
        pausedByClick = true; clearTimeout(resumeT); syncBtn(); stopLoop();
      }
    }, true);
    mq.addEventListener('mouseenter', function () { holding = true; clearTimeout(resumeT); stopLoop(); });
    mq.addEventListener('mouseleave', function () { if (!dragging) scheduleResume(); });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        inView = es.some(function (en) { return en.isIntersecting; });
        if (inView) startLoop(); else stopLoop();
      }, { threshold: 0.05 });
      io.observe(mq);
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden) stopLoop(); else startLoop(); });
    syncBtn();
    startLoop();
  }
  function initHome(cat) {
    var nr = $('en-new'), nrail = $('new-rail-en');
    var cats = {}; (cat.cats || []).forEach(function (c) { cats[c.key] = c; });
    var vis = (cat.models || []).filter(function (m) { return !m.off && m.cat !== 'kids'; });
    var rawNew = vis.filter(function (m) { return m.new && NEW24[m.c]; });
    var buckets = {}, order = [], pick = [], idx = 0, more = true;
    rawNew.forEach(function (m) { if (!buckets[m.cat]) { buckets[m.cat] = []; order.push(m.cat); } buckets[m.cat].push(m); });
    while (pick.length < 12 && more) {
      more = false;
      for (var bi = 0; bi < order.length; bi++) {
        var bk = order[bi];
        if (buckets[bk][idx]) { pick.push(buckets[bk][idx]); more = true; if (pick.length >= 12) break; }
      }
      idx++;
    }
    if (nrail && pick.length) {
      var nwcHtml = function (m, clone) {
        var ct = CAT_EN[m.cat] || (cats[m.cat] || {}).title || '', im = (m.img || [])[0];
        return '<a class="nwc" href="model.html?c=' + encodeURIComponent(m.id) + '"' + (clone ? ' aria-hidden="true" tabindex="-1"' : '') + '><span class="nwc-ph">' +
          (im ? '<img src="' + BASE + esc(im) + '" alt="' + (clone ? '' : esc(String(m.c)) + ' — ' + esc(ct)) + '" loading="lazy" decoding="async" width="' + (m.w || 480) + '" height="' + (m.h || 600) + '">' : '<span class="ph-noimg"><span class="pni-code" dir="ltr">' + esc(String(m.c)) + '</span></span>') +
          '<span class="nwc-b">New</span></span><span class="nwc-t"><span class="nwc-top"><b class="nwc-c" dir="ltr">' + esc(String(m.c)) + '</b>' + (m.p != null ? '<em class="nwc-p">' + fmtP(m.p) + '</em>' : '') + '</span><span class="nwc-k">' + esc(ct) + '</span></span></a>';
      };
      var s1 = pick.map(function (m) { return nwcHtml(m, false); }).join('');
      var s2 = pick.map(function (m) { return nwcHtml(m, true); }).join('');
      nrail.innerHTML = '<div class="rail-mq" id="new-mq-en"><div class="rail-track">' + s1 + s2 + '</div></div>';
      var ns = nrail.closest('.newin'), nh = ns && ns.querySelector('h2'), na = nh && nh.querySelector('.nh-all');
      var pb = nh && nh.querySelector('.nh-play');
      if (nh && na && !pb) {
        var acts = document.createElement('span'); acts.className = 'nh-acts';
        pb = document.createElement('button'); pb.type = 'button'; pb.className = 'nh-play'; pb.setAttribute('aria-label', 'Pause or play animation'); pb.setAttribute('aria-pressed', 'false');
        pb.innerHTML = '<svg class="ic-pause" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg><svg class="ic-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5l11 6.5-11 6.5z"/></svg>';
        na.parentNode.insertBefore(acts, na); acts.appendChild(pb); acts.appendChild(na);
      }
      initNewSliderEn($('new-mq-en'), pb);
    }
    if (nr) {
      var out = [];
      (cat.cats || []).forEach(function (c) { if (c.key === 'kids') return; var k = vis.filter(function (m) { return m.cat === c.key && m.new; }).slice(0, 3); k.forEach(function (m) { out.push(card(m, CAT_EN[m.cat] || c.title)); }); });
      if (!out.length) vis.slice(0, 24).forEach(function (m) { out.push(card(m, CAT_EN[m.cat] || '')); });
      nr.innerHTML = out.slice(0, 24).join('');
    }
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
    var dl = ''; function row(k, v, ltr, asSz) {
      if (!v) return;
      if (asSz) {
        var toks = String(v).split(/[\-\u2013\u00b7,]+/).map(function (x) { return x.trim(); }).filter(Boolean);
        if (toks.length >= 2 && !/plus sizes|one size|yrs/i.test(v)) {
          dl += '<div><dt>' + k + '</dt><dd dir="ltr"><div class="mp-szlist">' + toks.map(function (x) { return '<span class="mp-sz">' + esc(x) + '</span>'; }).join('') + '</div></dd></div>';
          return;
        }
      }
      dl += '<div><dt>' + k + '</dt> <dd' + (ltr ? ' dir="ltr"' : '') + '>' + esc(v) + '</dd></div>';
    }
    row('Sizes', sizesEn(m.sizes), 1, 1);
    var st = serTxt(m); if (st) row('Series', m.cat === 'socks' ? st : st + ', one piece of each size');
    row('Fabric', fabricEn(m.fabric)); row('Colours', colorsEn(m.colors));
    var im = m.img || [], w = m.w || 480, h = m.h || 600;
    var link = location.origin + location.pathname + '?c=' + encodeURIComponent(m.id);
    var wtx = 'Hello Dressingo, wholesale price for this model please: code ' + m.c + (t ? ' (' + t + ')' : '') + '\n' + link;
    var on = cHas(m.id);
    var badges = ((m.new && NEW24[m.c]) ? '<span class="nbadge in">New</span>' : '') + (m.gn ? '<span class="gtag">Factory ' + m.gn + '</span>' : '');
    var sn = serN(m);
    var mpPrice = m.p != null
      ? '<div class="mp-price"><div class="mp-pcol"><span class="mp-plab">Unit price</span><b class="mp-pval" dir="ltr">' + fmtP(m.p) + '</b><span class="mp-pnote">' + esc(unitEn(m)) + '</span></div>' +
        ((m.u !== '\u0644\u0644\u062f\u0632\u064a\u0646\u0629' && sn > 1) ? '<span class="mp-pdiv" aria-hidden="true"></span><div class="mp-pcol"><span class="mp-plab">Series total</span><b class="mp-pval" dir="ltr">' + fmtP(m.p * sn) + '</b><span class="mp-pnote">' + sn + ' pcs</span></div>' : '') +
        '</div>'
      : '<div class="mp-price"><div class="mp-pcol"><span class="mp-plab">Wholesale price</span><b class="mp-pval mp-pask">Price on request</b></div></div>';
    var mediaHtml = im.length
      ? '<div class="mp-stage" id="mpStage"><img class="mp-main-img" id="mpMainImg" src="' + BASE + esc(im[0]) + '" alt="Model ' + esc(m.c) + ' — photo 1" width="' + w + '" height="' + h + '" loading="eager" decoding="async"><button type="button" class="mp-zoom" aria-label="View full photo"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/></svg><span>Zoom</span></button></div>' +
        (im.length > 1 ? '<div class="mp-thumbs" id="mpThumbs">' + im.map(function (s, i) { return '<button type="button" class="mp-thumb' + (i === 0 ? ' on' : '') + '" data-src="' + BASE + esc(s) + '" aria-label="Photo ' + (i + 1) + '"><img src="' + BASE + esc(s) + '" alt="" loading="lazy" decoding="async"></button>'; }).join('') + '</div>' : '')
      : '<span class="mp-noimg ph-noimg"><span class="pni-code" dir="ltr">' + esc(m.c) + '</span></span>';
    var rel = ms.filter(function (x) { return !x.off && x.id !== m.id && x.cat === m.cat; }).slice(0, 4);
    var relHtml = rel.length ? '<section class="mp-rel" aria-labelledby="rel-h"><h2 id="rel-h" class="sec">More from this section</h2><div class="grid">' + rel.map(function (x) { return card(x, t); }).join('') + '</div></section>' : '';
    box.innerHTML = '<div class="mp-grid"><div class="mp-media"><div class="mp-imgs">' + mediaHtml + '</div></div>' +
      '<div class="mp-info">' + (badges ? '<div class="mp-badges">' + badges + '</div>' : '') +
      '<h1 class="mp-h">Code <span dir="ltr">' + esc(m.c) + '</span> — ' + esc(g) + '</h1>' +
      '<p class="mp-g">' + esc(g) + ' · ' + esc(t) + '</p>' +
      mpPrice +
      '<div class="mp-act"><button type="button" class="cart-add" data-id="' + esc(m.id) + '" data-code="' + esc(m.c) + '" data-cat="' + esc(t) + '">' + (on ? '✓ In cart' : '+ Add to cart') + '</button>' +
      '<a class="btn-wa" href="https://wa.me/' + WA + '?text=' + encodeURIComponent(wtx) + '" target="_blank" rel="noopener">Ask about this model</a>' +
      '<button type="button" class="btn-ghost" id="mp-share">Share model</button></div>' +
      '<dl class="mp-dl">' + dl + '</dl>' +
      '<p class="mp-terms">Minimum order: one carton — estimated about 50 to 80 pieces or 30 kg. Prices are in USD as shown and subject to change. Larger quantities get a better price. Each factory is packed in its own carton — factories are not mixed in one carton.</p>' +
      '</div></div>' + relHtml;
    var stage = $('mpStage'), mainImg = $('mpMainImg'), thumbs = $('mpThumbs');
    var activeSrc = im.length ? (BASE + im[0]) : '';
    if (thumbs && mainImg) {
      thumbs.addEventListener('click', function (e) {
        var tb = e.target.closest('.mp-thumb'); if (!tb) return;
        activeSrc = tb.dataset.src; mainImg.src = activeSrc;
        thumbs.querySelectorAll('.mp-thumb').forEach(function (x) { x.classList.toggle('on', x === tb); });
      });
    }
    if (stage && activeSrc) {
      stage.addEventListener('click', function () {
        var lb = $('mpLb');
        if (!lb) {
          lb = document.createElement('div'); lb.id = 'mpLb'; lb.className = 'mp-lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.hidden = true;
          lb.innerHTML = '<button type="button" class="mp-lb-x" aria-label="Close">×</button><img alt="">';
          document.body.appendChild(lb);
          lb.addEventListener('click', function (ev) { if (ev.target === lb || (ev.target.closest && ev.target.closest('.mp-lb-x'))) lb.hidden = true; });
          document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && lb && !lb.hidden) lb.hidden = true; });
        }
        var li = lb.querySelector('img'); if (li) { li.src = activeSrc; li.alt = 'Model ' + m.c; }
        lb.hidden = false;
      });
    }
    var sb = $('mp-share');
    if (sb) sb.addEventListener('click', function () {
      var u = location.href.split('#')[0];
      if (navigator.share) { navigator.share({ title: document.title, text: 'Model ' + m.c + ' — Dressingo Toptan', url: u }).catch(function () {}); return; }
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(u).then(function () { sb.textContent = '✓ Link copied'; setTimeout(function () { sb.textContent = 'Share model'; }, 2000); }).catch(function () { window.prompt('Copy link:', u); }); return; }
      window.prompt('Copy link:', u);
    });
    cUI();
  }
  function initCart(cat) {
    var box = $('cart-list'); if (!box) return;
    var calcHost = $('cart-calc'), sugHost = $('cart-suggest');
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
    window.__dgCatMapEn = byId;
    var f = $('cart-form'), err = $('cart-err'), wa = $('o-wa'), sent = $('sent');
    function val(id) { var x = $(id); return x ? String(x.value || '').trim() : ''; }
    function items() {
      return cRead().filter(function (x) { return byId[x.id]; }).map(function (x) {
        var m = byId[x.id];
        var q = Math.max(1, Math.min(99, parseInt(x.q, 10) || 1));
        var u = m.n && +m.n > 0 ? +m.n : (m.cat === 'socks' ? 1 : (serN(m) || 1));
        var pcs = q * u * (+m.pk || 1);
        var lt = (m.p != null && u) ? q * u * m.p : null;
        return { id: x.id, c: m.c, k: gName(m.g) || CAT_EN[m.cat] || '', q: q, n: x.n || '', pcs: pcs, lt: lt, gn: m.gn || 0, img: (m.img || [])[0] || '' };
      });
    }
    function waText() {
      var it = items(), t = 'Hello Dressingo 👋\nI would like to order these wholesale models:\n\n', tp = 0, ta = 0, allP = true;
      it.forEach(function (x, i) {
        tp += x.pcs; if (x.lt != null) ta += x.lt; else allP = false;
        t += (i + 1) + ') Code ' + x.c + (x.k ? ' (' + x.k + ')' : '') + ' × ' + x.q + ' series (' + x.pcs + ' pcs' + (x.lt != null ? ' · ' + fmtP(x.lt) : '') + ')' + (x.n ? ' — ' + x.n : '') + '\n';
      });
      if (!it.length) t += '(no models selected yet)\n';
      else t += '\nTotal: ' + it.length + ' models · ' + tp + ' pcs' + (ta > 0 ? ' · ' + fmtP(ta) + (allP ? '' : ' (priced items)') : '') + '\n';
      var nm = val('o-name'), ph = val('o-phone'), em = val('o-email'), co = val('o-country'), ci = val('o-city'), no = val('o-note');
      t += '\n' + (nm ? 'Name: ' + nm + '\n' : '') + (ph ? 'Phone: ' + ph + '\n' : '') + (em ? 'Email: ' + em + '\n' : '') + ((co || ci) ? 'Country: ' + [co, ci].filter(Boolean).join(' – ') + '\n' : '') + (no ? 'Note: ' + no + '\n' : '');
      return t;
    }
    function sync() {
      var it = items();
      if (wa) wa.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(waText());
      var h = $('o-ids'); if (h) h.value = it.map(function (x) { return x.c; }).join(',');
      var cn = $('cart-count'); if (cn) cn.textContent = it.length ? String(it.length) : '';
      var tools = $('cart-tools'); if (tools) tools.hidden = !it.length;
    }
    function drawCalc(it) {
      if (!calcHost) return;
      if (!it.length) { calcHost.innerHTML = ''; return; }
      var tp = 0, ta = 0, unk = false, gmap = {};
      it.forEach(function (x) {
        tp += x.pcs; if (x.lt != null) ta += x.lt; else unk = true;
        var gk = x.gn ? 'Factory ' + x.gn : 'Other';
        if (!gmap[gk]) gmap[gk] = { pcs: 0, amt: 0, hasAll: true };
        gmap[gk].pcs += x.pcs; if (x.lt != null) gmap[gk].amt += x.lt; else gmap[gk].hasAll = false;
      });
      var gkeys = Object.keys(gmap);
      var allReady = gkeys.every(function (k) { return gmap[k].pcs >= 50; });
      var rows = gkeys.map(function (k) {
        var g = gmap[k], dc = g.pcs >= 80 ? ' ok' : (g.pcs >= 50 ? ' mid' : '');
        return '<div class="cc-row"><span class="cc-row-l"><span class="cc-dot' + dc + '"></span><span class="cc-rl">' + esc(k) + ' · ' + g.pcs + ' pcs</span></span><b class="cc-row-r" dir="ltr">' + (g.hasAll ? fmtP(g.amt) : 'WhatsApp') + '</b></div>';
      }).join('');
      calcHost.innerHTML = '<div class="cc-card">' +
        '<div class="cc-h"><b>Order summary</b><span class="cc-badge' + (allReady ? ' ok' : '') + '">' + (allReady ? '✓ Ready' : 'Building') + '</span></div>' +
        '<div class="cc-kpis">' +
          '<div class="cc-kpi"><b>' + it.length + '</b><span>' + (it.length === 1 ? 'Model' : 'Models') + '</span></div>' +
          '<div class="cc-kpi"><b>' + tp + '</b><span>Pieces</span></div>' +
          '<div class="cc-kpi"><b>' + gkeys.length + '</b><span>' + (gkeys.length === 1 ? 'Factory' : 'Factories') + '</span></div>' +
        '</div>' +
        '<div class="cc-rows">' + rows + '</div>' +
        '<div class="cc-total"><span>Estimated total' + (unk ? ' (priced)' : '') + '</span><b dir="ltr">' + fmtP(ta) + '</b></div>' +
        '<p class="cc-note">Excl. shipping · Prices in USD and subject to change</p>' +
        '<p class="cc-note cc-est">Estimated carton: ~50–80 pieces (varies by item type).</p></div>';
    }
    function drawSuggestEn(it) {
      var inCart = {}, byG = {}, order = [];
      it.forEach(function (x) {
        inCart[x.id] = 1;
        if (!x.gn) return;
        var k = String(x.gn);
        if (!byG[k]) { byG[k] = { k: k, pcs: 0 }; order.push(byG[k]); }
        byG[k].pcs += x.pcs;
      });
      var out = '';
      order.forEach(function (g) {
        if (g.pcs >= 80) return;
        var needMin = Math.max(1, 50 - g.pcs);
        var cands = (cat.models || []).filter(function (m) { return !m.off && m.p != null && m.img && m.img.length && !inCart[m.id] && String(m.gn || '') === g.k; }).slice(0, 3);
        if (!cands.length) return;
        out += '<section class="cs-sec"><div class="cs-head"><div><span class="cs-kicker">Smart suggestions</span><h3>Complete your carton — Factory ' + esc(g.k) + '</h3></div></div><p class="cs-sub">~' + Math.max(1, 50 - g.pcs) + '–' + Math.max(1, 80 - g.pcs) + ' pcs short — models from the same factory</p>';
        cands.forEach(function (m, idx) {
          var n = m.n && +m.n > 0 ? +m.n : (m.cat === 'socks' ? 1 : (serN(m) || 1));
          var pps = Math.max(1, n * (+m.pk || 1));
          var q = Math.max(1, Math.ceil(needMin / pps));
          var pl = fmtP(m.p) + (n > 1 ? ' · Series (' + pps + ' pcs) ' + fmtP(m.p * n) : '');
          out += '<div class="cs-row"><a class="cs-th" href="model.html?c=' + encodeURIComponent(m.id) + '" aria-label="Code ' + esc(m.c) + '"><img src="' + BASE + esc((m.img || [])[0] || '') + '" alt="" width="70" height="88" loading="lazy"></a><div class="cs-info"><a class="cs-name" href="model.html?c=' + encodeURIComponent(m.id) + '">Code ' + esc(m.c) + ' · ' + esc(gName(m.g) || '') + '</a><span class="cs-price">' + esc(pl) + '</span><span class="cs-g">Factory ' + esc(g.k) + '</span><div class="cs-btns">' + (idx === 0 ? '<button type="button" class="cs-add cs-pri" data-id="' + esc(m.id) + '" data-q="' + q + '">Fill gap (+' + q + ' series)</button>' : '') + '<button type="button" class="cs-add" data-id="' + esc(m.id) + '" data-q="1">+ 1 series (' + pps + ' pcs)</button></div></div></div>';
        });
        out += '</section>';
      });
      return out;
    }
    function drawMostWanted(it) {
      if (!sugHost) return;
      var inCart = {}, gns = {};
      it.forEach(function (x) { inCart[x.id] = 1; if (x.gn) gns[String(x.gn)] = 1; });
      var gnList = Object.keys(gns), mw = ['723','529'], picks = [], seen = {};
      var heading = gnList.length === 1 ? ('Most requested from Factory ' + gnList[0]) : (gnList.length > 1 ? 'Most requested from your factories' : 'Most requested');
      if (gnList.length) {
        var same = (cat.models || []).filter(function (m) { return !m.off && !inCart[m.id] && m.img && m.img.length && gns[String(m.gn || '')]; });
        same.sort(function (a, b) {
          var ia = mw.indexOf(a.c), ib = mw.indexOf(b.c); if (ia < 0) ia = 99; if (ib < 0) ib = 99;
          if (ia !== ib) return ia - ib;
          return (a.p != null ? 0 : 1) - (b.p != null ? 0 : 1);
        });
        same.slice(0, 4).forEach(function (m) { seen[m.id] = 1; picks.push(m); });
      }
      if (picks.length < 4) {
        mw.forEach(function (code) {
          if (picks.length >= 4) return;
          var m = (cat.models || []).filter(function (x) { return !x.off && String(x.c).toUpperCase() === code; })[0];
          if (m && !inCart[m.id] && !seen[m.id] && m.img && m.img.length) { seen[m.id] = 1; picks.push(m); }
        });
      }
      var sugHtml = it.length ? drawSuggestEn(it) : '';
      if (!picks.length) { sugHost.innerHTML = sugHtml; return; }
      var cards = picks.map(function (m) {
        var pr = m.p != null ? fmtP(m.p) : 'On request';
        return '<article class="cs-mwc">' +
          '<a class="cs-mwc-ph" href="model.html?c=' + encodeURIComponent(m.id) + '" aria-label="Code ' + esc(m.c) + '"><img src="' + BASE + esc((m.img || [])[0] || '') + '" alt="" width="120" height="160" loading="lazy"></a>' +
          '<a class="cs-mwc-c" href="model.html?c=' + encodeURIComponent(m.id) + '" dir="ltr">' + esc(m.c) + '</a>' +
          '<b class="cs-mwc-p">' + esc(pr) + '</b>' +
          '<button type="button" class="cs-add cs-mw-add" data-id="' + esc(m.id) + '" data-q="1">+ Add to cart</button>' +
        '</article>';
      }).join('');
      sugHost.innerHTML = sugHtml + '<section class="cs-mw"><div class="cs-mw-head"><h3>' + esc(heading) + '</h3><span class="cs-mw-sub">Quick add</span></div><div class="cs-mwg">' + cards + '</div></section>';
    }
    function rowEn(x) {
      var href = 'model.html?c=' + encodeURIComponent(x.id);
      return '<li class="cart-row" data-id="' + esc(x.id) + '">' +
        '<a class="cart-th" href="' + href + '">' + (x.img ? '<img src="' + BASE + esc(x.img) + '" alt="" width="68" height="86" loading="lazy">' : '<span class="cart-noimg"></span>') + '</a>' +
        '<div class="cart-info"><div class="cart-top"><a class="cart-code" href="' + href + '" dir="ltr">' + esc(x.c) + '</a><span class="cart-cat">' + esc(x.k) + '</span></div>' +
        '<div class="cart-pcs"><span class="cp-chip">' + x.pcs + ' pcs</span>' + (x.lt != null ? '<b class="cp-tot" dir="ltr">' + fmtP(x.lt) + '</b>' : '<span class="cp-ask">Price on WhatsApp</span>') + '</div>' +
        '<div class="cart-qrow"><div class="cart-stepper"><button type="button" class="cq-btn" data-step="-1" aria-label="Decrease series">−</button><input type="number" inputmode="numeric" min="1" max="99" value="' + x.q + '" data-f="q" aria-label="Series for ' + esc(x.c) + '"><button type="button" class="cq-btn" data-step="1" aria-label="Increase series">+</button></div><span class="cq-u">series</span></div></div>' +
        '<button type="button" class="cart-rm" aria-label="Remove ' + esc(x.c) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg></button>' +
        '<input class="cart-n2" type="text" maxlength="80" placeholder="Note for this model (colour, size…)" value="' + esc(x.n || '') + '" data-f="n"></li>';
    }
    function draw() {
      var it = items();
      if (!it.length) {
        box.innerHTML = '<li class="cart-empty-box"><span class="ce-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3h2.2l2.3 11.2h11.3l2.2-8.2H6.2"/></svg></span><b>Your cart is empty</b><p>Browse our catalogue and tap “Add to cart” to build your wholesale order and see live totals.</p><a class="btn-gold" href="all.html">Browse all products</a><div class="ce-links"><a href="women.html">Women\'s pyjamas</a><a href="shorts.html">Satin sets</a><a href="lingerie.html">Lingerie</a></div></li>';
        drawCalc([]); drawMostWanted([]); sync(); return;
      }
      var byG = {}, order = [];
      it.forEach(function (x) {
        var gk = x.gn ? String(x.gn) : '0';
        if (!byG[gk]) { byG[gk] = { k: gk, items: [], pcs: 0 }; order.push(byG[gk]); }
        byG[gk].items.push(x); byG[gk].pcs += x.pcs;
      });
      var h = '';
      if (order.length > 1) h += '<li class="cart-gwarn">Each factory is packed in its own carton — factories are not mixed in one carton.</li>';
      order.forEach(function (g) {
        var done = g.pcs >= 80, mid = !done && g.pcs >= 50, pct = Math.min(100, Math.round(g.pcs / 65 * 100));
        var stTxt = done ? '✓ Full carton (~50–80 pcs)' : (mid ? g.pcs + ' pcs · minimum reached' : g.pcs + ' of ~50–80 pcs · ' + (50 - g.pcs) + '–' + (80 - g.pcs) + ' short');
        h += '<li class="cart-group' + (done ? ' done' : '') + (mid ? ' mid' : '') + '"><div class="cg-head"><span class="cg-tag">' + (g.k !== '0' ? 'Factory ' + g.k : 'Order group') + '</span><span class="cg-stat">' + stTxt + '</span></div><div class="cg-bar"><i style="width:' + pct + '%"></i></div><ul class="cg-rows">' + g.items.map(rowEn).join('') + '</ul></li>';
      });
      box.innerHTML = h;
      drawCalc(it);
      drawMostWanted(it);
      sync();
    }
    box.addEventListener('click', function (e) {
      var sb = e.target.closest('.cq-btn');
      if (sb) {
        var r = sb.closest('.cart-row'), inp = r && r.querySelector('input[data-f="q"]'); if (!r || !inp) return;
        var nq = Math.max(1, Math.min(99, (parseInt(inp.value, 10) || 1) + (parseInt(sb.dataset.step, 10) || 0)));
        var a = cRead(); a.forEach(function (x) { if (x.id === r.dataset.id) x.q = nq; }); cWrite(a); draw(); return;
      }
      var b = e.target.closest('.cart-rm');
      if (b) { var id = b.closest('.cart-row').dataset.id; cWrite(cRead().filter(function (x) { return x.id !== id; })); draw(); }
    });
    box.addEventListener('input', function (e) {
      var t = e.target, r = t.closest('.cart-row'); if (!r) return;
      var a = cRead(); a.forEach(function (x) { if (x.id === r.dataset.id) { if (t.dataset.f === 'q') x.q = Math.max(1, Math.min(99, parseInt(t.value, 10) || 1)); if (t.dataset.f === 'n') x.n = String(t.value).slice(0, 80); } });
      cWrite(a); drawCalc(items()); sync();
    });
    var prB = $('cart-print'); if (prB) prB.addEventListener('click', function () { try { window.print(); } catch (e) {} });
    var clrB = $('cart-clear'); if (clrB) clrB.addEventListener('click', function () { cWrite([]); draw(); });
    var shB = $('cart-share');
    if (shB) shB.addEventListener('click', function () {
      var ids = cRead().map(function (x) { return x.id; }); if (!ids.length) return;
      var link = location.origin + location.pathname + '?c=' + encodeURIComponent(ids.join(',')).replace(/%2C/g, ',');
      if (navigator.share) { navigator.share({ title: 'My Cart — Dressingo', url: link }).catch(function () {}); return; }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(function () { var sp = shB.querySelector('span'); if (sp) { sp.textContent = '✓ Link copied'; setTimeout(function () { sp.textContent = 'Share cart'; }, 2000); } });
    });
    if (f) {
      f.noValidate = true;
      try {
        var b2 = JSON.parse(localStorage.getItem('dt_buyer_v2') || '{}') || {};
        [['o-name','name'],['o-phone','phone'],['o-email','email'],['o-country','country'],['o-city','city']].forEach(function (pair) {
          var el = $(pair[0]); if (el && !el.value && b2[pair[1]]) el.value = b2[pair[1]];
        });
      } catch (e) {}
      var svB = function () { try { localStorage.setItem('dt_buyer_v2', JSON.stringify({ name: val('o-name'), phone: val('o-phone'), email: val('o-email'), country: val('o-country'), city: val('o-city') })); } catch (e) {} };
      f.addEventListener('input', function () { sync(); svB(); if (err) err.hidden = true; });
      f.addEventListener('change', function () { sync(); svB(); });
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
          if (ok) { cWrite([]); var cg = $('cart-grid'); if (cg) cg.hidden = true; if (sent) sent.classList.add('on'); }
          else { err.textContent = 'We could not send the order just now. Please try again, or tap “Send on WhatsApp”.'; err.hidden = false; }
        };
        try { fetch(f.getAttribute('action'), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), mode: 'cors' }).then(function (r) { return r.json(); }).then(function (j) { done(!!(j && j.ok)); }).catch(function () { done(false); }); } catch (e4) { done(false); }
      });
    }
    if (sugHost) {
      sugHost.addEventListener('click', function (e) {
        var b = e.target.closest('.cs-add'); if (!b) return;
        e.preventDefault();
        var id = b.getAttribute('data-id'), qAdd = Math.max(1, parseInt(b.getAttribute('data-q'), 10) || 1), a = cRead();
        var hit = a.filter(function (x) { return x.id === id; })[0];
        if (hit) hit.q = Math.min(99, (hit.q || 1) + qAdd);
        else a.push({ id: id, q: qAdd });
        cWrite(a); draw();
      });
    }
    draw();
  }
  function cBarEn(bump) {
    if (/cart\.html/.test(location.pathname)) { var o = $('c-bar'); if (o) o.remove(); document.body.classList.remove('has-cart'); return; }
    var a = cRead(), b = $('c-bar');
    if (!a.length) { if (b) b.remove(); document.body.classList.remove('has-cart'); return; }
    if (!b || b.tagName !== 'A') { if (b) b.remove(); b = document.createElement('a'); b.id = 'c-bar'; b.className = 'c-fab'; document.body.appendChild(b); }
    document.body.classList.add('has-cart');
    var mp = window.__dgCatMapEn || {}, pcs = 0, amt = 0, hasP = false;
    a.forEach(function (x) {
      var m = mp[x.id]; if (!m) return;
      var q = Math.max(1, Math.min(99, parseInt(x.q, 10) || 1));
      var u = m.n && +m.n > 0 ? +m.n : (m.cat === 'socks' ? 1 : (serN(m) || 1));
      pcs += q * u * (+m.pk || 1);
      if (m.p != null && u) { amt += q * u * m.p; hasP = true; }
    });
    var meta = pcs ? (pcs + ' pcs' + (hasP ? ' · <bdi dir="ltr">' + fmtP(amt) + '</bdi>' : '')) : 'View cart';
    b.href = 'cart.html?c=' + encodeURIComponent(a.map(function (x) { return x.id; }).join(',')).replace(/%2C/g, ',');
    b.setAttribute('aria-label', 'View cart (' + a.length + ')');
    b.innerHTML = '<span class="cfab-ring" aria-hidden="true"></span><span class="cfab-ic" aria-hidden="true"><svg class="ic ic-s" viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3h2.2l2.3 11.2h11.3l2.2-8.2H6.2"/></svg></span><b class="cfab-n">' + a.length + '</b><span class="cfab-tip"><b>View cart</b><small>' + meta + '</small></span>';
    if (bump) {
      b.classList.remove('cbar-bump', 'cfab-peek'); b.offsetWidth;
      b.classList.add('cbar-bump', 'cfab-peek');
      clearTimeout(b._pt); b._pt = setTimeout(function () { b.classList.remove('cfab-peek'); }, 2200);
    }
  }
  function cToastEn(on, id, code) {
    var t = $('c-toast');
    if (!t) { t = document.createElement('div'); t.id = 'c-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    var cd = code ? (' <b dir="ltr">' + esc(code) + '</b>') : '';
    t.innerHTML = on ? ('<span class="ct-tx">✓ Added' + cd + '</span><button type="button" class="ct-undo" data-uid="' + esc(id || '') + '">Undo</button>') : ('<span class="ct-tx">Removed' + cd + '</span>');
    var ub = t.querySelector('.ct-undo');
    if (ub) ub.addEventListener('click', function () { cWrite(cRead().filter(function (x) { return x.id !== id; })); t.classList.remove('show'); cBarEn(false); });
    t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('show'); }, 2800);
    cBarEn(true);
  }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('.cart-add'); if (!b) return;
    var id = b.dataset.id, cd = b.dataset.code || '';
    setTimeout(function () { cToastEn(cHas(id), id, cd); }, 0);
  });
  load().then(function (cat) {
    window.__dgCatMapEn = {}; (cat.models || []).forEach(function (m) { window.__dgCatMapEn[m.id] = m; });
    initGrid(cat); initHome(cat); initModel(cat); initCart(cat); cUI(); cBarEn(false);
  }).catch(function () {});
})();

/* floating WhatsApp + remove header WhatsApp link (mirrors AR pages / engage.js) */
(function () {
  try {
    var WA = '905334491040';
    var kill = function () {
      Array.prototype.forEach.call(document.querySelectorAll('header.top .top-wa'), function (a) { if (a.parentNode) a.parentNode.removeChild(a); });
      Array.prototype.forEach.call(document.querySelectorAll('header.top .brand-t b'), function (b) { if (/^DRESSINGO$/i.test((b.textContent || '').trim())) b.textContent = 'Dressingo'; });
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
    if (document.querySelector('.hero') && !document.querySelector('.cat-hero')) {
      var upd = function () {
        var y = window.pageYOffset || document.documentElement.scrollTop || 0;
        a.classList.toggle('dg-fab-hide', y < 340);
      };
      upd();
      window.addEventListener('scroll', upd, { passive: true });
    }
    if (!window.matchMedia || !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if ('IntersectionObserver' in window) {
        var rSel = 'section.newin,section.cats,section.feat,section.how,section.trust,section.faq,.ship .opt,.ship .cta-box,.mp-rel';
        var rio = new IntersectionObserver(function (es) {
          es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('dg-in'); rio.unobserve(e.target); } });
        }, { threshold: 0.04, rootMargin: '40px 0px 80px 0px' });
        var rScan = function () {
          var vh = window.innerHeight || 800;
          Array.prototype.forEach.call(document.querySelectorAll(rSel), function (el) {
            if (el.dataset.dgRv) return; el.dataset.dgRv = '1';
            if (el.getBoundingClientRect().top > vh * 0.92) { el.classList.add('dg-rv'); rio.observe(el); }
            else { el.classList.add('dg-in'); }
          });
        };
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', rScan); else rScan();
        setTimeout(rScan, 700);
        setTimeout(function () {
          var vh = window.innerHeight || 800;
          Array.prototype.forEach.call(document.querySelectorAll('.dg-rv:not(.dg-in)'), function (el) {
            if (el.getBoundingClientRect().top < vh * 1.1) { el.classList.add('dg-in'); rio.unobserve(el); }
          });
        }, 1800);
      }
    }
    var initHeroType = function () {
      try {
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        var nodes = document.querySelectorAll('.hero .hero-line, .hero .lead');
        var target = null;
        for (var i = 0; i < nodes.length; i++) {
          if (nodes[i].offsetParent !== null) { target = nodes[i]; break; }
        }
        if (!target || target.dataset.dgTyped) return;
        var txt = (target.textContent || '').replace(/\s+/g, ' ').trim();
        if (!txt) return;
        target.dataset.dgTyped = '1';
        target.classList.add('ht-on');
        var escH = function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
        target.innerHTML = '<span class="ht-ghost" aria-hidden="true">' + escH(txt) + '</span><span class="ht-live" aria-live="off"></span>';
        var live = target.querySelector('.ht-live');
        if (!live) return;
        var idx = 0;
        var step = function () {
          idx++;
          live.textContent = txt.slice(0, idx);
          if (idx < txt.length) {
            var ch = txt.charAt(idx - 1);
            setTimeout(step, (ch === ',' || ch === '—' || ch === '،') ? 90 : 24);
          } else {
            setTimeout(function () { live.classList.remove('ht-typing'); }, 900);
          }
        };
        setTimeout(function () { live.classList.add('ht-typing'); step(); }, 380);
      } catch (e) {}
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initHeroType); else initHeroType();
    var initEnMenu = function () {
      try {
        var host = document.querySelector('header.top');
        if (!host || document.getElementById('dgMenuBtn')) return;
        var btn = document.createElement('button');
        btn.type = 'button'; btn.id = 'dgMenuBtn'; btn.className = 'dg-hbtn';
        btn.setAttribute('aria-label', 'Menu'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'dgDrawer');
        btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
        var cn = host.querySelector('.catnav');
        if (cn && cn.parentNode === host) host.insertBefore(btn, cn); else host.appendChild(btn);
        var ov = document.createElement('div'); ov.className = 'dg-drov'; ov.id = 'dgDrov';
        var dr = document.createElement('aside'); dr.className = 'dg-drawer'; dr.id = 'dgDrawer'; dr.setAttribute('role', 'dialog'); dr.setAttribute('aria-modal', 'true'); dr.setAttribute('aria-label', 'Menu');
        var f = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
        var isCur = function (x) { return f === x.toLowerCase(); };
        var arHref = f === 'model.html' ? '../index.html' : '../' + f;
        var dCats = [
          ['women.html',"Women's pyjamas",217],['sets.html','Satin robes',68],['shorts.html','Satin sets',176],['lingerie.html','Lingerie',64],
          ['men.html',"Men's pyjamas",78],['women_underwear.html',"Women's underwear",220],
          ['men_underwear.html',"Men's underwear",113],['socks.html','Socks',48]
        ];
        var dCatsHtml = dCats.map(function (c) {
          var on = isCur(c[0]);
          return '<a class="dg-dcat' + (on ? ' on" aria-current="page' : '') + '" href="' + c[0] + '"><span>' + c[1] + '</span><small>' + c[2] + '</small></a>';
        }).join('');
        dr.innerHTML =
          '<div class="dg-dhead">' +
           '<a class="dg-dbrand" href="index.html"><img src="../img/logo-mark.svg" alt="" width="34" height="34"><span><b>Dressingo</b><small>Wholesale · Istanbul</small></span></a>' +
           '<button type="button" class="dg-dclose" aria-label="Close"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22"/><path d="M14.5 14.5 29.5 29.5M29.5 14.5 14.5 29.5" fill="none" stroke-width="2.6" stroke-linecap="round"/></svg></button>' +
          '</div>' +
          '<form class="dg-dsearch" action="all.html" method="get" role="search">' +
           '<input type="search" name="q" placeholder="Search by code or section…" autocomplete="off">' +
           '<button type="submit" aria-label="Search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button>' +
          '</form>' +
          '<div class="dg-dbody">' +
           '<a class="dg-ditem dg-ditem-all' + (isCur('all.html') ? ' on" aria-current="page' : '') + '" href="all.html"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg><span>All products</span><em class="dg-dpill">840</em></a>' +
           '<a class="dg-ditem dg-ditem-new' + (isCur('new.html') ? ' on" aria-current="page' : '') + '" href="new.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/></svg><span>New arrivals</span><em class="dg-dpill">New</em></a>' +
           '<div class="dg-dquick">' +
            '<a class="dg-dq" href="cart.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h2l2 11h10l2-7H7"/><circle cx="10" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg><span>Cart</span><em class="dg-dbadge" id="dgDrCartN" hidden></em></a>' +
            '<a class="dg-dq" href="shipping.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h11v10H3zM14 10h4l3 3v4h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/></svg><span>Shipping</span></a>' +
           '</div>' +
           '<div class="dg-dlab"><span>Sections</span><span>10</span></div>' +
           '<div class="dg-dcats">' + dCatsHtml + '</div>' +
           '<div class="dg-dlab"><span>More</span></div>' +
           '<a class="dg-ditem' + (isCur('index.html') ? ' on" aria-current="page' : '') + '" href="index.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11 12 4l8 7M6 10v9h12v-9"/></svg><span>Home</span></a>' +
          '</div>' +
          '<div class="dg-dfoot">' +
           '<a class="dg-dwa" href="https://wa.me/' + WA + '" target="_blank" rel="noopener"><svg class="wa-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg><span>Order on WhatsApp</span></a>' +
           '<div class="dg-dutil">' +
            '<a class="dg-dlang" id="dgMenuLang" href="' + arHref + '" hreflang="ar"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/></svg><span>العربية</span></a>' +
            '<span class="dg-dhours">Daily 10:00–21:00</span>' +
           '</div>' +
          '</div>';
        document.body.appendChild(ov); document.body.appendChild(dr);
        var syncCart = function () {
          try {
            var a = JSON.parse(localStorage.getItem('dt_cart_v1') || '[]') || [];
            var ce = document.getElementById('dgDrCartN');
            if (ce) { ce.textContent = a.length ? String(a.length) : ''; ce.hidden = !a.length; }
          } catch (e) {}
        };
        var lockT = 0;
        var open = function () {
          clearTimeout(lockT);
          ov.classList.add('on'); dr.classList.add('on');
          btn.setAttribute('aria-expanded', 'true');
          requestAnimationFrame(syncCart);
          lockT = setTimeout(function () { if (dr.classList.contains('on')) document.documentElement.classList.add('dg-dr-open'); }, 180);
        };
        var close = function () {
          clearTimeout(lockT);
          ov.classList.remove('on'); dr.classList.remove('on');
          document.documentElement.classList.remove('dg-dr-open');
          btn.setAttribute('aria-expanded', 'false');
        };
        btn.addEventListener('click', function (e) { e.preventDefault(); open(); });
        ov.addEventListener('click', close);
        dr.querySelector('.dg-dclose').addEventListener('click', close);
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && dr.classList.contains('on')) close(); });
        var ml = document.getElementById('dgMenuLang');
        if (ml) ml.addEventListener('click', function () { try { localStorage.setItem('dressingo_lang', 'ar'); } catch (e) {} });
      } catch (e) {}
    };
    document.addEventListener('click', function (e) {
      var tb = e.target && e.target.closest && e.target.closest('.faq-tabs .ftab'); if (!tb) return;
      var wrap = tb.closest('.faq'); if (!wrap) return;
      var cat = tb.getAttribute('data-fcat') || 'all';
      Array.prototype.forEach.call(wrap.querySelectorAll('.faq-tabs .ftab'), function (x) {
        var on = x === tb; x.classList.toggle('on', on); x.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      Array.prototype.forEach.call(wrap.querySelectorAll('details[data-fcat]'), function (d) {
        d.hidden = (cat !== 'all' && d.getAttribute('data-fcat') !== cat);
      });
    });
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initEnMenu); else initEnMenu();
  } catch (e) {}
})();
