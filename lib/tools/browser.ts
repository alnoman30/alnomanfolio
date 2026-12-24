/* Small browser helpers shared by the tools: sizes, downloads, clipboard, files. */

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb < 10 ? kb.toFixed(2) : kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb < 10 ? mb.toFixed(2) : mb.toFixed(1)} MB`;
}

export const formatNumber = (n: number) => n.toLocaleString("en-US");

/** "12% smaller", "4% larger" or "same size" */
export function sizeChange(before: number, after: number): { text: string; better: boolean } {
  if (!before || before === after) return { text: "same size", better: false };
  const share = Math.abs(1 - after / before) * 100;
  const shown = share < 1 ? "under 1" : String(Math.round(share));
  return after < before ? { text: `${shown}% smaller`, better: true } : { text: `${shown}% larger`, better: false };
}

export const byteLength = (text: string) => new TextEncoder().encode(text).length;

export function downloadBlob(blob: Blob, name: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

export const downloadText = (text: string, name: string, type = "text/plain") =>
  downloadBlob(new Blob([text], { type: `${type};charset=utf-8` }), name);

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // no clipboard permission (or an http page): the old way
    const area = document.createElement("textarea");
    area.value = text;
    area.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { /* stays false */ }
    area.remove();
    return ok;
  }
}

/** "photo.final.PNG" → "photo.final" */
export const baseName = (name: string) => name.replace(/\.[^.]+$/, "") || name;

/** Two files called icon.svg become icon.svg and icon-2.svg, so a ZIP keeps both. */
export function uniqueNames(names: string[]): string[] {
  const used = new Set<string>();
  return names.map((name) => {
    const dot = name.lastIndexOf(".");
    const stem = dot > 0 ? name.slice(0, dot) : name;
    const ext = dot > 0 ? name.slice(dot) : "";
    let next = name;
    for (let i = 2; used.has(next.toLowerCase()); i++) next = `${stem}-${i}${ext}`;
    used.add(next.toLowerCase());
    return next;
  });
}

export async function downloadZip(files: { name: string; data: Uint8Array }[], name: string): Promise<void> {
  const { zipSync } = await import("fflate");
  const names = uniqueNames(files.map((f) => f.name));
  const zip = zipSync(Object.fromEntries(files.map((f, i) => [names[i], f.data])), { level: 6 });
  downloadBlob(new Blob([zip as Uint8Array<ArrayBuffer>], { type: "application/zip" }), name);
}
