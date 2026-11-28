/* Temps de résidence par écran (s) — l'accroche passe vite, la roadmap respire. */
export const DWELL = [12, 15, 16, 16, 22, 16, 0]
export const TOTAL_MS = DWELL.slice(0, 6).reduce((a, b) => a + b, 0) * 1000
export const SEC_NAMES = ['Accroche', 'Le séjour', 'Services', 'Galerie', 'Feuille de route', 'Transition & contact', 'Avis']

export const MQ = ['Hélicoptère', 'Bivouac dans les dunes', 'Désert rouge', 'Fauconnerie', 'Souks privés', 'Pêche au gros', 'Spa nocturne', 'Club de plage privé']

export const HOTELS = [
  { idx: '01', t: 'Burj Al Arab', p: 'La voile de Jumeirah — suite au 25ᵉ étage, face au golfe.', s: 'ldm-burjal' },
  { idx: '02', t: 'Atlantis The Royal', p: 'Sky-pool privée, 44 étages de démesure sur la Palme.', s: 'ldm-atlantis' },
  { idx: '03', t: 'Address Sky View', p: 'Passerelle suspendue entre deux tours, skyline à vos pieds.', s: 'ldm-skyview' },
  { idx: '04', t: 'One&Only The Palm', p: "Villas sur l'eau, à cinq minutes de la skyline.", s: 'ldm-oneandonly' },
]
export const FORFAITS = [
  { c: 'f1', t: "L'Essentiel", p: "Le sommet, l'essentiel absolu — hébergement d'exception et transferts privés." },
  { c: 'f2', t: 'La Signature', p: 'Yacht, spa, dîners réservés — chaque détail prévu, aucune décision à prendre.' },
  { c: 'f3', t: "L'Absolu", p: 'Hélicoptère, photographe dédié, conciergerie nuit et jour — la ville entière à votre service.' },
]
export const SERVICES = [
  'Une Maybach et son chauffeur, à disposition jour et nuit',
  'Un yacht privé de trente mètres, rien qu\u2019à vous',
  'Les tables les plus convoitées de la ville, à votre nom',
  'Spa, hammam et soins en suite',
  'Un photographe dédié à vos deux visages',
  'Conciergerie — un appel, un vœu exaucé',
]

export const GAL = {
  'Concessionnaires': { var: 'jusque dans les enceintes des plus grands concessionnaires.', items: [
    { t: 'Lamborghini Dubaï', c: 'Showroom privé — essai sur piste', s: 'ldm-lambo' },
    { t: 'Maybach — lounge', c: 'Configuration sur mesure', s: 'ldm-maybach' },
    { t: 'Rolls-Royce', c: 'Motor Cars Gallery', s: 'ldm-rr' },
    { t: 'Voitures rares', c: 'Collections à ciel ouvert', s: 'ldm-rare' },
    { t: 'Pistes & essais', c: 'Le vrombissement en prime', s: 'ldm-piste' } ] },
  'La Grande Mosquée': { var: 'au cœur de la plus grande mosquée de la ville.', items: [
    { t: 'Grande Mosquée de Jumeirah', c: "L'une des rares ouvertes aux visiteurs", s: 'ldm-mosq' },
    { t: 'Visite guidée', c: 'Culture & architecture', s: 'ldm-guide' },
    { t: 'Ornements', c: 'Calligraphies & détails', s: 'ldm-orn' },
    { t: 'Crépuscule', c: 'La ville s\u2019illumine', s: 'ldm-crep' } ] },
  'Restaurants': { var: 'aux tables les plus citées de la planète.', items: [
    { t: 'At.mosphere — 122ᵉ étage', c: 'Burj Khalifa, service d\u2019exception', s: 'ldm-atm' },
    { t: 'Dîner en mer', c: 'Ponton privé, ville en arrière-plan', s: 'ldm-mer' },
    { t: 'Table du chef', c: 'Menu dégustation signature', s: 'ldm-chef' },
    { t: 'Terrasses du golfe', c: 'Couchers de soleil garantis', s: 'ldm-terra' } ] },
  'Souk de l\u2019or': { var: 'dans le souk de l\u2019or le plus dense au monde.', items: [
    { t: 'Gold Souk', c: 'Dix tonnes d\u2019or sous vos yeux', s: 'ldm-gold' },
    { t: 'Vitrines', c: 'Joailliers au kilo', s: 'ldm-vitr' },
    { t: 'Or fondu', c: 'Pièces façonnées à la demande', s: 'ldm-fondu' },
    { t: 'Marchés de parfum', c: 'Oud, musc, ambre gris', s: 'ldm-parf' } ] },
  'Souk des parfums': { var: 'au souk des parfums, essences rares et oud.', items: [
    { t: 'Distillation privée', c: 'Oud, musc, ambre gris', s: 'ldm-oud' },
    { t: 'Essences rares', c: 'Compositions millénaires', s: 'ldm-ess' },
    { t: 'Votre signature', c: 'Parfum composé sur mesure', s: 'ldm-sign' },
    { t: 'Bouteillerie', c: 'Flacons sculptés à la main', s: 'ldm-flac' } ] },
}

/* ─── Calendrier 28 nov 2025 → 5 janv 2026 ─── */
export const D0 = new Date(2025, 10, 28)
export const DAYS = Array.from({ length: 39 }, (_, i) => new Date(2025, 10, 28 + i))
export const WD = ['D', 'L', 'M', 'M', 'J', 'V', 'S']
export const MON = ['nov.', 'déc.', 'janv.']
export const DFULL = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi']
export const SLOTS = ['08', '11', '14', '17', '20']
export const EVS = { '2025-12-02': 1, '2025-12-03': 1, '2025-12-31': 1, '2025-12-15': 1 }
export const dkey = d => d.toISOString().slice(0, 10)
export const selDate = (start, d) => new Date(D0.getTime() + (start + d) * 864e5)

/* Événements : vrais jalons + itinéraires de test (lecture seule) */
export function evFor(d, s, start) {
  const dd = selDate(start, d), m = dd.getMonth(), day = dd.getDate()
  const nat = m === 11 && (day === 2 || day === 3), ny = m === 11 && day === 31
  const dsf = (m === 11 && day >= 15) || m === 0
  if (nat) return { ti: 'Fête nationale des Émirats', de: 'Parades, cavalcades et célébrations au cœur du vieux village de Dubaï.' }
  if (ny && s === 4) return { ti: 'Réveillon au pied du Burj Khalifa', de: 'Feux d\u2019artifice à 360° — la nuit la plus spectaculaire de l\u2019année.' }
  if (ny && s === 3) return { ti: 'Global Village — dernière soirée', de: 'Pavillons du monde entier, un excès de lumières avant minuit.' }
  if (s === 0) return { ti: 'Petit-déjeuner servi en suite', de: 'La skyline pour seul réveil — linge blanc, café d\u2019exception.' }
  if (s === 1) return d % 2
    ? { ti: 'Visite guidée privée', de: 'Le quartier historique d\u2019Al Fahidi, ses cours de vent et ses maîtres du thé.' }
    : { ti: 'Musée du Futur — coupe-file', de: 'Billet prioritaire et médiation privée pour l\u2019édifice le plus commenté de la ville.' }
  if (s === 2) return dsf
    ? { ti: 'Dubai Shopping Festival', de: 'Itinéraire boutiques et ateliers privés — toute la ville est en fête.' }
    : { ti: 'Maybach & concessionnaires', de: 'Lamborghini, Rolls-Royce, Maybach — les showrooms s\u2019ouvrent à vous.' }
  if (s === 3) return { ti: 'Yacht privatisé — coucher de soleil', de: 'Trente mètres, deux personnes, le golfe Persique pour horizon.' }
  return { ti: 'Dîner à la table la plus convoitée', de: 'At.mosphere, 122ᵉ étage du Burj Khalifa — réservation à votre nom.' }
}
