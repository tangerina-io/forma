---
title: "Motion and elevation"
description: "The durations and curves of hovers and openings, the shadow of a floating panel, and the opacity of a disabled control."
order: 6
source: "src/styles/base.css"
---

The motion, shadow and opacity tokens of `base.css`. When the reader asks the system for less motion, every transition ends at once.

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
