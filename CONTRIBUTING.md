# Contributing

Tangerina Forma is released under the MIT license ([LICENSE.md](LICENSE.md)). By contributing, you
agree that your contribution is released under that license. Do not edit `LICENSE.md`.

## Workflow

1. **Read the conventions.** [AGENTS.md](AGENTS.md) holds the rules of this repository, of every component and style,
   and its skills. Read it before you add or change anything.
   [README.md](README.md) covers how the sites install the package, how the documentation is laid out and how a
   release is made. For components or styling, also read the [Astro documentation](https://docs.astro.build) that
   `AGENTS.md` links.
2. **Set up.** Use Node 22.19 or newer (`engines` in `package.json`). Then run `make install`, which installs the exact
   dependencies of `package-lock.json`.
3. **Document it.** A new component gets its entry in `scripts/catalog.ts`, its page in `docs/components/` and an
   example of each variant in `docs/examples/<slug>/`; a new variant gets an example
   ("Rules of this repository" and "Documentation pages" in `AGENTS.md`). After changing a component's properties, a
   token or a class, run `make api-references`.
4. **Check each site.** A change here is a change to three sites. Install the local copy in each site that uses the
   part you changed (`npm install --install-links ../forma`, "Working on Forma and a site together" in
   `README.md`), run its development server and look at the pages that use it. Then put its `package.json` and
   `package-lock.json` back.
5. **Run the gates** (below) and format the files with `make format`.

Each `make` target runs the matching npm script in `package.json`, except `install` (`npm ci`) and `clean`.

## Checking a change

The order matters, so a mistake shows where it is cheapest to fix:

1. **This repository's gates** (below): the type check catches a wrong property in a component or an example, and the
   API reference check a page that no longer matches the source.
2. **Each site** that uses the changed part, with the local copy installed, in both themes. A site's call sites must
   render as they did, unless the change is meant to show. A change that shows is written in the release notes.
3. **Each site's gates** (`make check` and `make build` in the site), with the local copy still installed.

## Package rules

"Rules of this repository" in `AGENTS.md` gives the reasons behind the first three.

- **Relative imports only.** Forma files import each other by relative path, never through `@/`, and never import a
  site's files.
- **One 24 × 24 frame for every icon.** An SVG in `src/assets/icons/` has `viewBox="0 0 24 24"`, brand marks included.
  So does a product icon in `src/assets/product-icons/`, which keeps its own colors and draws its brand mark unchanged.
- **A helper comes with its test.** A helper moves here together with its `.test.ts`, which `make test` runs. A site's
  server code keeps its own copy of a helper it needs, with a test that checks the copy matches this package's file.
- **No new dependencies of the package.** The peer dependencies are `astro` and the optional `shiki`, which a site
  installs only to highlight code (`utils/highlight.ts`). The sites compile the package's source. A script of
  `scripts/` may add a devDependency it needs, since no site installs those: the brand build uses `harfbuzzjs` to
  place the letters, `wawoff2` to read the font and `sharp` to write the PNGs.
- **The package's files are listed.** `files` in `package.json` lists what a release ships to npm. The documentation
  with its examples and the files they share, such as the sample media and the token tables, and the scripts
  (`docs/`, `scripts/`) stay out of it.
- **No version commits.** `package.json` stays at `0.0.0`; a GitHub Release sets the version ("Releasing" in
  `README.md`).

## Coding style

- **Prettier formats every file**, with `prettier-plugin-astro` for `.astro` files (`.prettierrc`). `make format`
  applies it, and `.prettierignore` lists what it skips.
- **`.editorconfig` holds the rest:** UTF-8, LF line ends, a two-space indent (tabs in the `Makefile`), no trailing
  whitespace and a final newline.
- **TypeScript is strict** (`astro/tsconfigs/strict`).
- **Comments say why, never what.** Components carry only the comments the "New component checklist" of `AGENTS.md`
  allows: property tooltips, stylesheet banners, one line per section of a page, and a short why where the code cannot
  show it.
- **Full words** in names and in prose, never contractions or abbreviations: `button` not `btn`, `index` not `idx`,
  `error` not `err`, `element` not `el`, "development server" not "dev server". A name that a platform, a standard or
  a command fixes stays as it is, such as `env`, `href` or `astro dev`.

## Gates

Run these from the repository root. All four must pass:

```sh
make check                 # checks the pages' markers, then type-checks the components, the examples and the scripts' readers
make test                  # runs the tests, each a .test.ts beside the file it tests (node --test)
make check-api-references  # fails when docs/api-references differs from the source
make examples              # builds the example pages; the type check misses a wrong media import, the build does not
```

The release workflow runs `make check-api-references`, `make check` and `make examples` before it publishes.
`.github/workflows/verify.yml` runs all four on GitHub when started by hand: **Actions > Verify > Run workflow**, or
`gh workflow run verify.yml --ref main`.

`make clean` removes `.astro/`, `dist/` and `build/`, where `make brand` writes the brand files.

## Release

No target publishes. Publishing a GitHub Release with the tag `vX.Y.Z` starts the release workflow, which publishes
version `X.Y.Z` to npm and its documentation to the Help site ("Releasing" in `README.md`, which lists the secrets and
the variable it needs). Only that workflow needs tokens. Each site then updates to it and commits its lock file.
