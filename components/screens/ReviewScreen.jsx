'use client'
import { useEffect, useRef, useState } from 'react'
import { useExp } from '@/components/ExperienceContext'
import { Reveal } from '@/components/Kinetic'
import { MON, selDate } from '@/lib/data'
import { pushEntry } from '@/lib/storage'

export default function ReviewScreen() {
  const { active, statsRef, resetDwell, selStart, rating, setRating, toast } = useExp()
  const [comment, setComment] = useState('')
  const [q1, setQ1] = useState(null), [q2, setQ2] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const local = useRef({}); local.current = { comment, q1, q2, rating, selStart, submitted }

  const rangeStr = () => {
    const s = local.current.selStart
    return s === null ? '—' : `${selDate(s, 0).getDate()} ${MON[selDate(s, 0).getMonth()]} → ${selDate(s, 4).getDate()} ${MON[selDate(s, 4).getMonth()]}`
  }
  const buildEntry = sub => ({
    at: new Date().toISOString(), submitted: sub,
    screens: statsRef.current.map(ms => Math.round(ms / 1000) + 's'),
    rating: local.current.rating, comment: local.current.comment.trim(),
    q1: local.current.q1, q2: local.current.q2, range: rangeStr(),
  })

  const submit = () => {
    if (local.current.submitted) { toast('Avis déjà envoyé — merci !'); return }
    setSubmitted(true)
    pushEntry(buildEntry(true))
    toast('Merci — votre avis a été enregistré.')
  }

  useEffect(() => {
    const h = () => {
      const l = local.current
      if (!l.submitted && statsRef.current.some(ms => ms > 1500)) pushEntry(buildEntry(false))
    }
    window.addEventListener('beforeunload', h)
    return () => window.removeEventListener('beforeunload', h)
  }, [])

  const Segc = ({ id, val, set }) => (
    <div className="segc">
      {[['oui', 'Oui'], ['non', 'Non']].map(([v, l]) => (
        <button key={v} className={val === v ? 'on' : ''} onClick={() => { set(v); resetDwell() }}>{l}</button>
      ))}
    </div>
  )

  return (
    <section id="sec6" data-theme="nuit" className={`sec ${active === 6 ? 'on' : ''}`}>
      <div className="wrap narrow">
        <Reveal i={0} as="p" className="eyebrow">Votre avis</Reveal>
        <Reveal i={1}><div className="review" style={{ width: '100%' }}>
          <h2>Votre avis façonne cette offre.</h2>
          <div id="stars">
            {[0, 1, 2, 3, 4].map(i => (
              <svg key={i} viewBox="0 0 24 24" className={i < rating ? 'lit' : ''}
                onClick={() => { setRating(i + 1); resetDwell() }}>
                <path d="M12 2.5l2.95 6.2 6.8.72-5.1 4.6 1.4 6.7L12 17.1 5.95 20.7l1.4-6.7-5.1-4.6 6.8-.72z" />
              </svg>
            ))}
          </div>
          <textarea id="comment" placeholder="Honnêtement, je pense que…" value={comment}
            onChange={e => setComment(e.target.value)} />
          <div className="q"><p>Avez-vous un couple en tête qui pourrait être intéressé ?</p><Segc val={q1} set={setQ1} /></div>
          <div className="q"><p>Pensez-vous que cette offre leur ferait plaisir ?</p><Segc val={q2} set={setQ2} /></div>
          <div className="actions">
            <button className="btn gold" onClick={submit}>Envoyer mon avis</button>
            <button className="btn ghost" onClick={() => window.open('https://wa.me/?text=' + encodeURIComponent(location.href), '_blank')}>
              <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.9 13.4c-.2.6-1.2 1.2-1.7 1.2-.4.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6-2.7-1.2-4.4-3.9-4.6-4.1-.1-.2-1.1-1.4-1.1-2.7s.7-1.9.9-2.2c.2-.2.5-.3.7-.3h.5c.2 0 .4-.1.7.5.2.6.8 2 .9 2.2.1.2.1.4 0 .6-.1.2-.2.4-.4.6l-.5.6c-.2.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.5.3.1.5.1.7-.1.2-.2.8-1 1-1.3.2-.3.4-.3.7-.2.3.1 1.7.8 2 1 .3.1.5.2.5.4.1.1.1.7-.1 1.3z" /></svg>
              Partager sur WhatsApp</button>
          </div>
          <p className="small">Page d'évaluation — vos réponses restent locales et alimentent directement l'offre finale.</p>
        </div></Reveal>
      </div>
    </section>
  )
}
