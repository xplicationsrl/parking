"use client";

import { type FormEvent, useId, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Check, TriangleAlert } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { site } from "@/site.config";

type State = { status: "idle" | "sending" | "sent" } | { status: "error"; code: string; fields?: string[] };

/**
 * Formular de solicitare ofertă. Trimite către /api/contact; mesajul de succes
 * apare doar dacă serverul confirmă livrarea.
 */
export function ContactForm({ configuration, tone = "dark" }: { configuration?: string; tone?: "dark" | "paper" }) {
  const t = useTranslations("form");
  const uid = useId();
  const [state, setState] = useState<State>({ status: "idle" });
  const invalid = state.status === "error" && state.fields ? state.fields : [];
  const types = t.raw("projectTypes") as string[];
  const sizes = t.raw("sizes") as string[];

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    // Varianta exportată static nu are server: nu există cui să trimită mesajul.
    if (process.env.NEXT_PUBLIC_STATIC_EXPORT) {
      setState({ status: "error", code: "not_configured" });
      return;
    }
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, consent: fd.get("consent") === "on", configuration: configuration ?? "" }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: string[] };
      if (res.ok && json.ok) setState({ status: "sent" });
      else setState({ status: "error", code: json.error ?? "send_failed", fields: json.fields });
    } catch {
      setState({ status: "error", code: "network" });
    }
  };

  const paper = tone === "paper";
  const input = `mt-2 block w-full rounded-xl border bg-transparent px-4 py-3 text-[0.98rem] outline-none transition-colors placeholder:opacity-50 focus:border-accent aria-[invalid=true]:border-busy ${
    paper ? "border-paper-line text-paper-ink focus:border-paper-ink" : "border-white/18 text-fg"
  }`;
  const label = `block text-sm font-medium ${paper ? "text-paper-ink" : "text-fg"}`;
  const field = (name: string) => ({ id: `${uid}-${name}`, name, "aria-invalid": invalid.includes(name) || undefined });

  if (state.status === "sent") {
    return (
      <div role="status" className={`rounded-2xl border p-8 ${paper ? "border-paper-line" : "border-white/12"}`}>
        <Check className="text-free" size={28} aria-hidden="true" />
        <h3 className="h-sub mt-4">{t("sentTitle")}</h3>
        <p className={`mt-2 ${paper ? "text-paper-muted" : "text-muted"}`}>{t("sentText")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate={false} className="grid gap-5 sm:grid-cols-2" aria-label={t("label")}>
      <div>
        <label className={label} htmlFor={`${uid}-name`}>
          {t("name")} *
        </label>
        <input {...field("name")} className={input} required minLength={2} maxLength={120} autoComplete="name" />
      </div>
      <div>
        <label className={label} htmlFor={`${uid}-company`}>
          {t("company")} *
        </label>
        <input {...field("company")} className={input} required minLength={2} maxLength={160} autoComplete="organization" />
      </div>
      <div>
        <label className={label} htmlFor={`${uid}-email`}>
          {t("email")} *
        </label>
        <input {...field("email")} type="email" className={input} required maxLength={200} autoComplete="email" />
      </div>
      <div>
        <label className={label} htmlFor={`${uid}-phone`}>
          {t("phone")}
        </label>
        <input {...field("phone")} type="tel" className={input} maxLength={40} autoComplete="tel" />
      </div>
      <div>
        <label className={label} htmlFor={`${uid}-projectType`}>
          {t("projectType")}
        </label>
        <select {...field("projectType")} className={`${input} ${paper ? "" : "[&>option]:bg-ink"}`} defaultValue="">
          <option value="">{t("choose")}</option>
          {types.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </div>
      <div>
        <label className={label} htmlFor={`${uid}-spaces`}>
          {t("spaces")}
        </label>
        <select {...field("spaces")} className={`${input} ${paper ? "" : "[&>option]:bg-ink"}`} defaultValue="">
          <option value="">{t("choose")}</option>
          {sizes.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className={label} htmlFor={`${uid}-message`}>
          {t("message")} {configuration ? "" : "*"}
        </label>
        <textarea {...field("message")} rows={configuration ? 3 : 5} className={input} required={!configuration} minLength={configuration ? 0 : 10} maxLength={4000} />
      </div>
      {configuration && (
        <div className="sm:col-span-2">
          <p className={label}>{t("configuration")}</p>
          <pre className={`mt-2 max-h-44 overflow-auto whitespace-pre-wrap rounded-xl border p-4 font-sans text-[0.82rem] leading-relaxed ${paper ? "border-paper-line text-paper-muted" : "border-white/12 text-muted"}`} tabIndex={0}>
            {configuration}
          </pre>
        </div>
      )}
      {/* câmp-capcană, ascuns utilizatorilor */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="sm:col-span-2">
        <label className={`flex items-start gap-3 text-sm ${paper ? "text-paper-muted" : "text-muted"}`}>
          <input type="checkbox" name="consent" required className="mt-0.5 size-5 shrink-0 accent-[var(--color-accent)]" aria-invalid={invalid.includes("consent") || undefined} />
          <span>
            {t("consent")}{" "}
            <Link href="/privacy" className={`underline underline-offset-2 ${paper ? "text-paper-ink" : "text-fg"}`}>
              {t("privacyLink")}
            </Link>
            . *
          </span>
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="btn btn-primary" disabled={state.status === "sending"}>
          {state.status === "sending" ? t("sending") : t("submit")} <ArrowRight size={17} aria-hidden="true" />
        </button>
        <p className={`text-xs ${paper ? "text-paper-muted" : "text-muted"}`}>{t("required")}</p>
      </div>
      {state.status === "error" && (
        <div role="alert" className="flex items-start gap-3 rounded-xl border border-busy/50 bg-busy/10 p-4 text-sm sm:col-span-2">
          <TriangleAlert size={18} className="mt-0.5 shrink-0 text-busy" aria-hidden="true" />
          <p>
            {t(`errors.${["validation", "not_configured", "network"].includes(state.code) ? state.code : "send_failed"}`)}
            {state.code !== "validation" && site.email && (
              <>
                {" "}
                <a className="underline" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </>
            )}
          </p>
        </div>
      )}
    </form>
  );
}
