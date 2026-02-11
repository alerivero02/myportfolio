import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Mail, Linkedin, Github, ExternalLink } from 'lucide-react'
import { Separator } from './ui/separator'

const Contact = () => {
  const { t } = useTranslation()

  const contacts = [
    {
      icon: Mail,
      label: t('contact.email'),
      value: 'al.rivero2021@gmail.com',
      href: 'mailto:al.rivero2021@gmail.com',
    },
    {
      icon: Linkedin,
      label: t('contact.linkedin'),
      value: 'alexander-rivero-molina',
      href: 'https://www.linkedin.com/in/alexander-rivero-molina-7a5207231',
    },
    {
      icon: Github,
      label: t('contact.github'),
      value: t('contact.github_value'),
      href: 'https://github.com/alerivero02',
    },
  ]

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-28 2xl:py-36 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-14 lg:mb-16 2xl:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 sm:mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-muted text-base sm:text-lg">
            {t('contact.subtitle')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 max-w-3xl mx-auto"
        >
          {contacts.map((contact, index) => {
            const Icon = contact.icon
            const isExternal = contact.href.startsWith('http')

            return (
              <motion.a
                key={contact.label}
                href={contact.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="group p-4 sm:p-6 bg-card border border-card-border rounded-xl hover:border-card-hover transition-colors"
              >
                <Icon className="w-5 h-5 text-muted group-hover:text-foreground transition-colors mb-2 sm:mb-3" />
                <h3 className="text-sm font-medium text-foreground mb-1">
                  {contact.label}
                </h3>
                <p className="text-xs text-muted flex items-center gap-1.5 break-all sm:break-normal">
                  {contact.value}
                  {isExternal && <ExternalLink className="w-3 h-3 flex-shrink-0" />}
                </p>
              </motion.a>
            )
          })}
        </motion.div>

        <div className="mt-16 sm:mt-20">
          <Separator className="mb-6 sm:mb-8" />
          <p className="text-center text-xs text-muted-foreground">
            {t('contact.footer')}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Contact
