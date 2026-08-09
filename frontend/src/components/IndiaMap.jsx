import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/* ── Per-state fill colours ── */
const PALETTE = {
  INRJ:'#f4a261', INGJ:'#e9c46a', INMP:'#2a9d8f', INMH:'#e76f51',
  INKA:'#457b9d', INAP:'#a8dadc', INTG:'#6d6875', INTN:'#b5838d',
  INKL:'#6b9e73', INOR:'#f7a072', INWB:'#9ecae1', INJH:'#c49a6c',
  INBR:'#ffb347', INUP:'#77b5b0', INAR:'#a3cef1', INAS:'#b7d7a8',
  INMN:'#d4a5a5', INML:'#c3b1e1', INMZ:'#f9c8c8', INNL:'#b2dfdb',
  INSK:'#ffe082', INTR:'#f48fb1', INUT:'#80cbc4', INHP:'#ce93d8',
  INPB:'#ffcc80', INHR:'#e6ee9c', INDL:'#ef9a9a', INCH:'#80deea',
  INJK:'#b39ddb', INLA:'#c5e1a5', INCT:'#ffab91', INGA:'#80cbc4',
  INLD:'#a5d6a7', INDH:'#ffe0b2', INPY:'#f48fb1', INAN:'#81d4fa',
}
const DEFAULT_FILL = '#b8d4e8'

const NAMES = {
  INAN:'Andaman & Nicobar', INTG:'Telangana',          INAP:'Andhra Pradesh',
  INAR:'Arunachal Pradesh',  INAS:'Assam',              INBR:'Bihar',
  INCH:'Chandigarh',         INCT:'Chhattisgarh',       INDH:'Dadra & Nagar Haveli',
  INDL:'Delhi',              INGA:'Goa',                INGJ:'Gujarat',
  INHR:'Haryana',            INHP:'Himachal Pradesh',   INJH:'Jharkhand',
  INKA:'Karnataka',          INKL:'Kerala',             INMP:'Madhya Pradesh',
  INMH:'Maharashtra',        INMN:'Manipur',            INML:'Meghalaya',
  INMZ:'Mizoram',            INNL:'Nagaland',           INOR:'Odisha',
  INPY:'Puducherry',         INPB:'Punjab',             INRJ:'Rajasthan',
  INSK:'Sikkim',             INTN:'Tamil Nadu',         INTR:'Tripura',
  INUP:'Uttar Pradesh',      INUT:'Uttarakhand',        INWB:'West Bengal',
  INLD:'Lakshadweep',        INJK:'Jammu & Kashmir',    INLA:'Ladakh',
}

export default function IndiaMap({ onStateClick }) {
  const [hovered,     setHovered]     = useState(null)
  const [active,      setActive]      = useState(null)
  const [tooltip,     setTooltip]     = useState({ visible:false, x:0, y:0, name:'' })
  const [svgReady,    setSvgReady]    = useState(false)
  const containerRef  = useRef(null)
  const svgWrapRef    = useRef(null)

  /* ── Inject SVG from public folder ── */
  useEffect(() => {
    fetch('/india_map.svg')
      .then(r => r.text())
      .then(raw => {
        if (!svgWrapRef.current) return

        // Strip XML declaration & comments, inject into wrapper div
        const cleaned = raw
          .replace(/<\?xml[^?]*\?>/g, '')
          .replace(/<!--[\s\S]*?-->/g, '')
          .trim()

        svgWrapRef.current.innerHTML = cleaned

        // Force SVG to fill container
        const svgEl = svgWrapRef.current.querySelector('svg')
        if (svgEl) {
          svgEl.setAttribute('width',  '100%')
          svgEl.setAttribute('height', '100%')
          svgEl.style.display = 'block'
          svgEl.style.width   = '100%'
          svgEl.style.height  = 'auto'
        }

        setSvgReady(true)   // trigger the event-listener effect
      })
      .catch(console.error)
  }, [])

  /* ── Attach hover / click handlers AFTER SVG is in the DOM ── */
  useEffect(() => {
    if (!svgReady || !svgWrapRef.current) return

    const allPaths = Array.from(
      svgWrapRef.current.querySelectorAll('path[id^="IN"]')
    )

    // Group paths by state id (some states have multiple island paths)
    const stateMap = {}
    allPaths.forEach(p => {
      const id = p.getAttribute('id')
      if (!stateMap[id]) stateMap[id] = []
      stateMap[id].push(p)
    })

    // Apply base fill colours
    Object.entries(stateMap).forEach(([id, paths]) => {
      const colour = PALETTE[id] || DEFAULT_FILL
      paths.forEach(p => {
        p.setAttribute('fill', colour)
        p.style.cursor = 'pointer'
        p.style.transition = 'filter 0.22s ease, transform 0.22s ease, opacity 0.22s ease'
        // transform-box ensures scale uses each path's own bounding box
        p.style.transformBox    = 'fill-box'
        p.style.transformOrigin = 'center'
      })
    })

    /* Helper to lift / restore a group of paths */
    const lift = (id) => {
      const paths = stateMap[id]
      if (!paths) return
      paths.forEach(p => {
        p.style.transform = 'scale(1.06)'
        p.style.filter    = [
          'drop-shadow(2px 6px 8px rgba(0,0,0,0.55))',
          'drop-shadow(-1px -2px 4px rgba(0,0,0,0.2))',
          'brightness(1.18)',
        ].join(' ')
        p.style.zIndex    = '99'
      })
    }
    const lower = (id) => {
      const paths = stateMap[id]
      if (!paths) return
      paths.forEach(p => {
        p.style.transform = ''
        p.style.filter    = ''
        p.style.zIndex    = ''
      })
    }
    const dimAll  = () => allPaths.forEach(p => { p.style.opacity = '0.45' })
    const undimAll= () => allPaths.forEach(p => { p.style.opacity = '' })

    /* Per-state event listeners */
    const handlers = []
    Object.entries(stateMap).forEach(([id, paths]) => {
      const name = NAMES[id] || id

      const onEnter = () => {
        setHovered(id)
        lift(id)
      }
      const onLeave = () => {
        setHovered(null)
        lower(id)
        setTooltip(t => ({ ...t, visible: false }))
      }
      const onMove = (e) => {
        const rect = containerRef.current?.getBoundingClientRect()
        if (!rect) return
        setTooltip({ visible:true, x: e.clientX-rect.left+14, y: e.clientY-rect.top-44, name })
      }
      const onClick = () => {
        setActive(prev => {
          if (prev === id) {
            undimAll()
            lower(id)
            return null
          }
          // dim all, lift active
          dimAll()
          paths.forEach(p => { p.style.opacity = '1' })
          lift(id)
          onStateClick?.({ id, name })
          return id
        })
      }

      paths.forEach(p => {
        p.addEventListener('mouseenter', onEnter)
        p.addEventListener('mouseleave', onLeave)
        p.addEventListener('mousemove',  onMove)
        p.addEventListener('click',      onClick)
      })

      handlers.push({ paths, onEnter, onLeave, onMove, onClick })
    })

    return () => {
      handlers.forEach(({ paths, onEnter, onLeave, onMove, onClick }) => {
        paths.forEach(p => {
          p.removeEventListener('mouseenter', onEnter)
          p.removeEventListener('mouseleave', onLeave)
          p.removeEventListener('mousemove',  onMove)
          p.removeEventListener('click',      onClick)
        })
      })
    }
  }, [svgReady, onStateClick])

  return (
    <div ref={containerRef} className="relative w-full select-none">

      {/* Loading skeleton */}
      {!svgReady && (
        <div className="w-full aspect-square rounded-2xl bg-white/10 animate-pulse flex items-center justify-center">
          <span className="text-white/40 text-sm">Loading map…</span>
        </div>
      )}

      {/* SVG container — ref is populated by innerHTML in useEffect */}
      <div
        ref={svgWrapRef}
        className="w-full"
        style={{ display: svgReady ? 'block' : 'none', lineHeight: 0 }}
      />

      {/* Tooltip */}
      <AnimatePresence>
        {tooltip.visible && (
          <motion.div
            key="tip"
            initial={{ opacity:0, y:6,  scale:0.9 }}
            animate={{ opacity:1, y:0,  scale:1   }}
            exit={{    opacity:0, y:6,  scale:0.9 }}
            transition={{ duration:0.13 }}
            className="pointer-events-none absolute z-50 px-3 py-1.5 rounded-xl
                       bg-blue-950/90 backdrop-blur-sm text-white text-xs font-bold
                       shadow-2xl whitespace-nowrap border border-white/15"
            style={{ left: tooltip.x, top: tooltip.y }}
          >
            {tooltip.name}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active-state badge */}
      <AnimatePresence>
        {active && (
          <motion.button
            key="badge"
            initial={{ opacity:0, scale:0.8, y:10 }}
            animate={{ opacity:1, scale:1,   y:0  }}
            exit={{    opacity:0, scale:0.8, y:10 }}
            onClick={() => {
              // reset all states
              if (svgWrapRef.current) {
                svgWrapRef.current.querySelectorAll('path[id^="IN"]').forEach(p => {
                  p.style.opacity   = ''
                  p.style.transform = ''
                  p.style.filter    = ''
                })
              }
              setActive(null)
            }}
            className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2
                       px-4 py-2 rounded-full bg-orange-500 text-white text-xs font-bold
                       shadow-lg hover:bg-orange-400 transition-colors cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-white animate-pulse inline-block"/>
            {NAMES[active]} &nbsp;·&nbsp; click to deselect
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
