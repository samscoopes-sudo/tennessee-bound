// Precompute Tennessee county SVG paths + centroids (projected) for maps.tsx.
import { readFileSync, writeFileSync } from "node:fs";
import * as topojson from "topojson-client";
import { geoAlbers, geoPath } from "d3-geo";

const tj = JSON.parse(readFileSync("node_modules/us-atlas/counties-10m.json", "utf8"));
const all = topojson.feature(tj, tj.objects.counties);
const tn = {
  type: "FeatureCollection",
  features: all.features.filter((f) => String(f.id).padStart(5, "0").startsWith("47")),
};

const W = 1520, H = 640, PAD = 24;
const proj = geoAlbers().fitExtent([[PAD, PAD], [W - PAD, H - PAD]], tn);
const path = geoPath(proj);

const counties = {};
for (const f of tn.features) {
  const name = f.properties.name;
  const [cx, cy] = path.centroid(f);
  counties[name] = {
    fips: String(f.id).padStart(5, "0"),
    path: path(f),
    cx: Math.round(cx * 10) / 10,
    cy: Math.round(cy * 10) / 10,
  };
}
// merged state outline
const outline = path(topojson.merge(tj, tj.objects.counties.geometries.filter(
  (g) => String(g.id).padStart(5, "0").startsWith("47"))));

// project town lon/lat into the same space for pin placement
const TOWNS = {
  Memphis: [-90.049, 35.149], Jellico: [-83.983, 36.583],
  Gatlinburg: [-83.511, 35.714], "Pigeon Forge": [-83.554, 35.788],
  Clarksville: [-87.359, 36.53], Linden: [-87.839, 35.617],
  Nashville: [-86.781, 36.162], Erwin: [-82.416, 36.146],
  Cookeville: [-85.5, 36.163], Crossville: [-85.027, 35.949],
  Morristown: [-83.293, 36.214], Knoxville: [-83.92, 35.96],
  Chattanooga: [-85.309, 35.045], LaFollette: [-84.12, 36.38],
  Waverly: [-87.794, 36.083],
};
const towns = {};
for (const [name, ll] of Object.entries(TOWNS)) {
  const p = proj(ll);
  if (p) towns[name] = { x: Math.round(p[0] * 10) / 10, y: Math.round(p[1] * 10) / 10 };
}

writeFileSync("src/videos/tn/tn_geo.json",
  JSON.stringify({ viewBox: `0 0 ${W} ${H}`, W, H, outline, counties, towns }));
console.log("tn_geo.json written:", Object.keys(counties).length, "counties,",
  Object.keys(towns).length, "towns");
