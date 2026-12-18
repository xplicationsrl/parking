import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { site } from "@/site.config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = site.name;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });
  const lines = t.raw("titleLines") as string[];
  const bays = Array.from({ length: 22 }, (_, i) => ((i * 7) % 5 < 3 ? "#EF4444" : "#22C55E"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0B1017", color: "#F5F7FA", padding: 72 }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 34, fontWeight: 600 }}>
          <div style={{ width: 22, height: 22, borderRadius: 11, background: "#00D4FF", marginRight: 16 }} />
          {site.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 1.02, letterSpacing: -3, fontWeight: 500 }}>
          {lines.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
        <div style={{ display: "flex" }}>
          {bays.map((c, i) => (
            <div key={i} style={{ width: 36, height: 64, marginRight: 10, borderRadius: 6, border: `2px solid ${c}`, background: c, opacity: c === "#22C55E" ? 0.45 : 0.8 }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
