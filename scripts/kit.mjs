// O que todas as peças usam: cores, fonte e o arquivo em si.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const here = (path) => new URL(path, import.meta.url);
// Geist, da Vercel (licença OFL), só com as letras do português. O GitHub não deixa um SVG buscar fonte de fora.
const font = readFileSync(here("./geist.woff2")).toString("base64");
export const logos = JSON.parse(readFileSync(here("./logos.json"), "utf8"));

/** As mesmas cores do nsantos.dev. */
export const themes = {
  light: { card: "#ffffff", surface: "#f0f0ee", line: "#dcdcd7", ink: "#141416", soft: "#5a5a55", quiet: "#75756f", accent: "#1a5bd0", ok: "#0c6e4f", hot: "#c2410c", map: ["#ececea", "#a9c8f8", "#6b9ff0", "#2f6fd6", "#123f94"] },
  dark: { card: "#18181a", surface: "#242428", line: "#2f2f34", ink: "#f2f2ef", soft: "#b4b4ae", quiet: "#96968f", accent: "#7db0ff", ok: "#6fdcb1", hot: "#ffb072", map: ["#242428", "#23467f", "#3468bd", "#5b98f5", "#a9ccff"] },
};

export const escape = (text) => String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
export const number = (value) => value.toLocaleString("pt-BR");
export const round = (value) => Math.round(value * 100) / 100;

export const mark = (attributes = "") =>
  `<g ${attributes}><path pathLength="1" d="M311 191L312 883L419 960L419 419L883 840L882 1015L645 1016L645 1185L977 1018L977 783L524 370L311 191Z"/><path pathLength="1" d="M511 585L511 725L797 985L839 985L840 883L511 585Z"/><path pathLength="1" d="M649 129L649 253L868 415L869 606L977 701L978 365L649 129Z"/></g>`;

export const logo = (id, x, y, size, theme) => {
  const { d, color, box = "0 0 24 24" } = logos[id];
  const fill = color?.[theme === "light" ? 0 : 1] ?? themes[theme].ink;
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="${box}"><path fill="${fill}" d="${d}"/></svg>`;
};

/** A largura das versões de celular: em 840, o texto ficaria pequeno demais na tela dele. */
export const NARROW = 420;

/** Escreve `nome-light.svg` e `nome-dark.svg`. O desenho parado já é o completo: a animação só vem por cima, para quem não pediu menos movimento. */
export function piece(folder, name, { width, height, label, frame = true, draw, narrow }) {
  if (narrow) piece(folder, `${name}-estreito`, { width: NARROW, height: narrow, label, frame, draw });
  mkdirSync(folder, { recursive: true });
  for (const theme of Object.keys(themes)) {
    const c = themes[theme];
    const { body, css = "", motion = "" } = draw(c, theme, width);
    const card = frame ? `<rect x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="20" fill="${c.card}" stroke="${c.line}"/>` : "";
    writeFileSync(
      `${folder}/${name}-${theme}.svg`,
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" role="img" aria-label="${escape(label)}"><title>${escape(label)}</title><style>@font-face{font-family:Geist;font-weight:100 900;src:url(data:font/woff2;base64,${font}) format("woff2")}text{font-family:Geist,-apple-system,"Segoe UI",sans-serif;fill:${c.ink}}.soft{fill:${c.soft}}.quiet{fill:${c.quiet}}.accent{fill:${c.accent}}.b{font-weight:600}.m{font-weight:500}.box{transform-box:fill-box;transform-origin:center}${css}@media (prefers-reduced-motion:no-preference){${motion}}</style>${card}${body}</svg>\n`,
    );
  }
}
