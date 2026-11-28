'use client'
import { Fragment, useRef, useState, useEffect } from 'react'

/* Une ligne cinétique : parts = [{t, em?, hl?}] — mots découpés, indexés, pop séquentiel. */
export function KLine({ parts = [], big = false }) {
  let idx = 0
  const words = t => t.split(' ').filter(Boolean).map(w => {
    const my = idx++
    return <Fragment key={my}><span className="w" style={{ '--i': my }}>{w}</span>{' '}</Fragment>
  })
  return (
    <span className={`line${big ? ' big' : ''}`}>
      {parts.map((p, n) => p.em ? <em key={n}>{words(p.t)}</em>
        : p.hl ? <span key={n} className="hl">{words(p.t)}</span>
        : <Fragment key={n}>{words(p.t)}</Fragment>)}
    </span>
  )
}

/* Apparition retardée (remplace les .fx auto-indexés) */
export function Reveal({ i = 0, className = '', as = 'div', style, children }) {
  const Tag = as
  return <Tag className={`fx ${className}`} style={{ '--i': i, ...style }}>{children}</Tag>
}

/* Voile « il y a la suite à droite » — déclenche onSwipe (prolonge le temps d'écran) */
export function Fade({ className = '', onSwipe, children }) {
  const ref = useRef(null)
  const [done, setDone] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const check = () => setDone(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8)
    check()
    const h = () => { check(); onSwipe && onSwipe() }
    el.addEventListener('scroll', h, { passive: true })
    return () => el.removeEventListener('scroll', h)
  })
  return <div ref={ref} className={`fade ${done ? 'done' : ''} ${className}`}>{children}</div>
}
