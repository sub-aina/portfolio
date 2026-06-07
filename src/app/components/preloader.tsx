import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { motion, useAnimation } from "motion/react";

const TICKER =
  "SOFTWARE ENGINEER · AI PIPELINES · FULL STACK DEVELOPMENT · CREATIVE CODING · INTERACTION DESIGN · ";

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const pathControls = useAnimation();
  const navigate = useNavigate();

  useEffect(() => {
    const duration = 2000;
    const startTime = Date.now();

    const tick = () => {
      const elapsed = Date.now() - startTime;
      const p = Math.min((elapsed / duration) * 100, 100);
      setProgress(Math.floor(p));
      if (p < 100) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => navigate("/home", { replace: true }), 400);
      }
    };

    requestAnimationFrame(tick);
    pathControls.start({ pathLength: 1, transition: { duration: 2, ease: "easeInOut" } });
  }, [navigate, pathControls]);

  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-hidden"
      style={{ background: "#0A0A0A" }}
      initial={{ opacity: 1 }}
      animate={{ opacity: progress >= 100 ? 0 : 1 }}
      transition={{ duration: 0.8, delay: progress >= 100 ? 0.5 : 0 }}
    >
      <style>{`
        @keyframes ticker-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .preloader-ticker {
          display: flex;
          width: max-content;
          animation: ticker-scroll 32s linear infinite;
          will-change: transform;
        }
      `}</style>

      {/* ─── Dot grid ─────────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.35) 1px, transparent 1px)",
          backgroundSize: "38px 38px",
          opacity: 0.025,
        }}
      />

      {/* ─── Marquee ticker ───────────────────────────── */}
      <div
        className="absolute top-0 left-0 right-0 overflow-hidden pointer-events-none"
        style={{ zIndex: 1 }}
      >
        <div className="preloader-ticker">
          {[0, 1].map((i) => (
            <span
              key={i}
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "clamp(60px, 9.5vw, 128px)",
                fontStyle: "italic",
                WebkitTextStroke: "1px rgba(255,255,255,0.085)",
                color: "transparent",
                letterSpacing: "-0.02em",
                lineHeight: 1.08,
                whiteSpace: "nowrap",
                paddingRight: "6vw",
                userSelect: "none",
              }}
            >
              {TICKER}
            </span>
          ))}
        </div>
      </div>

      {/* ─── Top-left name ────────────────────────────── */}
      <motion.p
        className="absolute left-10 md:left-14 m-0"
        style={{
          top: "17%",
          zIndex: 2,
          fontFamily: "'Space Mono', monospace",
          fontSize: "11px",
          letterSpacing: "0.24em",
          color: "rgba(255,255,255,0.88)",
          textTransform: "uppercase",
        }}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
      >
        [SUBAINA MUNIB]
      </motion.p>

      {/* ─── Top-right descriptor ─────────────────────── */}
      <motion.div
        className="absolute right-10 md:right-14 text-right"
        style={{ top: "17%", zIndex: 2 }}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35 }}
      >
        {["SOFTWARE ENGINEER THAT", "OCCASIONALLY DESIGNS"].map((line) => (
          <p
            key={line}
            className="m-0"
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "10px",
              letterSpacing: "0.17em",
              color: "rgba(255,255,255,0.46)",
              textTransform: "uppercase",
              lineHeight: 1.7,
            }}
          >
            {line}
          </p>
        ))}
      </motion.div>

      {/* ─── Signature + accent dot ───────────────────── */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ zIndex: 2 }}
      >
        {/* Offset accent dot — appears after signature is mostly drawn */}
        <motion.div
          style={{
            position: "absolute",
            width: "9px",
            height: "9px",
            borderRadius: "50%",
            background: "#D4A574",
            boxShadow: "0 0 14px 2px rgba(212,165,116,0.65)",
            left: "calc(50% - 148px)",
            top: "calc(50% - 28px)",
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45, delay: 6.8 }}
        />

        {/* Organic signature SVG — "SM" flowing cursive */}
        <svg
          viewBox="0 0 280 170"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "clamp(200px, 24vw, 320px)", height: "auto" }}
        >
          <motion.path
            d={`
              M 52 98
              C 54 74, 72 50, 98 59
              C 124 68, 120 104, 101 112
              C 82 120, 60 106, 64 87
              C 68 68, 90 60, 115 72
              C 140 85, 140 118, 121 128
              C 102 138, 80 124, 84 104
              L 88 40
              C 88 26, 100 18, 115 26
              C 132 36, 134 60, 122 70
              C 110 80, 98 68, 100 55
              L 104 20
              C 104 8, 118 2, 133 10
              C 150 20, 150 48, 137 58
              C 130 63, 138 58, 138 58
              L 140 152
              C 140 160, 134 166, 126 162
            `}
            stroke="#D4A574"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={pathControls}
            style={{ filter: "drop-shadow(0 0 7px rgba(212,165,116,0.30))" }}
          />
        </svg>
      </div>

      {/* ─── Bottom bar ───────────────────────────────── */}
      <div
        className="absolute left-10 right-10 md:left-14 md:right-14"
        style={{ bottom: "6%", zIndex: 2 }}
      >
        <motion.div
          className="relative"
          style={{ height: "clamp(58px, 8vw, 96px)" }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
        >
          {/* Large percentage — right side, baseline at dashed line */}
          <div
            className="absolute right-0 bottom-0"
            style={{ lineHeight: 0.92, marginBottom: "-2px" }}
          >
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "clamp(52px, 8vw, 96px)",
                fontWeight: 700,
                color: "rgba(255,255,255,0.92)",
                letterSpacing: "-0.04em",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {progress.toString().padStart(2, "0")}%
            </span>
          </div>

          {/* Dashed line with terminal dots */}
          <div
            className="absolute bottom-0 left-0 right-0 flex items-center"
            style={{ gap: 0 }}
          >
            <div
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.22)",
                flexShrink: 0,
              }}
            />
            <div
              style={{
                flex: 1,
                borderTop: "1px dashed rgba(255,255,255,0.18)",
                margin: "0 2px",
              }}
            />
            <div
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.22)",
                flexShrink: 0,
              }}
            />
          </div>

          {/* Labels sit on the dashed line — bg punches through */}
          <div
            className="absolute bottom-0 left-0 right-0 flex items-center"
            style={{ transform: "translateY(0px)" }}
          >
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "10px",
                letterSpacing: "0.14em",
                color: "rgba(255,255,255,0.36)",
                background: "#0A0A0A",
                paddingLeft: "4px",
                paddingRight: "8px",
                marginLeft: "6px",
                flexShrink: 0,
              }}
            >
              ©2026
            </span>
            <div style={{ flex: 1 }} />
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "10px",
                letterSpacing: "0.22em",
                color: "rgba(255,255,255,0.58)",
                textTransform: "uppercase",
                background: "#0A0A0A",
                padding: "0 10px",
                flexShrink: 0,
              }}
            >
              LOADING...
            </span>
            <div style={{ flex: 1 }} />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
