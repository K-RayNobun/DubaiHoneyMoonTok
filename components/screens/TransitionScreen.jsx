'use client'
import { useExp } from '@/components/ExperienceContext'
import { KLine, Reveal } from '@/components/Kinetic'

export default function TransitionScreen() {
  const { active } = useExp()
  return (
    <section id="sec5" data-theme="nuit" className={`sec ${active === 5 ? 'on' : ''}`}>
      <div className="wrap" style={{ textAlign: 'center' }}>
        <h1 className="kt" style={{ fontSize: 'clamp(1.6rem,5vw,3.6rem)' }}>
          <KLine parts={[{ t: 'Et si vous donniez enfin' }]} />
          <KLine big parts={[{ t: 'un prestige', em: 1 }]} />
          <KLine parts={[{ t: "d'un tout autre niveau" }]} />
          <KLine parts={[{ t: 'à cette' }, { t: 'nouvelle phase', hl: 1 }]} />
          <KLine parts={[{ t: 'de votre vie.' }]} />
        </h1>
        <Reveal i={5}><div className="phones">
          <div className="phone">
            <svg className="pin" viewBox="0 0 24 24"><path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z" /><circle cx="12" cy="10" r="2.6" /></svg>
            <div style={{ textAlign: 'left' }}><p className="ph-num">+237 6 00 00 00 00</p><p className="ph-loc">Cameroun</p></div>
          </div>
          <div className="phone">
            <svg className="pin" viewBox="0 0 24 24"><path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z" /><circle cx="12" cy="10" r="2.6" /></svg>
            <div style={{ textAlign: 'left' }}><p className="ph-num">+971 4 000 0000</p><p className="ph-loc">Dubaï</p></div>
          </div>
        </div></Reveal>
      </div>
    </section>
  )
}
