/** A rectangle of a bitmap, in the bitmap's own pixels. */
export type ImageArea = { x: number; y: number; width: number; height: number };

/** How `bitmapBlob` draws and saves a bitmap. */
export type BitmapBlobOptions = {
  /** Width of the saved image, in pixels. */
  width: number;
  /** Height of the saved image, in pixels. */
  height: number;
  /** The part of the bitmap drawn; the whole bitmap when omitted. */
  area?: ImageArea;
  /** Types to save in, best first. */
  types: readonly string[];
  /** Quality from 0 to 1 for a type that loses detail, such as JPEG or WebP; the browser's own when omitted. */
  quality?: number;
};

/**
 * `bitmap`, or its `area`, drawn at `width` × `height` and saved in the first of `types` the browser can save, or null
 * when it can save none of them. Drawing drops the image's metadata, such as where a photo was taken. Closes `bitmap`
 * once drawn. Rejects when the browser fails to draw or save the image.
 */
export async function bitmapBlob(
  bitmap: ImageBitmap,
  options: BitmapBlobOptions,
): Promise<Blob | null> {
  const { width, height, types, quality } = options;
  const area = options.area ?? {
    x: 0,
    y: 0,
    width: bitmap.width,
    height: bitmap.height,
  };
  // An OffscreenCanvas where there is one, since with no `quality` it saves a JPEG or WebP finer than an element does
  // in Chrome; an element in browsers without one, such as Safari before 16.4.
  const canvas =
    typeof OffscreenCanvas === "function"
      ? new OffscreenCanvas(width, height)
      : Object.assign(document.createElement("canvas"), { width, height });
  const context = canvas.getContext("2d");
  if (!context) throw new Error("no canvas");
  context.imageSmoothingQuality = "high";
  context.drawImage(
    bitmap,
    area.x,
    area.y,
    area.width,
    area.height,
    0,
    0,
    width,
    height,
  );
  bitmap.close();
  for (const type of types) {
    const blob =
      canvas instanceof HTMLCanvasElement
        ? await new Promise<Blob | null>((resolve) =>
            canvas.toBlob(resolve, type, quality),
          )
        : await canvas.convertToBlob({ type, quality });
    if (!blob) throw new Error("not saved");
    // A browser that cannot save a type, such as WebP in Safari, saves a PNG instead, so the answer's type is checked.
    if (blob.type === type) return blob;
  }
  return null;
}

/**
 * The image types a browser can draw and save again in the same type. A GIF stays as chosen: browsers cannot save one.
 */
const SHRINKABLE_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);

/**
 * `file` with its longest side scaled down to `side` pixels, in the same type and under the same name; `file` itself
 * when that side is already `side` or less, or when the browser cannot save the type. Rejects when the browser fails to
 * read, draw or save the image.
 */
export async function shrinkImage(file: File, side: number): Promise<File> {
  if (!SHRINKABLE_TYPES.has(file.type)) return file;
  // Turned as the photo's own orientation says, so a phone photo keeps its way up once saved without it.
  const image = await createImageBitmap(file, {
    imageOrientation: "from-image",
  });
  const scale = side / Math.max(image.width, image.height);
  if (scale >= 1) {
    image.close();
    return file;
  }
  const blob = await bitmapBlob(image, {
    width: Math.max(1, Math.round(image.width * scale)),
    height: Math.max(1, Math.round(image.height * scale)),
    types: [file.type],
  });
  if (!blob) return file;
  return new File([blob], file.name, {
    type: file.type,
    lastModified: file.lastModified,
  });
}
