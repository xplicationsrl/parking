import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/site.config";
import type { NavItem } from "./Header";

export async function Footer({ solutions, industries }: { solutions: NavItem[]; industries: NavItem[] }) {
  const t = await getTranslations("footer");
  const n = await getTranslations("nav");
  const year = new Date().getFullYear();
  const company = [
    ["/about", n("about")],
    ["/projects", t("projects")],
    ["/service", t("service")],
    ["/documentation", t("documentation")],
    ["/contact", n("contact")],
  ] as const;
  return (
    <footer className="border-t border-white/10 bg-ink">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 xl:grid-cols-[1.3fr_1.4fr_1.4fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">{t("tagline")}</p>
          {(site.email || site.phone) && (
            <p className="mt-5 text-sm">
              {site.email && (
                <a className="block hover:text-accent" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              )}
              {site.phone && (
                <a className="block hover:text-accent" href={`tel:${site.phone.replace(/\s/g, "")}`}>
                  {site.phone}
                </a>
              )}
            </p>
          )}
          <Link href="/contact" className="btn btn-ghost mt-7">
            {n("cta")}
          </Link>
        </div>
        <nav aria-label={n("solutions.label")}>
          <h2 className="eyebrow">{n("solutions.label")}</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {solutions.map((s) => (
              <li key={s.slug}>
                <Link href={{ pathname: "/solutions/[slug]", params: { slug: s.slug } }} className="text-fg/80 hover:text-accent">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={n("industries.label")}>
          <h2 className="eyebrow">{n("industries.label")}</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {industries.map((s) => (
              <li key={s.slug}>
                <Link href={{ pathname: "/industries/[slug]", params: { slug: s.slug } }} className="text-fg/80 hover:text-accent">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t("company")}>
          <h2 className="eyebrow">{t("company")}</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            <li>
              <Link href="/products" className="text-fg/80 hover:text-accent">
                {n("products.label")}
              </Link>
            </li>
            <li>
              <Link href="/platform" className="text-fg/80 hover:text-accent">
                {n("platform")}
              </Link>
            </li>
            {company.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-fg/80 hover:text-accent">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="wrap flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {site.legalName || site.name}. {t("rights")}
        </p>
        <p className="flex gap-6">
          <Link href="/privacy" className="hover:text-fg">
            {t("privacy")}
          </Link>
          <Link href="/cookies" className="hover:text-fg">
            {t("cookies")}
          </Link>
        </p>
      </div>
    </footer>
  );
}
