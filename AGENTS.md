# Lumos for Astro

This is the Tangerina design system, the npm package `@tangerina-io/design`: the styles, the Astro components, the
icons and brand marks, and the font of the Tangerina website, the Account site and the Help site. It is built on
**Lumos for Astro**, an Astro component framework styled with plain CSS and custom properties. Do not apply conventions
from **Lumos for Webflow**. Project conventions live in `LUMOS.md` and `.agents/skills/`.

[`README.md`](README.md) says how a site installs and imports the package, how a release is made and how the design
website deploys. [`CONTRIBUTING.md`](CONTRIBUTING.md) holds the workflow and the gates.

## Development

Start the design website's dev server in background mode:

```
astro dev --background
```

Use `astro dev stop`, `astro dev status`, and `astro dev logs` to manage it. It serves the design website, the
package's documentation, at http://localhost:4323. Its pages are in `src/pages/` and its own parts, which the package
does not ship, in `src/site/`.

The sidebar, drawn by `src/site/navigation.ts`, holds Overview, Get started, the Styles group (the Foundations and
Patterns folders), the Components group (one folder per folder of `src/components/`) and License. A Styles page joins
the sidebar by its entry in `navigation.ts`, which also holds its lead. A component page joins its folder by its file,
and its lead comes from `src/site/catalog.ts`.

Use the relevant [Astro documentation](https://docs.astro.build) before working on these areas:

- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Adding styles](https://docs.astro.build/en/guides/styling/)
- [Images and SVG components](https://docs.astro.build/en/guides/images/)
- [Fonts](https://docs.astro.build/en/guides/fonts/)

## Building

Read [LUMOS.md](LUMOS.md) before adding components, styles or the design website's pages.

## Skills

Task-specific procedures live in `.agents/skills/<name>/SKILL.md`, alongside
any scripts they need. The sites read them from `node_modules`, so they live
only here.

- `lumos-import-figma` — build pages or variables from a Figma file.
- `lumos-audit-props` — check property order and tooltip consistency.
- `lumos-scaling-graphic` — build an editable graphic that scales as one piece.
- `lumos-import-webflow` — migrate a Webflow export and connect its CMS.
- `lumos-upgrade-version` — upgrade Lumos without losing customizations.

`.agents/skills/` is the source of truth. Claude Code loads the same skills from
relative symlinks in `.claude/skills/`. For each new skill, add
`.claude/skills/<name>` pointing to `../../.agents/skills/<name>`.

- Codex: use `$lumos-import-figma` or ask for the skill by name. Restart Codex
  if a new skill does not appear.
- Claude Code: use `/lumos-import-figma` or let it load the skill when relevant.
- Other assistants: read `SKILL.md` directly. Instructions are Markdown and
  scripts are Node.

## Rules of this repository

Every file here is used by three sites at once.

- **Imports between design files are relative** (`../media/Icon.astro`, `../../utils/slots.ts`). Never use `@/` here:
  in a site, `@/` means that site's own `src/`, so the import would break there.
- **Design never imports a site's files.** It knows nothing of a site's `consts.ts`, `types.ts` or own helpers. A value
  that differs by site, such as its name, its description, its footer links or the addresses of the other sites,
  is a property or a slot of the component that shows it. A value every site shares may live in `src/consts.ts`.
- **A change keeps every site's output, unless it is meant to change.** Before changing a component, find its call
  sites in the three sites. A feature only one site needs is opt-in: a property whose default keeps the other sites'
  output as it is. A change that every site will see goes in the release notes.
- **Every icon has one 24 × 24 frame**, `viewBox="0 0 24 24"`, so every icon sits the same in `Icon` at every size.
  `src/assets/icons/` holds the UI icons and the brand marks (`tangerina.svg`, `deformable.svg`) together; there is no
  separate logo folder. A product's own pictures and graphics stay in the product's site.
- **General parts live here, even when one site uses them today:** a component, style or helper that any site or web
  app could use belongs in this package, written without the site's names and content. A site's own business logic
  and content stay in the site, such as the Account site's licenses and payments or the Help site's documentation
  text. A look a site wants on a shared component is a variant or a property of that component here (Card's `iconColor` is
  one), never a site-wide stylesheet, which would change the component on every page of the site.
- **Helpers ship as TypeScript, and Node runs no TypeScript from `node_modules`.** Node refuses to strip the types of
  a `.ts` file inside `node_modules`, so a site's `node --test` cannot load a module that imports a helper of this
  package. A helper moves here together with its test, which `make test` runs. A site's server code, anything one
  of its Node tests imports, never imports a `.ts` file of this package: the site keeps its own copy and a test that
  reads this package's file as text and checks the copy matches it, as the Account site's
  `src/utils/validation.test.ts` does for `field-limits.ts`. Components and pages import the helpers freely, since
  Vite compiles them.
- **Every component has a page on the design website.** A new component gets its entry in `src/site/catalog.ts`,
  whose lead heads its page and its card on the Components page, and its page,
  `src/pages/components/<folder>/<slug>.astro`. Each variant gets an example on that page, with realistic sample
  content built only from this package's components and styles: an `Example` drawn from `src/site/examples/`, a
  `FrameExample` of a whole page from `src/site/frames/`, or a `SourceExample` that shows only the code, from
  `src/site/sources/`. The properties list is read from the component's own `Props` and doc comments, so it needs no
  change by hand.
- **The version is set by a release.** `package.json` stays at `0.0.0`; never change it by hand ("Releasing" in
  `README.md`).
- **Code style.** Full words in names. Comments say why, never what, in the voice of the comments around them. Never
  mention where code came from. No new dependencies.
