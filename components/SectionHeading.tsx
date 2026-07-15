'use client'

import { motion } from 'framer-motion'

interface SectionHeadingProps {
  label?: string
  title: string
  description?: string
  centered?: boolean
  gradient?: boolean
  labelColor?: string
}

export function SectionHeading({
  label,
  title,
  description,
  centered = true,
  gradient = false,
  labelColor = 'text-cyan-400',
}: SectionHeadingProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      className={`space-y-4 ${centered ? 'text-center' : ''}`}
    >
      {label && (
        <motion.p
          variants={itemVariants}
          className={`text-sm font-medium uppercase tracking-widest ${labelColor}`}
        >
          {label}
        </motion.p>
      )}

      <motion.h2
        variants={itemVariants}
        className={`text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight ${
          gradient ? 'text-gradient-blue' : 'text-foreground'
        }`}
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          variants={itemVariants}
          className="text-lg text-foreground-muted max-w-2xl mx-auto leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  )
}
