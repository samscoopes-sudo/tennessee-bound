import { useCurrentFrame, AbsoluteFill } from "remotion";
import { THEME } from "../styles/theme";

export const WarmBackground: React.FC<{
  variant?: "cream" | "warm" | "dark" | "gradient" | "split";
  accentColor?: string;
  children?: React.ReactNode;
}> = ({ variant = "cream", accentColor = THEME.accent.red, children }) => {
  const frame = useCurrentFrame();

  const backgrounds: Record<string, React.CSSProperties> = {
    cream: {
      backgroundColor: THEME.bg.secondary,
    },
    warm: {
      backgroundColor: THEME.bg.primary,
    },
    dark: {
      backgroundColor: THEME.bg.dark,
    },
    gradient: {
      background: `linear-gradient(135deg, ${THEME.bg.primary} 0%, ${THEME.bg.secondary} 50%, ${THEME.bg.warm} 100%)`,
    },
    split: {
      background: `linear-gradient(to right, ${THEME.bg.primary} 55%, ${accentColor}15 55%)`,
    },
  };

  return (
    <AbsoluteFill style={backgrounds[variant]}>
      {/* Subtle warm grain overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at ${50 + Math.sin(frame * 0.005) * 10}% ${50 + Math.cos(frame * 0.003) * 10}%, rgba(232, 133, 58, 0.04) 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />
      {children}
    </AbsoluteFill>
  );
};

export const AccentStripe: React.FC<{
  color?: string;
  position?: "top" | "bottom" | "left";
  thickness?: number;
}> = ({ color = THEME.accent.red, position = "bottom", thickness = 6 }) => {
  const styles: React.CSSProperties =
    position === "top"
      ? { top: 0, left: 0, right: 0, height: thickness }
      : position === "left"
        ? { top: 0, bottom: 0, left: 0, width: thickness }
        : { bottom: 0, left: 0, right: 0, height: thickness };

  return (
    <div
      style={{
        position: "absolute",
        backgroundColor: color,
        ...styles,
      }}
    />
  );
};
