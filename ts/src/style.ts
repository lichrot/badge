import { ALIGN, type Alignment } from "./alignment.ts";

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

/** Default style. */
export const STYLE = {
  scale: 0.65,
  borderRadius: 0.25,
  verticalAlign: ALIGN.end,
  horizontalAlign: ALIGN.end,
  fontFamily: "monospace, sans-serif",
  fontWeight: "normal",
  backdropFilter: "none",
  bg: {
    filter: "none",
    fillStyle: "#000",
  } satisfies Required<CanvasStyle>,
  fg: {
    filter: "none",
    fillStyle: "#fff",
  } satisfies Required<CanvasStyle>,
} satisfies Required<BadgeStyle>;
