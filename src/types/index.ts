import { IconType } from 'react-icons'

export interface Technology {
  name: string
  icon: IconType
  description: string
  color: string
  neonColor: string
}

export interface ProjectFeature {
  icon: string
  title: string
  description: string
}

export interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  longDescription: string
  problem: string
  solution: string
  screenshot: string
  screenshotFallbackGradient: string
  tech: string[]
  features: ProjectFeature[]
  accentColor: string
  githubUrl: string
  demoUrl?: string
  year: string
}
