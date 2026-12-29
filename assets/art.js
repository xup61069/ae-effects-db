const paths = {
  calendar:"M4 5h16v16H4zM8 3v4M16 3v4M4 10h16",
  heat:"M2 11C4 6 7 3 12 3s8 3 10 8M3 16Q8 2 16 9q3 3 5 8M5 19c3-4 4-9 8-7s2 6 6 8M9 21l3-5 2 5",
  layers:"m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
  time:"M4 8a9 9 0 1 1 0 8M2 12h5m5-6v6l4 2",
  label:"m3 4 9-1 10 10-9 9L3 12zM8 7a1 1 0 1 0 0 2 1 1 0 1 0 0-2",
  particles:"M12 7a4 4 0 1 0-8 0 4 4 0 0 0 8 0Zm9 8a5 5 0 1 0-10 0 5 5 0 0 0 10 0ZM8 18a2.5 2.5 0 1 0-5 0 2.5 2.5 0 1 0 5 0ZM18 3v3m-1.5-1.5h3",
  cube:"m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5",
  shape:"m12 2 5 8H7zM10 17a4 4 0 1 0-8 0 4 4 0 0 0 8 0ZM14 13h8v8h-8z",
  audio:"M2 10v4M6 6v12M10 2v20M14 8v8M18 5v14M22 11v2",
  film:"M2 4h20v16H2zM7 4v16M17 4v16M2 9h5m10 0h5M2 15h5m10 0h5",
  curve:"M3 16C8 8 16 16 21 8M2 16h4v4H2zM18 4h4v4h-4zM4 16V6m16 2v10",
  text:"M4 8V4h16v4m-8-4v16m-4 0h8",
  sliders:"M3 5h5m4 0h9M3 12h11m4 0h3M3 19h3m4 0h11M8 3h4v4H8zM14 10h4v4h-4zM6 17h4v4H6z",
  glow:"M12 2v4m0 12v4M2 12h4m12 0h4M5 5l2.5 2.5m9 9L19 19M5 19l2.5-2.5m9-9L19 5M15 12a3 3 0 1 0-6 0 3 3 0 1 0 6 0Z",
  code:"m7 6-5 6 5 6m10-12 5 6-5 6M14 3l-4 18",
  color:"M12 2a10 10 0 1 0 0 20q3 0 2-3t3-4c7 0 6-13-5-13ZM7 10h.1m4-4h.1m5 2h.1M6 15h.1",
  explore:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Z M16.5 7.5l-3 6-6 3 3-6z",
  bookmark:"M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17l-7-5-7 5z",
  recent:"M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v5l3 2",
  ai:"M10 4Q11 12 19 13Q11 14 10 22Q9 14 1 13Q9 12 10 4ZM19 2v6M16 5h6",
  down:"m6 9 6 6 6-6",
  search:"M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5",
  grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  list:"M3 5h2M9 5h12M3 12h2M9 12h12M3 19h2M9 19h12",
  sort:"M8 20V4m-4 4 4-4 4 4m4-4v16m-4-4 4 4 4-4",
  filter:"M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 0-4 0 2 2 0 1 0 4 0ZM18 17a2 2 0 1 0-4 0 2 2 0 1 0 4 0Z",
  compare:"M12 2v20M8 5H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h4M16 5h4a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-4",
  external:"M6 18 18 6M7 6h11v11",
  copy:"M9 8h11v13H9zM15 5V3H4v13h2",
  check:"m4 12 5 5L20 6",
};
export const icon = name => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${paths[name]}"/></svg>`;

const productIcons = {
  "aescripts-heatmap":"heat", "aescripts-aep-transplant":"layers", "aescripts-retend":"time",
  "aescripts-label-isolate":"label", "aescripts-popcorn":"particles", "aescripts-save-objects":"cube",
  "aescripts-shape-it":"shape", "aescripts-tambourine":"audio", "aescripts-citron":"curve",
};
const categoryIcons = {
  light:"glow", flare:"glow", "blur-glow":"glow", stylize:"heat", composite:"layers", "3d":"cube",
  animation:"curve", transition:"film", generate:"shape", expression:"code", physics:"particles",
  workflow:"layers", distort:"curve", recipe:"layers", mograph:"shape", render:"film", draw:"curve",
};
export function toolIcon(item) {
  const name = productIcons[item.id] || categoryIcons[item.cat] || (paths[item.cat] ? item.cat : "sliders");
  return `<span class="toolicon motif-${name}">${icon(name)}</span>`;
}
