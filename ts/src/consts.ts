/** Ratio of inner box (text) to outer box (badge background). Calculated as cos(45°). */
export const INNER_BOX_SIZE = 0.7071067811865475 as const;

/** Inverse of {@link INNER_BOX_SIZE}. */
export const INNER_BOX_PADDING = 0.29289321881345254 as const;

/**
 * {@link https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener#once | EventTarget.addEventListener()}
 * options.
 */
export const ONCE = { once: true } as const;

/** Default text drawing settings. */
export const CENTER_TEXT = {
  textAlign: "center",
  textBaseline: "middle",
} as const;

/**
 * Default
 * {@link https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/filter | filter}
 * value.
 */
export const NONE = "none" as const;

/**
 * {@link https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/globalCompositeOperation#destination-in | globalCompositeOperation}
 * value.
 */
export const DST_IN = "destination-in" as const;

/**
 * {@link https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/globalCompositeOperation#destination-over | globalCompositeOperation}
 * value.
 */
export const DST_OVER = "destination-over" as const;

/**
 * {@link https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/globalCompositeOperation#source-over | globalCompositeOperation}
 * value.
 */
export const SRC_OVER = "source-over" as const;
