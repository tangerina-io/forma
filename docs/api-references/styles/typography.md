---
title: "Typography"
description: "The font families and weights, letter spacing, line heights and the tokens and class of each type style."
order: 3
source: "src/styles/base.css"
---

The type tokens of `base.css`. A size is written as its range: the first number at 320 pixels wide, the second from 1440.

**See also** [Guide: Typography](/forma/foundations/typography/)

## Families and weights {#families-and-weights}

Code takes the system's monospaced font. Three weights: regular for text, medium for headings and bold for emphasis.

**Properties**

| Property            | Value                                                                 |
| ------------------- | --------------------------------------------------------------------- |
| `--primary-family`  | `var(--font-inter, system-ui, sans-serif)`                            |
| `--mono-family`     | `ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace` |
| `--primary-regular` | `400`                                                                 |
| `--primary-medium`  | `500`                                                                 |
| `--primary-bold`    | `700`                                                                 |

## Letter spacing {#letter-spacing}

Headings are set tight; text keeps the font's own spacing.

**Properties**

| Property                  | Value     |
| ------------------------- | --------- |
| `--letter-spacing-tight`  | `-0.03em` |
| `--letter-spacing-normal` | `0em`     |

## Line height {#line-height}

Large headings sit close; reading text gets room between its lines.

**Properties**

| Property               | Value |
| ---------------------- | ----- |
| `--line-height-small`  | `1`   |
| `--line-height-medium` | `1.1` |
| `--line-height-large`  | `1.3` |
| `--line-height-huge`   | `1.5` |

## Type styles {#type-styles}

Each style, largest first, with its class and its tokens. The headings `h1` to `h6` take their style by default.

### Display {#display}

The class `text-style-display`.

**Properties**

| Property                   | Value                         | Description                                                               |
| -------------------------- | ----------------------------- | ------------------------------------------------------------------------- |
| `--display`                | 64px to 112px                 | From `--display-min` and `--display-max`, in pixels at 320 and 1440 wide. |
| `--display-line-height`    | `var(--line-height-small)`    |                                                                           |
| `--display-letter-spacing` | `var(--letter-spacing-tight)` |                                                                           |
| `--display-text-transform` | `none`                        |                                                                           |
| `--display-margin-top`     | `var(--space-7)`              |                                                                           |
| `--display-margin-bottom`  | `var(--space-6)`              |                                                                           |
| `--display-font-family`    | `var(--primary-family)`       |                                                                           |
| `--display-font-weight`    | `var(--primary-medium)`       |                                                                           |
| `--display-text-wrap`      | `balance`                     |                                                                           |

### Heading 1 {#heading-1}

The class `text-style-h1`.

**Properties**

| Property              | Value                         | Description                                                     |
| --------------------- | ----------------------------- | --------------------------------------------------------------- |
| `--h1`                | 48px to 80px                  | From `--h1-min` and `--h1-max`, in pixels at 320 and 1440 wide. |
| `--h1-line-height`    | `var(--line-height-small)`    |                                                                 |
| `--h1-letter-spacing` | `var(--letter-spacing-tight)` |                                                                 |
| `--h1-text-transform` | `none`                        |                                                                 |
| `--h1-margin-top`     | `var(--space-7)`              |                                                                 |
| `--h1-margin-bottom`  | `var(--space-6)`              |                                                                 |
| `--h1-font-family`    | `var(--primary-family)`       |                                                                 |
| `--h1-font-weight`    | `var(--primary-medium)`       |                                                                 |
| `--h1-text-wrap`      | `balance`                     |                                                                 |

### Heading 2 {#heading-2}

The class `text-style-h2`.

**Properties**

| Property              | Value                         | Description                                                     |
| --------------------- | ----------------------------- | --------------------------------------------------------------- |
| `--h2`                | 40px to 64px                  | From `--h2-min` and `--h2-max`, in pixels at 320 and 1440 wide. |
| `--h2-line-height`    | `var(--line-height-small)`    |                                                                 |
| `--h2-letter-spacing` | `var(--letter-spacing-tight)` |                                                                 |
| `--h2-text-transform` | `none`                        |                                                                 |
| `--h2-margin-top`     | `var(--space-7)`              |                                                                 |
| `--h2-margin-bottom`  | `var(--space-5)`              |                                                                 |
| `--h2-font-family`    | `var(--primary-family)`       |                                                                 |
| `--h2-font-weight`    | `var(--primary-medium)`       |                                                                 |
| `--h2-text-wrap`      | `balance`                     |                                                                 |

### Heading 3 {#heading-3}

The class `text-style-h3`.

**Properties**

| Property              | Value                         | Description                                                     |
| --------------------- | ----------------------------- | --------------------------------------------------------------- |
| `--h3`                | 36px to 48px                  | From `--h3-min` and `--h3-max`, in pixels at 320 and 1440 wide. |
| `--h3-line-height`    | `var(--line-height-medium)`   |                                                                 |
| `--h3-letter-spacing` | `var(--letter-spacing-tight)` |                                                                 |
| `--h3-text-transform` | `none`                        |                                                                 |
| `--h3-margin-top`     | `var(--space-6)`              |                                                                 |
| `--h3-margin-bottom`  | `var(--space-5)`              |                                                                 |
| `--h3-font-family`    | `var(--primary-family)`       |                                                                 |
| `--h3-font-weight`    | `var(--primary-medium)`       |                                                                 |
| `--h3-text-wrap`      | `balance`                     |                                                                 |

### Heading 4 {#heading-4}

The class `text-style-h4`.

**Properties**

| Property              | Value                         | Description                                                     |
| --------------------- | ----------------------------- | --------------------------------------------------------------- |
| `--h4`                | 28px to 32px                  | From `--h4-min` and `--h4-max`, in pixels at 320 and 1440 wide. |
| `--h4-line-height`    | `var(--line-height-medium)`   |                                                                 |
| `--h4-letter-spacing` | `var(--letter-spacing-tight)` |                                                                 |
| `--h4-text-transform` | `none`                        |                                                                 |
| `--h4-margin-top`     | `var(--space-6)`              |                                                                 |
| `--h4-margin-bottom`  | `var(--space-4)`              |                                                                 |
| `--h4-font-family`    | `var(--primary-family)`       |                                                                 |
| `--h4-font-weight`    | `var(--primary-medium)`       |                                                                 |
| `--h4-text-wrap`      | `balance`                     |                                                                 |

### Heading 5 {#heading-5}

The class `text-style-h5`.

**Properties**

| Property              | Value                         | Description                                                     |
| --------------------- | ----------------------------- | --------------------------------------------------------------- |
| `--h5`                | 22px to 24px                  | From `--h5-min` and `--h5-max`, in pixels at 320 and 1440 wide. |
| `--h5-line-height`    | `var(--line-height-medium)`   |                                                                 |
| `--h5-letter-spacing` | `var(--letter-spacing-tight)` |                                                                 |
| `--h5-text-transform` | `none`                        |                                                                 |
| `--h5-margin-top`     | `var(--space-5)`              |                                                                 |
| `--h5-margin-bottom`  | `var(--space-4)`              |                                                                 |
| `--h5-font-family`    | `var(--primary-family)`       |                                                                 |
| `--h5-font-weight`    | `var(--primary-medium)`       |                                                                 |
| `--h5-text-wrap`      | `balance`                     |                                                                 |

### Heading 6 {#heading-6}

The class `text-style-h6`.

**Properties**

| Property              | Value                         | Description                                                     |
| --------------------- | ----------------------------- | --------------------------------------------------------------- |
| `--h6`                | 16px to 18px                  | From `--h6-min` and `--h6-max`, in pixels at 320 and 1440 wide. |
| `--h6-line-height`    | `var(--line-height-medium)`   |                                                                 |
| `--h6-letter-spacing` | `var(--letter-spacing-tight)` |                                                                 |
| `--h6-text-transform` | `none`                        |                                                                 |
| `--h6-margin-top`     | `var(--space-5)`              |                                                                 |
| `--h6-margin-bottom`  | `var(--space-3)`              |                                                                 |
| `--h6-font-family`    | `var(--primary-family)`       |                                                                 |
| `--h6-font-weight`    | `var(--primary-medium)`       |                                                                 |
| `--h6-text-wrap`      | `balance`                     |                                                                 |

### Large {#large}

The class `text-style-large`.

**Properties**

| Property                      | Value                          | Description                                                                     |
| ----------------------------- | ------------------------------ | ------------------------------------------------------------------------------- |
| `--text-large`                | 18px to 20px                   | From `--text-large-min` and `--text-large-max`, in pixels at 320 and 1440 wide. |
| `--text-large-line-height`    | `var(--line-height-large)`     |                                                                                 |
| `--text-large-letter-spacing` | `var(--letter-spacing-normal)` |                                                                                 |
| `--text-large-text-transform` | `none`                         |                                                                                 |
| `--text-large-margin-top`     | `var(--space-4)`               |                                                                                 |
| `--text-large-margin-bottom`  | `var(--space-4)`               |                                                                                 |
| `--text-large-font-family`    | `var(--primary-family)`        |                                                                                 |
| `--text-large-font-weight`    | `var(--primary-regular)`       |                                                                                 |
| `--text-large-text-wrap`      | `pretty`                       |                                                                                 |
| `--text-large-max-width`      | `40ch`                         |                                                                                 |

### Main {#main}

The class `text-style-main`.

**Properties**

| Property                     | Value                          | Description                                                                   |
| ---------------------------- | ------------------------------ | ----------------------------------------------------------------------------- |
| `--text-main`                | 16px to 18px                   | From `--text-main-min` and `--text-main-max`, in pixels at 320 and 1440 wide. |
| `--text-main-line-height`    | `var(--line-height-huge)`      |                                                                               |
| `--text-main-letter-spacing` | `var(--letter-spacing-normal)` |                                                                               |
| `--text-main-text-transform` | `none`                         |                                                                               |
| `--text-main-margin-top`     | `var(--space-4)`               |                                                                               |
| `--text-main-margin-bottom`  | `var(--space-4)`               |                                                                               |
| `--text-main-font-family`    | `var(--primary-family)`        |                                                                               |
| `--text-main-font-weight`    | `var(--primary-regular)`       |                                                                               |
| `--text-main-text-wrap`      | `pretty`                       |                                                                               |

### Small {#small}

The class `text-style-small`.

**Properties**

| Property                      | Value                          | Description                                                                     |
| ----------------------------- | ------------------------------ | ------------------------------------------------------------------------------- |
| `--text-small`                | 14px to 16px                   | From `--text-small-min` and `--text-small-max`, in pixels at 320 and 1440 wide. |
| `--text-small-line-height`    | `var(--line-height-huge)`      |                                                                                 |
| `--text-small-letter-spacing` | `var(--letter-spacing-normal)` |                                                                                 |
| `--text-small-text-transform` | `none`                         |                                                                                 |
| `--text-small-margin-top`     | `var(--space-4)`               |                                                                                 |
| `--text-small-margin-bottom`  | `var(--space-4)`               |                                                                                 |
| `--text-small-font-family`    | `var(--primary-family)`        |                                                                                 |
| `--text-small-font-weight`    | `var(--primary-regular)`       |                                                                                 |
| `--text-small-text-wrap`      | `pretty`                       |                                                                                 |
