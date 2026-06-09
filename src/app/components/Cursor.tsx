import { useState, useEffect, useRef } from "react";

export default function Cursor({ color = "#f5c518", ringColor = "#1a1a1a" }) {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState<{ x: number; y: number; id: number }[]>([]);
  const id = useRef(0);
  useEffect(() => {
    const m = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      id.current++;
      const cur = id.current;
      setTrail(t => [...t.slice(-10), { x: e.clientX, y: e.clientY, id: cur }]);
    };
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, []);
  return (
    <>
      {trail.map((p, i) => (
        <div key={p.id} style={{
          position: "fixed", left: p.x - 3, top: p.y - 3,
          width: 6, height: 6, borderRadius: "50%",
          background: color, opacity: (i + 1) / trail.length * 0.3,
          pointerEvents: "none", zIndex: 9997,
        }} />
      ))}
      <div style={{
        position: "fixed", left: pos.x - 6, top: pos.y - 6,
        width: 12, height: 12, borderRadius: "50%",
        border: `2px solid ${ringColor}`, background: "transparent",
        pointerEvents: "none", zIndex: 9999, mixBlendMode: "multiply",
      }} />
    </>
  );
}
