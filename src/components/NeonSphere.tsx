import { motion, useScroll, useTransform, useSpring } from 'framer-motion'

const NeonSphere = () => {
  const { scrollYProgress } = useScroll()

  const rawY = useTransform(scrollYProgress, [0, 1], [0, 2500])
  const smoothY = useSpring(rawY, { stiffness: 30, damping: 20 })

  const rawY2 = useTransform(scrollYProgress, [0, 1], [300, 2800])
  const smoothY2 = useSpring(rawY2, { stiffness: 25, damping: 18 })

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      <motion.div
        className="absolute neon-orbit"
        style={{
          top: -150,
          left: '50%',
          y: smoothY,
          width: 500,
          height: 500,
          marginLeft: -250,
        }}
      >
        <div
          className="w-full h-full rounded-full dark:opacity-25 opacity-15"
          style={{
            background: 'radial-gradient(circle, #3b82f6 0%, #2563ebcc 25%, #1d4ed866 50%, transparent 72%)',
            filter: 'blur(60px)',
          }}
        />
      </motion.div>

      <motion.div
        className="absolute neon-orbit-reverse"
        style={{
          top: -80,
          left: '50%',
          y: smoothY2,
          width: 300,
          height: 300,
          marginLeft: -150,
        }}
      >
        <div
          className="w-full h-full rounded-full dark:opacity-[0.18] opacity-10"
          style={{
            background: 'radial-gradient(circle, #8b5cf6 0%, #7c3aedaa 30%, #6d28d944 55%, transparent 72%)',
            filter: 'blur(50px)',
          }}
        />
      </motion.div>
    </div>
  )
}

export default NeonSphere
