import type { Localized } from "@/i18n"

export type CategoryId = "starters" | "mains" | "cordonbleu" | "fitness" | "sides"

export interface MenuVariant {
  id: string
  label: Localized
  price: number
}

export interface MenuItem {
  id: string
  category: CategoryId
  price: number
  art: string
  name: Localized
  description?: Localized
  variants?: MenuVariant[]
  tags?: ("hit" | "veg" | "small")[]
  /** Remote photo candidates, tried in order; the SVG illustration is the final fallback. */
  photos?: string[]
}

export interface Category {
  id: CategoryId
  label: Localized
  noteKey?: "cordonBleuNote" | "fitnessNote" | "sidesNote"
}

export const categories: Category[] = [
  {
    id: "starters",
    label: { en: "Soups & Salads", de: "Suppen & Salate", fr: "Soupes & Salades" },
  },
  {
    id: "mains",
    label: { en: "Main Courses", de: "Hauptgerichte", fr: "Plats principaux" },
  },
  {
    id: "cordonbleu",
    label: {
      en: "Fine Cordon Bleu Selection",
      de: "Auswahl feiner Cordon Bleus",
      fr: "Sélection de fins Cordons Bleus",
    },
    noteKey: "cordonBleuNote",
  },
  {
    id: "fitness",
    label: { en: "Fitness Plates", de: "Fitnessteller", fr: "Assiettes fitness" },
    noteKey: "fitnessNote",
  },
  {
    id: "sides",
    label: { en: "Side Dishes", de: "Beilagen", fr: "Accompagnements" },
    noteKey: "sidesNote",
  },
]

export const menuItems: MenuItem[] = [
  // ── Soups & Salads ────────────────────────────────────────────────
  {
    id: "soup-veg",
    category: "starters",
    price: 10.5,
    art: "soup",
    tags: ["veg"],
    name: {
      en: "Cream of Vegetable Soup",
      de: "Gemüsecremesuppe",
      fr: "Crème de légumes",
    },
    description: {
      en: "Velvety soup of garden vegetables, served hot",
      de: "Samtige Suppe aus Gartengemüse, heiss serviert",
      fr: "Velouté de légumes du jardin, servi bien chaud",
    },
  },
  {
    id: "soup-bouillon",
    category: "starters",
    price: 8.5,
    art: "bouillon",
    name: {
      en: "Bouillon with Flädli",
      de: "Bouillon mit Flädli",
      fr: "Bouillon aux Flädli",
    },
    description: {
      en: "Clear broth with thin pancake strips — a Swiss classic",
      de: "Klare Brühe mit feinen Pfannkuchenstreifen — ein Schweizer Klassiker",
      fr: "Bouillon clair aux fines lamelles de crêpe — un classique suisse",
    },
  },
  {
    id: "salad-buffet",
    category: "starters",
    price: 10.5,
    art: "salad",
    tags: ["veg"],
    name: {
      en: "Salad Plate from the Buffet",
      de: "Salatteller vom Buffet",
      fr: "Assiette de salades du buffet",
    },
    description: {
      en: "Crisp seasonal salads, freshly composed from our buffet",
      de: "Knackige Saisonsalate, frisch von unserem Buffet",
      fr: "Salades de saison croquantes, fraîchement composées de notre buffet",
    },
  },

  // ── Mains ────────────────────────────────────────────────────────
  {
    id: "kaesespaetzle",
    category: "mains",
    price: 21.5,
    art: "spaetzle",
    tags: ["veg"],
    name: {
      en: "Original Iddaburg Cheese Spätzle",
      de: "Original Iddaburger Käsespätzle",
      fr: "Käsespätzle originales de l'Iddaburg",
    },
    description: {
      en: "Golden pan-fried spätzle with melted cheese, served with apple sauce",
      de: "Goldbraun geschwenkte Spätzle mit geschmolzenem Käse, mit Apfelmus",
      fr: "Spätzle dorées au fromage fondu, servies avec compote de pommes",
    },
  },
  {
    id: "wurstsalat-einfach",
    category: "mains",
    price: 14,
    art: "wurstsalat",
    name: {
      en: "Sausage Salad",
      de: "Wurstsalat einfach",
      fr: "Salade de saucisse",
    },
    description: {
      en: "Finely sliced sausage in a tangy dressing with onions and pickles",
      de: "Fein geschnittene Wurst an würziger Sauce mit Zwiebeln und Gurken",
      fr: "Fines lamelles de saucisse, sauce relevée, oignons et cornichons",
    },
    variants: [
      { id: "plain", label: { en: "classic", de: "einfach", fr: "simple" }, price: 14 },
      {
        id: "cheese",
        label: {
          en: "with mountain cheese & bread",
          de: "mit Bergkäse und Brot",
          fr: "avec fromage de montagne et pain",
        },
        price: 17.5,
      },
    ],
  },
  {
    id: "wurstsalat-garniert",
    category: "mains",
    price: 17,
    art: "wurstsalat-garniert",
    name: {
      en: "Garnished Sausage Salad",
      de: "Wurstsalat garniert",
      fr: "Salade de saucisse garnie",
    },
    description: {
      en: "Our sausage salad richly garnished with fresh seasonal salads",
      de: "Unser Wurstsalat reich garniert mit frischen Saisonsalaten",
      fr: "Notre salade de saucisse richement garnie de salades de saison",
    },
    variants: [
      { id: "plain", label: { en: "classic", de: "einfach", fr: "simple" }, price: 17 },
      {
        id: "cheese",
        label: {
          en: "with mountain cheese & bread",
          de: "mit Bergkäse und Brot",
          fr: "avec fromage de montagne et pain",
        },
        price: 20.5,
      },
    ],
  },
  {
    id: "ravioli",
    category: "mains",
    price: 23.5,
    art: "ravioli",
    tags: ["veg"],
    name: {
      en: 'Homemade Ravioli "Summer"',
      de: "Hausgemachte Ravioli „Sommer“",
      fr: "Ravioli maison « Été »",
    },
    description: {
      en: "Tomato-mozzarella filling, light sage sauce, grated Parmesan and vegetable garnish",
      de: "Tomate/Mozzarella an leichter Salbeisauce, geriebener Parmesan, Gemüsegarnitur",
      fr: "Tomate/mozzarella, sauce légère à la sauge, parmesan râpé, garniture de légumes",
    },
  },
  {
    id: "kalbsbratwurst",
    category: "mains",
    price: 22,
    art: "sausage",
    name: {
      en: "Veal Bratwurst with Onion Sauce",
      de: "Kalbsbratwurst mit Zwiebelsauce",
      fr: "Saucisse de veau, sauce aux oignons",
    },
    description: {
      en: "Grilled veal sausage with rich onion sauce, French fries and vegetables",
      de: "Gebratene Kalbsbratwurst an feiner Zwiebelsauce, mit Pommes Frites und Gemüse",
      fr: "Saucisse de veau grillée, sauce aux oignons, frites et légumes",
    },
  },
  {
    id: "iddaburgschnitzel",
    category: "mains",
    price: 27.5,
    art: "schnitzel-sauce",
    tags: ["hit"],
    name: {
      en: "Iddaburg Schnitzel",
      de: "Iddaburgschnitzel",
      fr: "Escalope « Iddaburg »",
    },
    description: {
      en: "Breaded pork schnitzel with creamy mushroom sauce and roasted onions, French fries and vegetable garnish",
      de: "Paniertes Schweinsschnitzel mit Champignonrahmsauce und gerösteten Zwiebeln, Pommes Frites und Gemüsegarnitur",
      fr: "Escalope de porc panée, sauce crémeuse aux champignons, oignons rôtis, frites et garniture de légumes",
    },
  },
  {
    id: "schnitzel-paniert",
    category: "mains",
    price: 25.5,
    art: "schnitzel",
    name: {
      en: "Breaded Pork Schnitzel",
      de: "Schweinsschnitzel paniert",
      fr: "Escalope de porc panée",
    },
    description: {
      en: "Crispy golden schnitzel served with French fries",
      de: "Knusprig goldbraun paniert, mit Pommes Frites",
      fr: "Escalope croustillante et dorée, servie avec frites",
    },
  },
  {
    id: "geschnetzeltes",
    category: "mains",
    price: 25.5,
    art: "geschnetzeltes",
    name: {
      en: "Sliced Pork in Paprika-Onion Sauce",
      de: "Schweinsgeschnetzeltes (Paprika/Zwiebeln)",
      fr: "Émincé de porc, sauce paprika-oignons",
    },
    description: {
      en: "Tender strips of pork with bell pepper and onion, butter rice and vegetable garnish",
      de: "Zarte Fleischstreifen mit Paprika und Zwiebeln, Butterreis und Gemüsegarnitur",
      fr: "Fines lamelles de porc au poivron et à l'oignon, riz au beurre et légumes",
    },
  },
  {
    id: "burgspiess",
    category: "mains",
    price: 36.5,
    art: "skewer",
    name: {
      en: "Juicy Castle Skewer from the Grill",
      de: "Saftiger Burgspiess vom Grill",
      fr: "Brochette du château grillée",
    },
    description: {
      en: "Pork, beef and chicken with herb butter, country cuts and vegetable garnish",
      de: "Mit Schwein-, Rinds- und Pouletfleisch, Kräuterbutter, Country Cuts und Gemüsegarnitur",
      fr: "Porc, bœuf et poulet, beurre aux herbes, country cuts et garniture de légumes",
    },
  },
  {
    id: "entrecote",
    category: "mains",
    price: 42,
    art: "steak",
    name: {
      en: "Grilled Entrecôte with Pepper Cream Sauce",
      de: "Entrecôte vom Grill an rassiger Pfefferrahmsauce",
      fr: "Entrecôte grillée, sauce crémeuse au poivre",
    },
    description: {
      en: "Juicy grilled entrecôte with a zesty pepper cream sauce, buttered noodles and vegetables",
      de: "Saftiges Entrecôte an rassiger Pfefferrahmsauce, mit Butternudeln und Gemüsegarnitur",
      fr: "Entrecôte juteuse, sauce au poivre relevée, nouilles au beurre et légumes",
    },
  },

  // ── Cordon Bleus ─────────────────────────────────────────────────
  {
    id: "cb-standard",
    category: "cordonbleu",
    price: 22,
    art: "cb-standard",
    name: {
      en: 'Pork Cordon Bleu "0815 Standard"',
      de: "Cordon Bleu vom Schwein 0815 Standard",
      fr: "Cordon Bleu de porc « 0815 Standard »",
    },
    description: {
      en: "The classic: ham & cheese, with vegetable garnish",
      de: "Mit Schinken/Käse, mit Gemüsegarnitur",
      fr: "Le classique : jambon & fromage, garniture de légumes",
    },
  },
  {
    id: "cb-vampir",
    category: "cordonbleu",
    price: 24,
    art: "cb-vampir",
    name: {
      en: 'Pork Cordon Bleu "Vampire"',
      de: "Cordon Bleu vom Schwein Vampir",
      fr: "Cordon Bleu de porc « Vampire »",
    },
    description: {
      en: "Ham, cheese & garlic — keeps the vampires away",
      de: "Schinken/Käse/Knoblauch, mit Gemüsegarnitur",
      fr: "Jambon, fromage & ail — tient les vampires à distance",
    },
  },
  {
    id: "cb-hebdifescht",
    category: "cordonbleu",
    price: 24,
    art: "cb-pepper",
    name: {
      en: 'Pork Cordon Bleu "Heb di fescht"',
      de: "Cordon Bleu vom Schwein Heb di fescht",
      fr: "Cordon Bleu de porc « Heb di fescht »",
    },
    description: {
      en: '"Hold on tight": ham, cheese & spicy peperoncini',
      de: "Schinken/Käse/Peperoncini, Gemüsegarnitur — scharf!",
      fr: "« Accroche-toi » : jambon, fromage & peperoncini piquants",
    },
  },
  {
    id: "cb-senior",
    category: "cordonbleu",
    price: 19,
    art: "cb-small",
    tags: ["small"],
    name: {
      en: "Seniors/Juniors Cordon Bleu 120 g",
      de: "Senioren-Junior 120 g vom Schwein",
      fr: "Cordon Bleu Seniors/Juniors 120 g",
    },
    description: {
      en: "Smaller pork cordon bleu with ham & cheese, vegetable garnish",
      de: "Schinken/Käse, Gemüsegarnitur",
      fr: "Petit cordon bleu de porc, jambon & fromage, garniture de légumes",
    },
  },
  {
    id: "cb-jaeger",
    category: "cordonbleu",
    price: 25,
    art: "cb-mushroom",
    name: {
      en: 'Pork Cordon Bleu "Hunter Style"',
      de: "Cordon Bleu vom Schwein Jäger Art",
      fr: "Cordon Bleu de porc « Chasseur »",
    },
    description: {
      en: "Ham, cheese & mushrooms, with vegetable garnish",
      de: "Schinken/Käse/Champignons, Gemüsegarnitur",
      fr: "Jambon, fromage & champignons, garniture de légumes",
    },
  },
  {
    id: "cb-bauern",
    category: "cordonbleu",
    price: 26,
    art: "cb-bacon",
    name: {
      en: 'Pork Cordon Bleu "Farmer Style"',
      de: "Cordon Bleu vom Schwein „Bauern Art“",
      fr: "Cordon Bleu de porc « Paysan »",
    },
    description: {
      en: "Ham, cheese, bacon, onion, herbs & croutons",
      de: "Schinken/Käse/Speck/Zwiebel/Kräuter/Croutons",
      fr: "Jambon, fromage, lard, oignon, herbes & croûtons",
    },
  },
  {
    id: "cb-appenzeller",
    category: "cordonbleu",
    price: 28,
    art: "cb-appenzeller",
    name: {
      en: 'Cordon Bleu "Appenzell Style"',
      de: "Cordon Bleu vom Schwein Appenzeller Art",
      fr: "Cordon Bleu « Appenzellois »",
    },
    description: {
      en: "Ham, Mostbröckli (air-dried beef) & Appenzeller cheese",
      de: "Schinken, Mostbröckli, Käse",
      fr: "Jambon, Mostbröckli (viande séchée) & fromage d'Appenzell",
    },
  },
  {
    id: "cb-walliser",
    category: "cordonbleu",
    price: 25,
    art: "cb-tomato",
    name: {
      en: 'Cordon Bleu "Valais Style"',
      de: "Cordon Bleu Walliser Art",
      fr: "Cordon Bleu « Valaisan »",
    },
    description: {
      en: "Cured ham, cheese & tomato slices",
      de: "Rohschinken/Käse/Tomatenscheiben",
      fr: "Jambon cru, fromage & tranches de tomate",
    },
  },
  {
    id: "cb-martina",
    category: "cordonbleu",
    price: 25,
    art: "cb-rucola",
    name: {
      en: 'Pork Cordon Bleu "Martina"',
      de: "Cordon Bleu vom Schwein „Martina“",
      fr: "Cordon Bleu de porc « Martina »",
    },
    description: {
      en: "Cured ham, cheese, mascarpone & arugula",
      de: "Rohschinken/Käse/Mascarpone/Ruccola",
      fr: "Jambon cru, fromage, mascarpone & roquette",
    },
  },
  {
    id: "cb-kalb",
    category: "cordonbleu",
    price: 42,
    art: "cb-veal",
    name: {
      en: "Veal Cordon Bleu",
      de: "Cordon Bleu vom Kalb",
      fr: "Cordon Bleu de veau",
    },
    description: {
      en: "Ham & cheese — custom fillings available on request!",
      de: "Schinken/Käse — auf Anfrage auch mit Wunschfüllung!",
      fr: "Jambon & fromage — garniture personnalisée sur demande !",
    },
  },
  {
    id: "cb-bayerin",
    category: "cordonbleu",
    price: 25,
    art: "cb-cranberry",
    name: {
      en: 'Pork Cordon Bleu "Sweet Bavarian"',
      de: "Cordon Bleu vom Schwein «Süsse Bayerin»",
      fr: "Cordon Bleu de porc « Douce Bavaroise »",
    },
    description: {
      en: "Ham, cheese, Camembert & lingonberries",
      de: "Schinken/Käse/Camembert/Preiselbeeren",
      fr: "Jambon, fromage, camembert & airelles",
    },
  },

  // ── Fitness plates ───────────────────────────────────────────────
  {
    id: "fit-zander",
    category: "fitness",
    price: 25.5,
    art: "fit-fish",
    name: {
      en: "Fitness Plate with Crispy Pike-Perch",
      de: "Fitnessteller mit Zanderknusperli",
      fr: "Assiette fitness aux croustillants de sandre",
    },
    description: {
      en: "Crispy pike-perch bites on fresh salads",
      de: "Knusprige Zanderknusperli auf frischen Salaten",
      fr: "Croustillants de sandre sur salades fraîches",
    },
  },
  {
    id: "fit-schnitzel",
    category: "fitness",
    price: 25.5,
    art: "fit-schnitzel",
    name: {
      en: "Fitness Plate with Breaded Pork Schnitzel",
      de: "Fitnessteller mit Schweinsschnitzel paniert",
      fr: "Assiette fitness à l'escalope de porc panée",
    },
    description: {
      en: "Golden breaded schnitzel on fresh salads",
      de: "Goldbraun paniertes Schnitzel auf frischen Salaten",
      fr: "Escalope panée dorée sur salades fraîches",
    },
  },
  {
    id: "fit-rind",
    category: "fitness",
    price: 32.5,
    art: "fit-beef",
    name: {
      en: "Fitness Plate with Beef Rump Steak",
      de: "Fitnessteller mit Rindshuftschnitzel K.B.",
      fr: "Assiette fitness au rumsteck de bœuf",
    },
    description: {
      en: "Tender beef rump steak with herb butter on fresh salads",
      de: "Zartes Rindshuftschnitzel mit Kräuterbutter auf frischen Salaten",
      fr: "Rumsteck tendre au beurre aux herbes sur salades fraîches",
    },
  },
  {
    id: "fit-poulet",
    category: "fitness",
    price: 25.5,
    art: "fit-chicken",
    name: {
      en: "Fitness Plate with Chicken Breast",
      de: "Fitnessteller mit Pouletbrust, Kräuterbutter",
      fr: "Assiette fitness au suprême de poulet",
    },
    description: {
      en: "Juicy chicken breast with herb butter on fresh salads",
      de: "Saftige Pouletbrust mit Kräuterbutter auf frischen Salaten",
      fr: "Suprême de poulet juteux, beurre aux herbes, salades fraîches",
    },
  },

  // ── Sides ────────────────────────────────────────────────────────
  {
    id: "side-fries",
    category: "sides",
    price: 6,
    art: "fries",
    name: { en: "French Fries", de: "Pommes Frites", fr: "Pommes frites" },
  },
  {
    id: "side-country",
    category: "sides",
    price: 7,
    art: "countrycuts",
    name: { en: "Country Cuts", de: "Country Cuts", fr: "Country Cuts" },
  },
  {
    id: "side-veg",
    category: "sides",
    price: 9,
    art: "vegplate",
    tags: ["veg"],
    name: {
      en: "As Vegetable Plate",
      de: "Als Gemüseteller",
      fr: "En assiette de légumes",
    },
  },
  {
    id: "side-fitness",
    category: "sides",
    price: 9,
    art: "fit-salad",
    tags: ["veg"],
    name: {
      en: "As Fitness Plate",
      de: "Als Fitnessteller",
      fr: "En assiette fitness",
    },
  },
]

/**
 * Real dish photos, hotlinked at runtime (nothing is bundled).
 * Primary source: loremflickr.com, which serves real, keyword-tagged Flickr
 * food photos — `?lock=` pins a stable photo per URL. Secondary: a few
 * well-known Unsplash food photos as generic fallbacks. Every candidate is
 * tried in order via onError; if all fail (e.g. offline), the hand-drawn
 * SVG illustration takes over, so a dish never shows a broken image.
 * A local file at /images/<item-id>.jpg always wins over all of these.
 */
const lf = (tags: string, lock: number) =>
  `https://loremflickr.com/800/600/${tags}?lock=${lock}`
const us = (id: string) =>
  `https://images.unsplash.com/${id}?w=800&q=60&fm=jpg&fit=crop`

const photoSources: Record<string, string[]> = {
  "soup-veg": [lf("soup,cream", 101), us("photo-1547592166-23ac45744acd")],
  "soup-bouillon": [lf("soup,broth", 102), lf("soup", 202)],
  "salad-buffet": [lf("salad,plate", 103), us("photo-1512621776951-a57141f2eefd")],
  kaesespaetzle: [lf("spaetzle", 104), lf("cheese,noodles", 204)],
  "wurstsalat-einfach": [lf("sausage,salad", 105), lf("wurstsalat", 205)],
  "wurstsalat-garniert": [lf("wurstsalat", 106), lf("sausage,salad", 206)],
  ravioli: [lf("ravioli", 107), lf("pasta,sauce", 207)],
  kalbsbratwurst: [lf("bratwurst", 108), lf("sausage,grill", 208)],
  iddaburgschnitzel: [lf("schnitzel,sauce", 109), lf("schnitzel", 209)],
  "schnitzel-paniert": [lf("schnitzel,fries", 110), lf("schnitzel", 210)],
  geschnetzeltes: [lf("geschnetzeltes", 111), lf("pork,stew", 211)],
  burgspiess: [lf("shishkebab", 112), lf("skewer,grill", 212)],
  entrecote: [lf("entrecote", 113), us("photo-1600891964092-4316c288032e")],
  "cb-standard": [lf("cordonbleu", 114), lf("cordon,bleu", 214)],
  "cb-vampir": [lf("cordon,bleu", 115), lf("cordonbleu", 215)],
  "cb-hebdifescht": [lf("cordon,bleu", 116), lf("cordonbleu", 216)],
  "cb-senior": [lf("cordonbleu", 117), lf("cordon,bleu", 217)],
  "cb-jaeger": [lf("cordon,bleu", 118), lf("cordonbleu", 218)],
  "cb-bauern": [lf("cordonbleu", 119), lf("cordon,bleu", 219)],
  "cb-appenzeller": [lf("cordon,bleu", 120), lf("cordonbleu", 220)],
  "cb-walliser": [lf("cordonbleu", 121), lf("cordon,bleu", 221)],
  "cb-martina": [lf("cordon,bleu", 122), lf("cordonbleu", 222)],
  "cb-kalb": [lf("cordonbleu", 123), lf("cordon,bleu", 223)],
  "cb-bayerin": [lf("cordon,bleu", 124), lf("cordonbleu", 224)],
  "fit-zander": [lf("fried,fish,fillet", 125), lf("fish,salad", 225)],
  "fit-schnitzel": [lf("schnitzel,salad", 126), lf("schnitzel", 226)],
  "fit-rind": [lf("steak,salad", 127), us("photo-1544025162-d76694265947")],
  "fit-poulet": [lf("chicken,breast", 128), lf("grilled,chicken", 228)],
  "side-fries": [lf("french,fries", 129), lf("fries", 229)],
  "side-country": [lf("potato,wedges", 130), lf("roast,potatoes", 230)],
  "side-veg": [lf("steamed,vegetables", 131), lf("vegetables,plate", 231)],
  "side-fitness": [lf("salad,bowl", 132), us("photo-1512621776951-a57141f2eefd")],
}

for (const item of menuItems) {
  item.photos = photoSources[item.id]
}

export const itemById = new Map(menuItems.map((i) => [i.id, i]))
