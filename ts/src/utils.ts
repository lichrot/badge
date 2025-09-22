import type { Alignment } from "./alignment.ts";

/**
 * Aligns the given dimension.
 *
 * BEWARE: branchless
 * ```
 * BadgeDrawer.START:   0 * (dim - size) * 0.5  =>  0
 * BadgeDrawer.CENTER:  1 * (dim - size) * 0.5  =>  (dim - size) * 0.5
 * BadgeDrawer.END:     2 * (dim - size) * 0.5  =>  dim - size
 * ```
 */
export const alignDim = (
  alignment: Alignment,
  dim: number,
  size: number,
): number => alignment * (dim - size) * 0.5;
