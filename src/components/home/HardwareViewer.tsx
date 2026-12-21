"use client";

import { NearViewport } from "@/components/ui/NearViewport";
import dynamic from "next/dynamic";
import { useState } from "react";
import { useTranslations } from "next-intl";
import type { HardwareId } from "@/three/HardwareScene";

const HardwareCanvas = dynamic(() => import("./HardwareCanvas"), { ssr: false });
const IDS: HardwareId[] = ["barrier", "terminal", "paystation", "anpr", "signage", "monitoring"];

/** Vizualizator 3D al echipamentelor, cu etichete tehnice. */
export function HardwareViewer() {
  const t = useTranslations("ecosystem.hardware");
  const [id, setId] = useState<HardwareId>("barrier");
  const labels = t.raw(`items.${id}.labels`) as string[];
  return (
    <div className="grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-10">
      <div role="tablist" aria-label={t("tablist")} aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0">
        {IDS.map((k, i) => (
          <button
            key={k}
            type="button"
            role="tab"
            id={`hw-tab-${k}`}
            aria-selected={id === k}
            aria-controls="hw-panel"
            tabIndex={id === k ? 0 : -1}
            onClick={() => setId(k)}
            onKeyDown={(e) => {
              const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
              if (!d) return;
              e.preventDefault();
              const next = IDS[(i + d + IDS.length) % IDS.length];
              setId(next);
              document.getElementById(`hw-tab-${next}`)?.focus();
            }}
            className={`flex shrink-0 items-baseline gap-3 whitespace-nowrap rounded-full border px-4 py-2 text-left transition-colors lg:whitespace-normal lg:rounded-none lg:border-0 lg:border-t lg:px-0 lg:py-4 ${
              id === k ? "border-paper-ink bg-paper-ink text-paper lg:border-paper-ink lg:bg-transparent lg:text-paper-ink" : "border-paper-line text-paper-muted hover:text-paper-ink lg:border-paper-line"
            }`}
          >
            <span className="num hidden text-xs lg:inline">0{i + 1}</span>
            <span className={`font-display text-base lg:text-xl ${id === k ? "lg:font-medium" : ""}`}>{t(`items.${k}.name`)}</span>
          </button>
        ))}
      </div>
      <div id="hw-panel" role="tabpanel" aria-labelledby={`hw-tab-${id}`}>
        <div className="relative h-[24rem] overflow-hidden rounded-2xl bg-[var(--color-deep)] text-fg sm:h-[30rem] lg:h-[34rem]">
          <NearViewport className="absolute inset-0">
              <HardwareCanvas id={id} labels={labels} label={t(`items.${id}.name`)} />
          </NearViewport>
          <p className="pointer-events-none absolute bottom-4 left-5 right-5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">{t("modelNote")}</p>
        </div>
        <p className="mt-5 max-w-2xl text-[1.02rem] leading-relaxed text-paper-muted">{t(`items.${id}.text`)}</p>
      </div>
    </div>
  );
}
