"use client";

import { site } from "@/site.config";
import { useTheme } from "@/theme/store";
import type { LogoId } from "@/theme/palettes";

const stroke = { stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" } as const;
const ACCENT = "var(--color-accent)";

const isTextOnly = (id: LogoId) => id === "wordmark" || id === "split";

/** Numele brandului, în varianta cerută de logo. `accent` suprascrie culoarea activă. */
export function LogoName({ id, accent = ACCENT }: { id: LogoId; accent?: string }) {
  if (id === "wordmark")
    return (
      <>
        {site.name.toLowerCase()}
        <span style={{ color: accent }}>.</span>
      </>
    );
  if (id === "split")
    return (
      <>
        park<span style={{ color: accent }}>space</span>
      </>
    );
  return site.name;
}

/** Simbolurile propuse. Toate sunt provizorii și desenate pe o grilă de 30×30. */
export function LogoMark({ id, size = 30 }: { id: LogoId; size?: number }) {
  if (isTextOnly(id)) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" fill="none" aria-hidden="true">
      {id === "frame" && (
        <>
          <path d="M2.5 9V5.5a3 3 0 0 1 3-3H9M21 2.5h3.5a3 3 0 0 1 3 3V9M27.5 21v3.5a3 3 0 0 1-3 3H21M9 27.5H5.5a3 3 0 0 1-3-3V21" {...stroke} stroke={ACCENT} strokeWidth="2.2" />
          <path d="M11.3 22V8.5h4.9a4.1 4.1 0 0 1 0 8.2h-4.9" {...stroke} strokeWidth="2.6" />
        </>
      )}
      {id === "duo" && (
        <>
          <path d="M3.5 24.5v-19H8a5.25 5.25 0 0 1 0 10.5H3.5" {...stroke} strokeWidth="3" />
          <path d="M27 5.5h-4a4.75 4.75 0 0 0 0 9.5 4.75 4.75 0 0 1 0 9.5h-5" {...stroke} stroke={ACCENT} strokeWidth="3" />
        </>
      )}
      {id === "orbit" && (
        <>
          <path d="M11 22V7.5h5a4.3 4.3 0 0 1 0 8.6h-5" {...stroke} strokeWidth="2.6" />
          <path d="M7.5 15.6C3.6 17.7 1.5 20.1 2.3 21.8c1.3 2.700 8.4 2.1 15.800-1.400S30.200 11.900 28.900 9.200c-.7-1.500-3.200-1.800-6.400-1.100" {...stroke} stroke={ACCENT} strokeWidth="1.7" />
          <circle cx="24.5" cy="17" r="2" fill={ACCENT} />
        </>
      )}
      {id === "free" && (
        <>
          <path d="M2 6h26M2 6v18M10.7 6v18M19.3 6v18M28 6v18" {...stroke} strokeWidth="1.5" />
          <rect x="4" y="9" width="4.700" height="12.500" rx="1.700" fill="currentColor" />
          <rect x="21.3" y="9" width="4.700" height="12.500" rx="1.700" fill="currentColor" />
          <rect x="12.200" y="8.500" width="5.600" height="14" rx="1.500" fill={ACCENT} />
        </>
      )}
      {id === "cutout" && (
        <>
          <path fill={ACCENT} fillRule="evenodd" d="M8 1h14a7 7 0 0 1 7 7v14a7 7 0 0 1-7 7H8a7 7 0 0 1-7-7V8a7 7 0 0 1 7-7Zm1 6v22h5v-8h3a7 7 0 0 0 0-14H9Z" />
          <rect x="14" y="11.500" width="5.500" height="5" rx="1.500" fill="currentColor" />
        </>
      )}
      {id === "iso" && (
        <>
          <path d="M15 12 28 19.500 15 27 2 19.500Z" {...stroke} strokeWidth="1.5" />
          <path d="M15 15.500 22 19.500 15 23.500 8 19.500Z" fill={ACCENT} />
          <path d="M15 2.500v9" {...stroke} stroke={ACCENT} strokeWidth="1.800" />
          <circle cx="15" cy="4.500" r="3.500" fill={ACCENT} />
        </>
      )}
      {id === "bay" && (
        <>
          <rect x="1" y="1" width="28" height="28" rx="8" {...stroke} strokeWidth="1.6" />
          <path d="M10 22V8h6.2a4.3 4.3 0 0 1 0 8.6H10" {...stroke} strokeWidth="2.2" />
          <circle cx="22" cy="22" r="2.2" fill={ACCENT} />
        </>
      )}
      {id === "pin" && (
        <>
          <path d="M15 28.2s9.4-8.4 9.4-15.4a9.4 9.4 0 1 0-18.8 0c0 7 9.4 15.4 9.4 15.4Z" {...stroke} strokeWidth="1.7" />
          <path d="M12.3 18v-9h3.7a2.9 2.9 0 0 1 0 5.8h-3.7" {...stroke} stroke={ACCENT} strokeWidth="2.1" />
        </>
      )}
      {id === "barrier" && (
        <>
          <rect x="3.5" y="13" width="6" height="13.5" rx="1.8" fill="currentColor" />
          <path d="M9 16.2 27 6.5" {...stroke} stroke={ACCENT} strokeWidth="3.2" />
          <path d="M14 26.5h13" {...stroke} strokeWidth="1.6" opacity="0.45" />
        </>
      )}
      {id === "lot" && (
        <>
          <path d="M3.5 5v20M11.2 5v20M18.8 5v20M26.5 5v20" {...stroke} strokeWidth="1.7" />
          <rect x="12.9" y="8" width="4.2" height="14" rx="1.6" fill={ACCENT} />
          <rect x="5.3" y="10" width="4.2" height="12" rx="1.6" fill="currentColor" opacity="0.35" />
        </>
      )}
      {id === "solid" && (
        <>
          <rect x="1" y="1" width="28" height="28" rx="8" fill={ACCENT} />
          <path d="M10.5 22.5V8h6a4.4 4.4 0 0 1 0 8.8h-6" {...stroke} stroke="var(--color-on-accent)" strokeWidth="2.7" />
        </>
      )}
      {id === "route" && (
        <>
          <path d="M9 21V7h7.6a5.2 5.2 0 0 1 0 10.4H14" {...stroke} strokeWidth="2.4" />
          <circle cx="9" cy="24.6" r="2.7" fill={ACCENT} />
          <path d="m16.6 14.6-2.9 2.8 2.9 2.8" {...stroke} stroke={ACCENT} strokeWidth="2" />
        </>
      )}
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  const { logo } = useTheme();
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark id={logo} />
      <span className="font-display text-[1.2rem] font-semibold tracking-tight">
        <LogoName id={logo} />
      </span>
    </span>
  );
}
