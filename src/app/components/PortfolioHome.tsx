import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";

/* ── clock ── */
function Clock() {
  const [t, setT] = useState(new Date());
  useEffect(() => { const id = setInterval(() => setT(new Date()), 1000); return () => clearInterval(id); }, []);
  const p = (n: number) => String(n).padStart(2,"0");
  return <>{p(t.getHours())}:{p(t.getMinutes())}:{p(t.getSeconds())}</>;
}

/* ── cursor + trail ── */
function Cursor() {
  const [pos, setPos] = useState({ x:-100, y:-100 });
  const [trail, setTrail] = useState<{x:number;y:number;id:number}[]>([]);
  const id = useRef(0);
  useEffect(() => {
    const m = (e: MouseEvent) => {
      setPos({ x:e.clientX, y:e.clientY });
      id.current++;
      const cur = id.current;
      setTrail(t => [...t.slice(-10), { x:e.clientX, y:e.clientY, id:cur }]);
    };
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, []);
  return (
    <>
      {trail.map((p, i) => (
        <div key={p.id} style={{
          position:"fixed", left:p.x-3, top:p.y-3,
          width:6, height:6, borderRadius:"50%",
          background:"#f5c518", opacity:(i+1)/trail.length * 0.3,
          pointerEvents:"none", zIndex:9997,
        }}/>
      ))}
      <div style={{
        position:"fixed", left:pos.x-6, top:pos.y-6,
        width:12, height:12, borderRadius:"50%",
        border:"2px solid #1a1a1a", background:"transparent",
        pointerEvents:"none", zIndex:9999, mixBlendMode:"multiply",
      }}/>
    </>
  );
}

/* ── vinyl music player ── */
const VINYL_TRACKS = [
  { title:"Space Song", artist:"Beach House", src:"/assets/space_song.mp3" },
];
function VinylPlayer({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  const [trackIdx, setTrackIdx] = useState(0);
  const track = VINYL_TRACKS[trackIdx];
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const mono: React.CSSProperties = { fontFamily:"'Share Tech Mono',monospace" };
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(track.src);
      audioRef.current.loop = true;
    }
    return () => { audioRef.current?.pause(); audioRef.current = null; };
  }, [trackIdx]);
  useEffect(() => {
    if (!audioRef.current) return;
    if (playing) audioRef.current.play();
    else audioRef.current.pause();
  }, [playing]);
  return (
    <div style={{
      position:"absolute", bottom:34, left:32, zIndex:20,
      display:"flex", alignItems:"center", gap:18,
    }}>
      <div style={{
        width:100, height:100, borderRadius:"50%", overflow:"hidden",
        border:"2.5px solid #1a1a1a", flexShrink:0,
        animation: playing ? "spin 3s linear infinite" : "none",
        animationPlayState: playing ? "running" : "paused",
        boxShadow:"6px 6px 0 rgba(26,26,26,0.15)",
      }}>
        <img src="/assets/vinyl.jpeg" alt="vinyl" style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}/>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
        <span style={{ ...mono, fontSize:10, color:"rgba(26,26,26,0.35)", letterSpacing:"0.12em" }}>♪ NOW PLAYING</span>
        <span style={{ ...mono, fontSize:14, color:"#1a1a1a", letterSpacing:"0.03em", fontWeight:700 }}>{track.title}</span>
        <span style={{ ...mono, fontSize:11, color:"rgba(26,26,26,0.45)" }}>{track.artist}</span>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginTop:4 }}>
          <button onClick={onToggle} style={{
            ...mono, fontSize:12, background:"#1a1a1a", color:"#f5f0e8", border:"none",
            padding:"6px 14px", cursor:"none", letterSpacing:"0.08em",
          }}>{playing ? "⏸" : "▶"}</button>
          <div style={{ flex:1, height:4, background:"rgba(26,26,26,0.1)", borderRadius:2, position:"relative", width:90 }}>
            <div style={{ width: playing ? "42%" : "0%", height:"100%", background:"#1a1a1a", borderRadius:2, transition:"width 1s linear" }}/>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── scramble hook ── */
function useScramble(final: string, delay = 0) {
  const [text, setText] = useState(() => final.replace(/[^ ]/g, "▓"));
  const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789▓█▒";
  useEffect(() => {
    let frame = 0;
    const t = setTimeout(() => {
      const iv = setInterval(() => {
        frame++;
        setText(final.split("").map((ch, i) => {
          if (ch === " ") return " ";
          if (frame > i * 1.5) return ch;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        }).join(""));
        if (frame > final.length * 1.5) clearInterval(iv);
      }, 38);
    }, delay);
    return () => clearTimeout(t);
  }, [final, delay]);
  return text;
}

/* ── spinning badge ── */
function SpinBadge() {
  const text = "OPEN·TO·WORK·LAHORE·PK·";
  return (
    <div style={{ position:"relative", width:86, height:86, flexShrink:0 }}>
      <svg width="86" height="86" viewBox="0 0 86 86" style={{ animation:"spin 14s linear infinite", position:"absolute" }}>
        <path id="cb" d="M43,9 a34,34 0 1,1 -0.1,0" fill="none"/>
        <text style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:8, fill:"rgba(26,26,26,0.45)", letterSpacing:"0.05em" }}>
          <textPath href="#cb">{text}</textPath>
        </text>
      </svg>
      <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
        <div style={{ width:8, height:8, borderRadius:"50%", background:"#28c840", border:"2px solid #1a1a1a", boxShadow:"0 0 0 4px rgba(40,200,64,0.15)" }}/>
      </div>
    </div>
  );
}

/* ── nav card ── */
function Card({ num, label, desc, img, accent, tag, href, delay, onNavigate }: {
  num:string; label:string; desc:string; img:string;
  accent:string; tag:string; href:string; delay:number;
  onNavigate: (href: string, e: React.MouseEvent) => void;
}) {
  const [hov, setHov] = useState(false);
  const [vis, setVis] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVis(true), delay); return () => clearTimeout(t); }, [delay]);
  const mono:  React.CSSProperties = { fontFamily:"'Share Tech Mono',monospace" };
  const pixel: React.CSSProperties = { fontFamily:"'Press Start 2P',monospace" };
  return (
    <div onClick={(e) => onNavigate(href, e)} data-accent={accent} style={{ textDecoration:"none", flex:1, display:"block", cursor:"none" }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      <div style={{
        height:"100%", position:"relative", overflow:"hidden",
        background: hov ? accent : "#fffdf5",
        border:"2px solid #1a1a1a",
        boxShadow: hov ? "8px 8px 0 #1a1a1a" : "3px 3px 0 rgba(26,26,26,0.3)",
        transform: vis
          ? hov ? "translate(-5px,-5px) rotate(-0.5deg)" : "translate(0,0) rotate(0deg)"
          : "translateY(28px)",
        opacity: vis ? 1 : 0,
        transition:"all 0.22s cubic-bezier(.34,1.4,.64,1)",
        cursor:"none", padding:"20px 18px 18px",
        display:"flex", flexDirection:"column", gap:8,
      }}>
        <div style={{ position:"absolute", right:10, bottom:-8, ...pixel, fontSize:60, color:"rgba(26,26,26,0.04)", lineHeight:1, userSelect:"none" }}>{num}</div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ ...mono, fontSize:8, color:"rgba(26,26,26,0.3)", letterSpacing:"0.2em" }}>{num} //</span>
          <span style={{ ...mono, fontSize:7.5, background:"#1a1a1a", color: hov ? accent : "#fffdf5", padding:"2px 6px", letterSpacing:"0.12em" }}>{tag}</span>
        </div>
        <div style={{ display:"flex", justifyContent:"center", alignItems:"center", height:80, overflow:"hidden" }}>
          <img src={img} alt={label}
            style={{ height:"100%", width:"auto", objectFit:"contain",
              imageRendering:"pixelated",
              filter: hov ? "contrast(1.1) brightness(1.05)" : "none",
              transition:"filter 0.2s",
            }}
            onError={e => { (e.target as HTMLElement).style.display="none"; }}
          />
        </div>
        <div style={{ ...pixel, fontSize:12, color:"#1a1a1a", lineHeight:1.5 }}>{label}</div>
        <div style={{ ...mono, fontSize:10, color:"rgba(26,26,26,0.5)", lineHeight:1.7, flex:1 }}>{desc}</div>
        <div style={{ ...mono, fontSize:9.5, color:"#1a1a1a", borderTop:"1.5px solid rgba(26,26,26,0.1)", paddingTop:7, letterSpacing:"0.15em", opacity: hov ? 1 : 0.3, transition:"opacity 0.2s" }}>
          EXPLORE →
        </div>
      </div>
    </div>
  );
}

/* ── terminal chat box ── */
function EasterEgg({ onClose }: { onClose: ()=>void }) {
  const mono:  React.CSSProperties = { fontFamily:"'Share Tech Mono',monospace" };
  const pixel: React.CSSProperties = { fontFamily:"'Press Start 2P',monospace" };
  const [lines, setLines] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [ready, setReady] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const BOOT = [
    "SUBAINA_OS v2.0.27 — BOOT SEQUENCE INITIATED",
    "Loading personality.exe ............ OK",
    "Loading caffeine.dll ............... OK",
    "Loading dark_mode_obsession.sys .... OK",
    "Loading react_dopamine.pkg ......... OK",
    "Mounting /dev/creativity ........... OK",
    "─────────────────────────────────────",
    'Type "help" for available commands.',
    "",
  ];
  useEffect(() => {
    let i = 0;
    const iv = setInterval(() => {
      if (i < BOOT.length) { setLines(l => [...l, BOOT[i]]); i++; }
      else { clearInterval(iv); setReady(true); }
    }, 120);
    return () => clearInterval(iv);
  }, []);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior:"smooth" }); }, [lines]);

  const COMMANDS: Record<string, string[]> = {
    help:    ["Available commands:", "  whoami   — find out who I am", "  skills   — list my tech stack", "  projects — show my projects", "  contact  — how to reach me", "  clear    — clear terminal", "  exit     — close this window"],
    whoami:  ["Subaina Munib — Full Stack Engineer", "CS @ FAST-NUCES Lahore, Class of 2027", "Building: AI tools, real-time apps, SaaS platforms", "Status: Open to work 🟢"],
    skills:  ["► Frontend:  React.js, Next.js, Tailwind, TypeScript", "► Backend:   Node.js, Express, FastAPI", "► AI/ML:     LangChain, RAG, Hugging Face", "► Databases: MongoDB, PostgreSQL, ChromaDB", "► DevOps:    Docker, GitHub Actions, Vercel"],
    projects:["1. PRReviewer  — AI code review bot (FastAPI · LangChain · RAG)", "2. Syncro      — Team collab platform (React · Socket.io · JWT)", "3. ResuFlow    — AI portfolio generator (Next.js · Gemini API)"],
    contact: ["Email: subainamonib3@gmail.com", "GitHub: github.com/sub-aina", "LinkedIn: linkedin.com/in/subaina-munib", "Portfolio: subaina.surge.sh"],
    clear:   ["__CLEAR__"],
  };

  const run = (cmd: string) => {
    const c = cmd.trim().toLowerCase();
    if (c === "exit") { onClose(); return; }
    const out = COMMANDS[c];
    if (!out) { setLines(l => [...l, `$ ${cmd}`, `bash: ${cmd}: command not found. Try "help".`, ""]); return; }
    if (out[0] === "__CLEAR__") { setLines([]); return; }
    setLines(l => [...l, `$ ${cmd}`, ...out, ""]);
  };

  return (
    <div style={{
      position:"fixed", bottom:80, right:24, zIndex:8000,
      width:480, maxWidth:"calc(100vw - 48px)",
      background:"#0d0d0d", border:"2.5px solid #f5c518",
      boxShadow:"0 0 30px rgba(0,0,0,0.5), 8px 8px 0 #f5c518",
      display:"flex", flexDirection:"column",
      animation:"popIn 0.25s cubic-bezier(.34,1.5,.64,1)",
    }}>
        {/* title bar */}
        <div style={{
          background:"#f5c518", padding:"5px 12px",
          display:"flex", alignItems:"center", justifyContent:"space-between",
        }}>
          <span style={{ ...pixel, fontSize:8, color:"#1a1a1a", letterSpacing:"0.12em" }}>SUBAINA_OS — TERMINAL</span>
          <button onClick={onClose} style={{ ...mono, background:"#1a1a1a", color:"#f5c518", border:"none", padding:"2px 8px", fontSize:10, cursor:"none", fontWeight:700 }}>✕</button>
        </div>
        {/* output */}
        <div style={{
          flex:1, overflow:"auto", padding:"14px 16px",
          height:280, color:"#39ff14", fontSize:12, lineHeight:1.8, ...mono,
        }}>
          {lines.map((l,i) => (
            <div key={i} style={{ color: (l ?? "").startsWith("$") ? "#f5c518" : (l ?? "").startsWith("►") ? "#3eccf5" : "#39ff14", whiteSpace:"pre" }}>{l ?? ""}</div>
          ))}
          <div ref={endRef}/>
        </div>
        {/* input */}
        {ready && (
          <div style={{ borderTop:"1px solid #222", padding:"8px 16px", display:"flex", alignItems:"center", gap:8 }}>
            <span style={{ ...mono, color:"#f5c518", fontSize:12 }}>$</span>
            <input
              autoFocus
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if(e.key==="Enter"){ run(input); setInput(""); } }}
              style={{
                flex:1, background:"transparent", border:"none", outline:"none",
                ...mono, color:"#39ff14", fontSize:12, cursor:"none",
              }}
              placeholder="type a command..."
            />
          </div>
        )}
      </div>
  );
}

/* ══════════════════ MAIN ══════════════════ */
export default function SubainaHome() {
  const mono:  React.CSSProperties = { fontFamily:"'Share Tech Mono',monospace" };
  const pixel: React.CSSProperties = { fontFamily:"'Press Start 2P',monospace" };

  const title1 = useScramble("SOFTWARE", 300);
  const title2 = useScramble("ENGINEER", 650);

  const navigate = useNavigate();
  const [easter, setEaster] = useState(false);
  const [vinylPlaying, setVinylPlaying] = useState(false);
  const [gradHue, setGradHue] = useState(42);
  const [navigating, setNavigating] = useState<string | null>(null);
  const inkRef = useRef<HTMLDivElement>(null);

  const handleNavigate = (href: string, e: React.MouseEvent) => {
    if (navigating) return;
    e.preventDefault();
    const ink = inkRef.current;
    if (!ink) { navigate(href); return; }
    const wrap = ink.querySelector(".wrap") as HTMLElement;
    const blob = ink.querySelector(".b") as HTMLElement;
    if (!wrap || !blob) { navigate(href); return; }
    const el = e.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const px = (cx / window.innerWidth * 100).toFixed(1);
    const py = (cy / window.innerHeight * 100).toFixed(1);
    const accent = el.dataset.accent || "#1a1a1a";
    blob.style.background = accent;
    ink.classList.add("on");
    ink.style.setProperty("--ix", px + "%");
    ink.style.setProperty("--iy", py + "%");
    wrap.style.transition = "none";
    wrap.style.transform = "scale(0)";
    void ink.offsetWidth;
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        wrap.style.transition = "transform 1.5s cubic-bezier(.45,0,.18,1)";
        wrap.style.transform = "scale(14)";
      })
    );
    setNavigating(href);
    setTimeout(() => { navigate(href); }, 1500);
  };

  useEffect(() => {
    if (!vinylPlaying) return;
    let raf: number;
    const start = performance.now();
    const tick = (t: number) => {
      setGradHue(((t - start) * 0.015 + 42) % 360);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [vinylPlaying]);

  /* noise canvas */
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvasRef.current; if (!c) return;
    const ctx = c.getContext("2d")!;
    c.width = window.innerWidth; c.height = window.innerHeight;
    const img = ctx.createImageData(c.width, c.height);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() * 255;
      img.data[i] = img.data[i+1] = img.data[i+2] = v;
      img.data[i+3] = 13;
    }
    ctx.putImageData(img, 0, 0);
  }, []);

  /* spotlight */
  const [mouse, setMouse] = useState({ x:0.5, y:0.5 });
  useEffect(() => {
    const m = (e: MouseEvent) => setMouse({ x:e.clientX/window.innerWidth, y:e.clientY/window.innerHeight });
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, []);

  const CARDS = [
    { num:"01", label:"PROJECTS",   img:"/assets/folder.jpeg", tag:"FS · AI",
      desc:"shipped apps. AI reviewer, collab platform, portfolio generator.",
      accent:"#f5c518", href:"/project", delay:600 },
    { num:"02", label:"EXPERIENCE", img:"/assets/Old Computer Digital Art Print.jpeg", tag:"2 ROLES",
      desc:"AICE XPERT & FAST NUCES. SaaS, analytics pipelines, state sync.",
      accent:"#a8e6cf", href:"/experience", delay:750 },
    { num:"03", label:"ABOUT",      img:"/assets/Pixel art character.jpeg", tag:"WHO AM I",
      desc:"CS student, full-stack builder, AI tinkerer. FAST-NUCES. '27.",
      accent:"#ffb3c6", href:"/about", delay:900 },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Press+Start+2P&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        html, body { width:100%; height:100%; overflow:hidden; cursor:none !important; }
        * { cursor:none !important; }
        @keyframes spin    { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes fadein  { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        @keyframes blink   { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes popIn   { from{opacity:0;transform:scale(0.88)} to{opacity:1;transform:scale(1)} }
        @keyframes blobmorph { 0%,100%{border-radius:50%} 33%{border-radius:40% 60% 55% 45%} 66%{border-radius:60% 40% 45% 55%} }
        @keyframes blobspin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        .ph-ink { position:fixed; inset:0; z-index:99999; pointer-events:none; visibility:hidden; }
        .ph-ink.on { visibility:visible; pointer-events:auto; }
        .ph-ink .wrap { position:absolute; left:var(--ix,50%); top:var(--iy,50%); width:0; height:0; }
        .ph-ink .b { position:absolute; left:-300px; top:-300px; width:600px; height:600px; border-radius:50%; filter:url(#goo); animation:blobmorph 7s ease-in-out infinite, blobspin 24s linear infinite; }

      `}</style>
      <Cursor/>
      {easter && <EasterEgg onClose={() => setEaster(false)}/>}

      {/* ink overlay */}
      <div className="ph-ink" ref={inkRef}>
        <div className="wrap">
          <div className="b" />
        </div>
      </div>
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <filter id="goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="b" />
          <feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -8" />
        </filter>
      </svg>

      {/* terminal toggle button */}
      <button onClick={() => setEaster(v => !v)} style={{
        position:"fixed", bottom:28, right:28, zIndex:9000,
        display:"flex", alignItems:"center", gap:10,
        background:"#1a1a1a", border:"2.5px solid #f5c518",
        color:"#f5c518", fontFamily:"'Share Tech Mono',monospace",
        cursor:"none", boxShadow:"5px 5px 0 #f5c518",
        transition:"all 0.15s", padding:"14px 22px",
      }}
        onMouseEnter={e => { e.currentTarget.style.background="#f5c518"; e.currentTarget.style.color="#1a1a1a"; }}
        onMouseLeave={e => { e.currentTarget.style.background="#1a1a1a"; e.currentTarget.style.color="#f5c518"; }}
      >
        <span style={{ fontSize:18, lineHeight:1 }}>{easter ? "✕" : ">_"}</span>
        <span style={{ fontSize:13, letterSpacing:"0.12em" }}>{easter ? "CLOSE" : "TERMINAL"}</span>
      </button>

      <div style={{
        width:"100vw", height:"100vh", overflow:"hidden",
        background: vinylPlaying
          ? `linear-gradient(135deg, hsl(${gradHue},70%,92%), hsl(${(gradHue + 60) % 360},60%,88%), hsl(${(gradHue + 120) % 360},70%,92%))`
          : "#f5f0e8",
        transition: vinylPlaying ? "none" : "background 0.8s ease",
        display:"flex", flexDirection:"column",
        position:"relative",
      }}>
        <canvas ref={canvasRef} style={{ position:"absolute", inset:0, pointerEvents:"none", zIndex:0, opacity:0.65, mixBlendMode:"multiply" }}/>
        <div style={{ position:"absolute", inset:0, pointerEvents:"none", zIndex:0, background: vinylPlaying
          ? `radial-gradient(circle 480px at ${mouse.x*100}% ${mouse.y*100}%, hsla(${gradHue},80%,70%,0.18) 0%, transparent 70%)`
          : `radial-gradient(circle 480px at ${mouse.x*100}% ${mouse.y*100}%, rgba(245,197,24,0.09) 0%, transparent 70%)`, transition:"background 0.08s" }}/>
        <div style={{ position:"absolute", inset:0, pointerEvents:"none", zIndex:0, backgroundImage:"radial-gradient(circle, rgba(26,26,26,0.09) 1px, transparent 1px)", backgroundSize:"28px 28px" }}/>
        {/* left yellow bar */}
        <div style={{ position:"absolute", left:0, top:0, bottom:0, width:5, background:"#f5c518", zIndex:5 }}/>

        {/* ── TOP BAR ── */}
        <div style={{ flexShrink:0, height:42, borderBottom:"1.5px solid rgba(26,26,26,0.1)", display:"flex", alignItems:"center", justifyContent:"space-between", paddingLeft:32, paddingRight:28, zIndex:10, animation:"fadein 0.4s ease both" }}>
          <div style={{ display:"flex", alignItems:"center", gap:20 }}>
            <span style={{ ...pixel, fontSize:8, color:"#1a1a1a", letterSpacing:"0.1em" }}>SM</span>
            <div style={{ width:1, height:14, background:"rgba(26,26,26,0.15)" }}/>
           
            <a href="/resume.pdf" download style={{ ...mono, fontSize:9, color:"#1a1a1a", letterSpacing:"0.08em", textDecoration:"none", fontWeight:700, background:"#f5c518", border:"1.5px solid #1a1a1a", padding:"3px 10px", boxShadow:"2px 2px 0 #1a1a1a" }}>📄 RESUME</a>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:14 }}>
            <span style={{ ...mono, fontSize:10, color:"rgba(26,26,26,0.38)" }}>subainamonib3@gmail.com</span>
            <div style={{ width:1, height:14, background:"rgba(26,26,26,0.15)" }}/>
            <span style={{ ...pixel, fontSize:7, color:"#1a1a1a", letterSpacing:"0.05em" }}><Clock/></span>
          </div>
        </div>

        {/* ── MAIN ── */}
        <div style={{ flex:1, display:"flex", gap:0, paddingLeft:32, paddingRight:28, zIndex:10, overflow:"hidden" }}>

          {/* LEFT */}
          <div style={{ flex:"0 0 52%", display:"flex", flexDirection:"column", justifyContent:"center", paddingRight:40, borderRight:"1.5px solid rgba(26,26,26,0.08)", gap:0 }}>
            <div style={{ ...mono, fontSize:10, color:"rgba(26,26,26,0.32)", letterSpacing:"0.3em", marginBottom:12, animation:"fadein 0.4s ease 0.1s both" }}>
              SUBAINA.SURGE.SH
            </div>
            <div style={{ ...pixel, fontSize:"clamp(30px,5.2vw,72px)", color:"#1a1a1a", lineHeight:1.05, animation:"fadein 0.5s ease 0.2s both" }}>
              <div>{title1}</div>
              <div style={{ display:"flex", alignItems:"flex-end" }}>
                {title2}<span style={{ color:"#f5c518", animation:"blink 1.2s step-end infinite" }}>_</span>
              </div>
            </div>
            <div style={{ height:2, width:56, background:"#f5c518", margin:"16px 0", border:"0.5px solid #1a1a1a", animation:"fadein 0.4s ease 0.3s both" }}/>
            <div style={{ ...mono, fontSize:11.5, color:"rgba(26,26,26,0.48)", letterSpacing:"0.18em", lineHeight:1.9, animation:"fadein 0.5s ease 0.3s both" }}>
              FULL STACK · ML / AI<br/>CS @ FAST-NUCES 
            </div>

            <div style={{ display:"flex", alignItems:"center", gap:18, marginTop:24, animation:"fadein 0.5s ease 0.4s both" }}>
              <SpinBadge/>
              <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                {[
                  { l:"GitHub",    href:"https://github.com/sub-aina" },
                  { l:"LinkedIn",  href:"https://linkedin.com/in/subaina-munib" },
                  { l:"Portfolio", href:"https://subaina.surge.sh" },
                ].map(({ l, href }) => {
                  const [hov, setHov] = useState(false);
                  return (
                    <a key={l} href={href}
                      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
                      style={{ ...mono, fontSize:10, textDecoration:"none", letterSpacing:"0.1em", background: hov ? "#1a1a1a" : "transparent", color: hov ? "#f5f0e8" : "#1a1a1a", border:"1.5px solid #1a1a1a", padding:"5px 12px", transition:"all 0.15s", cursor:"none" }}>
                      {l}
                    </a>
                  );
                })}
              </div>
            </div>


          </div>

          {/* RIGHT */}
          <div style={{ flex:1, display:"flex", flexDirection:"column", justifyContent:"center", paddingLeft:28, gap:10 }}>
            <div style={{ ...mono, fontSize:8.5, color:"rgba(26,26,26,0.28)", letterSpacing:"0.3em", marginBottom:2, animation:"fadein 0.4s ease 0.5s both" }}>
              — SELECT A SECTION
            </div>
            <div style={{ display:"flex", gap:10, height:230 }}>
              {CARDS.map(c => <Card key={c.num} {...c} onNavigate={handleNavigate}/>)}
            </div>

            {/* mini stats row */}
            <div style={{ display:"flex", gap:8, animation:"fadein 0.4s ease 0.9s both" }}>
              {[
                { v:"10+",l:"TECH STACK"  },
                { v:"'27",l:"GRAD YEAR"   },
              ].map(({ v, l }) => {
                const [hov, setHov] = useState(false);
                return (
                  <div key={l}
                    onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
                    style={{
                      flex:1, textAlign:"center", padding:"8px 4px",
                      border:"1.5px solid rgba(26,26,26,0.12)",
                      background: hov ? "#f5c518" : "rgba(255,253,245,0.6)",
                      transition:"all 0.15s", cursor:"none",
                      boxShadow: hov ? "3px 3px 0 #1a1a1a" : "none",
                      transform: hov ? "translate(-2px,-2px)" : "none",
                    }}>
                    <div style={{ ...pixel, fontSize:13, color:"#1a1a1a", marginBottom:3 }}>{v}</div>
                    <div style={{ ...mono, fontSize:8, color:"rgba(26,26,26,0.45)", letterSpacing:"0.12em" }}>{l}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── BOTTOM TICKER ── */}
        <VinylPlayer playing={vinylPlaying} onToggle={() => setVinylPlaying(v => !v)}/>
        <div style={{ flexShrink:0, height:30, borderTop:"1.5px solid rgba(26,26,26,0.1)", display:"flex", alignItems:"center", overflow:"hidden", zIndex:10, animation:"fadein 0.4s ease 0.5s both" }}>
          <div style={{ display:"flex", whiteSpace:"nowrap", animation:"marquee 30s linear infinite" }}>
            {Array.from({length:2}).map((_,j) => (
              <span key={j} style={{ ...mono, fontSize:9.5, color:"rgba(26,26,26,0.25)", letterSpacing:"0.12em" }}>
                &nbsp;&nbsp;— React &nbsp;— Node.js &nbsp;— FastAPI &nbsp;— MongoDB &nbsp;— Docker &nbsp;— LangChain &nbsp;— RAG &nbsp;— PostgreSQL &nbsp;— Socket.io &nbsp;— Next.js &nbsp;— TypeScript &nbsp;— GitHub Actions &nbsp;— JWT &nbsp;— WebSockets &nbsp;— ChromaDB &nbsp;— Hugging Face &nbsp;— Vercel &nbsp;— Render &nbsp;
              </span>
            ))}
          </div>
          <div style={{ ...mono, fontSize:9, color:"rgba(26,26,26,0.2)", letterSpacing:"0.15em", flexShrink:0, paddingRight:16 }}>v2.0.27</div>
        </div>
      </div>
    </>
  );
}