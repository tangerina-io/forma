---
title: "Media"
description: "Icons, pictures, videos, avatars and the spinner."
order: 7
source: "src/components/media"
---

Each entry gives the component's import, its properties, the attributes it passes on and its slots.

## Avatar {#avatar}

**Component** · `src/components/media/Avatar.astro`

```ts
import Avatar from "@tangerina-io/forma/components/media/Avatar.astro";

interface Props {
  render?: boolean;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  logo?: boolean;
  label?: string;
  variant?: "small" | "large" | "huge";
  loading?: "lazy" | "eager";
}
```

An account's picture, or its initials when it has none.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `name` (`string` or `null`): Name of the account. Either it or `email` is needed.
- `email` (`string` or `null`): Email of the account, whose first letter stands in for an empty name.
- `image` (`string` or `null`): Address of the account's picture; omit to show its initials.
- `logo` (`boolean`): Shows the Tangerina mark, black on white, in place of a picture or initials, such as for the company itself. Default `false`.
- `label` (`string`): Accessible label. Omit when the control around it already names the account.
- `variant` (`"small"`, `"large"` or `"huge"`): Avatar size. Default `"small"`.
- `loading` (`"lazy"` or `"eager"`): Loading behavior.

**Attributes**

Any other attribute of `<span>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: Avatar](/forma/components/media/avatar/)

## Icon {#icon}

**Component** · `src/components/media/Icon.astro`

```ts
import Icon from "@tangerina-io/forma/components/media/Icon.astro";

interface Props {
  render?: boolean;
  src?: SvgComponent;
  variant?: "small" | "medium" | "large" | "huge" | "full-width" | "inline";
  bleed?: boolean;
}
```

An SVG icon at one of the set sizes, in the color of the text.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `src` (`SvgComponent`): Imported SVG. Omit to render nothing.
- `variant` (`"small"`, `"medium"`, `"large"`, `"huge"`, `"full-width"` or `"inline"`): Icon size. Default `"medium"`.
- `bleed` (`boolean`): Draws the frame's middle four fifths across the whole size, in the same room, for marks that reach its edges, such as arrows and checks beside text. `inline` always bleeds. Default `false`.

**Attributes**

Any other attribute of `<svg>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: Icon](/forma/components/media/icon/)

## Img {#img}

**Component** · `src/components/media/Img.astro`

```ts
import Img from "@tangerina-io/forma/components/media/Img.astro";

interface Props {
  render?: boolean;
  src: ImageMetadata | string;
  alt?: string;
  variant?: "full-width" | "constrained" | "densities";
  width?: number;
  height?: number;
  sizes?: string;
  quality?: "low" | "mid" | "high" | "max";
  transparent?: boolean;
  loading?: "lazy" | "eager";
  fetchPriority?: "auto" | "high" | "low";
}
```

A picture, sized and compressed for the screens it shows on.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `src` (`ImageMetadata` or `string`): Image source. Imports are optimized; `public/` files are served as-is.
- `alt` (`string`): Alt text. Omit for decorative images.
- `variant` (`"full-width"`, `"constrained"` or `"densities"`): Responsive image mode. Default `"full-width"`.
- `width` (`number`): Image width. The other dimension is inferred. A whole number, at least `1`.
- `height` (`number`): Image height. The other dimension is inferred. A whole number, at least `1`.
- `sizes` (`string`): Responsive `sizes` value. Only with `variant` `"constrained"`.
- `quality` (`"low"`, `"mid"`, `"high"` or `"max"`): Output quality. Default `"high"`.
- `transparent` (`boolean`): Fit without cropping and remove the skeleton tint. Default `false`.
- `loading` (`"lazy"` or `"eager"`): Loading behavior. Default `"lazy"`.
- `fetchPriority` (`"auto"`, `"high"` or `"low"`): Fetch priority. Default `"auto"`.

**Attributes**

Any other attribute of `<img>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: Img](/forma/components/media/img/) · [Styles: Images and videos](/forma/api-references/styles/layout/#images-and-videos)

## Overlay {#overlay}

**Component** · `src/components/media/Overlay.astro`

```ts
import Overlay from "@tangerina-io/forma/components/media/Overlay.astro";

interface Props {
  render?: boolean;
  variant?: "solid" | "gradient";
  strength?: number;
}
```

A tint over a picture or a video, so the text on it reads.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `variant` (`"solid"` or `"gradient"`): Overlay style. Default `"solid"`.
- `strength` (`number`): Tint strength as a percentage. A whole number, at least `0` and at most `100`. Default `50`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: Overlay](/forma/components/media/overlay/)

## ShowcaseVideo {#showcasevideo}

**Component** · `src/components/media/ShowcaseVideo.astro`

```ts
import ShowcaseVideo from "@tangerina-io/forma/components/media/ShowcaseVideo.astro";

interface Props {
  render?: boolean;
  src?: string;
  poster?: string;
  label?: string;
  heading?: string;
  text?: string;
}
```

A video that plays in its frame, with a title and text over it.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `src` (`string`): Video URL. Omit to render nothing.
- `poster` (`string`): Poster image URL.
- `label` (`string`): Accessible label.
- `heading` (`string`): Headline over the video. Supports inline markup.
- `text` (`string`): Body text. Supports inline markup.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: ShowcaseVideo](/forma/components/media/showcase-video/)

## Spinner {#spinner}

**Component** · `src/components/media/Spinner.astro`

```ts
import Spinner from "@tangerina-io/forma/components/media/Spinner.astro";

interface Props {
  render?: boolean;
  label?: string;
  variant?: "inline" | "region";
}
```

A turning mark that shows something is loading.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `label` (`string`): What is loading, read out by screen readers, such as "Loading card fields". Omit when the text beside it already says what is loading; the spinner is then hidden from them.
- `variant` (`"inline"` or `"region"`): `inline` turns beside text, at the text's size. `region` holds the place of a part still loading and turns in its middle. Default `"inline"`.

**Attributes**

Any other attribute of `<span>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: Spinner](/forma/components/media/spinner/)

## Video {#video}

**Component** · `src/components/media/Video.astro`

```ts
import Video from "@tangerina-io/forma/components/media/Video.astro";

interface Props {
  render?: boolean;
  src?: string;
  poster?: string;
  variant?:
    "2-1" | "16-9" | "3-2" | "5-4" | "1-1" | "4-5" | "2-3" | "custom" | "auto";
  ratio?: string;
  loop?: boolean;
  autoplay?: boolean;
  muted?: boolean;
  transparent?: boolean;
}
```

A video in a frame, playing on its own or with controls.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `src` (`string`): Video URL. Omit to render nothing.
- `poster` (`string`): Poster image URL.
- `variant` (`"2-1"`, `"16-9"`, `"3-2"`, `"5-4"`, `"1-1"`, `"4-5"`, `"2-3"`, `"custom"` or `"auto"`): Aspect ratio. Default `"16-9"`.
- `ratio` (`string`): CSS `aspect-ratio` value. Only with `variant` `"custom"`.
- `loop` (`boolean`): Restart after playback. Default `true`.
- `autoplay` (`boolean`): Start automatically. Requires `muted`. Default `true`.
- `muted` (`boolean`): Mute audio. Default `true`.
- `transparent` (`boolean`): Fit without cropping and remove the skeleton tint. Default `false`.

**Attributes**

Any other attribute of `<video>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: Video](/forma/components/media/video/) · [Styles: Images and videos](/forma/api-references/styles/layout/#images-and-videos)
