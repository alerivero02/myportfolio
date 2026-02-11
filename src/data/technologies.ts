import { Technology } from '../types'
import { SiReact, SiNodedotjs, SiPython, SiHomeassistant, SiArduino } from 'react-icons/si'
import { FaDatabase } from 'react-icons/fa'

// Description keys map to i18n keys in data.technologies.*
export const technologies: (Technology & { descriptionKey: string })[] = [
  {
    name: 'React',
    icon: SiReact,
    description: 'Biblioteca JavaScript para construir interfaces de usuario con componentes reutilizables',
    descriptionKey: 'data.technologies.react',
    color: 'from-cyan-500 to-blue-500',
    neonColor: '#61DAFB',
  },
  {
    name: 'Node.js',
    icon: SiNodedotjs,
    description: 'Entorno de ejecución JavaScript del lado del servidor para aplicaciones escalables',
    descriptionKey: 'data.technologies.nodejs',
    color: 'from-green-500 to-emerald-500',
    neonColor: '#339933',
  },
  {
    name: 'Python',
    icon: SiPython,
    description: 'Lenguaje de programación versátil para desarrollo backend y análisis de datos',
    descriptionKey: 'data.technologies.python',
    color: 'from-yellow-500 to-orange-500',
    neonColor: '#3776AB',
  },
  {
    name: 'SQL',
    icon: FaDatabase,
    description: 'Lenguaje de consulta estructurado para gestión y manipulación de bases de datos',
    descriptionKey: 'data.technologies.sql',
    color: 'from-blue-500 to-indigo-500',
    neonColor: '#336791',
  },
  {
    name: 'KNX',
    icon: SiHomeassistant,
    description: 'Estándar internacional para sistemas de automatización de edificios y domótica',
    descriptionKey: 'data.technologies.knx',
    color: 'from-purple-500 to-pink-500',
    neonColor: '#41BDF5',
  },
  {
    name: 'IoT',
    icon: SiArduino,
    description: 'Internet de las Cosas: integración de dispositivos inteligentes y sistemas de monitoreo',
    descriptionKey: 'data.technologies.iot',
    color: 'from-teal-500 to-cyan-500',
    neonColor: '#00979D',
  },
]
