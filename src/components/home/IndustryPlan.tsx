import type { ReactNode } from "react";
import type { IndustryId } from "@/content/types";

/* Planuri de situație schematice, originale — câte unul pentru fiecare industrie.
   Vedere de sus, 400 × 260. Culorile indică starea locurilor și echipamentele. */

const C = { line: "#3b4a5c", fill: "#18222e", road: "#1c2530", free: "#22C55E", busy: "#EF4444", accent: "var(--color-accent)", hold: "#F5B83D", water: "#12344a", green: "#173225" };

function Bays({ x, y, cols, rows = 1, w = 9, h = 16, gap = 2, seed = 1, long = false }: { x: number; y: number; cols: number; rows?: number; w?: number; h?: number; gap?: number; seed?: number; long?: boolean }) {
  const out: ReactNode[] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const k = Math.abs(Math.sin((r * 31 + c * 17 + seed * 7.3) * 12.9898) * 43758.5453) % 1;
      const col = k < 0.58 ? C.busy : k < 0.94 ? C.free : C.hold;
      out.push(<rect key={`${r}-${c}`} x={x + c * (w + gap)} y={y + r * (h + gap)} width={w} height={h} rx={long ? 2 : 1.5} fill={col} fillOpacity={col === C.free ? 0.22 : 0.55} stroke={col} strokeWidth="0.6" />);
    }
  return <g>{out}</g>;
}
const Pin = ({ x, y }: { x: number; y: number }) => (
  <g>
    <circle cx={x} cy={y} r="7" fill={C.accent} fillOpacity="0.16" />
    <circle cx={x} cy={y} r="3" fill={C.accent} />
  </g>
);
const Gate = ({ x, y, v = false }: { x: number; y: number; v?: boolean }) => <rect x={v ? x - 1 : x - 10} y={v ? y - 10 : y - 1} width={v ? 2 : 20} height={v ? 20 : 2} fill={C.accent} />;
const B = (p: { x: number; y: number; w: number; h: number; r?: number }) => <rect x={p.x} y={p.y} width={p.w} height={p.h} rx={p.r ?? 3} fill={C.fill} stroke={C.line} />;
const Road = (p: { x: number; y: number; w: number; h: number }) => <rect {...{ x: p.x, y: p.y, width: p.w, height: p.h }} fill={C.road} />;
const Label = ({ x, y, children }: { x: number; y: number; children: string }) => (
  <text x={x} y={y} fontSize="8" fontFamily="ui-monospace, monospace" letterSpacing="1.2" fill="#94A3B8">
    {children}
  </text>
);
const Tree = ({ x, y }: { x: number; y: number }) => <circle cx={x} cy={y} r="6" fill={C.green} stroke="#24523a" />;

const PLANS: Record<IndustryId, ReactNode> = {
  airports: (
    <>
      <path d="M40 18h250a14 14 0 0 1 14 14v26H40z" fill={C.fill} stroke={C.line} />
      <path d="M330 20l30 12-30 12 6-12z M338 32h-22" stroke={C.line} fill={C.fill} />
      <Road x={20} y={66} w={360} h={14} />
      <Label x={46} y={44}>TERMINAL</Label>
      <Label x={30} y={100}>P1</Label>
      <Bays x={30} y={106} cols={14} rows={2} seed={2} />
      <Label x={210} y={100}>P2</Label>
      <Bays x={210} y={106} cols={15} rows={2} seed={5} />
      <Road x={20} y={150} w={360} h={12} />
      <Label x={30} y={182}>P3 · LONG STAY</Label>
      <Bays x={30} y={188} cols={31} rows={3} seed={9} />
      <Gate x={196} y={156} /> <Pin x={120} y={73} /> <Pin x={300} y={73} />
    </>
  ),
  retail: (
    <>
      <B x={24} y={20} w={150} h={220} />
      <rect x={174} y={110} width={6} height={40} fill={C.accent} fillOpacity="0.6" />
      <Label x={36} y={44}>MALL</Label>
      <Bays x={200} y={24} cols={16} rows={2} seed={3} />
      <Road x={196} y={62} w={184} h={14} />
      <Bays x={200} y={80} cols={16} rows={2} seed={4} />
      <Bays x={200} y={118} cols={16} rows={2} seed={6} />
      <Road x={196} y={156} w={184} h={14} />
      <Bays x={200} y={174} cols={16} rows={2} seed={8} />
      <Gate x={370} y={220} v /> <Pin x={188} y={130} /> <Pin x={290} y={69} /> <Pin x={290} y={163} />
    </>
  ),
  hotels: (
    <>
      <B x={40} y={20} w={200} h={80} />
      <Label x={52} y={44}>HOTEL</Label>
      <ellipse cx={140} cy={140} rx={70} ry={28} fill="none" stroke={C.road} strokeWidth="14" />
      <ellipse cx={140} cy={140} rx={34} ry={10} fill={C.green} />
      <rect x={110} y={100} width={60} height={12} fill={C.fill} stroke={C.line} />
      <Bays x={260} y={30} cols={10} rows={2} seed={3} />
      <Road x={256} y={68} w={124} h={14} />
      <Bays x={260} y={86} cols={10} rows={2} seed={7} />
      <Bays x={40} y={200} cols={26} rows={2} seed={2} />
      <Gate x={236} y={186} /> <Pin x={140} y={112} /> <Tree x={30} y={150} /> <Tree x={372} y={150} />
    </>
  ),
  offices: (
    <>
      <B x={30} y={20} w={110} h={110} /> <B x={160} y={20} w={110} h={110} />
      <Label x={40} y={42}>A</Label> <Label x={170} y={42}>B</Label>
      <path d="M290 30h80v90h-80z" fill={C.road} stroke={C.line} strokeDasharray="4 3" />
      <Label x={298} y={50}>RAMP −1</Label>
      <Road x={20} y={140} w={360} h={14} />
      <Bays x={30} y={160} cols={31} rows={1} seed={4} />
      <Road x={20} y={182} w={360} h={14} />
      <Bays x={30} y={202} cols={24} rows={2} seed={6} />
      <Bays x={296} y={202} cols={7} rows={2} seed={11} />
      <Gate x={330} y={126} /> <Pin x={330} y={110} /> <Pin x={85} y={147} />
    </>
  ),
  residential: (
    <>
      <B x={30} y={24} w={90} h={60} /> <B x={150} y={24} w={90} h={60} /> <B x={270} y={24} w={100} h={60} />
      <Road x={20} y={100} w={360} h={14} />
      <Bays x={30} y={120} cols={31} rows={1} seed={3} />
      <B x={30} y={176} w={130} h={60} /> <B x={240} y={176} w={130} h={60} />
      <Bays x={170} y={180} cols={6} rows={3} seed={8} />
      <Tree x={135} y={54} /> <Tree x={255} y={54} /> <Tree x={200} y={160} />
      <Gate x={20} y={107} v /> <Pin x={34} y={107} />
    </>
  ),
  hospitals: (
    <>
      <B x={30} y={20} w={190} h={110} />
      <path d="M118 58h14v14h14v14h-14v14h-14v-14h-14v-14h14z" fill={C.busy} fillOpacity="0.75" />
      <rect x={220} y={60} width={160} height={22} fill={C.busy} fillOpacity="0.14" stroke={C.busy} strokeDasharray="5 4" />
      <Label x={232} y={75}>EMERGENCY · KEEP CLEAR</Label>
      <Label x={232} y={34}>STAFF</Label>
      <Bays x={232} y={38} cols={13} rows={1} seed={2} />
      <Road x={20} y={140} w={360} h={14} />
      <Label x={30} y={172}>VISITORS</Label>
      <Bays x={30} y={178} cols={31} rows={2} seed={5} />
      <Bays x={30} y={220} cols={31} rows={1} seed={9} />
      <Gate x={60} y={147} v /> <Gate x={360} y={147} v /> <Pin x={200} y={147} />
    </>
  ),
  municipalities: (
    <>
      <Road x={0} y={70} w={400} h={22} /> <Road x={0} y={170} w={400} h={22} /> <Road x={120} y={0} w={22} h={260} /> <Road x={270} y={0} w={22} h={260} />
      <B x={14} y={14} w={96} h={46} /> <B x={152} y={14} w={108} h={46} /> <B x={302} y={14} w={86} h={46} />
      <B x={14} y={202} w={96} h={46} /> <B x={302} y={202} w={86} h={46} />
      <rect x={152} y={102} width={108} height={58} rx={4} fill={C.green} stroke="#24523a" />
      <Bays x={14} y={94} cols={9} rows={1} w={9} h={8} seed={2} /> <Bays x={152} y={60} cols={10} rows={1} w={8.6} h={8} seed={4} />
      <Bays x={302} y={94} cols={8} rows={1} w={8.6} h={8} seed={7} /> <Bays x={152} y={194} cols={10} rows={1} w={8.6} h={8} seed={9} />
      <Bays x={14} y={104} cols={9} rows={3} seed={12} /> <Label x={16} y={166}>P+R</Label>
      <Pin x={131} y={81} /> <Pin x={281} y={181} /> <Pin x={206} y={81} />
    </>
  ),
  universities: (
    <>
      <B x={30} y={20} w={100} h={56} /> <B x={150} y={20} w={70} h={56} /> <B x={30} y={100} w={60} h={70} />
      <rect x={110} y={96} width={120} height={78} rx={6} fill={C.green} stroke="#24523a" />
      <B x={250} y={96} w={120} h={50} />
      <Label x={40} y={42}>CAMPUS</Label>
      <Bays x={240} y={20} cols={12} rows={2} seed={3} />
      <Road x={20} y={186} w={360} h={12} />
      <Bays x={30} y={204} cols={18} rows={2} seed={6} />
      <Bays x={250} y={204} cols={11} rows={2} seed={9} />
      <Tree x={130} y={115} /> <Tree x={170} y={150} /> <Tree x={205} y={118} />
      <Gate x={234} y={192} /> <Pin x={300} y={58} /> <Pin x={234} y={176} />
    </>
  ),
  stations: (
    <>
      {[20, 32, 44, 56].map((y) => (
        <g key={y}>
          <line x1="0" x2="400" y1={y} y2={y} stroke={C.line} strokeWidth="2" />
          {Array.from({ length: 34 }, (_, i) => (
            <line key={i} x1={6 + i * 12} x2={6 + i * 12} y1={y - 3} y2={y + 3} stroke={C.line} />
          ))}
        </g>
      ))}
      <B x={60} y={68} w={280} h={32} />
      <Label x={72} y={88}>STATION</Label>
      <Road x={20} y={108} w={360} h={14} />
      <Bays x={30} y={128} cols={8} rows={1} w={38} h={12} gap={5} seed={3} long />
      <Label x={30} y={160}>PARK &amp; RIDE</Label>
      <Bays x={30} y={166} cols={31} rows={2} seed={5} />
      <Bays x={30} y={208} cols={31} rows={2} seed={8} />
      <Gate x={380} y={200} v /> <Pin x={200} y={115} /> <Pin x={366} y={200} />
    </>
  ),
  logistics: (
    <>
      <B x={30} y={16} w={340} h={78} />
      <Label x={42} y={38}>WAREHOUSE</Label>
      {Array.from({ length: 14 }, (_, i) => (
        <rect key={i} x={40 + i * 23.5} y={92} width={15} height={6} fill={C.accent} fillOpacity="0.5" />
      ))}
      <Bays x={38} y={102} cols={14} rows={1} w={19} h={44} gap={4.5} seed={4} long />
      <Road x={20} y={154} w={360} h={22} />
      <Label x={30} y={194}>WAITING AREA</Label>
      <Bays x={30} y={200} cols={9} rows={1} w={19} h={44} gap={5} seed={8} long />
      <B x={300} y={196} w={36} h={26} /> <Label x={292} y={236}>GATEHOUSE</Label>
      <Gate x={370} y={165} v /> <Gate x={352} y={165} v /> <Pin x={318} y={186} /> <Pin x={200} y={165} />
    </>
  ),
  venues: (
    <>
      <ellipse cx={200} cy={110} rx={92} ry={62} fill={C.fill} stroke={C.line} />
      <ellipse cx={200} cy={110} rx={54} ry={32} fill={C.green} stroke="#24523a" />
      <Bays x={20} y={24} cols={7} rows={4} seed={2} /> <Bays x={306} y={24} cols={7} rows={4} seed={5} />
      <Bays x={20} y={126} cols={7} rows={4} seed={7} /> <Bays x={306} y={126} cols={7} rows={4} seed={9} />
      <Bays x={20} y={214} cols={33} rows={2} seed={12} />
      <Label x={22} y={18}>P · NORTH</Label> <Label x={308} y={18}>P · EAST</Label>
      <Gate x={110} y={110} v /> <Gate x={290} y={110} v /> <Gate x={200} y={206} /> <Pin x={110} y={96} /> <Pin x={290} y={96} /> <Pin x={200} y={194} />
    </>
  ),
  tourism: (
    <>
      <rect x="0" y="0" width="400" height="92" fill={C.water} />
      {[20, 44, 68].map((y) => (
        <path key={y} d={`M0 ${y}q12-6 24 0t24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0`} stroke="#1d4d68" fill="none" />
      ))}
      <rect x="60" y="40" width="8" height="52" fill={C.line} /> <rect x="150" y="40" width="8" height="52" fill={C.line} /> <rect x="240" y="40" width="8" height="52" fill={C.line} />
      {[
        [40, 50], [74, 62], [130, 48], [164, 66], [220, 54], [254, 44],
      ].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y}h14l4 5-4 5h-14z`} fill="#e8edf2" fillOpacity="0.85" />
      ))}
      <rect x="0" y="92" width="400" height="10" fill={C.fill} stroke={C.line} />
      <B x={300} y={108} w={80} h={40} /> <Label x={306} y={130}>CAPITANERIE</Label>
      <Bays x={20} y={112} cols={24} rows={2} seed={3} />
      <Road x={12} y={152} w={376} h={14} />
      <Bays x={20} y={172} cols={33} rows={2} seed={6} />
      <Label x={20} y={226}>SEASONAL OVERFLOW</Label>
      <rect x={20} y={232} width={360} height={20} fill="none" stroke={C.line} strokeDasharray="5 4" />
      <Gate x={388} y={159} v /> <Pin x={372} y={159} /> <Pin x={160} y={159} />
    </>
  ),
};

export function IndustryPlan({ id, title, className = "" }: { id: IndustryId; title: string; className?: string }) {
  return (
    <svg viewBox="0 0 400 260" className={className} role="img" aria-label={title}>
      <rect width="400" height="260" fill="var(--color-deep)" />
      {PLANS[id]}
    </svg>
  );
}
