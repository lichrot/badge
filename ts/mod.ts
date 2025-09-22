/**
 * Library for adding badges to images using 2D canvas API.
 * This library is environment agnostic, as you can bring your own implementation of canvas.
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
 * @module
 */
export { ALIGN, type Alignment } from "./src/alignment.ts";
export { drawBadge } from "./src/drawBadge.ts";
export { canvasToBlob } from "./src/canvasToBlob.ts";
export { canvasToDataUri } from "./src/canvasToDataUri.ts";
export type { BadgeStyle, CanvasStyle, FontWeight } from "./src/style.ts";
export type { CanvasExportOptions, CanvasExportType } from "./src/types.ts";
