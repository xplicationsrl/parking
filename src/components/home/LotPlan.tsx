import { BAYS, BAY_D, BAY_W, ENTRY_X, EXIT_X, EQUIPMENT, type BayStatus } from "@/sim/layout";

const FILL: Record<BayStatus, string> = { free: "#22C55E", occupied: "#EF4444", reserved: "#F5B83D" };

/** Plan 2D al parcării — alternativă statică pentru dispozitivele fără WebGL. */
export function LotPlan({ status, className = "", title }: { status?: (id: number) => BayStatus; className?: string; title: string }) {
  return (
    <svg viewBox="-34 -20 68 58" className={className} role="img" aria-label={title} preserveAspectRatio="xMidYMid meet">
      <rect x="-34" y="-20" width="68" height="58" fill="var(--color-ink)" />
      <rect x="-34" y="28.5" width="68" height="9.5" fill="#161c23" />
      <rect x="-26.5" y="-14.6" width="53" height="34.2" rx="1.6" fill="#1b222a" />
      <rect x={ENTRY_X - 3} y="19" width="6" height="10" fill="#1b222a" />
      <rect x={EXIT_X - 3} y="19" width="6" height="10" fill="#1b222a" />
      <rect x="-24" y="-19.5" width="48" height="4" fill="#243040" />
      {BAYS.map((b) => {
        const st = status ? status(b.id) : "free";
        return (
          <g key={b.id}>
            <rect x={b.x - BAY_W / 2 + 0.12} y={b.z - BAY_D / 2 + 0.12} width={BAY_W - 0.24} height={BAY_D - 0.24} rx="0.25" fill={FILL[st]} fillOpacity={st === "free" ? 0.16 : 0.5} stroke={FILL[st]} strokeWidth="0.08" />
            <text x={b.x} y={b.z + 0.3} fontSize="0.8" textAnchor="middle" fill="#F5F7FA" fillOpacity="0.8" fontFamily="monospace">
              {b.label}
            </text>
          </g>
        );
      })}
      {[EQUIPMENT.entryBarrier, EQUIPMENT.exitBarrier].map((e, i) => (
        <rect key={i} x={i ? EXIT_X - 2 : ENTRY_X - 2} y={e.z - 0.15} width="4" height="0.3" fill="var(--color-accent)" />
      ))}
      <circle cx={EQUIPMENT.payStation.x} cy={EQUIPMENT.payStation.z} r="0.6" fill="var(--color-accent)" />
    </svg>
  );
}
