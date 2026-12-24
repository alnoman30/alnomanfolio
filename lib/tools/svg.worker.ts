/* SVGO, away from the page, so a big drawing never freezes it. */
import { optimize, type Config, type PluginConfig } from "svgo/browser";
import type { SvgAnswer, SvgJob, SvgOptions } from "./svg";

function config(o: SvgOptions): Config {
  const plugins: PluginConfig[] = [
    {
      name: "preset-default",
      params: { overrides: { ...(o.keepIds ? { cleanupIds: false as const } : {}) } },
    },
  ];
  if (o.removeTitle) plugins.push("removeTitle", { name: "removeDesc", params: { removeAny: true } });
  if (o.removeSize) plugins.push("removeDimensions");
  if (o.removeScripts) plugins.push("removeScripts");
  return { multipass: true, floatPrecision: o.precision, plugins, js2svg: o.pretty ? { pretty: true, indent: 2 } : { pretty: false } };
}

self.onmessage = (e: MessageEvent<SvgJob>) => {
  const { id, svg, options } = e.data;
  let answer: SvgAnswer;
  try {
    answer = { id, svg: optimize(svg, config(options)).data };
  } catch (err) {
    answer = { id, error: err instanceof Error ? err.message.split("\n")[0].replace(/^(?:SvgoParserError: )?<input>:(\d+):\d+:\s*/, "Line $1: ") : String(err) };
  }
  self.postMessage(answer);
};
