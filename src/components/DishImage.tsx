import { useState } from "react"
import { DishArt } from "@/components/DishArt"
import { cn } from "@/lib/utils"
import type { MenuItem } from "@/data/menu"

/**
 * Layered dish image: the SVG illustration always renders underneath and a
 * real photo fades in on top once one of the candidates loads. Candidate
 * order: local override (/images/<id>.jpg) → remote photo sources. Each
 * failure advances to the next candidate; when all fail the illustration
 * simply stays — never a broken image, never a layout shift.
 */
export function DishImage({
  item,
  uid,
  className,
}: {
  item: MenuItem
  uid?: string
  className?: string
}) {
  const candidates = [`/images/${item.id}.jpg`, ...(item.photos ?? [])]
  const [idx, setIdx] = useState(0)
  const [loaded, setLoaded] = useState(false)

  return (
    <div className={cn("relative overflow-hidden bg-secondary", className)}>
      <DishArt art={item.art} uid={uid} className="absolute inset-0 h-full w-full" />
      {idx < candidates.length && (
        <img
          key={candidates[idx]}
          src={candidates[idx]}
          alt=""
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => {
            setLoaded(false)
            setIdx((i) => i + 1)
          }}
          className={cn(
            "fade-in-img absolute inset-0 z-10 h-full w-full object-cover",
            loaded && "is-loaded"
          )}
        />
      )}
    </div>
  )
}
