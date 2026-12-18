import { site } from "@/site.config";

/** Simbol provizoriu: un loc de parcare văzut de sus, cu un indicator de stare. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
        <rect x="1" y="1" width="28" height="28" rx="8" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10 22V8h6.2a4.3 4.3 0 0 1 0 8.6H10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="22" cy="22" r="2.2" fill="#00D4FF" />
      </svg>
      <span className="font-display text-[1.2rem] font-semibold tracking-tight">{site.name}</span>
    </span>
  );
}
