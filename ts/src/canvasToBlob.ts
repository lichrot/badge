import type { CanvasExportOptions } from "./types.ts";

/**
 * Converts canvas data to blob.
 * Promise-based equivalent of {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob | HTMLCanvasElement.toBlob()}.
 *
 * BEWARE: Safari may lack `"image/webp"` support,
 * check {@link https://caniuse.com/mdn-api_htmlcanvaselement_toblob_type_parameter_webp | caniuse.com}.
 *
 * @example Get the resulting blob  after drawing a badge.
 * ```ts
 * import { canvasToBlob, drawBadge } from "@qnd/badge";
 *
 * const canvas = new OffscreenCanvas(0, 0);
 *
 * const image = new Image();
 * image.src = "./image.png";
 *
 * const { promise, resolve, reject } = Promise.withResolvers();
 * image.onerror = reject;
 * image.onload = resolve;
 * await promise;
 *
 * drawBadge(canvas, image, "123");
 * const blob = await canvasToBlob(canvas, { type: "image/jpeg", quality: 1 });
 * ```
 * @arg canvas Canvas to get data from.
 * @arg options Type and quality options.
 * @returns Canvas-rendered image as blob.
 */
export const canvasToBlob = (
  canvas: HTMLCanvasElement | OffscreenCanvas,
  options?: CanvasExportOptions,
): Promise<Blob> => {
  if (canvas instanceof OffscreenCanvas) {
    return canvas.convertToBlob(options);
  }

  const { promise, resolve } = Promise.withResolvers<Blob>();
  // deno-lint-ignore no-explicit-any
  canvas.toBlob(resolve as any, options?.type, options?.quality);
  return promise;
};
