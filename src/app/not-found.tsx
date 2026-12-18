import "./globals.css";

// Pagina 404 globală (în afara unei limbi). La exportul static devine 404.html,
// servită de GitHub Pages pentru orice adresă inexistentă.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata = { title: "404", robots: { index: false } };

export default function NotFound() {
  return (
    <html lang="ro">
      <body className="bg-ink text-fg">
        <main className="grid min-h-screen place-items-center px-6 text-center">
          <div>
            <p className="eyebrow">404</p>
            <h1 className="h-section mt-4">Pagina nu a fost găsită</h1>
            <p className="lead mt-4">Page not found</p>
            <p className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={`${BASE}/ro/`} className="btn btn-primary">
                Înapoi la prima pagină
              </a>
              <a href={`${BASE}/en/`} className="btn btn-ghost">
                Back to home
              </a>
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
