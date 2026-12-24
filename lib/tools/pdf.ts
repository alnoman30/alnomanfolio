/* Opens PDFs for the PDF Page Reorder tool (pdf.js draws the pages) and writes the new file (pdf-lib). */
import type { PDFDocumentProxy } from "pdfjs-dist";
import type { PDFDocument as Doc, PDFObject, PDFPage, PDFRef } from "pdf-lib";

export type SourcePdf = { name: string; bytes: Uint8Array; view: PDFDocumentProxy };
export type PageRef = { source: number; index: number; turn: number };

export async function openPdf(file: File): Promise<SourcePdf> {
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  void import("pdf-lib"); // needed to save: fetched now, so saving is quick and also works offline
  pdfjs.GlobalWorkerOptions.workerSrc ||= new URL("pdfjs-dist/legacy/build/pdf.worker.min.mjs", import.meta.url).toString();
  const bytes = new Uint8Array(await file.arrayBuffer());
  let view: PDFDocumentProxy;
  try {
    // pdf.js takes the bytes it gets away from this page, so it receives a copy
    view = await pdfjs.getDocument({ data: bytes.slice(), wasmUrl: "/assets/pdfjs/", verbosity: 0 }).promise;
  } catch (e) {
    const name = (e as Error).name;
    throw new Error(name === "PasswordException" ? "is locked with a password. Remove the password first, then add it again" : name === "InvalidPDFException" ? "is not a PDF, or it is damaged" : "could not be opened");
  }
  const { info } = (await view.getMetadata().catch(() => ({ info: {} }))) as { info: { EncryptFilterName?: string | null } };
  if (info.EncryptFilterName) {
    void view.loadingTask.destroy();
    throw new Error("is protected against changes. Save it without protection first, then add it again");
  }
  return { name: file.name, bytes, view };
}

/** One page as a small picture. */
export async function drawPage(source: SourcePdf, index: number, width: number): Promise<Blob | null> {
  const page = await source.view.getPage(index + 1);
  const size = page.getViewport({ scale: 1 });
  const viewport = page.getViewport({ scale: width / Math.max(size.width, size.height) });
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(viewport.width);
  canvas.height = Math.ceil(viewport.height);
  await page.render({ canvas, viewport, background: "#ffffff" }).promise;
  page.cleanup();
  const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/webp", 0.85));
  canvas.width = canvas.height = 0;
  return blob;
}

/** The new PDF. The first file is changed in place, so its bookmarks, form fields and details stay;
    pages of other files are copied in. */
export async function buildPdf(sources: SourcePdf[], order: PageRef[]): Promise<Uint8Array> {
  const { PDFDocument, PDFName, degrees } = await import("pdf-lib");
  const used = [...new Set(order.map((p) => p.source))].sort((a, b) => a - b);
  const base = used[0];
  const doc = await PDFDocument.load(sources[base].bytes, { updateMetadata: false });
  const own = doc.getPages();
  const pages = new Map<string, PDFPage>(own.map((p, i) => [`${base}:${i}`, p]));

  for (const s of used.slice(1)) {
    const other = await PDFDocument.load(sources[s].bytes, { updateMetadata: false });
    const wanted = order.filter((p) => p.source === s).map((p) => p.index);
    (await doc.copyPages(other, wanted)).forEach((page, i) => pages.set(`${s}:${wanted[i]}`, page));
  }

  // One flat list of pages instead of the old tree. What a page inherits from its branch
  // (size, rotation, fonts…) is written on the page itself first.
  const treeRef = doc.catalog.get(PDFName.of("Pages")) as PDFRef;
  const tree = doc.catalog.Pages();
  const INHERITED = ["Resources", "MediaBox", "CropBox", "Rotate"].map((n) => PDFName.of(n));
  for (const page of own) {
    for (const name of INHERITED) {
      const value = page.node.getInheritableAttribute(name);
      if (value && !page.node.has(name)) page.node.set(name, value);
    }
  }
  INHERITED.forEach((name) => tree.delete(name));

  const kept = new Set<PDFPage>();
  for (const { source, index, turn } of order) {
    const page = pages.get(`${source}:${index}`)!;
    kept.add(page);
    page.node.setParent(treeRef);
    if (turn % 360) page.setRotation(degrees((((page.getRotation().angle + turn) % 360) + 360) % 360));
  }
  tree.set(PDFName.of("Kids"), doc.context.obj([...kept].map((page) => page.ref)));
  tree.set(PDFName.of("Count"), doc.context.obj(kept.size));

  const gone = own.filter((p) => !kept.has(p));
  if (gone.length) await forget(doc, gone);
  return doc.save({ addDefaultPage: false, updateFieldAppearances: false });
}

/** Takes removed pages out of the file for good: they are deleted, with everything only they used. */
async function forget(doc: Doc, gone: PDFPage[]): Promise<void> {
  const { PDFArray, PDFDict, PDFName, PDFRef: Ref, PDFStream } = await import("pdf-lib");
  const { context } = doc;
  const removed = new Set<PDFRef>();
  for (const page of gone) {
    removed.add(page.ref);
    const notes = page.node.lookupMaybe(PDFName.of("Annots"), PDFArray);
    notes?.asArray().forEach((n) => { if (n instanceof Ref) removed.add(n); });
  }
  await doc.flush();
  const inUse = new Set<PDFRef>();
  const todo: (PDFObject | undefined)[] = [context.trailerInfo.Root, context.trailerInfo.Info];
  while (todo.length) {
    const o = todo.pop();
    if (o instanceof Ref) {
      if (removed.has(o) || inUse.has(o)) continue;
      inUse.add(o);
      todo.push(context.lookup(o));
    } else if (o instanceof PDFDict) todo.push(...o.values());
    else if (o instanceof PDFArray) todo.push(...o.asArray());
    else if (o instanceof PDFStream) todo.push(...o.dict.values());
  }
  for (const [ref] of context.enumerateIndirectObjects()) if (!inUse.has(ref)) context.delete(ref);
}

/** "1-3, 7, 5-4" → [1, 2, 3, 7, 5, 4]; throws with the part it cannot read. */
export function readRanges(text: string, count: number): number[] {
  const out: number[] = [];
  for (const part of text.split(/[,;\s]+(?![-–])/).map((p) => p.trim()).filter(Boolean)) {
    const m = /^(\d+)(?:\s*[-–]\s*(\d+))?$/.exec(part);
    if (!m) throw new Error(`"${part}" is not a page number or a range like 2-5`);
    const a = Number(m[1]);
    const b = m[2] ? Number(m[2]) : a;
    const wrong = [a, b].find((n) => n < 1 || n > count);
    if (wrong !== undefined) throw new Error(`There is no page ${wrong}, the pages go from 1 to ${count}`);
    for (let n = a; a <= b ? n <= b : n >= b; n += a <= b ? 1 : -1) out.push(n);
  }
  const twice = out.find((n, i) => out.indexOf(n) !== i);
  if (twice !== undefined) throw new Error(`Page ${twice} is in the list twice`);
  return out;
}
