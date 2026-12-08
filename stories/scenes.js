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

    idols: wrap(`${stars([[60, 30, 1.5, 3], [330, 40, 1.5, 2.6]])}
      <path d="M0 170 Q200 150 400 168 V220 H0Z" fill="#3a2b52"/>
      ${[[120, 1], [200, 1.25], [280, 1]].map(([x, sc], i) => `<g transform="translate(${x} 172) scale(${sc})"><rect x="-14" y="-50" width="28" height="50" rx="6" fill="#7a7486"/><circle cx="0" cy="-58" r="12" fill="#7a7486"/><rect x="-18" y="-4" width="36" height="8" rx="2" fill="#5f5a6b"/>
        <text x="20" y="-62" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="18" fill="#f5c04a" opacity="0">?<animate attributeName="opacity" values="0;1;0" dur="2.4s" begin="${i * .8}s" repeatCount="indefinite"/></text></g>`).join("")}
      <path d="M0 196 Q200 184 400 198 V220 H0Z" fill="#241a36"/>`, "url(#qnDusk)"),

    daynight: wrap(`<rect width="400" height="220" fill="url(#qnDay)"><animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;.35;.5;.85;1" dur="8s" repeatCount="indefinite"/></rect>
      <g><animateTransform attributeName="transform" type="rotate" values="0 200 230;360 200 230" dur="8s" repeatCount="indefinite"/>
        <circle cx="200" cy="60" r="22" fill="#ffd34d"/><circle cx="200" cy="400" r="18" fill="#fff1c1"/></g>
      <path d="M0 170 Q200 150 400 168 V220 H0Z" fill="#4b3a66"/>
      ${[[70, 130, 60], [170, 120, 70], [280, 132, 58]].map(([x, y, w]) => `<g><rect x="${x}" y="${y}" width="${w}" height="${175 - y}" fill="#5a4878"/><path d="M${x - 6} ${y} L${x + w / 2} ${y - 24} L${x + w + 6} ${y}Z" fill="#3a2b52"/><rect x="${x + w / 2 - 7}" y="${y + 12}" width="14" height="12" fill="#ffcf6a"/></g>`).join("")}`),

    years: wrap(`${stars([[50, 40, 1.5, 3], [350, 50, 1.5, 2.4], [300, 180, 1.2, 2.8]])}
      ${[0, 1, 2, 3, 4].map(i => `<g opacity="0"><animate attributeName="opacity" values="0;1;0" dur="2.5s" begin="${i * .5}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="${60 + i * 60} 200;${40 + i * 70} 40" dur="2.5s" begin="${i * .5}s" repeatCount="indefinite"/>
        <rect x="-16" y="-20" width="32" height="40" rx="4" fill="#fff8ec"/><rect x="-16" y="-20" width="32" height="10" rx="3" fill="#e66a6a"/></g>`).join("")}
      <text x="200" y="125" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="64" fill="#f5c04a">950</text>
      <text x="200" y="155" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="600" font-size="20" fill="#f3eefc">years of patience</text>`),

    laugh: wrap(`<path d="M0 170 Q200 150 400 168 V220 H0Z" fill="#3a2b52"/>
      ${[60, 110, 160, 240, 290, 340].map((x, i) => `<g transform="translate(${x} 205)"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 0;0 -2;0 0" dur=".6s" begin="${i * .1}s" repeatCount="indefinite"/>
        <path d="M-14 0 Q-14 -34 0 -34 Q14 -34 14 0Z" fill="#241a36"/><circle cx="0" cy="-42" r="10" fill="#241a36"/></g></g>`).join("")}
      ${[["Ha ha!", 90, 120], ["Hee hee!", 230, 100], ["Ha!", 320, 130]].map(([t, x, y], i) => `<text x="${x}" y="${y}" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="22" fill="#f3eefc" opacity="0">${t}<animate attributeName="opacity" values="0;1;0" dur="2s" begin="${i * .6}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;0 -14" dur="2s" begin="${i * .6}s" repeatCount="indefinite"/></text>`).join("")}`, "url(#qnDusk)"),

    plan: wrap(`<circle cx="200" cy="40" r="80" fill="url(#qnGlow)"><animate attributeName="r" values="70;95;70" dur="4s" repeatCount="indefinite"/></circle>
      ${stars([[60, 40, 1.5, 3], [340, 30, 1.5, 2.4], [120, 70, 1.2, 2]])}
      <path d="M0 170 Q120 150 240 165 T400 160 V220 H0Z" fill="#3c6b4e"/>
      <g transform="translate(200 150)" fill="none" stroke="#ffe7a8" stroke-width="3" stroke-dasharray="8 6"><path d="M-90 0 h180 l-30 32 h-120Z"><animate attributeName="stroke-dashoffset" values="0;-56" dur="2s" repeatCount="indefinite"/></path><rect x="-45" y="-34" width="90" height="34" rx="4"><animate attributeName="stroke-dashoffset" values="0;56" dur="2s" repeatCount="indefinite"/></rect></g>`),

    dryland: wrap(`<circle cx="320" cy="55" r="26" fill="#ffc94d"><animate attributeName="r" values="26;29;26" dur="2.5s" repeatCount="indefinite"/></circle>
      <path d="M0 165 Q120 140 240 160 T400 150 V220 H0Z" fill="#e3c27a"/><path d="M0 195 Q200 182 400 198 V220 H0Z" fill="#d1ad62"/>
      <g transform="translate(190 150)">${ark}</g>
      <g><animateTransform attributeName="transform" type="translate" values="-30 0;430 0" dur="6s" repeatCount="indefinite"/><g transform="translate(0 192)"><circle r="9" fill="none" stroke="#9a7a3a" stroke-width="3"><animateTransform attributeName="transform" type="rotate" values="0;360" dur="1s" repeatCount="indefinite"/></circle></g></g>
      <text x="300" y="120" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="16" fill="#8a6a2a">No sea here!</text>`, "url(#qnDay)"),

    giggle: wrap(`<path d="M0 170 Q120 150 240 165 T400 160 V220 H0Z" fill="#7cc47a"/>
      <g transform="translate(250 150)">${ark}</g>
      ${[40, 80, 120].map((x, i) => `<g transform="translate(${x} 212)"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 0" dur=".5s" begin="${i * .15}s" repeatCount="indefinite"/><path d="M-14 0 Q-14 -34 0 -34 Q14 -34 14 0Z" fill="#355a3c"/><circle cx="0" cy="-42" r="10" fill="#355a3c"/><path d="M8 -26 L26 -40" stroke="#355a3c" stroke-width="5" stroke-linecap="round"/></g></g>`).join("")}
      <text x="150" y="110" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="18" fill="#22204a" opacity="0">A boat? Here?<animate attributeName="opacity" values="0;1;1;0" dur="3s" repeatCount="indefinite"/></text>`, "url(#qnDay)"),

    buildnight: wrap(`${stars([[40, 30, 2, 3], [120, 50, 1.5, 2.4], [260, 25, 2, 3.6], [360, 60, 1.6, 2.8]])}${moon(70, 60, 20, "#141d44")}
      <path d="M0 170 Q120 150 240 165 T400 160 V220 H0Z" fill="#2f5a40"/>
      <g transform="translate(210 150)">${ark}</g>
      <circle cx="320" cy="150" r="40" fill="url(#qnGlow)"><animate attributeName="opacity" values=".6;1;.6" dur="1.5s" repeatCount="indefinite"/></circle>
      <g transform="translate(320 140)"><rect x="-6" y="-14" width="12" height="16" rx="3" fill="#ffd27f"/><rect x="-8" y="-18" width="16" height="5" fill="#8c6236"/></g>
      <text x="200" y="208" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="600" font-size="15" fill="#f3eefc">Allah sees</text>`),

    flood: wrap(`${rain(30)}
      <path d="M0 170 Q200 155 400 172 V220 H0Z" fill="#3c6b4e"/>
      ${[80, 200, 320].map((x, i) => `<g transform="translate(${x} 175)"><path d="M-6 0 Q0 -30 6 0Z" fill="#6fb3ff"><animateTransform attributeName="transform" type="scale" values="1 .3;1 1.4;1 .3" dur="1.2s" begin="${i * .3}s" repeatCount="indefinite"/></path></g>`).join("")}
      <rect x="0" y="200" width="400" height="40" fill="#2b62b8" opacity=".85"><animate attributeName="y" values="205;175;205" dur="6s" repeatCount="indefinite"/></rect>`, "url(#qnStorm)"),

    pairs: wrap(`${rain(12)}
      <path d="M0 185 Q200 172 400 188 V220 H0Z" fill="#3c6b4e"/>
      ${[["elephant", 70, .9], ["giraffe", 175, .9], ["rabbit", 260, 1.2], ["sheep", 335, 1]].map(([k, x, sc], i) => `<g transform="translate(${x} 192)"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 -4;0 0" dur="1s" begin="${i * .25}s" repeatCount="indefinite"/>
        <g transform="translate(-14 0) scale(${sc})">${animals[k]()}</g><g transform="translate(10 4) scale(${sc * .88})">${animals[k]()}</g></g></g>`).join("")}
      <text x="200" y="40" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="20" fill="#f3eefc">Two of every kind</text>`, "url(#qnStorm)"),

    bismillah: wrap(`${rain(14)}
      <path d="M0 175 Q200 160 400 178 V220 H0Z" fill="#2b62b8"/>
      <g transform="translate(200 150)"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 0" dur="3s" repeatCount="indefinite"/>${ark}</g></g>
      <circle cx="200" cy="62" r="70" fill="url(#qnGlow)" opacity=".6"/>
      <text x="200" y="70" text-anchor="middle" font-family="Amiri,'Noto Naskh Arabic',serif" font-size="30" fill="#fff1c1" opacity="0">بِسْمِ ٱللَّهِ مَجْرىٰهَا وَمُرْسَىٰهَا<animate attributeName="opacity" values="0;1" dur="1.5s" fill="freeze"/></text>`, "url(#qnStorm)"),

    mountain: wrap(`<path d="M300 20 l-12 28 h10 l-14 30" stroke="#fff8c4" stroke-width="3" fill="none" opacity="0"><animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;.7;.73;.78;1" dur="4s" repeatCount="indefinite"/></path>
      ${rain(16, "#9fb4e0")}
      <path d="M240 200 L320 90 L400 200Z" fill="#4a5568"/>
      <g><animateTransform attributeName="transform" type="translate" values="-260 0;0 0;0 0" keyTimes="0;.6;1" dur="6s" repeatCount="indefinite"/>
        <path d="M0 200 Q60 80 130 120 Q170 140 200 200Z" fill="#1e4a9a"/></g>
      <g transform="translate(90 150) scale(.6)"><g><animateTransform attributeName="transform" type="rotate" values="-5;5;-5" dur="3s" repeatCount="indefinite"/>${ark}</g></g>
      <rect x="0" y="195" width="400" height="25" fill="#163677"/>`, "url(#qnStorm)"),

    calm: wrap(`${stars([[90, 40, 2, 3], [200, 25, 2.5, 2.4], [310, 45, 2, 3.2]])}
      <path d="M0 150 Q100 140 200 150 T400 150 V220 H0Z" fill="#1e4a9a"><animate attributeName="d" values="M0 150 Q100 140 200 150 T400 150 V220 H0Z;M0 150 Q100 160 200 150 T400 150 V220 H0Z;M0 150 Q100 140 200 150 T400 150 V220 H0Z" dur="5s" repeatCount="indefinite"/></path>
      <g transform="translate(200 142)"><g><animateTransform attributeName="transform" type="rotate" values="-2;2;-2" dur="5s" repeatCount="indefinite"/>${ark}</g></g>
      <path d="M0 190 Q200 182 400 192 V220 H0Z" fill="#163677"/>`),

    recede: wrap(`<g fill="#5a6488"><animateTransform attributeName="transform" type="translate" values="0 0;-220 -30" dur="7s" fill="freeze"/><ellipse cx="80" cy="40" rx="90" ry="30"/></g>
      <g fill="#5a6488"><animateTransform attributeName="transform" type="translate" values="0 0;220 -30" dur="7s" fill="freeze"/><ellipse cx="320" cy="40" rx="90" ry="30"/></g>
      <circle cx="200" cy="40" r="20" fill="#ffd34d" opacity="0"><animate attributeName="opacity" values="0;1" dur="5s" fill="freeze"/></circle>
      <path d="M90 200 L200 95 L310 200Z" fill="#6c9c6a"/>
      <g transform="translate(200 128) scale(.5)">${ark}</g>
      <rect x="0" y="120" width="400" height="120" fill="#2b62b8" opacity=".9"><animate attributeName="y" values="120;190" dur="7s" fill="freeze"/></rect>`, "url(#qnDay)"),

    lesson: wrap(`${stars([[60, 40, 2, 3], [150, 30, 1.5, 2.4], [260, 40, 2, 3.4], [350, 30, 1.5, 2.6]])}
      <g transform="translate(200 115)"><g><animateTransform attributeName="transform" type="scale" values="1;1.08;1" dur="2.4s" repeatCount="indefinite"/>
        <path d="M0 40 C-50 10 -40 -30 -18 -30 C-8 -30 -2 -22 0 -16 C2 -22 8 -30 18 -30 C40 -30 50 10 0 40Z" fill="#e66a6a"/></g></g>
      <text x="200" y="190" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="22" fill="#f5c04a">Be patient · Trust Allah</text>`),
  };

  window.QN_SCENE_KIT = { wrap, stars, moon, rain, walker, animals, ark, twinkle };
  window.QN_SCENES = SCENES;
})();
