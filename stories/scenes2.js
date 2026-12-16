// Scenes for Nights 2–7. No Prophet, family member or angel is ever drawn.
(function () {
  const K = window.QN_SCENE_KIT, S = window.QN_SCENES;
  if (!K || !S) return;
  const { wrap, stars, moon, rain, walker, animals, ark } = K;
  const F = 'font-family="Fredoka,Nunito,sans-serif" font-weight="700"';
  const txt = (x, y, t, size = 18, fill = "#f3eefc", extra = "") => `<text x="${x}" y="${y}" text-anchor="middle" ${F} font-size="${size}" fill="${fill}" ${extra}>${t}</text>`;
  const fadeTxt = (x, y, t, size, fill, begin = 0, dur = 3) => `<text x="${x}" y="${y}" text-anchor="middle" ${F} font-size="${size}" fill="${fill}" opacity="0">${t}<animate attributeName="opacity" values="0;1;1;0" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/></text>`;
  const bob = (inner, amp = 4, dur = 3) => `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -${amp};0 0" dur="${dur}s" repeatCount="indefinite"/>${inner}</g>`;
  const sky = [[40, 30, 2, 3], [120, 55, 1.5, 2.4], [200, 22, 2, 3.6], [280, 48, 1.6, 2.8], [360, 30, 2, 3.2]];
  const silo = (x, y, c = "#241a36", sc = 1) => `<g transform="translate(${x} ${y}) scale(${sc})"><path d="M-14 0 Q-14 -34 0 -34 Q14 -34 14 0Z" fill="${c}"/><circle cx="0" cy="-42" r="10" fill="${c}"/></g>`;
  const whale = (c = "#4da3e8", mouth = 0) => `<path d="M-110 0 Q-100 -70 10 -70 Q110 -70 120 10 Q115 60 10 62 Q-70 62 -110 0Z" fill="${c}"/>
    <path d="M-95 20 Q0 70 105 25 Q90 60 10 62 Q-70 62 -95 20Z" fill="#cfe8ff" opacity=".85"/>
    <path d="M-105 -5 Q-150 -40 -175 -55 Q-160 -10 -175 30 Q-145 15 -105 10Z" fill="${c}"/>
    <circle cx="65" cy="-15" r="9" fill="#1b2340"/><circle cx="68" cy="-18" r="3" fill="#fff"/>
    <path d="M78 ${8 - mouth} Q95 ${14 + mouth} 116 ${4 - mouth}" stroke="#1b2340" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const camel = (c = "#c99a5f") => `<g><ellipse cx="0" cy="-30" rx="24" ry="12" fill="${c}"/><ellipse cx="-4" cy="-42" rx="10" ry="9" fill="${c}"/><path d="M20 -34 Q34 -40 32 -60" stroke="${c}" stroke-width="8" fill="none" stroke-linecap="round"/><ellipse cx="36" cy="-62" rx="9" ry="6" fill="${c}"/><circle cx="39" cy="-64" r="1.5" fill="#222"/>
    <rect x="-18" y="-20" width="5" height="20" fill="${c}"/><rect x="-6" y="-20" width="5" height="20" fill="${c}"/><rect x="8" y="-20" width="5" height="20" fill="${c}"/><rect x="16" y="-20" width="5" height="20" fill="${c}"/>
    <rect x="-16" y="-48" width="20" height="10" rx="3" fill="#9c4d4d"/></g>`;
  const waves = (y, c, dur, dir = 1) => `<g><animateTransform attributeName="transform" type="translate" values="${dir > 0 ? "0 0;-200 0" : "-200 0;0 0"}" dur="${dur}s" repeatCount="indefinite"/><path d="M0 ${y} Q50 ${y - 18} 100 ${y} T200 ${y} T300 ${y} T400 ${y} T500 ${y} T600 ${y} V220 H0Z" fill="${c}"/></g>`;
  const fish = (x, y, c, d) => `<g><animateTransform attributeName="transform" type="translate" values="${x} ${y};${x + 60} ${y - 6};${x} ${y}" dur="${d}s" repeatCount="indefinite"/><path d="M0 0 Q10 -8 20 0 Q10 8 0 0Z M0 0 L-8 -6 L-8 6Z" fill="${c}"/></g>`;
  const bubbles = (n) => Array.from({ length: n }, (_, i) => `<circle cx="${40 + i * 47 % 360}" cy="220" r="${2 + i % 3}" fill="#bfe6ff" opacity=".6"><animate attributeName="cy" values="220;-10" dur="${4 + i % 4}s" begin="-${i * .7}s" repeatCount="indefinite"/></circle>`).join("");
  const houses = (fill = "#4b3a66", roof = "#2f2346", lit = true) => [[30, 120, 60], [110, 105, 70], [200, 120, 55], [270, 100, 75], [355, 122, 40]].map(([x, y, w], i) =>
    `<g><rect x="${x}" y="${y}" width="${w}" height="${180 - y}" fill="${fill}"/><path d="M${x - 5} ${y} L${x + w / 2} ${y - 22} L${x + w + 5} ${y}Z" fill="${roof}"/>${lit ? `<rect x="${x + w / 2 - 7}" y="${y + 14}" width="14" height="12" rx="2" fill="#ffcf6a"/>` : ""}</g>`).join("");
  const kaaba = (x, y, sc = 1) => `<g transform="translate(${x} ${y}) scale(${sc})"><rect x="-30" y="-56" width="60" height="56" fill="#1b1b22"/><rect x="-30" y="-44" width="60" height="7" fill="#d9b44a"/><rect x="10" y="-22" width="12" height="22" fill="#d9b44a" opacity=".8"/></g>`;
  const heart = (x, y, sc, c = "#e66a6a") => `<g transform="translate(${x} ${y}) scale(${sc})"><path d="M0 40 C-50 10 -40 -30 -18 -30 C-8 -30 -2 -22 0 -16 C2 -22 8 -30 18 -30 C40 -30 50 10 0 40Z" fill="${c}"/></g>`;
  const add = (o) => Object.assign(S, o);

  /* ---------- Night 2: Yunus ---------- */
  add({
    city: wrap(`${stars(sky)}${moon(330, 50, 18, "#162048")}<path d="M0 175 Q200 160 400 178 V220 H0Z" fill="#2a2148"/>${houses()}
      <path d="M0 195 Q200 185 400 198 V220 H0Z" fill="#1e1734"/>${fadeTxt(200, 70, "They would not listen", 18, "#f3eefc", 0, 4)}`, "url(#qnDusk)"),
    ship: wrap(`${stars(sky)}${moon(70, 50, 18, "#141d44")}${waves(165, "#1e4a9a", 8)}
      <g transform="translate(220 150)">${bob(`<path d="M-80 0 h160 l-26 28 h-108Z" fill="#8c6236"/><path d="M0 0 V-80" stroke="#5a3d22" stroke-width="5"/><path d="M4 -78 Q50 -50 4 -18Z" fill="#f3eefc"/>
        ${[-60, -40, -20, 20, 40].map(x => `<rect x="${x}" y="-14" width="16" height="14" rx="2" fill="#c99a5f"/>`).join("")}`, 4, 3)}</g>
      ${waves(190, "#163677", 6, -1)}`),
    stormship: wrap(`<path d="M300 20 l-12 28 h10 l-14 30" stroke="#fff8c4" stroke-width="3" fill="none" opacity="0"><animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;.7;.73;.78;1" dur="3.5s" repeatCount="indefinite"/></path>${rain(20, "#9fb4e0")}
      ${waves(150, "#1e4a9a", 4)}
      <g transform="translate(200 145)"><g><animateTransform attributeName="transform" type="rotate" values="-12;12;-12" dur="2.4s" repeatCount="indefinite"/>
        <path d="M-80 0 h160 l-26 28 h-108Z" fill="#8c6236"/><path d="M0 0 V-80" stroke="#5a3d22" stroke-width="5"/><path d="M4 -78 Q40 -50 4 -18Z" fill="#cfd6e6"/></g></g>
      ${waves(180, "#163677", 3, -1)}`, "url(#qnStorm)"),
    swallow: wrap(`${waves(120, "#1e4a9a", 7)}
      <g><animateTransform attributeName="transform" type="translate" values="420 160;200 150;200 150" keyTimes="0;.5;1" dur="5s" repeatCount="indefinite"/><g transform="scale(-.9 .9)">${whale("#3d8fd4", 10)}</g></g>
      <circle cx="210" cy="118" r="6" fill="#bfe6ff" opacity=".9"><animate attributeName="r" values="4;16;4" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0;.9" dur="2s" repeatCount="indefinite"/></circle>
      ${fadeTxt(200, 50, "Gulp!", 30, "#f5c04a", 1.5, 5)}`, "url(#qnStorm)"),
    deepsea: wrap(`<rect width="400" height="220" fill="#071433"/>${bubbles(12)}
      <g transform="translate(200 120)">${bob(whale("#1c3f7a"), 5, 5)}</g>
      <circle cx="170" cy="118" r="20" fill="url(#qnGlow)"><animate attributeName="opacity" values=".3;.8;.3" dur="3s" repeatCount="indefinite"/></circle>
      ${fish(40, 60, "#3fb6a8", 7)}${fish(300, 190, "#f5c04a", 9)}`, "#071433"),
    duaglow: wrap(`<rect width="400" height="220" fill="#050d26"/>${bubbles(8)}
      <circle cx="200" cy="95" r="120" fill="url(#qnGlow)"><animate attributeName="r" values="90;130;90" dur="4s" repeatCount="indefinite"/></circle>
      <text x="200" y="90" text-anchor="middle" font-family="Amiri,'Noto Naskh Arabic',serif" font-size="22" fill="#fff1c1" opacity="0">لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ<animate attributeName="opacity" values="0;1" dur="2s" fill="freeze"/></text>
      <text x="200" y="128" text-anchor="middle" font-family="Amiri,'Noto Naskh Arabic',serif" font-size="20" fill="#fff1c1" opacity="0">إِنِّي كُنتُ مِنَ ٱلظَّٰلِمِينَ<animate attributeName="opacity" values="0;1" dur="2s" begin="1.5s" fill="freeze"/></text>`, "#050d26"),
    shore: wrap(`<circle cx="320" cy="60" r="24" fill="#ffd34d"/>${waves(120, "#4a90d9", 9)}
      <path d="M0 150 Q150 125 400 140 V220 H0Z" fill="#ecd29a"/>
      <g><animateTransform attributeName="transform" type="translate" values="120 125;-140 115" dur="7s" repeatCount="indefinite"/><g transform="scale(.45)">${whale("#3d8fd4")}</g></g>
      ${[250, 300, 340].map((x, i) => `<path d="M${x} 180 q6 -10 12 0" stroke="#d9b077" stroke-width="3" fill="none"/>`).join("")}`, "url(#qnDay)"),
    gourd: wrap(`<circle cx="330" cy="50" r="24" fill="#ffd34d"/><path d="M0 150 Q150 128 400 140 V220 H0Z" fill="#ecd29a"/>${waves(140, "#4a90d9", 9)}
      <path d="M0 160 Q200 140 400 156 V220 H0Z" fill="#ecd29a"/>
      <g transform="translate(200 175)"><path d="M0 0 Q-10 -60 0 -110" stroke="#4f8a3c" stroke-width="5" fill="none" stroke-dasharray="130" stroke-dashoffset="130"><animate attributeName="stroke-dashoffset" values="130;0" dur="3s" fill="freeze"/></path>
        ${[[-40, -90, 0], [40, -100, .6], [-30, -50, 1.2], [35, -60, 1.8], [0, -120, 2.4]].map(([x, y, b]) => `<g transform="translate(${x} ${y})"><ellipse rx="30" ry="18" fill="#6fbf5a" transform="scale(0)"><animateTransform attributeName="transform" type="scale" values="0;1" dur="1s" begin="${b}s" fill="freeze"/></ellipse></g>`).join("")}
        <ellipse cx="10" cy="-30" rx="12" ry="9" fill="#d9c25a" opacity="0"><animate attributeName="opacity" values="0;1" dur="1s" begin="3s" fill="freeze"/></ellipse></g>`, "url(#qnDay)"),
    citylights: wrap(`${stars(sky)}${moon(70, 50, 18, "#141d44")}<path d="M0 175 Q200 160 400 178 V220 H0Z" fill="#2a2148"/>
      ${houses("#4b3a66", "#2f2346", false)}
      ${[[60, 134], [145, 119], [227, 134], [307, 114], [375, 136], [40, 160], [130, 150], [300, 150]].map(([x, y], i) => `<rect x="${x - 7}" y="${y}" width="14" height="12" rx="2" fill="#ffcf6a" opacity="0"><animate attributeName="opacity" values="0;1" dur=".6s" begin="${.3 + i * .35}s" fill="freeze"/></rect>`).join("")}
      ${fadeTxt(200, 90, "They believed!", 20, "#f5c04a", 3, 6)}`),
  });

  /* ---------- Night 3: Ayyub ---------- */
  const tree = (x, y, c = "#5aa55c", sc = 1) => `<g transform="translate(${x} ${y}) scale(${sc})"><rect x="-4" y="-30" width="8" height="30" fill="#7a5a3a"/><circle cx="0" cy="-40" r="20" fill="${c}"/></g>`;
  add({
    farm: wrap(`<circle cx="70" cy="50" r="24" fill="#ffd34d"/><path d="M0 150 Q200 120 400 145 V220 H0Z" fill="#7cc47a"/>
      ${[[40, 160, 120], [180, 170, 100]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="14" rx="4" fill="#e3c27a"/>`).join("")}
      <g transform="translate(300 140)"><rect x="-35" y="-40" width="70" height="40" fill="#e8d6b0"/><path d="M-42 -40 L0 -66 L42 -40Z" fill="#b5674f"/><rect x="-8" y="-22" width="16" height="22" fill="#8c6236"/></g>
      ${tree(120, 150)}${tree(380, 150, "#4f9a52", .8)}
      ${walker(animals.sheep(), -40, 260, 200, 14, 0, .8)}${walker(animals.sheep(), -40, 260, 202, 14, -5, .7)}
      ${fadeTxt(200, 40, "Alhamdulillah", 20, "#22204a", 0, 5)}`, "url(#qnDay)"),
    greyfield: wrap(`${rain(10, "#a8b0c4")}<path d="M0 150 Q200 125 400 148 V220 H0Z" fill="#8a8a6a"/>
      ${tree(120, 150, "#8a8f6a")}${tree(380, 150, "#7d8060", .8)}
      <g transform="translate(300 140)"><rect x="-35" y="-40" width="70" height="40" fill="#b9b2a0"/><path d="M-42 -40 L0 -66 L42 -40Z" fill="#7d6a62"/></g>
      ${[60, 100, 140, 180, 220].map((x, i) => `<path d="M${x} 190 q4 -16 0 -26" stroke="#9c9a6a" stroke-width="3" fill="none"><animateTransform attributeName="transform" type="rotate" values="0 ${x} 190;14 ${x} 190" dur="3s" begin="${i * .3}s" fill="freeze"/></path>`).join("")}`, "url(#qnStorm)"),
    sickroom: wrap(`<rect width="400" height="220" fill="#2b2545"/><rect x="240" y="30" width="120" height="100" rx="8" fill="#5a5070"/><rect x="250" y="40" width="100" height="80" rx="4" fill="#3a4570"/>
      ${rain(8, "#8fa0c8").replace(/x1="(\d+)"/g, (m, x) => `x1="${250 + (+x % 100)}"`).replace(/x2="(-?\d+)"/g, (m, x) => `x2="${244 + ((+x + 6) % 100)}"`)}
      <rect x="0" y="160" width="400" height="60" fill="#211b36"/>
      <rect x="40" y="140" width="170" height="36" rx="12" fill="#6b5a8a"/><rect x="50" y="120" width="60" height="30" rx="12" fill="#e8e0d0"/><path d="M60 148 Q130 136 210 148 V176 H40Z" fill="#8a76b0"/>
      <g transform="translate(260 175)"><rect x="-10" y="-30" width="20" height="30" rx="4" fill="#8c6236"/><rect x="-6" y="-44" width="12" height="16" rx="3" fill="#ffd27f"><animate attributeName="opacity" values=".7;1;.7" dur="2s" repeatCount="indefinite"/></rect></g>`, "#2b2545"),
    patience: wrap(`${stars(sky.concat([[90, 100, 1.5, 2], [320, 110, 1.5, 3]]))}${moon(200, 80, 30, "#121a3d")}
      ${fadeTxt(200, 180, "Arhamur-rahimin", 22, "#f5c04a", 0, 5)}`),
    spring: wrap(`<circle cx="320" cy="50" r="24" fill="#ffd34d"/><path d="M0 150 Q200 130 400 148 V220 H0Z" fill="#9ab76a"/>
      <g transform="translate(200 165)"><path d="M-40 0 Q0 -16 40 0 Q0 14 -40 0Z" fill="#5aa0e0"/>
        ${[-14, 0, 14].map((x, i) => `<path d="M${x} 0 Q${x - 6} -40 ${x} -70" stroke="#8fd0ff" stroke-width="6" fill="none" stroke-linecap="round"><animate attributeName="d" values="M${x} 0 Q${x - 6} -10 ${x} -10;M${x} 0 Q${x - 6} -40 ${x} -70;M${x} 0 Q${x - 6} -10 ${x} -10" dur="${1.2 + i * .2}s" repeatCount="indefinite"/></path>`).join("")}
        ${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${-30 + i * 12}" cy="-40" r="3" fill="#cfe8ff"><animate attributeName="cy" values="-50;0" dur="1s" begin="${i * .15}s" repeatCount="indefinite"/></circle>`).join("")}</g>
      ${fadeTxt(200, 40, "Cool water to wash and drink", 16, "#22204a", 1, 5)}`, "url(#qnDay)"),
    bloom: wrap(`<circle cx="70" cy="50" r="24" fill="#ffd34d"/><path d="M0 150 Q200 120 400 145 V220 H0Z" fill="#7cc47a"/>
      ${tree(120, 150)}${tree(380, 150, "#4f9a52", .8)}
      <g transform="translate(300 140)"><rect x="-35" y="-40" width="70" height="40" fill="#e8d6b0"/><path d="M-42 -40 L0 -66 L42 -40Z" fill="#b5674f"/><rect x="-8" y="-22" width="16" height="22" fill="#8c6236"/></g>
      ${[30, 70, 110, 160, 200, 240, 60, 150].map((x, i) => `<g transform="translate(${x} ${180 + (i % 3) * 10})"><circle r="0" fill="${["#f5c04a", "#e66a6a", "#fff"][i % 3]}"><animate attributeName="r" values="0;6" dur=".6s" begin="${i * .3}s" fill="freeze"/></circle></g>`).join("")}
      ${walker(animals.sheep(), -40, 260, 205, 12, 0, .8)}${walker(animals.rabbit(), -40, 260, 205, 12, -4, 1)}`, "url(#qnDay)"),
  });

  /* ---------- Night 4: Ibrahim ---------- */
  const idol = (x, sc, broken = false) => broken
    ? `<g transform="translate(${x} 178) scale(${sc})"><path d="M-16 0 L-12 -20 L4 -14 L10 0Z" fill="#7a7486"/><circle cx="20" cy="-6" r="7" fill="#7a7486"/><path d="M-26 -2 l8 -6 l4 6z" fill="#6b6478"/></g>`
    : `<g transform="translate(${x} 178) scale(${sc})"><rect x="-14" y="-50" width="28" height="50" rx="6" fill="#7a7486"/><circle cx="0" cy="-58" r="12" fill="#7a7486"/><rect x="-18" y="-4" width="36" height="8" rx="2" fill="#5f5a6b"/></g>`;
  const flames = (cool) => [0, 1, 2, 3, 4].map(i => {
    const x = 130 + i * 35, h = 70 + (i % 2) * 30, c1 = cool ? "#7fd1c7" : "#ff8a3d", c2 = cool ? "#bdf0e6" : "#ffd34d";
    return `<g transform="translate(${x} 190)"><path d="M-22 0 Q-24 -${h * .6} 0 -${h} Q24 -${h * .6} 22 0Z" fill="${c1}"><animateTransform attributeName="transform" type="scale" values="1 1;1.08 .9;1 1" dur="${.8 + i * .15}s" repeatCount="indefinite"/></path><path d="M-10 0 Q-10 -${h * .35} 0 -${h * .6} Q10 -${h * .35} 10 0Z" fill="${c2}"/></g>`;
  }).join("");
  add({
    festival: wrap(`<circle cx="320" cy="140" r="40" fill="#ffd27f" opacity=".5"/><path d="M0 170 Q200 150 400 168 V220 H0Z" fill="#3a2b52"/>
      ${idol(120, 1)}${idol(200, 1.4)}${idol(280, 1)}
      ${[0, 1, 2, 3].map(i => `<g><animateTransform attributeName="transform" type="translate" values="${150 + i * 30} 0;${460 + i * 30} 0" dur="6s" begin="${i * .4}s" repeatCount="indefinite"/>${silo(0, 205, "#241a36", .7)}</g>`).join("")}
      ${fadeTxt(200, 50, "The city went quiet", 18, "#f3eefc", 2, 5)}`, "url(#qnDusk)"),
    broken: wrap(`<path d="M0 170 Q200 150 400 168 V220 H0Z" fill="#3a2b52"/>${idol(110, 1, true)}${idol(200, 1.6)}${idol(290, 1, true)}${idol(70, .8, true)}${idol(330, .8, true)}
      <g transform="translate(222 108) rotate(30)"><rect x="-3" y="0" width="6" height="40" fill="#8c6236"/><path d="M-3 0 L-16 -6 L-16 10 L-3 8Z" fill="#9aa3b8"/></g>
      ${fadeTxt(200, 40, "Ask them, if they can speak!", 18, "#f5c04a", 0, 4)}`, "url(#qnDusk)"),
    thinking: wrap(`<path d="M0 170 Q200 150 400 168 V220 H0Z" fill="#3a2b52"/>${idol(200, 1.6)}
      ${[60, 110, 290, 340].map((x, i) => silo(x, 210, "#241a36", .9)).join("")}
      ${[[200, 60, "…"], [100, 120, "?"], [320, 120, "?"]].map(([x, y, t], i) => fadeTxt(x, y, t, 26, "#f3eefc", i * .7, 3)).join("")}`, "url(#qnDusk)"),
    fire: wrap(`<rect width="400" height="220" fill="#2a1010"/><circle cx="200" cy="150" r="140" fill="#ff8a3d" opacity=".25"><animate attributeName="r" values="120;150;120" dur="1.6s" repeatCount="indefinite"/></circle>
      ${flames(false)}${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${140 + i * 25}" cy="200" r="3" fill="#ffd34d"><animate attributeName="cy" values="190;60" dur="${1.5 + i * .2}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="${1.5 + i * .2}s" repeatCount="indefinite"/></circle>`).join("")}
      <rect x="0" y="190" width="400" height="30" fill="#1a0a0a"/>`, "#2a1010"),
    coolfire: wrap(`<rect width="400" height="220" fill="#12304a"/>${stars(sky)}
      <circle cx="200" cy="140" r="110" fill="#7fd1c7" opacity=".2"><animate attributeName="r" values="100;120;100" dur="3s" repeatCount="indefinite"/></circle>
      ${flames(true)}
      ${[[150, 130], [250, 120], [200, 100], [120, 160], [280, 160]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><path d="M0 0 Q8 -10 0 -18 Q-8 -10 0 0Z" fill="#6fbf5a" transform="scale(0)"><animateTransform attributeName="transform" type="scale" values="0;1.4" dur="1s" begin="${i * .4}s" fill="freeze"/></path></g>`).join("")}
      <rect x="0" y="190" width="400" height="30" fill="#0c2236"/>
      ${fadeTxt(200, 40, "Be cool and safe!", 22, "#f3eefc", 0, 5)}`, "#12304a"),
  });

  /* ---------- Night 5: Zamzam ---------- */
  const mountains = (c1 = "#b98a5a", c2 = "#a07548") => `<path d="M-20 170 L70 70 L160 170Z" fill="${c1}"/><path d="M240 170 L330 60 L420 170Z" fill="${c2}"/><path d="M100 170 L200 100 L300 170Z" fill="${c1}" opacity=".8"/>`;
  add({
    valley: wrap(`<circle cx="320" cy="45" r="26" fill="#ffc94d"><animate attributeName="r" values="26;29;26" dur="2.5s" repeatCount="indefinite"/></circle>${mountains()}
      <path d="M0 165 Q200 150 400 168 V220 H0Z" fill="#e3c27a"/>
      <g><animateTransform attributeName="transform" type="translate" values="-30 0;430 0" dur="7s" repeatCount="indefinite"/><circle cx="0" cy="196" r="8" fill="none" stroke="#9a7a3a" stroke-width="3"/></g>
      <path d="M0 180 Q100 170 200 182 T400 180" stroke="#f3dca0" stroke-width="2" fill="none" opacity=".6"><animate attributeName="opacity" values=".2;.7;.2" dur="2s" repeatCount="indefinite"/></path>`, "url(#qnDay)"),
    kaaba: wrap(`${stars(sky)}${moon(330, 45, 16, "#162048")}${mountains("#4a3a5a", "#3a2c4a")}<path d="M0 165 Q200 150 400 168 V220 H0Z" fill="#6a5a7a"/>
      <circle cx="200" cy="150" r="70" fill="url(#qnGlow)"><animate attributeName="opacity" values=".5;1;.5" dur="3s" repeatCount="indefinite"/></circle>${kaaba(200, 175, 1)}
      ${fadeTxt(200, 210, "Near Your Sacred House", 15, "#f3eefc", 0, 5)}`),
    waterskin: wrap(`<circle cx="320" cy="45" r="30" fill="#ffb84d"><animate attributeName="r" values="30;34;30" dur="2s" repeatCount="indefinite"/></circle><path d="M0 160 Q200 145 400 162 V220 H0Z" fill="#e3c27a"/>
      <g transform="translate(170 180)"><path d="M-30 0 Q-36 -40 -10 -46 L10 -46 Q36 -40 30 0Z" fill="#a77a4a"><animateTransform attributeName="transform" type="scale" values="1 1;1 .7" dur="3s" fill="freeze"/></path><rect x="-6" y="-54" width="12" height="10" fill="#7a5a3a"/></g>
      <g transform="translate(250 190)"><ellipse rx="30" ry="8" fill="#8c6236"/></g>
      <path d="M170 150 l0 0" stroke="#8fd0ff" stroke-width="3"/>
      ${fadeTxt(200, 60, "No more water", 18, "#7a4a2a", 1, 4)}`, "url(#qnDay)"),
    safamarwa: wrap(`<circle cx="200" cy="40" r="22" fill="#ffc94d"/><path d="M0 170 L70 100 L140 170Z" fill="#a07548"/><path d="M260 170 L330 105 L400 170Z" fill="#b98a5a"/><path d="M0 165 Q200 155 400 168 V220 H0Z" fill="#e3c27a"/>
      ${txt(70, 92, "Safa", 14, "#22204a")}${txt(330, 97, "Marwa", 14, "#22204a")}
      <circle r="7" fill="#f5c04a"><animateMotion dur="3s" repeatCount="indefinite" path="M70 160 Q200 140 330 160 Q200 175 70 160"/></circle>
      <text x="200" y="205" text-anchor="middle" ${F} font-size="22" fill="#7a4a2a">${[1, 2, 3, 4, 5, 6, 7].map((n, i) => `<tspan opacity="0">${n} <animate attributeName="opacity" values="0;1" dur=".3s" begin="${i * 1.5}s" fill="freeze"/></tspan>`).join("")}</text>`, "url(#qnDay)"),
    zamzam: wrap(`<circle cx="320" cy="45" r="24" fill="#ffc94d"/><path d="M0 160 Q200 145 400 162 V220 H0Z" fill="#e3c27a"/>
      <g transform="translate(200 180)"><ellipse rx="50" ry="14" fill="#c9a060"/><ellipse rx="40" ry="10" fill="#5aa0e0"><animate attributeName="rx" values="10;40" dur="3s" fill="freeze"/></ellipse>
        ${[-12, 0, 12].map((x, i) => `<path d="M${x} 0 Q${x} -30 ${x} -46" stroke="#8fd0ff" stroke-width="5" fill="none" stroke-linecap="round"><animate attributeName="d" values="M${x} 0 Q${x} -8 ${x} -8;M${x} 0 Q${x} -30 ${x} -46;M${x} 0 Q${x} -8 ${x} -8" dur="${1 + i * .25}s" repeatCount="indefinite"/></path>`).join("")}</g>
      ${fadeTxt(200, 70, "Zamzam!", 30, "#2b62b8", 1, 5)}`, "url(#qnDay)"),
    birds: wrap(`<circle cx="320" cy="45" r="24" fill="#ffc94d"/>${mountains()}<path d="M0 160 Q200 145 400 162 V220 H0Z" fill="#e3c27a"/>
      <g transform="translate(200 178)"><ellipse rx="40" ry="10" fill="#5aa0e0"/></g>
      ${[0, 1, 2, 3].map(i => `<path d="M0 0 q6 -6 12 0 q6 -6 12 0" stroke="#4a4a5a" stroke-width="2.5" fill="none"><animateMotion dur="${5 + i}s" begin="-${i * 1.3}s" repeatCount="indefinite" path="M200 80 m-60 0 a60 25 0 1 0 120 0 a60 25 0 1 0 -120 0"/></path>`).join("")}
      ${walker(camel(), -80, 120, 200, 8, 0, .7)}${walker(camel("#b7895a"), -80, 120, 200, 8, -2, .6)}`, "url(#qnDay)"),
  });

  /* ---------- Night 6: Musa ---------- */
  const river = (y = 150) => `<rect x="0" y="${y}" width="400" height="${220 - y}" fill="#3f86c9"/>${waves(y + 20, "#2f6fb0", 8)}`;
  const box = `<g><rect x="-26" y="-14" width="52" height="18" rx="5" fill="#a77a4a"/><rect x="-26" y="-14" width="52" height="5" fill="#8c6236"/><path d="M-20 -14 Q0 -26 20 -14" fill="#f3eefc"/></g>`;
  const reeds = (x) => `<g transform="translate(${x} 160)">${[0, 8, 16].map(d => `<path d="M${d} 0 Q${d - 4} -30 ${d + 2} -50" stroke="#4f8a3c" stroke-width="3" fill="none"><animateTransform attributeName="transform" type="rotate" values="-4 ${d} 0;4 ${d} 0;-4 ${d} 0" dur="3s" repeatCount="indefinite"/></path>`).join("")}</g>`;
  add({
    palace: wrap(`<circle cx="70" cy="50" r="24" fill="#ffc94d"/><path d="M220 150 L290 70 L360 150Z" fill="#d9b071"/><path d="M300 150 L340 105 L380 150Z" fill="#c9a060"/>
      <g transform="translate(130 150)"><rect x="-80" y="-60" width="160" height="60" fill="#e8d6b0"/>${[-60, -30, 0, 30, 60].map(x => `<rect x="${x - 5}" y="-60" width="10" height="60" fill="#d4bd8e"/>`).join("")}<rect x="-90" y="-70" width="180" height="12" fill="#c9a060"/></g>
      <path d="M0 150 H400 V220 H0Z" fill="#e3c27a"/>${fadeTxt(200, 40, "A proud, cruel king", 18, "#7a3a2a", 0, 5)}`, "url(#qnDay)"),
    hut: wrap(`${stars(sky)}${moon(320, 50, 18, "#162048")}<path d="M0 160 H400 V220 H0Z" fill="#3a2b52"/>
      <g transform="translate(180 160)"><rect x="-50" y="-50" width="100" height="50" fill="#8a6a50"/><path d="M-58 -50 L0 -84 L58 -50Z" fill="#5a4030"/><rect x="-12" y="-34" width="24" height="20" rx="3" fill="#ffcf6a"><animate attributeName="opacity" values=".7;1;.7" dur="2s" repeatCount="indefinite"/></rect></g>
      ${heart(180, 60, .4)}`),
    river: wrap(`<circle cx="320" cy="45" r="24" fill="#ffc94d"/><path d="M0 140 Q200 120 400 140 V160 H0Z" fill="#7cc47a"/>${river(150)}${reeds(40)}${reeds(350)}
      <g><animateTransform attributeName="transform" type="translate" values="40 170;360 170" dur="12s" repeatCount="indefinite"/>${bob(box, 3, 2)}</g>`, "url(#qnDay)"),
    footprints: wrap(`<circle cx="320" cy="45" r="24" fill="#ffc94d"/><path d="M0 110 Q200 95 400 110 V150 H0Z" fill="#7cc47a"/>${river(150)}
      <g><animateTransform attributeName="transform" type="translate" values="0 170;300 170" dur="10s" repeatCount="indefinite"/>${box}</g>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<ellipse cx="${30 + i * 40}" cy="${135 + (i % 2) * 6}" rx="5" ry="3" fill="#4f7a3c" opacity="0"><animate attributeName="opacity" values="0;.8" dur=".3s" begin="${i * 1.2}s" fill="freeze"/></ellipse>`).join("")}`, "url(#qnDay)"),
    palacesteps: wrap(`<circle cx="70" cy="45" r="24" fill="#ffc94d"/>
      <g transform="translate(270 130)"><rect x="-100" y="-70" width="200" height="70" fill="#e8d6b0"/>${[-80, -50, -20, 10, 40, 70].map(x => `<rect x="${x - 5}" y="-70" width="10" height="70" fill="#d4bd8e"/>`).join("")}<rect x="-110" y="-80" width="220" height="12" fill="#c9a060"/></g>
      ${[0, 1, 2].map(i => `<rect x="${170 + i * 10}" y="${130 + i * 8}" width="${200 - i * 20}" height="8" fill="#d4bd8e"/>`).join("")}
      ${river(155)}<g transform="translate(200 172)">${bob(box, 3, 2)}</g>${heart(200, 112, .3)}`, "url(#qnDay)"),
    cups: wrap(`<rect width="400" height="220" fill="#f0e2c4"/><rect x="0" y="160" width="400" height="60" fill="#c9a87a"/>
      ${[80, 160, 240, 320].map((x, i) => `<g transform="translate(${x} 160)"><path d="M-16 0 L-20 -40 H20 L16 0Z" fill="#fff"/><rect x="-18" y="-34" width="36" height="12" fill="#f7f1e6"/>
        <g opacity="0"><animate attributeName="opacity" values="0;1" dur=".4s" begin="${.6 + i * .9}s" fill="freeze"/><path d="M-14 -70 L14 -48 M14 -70 L-14 -48" stroke="#e66a6a" stroke-width="5" stroke-linecap="round"/></g></g>`).join("")}
      ${fadeTxt(200, 50, "He would not drink", 18, "#7a4a2a", 3.5, 6)}`, "#f0e2c4"),
    home: wrap(`${stars(sky)}${moon(320, 50, 18, "#162048")}<path d="M0 160 H400 V220 H0Z" fill="#3a2b52"/>
      <g transform="translate(180 160)"><rect x="-50" y="-50" width="100" height="50" fill="#8a6a50"/><path d="M-58 -50 L0 -84 L58 -50Z" fill="#5a4030"/><rect x="-12" y="-34" width="24" height="20" rx="3" fill="#ffcf6a"/></g>
      <g transform="translate(180 70)"><g><animateTransform attributeName="transform" type="scale" values="1;1.15;1" dur="1.6s" repeatCount="indefinite"/>${heart(0, 0, .55)}</g></g>
      ${fadeTxt(200, 205, "Allah kept His promise", 16, "#f5c04a", 0, 5)}`),
  });

  /* ---------- Night 7: Yusuf ---------- */
  add({
    dream: wrap(`<rect width="400" height="220" fill="#0d1433"/>
      <circle cx="200" cy="110" r="24" fill="#ffd34d"/><g transform="translate(200 110)"><circle cx="0" cy="0" r="0"/>${moon(0, 0, 0, "#0d1433")}</g>
      <g><animateTransform attributeName="transform" type="rotate" values="0 200 110;360 200 110" dur="24s" repeatCount="indefinite"/>
        ${Array.from({ length: 11 }, (_, i) => { const a = i / 11 * Math.PI * 2; return K.twinkle((200 + Math.cos(a) * 85).toFixed(1), (110 + Math.sin(a) * 70).toFixed(1), 4, 2 + (i % 4) * .5); }).join("")}
        <g transform="translate(320 110)"><circle r="14" fill="#fff1c1"/><circle cx="6" cy="-3" r="12" fill="#0d1433"/></g></g>
      ${txt(200, 205, "Eleven stars, the sun and the moon", 15, "#f3eefc")}`, "#0d1433"),
    brothers: wrap(`<circle cx="320" cy="140" r="40" fill="#ffd27f" opacity=".5"/><path d="M0 170 Q200 150 400 168 V220 H0Z" fill="#7a6a4a"/>
      ${[60, 95, 130, 165, 200, 235, 270, 305, 340, 375].map((x, i) => silo(x, 205, "#3a2e22", .75 + (i % 3) * .08)).join("")}
      ${fadeTxt(200, 70, "Jealous hearts", 18, "#f3eefc", 0, 4)}`, "url(#qnDusk)"),
    well: wrap(`${stars(sky)}${moon(70, 45, 16, "#141d44")}<path d="M0 150 Q200 135 400 152 V220 H0Z" fill="#7a6a4a"/>
      <g transform="translate(220 170)"><ellipse rx="50" ry="14" fill="#5f5a6b"/><rect x="-50" y="-30" width="100" height="30" fill="#7a7486"/><ellipse cy="-30" rx="50" ry="14" fill="#8a8496"/><ellipse cy="-30" rx="38" ry="9" fill="#0a0a14"/>
        <rect x="-50" y="-80" width="6" height="50" fill="#5a3d22"/><rect x="44" y="-80" width="6" height="50" fill="#5a3d22"/><rect x="-54" y="-84" width="108" height="6" fill="#5a3d22"/></g>
      <circle cx="220" cy="140" r="30" fill="url(#qnGlow)"><animate attributeName="opacity" values=".2;.6;.2" dur="3s" repeatCount="indefinite"/></circle>
      ${fadeTxt(200, 210, "Allah was with him", 15, "#f5c04a", 1, 5)}`),
    caravan: wrap(`<circle cx="320" cy="45" r="24" fill="#ffc94d"/><path d="M0 150 Q200 135 400 152 V220 H0Z" fill="#e3c27a"/>
      <g transform="translate(320 175)"><ellipse rx="36" ry="10" fill="#5f5a6b"/><rect x="-36" y="-24" width="72" height="24" fill="#7a7486"/><ellipse cy="-24" rx="36" ry="10" fill="#8a8496"/>
        <path d="M0 -60 V-24" stroke="#8c6236" stroke-width="2"/><g><animateTransform attributeName="transform" type="translate" values="0 0;0 -36;0 -36" keyTimes="0;.6;1" dur="4s" repeatCount="indefinite"/><rect x="-8" y="-30" width="16" height="12" rx="2" fill="#8c6236"/></g></g>
      ${walker(camel(), -80, 230, 200, 9, 0, .75)}${walker(camel("#b7895a"), -80, 230, 200, 9, -2.5, .7)}
      ${fadeTxt(160, 60, "Good news! A boy!", 18, "#7a4a2a", 2, 4)}`, "url(#qnDay)"),
    storehouse: wrap(`<circle cx="70" cy="45" r="24" fill="#ffc94d"/><path d="M0 160 H400 V220 H0Z" fill="#e3c27a"/>
      <g transform="translate(260 160)"><rect x="-90" y="-80" width="180" height="80" fill="#d9b071"/><path d="M-100 -80 Q0 -120 100 -80Z" fill="#b98a5a"/><rect x="-20" y="-50" width="40" height="50" fill="#7a5a3a"/></g>
      ${[0, 1, 2, 3, 4].map(i => `<g transform="translate(${50 + (i % 3) * 32} ${180 - Math.floor(i / 3) * 24})"><ellipse rx="16" ry="12" fill="#e8d6b0" opacity="0"><animate attributeName="opacity" values="0;1" dur=".4s" begin="${i * .5}s" fill="freeze"/></ellipse></g>`).join("")}
      ${[0, 1, 2].map(i => `<path d="M${120 + i * 12} 60 v30" stroke="#d9a21c" stroke-width="3"><animateTransform attributeName="transform" type="rotate" values="-6 ${120 + i * 12} 90;6 ${120 + i * 12} 90;-6 ${120 + i * 12} 90" dur="2s" repeatCount="indefinite"/></path>`).join("")}`, "url(#qnDay)"),
    forgive: wrap(`${stars(sky)}<rect x="0" y="160" width="400" height="60" fill="#2e2448"/>
      ${[50, 100, 150, 250, 300, 350].map((x, i) => `<g transform="translate(${x} 150)"><path d="M0 -40 V-20" stroke="#8c6236" stroke-width="2"/><rect x="-8" y="-20" width="16" height="20" rx="4" fill="#ffd27f" opacity="0"><animate attributeName="opacity" values="0;1" dur=".5s" begin="${i * .4}s" fill="freeze"/></rect></g>`).join("")}
      <g transform="translate(200 100)"><g><animateTransform attributeName="transform" type="scale" values="1;1.12;1" dur="1.8s" repeatCount="indefinite"/>${heart(0, 0, .8, "#f5c04a")}</g></g>
      ${fadeTxt(200, 200, "No blame on you today", 18, "#f3eefc", 1, 5)}`),
  });
  // shared with scenes3.js
  Object.assign(K, { txt, fadeTxt, bob, sky, silo, camel, houses, tree, mountains, heart, idol });
})();
