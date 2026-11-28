'use client'
import { useState } from 'react'
import { useExp } from '@/components/ExperienceContext'
import { SEC_NAMES, MON, selDate } from '@/lib/data'

export default function RailActions() {
  const { active, go, statsRef, selStart, rating } = useExp()
  const [open, setOpen] = useState(false)
  const s = selStart, rangeStr = s === null ? '—'
    : `${selDate(s, 0).getDate()} ${MON[selDate(s, 0).getMonth()]} → ${selDate(s, 4).getDate()} ${MON[selDate(s, 4).getMonth()]}`

  return (
    <>
      <aside id="rail">
        <button id="railUp" title="Écran précédent" onClick={() => go(Math.max(0, active - 1))}>
          <svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6" /></svg></button>
        <span className="rlabel">{active + 1}/7</span>
        <button id="railDown" title="Écran suivant" onClick={() => go(Math.min(6, active + 1))}>
          <svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" /></svg></button>
        <button id="railSum" title="Résumé de session" onClick={() => setOpen(o => !o)}>
          <svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10" /></svg></button>
      </aside>
      {open && (
        <div id="sumPanel">
          <h4>Session en cours</h4>
          Écran : <b>{SEC_NAMES[active]}</b><br />
          Temps cumulé : <b>{Math.round(statsRef.current.reduce((a, b) => a + b, 0) / 1000)} s</b><br />
          Dates : <b>{rangeStr}</b><br />
          Note : <b>{rating ? '★'.repeat(rating) : '—'}</b>
        </div>
      )}
    </>
  )
}
