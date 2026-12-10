/*
 * Packs docs/ into docs.tar.gz, the copy of one release's documentation that the Help site builds that version's pages
 * from. The release workflow uploads it under forma/releases/v<version>/docs.tar.gz of the assets bucket.
 *
 * The archive holds every file of docs/ (the Markdown and the pictures beside it) at its path inside docs/, with no
 * folder entries and no leading folder. It is a plain ustar archive, which the Help site unpacks with the Node standard
 * library, and the same documentation always gives the same bytes: sorted paths, no owners, a fixed time.
 *
 * Run it from the repository's root:
 *
 *     node scripts/docs-bundle.ts OUTPUT [--docs FOLDER]
 */
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const BLOCK = 512;

/** A number as the zero-padded octal of a ustar field `length` bytes long, ending in a NUL. */
const octal = (value: number, length: number) =>
  value.toString(8).padStart(length - 1, "0");

/** Splits a path into ustar's `prefix` and `name`, which hold 155 and 100 bytes. */
const splitPath = (path: string) => {
  const bytes = Buffer.byteLength(path);
  if (bytes <= 100) return { prefix: "", name: path };
  for (
    let slash = path.indexOf("/");
    slash >= 0;
    slash = path.indexOf("/", slash + 1)
  ) {
    const prefix = path.slice(0, slash);
    const name = path.slice(slash + 1);
    if (Buffer.byteLength(prefix) <= 155 && Buffer.byteLength(name) <= 100)
      return { prefix, name };
  }
  throw new Error(`${path} is too long for a ustar archive`);
};

/** The 512-byte ustar header of one regular file. */
const header = (path: string, size: number) => {
  const block = Buffer.alloc(BLOCK);
  const { prefix, name } = splitPath(path);
  block.write(name, 0, 100, "utf8");
  block.write(octal(0o644, 8), 100, "ascii");
  block.write(octal(0, 8), 108, "ascii");
  block.write(octal(0, 8), 116, "ascii");
  block.write(octal(size, 12), 124, "ascii");
  block.write(octal(0, 12), 136, "ascii");
  block.write("0", 156, "ascii");
  block.write("ustar\u000000", 257, "ascii");
  block.write(prefix, 345, 155, "utf8");
  // The checksum is the sum of the header's bytes with its own field read as spaces.
  block.fill(" ", 148, 156);
  const sum = block.reduce((total, byte) => total + byte, 0);
  block.write(`${octal(sum, 7)}\u0000 `, 148, "ascii");
  return block;
};

/** The files under `folder`, as sorted paths relative to it, leaving out hidden ones such as .DS_Store. */
const filesUnder = (folder: string) =>
  readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) =>
      relative(folder, join(entry.parentPath, entry.name)).replaceAll(
        "\\",
        "/",
      ),
    )
    .filter((path) => !path.split("/").some((part) => part.startsWith(".")))
    .sort();

/** Writes the gzipped ustar archive of every file under `docs` to `output`, and returns the paths it holds. */
export const bundle = (docs: string, output: string) => {
  if (!existsSync(join(docs, "overview.md")))
    throw new Error(
      `${docs} holds no overview.md, so it is not the documentation folder`,
    );
  const paths = filesUnder(docs);
  const parts: Buffer[] = [];
  for (const path of paths) {
    const data = readFileSync(join(docs, path));
    parts.push(header(path, data.length), data);
    const padding = (BLOCK - (data.length % BLOCK)) % BLOCK;
    if (padding > 0) parts.push(Buffer.alloc(padding));
  }
  // Two empty blocks end a tar archive.
  parts.push(Buffer.alloc(BLOCK * 2));
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, gzipSync(Buffer.concat(parts), { level: 9 }));
  return paths;
};

const main = (args: string[]) => {
  const docsIndex = args.indexOf("--docs");
  const docs = docsIndex >= 0 ? args[docsIndex + 1] : "docs";
  const rest = args.filter(
    (_, index) =>
      docsIndex < 0 || (index !== docsIndex && index !== docsIndex + 1),
  );
  if (!docs || rest.length !== 1) {
    console.error("usage: node scripts/docs-bundle.ts OUTPUT [--docs FOLDER]");
    return 2;
  }
  try {
    const paths = bundle(docs, rest[0]!);
    console.log(`Wrote ${rest[0]}: ${paths.length} files of ${docs}`);
    return 0;
  } catch (error) {
    console.error(`error: ${(error as Error).message}`);
    return 1;
  }
};

// Run, not imported, as its test imports `bundle`.
if (process.argv[1] === fileURLToPath(import.meta.url))
  process.exitCode = main(process.argv.slice(2));
