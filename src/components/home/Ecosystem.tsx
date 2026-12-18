import { useTranslations } from "next-intl";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/ui/Reveal";
import { HardwareViewer } from "./HardwareViewer";
import { LiveDashboard } from "./LiveDashboard";
import { PhoneMock } from "./PhoneMock";

/** Cele trei componente ale ecosistemului: hardware, software de management, servicii digitale. */
export function Ecosystem({ intro = true, links = true }: { intro?: boolean; links?: boolean }) {
  const t = useTranslations("ecosystem");
  const softwareFeatures = t.raw("software.features") as string[];
  const digitalFeatures = t.raw("digital.features") as { title: string; text: string }[];
  const hardwareList = t.raw("hardware.list") as string[];
  return (
    <>
      {intro && (
        <section className="paper pb-10 pt-24 lg:pt-36" aria-labelledby="eco-title">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow">{t("eyebrow")}</p>
              <h2 id="eco-title" className="h-section mt-4 max-w-4xl">
                {t("title")}
              </h2>
            </Reveal>
            <Reveal className="mt-12 grid border-t border-paper-line md:grid-cols-3">
              {(["hardware", "software", "digital"] as const).map((k, i) => (
                <a key={k} href={`#${k}`} className="group border-b border-paper-line py-6 md:border-b-0 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0">
                  <span className="num text-sm text-paper-muted">0{i + 1}</span>
                  <span className="mt-2 flex items-center gap-2 font-display text-2xl">
                    {t(`${k}.name`)}
                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-paper-muted">{t(`${k}.short`)}</span>
                </a>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {/* A — Hardware */}
      <section id="hardware" className="paper scroll-mt-20 py-20 lg:py-28" aria-labelledby="hw-title">
        <div className="wrap">
          <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="eyebrow">A · {t("hardware.name")}</p>
              <h3 id="hw-title" className="h-section mt-4 !text-[clamp(1.8rem,3.4vw,3rem)]">
                {t("hardware.title")}
              </h3>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper-muted">
              {hardwareList.map((x) => (
                <li key={x} className="flex items-center gap-2">
                  <Check size={14} aria-hidden="true" /> {x}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="mt-12">
            <HardwareViewer />
          </Reveal>
        </div>
      </section>

      {/* B — Software */}
      <section id="software" className="scroll-mt-20 bg-ink py-20 lg:py-32" aria-labelledby="sw-title">
        <div className="wrap grid gap-12 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] xl:gap-16">
          <Reveal>
            <p className="eyebrow">B · {t("software.name")}</p>
            <h3 id="sw-title" className="h-section mt-4 !text-[clamp(1.8rem,3.4vw,3rem)]">
              {t("software.title")}
            </h3>
            <ul className="mt-8 grid gap-x-8 sm:grid-cols-2 xl:grid-cols-1">
              {softwareFeatures.map((f) => (
                <li key={f} className="rule flex items-start gap-3 py-3 text-[0.95rem] text-fg/85">
                  <Check size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" /> {f}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-muted">{t("software.note")}</p>
            {links && (
              <Link href="/products" className="btn btn-ghost mt-8">
                {t("software.cta")} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
          </Reveal>
          <Reveal delay={120}>
            <LiveDashboard />
          </Reveal>
        </div>
      </section>

      {/* C — Servicii digitale */}
      <section id="digital" className="paper scroll-mt-20 py-20 lg:py-32" aria-labelledby="dg-title">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow">C · {t("digital.name")}</p>
            <h3 id="dg-title" className="h-section mt-4 !text-[clamp(1.8rem,3.4vw,3rem)]">
              {t("digital.title")}
            </h3>
            <div className="mt-12">
              <PhoneMock />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <dl>
              {digitalFeatures.map((f) => (
                <div key={f.title} className="grid gap-1 border-t border-paper-line py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
                  <dt className="font-display text-lg">{f.title}</dt>
                  <dd className="text-[0.95rem] leading-relaxed text-paper-muted">{f.text}</dd>
                </div>
              ))}
            </dl>
            {links && (
              <Link href="/platform" className="btn btn-primary mt-8">
                {t("digital.cta")} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
