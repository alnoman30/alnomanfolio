"use client";

/* BASE64 ENCODER/DECODER · logic: lib/tools/base64.ts */
import { useEffect, useMemo, useState } from "react";
import { bytesToText, decodeBase64, encodeBase64, fileType } from "@/lib/tools/base64";
import { downloadBlob, downloadText, formatBytes, formatNumber } from "@/lib/tools/browser";
import { Button, CodeField, CopyButton, DropZone, IconButton, PaneHead, Segmented, Status, Switch, useObjectUrls } from "./ui";

type Mode = "encode" | "decode";
type Picked = { name: string; type: string; bytes: Uint8Array<ArrayBuffer> };

const SHOWN = 100_000; // characters of a long result that are put on the page; copy and save always give all of it
const MAX_FILE = 50 * 1024 * 1024;
const HELLO = "Hello from Dhaka! ঢাকা থেকে শুভেচ্ছা 👋";
const HELLO_64 = "SGVsbG8gZnJvbSBEaGFrYSEg4Kai4Ka+4KaV4Ka+IOCmpeCnh+CmleCnhyDgprbgp4Hgpq3gp4fgpprgp43gppvgpr4g8J+Riw==";

export default function Base64Tool() {
  const [mode, setMode] = useState<Mode>("encode");
  const [from, setFrom] = useState<"text" | "file">("text");
  const [plain, setPlain] = useState(HELLO);
  const [coded, setCoded] = useState(HELLO_64);
  const [file, setFile] = useState<Picked | null>(null);
  const [fileError, setFileError] = useState("");
  const [urlSafe, setUrlSafe] = useState(false);
  const [wrap, setWrap] = useState(false);
  const [dataUrl, setDataUrl] = useState(false);
  const urls = useObjectUrls();

  /* ---------- encode ---------- */
  const encoded = useMemo(() => {
    if (mode !== "encode") return null;
    const bytes = from === "file" ? file?.bytes : new TextEncoder().encode(plain);
    if (!bytes?.length) return null;
    const type = from === "file" ? file!.type || fileType(bytes, null).mime : "text/plain;charset=utf-8";
    const text = encodeBase64(bytes, dataUrl ? { urlSafe: false, wrap: false } : { urlSafe, wrap });
    return { size: bytes.length, text: dataUrl ? `data:${type};base64,${text}` : text };
  }, [mode, from, file, plain, urlSafe, wrap, dataUrl]);

  /* ---------- decode ---------- */
  const decoded = useMemo(() => {
    if (mode !== "decode" || !coded.trim()) return null;
    try {
      const { bytes, mime } = decodeBase64(coded);
      const text = bytesToText(bytes);
      return { ok: true as const, bytes, text, type: fileType(bytes, mime) };
    } catch (e) {
      return { ok: false as const, error: (e as Error).message };
    }
  }, [mode, coded]);

  const [picture, setPicture] = useState<string | null>(null);
  useEffect(() => {
    const blob = mode === "encode"
      ? from === "file" && file && /^image\//.test(file.type) ? new Blob([file.bytes], { type: file.type }) : null
      : decoded?.ok && decoded.type.mime.startsWith("image/") ? new Blob([decoded.bytes], { type: decoded.type.mime }) : null;
    const url = blob ? urls.create(blob) : null;
    setPicture(url);
    return () => { if (url) urls.drop(url); };
  }, [mode, from, file, decoded, urls]);

  const take = async (files: File[]) => {
    const f = files[0];
    if (f.size > MAX_FILE) { setFileError(`${f.name} is ${formatBytes(f.size)}. Files up to ${formatBytes(MAX_FILE)} work here.`); return; }
    setFileError("");
    setFile({ name: f.name, type: f.type, bytes: new Uint8Array(await f.arrayBuffer()) });
    setFrom("file");
    setMode("encode");
  };

  const swap = () => {
    if (mode === "encode") { if (encoded && encoded.text.length <= SHOWN * 10) setCoded(encoded.text); setMode("decode"); }
    else { if (decoded?.ok && decoded.text !== null) { setPlain(decoded.text); setFrom("text"); } setMode("encode"); }
  };

  const result = mode === "encode" ? encoded?.text ?? "" : decoded?.ok ? decoded.text ?? "" : "";
  const cut = result.length > SHOWN;
  const isFile = mode === "decode" && decoded?.ok && decoded.text === null;

  return (
    <div className="tw">
      <div className="tw__bar">
        <Segmented label="What to do" value={mode} onChange={setMode} options={[{ value: "encode", label: "Encode" }, { value: "decode", label: "Decode" }]} />
        {mode === "encode" ? (
          <>
            <Segmented label="Encode a" value={from} onChange={setFrom} options={[{ value: "text", label: "Text" }, { value: "file", label: "File" }]} />
            <Switch label="URL-safe" checked={urlSafe && !dataUrl} onChange={(on) => { setUrlSafe(on); if (on) setDataUrl(false); }} />
            <Switch label="Lines of 76" checked={wrap && !dataUrl} onChange={(on) => { setWrap(on); if (on) setDataUrl(false); }} />
            <Switch label="As data URL" checked={dataUrl} onChange={setDataUrl} />
          </>
        ) : <p className="tw__note">Data URLs, URL-safe text and line breaks are read as they are.</p>}
      </div>

      <div className="tw__cols tw__cols--swap">
        <section className="tw-pane">
          {mode === "encode" && from === "file" ? (
            <>
              <PaneHead title="Your file">{file ? <Button icon="trash" onClick={() => setFile(null)}>Remove</Button> : null}</PaneHead>
              {file ? (
                <div className="tw-one" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); if (e.dataTransfer.files.length) void take(Array.from(e.dataTransfer.files)); }}>
                  {picture ? <img className="tw-check" src={picture} alt={`Preview of ${file.name}`} /> : null}
                  <p><strong>{file.name}</strong>{` ${formatBytes(file.bytes.length)}${file.type ? `, ${file.type}` : ""}`}</p>
                </div>
              ) : <DropZone title="Drop any file here" hint={`Images, fonts, PDFs… up to ${formatBytes(MAX_FILE)}`} accept="" button="Select a file" onFiles={take} paste />}
            </>
          ) : (
            <>
              <PaneHead title={mode === "encode" ? "Your text" : "Your Base64"} htmlFor="b64-in">
                <Button icon="trash" disabled={!(mode === "encode" ? plain : coded)} onClick={() => (mode === "encode" ? setPlain("") : setCoded(""))}>Clear</Button>
              </PaneHead>
              {mode === "encode"
                ? <CodeField key="plain" id="b64-in" value={plain} onChange={setPlain} onDropFile={(f) => void take([f])} placeholder="Type or paste text, or drop a file" />
                : <CodeField key="coded" id="b64-in" value={coded} onChange={setCoded} invalid={decoded?.ok === false} onDropFile={async (f) => setCoded(await f.text())} placeholder="Paste Base64 or a data: URL" />}
            </>
          )}
        </section>

        <IconButton icon="swap" label={mode === "encode" ? "Switch to decode with this result" : "Switch to encode with this result"} className="tw-swap" onClick={swap} />

        <section className="tw-pane">
          <PaneHead title={mode === "encode" ? "Base64" : isFile ? "Your file" : "Text"} htmlFor={isFile ? undefined : "b64-out"}>
            {isFile && decoded?.ok ? (
              <Button icon="download" main onClick={() => downloadBlob(new Blob([decoded.bytes], { type: decoded.type.mime }), `decoded.${decoded.type.ext}`)}>Download</Button>
            ) : (
              <>
                <Button icon="download" disabled={!result} onClick={() => downloadText(result, mode === "encode" ? "base64.txt" : "decoded.txt")}>Save</Button>
                <CopyButton main text={result} disabled={!result} name="Copy the result" />
              </>
            )}
          </PaneHead>
          {isFile && decoded?.ok ? (
            <div className="tw-one">
              {picture ? <img className="tw-check" src={picture} alt="The decoded image" /> : null}
              <p><strong>{decoded.type.ext === "bin" ? "This is a file, not text." : `This is a ${decoded.type.ext.toUpperCase()} file.`}</strong>{` ${formatBytes(decoded.bytes.length)}, ${decoded.type.mime}`}</p>
            </div>
          ) : <CodeField id="b64-out" value={cut ? `${result.slice(0, SHOWN)}…` : result} readOnly placeholder="The result shows up here" />}
        </section>
      </div>

      {fileError ? <Status tone="bad">{fileError}</Status>
        : decoded && !decoded.ok ? <Status tone="bad"><strong>This is not valid Base64.</strong>{` ${decoded.error}`}</Status>
        : encoded ? <Status tone="good">{`${formatBytes(encoded.size)} became ${formatBytes(encoded.text.length)} of text.`}{cut ? ` The first ${formatNumber(SHOWN)} characters are shown; copy and save give you all of it.` : ""}</Status>
        : decoded?.ok ? <Status tone="good">{`Decoded ${formatBytes(decoded.bytes.length)}.`}{cut ? ` The first ${formatNumber(SHOWN)} characters are shown; copy and save give you all of it.` : ""}</Status>
        : <Status>{mode === "encode" ? "Add some text or a file to encode it." : "Paste Base64 to decode it."}</Status>}
    </div>
  );
}
