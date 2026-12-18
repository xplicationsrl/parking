"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/site.config";

export interface NavItem {
  slug: string;
  name: string;
  short: string;
}

interface Props {
  solutions: NavItem[];
  industries: NavItem[];
  /** slug curent → slug în cealaltă limbă */
  slugMap: { solutions: Record<string, string>; industries: Record<string, string> };
}

type MenuKey = "solutions" | "products" | "industries";

export function Header({ solutions, industries, slugMap }: Props) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const other = locale === "ro" ? "en" : "ro";
  const pathname = usePathname();
  const params = useParams<{ slug?: string }>();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<MenuKey | null>(null);
  const pinned = useRef(false);
  const [mobile, setMobile] = useState(false);
  const [mobileSub, setMobileSub] = useState<MenuKey | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname, params.slug]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    const click = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(null);
    };
    window.addEventListener("keydown", key);
    window.addEventListener("mousedown", click);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("mousedown", click);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobile]);

  const enter = (k: MenuKey) => {
    clearTimeout(closeTimer.current);
    if (open !== k) pinned.current = false;
    setOpen(k);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  };

  const solid = scrolled || open !== null || mobile;

  // legătura către aceeași pagină în cealaltă limbă
  const kind = pathname === "/solutions/[slug]" ? "solutions" : pathname === "/industries/[slug]" ? "industries" : null;
  const otherSlug = kind && params.slug ? slugMap[kind][params.slug] : undefined;
  /* eslint-disable @typescript-eslint/no-explicit-any */
  const switchHref: any = kind ? (otherSlug ? { pathname, params: { slug: otherSlug } } : `/${kind}`) : pathname;

  const productLinks = [
    { href: { pathname: "/products", hash: "hardware" }, name: t("products.hardware"), short: t("products.hardwareShort") },
    { href: { pathname: "/products", hash: "software" }, name: t("products.software"), short: t("products.softwareShort") },
    { href: { pathname: "/platform" }, name: t("products.digital"), short: t("products.digitalShort") },
  ] as const;

  const trigger = (k: MenuKey, label: string) => (
    <button
      type="button"
      className="flex h-10 items-center gap-1 rounded-full px-3 text-[0.92rem] text-fg/85 transition-colors hover:text-fg aria-expanded:text-accent"
      aria-expanded={open === k}
      aria-controls={`mega-${k}`}
      onMouseEnter={() => enter(k)}
      onMouseLeave={leave}
      onClick={() => {
        // Meniul deschis prin hover rămâne deschis la click (clickul îl fixează);
        // se închide la click doar dacă a fost deschis tot prin click/tastatură.
        if (open === k && pinned.current) {
          setOpen(null);
        } else {
          pinned.current = true;
          setOpen(k);
        }
      }}
    >
      {label}
      <ChevronDown size={14} className={`transition-transform ${open === k ? "rotate-180" : ""}`} aria-hidden="true" />
    </button>
  );
  const plain = (href: "/" | "/platform" | "/about" | "/contact", label: string) => (
    <Link href={href} className="flex h-10 items-center rounded-full px-3 text-[0.92rem] text-fg/85 transition-colors hover:text-fg">
      {label}
    </Link>
  );

  const megaList = (items: NavItem[], base: "/solutions/[slug]" | "/industries/[slug]", cols: string) => (
    <ul className={`grid gap-x-10 gap-y-1 ${cols}`}>
      {items.map((s) => (
        <li key={s.slug}>
          <Link href={{ pathname: base, params: { slug: s.slug } }} className="group block rounded-lg py-2.5 pr-2">
            <span className="flex items-center gap-1.5 font-medium text-fg group-hover:text-accent">
              {s.name}
              <ArrowUpRight size={14} className="opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
            </span>
            <span className="mt-0.5 line-clamp-2 block text-[0.82rem] leading-snug text-muted">{s.short}</span>
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        solid ? "border-b border-white/10 bg-ink/92 backdrop-blur-md" : "border-b border-transparent bg-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-ink">
        {t("skip")}
      </a>
      <div className={`wrap flex items-center justify-between transition-[height] duration-300 ${scrolled ? "h-16" : "h-20"}`}>
        <Link href="/" aria-label={`${site.name} – ${t("home")}`} className="text-fg">
          <Logo />
        </Link>

        <nav aria-label={t("main")} className="hidden items-center xl:flex">
          {plain("/", t("home"))}
          {trigger("solutions", t("solutions.label"))}
          {trigger("products", t("products.label"))}
          {plain("/platform", t("platform"))}
          {trigger("industries", t("industries.label"))}
          {plain("/about", t("about"))}
          {plain("/contact", t("contact"))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={switchHref}
            locale={other}
            hrefLang={other}
            className="flex h-10 items-center rounded-full px-3 font-mono text-[0.78rem] tracking-widest text-muted hover:text-fg"
            aria-label={`${locale.toUpperCase()}/${other.toUpperCase()} – ${t("switchTo")}`}
          >
            <span className="text-fg">{locale.toUpperCase()}</span>
            <span className="mx-1.5 opacity-40">/</span>
            {other.toUpperCase()}
          </Link>
          <Link href="/contact" className="btn btn-primary hidden !min-h-10 !px-5 sm:inline-flex">
            {t("cta")}
          </Link>
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-full border border-white/15 xl:hidden"
            aria-expanded={mobile}
            aria-controls="mobile-nav"
            aria-label={mobile ? t("close") : t("open")}
            onClick={() => setMobile(!mobile)}
          >
            {mobile ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mega menu desktop */}
      {(["solutions", "products", "industries"] as MenuKey[]).map((k) => (
        <div
          key={k}
          id={`mega-${k}`}
          hidden={open !== k}
          onMouseEnter={() => enter(k)}
          onMouseLeave={leave}
          className="absolute inset-x-0 top-full hidden border-b border-white/10 bg-ink/97 backdrop-blur-md xl:block"
        >
          <div className="wrap grid grid-cols-[minmax(0,1fr)_minmax(0,3.2fr)] gap-12 py-10">
            <div>
              <p className="eyebrow">{t(`${k}.label`)}</p>
              <p className="mt-4 font-display text-2xl leading-tight">{t(`${k}.intro`)}</p>
              <Link href={k === "products" ? "/products" : `/${k}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
                {t(`${k}.all`)} <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
            {k === "solutions" && megaList(solutions, "/solutions/[slug]", "grid-cols-3")}
            {k === "industries" && megaList(industries, "/industries/[slug]", "grid-cols-3")}
            {k === "products" && (
              <ul className="grid grid-cols-3 gap-10">
                {productLinks.map((p) => (
                  <li key={p.name}>
                    <Link href={p.href} className="group block border-t border-white/15 pt-4">
                      <span className="flex items-center gap-1.5 font-display text-xl group-hover:text-accent">
                        {p.name} <ArrowUpRight size={16} aria-hidden="true" />
                      </span>
                      <span className="mt-2 block text-sm leading-relaxed text-muted">{p.short}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}

      {/* Meniu mobil */}
      <div id="mobile-nav" hidden={!mobile} className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-ink xl:hidden">
        <nav aria-label={t("main")} className="wrap flex flex-col pb-16 pt-4">
          <Link href="/" className="rule py-4 font-display text-2xl first:border-0">
            {t("home")}
          </Link>
          {(["solutions", "products", "industries"] as MenuKey[]).map((k) => (
            <div key={k} className="rule">
              <button
                type="button"
                className="flex w-full items-center justify-between py-4 text-left font-display text-2xl"
                aria-expanded={mobileSub === k}
                onClick={() => setMobileSub(mobileSub === k ? null : k)}
              >
                {t(`${k}.label`)}
                <ChevronDown size={20} className={`transition-transform ${mobileSub === k ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {mobileSub === k && (
                <ul className="pb-4">
                  <li>
                    <Link href={k === "products" ? "/products" : `/${k}`} className="block py-2 text-accent">
                      {t(`${k}.all`)}
                    </Link>
                  </li>
                  {k === "solutions" &&
                    solutions.map((s) => (
                      <li key={s.slug}>
                        <Link href={{ pathname: "/solutions/[slug]", params: { slug: s.slug } }} className="block py-2 text-fg/85">
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  {k === "industries" &&
                    industries.map((s) => (
                      <li key={s.slug}>
                        <Link href={{ pathname: "/industries/[slug]", params: { slug: s.slug } }} className="block py-2 text-fg/85">
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  {k === "products" &&
                    productLinks.map((p) => (
                      <li key={p.name}>
                        <Link href={p.href} className="block py-2 text-fg/85">
                          {p.name}
                        </Link>
                      </li>
                    ))}
                </ul>
              )}
            </div>
          ))}
          <Link href="/platform" className="rule py-4 font-display text-2xl">
            {t("platform")}
          </Link>
          <Link href="/about" className="rule py-4 font-display text-2xl">
            {t("about")}
          </Link>
          <Link href="/contact" className="rule py-4 font-display text-2xl">
            {t("contact")}
          </Link>
          <Link href="/contact" className="btn btn-primary mt-8">
            {t("cta")}
          </Link>
        </nav>
      </div>
    </header>
  );
}
