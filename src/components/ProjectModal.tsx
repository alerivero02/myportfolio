import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { X, ExternalLink, Github } from 'lucide-react'
import { Project } from '../types'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import BrowserFrame from './BrowserFrame'

interface ProjectModalProps {
  project: (Project & { i18nKey?: string }) | null
  isOpen: boolean
  onClose: () => void
}

const ProjectModal = ({ project, isOpen, onClose }: ProjectModalProps) => {
  const { t } = useTranslation()

  if (!project) return null

  const pk = project.i18nKey ? `data.projects.${project.i18nKey}` : ''
  const title = pk ? t(`${pk}.title`) : project.title
  const subtitle = pk ? t(`${pk}.subtitle`) : project.subtitle
  const longDescription = pk ? t(`${pk}.long_description`) : project.longDescription
  const problem = pk ? t(`${pk}.problem`) : project.problem
  const solution = pk ? t(`${pk}.solution`) : project.solution
  const features = project.features.map((f, i) => ({
    icon: f.icon,
    title: pk ? t(`${pk}.features.f${i + 1}_title`) : f.title,
    description: pk ? t(`${pk}.features.f${i + 1}_desc`) : f.description,
  }))

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="fixed inset-0 bg-[var(--color-overlay)] backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            className="relative z-10 w-full max-w-3xl mx-4 my-8 sm:my-16"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <div className="bg-background border border-card-border rounded-2xl overflow-hidden shadow-2xl">
              <div className="relative">
                <BrowserFrame url={`${project.id}.app`}>
                  <div className={`aspect-video bg-gradient-to-br ${project.screenshotFallbackGradient} relative`}>
                    <img
                      src={project.screenshot}
                      alt={title}
                      className="w-full h-full object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <p className="text-4xl sm:text-5xl font-bold opacity-20" style={{ color: project.accentColor }}>
                        {title}
                      </p>
                    </div>
                  </div>
                </BrowserFrame>

                <button
                  onClick={onClose}
                  className="absolute top-14 right-3 sm:right-4 w-8 h-8 flex items-center justify-center rounded-full bg-background/60 backdrop-blur-sm border border-card-border text-muted hover:text-foreground transition-colors z-10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-foreground">{title}</h3>
                    <p className="text-sm text-muted mt-1">{subtitle}</p>
                  </div>
                  <Badge variant="outline" className="text-xs shrink-0">{project.year}</Badge>
                </div>

                <p className="text-sm sm:text-base text-muted leading-relaxed mb-8">{longDescription}</p>

                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  <div className="p-4 rounded-xl bg-card border border-card-border">
                    <p className="text-xs font-medium text-red-500 dark:text-red-400/80 uppercase tracking-wider mb-2">{t('projects.problem')}</p>
                    <p className="text-sm text-muted leading-relaxed">{problem}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-card border border-card-border">
                    <p className="text-xs font-medium uppercase tracking-wider mb-2" style={{ color: project.accentColor }}>
                      {t('projects.solution')}
                    </p>
                    <p className="text-sm text-muted leading-relaxed">{solution}</p>
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="text-sm font-medium text-foreground mb-4 uppercase tracking-wider">{t('projects.features')}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {features.map((feature, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + i * 0.05 }}
                        className="flex gap-3 p-3 rounded-lg bg-card border border-card-border"
                      >
                        <span className="text-lg flex-shrink-0">{feature.icon}</span>
                        <div>
                          <p className="text-sm font-medium text-foreground">{feature.title}</p>
                          <p className="text-xs text-muted mt-0.5">{feature.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="text-sm font-medium text-foreground mb-3 uppercase tracking-wider">{t('projects.stack')}</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((techItem) => (
                      <Badge key={techItem} variant="secondary" className="text-xs">{techItem}</Badge>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-[var(--color-separator)]">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="gap-2">
                      <Github className="w-4 h-4" />
                      {t('projects.view_code')}
                    </Button>
                  </a>
                  {project.demoUrl && (
                    <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                      <Button className="gap-2">
                        <ExternalLink className="w-4 h-4" />
                        {t('projects.live_demo')}
                      </Button>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ProjectModal
