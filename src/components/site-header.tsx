import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { navItems } from "./site-nav";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-5xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 sm:px-8">
        <Link to="/" className="min-w-0 truncate text-xl font-medium italic" onClick={() => setOpen(false)}>
          Chiamaka Onuegbu
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className="eyebrow text-primary-foreground/80 transition-colors hover:text-primary-foreground data-[status=active]:text-highlight-soft"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="eyebrow inline-flex shrink-0 items-center gap-2 text-primary-foreground lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-primary-foreground/20 lg:hidden">
          <ol className="mx-auto max-w-5xl px-5 py-2 sm:px-8">
            {navItems.map((item, i) => (
              <li key={item.to} className="border-b border-primary-foreground/20 last:border-b-0">
                <Link
                  to={item.to}
                  activeOptions={{ exact: true }}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-3 text-xl data-[status=active]:text-highlight-soft"
                >
                  <span className="eyebrow w-6 text-highlight-soft">{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      ) : null}
    </header>
  );
}
