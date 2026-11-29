'use client'
import { useExp } from '@/components/ExperienceContext'
import { KLine, Reveal, Fade } from '@/components/Kinetic'
import { HOTELS, FORFAITS } from '@/lib/data'

export default function StayScreen() {
  const { active, resetDwell } = useExp()
  return (
    <section id="sec1" data-theme="gratteciel" className={`sec ${active === 1 ? 'on' : ''}`}>
      <div className="wrap">
        <Reveal i={0} as="p" className="eyebrow">Le séjour</Reveal>
        <h1 className="kt"><KLine parts={[{ t: 'Dormez dans' }]} /><KLine big parts={[{ t: 'la légende', em: 1 }]} /></h1>

        <Fade className="xrail" onSwipe={resetDwell}>
          {HOTELS.map((h, n) => (
            <Reveal key={h.s} i={n} as="article" className="hotel">
              <span className="idx">{h.idx}</span>
              <img src={`https://picsum.photos/seed/${h.s}/640/480.jpg`} alt={h.t} />
              <div><h3>{h.t}</h3><p className="serif">{h.p}</p></div>
            </Reveal>
          ))}
        </Fade>
        <Reveal i={4} as="p" className="xhint">glissez pour voir les établissements
          <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg></Reveal>

        <Fade className="xrail" onSwipe={resetDwell}>
          {FORFAITS.map((f, n) => (
            <div key={f.c} className={`forf ${f.c}`}><b>{f.t}</b><span>{f.p}</span></div>
          ))}
        </Fade>
      </div>
    </section>
  )
}
