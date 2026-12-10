# Building with Lumos

How to build pages and components so they stay consistent and cheap to change. Read this before adding a page, a
section, a component or a style, here or in a site that uses the package.

## Building a page

- Compose the page directly from existing components. Use `Section`, `Grid`,
  `Slider` and the other layout components instead of hiding an ordinary layout
  inside a custom component.
- Most sections need no new component: a `Section`, a `ContentWrapper` inside it, and the `Eyebrow`, `Heading`, `Paragraph` and `ButtonWrapper` inside that. Prefer `ContentWrapper` to a plain `div`: it ties text and flex alignment to one `--_alignment` variable that `ButtonWrapper` and the rest inside read, so `centered` on the default `stack` variant moves the block together.
- Do not create a `<Fragment>` just to group or extract markup. Use one only
  when a named slot needs multiple siblings and a real element would change the
  layout or semantics.
- Create a custom component only when custom CSS or a script belongs to an
  element or its children ([Custom components](#custom-components)).
- Never use the `title` attribute for a tooltip. Put `data-tooltip-overflow` on
  an element that may cut its text off, and `Tooltip` (in the layout, once per
  page) shows the full text when it does. Put `data-tooltip="…"` on an element
  for a short hint, shown on hover and keyboard focus.
- Every banner is a `Notice` (`src/components/content/Notice.astro`). Never build one from utilities or a component's
  own CSS. Its `tone` says what the reader must do: `note` (gray) for a state that stays, `info` (blue) for news of
  what just happened, `warning` (yellow) for a risk to act on before it goes wrong, and `error` (red) for something
  that failed, to fix or try again.

## Custom components

Only create one when custom CSS or a script belongs to an element or its
children. Keep that code in the component file rather than the page. A
component copied into another page, however small, works with nothing else
moved. Tokens and utilities in `src/styles` are the global exception.

- Wrap the smallest subtree that owns the CSS or script. A custom card belongs
  inside an existing `Grid`, not around the grid or section. Own the layout only
  when its CSS or script acts on that layout.
- Never add a custom class to the outside of a component instance, only utility classes. If the component itself needs another version, add a variant.
- Put custom classes on plain semantic HTML inside the smallest custom
  component that owns their CSS. Never target a library component beneath a
  custom class.
- Name a content block that needs custom styles or scripts for its role and variant — `HeroBlog`, `CallToAction`,
  `HeroTeam` — in full words, never a short form such as `Cta`, and place it in `src/components/content/`. A block
  that only one site uses lives in that site's own `src/components/content/`.
- Wrap the whole section only when its styles or scripts act on the section itself, such as a pinned full-height
  scroll section. Name it the same way and place it in `src/components/section/`.
- Forward properties with `ComponentProps<typeof Section>` from `astro/types` rather than restating names and types. A section component passes up a `Pick` of `render`, `theme`, `paddingTop` and `paddingBottom`, and forwards `...rest` attributes.
- A content component passes up content and accepts utility classes through `class`, but does not pass up styling properties, so text sizes hold across instances. If passing a heading's `tag` up, set its `variant` yourself: `variant` defaults to `tag`, so the size would otherwise move with the level.
- Text identical on every page stays written in the component; text that differs per instance is a property. Text that
  differs per site is a property too, never a site's constant.

## New style checklist

Every box has to be ticked before new styling is accepted.

- [ ] Isn't already available as a `variant`. New CSS is the last resort.
- [ ] Uses utilities only to override one instance of a variant — a change or two that stand on their own. The moment several utilities have to hold together to create a look, that look is a variant, not a stack of classes.
- [ ] Adds no custom class to a library component. Call sites may pass utility
      classes only; a new component-wide look is a variant.
- [ ] Keeps custom selectors off library components, including beneath a custom
      root. Custom CSS belongs to the plain HTML owned by that component.
- [ ] Doesn't repeat the same utility, property value or attribute on every instance of an element — that means the default is wrong. Fix it at the source rather than in the markup: a token in `src/styles/base.css`, the property's default in the component, or a new property defaulting to whichever version is used more often.
- [ ] Ships with the component that owns it, in that component's own `<style is:global>` under `@layer components`. A page carries no CSS.
- [ ] Ends its root class in `_wrap` — `.blog-gallery_wrap`, `.hero-condensed_wrap`, `.cta-impact_wrap` — and prefixes every child with the family name: `.blog-gallery_layout`, `.blog-gallery_title`, `.blog-gallery_text`. A variant is a bare class beside the root (`.tabs_wrap.side`), so the two share a namespace: without `_wrap`, a variant named for a component — `button`, `card` — inherits that component's styles.
- [ ] Skips `_wrap` only when the class belongs in `patterns.css` or `utilities.css`. Every component root otherwise ends in `_wrap`, even when it has no children.
- [ ] Names children for their role, never their mechanism: `_layout` or `_list`, not `_grid` or `_flex`, since the property behind them changes.
- [ ] Carries a pattern class beside the custom one on plain HTML wherever one fits — `text-style-h3`, `theme-invert` — leaving the custom class to hold only what it overrides. Editing a pattern then reaches every component using it.
- [ ] Uses no `px`. Lengths are `rem`, a max width on text is `ch`, and anything that should track the font size — letter spacing, an icon or flourish sitting in text — is `em`.
- [ ] Keeps each media query nested in the rule it changes, and shares one query across the whole component. Split into one per variant only where variants wrap at different widths, as `ContentWrapper` does. Never one per child or per property: that spreads a single value across the file.
- [ ] Uses the breakpoints `Grid` declares, read from there rather than from memory, since a site may change them. Any other breakpoint needs a reason.

## Graphics built from elements

A graphic that has to scale as one piece — an illustration, diagram or mockup
whose parts are still swappable and animatable — is an artboard with
`container-type: inline-size`, an `aspect-ratio`, and every length inside in
`cqw`. It is the one place the rem tokens are deliberately not used. See the
`lumos-scaling-graphic` skill in `.agents/skills/`. Such a graphic belongs to one product, so it lives in that
product's site.

## New component checklist

Every box has to be ticked before a component is done.

- [ ] Owns custom CSS or a script. Grouping markup, shortening a page and
      anticipating reuse are not reasons to create a component.
- [ ] Uses the smallest useful boundary. A custom card stays inside the existing
      layout; a whole layout becomes a component only when its CSS or script
      acts on the layout.
- [ ] Earns its existence. A new kind of library card is a `Card` variant or a conditional property on it, not a second library card component.
- [ ] Has `render`, default `true`, and outputs nothing when it is `false`, when a required property is missing, or when a required slot is empty. Check required slots with `slotContent` from `src/utils/slots.ts` (imported by its relative path), not `Astro.slots.has`. Call it only when the component renders (`render ? await slotContent(Astro.slots) : ""`), so a dropped slot does not take its components' scripts with it.
- [ ] Orders properties the same way as other components in the type and the destructure: `render`, content that changes per instance, `variant`, properties that only apply to some variants, then occasional settings. `class` and `...rest` last; callers use `class` for utilities only.
- [ ] Puts variant-specific properties behind a discriminated union on `variant`, `never` on the variants that don't take them, so the wrong property fails to type-check rather than being ignored. Destructure through a widened `AllProps` alias, as `Card` and `Img` do.
- [ ] Documents each property with the exact wording other components already use for it. A shared property only gets its own description where it behaves differently.
- [ ] Adds no comments beyond those property tooltips, the banners dividing a stylesheet into sections, one line labelling each section of a page, and a short comment that says why where the code cannot show it (a browser quirk, a rule that looks wrong but is not). Never a comment that says what the code does.
- [ ] Imports other Forma files by relative path only, and nothing from a site.
- [ ] Has a documentation page if it is in this package (`docs/components/<folder>/<slug>.md`, with its entry in `scripts/catalog.ts`), with an example of each variant in `docs/components/<folder>/_examples/<slug>/`, and renders in a site, in both themes, without a warning.
