import { Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function QtyStepper({
  qty,
  onAdd,
  onRemove,
  addLabel,
  size = "md",
  compact = false,
}: {
  qty: number
  onAdd: () => void
  onRemove: () => void
  addLabel: string
  size?: "md" | "sm"
  /** Icon-only add button — for tight rows like the sides list. */
  compact?: boolean
}) {
  const h = size === "md" ? "h-10" : "h-8"
  if (qty === 0) {
    if (compact) {
      return (
        <Button
          onClick={onAdd}
          size="icon"
          className="h-9 w-9 rounded-full"
          aria-label={addLabel}
        >
          <Plus />
        </Button>
      )
    }
    return (
      <Button
        onClick={onAdd}
        size={size === "md" ? "default" : "sm"}
        className={cn("rounded-full px-4 font-semibold", h)}
        aria-label={addLabel}
      >
        <Plus />
        {addLabel}
      </Button>
    )
  }
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full bg-primary text-primary-foreground shadow",
        h
      )}
    >
      <button
        onClick={onRemove}
        className={cn(
          "flex items-center justify-center rounded-full transition-transform active:scale-90 hover:bg-white/15",
          size === "md" ? "h-10 w-10" : "h-8 w-8"
        )}
        aria-label="−1"
      >
        <Minus className={size === "md" ? "h-4 w-4" : "h-3.5 w-3.5"} />
      </button>
      <span
        className={cn(
          "min-w-7 text-center font-bold tabular-nums",
          size === "md" ? "text-base" : "text-sm"
        )}
        aria-live="polite"
      >
        {qty}
      </span>
      <button
        onClick={onAdd}
        className={cn(
          "flex items-center justify-center rounded-full transition-transform active:scale-90 hover:bg-white/15",
          size === "md" ? "h-10 w-10" : "h-8 w-8"
        )}
        aria-label="+1"
      >
        <Plus className={size === "md" ? "h-4 w-4" : "h-3.5 w-3.5"} />
      </button>
    </div>
  )
}
