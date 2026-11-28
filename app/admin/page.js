'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { loadAll, clearAll } from '@/lib/storage'

export default function AdminPage() {
  const [all, setAll] = useState([])
  const [armed, setArmed] = useState(false), armT = useRef(null)

  useEffect(() => { setAll(loadAll()) }, [])

  const refresh = () => setAll(loadAll())
  const dl = (name, content, type) => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([content], { type }))
    a.download = name; a.click()
  }
  const expCSV = () => {
    const rows = all.map(s => [s.at, s.submitted, s.screens.join('|'), s.rating, (s.comment || '').replace(/;/g, ','), s.q1, s.q2, s.range].join(';'))
    dl('sessions.csv', 'date;statut;ecrans;note;avis;couple;plairait;dates\n' + rows.join('\n'), 'text/csv')
  }
  const clear = () => {
    if (armed) { clearAll(); setArmed(false); refresh() }
    else { setArmed(true); clearTimeout(armT.current); armT.current = setTimeout(() => setArmed(false), 2600) }
  }

  return (
    <div id="admin">
      <h1>Administration — sessions collectées</h1>
      <div className="tools">
        <button onClick={() => dl('sessions.json', JSON.stringify(all, null, 2), 'application/json')}>Exporter JSON</button>
        <button onClick={expCSV}>Exporter CSV</button>
        <button className="danger" onClick={clear}>{armed ? 'Confirmer ?' : 'Vider'}</button>
        <Link href="/">← Retour au site</Link>
      </div>
      <p style={{ margin: '10px 0 18px', fontSize: 13 }}><b>{all.length}</b> session(s) — ordre chronologique.</p>
      {all.length ? (
        <table><thead><tr>
          <th>Date</th><th>Statut</th><th>Temps / écran</th><th>Note</th><th>Avis</th><th>Couple ?</th><th>Plairait ?</th><th>Dates</th>
        </tr></thead><tbody>
          {all.map((s, i) => (
            <tr key={i}>
              <td>{new Date(s.at).toLocaleString('fr-FR')}</td>
              <td>{s.submitted ? 'envoyé' : 'abandonné'}</td>
              <td>{s.screens.join(' · ')}</td>
              <td>{s.rating ? '★'.repeat(s.rating) : '—'}</td>
              <td>{(s.comment || '—').slice(0, 90)}</td>
              <td>{s.q1 || '—'}</td><td>{s.q2 || '—'}</td><td>{s.range}</td>
            </tr>
          ))}
        </tbody></table>
      ) : <p style={{ fontSize: 13 }}>Aucune session pour l'instant.</p>}
      <p className="note">Accès direct : <b>/admin</b> — ou 5 clics rapides sur le compteur d'étape du site.</p>
    </div>
  )
}
