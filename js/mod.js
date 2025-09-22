const ALIGN = {
  start: 0,
  center: 1,
  end: 2,
};
const ONCE = {
  once: true,
};
const CENTER_TEXT = {
  textAlign: "center",
  textBaseline: "middle",
};
const NONE = "none";
const DST_IN = "destination-in";
const DST_OVER = "destination-over";
const SRC_OVER = "source-over";
const PROD = process?.env?.NODE_ENV === "production";
const DEFAULT = "Invariant failed";
function invariant(condition, message) {
  if (condition) return;
  if (PROD) {
    throw new Error(DEFAULT);
  } else {
    throw new Error(message);
  }
}
const STYLE = {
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
  },
  fg: {
    filter: "none",
    fillStyle: "#fff",
  },
};
const alignDim = (alignment, dim, size) => alignment * (dim - size) * 0.5;
const drawBadge = (canvas, image, text, style) => {
  invariant(image.complete, "The image has not been fully loaded.");
  const w = image.naturalWidth || image.width;
  const h = image.naturalHeight || image.height;
  invariant(w && h, "The image width/height cannot be zero.");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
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
  if (!text?.length || scale <= 0 || scale > 1) {
    return ctx.drawImage(image, 0, 0);
  }
  const side = w > h ? h : w;
  const badgeH = side * scale;
  Object.assign(ctx, CENTER_TEXT);
  ctx.font = `${fontWeight} 1px ${fontFamily}`;
  const fontM = ctx.measureText(text);
  const fontH = fontM.fontBoundingBoxAscent + fontM.fontBoundingBoxDescent;
  const fontS = badgeH / fontH;
  ctx.font = `${fontWeight} ${fontS}px ${fontFamily}`;
  const textM = ctx.measureText(text);
  const badgeP = badgeH * 0.29289321881345254;
  const badgeW = Math.min(Math.max(textM.width + badgeP, badgeH), w);
  const badgeX = alignDim(verticalAlign, w, badgeW);
  const badgeY = alignDim(horizontalAlign, h, badgeH);
  const badgeR = borderRadius < 1 ? badgeH * borderRadius : borderRadius;
  const textX = badgeX + badgeW * 0.5;
  const offset = textM.actualBoundingBoxAscent - textM.actualBoundingBoxDescent;
  const textY = badgeY + (badgeH + offset) * 0.5;
  const textW = badgeW - badgeP;
  ctx.filter = backdropFilter;
  ctx.drawImage(image, 0, 0);
  ctx.filter = NONE;
  ctx.globalCompositeOperation = DST_IN;
  ctx.roundRect(badgeX, badgeY, badgeW, badgeH, badgeR);
  ctx.fill();
  Object.assign(ctx, STYLE.bg, bg);
  ctx.globalCompositeOperation = SRC_OVER;
  ctx.roundRect(badgeX, badgeY, badgeW, badgeH, badgeR);
  ctx.fill();
  Object.assign(ctx, STYLE.fg, fg, CENTER_TEXT);
  ctx.fillText(text, textX, textY, textW);
  ctx.globalCompositeOperation = DST_OVER;
  ctx.drawImage(image, 0, 0);
};
const canvasToBlob = (canvas, options) => {
  if (canvas instanceof OffscreenCanvas) {
    return canvas.convertToBlob(options);
  }
  const { promise, resolve } = Promise.withResolvers();
  canvas.toBlob(resolve, options?.type, options?.quality);
  return promise;
};
const READER = new FileReader();
const canvasToDataUri = async (canvas, options) => {
  const { promise, resolve, reject } = Promise.withResolvers();
  READER.addEventListener("error", reject, ONCE);
  READER.addEventListener("load", () => resolve(READER.result), ONCE);
  READER.readAsDataURL(await canvasToBlob(canvas, options));
  return promise;
};
export { ALIGN as ALIGN };
export { drawBadge as drawBadge };
export { canvasToBlob as canvasToBlob };
export { canvasToDataUri as canvasToDataUri };
