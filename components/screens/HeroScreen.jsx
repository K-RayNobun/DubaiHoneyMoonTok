'use client'
import { useExp } from '@/components/ExperienceContext'
import { KLine, Reveal } from '@/components/Kinetic'

export default function HeroScreen() {
  const { active } = useExp()
  return (
    <section id="sec0" data-theme="nuit" className={`sec ${active === 0 ? 'on' : ''}`}>
      <div className="wrap" style={{ textAlign: 'center' }}>
        <Reveal i={0} as="p" className="eyebrow" style={{ justifyContent: 'center' }}>Offre lune de miel — édition Dubaï</Reveal>
        <h1 className="kt">
          <KLine parts={[{ t: 'Célébrez votre' }]} />
          <KLine big parts={[{ t: 'lune de miel', em: 1 }]} />
          <KLine parts={[{ t: 'au sommet du' }]} />
          <KLine big parts={[{ t: 'Burj Khalifa', hl: 1 }]} />
        </h1>
        <Reveal i={1}><p className="sub serif">La tour la plus haute du monde. La ville la plus audacieuse qui soit.</p></Reveal>
        <Reveal i={2}><p className="meta">5 jours · 4 nuits · vous deux, uniquement</p></Reveal>
      </div>
      <div className="cue"><span>faites défiler</span><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" /></svg></div>
    </section>
  )
}
