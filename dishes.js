// Drawn dish pictures. A few recipes have their own drawing (DISH_ART);
// every other recipe uses a dish type drawing (DISH_TYPES + DISH_MAP below).
const DISH_ART = {
  "chilli-con-carne": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"> <ellipse cx="64" cy="112" rx="50" ry="8" fill="#000" opacity=".08"/> <path d="M10 58 Q12 108 64 110 Q116 108 118 58 Z" fill="#2f6f8f"/> <path d="M10 58 Q12 108 64 110 Q116 108 118 58 Z" fill="url(#bowlShade)"/> <ellipse cx="64" cy="58" rx="54" ry="20" fill="#3a85aa"/> <ellipse cx="64" cy="59" rx="47" ry="15.5" fill="#a63a1f"/> <ellipse cx="64" cy="57" rx="40" ry="11" fill="#bf4a26"/> <!-- mince bits --> <g fill="#7d2a14"> <circle cx="40" cy="58" r="3"/><circle cx="52" cy="64" r="2.5"/><circle cx="80" cy="62" r="3"/> <circle cx="90" cy="55" r="2.5"/><circle cx="62" cy="52" r="2"/><circle cx="34" cy="62" r="2"/> </g> <!-- kidney beans --> <g fill="#6b1420"> <ellipse cx="48" cy="54" rx="5" ry="3" transform="rotate(-20 48 54)"/> <ellipse cx="74" cy="66" rx="5" ry="3" transform="rotate(15 74 66)"/> <ellipse cx="88" cy="62" rx="4.5" ry="2.8" transform="rotate(-10 88 62)"/> </g> <!-- soured cream + coriander --> <ellipse cx="66" cy="57" rx="12" ry="6" fill="#fffaf0"/> <ellipse cx="63" cy="55" rx="5" ry="2" fill="#fff"/> <g fill="#3e9b4a"> <path d="M78 52 q6 -6 10 0 q-5 4 -10 0z"/><path d="M54 62 q5 -6 9 0 q-4 4 -9 0z"/><path d="M70 49 q4 -5 8 0 q-4 3 -8 0z"/> </g> <defs><linearGradient id="bowlShade" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".15"/></linearGradient></defs> </svg>`,
  "chicken-fajitas": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"> <ellipse cx="64" cy="108" rx="54" ry="10" fill="#000" opacity=".08"/> <ellipse cx="64" cy="88" rx="58" ry="24" fill="#e9e4da"/> <ellipse cx="64" cy="86" rx="50" ry="19" fill="#fbf8f2"/> <!-- back wrap --> <g transform="rotate(-18 64 64)"> <!-- filling poking out --> <rect x="86" y="40" width="16" height="4" rx="2" fill="#d63b2a"/> <rect x="88" y="46" width="14" height="4" rx="2" fill="#3fa34d"/> <rect x="86" y="52" width="15" height="4" rx="2" fill="#f2b822"/> <rect x="84" y="44" width="10" height="6" rx="3" fill="#f0d9b0"/> <rect x="22" y="36" width="70" height="24" rx="12" fill="#ecd3a0"/> <ellipse cx="90" cy="48" rx="7" ry="12" fill="#e0c38a"/> <g fill="#c99a55" opacity=".7"><circle cx="40" cy="44" r="2"/><circle cx="58" cy="52" r="2.4"/><circle cx="72" cy="42" r="1.6"/><circle cx="32" cy="54" r="1.6"/></g> </g> <!-- front wrap --> <g transform="rotate(-8 64 80)"> <rect x="84" y="66" width="18" height="4" rx="2" fill="#f2b822"/> <rect x="86" y="72" width="16" height="4" rx="2" fill="#d63b2a"/> <rect x="84" y="78" width="17" height="4" rx="2" fill="#3fa34d"/> <rect x="84" y="70" width="10" height="8" rx="3" fill="#f3e2c4"/> <rect x="18" y="62" width="74" height="26" rx="13" fill="#f0d9a8"/> <ellipse cx="88" cy="75" rx="7" ry="13" fill="#e3c88f"/> <g fill="#c99a55" opacity=".7"><circle cx="36" cy="70" r="2.2"/><circle cx="54" cy="80" r="2"/><circle cx="70" cy="68" r="1.8"/><circle cx="28" cy="80" r="1.6"/></g> </g> <!-- lime wedge --> <path d="M22 96 a12 12 0 0 1 22 -4 z" fill="#8cc63f"/> <path d="M24 95 a10 10 0 0 1 18 -3.5 z" fill="#d7ec9a"/> </svg>`,
  "apple-crumble": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"> <ellipse cx="64" cy="110" rx="54" ry="8" fill="#000" opacity=".08"/> <!-- dish --> <path d="M12 60 L18 98 Q20 106 30 106 L98 106 Q108 106 110 98 L116 60 Z" fill="#fbfaf6"/> <path d="M12 60 L18 98 Q20 106 30 106 L98 106 Q108 106 110 98 L116 60 Z" fill="url(#dishShade)"/> <path d="M14.3 74 L113.7 74 L113 79 L15 79 Z" fill="#4f7fb3" opacity=".85"/> <ellipse cx="64" cy="60" rx="54" ry="16" fill="#fff"/> <!-- apple bubbling at edge --> <ellipse cx="64" cy="61" rx="48" ry="12.5" fill="#c9862f"/> <ellipse cx="30" cy="62" rx="8" ry="3" fill="#e9c66b"/> <ellipse cx="96" cy="64" rx="7" ry="3" fill="#e9c66b"/> <!-- crumble top --> <g fill="#e2ad5c"> <circle cx="42" cy="56" r="9"/><circle cx="58" cy="52" r="10"/><circle cx="76" cy="54" r="9"/><circle cx="90" cy="58" r="7"/> <circle cx="50" cy="62" r="8"/><circle cx="68" cy="62" r="8"/><circle cx="84" cy="64" r="6"/><circle cx="36" cy="62" r="6"/> </g> <g fill="#c98f3f"> <circle cx="46" cy="58" r="2"/><circle cx="62" cy="55" r="2.4"/><circle cx="78" cy="58" r="2"/><circle cx="56" cy="64" r="1.8"/><circle cx="72" cy="64" r="1.6"/><circle cx="88" cy="60" r="1.5"/> </g> <g fill="#f4d391"><circle cx="54" cy="48" r="3"/><circle cx="72" cy="50" r="2.5"/><circle cx="40" cy="52" r="2"/></g> <defs><linearGradient id="dishShade" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".08"/></linearGradient></defs> </svg>`,
  "spaghetti-bolognese": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"> <ellipse cx="64" cy="106" rx="54" ry="10" fill="#000" opacity=".08"/> <ellipse cx="64" cy="84" rx="58" ry="26" fill="#e9e4da"/> <ellipse cx="64" cy="82" rx="50" ry="21" fill="#fbf8f2"/> <g fill="none" stroke="#f1c35a" stroke-width="4" stroke-linecap="round"> <path d="M30 84 q8 -14 18 -2 t18 -4 t18 2 t14 -2"/> <path d="M28 76 q10 -10 20 0 t18 -2 t18 2 t16 -4"/> <path d="M34 90 q10 -6 18 2 t18 -4 t20 2"/> <path d="M40 70 q10 -6 18 0 t16 -2 t16 2"/> </g> <ellipse cx="66" cy="72" rx="24" ry="11" fill="#b8391f"/> <ellipse cx="64" cy="69" rx="17" ry="7" fill="#cf4a28"/> <g fill="#7d2a14"><circle cx="56" cy="72" r="2.4"/><circle cx="70" cy="68" r="2"/><circle cx="76" cy="74" r="2.2"/><circle cx="62" cy="76" r="1.8"/></g> <g fill="#f4ecd8"><circle cx="64" cy="64" r="2.2"/><circle cx="58" cy="66" r="1.6"/><circle cx="69" cy="65" r="1.5"/></g> <path d="M74 62 q8 -8 14 -2 q-6 6 -14 2z" fill="#3e9b4a"/> <path d="M77 62 l8 -2" stroke="#2c7a37" stroke-width="1"/> </svg>`
};

// ---------------------------------------------------------------
// Dish types: one drawing per kind of dish, coloured to suit each
// recipe. DISH_MAP (below) says which type and colours each recipe
// uses. A recipe in DISH_ART above keeps its own special drawing.
// ---------------------------------------------------------------
const SVG = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><ellipse cx="64" cy="112" rx="50" ry="8" fill="#000" opacity=".08"/>${inner}</svg>`;
const PLATE = `<ellipse cx="64" cy="88" rx="58" ry="24" fill="#e9e4da"/><ellipse cx="64" cy="86" rx="50" ry="19" fill="#fbf8f2"/>`;
const LEAF = (x, y, c = "#3e9b4a") => `<path d="M${x} ${y} q5 -6 9 0 q-4 4 -9 0z" fill="${c}"/>`;
const dots = (pts, c, r = 2.2) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join("");

const DISH_TYPES = {
  // Curries, stews, chillis, casseroles
  bowl: ({ sauce = "#c8732e", top = "#de8f45", bits = "#8a3f1a", bowl = "#ffffff", rim = "#dfe6d6", herb = true, cream = false }) => SVG(`
    <path d="M10 60 Q12 108 64 110 Q116 108 118 60 Z" fill="${bowl}"/><path d="M10 60 Q12 108 64 110 Q116 108 118 60 Z" fill="#000" opacity=".05"/>
    <ellipse cx="64" cy="60" rx="54" ry="19" fill="${rim}"/><ellipse cx="64" cy="61" rx="47" ry="15" fill="${sauce}"/>
    <ellipse cx="64" cy="59" rx="39" ry="10.5" fill="${top}"/>
    ${dots([[42, 60], [55, 66], [79, 63], [88, 57], [64, 54], [36, 64], [71, 67]], bits, 3.2)}
    ${cream ? `<ellipse cx="62" cy="58" rx="11" ry="5" fill="#fffaf0"/>` : ""}
    ${herb ? LEAF(76, 53) + LEAF(50, 63) + LEAF(66, 50) : ""}`),

  // Soups
  soup: ({ soup = "#d9572f", swirl = "#fff7ea", herb = true, bread = true }) => SVG(`
    ${bread ? `<rect x="86" y="70" width="34" height="26" rx="8" fill="#e6c48a" transform="rotate(14 103 83)"/><rect x="89" y="73" width="28" height="20" rx="6" fill="#f3dcae" transform="rotate(14 103 83)"/>` : ""}
    <path d="M14 62 Q16 106 60 108 Q104 106 106 62 Z" fill="#ffffff"/><path d="M14 62 Q16 106 60 108 Q104 106 106 62 Z" fill="#000" opacity=".05"/>
    <ellipse cx="60" cy="62" rx="46" ry="17" fill="#e7ece0"/><ellipse cx="60" cy="63" rx="40" ry="13" fill="${soup}"/>
    <path d="M44 62 q8 -6 16 0 t16 0" fill="none" stroke="${swirl}" stroke-width="3" stroke-linecap="round"/>
    ${herb ? LEAF(64, 56) + LEAF(48, 66) : ""}`),

  // Pasta on a plate
  pasta: ({ sauce = "#c94a28", top = "#d95b33", noodles = "#f1c35a", bits = "#7d2a14", cheese = true, herb = true }) => SVG(`
    ${PLATE}
    <g fill="none" stroke="${noodles}" stroke-width="4" stroke-linecap="round">
      <path d="M30 84 q8 -14 18 -2 t18 -4 t18 2 t14 -2"/><path d="M28 76 q10 -10 20 0 t18 -2 t18 2 t16 -4"/>
      <path d="M34 90 q10 -6 18 2 t18 -4 t20 2"/><path d="M40 70 q10 -6 18 0 t16 -2 t16 2"/></g>
    <ellipse cx="66" cy="72" rx="24" ry="11" fill="${sauce}"/><ellipse cx="64" cy="69" rx="17" ry="7" fill="${top}"/>
    ${dots([[56, 72], [70, 68], [76, 74], [62, 76]], bits)}
    ${cheese ? dots([[64, 64], [58, 66], [69, 65]], "#f6efd9", 1.8) : ""}
    ${herb ? LEAF(74, 62) : ""}`),

  // Oven bakes in a rectangular dish (lasagne, pasta bake, moussaka…)
  bake: ({ top = "#e2a64c", spots = "#c2782c", edge = "#d6553a", dish = "#f1ece3", rim = "#4f7fb3" }) => SVG(`
    <path d="M14 66 L20 98 Q22 106 32 106 L96 106 Q106 106 108 98 L114 66 Z" fill="${dish}"/>
    <path d="M14 66 L20 98 Q22 106 32 106 L96 106 Q106 106 108 98 L114 66 Z" fill="#000" opacity=".07"/>
    <path d="M16.5 80 L111.5 80 L110.6 86 L17.6 86 Z" fill="${rim}"/>
    <rect x="10" y="56" width="108" height="16" rx="8" fill="${dish}"/>
    <rect x="17" y="58" width="94" height="12" rx="6" fill="${edge}"/>
    <rect x="18" y="57" width="92" height="9" rx="4.5" fill="${top}"/>
    ${dots([[32, 61], [50, 63], [68, 60], [86, 63], [100, 60], [42, 66], [78, 66]], spots, 2.6)}`),

  // Pastry pies and tarts seen from the side
  pie: ({ crust = "#e3a857", shade = "#c98b3c", dish = "#ffffff", filling = null }) => SVG(`
    <path d="M14 66 L20 96 Q22 104 32 104 L96 104 Q106 104 108 96 L114 66 Z" fill="${dish}"/>
    <path d="M14 66 L20 96 Q22 104 32 104 L96 104 Q106 104 108 96 L114 66 Z" fill="#000" opacity=".05"/>
    <ellipse cx="64" cy="64" rx="52" ry="17" fill="${filling || shade}"/>
    ${filling
      ? `<g stroke="${crust}" stroke-width="6" stroke-linecap="round"><path d="M30 58 L56 74"/><path d="M52 54 L80 76"/><path d="M76 52 L100 70"/><path d="M28 70 L56 52"/><path d="M52 76 L82 54"/><path d="M78 74 L100 60"/></g>`
      : `<path d="M14 64 Q64 34 114 64 Q64 82 14 64 Z" fill="${crust}"/><path d="M50 52 l6 6 M64 50 l0 8 M78 52 l-6 6" stroke="${shade}" stroke-width="3" stroke-linecap="round"/>`}
    <ellipse cx="64" cy="64" rx="52" ry="17" fill="none" stroke="${crust}" stroke-width="5"/>`),

  // Mashed or sliced potato topped pies
  mash: ({ top = "#f4e3b6", peaks = "#e0b863", dish = "#f1ece3", filling = "#8b4a2b", slices = false }) => SVG(`
    <path d="M14 66 L20 98 Q22 106 32 106 L96 106 Q106 106 108 98 L114 66 Z" fill="${dish}"/>
    <path d="M14 66 L20 98 Q22 106 32 106 L96 106 Q106 106 108 98 L114 66 Z" fill="#000" opacity=".07"/>
    <path d="M16.5 80 L111.5 80 L110.6 86 L17.6 86 Z" fill="#4f7fb3"/>
    <rect x="10" y="60" width="108" height="14" rx="7" fill="${dish}"/>
    <rect x="17" y="62" width="94" height="9" rx="4.5" fill="${filling}"/>
    ${slices
      ? `<g fill="${top}" stroke="${peaks}" stroke-width="1.5">${[18, 32, 46, 60, 74, 88].map(x => `<ellipse cx="${x + 8}" cy="61" rx="9" ry="5"/>`).join("")}${[25, 39, 53, 67, 81].map(x => `<ellipse cx="${x + 8}" cy="55" rx="9" ry="5"/>`).join("")}</g>`
      : `<rect x="16" y="58" width="96" height="10" rx="5" fill="${top}"/><path d="M17 61 q6 -22 12 0 q6 -20 12 0 q6 -22 12 0 q6 -20 12 0 q6 -22 12 0 q6 -20 12 0 q6 -20 11 0 Z" fill="${top}"/>${dots([[23, 53], [47, 52], [71, 52], [95, 53]], peaks, 2.6)}`}`),

  // Meat and two veg on a plate (roasts, chops, steak, sausages)
  plate: ({ meat = "#8a4b2e", meatTop = "#a65d3a", shape = "slices", side = "potatoes", veg = "#4f9e45", gravy = "#7a4222" }) => SVG(`
    ${PLATE}
    ${side === "mash" ? `<ellipse cx="44" cy="82" rx="20" ry="11" fill="#f6ecd2"/><ellipse cx="44" cy="79" rx="15" ry="7" fill="#fff7e4"/>`
      : side === "chips" ? `<g fill="#f2c45a" stroke="#d9a63a" stroke-width="1">${[0, 1, 2, 3, 4].map(i => `<rect x="${26 + i * 7}" y="${70 + (i % 2) * 4}" width="6" height="24" rx="2" transform="rotate(${-20 + i * 9} ${29 + i * 7} 84)"/>`).join("")}</g>`
      : `${dots([[34, 84], [46, 90], [40, 76]], "#e8b65a", 8)}${dots([[33, 82], [45, 88], [39, 74]], "#f3cd7b", 5)}`}
    ${shape === "sausages"
      ? `<g fill="${meat}"><rect x="56" y="70" width="42" height="11" rx="5.5" transform="rotate(-8 77 75)"/><rect x="58" y="83" width="42" height="11" rx="5.5" transform="rotate(-4 79 88)"/></g><g fill="${meatTop}" opacity=".6"><rect x="62" y="71" width="30" height="3" rx="1.5" transform="rotate(-8 77 75)"/><rect x="64" y="84" width="30" height="3" rx="1.5" transform="rotate(-4 79 88)"/></g>`
      : shape === "chop"
      ? `<path d="M58 72 q16 -14 36 -4 q8 10 -2 20 q-16 10 -34 2 q-8 -8 0 -18z" fill="${meat}"/><path d="M62 74 q14 -10 30 -2 q4 8 -4 14 q-14 6 -26 0 q-4 -6 0 -12z" fill="${meatTop}"/>`
      : `${[0, 1, 2].map(i => `<path d="M${56 + i * 10} ${88 - i * 3} q8 -22 22 -16 q4 12 -6 20 q-8 4 -16 -4z" fill="${meat}"/><path d="M${58 + i * 10} ${86 - i * 3} q7 -18 18 -13 q3 9 -5 15 q-7 3 -13 -2z" fill="${meatTop}"/>`).join("")}`}
    <ellipse cx="78" cy="92" rx="14" ry="3" fill="${gravy}" opacity=".7"/>
    ${dots([[92, 74], [98, 80], [90, 82], [100, 72]], veg, 4.5)}`),

  // Fish fillet with lemon
  fish: ({ fillet = "#f3e2c4", top = "#fff3dd", side = "potatoes", veg = "#4f9e45", crumb = false }) => SVG(`
    ${PLATE}
    ${side === "chips" ? `<g fill="#f2c45a" stroke="#d9a63a" stroke-width="1">${[0, 1, 2, 3, 4].map(i => `<rect x="${24 + i * 7}" y="${70 + (i % 2) * 4}" width="6" height="24" rx="2" transform="rotate(${-20 + i * 9} ${27 + i * 7} 84)"/>`).join("")}</g>`
      : side === "rice" ? `<ellipse cx="42" cy="82" rx="20" ry="11" fill="#f7f3ea"/>${dots([[36, 80], [44, 84], [48, 78]], "#e9e2d2", 1.6)}`
      : `${dots([[34, 84], [46, 90], [40, 76]], "#e8b65a", 8)}${dots([[33, 82], [45, 88], [39, 74]], "#f3cd7b", 5)}`}
    <path d="M58 82 q20 -18 46 -6 q-4 14 -22 16 q-16 2 -24 -10z" fill="${crumb ? "#d9a24e" : fillet}"/>
    <path d="M62 81 q18 -13 38 -5 q-4 9 -18 11 q-13 1 -20 -6z" fill="${crumb ? "#e9bb68" : top}"/>
    <path d="M86 92 a10 10 0 0 1 18 -6 z" fill="#f5d33a"/><path d="M88 91 a8 8 0 0 1 14 -5 z" fill="#fbeb8a"/>
    ${dots([[66, 96], [72, 99]], veg, 3.5)}`),

  burger: ({ patty = "#7a3f22", cheese = "#f2b632", extra = "#3e9b4a" }) => SVG(`
    ${PLATE}
    <path d="M30 82 Q30 92 64 92 Q98 92 98 82 Z" fill="#e3a453"/>
    <path d="M28 78 q8 6 16 0 q8 6 16 0 q8 6 16 0 q8 6 16 0 q8 6 8 2 L100 82 L28 82 Z" fill="${extra}"/>
    <rect x="30" y="68" width="68" height="12" rx="6" fill="${patty}"/>
    <path d="M32 68 L96 68 L90 76 L80 70 L70 77 L58 70 L48 77 L38 70 Z" fill="${cheese}"/>
    <path d="M30 66 Q30 40 64 40 Q98 40 98 66 Z" fill="#e8a24c"/><path d="M36 62 Q38 46 64 45 Q78 45 86 52" fill="none" stroke="#f3c27a" stroke-width="3" stroke-linecap="round"/>
    ${dots([[52, 50], [64, 47], [76, 50], [58, 56], [72, 56]], "#fbefd3", 1.4)}`),

  // Wraps, burritos, kebabs in bread
  wrap: ({ wrap = "#ecd3a0", end = "#e0c38a", fill1 = "#d63b2a", fill2 = "#3fa34d", fill3 = "#f2b822" }) => SVG(`
    ${PLATE}
    <g transform="rotate(-12 64 76)">
      <rect x="86" y="62" width="16" height="4" rx="2" fill="${fill1}"/><rect x="88" y="68" width="14" height="4" rx="2" fill="${fill2}"/><rect x="86" y="74" width="15" height="4" rx="2" fill="${fill3}"/>
      <rect x="22" y="58" width="72" height="26" rx="13" fill="${wrap}"/><ellipse cx="90" cy="71" rx="7" ry="13" fill="${end}"/>
      ${dots([[38, 66], [56, 76], [72, 64], [30, 76]], "#c99a55", 1.8)}
    </g>`),

  taco: ({ shell = "#f0c25e", fill1 = "#8a3f1a", fill2 = "#4fa34d", fill3 = "#e04b36", top = "#fff3d6" }) => SVG(`
    ${PLATE}
    ${[0, 1].map(i => `<g transform="translate(${i * 30 - 15} ${i * 4})">
      <path d="M36 84 Q36 54 64 54 Q92 54 92 84 Z" fill="${shell}"/>
      ${dots([[50, 60], [62, 57], [74, 60], [56, 64]], fill1, 4)}${dots([[46, 62], [68, 58], [80, 63]], fill2, 3)}${dots([[58, 58], [72, 62]], fill3, 2.6)}
      <path d="M40 84 Q40 60 64 60 Q88 60 88 84" fill="none" stroke="#d9a63a" stroke-width="2"/>
      ${dots([[60, 56], [66, 58]], top, 2)}</g>`).join("")}`),

  salad: ({ leaves = "#79b956", leaves2 = "#a6d377", t1 = "#e0473a", t2 = "#f4e7c4", t3 = "#2f2f2f", bowl = "#ffffff" }) => SVG(`
    <path d="M12 62 Q14 106 64 108 Q114 106 116 62 Z" fill="${bowl}"/><path d="M12 62 Q14 106 64 108 Q114 106 116 62 Z" fill="#000" opacity=".05"/>
    <ellipse cx="64" cy="62" rx="52" ry="18" fill="#e7ece0"/>
    ${[[36, 58], [52, 52], [70, 52], [88, 58], [46, 66], [64, 64], [82, 66]].map(([x, y], i) => `<path d="M${x - 10} ${y} q10 -14 20 0 q-10 10 -20 0z" fill="${i % 2 ? leaves2 : leaves}"/>`).join("")}
    ${dots([[44, 58], [80, 60], [62, 68]], t1, 4.5)}${dots([[56, 56], [72, 62], [38, 64]], t2, 4)}${dots([[66, 54], [90, 62]], t3, 2.2)}`),

  noodles: ({ broth = "#d9a15a", noodle = "#f1d58a", t1 = "#7a3f22", t2 = "#4fa34d", t3 = "#ffffff", bowl = "#2f2f38", rim = "#3e3e4a", egg = false }) => SVG(`
    <path d="M10 60 Q12 108 64 110 Q116 108 118 60 Z" fill="${bowl}"/><ellipse cx="64" cy="60" rx="54" ry="19" fill="${rim}"/>
    <ellipse cx="64" cy="61" rx="47" ry="15" fill="${broth}"/>
    <g fill="none" stroke="${noodle}" stroke-width="3.5" stroke-linecap="round"><path d="M28 62 q10 -8 20 0 t20 0 t20 0"/><path d="M34 68 q10 -7 20 0 t20 0 t18 0"/><path d="M36 56 q10 -6 20 0 t20 0"/></g>
    ${dots([[48, 58], [58, 62], [70, 57]], t1, 4.5)}${dots([[82, 60], [86, 66], [42, 66]], t2, 3.5)}${dots([[64, 66], [76, 64]], t3, 2)}
    ${egg ? `<ellipse cx="88" cy="58" rx="9" ry="6" fill="#fff"/><circle cx="88" cy="58" r="3.5" fill="#f2a71b"/>` : ""}
    <path d="M86 20 L60 70 M96 22 L68 72" stroke="#b5804a" stroke-width="3" stroke-linecap="round"/>`),

  // Rice in a bowl with a topping (rice bowls, fried rice, katsu)
  ricebowl: ({ topping = "#c56a2a", top2 = "#e08b3d", veg = "#4fa34d", veg2 = "#f08a3a", bowl = "#ffffff", rim = "#dfe6d6" }) => SVG(`
    <path d="M10 60 Q12 108 64 110 Q116 108 118 60 Z" fill="${bowl}"/><path d="M10 60 Q12 108 64 110 Q116 108 118 60 Z" fill="#000" opacity=".05"/>
    <ellipse cx="64" cy="60" rx="54" ry="19" fill="${rim}"/><ellipse cx="64" cy="61" rx="47" ry="15" fill="#f7f3ea"/>
    ${dots([[30, 60], [40, 66], [50, 58], [96, 62], [88, 68], [38, 56]], "#e9e2d2", 1.5)}
    <path d="M48 52 q16 -6 32 0 q4 10 -16 14 q-20 -2 -16 -14z" fill="${topping}"/><path d="M52 53 q12 -4 24 0 q2 6 -12 9 q-14 -2 -12 -9z" fill="${top2}"/>
    ${dots([[86, 58], [92, 62], [88, 66]], veg, 4)}${dots([[36, 62], [42, 68]], veg2, 3.5)}`),

  // Paella pan, risotto, kedgeree
  rice: ({ rice = "#f3c84a", t1 = "#d63b2a", t2 = "#6fb54a", t3 = "#f6d9c0", pan = "#3a3a42", creamy = false }) => SVG(`
    ${creamy ? `<path d="M12 62 Q14 104 64 106 Q114 104 116 62 Z" fill="#ffffff"/><ellipse cx="64" cy="62" rx="52" ry="18" fill="#e7ece0"/>`
      : `<rect x="100" y="56" width="26" height="6" rx="3" fill="${pan}"/><rect x="2" y="56" width="26" height="6" rx="3" fill="${pan}"/><ellipse cx="64" cy="66" rx="50" ry="22" fill="${pan}"/><ellipse cx="64" cy="62" rx="46" ry="18" fill="#55555f"/>`}
    <ellipse cx="64" cy="62" rx="${creamy ? 45 : 42}" ry="${creamy ? 14 : 15}" fill="${rice}"/>
    ${dots([[40, 60], [52, 66], [66, 58], [80, 64], [90, 58], [46, 56], [74, 70]], "#ffffff", 1.2)}
    ${dots([[46, 62], [72, 56], [86, 66]], t1, 4.2)}${dots([[58, 60], [64, 68], [94, 62], [38, 66]], t2, 3)}${dots([[54, 56], [80, 60]], t3, 4.5)}`),

  pizza: ({ sauce = "#d9482c", cheese = "#f8e6a8", t1 = "#3e9b4a", t2 = "#c23a24" }) => SVG(`
    <ellipse cx="64" cy="72" rx="56" ry="28" fill="#e2a453"/><ellipse cx="64" cy="70" rx="49" ry="23" fill="${sauce}"/>
    ${[[44, 64], [64, 60], [84, 66], [54, 78], [76, 80], [64, 70]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="5" fill="${cheese}"/>`).join("")}
    ${dots([[52, 70], [72, 72], [86, 76]], t2, 3.4)}${LEAF(40, 72, t1)}${LEAF(66, 62, t1)}${LEAF(80, 82, t1)}
    <path d="M64 70 L64 47 M64 70 L108 74" stroke="#c98b3c" stroke-width="1.5" opacity=".6"/>`),

  // Toast, crostini, garlic bread
  toast: ({ bread = "#e7b866", crumb = "#f5d79c", top = "#c94a28", top2 = "#3e9b4a", long = false }) => SVG(`
    ${PLATE}
    ${long
      ? `<rect x="18" y="62" width="92" height="26" rx="13" fill="${bread}"/>${[30, 46, 62, 78, 94].map(x => `<rect x="${x}" y="64" width="6" height="22" rx="3" fill="${top}" opacity=".8"/>`).join("")}${dots([[36, 70], [70, 72], [88, 68]], top2, 2.2)}`
      : [0, 1].map(i => `<g transform="translate(${i * 34 - 17} ${i * 6 - 3})"><rect x="32" y="60" width="44" height="28" rx="8" fill="${bread}"/><rect x="35" y="63" width="38" height="22" rx="6" fill="${crumb}"/>${dots([[44, 70], [56, 74], [64, 68], [50, 78], [62, 80]], top, 4)}${dots([[48, 66], [68, 76]], top2, 2.6)}</g>`).join("")}`),

  skewers: ({ a = "#c56a2a", b = "#d63b2a", c = "#4fa34d", sauce = null }) => SVG(`
    ${PLATE}
    ${[0, 1, 2].map(i => `<g transform="translate(0 ${i * 9 - 8}) rotate(-8 64 80)"><path d="M18 80 L110 80" stroke="#c9a36b" stroke-width="2.5"/>${[30, 46, 62, 78, 94].map((x, j) => `<rect x="${x - 6}" y="74" width="12" height="12" rx="4" fill="${[a, b, a, c, a][j]}"/>`).join("")}</g>`).join("")}
    ${sauce ? `<ellipse cx="100" cy="96" rx="12" ry="6" fill="#ffffff"/><ellipse cx="100" cy="95" rx="9" ry="4" fill="${sauce}"/>` : ""}`),

  // Frying pan: shakshuka, omelette
  pan: ({ base = "#c9402a", eggs = true, omelette = false }) => SVG(`
    <rect x="98" y="58" width="30" height="7" rx="3.5" fill="#2f2f38"/>
    <ellipse cx="60" cy="68" rx="50" ry="24" fill="#2f2f38"/><ellipse cx="60" cy="64" rx="45" ry="19" fill="#4a4a55"/>
    <ellipse cx="60" cy="64" rx="41" ry="16" fill="${omelette ? "#f4cf5a" : base}"/>
    ${omelette ? `<path d="M60 64 L60 48 M60 64 L98 66 M60 64 L32 74" stroke="#e0b13e" stroke-width="2"/>${dots([[44, 60], [72, 58], [70, 72], [50, 70]], "#e9c25a", 4)}${LEAF(78, 64)}`
      : eggs ? [[40, 60], [62, 56], [80, 66], [52, 70]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="5" fill="#fffaf0"/><circle cx="${x}" cy="${y}" r="3" fill="#f2a71b"/>`).join("") + LEAF(70, 62) + dots([[48, 64], [74, 58]], "#f6f1e3", 2.4) : ""}`),

  // Dips with things to dunk
  dip: ({ dip = "#e9cf9a", top = "#c9502e", dunk = "#f0c25e", chip = false }) => SVG(`
    ${PLATE}
    ${chip ? [[28, 76], [40, 90], [86, 92], [98, 78], [36, 66], [94, 66]].map(([x, y], i) => `<path d="M${x} ${y} l12 -6 l2 13 z" fill="${dunk}" transform="rotate(${i * 40} ${x} ${y})"/>`).join("")
      : [[22, 82], [92, 80], [30, 94], [86, 94]].map(([x, y]) => `<path d="M${x} ${y} l14 -8 l4 14 z" fill="${dunk}"/>`).join("") + `<rect x="98" y="70" width="18" height="5" rx="2.5" fill="#f08a3a" transform="rotate(-20 107 72)"/><rect x="14" y="68" width="18" height="5" rx="2.5" fill="#6fb54a" transform="rotate(20 23 70)"/>`}
    <ellipse cx="64" cy="80" rx="24" ry="11" fill="#ffffff"/><ellipse cx="64" cy="78" rx="19" ry="8" fill="${dip}"/>
    <path d="M52 78 q6 -4 12 0 t12 0" fill="none" stroke="#fff6e0" stroke-width="2"/>${dots([[60, 76], [70, 79]], top, 1.8)}`),

  // A slice of layered cake
  cake: ({ sponge = "#f2d08a", filling = "#d9364a", cream = "#fffaf0", top = "#fffaf0", topDots = null }) => SVG(`
    ${PLATE}
    <path d="M30 70 L94 58 L94 84 L30 96 Z" fill="${sponge}"/><path d="M30 70 L94 58 L94 84 L30 96 Z" fill="#000" opacity=".06"/>
    <path d="M30 81 L94 69 L94 73 L30 85 Z" fill="${filling}"/><path d="M30 77 L94 65 L94 69 L30 81 Z" fill="${cream}"/>
    <path d="M30 70 L94 58 L104 64 L40 76 Z" fill="${sponge}"/><path d="M40 76 L104 64 L104 90 L40 102 Z" fill="${sponge}"/>
    <path d="M40 87 L104 75 L104 79 L40 91 Z" fill="${filling}"/><path d="M40 83 L104 71 L104 75 L40 87 Z" fill="${cream}"/>
    <path d="M30 69 L94 57 L104 63 L40 75 Z" fill="${top}"/>${topDots ? dots([[52, 68], [66, 66], [80, 63], [92, 62]], topDots, 2.4) : ""}`),

  // Round tart or cheesecake seen from above
  tart: ({ crust = "#d9a24e", fill = "#f7e9c6", top = null, topDots = "#c2314a", cream = false }) => SVG(`
    ${PLATE}
    <ellipse cx="64" cy="78" rx="44" ry="19" fill="${crust}"/><ellipse cx="64" cy="76" rx="39" ry="15" fill="${fill}"/>
    ${cream ? `<ellipse cx="64" cy="74" rx="32" ry="11" fill="#fffaf0"/>` : ""}
    ${top ? `<ellipse cx="64" cy="74" rx="30" ry="10" fill="${top}"/>` : ""}
    ${topDots ? dots([[50, 72], [62, 70], [76, 74], [56, 78], [70, 79], [84, 71]], topDots, 3) : ""}
    <path d="M64 76 L64 61 M64 76 L102 76" stroke="#ffffff" stroke-width="1.5" opacity=".7"/>`),

  // Layered dessert in a glass
  glass: ({ layers = ["#5a3220", "#fffaf0"], top = "#d9364a", topDots = true }) => {
    const h = 44 / layers.length;
    return SVG(`
    <path d="M36 32 L92 32 L86 92 Q84 100 76 100 L52 100 Q44 100 42 92 Z" fill="#eef3f6"/>
    ${layers.map((c, i) => `<path d="M${38 + i * 0.1} ${54 + i * h} L${90} ${54 + i * h} L${88 - (i + 1) * 0.6} ${54 + (i + 1) * h} L${40 + (i + 1) * 0.6} ${54 + (i + 1) * h} Z" fill="${c}"/>`).join("")}
    <ellipse cx="64" cy="54" rx="26" ry="6" fill="${layers[0]}"/>
    <path d="M42 52 q6 -10 12 -2 q6 -10 12 -2 q6 -10 12 -2 q6 -8 8 4 z" fill="#fffaf0"/>
    ${topDots ? dots([[54, 44], [66, 42], [76, 46]], top, 4) : ""}
    <path d="M40 36 L46 92" stroke="#ffffff" stroke-width="3" opacity=".6" stroke-linecap="round"/>`);
  },

  // Warm puddings in a bowl with custard or sauce
  pudding: ({ pud = "#8a4b26", top = "#a35d30", sauce = "#f3d27a", bowl = "#ffffff", rice = false }) => SVG(`
    <path d="M14 60 Q16 104 64 106 Q112 104 114 60 Z" fill="${bowl}"/><path d="M14 60 Q16 104 64 106 Q112 104 114 60 Z" fill="#000" opacity=".05"/>
    <ellipse cx="64" cy="60" rx="50" ry="17" fill="#e7ece0"/><ellipse cx="64" cy="61" rx="44" ry="13" fill="${sauce}"/>
    ${rice ? dots([[44, 60], [54, 64], [66, 58], [78, 63], [86, 59], [60, 66], [72, 66]], "#fff8e6", 2.4) + `<ellipse cx="66" cy="58" rx="8" ry="4" fill="#d9364a"/>`
      : `<path d="M40 60 Q40 38 64 38 Q88 38 88 60 Q64 68 40 60 Z" fill="${pud}"/><path d="M46 52 Q50 42 64 42 Q78 42 82 52" fill="none" stroke="${top}" stroke-width="4" stroke-linecap="round"/><path d="M50 44 Q64 38 78 44 Q72 54 64 52 Q56 54 50 44 Z" fill="${sauce}" opacity=".9"/>`}`),

  // Cookies or traybake squares
  cookies: ({ dough = "#d9a256", chips = "#5a3220", square = false }) => SVG(`
    ${PLATE}
    ${(square ? [[30, 66], [62, 62], [46, 80], [78, 78]] : [[28, 66], [58, 60], [42, 80], [76, 78]]).map(([x, y]) =>
      square ? `<rect x="${x}" y="${y}" width="28" height="18" rx="4" fill="${dough}"/><rect x="${x}" y="${y}" width="28" height="5" rx="2.5" fill="#000" opacity=".12"/>`
             : `<ellipse cx="${x + 14}" cy="${y + 9}" rx="16" ry="10" fill="${dough}"/>${dots([[x + 8, y + 7], [x + 18, y + 5], [x + 14, y + 12], [x + 22, y + 10]], chips, 1.8)}`).join("")}`),

  pancakes: ({ cake = "#e9b562", top = "#f7e07a", fruit = "#f5d33a" }) => SVG(`
    ${PLATE}
    ${[0, 1, 2, 3].map(i => `<ellipse cx="64" cy="${84 - i * 7}" rx="34" ry="12" fill="${cake}"/><ellipse cx="64" cy="${82 - i * 7}" rx="32" ry="10" fill="#f0c879"/>`).join("")}
    <ellipse cx="64" cy="61" rx="24" ry="7" fill="${top}" opacity=".9"/>
    <path d="M88 92 a10 10 0 0 1 18 -6 z" fill="${fruit}"/>`),

  fruit: ({ bowl = "#ffffff", f1 = "#e0384a", f2 = "#f5a623", f3 = "#7cbf4a", f4 = "#7a4fb5" }) => SVG(`
    <path d="M12 62 Q14 106 64 108 Q114 106 116 62 Z" fill="${bowl}"/><path d="M12 62 Q14 106 64 108 Q114 106 116 62 Z" fill="#000" opacity=".05"/>
    <ellipse cx="64" cy="62" rx="52" ry="18" fill="#e7ece0"/>
    ${dots([[40, 58], [74, 54], [58, 66]], f1, 6)}${dots([[56, 54], [88, 62], [44, 66]], f2, 6)}${dots([[66, 60], [30, 62], [82, 68]], f3, 5)}${dots([[50, 60], [94, 56], [70, 68]], f4, 4)}
    ${LEAF(64, 50)}`),
};

// Which drawing each recipe uses: [type, colours]
const DISH_MAP = {
  // ---- starters ----
  "bruschetta": ["toast", {}],
  "leek-potato-soup": ["soup", { soup: "#dfe0b4" }],
  "prawn-cocktail": ["glass", { layers: ["#f4a28c", "#9bd06e"], top: "#f07a60" }],
  "garlic-mushrooms": ["toast", { top: "#a07850", top2: "#3e9b4a" }],
  "satay-skewers": ["skewers", { a: "#d49a4e", b: "#d49a4e", c: "#d49a4e", sauce: "#b9783a" }],
  "tomato-basil-soup": ["soup", { soup: "#d9482c" }],
  "minestrone": ["soup", { soup: "#c9603a", swirl: "#f1c35a" }],
  "pea-mint-soup": ["soup", { soup: "#7fbf4d" }],
  "french-onion-soup": ["soup", { soup: "#9a5a2a", swirl: "#f3dcae" }],
  "caprese-salad": ["salad", { leaves: "#3e9b4a", leaves2: "#ffffff", t1: "#e0473a", t2: "#ffffff", t3: "#e0473a" }],
  "garlic-bread": ["toast", { long: true, top: "#f6efd9", top2: "#3e9b4a" }],
  "halloumi-skewers": ["skewers", { a: "#f3e3b6", b: "#d63b2a", c: "#6fb54a" }],
  "hummus-pitta": ["dip", { dip: "#e9cf9a", top: "#c9502e", dunk: "#f0d8a0" }],
  "onion-bhajis": ["cookies", { dough: "#c9862e", chips: "#8a5a1a" }],
  "sticky-chicken-wings": ["plate", { meat: "#9a4a1f", meatTop: "#c06a2e", shape: "chop", side: "none", veg: "#6fb54a" }],
  "loaded-potato-skins": ["toast", { bread: "#a87a4a", crumb: "#f2c45a", top: "#c0392b", top2: "#4fa34d" }],
  "nachos": ["dip", { dip: "#8fc46a", top: "#d63b2a", dunk: "#f2c45a", chip: true }],
  "smoked-salmon-crostini": ["toast", { top: "#f4876a", top2: "#5aa05a" }],
  "melon-parma-ham": ["salad", { leaves: "#f2b46a", leaves2: "#f5c27d", t1: "#d9708a", t2: "#e8899c", t3: "#3e9b4a" }],
  "stuffed-mushrooms": ["cookies", { dough: "#9a7552", chips: "#f2d48a" }],
  // ---- chicken ----
  "chicken-fajitas": null,
  "thai-green-curry": ["bowl", { sauce: "#9bbf5a", top: "#c4d98a", bits: "#f2e9d0" }],
  "chicken-tikka-masala": ["bowl", { sauce: "#d2562a", top: "#e57a3e", bits: "#f3d9b8", cream: true }],
  "chicken-korma": ["bowl", { sauce: "#e8c98e", top: "#f3dcaa", bits: "#f7ead0" }],
  "butter-chicken": ["bowl", { sauce: "#dd6e35", top: "#ec9050", bits: "#f3d9b8", cream: true }],
  "chicken-traybake": ["bake", { top: "#d9883a", spots: "#a8481e", edge: "#d63b2a", rim: "#6b7a8f" }],
  "chicken-cashew-stir-fry": ["ricebowl", { topping: "#c98a3e", top2: "#e3aa5c", veg2: "#d63b2a" }],
  "chicken-leek-pie": ["pie", {}],
  "chicken-caesar-salad": ["salad", { t1: "#f0d9a8", t2: "#e3b86a", t3: "#f6efd9" }],
  "lemon-herb-chicken-couscous": ["ricebowl", { topping: "#d9a24e", top2: "#f0c879", veg2: "#e0473a" }],
  "chicken-enchiladas": ["bake", { top: "#f1c35a", spots: "#c94a28", edge: "#c94a28" }],
  "chicken-chow-mein": ["noodles", { broth: "#b8743a", noodle: "#e8c36a", t1: "#d9a24e", bowl: "#ffffff", rim: "#dfe6d6" }],
  "teriyaki-chicken-bowls": ["ricebowl", { topping: "#8a4320", top2: "#a65a2a" }],
  "chicken-cacciatore": ["bowl", { sauce: "#b8402a", top: "#cc5a36", bits: "#f3d9b8" }],
  "chicken-pesto-pasta": ["pasta", { sauce: "#4f9e45", top: "#6fb54a", noodles: "#f3d27a", bits: "#e0473a" }],
  "jerk-chicken-rice-peas": ["plate", { meat: "#5a2a14", meatTop: "#8a3f1a", shape: "chop", side: "none", veg: "#a8402a" }],
  "chicken-noodle-soup": ["soup", { soup: "#f0d48a", swirl: "#f6e7b0", bread: false }],
  "honey-mustard-chicken": ["plate", { meat: "#b36a2a", meatTop: "#d99a4a", shape: "chop" }],
  "chicken-katsu-curry": ["ricebowl", { topping: "#d9a24e", top2: "#e9bb68", veg: "#c08a2a", veg2: "#f08a3a" }],
  "chicken-chorizo-paella": ["rice", {}],
  "chicken-shawarma-wraps": ["wrap", { fill1: "#c98a3e", fill2: "#6fb54a", fill3: "#ffffff" }],
  "creamy-chicken-mushroom-tagliatelle": ["pasta", { sauce: "#f1e3c4", top: "#f8eed6", bits: "#a07850" }],
  // ---- beef ----
  "spaghetti-bolognese": null,
  "cottage-pie": ["mash", {}],
  "chilli-con-carne": null,
  "beef-ale-stew": ["bowl", { sauce: "#6a3418", top: "#7e4220", bits: "#e8823a", herb: true }],
  "beef-burgers": ["burger", {}],
  "lasagne": ["bake", {}],
  "beef-stroganoff": ["bowl", { sauce: "#c99a6a", top: "#dcb88a", bits: "#7a4222" }],
  "beef-tacos": ["taco", {}],
  "beef-broccoli-stir-fry": ["ricebowl", { topping: "#6a3418", top2: "#8a4a22", veg: "#3e8f3a", veg2: "#3e8f3a" }],
  "meatballs-tomato-sauce": ["pasta", { bits: "#6a3418", sauce: "#c94a28", top: "#8a3f1a" }],
  "steak-chips-peppercorn": ["plate", { meat: "#6a3418", meatTop: "#9a5434", shape: "chop", side: "chips" }],
  "beef-massaman-curry": ["bowl", { sauce: "#c0783a", top: "#d4934e", bits: "#6a3418" }],
  "beef-bean-burritos": ["wrap", { fill1: "#7a3f22", fill2: "#2f2f2f", fill3: "#f7f3ea" }],
  "korean-beef-bowls": ["ricebowl", { topping: "#8a3a1f", top2: "#b8502a", veg2: "#f08a3a" }],
  "beef-goulash": ["bowl", { sauce: "#a8341c", top: "#c04a26", bits: "#6a2a14", cream: true }],
  "beef-keema-peas": ["bowl", { sauce: "#9a4a22", top: "#b05a2a", bits: "#6fb54a" }],
  "roast-beef-yorkshires": ["plate", { meat: "#7a3a22", meatTop: "#b85a4a" }],
  "beef-ragu-pappardelle": ["pasta", { sauce: "#8a3a1f", top: "#a8482a", noodles: "#f3d27a" }],
  // ---- pork ----
  "sausage-casserole": ["bowl", { sauce: "#b8402a", top: "#cc5a36", bits: "#7a3f22" }],
  "pork-stir-fry": ["noodles", { broth: "#b8743a", noodle: "#e8c36a", t1: "#d9a27e", bowl: "#ffffff", rim: "#dfe6d6" }],
  "toad-in-the-hole": ["bake", { top: "#e8b25a", spots: "#7a3f22", edge: "#c98b3c", rim: "#6b7a8f" }],
  "sweet-sour-pork": ["ricebowl", { topping: "#e0603a", top2: "#f08a4a", veg: "#4fa34d", veg2: "#f2c45a" }],
  "pork-chops-apple-mash": ["plate", { meat: "#c98a5a", meatTop: "#e0a874", shape: "chop", side: "mash" }],
  "sausage-mash-onion-gravy": ["plate", { meat: "#8a4a2a", meatTop: "#b06a3a", shape: "sausages", side: "mash" }],
  "pulled-pork-baps": ["burger", { patty: "#9a4a2a", cheese: "#f3e9d0", extra: "#f08a3a" }],
  "spaghetti-carbonara": ["pasta", { sauce: "#f3df9e", top: "#f8eab8", bits: "#c96a4a", herb: false }],
  "chorizo-bean-stew": ["bowl", { sauce: "#c0482a", top: "#d4603a", bits: "#f3e9d0" }],
  "pork-souvlaki": ["skewers", { a: "#d9a27e", b: "#e0473a", c: "#f2c45a" }],
  "gammon-egg-chips": ["plate", { meat: "#e8907a", meatTop: "#f3b0a0", shape: "chop", side: "chips", veg: "#6fb54a" }],
  "bacon-pea-risotto": ["rice", { rice: "#f3e7c4", t1: "#c96a4a", t2: "#6fb54a", t3: "#c96a4a", creamy: true }],
  "sausage-pasta-bake": ["bake", { top: "#f1c35a", spots: "#c94a28", edge: "#c94a28" }],
  "pork-ramen": ["noodles", { egg: true, t1: "#d9a27e" }],
  "pork-fried-rice": ["rice", { rice: "#f3df9e", t1: "#d9a27e", t2: "#6fb54a", t3: "#f2c45a", creamy: true }],
  // ---- lamb ----
  "lamb-rogan-josh": ["bowl", { sauce: "#b0341f", top: "#c84a2a", bits: "#6a2a14" }],
  "shepherds-pie": ["mash", { filling: "#7a3a22" }],
  "lamb-kofta": ["skewers", { a: "#8a4a2a", b: "#8a4a2a", c: "#8a4a2a", sauce: "#f3f1ea" }],
  "lamb-chops-minted-potatoes": ["plate", { meat: "#8a4a3a", meatTop: "#b86a5a", shape: "chop" }],
  "lamb-tagine": ["bowl", { sauce: "#c0702e", top: "#d68a40", bits: "#e8a23a", bowl: "#c8573a", rim: "#d9714f" }],
  "lancashire-hotpot": ["mash", { slices: true, top: "#e9c27a", peaks: "#c98b3c" }],
  "lamb-moussaka": ["bake", { top: "#f3dfae", spots: "#d9a24e", edge: "#7a3a6a" }],
  "lamb-feta-burgers": ["burger", { patty: "#7a3a22", cheese: "#ffffff", extra: "#3e9b4a" }],
  "lamb-saag": ["bowl", { sauce: "#5a7a2a", top: "#6f9436", bits: "#8a4a2a" }],
  "irish-stew": ["bowl", { sauce: "#b08a5a", top: "#c4a06e", bits: "#e8823a" }],
  // ---- fish ----
  "salmon-traybake": ["fish", { fillet: "#f08a5a", top: "#f7a77a" }],
  "fish-pie": ["mash", { filling: "#f3e3c4" }],
  "oven-fish-chips": ["fish", { crumb: true, side: "chips" }],
  "fish-tacos": ["taco", { fill1: "#f7efe0", fill2: "#7a4fb5", fill3: "#6fb54a" }],
  "cod-tomato-olives": ["fish", { veg: "#d63b2a" }],
  "prawn-stir-fry": ["noodles", { broth: "#b8743a", noodle: "#e8c36a", t1: "#f4876a", bowl: "#ffffff", rim: "#dfe6d6" }],
  "tuna-pasta-bake": ["bake", { top: "#f1c35a", spots: "#d9a24e", edge: "#f3e3b6" }],
  "teriyaki-salmon": ["fish", { fillet: "#c0602a", top: "#e07a3a", side: "rice" }],
  "thai-fish-curry": ["bowl", { sauce: "#d9603a", top: "#ec8a5a", bits: "#f7efe0" }],
  "kedgeree": ["rice", { rice: "#f2d06a", t1: "#f8f3e6", t2: "#6fb54a", t3: "#f2a71b", creamy: true }],
  "prawn-linguine": ["pasta", { sauce: "#f08a6a", top: "#f4a28c", bits: "#e0473a" }],
  "haddock-chowder": ["soup", { soup: "#f3e7c4", swirl: "#f2c45a" }],
  "salmon-fishcakes": ["cookies", { dough: "#d9a24e", chips: "#f08a5a" }],
  "prawn-pea-risotto": ["rice", { rice: "#f3e7c4", t1: "#f4876a", t2: "#6fb54a", t3: "#f4876a", creamy: true }],
  "tuna-nicoise": ["salad", { t1: "#f2a71b", t2: "#f3e3c4", t3: "#2f2f2f" }],
  // ---- vegetarian ----
  "mushroom-risotto": ["rice", { rice: "#efe3c4", t1: "#a07850", t2: "#4f9e45", t3: "#a07850", creamy: true }],
  "chickpea-curry": ["bowl", { sauce: "#d07a2e", top: "#e2984a", bits: "#3e8f3a" }],
  "vegetable-lasagne": ["bake", { edge: "#d63b2a" }],
  "margherita-pizza": ["pizza", {}],
  "mac-and-cheese": ["bake", { top: "#f3c84a", spots: "#d99a2a", edge: "#f3c84a", rim: "#6b7a8f" }],
  "veggie-chilli": ["bowl", { sauce: "#b8402a", top: "#cc5a36", bits: "#f08a3a", cream: true }],
  "red-lentil-dahl": ["bowl", { sauce: "#e0902e", top: "#f0aa4a", bits: "#3e8f3a" }],
  "halloumi-fajitas": ["wrap", { fill1: "#d63b2a", fill2: "#f3e3b6", fill3: "#f2b822" }],
  "spinach-ricotta-cannelloni": ["bake", { top: "#f3dfae", spots: "#3e8f3a", edge: "#d63b2a" }],
  "tofu-stir-fry": ["ricebowl", { topping: "#e9c27a", top2: "#f3d89a", veg: "#3e8f3a", veg2: "#d63b2a" }],
  "black-bean-burgers": ["burger", { patty: "#3a2a24", cheese: "#a6d377", extra: "#d63b2a" }],
  "squash-risotto": ["rice", { rice: "#f2b04a", t1: "#e8902e", t2: "#4f9e45", t3: "#f3e7c4", creamy: true }],
  "vegetable-korma": ["bowl", { sauce: "#e8c98e", top: "#f3dcaa", bits: "#6fb54a" }],
  "shakshuka": ["pan", {}],
  "tomato-mascarpone-pasta": ["pasta", { sauce: "#e0603a", top: "#f08a6a", bits: "#3e9b4a" }],
  "falafel-wraps": ["wrap", { fill1: "#8a6a2a", fill2: "#6fb54a", fill3: "#d63b2a" }],
  "gnocchi-bake": ["bake", { top: "#d9482c", spots: "#fffaf0", edge: "#c94a28" }],
  "mushroom-stroganoff": ["bowl", { sauce: "#c99a6a", top: "#dcb88a", bits: "#7a5a3a" }],
  "spanish-omelette": ["pan", { omelette: true }],
  "ratatouille": ["bowl", { sauce: "#c0402a", top: "#d4583a", bits: "#7a4fb5", bowl: "#f3ede2" }],
  // ---- desserts ----
  "apple-crumble": null,
  "brownies": ["cookies", { dough: "#5a3220", square: true }],
  "eton-mess": ["glass", { layers: ["#fffaf0", "#f4a8b4", "#fffaf0"], top: "#d9364a" }],
  "lemon-posset": ["glass", { layers: ["#f8eab0"], top: "#d9364a" }],
  "pancakes": ["pancakes", {}],
  "sticky-toffee-pudding": ["pudding", { sauce: "#b06a2a" }],
  "chocolate-mousse": ["glass", { layers: ["#5a3220"], top: "#d9364a" }],
  "lemon-drizzle-cake": ["cake", { sponge: "#f5d77a", filling: "#f5d77a", cream: "#f5d77a", top: "#fff6c8" }],
  "victoria-sponge": ["cake", { topDots: null, top: "#f7f1e6" }],
  "bread-butter-pudding": ["pudding", { pud: "#e3a857", top: "#c98b3c", sauce: "#f3d27a" }],
  "rice-pudding": ["pudding", { rice: true, sauce: "#f7e9c6" }],
  "banoffee-pie": ["tart", { fill: "#c98a3e", cream: true, topDots: "#f5e07a" }],
  "baked-cheesecake": ["tart", { fill: "#f7ecd0", topDots: "#7a3fb5" }],
  "tiramisu": ["glass", { layers: ["#7a4a2a", "#f7ecd0", "#7a4a2a", "#f7ecd0"], top: "#5a3220", topDots: false }],
  "fruit-salad": ["fruit", {}],
  "chocolate-chip-cookies": ["cookies", {}],
  "strawberry-trifle": ["glass", { layers: ["#fffaf0", "#f3d27a", "#d9364a", "#e3b06a"], top: "#d9364a" }],
  "pavlova": ["tart", { crust: "#f7efe0", fill: "#fffaf0", topDots: "#7a3fb5", cream: true }],
  "mango-passion-fool": ["glass", { layers: ["#fffaf0", "#f5b23a", "#fffaf0"], top: "#f5a623" }],
  "treacle-tart": ["tart", { fill: "#d9952e", topDots: null }],
};

// The picture for a recipe: its own drawing, else its dish type, else its emoji
function dishArt(r) {
  if (DISH_ART[r.id]) return DISH_ART[r.id];
  const m = DISH_MAP[r.id];
  if (m && DISH_TYPES[m[0]]) { try { return DISH_TYPES[m[0]](m[1] || {}); } catch (e) {} }
  return null;
}
