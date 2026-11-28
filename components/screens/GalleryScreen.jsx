'use client'
import { useEffect, useRef, useState } from 'react'
import { useExp } from '@/components/ExperienceContext'
import { KLine, Reveal, Fade } from '@/components/Kinetic'
import { GAL } from '@/lib/data'

export default function GalleryScreen() {
  const { active, resetDwell } = useExp()
  const keys = Object.keys(GAL)
  const [open, setOpen] = useState(-1)
  const demoDone = useRef(false), timers = useRef([])

  /* Démo : 1re galerie ouverte à l'arrivée, puis les suivantes toutes les 1,5 s ;
     une seule passe — à la fin, seule la première reste ouverte. */
  useEffect(() => {
    if (active === 3 && !demoDone.current) {
      demoDone.current = true
      setOpen(0)
      keys.forEach((_, i) => { if (i > 0) timers.current.push(setTimeout(() => setOpen(i), i * 1500)) })
      timers.current.push(setTimeout(() => setOpen(0), keys.length * 1500))
    }
  }, [active])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const click = i => {
    timers.current.forEach(clearTimeout)       // le premier clic utilisateur arrête la démo
    setOpen(open === i ? -1 : i)
    resetDwell()
  }

  return (
    <section id="sec3" data-theme="ivoire" className={`sec ${active === 3 ? 'on' : ''}`}>
      <div className="wrap">
        <Reveal i={0} as="p" className="eyebrow">La galerie</Reveal>
        <h1 className="kt"><KLine parts={[{ t: 'Nous vous menons' }, { t: 'plus loin.', em: 1 }]} /></h1>
        <div id="galAcc">
          {keys.map((k, i) => (
            <div key={k} className={`acc ${open === i ? 'open' : ''}`}>
              <button className="acc-head" onClick={() => click(i)}>
                <h3>{k}<span className="cnt">· {GAL[k].items.length} lieux</span></h3>
                <svg className="chev" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" /></svg>
              </button>
              <div className="acc-body">
                <p className="galvar serif">{GAL[k].var}</p>
                <Fade className="galGrid" onSwipe={resetDwell}>
                  {GAL[k].items.map((it, n) => (
                    <figure key={it.s} className={`g${n === 0 ? ' big' : ''}`}>
                      <img src={`https://picsum.photos/seed/${it.s}/640/480.jpg`} alt={it.t} />
                      <figcaption><strong>{it.t}</strong><span>{it.c}</span></figcaption>
                    </figure>
                  ))}
                </Fade>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
