'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'

interface StatItemProps {
  label: string
  value: number
  suffix?: string
  delay?: number
}

function AnimatedStatItem({ label, value, suffix = '', delay = 0 }: StatItemProps) {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true })

  useEffect(() => {
    if (!inView) return

    const increment = Math.ceil(value / 50)
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(current)
      }
    }, 30)

    return () => clearInterval(timer)
  }, [inView, value])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: delay * 0.1, duration: 0.6 }}
      viewport={{ once: true }}
      className="text-center space-y-2"
    >
      <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">
        {count.toLocaleString()}{suffix}
      </div>
      <p className="text-foreground-muted text-lg">{label}</p>
    </motion.div>
  )
}

export function Stats() {
  const stats = [
    { label: 'Research Projects', value: 50, suffix: '+' },
    { label: 'Countries', value: 20, suffix: '+' },
    { label: 'Engineers', value: 100, suffix: '+' },
    { label: 'Client Satisfaction', value: 95, suffix: '%' },
  ]

  return (
    <section className="relative py-24 md:py-32 lg:py-40 overflow-hidden bg-background">
      <div className="container-wide section-padding">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <p className="text-sm font-medium text-white/50 uppercase tracking-widest">
            GLOBAL REACH & RELIABILITY
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
            Empirical System Metrics
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {stats.map((stat, index) => (
            <AnimatedStatItem
              key={stat.label}
              label={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              delay={index}
            />
          ))}
        </div>

        {/* Divider */}
        <div className="my-16 h-px bg-gradient-to-r from-transparent via-card-border/40 to-transparent" />

        {/* Additional Context */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass-card p-8 md:p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Fast-Growing',
                description: '35% annual growth in research output and product deployments',
              },
              {
                title: 'Highly Funded',
                description: '$500M+ invested in R&D to accelerate breakthrough innovations',
              },
              {
                title: 'Industry Leaders',
                description: 'Recognized experts shaping the future of robotics and rehabilitation',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="space-y-3"
              >
                <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                <p className="text-foreground-muted leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
