"use client";

import { useCallback, useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { ThemeToggle } from "@/components/theme-toggle";

function sectionId(href: string) {
  return href.replace(/^#/, "");
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const updateScrollSpy = useCallback(() => {
    const headerReserve = 96;
    let current: string | null = null;
    for (const item of nav) {
      const id = sectionId(item.href);
      const el = document.getElementById(id);
      if (!el) continue;
      const top = el.getBoundingClientRect().top;
      if (top <= headerReserve) {
        current = id;
      }
    }
    setActiveSlug(current);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      updateScrollSpy();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [updateScrollSpy]);

  const [first, ...rest] = site.name.split(" ");
  const restName = rest.join(" ");

  const bar = scrolled
    ? "border-b border-line bg-canvas shadow-[0_8px_30px_var(--header-shadow)] backdrop-blur-xl"
    : "border-b border-[color:var(--header-border-top)] bg-gradient-to-b from-canvas-header to-transparent";

  const ghostBtn =
    "rounded-xl border border-[color:var(--btn-ghost-border)] bg-[color:var(--btn-ghost-bg)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--btn-ghost-text)] transition-colors hover:bg-[color:var(--btn-ghost-hover)]";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,border-color,backdrop-filter] duration-300 ${bar}`}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-3 sm:h-[4.25rem] sm:flex-row sm:items-center sm:justify-between sm:gap-0 sm:px-10 sm:py-0">
        <div className="flex h-10 items-center justify-between sm:h-auto sm:justify-start">
          <a
            href="#top"
            className="group flex min-w-0 items-baseline gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <span className="truncate text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-accent sm:max-w-none sm:text-xl">
              {first}
            </span>
            {restName ? (
              <span className="hidden shrink-0 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-label sm:inline">
                {restName}
              </span>
            ) : null}
          </a>
          <div className="flex items-center gap-2 sm:hidden">
            <ThemeToggle />
            <a
              href="#contact"
              className={`${ghostBtn} sm:text-[0.7rem]`}
            >
              Let’s talk
            </a>
          </div>
        </div>

        <nav
          className="-mx-6 flex gap-1 overflow-x-auto px-6 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex sm:items-center sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden"
          aria-label="Primary"
        >
          {nav.map((item) => {
            const slug = sectionId(item.href);
            const isActive = activeSlug === slug;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`shrink-0 rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-wide transition-colors first:ml-0 sm:px-3.5 sm:text-sm ${
                  isActive
                    ? "nav-pill-active"
                    : "text-nav-inactive hover:text-nav-hover"
                } focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          <ThemeToggle />
          <a href="#contact" className={`${ghostBtn} sm:text-[0.7rem]`}>
            Let’s talk
          </a>
        </div>
      </div>
    </header>
  );
}
