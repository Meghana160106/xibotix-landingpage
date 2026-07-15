'use client'

import { motion } from 'framer-motion'
import { Star, Target, TrendingUp } from 'lucide-react'
import { SectionHeading } from './SectionHeading'
import { AnimatedCard } from './AnimatedCard'

const testimonials = [
  {
    quote:
      'Nexus Dynamics revolutionized our manufacturing operations. The humanoid robots increased productivity by 60% while maintaining the highest safety standards.',
    author: 'Dr. Sarah Chen',
    title: 'VP of Operations, Global Manufacturing Corp',
    rating: 5,
    theme: 'robotics',
  },
  {
    quote:
      'The rehabilitation platform transformed patient outcomes at our clinic. Recovery times decreased significantly and patient satisfaction soared to 98%.',
    author: 'Dr. James Morrison',
    title: 'Director, Advanced Rehabilitation Center',
    rating: 5,
    theme: 'rehabilitation',
  },
  {
    quote:
      'Their AI-powered robotics solutions perfectly aligned with our research needs. The precision and reliability are unmatched in the industry.',
    author: 'Prof. Lisa Rodriguez',
    title: 'Head of Research, Leading University',
    rating: 5,
    theme: 'robotics',
  },
]

export function Testimonials() {
  return (
    <section className="relative py-24 md:py-32 lg:py-40 overflow-hidden bg-background">
      <div className="container-wide section-padding">
        <SectionHeading
          label="OPERATIONAL IMPACT"
          labelColor="text-white/50"
          title="Validated Industry Deployment Cases"
          description="Real stories from organizations transforming their operations with Nexus Dynamics"
          centered
        />

        {/* Testimonials Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <AnimatedCard key={testimonial.author} delay={index} className="h-full">
              <div className={`glass-card p-8 h-full flex flex-col justify-between transition-all duration-300 ${
                testimonial.theme === 'robotics' ? 'hover:border-robotics/40' : 'hover:border-rehabilitation/40'
              }`}>
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Star
                        size={18}
                        className={testimonial.theme === 'robotics' ? 'fill-robotics text-robotics' : 'fill-rehabilitation text-rehabilitation'}
                      />
                    </motion.div>
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="mb-6 flex-1">
                  <p className="text-foreground-muted leading-relaxed italic">
                    &quot;{testimonial.quote}&quot;
                  </p>
                </blockquote>

                {/* Author */}
                <div className="pt-6 border-t border-card-border/40">
                  <p className="font-bold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-foreground-muted">{testimonial.title}</p>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* Additional Context */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { icon: Star, iconColor: 'text-primary', label: 'Client Rating', value: '4.9/5.0' },
            { icon: Target, iconColor: 'text-accent', label: 'Success Rate', value: '98%' },
            { icon: TrendingUp, iconColor: 'text-cyan-400', label: 'Year-over-Year', value: '+45%' },
          ].map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="glass-card p-8 text-center flex flex-col items-center justify-center"
              >
                <div className={`w-12 h-12 rounded-lg bg-card/60 border border-card-border/40 flex items-center justify-center mb-4 ${stat.iconColor}`}>
                  <Icon size={24} />
                </div>
                <p className="text-sm text-foreground-muted uppercase tracking-wider mb-2">
                  {stat.label}
                </p>
                <p className="text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">
                  {stat.value}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
