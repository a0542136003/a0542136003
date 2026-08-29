export type Lang = "en" | "de" | "fr"

export const LANGS: { code: Lang; label: string; flag: string }[] = [
  { code: "de", label: "Deutsch", flag: "🇨🇭" },
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
]

export type Localized = Record<Lang, string>

export const ui = {
  restaurantName: {
    en: "Gasthaus St. Iddaburg",
    de: "Gasthaus St. Iddaburg",
    fr: "Gasthaus St. Iddaburg",
  },
  tagline: {
    en: "Digital menu — browse, pick & tally up your order",
    de: "Digitale Speisekarte — stöbern, auswählen & Bestellung zusammenstellen",
    fr: "Carte numérique — parcourez, choisissez et composez votre commande",
  },
  ourHit: { en: "Our hit!", de: "Unser Hit!", fr: "Notre succès !" },
  vegetarian: { en: "Vegetarian", de: "Vegetarisch", fr: "Végétarien" },
  smallPortion: { en: "Small portion", de: "Kleine Portion", fr: "Petite portion" },
  add: { en: "Add", de: "Hinzufügen", fr: "Ajouter" },
  viewOrder: { en: "My order", de: "Bestellung", fr: "Ma commande" },
  yourOrder: { en: "Your order", de: "Ihre Bestellung", fr: "Votre commande" },
  orderSummarySub: {
    en: "Show this summary to our staff to place your order.",
    de: "Zeigen Sie diese Übersicht unserem Personal, um zu bestellen.",
    fr: "Présentez ce récapitulatif à notre personnel pour commander.",
  },
  emptyCartTitle: {
    en: "Nothing selected yet",
    de: "Noch nichts ausgewählt",
    fr: "Rien de sélectionné pour l'instant",
  },
  emptyCartText: {
    en: "Browse the menu and tap + to add dishes you'd like to order.",
    de: "Stöbern Sie durch die Karte und tippen Sie auf +, um Gerichte auszuwählen.",
    fr: "Parcourez la carte et touchez + pour ajouter les plats de votre choix.",
  },
  browseMenu: { en: "Browse the menu", de: "Zur Speisekarte", fr: "Parcourir la carte" },
  total: { en: "Total", de: "Gesamt", fr: "Total" },
  items: { en: "items", de: "Artikel", fr: "articles" },
  item: { en: "item", de: "Artikel", fr: "article" },
  clearAll: { en: "Clear all", de: "Alles löschen", fr: "Tout effacer" },
  each: { en: "each", de: "pro Stück", fr: "l'unité" },
  cordonBleuNote: {
    en: "All cordon bleus are served with a vegetable garnish and are also available as a fitness plate or vegetable plate.",
    de: "Alle Cordon Bleus werden mit Gemüsegarnitur serviert und sind auch als Fitnessteller oder Gemüseteller erhältlich.",
    fr: "Tous les cordons bleus sont servis avec une garniture de légumes et sont aussi disponibles en assiette fitness ou en assiette de légumes.",
  },
  fitnessNote: {
    en: "Fitness plates come with a fresh, crisp salad instead of fries. Also available as a vegetable plate.",
    de: "Fitnessteller werden mit knackigem Salat statt Pommes serviert. Auch als Gemüseteller möglich.",
    fr: "Les assiettes fitness sont servies avec une salade croquante à la place des frites. Également possible en assiette de légumes.",
  },
  sidesNote: {
    en: "Swap or add a side to any dish.",
    de: "Beilage zu jedem Gericht tauschbar oder zusätzlich bestellbar.",
    fr: "Accompagnement à échanger ou à ajouter à chaque plat.",
  },
  allergenNote: {
    en: "Dear guest: our staff will gladly inform you about ingredients in our dishes that can cause allergies or intolerances.",
    de: "Lieber Gast: Über Zutaten in unseren Gerichten, die Allergien oder Intoleranzen auslösen können, informieren Sie unsere Mitarbeitenden auf Anfrage gerne.",
    fr: "Cher hôte : notre personnel vous renseigne volontiers sur les ingrédients de nos plats pouvant provoquer des allergies ou des intolérances.",
  },
  bonAppetit: {
    en: "The Butz family & the Iddaburg team wish you a good appetite!",
    de: "Einen guten Appetit wünscht Ihnen die Fam. Butz & das Iddaburg-Team!",
    fr: "La famille Butz et l'équipe de l'Iddaburg vous souhaitent un bon appétit !",
  },
  withCheeseBread: {
    en: "with mountain cheese & bread",
    de: "mit Bergkäse und Brot",
    fr: "avec fromage de montagne et pain",
  },
  plain: { en: "classic", de: "einfach", fr: "simple" },
  language: { en: "Language", de: "Sprache", fr: "Langue" },
} satisfies Record<string, Localized>

export type UiKey = keyof typeof ui
