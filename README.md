# Forma

**Documentation: [help.tangerina.io/forma/latest](https://help.tangerina.io/forma/latest/)**

Tangerina Forma is a design system with the styles, components, icons and font that the Tangerina website, the
Account site and the Help site share. It is the public npm package `@tangerina-io/forma`, released under the MIT license. It
ships Astro source that each site's build compiles.

Read [`LUMOS.md`](LUMOS.md) before adding or changing a component or a style. [`AGENTS.md`](AGENTS.md) holds the rules
of this repository and its skills, and [`CONTRIBUTING.md`](CONTRIBUTING.md) the workflow and the gates.

Node 22.19 or newer is required.

## Get started

Install the package in an Astro site (Astro 7.3.8 or newer). Installing needs no token:

```sh
npm install @tangerina-io/forma
```

Then import its stylesheet, components and font ("Using it in a site", below). The
[Get started](https://help.tangerina.io/forma/latest/get-started/) page of the documentation goes from the install to
a first page.

## Develop

```sh
make install               # installs the exact dependencies of package-lock.json
make check                 # checks the pages' markers, type-checks the components, the examples and the scripts' readers
make test                  # runs the tests, each a .test.ts beside the file it tests
make api-references        # writes docs/api-references from the components' and the stylesheets' source
make check-api-references  # fails when docs/api-references differs from what make api-references writes
make examples              # builds the example pages Help shows into dist/examples/
make brand                 # builds the brand files the website's Brand page offers into build/brand/
make format                # formats every file with Prettier
make clean                 # removes .astro/, the types make check writes, dist/ and build/
```

Each target except `install` (`npm ci`) and `clean` runs the matching npm script of `package.json`, which you can also
run directly. There is no dev server: to see a change, install the local copy in a site ("Working on Forma and a site
together", below).

## What the repository holds

| Folder                      | What it is                                                                                                                  |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `src/styles/`               | `global.css`, the one stylesheet a site imports, and the files it loads: tokens, patterns, utilities.                       |
| `src/components/`           | The shared components, in the same folders as the sites': `form`, `global`, `interactive`, `item`, ...                      |
| `src/assets/icons/`         | Every UI icon and the brand marks (`tangerina.svg`, `deformable.svg`, `forma.svg`), each on a 24 × 24 frame.                |
| `src/assets/product-icons/` | The product icons (`deformable.svg`, `forma.svg`): a brand mark on a colored tile, in their own colors, on a 24 × 24 frame. |
| `src/assets/fonts/`         | `inter-variable.woff2`.                                                                                                     |
| `src/utils/`                | The helpers the components need, which the sites may use too (`busy.ts`, `slots.ts`, `slug.ts`, ...).                       |
| `src/consts.ts`             | Values the package's own components share, such as the theme cookie. Not exported: sites keep theirs.                       |
| `src/fonts.mjs`             | The `fonts` setting of a site's `astro.config.mjs`.                                                                         |
| `docs/`                     | The documentation, Markdown that the Help site reads, and its examples ("Documentation", below).                            |
| `scripts/`                  | The API reference generator, the release scripts and the brand build, with their tests.                                     |
| `.github/`                  | `workflows/verify.yml` (every gate, started by hand), `workflows/release.yml` (the release; see "Releasing").               |

A component that only one site uses stays in that site, such as the Account site's tables or the Help site's
documentation pages. A value that differs by site, such as its name or its footer links, is a property or a slot of the
component that shows it.

The package ships its source (`.astro`, `.ts`, `.css` and `.svg` files) under `src/`, with no build step before
publishing. `files` in `package.json` leaves out the tests, `docs/` and `scripts/`. It keeps `LUMOS.md`
and `.agents/skills/`, so each site's `forma` skill can read them from `node_modules`.

## Documentation

`docs/` is the documentation of the package, served by the Help site at
[help.tangerina.io/forma/latest](https://help.tangerina.io/forma/latest/). It holds no notes about this repository:
those stay in `README.md`, `AGENTS.md` and `CONTRIBUTING.md`. Each release ships its own copy, so the Help site shows
every version's documentation as it was released ("Releasing", below). The Help site's dev server reads the local
folder, `../forma/docs`, so a change shows there before it is released.

| Path                                    | Sidebar                                                |
| --------------------------------------- | ------------------------------------------------------ |
| `overview.md`, `get-started.md`         | Overview and Get started                               |
| `foundations/`, `patterns/`             | The Styles group: tokens, icons, shared classes        |
| `components/<folder>/<slug>.md`         | The Components group, a page per component             |
| `api-references/components/`, `styles/` | The API References group, generated ("API references") |
| `license.md`                            | License                                                |

Help builds the changelog from the releases, so `docs/` has none.

### Pages

- A page at `<path>.md` is served at `/forma/latest/<path>/`. Every page is plain Markdown. Each page starts with
  front matter: `title`, `description` (one sentence, shown as the lead) and `order` (its place in its folder). Help
  renders the title as the H1, so the body starts at `##`.
- A page may also set `source`, the file it documents as a path from the repository's root, such as
  `source: src/components/interactive/Button.astro`. Help then shows a View source link under the lead, which opens
  the file at the release's tag.
- Pages link to each other by absolute path with a trailing slash, such as `/forma/components/interactive/button/`,
  and to a heading by its anchor, such as `/forma/api-references/components/interactive/#button`.
- A component's page holds its import line, its examples and its guidelines, and ends with a link to its entry in the
  Components API Reference. Its lead is its entry in `scripts/catalog.ts`. Token tables and properties lists are never
  copied into a page: it links to the API reference instead.

### Examples

Each example is an `.astro` file in `docs/examples/`, in a folder named after the page's file:
`docs/examples/button/emphasis.astro` for `docs/components/interactive/button.md`. It is a whole file as a site writes
it, built only from this package's components and styles, and imports the package by its name,
`@tangerina-io/forma/...`. The files the examples share are in `docs/examples/_shared/` and imported by relative
path, such as `../_shared/assets/images/sample.jpg`: the sample video, `sample.mp4`, in `assets/videos/`, with its poster, `sample.jpg`,
in `assets/images/`, and the token tables in `components/`, `TokenTable.astro`, which the token previews of the
Foundations pages import, with `TokenRows.astro` and `ThemeTokenTable.astro`. No other file sits at the root of
`docs/examples/`, and no page path has a part that starts with `_`, so no page takes `_shared` as its folder. `make check` type-checks every example. Help shows its text byte for
byte, so run `make format` after changing one.

A page shows each example as a heading, its explanation and its marker, an HTML comment alone in its paragraph that
names the file by its path from the page's folder, as a link to a picture does. At a `render` marker, the Help site
draws the example in a frame a reader can use, with its code under it behind a "View code" button; at a `code` marker,
it shows only the file's code. The markers below come from several pages, each on its own page:

```md
<!-- render: ../../examples/button/emphasis.astro -->

<!-- render: ../../examples/overlay/solid.astro variant=full -->

<!-- render: ../../examples/footer/default.astro height=41 layoutWidth=64 narrowHeight=54 -->

<!-- render: ../examples/color/swatches.astro codeless -->

<!-- code: ../../examples/theme-restore/head.astro -->
```

- `variant=full` lets a `render` example reach the frame's edges, as a wide section does. `height=41` makes it a whole
  page, drawn in a frame that many rem high; `layoutWidth=64` lays the page out that many rem wide and draws it smaller
  to fit, and `narrowHeight=54` is its height below 48rem. `codeless` draws the frame without the code. These options
  tell how the frame shows the example, so a `code` marker takes none.
- A `code` marker names code that is not a page's content, such as a page's head.
- A token preview on a Foundations page is a `codeless` example, a file named by the section's anchor (by the anchor
  and the kind when the page draws the section twice) that holds one `TokenTable`. It draws a section of the Styles API
  Reference, named `<page>#<section>`, as one kind of preview: `<TokenTable section="color#swatches" preview="color" />`
  in `docs/examples/color/swatches.astro`.
- A page's text may link an example as it links a picture,
  `[the emphasis example](../../examples/button/emphasis.astro)`: Help points the link at the example's own page.

`scripts/page-markers.ts` reads the markers for `make examples`, `make check`, `make test` and the docs bundle. It fails
with the page and the line on a marker it does not know or that is not written as above, on an option a marker does not
take, on a file that is not there or not in the page's own `examples/<page file name>/` folder, on a file two markers
name, on two pages with examples that share a file name and on a link to an example no `render` marker draws. It also
fails on a file of a page's folder in `docs/examples/` that no marker names, on a marker that names a file of
`docs/examples/_shared/`, on a file at the root of `docs/examples/`, on a page `docs/examples.md`, whose address the
example pages take, and on a page path with a part that starts with `_`. A page that shows another page's example gets its own copy.

`make examples` (`scripts/examples-build.ts`) builds every `render` example into a static page of its own, in
`dist/examples/`, at the same path as its file inside `docs/`, without `.astro`: the page of
`examples/button/emphasis.astro` is `examples/button/emphasis/index.html`, with the scripts, styles, font and media of
every page in `examples/_astro/`. Help serves them at `/<product>/<version>/examples/`, such as
`/forma/latest/examples/button/emphasis/`. Each page holds its marker's options in a meta tag,
`<meta name="example-frame" content="variant=full">`, so a page that links the example frames it as the documentation
does. A `TokenTable` draws the tokens of its section as the Styles API Reference groups them (`tokenPreviews` in
`scripts/style-reference.ts`, which the build hands it as `virtual:token-previews`), with a swatch, a bar, a corner, a
moving dot or a line of text per row; a section or a kind with nothing to draw stops the build, naming the example's
file. The route is in `scripts/example-pages/`, and the package's `ExamplePage` draws each page, so another product's
documentation can draw its examples the same way. Each follows the theme of the page that frames it, and a sample tells
its frame the height it needs, more while a menu or a dialog over it is open. The pages link their files under
`/__examples__/`, which Help replaces with the address of the documentation version it serves them under, such as
`/forma/latest/`. Help runs the same script for its local pages, and the release workflow packs the pages with `docs/`
into the docs bundle, so each version draws its examples with its own Forma. The code under an example is its file's
text, which Help reads beside the built page: the bundle holds `docs/` as it is, sources included, and the built pages
lay over it at the same paths.

### API references

`docs/api-references/components/` (a page per folder of components) and `docs/api-references/styles/` (a page per
stylesheet part) are generated by `scripts/api-references.ts` from the components' `Props` and doc comments and from
the stylesheets: never edit them by hand. Each entry has a heading with its own anchor, such as `## Button {#button}`.
Run `make api-references` after changing a component's properties, a token or a class. `make check-api-references`
fails when the pages differ from the source, and the release workflow runs it.

## Using it in a site

### Install

A site installs the package from npm ("Get started", above) and depends on it by its major version:

```json
"dependencies": {
  "@tangerina-io/forma": "^1.0.0"
}
```

`package-lock.json` pins the exact version, so `npm ci` installs the same one every time, locally and in Cloudflare.
A new release reaches a site only when the site updates its lock file ("Releasing").

### Until the first release

The three sites install the local copy instead. Each one depends on `"@tangerina-io/forma": "file:../forma"`, and
its `make install` runs `npm ci --install-links`, so npm copies the package as it would be published (only the
`files` of `package.json`) instead of linking the folder. A site builds only where `../forma` is beside it, so
Cloudflare cannot build one until it moves to the npm version.

After the first release, move each site to the npm version, then commit its `package.json` and `package-lock.json`:

```sh
npm install @tangerina-io/forma@^1.0.0
```

### Imports

A site imports every file by its path under `src/`, without the `src/`:

```astro
---
import "@tangerina-io/forma/styles/global.css";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
import BaseHead from "@tangerina-io/forma/components/utility/BaseHead.astro";
import download from "@tangerina-io/forma/assets/icons/download.svg";
import { markBusy } from "@tangerina-io/forma/utils/busy.ts";
---
```

The font is set in the site's `astro.config.mjs`. `BaseHead` loads it on every page:

```js
import { fonts } from "@tangerina-io/forma/fonts.mjs";

export default defineConfig({
  fonts,
  // ...
});
```

In a site, `@/` still means the site's own `src/`. Its own components keep their `@/` imports and use the package's
components beside them.

### Working on Forma and a site together

To try a change in a site before it is released, install the local copy in the site:

```sh
cd ../home
npm install --install-links ../forma
make dev
```

npm copies the package as it would be published, so the site sees the files of a release. While the version stays the
same, npm does not copy it again: after each change in Forma, delete the copy first:

```sh
rm -rf node_modules/@tangerina-io/forma && npm install --install-links ../forma
```

Until the first release, the sites stay on `file:../forma`, and this is how they take each change. Once a site uses
the npm version, the install writes `file:../forma` into its `package.json` and `package-lock.json`. Never commit it
then. When you are done, go back to the released version:

```sh
git checkout package.json package-lock.json
npm ci
```

## Releasing

`package.json` stays at version `0.0.0` in the repository. A release is made by publishing a GitHub Release, and
nothing else: no version commit, no upload from a computer.

The version follows semantic versioning, read from what a site has to change:

- **Major** (`2.0.0`): a site's code has to change, such as a property, a component or a file that was renamed or removed.
- **Minor** (`1.1.0`): something new, such as a component, a property or an icon. Every site builds as before.
- **Patch** (`1.0.1`): a fix. Every site builds as before.

A change to how a component looks is still a minor or a patch, so list it in the notes.

Each release ships the package to npm and the documentation to the Help site, from the same tag, so a version's
documentation always matches its package.

To release version `X.Y.Z`:

1. Check the change in each site with the local copy ("Working on Forma and a site together"), in the light and dark
   themes. Run `make check-api-references`, and `make api-references` when it fails.
2. In GitHub, draft a new release with a new tag `vX.Y.Z` on `main`. `X.Y.Z` is three numbers, with no pre-release
   part. Write the notes, or let GitHub generate them, then edit them so each site knows what changes for it. The
   notes are also the version's entry in the changelog on the Help site.
3. Publish it as a full release: the workflow skips a pre-release. `.github/workflows/release.yml` starts and does the
   rest.
4. Watch the run in the Actions tab. A failed run can be re-run from there.

The release workflow reads `X.Y.Z` from the tag and stops when it is not three numbers. It then:

1. Runs `make check-api-references`, `make check` and `make examples`, so a release never carries a stale API
   reference, and a package that does not type-check or whose examples do not build is never published.
2. Writes `X.Y.Z` into `package.json` (inside CI only) and runs `npm publish --provenance --access public`, in a job of
   its own. It skips this when npm already has that version.
3. Builds the example pages (`make examples`), packs `docs/` and them, each beside its source, into `docs.tar.gz`
   (`scripts/docs-bundle.ts --examples`) and uploads it to the assets bucket under
   `forma/releases/vX.Y.Z/`, with the notes of the GitHub Release as `changelog.md`. It then adds the version to
   `forma/releases/releases.json` (`scripts/update-releases.ts`), which it writes last, so a version it lists is fully
   uploaded. It skips this when `releases.json` already lists the version. Before `releases.json`, when no newer
   version is listed, it also builds the brand files and uploads them to `forma/brand/` ("Brand files", below).
4. Calls the deploy hook of the Help site, which rebuilds the documentation of every version from `releases.json`.

A re-run, or a release published again, changes nothing that is already published.

`.github/workflows/verify.yml` runs every gate of `CONTRIBUTING.md`. Start it by hand (Actions > Verify > Run
workflow, or `gh workflow run verify.yml --ref main`). To save runner minutes, nothing starts it by itself; the release
runs the same gates, except `make test`, before it publishes.

The repository needs, under Settings > Secrets and variables > Actions:

| Name                                       | Kind             | What it is                                                                                                        |
| ------------------------------------------ | ---------------- | ----------------------------------------------------------------------------------------------------------------- |
| `R2_ACCOUNT_ID`                            | secret           | The Cloudflare account id; the S3 endpoint is `https://<id>.r2.cloudflarestorage.com`.                            |
| `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY` | secrets          | An R2 API token with Object Read & Write on the bucket.                                                           |
| `R2_BUCKET`                                | variable         | The assets bucket's name. Its public custom domain is `https://assets.tangerina.io`.                              |
| `HELP_DEPLOY_HOOK`                         | secret           | The deploy hook URL of the Help site's Cloudflare Workers project.                                                |
| `NPM_TOKEN`                                | secret, optional | An npm access token that can publish packages of the `@tangerina-io` scope, for the package's first version only. |

npm uses trusted publishing: npm trusts `release.yml` of `tangerina-io/forma`. Trusted publishing needs the package to
exist, so publish the first version with `NPM_TOKEN` set. Then, right before the next release:

1. On npmjs.com, open `@tangerina-io/forma` > Settings > Trusted Publisher > GitHub Actions: organization
   `tangerina-io`, repository `forma`, workflow `release.yml`, environment `npm`. npm drops a trusted publisher that
   publishes nothing within 2 days, so add it only when the next release is ready.
2. Delete the `NPM_TOKEN` secret and revoke the token on npmjs.com.
3. Publish the release. Once it is on npm, set Settings > Publishing access to "Require two-factor authentication and
   disallow tokens".

The provenance statement ties each version to the workflow run that published it, and npm accepts one only from a
public repository.

A published version never changes. To fix one, release the next patch.

Then bring each site up to the release:

```sh
npm update @tangerina-io/forma      # a minor or a patch
npm install @tangerina-io/forma@^2  # a new major
```

Build the site, check it, and commit `package.json` and `package-lock.json`. The push deploys it.

## Brand files

The website's Brand page offers a logo and a symbol of Tangerina and of each product, as SVG and PNG, and all of them in
one zip. A logo is black or white. A product's symbol is its product icon, in its own colors; Tangerina's symbol is its
mark, black or white. `scripts/brand.ts` builds them from the product icons in `src/assets/product-icons/`, the brand
marks in `src/assets/icons/` and the Inter of `src/assets/fonts/`, with the geometry of
`src/components/global/Logo.astro`, and draws each name as outlines, so the files need no font. The release workflow
uploads them to the assets bucket:

| Key in the bucket                                                                 | What it is                                                                                                    |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `forma/brand/<brand>-logo-black.svg`, `-logo-white.svg`                           | The symbol and the name, in the middle of a 3072 × 1024 frame.                                                |
| `forma/brand/<brand>-symbol-black.svg`, `-symbol-white.svg`                       | A brand mark without a product icon, in the middle of a 1024 × 1024 frame, with the favicon's room around it. |
| `forma/brand/<brand>-symbol.svg`                                                  | A product icon, in its own colors, filling a 1024 × 1024 frame.                                               |
| `forma/brand/<brand>-logo-black.png`, `-logo-white.png`                           | The logos, 3072 × 1024 px.                                                                                    |
| `forma/brand/<brand>-symbol-black.png`, `-symbol-white.png`, `<brand>-symbol.png` | The symbols, 1024 × 1024 px.                                                                                  |
| `forma/brand/tangerina-brand.zip`                                                 | Every SVG and PNG.                                                                                            |

They are served at `https://assets.tangerina.io/forma/brand/<file>` with `Content-Disposition: attachment`, so each
link downloads its file, and an hour of cache, since each release overwrites the same names. Only the newest release
uploads them, so a backport leaves them as they are. A brand that `BRANDS` no longer lists leaves the bucket at the
next release.

`make brand` builds the same files into `build/brand/`, to look at them before a release. To see them in the website,
serve that folder and point the website at it:

```sh
python3 -m http.server 8001 --directory build/brand
# in the website's folder:
BRAND_FILES_URL=http://localhost:8001 npm run dev
```

The files stay the same byte for byte while the product icons, the brand marks, the font and the geometry do not
change. A change to `Logo.astro` changes `scripts/brand.ts` with it.

To add a product's brand:

1. Add its mark as `src/assets/icons/<slug>.svg` on the 24 × 24 frame, and its product icon, the same mark on its
   colored tile, as `src/assets/product-icons/<slug>.svg`. `make test` checks that the product icon draws the mark.
2. Add `["<slug>", "<Name>"]` to `BRANDS` in `scripts/brand.ts`, after Tangerina, in product order.
3. Run `make brand` and look at the files.
4. Release a minor version: the release uploads the product's 6 files and a new zip.
5. Then add the brand to the website's Brand page, with `coloredSymbol`. Release first, so the page never links to a
   file that is not there.

## License

Copyright (c) 2026 Tangerina Inc. Released under the [MIT license](LICENSE.md).
