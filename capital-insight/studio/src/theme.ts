import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";
/** CHARTE CAPITAL INSIGHT : modifier ici change toute la chaîne. */
export const C = {
  nuit: "#101820", nuit2: "#17232E", nuit3: "#243442",
  vert: "#19C994", rouge: "#FF6257", ambre: "#F0B752",
  blanc: "#F4F6F8", acier: "#8795A5", texte2: "#B4BFCA",
};
export const TITRE = "Montserrat CI", TEXTE = "Inter CI";
export const M = 120; // marge de sécurité
export const col = (c?: string) => (c === "red" ? C.rouge : c === "amber" ? C.ambre : c === "grey" ? C.acier : c === "white" ? C.blanc : C.vert);
if (typeof document !== "undefined") {
  loadFont({ family: TITRE, url: staticFile("fonts/montserrat-800.woff2"), weight: "800" });
  for (const w of ["400", "500", "600", "700"]) loadFont({ family: TEXTE, url: staticFile(`fonts/inter-${w}.woff2`), weight: w });
}
