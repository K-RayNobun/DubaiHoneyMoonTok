'use client'
import { useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useExp } from '@/components/ExperienceContext'

const fmt = ms => { const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') }

export default function Hud() {
  const { running, toggleRunning, remaining, segFill, active } = useExp()
  const router = useRouter()
  const taps = useRef([])

  const tap = () => {
    taps.current.push(Date.now())
    taps.current = taps.current.filter(t => Date.now() - t < 2500)
    if (taps.current.length >= 5) { taps.current = []; router.push('/admin') }
  }

  return (
    <header id="hud">
      <div className="chip">
        <button id="timerBtn" onClick={toggleRunning} title="Activer / désactiver le compte à rebours">
          {running
            ? <svg viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
            : <svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" /></svg>}
        </button>
        <span id="timerTxt">{fmt(remaining)}</span>
      </div>
      <div className="chip" id="segs">
        {segFill.map((p, i) => <div key={i} className="seg"><div className="fill" style={{ width: p + '%' }} /></div>)}
      </div>
      <div className="chip"><span id="stepTxt" onClick={tap}>{active + 1}/7</span></div>
    </header>
  )
}
