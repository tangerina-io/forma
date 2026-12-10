/*
 * The font half of the brand build (scripts/brand.ts): reads the variable Inter of src/assets/fonts/, sets it to one
 * weight and optical size, shapes a name and draws its outlines.
 *
 * The outlines are the font's own points moved by its glyph variations at that location, kept as exact decimals, not
 * rounded to whole font units, and every step adds and multiplies in one fixed order, so the files stay the same byte
 * for byte (see scripts/brand-path.ts). HarfBuzz shapes the name, which places each letter and applies the kerning.
 */
import { readFileSync } from "node:fs";
import * as harfbuzz from "harfbuzzjs";
import woff2 from "wawoff2";
import {
  combine,
  type Drawing,
  type Matrix,
  type Point,
  TransformPen,
} from "./brand-path.ts";

/** One letter of a shaped name: its glyph, and its advance and offset in font units. */
export interface ShapedGlyph {
  glyph: number;
  xAdvance: number;
  xOffset: number;
  yOffset: number;
}

/** A font set to one location of its design axes. */
export interface Instance {
  /** The font units in one em. */
  unitsPerEm: number;
  /** The height of a capital letter, in font units. */
  capHeight: number;
  /** The glyphs of `text` after shaping, in order. */
  shape(text: string): ShapedGlyph[];
  /** Draws a glyph through `matrix`, from font units, where y grows up. */
  draw(glyph: number, matrix: Matrix, pen: Drawing): void;
}

const ON_CURVE = 0x01;
const CUBIC = 0x80;

/** A simple glyph: its points, which of them are on the curve, and the last point of each contour. */
interface Outline {
  kind: "outline";
  points: Point[];
  flags: number[];
  ends: number[];
  xMin: number;
}

/** A composite glyph: other glyphs, each placed by a matrix. */
interface Composite {
  kind: "composite";
  components: { glyph: number; matrix: Matrix }[];
}

type Glyph = Outline | Composite | { kind: "empty" };

/** One set of point moves of the glyph variations, and the region of the design space where it applies. */
interface Variation {
  axes: Map<string, [number, number, number]>;
  // A point with no move of its own is null: it follows its neighbours.
  deltas: (Point | null)[];
}

/** Half away from zero only at a tie above zero: the rounding of font units, floor(x + 0.5). */
const roundUnits = (value: number) => Math.floor(value + 0.5);

/** A 2.14 fixed-point number, as the font stores normalized coordinates. */
const f2dot14 = (value: number) => value / (1 << 14);

/** The tables of an OpenType font, by tag. */
const readTables = (font: Uint8Array) => {
  const view = new DataView(font.buffer, font.byteOffset, font.byteLength);
  const tables = new Map<string, DataView>();
  const count = view.getUint16(4);
  for (let index = 0; index < count; index++) {
    const record = 12 + index * 16;
    const tag = String.fromCharCode(...font.subarray(record, record + 4));
    const offset = view.getUint32(record + 8);
    const length = view.getUint32(record + 12);
    tables.set(
      tag,
      new DataView(font.buffer, font.byteOffset + offset, length),
    );
  }
  return (tag: string) => {
    const table = tables.get(tag);
    if (!table) throw new Error(`the font has no ${tag} table`);
    return table;
  };
};

const tagAt = (view: DataView, offset: number) =>
  String.fromCharCode(
    view.getUint8(offset),
    view.getUint8(offset + 1),
    view.getUint8(offset + 2),
    view.getUint8(offset + 3),
  );

/** Reads glyph `index` of the glyf table. */
const readGlyph = (glyf: DataView, loca: number[], index: number): Glyph => {
  const start = loca[index]!;
  if (loca[index + 1]! === start) return { kind: "empty" };
  const view = new DataView(
    glyf.buffer,
    glyf.byteOffset + start,
    loca[index + 1]! - start,
  );
  const contours = view.getInt16(0);
  const xMin = view.getInt16(2);
  let offset = 10;
  if (contours < 0) {
    const components: Composite["components"] = [];
    for (;;) {
      const flags = view.getUint16(offset);
      const glyph = view.getUint16(offset + 2);
      offset += 4;
      if (!(flags & 0x0002))
        throw new Error(
          `glyph ${index} places a component by its points, which the brand build does not draw`,
        );
      let x: number;
      let y: number;
      if (flags & 0x0001) {
        [x, y] = [view.getInt16(offset), view.getInt16(offset + 2)];
        offset += 4;
      } else {
        [x, y] = [view.getInt8(offset), view.getInt8(offset + 1)];
        offset += 2;
      }
      let matrix: Matrix = [1, 0, 0, 1, x, y];
      if (flags & 0x0008) {
        const scale = f2dot14(view.getInt16(offset));
        offset += 2;
        matrix = [scale, 0, 0, scale, x, y];
      } else if (flags & 0x0040) {
        matrix = [
          f2dot14(view.getInt16(offset)),
          0,
          0,
          f2dot14(view.getInt16(offset + 2)),
          x,
          y,
        ];
        offset += 4;
      } else if (flags & 0x0080) {
        matrix = [
          f2dot14(view.getInt16(offset)),
          f2dot14(view.getInt16(offset + 2)),
          f2dot14(view.getInt16(offset + 4)),
          f2dot14(view.getInt16(offset + 6)),
          x,
          y,
        ];
        offset += 8;
      }
      components.push({ glyph, matrix });
      if (!(flags & 0x0020)) break;
    }
    return { kind: "composite", components };
  }
  const ends: number[] = [];
  for (let contour = 0; contour < contours; contour++)
    ends.push(view.getUint16(offset + contour * 2));
  offset += contours * 2;
  offset += 2 + view.getUint16(offset);
  const count = contours ? ends[ends.length - 1]! + 1 : 0;
  const flags: number[] = [];
  while (flags.length < count) {
    const flag = view.getUint8(offset++);
    flags.push(flag);
    if (flag & 0x08) {
      const repeat = view.getUint8(offset++);
      for (let copy = 0; copy < repeat; copy++) flags.push(flag);
    }
  }
  const coordinates = (short: number, same: number) => {
    const values: number[] = [];
    let value = 0;
    for (const flag of flags) {
      if (flag & short) {
        const step = view.getUint8(offset++);
        value += flag & same ? step : -step;
      } else if (!(flag & same)) {
        value += view.getInt16(offset);
        offset += 2;
      }
      values.push(value);
    }
    return values;
  };
  const xs = coordinates(0x02, 0x10);
  const ys = coordinates(0x04, 0x20);
  if (flags.some((flag) => flag & CUBIC))
    throw new Error(
      `glyph ${index} has cubic points, which the brand build does not draw`,
    );
  return {
    kind: "outline",
    points: xs.map((x, point): Point => [x, ys[point]!]),
    flags,
    ends,
    xMin,
  };
};

/** Reads packed point numbers; null means every point of the glyph. */
const readPoints = (
  view: DataView,
  start: number,
): [number[] | null, number] => {
  let offset = start;
  let count = view.getUint8(offset++);
  if (count & 0x80) count = ((count & 0x7f) << 8) | view.getUint8(offset++);
  if (count === 0) return [null, offset];
  const steps: number[] = [];
  while (steps.length < count) {
    const header = view.getUint8(offset++);
    const run = (header & 0x7f) + 1;
    for (let index = 0; index < run; index++) {
      if (header & 0x80) {
        steps.push(view.getUint16(offset));
        offset += 2;
      } else steps.push(view.getUint8(offset++));
    }
  }
  let point = 0;
  return [steps.map((step) => (point += step)), offset];
};

/** Reads `count` packed deltas. */
const readDeltas = (
  view: DataView,
  start: number,
  count: number,
): [number[], number] => {
  let offset = start;
  const deltas: number[] = [];
  while (deltas.length < count) {
    const header = view.getUint8(offset++);
    const run = (header & 0x3f) + 1;
    const size = header & 0xc0;
    for (let index = 0; index < run; index++) {
      if (size === 0x80) deltas.push(0);
      else if (size === 0xc0) {
        deltas.push(view.getInt32(offset));
        offset += 4;
      } else if (size === 0x40) {
        deltas.push(view.getInt16(offset));
        offset += 2;
      } else deltas.push(view.getInt8(offset++));
    }
  }
  return [deltas, offset];
};

/** The variations of one glyph, from the gvar table, for a glyph of `pointCount` points with its four metric points. */
const readVariations = (
  gvar: DataView,
  axisTags: string[],
  glyph: number,
  pointCount: number,
): Variation[] => {
  const axisCount = gvar.getUint16(4);
  const sharedCount = gvar.getUint16(6);
  const sharedOffset = gvar.getUint32(8);
  const long = gvar.getUint16(14) & 1;
  const dataStart = gvar.getUint32(16);
  const at = (index: number) =>
    long ? gvar.getUint32(20 + index * 4) : gvar.getUint16(20 + index * 2) * 2;
  const start = at(glyph);
  const end = at(glyph + 1);
  if (start === end) return [];
  const view = new DataView(
    gvar.buffer,
    gvar.byteOffset + dataStart + start,
    end - start,
  );
  const tuple = (source: DataView, offset: number) =>
    axisTags.map((_, axis) => f2dot14(source.getInt16(offset + axis * 2)));
  const shared = Array.from({ length: sharedCount }, (_, index) =>
    tuple(gvar, sharedOffset + index * axisCount * 2),
  );
  const header = view.getUint16(0);
  let dataOffset = view.getUint16(2);
  let sharedPoints: number[] | null = [];
  if (header & 0x8000)
    [sharedPoints, dataOffset] = readPoints(view, dataOffset);
  const variations: Variation[] = [];
  let offset = 4;
  for (let index = 0; index < (header & 0x0fff); index++) {
    const size = view.getUint16(offset);
    const flags = view.getUint16(offset + 2);
    offset += 4;
    let peak: number[];
    if (flags & 0x8000) {
      peak = tuple(view, offset);
      offset += axisCount * 2;
    } else peak = shared[flags & 0x0fff]!;
    let lower: number[];
    let upper: number[];
    if (flags & 0x4000) {
      lower = tuple(view, offset);
      upper = tuple(view, offset + axisCount * 2);
      offset += axisCount * 4;
    } else {
      lower = peak.map((value) => Math.min(value, 0.0));
      upper = peak.map((value) => Math.max(value, 0.0));
    }
    const axes = new Map<string, [number, number, number]>();
    axisTags.forEach((tag, axis) => {
      const region: [number, number, number] = [
        lower[axis]!,
        peak[axis]!,
        upper[axis]!,
      ];
      if (region.some((value) => value !== 0)) axes.set(tag, region);
    });
    let points = sharedPoints;
    let position = dataOffset;
    if (flags & 0x2000) [points, position] = readPoints(view, position);
    const numbers =
      points ?? Array.from({ length: pointCount }, (_, point) => point);
    const [xs, afterX] = readDeltas(view, position, numbers.length);
    const [ys] = readDeltas(view, afterX, numbers.length);
    const deltas: (Point | null)[] = new Array(pointCount).fill(null);
    numbers.forEach((point, at) => {
      if (point >= 0 && point < pointCount) deltas[point] = [xs[at]!, ys[at]!];
    });
    variations.push({ axes, deltas });
    dataOffset += size;
  }
  return variations;
};

/**
 * The moves of the points of one coordinate (0 for x, 1 for y) that carry none, between two reference points: the
 * reference's own move outside their span, and a linear blend inside it.
 */
const interpolate = (
  points: Point[],
  from: Point,
  fromDelta: Point,
  to: Point,
  toDelta: Point,
  axis: 0 | 1,
): number[] => {
  let [x1, x2, d1, d2] = [from[axis], to[axis], fromDelta[axis], toDelta[axis]];
  if (x1 === x2) return points.map(() => (d1 === d2 ? d1 : 0));
  if (x1 > x2) [x1, x2, d1, d2] = [x2, x1, d2, d1];
  const scale = (d2 - d1) / (x2 - x1);
  return points.map((point) => {
    const x = point[axis];
    if (x <= x1) return d1;
    if (x >= x2) return d2;
    return d1 + (x - x1) * scale;
  });
};

/** Fills in the moves of the points of one contour that carry none, from their nearest neighbours that do. */
const inferContour = (deltas: (Point | null)[], points: Point[]): Point[] => {
  if (!deltas.includes(null)) return deltas as Point[];
  const known = deltas.flatMap((delta, index) =>
    delta === null ? [] : [index],
  );
  if (known.length === 0) return deltas.map((): Point => [0, 0]);
  const out: Point[] = [];
  const span = (start: number, end: number, from: number, to: number) => {
    const between = points.slice(start, end);
    const xs = interpolate(
      between,
      points[from]!,
      deltas[from]!,
      points[to]!,
      deltas[to]!,
      0,
    );
    const ys = interpolate(
      between,
      points[from]!,
      deltas[from]!,
      points[to]!,
      deltas[to]!,
      1,
    );
    xs.forEach((x, index) => out.push([x, ys[index]!]));
  };
  let start = known[0]!;
  if (start !== 0) span(0, start, start, known[known.length - 1]!);
  out.push(deltas[start]!);
  for (const end of known.slice(1)) {
    if (end - start > 1) span(start + 1, end, start, end);
    out.push(deltas[end]!);
    start = end;
  }
  if (start !== deltas.length - 1)
    span(start + 1, deltas.length, start, known[0]!);
  return out;
};

/** The scalar of a variation's region on one axis at `value`, or 0 when the region does not reach it. */
const regionScalar = (
  [lower, peak, upper]: [number, number, number],
  value: number,
) => {
  if (value === peak) return 1.0;
  if (value <= lower || upper <= value) return 0.0;
  return value < peak
    ? (value - lower) / (peak - lower)
    : (upper - value) / (upper - peak);
};

/**
 * Reads the variable font at `path`, WOFF2 or TrueType, and sets it to `location`, design values by axis tag, such as
 * `{ wght: 600, opsz: 20 }`. Every axis of the font must be set.
 */
export const instantiate = async (
  path: string,
  location: Record<string, number>,
): Promise<Instance> => {
  const source = readFileSync(path);
  const bytes =
    source.subarray(0, 4).toString("latin1") === "wOF2"
      ? await woff2.decompress(source)
      : new Uint8Array(source);
  const table = readTables(bytes);

  const head = table("head");
  const unitsPerEm = head.getUint16(18);
  const longOffsets = head.getInt16(50) === 1;
  const glyphCount = table("maxp").getUint16(4);
  const locaTable = table("loca");
  const loca = Array.from({ length: glyphCount + 1 }, (_, index) =>
    longOffsets
      ? locaTable.getUint32(index * 4)
      : locaTable.getUint16(index * 2) * 2,
  );
  const glyf = table("glyf");
  const metricCount = table("hhea").getUint16(34);
  const hmtx = table("hmtx");
  const metrics = (glyph: number) => {
    const last = Math.min(glyph, metricCount - 1);
    const advance = hmtx.getUint16(last * 4);
    const leftSideBearing =
      glyph < metricCount
        ? hmtx.getInt16(glyph * 4 + 2)
        : hmtx.getInt16(metricCount * 4 + (glyph - metricCount) * 2);
    return { advance, leftSideBearing };
  };

  // The design axes, and the location on each as a normalized value from -1 to 1, mapped by avar and kept to 2.14.
  const fvar = table("fvar");
  const axisCount = fvar.getUint16(8);
  const axisSize = fvar.getUint16(10);
  const axisTags: string[] = [];
  const normalized = new Map<string, number>();
  const avar = (() => {
    try {
      return table("avar");
    } catch {
      return null;
    }
  })();
  let segmentOffset = 8;
  for (let axis = 0; axis < axisCount; axis++) {
    const record = fvar.getUint16(4) + axis * axisSize;
    const tag = tagAt(fvar, record);
    const [lower, fallback, upper] = [0, 4, 8].map(
      (step) => fvar.getInt32(record + 4 + step) / 65536,
    ) as [number, number, number];
    axisTags.push(tag);
    if (!(tag in location)) throw new Error(`set the font's ${tag} axis too`);
    const value = Math.max(Math.min(location[tag]!, upper), lower);
    let mapped = 0.0;
    if (value !== fallback && lower !== upper)
      mapped =
        value < fallback && lower !== fallback
          ? (value - fallback) / (fallback - lower)
          : (value - fallback) / (upper - fallback);
    if (avar) {
      const count = avar.getUint16(segmentOffset);
      const pairs = Array.from(
        { length: count },
        (_, index): [number, number] => [
          f2dot14(avar.getInt16(segmentOffset + 2 + index * 4)),
          f2dot14(avar.getInt16(segmentOffset + 4 + index * 4)),
        ],
      );
      segmentOffset += 2 + count * 4;
      const map = new Map(pairs);
      const keys = [...map.keys()];
      if (keys.length && map.has(mapped)) mapped = map.get(mapped)!;
      else if (keys.length) {
        const [lowest, highest] = [Math.min(...keys), Math.max(...keys)];
        if (mapped < lowest) mapped = mapped + map.get(lowest)! - lowest;
        else if (mapped > highest)
          mapped = mapped + map.get(highest)! - highest;
        else {
          const a = Math.max(...keys.filter((key) => key < mapped));
          const b = Math.min(...keys.filter((key) => key > mapped));
          mapped =
            map.get(a)! +
            ((map.get(b)! - map.get(a)!) * (mapped - a)) / (b - a);
        }
      }
    }
    normalized.set(tag, roundUnits(mapped * (1 << 14)) / (1 << 14));
  }
  for (const tag of Object.keys(location))
    if (!axisTags.includes(tag)) throw new Error(`the font has no ${tag} axis`);
  // The cap height can vary too; the brand build reads it from OS/2 alone, so a font that varies it is refused.
  try {
    const mvar = table("MVAR");
    const recordSize = mvar.getUint16(6);
    for (let index = 0; index < mvar.getUint16(8); index++)
      if (tagAt(mvar, 12 + index * recordSize) === "cpht")
        throw new Error(
          "the font varies its cap height, which the brand build does not read",
        );
  } catch (error) {
    if (!(error as Error).message.startsWith("the font has no")) throw error;
  }
  const capHeight = table("OS/2").getInt16(88);

  const gvar = table("gvar");
  const glyphs = new Map<number, Glyph>();

  /** A glyph at the location: its points moved by every variation whose region reaches it. */
  const instanceGlyph = (index: number): Glyph & { offset: number } => {
    const glyph = readGlyph(glyf, loca, index);
    if (glyph.kind === "empty") return { ...glyph, offset: 0 };
    const { advance, leftSideBearing } = metrics(index);
    const original: Point[] =
      glyph.kind === "outline"
        ? glyph.points.map((point) => [...point] as Point)
        : glyph.components.map(({ matrix }): Point => [matrix[4], matrix[5]]);
    const leftSideX =
      glyph.kind === "outline" ? glyph.xMin - leftSideBearing : 0;
    // The four metric points: left and right side, then top and bottom, which nothing here reads.
    const points: Point[] = [
      ...original,
      [leftSideX, 0],
      [leftSideX + advance, 0],
      [0, 0],
      [0, 0],
    ];
    const ends =
      glyph.kind === "outline"
        ? glyph.ends
        : original.map((_, component) => component);
    let total: Point[] | null = null;
    for (const variation of readVariations(
      gvar,
      axisTags,
      index,
      points.length,
    )) {
      let deltas: (Point | null)[] | null = variation.deltas;
      // Axes in tag order; a region past an axis's limits, or across its default, takes no part.
      for (const tag of [...normalized.keys()].sort()) {
        const region = variation.axes.get(tag);
        if (!region || region[1] === 0) continue;
        const [lower, peak, upper] = region;
        if (!(lower <= peak && peak <= upper) || (lower < 0 && upper > 0)) {
          deltas = null;
          break;
        }
        const scalar = regionScalar(region, normalized.get(tag)!);
        if (scalar === 0) {
          deltas = null;
          break;
        }
        if (scalar !== 1.0)
          deltas = deltas.map((delta) =>
            delta === null ? null : [delta[0] * scalar, delta[1] * scalar],
          );
      }
      if (deltas === null) continue;
      if (deltas.includes(null)) {
        const filled: Point[] = [];
        let start = 0;
        for (const end of [
          ...ends,
          points.length - 4,
          points.length - 3,
          points.length - 2,
          points.length - 1,
        ]) {
          filled.push(
            ...inferContour(
              deltas.slice(start, end + 1),
              points.slice(start, end + 1),
            ),
          );
          start = end + 1;
        }
        deltas = filled;
      }
      const full = deltas as Point[];
      total =
        total === null
          ? full.map((delta) => [...delta] as Point)
          : total.map((sum, point) => [
              sum[0] + full[point]![0],
              sum[1] + full[point]![1],
            ]);
    }
    const moved =
      total === null
        ? points
        : points.map((point, at): Point => [
            point[0] + total[at]![0],
            point[1] + total[at]![1],
          ]);
    if (glyph.kind === "composite") {
      const components = glyph.components.map(
        ({ glyph: base, matrix }, at) => ({
          glyph: base,
          matrix: [
            matrix[0],
            matrix[1],
            matrix[2],
            matrix[3],
            moved[at]![0],
            moved[at]![1],
          ] as Matrix,
        }),
      );
      return { kind: "composite", components, offset: 0 };
    }
    // The outline keeps exact decimals, but its side bearing is in whole units, so the outline shifts by the
    // difference, as in a font saved at this location.
    const outline = moved.slice(0, -4);
    const xMin = Math.min(...outline.map(([x]) => roundUnits(x)));
    const offset = roundUnits(xMin - moved[moved.length - 4]![0]) - xMin;
    return { ...glyph, points: outline, offset };
  };

  const instanced = (index: number) => {
    if (!glyphs.has(index)) glyphs.set(index, instanceGlyph(index));
    return glyphs.get(index) as Glyph & { offset: number };
  };

  // A component's outline keeps its own place: only a glyph drawn by itself shifts by its offset.
  const draw = (
    index: number,
    matrix: Matrix,
    target: Drawing,
    component = false,
  ): void => {
    const glyph = instanced(index);
    if (glyph.kind === "empty") return;
    if (glyph.kind === "composite") {
      for (const part of glyph.components)
        draw(part.glyph, combine(matrix, part.matrix), target, true);
      return;
    }
    const pen = new TransformPen(target, matrix);
    const offset = component ? 0 : glyph.offset;
    let start = 0;
    for (const end of glyph.ends) {
      let contour = glyph.points
        .slice(start, end + 1)
        .map(([x, y]): Point => (offset ? [x + offset, y] : [x, y]));
      let onCurve = glyph.flags
        .slice(start, end + 1)
        .map((flag) => flag & ON_CURVE);
      start = end + 1;
      if (!onCurve.includes(1)) {
        pen.qCurveTo(...contour, null);
      } else {
        // Turned so the contour ends on an on-curve point, where it starts.
        const first = onCurve.indexOf(1) + 1;
        contour = [...contour.slice(first), ...contour.slice(0, first)];
        onCurve = [...onCurve.slice(first), ...onCurve.slice(0, first)];
        pen.moveTo(contour[contour.length - 1]!);
        while (contour.length) {
          const next = onCurve.indexOf(1) + 1;
          if (next === 1) {
            // The last line back to the start is the close itself.
            if (contour.length > 1) pen.lineTo(contour[0]!);
          } else pen.qCurveTo(...contour.slice(0, next));
          contour = contour.slice(next);
          onCurve = onCurve.slice(next);
        }
      }
      pen.closePath();
    }
  };

  const face = new harfbuzz.Face(new harfbuzz.Blob(bytes));
  const font = new harfbuzz.Font(face);
  font.setVariations(
    Object.entries(location).map(
      ([tag, value]) => new harfbuzz.Variation(tag, value),
    ),
  );
  const shape = (text: string): ShapedGlyph[] => {
    const buffer = new harfbuzz.Buffer();
    buffer.addText(text);
    buffer.guessSegmentProperties();
    harfbuzz.shape(font, buffer);
    const positions = buffer.getGlyphPositions();
    return buffer.getGlyphInfos().map((info, index) => ({
      glyph: info.codepoint,
      xAdvance: positions[index]!.xAdvance,
      xOffset: positions[index]!.xOffset,
      yOffset: positions[index]!.yOffset,
    }));
  };

  return {
    unitsPerEm,
    capHeight,
    shape,
    draw: (glyph, matrix, pen) => draw(glyph, matrix, pen),
  };
};
