# Gasthaus St. Iddaburg — Interactive Menu

A mobile-first, trilingual (🇨🇭 DE / 🇬🇧 EN / 🇫🇷 FR) digital menu for Gasthaus
St. Iddaburg, built with **React + TypeScript + Vite + Tailwind CSS + shadcn/ui**.

Guests can browse the full menu, switch language on the fly, pick dishes with
quantity steppers, and see a live order summary with the total in CHF —
ready to show to the staff when ordering.

## Features

- **Three languages** — German, English, French; every dish name, description
  and UI label is translated. Choice is remembered (localStorage) and the
  initial language follows the browser locale.
- **Full menu** from the printed menu cards: soups & salads, main courses,
  the complete "Auswahl feiner Cordon Bleus", fitness plates and side dishes,
  including the two Wurstsalat variants (plain / with mountain cheese & bread)
  as selectable options.
- **Smooth ordering UX** — tap `+` to add, steppers to adjust quantity,
  animated selection badges, a sticky bottom bar with item count and running
  total, and a bottom-sheet order summary (shadcn `Sheet`) with per-line
  totals, quantity editing and "clear all". The order also survives a page
  reload.
- **Dish images** — every dish has a hand-crafted SVG illustration so the menu
  renders beautifully offline with zero external requests. To use real photos,
  just drop a photo at `public/images/<item-id>.jpg` (e.g.
  `public/images/iddaburgschnitzel.jpg`) — it automatically replaces the
  illustration for that dish (see `src/data/menu.ts` for the item ids).
- **Mobile-first** responsive layout with a sticky category navigation
  (scroll-spy), safe-area padding, and a desktop grid view.

## Development

```bash
npm install
npm run dev       # start dev server
npm run build     # type-check + production build (output in dist/)
npm run preview   # serve the production build
```

## Project structure

```
src/
  data/menu.ts          # all menu items, prices, translations
  i18n.ts               # UI strings in EN/DE/FR
  store.tsx             # language + cart state (React context, localStorage)
  components/
    DishArt.tsx         # SVG food illustrations for every dish
    MenuItemCard.tsx    # dish card with badges, variants, qty stepper
    CartSheet.tsx       # sticky cart bar + order-summary bottom sheet
    QtyStepper.tsx      # reusable +/- quantity control
    ui/                 # shadcn/ui primitives (button, card, badge, sheet, …)
```
