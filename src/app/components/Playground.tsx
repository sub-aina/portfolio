import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router"
import "../../styles/playground.css"
import "../../styles/projects-workbench.css"
import Workbench from "../stamps/Workbench"
import Cursor from "./Cursor"

export function Playground() {
  const navigate = useNavigate()
  const inkRef = useRef<HTMLDivElement>(null)
  const [showWorkbench, setShowWorkbench] = useState(false)

  useEffect(() => {
    const ink = inkRef.current
    if (!ink) return
    const wrap = ink.querySelector(".wrap") as HTMLElement
    if (!wrap) return

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) {
      setShowWorkbench(true)
      return
    }

    ink.style.setProperty("--ix", "57%")
    ink.style.setProperty("--iy", "54px")
    ink.classList.add("on")
    wrap.style.transition = "none"
    wrap.style.transform = "scale(13)"

    void ink.offsetWidth

    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        wrap.style.transition = "transform 1.05s cubic-bezier(.5,0,.15,1)"
        wrap.style.transform = "scale(0)"
      })
    )

    const timer = setTimeout(() => {
      ink.classList.remove("on")
      setShowWorkbench(true)
    }, 1200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <style>{`*, *::before, *::after { cursor:none !important; }`}</style>
      <Cursor color="#f5c518" />
      <div onClick={() => navigate('/home')} style={{
        position:"fixed", top:16, left:16, zIndex:99999,
        fontFamily:"'Share Tech Mono',monospace", fontSize:11,
        background:"#1a1a1a", color:"#f5c518", border:"2px solid #f5c518",
        padding:"6px 14px", letterSpacing:"0.1em", cursor:"none",
        boxShadow:"3px 3px 0 #f5c518",
      }}>← BACK</div>
      {showWorkbench ? (
        <Workbench />
      ) : (
        <>
          <div className="pg-ink" ref={inkRef}>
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
        </>
      )}
    </>
  )
}
