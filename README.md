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
make check                 # type-checks the components, the examples and the scripts' readers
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

| Folder              | What it is                                                                                                   |
| ------------------- | ------------------------------------------------------------------------------------------------------------ |
| `src/styles/`       | `global.css`, the one stylesheet a site imports, and the files it loads: tokens, patterns, utilities.        |
| `src/components/`   | The shared components, in the same folders as the sites': `form`, `global`, `interactive`, `item`, ...       |
| `src/assets/icons/` | Every UI icon and the brand marks (`tangerina.svg`, `deformable.svg`, `forma.svg`), each on a 24 × 24 frame. |
| `src/assets/fonts/` | `inter-variable.woff2`.                                                                                      |
| `src/utils/`        | The helpers the components need, which the sites may use too (`busy.ts`, `slots.ts`, `slug.ts`, ...).        |
| `src/consts.ts`     | Values the package's own components share, such as the theme cookie. Not exported: sites keep theirs.        |
| `src/fonts.mjs`     | The `fonts` setting of a site's `astro.config.mjs`.                                                          |
| `docs/`             | The documentation, Markdown that the Help site reads ("Documentation", below).                               |
| `examples/`         | The examples the documentation shows, one `.astro` file each, and their sample media.                        |
| `scripts/`          | The API reference generator, the release scripts and the brand build, with their tests.                      |

A component that only one site uses stays in that site, such as the Account site's tables or the Help site's
documentation pages. A value that differs by site, such as its name or its footer links, is a property or a slot of the
component that shows it.

The package ships its source (`.astro`, `.ts`, `.css` and `.svg` files) under `src/`, with no build step before
publishing. `files` in `package.json` leaves out the tests, `docs/`, `examples/` and `scripts/`. It keeps `LUMOS.md`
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

- A page at `<path>.md` is served at `/forma/latest/<path>/`. Each page starts with front matter: `title`,
  `description` (one sentence, shown as the lead) and `order` (its place in its folder). Help renders the title as the
  H1, so the body starts at `##`.
- A page may also set `source`, the file it documents as a path from the repository's root, such as
  `source: src/components/interactive/Button.astro`. Help then shows a View source link under the lead, which opens
  the file at the release's tag.
- Pages link to each other by absolute path with a trailing slash, such as `/forma/components/interactive/button/`,
  and to a heading by its anchor, such as `/forma/api-references/components/interactive/#button`.
- A component's page holds its import line, its examples and its guidelines, and ends with a link to its entry in the
  Components API Reference. Its lead is its entry in `scripts/catalog.ts`. Token tables and properties lists are never
  copied into a page: it links to the API reference instead.

### Examples

Each example is an `.astro` file in `examples/`, built only from this package's components and styles, at the path
of the page that shows it: `examples/components/interactive/button/emphasis.astro` for
`docs/components/interactive/button.md`, `examples/foundations/links/link-card.astro` for `docs/foundations/links.md`.
The sample media are in `examples/preview/`. They import the package by relative path, and `make check` type-checks
them.

A page shows each example as a heading, its explanation, a placeholder comment that names the file under `examples/`
without `.astro`, and the code a site writes, with imports from `@tangerina-io/forma/...` and the sample media from
the site's own `../assets/`. The Help site draws the live example in place of the placeholder, in a frame a reader can
use:

```md
<!-- live-example: components/interactive/button/emphasis -->
<!-- live-example: components/media/overlay/solid variant=full -->
<!-- live-frame: components/global/footer/default height=41 layoutWidth=64 narrowHeight=54 -->
<!-- example-source: components/utility/theme-restore/head -->
```

`variant=full` lets the example reach the frame's edges, as a wide section does. `example-source` names the file of code
that is not a page's content, such as a page's head: Help draws nothing for it. `live-frame` is a whole-page example,
drawn in a frame `height` rem high; `layoutWidth` lays the page out that many rem wide and draws it smaller to fit, and
`narrowHeight` is its height below 48rem. The Foundations pages mark each token preview the same way, by the section of
the Styles API Reference it draws and the kind of preview:

```md
<!-- live-tokens: color#swatches preview=color -->
```

`make test` fails when a placeholder names a file or a section that is not there or a file outside its page's path,
when a file of `examples/` has no placeholder, or when the code under an example differs from its file. A page that
shows another page's example gets its own copy.

`make examples` (`scripts/examples-build.ts`) builds every example a `live-example` or `live-frame` placeholder names
into a static page of its own, in `dist/examples/`: `components/interactive/button/emphasis/index.html`, with the
scripts, styles, font and media in `_astro/`. It also builds a page per token preview the documentation asks for,
`tokens/<page>/<section>/<kind>/`, which draws the tokens of that section of the Styles API Reference (`tokenPreviews`
in `scripts/style-reference.ts`) with a swatch, a bar, a corner, a moving dot or a line of text per row. The routes are
in `scripts/example-pages/`, and the package's `ExamplePage` draws each page, so another product's documentation can
draw its examples the same way. Each follows the theme of the page that frames it, and a sample tells its frame the
height it needs, more while a menu or a dialog over it is open. The pages link their files under `/__examples__/`, which
Help replaces with the address it serves them at, such as `/forma/latest/_examples/`. Help runs the same script for its
local pages, and the release workflow packs the pages into the docs bundle, so each version draws its examples with its
own Forma.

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

1. Runs `make check-api-references`, so a release never carries a stale API reference.
2. Skips npm when npm already has that version. Otherwise it runs `npm run check` and `make examples`, so a package
   that does not type-check or whose examples do not build is never published, writes `X.Y.Z` into `package.json`
   (inside CI only) and runs `npm publish --provenance --access public`.
3. Builds the example pages (`make examples`), packs `docs/` and them, under `_examples/`, into `docs.tar.gz`
   (`scripts/docs-bundle.ts --examples`) and uploads it to the assets bucket under
   `forma/releases/vX.Y.Z/`, with the notes of the GitHub Release as `changelog.md`. It then adds the version to
   `forma/releases/releases.json` (`scripts/update-releases.ts`), which it writes last, so a version it lists is fully
   uploaded. It skips this when `releases.json` already lists the version. Before `releases.json`, when no newer
   version is listed, it also builds the brand files and uploads them to `forma/brand/` ("Brand files", below).
4. Calls the deploy hook of the Help site, which rebuilds the documentation of every version from `releases.json`.

A re-run, or a release published again, changes nothing that is already published.

The npm package is published with the repository secret `NPM_TOKEN`, an npm access token that can publish packages
of the `@tangerina-io` scope, which belongs to the `tangerina-io` organization on npm. When the token expires, create
a new one and replace the secret. The provenance statement ties each version to the workflow run that published it,
and npm accepts one only from a public repository.

The repository needs, under Settings > Secrets and variables > Actions:

| Name                                       | Kind     | What it is                                                                             |
| ------------------------------------------ | -------- | -------------------------------------------------------------------------------------- |
| `NPM_TOKEN`                                | secret   | The npm access token above.                                                            |
| `R2_ACCOUNT_ID`                            | secret   | The Cloudflare account id; the S3 endpoint is `https://<id>.r2.cloudflarestorage.com`. |
| `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY` | secrets  | An R2 API token with Object Read & Write on the bucket.                                |
| `R2_BUCKET`                                | variable | The assets bucket's name. Its public custom domain is `https://assets.tangerina.io`.   |
| `HELP_DEPLOY_HOOK`                         | secret   | The deploy hook URL of the Help site's Cloudflare Workers project.                     |

A published version never changes. To fix one, release the next patch.

Then bring each site up to the release:

```sh
npm update @tangerina-io/forma      # a minor or a patch
npm install @tangerina-io/forma@^2  # a new major
```

Build the site, check it, and commit `package.json` and `package-lock.json`. The push deploys it.

## Brand files

The website's Brand page offers a logo and a symbol of Tangerina and of each product, black and white, as SVG and PNG,
and all of them in one zip. `scripts/brand.ts` builds them from the brand marks in `src/assets/icons/` and the Inter of
`src/assets/fonts/`, with the geometry of `src/components/global/Logo.astro`, and draws each name as outlines, so the
files need no font. The release workflow uploads them to the assets bucket:

| Key in the bucket                                           | What it is                                           |
| ----------------------------------------------------------- | ---------------------------------------------------- |
| `forma/brand/<brand>-logo-black.svg`, `-logo-white.svg`     | The symbol and the name, cut to the drawing's edges. |
| `forma/brand/<brand>-symbol-black.svg`, `-symbol-white.svg` | The symbol on its 24 × 24 frame.                     |
| `forma/brand/<brand>-logo-black.png`, `-logo-white.png`     | The logos, 400 px tall.                              |
| `forma/brand/<brand>-symbol-black.png`, `-symbol-white.png` | The symbols, 1024 px square.                         |
| `forma/brand/tangerina-brand.zip`                           | Every SVG and PNG.                                   |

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

The files stay the same byte for byte while the brand marks, the font and the geometry do not change. A change to
`Logo.astro` changes `scripts/brand.ts` with it.

To add a product's brand:

1. Add its mark as `src/assets/icons/<slug>.svg` on the 24 × 24 frame.
2. Add `["<slug>", "<Name>"]` to `BRANDS` in `scripts/brand.ts`, after Tangerina, in product order.
3. Run `make brand` and look at the files.
4. Release a minor version: the release uploads the product's 8 files and a new zip.
5. Then add the brand to the website's Brand page. Release first, so the page never links to a file that is not there.

## License

Copyright (c) 2026 Tangerina Inc. Released under the [MIT license](LICENSE.md).
