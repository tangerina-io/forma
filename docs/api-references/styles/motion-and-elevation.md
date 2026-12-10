---
title: "Motion and elevation"
description: "The durations and curves of hovers and openings, the shadow of a floating panel, the opacity of a disabled control, and the class that fades a control's icon."
order: 6
source: "src/styles/base.css"
---

The motion, shadow and opacity tokens of `base.css`, and the `faded-icon` class of `patterns.css`. When the reader asks the system for less motion, every transition ends at once.

**See also** [Guide: Motion and elevation](/forma/foundations/motion-and-elevation/)

## Motion {#motion}

A hover and an opening take the same short time and curve, so the site moves alike.

**Properties**

| Property           | Value                   |
| ------------------ | ----------------------- |
| `--hover-duration` | `200ms`                 |
| `--hover-ease`     | `ease`                  |
| `--open-duration`  | `var(--hover-duration)` |
| `--open-ease`      | `var(--hover-ease)`     |

## Elevation {#elevation}

Only a panel that floats over the page, such as a menu or a dialog, casts a shadow.

**Properties**

| Property            | Value                                                     |
| ------------------- | --------------------------------------------------------- |
| `--shadow-floating` | `0 1rem 2.5rem color-mix(in lab, black 20%, transparent)` |

## Disabled {#disabled}

A disabled control's label and frame fade together.

**Properties**

| Property             | Value | Description                                            |
| -------------------- | ----- | ------------------------------------------------------ |
| `--disabled-opacity` | `0.5` | Disabled: a control that does nothing now, faded whole |

## Faded icon {#faded-icon}

An icon in a control drawn in the text color and faded whole, full color when the control is chosen or under the pointer.

**Classes**

| Class        | Description                                                                                                                                                                                                                                                                                         |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `faded-icon` | On a control, such as a tab or a toolbar button: fades the [`Icon`](/forma/api-references/components/media/#icon) directly inside it, full color when `aria-selected` or `aria-pressed` is true or under the pointer, unless turned off. The control sets `--_icon-opacity: 1` for any other state. |
