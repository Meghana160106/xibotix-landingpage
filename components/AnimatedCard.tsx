'use client'

import { motion } from 'framer-motion'
import React from 'react'

interface AnimatedCardProps {
  children: React.ReactNode
  delay?: number
  className?: string
  hover?: boolean
}

export function AnimatedCard({
  children,
  delay = 0,
  className = '',
  hover = true,
}: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={hover ? { y: -8, transition: { duration: 0.2 } } : {}}
      transition={{
        duration: 0.6,
        delay: delay * 0.1,
        ease: 'easeOut',
      }}
      viewport={{ once: true, margin: '-50px' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
