import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

export function CtaBand({ title, text, primary, secondary }: { title: string; text: string; primary: string; secondary?: { label: string; href: "/solutions" | "/products" | "/industries" } }) {
  return (
    <section className="bg-ink py-24 lg:py-32">
      <div className="wrap">
        <div className="grid gap-8 border-t border-white/15 pt-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 className="h-section max-w-3xl">{title}</h2>
          <div>
            <p className="lead">{text}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">
                {primary} <ArrowRight size={17} aria-hidden="true" />
              </Link>
              {secondary && (
                <Link href={secondary.href} className="btn btn-ghost">
                  {secondary.label}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
