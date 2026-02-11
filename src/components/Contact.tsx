import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, ExternalLink } from 'lucide-react'
import { Separator } from './ui/separator'

const contacts = [
  {
    icon: Mail,
    label: 'Email',
    value: 'al.rivero2021@gmail.com',
    href: 'mailto:al.rivero2021@gmail.com',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'alexander-rivero-molina',
    href: 'https://www.linkedin.com/in/alexander-rivero-molina-7a5207231',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'Ver perfil',
    href: 'https://github.com/alexander-rivero-molina',
  },
]

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Contacto
          </h2>
          <p className="text-zinc-500 text-lg">
            ¿Tienes un proyecto en mente? Hablemos.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto"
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
                className="group p-6 bg-white/[0.03] border border-white/[0.08] rounded-xl hover:border-white/[0.15] transition-colors"
              >
                <Icon className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors mb-3" />
                <h3 className="text-sm font-medium text-white mb-1">
                  {contact.label}
                </h3>
                <p className="text-xs text-zinc-500 flex items-center gap-1.5">
                  {contact.value}
                  {isExternal && (
                    <ExternalLink className="w-3 h-3" />
                  )}
                </p>
              </motion.a>
            )
          })}
        </motion.div>

        {/* Footer */}
        <div className="mt-20">
          <Separator className="mb-8" />
          <p className="text-center text-xs text-zinc-600">
            &copy; 2026 Alexander Rivero Molina. Desarrollado con React y mucho cafe.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Contact
