import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import { itemById, type MenuItem, type MenuVariant } from "@/data/menu"
import type { Lang } from "@/i18n"

export interface CartLine {
  key: string
  item: MenuItem
  variant?: MenuVariant
  qty: number
  unitPrice: number
}

interface AppState {
  lang: Lang
  setLang: (l: Lang) => void
  cart: Record<string, number>
  add: (itemId: string, variantId?: string) => void
  remove: (itemId: string, variantId?: string) => void
  setQty: (key: string, qty: number) => void
  clear: () => void
  lines: CartLine[]
  totalCount: number
  totalPrice: number
}

const Ctx = createContext<AppState | null>(null)

export const lineKey = (itemId: string, variantId?: string) =>
  variantId ? `${itemId}::${variantId}` : itemId

function parseKey(key: string): { item: MenuItem; variant?: MenuVariant } | null {
  const [itemId, variantId] = key.split("::")
  const item = itemById.get(itemId)
  if (!item) return null
  const variant = variantId
    ? item.variants?.find((v) => v.id === variantId)
    : undefined
  if (variantId && !variant) return null
  return { item, variant }
}

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const stored = load<string>("iddaburg-lang", "")
    if (stored === "en" || stored === "de" || stored === "fr") return stored
    const nav = typeof navigator !== "undefined" ? navigator.language : "de"
    if (nav.startsWith("fr")) return "fr"
    if (nav.startsWith("en")) return "en"
    return "de"
  })
  const [cart, setCart] = useState<Record<string, number>>(() =>
    load("iddaburg-cart", {})
  )

  useEffect(() => {
    try {
      localStorage.setItem("iddaburg-lang", JSON.stringify(lang))
    } catch {
      /* private mode */
    }
  }, [lang])

  useEffect(() => {
    try {
      localStorage.setItem("iddaburg-cart", JSON.stringify(cart))
    } catch {
      /* private mode */
    }
  }, [cart])

  const setLang = useCallback((l: Lang) => setLangState(l), [])

  const add = useCallback((itemId: string, variantId?: string) => {
    const key = lineKey(itemId, variantId)
    setCart((c) => ({ ...c, [key]: Math.min((c[key] ?? 0) + 1, 99) }))
  }, [])

  const remove = useCallback((itemId: string, variantId?: string) => {
    const key = lineKey(itemId, variantId)
    setCart((c) => {
      const qty = (c[key] ?? 0) - 1
      const next = { ...c }
      if (qty <= 0) delete next[key]
      else next[key] = qty
      return next
    })
  }, [])

  const setQty = useCallback((key: string, qty: number) => {
    setCart((c) => {
      const next = { ...c }
      if (qty <= 0) delete next[key]
      else next[key] = Math.min(qty, 99)
      return next
    })
  }, [])

  const clear = useCallback(() => setCart({}), [])

  const lines = useMemo<CartLine[]>(() => {
    const result: CartLine[] = []
    for (const [key, qty] of Object.entries(cart)) {
      const parsed = parseKey(key)
      if (!parsed || qty <= 0) continue
      const unitPrice = parsed.variant?.price ?? parsed.item.price
      result.push({ key, item: parsed.item, variant: parsed.variant, qty, unitPrice })
    }
    return result
  }, [cart])

  const totalCount = useMemo(
    () => lines.reduce((s, l) => s + l.qty, 0),
    [lines]
  )
  const totalPrice = useMemo(
    () => lines.reduce((s, l) => s + l.qty * l.unitPrice, 0),
    [lines]
  )

  const value = useMemo(
    () => ({
      lang,
      setLang,
      cart,
      add,
      remove,
      setQty,
      clear,
      lines,
      totalCount,
      totalPrice,
    }),
    [lang, setLang, cart, add, remove, setQty, clear, lines, totalCount, totalPrice]
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useApp() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useApp must be used inside AppProvider")
  return ctx
}
