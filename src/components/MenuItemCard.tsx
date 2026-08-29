import { useState } from "react"
import { Flame, Leaf } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { DishImage } from "@/components/DishImage"
import { QtyStepper } from "@/components/QtyStepper"
import { ui } from "@/i18n"
import { formatChf, cn } from "@/lib/utils"
import { lineKey, useApp } from "@/store"
import type { MenuItem } from "@/data/menu"

export function MenuItemCard({ item, index }: { item: MenuItem; index: number }) {
  const { lang, cart, add, remove } = useApp()
  const [variantId, setVariantId] = useState(item.variants?.[0]?.id)

  const variant = item.variants?.find((v) => v.id === variantId)
  const price = variant?.price ?? item.price
  const qty = cart[lineKey(item.id, variant?.id)] ?? 0
  const totalQty = item.variants
    ? item.variants.reduce((s, v) => s + (cart[lineKey(item.id, v.id)] ?? 0), 0)
    : qty

  return (
    <article
      style={{ "--i": index % 9 } as React.CSSProperties}
      className={cn(
        "rise group overflow-hidden rounded-2xl border bg-card transition-[box-shadow,transform,border-color] duration-300",
        totalQty > 0
          ? "border-primary/70 shadow-[0_14px_30px_-18px_hsl(var(--primary)/0.55)]"
          : "hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-24px_hsl(160_22%_11%/0.45)]"
      )}
    >
      <div className="relative">
        <DishImage
          item={item}
          className="aspect-[4/3] sm:aspect-[16/10] transition-transform duration-500"
        />
        <div className="absolute left-3 top-3 z-20 flex flex-wrap gap-1.5">
          {item.tags?.includes("hit") && (
            <Badge className="gap-1 border-transparent bg-destructive text-destructive-foreground shadow-md">
              <Flame className="h-3 w-3" strokeWidth={2} />
              {ui.ourHit[lang]}
            </Badge>
          )}
          {item.tags?.includes("veg") && (
            <Badge className="gap-1 border-transparent bg-primary text-primary-foreground shadow-md">
              <Leaf className="h-3 w-3" strokeWidth={2} />
              {ui.vegetarian[lang]}
            </Badge>
          )}
          {item.tags?.includes("small") && (
            <Badge variant="secondary" className="shadow-md">
              {ui.smallPortion[lang]}
            </Badge>
          )}
        </div>
        {totalQty > 0 && (
          <div className="absolute right-3 top-3 z-20 flex h-7 min-w-7 items-center justify-center rounded-full bg-primary px-2 text-sm font-bold tabular-nums text-primary-foreground shadow-md animate-cart-pop">
            ×{totalQty}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2.5 p-4 sm:p-5">
        <div className="flex items-baseline">
          <h3 className="font-serif text-lg font-semibold leading-snug [text-wrap:balance]">
            {item.name[lang]}
          </h3>
          <span className="leader" aria-hidden="true" />
          <span className="shrink-0 font-semibold tabular-nums">
            {formatChf(price)}
          </span>
        </div>

        {item.description && (
          <p className="text-sm leading-relaxed text-muted-foreground">
            {item.description[lang]}
          </p>
        )}

        {item.variants && (
          <div className="flex flex-wrap gap-1.5" role="radiogroup">
            {item.variants.map((v) => (
              <button
                key={v.id}
                role="radio"
                aria-checked={v.id === variantId}
                onClick={() => setVariantId(v.id)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97]",
                  v.id === variantId
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-input bg-transparent text-muted-foreground hover:border-primary/40 hover:text-foreground"
                )}
              >
                {v.label[lang]} · {formatChf(v.price)}
                {(cart[lineKey(item.id, v.id)] ?? 0) > 0 && (
                  <span className="ml-1 font-bold tabular-nums">
                    ×{cart[lineKey(item.id, v.id)]}
                  </span>
                )}
              </button>
            ))}
          </div>
        )}

        <div className="mt-1 flex items-center justify-end">
          <QtyStepper
            qty={qty}
            onAdd={() => add(item.id, variant?.id)}
            onRemove={() => remove(item.id, variant?.id)}
            addLabel={ui.add[lang]}
          />
        </div>
      </div>
    </article>
  )
}

/** Compact row for side dishes — a divided list, not a card grid. */
export function SideRow({ item, index }: { item: MenuItem; index: number }) {
  const { lang, cart, add, remove } = useApp()
  const qty = cart[lineKey(item.id)] ?? 0

  return (
    <div
      style={{ "--i": index } as React.CSSProperties}
      className="rise flex items-center gap-4 py-3.5"
    >
      <DishImage
        item={item}
        uid="side"
        className="h-16 w-16 shrink-0 rounded-xl border sm:h-20 sm:w-20"
      />
      <div className="flex min-w-0 flex-1 items-baseline">
        <span className="truncate font-serif text-base font-semibold sm:text-lg">
          {item.name[lang]}
        </span>
        <span className="leader" aria-hidden="true" />
        <span className="shrink-0 font-semibold tabular-nums">
          {formatChf(item.price)}
        </span>
      </div>
      <QtyStepper
        size="sm"
        compact
        qty={qty}
        onAdd={() => add(item.id)}
        onRemove={() => remove(item.id)}
        addLabel={ui.add[lang]}
      />
    </div>
  )
}
