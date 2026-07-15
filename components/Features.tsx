'use client'

import { motion } from 'framer-motion'
import {
  Zap,
  Cpu,
  Shield,
  Users,
  Globe,
  TrendingUp,
} from 'lucide-react'
import { SectionHeading } from './SectionHeading'
import { AnimatedCard } from './AnimatedCard'

const features = [
  {
    icon: Zap,
    title: 'AI Powered',
    description:
      'Deep learning models trained on millions of data points for intelligent decision-making.',
    color: 'text-robotics',
    bg: 'bg-robotics/10',
    shadow: 'group-hover:shadow-robotics/20',
    dotBg: 'bg-robotics',
  },
  {
    icon: Cpu,
    title: 'Precision Engineering',
    description:
      'Engineered to ±0.1mm tolerances with rigorous quality control at every step.',
    color: 'text-indigo-400',
    bg: 'bg-indigo-400/10',
    shadow: 'group-hover:shadow-indigo-400/20',
    dotBg: 'bg-indigo-400',
  },
  {
    icon: Shield,
    title: 'Human-Centered Design',
    description:
      'Safety and usability are embedded in every design decision we make.',
    color: 'text-rehabilitation',
    bg: 'bg-rehabilitation/10',
    shadow: 'group-hover:shadow-rehabilitation/20',
    dotBg: 'bg-rehabilitation',
  },
  {
    icon: Users,
    title: 'Advanced Research',
    description:
      'Collaborating with 50+ research institutions worldwide for breakthrough innovation.',
    color: 'text-teal-400',
    bg: 'bg-teal-400/10',
    shadow: 'group-hover:shadow-teal-400/20',
    dotBg: 'bg-teal-400',
  },
  {
    icon: Globe,
    title: 'Global Innovation',
    description:
      'Operating across 20+ countries with diverse teams bringing unique perspectives.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10',
    shadow: 'group-hover:shadow-emerald-400/20',
    dotBg: 'bg-emerald-400',
  },
  {
    icon: TrendingUp,
    title: 'Scalable Solutions',
    description:
      'Modular architectures enabling deployment from small teams to enterprise scale.',
    color: 'text-violet-400',
    bg: 'bg-violet-400/10',
    shadow: 'group-hover:shadow-violet-400/20',
    dotBg: 'bg-violet-400',
  },
]

export function Features() {
  return (
    <section className="relative py-24 md:py-32 lg:py-40 overflow-hidden bg-background">
      <div className="container-wide section-padding">
        <SectionHeading
          label="CORE CAPABILITIES"
          labelColor="text-white/50"
          title="Proprietary Physical-AI Stack"
          description="Industry-leading capabilities built on decades of research and innovation"
          centered
        />

        {/* Features Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <AnimatedCard key={feature.title} delay={index} className="h-full">
                <div className="glass-card p-8 h-full group hover:border-foreground/20 transition-all duration-300">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                    className={`w-14 h-14 rounded-xl ${feature.bg} flex items-center justify-center mb-6 group-hover:shadow-lg ${feature.shadow} transition-all duration-300`}
                  >
                    <Icon size={28} className={feature.color} />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-foreground-muted leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Bottom Accent */}
                  <div className="mt-6 pt-6 border-t border-card-border/40 flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${feature.dotBg}`} />
                    <span className="text-xs text-foreground-muted uppercase tracking-wider">
                      Production Ready
                    </span>
                  </div>
                </div>
              </AnimatedCard>
            )
          })}
        </div>

        {/* Feature Spotlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 glass-card p-8 md:p-12 border-l-4 border-primary"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground">
                Built for the Future
              </h3>
              <p className="text-foreground-muted leading-relaxed">
                Our technology stack represents the cutting edge of robotics and rehabilitation innovation. Every component is optimized for performance, reliability, and user experience.
              </p>
              <ul className="space-y-3">
                {[
                  'Real-time processing at 2000+ FPS',
                  'Sub-100ms response latency',
                  '99.99% uptime guarantee',
                  'Enterprise-grade security',
                  'Continuous autonomous learning',
                  'Distributed cloud infrastructure',
                ].map((item) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 text-foreground-muted"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary to-accent flex-shrink-0" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground">
                Research & Development
              </h3>
              <p className="text-foreground-muted leading-relaxed">
                We invest heavily in R&D, dedicating 40% of our resources to next-generation innovations. Our teams collaborate with leading universities and institutions globally.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Patents', value: '150+' },
                  { label: 'Research Papers', value: '500+' },
                  { label: 'Citations', value: '15K+' },
                  { label: 'Breakthroughs', value: 'Annual' },
                ].map((stat) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="p-3 rounded-lg bg-card/40 border border-card-border/40"
                  >
                    <p className="text-xs text-foreground-muted uppercase tracking-wider mb-1">
                      {stat.label}
                    </p>
                    <p className="text-lg font-bold text-primary">{stat.value}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
