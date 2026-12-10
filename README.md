# Design

**Website: [design.tangerina.io](https://design.tangerina.io)**

The Tangerina design system: the styles, components, icons and font that the Tangerina website, the Account site and
the Help site share. It is the public npm package
`@tangerina-io/design`, released under the MIT license. It ships Astro source that each site's build compiles.

Read [`LUMOS.md`](LUMOS.md) before adding or changing a component or a style. [`AGENTS.md`](AGENTS.md) holds the rules
of this repository and its skills, and [`CONTRIBUTING.md`](CONTRIBUTING.md) the workflow and the gates.

Node 22.19 or newer is required.

## Get started

Install the package in an Astro site (Astro 7.3.8 or newer). Installing needs no token:

```sh
npm install @tangerina-io/design
```

Then import its stylesheet, components and font ("Using it in a site", below). The design website's
[Get started](https://design.tangerina.io/get-started) page goes from the install to a first page.

## Develop

```sh
make install       # installs the exact dependencies of package-lock.json
make dev           # the design website, http://localhost:4323
make check         # type-checks every .astro file
make test          # runs the tests, each a .test.ts beside the file it tests
make build         # builds the design website to dist/
make format        # formats every file with Prettier
make clean         # removes dist/ and .astro/
```

The design website documents the package. Its sidebar starts with Overview and Get started, then two groups: Styles,
with the Foundations (tokens, icons and a list of all components) and the Patterns (shared classes and utilities),
and Components, a page per component with live examples and its properties. License closes it. Its pages live in
`src/pages/` and its own parts in `src/site/`, neither of them in the package. It is served at
[design.tangerina.io](https://design.tangerina.io) ("Deploy the design website", below). Port 4323 keeps it beside the
three sites, which run on 4320, 4321 and 4322.

Each target except `install` (`npm ci`) and `clean` runs the matching npm script of `package.json`, which you can also
run directly.

## What the package holds

| Folder              | What it is                                                                                             |
| ------------------- | ------------------------------------------------------------------------------------------------------ |
| `src/styles/`       | `global.css`, the one stylesheet a site imports, and the files it loads: tokens, patterns, utilities.  |
| `src/components/`   | The shared components, in the same folders as the sites': `form`, `global`, `interactive`, `item`, ... |
| `src/assets/icons/` | Every UI icon and the brand marks (`tangerina.svg`, `deformable.svg`), each on a 24 × 24 frame.        |
| `src/assets/fonts/` | `inter-variable.woff2`.                                                                                |
| `src/utils/`        | The helpers the components need, which the sites may use too (`busy.ts`, `slots.ts`, `slug.ts`, ...).  |
| `src/consts.ts`     | Values the package's own components share, such as the theme cookie. Not exported: sites keep theirs.  |
| `src/fonts.mjs`     | The `fonts` setting of a site's `astro.config.mjs`.                                                    |

A component that only one site uses stays in that site, such as the Account site's tables or the Help site's
documentation pages. A value that differs by site, such as its name or its footer links, is a property or a slot of the
component that shows it.

The package ships its source (`.astro`, `.ts`, `.css` and `.svg` files), with no build step before publishing. `files`
in `package.json` leaves out the tests, `src/pages/`, `src/site/` and the sample media in `src/preview/`. It keeps
`LUMOS.md` and `.agents/skills/`, so each site's `design` skill can read them from `node_modules`.

## Using it in a site

### Install

A site installs the package from npm ("Get started", above) and depends on it by its major version:

```json
"dependencies": {
  "@tangerina-io/design": "^1.0.0"
}
```

`package-lock.json` pins the exact version, so `npm ci` installs the same one every time, locally and in Cloudflare.
A new release reaches a site only when the site updates its lock file ("Releasing").

### Until the first release

The three sites install the local copy instead. Each one depends on `"@tangerina-io/design": "file:../design"`, and
its `make install` runs `npm ci --install-links`, so npm copies the package as it would be published (only the
`files` of `package.json`) instead of linking the folder. A site builds only where `../design` is beside it, so
Cloudflare cannot build one until it moves to the npm version.

After the first release, move each site to the npm version, then commit its `package.json` and `package-lock.json`:

```sh
npm install @tangerina-io/design@^1.0.0
```

### Imports

A site imports every file by its path under `src/`, without the `src/`:

```astro
---
import "@tangerina-io/design/styles/global.css";
import Button from "@tangerina-io/design/components/interactive/Button.astro";
import BaseHead from "@tangerina-io/design/components/utility/BaseHead.astro";
import download from "@tangerina-io/design/assets/icons/download.svg";
import { markBusy } from "@tangerina-io/design/utils/busy.ts";
---
```

The font is set in the site's `astro.config.mjs`. `BaseHead` loads it on every page:

```js
import { fonts } from "@tangerina-io/design/fonts.mjs";

export default defineConfig({
  fonts,
  // ...
});
```

In a site, `@/` still means the site's own `src/`. Its own components keep their `@/` imports and use the package's
components beside them.

### Working on design and a site together

To try a change in a site before it is released, install the local copy in the site:

```sh
cd ../home
npm install --install-links ../design
make dev
```

npm copies the package as it would be published, so the site sees the files of a release. While the version stays the
same, npm does not copy it again: after each change in design, delete the copy first:

```sh
rm -rf node_modules/@tangerina-io/design && npm install --install-links ../design
```

Until the first release, the sites stay on `file:../design`, and this is how they take each change. Once a site uses
the npm version, the install writes `file:../design` into its `package.json` and `package-lock.json`. Never commit it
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

To release version `X.Y.Z`:

1. Check the change on the design website (`make dev`), in the light and dark themes. Then check it in each site with
   the local copy ("Working on design and a site together").
2. In GitHub, draft a new release with a new tag `vX.Y.Z` on `main`. `X.Y.Z` is three numbers, with no pre-release
   part. Write the notes, or let GitHub generate them, then edit them so each site knows what changes for it.
3. Publish it as a full release: the workflow skips a pre-release. `.github/workflows/release.yml` starts and does the
   rest.
4. Watch the run in the Actions tab. A failed run can be re-run from there.

The release workflow reads `X.Y.Z` from the tag and stops when it is not three numbers. It skips the rest when npm
already has that version, so a re-run, or a release published again, changes nothing. Otherwise it runs `npm ci`,
`npm run check` and `npm run build`, so a package whose design website does not build is never published. It then writes
`X.Y.Z` into `package.json` (inside CI only) and runs `npm publish --provenance --access public`.

Only this workflow needs a token. It publishes with the repository secret `NPM_TOKEN`, an npm access token that can
publish packages of the `@tangerina-io` scope, which belongs to the `tangerina-io` organization on npm. When the token
expires, create a new one and replace the secret. The provenance statement ties each version to the workflow run that
published it, and npm accepts one only from a public repository.

A published version never changes. To fix one, release the next patch.

Then bring each site up to the release:

```sh
npm update @tangerina-io/design      # a minor or a patch
npm install @tangerina-io/design@^2  # a new major
```

Build the site, check it, and commit `package.json` and `package-lock.json`. The push deploys it.

## Deploy the design website

The design website is a Cloudflare Workers project with Git integration (Workers & Pages > Create > Import a
repository). It deploys as an assets-only Worker named `tangerina-design`: `wrangler.jsonc` serves `dist/` and no
script runs per request. It deploys on its own, apart from the package's releases.

| Setting                | Value                                             |
| ---------------------- | ------------------------------------------------- |
| Production branch      | `main`                                            |
| Build command          | `npm run build`                                   |
| Deploy command         | `npx wrangler deploy`                             |
| Preview deploy command | None: preview URLs are off; check changes locally |
| Environment variables  | `NODE_VERSION` = `22.19.0` or newer               |

Workers Builds builds and deploys every push to `main`; nobody deploys it from a computer. The site shows the
components of `main`, which may be ahead of the newest release on npm. Only the owners of Tangerina's Cloudflare
account create the project and change its settings.

To finish the setup in the Cloudflare project, add `design.tangerina.io` under Settings > Domains & Routes. The
address is also `site` in `astro.config.mjs`, so the canonical URLs, social tags, `robots.txt` and `sitemap.xml` carry
it, and `homepage` in `package.json`, so the package's page on npm links to it.

The build writes each page as `name.html`. Cloudflare serves it at `/name` with no trailing slash, the form every link,
canonical URL and the sitemap use. For a missing page, Cloudflare serves `dist/404.html` (`not_found_handling` in
`wrangler.jsonc`). `public/_headers` lets only the site's own pages show its pages in a frame, as the whole-page
examples of the component pages do.

## License

Copyright (c) 2026 Tangerina Inc. Released under the [MIT license](LICENSE.md).
