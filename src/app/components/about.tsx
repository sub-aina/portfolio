import { useRef, useEffect, useState, useCallback, React } from "react";
import { useNavigate } from "react-router";
import Cursor from "./Cursor";

const NAVY = "#1a3a6e";
const mono  = { fontFamily: "'Share Tech Mono', monospace" } as React.CSSProperties;
const pixel = { fontFamily: "'Press Start 2P', monospace"  } as React.CSSProperties;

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
      { text:"PostgreSQL", bg:"#336791", fg:"#fff" },
      { text:"MongoDB",    bg:"#4db33d", fg:"#fff" },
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

function PixelFlower({ color = "#ff6eb4", cx = 0, cy = 0, size = 1 }: {
  color?: string; cx?: number; cy?: number; size?: number;
}) {
  return (
    <g transform={`translate(${cx},${cy}) scale(${size})`}>
      <rect x="-1" y="10"  width="2" height="8"  fill="#3aaa3a"/>
      <rect x="-4" y="14"  width="4" height="2"  fill="#3aaa3a"/>
      <rect x="-2" y="-10" width="4" height="5"  fill={color}/>
      <rect x="-2" y="5"   width="4" height="5"  fill={color}/>
      <rect x="-10" y="-2" width="5" height="4"  fill={color}/>
      <rect x="5"   y="-2" width="5" height="4"  fill={color}/>
      <rect x="-8"  y="-8" width="4" height="4"  fill={color}/>
      <rect x="4"   y="-8" width="4" height="4"  fill={color}/>
      <rect x="-8"  y="4"  width="4" height="4"  fill={color}/>
      <rect x="4"   y="4"  width="4" height="4"  fill={color}/>
      <rect x="-3"  y="-3" width="6" height="6"  fill="#ffe040"/>
      <rect x="-1"  y="-1" width="2" height="2"  fill="#ff9900"/>
    </g>
  );
}

function FlowerPatch() {
  const flowers = [
    { cx:40,  cy:28, color:"#ff6eb4", size:1.1 },
    { cx:100, cy:22, color:"#ff4444", size:0.9 },
    { cx:160, cy:30, color:"#a855f7", size:1.0 },
    { cx:220, cy:20, color:"#ff6eb4", size:1.2 },
    { cx:275, cy:28, color:"#22d3ee", size:0.85},
    { cx:330, cy:22, color:"#ff4444", size:1.0 },
    { cx:385, cy:30, color:"#a855f7", size:1.1 },
    { cx:440, cy:24, color:"#ffbb00", size:0.9 },
    { cx:495, cy:28, color:"#ff6eb4", size:1.0 },
    { cx:550, cy:20, color:"#22d3ee", size:1.1 },
    { cx:605, cy:28, color:"#ff4444", size:0.85},
    { cx:660, cy:22, color:"#a855f7", size:1.0 },
    { cx:715, cy:30, color:"#ffbb00", size:1.1 },
    { cx:760, cy:20, color:"#ff6eb4", size:0.9 },
  ];
  return (
    <svg width="100%" height="60" viewBox="0 0 800 60" preserveAspectRatio="xMidYMid meet"
      style={{ display:"block", imageRendering:"pixelated", overflow:"visible" }}>
      {flowers.map((f,i) => <PixelFlower key={i} {...f}/>)}
    </svg>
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
    <div style={{ ...pixel, fontSize:11, color:NAVY, letterSpacing:"0.10em", borderBottom:`2.5px solid ${NAVY}`, paddingBottom:7, marginBottom:12 }}>
      {label}
    </div>
  );
}

function PixelAvatar() {
  return (
    <svg width="56" height="64" viewBox="0 0 48 56" style={{ imageRendering:"pixelated" }}>
      <rect x="8"  y="1"  width="32" height="4"  fill="#3a1a1a"/>
      <rect x="6"  y="5"  width="36" height="6"  fill="#3a1a1a"/>
      <rect x="4"  y="10" width="8"  height="24" fill="#3a1a1a"/>
      <rect x="36" y="10" width="8"  height="24" fill="#3a1a1a"/>
      <rect x="4"  y="30" width="6"  height="10" fill="#3a1a1a"/>
      <rect x="38" y="30" width="6"  height="10" fill="#3a1a1a"/>
      <rect x="12" y="10" width="24" height="22" fill="#ffe0bd"/>
      <rect x="16" y="16" width="5"  height="4"  fill="#fff"/>
      <rect x="27" y="16" width="5"  height="4"  fill="#fff"/>
      <rect x="17" y="17" width="3"  height="3"  fill="#1a1a1a"/>
      <rect x="28" y="17" width="3"  height="3"  fill="#1a1a1a"/>
      <rect x="13" y="22" width="3"  height="2"  fill="#ffb3c6" opacity="0.6"/>
      <rect x="32" y="22" width="3"  height="2"  fill="#ffb3c6" opacity="0.6"/>
      <rect x="21" y="26" width="6"  height="2"  fill="#c06060"/>
      <rect x="20" y="32" width="8"  height="4"  fill="#ffe0bd"/>
      <rect x="10" y="36" width="28" height="8"  fill="#ff6eb4"/>
      <rect x="6"  y="36" width="4"  height="10" fill="#ff6eb4"/>
      <rect x="38" y="36" width="4"  height="10" fill="#ff6eb4"/>
      <rect x="8"  y="44" width="32" height="6"  fill="#3a2470"/>
      <rect x="6"  y="48" width="36" height="4"  fill="#3a2470"/>
      <rect x="16" y="52" width="6"  height="4"  fill="#ffe0bd"/>
      <rect x="26" y="52" width="6"  height="4"  fill="#ffe0bd"/>
      <rect x="14" y="52" width="10" height="4"  fill="#1a1a1a"/>
      <rect x="24" y="52" width="10" height="4"  fill="#1a1a1a"/>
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
  const isMobile = typeof window !== "undefined" && window.innerWidth <= 700;

  const onDown = useCallback((e: React.MouseEvent) => {
    if (isMobile) return;
    drag.current = { mx:e.clientX, my:e.clientY, ox:offset.x, oy:offset.y };
    e.preventDefault();
  }, [offset, isMobile]);

  useEffect(() => {
    if (isMobile) return;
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
  }, [isMobile]);

  return (
    <div ref={parentRef} style={{ flex:1, minWidth:0, position:"relative" }}>
      <div
        ref={modalRef}
        onMouseDown={onDown}
        style={{
          position:"relative",
          transform: isMobile ? "none" : `translate(${offset.x}px,${offset.y}px)`,
          background:"#2255aa",
          border:`3px solid ${NAVY}`,
          boxShadow:"5px 5px 0 #0d2244",
          cursor: isMobile ? "default" : (drag.current ? "grabbing" : "grab"),
          userSelect:"none",
          zIndex:20,
          width:"100%",
        }}
      >
        <div style={{ background:NAVY, display:"flex", alignItems:"center", padding:"6px 12px", gap:6 }}>
          <Dots size={10}/>
          <span style={{ ...pixel, color:"#fff", fontSize:9, letterSpacing:"0.14em", marginLeft:6 }}>
            WWW.ABOUT.ME
          </span>
        </div>
        <div style={{ display:"flex", gap:12, padding:"12px 14px" }}>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ ...pixel, color:"#fff", fontSize:13, lineHeight:1.7, marginBottom:8, letterSpacing:"0.05em" }}>
              SUBAINA<br/>MUNIB
            </div>
            <div style={{ ...mono, color:"#acd4ff", fontSize:12, marginBottom:10, lineHeight:1.9 }}>
              ✉&nbsp; subainamonib3@gmail.com<br/>
              ☎&nbsp; 03180404516<br/>
              ⬡&nbsp; subaina.surge.sh
            </div>
            <div style={{ ...mono, color:"#ddeeff", fontSize:12, lineHeight:1.8 }}>
              Software Engineer who spends way too much time on the details.
              I like clean UIs, fast backends, AI pipelines, and the occasional
              detour into low-level territory. React, Node.js, Python — whatever
              tells the story best. Sometimes the code works on the first try.
              Usually not.
            </div>
          </div>
          {/* Avatar hidden on very small screens via class */}
          <div className="ab-avatar" style={{ width:64, flexShrink:0, display:"flex", flexDirection:"column", alignItems:"center", paddingTop:2 }}>
            <PixelAvatar/>
            <div style={{ ...mono, color:"#acd4ff", fontSize:9, marginTop:4, textAlign:"center" }}>◈ PIXEL ME</div>
          </div>
        </div>
      </div>
      {!isMobile && (
        <div style={{ ...mono, fontSize:10, color:"#667", letterSpacing:"0.08em", marginTop:5 }}>
          ↑ DRAG THE ABOUT.ME WINDOW
        </div>
      )}
    </div>
  );
}

export default function SubainaResume() {
  const navigate = useNavigate();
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
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; cursor:none !important; }
        html, body { width:100%; height:100%; }

        /* Ink animation */
        .ab-ink { position:fixed; inset:0; z-index:99999; pointer-events:none; visibility:hidden; }
        .ab-ink.on { visibility:visible; pointer-events:auto; }
        .ab-ink .wrap { position:absolute; left:var(--ix,50%); top:var(--iy,50%); width:0; height:0; }
        .ab-ink .b { position:absolute; left:-300px; top:-300px; width:600px; height:600px; border-radius:50%; background:#ffb3c6; filter:url(#goo); animation:blobmorph 7s ease-in-out infinite, blobspin 24s linear infinite; }
        @keyframes blobmorph { 0%,100%{border-radius:50%} 33%{border-radius:40% 60% 55% 45%} 66%{border-radius:60% 40% 45% 55%} }
        @keyframes blobspin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }

        /* Layout classes */
        .ab-outer {
          width: 100vw;
          min-height: 100vh;
          background: linear-gradient(180deg,#87ceeb 0%,#87ceeb 62%,#5aaa5a 62%,#3e8a3e 100%);
          background-attachment: fixed;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          overflow-y: auto;
          position: relative;
        }
        .ab-window {
          width: calc(100vw - 32px);
          max-width: 1400px;
          margin: 16px;
          display: flex;
          flex-direction: column;
          border: 4px solid ${NAVY};
          background: #dce8f5;
          box-shadow: 6px 6px 0 #0d2244;
          overflow: hidden;
        }
        /* On desktop, fill the viewport height exactly */
        @media (min-height: 600px) and (min-width: 701px) {
          .ab-outer { align-items: center; }
          .ab-window { height: calc(100vh - 32px); margin: 16px; }
          .ab-canvas { overflow: hidden !important; }
        }
        /* On mobile, canvas scrolls */
        @media (max-width: 700px), (max-height: 599px) {
          .ab-canvas { overflow-y: auto !important; }
          .ab-skills-panel { overflow: visible !important; flex: none !important; }
          .ab-flowers { display: none !important; }
        }

        .ab-canvas {
          flex: 1;
          min-height: 0;
          padding: 10px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        /* Row 1 */
        .ab-row1 { display:flex; gap:12px; align-items:stretch; flex-shrink:0; }
        .ab-socials { width:200px; flex-shrink:0; display:flex; flex-direction:column; justify-content:center; gap:12px; }

        /* Education */
        .ab-edu { display:flex; gap:32px; align-items:flex-start; }
        .ab-edu-left { flex:0 0 400px; }
        .ab-edu-right { flex:1; min-width:0; }
        .ab-courses { display:grid; grid-template-columns:repeat(6,1fr); gap:5px; }

        /* Skills */
        .ab-skills-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; flex-shrink:0; }

        /* Avatar hide breakpoint */
        .ab-avatar { display:flex; }

        /* Status bar */
        .ab-status { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:4px; }

        /* ── 1080px ── */
        @media (max-width:1080px) {
          .ab-skills-grid { grid-template-columns:repeat(2,1fr); gap:14px; }
        }

        /* ── 900px ── */
        @media (max-width:900px) {
          .ab-courses { grid-template-columns:repeat(4,1fr); }
          .ab-edu-left { flex:0 0 280px; }
          .ab-edu { gap:20px; }
        }

        /* ── 700px ── */
        @media (max-width:700px) {
          .ab-window { width:calc(100vw - 16px); margin:8px; border-width:3px; }
          .ab-canvas { padding:8px; gap:8px; }
          .ab-row1 { flex-direction:column; }
          .ab-socials { width:100%; flex-direction:row; flex-wrap:wrap; gap:8px; justify-content:flex-start; }
          .ab-edu { flex-direction:column; gap:14px; }
          .ab-edu-left { flex:none; width:100%; }
          .ab-skills-grid { grid-template-columns:repeat(2,1fr); gap:12px; }
          .ab-courses { grid-template-columns:repeat(3,1fr); }
        }

        /* ── 480px ── */
        @media (max-width:480px) {
          .ab-window { width:calc(100vw - 8px); margin:4px; }
          .ab-canvas { padding:6px; gap:6px; }
          .ab-skills-grid { grid-template-columns:repeat(2,1fr); gap:10px; }
          .ab-courses { grid-template-columns:repeat(2,1fr); gap:4px; }
          .ab-socials a { font-size:11px !important; }
          .ab-avatar { display:none !important; }
          .ab-status span { font-size:10px !important; }
        }

        /* ── 380px ── */
        @media (max-width:380px) {
          .ab-skills-grid { grid-template-columns:1fr; }
          .ab-courses { grid-template-columns:repeat(2,1fr); }
        }

        /* Scrollbar styling for the canvas */
        .ab-canvas::-webkit-scrollbar { width:6px; }
        .ab-canvas::-webkit-scrollbar-track { background:#dce8f5; }
        .ab-canvas::-webkit-scrollbar-thumb { background:${NAVY}; }
      `}</style>

      <Cursor color="#ffb3c6" />
      <div className="ab-ink" ref={inkRef}>
        <div className="wrap"><div className="b"/></div>
      </div>

      <svg width="0" height="0" style={{ position:"absolute" }}>
        <filter id="goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="b"/>
          <feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -8"/>
        </filter>
      </svg>

      {showContent && (
        <div className="ab-outer" style={{ ...mono }}>

          {/* clouds — fixed behind everything */}
          {[
            { top:"4%",  left:"3%",  w:90,  h:30 },
            { top:"10%", left:"22%", w:120, h:38 },
            { top:"4%",  left:"62%", w:80,  h:28 },
            { top:"16%", left:"78%", w:100, h:34 },
          ].map((c,i) => (
            <div key={i} style={{
              position:"fixed", top:c.top, left:c.left, width:c.w, height:c.h,
              background:"rgba(255,255,255,0.88)", borderRadius:50,
              boxShadow:"0 0 0 10px rgba(255,255,255,0.4)", pointerEvents:"none",
              zIndex:0,
            }}/>
          ))}

          {/* master window */}
          <div className="ab-window" style={{ position:"relative", zIndex:1 }}>

            {/* title bar */}
            <div style={{
              flexShrink:0, background:"#fff", borderBottom:`3px solid ${NAVY}`,
              display:"flex", alignItems:"center", padding:"7px 14px", position:"relative",
            }}>
              <Dots size={12}/>
              <div style={{ ...pixel, position:"absolute", left:"50%", transform:"translateX(-50%)", fontSize:10, color:NAVY, letterSpacing:"0.25em", whiteSpace:"nowrap" }}>
                MY&nbsp;&nbsp;RESUME
              </div>
            </div>

            {/* canvas — scrollable on mobile */}
            <div className="ab-canvas">

              {/* ROW 1 — socials + about.me */}
              <div className="ab-row1">
                <div className="ab-socials">
                  {[
                    { badge:"GH", text:"github.com/sub-aina",          href:"https://github.com/sub-aina" },
                    { badge:"in", text:"linkedin.com/in/subaina-munib", href:"https://linkedin.com/in/subaina-munib" },
                    { badge:"⬡",  text:"subaina.surge.sh",              href:"https://subaina.surge.sh" },
                  ].map(s => (
                    <a key={s.badge} href={s.href} target="_blank" rel="noreferrer"
                      style={{ display:"flex", alignItems:"flex-start", gap:8, textDecoration:"none", color:NAVY, fontSize:12, wordBreak:"break-all", lineHeight:1.5, ...mono }}>
                      <span style={{ background:NAVY, color:"#fff", fontSize:10, padding:"2px 6px", flexShrink:0, fontWeight:700, marginTop:1 }}>{s.badge}</span>
                      {s.text}
                    </a>
                  ))}
                </div>
                <AboutModal/>
              </div>

              {/* ROW 2 — education */}
              <div style={{ flexShrink:0 }}>
                <div style={{ background:"#fff", border:`2.5px solid ${NAVY}`, padding:"12px 16px" }}>
                  <PanelHead label="EDUCATION"/>
                  <div className="ab-edu">
                    <div className="ab-edu-left">
                      <div style={{ ...mono, fontSize:14, color:NAVY, fontWeight:700, marginBottom:10 }}>
                        B.S. Computer Science — FAST NUCES, Lahore
                      </div>
                      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                        <span style={{ ...mono, fontSize:11, color:"#888" }}>Aug 2023</span>
                        <div style={{ flex:1, height:4, background:NAVY, position:"relative" }}>
                          <div style={{ position:"absolute", left:"55%", top:-5, width:13, height:13, background:"#ffbd2e", border:`2.5px solid ${NAVY}`, borderRadius:"50%" }}/>
                          <div style={{ ...mono, position:"absolute", left:"55%", top:10, fontSize:10, color:NAVY, whiteSpace:"nowrap" }}>NOW</div>
                        </div>
                        <span style={{ ...mono, fontSize:11, color:"#888" }}>Jul 2027</span>
                      </div>
                    </div>
                    <div className="ab-edu-right">
                      <div style={{ ...mono, fontSize:11, color:NAVY, fontWeight:700, marginBottom:8, letterSpacing:"0.06em" }}>COURSEWORK</div>
                      <div className="ab-courses">
                        {COURSES.map(c => (
                          <div key={c} style={{
                            background:"#dce8f5", border:`1.5px solid ${NAVY}`,
                            padding:"4px 3px", ...mono, fontSize:10, color:NAVY,
                            fontWeight:700, textAlign:"center",
                          }}>{c}</div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ROW 3 — skills */}
              <div className="ab-skills-panel" style={{
                flex:1, minHeight:0,
                background:"#fff", border:`2.5px solid ${NAVY}`,
                padding:"12px 16px",
                display:"flex", flexDirection:"column",
                overflow:"hidden",
              }}>
                <PanelHead label="SKILLS"/>
                <div className="ab-skills-grid">
                  {SKILLS.map(g => (
                    <div key={g.label}>
                      <div style={{ ...mono, fontSize:12, color:NAVY, fontWeight:700, letterSpacing:"0.06em", marginBottom:7 }}>▸ {g.label}</div>
                      <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
                        {g.chips.map(chip => (
                          <div key={chip.text} style={{
                            background:chip.bg, color:chip.fg,
                            border:`2px solid ${NAVY}`, padding:"4px 9px",
                            ...mono, fontSize:11, fontWeight:700,
                          }}>
                            {chip.text}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                {/* flowers — hidden on mobile via .ab-flowers class */}
                <div className="ab-flowers" style={{ flex:1, minHeight:0, display:"flex", alignItems:"flex-end", paddingBottom:4 }}>
                  <FlowerPatch/>
                </div>
              </div>

              {/* status bar */}
              <div style={{
                flexShrink:0, background:NAVY, color:"#acd4ff",
                ...mono, fontSize:12, padding:"5px 12px",
              }}>
                <div className="ab-status">
                  <span>SUBAINA MUNIB — Software Engineer · LAHORE, PK</span>
                  <span>■ OPEN TO WORK &nbsp; v2.0.27</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
}