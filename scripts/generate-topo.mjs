import { createHash } from "node:crypto";
import { writeFile } from "node:fs/promises";
import { contours } from "d3-contour";
import { createNoise4D } from "simplex-noise";

const SEED = process.env.TOPO_SEED ?? "front-range";
const WIDTH = 1600;
const HEIGHT = 1600;
const LEVELS = 14;
const NOISE_SCALE = 360;
const OCTAVES = 3;
const STROKE_WIDTH = 5;
const STROKE_COLOR = "#fff";
const STROKE_OPACITY = 0.14;
const SAMPLE_SPACING = 9;
const PADDING = 3;
const SIMPLIFY_TOLERANCE = 0.75; // SVG pixels

function seededRandom(seed) {
    // The seed initializes the same random sequence and simplex permutations on every run.
    let state = createHash("sha256").update(seed).digest().readUInt32LE();
    return () => {
        state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
        return state / 2 ** 32;
    };
}

const noise4D = createNoise4D(seededRandom(SEED));
const fullTurn = 2 * Math.PI;
const tileColumns = Math.ceil(WIDTH / SAMPLE_SPACING);
const tileRows = Math.ceil(HEIGHT / SAMPLE_SPACING);
const columns = tileColumns + 2 * PADDING;
const rows = tileRows + 2 * PADDING;

function sampleCircle(size, cells) {
    // The radius gives the base octave roughly the same scale as sampling x / NOISE_SCALE.
    const radius = size / (fullTurn * NOISE_SCALE);
    return Array.from({ length: cells }, (_, index) => {
        const angle = fullTurn * (index + 0.5) / cells;
        return [radius * Math.cos(angle), radius * Math.sin(angle)];
    });
}

function elevationAt([xCos, xSin], [yCos, ySin]) {
    let elevation = 0;
    let frequency = 1;
    let amplitude = 1;

    // Both axes complete a circle per tile, so every octave returns to the same
    // 4D point at opposite edges, even as the noise frequency increases.
    for (let octave = 0; octave < OCTAVES; octave++) {
        elevation += amplitude * noise4D(
            xCos * frequency, xSin * frequency,
            yCos * frequency, ySin * frequency,
        );
        frequency *= 2;
        amplitude *= 0.45;
    }

    return elevation;
}

const xCircle = sampleCircle(WIDTH, tileColumns);
const yCircle = sampleCircle(HEIGHT, tileRows);
const elevations = new Float64Array(columns * rows);
let minElevation = Infinity;
let maxElevation = -Infinity;

for (let row = 0; row < rows; row++) {
    const y = yCircle[(row - PADDING + tileRows) % tileRows];
    for (let column = 0; column < columns; column++) {
        // Reuse the opposite edge's samples in the padding so marching squares
        // sees the same cell on both sides of each seam.
        const x = xCircle[(column - PADDING + tileColumns) % tileColumns];
        const elevation = elevationAt(x, y);
        elevations[row * columns + column] = elevation;
        minElevation = Math.min(minElevation, elevation);
        maxElevation = Math.max(maxElevation, elevation);
    }
}

// Keep the thresholds inside the sampled range so neither extreme becomes a level.
const elevationStep = (maxElevation - minElevation) / (LEVELS + 1);
const thresholds = Array.from(
    { length: LEVELS },
    (_, index) => minElevation + (index + 1) * elevationStep,
);

// Marching squares interpolates where each threshold crosses grid edges
// and stitches the crossings into rings around terrain above that elevation.
const terrainContours = contours().size([columns, rows]).thresholds(thresholds)(elevations);

function svgCoordinate(gridCoordinate, cells, size) {
    return Math.round((gridCoordinate - PADDING) * size / cells * 10) / 10;
}

function nearTileEdge([x, y]) {
    return Math.abs(x - PADDING) <= 1 || Math.abs(x - PADDING - tileColumns) <= 1
        || Math.abs(y - PADDING) <= 1 || Math.abs(y - PADDING - tileRows) <= 1;
}

function distanceToSegmentSquared([x, y], [startX, startY], [endX, endY]) {
    const dx = endX - startX;
    const dy = endY - startY;
    const lengthSquared = dx * dx + dy * dy;
    const projection = lengthSquared === 0 ? 0 : ((x - startX) * dx + (y - startY) * dy) / lengthSquared;
    const along = Math.max(0, Math.min(1, projection));
    return (x - startX - along * dx) ** 2 + (y - startY - along * dy) ** 2;
}

function simplifyRing(ring) {
    const gridSpacing = Math.max(WIDTH / tileColumns, HEIGHT / tileRows);
    const toleranceSquared = (SIMPLIFY_TOLERANCE / gridSpacing) ** 2;
    const points = [ring[0]];

    // Keep the furthest vertex whenever a straight segment misses the ring by too much.
    function appendSegment(start, end) {
        let split = -1;
        let maxDistance = toleranceSquared;
        for (let index = start + 1; index < end; index++) {
            const distance = distanceToSegmentSquared(ring[index], ring[start], ring[end]);
            if (distance > maxDistance) {
                maxDistance = distance;
                split = index;
            }
        }

        if (split < 0) {
            points.push(ring[end]);
            return;
        }
        appendSegment(start, split);
        appendSegment(split, end);
    }

    // Preserve both vertices of each edge-crossing segment. Independent
    // simplification on either side could otherwise shift the join.
    let start = 0;
    for (let index = 1; index < ring.length - 1; index++) {
        if (nearTileEdge(ring[index])) {
            appendSegment(start, index);
            start = index;
        }
    }
    appendSegment(start, ring.length - 1);
    return points.length >= 4 ? points : ring;
}

const paths = terrainContours.map(({ coordinates: polygons }) => {
    const rings = polygons.flat();
    const pathData = rings.map((ring) => {
        // The ring already repeats its first point at the end; Z closes it for us.
        const points = simplifyRing(ring).slice(0, -1)
            .map(([x, y]) => `${svgCoordinate(x, tileColumns, WIDTH)},${svgCoordinate(y, tileRows, HEIGHT)}`);
        // Coordinate pairs after the first M point are implicit line commands.
        return `M${points.join(" ")}Z`;
    }).join("");
    return `  <path d="${pathData}"/>`;
});

const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" preserveAspectRatio="xMidYMid slice" overflow="hidden" fill="none" stroke="${STROKE_COLOR}" stroke-width="${STROKE_WIDTH}" stroke-opacity="${STROKE_OPACITY}" stroke-linejoin="round">`,
    ...paths,
    "</svg>",
    "",
].join("\n");

const output = new URL("../public/topo.svg", import.meta.url);
await writeFile(output, svg);

const bytes = Buffer.byteLength(svg);
console.log(`Wrote public/topo.svg: ${columns} × ${rows} samples, ${paths.length} levels, ${bytes} bytes (${(bytes / 1000).toFixed(1)} KB).`);
