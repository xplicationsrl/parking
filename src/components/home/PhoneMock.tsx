import { useTranslations } from "next-intl";
import { CalendarCheck, Check, QrCode, SquareParking } from "lucide-react";

/** Interfață mobilă originală, ilustrativă: rezervare, abonament și acces prin cod QR. */
export function PhoneMock() {
  const t = useTranslations("ecosystem.digital.phone");
  const cells = Array.from({ length: 49 }, (_, i) => ((i * 7 + (i % 5) * 3 + Math.floor(i / 7)) % 3 === 0 ? 1 : 0));
  return (
    <div className="mx-auto flex w-full max-w-[34rem] items-start justify-center gap-4 sm:gap-6" role="img" aria-label={t("label")}>
      <div className="w-1/2 max-w-[15.5rem] rounded-[2rem] border border-paper-line bg-white p-2 shadow-[0_30px_60px_-30px_rgb(var(--ink-rgb)/0.35)]">
        <div className="rounded-[1.55rem] bg-paper p-4 text-paper-ink">
          <div className="flex items-center justify-between">
            <SquareParking size={18} aria-hidden="true" />
            <span className="font-mono text-[0.56rem] uppercase tracking-widest text-paper-muted">{t("demo")}</span>
          </div>
          <p className="mt-5 text-[0.7rem] text-paper-muted">{t("booking")}</p>
          <p className="font-display text-xl leading-tight">{t("bookingTitle")}</p>
          <div className="mt-4 space-y-2 text-[0.72rem]">
            <p className="flex justify-between border-t border-paper-line pt-2">
              <span className="text-paper-muted">{t("arrival")}</span>
              <span className="num">09:30</span>
            </p>
            <p className="flex justify-between border-t border-paper-line pt-2">
              <span className="text-paper-muted">{t("departure")}</span>
              <span className="num">17:00</span>
            </p>
            <p className="flex justify-between border-t border-paper-line pt-2">
              <span className="text-paper-muted">{t("plate")}</span>
              <span className="num">PK 24 SIM</span>
            </p>
          </div>
          <p className="mt-4 flex items-center justify-center gap-2 rounded-full bg-paper-ink py-2.5 text-[0.74rem] font-semibold text-paper">
            <CalendarCheck size={14} aria-hidden="true" /> {t("confirm")}
          </p>
        </div>
      </div>
      <div className="mt-10 w-1/2 max-w-[15.5rem] rounded-[2rem] border border-white/10 bg-[var(--color-deep)] p-2 shadow-[0_30px_60px_-30px_rgb(var(--ink-rgb)/0.6)]">
        <div className="rounded-[1.55rem] bg-surface p-4 text-fg">
          <div className="flex items-center justify-between">
            <QrCode size={18} className="text-accent" aria-hidden="true" />
            <span className="font-mono text-[0.56rem] uppercase tracking-widest text-muted">{t("demo")}</span>
          </div>
          <p className="mt-5 text-[0.7rem] text-muted">{t("pass")}</p>
          <p className="font-display text-xl leading-tight">{t("passTitle")}</p>
          <div className="mx-auto mt-4 grid w-4/5 grid-cols-7 gap-[3px] rounded-lg bg-white p-2.5" aria-hidden="true">
            {cells.map((c, i) => (
              <i key={i} className={`aspect-square rounded-[1px] ${c ? "bg-ink" : "bg-transparent"}`} />
            ))}
          </div>
          <p className="mt-4 flex items-center gap-2 text-[0.72rem] text-free">
            <Check size={14} aria-hidden="true" /> {t("valid")}
          </p>
        </div>
      </div>
    </div>
  );
}
