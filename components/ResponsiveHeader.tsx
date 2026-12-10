"use client";

import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Timeline", href: "#timeline" },
  { label: "Contact", href: "#contact" },
];

export function ResponsiveHeader({ name }: { name: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="relative z-30 mx-auto max-w-6xl px-6 py-5 font-sans text-sm font-medium md:px-10 md:py-6">
      <div className="flex items-center justify-between">
        <a href="#main" className="underline-offset-4 hover:underline" onClick={() => setOpen(false)}>
          {name}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="underline-offset-4 hover:underline">
              {link.label}
            </a>
          ))}
          <ThemeToggle />
        </nav>

        <button
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((current) => !current)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 border border-line md:hidden"
        >
          <span className={`block h-px w-5 bg-ink transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`block h-px w-5 bg-ink transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile primary"
          className="absolute left-6 right-6 top-full border border-line bg-paper px-5 py-4 shadow-[0_12px_30px_rgba(0,0,0,0.10)] md:hidden"
        >
          <div className="grid grid-cols-2 gap-x-6 gap-y-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-3 underline-offset-4 last:border-b-0 hover:underline"
              >
                {link.label}
              </a>
            ))}
            <div className="col-span-2 mt-2 border-t border-line pt-3">
              <ThemeToggle />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
