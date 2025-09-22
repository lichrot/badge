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
