# Contributing

The Tangerina design system is released under the MIT license ([LICENSE.md](LICENSE.md)). By contributing, you
agree that your contribution is released under that license. Do not edit `LICENSE.md`.

## Workflow

1. **Read the conventions.** [LUMOS.md](LUMOS.md) holds the rules of every component and style, and
   [AGENTS.md](AGENTS.md) the rules of this repository and its skills. Read both before you add or change anything.
   [README.md](README.md) covers how the sites install the package and how a release is made. For components or
   styling, also read the [Astro documentation](https://docs.astro.build) that `AGENTS.md` links.
2. **Set up.** Use Node 22.19 or newer (`engines` in `package.json`). Then run `make install`, which installs the exact
   dependencies of `package-lock.json`.
3. **Work against the design website.** `make dev` serves it at http://localhost:4323 and reloads on every change. A
   new component gets a page with its examples and properties, and a new variant an example ("Rules of this repository" in
   `AGENTS.md`).
4. **Check each site.** A change here is a change to three sites. Install the local copy in each site that uses the
   part you changed (`npm install --install-links ../design`, "Working on design and a site together" in
   `README.md`), run its dev server and look at the pages that use it. Once a site uses the npm version, put its
   `package.json` and `package-lock.json` back afterwards.
5. **Run the gates** (below) and format the files with `make format`.

Each `make` target runs the matching npm script in `package.json`, except `install` (`npm ci`) and `clean`.

## Checking a change

The order matters, so a mistake shows where it is cheapest to fix:

1. **The design website,** in both themes: the component's page for a component, the Icons page for an icon, and the
   Foundations or Patterns pages for a token, a pattern or a utility.
2. **Each site** that uses the changed part, with the local copy installed. A site's call sites must render as they
   did, unless the change is meant to show. A change that shows is written in the release notes.
3. **Each site's gates** (`make check` and `make build` in the site), with the local copy still installed.

## Package rules

"Rules of this repository" in `AGENTS.md` gives the reasons behind the first three.

- **Relative imports only.** Design files import each other by relative path, never through `@/`, and never import a
  site's files.
- **One 24 × 24 frame for every icon.** An SVG in `src/assets/icons/` has `viewBox="0 0 24 24"`, brand marks included.
- **A helper comes with its test.** A helper moves here together with its `.test.ts`, which `make test` runs. A site's
  server code keeps its own copy of a helper it needs, with a test that checks the copy matches this package's file.
- **No new dependencies.** The peer dependencies are `astro` and the optional `shiki`, which a site installs only to
  highlight code (`utils/highlight.ts`). The sites compile the package's source.
- **The package's files are listed.** `files` in `package.json` lists what a release ships. The design website, its
  own parts and its sample media (`src/pages/`, `src/site/`, `src/preview/`) stay out of it.
- **No version commits.** `package.json` stays at `0.0.0`; a GitHub Release sets the version ("Releasing" in
  `README.md`).

## Coding style

- **Prettier formats every file**, with `prettier-plugin-astro` for `.astro` files (`.prettierrc`). `make format`
  applies it, and `.prettierignore` lists what it skips.
- **`.editorconfig` holds the rest:** UTF-8, LF line ends, a two-space indent (tabs in the `Makefile`), no trailing
  whitespace and a final newline.
- **TypeScript is strict** (`astro/tsconfigs/strict`).
- **Comments say why, never what.** Components carry only the comments the "New component checklist" of `LUMOS.md`
  allows: property tooltips, stylesheet banners, one line per section of a page, and a short why where the code cannot
  show it.

## Gates

Run these from the repository root. All three must pass:

```sh
make check   # type-checks every .astro file (astro check)
make test    # runs the tests, each a .test.ts beside the file it tests (node --test)
make build   # builds the design website into dist/ (astro build)
```

The release workflow runs `make check` and `make build` before it publishes.

`make clean` removes `dist/` and `.astro/`.

## Release

No target publishes. Publishing a GitHub Release with the tag `vX.Y.Z` starts the release workflow, which publishes
version `X.Y.Z` to npm with the repository secret `NPM_TOKEN` ("Releasing" in `README.md`). Only that workflow needs a
token. Each site then updates to it and commits its lock file.
