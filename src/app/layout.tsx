import type { ReactNode } from "react";

// Layout-ul real (cu <html>) se află în [locale]/layout.tsx.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
