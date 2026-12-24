/* Image conversion for the WebP Converter, all in the browser. */
export type OutFormat = "webp" | "jpeg" | "png";
export type ImageJob = { format: OutFormat; quality: number; lossless: boolean; maxWidth: number | null; background: string };

export const MIME: Record<OutFormat, string> = { webp: "image/webp", jpeg: "image/jpeg", png: "image/png" };
export const EXT: Record<OutFormat, string> = { webp: "webp", jpeg: "jpg", png: "png" };

async function load(file: File): Promise<{ source: CanvasImageSource; width: number; height: number; close: () => void }> {
  if (file.type !== "image/svg+xml" && !/\.svg$/i.test(file.name)) {
    try {
      const bitmap = await createImageBitmap(file); // also turns photos the right way up
      return { source: bitmap, width: bitmap.width, height: bitmap.height, close: () => bitmap.close() };
    } catch { /* try it as an <img> below */ }
  }
  const url = URL.createObjectURL(file.type ? file : new Blob([file], { type: "image/svg+xml" }));
  const img = new Image();
  img.src = url;
  try { await img.decode(); } catch { URL.revokeObjectURL(url); throw new Error("Your browser can't open this image"); }
  // an SVG without a size of its own
  const width = img.naturalWidth || 1024;
  const height = img.naturalHeight || 1024;
  return { source: img, width, height, close: () => URL.revokeObjectURL(url) };
}

const toBlob = (canvas: HTMLCanvasElement, type: string, quality?: number) =>
  new Promise<Blob | null>((ok) => canvas.toBlob(ok, type, quality));

export async function convertImage(file: File, job: ImageJob): Promise<{ blob: Blob; width: number; height: number }> {
  const { source, width: w, height: h, close } = await load(file);
  try {
    const share = job.maxWidth && job.maxWidth < w ? job.maxWidth / w : 1;
    const width = Math.max(1, Math.round(w * share));
    const height = Math.max(1, Math.round(h * share));
    if (job.format === "webp" && (width > 16383 || height > 16383)) throw new Error("WebP allows at most 16383 pixels per side. Set a smaller width");
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("This image is too large for your browser");
    if (job.format === "jpeg") { ctx.fillStyle = job.background; ctx.fillRect(0, 0, width, height); } // JPG has no transparency
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(source, 0, 0, width, height);

    let blob: Blob | null = null;
    if (!(job.format === "webp" && job.lossless)) {
      blob = await toBlob(canvas, MIME[job.format], job.format === "png" ? undefined : Math.min(0.99, job.quality / 100));
    }
    if (job.format === "webp" && blob?.type !== MIME.webp) {
      // lossless WebP, or a browser that cannot write WebP itself (Safari): Google's encoder as WebAssembly
      const { default: encode } = await import("@jsquash/webp/encode");
      const data = await encode(ctx.getImageData(0, 0, width, height), job.lossless ? { lossless: 1, quality: 75, exact: 0 } : { quality: job.quality });
      blob = new Blob([data], { type: MIME.webp });
    }
    if (!blob) throw new Error("This image is too large for your browser");
    canvas.width = canvas.height = 0; // gives the memory back at once
    return { blob, width, height };
  } finally {
    close();
  }
}
