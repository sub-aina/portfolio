import { useRef, useEffect, useState, useCallback } from "react";

const CURSOR = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='22'%3E%3Cpolygon points='0,0 0,18 5,13 8,22 11,21 8,12 14,12' fill='white' stroke='black' stroke-width='1.2'/%3E%3C/svg%3E") 0 0, auto`;
const NAVY = "#1a3a6e";
const mono  = { fontFamily: "'Share Tech Mono', monospace" } as React.CSSProperties;
const pixel = { fontFamily: "'Press Start 2P', monospace"  } as React.CSSProperties;

const LANGUAGES = [
  { name: "JavaScript (ES6+)", ticks: 5 },
  { name: "Python",            ticks: 4 },
  { name: "C / C++",           ticks: 3 },
  { name: "HTML5 / CSS3",      ticks: 5 },
  { name: "SQL",               ticks: 4 },
  { name: "Assembly",          ticks: 2 },
];

const COURSES = [
  "DSA","OOP","DB Systems","OS","Comp. Arch","Networks",
  "Web Eng.","ML","SE","Mobile Apps","AI","HCI",
];

const SKILLS = [
  {
    label: "Frameworks",
    chips: [
      { text:"React.js",   bg:"#1a1a2e", fg:"#61dafb" },
      { text:"Next.js",    bg:"#000",    fg:"#fff" },
      { text:"Node.js",    bg:"#3c873a", fg:"#fff" },
      { text:"Express.js", bg:"#353535", fg:"#fff" },
      { text:"FastAPI",    bg:"#009688", fg:"#fff" },
      { text:"Tailwind",   bg:"#06b6d4", fg:"#fff" },
      { text:"Socket.io",  bg:"#2f2f2f", fg:"#fff" },
      { text:"LangChain",  bg:"#3b4c8c", fg:"#fff" },
    ],
  },
  {
    label: "AI / ML",
    chips: [
      { text:"RAG Pipelines", bg:"#4f2d7f", fg:"#e9d5ff" },
      { text:"Hugging Face",  bg:"#4f2d7f", fg:"#e9d5ff" },
      { text:"BART NLP",      bg:"#4f2d7f", fg:"#e9d5ff" },
      { text:"AI APIs",       bg:"#4f2d7f", fg:"#e9d5ff" },
    ],
  },
  {
    label: "Databases",
    chips: [
      { text:"MongoDB",    bg:"#4db33d", fg:"#fff" },
      { text:"PostgreSQL", bg:"#336791", fg:"#fff" },
      { text:"SQL Server", bg:"#cc2927", fg:"#fff" },
      { text:"ChromaDB",   bg:"#6b21a8", fg:"#e9d5ff" },
    ],
  },
  {
    label: "DevOps & Tools",
    chips: [
      { text:"Docker",     bg:"#2496ed", fg:"#fff" },
      { text:"GH Actions", bg:"#24292e", fg:"#fff" },
      { text:"Vercel",     bg:"#000",    fg:"#fff" },
      { text:"Render",     bg:"#2f4858", fg:"#fff" },
      { text:"Git",        bg:"#f05033", fg:"#fff" },
      { text:"REST APIs",  bg:"#2a2a2a", fg:"#fff" },
      { text:"JWT",        bg:"#1a3a6e", fg:"#fff" },
      { text:"WebSockets", bg:"#1a3a6e", fg:"#fff" },
    ],
  },
];

/* ── pixel flower SVG — 5 colour variants ── */
function PixelFlower({ color = "#ff6eb4", cx = 0, cy = 0, size = 1 }: {
  color?: string; cx?: number; cy?: number; size?: number;
}) {
  const s = size;
  // petals N S E W + centre, all pixel rectangles
  return (
    <g transform={`translate(${cx},${cy}) scale(${s})`}>
      {/* stem */}
      <rect x="-1" y="10" width="2" height="8" fill="#3aaa3a"/>
      {/* leaf */}
      <rect x="-4" y="14" width="4" height="2" fill="#3aaa3a"/>
      {/* petals */}
      <rect x="-2" y="-10" width="4" height="5" fill={color}/>   {/* top */}
      <rect x="-2" y="5"   width="4" height="5" fill={color}/>   {/* bottom */}
      <rect x="-10" y="-2" width="5" height="4" fill={color}/>   {/* left */}
      <rect x="5"   y="-2" width="5" height="4" fill={color}/>   {/* right */}
      {/* diagonals */}
      <rect x="-8"  y="-8"  width="4" height="4" fill={color}/>
      <rect x="4"   y="-8"  width="4" height="4" fill={color}/>
      <rect x="-8"  y="4"   width="4" height="4" fill={color}/>
      <rect x="4"   y="4"   width="4" height="4" fill={color}/>
      {/* centre */}
      <rect x="-3" y="-3" width="6" height="6" fill="#ffe040"/>
      {/* centre dot */}
      <rect x="-1" y="-1" width="2" height="2" fill="#ff9900"/>
    </g>
  );
}

/* bunch of flowers for the whitespace area */
function FlowerPatch() {
  const flowers = [
    { cx: 40,  cy: 28, color:"#ff6eb4", size:1.1 },
    { cx: 100, cy: 22, color:"#ff4444", size:0.9 },
    { cx: 160, cy: 30, color:"#a855f7", size:1.0 },
    { cx: 220, cy: 20, color:"#ff6eb4", size:1.2 },
    { cx: 275, cy: 28, color:"#22d3ee", size:0.85},
    { cx: 330, cy: 22, color:"#ff4444", size:1.0 },
    { cx: 385, cy: 30, color:"#a855f7", size:1.1 },
    { cx: 440, cy: 24, color:"#ffbb00", size:0.9 },
    { cx: 495, cy: 28, color:"#ff6eb4", size:1.0 },
    { cx: 550, cy: 20, color:"#22d3ee", size:1.1 },
    { cx: 605, cy: 28, color:"#ff4444", size:0.85},
    { cx: 660, cy: 22, color:"#a855f7", size:1.0 },
    { cx: 715, cy: 30, color:"#ffbb00", size:1.1 },
    { cx: 760, cy: 20, color:"#ff6eb4", size:0.9 },
  ];
  return (
    <svg
      width="100%" height="60"
      viewBox="0 0 800 60"
      preserveAspectRatio="xMidYMid meet"
      style={{ display:"block", imageRendering:"pixelated", overflow:"visible" }}
    >
      {flowers.map((f,i) => (
        <PixelFlower key={i} {...f}/>
      ))}
    </svg>
  );
}

function Ticks({ n, max = 5 }: { n: number; max?: number }) {
  return (
    <div style={{ display:"flex", gap:3 }}>
      {Array.from({ length: max }).map((_,i) => (
        <div key={i} style={{ width:11, height:11, border:`2px solid ${NAVY}`, background: i < n ? NAVY : "#b8cfe0" }}/>
      ))}
    </div>
  );
}

function Dots({ size = 12 }: { size?: number }) {
  return (
    <div style={{ display:"flex", gap:6 }}>
      {["#ff5f57","#ffbd2e","#28c840"].map(c => (
        <div key={c} style={{ width:size, height:size, borderRadius:"50%", background:c, border:"1.5px solid rgba(0,0,0,0.22)" }}/>
      ))}
    </div>
  );
}

function PanelHead({ label }: { label: string }) {
  return (
    <div style={{ ...pixel, fontSize:10, color:NAVY, letterSpacing:"0.12em", borderBottom:`2.5px solid ${NAVY}`, paddingBottom:6, marginBottom:10 }}>
      {label}
    </div>
  );
}

function PixelAvatar() {
  return (
    <svg width="64" height="72" viewBox="0 0 48 56" style={{ imageRendering:"pixelated" }}>
      {/* hair back */}
      <rect x="8"  y="1"  width="32" height="4"  fill="#3a1a1a"/>
      <rect x="6"  y="5"  width="36" height="6"  fill="#3a1a1a"/>
      <rect x="4"  y="10" width="8"  height="24" fill="#3a1a1a"/>
      <rect x="36" y="10" width="8"  height="24" fill="#3a1a1a"/>
      {/* hair sides longer */}
      <rect x="4"  y="30" width="6"  height="10" fill="#3a1a1a"/>
      <rect x="38" y="30" width="6"  height="10" fill="#3a1a1a"/>
      {/* face */}
      <rect x="12" y="10" width="24" height="22" fill="#ffe0bd"/>
      {/* eyes */}
      <rect x="16" y="16" width="5"  height="4"  fill="#fff"/>
      <rect x="27" y="16" width="5"  height="4"  fill="#fff"/>
      <rect x="17" y="17" width="3"  height="3"  fill="#1a1a1a"/>
      <rect x="28" y="17" width="3"  height="3"  fill="#1a1a1a"/>
      {/* blush */}
      <rect x="13" y="22" width="3"  height="2"  fill="#ffb3c6" opacity="0.6"/>
      <rect x="32" y="22" width="3"  height="2"  fill="#ffb3c6" opacity="0.6"/>
      {/* mouth */}
      <rect x="21" y="26" width="6"  height="2"  fill="#c06060"/>
      {/* neck */}
      <rect x="20" y="32" width="8"  height="4"  fill="#ffe0bd"/>
      {/* top */}
      <rect x="10" y="36" width="28" height="8"  fill="#ff6eb4"/>
      <rect x="6"  y="36" width="4"  height="10" fill="#ff6eb4"/>
      <rect x="38" y="36" width="4"  height="10" fill="#ff6eb4"/>
      {/* skirt */}
      <rect x="8"  y="44" width="32" height="6"  fill="#3a2470"/>
      <rect x="6"  y="48" width="36" height="4"  fill="#3a2470"/>
      {/* legs */}
      <rect x="16" y="52" width="6"  height="4"  fill="#ffe0bd"/>
      <rect x="26" y="52" width="6"  height="4"  fill="#ffe0bd"/>
      {/* shoes */}
      <rect x="14" y="52" width="10" height="4"  fill="#1a1a1a"/>
      <rect x="24" y="52" width="10" height="4"  fill="#1a1a1a"/>
      {/* hair bow */}
      <rect x="8"  y="8"  width="4"  height="3"  fill="#ff6eb4"/>
      <rect x="10" y="7"  width="2"  height="2"  fill="#ff6eb4"/>
    </svg>
  );
}

function AboutModal() {
  const modalRef  = useRef<HTMLDivElement>(null);
  const parentRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x:0, y:0 });
  const drag = useRef<{ mx:number; my:number; ox:number; oy:number } | null>(null);

  const onDown = useCallback((e: React.MouseEvent) => {
    drag.current = { mx:e.clientX, my:e.clientY, ox:offset.x, oy:offset.y };
    e.preventDefault();
  }, [offset]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!drag.current || !parentRef.current || !modalRef.current) return;
      const dx = e.clientX - drag.current.mx;
      const dy = e.clientY - drag.current.my;
      const p  = parentRef.current.getBoundingClientRect();
      const m  = modalRef.current.getBoundingClientRect();
      setOffset({
        x: Math.max(-(p.width  - m.width),  Math.min(p.width  - m.width,  drag.current.ox + dx)),
        y: Math.max(-(p.height / 2),        Math.min(p.height / 2,        drag.current.oy + dy)),
      });
    };
    const onUp = () => { drag.current = null; };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup",   onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup",   onUp);
    };
  }, []);

  return (
    <div ref={parentRef} style={{ flex:1, minWidth:0, position:"relative" }}>
      <div
        ref={modalRef}
        onMouseDown={onDown}
        style={{
          position:"relative",
          transform:`translate(${offset.x}px,${offset.y}px)`,
          background:"#2255aa",
          border:`3px solid ${NAVY}`,
          boxShadow:"5px 5px 0 #0d2244",
          cursor: drag.current ? "grabbing" : "grab",
          userSelect:"none",
          zIndex:20,
          width:"100%",
        }}
      >
        <div style={{ background:NAVY, display:"flex", alignItems:"center", padding:"5px 10px", gap:6 }}>
          <Dots size={10}/>
          <span style={{ ...pixel, color:"#fff", fontSize:10, letterSpacing:"0.18em", marginLeft:6 }}>
            WWW.ABOUT.ME
          </span>
        </div>
        <div style={{ display:"flex", gap:14, padding:"12px 14px" }}>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ ...pixel, color:"#fff", fontSize:13, lineHeight:1.65, marginBottom:8, letterSpacing:"0.06em" }}>
              SUBAINA<br/>MUNIB
            </div>
            <div style={{ ...mono, color:"#acd4ff", fontSize:12, marginBottom:10, lineHeight:1.85 }}>
              ✉&nbsp; subainamonib3@gmail.com<br/>
              ☎&nbsp; 03180404516<br/>
              ⬡&nbsp; subaina.surge.sh
            </div>
            <div style={{ ...mono, color:"#ddeeff", fontSize:12, lineHeight:1.8 }}>
              From crafting responsive React interfaces to building robust backend systems with Node.js
              and FastAPI, I love working across the entire stack. Whether it's WebSocket connections
              for real-time chat, integrating local AI with Ollama, or collaborative platforms with
              MongoDB and Socket.io — I create interactive digital experiences that push boundaries.
            </div>
          </div>
          <div style={{ width:72, flexShrink:0, display:"flex", flexDirection:"column", alignItems:"center", paddingTop:2 }}>
            <PixelAvatar/>
            <div style={{ ...mono, color:"#acd4ff", fontSize:9, marginTop:4, textAlign:"center" }}>◈ PIXEL ME</div>
          </div>
        </div>
      </div>
      <div style={{ ...mono, fontSize:10, color:"#667", letterSpacing:"0.08em", marginTop:5 }}>
        ↑ DRAG THE ABOUT.ME WINDOW
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════ MAIN ══════════════════════════════════════════ */
export default function SubainaResume() {
  const inkRef = useRef<HTMLDivElement>(null);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const ink = inkRef.current;
    if (!ink) { setShowContent(true); return; }
    const wrap = ink.querySelector(".wrap") as HTMLElement;
    if (!wrap) { setShowContent(true); return; }

    ink.style.setProperty("--ix", "50%");
    ink.style.setProperty("--iy", "50%");
    ink.classList.add("on");
    wrap.style.transition = "none";
    wrap.style.transform = "scale(13)";

    void ink.offsetWidth;

    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        wrap.style.transition = "transform 1.05s cubic-bezier(.5,0,.15,1)";
        wrap.style.transform = "scale(0)";
      })
    );

    const timer = setTimeout(() => {
      ink.classList.remove("on");
      setShowContent(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Press+Start+2P&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        html, body { width:100%; height:100%; overflow:hidden; }
        .ab-ink { position:fixed; inset:0; z-index:9999; pointer-events:none; }
        .ab-ink.on { pointer-events:auto; }
        .ab-ink .wrap { position:absolute; left:var(--ix,50%); top:var(--iy,50%); width:200vw; height:200vh; margin-left:-100vw; margin-top:-100vh; transform:scale(0); }
        .ab-ink .b { width:100%; height:100%; border-radius:50%; background:#ffb3c6; filter:url(#goo); }
        @keyframes blobmorph { 0%,100%{border-radius:50%} 33%{border-radius:40% 60% 55% 45%} 66%{border-radius:60% 40% 45% 55%} }
        @keyframes blobspin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
      `}</style>

      {/* ink transition */}
      <div className="ab-ink" ref={inkRef}>
        <div className="wrap">
          <div className="b" />
        </div>
      </div>
      <svg width="0" height="0" style={{ position:"absolute" }}>
        <filter id="goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="b"/>
          <feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -8"/>
        </filter>
      </svg>

      {showContent && (

      <div style={{
        width:"100vw", height:"100vh",
        background:"linear-gradient(180deg,#87ceeb 0%,#87ceeb 62%,#5aaa5a 62%,#3e8a3e 100%)",
        display:"flex", alignItems:"center", justifyContent:"center",
        cursor:CURSOR, overflow:"hidden", position:"relative", ...mono,
      }}>
        {/* clouds */}
        {[
          { top:"6%",  left:"4%",  w:100, h:34 },
          { top:"12%", left:"25%", w:130, h:42 },
          { top:"5%",  left:"65%", w:90,  h:30 },
          { top:"18%", left:"80%", w:110, h:36 },
        ].map((c,i) => (
          <div key={i} style={{
            position:"absolute", top:c.top, left:c.left, width:c.w, height:c.h,
            background:"rgba(255,255,255,0.88)", borderRadius:50,
            boxShadow:"0 0 0 10px rgba(255,255,255,0.4)", pointerEvents:"none",
          }}/>
        ))}

        {/* ═══════════════ MASTER WINDOW ═══════════════ */}
        <div style={{
          width:"calc(100vw - 48px)", maxWidth:1400,
          height:"calc(100vh - 32px)",
          display:"flex", flexDirection:"column",
          border:`4px solid ${NAVY}`,
          background:"#dce8f5",
          boxShadow:"6px 6px 0 #0d2244",
          overflow:"hidden",
        }}>

          {/* title bar */}
          <div style={{
            flexShrink:0, background:"#fff", borderBottom:`3px solid ${NAVY}`,
            display:"flex", alignItems:"center", padding:"7px 16px", position:"relative",
          }}>
            <Dots size={14}/>
            <div style={{ ...pixel, position:"absolute", left:"50%", transform:"translateX(-50%)", fontSize:12, color:NAVY, letterSpacing:"0.3em" }}>
              MY&nbsp;&nbsp;RESUME
            </div>
          </div>

          {/* canvas */}
          <div style={{
            flex:1, minHeight:0, padding:12,
            display:"flex", flexDirection:"column", gap:10,
            overflow:"hidden",
          }}>

            {/* ROW 1 — socials + about.me */}
            <div style={{ flexShrink:0, display:"flex", gap:12, alignItems:"stretch" }}>
              <div style={{ width:190, flexShrink:0, display:"flex", flexDirection:"column", justifyContent:"center", gap:10 }}>
                {[
                  { badge:"GH", text:"github.com/sub-aina",          href:"https://github.com/sub-aina" },
                  { badge:"in", text:"linkedin.com/in/subaina-munib", href:"https://linkedin.com/in/subaina-munib" },
                  { badge:"⬡",  text:"subaina.surge.sh",              href:"https://subaina.surge.sh" },
                ].map(s => (
                  <a key={s.badge} href={s.href} target="_blank" rel="noreferrer"
                    style={{ display:"flex", alignItems:"flex-start", gap:7, textDecoration:"none", color:NAVY, fontSize:12, wordBreak:"break-all", lineHeight:1.5, ...mono }}>
                    <span style={{ background:NAVY, color:"#fff", fontSize:9, padding:"2px 5px", flexShrink:0, fontWeight:700, marginTop:1 }}>{s.badge}</span>
                    {s.text}
                  </a>
                ))}
              </div>
              <AboutModal/>
            </div>

            {/* ROW 2 — languages | education */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, flexShrink:0 }}>

              <div style={{ background:"#fff", border:`2.5px solid ${NAVY}`, padding:"10px 12px" }}>
                <PanelHead label="LANGUAGES"/>
                <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                  {LANGUAGES.map(l => (
                    <div key={l.name} style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                      <span style={{ ...mono, fontSize:13, color:NAVY, fontWeight:700 }}>{l.name}</span>
                      <Ticks n={l.ticks}/>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ background:"#fff", border:`2.5px solid ${NAVY}`, padding:"10px 12px" }}>
                <PanelHead label="EDUCATION"/>
                <div style={{ ...mono, fontSize:12, color:"#555", marginBottom:8 }}>B.S. Computer Science — FAST NUCES, Lahore</div>
                <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:14 }}>
                  <span style={{ ...mono, fontSize:10, color:"#888" }}>Aug 2023</span>
                  <div style={{ flex:1, height:4, background:NAVY, position:"relative" }}>
                    <div style={{ position:"absolute", left:"55%", top:-5, width:12, height:12, background:"#ffbd2e", border:`2.5px solid ${NAVY}`, borderRadius:"50%" }}/>
                    <div style={{ ...mono, position:"absolute", left:"55%", top:8, fontSize:9, color:NAVY, whiteSpace:"nowrap" }}>NOW</div>
                  </div>
                  <span style={{ ...mono, fontSize:10, color:"#888" }}>Jul 2027</span>
                </div>
                <div style={{ ...mono, fontSize:10, color:NAVY, fontWeight:700, marginBottom:6, letterSpacing:"0.06em" }}>COURSEWORK</div>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:4 }}>
                  {COURSES.map(c => (
                    <div key={c} style={{ background:"#dce8f5", border:`1.5px solid ${NAVY}`, padding:"4px 3px", ...mono, fontSize:10, color:NAVY, fontWeight:700, textAlign:"center" }}>{c}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* ROW 3 — skills (full width, flex so flowers fill the leftover space) */}
            <div style={{
              flex:1, minHeight:0,
              background:"#fff", border:`2.5px solid ${NAVY}`,
              padding:"10px 12px",
              display:"flex", flexDirection:"column",
              overflow:"hidden",
            }}>
              <PanelHead label="SKILLS"/>

              {/* chips in 4 columns */}
              <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, flexShrink:0 }}>
                {SKILLS.map(g => (
                  <div key={g.label}>
                    <div style={{ ...mono, fontSize:11, color:NAVY, fontWeight:700, letterSpacing:"0.07em", marginBottom:6 }}>▸ {g.label}</div>
                    <div style={{ display:"flex", flexWrap:"wrap", gap:4 }}>
                      {g.chips.map(chip => (
                        <div key={chip.text} style={{
                          background:chip.bg, color:chip.fg,
                          border:`2px solid ${NAVY}`, padding:"3px 9px",
                          ...mono, fontSize:11, fontWeight:700,
                        }}>
                          {chip.text}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* ✿ flower patch fills the remaining whitespace */}
              <div style={{ flex:1, minHeight:0, display:"flex", alignItems:"flex-end", paddingBottom:4 }}>
                <FlowerPatch/>
              </div>
            </div>

            {/* status bar */}
            <div style={{
              flexShrink:0, background:NAVY, color:"#acd4ff",
              ...mono, fontSize:11, padding:"4px 12px",
              display:"flex", justifyContent:"space-between", letterSpacing:"0.1em",
            }}>
              <span>SUBAINA MUNIB — FULL STACK DEVELOPER · LAHORE, PK</span>
              <span>■ OPEN TO WORK &nbsp; v2.0.27</span>
            </div>

          </div>
        </div>
      </div>
      )}
    </>
  );
}