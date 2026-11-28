'use client'
import { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react'
import { DWELL, TOTAL_MS } from '@/lib/data'

const Ctx = createContext(null)
export const useExp = () => useContext(Ctx)

export function ExperienceProvider({ children }) {
  const [active, setActive] = useState(-1)
  const [running, setRunning] = useState(true)
  const [remaining, setRemaining] = useState(TOTAL_MS)
  const [segFill, setSegFill] = useState(Array(7).fill(0))
  const [selStart, setSelStart] = useState(null)
  const [rating, setRating] = useState(0)
  const [toastMsg, setToastMsg] = useState(null)

  const statsRef = useRef(Array(7).fill(0))
  const dwellRef = useRef(0)
  const remainingRef = useRef(TOTAL_MS)
  const activeRef = useRef(-1)
  const runningRef = useRef(true)
  const toastT = useRef(null)

  const toast = useCallback(m => {
    setToastMsg(m)
    clearTimeout(toastT.current)
    toastT.current = setTimeout(() => setToastMsg(null), 2800)
  }, [])

  const go = useCallback(i => {
    document.getElementById('sec' + i)?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const resetDwell = useCallback(() => { if (runningRef.current) dwellRef.current = 0 }, [])

  const setActiveSafe = useCallback(i => {
    if (i === activeRef.current || i < 0) return
    activeRef.current = i; dwellRef.current = 0; setActive(i)
  }, [])

  /* Détection de l'écran actif (snap scroll) */
  useEffect(() => {
    const els = [...document.querySelectorAll('.sec')]
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && e.intersectionRatio > .55) setActiveSafe(els.indexOf(e.target))
    }), { threshold: [.55] })
    els.forEach(e => io.observe(e))
    setActiveSafe(0)
    return () => io.disconnect()
  }, [setActiveSafe])

  /* Moteur : compte à rebours + auto-avance pondérée + stats d'attention */
  useEffect(() => {
    let last = performance.now()
    const id = setInterval(() => {
      const now = performance.now(), dt = now - last; last = now
      if (document.hidden) return
      const a = activeRef.current; if (a < 0) return
      statsRef.current[a] += dt
      if (runningRef.current) {
        remainingRef.current = Math.max(0, remainingRef.current - dt)
        dwellRef.current += dt
        setRemaining(remainingRef.current)
        if (remainingRef.current <= 0 && a < 6) go(6)
        else if (a < 6 && dwellRef.current >= DWELL[a] * 1000) go(a + 1)
      }
      setSegFill(Array.from({ length: 7 }, (_, i) => {
        if (i < a) return 100
        if (i === a) return DWELL[i] ? Math.min(100, dwellRef.current / (DWELL[i] * 1000) * 100) : 100
        return 0
      }))
    }, 200)
    return () => clearInterval(id)
  }, [go])

  const toggleRunning = useCallback(() => {
    const next = !runningRef.current
    runningRef.current = next; setRunning(next)
    toast(next ? 'Compte à rebours relancé — défilement automatique actif.'
               : 'Compte à rebours désactivé — défilement manuel uniquement.')
  }, [toast])

  return (
    <Ctx.Provider value={{ active, go, running, toggleRunning, remaining, segFill,
      statsRef, resetDwell, selStart, setSelStart, rating, setRating, toast, toastMsg }}>
      {children}
      {toastMsg && <div id="toast" className="show">{toastMsg}</div>}
    </Ctx.Provider>
  )
}
