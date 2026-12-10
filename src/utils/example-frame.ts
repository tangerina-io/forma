/**
 * The messages between an example in a frame (`ExamplePage`) and the documentation page around it. The two sides
 * live in different sites, so both read the names from here.
 */

/** Sent by a sample to the page around it, with `height` in pixels: the height its frame needs now. */
export const EXAMPLE_HEIGHT = "example-height";

/** Sent by the page around to a sample, which answers with its height: the page may listen after the sample told it. */
export const EXAMPLE_HEIGHT_REQUEST = "example-height-request";

/** The address parameter, `?variant=full`, that lets a sample reach its frame's edges instead of sitting in room. */
export const FULL_VARIANT = "full";
