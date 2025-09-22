import {
  CENTER_TEXT,
  DST_IN,
  DST_OVER,
  INNER_BOX_PADDING,
  NONE,
  SRC_OVER,
} from "./consts.ts";
import { invariant } from "./invariant.ts";
import { type BadgeStyle, STYLE } from "./style.ts";
import { alignDim } from "./utils.ts";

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
export const drawBadge = (
  canvas: HTMLCanvasElement | OffscreenCanvas,
  image: HTMLImageElement,
  text?: string | null,
  style?: BadgeStyle | null,
): void => {
  invariant(image.complete, "The image has not been fully loaded.");

  const w = image.naturalWidth || image.width;
  const h = image.naturalHeight || image.height;
  invariant(w && h, "The image width/height cannot be zero.");

  canvas.width = w;
  canvas.height = h;
  const ctx = <CanvasRenderingContext2D | null> (canvas.getContext("2d"));
  invariant(ctx, "The canvas has already been set to a non-2D context mode.");

  const {
    scale,
    fontWeight,
    fontFamily,
    verticalAlign,
    horizontalAlign,
    borderRadius,
    backdropFilter,
    fg,
    bg,
  } = Object.assign({}, STYLE, style);
  if (!text?.length || (scale <= 0 || scale > 1)) {
    return ctx.drawImage(image, 0, 0);
  }

  // We use the smaller side to calculate the badge dims.
  const side = w > h ? h : w;
  const badgeH = side * scale;

  // Calculate proportional font size to fit the badge height.
  Object.assign(ctx, CENTER_TEXT);
  ctx.font = `${fontWeight} 1px ${fontFamily}`;
  const fontM = ctx.measureText(text);
  const fontH = fontM.fontBoundingBoxAscent + fontM.fontBoundingBoxDescent;
  const fontS = badgeH / fontH;

  // Final text measurements.
  ctx.font = `${fontWeight} ${fontS}px ${fontFamily}`;
  const textM = ctx.measureText(text);

  // Base badge dimensions.
  const badgeP = badgeH * INNER_BOX_PADDING;
  const badgeW = Math.min(Math.max(textM.width + badgeP, badgeH), w);
  const badgeX = alignDim(verticalAlign, w, badgeW);
  const badgeY = alignDim(horizontalAlign, h, badgeH);
  const badgeR = borderRadius < 1 ? (badgeH * borderRadius) : borderRadius;

  // Base text dimensions.
  const textX = badgeX + (badgeW * 0.5);
  const offset = textM.actualBoundingBoxAscent - textM.actualBoundingBoxDescent;
  const textY = badgeY + ((badgeH + offset) * 0.5);
  const textW = badgeW - badgeP;

  // Emulating CSS `backdrop-filter` effect.
  // First we draw the original image with filter effects applied.
  // Then we cut out the result to fit the badge dimensions.
  // The cut-out is needed in order to prevent blur bleeding beyond borders.
  ctx.filter = backdropFilter;
  ctx.drawImage(image, 0, 0);
  ctx.filter = NONE;
  ctx.globalCompositeOperation = DST_IN;
  ctx.roundRect(badgeX, badgeY, badgeW, badgeH, badgeR);
  ctx.fill();

  // Apply color/filter to the badge background and reset `globalCompositeOperation`.
  Object.assign(ctx, STYLE.bg, bg);
  ctx.globalCompositeOperation = SRC_OVER;
  ctx.roundRect(badgeX, badgeY, badgeW, badgeH, badgeR);
  ctx.fill();

  // Apply color/filter to the badge foreground and center text.
  Object.assign(ctx, STYLE.fg, fg, CENTER_TEXT);
  ctx.fillText(text, textX, textY, textW);

  // Finally draw the original image w/o filters outside the badge.
  ctx.globalCompositeOperation = DST_OVER;
  ctx.drawImage(image, 0, 0);
};
