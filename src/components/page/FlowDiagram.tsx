import { BarChart3, Building2, Camera, Car, Check, Cloud, CreditCard, PlugZap, QrCode, Radio, Server, Signpost, Smartphone, Ticket, Truck, Construction } from "lucide-react";
import type { FlowIcon, TitledText } from "@/content/types";

const ICONS: Record<FlowIcon, typeof Car> = {
  car: Car,
  camera: Camera,
  barrier: Construction,
  ticket: Ticket,
  qr: QrCode,
  card: CreditCard,
  phone: Smartphone,
  server: Server,
  cloud: Cloud,
  sign: Signpost,
  sensor: Radio,
  plug: PlugZap,
  truck: Truck,
  chart: BarChart3,
  check: Check,
  building: Building2,
};

/** Explicație vizuală a funcționării: pași legați printr-un traseu parcurs de un semnal. */
export function FlowDiagram({ steps }: { steps: (TitledText & { icon: FlowIcon })[] }) {
  return (
    <ol className="relative grid gap-y-10 md:grid-flow-col md:auto-cols-fr md:gap-x-6">
      <li aria-hidden="true" className="pointer-events-none absolute left-7 top-0 hidden h-14 md:block md:right-7">
        <span className="absolute inset-x-0 top-1/2 h-px bg-white/15" />
        <span className="flow-pulse absolute top-1/2 h-[3px] w-16 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_14px_var(--color-accent)]" />
      </li>
      {steps.map((s, i) => {
        const Icon = ICONS[s.icon] ?? Check;
        return (
          <li key={i} className="relative flex gap-5 md:block">
            <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border border-white/20 bg-ink text-accent">
              <Icon size={22} aria-hidden="true" />
            </span>
            <div className="md:mt-6">
              <p className="num text-xs text-muted">0{i + 1}</p>
              <h3 className="mt-1 font-display text-xl">{s.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{s.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
