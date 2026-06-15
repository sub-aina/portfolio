import React from "react"
import { REGISTRY, StampEntry } from "./workbench-data"
import "@/styles/stamps_face.css"

const SCATTER = [
  { fx: 0.255, fy: 0.30, rot: -7 },
  { fx: 0.55,  fy: 0.255, rot: 5 },
  { fx: 0.80,  fy: 0.345, rot: -10 },
  { fx: 0.26,  fy: 0.70, rot: 8 },
  { fx: 0.545, fy: 0.725, rot: -5 },
  { fx: 0.73,  fy: 0.68, rot: -3 },
]

function clamp(v: number, a: number, b: number) { return Math.max(a, Math.min(b, v)) }
function lerp(a: number, b: number, k: number)  { return a + (b - a) * k }

export function StampFace({ data }: { data: StampEntry }) {
  const { palette, face, glow } = data

  const wrapStyle = {
    "--card-1": palette.c1,
    "--card-2": palette.c2,
    "--ink":    palette.ink,
    "--canvas": palette.canvas,
    "--paper":  palette.paper,
  } as React.CSSProperties

  const pmStyle = {
    ...face.postmark.style,
    position:      "absolute",
    color:         "var(--ink)",
    pointerEvents: "none",
    zIndex:        face.postmark.over ? 7 : 1,
  } as React.CSSProperties

  const denomUnit = face.den.unit
    ? <span className="sf-unit">{face.den.unit}</span>
    : null

  return (
    <div className={"pw-stamp" + (glow ? " glow" : "")} style={wrapStyle}>
      <div className="pw-card"><div className="pw-grain" /></div>
      <div className="pw-frame" />
      <div className="pw-perf" />
      <div
        className="pw-pm"
        style={pmStyle}
        dangerouslySetInnerHTML={{ __html: face.postmark.svg }}
      />
      <div className="sf-content">
        <div className="sf-head">
          <span className="sf-postage">{face.postage}</span>
          <span className="sf-denom">
            {face.den.num}{denomUnit}
          </span>
        </div>
        <div className="sf-art">
          <div
            className="sf-motif"
            dangerouslySetInnerHTML={{ __html: face.motif }}
          />
        </div>
        <div className="sf-ticks">{face.index}</div>
        <div className="sf-banner">
          <div className="sf-name">
            {face.brand}
          </div>
          <div className="sf-sub">// {face.parser}</div>
        </div>
      </div>
    </div>
  )
}

function Registry() {
  return (
    <div className="pw-swap-in" key="registry">
      <h2 className="pw-reg-title">The Project<br />Registry</h2>
      <p className="pw-reg-log">
        Six shipped projects spanning full-stack, AI, real-time systems, and low-level engineering.{" "}
        <span className="pw-dim">Select a stamp from the workbench to inspect specifications.</span>
      </p>
      <div className="pw-reg-meta">
        <div className="pw-row"><b>06</b><span>CATALOGUED ARTIFACTS</span></div>
        <div className="pw-row"><b>STATUS</b><span>AWAITING SELECTION<span className="pw-cursor"></span></span></div>
      </div>
    </div>
  )
}

function Dossier({ data }: { data: StampEntry }) {
  const { dossier, hex } = data
  return (
    <div className="pw-dossier pw-swap-in" key={data.id}>
      <div className="pw-crumb">
        <span className="pw-dot"></span>
        <span>• STAMP {hex} . SELECTED</span>
      </div>
      <h1>{dossier.title}</h1>
      <p className="pw-tagline">{dossier.tagline}</p>
      <div className="pw-stack">
        {dossier.stack.map((s) => <span className="pw-chip" key={s}>{s}</span>)}
      </div>
      <div className="pw-feat-label">CORE BEHAVIOR</div>
      <ul className="pw-feats">
        {dossier.features.map((f, i) => (
          <li key={i}><span className="pw-mk">›</span><span>{f}</span></li>
        ))}
      </ul>
      <a
        className="pw-gh"
        href={dossier.github.startsWith("http") ? dossier.github : `https://${dossier.github}`}
        target="_blank"
        rel="noreferrer"
      >
        View Project <span className="pw-arr">↗</span>
      </a>
    </div>
  )
}

interface PhysState {
  dfx: number; dfy: number; baseRot: number
  x: number; y: number; rot: number; sc: number
  tx: number; ty: number; trot: number; tsc: number; z: number
}

/** Read the rendered stamp size from the DOM (respects CSS breakpoints). Uses offsetWidth/Height to avoid transform distortion. */
function getStampSize(wrapRefs: React.MutableRefObject<Record<string, HTMLDivElement | null>>): { sw: number; sh: number } {
  const el = Object.values(wrapRefs.current).find(Boolean)
  if (el) {
    const stamp = el.querySelector(".pw-stamp") as HTMLElement | null
    if (stamp) {
      const w = stamp.offsetWidth, h = stamp.offsetHeight
      if (w > 0) return { sw: w, sh: h }
    }
    const w = el.offsetWidth, h = el.offsetHeight
    if (w > 0) return { sw: w, sh: h }
  }
  return { sw: 480, sh: 640 } // safe default (desktop)
}

function MobileWorkbench({ selected, setSelected }: { selected: string | null; setSelected: (id: string | null) => void }) {
  const data = REGISTRY
  const sel = selected ? data.find((d) => d.id === selected)! : null
  return (
    <div className="pw-mobile-app">
      <div className="pw-mobile-head">
        <span className="pw-sq"></span>
        <span className="pw-mobile-head-label">[02 // PROJECTS_WORKBENCH]</span>
        <span className="pw-mobile-head-count">{data.length} STAMPS</span>
      </div>
      <div className="pw-mobile-registry">
        <span className="pw-mobile-reg-title">The Project Registry</span>
        <span className="pw-mobile-reg-sub">Tap a stamp to inspect</span>
      </div>
      <div className="pw-mobile-grid">
        {data.map((d) => (
          <div
            key={d.id}
            className={"pw-mobile-stamp" + (selected === d.id ? " selected" : "")}
            onClick={() => setSelected(selected === d.id ? null : d.id)}
          >
            <div className="pw-mobile-stamp-inner">
              <StampFace data={d} />
            </div>
          </div>
        ))}
      </div>
      {sel && (
        <div className="pw-mobile-overlay" onClick={() => setSelected(null)}>
          <div className="pw-mobile-modal" onClick={e => e.stopPropagation()}>
            <button className="pw-mobile-close" onClick={() => setSelected(null)}>✕</button>
            <Dossier data={sel} />
          </div>
        </div>
      )}
    </div>
  )
}

function DesktopWorkbench({ selected, setSelected }: { selected: string | null; setSelected: (id: string | null) => void }) {
  const data = REGISTRY
  const [dragId, setDragId] = React.useState<string | null>(null)

  const canvasRef    = React.useRef<HTMLDivElement>(null)
  const wrapRefs     = React.useRef<Record<string, HTMLDivElement | null>>({})
  const phys         = React.useRef<Record<string, PhysState>>({})
  const layout       = React.useRef({ W: 1, H: 1, rest: 0.34, sel: 0.9 })
  const stampSize    = React.useRef({ sw: 480, sh: 640 })
  const drag         = React.useRef<{
    id: string; offX: number; offY: number
    startX: number; startY: number; moved: boolean; t0: number
  } | null>(null)
  const inited       = React.useRef(false)
  const selectedRef  = React.useRef<string | null>(null)
  const zTop         = React.useRef(60)

  React.useEffect(() => { selectedRef.current = selected }, [selected])

  function ensurePhys() {
    data.forEach((d, i) => {
      if (!phys.current[d.id]) {
        const s = SCATTER[i % SCATTER.length]
        phys.current[d.id] = {
          dfx: s.fx, dfy: s.fy, baseRot: s.rot,
          x: 0, y: 0, rot: s.rot, sc: 0.1,
          tx: 0, ty: 0, trot: s.rot, tsc: 0.34,
          z: 10 + i,
        }
      }
    })
  }

  function recomputeLayout() {
    const cv = canvasRef.current
    if (!cv) return
    const { sw, sh } = getStampSize(wrapRefs)
    stampSize.current = { sw, sh }
    const r = cv.getBoundingClientRect()
    const W = r.width, H = r.height
    const rest = clamp((W * 0.176 * (sw / 480)) / sw, 0.22, 0.6)
    const sel  = clamp(Math.min((W * 0.82) / sw, (H * 0.82) / sh), 0.4, 1.18)
    layout.current = { W, H, rest, sel }
    const selId = selectedRef.current
    data.forEach((d) => {
      const p = phys.current[d.id]
      if (!p) return
      if (d.id === selId) {
        p.tx = W / 2; p.ty = H / 2; p.tsc = sel; p.trot = 0
      } else {
        p.tx = p.dfx * W; p.ty = p.dfy * H; p.tsc = rest; p.trot = p.baseRot
      }
    })
    if (!inited.current) {
      data.forEach((d) => {
        const p = phys.current[d.id]
        p.x = p.tx; p.y = p.ty; p.rot = p.trot; p.sc = p.tsc
      })
      inited.current = true
    }
  }

  React.useLayoutEffect(() => {
    ensurePhys()
    requestAnimationFrame(() => { recomputeLayout() })
    let raf: number
    const tick = () => {
      const selId = selectedRef.current
      const { sw, sh } = stampSize.current
      const hw = sw / 2, hh = sh / 2
      for (const d of data) {
        const p  = phys.current[d.id]
        const el = wrapRefs.current[d.id]
        if (!p || !el) continue
        p.x  = lerp(p.x,  p.tx,  0.16)
        p.y  = lerp(p.y,  p.ty,  0.16)
        p.sc = lerp(p.sc, p.tsc, 0.16)
        let leanTarget = p.trot
        if (drag.current && drag.current.id === d.id) {
          leanTarget = p.baseRot + clamp((p.tx - p.x) * 0.12, -14, 14)
        }
        p.rot = lerp(p.rot, leanTarget, 0.18)
        el.style.left      = (p.x - hw) + "px"
        el.style.top       = (p.y - hh) + "px"
        el.style.transform = `rotate(${p.rot.toFixed(2)}deg) scale(${p.sc.toFixed(4)})`
        el.style.zIndex    = String(
          selId === d.id              ? 1000
          : drag.current?.id === d.id ? 900
          : p.z
        )
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    const onResize = () => { requestAnimationFrame(() => recomputeLayout()) }
    window.addEventListener("resize", onResize)
    window.addEventListener("orientationchange", onResize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); window.removeEventListener("orientationchange", onResize) }
  }, [])

  function applyTargets() {
    const { W, H, rest, sel } = layout.current
    const selId = selectedRef.current
    data.forEach((d) => {
      const p = phys.current[d.id]
      if (!p) return
      if (d.id === selId) {
        p.tx = W / 2; p.ty = H / 2; p.tsc = sel; p.trot = 0
      } else {
        p.tx = p.dfx * W; p.ty = p.dfy * H; p.tsc = rest; p.trot = p.baseRot
      }
    })
  }

  function selectStamp(id: string) {
    setSelected(id)
    selectedRef.current = id
    applyTargets()
  }

  function deselect() {
    setSelected(null)
    selectedRef.current = null
    applyTargets()
  }

  function canvasPoint(e: React.PointerEvent) {
    const r = canvasRef.current!.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  function onPointerDown(e: React.PointerEvent, id: string) {
    if (selectedRef.current) return
    const p  = phys.current[id]
    const pt = canvasPoint(e)
    drag.current = {
      id,
      offX: pt.x - p.x, offY: pt.y - p.y,
      startX: e.clientX, startY: e.clientY,
      moved: false, t0: Date.now(),
    }
    p.z = ++zTop.current
    setDragId(id)
    try { (e.target as HTMLElement).setPointerCapture(e.pointerId) } catch (_) {}
  }

  function onPointerMove(e: React.PointerEvent) {
    const dg = drag.current
    if (!dg) return
    const p  = phys.current[dg.id]
    const pt = canvasPoint(e)
    const { W, H, rest } = layout.current
    const { sw, sh }     = stampSize.current
    const hx = (sw / 2) * rest * 0.72
    const hy = (sh / 2) * rest * 0.72
    p.tx = clamp(pt.x - dg.offX, hx, W - hx)
    p.ty = clamp(pt.y - dg.offY, hy, H - hy)
    if (Math.hypot(e.clientX - dg.startX, e.clientY - dg.startY) > 6) dg.moved = true
  }

  function onPointerUp(e: React.PointerEvent, id: string) {
    const dg = drag.current
    if (!dg) return
    try { (e.target as HTMLElement).releasePointerCapture(e.pointerId) } catch (_) {}
    const p = phys.current[id]
    if (!dg.moved && Date.now() - dg.t0 < 400) {
      selectStamp(id)
    } else {
      p.dfx = p.tx / layout.current.W
      p.dfy = p.ty / layout.current.H
    }
    drag.current = null
    setDragId(null)
  }

  function organize() {
    if (selectedRef.current) deselect()
    data.forEach((d, i) => {
      const p = phys.current[d.id]
      p.dfx     = [0.265, 0.5, 0.735][i % 3]
      p.dfy     = [0.345, 0.675][Math.floor(i / 3)]
      p.baseRot = (i % 2 === 0 ? -1 : 1) * (1 + (i % 3))
    })
    applyTargets()
  }

  function shuffle() {
    if (selectedRef.current) deselect()
    data.forEach((d) => {
      const p   = phys.current[d.id]
      p.dfx     = 0.22 + Math.random() * 0.6
      p.dfy     = 0.24 + Math.random() * 0.54
      p.baseRot = Math.random() * 28 - 14
    })
    applyTargets()
  }

  function onCanvasDown(e: React.PointerEvent) {
    if (selectedRef.current && e.target === e.currentTarget) deselect()
  }

  return (
    <div className="pw-app">
      <aside className="pw-info">
        <div className="pw-info-kicker">
          <span className="pw-sq"></span>
          <span>[02&nbsp;&nbsp;//&nbsp;&nbsp;PROJECTS_WORKBENCH]</span>
          <span className="pw-ln"></span>
        </div>
        <div className="pw-info-body">
          {selected
            ? <Dossier data={data.find((d) => d.id === selected)!} />
            : <Registry />}
        </div>
      </aside>

      <main className="pw-desk">
        <div className="pw-desk-grid"></div>
        <div className="pw-desk-vignette"></div>

        <div className="pw-desk-tools">
          {selected ? (
            <button className="pw-tool pw-close" onClick={deselect}>✕&nbsp;&nbsp;Close inspector</button>
          ) : (
            <>
              <button className="pw-tool" onClick={organize}>
                <span className="pw-gi"><i></i><i></i><i></i><i></i></span>
                <span><span className="pw-br">[ </span>Organize<span className="pw-br"> ]</span></span>
              </button>
              <button className="pw-tool" onClick={shuffle}>
                <span className="pw-sh"></span>
                <span><span className="pw-br">[ </span>Shuffle<span className="pw-br"> ]</span></span>
              </button>
            </>
          )}
          <span className="pw-tool-spacer"></span>
        </div>

        <div className="pw-canvas" ref={canvasRef} onPointerDown={onCanvasDown}>
          {data.map((d) => {
            const cls =
              "pw-stamp-wrap" +
              (selected === d.id       ? " is-selected" : "") +
              (selected && selected !== d.id ? " is-blurred"  : "") +
              (dragId   === d.id       ? " is-drag"     : "")
            return (
              <div
                key={d.id}
                className={cls}
                ref={(el) => { wrapRefs.current[d.id] = el }}
                onPointerDown={(e) => onPointerDown(e, d.id)}
                onPointerMove={onPointerMove}
                onPointerUp={(e)   => onPointerUp(e, d.id)}
              >
                <StampFace data={d} />
              </div>
            )
          })}
        </div>

        <div className="pw-desk-status">
          <span className="pw-grp">
            <b>WORKBENCH</b><span>DESK&nbsp;01</span>
          </span>
          <span className="pw-grp">
            {selected
              ? <span>INSPECTING&nbsp;·&nbsp;<b>{data.find((d) => d.id === selected)!.dossier.title}</b></span>
              : <span>DRAG&nbsp;·&nbsp;CLICK TO INSPECT</span>}
            <span>{data.length}&nbsp;//&nbsp;{data.length}</span>
          </span>
        </div>
      </main>
    </div>
  )
}

export default function Workbench() {
  const [selected, setSelected] = React.useState<string | null>(null)
  const [mobile, setMobile] = React.useState(false)

  React.useEffect(() => {
    const check = () => setMobile(window.innerWidth <= 820)
    check()
    window.addEventListener("resize", check)
    return () => window.removeEventListener("resize", check)
  }, [])

  if (mobile) return <MobileWorkbench selected={selected} setSelected={setSelected} />
  return <DesktopWorkbench selected={selected} setSelected={setSelected} />
}