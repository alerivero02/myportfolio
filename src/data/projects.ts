import { Project } from '../types'

// Text fields use i18n keys under data.projects.<id>.*
// The actual translated text is resolved in components using useTranslation()
export const projects: (Project & { i18nKey: string; demoUrl?: string })[] = [
  {
    id: 'regismac',
    i18nKey: 'regismac',
    title: 'RegisMAC',
    subtitle: 'Sistema de Gestión de Producción',
    description: '',
    longDescription: '',
    problem: '',
    solution: '',
    screenshot: '/screenshots/regismac.png',
    screenshotFallbackGradient: 'from-emerald-900/40 via-zinc-900 to-teal-900/30',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'ESP32', 'Arduino', 'Vercel'],
    features: [
      { icon: '🔧', title: '', description: '' },
      { icon: '📦', title: '', description: '' },
      { icon: '📋', title: '', description: '' },
      { icon: '🔐', title: '', description: '' },
    ],
    accentColor: '#10b981',
    githubUrl: 'https://github.com/alerivero02/regismac',
    year: '2025 - Present',
    // TODO: actualiza esta URL cuando despliegues la demo en Vercel/Netlify
    demoUrl: 'https://regismac-demo.vercel.app',
  },
  {
    id: 'latinfly',
    i18nKey: 'latinfly',
    title: 'LatinFly',
    subtitle: 'Plataforma de Reserva de Vuelos',
    description: '',
    longDescription: '',
    problem: '',
    solution: '',
    screenshot: '/screenshots/latinfly.png',
    screenshotFallbackGradient: 'from-sky-900/40 via-zinc-900 to-blue-900/30',
    tech: ['React', 'Bootstrap', 'REST API', 'Node.js', 'JavaScript'],
    features: [
      { icon: '✈️', title: '', description: '' },
      { icon: '🎫', title: '', description: '' },
      { icon: '👥', title: '', description: '' },
      { icon: '⚙️', title: '', description: '' },
    ],
    accentColor: '#0ea5e9',
    githubUrl: 'https://github.com/alerivero02/LatinFly',
    year: '2023',
  },
]
