'use client'
import { useMemo, useRef, useState } from 'react'
import { useExp } from '@/components/ExperienceContext'
import { KLine, Reveal } from '@/components/Kinetic'
import { DAYS, WD, MON, DFULL, SLOTS, EVS, dkey, selDate, evFor } from '@/lib/data'

export default function RoadmapScreen() {
  const { active, resetDwell, setSelStart } = useExp()
  const [sel, setSel] = useState(null)      // jour d'arrivée choisi
  const [selCount, setSelCount] = useState(0) // vague dorée : nb de jours déjà illuminés
  const [phase, setPhase] = useState('cal') // 'cal' → 'rm'
  const [dotSel, setDotSel] = useState(null)
  const rmStage = useRef(null)

  /* Sélection en vague dorée : 5 × 150 ms, 1,15 s d'aperçu, puis roadmap. */
  const pickRange = i => {
    setSel(i); setSelCount(0); setSelStart(i); setDotSel(null)
    for (let d = 0; d < 5; d++)
      setTimeout(() => { setSelCount(d + 1); resetDwell() }, d * 150)
    setTimeout(() => { setPhase('rm'); resetDwell() }, 5 * 150 + 1150)
  }

  /* Géométrie de la roadmap XXL (1800 × 460) */
  const geo = useMemo(() => {
    const W = 1800, N = 25, step = (W - 220) / (N - 1)
    const x = k => 110 + k * step
    const y = k => 190 + Math.sin(k / (N - 1) * Math.PI * 4.4) * 62
    return { W, N, dots: Array.from({ length: N }, (_, k) => ({ k, x: x(k), y: y(k), d: Math.floor(k / 5), s: k % 5 })) }
  }, [])

  const onDot = dot => {
    const k = dot.k, d = dot.d, s = dot.s
    const ev = evFor(d, s, sel), dd = selDate(sel, d)
    const CARD_W = 470, imgLeft = k % 2 === 0
    const cx = Math.max(24, Math.min(1800 - CARD_W - 24, dot.x - 240))
    const anchorX = imgLeft ? cx + 90 : cx + CARD_W - 90
    setDotSel({ k, x: dot.x, y: dot.y, cx, anchorX, imgLeft, d, s, ev, dd })
    const stage = rmStage.current
    if (stage) stage.scrollTo({ left: Math.max(0, dot.x - stage.clientWidth / 2), behavior: 'smooth' })
    resetDwell()
  }

  let curMonth = -1
  const s = sel, e = sel !== null ? selDate(sel, 4) : null

  return (
    <section id="sec4" data-theme="sable" className={`sec ${active === 4 ? 'on' : ''}`}>
      <div className="wrap">
        <Reveal i={0} as="p" className="eyebrow">La feuille de route</Reveal>
        <h1 className="kt"><KLine parts={[{ t: 'Planifiez un séjour de rêve' }]} />
          <KLine big parts={[{ t: 'pour la prunelle de vos yeux.', em: 1 }]} /></h1>
        <Reveal i={1}><p className="sub" style={{ marginTop: 14 }}>La ville est vôtre — <span style={{ color: 'var(--accent)' }}>5 jours, 4 nuits.</span></p></Reveal>

        {phase === 'cal' && (
          <Reveal i={2}><div id="calWrap" style={{ marginTop: 20 }}>
            <p className="cal-hint">Premier pas : choisissez votre jour d'arrivée — les cinq jours s'illuminent en or.</p>
            <div id="calStrip">
              {DAYS.map((d, i) => {
                const monthTag = d.getMonth() !== curMonth
                  ? (curMonth = d.getMonth(), ['NOVEMBRE', 'DÉCEMBRE', 'JANVIER'][curMonth % 3]) : null
                const isSel = sel !== null && i >= sel && i < sel + selCount
                return (
                  <span key={i} style={{ display: 'contents' }}>
                    {monthTag && <span className="monthTag">{monthTag}</span>}
                    <button className={`day${i > 34 ? ' off' : ''}${EVS[dkey(d)] ? ' hasEv' : ''}${isSel ? ' sel' : ''}`}
                      onClick={() => i <= 34 && pickRange(i)}>
                      <span className="wd">{WD[d.getDay()]}</span>
                      <span className="dn">{d.getDate()}</span>
                      <span className="ev"></span>
                    </button>
                  </span>
                )
              })}
            </div>
            <div className="legend">
              <span><i></i>Fête nationale des Émirats — 2–3 déc</span>
              <span><i></i>Dubaï Shopping Festival — dès le 15 déc</span>
              <span><i></i>Réveillon &amp; feux d'artifice — 31 déc</span>
            </div>
          </div></Reveal>
        )}

        {phase === 'rm' && (
          <div id="rmWrap">
            <p id="rmRange">
              Du {DFULL[selDate(sel, 0).getDay()].slice(0, 3)} {selDate(sel, 0).getDate()} {MON[selDate(sel, 0).getMonth()]}
              {' '}au {DFULL[e.getDay()].slice(0, 3)} {e.getDate()} {MON[e.getMonth()]} — 5 jours, 4 nuits.
            </p>
            <div id="rmStage" ref={rmStage}>
              <div id="rmInner">
                <svg id="rmSvg" viewBox="0 0 1800 460"
                  onClick={ev => { if (!ev.target.closest('.dot')) setDotSel(null) }}>
                  {Array.from({ length: 5 }, (_, d) => {
                    const k = d * 5, dd = selDate(sel, d), step = (1800 - 220) / 24
                    const xk = Math.max(20, 110 + k * step - step / 2)
                    return (
                      <g key={d}>
                        <line x1={xk} y1="70" x2={xk} y2="300" className="dsep" />
                        <text x={xk + 16} y="62" className="dlabel">J{d + 1} — {MON[dd.getMonth()]} {dd.getDate()}</text>
                      </g>
                    )
                  })}
                  {geo.dots.map(dot => (
                    <g key={dot.k}>
                      {dot.k < 24 && <line x1={dot.x} y1={dot.y} x2={geo.dots[dot.k + 1].x} y2={geo.dots[dot.k + 1].y} className="dline" />}
                      <circle cx={dot.x} cy={dot.y} r="10"
                        className={`dot${dotSel && dotSel.k === dot.k ? ' on' : ''}`} onClick={() => onDot(dot)} />
                      <text x={dot.x} y={dot.y + 36} className="tlabel">{SLOTS[dot.s]} h</text>
                    </g>
                  ))}
                  {dotSel && <line x1={dotSel.x} y1={dotSel.y + 12} x2={dotSel.anchorX} y2="330" className="dlink" />}
                </svg>
                {dotSel && (
                  <div id="miniCard" className={dotSel.imgLeft ? '' : 'mc-right'} style={{ left: dotSel.cx + 'px' }}>
                    <img src={`https://picsum.photos/seed/ldm-ev-${dotSel.k}/480/300.jpg`} alt="" />
                    <div className="mc-txt">
                      <p className="mc-meta">J{dotSel.d + 1} · {DFULL[dotSel.dd.getDay()].slice(0, 3)} {dotSel.dd.getDate()} {MON[dotSel.dd.getMonth()]} · {SLOTS[dotSel.s]} h</p>
                      <h4>{dotSel.ev.ti}</h4><p>{dotSel.ev.de}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <p className="rm-hint">Faites glisser la feuille de route latéralement, touchez un point — chaque point est une promesse.
              <button className="linkbtn" onClick={() => { setPhase('cal'); setSelCount(0); setDotSel(null); resetDwell() }}>Changer mes dates</button></p>
          </div>
        )}
      </div>
    </section>
  )
}
