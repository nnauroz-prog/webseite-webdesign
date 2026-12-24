import { ImageResponse } from "next/og";

import { loadGoogleFont } from "@/lib/og-fonts";

/**
 * App- und Tab-Symbol in der Hafen-Palette: ein „S“ aus der Antiqua der
 * Wortmarke auf Teer, rechts unten der Doppelring aus dem Logo in
 * Signal-Orange (wie das „O“ in SITAL◎). Ersetzt das alte Symbol in
 * Braun, Creme und Gold.
 *
 * app/favicon.ico ist dieselbe Zeichnung in 16, 32 und 48 px, einmal
 * erzeugt und als Datei abgelegt (Next kann favicon.ico nicht per Code
 * liefern). Ändert sich hier etwas, die Datei neu erzeugen.
 */
export async function brandIcon(px: number): Promise<ImageResponse> {
  const font = await loadGoogleFont({ family: "Cormorant Garamond", weight: 500, text: "S" });
  const ring = Math.round(px * 0.3);
  // Tab-Symbole (bis 96 px) zeigt der Browser meist mit 16 oder 32 px. Dort
  // verschwimmen dünne Ringe, deshalb ist der Strich kräftiger. Das große
  // Symbol für den Startbildschirm behält die feine Linie aus dem Logo.
  const strich = px < 128 ? 3 : 1.8;
  // Der kräftige Strich muss in die 22 Einheiten Höhe passen, sonst sind
  // die Ringe oben und unten abgeschnitten.
  const ry = Math.min(10, 11 - strich / 2);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1B1D1E",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            fontFamily: "Cormorant",
            fontWeight: 500,
            fontSize: px * 1.18,
            lineHeight: 1,
            color: "#EEEEEB",
            marginTop: -px * 0.12,
            marginLeft: -px * 0.14,
          }}
        >
          S
        </div>
        <svg
          width={ring * 1.3}
          height={ring}
          viewBox="0 0 30 22"
          style={{ position: "absolute", right: px * 0.08, bottom: px * 0.14 }}
        >
          <g fill="none" stroke="#F45B1E" strokeWidth={strich}>
            <ellipse cx="12" cy="11" rx="10.2" ry={ry} />
            <ellipse cx="18" cy="11" rx="10.2" ry={ry} />
          </g>
        </svg>
      </div>
    ),
    {
      width: px,
      height: px,
      fonts: [{ name: "Cormorant", data: font, style: "normal", weight: 500 }],
    },
  );
}
