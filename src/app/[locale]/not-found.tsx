import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("pages.notFound");
  return (
    <section className="grid min-h-[80svh] place-items-center bg-ink pt-24">
      <div className="wrap text-center">
        <p className="eyebrow">404</p>
        <h1 className="h-section mt-4">{t("title")}</h1>
        <p className="lead mt-4">{t("text")}</p>
        <Link href="/" className="btn btn-primary mt-8">
          {t("back")}
        </Link>
      </div>
    </section>
  );
}
