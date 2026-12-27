"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Container from "@/components/Container";
import { site } from "@/lib/site";

const navItems = [
  { href: "/", label: "Inicio" },
  { href: "/projects", label: "Proyectos" },
  { href: "/about", label: "Sobre mí" },
  { href: "/contact", label: "Contacto" },
  { href: "/stack", label: "Stack" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function isActive(href: string) {
    return href === "/"
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur">
      <Container>
        <nav className="flex h-14 items-center justify-between gap-4" aria-label="Principal">
          <Link href="/" className="shrink-0 font-semibold tracking-tight">
            Sergio Cáceres
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={[
                    "rounded-lg px-3 py-2 text-sm transition",
                    "text-white/80 hover:bg-white/10 hover:text-white",
                    isActive(item.href) ? "bg-white/15 text-white" : "",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2 md:flex">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/15 px-3 py-2 text-sm text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              LinkedIn
            </a>

            <a
              href={site.cvPath}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/15 px-3 py-2 text-sm font-medium text-white/90 transition hover:bg-white/10 hover:text-white"
            >
              CV
            </a>
          </div>

          <button
            type="button"
            className="rounded-lg border border-white/15 px-3 py-2 text-sm text-white/90 transition hover:bg-white/10 md:hidden"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? "Cerrar" : "Menú"}
          </button>
        </nav>

        {isMenuOpen ? (
          <div id="mobile-navigation" className="border-t border-white/10 py-4 md:hidden">
            <ul className="grid gap-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    onClick={() => setIsMenuOpen(false)}
                    className={[
                      "block rounded-lg px-3 py-2 text-sm transition",
                      "text-white/80 hover:bg-white/10 hover:text-white",
                      isActive(item.href) ? "bg-white/15 text-white" : "",
                    ].join(" ")}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex gap-2">
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-white/15 px-3 py-2 text-sm text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href={site.cvPath}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-white/15 px-3 py-2 text-sm font-medium text-white/90 transition hover:bg-white/10 hover:text-white"
              >
                CV
              </a>
            </div>
          </div>
        ) : null}
      </Container>
    </header>
  );
}
