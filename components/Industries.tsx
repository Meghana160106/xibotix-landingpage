'use client'

import { motion } from 'framer-motion'
import {
  Activity,
  Wrench,
  BookOpen,
  Microscope,
  Shield,
  Home,
} from 'lucide-react'
import { SectionHeading } from './SectionHeading'
import { AnimatedCard } from './AnimatedCard'

const industries = [
  {
    icon: Activity,
    title: 'Healthcare',
    description:
      'Revolutionizing patient care with intelligent rehabilitation and diagnostic systems',
    applications: ['Patient Recovery', 'Prosthetics', 'Physical Therapy'],
    color: 'text-red-400',
    bg: 'bg-red-400/10',
  },
  {
    icon: Wrench,
    title: 'Manufacturing',
    description:
      'Streamlining production with autonomous robotic systems for precision tasks',
    applications: ['Assembly', 'Quality Control', 'Logistics'],
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10',
  },
  {
    icon: BookOpen,
    title: 'Education',
    description:
      'Transforming learning through interactive robotics and STEM platforms',
    applications: ['Research Labs', 'Student Projects', 'Training'],
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
  },
  {
    icon: Microscope,
    title: 'Research',
    description:
      'Advancing scientific discovery with precision instruments and data collection',
    applications: ['Lab Automation', 'Data Analysis', 'Experiments'],
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
  },
  {
    icon: Shield,
    title: 'Defense',
    description:
      'Enhancing security and safety with advanced autonomous systems',
    applications: ['Surveillance', 'EOD', 'Reconnaissance'],
    color: 'text-slate-400',
    bg: 'bg-slate-400/10',
  },
  {
    icon: Home,
    title: 'Home Care',
    description:
      'Supporting daily living with intelligent companion and assistance robots',
    applications: ['Elderly Care', 'Mobility', 'Daily Tasks'],
    color: 'text-orange-400',
    bg: 'bg-orange-400/10',
  },
]

export function Industries() {
  return (
    <section
      id="industries"
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden bg-background"
    >
      <div className="container-wide section-padding">
        <SectionHeading
          label="OPERATIONAL INTEGRATION"
          labelColor="text-white/50"
          title="Cross-Sector System Deployments"
          description="Our technology creates impact across healthcare, manufacturing, education, research, defense, and home care"
          centered
        />

        {/* Industries Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => {
            const Icon = industry.icon
            return (
              <AnimatedCard key={industry.title} delay={index} className="h-full">
                <div className="glass-card p-8 h-full group hover:border-foreground/20 transition-all duration-300">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                    className={`w-14 h-14 rounded-xl ${industry.bg} flex items-center justify-center mb-6`}
                  >
                    <Icon size={28} className={industry.color} />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-foreground mb-3">
                    {industry.title}
                  </h3>

                  {/* Description */}
                  <p className="text-foreground-muted leading-relaxed mb-6">
                    {industry.description}
                  </p>

                  {/* Applications */}
                  <div className="space-y-2 pt-6 border-t border-card-border/40">
                    <p className="text-xs text-foreground-muted uppercase tracking-wider font-medium">
                      Applications
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {industry.applications.map((app) => (
                        <span
                          key={app}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-card/60 text-foreground-muted border border-card-border/40 group-hover:border-foreground/20 transition-colors"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedCard>
            )
          })}
        </div>

        {/* Industry Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 glass-card p-8 md:p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: 'Active Industries', value: '15+' },
              { label: 'Enterprise Clients', value: '500+' },
              { label: 'Market Verticals', value: '8' },
              { label: 'Deployed Units', value: '50K+' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <p className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-2">
                  {stat.value}
                </p>
                <p className="text-sm text-foreground-muted">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
