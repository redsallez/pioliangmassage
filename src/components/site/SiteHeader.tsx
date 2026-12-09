import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

import logo from "@/assets/logo-pioliang.png.asset.json";
import { brand, mainNav, whatsappLink, type NavGroup } from "@/lib/site";

const cta =
  "inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const topItem =
  "inline-flex h-full items-center gap-1 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function GroupList({ group }: { group: NavGroup }) {
  return (
    <div>
      {group.title ? (
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          {group.title}
        </p>
      ) : null}
      <ul className={`grid gap-2.5 ${group.title ? "mt-4" : ""}`}>
        {group.items.map((item) => (
          <li key={item.label} className="cursor-default text-sm text-foreground">
            {item.label}
            {item.sub ? (
              <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                {item.sub.join(" · ")}
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteHeader() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!openMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    const onDown = (e: PointerEvent) => {
      if (e.target instanceof Node && !headerRef.current?.contains(e.target)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [openMenu]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#beranda" className="shrink-0" aria-label={brand.name}>
          <img src={logo.url} alt={brand.name} width={640} height={221} className="h-11 w-auto" />
        </a>

        <nav aria-label="Navigasi utama" className="hidden self-stretch lg:block">
          <ul className="flex h-full items-stretch gap-6 xl:gap-7">
            {mainNav.map((item) => {
              const groups = item.groups;
              if (!groups) {
                return (
                  <li key={item.label}>
                    <span
                      aria-current={item.current ? "page" : undefined}
                      className={`${topItem} cursor-default ${
                        item.current ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {item.label}
                    </span>
                  </li>
                );
              }
              const open = openMenu === item.label;
              const mega = groups.length > 1;
              return (
                <li
                  key={item.label}
                  className={mega ? "" : "relative"}
                  onMouseEnter={() => setOpenMenu(item.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenMenu(open ? null : item.label)}
                    className={`${topItem} ${open ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={`size-4 transition-transform ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  {open ? (
                    mega ? (
                      <div
                        role="group"
                        aria-label={item.label}
                        className="absolute inset-x-0 top-full border-b border-border bg-background shadow-soft"
                      >
                        <div
                          className={`mx-auto grid max-w-6xl gap-10 px-8 py-9 ${
                            groups.length > 3 ? "grid-cols-4" : "grid-cols-3"
                          }`}
                        >
                          {groups.map((g) => (
                            <GroupList key={g.title ?? item.label} group={g} />
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div
                        role="group"
                        aria-label={item.label}
                        className="absolute right-0 top-full w-52 rounded-b-2xl border border-t-0 border-border bg-background p-6 shadow-soft"
                      >
                        {groups.map((g) => (
                          <GroupList key={g.title ?? item.label} group={g} />
                        ))}
                      </div>
                    )
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className={`${cta} max-sm:hidden`}
          >
            Pesan Sekarang
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-secondary text-foreground lg:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          aria-label="Navigasi seluler"
          className="max-h-[calc(100dvh-8rem)] overflow-y-auto border-t border-border bg-background px-5 py-4 lg:hidden"
        >
          <ul className="grid">
            {mainNav.map((item) => {
              const groups = item.groups;
              if (!groups) {
                return (
                  <li key={item.label} className="border-b border-border">
                    <span className="block cursor-default px-1 py-3.5 text-sm font-medium text-foreground">
                      {item.label}
                    </span>
                  </li>
                );
              }
              const open = mobileSection === item.label;
              return (
                <li key={item.label} className="border-b border-border">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setMobileSection(open ? null : item.label)}
                    className="flex w-full items-center justify-between px-1 py-3.5 text-left text-sm font-medium text-foreground"
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={`size-4 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  {open ? (
                    <div className="grid gap-6 px-1 pb-5 pt-1">
                      {groups.map((g) => (
                        <GroupList key={g.title ?? item.label} group={g} />
                      ))}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className={`${cta} mt-4 w-full py-3`}
          >
            Pesan Sekarang
          </a>
        </nav>
      ) : null}
    </header>
  );
}
