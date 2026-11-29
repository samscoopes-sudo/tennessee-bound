// Tennessee Bound — VOX PAPER skin of the Dossier kit (same components, new palette/fonts).
import "@fontsource/courier-prime/400.css";
import "@fontsource/courier-prime/700.css";
import "@fontsource/libre-baskerville/400.css";
import "@fontsource/libre-baskerville/700.css";
import "@fontsource/oswald/500.css";
import "@fontsource/oswald/700.css";

export const T = {
  color: {
    desk: "#E7DEC9",        // warm paper desk (Vox cream)
    paper: "#FBF8F1",       // print paper
    paperEdge: "#FFFFFF",   // white cut-out border
    ink: "#2A2420",         // dark warm brown ink
    inkSoft: "rgba(42,36,32,0.80)",
    tape: "#CBB68B",        // kraft masking-tape label
    tapeText: "#2A2420",
    red: "#E63946",         // Vox red pen / circles / arrows
    highlight: "#FFD400",   // Vox highlighter yellow
    title: "#2A2420",
  },
  font: {
    mono: "'Courier Prime', 'Courier New', monospace",
    serif: "'Libre Baskerville', Georgia, serif",
    display: "'Oswald', 'Arial Narrow', sans-serif", // Vox slam headlines
  },
  shape: { printBorder: 0.05, shadow: "0 16px 34px rgba(60,45,25,0.30), 0 3px 8px rgba(60,45,25,0.28)", pin: 9 },
  motion: {
    printIn: { damping: 15, stiffness: 140, mass: 0.9 },
    snappy: { damping: 20, stiffness: 260, mass: 0.6 },
    push: 0.045,
  },
};
