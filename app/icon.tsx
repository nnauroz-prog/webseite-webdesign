import { brandIcon } from "@/lib/brand-icon";

// 96 px: Google empfiehlt für die Suche mehr als 48 px. Für alte Browser
// und feste Abrufe von /favicon.ico liegt daneben app/favicon.ico.
export const size = { width: 96, height: 96 };
export const contentType = "image/png";

export default function Icon() {
  return brandIcon(96);
}
