import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import "../../styles/portfolio-home.css";

/* accents match each destination page's own closing-blob color (pg-ink/exp-ink/ab-ink .b) */
const CARDS = [
  { label: "Projects", desc: "Shipped apps, AI tools, and things I broke on purpose.", href: "/project", accent: "#f5c518" },
  { label: "Experience", desc: "SaaS, analytics pipelines, and real work history.", href: "/experience", accent: "#a8e6cf" },
  { label: "About", desc: "CS student, full-stack builder, Arch enjoyer.", href: "/about", accent: "#ffb3c6" },
];

const mono: React.CSSProperties = { fontFamily: "'Space Mono', monospace" };

/* 3-stop pastel gradient (pink → lavender → sky), interpolated per letter as a
   plain `color` rather than background-clip:text — Chromium has a bug where a
   `transform` on a descendant of a background-clip:text element breaks the
   clip and mispaints the glyph, which is exactly what the jiggle hover needs */
const GRADIENT_STOPS = [
  { l: 0.6, c: 0.15, h: 340 },
  { l: 0.55, c: 0.16, h: 280 },
  { l: 0.58, c: 0.14, h: 220 },
];
function gradientColorAt(t: number) {
  const seg = t * (GRADIENT_STOPS.length - 1);
  const i = Math.min(Math.floor(seg), GRADIENT_STOPS.length - 2);
  const lt = seg - i;
  const a = GRADIENT_STOPS[i], b = GRADIENT_STOPS[i + 1];
  const l = a.l + (b.l - a.l) * lt;
  const c = a.c + (b.c - a.c) * lt;
  const h = a.h + (b.h - a.h) * lt;
  return `oklch(${l.toFixed(3)} ${c.toFixed(3)} ${h.toFixed(1)})`;
}

/* wraps text in per-letter spans so CSS can jiggle each one independently on hover */
function Jiggle({ text, className = "", gradient = false }: { text: string; className?: string; gradient?: boolean }) {
  return (
    <>
      {text.split("").map((ch, i) => (
        <span
          key={i}
          className={`ph2-letter ${className}`}
          style={{
            animationDelay: `${(i % 6) * 0.02}s`,
            ...(gradient ? { color: gradientColorAt(i / (text.length - 1)) } : {}),
          }}
        >
          {ch === " " ? " " : ch}
        </span>
      ))}
    </>
  );
}

function VinylPlayer({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    audioRef.current = new Audio("/assets/space_song.mp3");
    audioRef.current.loop = true;
    return () => { audioRef.current?.pause(); audioRef.current = null; };
  }, []);
  useEffect(() => {
    if (!audioRef.current) return;
    if (playing) audioRef.current.play();
    else audioRef.current.pause();
  }, [playing]);
  return (
    <div className="ph2-vinyl">
      <div className="ph2-vinyl-disc" style={{ animationPlayState: playing ? "running" : "paused" }}>
        <img src="/assets/vinyl.jpeg" alt="vinyl" />
      </div>
      <div className="ph2-vinyl-info">
        <span style={mono} className="ph2-vinyl-label">♪ NOW PLAYING</span>
        <span style={mono} className="ph2-vinyl-title">Space Song</span>
        <span style={mono} className="ph2-vinyl-artist">Beach House</span>
        <div className="ph2-vinyl-controls">
          <button onClick={onToggle} style={mono} className="ph2-vinyl-btn">{playing ? "⏸" : "▶"}</button>
          <div className="ph2-vinyl-bar">
            <div className="ph2-vinyl-bar-fill" style={{ width: playing ? "42%" : "0%" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

const SPARKLES = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 37) % 100,
  duration: 7 + (i % 6) * 1.6,
  delay: -(i * 1.3) % 10,
  size: 8 + (i % 4) * 4,
  symbol: i % 3 === 0 ? "✦" : i % 3 === 1 ? "✧" : "•",
}));

function Sparkles() {
  return (
    <div className="ph2-sparkles">
      {SPARKLES.map((s, i) => (
        <span
          key={i}
          className="ph2-sparkle"
          style={{
            left: `${s.left}%`,
            fontSize: s.size,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        >
          {s.symbol}
        </span>
      ))}
    </div>
  );
}

export default function PortfolioHome() {
  const navigate = useNavigate();
  const inkRef = useRef<HTMLDivElement>(null);
  const avatarVideoRef = useRef<HTMLVideoElement>(null);
  const [vinylPlaying, setVinylPlaying] = useState(false);
  const [gradHue, setGradHue] = useState(42);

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

  const handleNavigate = (href: string, accent: string, e: React.MouseEvent) => {
    e.preventDefault();
    const ink = inkRef.current;
    if (!ink) { navigate(href); return; }
    const wrap = ink.querySelector(".wrap") as HTMLElement;
    const blob = ink.querySelector(".b") as HTMLElement;
    if (!wrap || !blob) { navigate(href); return; }
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    blob.style.background = accent;
    ink.classList.add("on");
    ink.style.setProperty("--ix", (cx / window.innerWidth * 100).toFixed(1) + "%");
    ink.style.setProperty("--iy", (cy / window.innerHeight * 100).toFixed(1) + "%");
    wrap.style.transition = "none";
    wrap.style.transform = "scale(0)";
    void ink.offsetWidth;
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        wrap.style.transition = "transform 1.5s cubic-bezier(.45,0,.18,1)";
        wrap.style.transform = "scale(14)";
      })
    );
    setTimeout(() => navigate(href), 1500);
  };

  const downloadResume = () => {
    const a = document.createElement("a");
    a.href = "/resume.pdf";
    a.download = "Subaina_Munib_Resume.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  /* flat background-color (not a gradient) — solid-color transitions
     interpolate smoothly and reliably, unlike gradient-to-gradient */
  const bgStyle = vinylPlaying ? { backgroundColor: `hsl(${gradHue}, 55%, 95%)` } : undefined;

  return (
    <div className="ph2-page" style={bgStyle}>
      <div className="ph2-blob ph2-blob-1" />
      <div className="ph2-blob ph2-blob-2" />
      <div className="ph2-blob ph2-blob-3" />
      {vinylPlaying && <Sparkles />}

      <header className="ph2-header">
        <div className="ph2-logo">Subaina <span className="ph2-dot" /></div>
        <a href="https://github.com/sub-aina" target="_blank" rel="noreferrer" className="ph2-nav-strong">
          GitHub
        </a>
      </header>

      <main className="ph2-main">
        <div className="ph2-hero-split">
          <div className="ph2-hero-text">
            <div className="ph2-hi">Hi, I'm</div>
            <h1 className="ph2-name">
              <div className="ph2-name-line ph2-name-type1"><Jiggle text="Subaina" gradient /></div>
            </h1>
            <div className="ph2-role">Software Engineer · AI Developer</div>
            <p className="ph2-tagline">
              I <em>build things on the web</em>, <em>break things I probably shouldn't touch</em>,
              and <em>ship a little AI</em> along the way.{" "}
              <span className="ph2-note">(I use Arch btw.)</span>
            </p>
            <div className="ph2-cta">
              <button onClick={downloadResume} className="ph2-btn-solid">Download Resume</button>
              <a href="https://linkedin.com/in/subaina-munib" target="_blank" rel="noreferrer" className="ph2-btn-outline">
                LinkedIn
              </a>
            </div>
          </div>

          <div className="ph2-avatar">
            <video
              ref={avatarVideoRef}
              src="/assets/Background_color_is_fbf_f_e.mp4"
              autoPlay muted playsInline
              className="ph2-avatar-video"
              onMouseEnter={() => {
                const v = avatarVideoRef.current;
                if (v) { v.currentTime = 0; v.play(); }
              }}
            />
          </div>
        </div>

        <div className="ph2-toolbox">
          <h2 className="ph2-toolbox-title">Pick your <span className="ph2-grad-static">rabbit hole</span></h2>
          <div className="ph2-links">
            {CARDS.map((c, i) => (
              <span key={c.label} className="ph2-link-item">
                <a
                  href={c.href}
                  onClick={(e) => handleNavigate(c.href, c.accent, e)}
                  className="ph2-link"
                  style={{ "--accent": c.accent } as React.CSSProperties}
                >
                  <span className="ph2-link-dot" />
                  {c.label}
                </a>
                {i < CARDS.length - 1 && <span className="ph2-link-sep">/</span>}
              </span>
            ))}
          </div>
        </div>
      </main>

      <VinylPlayer playing={vinylPlaying} onToggle={() => setVinylPlaying((v) => !v)} />

      <div className="ph-ink" ref={inkRef}>
        <div className="wrap"><div className="b" /></div>
      </div>
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <filter id="goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="b" />
          <feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -8" />
        </filter>
      </svg>
    </div>
  );
}
