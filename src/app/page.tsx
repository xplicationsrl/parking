import { redirect } from "next/navigation";
import { routing } from "@/i18n/routing";
import { site } from "@/site.config";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Pe server, rădăcina este tratată de proxy; redirectul de aici este doar o
// plasă de siguranță. La exportul static (fără server) pagina redirecționează
// singură către limba implicită, fără să depindă de JavaScript.
export default function Root() {
  if (process.env.NEXT_PUBLIC_STATIC_EXPORT) {
    const target = `${BASE}/${routing.defaultLocale}/`;
    return (
      <html lang={routing.defaultLocale}>
        <head>
          <meta httpEquiv="refresh" content={`0; url=${target}`} />
          <link rel="canonical" href={`${site.url}/${routing.defaultLocale}/`} />
          <title>{site.name}</title>
        </head>
        <body>
          <a href={target}>{site.name}</a>
        </body>
      </html>
    );
  }
  redirect(`/${routing.defaultLocale}`);
}
