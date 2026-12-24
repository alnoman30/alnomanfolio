/* The SVG Optimizer's options and its messages to and from the worker. */
export type SvgOptions = { precision: number; removeSize: boolean; removeTitle: boolean; keepIds: boolean; removeScripts: boolean; pretty: boolean };
export type SvgJob = { id: number; svg: string; options: SvgOptions };
export type SvgAnswer = { id: number; svg: string; error?: undefined } | { id: number; svg?: undefined; error: string };

export const SVG_DEFAULTS: SvgOptions = { precision: 3, removeSize: false, removeTitle: false, keepIds: false, removeScripts: true, pretty: false };

export const EXAMPLE_SVG = `<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with a drawing app -->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:sketch="http://www.example.com/sketch" width="240px" height="240px" viewBox="0 0 240 240" version="1.1" id="Layer_1">
  <title>Smile</title>
  <desc>Exported on a rainy day.</desc>
  <metadata>
    <sketch:info>Group 12 copy 3</sketch:info>
  </metadata>
  <defs>
    <linearGradient x1="0.000000%" y1="0.000000%" x2="100.000000%" y2="100.000000%" id="linearGradient-1">
      <stop stop-color="#b9d0ff" stop-opacity="1" offset="0.000000%"></stop>
      <stop stop-color="#5661ff" stop-opacity="1" offset="100.000000%"></stop>
    </linearGradient>
  </defs>
  <g id="Page-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
    <g id="Face" transform="translate(20.000000, 20.000000)">
      <circle id="Oval" fill="url(#linearGradient-1)" cx="100.000000" cy="100.000000" r="100.000000"></circle>
      <circle id="Left-eye" fill="#1E1E1E" cx="68.000000" cy="82.000000" r="10.000000"></circle>
      <circle id="Right-eye" fill="#1E1E1E" cx="132.000000" cy="82.000000" r="10.000000"></circle>
      <path d="M 60.000000,122.000000 C 72.000000,146.000000 128.000000,146.000000 140.000000,122.000000" id="Mouth" stroke="#1E1E1E" stroke-width="8.000000" stroke-linecap="round"></path>
    </g>
  </g>
</svg>`;
