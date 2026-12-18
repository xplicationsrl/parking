import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

/** Lista soluțiilor, tipografică — fără carduri. */
export function SolutionsIndex({ items, headingLevel: H = "h2" }: { items: { slug: string; name: string; short: string }[]; headingLevel?: "h2" | "h3" }) {
  return (
    <ol className="grid md:grid-cols-2 md:gap-x-14">
      {items.map((s, i) => (
        <li key={s.slug} className="rule">
          <Link href={{ pathname: "/solutions/[slug]", params: { slug: s.slug } }} className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-3 py-6">
            <span className="num pt-1.5 text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
            <span>
              <H className="font-display text-[1.45rem] leading-tight transition-colors group-hover:text-accent">{s.name}</H>
              <span className="mt-1.5 block text-[0.95rem] leading-relaxed text-muted">{s.short}</span>
            </span>
            <ArrowUpRight size={20} className="mt-1 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ol>
  );
}
