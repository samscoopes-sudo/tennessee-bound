import { useCurrentFrame, Easing, interpolate, Interactive } from "remotion";
import { THEME } from "../styles/theme";
import { CITIES } from "../data/cities";
import { LocationDot } from "./LocationDot";

const CA_OUTLINE_POINTS = [
  [280, 50], [310, 60], [340, 100], [360, 150], [370, 200],
  [380, 260], [400, 320], [420, 380], [430, 420], [440, 460],
  [450, 500], [460, 540], [470, 580], [490, 620], [510, 660],
  [530, 700], [540, 720], [545, 740], [560, 760], [580, 790],
  [600, 810], [630, 830], [650, 840], [670, 835], [680, 820],
  [690, 800], [700, 780], [710, 750], [700, 720], [680, 700],
  [660, 680], [650, 650], [640, 620], [630, 590], [620, 560],
  [610, 530], [600, 500], [580, 470], [560, 440], [540, 420],
  [520, 400], [500, 380], [480, 350], [460, 320], [440, 290],
  [420, 260], [400, 230], [380, 200], [360, 170], [340, 140],
  [320, 110], [300, 80], [280, 50],
];

function cityToPixel(lng: number, lat: number): [number, number] {
  const x = interpolateLinear(lng, -124.5, -114.1, 240, 740);
  const y = interpolateLinear(lat, 42.0, 32.5, 50, 850);
  return [x, y];
}

function interpolateLinear(val: number, inMin: number, inMax: number, outMin: number, outMax: number) {
  return outMin + ((val - inMin) / (inMax - inMin)) * (outMax - outMin);
}

export const CaliforniaMap: React.FC<{
  activeCityIndex?: number;
  showAllCities?: boolean;
  staggerStart?: number;
  revealDuration?: number;
}> = ({
  activeCityIndex,
  showAllCities = true,
  staggerStart = 30,
  revealDuration = 60,
}) => {
  const frame = useCurrentFrame();

  const outlineProgress = interpolate(frame, [0, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const visiblePoints = Math.floor(outlineProgress * CA_OUTLINE_POINTS.length);
  const fullPath = CA_OUTLINE_POINTS.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ") + " Z";
  const partialPath = CA_OUTLINE_POINTS.slice(0, visiblePoints)
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]} ${p[1]}`)
    .join(" ");

  return (
    <Interactive.Div
      name="California Map"
      style={{
        position: "absolute",
        left: 460,
        top: 40,
        width: 1000,
        height: 920,
      }}
    >
      {/* White card background for map */}
      <div
        style={{
          position: "absolute",
          left: 180,
          top: 10,
          width: 620,
          height: 870,
          backgroundColor: "white",
          borderRadius: 24,
          boxShadow: "0 8px 40px rgba(44, 36, 22, 0.12)",
          opacity: interpolate(frame, [0, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />

      <svg width={1000} height={920} viewBox="0 0 1000 900" style={{ position: "relative", zIndex: 1 }}>
        {/* Filled state shape */}
        {visiblePoints >= CA_OUTLINE_POINTS.length && (
          <path
            d={fullPath}
            fill="#E8DCC8"
            stroke="#B8A88C"
            strokeWidth={2.5}
            strokeLinejoin="round"
          />
        )}
        {/* Drawing animation */}
        {visiblePoints < CA_OUTLINE_POINTS.length && (
          <path
            d={partialPath}
            fill="none"
            stroke="#B8A88C"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>

      {/* City dots */}
      {showAllCities &&
        CITIES.map((city, i) => {
          const [px, py] = cityToPixel(city.coordinates[0], city.coordinates[1]);
          return (
            <LocationDot
              key={city.name}
              x={px}
              y={py}
              label={city.name}
              color={THEME.city[i]}
              startFrame={staggerStart + i * Math.floor(revealDuration / CITIES.length)}
              active={activeCityIndex === i}
              size={activeCityIndex === i ? 20 : 14}
            />
          );
        })}
    </Interactive.Div>
  );
};
