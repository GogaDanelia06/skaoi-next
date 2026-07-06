"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";

const links: { href: string; key: string; exact?: boolean }[] = [
  { href: "/", key: "home", exact: true },
  { href: "/resorts", key: "resorts" },
  { href: "/conditions", key: "conditions" },
  { href: "/compare", key: "compare" },
  { href: "/events", key: "events" },
];

export function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "glass-strong shadow-lg shadow-black/30"
          : "bg-gradient-to-b from-bg/70 to-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="Skaoi home" className="shrink-0">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                isActive(l.href, l.exact)
                  ? "text-fg"
                  : "text-muted hover:bg-fg/5 hover:text-fg",
              )}
            >
              {t(l.key)}
              {isActive(l.href, l.exact) && (
                <span className="absolute inset-x-3.5 -bottom-px h-0.5 rounded-full bg-brand-400" />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <LanguageSwitcher />
          <Button href="/plan" size="sm">
            {t("plan")}
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-fg transition hover:bg-fg/10 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-line lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "rounded-xl px-4 py-3 text-base font-medium transition-colors",
                  isActive(l.href, l.exact)
                    ? "bg-fg/10 text-fg"
                    : "text-muted hover:bg-fg/5 hover:text-fg",
                )}
              >
                {t(l.key)}
              </Link>
            ))}
            <div className="mt-3 flex items-center justify-between gap-3 px-1">
              <ThemeToggle />
              <LanguageSwitcher />
              <Button href="/plan" size="sm" className="flex-1">
                {t("plan")}
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
