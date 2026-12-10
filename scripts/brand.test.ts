import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { coordinate, decimal, fixed } from "./brand-path.ts";
import { BRANDS, drawName, nameFont, pathBounds, writeBrand } from "./brand.ts";

const sha256 = (text: string) =>
  createHash("sha256").update(text).digest("hex");

// The expected values below were checked against an independent build. A change to the font file changes the names'
// outlines on purpose: check the new logos by eye, then write the new values here.
test("draws a name's outlines and bounds exactly", async () => {
  const font = await nameFont();
  const tangerina = drawName(font, "Tangerina");
  assert.equal(
    sha256(tangerina.data),
    "84699012ccaf8ded89e0f46f008036c599b69d3b662058cb8bc68716f96fa20a",
  );
  assert.deepEqual(
    tangerina.bounds,
    [
      24.82876407634467, 0.27702455536346093, 131.91311027542918,
      23.471096134185792,
    ],
  );
  // Accents and a ligature: composite glyphs, marks placed by the font and a substitution.
  const accented = drawName(font, "Ação Éxö ﬁ");
  assert.equal(
    sha256(accented.data),
    "ca35a9cd45770a4aff8008b23497a674a9b758953d75a3732cf530de2ccf8744",
  );
  assert.deepEqual(
    accented.bounds,
    [24.439385662029963, -4.354685811972011, 143.24249999999998, 23.22890625],
  );
});

// Sine, cosine and arctangent may round their last bit differently on another system, so arcs are checked to 1e-12.
const assertClose = (actual: number[], expected: number[]) =>
  actual.forEach((value, index) =>
    assert.ok(
      Math.abs(value - expected[index]!) < 1e-12,
      `${actual} is not ${expected}`,
    ),
  );

test("measures SVG path data with arcs, curves and relative commands", () => {
  assertClose(
    pathBounds(
      "M9.64 12.919A5.346 5.346 0 1 0 2.62 6.881A5.346 5.346 0 0 0 9.64 12.919ZM6.954 10.233A2.532 2.532 0 1 1 10.376 7.489A2.532 2.532 0 0 1 6.954 10.233Z",
    ),
    [
      2.5269517285017886, 2.527433660347892, 13.219541727420971,
      13.219523524390246,
    ],
  );
  assertClose(
    pathBounds("m2 2h3v3l-1 1q1 1 2 0c1 0 2 1 1 2a2 3 30 0 1 2 2z"),
    [2.0, 2.0, 9.008685994791122, 9.999999999999998],
  );
  // Exponents, and arc flags that touch the next number.
  assert.deepEqual(pathBounds("M1e-3 0L2e0 2Z"), [0.001, 0, 2, 2]);
  assertClose(
    pathBounds("M0 0a1 1 0 012 0z"),
    pathBounds("M0 0a1 1 0 0 1 2 0z"),
  );
  // Without arcs, every step is exact.
  assert.deepEqual(pathBounds("M1 1Q5 9 9 1C9 5 1 5 1 1Z"), [1, 1, 9, 5]);
  assert.throws(() => pathBounds("M0 0S1 1 2 2"), /does not draw/);
});

test("rounds a tie to the even digit and keeps the sign of a negative zero", () => {
  assert.equal(fixed(0.0625, 3), "0.062");
  assert.equal(fixed(0.0005, 3), "0.001");
  assert.equal(fixed(131.8675, 3), "131.868");
  assert.equal(fixed(2.675, 3), "2.675");
  assert.equal(fixed(-0.0004, 3), "-0.000");
  assert.equal(coordinate(-0.0004), "-0");
  assert.equal(coordinate(10), "10");
  assert.equal(coordinate(2.5), "2.5");
  assert.equal(decimal(-0.0004), "-0.0");
  assert.equal(decimal(24), "24.0");
  assert.equal(decimal(131.8674), "131.867");
});

// A brand with a product icon has one symbol in the icon's own colors; any other brand has a black and a white one.
const PRODUCT_BRANDS = ["deformable"];

test("writes an SVG and a PNG of each logo and symbol, at their sizes", async (context) => {
  const folder = mkdtempSync(join(tmpdir(), "forma-brand-"));
  context.after(() => rmSync(folder, { recursive: true, force: true }));
  await writeBrand(folder);
  const expected = BRANDS.flatMap(([brand]) =>
    [
      `${brand}-logo-black`,
      `${brand}-logo-white`,
      ...(PRODUCT_BRANDS.includes(brand)
        ? [`${brand}-symbol`]
        : [`${brand}-symbol-black`, `${brand}-symbol-white`]),
    ].flatMap((name) => [`${name}.png`, `${name}.svg`]),
  );
  assert.deepEqual(readdirSync(folder).sort(), expected.sort());
  for (const file of expected.filter((name) => name.endsWith(".png"))) {
    const { width, height } = await sharp(join(folder, file)).metadata();
    if (file.includes("-symbol"))
      assert.deepEqual([width, height], [1024, 1024], file);
    else assert.equal(height, 400, file);
  }
});

// A product icon holds a copy of its brand's mark, so a new mark needs a new product icon too.
test("draws each product icon's glyph with its brand's mark", () => {
  const assets = fileURLToPath(new URL("../src/assets/", import.meta.url));
  const files = readdirSync(join(assets, "product-icons"));
  assert.ok(files.length > 0);
  for (const file of files) {
    const mark = /<path d="([^"]+)"/.exec(
      readFileSync(join(assets, "icons", file), "utf8"),
    )?.[1];
    const paths = [
      ...readFileSync(join(assets, "product-icons", file), "utf8").matchAll(
        /<path [^>]*\bd="([^"]+)"/g,
      ),
    ].map((match) => match[1]);
    assert.ok(mark, `src/assets/icons/${file} has no path`);
    assert.ok(
      paths.includes(mark),
      `src/assets/product-icons/${file} does not draw the mark of src/assets/icons/${file}`,
    );
  }
});
