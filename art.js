// Animated illustrations for the four cases (shown in the "Four cases" panel).

const SCENE_BG = `
  <defs>
    <linearGradient id="csky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0b2a4a" /><stop offset=".75" stop-color="#1f5f8b" /><stop offset="1" stop-color="#e59a68" />
    </linearGradient>
    <linearGradient id="csea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1d5d8c" /><stop offset="1" stop-color="#082a47" />
    </linearGradient>
  </defs>
  <rect width="400" height="240" fill="url(#csky)" />
  <circle cx="300" cy="150" r="26" fill="#ffd9a0" opacity=".8" />
  <g class="c-cloud" fill="#fff" opacity=".15"><ellipse cx="0" cy="40" rx="40" ry="9" /><ellipse cx="18" cy="34" rx="22" ry="8" /></g>
  <rect y="160" width="400" height="80" fill="url(#csea)" />
  <path class="c-wave" d="M0 168 q15 -5 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 V240 H0Z" fill="#0d3a5f" opacity=".8" />`;

const box = (x, y, color, w = 22, h = 12) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1" fill="${color}" /><path d="M${x + 5} ${y + 2}v${h - 4}M${x + 11} ${y + 2}v${h - 4}M${x + 17} ${y + 2}v${h - 4}" stroke="rgba(0,0,0,.22)" />`;

function shipSvg(label, color) {
  return `
    <path d="M0 0 h64 l-8 16 h-48 Z" fill="#1b2d40" />
    <path d="M0 0 h64 l-1.5 4 h-61 Z" fill="${color}" />
    ${box(8, -12, "#f28c28")}${box(31, -12, "#2f8fd8")}
    <rect x="52" y="-20" width="8" height="20" fill="#e8edf2" />
    <circle cx="32" cy="-30" r="11" fill="#fff" stroke="${color}" stroke-width="3" />
    <text x="32" y="-26" text-anchor="middle" font-size="12" font-weight="800" fill="#13263a" font-family="Inter, sans-serif">${label}</text>`;
}

const CASE_ART = {
  // Case 1: ships reorder themselves by penalty ÷ tonnage, highest first
  1: `<svg viewBox="0 0 400 240" class="case-svg art-1" aria-hidden="true">${SCENE_BG}
      <rect x="352" y="150" width="48" height="90" fill="#33414f" /><rect x="352" y="150" width="48" height="5" fill="#ffd166" />
      <text x="376" y="145" text-anchor="middle" font-size="9" font-weight="800" fill="#ffd166" font-family="Inter, sans-serif">BERTH</text>
      <text x="20" y="28" font-size="11" font-weight="700" fill="#cfe3f5" font-family="Inter, sans-serif">priority = penalty ÷ tonnage</text>
      <g class="sorted-badge"><rect x="20" y="38" width="96" height="22" rx="11" fill="#3aa76d" /><text x="68" y="53" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="Inter, sans-serif">✓ SORTED</text></g>
      <g class="sh sh-a">${shipSvg("2", "#16b4c4")}</g>
      <g class="sh sh-b">${shipSvg("4", "#f28c28")}</g>
      <g class="sh sh-c">${shipSvg("1", "#a66bd6")}</g>
      <g class="sh sh-d">${shipSvg("3", "#d64545")}</g>
      <path class="c-wave c-wave2" d="M0 190 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V240 H0Z" fill="#082a47" />
    </svg>`,

  // Case 2: cargo drops into the hold while the weight gauge fills toward W
  2: `<svg viewBox="0 0 400 240" class="case-svg art-2" aria-hidden="true">${SCENE_BG}
      <g class="hold-ship">
        <path d="M50 150 h270 l-16 40 h-238 Z" fill="#1b2d40" />
        <path d="M50 150 h270 l-2 6 h-266 Z" fill="#d64545" />
        <rect x="62" y="100" width="34" height="50" fill="#e8edf2" /><rect x="67" y="108" width="24" height="6" fill="#123a63" />
        <rect x="104" y="112" width="206" height="38" fill="none" stroke="#5d7085" stroke-dasharray="4 3" />
        <g class="drop d1">${box(108, 124, "#f28c28", 46, 26)}<text x="131" y="117" text-anchor="middle" class="val" font-size="10" font-weight="800" fill="#ffd166" font-family="Inter, sans-serif">+180</text></g>
        <g class="drop d2">${box(156, 124, "#2f8fd8", 46, 26)}<text x="179" y="117" text-anchor="middle" class="val" font-size="10" font-weight="800" fill="#ffd166" font-family="Inter, sans-serif">+140</text></g>
        <g class="drop d3">${box(204, 124, "#3aa76d", 46, 26)}<text x="227" y="117" text-anchor="middle" class="val" font-size="10" font-weight="800" fill="#ffd166" font-family="Inter, sans-serif">+140</text></g>
        <path class="grain" d="M254 150 L282 126 L306 150 Z" fill="#e3b04b" />
      </g>
      <g class="hook-line"><rect x="-1" y="0" width="2" height="60" fill="#cfd8e0" /><rect x="-12" y="58" width="24" height="4" fill="#f2c94c" /></g>
      <rect x="20" y="20" width="300" height="8" fill="#e05d2a" />
      <g transform="translate(352 30)">
        <rect x="0" y="0" width="22" height="110" rx="11" fill="#0b2034" stroke="#5d7085" />
        <rect class="gauge" x="3" y="3" width="16" height="104" rx="8" fill="#3aa76d" />
        <text x="11" y="-8" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="Inter, sans-serif">W</text>
        <text x="11" y="126" text-anchor="middle" font-size="9" font-weight="700" fill="#cfe3f5" font-family="Inter, sans-serif">100 t</text>
      </g>
    </svg>`,

  // Case 3: the crane re-marshals a stack A → C (moves are animated in JS)
  3: `<svg viewBox="0 0 400 240" class="case-svg art-3" aria-hidden="true">${SCENE_BG}
      <rect x="0" y="190" width="400" height="50" fill="#33414f" /><rect x="0" y="190" width="400" height="4" fill="#ffd166" />
      <g font-family="Inter, sans-serif" font-weight="800" font-size="12" fill="#ffd166" text-anchor="middle">
        <text x="80" y="210">A</text><text x="200" y="210">B</text><text x="320" y="210">C</text>
      </g>
      <g fill="#e05d2a"><rect x="14" y="40" width="10" height="150" /><rect x="376" y="40" width="10" height="150" /><rect x="10" y="34" width="380" height="12" /></g>
      <g id="h-trolley" class="h-move"><rect x="-14" y="46" width="28" height="9" fill="#2b3e52" /><rect id="h-cable" class="h-move" x="-1" y="55" width="2" height="80" fill="#cfd8e0" /></g>
      <g id="h-disks"></g>
      <rect x="130" y="7" width="140" height="22" rx="11" fill="rgba(7,26,46,.75)" />
      <text id="h-count" x="200" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="Inter, sans-serif">Move 0 / 7</text>
      <text x="200" y="230" text-anchor="middle" font-size="11" font-weight="700" fill="#cfe3f5" font-family="JetBrains Mono, monospace">M(n) = 2ⁿ − 1</text>
    </svg>`,

  // Case 4: a scanner reviews the terminal's code, finds a bug, fixes it
  4: `<svg viewBox="0 0 400 240" class="case-svg art-4" aria-hidden="true">
      <rect width="400" height="240" fill="#0b2034" />
      <g class="bigo" font-family="JetBrains Mono, monospace" font-weight="700" fill="#16b4c4" opacity=".35">
        <text class="f1" x="22" y="220" font-size="13">O(n²)</text><text class="f2" x="350" y="220" font-size="12">Θ(n)</text>
        <text class="f3" x="30" y="220" font-size="11">log n</text><text class="f4" x="345" y="220" font-size="13">2ⁿ</text>
      </g>
      <rect x="70" y="24" width="260" height="162" rx="10" fill="#1b2d40" />
      <rect x="80" y="34" width="240" height="142" rx="4" fill="#0d1117" />
      <rect x="185" y="186" width="30" height="20" fill="#1b2d40" /><rect x="160" y="204" width="80" height="8" rx="4" fill="#1b2d40" />
      <g font-family="JetBrains Mono, monospace" font-size="9">
        <text x="90" y="50" fill="#ff7b72">for</text><rect x="110" y="44" width="90" height="6" rx="3" fill="#3b4a5c" />
        <rect x="100" y="58" width="70" height="6" rx="3" fill="#79c0ff" opacity=".6" /><rect x="176" y="58" width="50" height="6" rx="3" fill="#3b4a5c" />
        <rect x="110" y="72" width="40" height="6" rx="3" fill="#d2a8ff" opacity=".6" />
        <text x="90" y="92" fill="#ff7b72">while</text><rect x="122" y="86" width="70" height="6" rx="3" fill="#3b4a5c" />
        <g class="bug-line"><rect x="86" y="97" width="228" height="14" rx="3" class="bug-bg" /><rect x="100" y="101" width="100" height="6" rx="3" fill="#e6edf3" opacity=".7" />
          <text class="bug-tag" x="210" y="107" fill="#ff7b72" font-weight="700">⚠ never stops</text>
          <text class="fix-tag" x="210" y="107" fill="#7ee787" font-weight="700">✓ fixed</text></g>
        <rect x="100" y="120" width="80" height="6" rx="3" fill="#3b4a5c" />
        <rect x="90" y="134" width="60" height="6" rx="3" fill="#79c0ff" opacity=".6" /><rect x="156" y="134" width="70" height="6" rx="3" fill="#3b4a5c" />
        <rect x="90" y="148" width="110" height="6" rx="3" fill="#3b4a5c" />
        <rect x="90" y="162" width="40" height="6" rx="3" fill="#d2a8ff" opacity=".6" />
      </g>
      <rect class="scanner" x="80" y="34" width="240" height="10" fill="#16b4c4" opacity=".25" />
      <g class="theta"><rect x="262" y="140" width="70" height="26" rx="13" fill="#f28c28" /><text x="297" y="157" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" font-family="JetBrains Mono, monospace">Θ(n)</text></g>
    </svg>`,
};

/* ---------- Case 3: crane stack-transfer animation ---------- */
let hanoiTimer = null;

function stopCaseArt() {
  clearTimeout(hanoiTimer);
  hanoiTimer = null;
}

function startHanoi() {
  const disksG = document.getElementById("h-disks");
  if (!disksG) return;
  const trolley = document.getElementById("h-trolley");
  const cable = document.getElementById("h-cable");
  const counter = document.getElementById("h-count");
  const X = [80, 200, 320], GROUND = 190, H = 22, LIFT = 66, BEAM = 55;
  const widths = [96, 74, 52], colors = ["#d64545", "#2f8fd8", "#f28c28"];
  const n = widths.length;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let stacks, from = 0, to = 2;
  disksG.innerHTML = widths.map((w, i) => `
    <g class="h-disk h-move" data-i="${i}">
      <rect x="${-w / 2}" y="0" width="${w}" height="${H}" rx="2" fill="${colors[i]}" />
      <path d="${Array.from({ length: Math.floor(w / 8) - 1 }, (_, k) => `M${-w / 2 + 8 * (k + 1)} 3v${H - 6}`).join("")}" stroke="rgba(0,0,0,.22)" />
    </g>`).join("");
  const disks = [...disksG.children];

  const place = (el, x, y) => (el.style.transform = `translate(${x}px, ${y}px)`);
  const hookTo = (x, y) => {
    trolley.style.transform = `translateX(${x}px)`;
    cable.style.height = `${Math.max(4, y - BEAM)}px`;
  };

  function reset() {
    stacks = [[], [], []];
    for (let i = 0; i < n; i++) {
      stacks[from].push(i);
      place(disks[i], X[from], GROUND - H * (i + 1));
    }
    hookTo(X[from], LIFT);
    counter.textContent = `Move 0 / ${2 ** n - 1}`;
  }

  function solve(k, a, b, c, out) {
    if (k === 0) return;
    solve(k - 1, a, c, b, out);
    out.push([a, c]);
    solve(k - 1, b, a, c, out);
  }

  function run() {
    reset();
    const moves = [];
    solve(n, from, 3 - from - to, to, moves);
    let m = 0;
    const step = () => {
      if (m === moves.length) {
        [from, to] = [to, from];
        hanoiTimer = setTimeout(run, 2200);
        return;
      }
      const [a, b] = moves[m];
      const d = stacks[a].pop();
      const el = disks[d];
      const yFrom = GROUND - H * (stacks[a].length + 1);
      const yTo = GROUND - H * (stacks[b].length + 1);
      hookTo(X[a], yFrom);
      hanoiTimer = setTimeout(() => {
        place(el, X[a], LIFT); hookTo(X[a], LIFT);
        hanoiTimer = setTimeout(() => {
          place(el, X[b], LIFT); hookTo(X[b], LIFT);
          hanoiTimer = setTimeout(() => {
            place(el, X[b], yTo); hookTo(X[b], yTo);
            stacks[b].push(d);
            m++;
            counter.textContent = `Move ${m} / ${moves.length}`;
            hanoiTimer = setTimeout(step, 450);
          }, 520);
        }, 420);
      }, 380);
    };
    hanoiTimer = setTimeout(step, reduce ? 0 : 900);
  }

  if (reduce) { reset(); return; }
  run();
}

function startCaseArt(id) {
  stopCaseArt();
  if (id === 3) startHanoi();
}
