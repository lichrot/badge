/** Alignment type. */
export type Alignment = AlignDict[keyof AlignDict];

interface AlignDict {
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
export const ALIGN: Readonly<AlignDict> = {
  start: 0,
  center: 1,
  end: 2,
};
