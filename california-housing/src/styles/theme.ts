export const THEME = {
  bg: {
    primary: "#FFFFFF",
    secondary: "#F5F5F5",
    warm: "#FAFAFA",
    accent: "#F0F0F0",
    dark: "#1A1A1A",
    overlay: "rgba(0, 0, 0, 0.5)",
  },
  text: {
    primary: "#1A1A1A",
    secondary: "#4A4A4A",
    muted: "#8A8A8A",
    light: "#FFFFFF",
    accent: "#D4532A",
  },
  accent: {
    red: "#D4532A",
    orange: "#E8853A",
    yellow: "#F2B830",
    teal: "#2A9D8F",
    blue: "#3A7BD5",
    green: "#4CAF50",
    purple: "#7B5EA7",
    coral: "#E76F51",
  },
  city: [
    "#D4532A", // Fresno
    "#E8853A", // Manteca
    "#E76F51", // Mountain House
    "#2A9D8F", // Beaumont
    "#3A7BD5", // Menifee
    "#7B5EA7", // Lake Elsinore
    "#4CAF50", // Elk Grove
    "#F2B830", // Rancho Cordova
    "#D4532A", // Madera
    "#E8853A", // Lancaster
  ],
  font: {
    heading: "'Arial Black', 'Helvetica Neue', sans-serif",
    body: "'Helvetica Neue', 'Arial', sans-serif",
    mono: "'SF Mono', 'Consolas', monospace",
  },
  shadow: {
    soft: "0 4px 20px rgba(44, 36, 22, 0.1)",
    medium: "0 8px 32px rgba(44, 36, 22, 0.15)",
    strong: "0 12px 48px rgba(44, 36, 22, 0.25)",
  },
} as const;
