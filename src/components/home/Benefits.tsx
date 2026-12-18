import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";

export function Benefits() {
  const t = useTranslations("benefits");
  const items = t.raw("items") as { title: string; text: string }[];
  return (
    <section className="bg-ink py-24 lg:py-36" aria-labelledby="benefits-title">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.5fr)] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 id="benefits-title" className="h-section mt-4">
            {t("title")}
          </h2>
          <p className="lead mt-6 max-w-md">{t("lead")}</p>
        </Reveal>
        <ol>
          {items.map((b, i) => (
            <Reveal as="li" key={b.title} className="rule grid gap-2 py-7 sm:grid-cols-[4rem_1fr] lg:py-9">
              <span className="num text-sm text-accent">0{i + 1}</span>
              <div>
                <h3 className="h-sub">{b.title}</h3>
                <p className="mt-2 max-w-xl leading-relaxed text-muted">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
