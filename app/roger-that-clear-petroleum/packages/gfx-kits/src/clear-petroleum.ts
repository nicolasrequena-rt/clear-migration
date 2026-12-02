import type { BrandKit } from "@rt/schema";
import { CLEAR_LOGO_COLOR_SVG, CLEAR_LOGO_WHITE_SVG, CLEAR_MARK } from "./clear-logos";

/**
 * Brand kit de Clear Petroleum, v1 (spec §10.2).
 * Pantone 1805C #D41920 · 5463C #003745 · Montserrat. Las plantillas + este kit forman el «kit de gráficas»:
 * un video nuevo del mismo cliente lo hereda y solo cambia el contenido.
 */
export const CLEAR_PETROLEUM_KIT: BrandKit = {
  id: "clear-petroleum",
  version: 1,
  name: "CLEAR PETROLEUM",
  colors: {
    primary: "#D41920",
    secondary: "#003745",
    text: "#FFFFFF",
    scrim: "rgba(0,0,0,.35)",
    // Valores medidos del motor original (GRAFICAS_SYNC_EDIT_V01.html).
    palette: {
      teal2: "#0b4b5c",
      teal3: "#1b7c92",
      tealL: "#7fc0cf",
      tealDeep: "#00222c",
      tealDark: "#002630",
      meterLow1: "#9ad3df",
      meterLow2: "#6fb6c7",
      meterMid1: "#0f6379",
      cmpOk1: "#0d5468",
      redHi: "#e11f27",
      redLo: "#b0121a",
      redSoft: "#ff7378",
      cmpBad1: "#e5222a",
      cmpBad2: "#c0141b",
      meterHi: "#ee2a32",
      shadow: "#001218",
      shadowText: "#00141c",
      scrimA: "#00202a",
      scrimB: "#001c26",
      pillFut: "#00232d",
      redShadow: "#500005",
      redShadow2: "#3c0004",
      stageBg: "#05161c",
    },
  },
  pantone: { primary: "1805C", secondary: "5463C" },
  fonts: { display: "Montserrat", weights: [500, 600, 700, 800] },
  logo: { color: CLEAR_LOGO_COLOR_SVG, white: CLEAR_LOGO_WHITE_SVG, mark: CLEAR_MARK, safeMarginPct: 6 },
  motion: { easeIn: "cubic-bezier(.2,.8,.2,1)", inMs: 450, outMs: 350, stagger: 80 },
  layout: { safeAreaPct: { x: 6, y: 8 }, lowerThird: { x: 8, y: 70 } },
  rules: { minOnScreenSec: 1.0, maxSimultaneous: 3, scrim: true },
};
