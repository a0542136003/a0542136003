import { useEffect, useRef, useState } from "react"
import { Info } from "lucide-react"
import { CartBar } from "@/components/CartSheet"
import { MenuItemCard } from "@/components/MenuItemCard"
import { categories, menuItems } from "@/data/menu"
import { LANGS, ui, type Lang } from "@/i18n"
import { cn } from "@/lib/utils"
import { useApp } from "@/store"

function LanguageSwitcher() {
  const { lang, setLang } = useApp()
  return (
    <div
      className="flex items-center gap-0.5 rounded-full border bg-card p-0.5 shadow-sm"
      role="radiogroup"
      aria-label={ui.language[lang]}
    >
      {LANGS.map((l) => (
        <button
          key={l.code}
          role="radio"
          aria-checked={lang === l.code}
          onClick={() => setLang(l.code as Lang)}
          className={cn(
            "flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-semibold uppercase transition-colors",
            lang === l.code
              ? "bg-primary text-primary-foreground shadow"
              : "text-muted-foreground hover:bg-secondary"
          )}
          title={l.label}
        >
          <span aria-hidden="true">{l.flag}</span>
          {l.code}
        </button>
      ))}
    </div>
  )
}

function GasthausMark() {
  return (
    <svg viewBox="0 0 48 48" className="h-10 w-10 sm:h-12 sm:w-12" aria-hidden="true">
      <circle cx="24" cy="24" r="23" fill="hsl(13 58% 34%)" />
      <path d="M24 9l13 10v19h-8V26h-10v12h-8V19z" fill="hsl(40 45% 96%)" />
      <rect x="21" y="14" width="6" height="5" rx="1" fill="hsl(13 58% 34%)" />
    </svg>
  )
}

function Header() {
  const { lang } = useApp()
  return (
    <header className="border-b bg-card/80 backdrop-blur-sm">
      <div className="container flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <GasthausMark />
          <div>
            <h1 className="font-serif text-2xl font-bold leading-tight sm:text-3xl">
              {ui.restaurantName[lang]}
            </h1>
            <p className="text-xs text-muted-foreground sm:text-sm">
              {ui.tagline[lang]}
            </p>
          </div>
        </div>
        <LanguageSwitcher />
      </div>
    </header>
  )
}

function CategoryNav({ active }: { active: string }) {
  const { lang } = useApp()
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = navRef.current?.querySelector<HTMLElement>(
      `[data-cat="${active}"]`
    )
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })
  }, [active])

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur-md"
    >
      <div className="container flex gap-2 overflow-x-auto py-2.5 scrollbar-none">
        {categories.map((cat) => (
          <a
            key={cat.id}
            data-cat={cat.id}
            href={`#${cat.id}`}
            className={cn(
              "shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              active === cat.id
                ? "border-primary bg-primary text-primary-foreground shadow"
                : "border-input bg-card text-muted-foreground hover:bg-secondary"
            )}
          >
            {cat.label[lang]}
          </a>
        ))}
      </div>
    </nav>
  )
}

function MenuSections() {
  const { lang } = useApp()
  return (
    <main className="container flex flex-col gap-10 pb-40 pt-6">
      {categories.map((cat) => {
        const items = menuItems.filter((i) => i.category === cat.id)
        return (
          <section key={cat.id} id={cat.id} className="scroll-mt-20" data-section>
            <div className="mb-4 flex items-end justify-between gap-3">
              <h2 className="font-serif text-2xl font-bold sm:text-3xl">
                {cat.label[lang]}
              </h2>
              <span className="mb-1 shrink-0 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {items.length} {items.length === 1 ? ui.item[lang] : ui.items[lang]}
              </span>
            </div>
            {cat.noteKey && (
              <p className="mb-4 flex items-start gap-2 rounded-xl border border-accent/30 bg-accent/10 px-3.5 py-2.5 text-sm text-accent-foreground/90 text-foreground/80">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                {ui[cat.noteKey][lang]}
              </p>
            )}
            <div
              className={cn(
                "grid gap-4",
                cat.id === "sides"
                  ? "grid-cols-2 lg:grid-cols-4"
                  : "sm:grid-cols-2 lg:grid-cols-3"
              )}
            >
              {items.map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        )
      })}

      <footer className="mt-4 rounded-2xl border bg-card px-5 py-6 text-center">
        <p className="font-serif text-lg font-semibold">{ui.bonAppetit[lang]}</p>
        <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-muted-foreground">
          {ui.allergenNote[lang]}
        </p>
      </footer>
    </main>
  )
}

export default function App() {
  const [active, setActive] = useState(categories[0].id as string)

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-section]")
    )
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: [0, 0.2, 0.5] }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-dvh">
      <Header />
      <CategoryNav active={active} />
      <MenuSections />
      <CartBar />
    </div>
  )
}
