// Run with node app/land-data.mjs ne_110m_land.geojson to regenerate the latitude rows.
// Source: https://github.com/nvkelso/natural-earth-vector/tree/master/geojson (public domain)
import { readFileSync, writeFileSync } from "node:fs";

const { features } = JSON.parse(readFileSync(process.argv[2], "utf8"));
const rings = features.flatMap(feature => feature.geometry.coordinates);

// Store alternating land boundaries instead of sending the entire coastline to each visitor.
const rows = 300;
const result = Array.from({ length: rows }, (_, row) => {
  const latitude = 90 - (row + 0.5) * 180 / rows;
  const crossings = [];
  for (const ring of rings) {
    for (let i = 1; i < ring.length; i++) {
      const [x, y] = ring[i - 1];
      const [x2, y2] = ring[i];
      if ((y > latitude) === (y2 > latitude)) continue;
      crossings.push(Math.round(100 * (x + (latitude - y) * (x2 - x) / (y2 - y))));
    }
  }
  return crossings.sort((a, b) => a - b);
});
writeFileSync(new URL("./land.json", import.meta.url), JSON.stringify(result) + "\n");
