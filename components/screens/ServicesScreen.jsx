'use client'
import { useExp } from '@/components/ExperienceContext'
import { KLine, Reveal } from '@/components/Kinetic'
import { SERVICES, MQ } from '@/lib/data'

export default function ServicesScreen() {
  const { active } = useExp()
  return (
    <section id="sec2" data-theme="desert" className={`sec ${active === 2 ? 'on' : ''}`}>
      <div className="wrap">
        <Reveal i={0} as="p" className="eyebrow">Nos services</Reveal>
        <h1 className="kt"><KLine big parts={[{ t: "L'embarras du choix," }]} /><KLine parts={[{ t: 'assumé.', em: 1 }]} /></h1>
        <Reveal i={1}><p className="sub">Tout ce qui suit est inclus. Rien n'est obligatoire. <span style={{ color: 'var(--accent)' }}>Vous êtes maître du choix.</span></p></Reveal>
        <div className="index">
          {SERVICES.map((s, n) => <Reveal key={n} i={n} className="row"><i>{String(n + 1).padStart(2, '0')}</i> {s}</Reveal>)}
        </div>
      </div>
      <div className="marquee">
        <div className="marquee-inner">{[...MQ, ...MQ].map((t, i) => <span key={i}>{t} ·</span>)}</div>
      </div>
    </section>
  )
}
