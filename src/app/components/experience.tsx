import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence, useDragControls } from "motion/react";
import Cursor from "./Cursor";

// ─── DATA ───────────────────────────────────────────────────────────────────
const FOLDERS = [
  {
    id: "aice",
    label: "AICE_XPERT.sys",
    filename: "AICE_XPERT.txt",
    content: {
      role: "Software Engineer Intern // Jan 2026 – April 2026 (Remote)",
      stack: "Next.js, Express.js, Supabase, NFC, REST APIs, QR Pipelines",
      bullets: [
        {
          title: "B2B SaaS Scaling:",
          body: "Expanded a live B2B SaaS platform to serve 10K+ professionals by contributing full-stack features covering card management, QR customization, analytics, and NFC integration.",
        },
        {
          title: "Live Preview Engine:",
          body: "Built an interactive, full-stack live phone-preview component with instant QR rendering (20+ dot shapes, gradient fills, custom logos, and sticker overlays), completely eliminating dependencies on third-party tools.",
        },
        {
          title: "Analytics Pipeline:",
          body: "Shipped a cross-platform analytics engine tracking card taps, geo-location, device breakdowns, link clicks, and conversion rates per card—directly driving the platform's premium upsell value.",
        },
      ],
    },
  },
  {
    id: "fast",
    label: "FAST_NUCES_INTERN.sys",
    filename: "FAST_NUCES_INTERN.txt",
    content: {
      role: "Full Stack Developer Intern // May 2025 – Aug 2025 (Hybrid)",
      stack: "React.js, Node.js, Custom Algorithms, Excel Automation, State Management",
      bullets: [
        {
          title: "Clash-Detection Algorithm:",
          body: "Engineered and embedded a custom clash-detection algorithm directly into the scheduling interface, eliminating ~40% of scheduling errors for 100+ students and slashing manual correction overhead for staff.",
        },
        {
          title: "Data Automation:",
          body: "Streamlined administrative workflows by automating .xlsx timetable parsing and generation, completely removing a manual, error-prone data-entry process.",
        },
        {
          title: "State Optimization:",
          body: "Optimized global state management to ensure real-time UI synchronization across concurrent users, preventing scheduling conflicts during peak usage.",
        },
      ],
    },
  },
];

// ─── PIXEL ART FOLDER ICON (SVG) ────────────────────────────────────────────
function FolderIcon() {
  return (
    <svg width="48" height="40" viewBox="0 0 48 40" style={{ imageRendering: "pixelated" }}>
      <rect x="0" y="8" width="44" height="30" fill="#c8c8c8" />
      <rect x="0" y="8" width="44" height="30" fill="none" stroke="#000" strokeWidth="1.5" />
      <rect x="0" y="12" width="44" height="26" fill="#e8e8e0" />
      <rect x="0" y="12" width="44" height="26" fill="none" stroke="#000" strokeWidth="1.5" />
      <rect x="0" y="8" width="16" height="6" fill="#b8b8b0" />
      <rect x="0" y="8" width="16" height="6" fill="none" stroke="#000" strokeWidth="1.5" />
      {/* highlight */}
      <rect x="2" y="14" width="40" height="2" fill="rgba(255,255,255,0.6)" />
    </svg>
  );
}

// ─── NOTEPAD DOCUMENT ICON ───────────────────────────────────────────────────
function DocIcon() {
  return (
    <svg width="40" height="48" viewBox="0 0 40 48" style={{ imageRendering: "pixelated" }}>
      <rect x="2" y="2" width="30" height="38" fill="#fff" stroke="#000" strokeWidth="1.5" />
      <polygon points="32,2 38,8 32,8" fill="#aaa" stroke="#000" strokeWidth="1.5" />
      <polygon points="32,2 38,8 32,2" fill="#e0e0e0" />
      <line x1="7" y1="14" x2="28" y2="14" stroke="#888" strokeWidth="1.5" />
      <line x1="7" y1="20" x2="28" y2="20" stroke="#888" strokeWidth="1.5" />
      <line x1="7" y1="26" x2="22" y2="26" stroke="#888" strokeWidth="1.5" />
    </svg>
  );
}

// ─── WINDOW TITLE BAR ────────────────────────────────────────────────────────
function TitleBar({ title, onClose, onMinimize, onMaximize, active }) {
  return (
    <div
      style={{
        background: active
          ? "linear-gradient(to right, #000080, #1084d0)"
          : "#808080",
        color: "#fff",
        fontFamily: "'Courier New', monospace",
        fontSize: "16px",
        fontWeight: "bold",
        padding: "3px 4px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        userSelect: "none",
        letterSpacing: "0.5px",
        borderBottom: "1.5px solid #000",
      }}
    >
      <span style={{ flex: 1, paddingLeft: 4 }}>{title}</span>
      <div style={{ display: "flex", gap: 2 }}>
        {onMinimize && (
          <button
            onClick={(e) => { e.stopPropagation(); onMinimize(e); }}
            style={btnStyle}
            title="Minimize"
          >
            _
          </button>
        )}
        {onMaximize && (
          <button
            onClick={(e) => { e.stopPropagation(); onMaximize(e); }}
            style={btnStyle}
            title="Maximize"
          >
            □
          </button>
        )}
        {onClose && (
          <button
            onClick={(e) => { e.stopPropagation(); onClose(e); }}
            style={{ ...btnStyle, fontWeight: "bold", cursor: "pointer" }}
            title="Close"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}

const btnStyle = {
  width: 22,
  height: 18,
  background: "#c0c0c0",
  border: "1.5px solid #000",
  color: "#000",
  fontSize: "14px",
  fontFamily: "monospace",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 0,
  lineHeight: 1,
};

// ─── NOTEPAD MODAL ───────────────────────────────────────────────────────────
function NotepadWindow({ folder, zIndex, onClose, onFocus, offsetIndex }) {
  const dragControls = useDragControls();
  const constraintsRef = useRef(null);

  return (
    <motion.div
      drag
      dragControls={dragControls}
      dragMomentum={false}
      dragElastic={0}
      initial={{ opacity: 0, scale: 0.85, x: offsetIndex * 28, y: offsetIndex * 22 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.15 } }}
      transition={{ type: "spring", stiffness: 300, damping: 28 }}
      onPointerDown={onFocus}
      style={{
        position: "absolute",
        top: 60 + offsetIndex * 28,
        left: 60 + offsetIndex * 28,
        zIndex,
        width: 580,
        maxWidth: "92vw",
        boxShadow: "4px 4px 0px #000",
        border: "2px solid #000",
        cursor: "default",
        fontFamily: "'Courier New', monospace",
      }}
    >
      {/* Drag handle = title bar */}
      <div onPointerDown={(e) => dragControls.start(e)} style={{ cursor: "move" }}>
        <TitleBar
          title={`Notepad – ${folder.filename}`}
          onClose={onClose}
          active={true}
        />
      </div>

      {/* Menu strip */}
      <div
        style={{
          background: "#c0c0c0",
          borderBottom: "1.5px solid #808080",
          padding: "3px 8px",
          fontSize: 15,
          display: "flex",
          gap: 18,
          color: "#000",
        }}
      >
        {["File", "Edit", "Search", "Help"].map((m) => (
          <span key={m} style={{ cursor: "pointer", padding: "1px 4px" }}
            onMouseEnter={e => e.target.style.background = "#000080"}
            onMouseLeave={e => e.target.style.background = "transparent"}
          >
            {m}
          </span>
        ))}
      </div>

      {/* Content */}
      <div
        style={{
          background: "#fff",
          padding: "16px 18px",
          color: "#000",
          fontSize: 16,
          lineHeight: 1.7,
          maxHeight: 420,
          overflowY: "auto",
        }}
      >
        <div style={{ marginBottom: 10 }}>
          <span style={{ fontWeight: "bold" }}>[ROLE]:</span>{" "}
          {folder.content.role}
        </div>
        <div style={{ marginBottom: 10 }}>
          <span style={{ fontWeight: "bold" }}>[STACK]:</span>{" "}
          {folder.content.stack}
        </div>
        <div
          style={{
            borderTop: "1px dashed #888",
            marginBottom: 12,
            paddingTop: 6,
            color: "#555",
            fontSize: 14,
          }}
        >
          {"─".repeat(60)}
        </div>
        {folder.content.bullets.map((b, i) => (
          <div key={i} style={{ marginBottom: 12, paddingLeft: 10 }}>
            <span style={{ color: "#000" }}>{"* "}</span>
            <span style={{ fontWeight: "bold" }}>{b.title}</span>{" "}
            <span style={{ color: "#222" }}>{b.body}</span>
          </div>
        ))}
      </div>

      {/* Status bar */}
      <div
        style={{
          background: "#c0c0c0",
          borderTop: "1.5px solid #808080",
          padding: "3px 10px",
          fontSize: 14,
          color: "#444",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>READ-ONLY</span>
        <span>{folder.filename}</span>
      </div>
    </motion.div>
  );
}

// ─── GRID BACKGROUND ─────────────────────────────────────────────────────────
function DarkGrid({ onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        width: "100%",
        height: "100%",
        background: "#0a0a0a",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Grid lines */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(0,200,180,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,180,0.08) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        style={{ textAlign: "center", zIndex: 1 }}
      >
        <div
          style={{
            fontFamily: "'Courier New', monospace",
            color: "#0e7c7b",
            fontSize: 13,
            letterSpacing: 4,
            marginBottom: 16,
            opacity: 0.7,
          }}
        >
          SECTION_02 // EXPERIENCE_LOGS
        </div>
        <div
          style={{
            fontFamily: "'Courier New', monospace",
            color: "#e0e0e0",
            fontSize: 32,
            fontWeight: "bold",
            letterSpacing: 2,
            marginBottom: 8,
          }}
        >
          [02 // RETRO_PROGRAM_MANAGER]
        </div>
        <motion.div
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          style={{
            fontFamily: "'Courier New', monospace",
            color: "#0e7c7b",
            fontSize: 15,
            marginTop: 24,
            letterSpacing: 2,
          }}
        >
          ▶ CLICK TO INITIALIZE
        </motion.div>
      </motion.div>
    </div>
  );
}

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
export default function RetroExperience() {
  const navigate = useNavigate();
  const [showContent, setShowContent] = useState(false);
  const [openWindows, setOpenWindows] = useState([]);
  const [zCounters, setZCounters] = useState({});
  const [globalZ, setGlobalZ] = useState(10);
  const [menuOpen, setMenuOpen] = useState(null);
  const desktopRef = useRef(null);
  const inkRef = useRef(null);

  useEffect(() => {
    const ink = inkRef.current;
    if (!ink) { setShowContent(true); return; }
    const wrap = ink.querySelector(".wrap");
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

  const openFolder = (folder) => {
    if (openWindows.find((w) => w.id === folder.id)) {
      bringToFront(folder.id);
      return;
    }
    const newZ = globalZ + 1;
    setGlobalZ(newZ);
    setOpenWindows((prev) => [...prev, folder]);
    setZCounters((prev) => ({ ...prev, [folder.id]: newZ }));
  };

  const closeWindow = (id) => {
    setOpenWindows((prev) => prev.filter((w) => w.id !== id));
  };

  const bringToFront = useCallback(
    (id) => {
      const newZ = globalZ + 1;
      setGlobalZ(newZ);
      setZCounters((prev) => ({ ...prev, [id]: newZ }));
    },
    [globalZ]
  );

  return (
    <>
      <style>{`
        *, *::before, *::after { cursor:none !important; }
.exp-ink {
  position: fixed;
  inset: 0;
  z-index: 400;
  pointer-events: none;
  visibility: hidden;
}
.exp-ink.on { visibility: visible; }
.exp-ink .wrap {
  position: absolute;
  left: var(--ix, 50%);
  top: var(--iy, 50%);
  width: 0;
  height: 0;
  transform: scale(0);
  transition: transform 1s cubic-bezier(0.45, 0, 0.18, 1);
}
.exp-ink .b {
  position: absolute;
  left: -300px;
  top: -300px;
  width: 600px;
  height: 600px;
  background: #a8e6cf;
  filter: url(#goo);
  border-radius: 42% 58% 63% 37% / 41% 44% 56% 59%;
  animation: blobmorph 7s ease-in-out infinite, blobspin 24s linear infinite;
}
@keyframes blobmorph {
  0%, 100% { border-radius: 42% 58% 63% 37% / 41% 44% 56% 59%; }
  33% { border-radius: 62% 38% 40% 60% / 56% 58% 42% 44%; }
  66% { border-radius: 40% 60% 56% 44% / 60% 40% 62% 38%; }
}
@keyframes blobspin {
  to { transform: rotate(360deg); }
}
@media (max-width:768px){
  .exp-folder-grid { gap:20px !important; padding:18px 16px !important; }
  .exp-sidepanel { width:100px !important; padding:10px !important; font-size:12px !important; }
  .exp-sidepanel svg { transform:scale(0.8); }
}
@media (max-width:480px){
  .exp-folder-grid { gap:14px !important; padding:12px 10px !important; }
  .exp-sidepanel { display:none !important; }
}
`}</style>

      <Cursor color="#a8e6cf" />
      {/* Gooey ink transition */}
      <div className="exp-ink" ref={inkRef}>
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

      {showContent && (
        <div
          style={{
            width: "100%",
            height: "100vh",
            overflow: "hidden",
            position: "relative",
            fontFamily: "'Courier New', monospace",
          }}
        >
          <div
            key="desktop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            ref={desktopRef}
            style={{
              position: "absolute",
              inset: 0,
              background: "#3b7ca3",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {/* ── PROGRAM MANAGER WINDOW ── */}
            <div
              style={{
                width: "min(820px, 95vw)",
                background: "#c0c0c0",
                border: "2px solid #000",
                boxShadow: "5px 5px 0px #000",
                position: "relative",
                zIndex: 5,
              }}
            >
                  {/* Title Bar */}
                  <div
                    style={{
                      background: "linear-gradient(to right, #000080, #1084d0)",
                      color: "#fff",
                      fontFamily: "'Courier New', monospace",
                      fontSize: 17,
                      fontWeight: "bold",
                      padding: "5px 8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      borderBottom: "1.5px solid #000",
                      letterSpacing: 0.5,
                    }}
                  >
                    <span style={{ paddingLeft: 4 }}>
                      Program Manager – [Experience_Logs]
                    </span>
                    <div style={{ display: "flex", gap: 2 }}>
                      <button style={btnStyle}>_</button>
                      <button style={btnStyle}>□</button>
                      <button style={btnStyle}>✕</button>
                    </div>
                  </div>

              {/* Menu Strip */}
              <div
                style={{
                  background: "#c0c0c0",
                  borderBottom: "1.5px solid #808080",
                  padding: "3px 10px",
                  fontSize: 16,
                  display: "flex",
                  gap: 0,
                  position: "relative",
                }}
              >
                {["File", "View", "Options"].map((item) => (
                  <div key={item} style={{ position: "relative" }}>
                    <button
                      onClick={() =>
                        setMenuOpen(menuOpen === item ? null : item)
                      }
                      style={{
                        background: menuOpen === item ? "#000080" : "transparent",
                        color: menuOpen === item ? "#fff" : "#000",
                        border: "none",
                        padding: "3px 12px",
                        fontFamily: "inherit",
                        fontSize: 16,
                        cursor: "pointer",
                      }}
                    >
                      {item}
                    </button>
                    {menuOpen === item && (
                      <div
                        style={{
                          position: "absolute",
                          top: "100%",
                          left: 0,
                          background: "#c0c0c0",
                          border: "1.5px solid #000",
                          boxShadow: "2px 2px 0 #000",
                          zIndex: 999,
                          minWidth: 120,
                          fontSize: 14,
                        }}
                      >
                        {["Open", "Close", "Exit"].map((opt) => (
                          <div
                            key={opt}
                            onClick={() => {
                              setMenuOpen(null);
                              if (opt === "Exit") setShowContent(false);
                            }}
                            style={{
                            padding: "5px 14px",
                            cursor: "pointer",
                            fontSize: 14,
                            }}
                            onMouseEnter={(e) => {
                              e.target.style.background = "#000080";
                              e.target.style.color = "#fff";
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.background = "transparent";
                              e.target.style.color = "#000";
                            }}
                          >
                            {opt}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Inner Main panel */}
              <div style={{ display: "flex", background: "#c0c0c0", padding: 8, gap: 8 }}>
                {/* Main directory */}
                <div
                  style={{
                    flex: 1,
                    border: "2px solid #808080",
                    borderRight: "2px solid #fff",
                    borderBottom: "2px solid #fff",
                    background: "#fff",
                  }}
                >
                  {/* Sub-panel header */}
                  <div
                    style={{
                      background: "linear-gradient(to right,#5a8db0,#7ab0d0)",
                      color: "#fff",
                      fontFamily: "'Courier New', monospace",
                      fontSize: 14,
                      fontWeight: "bold",
                      textAlign: "center",
                      padding: "3px",
                      borderBottom: "1.5px solid #000",
                      letterSpacing: 1,
                    }}
                  >
                    Main
                  </div>

                  {/* Folder grid */}
                  <div
                    className="exp-folder-grid"
                    style={{
                      display: "flex",
                      gap: 32,
                      padding: "28px 32px",
                      justifyContent: "center",
                      flexWrap: "wrap",
                    }}
                  >
                    {FOLDERS.map((folder) => (
                      <motion.div
                        key={folder.id}
                        className="folder-icon"
                        whileHover={{ scale: 1.06 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => openFolder(folder)}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 10,
                          width: 100,
                        }}
                      >
                        <FolderIcon />
                        <span
                          style={{
                            fontFamily: "'Courier New', monospace",
                            fontSize: 14,
                            textAlign: "center",
                            lineHeight: 1.4,
                            wordBreak: "break-all",
                            padding: "2px 4px",
                            background: openWindows.find((w) => w.id === folder.id)
                              ? "#000080"
                              : "transparent",
                            color: openWindows.find((w) => w.id === folder.id)
                              ? "#fff"
                              : "#000",
                          }}
                        >
                          {folder.label}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Side panel (cream) */}
                <div
                  className="exp-sidepanel"
                  style={{
                    width: 140,
                    background: "#f5f0d8",
                    border: "2px solid #808080",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    padding: 14,
                    gap: 12,
                    fontSize: 14,
                    color: "#555",
                    fontFamily: "'Courier New', monospace",
                  }}
                >
                  <DocIcon />
                  <span style={{ textAlign: "center", lineHeight: 1.5 }}>
                    Click any folder to open
                  </span>
                  <div
                    style={{
                      borderTop: "1px solid #aaa",
                      width: "100%",
                      paddingTop: 10,
                      textAlign: "center",
                    }}
                  >
                    <div style={{ fontSize: 14 }}>{openWindows.length} file(s) open</div>
                  </div>
                </div>
              </div>

              {/* Status bar */}
              <div
                style={{
                  background: "#c0c0c0",
                  borderTop: "1.5px solid #808080",
                  padding: "4px 12px",
                  fontSize: 15,
                  display: "flex",
                  justifyContent: "space-between",
                  color: "#333",
                  fontFamily: "'Courier New', monospace",
                }}
              >
                <span>2 object(s)</span>
                <span>EXPERIENCE_LOGS</span>
              </div>
            </div>

            {/* ── NOTEPAD WINDOWS (floating above) ── */}
            <AnimatePresence>
              {openWindows.map((folder, i) => (
                <NotepadWindow
                  key={folder.id}
                  folder={folder}
                  zIndex={zCounters[folder.id] || 10}
                  onClose={() => closeWindow(folder.id)}
                  onFocus={() => bringToFront(folder.id)}
                  offsetIndex={i}
                />
              ))}
            </AnimatePresence>
 
            {/* Click outside menus */}
            {menuOpen && (
              <div
                onClick={() => setMenuOpen(null)}
                style={{ position: "fixed", inset: 0, zIndex: 998 }}
              />
            )}
          </div>
          </div>
        )}
    </>
  );
}