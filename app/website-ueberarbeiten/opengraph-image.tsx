import { editorialOgImage, OG_SIZE } from "@/lib/og-editorial";
import { PAKETE } from "@/lib/pakete-data";

export const runtime = "nodejs";
export const alt = `Sitalo: Alte Website überarbeiten lassen, Festpreis ${PAKETE[0].setup}.`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return editorialOgImage({
    variant: "hell",
    eyebrow: "Sitalo · Website überarbeiten",
    headline: "Alte Website? Pflegen, umbauen oder neu.",
    subline: `Wir sehen uns Ihre Seite kostenlos an und sagen Ihnen, was sich lohnt. Neubau zum Festpreis ${PAKETE[0].setup}.`,
    url: "sitalo.de/website-ueberarbeiten",
  });
}
