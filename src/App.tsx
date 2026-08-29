import { useEffect, useRef, useState } from "react"
import { Info } from "lucide-react"
import { CartBar } from "@/components/CartSheet"
import { MenuItemCard, SideRow } from "@/components/MenuItemCard"
import { Separator } from "@/components/ui/separator"
import { categories, menuItems } from "@/data/menu"
import { LANGS, ui, type Lang } from "@/i18n"
import { cn } from "@/lib/utils"
import { useApp } from "@/store"

function LanguageSwitcher() {
  const { lang, setLang } = useApp()
  return (
    <div
      className="inline-flex items-center rounded-full border border-primary/25 bg-card p-1"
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
            "rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest transition-colors active:scale-[0.96]",
            lang === l.code
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
          title={l.label}
        >
          {l.code}
        </button>
      ))}
    </div>
  )
}

function GasthausMark() {
  return (
    <svg
      viewBox="0 0 44 44"
      className="h-11 w-11 shrink-0 sm:h-14 sm:w-14"
      aria-hidden="true"
    >
      <rect x="1.5" y="1.5" width="41" height="41" rx="10" fill="none" stroke="hsl(155 32% 22%)" strokeWidth="1.5" />
      <path d="M22 9l13 10v16h-8V24H17v11H9V19z" fill="hsl(155 32% 22%)" />
      <rect x="19" y="13" width="6" height="4.5" rx="0.75" fill="hsl(50 36% 96%)" />
    </svg>
  )
}

function Header() {
  const { lang } = useApp()
  return (
    <header className="border-b-2 border-double border-primary/30">
      <div className="container pb-6 pt-7 sm:pb-9 sm:pt-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-start gap-4">
            <GasthausMark />
            <div>
              <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-primary sm:text-xs">
                Gasthaus
              </p>
              <h1 className="font-serif text-4xl font-semibold italic leading-none tracking-tight sm:text-6xl">
                St. Iddaburg
              </h1>
              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-muted-foreground">
                {ui.tagline[lang]}
              </p>
            </div>
          </div>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  )
}

function CategoryNav({ active }: { active: string }) {
  const { lang } = useApp()
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = navRef.current?.querySelector<HTMLElement>(`[data-cat="${active}"]`)
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })
  }, [active])

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur-md"
    >
      <div className="container flex gap-1.5 overflow-x-auto py-2.5 scrollbar-none">
        {categories.map((cat) => (
          <a
            key={cat.id}
            data-cat={cat.id}
            href={`#${cat.id}`}
            className={cn(
              "shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors active:scale-[0.97]",
              active === cat.id
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            {cat.label[lang]}
          </a>
        ))}
      </div>
    </nav>
  )
}

function SectionHeading({
  title,
  count,
}: {
  title: string
  count: number
}) {
  return (
    <div className="mb-5 flex items-baseline gap-4">
      <h2 className="shrink-0 font-serif text-2xl font-semibold italic tracking-tight sm:text-3xl">
        {title}
      </h2>
      <Separator className="flex-1 translate-y-[-0.35em] self-end bg-primary/25" />
      <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground tabular-nums">
        {count}
      </span>
    </div>
  )
}

function MenuSections() {
  const { lang } = useApp()
  return (
    <main className="container flex flex-col gap-12 pb-44 pt-8 sm:gap-16">
      {categories.map((cat) => {
        const items = menuItems.filter((i) => i.category === cat.id)
        return (
          <section key={cat.id} id={cat.id} className="scroll-mt-16" data-section>
            <SectionHeading title={cat.label[lang]} count={items.length} />
            {cat.noteKey && (
              <p className="mb-5 flex max-w-2xl items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
                {ui[cat.noteKey][lang]}
              </p>
            )}
            {cat.id === "sides" ? (
              <div className="max-w-2xl divide-y divide-border border-y">
                {items.map((item, i) => (
                  <SideRow key={item.id} item={item} index={i} />
                ))}
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {items.map((item, i) => (
                  <MenuItemCard key={item.id} item={item} index={i} />
                ))}
              </div>
            )}
          </section>
        )
      })}

      <footer className="border-t-2 border-double border-primary/30 pt-8 text-center">
        <p className="font-serif text-lg font-semibold italic">
          {ui.bonAppetit[lang]}
        </p>
        <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-muted-foreground">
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
    <div className="mx-auto min-h-[100dvh] max-w-[1400px]">
      <Header />
      <CategoryNav active={active} />
      <MenuSections />
      <CartBar />
    </div>
  )
}
