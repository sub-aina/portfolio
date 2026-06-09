function wavePath(yBase: number, amp: number, len: number, phase: number, cycles: number) {
  const pts: string[] = [];
  for (let x = 0; x <= len; x += 8) {
    const y = yBase + Math.sin((x / len) * Math.PI * cycles + phase) * amp;
    pts.push((x === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1));
  }
  return pts.join(" ");
}

function neural() {
  const W = 240, H = 260;
  const layers = [3, 4, 4, 2];
  const colX = layers.map((_, i) => 26 + (i * (W - 52)) / (layers.length - 1));
  const pos = layers.map((n, ci) => {
    const arr: { x: number; y: number }[] = [];
    const gap = (H - 60) / (n + 1);
    for (let i = 0; i < n; i++) arr.push({ x: colX[ci], y: 30 + gap * (i + 1) });
    return arr;
  });
  let s = `<svg viewBox="0 0 ${W} ${H}">`;
  s += `<g stroke="var(--ink)" stroke-width="1" opacity="0.42">`;
  for (let c = 0; c < pos.length - 1; c++) {
    pos[c].forEach((a) => {
      pos[c + 1].forEach((b) => {
        s += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>`;
      });
    });
  }
  s += `</g>`;
  pos.forEach((col, ci) => {
    col.forEach((p, i) => {
      const filled = ci % 2 === 0 ? i % 2 === 0 : i % 2 === 1;
      const r = ci === 0 || ci === pos.length - 1 ? 7 : 6;
      s += `<circle cx="${p.x}" cy="${p.y}" r="${r}" fill="${filled ? "var(--ink)" : "var(--card-1)"}" stroke="var(--ink)" stroke-width="1.6"/>`;
    });
  });
  s += `</svg>`;
  return s;
}

function git() {
  return `
    <svg viewBox="0 0 240 260">
      <g fill="none" stroke="var(--ink)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
        <line x1="92" y1="44" x2="92" y2="176"/>
        <path d="M92 84 C 150 92, 152 150, 110 168"/>
        <circle cx="92" cy="44" r="13" fill="var(--card-1)"/>
        <circle cx="158" cy="120" r="13" fill="var(--card-1)"/>
      </g>
      <g fill="none" stroke="var(--ink)" stroke-linecap="round">
        <circle cx="92" cy="184" r="40" fill="var(--card-2)"/>
        <circle cx="92" cy="184" r="40" stroke-width="7"/>
        <line x1="121" y1="213" x2="156" y2="248" stroke-width="9"/>
        <circle cx="92" cy="184" r="13" stroke-width="2.5" opacity="0.8"/>
        <line x1="92" y1="158" x2="92" y2="168" stroke-width="2.5" opacity="0.8"/>
        <line x1="92" y1="200" x2="92" y2="210" stroke-width="2.5" opacity="0.8"/>
        <line x1="66" y1="184" x2="76" y2="184" stroke-width="2.5" opacity="0.8"/>
        <line x1="108" y1="184" x2="118" y2="184" stroke-width="2.5" opacity="0.8"/>
      </g>
    </svg>`;
}

function radar() {
  const cx = 120, cy = 120;
  const rings = [
    { r: 112, w: 2, o: 0.26 },
    { r: 88, w: 2.4, o: 0.4 },
    { r: 62, w: 2.4, o: 0.55 },
    { r: 36, w: 2.6, o: 0.7 },
  ];
  let s = `<svg viewBox="0 0 240 240">`;
  s += `<g fill="none" stroke="var(--ink)">`;
  rings.forEach((g) => (s += `<circle cx="${cx}" cy="${cy}" r="${g.r}" stroke-width="${g.w}" opacity="${g.o}"/>`));
  s += `</g>`;
  const nodes: [number, number][] = [[58, 88], [150, 62], [225, 88], [312, 36]];
  s += `<g>`;
  nodes.forEach(([deg, r]) => {
    const a = (deg * Math.PI) / 180;
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
    s += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--ink)" stroke-width="1.4" opacity="0.45"/>`;
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="var(--card-1)" stroke="var(--ink)" stroke-width="3"/>`;
  });
  s += `</g>`;
  s += `<path d="M14 120 H78 l9 -30 l11 60 l10 -78 l9 48 l8 -16 H226" fill="none" stroke="var(--card-2)" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<path d="M14 120 H78 l9 -30 l11 60 l10 -78 l9 48 l8 -16 H226" fill="none" stroke="var(--ink)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `</svg>`;
  return s;
}

function terminal() {
  let s = `<svg viewBox="0 0 260 180">`;
  s += `<defs><filter id="gl" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.5" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter></defs>`;
  s += `<g filter="url(#gl)">`;
  s += `<path d="M44 56 L96 100 L44 144" fill="none" stroke="var(--ink)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<rect x="116" y="132" width="52" height="13" rx="1.5" fill="var(--ink)"/>`;
  const cx = 150, cy = 92;
  const arms: [number, number][] = [[196, 62], [214, 98], [188, 128], [150, 52]];
  s += `<g stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round">`;
  arms.forEach(([x, y]) => (s += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`));
  s += `</g>`;
  s += `<circle cx="${cx}" cy="${cy}" r="7" fill="var(--ink)"/>`;
  arms.forEach(([x, y], i) => (s += `<circle cx="${x}" cy="${y}" r="${i === 3 ? 4 : 5}" fill="${i % 2 ? "var(--card-1)" : "var(--ink)"}" stroke="var(--ink)" stroke-width="2.5"/>`));
  s += `</g></svg>`;
  return s;
}

function sudoku() {
  const m = 12, n = 9, cell = 24, W = m * 2 + n * cell;
  let s = `<svg viewBox="0 0 ${W} ${W}">`;
  s += `<defs><filter id="gl2" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="2.2" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter></defs>`;
  s += `<g stroke="var(--ink)" fill="none">`;
  for (let i = 0; i <= n; i++) {
    const p = m + i * cell;
    const bold = i % 3 === 0;
    const w = bold ? 2.6 : 0.9;
    const o = bold ? 0.85 : 0.4;
    s += `<line x1="${m}" y1="${p}" x2="${m + n * cell}" y2="${p}" stroke-width="${w}" opacity="${o}"/>`;
    s += `<line x1="${p}" y1="${m}" x2="${p}" y2="${m + n * cell}" stroke-width="${w}" opacity="${o}"/>`;
  }
  s += `</g>`;
  const clues: [number, number, string][] = [
    [0, 1, "one"], [0, 4, "zero"], [1, 2, "ring"], [1, 7, "one"], [2, 5, "cross"],
    [3, 0, "zero"], [3, 6, "one"], [4, 4, "ring"], [4, 8, "cross"], [5, 2, "one"],
    [6, 5, "zero"], [6, 1, "cross"], [7, 3, "one"], [7, 8, "ring"], [8, 6, "zero"], [2, 3, "one"],
  ];
  const cc = (i: number) => m + i * cell + cell / 2;
  s += `<g filter="url(#gl2)">`;
  clues.forEach(([r, c, t]) => {
    const x = cc(c), y = cc(r);
    if (t === "one") s += `<rect x="${x - 2}" y="${y - 8}" width="4" height="16" rx="1" fill="var(--ink)"/>`;
    else if (t === "zero") s += `<circle cx="${x}" cy="${y}" r="6.5" fill="none" stroke="var(--ink)" stroke-width="3"/>`;
    else if (t === "ring") s += `<circle cx="${x}" cy="${y}" r="6" fill="var(--ink)"/>`;
    else if (t === "cross")
      s += `<g stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round">
              <line x1="${x - 6}" y1="${y - 6}" x2="${x + 6}" y2="${y + 6}"/>
              <line x1="${x + 6}" y1="${y - 6}" x2="${x - 6}" y2="${y + 6}"/></g>`;
  });
  s += `</g></svg>`;
  return s;
}

function vinyl() {
  const cx = 100, cy = 110;
  let s = `<svg viewBox="0 0 256 220">`;
  s += `<g fill="none" stroke="var(--ink)">`;
  s += `<circle cx="${cx}" cy="${cy}" r="94" stroke-width="3"/>`;
  for (let r = 36; r <= 88; r += 5) s += `<circle cx="${cx}" cy="${cy}" r="${r}" stroke-width="0.9" opacity="0.32"/>`;
  s += `</g>`;
  s += `<circle cx="${cx}" cy="${cy}" r="30" fill="var(--card-2)" stroke="var(--ink)" stroke-width="2"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="19" fill="none" stroke="var(--ink)" stroke-width="1" stroke-dasharray="2 4" opacity="0.6"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="4.5" fill="var(--canvas)" stroke="var(--ink)" stroke-width="1.5"/>`;
  const dx = 190, rx = 36, ry = 11, top = 58, seg = 34, left = dx - rx, right = dx + rx, bottom = top + seg * 3;
  s += `<g fill="var(--card-1)" stroke="var(--ink)" stroke-width="2.6" stroke-linecap="round">`;
  s += `<path d="M${left} ${top} V${bottom} A ${rx} ${ry} 0 0 0 ${right} ${bottom} V${top} Z" fill="var(--card-2)" stroke="none"/>`;
  s += `<line x1="${left}" y1="${top}" x2="${left}" y2="${bottom}"/>`;
  s += `<line x1="${right}" y1="${top}" x2="${right}" y2="${bottom}"/>`;
  s += `<path d="M${left} ${bottom} A ${rx} ${ry} 0 0 0 ${right} ${bottom}" fill="none"/>`;
  s += `<path d="M${left} ${top + seg} A ${rx} ${ry} 0 0 0 ${right} ${top + seg}" fill="none"/>`;
  s += `<path d="M${left} ${top + seg * 2} A ${rx} ${ry} 0 0 0 ${right} ${top + seg * 2}" fill="none"/>`;
  s += `<ellipse cx="${dx}" cy="${top}" rx="${rx}" ry="${ry}" fill="var(--card-1)"/>`;
  s += `</g></svg>`;
  return s;
}

function pmWaves() {
  const d1 = wavePath(40, 9, 458, 0, 5);
  const d2 = wavePath(74, 9, 458, 0.6, 5);
  return {
    svg: `<svg viewBox="0 0 458 120" preserveAspectRatio="none">
      <path d="${d1}" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
      <path d="${d2}" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
    </svg>`,
    style: { top: "74px", left: "24px", right: "24px", height: "120px", opacity: 0.2 },
    over: false,
  };
}

function pmInspect() {
  return {
    svg: `<svg viewBox="0 0 300 300">
      <circle cx="150" cy="150" r="118" fill="none" stroke="currentColor" stroke-width="3"/>
      <circle cx="150" cy="150" r="96" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="30" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="150" y1="20" x2="150" y2="60" stroke="currentColor" stroke-width="2"/>
      <line x1="150" y1="240" x2="150" y2="280" stroke="currentColor" stroke-width="2"/>
      <line x1="20" y1="150" x2="60" y2="150" stroke="currentColor" stroke-width="2"/>
      <line x1="240" y1="150" x2="280" y2="150" stroke="currentColor" stroke-width="2"/>
      <path id="pmArc" d="M150 150 m -75 0 a 75 75 0 1 1 150 0" fill="none"/>
      <text font-family="'JetBrains Mono',monospace" font-size="19" font-weight="700" letter-spacing="5" fill="currentColor">
        <textPath href="#pmArc" startOffset="4%">· INSPECTED · APPROVED</textPath>
      </text>
    </svg>`,
    style: { top: "50%", left: "50%", width: "300px", height: "300px", transform: "translate(-50%,-46%) rotate(-13deg)", opacity: 0.22 },
    over: true,
  };
}

function pmRadio() {
  const rows: [number, number][] = [[96, 0], [200, 0.7], [300, 1.4], [404, 2.1], [508, 2.8]];
  let paths = "";
  rows.forEach(([y, ph]) => (paths += `<path d="${wavePath(y, 15, 458, ph, 6)}" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>`));
  return {
    svg: `<svg viewBox="0 0 458 600" preserveAspectRatio="none">${paths}</svg>`,
    style: { inset: "0", transform: "rotate(-9deg) scale(1.18)", opacity: 0.16 },
    over: false,
  };
}

function pmStream() {
  let s = "";
  const rows = 10;
  for (let i = 0; i < rows; i++) {
    const y = 40 + i * 26;
    let x = 10 + ((i * 37) % 60);
    while (x < 448) {
      const w = 14 + ((i * 53 + x) % 5) * 16;
      s += `<rect x="${x}" y="${y}" width="${Math.min(w, 448 - x)}" height="7" fill="currentColor"/>`;
      x += w + 10 + ((i * 29 + x) % 4) * 10;
    }
  }
  return {
    svg: `<svg viewBox="0 0 458 600" preserveAspectRatio="none">${s}</svg>`,
    style: { inset: "0", opacity: 0.2 },
    over: false,
  };
}

function pmTarget() {
  return {
    svg: `<svg viewBox="0 0 200 200">
      <circle cx="100" cy="100" r="82" fill="none" stroke="currentColor" stroke-width="3"/>
      <circle cx="100" cy="100" r="64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 5"/>
      <circle cx="100" cy="100" r="22" fill="none" stroke="currentColor" stroke-width="2.5"/>
      <line x1="100" y1="8" x2="100" y2="40" stroke="currentColor" stroke-width="2.5"/>
      <line x1="100" y1="160" x2="100" y2="192" stroke="currentColor" stroke-width="2.5"/>
      <line x1="8" y1="100" x2="40" y2="100" stroke="currentColor" stroke-width="2.5"/>
      <line x1="160" y1="100" x2="192" y2="100" stroke="currentColor" stroke-width="2.5"/>
      <path id="pmArcT" d="M100 100 m -52 0 a 52 52 0 1 1 104 0" fill="none"/>
      <text font-family="'JetBrains Mono',monospace" font-size="13" font-weight="700" letter-spacing="3" fill="currentColor">
        <textPath href="#pmArcT" startOffset="3%">· VERIFIED · SOLVED ·</textPath>
      </text>
    </svg>`,
    style: { top: "38px", right: "24px", width: "170px", height: "170px", transform: "rotate(-16deg)", opacity: 0.2 },
    over: true,
  };
}

function pmVinyl() {
  return {
    svg: `<svg viewBox="0 0 340 340">
      <circle cx="170" cy="170" r="150" fill="none" stroke="currentColor" stroke-width="3"/>
      <circle cx="170" cy="170" r="132" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <path id="pmArcTop" d="M170 170 m -118 0 a 118 118 0 0 1 236 0" fill="none"/>
      <path id="pmArcBot" d="M170 170 m 118 0 a 118 118 0 0 1 -236 0" fill="none"/>
      <text font-family="'JetBrains Mono',monospace" font-size="16" font-weight="700" letter-spacing="6" fill="currentColor">
        <textPath href="#pmArcTop" startOffset="6%">· SIDE A · 33⅓ · STEREO ·</textPath>
      </text>
      <text font-family="'JetBrains Mono',monospace" font-size="16" font-weight="700" letter-spacing="6" fill="currentColor">
        <textPath href="#pmArcBot" startOffset="6%">· LONG PLAY · HI-FI ·</textPath>
      </text>
    </svg>`,
    style: { top: "50%", left: "50%", width: "340px", height: "340px", transform: "translate(-50%,-48%) rotate(-11deg)", opacity: 0.2 },
    over: true,
  };
}

function extract() {
  const W = 240, H = 260;
  const wavy = (x0: number, x1: number, y: number, amp: number) => {
    let d = "M" + x0 + " " + y.toFixed(1);
    for (let x = x0 + 4; x <= x1; x += 5) {
      const yy = y + Math.sin((x - x0) / 6) * amp;
      d += " L" + x + " " + yy.toFixed(1);
    }
    return d;
  };
  let s = `<svg viewBox="0 0 ${W} ${H}">`;

  // --- source document (unstructured text) ---
  const dx = 14, dy = 42, dw = 82, dh = 176, fold = 22;
  s += `<path d="M${dx} ${dy} H${dx + dw - fold} L${dx + dw} ${dy + fold} V${dy + dh} H${dx} Z" fill="var(--card-1)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>`;
  s += `<path d="M${dx + dw - fold} ${dy} V${dy + fold} H${dx + dw}" fill="var(--card-2)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>`;
  s += `<g stroke="var(--ink)" stroke-width="2.3" stroke-linecap="round" fill="none" opacity="0.6">`;
  const ys = [dy + 30, dy + 46, dy + 62, dy + 84, dy + 100, dy + 116, dy + 138, dy + 154];
  ys.forEach((y, i) => {
    const x1 = dx + dw - 12 - (i % 3) * 10;
    s += `<path d="${wavy(dx + 12, x1, y, 1.6)}"/>`;
  });
  s += `</g>`;

  // --- extraction arrow ---
  const ax = dx + dw + 4, ay = 130;
  s += `<g stroke="var(--ink)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none">`;
  s += `<line x1="${ax + 2}" y1="${ay}" x2="${ax + 28}" y2="${ay}"/>`;
  s += `<path d="M${ax + 20} ${ay - 8} L${ax + 30} ${ay} L${ax + 20} ${ay + 8}"/>`;
  s += `</g>`;
  // tiny AI sparks above the arrow
  s += `<g fill="var(--ink)" opacity="0.85">`;
  s += `<path d="M${ax + 12} ${ay - 26} l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 Z"/>`;
  s += `</g>`;

  // --- structured profile (JSON) ---
  const px = 140, py = 40, pw = 86, ph = 180;
  s += `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="4" fill="var(--card-1)" stroke="var(--ink)" stroke-width="3"/>`;
  // header: avatar + name + title bars
  s += `<circle cx="${px + 18}" cy="${py + 24}" r="12" fill="var(--card-2)" stroke="var(--ink)" stroke-width="2.4"/>`;
  s += `<rect x="${px + 36}" y="${py + 15}" width="34" height="6" rx="3" fill="var(--ink)"/>`;
  s += `<rect x="${px + 36}" y="${py + 27}" width="24" height="5" rx="2.5" fill="var(--ink)" opacity="0.45"/>`;
  s += `<line x1="${px + 12}" y1="${py + 46}" x2="${px + pw - 12}" y2="${py + 46}" stroke="var(--ink)" stroke-width="1.6" opacity="0.4"/>`;
  // structured field rows: key + value
  const rows = 4, ry0 = py + 62, rgap = 27;
  for (let i = 0; i < rows; i++) {
    const ry = ry0 + i * rgap;
    s += `<rect x="${px + 12}" y="${ry}" width="7" height="7" rx="1.5" fill="var(--card-2)" stroke="var(--ink)" stroke-width="2"/>`;
    s += `<rect x="${px + 25}" y="${ry + 1}" width="14" height="5" rx="2.5" fill="var(--ink)" opacity="0.4"/>`;
    s += `<rect x="${px + 43}" y="${ry}" width="${30 - (i % 2) * 8}" height="7" rx="3.5" fill="var(--ink)"/>`;
  }
  s += `</svg>`;
  return s;
}

export interface Postmark {
  svg: string;
  style: Record<string, string | number>;
  over: boolean;
}

export const STAMP_MOTIFS = { extract, git, radar, terminal, sudoku, vinyl };
export const STAMP_POSTMARKS = { pmWaves, pmInspect, pmRadio, pmStream, pmTarget, pmVinyl };
