// Animated 2D scenes for the story player (SVG + SMIL, no libraries).
// Rule: no Prophet or holy figure is ever drawn — only nature, animals, buildings, tools and the Ark.
(function () {
  const W = 400, H = 220;
  const wrap = (body, sky = "url(#qnSky)") =>
    `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
     <defs>
      <linearGradient id="qnSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121a3d"/><stop offset="1" stop-color="#2b3a7a"/></linearGradient>
      <linearGradient id="qnDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2f6e"/><stop offset=".7" stop-color="#c96f6a"/><stop offset="1" stop-color="#f3b670"/></linearGradient>
      <linearGradient id="qnDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f0"/><stop offset="1" stop-color="#e8f6ff"/></linearGradient>
      <linearGradient id="qnStorm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1f3a"/><stop offset="1" stop-color="#3a4570"/></linearGradient>
      <radialGradient id="qnGlow"><stop offset="0" stop-color="#ffe7a8" stop-opacity=".8"/><stop offset="1" stop-color="#ffe7a8" stop-opacity="0"/></radialGradient>
     </defs>
     <rect width="${W}" height="${H}" fill="${sky}"/>${body}</svg>`;

  const twinkle = (x, y, r, d) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff3c4"><animate attributeName="opacity" values=".2;1;.2" dur="${d}s" repeatCount="indefinite"/></circle>`;
  const stars = (list) => list.map(([x, y, r, d]) => twinkle(x, y, r, d)).join("");
  const moon = (x, y, r, bg) => `<circle cx="${x}" cy="${y}" r="${r * 2.2}" fill="url(#qnGlow)"><animate attributeName="r" values="${r * 2};${r * 2.5};${r * 2}" dur="4s" repeatCount="indefinite"/></circle><circle cx="${x}" cy="${y}" r="${r}" fill="#fff1c1"/><circle cx="${x + r * .45}" cy="${y - r * .2}" r="${r * .85}" fill="${bg}"/>`;

  // The Ark: hull + cabin, drawn around (0,0)
  const ark = `<path d="M-90 0 h180 l-30 32 h-120Z" fill="#b5834f"/><path d="M-90 0 h180" stroke="#8c6236" stroke-width="4"/>
    <path d="M-70 10 h140 M-62 20 h124" stroke="#9a6c3e" stroke-width="2"/>
    <rect x="-45" y="-34" width="90" height="34" rx="4" fill="#d9a86a"/><path d="M-52 -34 L0 -56 L52 -34Z" fill="#8c6236"/>
    <rect x="-30" y="-24" width="14" height="12" rx="2" fill="#ffd98a"/><rect x="-7" y="-24" width="14" height="12" rx="2" fill="#ffd98a"/><rect x="16" y="-24" width="14" height="12" rx="2" fill="#ffd98a"/>`;

  // Simple animals, drawn facing right around (0,0) = feet
  const animals = {
    elephant: (c = "#9aa3b8") => `<g><ellipse cx="0" cy="-22" rx="22" ry="15" fill="${c}"/><circle cx="20" cy="-28" r="10" fill="${c}"/><path d="M27 -24 q8 6 4 18" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="23" cy="-31" r="1.8" fill="#222"/><rect x="-16" y="-10" width="7" height="10" fill="${c}"/><rect x="8" y="-10" width="7" height="10" fill="${c}"/><ellipse cx="15" cy="-28" rx="6" ry="8" fill="#b9c0d1"/></g>`,
    giraffe: (c = "#f2c14e") => `<g><ellipse cx="0" cy="-26" rx="16" ry="10" fill="${c}"/><path d="M10 -30 L18 -62" stroke="${c}" stroke-width="7" stroke-linecap="round"/><ellipse cx="21" cy="-64" rx="7" ry="5" fill="${c}"/><circle cx="23" cy="-66" r="1.5" fill="#222"/><rect x="-11" y="-18" width="4" height="18" fill="${c}"/><rect x="7" y="-18" width="4" height="18" fill="${c}"/><circle cx="-4" cy="-28" r="3" fill="#c98b2b"/><circle cx="6" cy="-24" r="2.5" fill="#c98b2b"/></g>`,
    rabbit: (c = "#f4efe8") => `<g><ellipse cx="0" cy="-8" rx="10" ry="8" fill="${c}"/><circle cx="9" cy="-14" r="6" fill="${c}"/><ellipse cx="8" cy="-25" rx="2.5" ry="8" fill="${c}"/><ellipse cx="12" cy="-24" rx="2.5" ry="8" fill="${c}"/><circle cx="11" cy="-15" r="1.3" fill="#222"/><circle cx="-10" cy="-9" r="3" fill="#fff"/></g>`,
    sheep: (c = "#ffffff") => `<g><ellipse cx="0" cy="-14" rx="15" ry="10" fill="${c}"/><circle cx="-8" cy="-19" r="6" fill="${c}"/><circle cx="4" cy="-21" r="7" fill="${c}"/><ellipse cx="15" cy="-14" rx="6" ry="5" fill="#4a4a5a"/><circle cx="17" cy="-15" r="1.3" fill="#fff"/><rect x="-9" y="-6" width="3" height="6" fill="#4a4a5a"/><rect x="6" y="-6" width="3" height="6" fill="#4a4a5a"/></g>`,
  };
  const walker = (shape, x0, x1, y, dur, delay, scale = 1) =>
    `<g><animateTransform attributeName="transform" type="translate" values="${x0} ${y};${x1} ${y}" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/>
      <g transform="scale(${scale})"><g>${shape}<animateTransform attributeName="transform" type="translate" values="0 0;0 -2;0 0" dur=".5s" repeatCount="indefinite"/></g></g></g>`;

  const rain = (n, color = "#bfe0ff") => {
    let s = "";
    for (let i = 0; i < n; i++) {
      const x = (i * 37) % W, d = (0.6 + (i % 5) * 0.12).toFixed(2), b = ((i * 0.13) % 1).toFixed(2);
      s += `<line x1="${x}" y1="-20" x2="${x - 6}" y2="0" stroke="${color}" stroke-width="2" stroke-linecap="round" opacity=".7"><animateTransform attributeName="transform" type="translate" values="0 0;-30 ${H + 30}" dur="${d}s" begin="-${b}s" repeatCount="indefinite"/></line>`;
    }
    return s;
  };

  const SCENES = {
    intro: wrap(`${stars([[40, 30, 2, 3], [110, 60, 1.5, 2.4], [170, 25, 2, 3.6], [250, 50, 1.6, 2.8], [360, 80, 2, 3.2], [300, 20, 1.4, 2.2]])}
      ${moon(320, 60, 26, "#162048")}
      <g transform="translate(200 150)">
        <g><animateTransform attributeName="transform" type="translate" values="0 0;0 -4;0 0" dur="4s" repeatCount="indefinite"/>
        <path d="M-70 0 Q0 50 70 0 Q62 36 0 44 Q-62 36 -70 0Z" fill="#b5834f"/><path d="M-62 8 Q-30 -4 0 18 Q30 -4 62 8" stroke="#8c6236" stroke-width="5" fill="none"/>
        <path d="M-40 0 L0 -14 L40 0 L0 14Z" fill="#fffaf0"/><path d="M0 -14 V14" stroke="#cdbb9a" stroke-width="2"/></g>
      </g>
      <path d="M0 200 Q200 180 400 200 V220 H0Z" fill="#0f1738"/>`),

    village: wrap(`<circle cx="320" cy="150" r="40" fill="#ffd27f" opacity=".6"/>
      ${stars([[60, 25, 1.5, 3], [150, 40, 1.2, 2.5], [230, 20, 1.5, 3.4]])}
      <path d="M0 160 Q100 140 200 158 T400 150 V220 H0Z" fill="#3a2b52"/>
      ${[[40, 120, 60], [120, 110, 70], [215, 125, 55], [300, 115, 65]].map(([x, y, w], i) =>
        `<g><rect x="${x}" y="${y}" width="${w}" height="${170 - y}" fill="#4b3a66"/><path d="M${x - 6} ${y} L${x + w / 2} ${y - 26} L${x + w + 6} ${y}Z" fill="#2f2346"/>
        <rect x="${x + w / 2 - 8}" y="${y + 14}" width="16" height="14" rx="2" fill="#ffcf6a"><animate attributeName="opacity" values="1;.55;1;.8;1" dur="${2 + i * .7}s" repeatCount="indefinite"/></rect></g>`).join("")}
      ${[70, 180, 270].map(x => `<g transform="translate(${x} 176)"><rect x="-6" y="-22" width="12" height="22" rx="3" fill="#6b6478"/><circle cx="0" cy="-26" r="6" fill="#6b6478"/></g>`).join("")}
      <path d="M0 190 Q200 175 400 192 V220 H0Z" fill="#241a36"/>`, "url(#qnDusk)"),

    build: wrap(`<circle cx="70" cy="50" r="22" fill="#ffd34d"><animate attributeName="r" values="22;25;22" dur="3s" repeatCount="indefinite"/></circle>
      ${[[150, 40], [260, 30]].map(([x, y], i) => `<g fill="#fff"><animateTransform attributeName="transform" type="translate" values="0 0;30 0;0 0" dur="${14 + i * 4}s" repeatCount="indefinite"/><ellipse cx="${x}" cy="${y}" rx="26" ry="10"/><ellipse cx="${x + 18}" cy="${y - 6}" rx="16" ry="10"/></g>`).join("")}
      <path d="M0 170 Q120 140 240 160 T400 150 V220 H0Z" fill="#7cc47a"/><path d="M0 195 Q200 180 400 198 V220 H0Z" fill="#5aa55c"/>
      <g transform="translate(210 150)">
        <path d="M-90 0 h180 l-30 32 h-120Z" fill="#b5834f"/><path d="M-70 10 h140 M-62 20 h124" stroke="#9a6c3e" stroke-width="2"/>
        ${[-70, -45, -20, 5, 30].map((x, i) => `<rect x="${x}" y="-30" width="18" height="30" fill="#c99a5f" opacity="0"><animate attributeName="opacity" values="0;0;1;1" keyTimes="0;${(i * .18).toFixed(2)};${(i * .18 + .05).toFixed(2)};1" dur="6s" repeatCount="indefinite"/></rect>`).join("")}
      </g>
      <g transform="translate(300 128)">
        <g><animateTransform attributeName="transform" type="rotate" values="-35 0 0;20 0 0;-35 0 0" keyTimes="0;.25;1" dur=".9s" repeatCount="indefinite"/>
          <rect x="-3" y="-4" width="40" height="7" rx="3" fill="#8c6236"/><rect x="32" y="-12" width="12" height="22" rx="2" fill="#7d8595"/></g>
        <circle cx="0" cy="0" r="9" fill="#d6a07a"/>
      </g>
      <text x="330" y="112" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="18" fill="#22204a" opacity="0">Tok!<animate attributeName="opacity" values="0;1;0" keyTimes="0;.3;1" dur=".9s" repeatCount="indefinite"/></text>`, "url(#qnDay)"),

    aboard: wrap(`${rain(26)}
      <path d="M0 175 Q200 160 400 178 V220 H0Z" fill="#3c6b4e"/>
      <g transform="translate(290 140)">${ark}</g>
      <path d="M130 182 L215 160" stroke="#8c6236" stroke-width="7" stroke-linecap="round"/>
      ${walker(animals.elephant(), -60, 230, 180, 9, 0, .8)}
      ${walker(animals.elephant("#a9b1c4"), -60, 230, 180, 9, -1.1, .7)}
      ${walker(animals.giraffe(), -60, 230, 182, 9, -3, .8)}
      ${walker(animals.giraffe("#f6cd66"), -60, 230, 182, 9, -3.9, .72)}
      ${walker(animals.rabbit(), -60, 230, 184, 9, -5.6, 1)}
      ${walker(animals.rabbit("#e9dccf"), -60, 230, 184, 9, -6.2, .9)}
      ${walker(animals.sheep(), -60, 230, 184, 9, -7.4, .9)}
      <path d="M0 196 Q200 186 400 200 V220 H0Z" fill="#2f5a40"/>`, "url(#qnStorm)"),

    waves: wrap(`<path d="M300 20 l-12 28 h10 l-14 30" stroke="#fff8c4" stroke-width="3" fill="none" opacity="0"><animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;.8;.83;.88;1" dur="5s" repeatCount="indefinite"/></path>
      ${rain(18, "#9fb4e0")}
      <g><animateTransform attributeName="transform" type="translate" values="0 0;-200 0" dur="7s" repeatCount="indefinite"/>
        <path d="M0 130 Q50 90 100 130 T200 130 T300 130 T400 130 T500 130 T600 130 V220 H0Z" fill="#1e4a9a"/></g>
      <g transform="translate(200 128)"><g><animateTransform attributeName="transform" type="rotate" values="-6;6;-6" dur="4s" repeatCount="indefinite"/>
        <animateTransform attributeName="transform" type="translate" additive="sum" values="0 -6;0 6;0 -6" dur="3s" repeatCount="indefinite"/>${ark}</g></g>
      <g><animateTransform attributeName="transform" type="translate" values="-200 0;0 0" dur="5s" repeatCount="indefinite"/>
        <path d="M0 160 Q50 125 100 160 T200 160 T300 160 T400 160 T500 160 T600 160 V220 H0Z" fill="#163677"/></g>
      <path d="M0 195 Q100 180 200 195 T400 195 V220 H0Z" fill="#0f2a62"/>`, "url(#qnStorm)"),

    morning: wrap(`<circle cx="330" cy="200" r="30" fill="#ffd34d"><animate attributeName="cy" values="120;60" dur="6s" fill="freeze"/></circle>
      ${[[90, 50], [130, 40], [110, 65]].map(([x, y], i) => `<path d="M${x} ${y} q6 -6 12 0 q6 -6 12 0" stroke="#4a4a5a" stroke-width="2.5" fill="none"><animateTransform attributeName="transform" type="translate" values="0 0;${180 + i * 20} -20" dur="${10 + i * 2}s" repeatCount="indefinite"/></path>`).join("")}
      <path d="M40 200 L170 70 L300 200Z" fill="#6c9c6a"/><path d="M140 100 L170 70 L200 100 L185 96 L170 108 L155 96Z" fill="#e8f4e8"/>
      <g transform="translate(170 108) scale(.55)">${ark}</g>
      <rect x="0" y="175" width="400" height="45" fill="#4a90d9"><animate attributeName="y" values="150;190" dur="6s" fill="freeze"/></rect>
      <path d="M0 200 Q200 188 400 202 V220 H0Z" fill="#7cc47a"/>
      ${walker(animals.rabbit(), 230, 420, 206, 8, 0, .9)}
      ${walker(animals.sheep(), 230, 420, 206, 8, -3, .8)}`, "url(#qnDay)"),

    goodnight: wrap(`<rect x="230" y="30" width="130" height="110" rx="10" fill="#e8d6b0"/><rect x="240" y="40" width="110" height="90" rx="6" fill="#121a3d"/>
      ${moon(300, 80, 18, "#121a3d")}${stars([[255, 55, 1.4, 2.6], [335, 110, 1.4, 3.2], [270, 115, 1.2, 2.2]])}
      <rect x="292" y="40" width="5" height="90" fill="#e8d6b0"/>
      <rect x="0" y="150" width="400" height="70" fill="#2e2448"/>
      <rect x="40" y="140" width="190" height="40" rx="14" fill="#7b5b8f"/><rect x="50" y="118" width="70" height="34" rx="14" fill="#fff4e0"/>
      <path d="M70 150 Q140 132 230 150 V180 H40Z" fill="#9c7bd1"/>
      ${["z", "z", "Z"].map((t, i) => `<text x="${120 + i * 14}" y="${110 - i * 14}" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="${14 + i * 4}" fill="#f5c04a" opacity="0">${t}<animate attributeName="opacity" values="0;1;0" dur="3s" begin="${i * .8}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;6 -10" dur="3s" begin="${i * .8}s" repeatCount="indefinite"/></text>`).join("")}`),
  };

  window.QN_SCENES = SCENES;
})();
