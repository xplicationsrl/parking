/**
 * Date de identitate ale site-ului. Numele brandului este PROVIZORIU —
 * vezi CONTENT-SOURCES.md. Câmpurile goale nu sunt afișate în interfață.
 */
export const site = {
  name: "ParkSpace",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  legalName: "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "",
  address: "",
} as const;
