import { ShoppingBasket, Trash2, UtensilsCrossed } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { DishArt } from "@/components/DishArt"
import { QtyStepper } from "@/components/QtyStepper"
import { ui } from "@/i18n"
import { cn, formatChf } from "@/lib/utils"
import { useApp } from "@/store"

export function CartBar() {
  const { lang, lines, totalCount, totalPrice, setQty, clear } = useApp()

  return (
    <Sheet>
      {/* Sticky bottom bar (mobile-first) */}
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 px-4 pb-4 pb-safe transition-transform duration-300",
          totalCount === 0 && "translate-y-32"
        )}
      >
        <div className="mx-auto max-w-3xl">
          <SheetTrigger asChild>
            <button className="flex w-full items-center justify-between gap-3 rounded-2xl bg-primary px-5 py-3.5 text-primary-foreground shadow-xl shadow-black/25 transition-transform active:scale-[0.98]">
              <span className="flex items-center gap-2.5 font-semibold">
                <span className="relative">
                  <ShoppingBasket className="h-5 w-5" />
                  <span
                    key={totalCount}
                    className="absolute -right-2.5 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1 text-[11px] font-bold animate-cart-pop"
                  >
                    {totalCount}
                  </span>
                </span>
                <span className="whitespace-nowrap pl-1.5">{ui.viewOrder[lang]}</span>
              </span>
              <span className="whitespace-nowrap text-lg font-bold tabular-nums">
                {formatChf(totalPrice)}
              </span>
            </button>
          </SheetTrigger>
        </div>
      </div>

      <SheetContent
        side="bottom"
        className="mx-auto flex max-h-[88dvh] w-full max-w-3xl flex-col p-0"
      >
        <SheetHeader className="border-b px-5 pb-4 pt-5">
          <SheetTitle className="flex items-center gap-2 font-serif text-xl">
            <ShoppingBasket className="h-5 w-5 text-primary" />
            {ui.yourOrder[lang]}
          </SheetTitle>
          <SheetDescription>{ui.orderSummarySub[lang]}</SheetDescription>
        </SheetHeader>

        {lines.length === 0 ? (
          <div className="flex flex-col items-center gap-3 px-6 py-14 text-center">
            <UtensilsCrossed className="h-10 w-10 text-muted-foreground/50" />
            <p className="font-serif text-lg font-semibold">
              {ui.emptyCartTitle[lang]}
            </p>
            <p className="max-w-xs text-sm text-muted-foreground">
              {ui.emptyCartText[lang]}
            </p>
            <SheetClose asChild>
              <Button variant="outline" className="mt-2 rounded-full">
                {ui.browseMenu[lang]}
              </Button>
            </SheetClose>
          </div>
        ) : (
          <>
            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-2">
              <ul className="divide-y">
                {lines.map((line) => (
                  <li key={line.key} className="flex items-center gap-3 py-3">
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border">
                      <DishArt
                        art={line.item.art}
                        uid={`cart-${line.key.replace(/[^a-z0-9-]/gi, "")}`}
                        className="h-full w-full"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">
                        {line.item.name[lang]}
                      </p>
                      {line.variant && (
                        <p className="truncate text-xs text-muted-foreground">
                          {line.variant.label[lang]}
                        </p>
                      )}
                      <p className="text-xs text-muted-foreground tabular-nums">
                        {formatChf(line.unitPrice)} {ui.each[lang]}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <span className="text-sm font-bold tabular-nums">
                        {formatChf(line.unitPrice * line.qty)}
                      </span>
                      <QtyStepper
                        size="sm"
                        qty={line.qty}
                        onAdd={() => setQty(line.key, line.qty + 1)}
                        onRemove={() => setQty(line.key, line.qty - 1)}
                        addLabel={ui.add[lang]}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t bg-secondary/50 px-5 py-4 pb-safe">
              <div className="mb-1 flex items-center justify-between text-sm text-muted-foreground">
                <span>
                  {totalCountLabel(lines.reduce((s, l) => s + l.qty, 0), lang)}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clear}
                  className="h-8 gap-1.5 rounded-full text-destructive hover:bg-destructive/10 hover:text-destructive"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {ui.clearAll[lang]}
                </Button>
              </div>
              <Separator className="mb-3" />
              <div className="flex items-center justify-between">
                <span className="font-serif text-lg font-semibold">
                  {ui.total[lang]}
                </span>
                <span className="text-2xl font-bold tabular-nums text-primary">
                  {formatChf(lines.reduce((s, l) => s + l.qty * l.unitPrice, 0))}
                </span>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}

function totalCountLabel(count: number, lang: "en" | "de" | "fr") {
  return `${count} ${count === 1 ? ui.item[lang] : ui.items[lang]}`
}
