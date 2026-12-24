/* Base64 for the Base64 Encoder/Decoder. Works on bytes, so every language and emoji survives. */

export type EncodeOptions = { urlSafe: boolean; wrap: boolean };

export function encodeBase64(bytes: Uint8Array, { urlSafe, wrap }: EncodeOptions): string {
  const STEP = 0x6000; // a multiple of 3, so the pieces fit together without "=" in between
  let out = "";
  for (let i = 0; i < bytes.length; i += STEP) out += btoa(String.fromCharCode(...bytes.subarray(i, i + STEP)));
  if (urlSafe) out = out.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  return wrap ? out.replace(/.{76}(?=.)/g, "$&\r\n") : out;
}

export type Decoded = { bytes: Uint8Array<ArrayBuffer>; mime: string | null };

/** Reads normal and URL-safe Base64, with or without padding, line breaks or a data: prefix. */
export function decodeBase64(input: string): Decoded {
  let text = input.trim();
  let mime: string | null = null;
  const data = /^data:([^,;]*)((?:;[^,;]*)*),/i.exec(text);
  if (data) {
    if (!/;base64$/i.test(data[2])) throw new Error("This data URL is not Base64, its text is only URL-encoded.");
    mime = data[1] || "text/plain";
    text = text.slice(data[0].length);
  }
  text = text.replace(/\s+/g, "");
  const wrong = /[^A-Za-z0-9+/=_-]/u.exec(text);
  if (wrong) throw new Error(`"${wrong[0]}" is not a Base64 character. Base64 only uses A to Z, a to z, 0 to 9, + and / (or - and _).`);
  const body = text.replace(/=+$/, "");
  if (body.includes("=")) throw new Error("There is a = in the middle. It can only stand at the end, so this may be two Base64 texts in one.");
  if (body.length % 4 === 1) throw new Error("The text is cut off: one character is missing or too many.");
  const plain = body.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(plain + "=".repeat((4 - (plain.length % 4)) % 4));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return { bytes, mime };
}

/** The text in the bytes, or null when they are not text (an image, a ZIP…). */
export function bytesToText(bytes: Uint8Array): string | null {
  try {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    return /[\u0000-\u0008\u000e-\u001f]/.test(text) ? null : text;
  } catch {
    return null;
  }
}

const SIGNATURES: [ext: string, mime: string, bytes: number[], offset?: number][] = [
  ["png", "image/png", [0x89, 0x50, 0x4e, 0x47]],
  ["jpg", "image/jpeg", [0xff, 0xd8, 0xff]],
  ["gif", "image/gif", [0x47, 0x49, 0x46, 0x38]],
  ["webp", "image/webp", [0x57, 0x45, 0x42, 0x50], 8],
  ["avif", "image/avif", [0x66, 0x74, 0x79, 0x70, 0x61, 0x76, 0x69, 0x66], 4],
  ["bmp", "image/bmp", [0x42, 0x4d]],
  ["ico", "image/x-icon", [0x00, 0x00, 0x01, 0x00]],
  ["pdf", "application/pdf", [0x25, 0x50, 0x44, 0x46]],
  ["zip", "application/zip", [0x50, 0x4b, 0x03, 0x04]],
  ["gz", "application/gzip", [0x1f, 0x8b]],
  ["mp3", "audio/mpeg", [0x49, 0x44, 0x33]],
  ["mp4", "video/mp4", [0x66, 0x74, 0x79, 0x70], 4],
  ["woff2", "font/woff2", [0x77, 0x4f, 0x46, 0x32]],
];

/** What kind of file the bytes are, read from their first bytes. */
export function fileType(bytes: Uint8Array, mime: string | null): { ext: string; mime: string } {
  for (const [ext, type, sig, offset = 0] of SIGNATURES) {
    if (sig.every((b, i) => bytes[offset + i] === b)) return { ext, mime: type };
  }
  if (mime && mime !== "text/plain") return { ext: mime.split("/")[1]?.replace(/\+.*/, "") || "bin", mime };
  return { ext: "bin", mime: "application/octet-stream" };
}
