"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  ["/", "Work"],
  ["/fixcars", "FixCars.ai"],
  ["/experience", "Experience"],
  ["/about", "About"],
];

function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {}
}

export function Header() {
  const path = usePathname();
  return (
    <header className="flex flex-wrap items-center gap-x-3 border-b border-rule py-2 lg:py-5 text-[15px]">
      <nav aria-label="Main" className="flex flex-wrap gap-x-3 sm:gap-x-6">
        {LINKS.map(([href, label]) => {
          const active = path === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`tap max-lg:min-w-11 ${active ? "" : "text-muted hover:text-ink"}`}
            >
              <span className={`border-b py-1.5 ${active ? "border-accent" : "border-transparent"}`}>{label}</span>
            </Link>
          );
        })}
      </nav>
      <button type="button" onClick={toggleTheme} className="tap ml-auto cursor-pointer justify-end py-1.5 max-lg:min-w-11 text-muted hover:text-ink">
        <span className="dark:hidden">Dark<span className="sr-only sm:not-sr-only"> mode</span></span>
        <span className="hidden dark:inline">Light<span className="sr-only sm:not-sr-only"> mode</span></span>
      </button>
    </header>
  );
}
