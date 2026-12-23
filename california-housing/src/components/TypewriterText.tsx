import { useCurrentFrame, Interactive } from "remotion";
import { THEME } from "../styles/theme";

export const TypewriterText: React.FC<{
  text: string;
  startFrame?: number;
  fontSize?: number;
  color?: string;
  maxWidth?: number;
  align?: "left" | "center";
  speed?: number;
}> = ({
  text,
  startFrame = 0,
  fontSize = 42,
  color = THEME.text.primary,
  maxWidth = 1400,
  align = "center",
  speed = 1.5,
}) => {
  const frame = useCurrentFrame();
  const f = frame - startFrame;
  if (f < 0) return null;

  const charsPerFrame = speed;
  const visibleChars = Math.min(Math.floor(f * charsPerFrame), text.length);
  const displayText = text.slice(0, visibleChars);
  const showCursor = visibleChars < text.length && f % 16 < 10;

  return (
    <Interactive.Div
      name="TypewriterText"
      style={{
        fontSize,
        fontFamily: THEME.font.body,
        fontWeight: 500,
        color,
        maxWidth,
        textAlign: align,
        lineHeight: 1.5,
        letterSpacing: "-0.01em",
      }}
    >
      {displayText}
      {showCursor && (
        <span
          style={{
            display: "inline-block",
            width: 3,
            height: fontSize * 0.85,
            backgroundColor: THEME.accent.red,
            marginLeft: 2,
            verticalAlign: "text-bottom",
          }}
        />
      )}
    </Interactive.Div>
  );
};
