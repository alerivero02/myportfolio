import { useState, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Github, ExternalLink, ArrowRight } from 'lucide-react'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Project } from '../types'
import { projects } from '../data/projects'
import BrowserFrame from './BrowserFrame'
import ProjectModal from './ProjectModal'

const ProjectCard = ({
  project,
  index,
  onOpenDetail,
}: {
  project: Project & { i18nKey: string }
  index: number
  onOpenDetail: (project: Project & { i18nKey: string }) => void
}) => {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const { t } = useTranslation()

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), { stiffness: 200, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    mouseX.set(0)
    mouseY.set(0)
  }

  const isReversed = index % 2 !== 0
  const pk = `data.projects.${project.i18nKey}`

  const title = t(`${pk}.title`)
  const subtitle = t(`${pk}.subtitle`)
  const description = t(`${pk}.description`)
  const features = project.features.map((f, i) => ({
    icon: f.icon,
    title: t(`${pk}.features.f${i + 1}_title`),
    description: t(`${pk}.features.f${i + 1}_desc`),
  }))

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      <motion.div
        ref={cardRef}
        className="group relative rounded-2xl overflow-hidden bg-card border border-card-border hover:border-card-hover transition-colors duration-300"
        style={{ perspective: 1000, rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
      >
        <div
          className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl pointer-events-none"
          style={{ background: `radial-gradient(600px circle at 50% 50%, ${project.accentColor}08, transparent 80%)` }}
        />

        <div className={`relative grid grid-cols-1 lg:grid-cols-2 gap-0 ${isReversed ? 'lg:[direction:rtl]' : ''}`}>
          <div className={`p-4 sm:p-6 ${isReversed ? 'lg:[direction:ltr]' : ''}`}>
            <motion.div animate={{ y: isHovered ? -4 : 0 }} transition={{ duration: 0.3 }}>
              <BrowserFrame url={`${project.id}.app`}>
                <div className={`aspect-video bg-gradient-to-br ${project.screenshotFallbackGradient} relative overflow-hidden`}>
                  <img
                    src={project.screenshot}
                    alt={title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <p className="text-3xl sm:text-4xl font-bold opacity-15" style={{ color: project.accentColor }}>
                      {title}
                    </p>
                  </div>
                </div>
              </BrowserFrame>
            </motion.div>
          </div>

          <div className={`flex flex-col justify-center p-5 sm:p-8 lg:p-10 ${isReversed ? 'lg:[direction:ltr]' : ''}`}>
            <Badge variant="outline" className="text-xs w-fit mb-3 sm:mb-4">{project.year}</Badge>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-1">{title}</h3>
            <p className="text-sm text-muted mb-3 sm:mb-4">{subtitle}</p>
            <p className="text-sm sm:text-base text-muted leading-relaxed mb-4 sm:mb-6">{description}</p>

            <div className="space-y-2 mb-5 sm:mb-6">
              {features.slice(0, 2).map((feature, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-sm">{feature.icon}</span>
                  <span className="text-xs sm:text-sm text-muted">{feature.title}</span>
                </div>
              ))}
              {features.length > 2 && (
                <p className="text-xs text-muted-foreground">{t('projects.more', { count: features.length - 2 })}</p>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-5 sm:mb-6">
              {project.tech.map((techItem) => (
                <Badge key={techItem} variant="secondary" className="text-[10px] sm:text-xs">{techItem}</Badge>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button variant="ghost" size="sm" className="gap-1.5 group/btn" onClick={() => onOpenDetail(project)}>
                {t('projects.detail')}
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
              </Button>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" size="sm" className="gap-1.5">
                  <Github className="w-3.5 h-3.5" />
                  {t('projects.code')}
                </Button>
              </a>
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="sm" className="gap-1.5">
                    <ExternalLink className="w-3.5 h-3.5" />
                    {t('projects.demo')}
                  </Button>
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<(Project & { i18nKey: string }) | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { t } = useTranslation()

  const openDetail = (project: Project & { i18nKey: string }) => {
    setSelectedProject(project)
    setIsModalOpen(true)
    document.body.style.overflow = 'hidden'
  }

  const closeDetail = () => {
    setIsModalOpen(false)
    document.body.style.overflow = ''
  }

  return (
    <>
      <section id="projects" className="py-16 sm:py-20 lg:py-28 2xl:py-36 px-4 relative">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10 sm:mb-14 lg:mb-16 2xl:mb-20"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 sm:mb-4">
              {t('projects.title')}
            </h2>
            <p className="text-muted text-base sm:text-lg max-w-md mx-auto">
              {t('projects.subtitle')}
            </p>
          </motion.div>

          <div className="space-y-8 sm:space-y-12">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} onOpenDetail={openDetail} />
            ))}
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} isOpen={isModalOpen} onClose={closeDetail} />
    </>
  )
}

export default Projects
