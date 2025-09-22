/** Alignment type. */
export type Alignment = AlignDict[keyof AlignDict];
export interface AlignDict {
  start: 0;
  center: 1;
  end: 2;
}
/**
 * Badge alignment types.
 *
 * @example Center the badge.
 * ```ts
 * import { ALIGN, drawBadge } from "@qnd/badge";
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
 * drawBadge(
 *   canvas,
 *   image,
 *   "123",
 *   { verticalAlign: ALIGN.center, horizontalAlign: ALIGN.center },
 * );
 * ```
 */
export declare const ALIGN: Readonly<AlignDict>;
/** Font weight. */
export type FontWeight =
  | "normal"
  | "bold"
  | 100
  | 200
  | 300
  | 400
  | 500
  | 600
  | 700
  | 800
  | 900;
/** Common style options for badge elements. */
export interface CanvasStyle {
  /**
   * Canvas color options.
   *
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/fillStyle | MDN entry on `fillStyle` property}
   */
  fillStyle?: CanvasFillStrokeStyles["fillStyle"];
  /**
   * Canvas filter options.
   *
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/filter | MDN entry on `filter` property}
   */
  filter?: CanvasFilters["filter"];
}
export interface BadgeStyle {
  /** Size of the badge in the range of (0, 1] proportional to the size of the image. */
  scale?: number;
  /** Badge border radii. Values less than 1 are treated as percentages. */
  borderRadius?: number;
  /** Vertical alignment of the badge in relation to the image. */
  verticalAlign?: Alignment;
  /** Horizontal alignment of the badge in relation to the image. */
  horizontalAlign?: Alignment;
  /**
   * Fontface in the CSS format.
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/CSS/font-family | MDN entry on `font-family` CSS property}
   */
  fontFamily?: string;
  /**
   * Font weight in the CSS format.
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/CSS/font-weight | MDN entry on `font-weight` CSS property}
   */
  fontWeight?: FontWeight;
  /**
   * Filter options that will be used to emulate
   * {@link https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter | CSS backdrop-filter}
   *
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/filter | MDN entry on `filter` property}
   */
  backdropFilter?: CanvasFilters["filter"];
  /** Background style. */
  bg?: CanvasStyle;
  /** Foreground style. */
  fg?: CanvasStyle;
}
/**
 * Draws a badge on the given image using the provided canvas.
 *
 * @example Setting a badge on the favicon
 * ```ts
 * import {
 *   ALIGN,
 *   type BadgeStyle,
 *   type CanvasExportOptions,
 *   canvasToBlob,
 *   drawBadge,
 * } from "@qnd/badge";
 *
 * // Constants
 * const PNG_OPTIONS: CanvasExportOptions = { type: "image/png" as const, quality: 1 };
 * const DEFAULT_STYLE: BadgeStyle = {
 *   verticalAlign: ALIGN.center,
 *   horizontalAlign: ALIGN.center,
 *   fontFamily: '"Courier New", monospace',
 *   bg: { fillStyle: "#fff" },
 *   fg: { fillStyle: "#000" },
 * };
 *
 * // Setup
 * const ORIGINAL = document.head.querySelector<HTMLLinkElement>(
 *   "link[rel=icon]",
 * )!;
 * const IMAGE = new Image();
 * IMAGE.src = ORIGINAL.href;
 *
 * const { promise, resolve, reject } = Promise.withResolvers();
 * IMAGE.onerror = reject;
 * IMAGE.onload = resolve;
 * await promise;
 *
 * const SUBSTITUTE = ORIGINAL.cloneNode() as HTMLLinkElement;
 * SUBSTITUTE.type = PNG_OPTIONS.type;
 *
 * const CANVAS = new OffscreenCanvas(0, 0);
 *
 * // Favicon badge setting time
 * const setFaviconBadge = async (text: string) => {
 *   URL.revokeObjectURL(SUBSTITUTE.href);
 *
 *   if (!text.length) {
 *     return SUBSTITUTE.replaceWith(ORIGINAL);
 *   }
 *
 *   drawBadge(CANVAS, IMAGE, text, DEFAULT_STYLE);
 *   const blob = await canvasToBlob(CANVAS, PNG_OPTIONS);
 *   SUBSTITUTE.href = URL.createObjectURL(blob);
 *   ORIGINAL.replaceWith(SUBSTITUTE);
 * };
 * ```
 *
 * @arg canvas Any canvas (as long as it supports 2D context).
 * @arg image Any image (as long as it's already loaded).
 * @arg text Falsy input will result in the badge being removed.
 * @arg style Default style override.
 */
export declare const drawBadge: (
  canvas: HTMLCanvasElement | OffscreenCanvas,
  image: HTMLImageElement,
  text?: string | null,
  style?: BadgeStyle | null,
) => void;
/**
 * BEWARE: Safari may lack `"image/webp"` support,
 * check {@link https://caniuse.com/mdn-api_htmlcanvaselement_toblob_type_parameter_webp | caniuse.com}.
 */
export type CanvasExportType = "image/png" | "image/jpeg" | "image/webp";
/**
 * BEWARE: Safari may lack `"image/webp"` support,
 * check {@link https://caniuse.com/mdn-api_htmlcanvaselement_toblob_type_parameter_webp | caniuse.com}.
 */
export interface CanvasExportOptions {
  type?: CanvasExportType;
  quality?: number;
}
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
export declare const canvasToBlob: (
  canvas: HTMLCanvasElement | OffscreenCanvas,
  options?: CanvasExportOptions,
) => Promise<Blob>;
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
export declare const canvasToDataUri: (
  canvas: HTMLCanvasElement | OffscreenCanvas,
  options?: CanvasExportOptions,
) => Promise<string>;

export {};
