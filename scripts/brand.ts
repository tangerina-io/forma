/*
 * Builds the brand files the website's Brand page offers for download: a logo and a symbol for each brand in BRANDS,
 * each as SVG and PNG. The release workflow builds them, zips them and uploads them to the assets bucket under
 * forma/brand/.
 *
 * Run it from the repository's root:
 *
 *     node scripts/brand.ts FOLDER
 *
 * A brand with a product icon in src/assets/product-icons/ uses that icon as its symbol, in its own colors: 6 files,
 * `<brand>-logo-<black|white>.<svg|png>` and `<brand>-symbol.<svg|png>`. Any other brand uses its mark from
 * src/assets/icons/: 8 files, `<brand>-<logo|symbol>-<black|white>.<svg|png>`. The name in a logo is drawn as outlines
 * of Inter, so the files need no font.
 *
 * The geometry copies src/components/global/Logo.astro, with 1em = 24 units:
 * - the symbol is the 24-unit icon, moved by (-0.125em, -0.1em); a product icon instead is a square twice the name's
 *   cap height, centered on the cap height, 0.55 cap heights from the name's first letter;
 * - the name starts 1em from the left (0.75em symbol room + 0.25em gap);
 * - the name is Inter at weight 600, letter-spacing -0.02em, its cap height centered on the 0.8em symbol room.
 * Change this file together with Logo.astro. Every brand uses the same geometry, so a product's logo lines up with
 * the Tangerina logo.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { type Instance, instantiate } from "./brand-font.ts";
import {
  type Bounds,
  BoundsPen,
  decimal,
  drawSvgPath,
  PathPen,
  short,
  TeePen,
} from "./brand-path.ts";

const ICONS = fileURLToPath(new URL("../src/assets/icons/", import.meta.url));
const PRODUCT_ICONS = fileURLToPath(
  new URL("../src/assets/product-icons/", import.meta.url),
);
const FONT = fileURLToPath(
  new URL("../src/assets/fonts/inter-variable.woff2", import.meta.url),
);

/**
 * Each brand: its icon in src/assets/icons/, its product icon in src/assets/product-icons/ if it has one, and the name
 * written beside it. Tangerina first, then the products in product order. A new brand also needs its entry in the
 * website's Brand page, after a release has uploaded it.
 */
export const BRANDS = [
  ["tangerina", "Tangerina"],
  ["deformable", "Deformable"],
] as const;

const EM = 24.0;
const COLORS = { black: "#151414", white: "#ffffff" } as const;
const WEIGHT = 600;
// The website draws the logo at 1.25rem (20px), where the browser picks the optical size 20.
const OPTICAL_SIZE = 20;
const LETTER_SPACING = -0.02 * EM;
// The symbol's place in a logo, as the logo's translate.
const [SYMBOL_X, SYMBOL_Y] = [-0.125 * EM, -0.1 * EM];
// A product icon in a logo, in cap heights of the name: its size, and the gap from its edge to the name's first letter.
// A square tile reads larger than a mark, so it stands taller beside the name.
const TILE_SIZE_CAPS = 2.0;
const TILE_GAP_CAPS = 0.55;

/** The `d` of the icon's one path. */
const iconPath = (brand: string) => {
  const match = /<path d="([^"]+)"/.exec(
    readFileSync(join(ICONS, `${brand}.svg`), "utf8"),
  );
  if (!match) throw new Error(`src/assets/icons/${brand}.svg has no path`);
  return match[1]!;
};

/** What the brand's product icon draws inside its `<svg>`, or `undefined` for a brand without one. */
const productIcon = (brand: string) => {
  const file = join(PRODUCT_ICONS, `${brand}.svg`);
  if (!existsSync(file)) return undefined;
  const match = /<svg[^>]*>\n?([\s\S]*?)\n?<\/svg>/.exec(
    readFileSync(file, "utf8"),
  );
  if (!match)
    throw new Error(`src/assets/product-icons/${brand}.svg has no <svg>`);
  return match[1]!;
};

/** A whole SVG file. `box` holds the x, y, width and height of its `viewBox`, as written. */
const svg = (box: [string, string, string, string], body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.join(" ")}" width="${box[2]}" height="${box[3]}">\n${body}\n</svg>\n`;

// The first of two equal values, as in the bounds of scripts/brand-path.ts.
const smaller = (a: number, b: number) => (b < a ? b : a);
const larger = (a: number, b: number) => (b > a ? b : a);

/** The font of the names: Inter at the logo's weight and optical size. */
export const nameFont = () =>
  instantiate(FONT, { wght: WEIGHT, opsz: OPTICAL_SIZE });

/** A name as it sits in a logo: its outlines as SVG path data, and their bounds. */
export const drawName = (
  font: Instance,
  name: string,
): { data: string; bounds: Bounds } => {
  const scale = EM / font.unitsPerEm;
  // The symbol's room is 0.8em tall from the top; the name's cap height is centered on it.
  const baseline = 0.4 * EM + (font.capHeight * scale) / 2;
  const path = new PathPen();
  const bounds = new BoundsPen();
  const pen = new TeePen(path, bounds);
  let x = 1.0 * EM;
  for (const glyph of font.shape(name)) {
    font.draw(
      glyph.glyph,
      [
        scale,
        0,
        0,
        -scale,
        x + glyph.xOffset * scale,
        baseline - glyph.yOffset * scale,
      ],
      pen,
    );
    x += glyph.xAdvance * scale + LETTER_SPACING;
  }
  if (!bounds.bounds) throw new Error(`"${name}" draws nothing`);
  return { data: path.data, bounds: bounds.bounds };
};

/** The bounds of SVG path data, curves included. */
export const pathBounds = (data: string): Bounds => {
  const pen = new BoundsPen();
  drawSvgPath(data, pen);
  if (!pen.bounds) throw new Error(`the path draws nothing: ${data}`);
  return pen.bounds;
};

/** Every SVG file of the brands, by file name. */
export const brandSvgs = async (): Promise<Map<string, string>> => {
  const font = await nameFont();
  const files = new Map<string, string>();
  for (const [brand, name] of BRANDS) {
    const symbol = iconPath(brand);
    const tile = productIcon(brand);
    const { data, bounds: nameBounds } = drawName(font, name);
    const [nx0, ny0, nx1, ny1] = nameBounds;
    // The product icon's square, centered on the cap height as the name is centered on the symbol room.
    const cap = (font.capHeight * EM) / font.unitsPerEm;
    const tileSize = TILE_SIZE_CAPS * cap;
    const tileX = nx0 - TILE_GAP_CAPS * cap - tileSize;
    const tileY = 0.4 * EM - tileSize / 2;
    const [mx0, my0, mx1, my1] = tile
      ? [tileX, tileY, tileX + tileSize, tileY + tileSize]
      : pathBounds(symbol).map(
          (value, index) => value + (index % 2 ? SYMBOL_Y : SYMBOL_X),
        );
    const [x0, y0] = [smaller(mx0!, nx0), smaller(my0!, ny0)];
    const [x1, y1] = [larger(mx1!, nx1), larger(my1!, ny1)];

    // The logo: symbol and name, cut to the drawing's edges. A product icon keeps its own colors; only the name takes
    // the logo's color.
    for (const [color, fill] of Object.entries(COLORS)) {
      const mark = tile
        ? `<g transform="matrix(${short(tileSize / EM)} 0 0 ${short(tileSize / EM)} ${short(tileX)} ${short(tileY)})">\n${tile}\n</g>`
        : `<path transform="translate(${short(SYMBOL_X)} ${short(SYMBOL_Y)})" d="${symbol}" fill="${fill}"/>`;
      files.set(
        `${brand}-logo-${color}.svg`,
        svg(
          [decimal(x0), decimal(y0), decimal(x1 - x0), decimal(y1 - y0)],
          `${mark}\n<path d="${data}" fill="${fill}"/>`,
        ),
      );
    }
    // The symbol: the 24-unit square frame, so it fits square places such as profile pictures. A product icon is one
    // file in its own colors, for light and dark backgrounds alike.
    if (tile)
      files.set(
        `${brand}-symbol.svg`,
        svg(["0", "0", decimal(EM), decimal(EM)], tile),
      );
    else
      for (const [color, fill] of Object.entries(COLORS))
        files.set(
          `${brand}-symbol-${color}.svg`,
          svg(
            ["0", "0", decimal(EM), decimal(EM)],
            `<path d="${symbol}" fill="${fill}"/>`,
          ),
        );
  }
  return files;
};

/** Writes every brand file into `folder`: each SVG, and a PNG of it, symbols 1024 px square, logos 400 px tall. */
export const writeBrand = async (folder: string): Promise<string[]> => {
  mkdirSync(folder, { recursive: true });
  const written: string[] = [];
  for (const [file, content] of await brandSvgs()) {
    const svgPath = join(folder, file);
    writeFileSync(svgPath, content);
    const pngPath = svgPath.replace(/\.svg$/, ".png");
    await sharp(Buffer.from(content), { density: 2400 })
      .resize(/-symbol[.-]/.test(file) ? { width: 1024 } : { height: 400 })
      .png({ compressionLevel: 9 })
      .toFile(pngPath);
    written.push(svgPath, pngPath);
  }
  return written;
};

const main = async (args: string[]) => {
  if (args.length !== 1) {
    console.error("usage: node scripts/brand.ts FOLDER");
    return 2;
  }
  try {
    for (const file of await writeBrand(args[0]!)) console.log(file);
    return 0;
  } catch (error) {
    console.error(`error: ${(error as Error).message}`);
    return 1;
  }
};

// Run, not imported, as its test imports `drawName` and `writeBrand`.
if (process.argv[1] === fileURLToPath(import.meta.url))
  process.exitCode = await main(process.argv.slice(2));
