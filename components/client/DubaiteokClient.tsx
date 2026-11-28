'use client';

import { useEffect, useState, useCallback, useRef } from 'react';

/* ═══════════ CONFIG ═══════════ */
const DWELL = [12, 15, 16, 16, 22, 16, 0];
const SEC_NAMES = [
  'Accroche',
  'Le séjour',
  'Services',
  'Galerie',
  'Feuille de route',
  'Transition & contact',
  'Avis',
];
const TOTAL_MS = DWELL.slice(0, 6).reduce((a, b) => a + b, 0) * 1000;

const MQ = [
  'Hélicoptère', 'Bivouac dans les dunes', 'Désert rouge', 'Fauconnerie',
  'Souks privés', 'Pêche au gros', 'Spa nocturne', 'Club de plage privé',
];

const GAL = {
  'Concessionnaires': {
    var: 'jusque dans les enceintes des plus grands concessionnaires.',
    items: [
      { t: 'Lamborghini Dubaï', c: 'Showroom privé — essai sur piste', s: 'ldm-lambo' },
      { t: 'Maybach — lounge', c: 'Configuration sur mesure', s: 'ldm-maybach' },
      { t: 'Rolls-Royce', c: 'Motor Cars Gallery', s: 'ldm-rr' },
      { t: 'Voitures rares', c: 'Collections à ciel ouvert', s: 'ldm-rare' },
      { t: 'Pistes & essais', c: 'Le vrombissement en prime', s: 'ldm-piste' },
    ],
  },
  'La Grande Mosquée': {
    var: 'au cœur de la plus grande mosquée de la ville.',
    items: [
      { t: 'Grande Mosquée de Jumeirah', c: "L'une des rares ouvertes aux visiteurs", s: 'ldm-mosq' },
      { t: 'Visite guidée', c: 'Culture & architecture', s: 'ldm-guide' },
      { t: 'Ornements', c: 'Calligraphies & détails', s: 'ldm-orn' },
      { t: 'Crépuscule', c: 'La ville s\u2019illumine', s: 'ldm-crep' },
    ],
  },
  'Restaurants': {
    var: 'aux tables les plus citées de la planète.',
    items: [
      { t: 'At.mosphere — 122ᵉ étage', c: 'Burj Khalifa, service d\u2019exception', s: 'ldm-atm' },
      { t: 'Dîner en mer', c: 'Ponton privé, ville en arrière-plan', s: 'ldm-mer' },
      { t: 'Table du chef', c: 'Menu dégustation signature', s: 'ldm-chef' },
      { t: 'Terrasses du golfe', c: 'Couchers de soleil garantis', s: 'ldm-terra' },
    ],
  },
  'Souk de l\u2019or': {
    var: 'dans le souk de l\u2019or le plus dense au monde.',
    items: [
      { t: 'Gold Souk', c: 'Dix tonnes d\u2019or sous vos yeux', s: 'ldm-gold' },
      { t: 'Vitrines', c: 'Joailliers au kilo', s: 'ldm-vitr' },
      { t: 'Or fondu', c: 'Pièces façonnées à la demande', s: 'ldm-fondu' },
      { t: 'Marchés de parfum', c: 'Oud, musc, ambre gris', s: 'ldm-parf' },
    ],
  },
  'Souk des parfums': {
    var: 'au souk des parfums, essences rares et oud.',
    items: [
      { t: 'Distillation privée', c: 'Oud, musc, ambre gris', s: 'ldm-oud' },
      { t: 'Essences rares', c: 'Compositions millénaires', s: 'ldm-ess' },
      { t: 'Votre signature', c: 'Parfum composé sur mesure', s: 'ldm-sign' },
      { t: 'Bouteillerie', c: 'Flacons sculptés à la main', s: 'ldm-flac' },
    ],
  },
};

const SLOTS = ['08', '11', '14', '17', '20'];
const DFULL = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const MON = ['nov.', 'déc.', 'janv.'];
const WD = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
const D0 = new Date(2025, 10, 28);
const EVS: Record<string, number> = { '2025-12-02': 1, '2025-12-03': 1, '2025-12-31': 1, '2025-12-15': 1 };
const dkey = (d: Date) => d.toISOString().slice(0, 10);
const DAYS = Array.from({ length: 39 }, (_, i) => new Date(2025, 10, 28 + i));

export default function DubaiteokClient() {
  /* ── État ── */
  const [active, setActiveState] = useState(-1);
  const [dwell, setDwell] = useState(0);
  const [running, setRunning] = useState(true);
  const [remaining, setRemaining] = useState(TOTAL_MS);
  const [adminOpen, setAdminOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [rating, setRating] = useState(0);
  const [selStart, setSelStart] = useState<number | null>(null);
  const [picking, setPicking] = useState(false);
  const [openAccIndex, setOpenAccIndex] = useState<number | null>(null);
  const [demoDone, setDemoDone] = useState(false);
  const [sumPanelOpen, setSumPanelOpen] = useState(false);

  const statsRef = useRef<number[]>([0, 0, 0, 0, 0, 0, 0]);
  const lastRef = useRef<number>(performance.now());
  const demoTimersRef = useRef<NodeJS.Timeout[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const fmt = (ms: number) => {
    const s = Math.ceil(ms / 1000);
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  };

  /* ── Kinetic typography ── */
  useEffect(() => {
    document.querySelectorAll('.kt').forEach((el) => {
      const lineEls = el.querySelectorAll('.line');
      lineEls.forEach((line) => {
        const frag = document.createDocumentFragment();
        [...line.childNodes].forEach((n) => {
          const wrap = (txt: string, parent: Node) => {
            txt.split(/\s+/).filter(Boolean).forEach((w) => {
              const s = document.createElement('span');
              s.className = 'w';
              s.textContent = w;
              parent.appendChild(s);
              parent.appendChild(document.createTextNode(' '));
            });
          };
          if (n.nodeType === 3) {
            const h = document.createDocumentFragment();
            wrap(n.textContent || '', h);
            frag.appendChild(h);
          } else {
            const c = n.cloneNode(false);
            wrap(n.textContent || '', c);
            frag.appendChild(c);
          }
        });
        line.innerHTML = '';
        line.appendChild(frag);
      });
    });
    document.querySelectorAll('.sec').forEach((sec) => {
      sec.querySelectorAll('.kt').forEach((kt) => {
        kt.querySelectorAll('.w').forEach((w, i) => {
          (w as HTMLElement).style.setProperty('--i', String(i));
        });
      });
      sec.querySelectorAll('.fx').forEach((el, i) => {
        (el as HTMLElement).style.setProperty('--i', String(i));
      });
    });
  }, []);

  /* ── Marquee ── */
  useEffect(() => {
    const mq = document.getElementById('mq');
    if (mq) {
      mq.innerHTML = [...MQ, ...MQ]
        .map((t) => `<span>${t} ·</span>`)
        .join('');
    }
  }, []);

  /* ── Intersection Observer + setActive ── */
  const setActive = useCallback((i: number) => {
    if (i === active) return;
    setActiveState(i);
    setDwell(0);
  }, [active]);

  useEffect(() => {
    const secs = document.querySelectorAll('.sec');
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting && e.intersectionRatio > 0.55) {
            const idx = Array.from(secs).indexOf(e.target as Element);
            if (idx >= 0) setActive(idx);
          }
        });
      },
      { threshold: [0.55] }
    );
    secs.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [setActive]);

  /* ── Segments de progression ── */
  const segsEls = useRef<HTMLDivElement[]>([]);
  const fillsRef = useRef<HTMLDivElement[]>([]);

  const updateSegs = useCallback(() => {
    fillsRef.current.forEach((f, i) => {
      let p = 0;
      if (i < active) p = 100;
      else if (i === active) {
        p = DWELL[i] ? Math.min(100, (dwell / (DWELL[i] * 1000)) * 100) : 100;
      }
      f.style.width = p + '%';
    });
  }, [active, dwell]);

  /* ── Compte à rebours + auto-avance ── */
  useEffect(() => {
    const timerTxt = document.getElementById('timerTxt');
    if (timerTxt) timerTxt.textContent = fmt(TOTAL_MS);

    intervalRef.current = setInterval(() => {
      const now = performance.now();
      let dt = now - lastRef.current;
      lastRef.current = now;

      if (document.hidden || adminOpen) return;

      statsRef.current[active] += dt;

      if (running) {
        setRemaining((r) => Math.max(0, r - dt));
        setDwell((d) => d + dt);

        if (remaining <= 0 && active < 6) {
          setActiveState(6);
        } else if (active < 6 && dwell >= DWELL[active] * 1000) {
          setActiveState(active + 1);
        }
      }
      updateSegs();
    }, 200);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [active, dwell, remaining, running, adminOpen, updateSegs]);

  /* ── Toggle compte à rebours ── */
  const toggleTimer = () => {
    setRunning((r) => {
      const nr = !r;
      const icoPause = document.getElementById('icoPause');
      const icoPlay = document.getElementById('icoPlay');
      if (icoPause) icoPause.classList.toggle('hidden', !nr);
      if (icoPlay) icoPlay.classList.toggle('hidden', nr);
      toast(nr ? 'Compte à rebours relancé — défilement automatique actif.' : 'Compte à rebours désactivé — défilement manuel uniquement.');
      return nr;
    });
  };

  const go = (i: number) => {
    const el = document.querySelectorAll('.sec')[i];
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const toast = (m: string) => {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = m;
    el.classList.add('show');
    clearTimeout((el as any)._t);
    (el as any)._t = setTimeout(() => el.classList.remove('show'), 2800);
  };

  useEffect(() => {
    window.addEventListener('load', () => setActive(0));
  }, []);

  /* ── Fades (rails horizontaux) ── */
  useEffect(() => {
    document.querySelectorAll('.fade').forEach((r) => {
      if ((r as any).dataset.wired) return;
      (r as any).dataset.wired = '1';
      const check = () =>
        r.classList.toggle(
          'done',
          r.scrollLeft + r.clientWidth >= r.scrollWidth - 8
        );
      r.addEventListener('scroll', () => { check(); setDwell(0); }, { passive: true });
      check();
    });
  }, []);

  /* ── Galerie ── */
  const [accRefs, setAccRefs] = useState<HTMLDivElement[]>([]);

  const stopGalleryDemo = () => {
    demoTimersRef.current.forEach(clearTimeout);
    demoTimersRef.current = [];
    setDemoDone(true);
  };

  const openAcc = (i: number) => {
    setOpenAccIndex(i);
  };

  useEffect(() => {
    if (active === 3 && !demoDone) {
      setDemoDone(true);
      setOpenAccIndex(0);
      for (let i = 1; i < Object.keys(GAL).length; i++) {
        demoTimersRef.current.push(
          setTimeout(() => setOpenAccIndex(i), i * 1500)
        );
      }
      demoTimersRef.current.push(
        setTimeout(() => setOpenAccIndex(0), Object.keys(GAL).length * 1500)
      );
    }
  }, [active, demoDone]);

  const galleryKeys = Object.keys(GAL);

  /* ── Calendrier ── */
  const [curMonth, setCurMonth] = useState(-1);

  const selDate = (d: number) => new Date(D0.getTime() + (selStart! + d) * 864e5);

  const pickRange = (i: number) => {
    setPicking(true);
    setSelStart(i);
    const days = document.querySelectorAll('.day');
    days.forEach((c) => c.classList.remove('sel'));
    const drawBtn = document.getElementById('drawBtn');
    if (drawBtn) drawBtn.classList.add('hidden');
    for (let d = 0; d < 5; d++) {
      setTimeout(() => {
        const el = days[selStart! + d];
        if (el) el.classList.add('sel');
        setDwell(0);
      }, d * 150);
    }
    setTimeout(() => {
      const calWrap = document.getElementById('calWrap');
      const rmWrap = document.getElementById('rmWrap');
      if (calWrap) calWrap.classList.add('fold');
      if (rmWrap) rmWrap.classList.remove('hidden');
      buildRM();
      setPicking(false);
      setDwell(0);
    }, 5 * 150 + 1150);
  };

  const resetDates = () => {
    const calWrap = document.getElementById('calWrap');
    const rmWrap = document.getElementById('rmWrap');
    if (calWrap) calWrap.classList.remove('fold');
    if (rmWrap) rmWrap.classList.add('hidden');
    hideCard();
    setDwell(0);
  };

  /* ── Roadmap ── */
  const buildRM = () => {
    const W = 1800, H = 460, N = 25, step = (W - 220) / (N - 1);
    const x = (k: number) => 110 + k * step;
    const y = (k: number) => 190 + Math.sin((k / (N - 1)) * Math.PI * 4.4) * 62;
    const out: string[] = [];
    for (let d = 0; d < 5; d++) {
      const k = d * 5;
      const dd = selDate(d);
      const xk = Math.max(20, x(k) - step / 2);
      out.push(`<line x1="${xk}" y1="70" x2="${xk}" y2="300" class="dsep"/>`);
      out.push(
        `<text x="${xk + 16}" y="62" class="dlabel">J${d + 1} — ${MON[dd.getMonth()]} ${dd.getDate()}</text>`
      );
    }
    for (let k = 0; k < N; k++) {
      if (k < N - 1) {
        out.push(
          `<line x1="${x(k)}" y1="${y(k)}" x2="${x(k + 1)}" y2="${y(k + 1)}" class="dline"/>`
        );
      }
      out.push(
        `<circle cx="${x(k)}" cy="${y(k)}" r="10" class="dot" data-k="${k}" data-x="${x(k)}" data-y="${y(k)}"/>`
      );
      out.push(
        `<text x="${x(k)}" y="${y(k) + 36}" class="tlabel">${SLOTS[k % 5]} h</text>`
      );
    }
    const rmSvg = document.getElementById('rmSvg');
    if (rmSvg) rmSvg.innerHTML = out.join('');

    const s = selDate(0);
    const e = selDate(4);
    const rmRange = document.getElementById('rmRange');
    if (rmRange) {
      rmRange.textContent =
        `Du ${DFULL[s.getDay()].slice(0, 3)} ${s.getDate()} ${MON[s.getMonth()]} au ${DFULL[e.getDay()].slice(0, 3)} ${e.getDate()} ${MON[e.getMonth()]} — 5 jours, 4 nuits.`;
    }
  };

  const evFor = (d: number, s: number) => {
    const dd = selDate(d);
    const m = dd.getMonth();
    const day = dd.getDate();
    const nat = m === 11 && (day === 2 || day === 3);
    const ny = m === 11 && day === 31;
    const dsf = (m === 11 && day >= 15) || m === 0;
    if (nat) return { ti: 'Fête nationale des Émirats', de: 'Parades, cavalcades et célébrations au cœur du vieux village de Dubaï.' };
    if (ny && s === 4) return { ti: 'Réveillon au pied du Burj Khalifa', de: 'Feux d\u2019artifice à 360° — la nuit la plus spectaculaire de l\u2019année.' };
    if (ny && s === 3) return { ti: 'Global Village — dernière soirée', de: 'Pavillons du monde entier, un excès de lumières avant minuit.' };
    if (s === 0) return { ti: 'Petit-déjeuner servi en suite', de: 'La skyline pour seul réveil — linge blanc, café d\u2019exception.' };
    if (s === 1) return d % 2
      ? { ti: 'Visite guidée privée', de: 'Le quartier historique d\u2019Al Fahidi, ses cours de vent et ses maîtres du thé.' }
      : { ti: 'Musée du Futur — coupe-file', de: 'Billet prioritaire et médiation privée pour l\u2019édifice le plus commenté de la ville.' };
    if (s === 2) return dsf
      ? { ti: 'Dubai Shopping Festival', de: 'Itinéraire boutiques et ateliers privés — toute la ville est en fête.' }
      : { ti: 'Maybach & concessionnaires', de: 'Lamborghini, Rolls-Royce, Maybach — les showrooms s\u2019ouvrent à vous.' };
    if (s === 3) return { ti: 'Yacht privatisé — coucher de soleil', de: 'Trente mètres, deux personnes, le golfe Persique pour horizon.' };
    return { ti: 'Dîner à la table la plus convoitée', de: 'At.mosphere, 122ᵉ étage du Burj Khalifa — réservation à votre nom.' };
  };

  const hideCard = () => {
    const miniCard = document.getElementById('miniCard');
    if (miniCard) miniCard.classList.add('hidden');
    const rmSvg = document.getElementById('rmSvg');
    if (rmSvg) {
      rmSvg.querySelectorAll('.dot.on').forEach((d) => d.classList.remove('on'));
      rmSvg.querySelectorAll('.dlink').forEach((l) => l.remove());
    }
  };

  const handleDotClick = (e: React.MouseEvent<SVGCircleElement>) => {
    const dot = e.currentTarget;
    hideCard();
    dot.classList.add('on');
    const k = +dot.dataset.k!;
    const dx = +dot.dataset.x!;
    const dy = +dot.dataset.y!;
    const d = Math.floor(k / 5);
    const s = k % 5;
    const ev = evFor(d, s);
    const dd = selDate(d);

    const miniCard = document.getElementById('miniCard');
    const imgLeft = k % 2 === 0;
    const CARD_W = 470;
    const CARD_T = 330;
    const MAX_X = 1800 - CARD_W - 24;
    const cx = Math.max(24, Math.min(MAX_X, dx - (imgLeft ? 240 : 240)));
    if (miniCard) {
      miniCard.classList.toggle('mc-right', !imgLeft);
      miniCard.innerHTML = `
        <img src="https://picsum.photos/seed/ldm-ev-${k}/480/300.jpg" alt="">
        <div class="mc-txt">
          <p class="mc-meta">J${d + 1} · ${DFULL[dd.getDay()].slice(0, 3)} ${dd.getDate()} ${MON[dd.getMonth()]} · ${SLOTS[s]} h</p>
          <h4>${ev.ti}</h4><p>${ev.de}</p>
        </div>`;
      miniCard.style.left = cx + 'px';
      miniCard.classList.remove('hidden');
    }

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    const anchorX = imgLeft ? cx + 90 : cx + CARD_W - 90;
    line.setAttribute('x1', String(dx));
    line.setAttribute('y1', String(dy + 12));
    line.setAttribute('x2', String(anchorX));
    line.setAttribute('y2', String(CARD_T));
    line.setAttribute('class', 'dlink');
    const rmSvg = document.getElementById('rmSvg');
    if (rmSvg) rmSvg.appendChild(line);

    const rmStage = document.getElementById('rmStage');
    if (rmStage) {
      rmStage.scrollTo({ left: Math.max(0, dx - rmStage.clientWidth / 2), behavior: 'smooth' });
    }
    setDwell(0);
  };

  /* ── Avis ── */
  const paintStars = () => {
    const starsEl = document.getElementById('stars');
    if (!starsEl) return;
    starsEl.querySelectorAll('svg').forEach((s, k) => {
      s.classList.toggle('lit', k < rating);
    });
  };

  useEffect(() => {
    paintStars();
  }, [rating]);

  const wireSegc = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => {
        el.querySelectorAll('button').forEach((x) =>
          x.classList.toggle('on', x === b)
        );
        el.dataset.val = b.dataset.v || '';
        setDwell(0);
      });
    });
  };

  useEffect(() => {
    wireSegc('q1');
    wireSegc('q2');
  }, []);

  const rangeStr = () => {
    if (selStart === null) return '—';
    const d0 = selDate(0);
    const d4 = selDate(4);
    return `${d0.getDate()} ${MON[d0.getMonth()]} → ${d4.getDate()} ${MON[d4.getMonth()]}`;
  };

  const LS = 'ldm_sessions';
  const loadAll = () => {
    try {
      return JSON.parse(localStorage.getItem(LS) || '[]');
    } catch {
      return [];
    }
  };

  const buildEntry = (sub: boolean) => {
    return {
      at: new Date().toISOString(),
      submitted: sub,
      screens: statsRef.current.map((ms) => Math.round(ms / 1000) + 's'),
      rating,
      comment: (document.getElementById('comment') as HTMLTextAreaElement | null)?.value.trim() || '',
      q1: (document.getElementById('q1') as HTMLDivElement | null)?.dataset.val || null,
      q2: (document.getElementById('q2') as HTMLDivElement | null)?.dataset.val || null,
      range: rangeStr(),
    };
  };

  const handleSend = () => {
    if (submitted) {
      toast('Avis déjà envoyé — merci !');
      return;
    }
    setSubmitted(true);
    const all = loadAll();
    all.push(buildEntry(true));
    try {
      localStorage.setItem(LS, JSON.stringify(all));
    } catch {}
    toast('Merci — votre avis a été enregistré.');
  };

  useEffect(() => {
    const handleBeforeUnload = () => {
      if (!submitted && statsRef.current.some((ms) => ms > 1500)) {
        const all = loadAll();
        all.push(buildEntry(false));
        try {
          localStorage.setItem(LS, JSON.stringify(all));
        } catch {}
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [submitted]);

  const handleWhatsApp = () => {
    window.open('https://wa.me/?text=' + encodeURIComponent(window.location.href), '_blank');
  };

  /* ── Admin ── */
  const [adminData, setAdminData] = useState<any[]>([]);

  const renderAdmin = () => {
    const all = loadAll();
    setAdminData(all);
    const adminBody = document.getElementById('adminBody');
    if (!adminBody) return;
    adminBody.innerHTML =
      `<p style="margin:10px 0 18px;font-size:13px"><b>${all.length}</b> session(s) — ordre chronologique.</p>` +
      (all.length
        ? `<table><tr><th>Date</th><th>Statut</th><th>Temps / écran</th><th>Note</th><th>Avis</th><th>Couple ?</th><th>Plairait ?</th><th>Dates</th></tr>` +
          all
            .map(
              (s: any) =>
                `<tr><td>${new Date(s.at).toLocaleString('fr-FR')}</td>
        <td>${s.submitted ? 'envoyé' : 'abandonné'}</td>
        <td>${s.screens.join(' · ')}</td>
        <td>${s.rating ? '★'.repeat(s.rating) : '—'}</td>
        <td>${(s.comment || '—').slice(0, 90)}</td>
        <td>${s.q1 || '—'}</td><td>${s.q2 || '—'}</td><td>${s.range}</td></tr>`
            )
            .join('') + '</table>'
        : '<p style="font-size:13px">Aucune session pour l\u2019instant.</p>');
  };

  const openAdmin = () => {
    setAdminOpen(true);
    renderAdmin();
  };

  const closeAdmin = () => {
    setAdminOpen(false);
    lastRef.current = performance.now();
  };

  useEffect(() => {
    const handleHash = () =>
      window.location.hash === '#admin' ? openAdmin() : closeAdmin();
    window.addEventListener('hashchange', handleHash);
    if (window.location.hash === '#admin') openAdmin();
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && adminOpen) closeAdmin();
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeydown);
    return () => window.removeEventListener('keydown', handleKeydown);
  }, [adminOpen]);

  /* ── Rail droit + résumé ── */
  const updSum = () => {
    const sumPanel = document.getElementById('sumPanel');
    if (!sumPanel || sumPanel.classList.contains('hidden')) return;
    sumPanel.innerHTML = `<h4>Session en cours</h4>
    Écran : <b>${SEC_NAMES[active]}</b><br>
    Temps cumulé : <b>${Math.round(statsRef.current.reduce((a, b) => a + b, 0) / 1000)} s</b><br>
    Dates : <b>${rangeStr()}</b><br>
    Note : <b>${rating ? '★'.repeat(rating) : '—'}</b>`;
  };

  useEffect(() => {
    const timer = setInterval(updSum, 1000);
    return () => clearInterval(timer);
  }, [active, rating]);

  /* ── Admin taps ── */
  const [taps, setTaps] = useState<number[]>([]);

  const handleStepClick = () => {
    const now = Date.now();
    const newTaps = [...taps, now].filter((t) => now - t < 2500);
    setTaps(newTaps);
    if (newTaps.length >= 5) {
      setTaps([]);
      openAdmin();
    }
  };

  /* ── Téléchargement ── */
  const dl = (name: string, content: string, type: string) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([content], { type }));
    a.download = name;
    a.click();
  };

  const handleExpJSON = () => {
    dl('sessions.json', JSON.stringify(loadAll(), null, 2), 'application/json');
  };

  const handleExpCSV = () => {
    const rows = loadAll().map(
      (s: any) =>
        [s.at, s.submitted, s.screens.join('|'), s.rating, (s.comment || '').replace(/;/g, ','), s.q1, s.q2, s.range].join(';')
    );
    dl(
      'sessions.csv',
      'date;statut;ecrans;note;avis;couple;plairait;dates\n' + rows.join('\n'),
      'text/csv'
    );
  };

  const [clearArmed, setClearArmed] = useState(false);

  const handleClear = () => {
    if (clearArmed) {
      localStorage.removeItem(LS);
      setClearArmed(false);
      setAdminData([]);
      renderAdmin();
      toast('Sessions effacées.');
    } else {
      setClearArmed(true);
      setTimeout(() => setClearArmed(false), 2600);
    }
  };

  /* ── Rail actions ── */
  const handleRailUp = () => go(Math.max(0, active - 1));
  const handleRailDown = () => go(Math.min(6, active + 1));
  const handleRailSum = () => {
    setSumPanelOpen((p) => {
      const np = !p;
      if (!np) return false;
      updSum();
      return true;
    });
  };

  /* ═══════════ RENDU ═══════════ */

  return (
    <div className="dubaitekt">
      <header id="hud">
        <div className="chip">
          <button id="timerBtn" title="Activer / désactiver le compte à rebours" onClick={toggleTimer}>
            <svg id="icoPause" viewBox="0 0 24 24" className={running ? '' : 'hidden'}>
              <rect x="6" y="4" width="4" height="16" />
              <rect x="14" y="4" width="4" height="16" />
            </svg>
            <svg id="icoPlay" viewBox="0 0 24 24" className={running ? 'hidden' : ''}>
              <path d="M7 4l13 8-13 8z" />
            </svg>
          </button>
          <span id="timerTxt">{fmt(TOTAL_MS)}</span>
        </div>
        <div className="chip" id="segs">
          {DWELL.map(() => (
            <div key={Math.random()} className="seg">
              <div className="fill" ref={(el) => { if (el) fillsRef.current.push(el); }}></div>
            </div>
          ))}
        </div>
        <div className="chip">
          <span id="stepTxt" onClick={handleStepClick}>
            {active >= 0 ? `${active + 1}/7` : '1/7'}
          </span>
        </div>
      </header>

      <div id="scroller">
        {/* 1 · ACCROCHE */}
        <section className="sec" id="sec0" data-theme="nuit">
          <div className="wrap" style={{ textAlign: 'center' }}>
            <p className="eyebrow fx" style={{ justifyContent: 'center' }}>Offre lune de miel — édition Dubaï</p>
            <h1 className="kt">
              <span className="line">Célébrez votre</span>
              <span className="line big"><em>lune de miel</em></span>
              <span className="line">au sommet du</span>
              <span className="line big"><span className="hl">Burj Khalifa</span></span>
            </h1>
            <p className="sub serif fx">La tour la plus haute du monde. La ville la plus audacieuse qui soit.</p>
            <p className="meta fx">5 jours · 4 nuits · vous deux, uniquement</p>
          </div>
          <div className="cue">
            <span>faites défiler</span>
            <svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" /></svg>
          </div>
        </section>

        {/* 2 · LE SÉJOUR */}
        <section className="sec" id="sec1" data-theme="gratteciel">
          <div className="wrap">
            <p className="eyebrow fx">Le séjour</p>
            <h1 className="kt">
              <span className="line">Dormez dans</span>
              <span className="line big"><em>la légende</em></span>
            </h1>
            <div className="xrail fade">
              <article className="hotel fx">
                <span className="idx">01</span>
                <img src="https://picsum.photos/seed/ldm-burjal/640/480.jpg" alt="Burj Al Arab" />
                <div>
                  <h3>Burj Al Arab</h3>
                  <p className="serif">La voile de Jumeirah — suite au 25ᵉ étage, face au golfe.</p>
                </div>
              </article>
              <article className="hotel fx">
                <span className="idx">02</span>
                <img src="https://picsum.photos/seed/ldm-atlantis/640/480.jpg" alt="Atlantis" />
                <div>
                  <h3>Atlantis The Royal</h3>
                  <p className="serif">Sky-pool privée, 44 étages de démesure sur la Palme.</p>
                </div>
              </article>
              <article className="hotel fx">
                <span className="idx">03</span>
                <img src="https://picsum.photos/seed/ldm-skyview/640/480.jpg" alt="Sky View" />
                <div>
                  <h3>Address Sky View</h3>
                  <p className="serif">Passerelle suspendue entre deux tours, skyline à vos pieds.</p>
                </div>
              </article>
              <article className="hotel fx">
                <span className="idx">04</span>
                <img src="https://picsum.photos/seed/ldm-oneandonly/640/480.jpg" alt="One&Only" />
                <div>
                  <h3>One&Only The Palm</h3>
                  <p className="serif">Villas sur l'eau, à cinq minutes de la skyline.</p>
                </div>
              </article>
            </div>
            <p className="xhint fx">
              glissez pour voir les établissements
              <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg>
            </p>
            <div className="xrail fade">
              <div className="forf f1">
                <b>L'Essentiel</b>
                <span>Le sommet, l'essentiel absolu — hébergement d'exception et transferts privés.</span>
              </div>
              <div className="forf f2">
                <b>La Signature</b>
                <span>Yacht, spa, dîners réservés — chaque détail prévu, aucune décision à prendre.</span>
              </div>
              <div className="forf f3">
                <b>L'Absolu</b>
                <span>Hélicoptère, photographe dédié, conciergerie nuit et jour — la ville entière à votre service.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 3 · SERVICES */}
        <section className="sec" id="sec2" data-theme="desert">
          <div className="wrap">
            <p className="eyebrow fx">Nos services</p>
            <h1 className="kt">
              <span className="line big">L'embarras du choix,</span>
              <span className="line"><em>assumé.</em></span>
            </h1>
            <p className="sub fx">
              Tout ce qui suit est inclus. Rien n'est obligatoire. <span style={{ color: 'var(--accent)' }}>Vous êtes maître du choix.</span>
            </p>
            <div className="index">
              <div className="row fx"><i>01</i> Une Maybach et son chauffeur, à disposition jour et nuit</div>
              <div className="row fx"><i>02</i> Un yacht privé de trente mètres, rien qu'à vous</div>
              <div className="row fx"><i>03</i> Les tables les plus convoitées de la ville, à votre nom</div>
              <div className="row fx"><i>04</i> Spa, hammam et soins en suite</div>
              <div className="row fx"><i>05</i> Un photographe dédié à vos deux visages</div>
              <div className="row fx"><i>06</i> Conciergerie — un appel, un vœu exaucé</div>
            </div>
          </div>
          <div className="marquee">
            <div className="marquee-inner" id="mq"></div>
          </div>
        </section>

        {/* 4 · GALERIE */}
        <section className="sec" id="sec3" data-theme="ivoire">
          <div className="wrap">
            <p className="eyebrow fx">La galerie</p>
            <h1 className="kt">
              <span className="line">Nous vous menons <em>plus loin.</em></span>
            </h1>
            <div id="galAcc">
              {galleryKeys.map((k, ki) => {
                const items = GAL[k as keyof typeof GAL].items;
                const isOpen = openAccIndex === ki;
                return (
                  <div key={k} className={`acc ${isOpen ? 'open' : ''}`}>
                    <button className="acc-head" onClick={() => {
                      stopGalleryDemo();
                      setOpenAccIndex((prev) => (prev === ki ? null : ki));
                      setDwell(0);
                    }}>
                      <h3>{k}<span className="cnt">· {items.length} lieux</span></h3>
                      <svg className="chev" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" /></svg>
                    </button>
                    <div className="acc-body">
                      <p className="galvar serif">{GAL[k as keyof typeof GAL].var}</p>
                      <div className="galGrid fade">
                        {items.map((it: any, n: number) => (
                          <figure key={it.t} className={`g${n === 0 ? ' big' : ''}`}>
                            <img src={`https://picsum.photos/seed/${it.s}/640/480.jpg`} alt={it.t} />
                            <figcaption>
                              <strong>{it.t}</strong>
                              <span>{it.c}</span>
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5 · ROADMAP */}
        <section className="sec" id="sec4" data-theme="sable">
          <div className="wrap">
            <p className="eyebrow fx">La feuille de route</p>
            <h1 className="kt">
              <span className="line">Planifiez un séjour de rêve</span>
              <span className="line big"><em>pour la prunelle de vos yeux.</em></span>
            </h1>
            <p className="sub fx" style={{ marginTop: 14 }}>
              La ville est vôtre — <span style={{ color: 'var(--accent)' }}>5 jours, 4 nuits.</span>
            </p>

            <div id="calWrap" className="fx" style={{ marginTop: 20 }}>
              <p className="cal-hint">Premier pas : choisissez votre jour d'arrivée — les cinq jours s'illuminent en or.</p>
              <div id="calStrip">
                {DAYS.map((d, i) => {
                  if (i === 0 || d.getMonth() !== DAYS[i - 1]?.getMonth()) {
                    return (
                      <>
                        <span key={`month-${i}`} className="monthTag">
                          {['NOVEMBRE', 'DÉCEMBRE', 'JANVIER'][d.getMonth() % 3]}
                        </span>
                        <button
                          key={`day-${i}`}
                          className={`day${i > 34 ? ' off' : ''}${EVS[dkey(d)] ? ' hasEv' : ''}`}
                          data-i={i}
                          onClick={() => pickRange(i)}
                        >
                          <span className="wd">{WD[d.getDay()]}</span>
                          <span className="dn">{d.getDate()}</span>
                          <span className="ev"></span>
                        </button>
                      </>
                    );
                  }
                  return (
                    <button
                      key={`day-${i}`}
                      className={`day${i > 34 ? ' off' : ''}${EVS[dkey(d)] ? ' hasEv' : ''}`}
                      data-i={i}
                      onClick={() => pickRange(i)}
                    >
                      <span className="wd">{WD[d.getDay()]}</span>
                      <span className="dn">{d.getDate()}</span>
                      <span className="ev"></span>
                    </button>
                  );
                })}
              </div>
              <div className="legend">
                <span><i></i> Fête nationale des Émirats — 2–3 déc</span>
                <span><i></i> Dubaï Shopping Festival — dès le 15 déc</span>
                <span><i></i> Réveillon &amp; feux d'artifice — 31 déc</span>
              </div>
              <button className="btn gold hidden" id="drawBtn">
                Dessiner mon parcours
              </button>
            </div>

            <div id="rmWrap" className="hidden">
              <p id="rmRange"></p>
              <div id="rmStage">
                <div id="rmInner">
                  <svg id="rmSvg" viewBox="0 0 1800 460"></svg>
                  <div id="miniCard" className="hidden"></div>
                </div>
              </div>
              <p className="rm-hint">
                Faites glisser la feuille de route latéralement, touchez un point — chaque point est une promesse.
                <button className="linkbtn" id="redates" onClick={resetDates}>
                  Changer mes dates
                </button>
              </p>
            </div>
          </div>
        </section>

        {/* 6 · TRANSITION + CONTACT */}
        <section className="sec" id="sec5" data-theme="nuit">
          <div className="wrap" style={{ textAlign: 'center' }}>
            <h1 className="kt" style={{ fontSize: 'clamp(1.6rem,5vw,3.6rem)' }}>
              <span className="line">Et si vous donniez enfin</span>
              <span className="line big"><em>un prestige</em></span>
              <span className="line">d'un tout autre niveau</span>
              <span className="line">à cette <span className="hl">nouvelle phase</span></span>
              <span className="line">de votre vie.</span>
            </h1>
            <div className="phones fx">
              <div className="phone">
                <svg className="pin" viewBox="0 0 24 24">
                  <path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.6" />
                </svg>
                <div style={{ textAlign: 'left' }}>
                  <p className="ph-num">+237 6 00 00 00 00</p>
                  <p className="ph-loc">Cameroun</p>
                </div>
              </div>
              <div className="phone">
                <svg className="pin" viewBox="0 0 24 24">
                  <path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.6" />
                </svg>
                <div style={{ textAlign: 'left' }}>
                  <p className="ph-num">+971 4 000 0000</p>
                  <p className="ph-loc">Dubaï</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7 · AVIS */}
        <section className="sec" id="sec6" data-theme="nuit">
          <div className="wrap narrow" style={{ alignItems: 'center', textAlign: 'left' }}>
            <p className="eyebrow fx">Votre avis</p>
            <div className="review fx" style={{ width: '100%' }}>
              <h2>Votre avis façonne cette offre.</h2>
              <div id="stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <svg
                    key={i}
                    viewBox="0 0 24 24"
                    className={i < rating ? 'lit' : ''}
                    onClick={() => { setRating(i + 1); setDwell(0); }}
                  >
                    <path d="M12 2.5l2.95 6.2 6.8.72-5.1 4.6 1.4 6.7L12 17.1 5.95 20.7l1.4-6.7-5.1-4.6 6.8-.72z" />
                  </svg>
                ))}
              </div>
              <textarea
                id="comment"
                placeholder="Honnêtement, je pense que…"
              />
              <div className="q">
                <p>Avez-vous un couple en tête qui pourrait être intéressé ?</p>
                <div className="segc" id="q1">
                  <button data-v="oui">Oui</button>
                  <button data-v="non">Non</button>
                </div>
              </div>
              <div className="q">
                <p>Pensez-vous que cette offre leur ferait plaisir ?</p>
                <div className="segc" id="q2">
                  <button data-v="oui">Oui</button>
                  <button data-v="non">Non</button>
                </div>
              </div>
              <div className="actions">
                <button className="btn gold" id="sendBtn" onClick={handleSend}>
                  Envoyer mon avis
                </button>
                <button className="btn ghost" id="waBtn" onClick={handleWhatsApp}>
                  <svg viewBox="0 0 24 24">
                    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.9 13.4c-.2.6-1.2 1.2-1.7 1.2-.4.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6-2.7-1.2-4.4-3.9-4.6-4.1-.1-.2-1.1-1.4-1.1-2.7s.7-1.9.9-2.2c.2-.2.5-.3.7-.3h.5c.2 0 .4-.1.7.5.2.6.8 2 .9 2.2.1.2.1.4 0 .6-.1.2-.2.4-.4.6l-.5.6c-.2.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.5.3.1.5.1.7-.1.2-.2.8-1 1-1.3.2-.3.4-.3.7-.2.3.1 1.7.8 2 1 .3.1.5.2.5.4.1.1.1.7-.1 1.3z" />
                  </svg>
                  Partager sur WhatsApp
                </button>
              </div>
              <p className="small">
                Page d'évaluation — vos réponses restent locales et alimentent directement l'offre finale.
              </p>
            </div>
          </div>
        </section>
      </div>

      <aside id="rail">
        <button id="railUp" title="Écran précédent" onClick={handleRailUp}>
          <svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6" /></svg>
        </button>
        <span className="rlabel" id="railStep">
          {active >= 0 ? `${active + 1}/7` : '1/7'}
        </span>
        <button id="railDown" title="Écran suivant" onClick={handleRailDown}>
          <svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" /></svg>
        </button>
        <button id="railSum" title="Résumé de session" onClick={handleRailSum}>
          <svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10" /></svg>
        </button>
      </aside>
      <div id="sumPanel" className={sumPanelOpen ? '' : 'hidden'}></div>

      <div
        id="admin"
        className={adminOpen ? 'open' : ''}
      >
        <h1>Administration — sessions collectées</h1>
        <div className="tools">
          <button id="expJSON" onClick={handleExpJSON}>Exporter JSON</button>
          <button id="expCSV" onClick={handleExpCSV}>Exporter CSV</button>
          <button className="danger" id="clearBtn" onClick={handleClear}>
            {clearArmed ? 'Confirmer ?' : 'Vider'}
          </button>
          <button id="closeAdmin" onClick={closeAdmin}>
            ← Retour au site
          </button>
        </div>
        <div id="adminBody"></div>
        <p className="note">
          Accès : ajouter <b>#admin</b> à l'URL — ou 5 clics rapides sur le compteur d'étape en haut de page.
        </p>
      </div>

      <div id="toast"></div>

      <script dangerouslySetInnerHTML={{ __html: `
        document.querySelectorAll('.day').forEach(b => {
          b.addEventListener('click', () => {
            document.querySelectorAll('.day').forEach(c => c.classList.remove('sel'));
            b.classList.add('sel');
          });
        });
      `}} />
    </div>
  );
}
