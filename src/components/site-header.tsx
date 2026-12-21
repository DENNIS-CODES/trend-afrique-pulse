"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { localeMeta, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cn } from "@/lib/utils";

type Props = { locale: Locale; nav: Dictionary["nav"] };

export function SiteHeader({ locale, nav }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    { href: "#wall", label: nav.wall },
    { href: "#countries", label: nav.countries },
    { href: "#how", label: nav.how },
  ];
  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open ? "border-b border-border bg-background/90 backdrop-blur-md" : "bg-transparent",
      )}
    >
      <div className="container flex h-16 items-center justify-between gap-6">
        <a href={`/${locale}`} dir="ltr" lang="en" className="font-editorial text-xl tracking-tight">
          TrendWall
          <span className="ms-1.5 font-sans text-[10px] uppercase tracking-wider text-primary">
            by dennis@FAYDAfrica
          </span>
        </a>

        <nav aria-label={nav.label} className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LanguageSwitcher locale={locale} label={nav.language} />
          <a href="#waitlist" className={buttonVariants()}>
            {nav.cta}
          </a>
        </div>

        <button
          type="button"
          className="-me-2 p-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? nav.closeMenu : nav.openMenu}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </div>

      <div id="mobile-menu" hidden={!open} className="container pb-6 md:hidden">
        <nav aria-label={nav.label} className="flex flex-col">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={close} className="border-b border-border py-4 text-lg">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="mt-6 flex items-center justify-between">
          <LanguageSwitcher locale={locale} label={nav.language} />
          <a href="#waitlist" onClick={close} className={buttonVariants()}>
            {nav.cta}
          </a>
        </div>
      </div>
    </header>
  );
}

function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  return (
    <nav aria-label={label}>
      <ul className="flex items-center gap-1 text-sm">
        {locales.map((l) => (
          <li key={l}>
            {/* Plain <a>: switching locale changes <html lang/dir> and fonts, so take a full load. */}
            <a
              href={`/${l}`}
              hrefLang={l}
              lang={l}
              aria-current={l === locale ? "page" : undefined}
              className={cn(
                "inline-flex h-9 min-w-9 items-center justify-center rounded-full px-2.5 transition-colors",
                l === locale ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span aria-hidden>{localeMeta[l].short}</span>
              <span className="sr-only">{localeMeta[l].label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
