import { getTranslations, getLocale } from "next-intl/server";
import { Send, AtSign, Rss, Globe } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { resorts } from "@/data/resorts";
import { pick } from "@/lib/content";

const YEAR = 2026;

export async function Footer() {
  const locale = await getLocale();
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");

  const explore = [
    { href: "/resorts", label: nav("resorts") },
    { href: "/conditions", label: nav("conditions") },
    { href: "/compare", label: nav("compare") },
    { href: "/events", label: nav("events") },
    { href: "/plan", label: nav("plan") },
  ];

  return (
    <footer className="mt-24 border-t border-line bg-surface/60">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            {t("tagline")}
          </p>
          <div className="mt-6 flex gap-2">
            {[Send, AtSign, Rss, Globe].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-fg/5 text-muted transition hover:border-brand-400/40 hover:text-brand-300"
                aria-label="Social link"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-fg">{t("explore")}</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {explore.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-muted transition hover:text-fg"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-fg">{t("resorts")}</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {resorts.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/resorts/${r.slug}`}
                  className="text-muted transition hover:text-fg"
                >
                  {pick(r.name, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-fg">
            {t("newsletterTitle")}
          </h3>
          <p className="mt-4 text-sm text-muted">{t("newsletterText")}</p>
          <form className="mt-4 flex gap-2">
            <input
              type="email"
              placeholder={t("emailPlaceholder")}
              className="min-w-0 flex-1 rounded-full border border-line bg-fg/5 px-4 py-2 text-sm text-fg placeholder:text-subtle focus:border-brand-400/50 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-night-950 transition hover:bg-brand-400"
            >
              {t("subscribe")}
            </button>
          </form>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-xs text-subtle sm:flex-row">
          <p>
            © {YEAR} Skaoi. {t("rights")}
          </p>
          <p>{t("builtWith")}</p>
        </Container>
      </div>
    </footer>
  );
}
