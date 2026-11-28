const LS = 'ldm_sessions'
export const loadAll = () => {
  if (typeof window === 'undefined') return []
  try { return JSON.parse(localStorage.getItem(LS)) || [] } catch { return [] }
}
export const pushEntry = (entry) => {
  const all = loadAll(); all.push(entry)
  try { localStorage.setItem(LS, JSON.stringify(all)) } catch {}
}
export const clearAll = () => { try { localStorage.removeItem(LS) } catch {} }
