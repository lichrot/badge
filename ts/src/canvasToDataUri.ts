import type { CanvasExportOptions } from "./types.ts";
import { canvasToBlob } from "./canvasToBlob.ts";
import { ONCE } from "./consts.ts";

const READER = new FileReader();

/**
 * Converts canvas data to data URI.
 * Promise-based equivalent of {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toDataURL | HTMLCanvasElement.toDataURL()}.
 *
 * BEWARE: Safari may lack `"image/webp"` support,
 * check {@link https://caniuse.com/mdn-api_htmlcanvaselement_toblob_type_parameter_webp | caniuse.com}.
 *
 * @example Get the resulting data URI after drawing a badge.
 * ```ts
 * import { canvasToDataUri, drawBadge } from "@qnd/badge";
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
 * const uri = await canvasToDataUri(canvas, { type: "image/jpeg", quality: 1 });
 * ```
 * @arg canvas Canvas to get data from.
 * @arg options Type and quality options.
 * @returns Canvas-rendered image as data URI string
 */
export const canvasToDataUri = async (
  canvas: HTMLCanvasElement | OffscreenCanvas,
  options?: CanvasExportOptions,
): Promise<string> => {
  const { promise, resolve, reject } = Promise.withResolvers<string>();
  READER.addEventListener("error", reject, ONCE);
  READER.addEventListener("load", () => resolve(READER.result as string), ONCE);
  READER.readAsDataURL(await canvasToBlob(canvas, options));
  return promise;
};
