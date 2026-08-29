import { useState } from "react"
import { Flame, Leaf } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { DishArt } from "@/components/DishArt"
import { QtyStepper } from "@/components/QtyStepper"
import { ui } from "@/i18n"
import { formatChf, cn } from "@/lib/utils"
import { lineKey, useApp } from "@/store"
import type { MenuItem } from "@/data/menu"

export function MenuItemCard({ item }: { item: MenuItem }) {
  const { lang, cart, add, remove } = useApp()
  const [variantId, setVariantId] = useState(item.variants?.[0]?.id)
  const [photoOk, setPhotoOk] = useState(true)

  const variant = item.variants?.find((v) => v.id === variantId)
  const price = variant?.price ?? item.price
  const qty = cart[lineKey(item.id, variant?.id)] ?? 0
  const totalQty = item.variants
    ? item.variants.reduce((s, v) => s + (cart[lineKey(item.id, v.id)] ?? 0), 0)
    : qty

  return (
    <Card
      className={cn(
        "overflow-hidden transition-shadow duration-300",
        totalQty > 0 ? "ring-2 ring-primary shadow-lg" : "hover:shadow-md"
      )}
    >
      <div className="relative aspect-[4/3] sm:aspect-[16/9] overflow-hidden bg-secondary">
        {/* Real photo wins if present in /public/images/<id>.jpg */}
        {photoOk && (
          <img
            src={`/images/${item.id}.jpg`}
            alt=""
            loading="lazy"
            onError={() => setPhotoOk(false)}
            className="absolute inset-0 z-10 h-full w-full object-cover"
          />
        )}
        <DishArt art={item.art} className="h-full w-full" />
        <div className="absolute left-2.5 top-2.5 z-20 flex flex-wrap gap-1.5">
          {item.tags?.includes("hit") && (
            <Badge className="bg-destructive text-destructive-foreground shadow-md">
              <Flame className="mr-1 h-3 w-3" />
              {ui.ourHit[lang]}
            </Badge>
          )}
          {item.tags?.includes("veg") && (
            <Badge variant="accent" className="shadow-md">
              <Leaf className="mr-1 h-3 w-3" />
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
          <div className="absolute right-2.5 top-2.5 z-20 flex h-7 min-w-7 items-center justify-center rounded-full bg-primary px-2 text-sm font-bold text-primary-foreground shadow-md animate-cart-pop">
            ×{totalQty}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2.5 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-lg font-semibold leading-snug">
            {item.name[lang]}
          </h3>
          <div className="shrink-0 whitespace-nowrap rounded-lg bg-secondary px-2.5 py-1 text-sm font-bold tabular-nums">
            {formatChf(price)}
          </div>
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
                  "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                  v.id === variantId
                    ? "border-primary bg-primary text-primary-foreground shadow"
                    : "border-input bg-card text-muted-foreground hover:bg-secondary"
                )}
              >
                {v.label[lang]} · {formatChf(v.price)}
                {(cart[lineKey(item.id, v.id)] ?? 0) > 0 && (
                  <span className="ml-1 font-bold">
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
    </Card>
  )
}
