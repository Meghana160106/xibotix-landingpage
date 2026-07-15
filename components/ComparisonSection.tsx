'use client'

import { motion } from 'framer-motion'
import { SectionHeading } from './SectionHeading'
import { AnimatedCard } from './AnimatedCard'
import { CheckCircle, Cpu, HeartPulse } from 'lucide-react'

const comparisonItems = [
  {
    category: 'Primary Focus',
    robotics: 'Industrial automation, logistics, and kinetic labor',
    rehabilitation: 'Neurological rehabilitation and gait restoration',
  },
  {
    category: 'Actuation Stack',
    robotics: 'High-torque brushless DC motors & cycloidal drives',
    rehabilitation: 'Series elastic actuators & compliant bio-assists',
  },
  {
    category: 'Sensory System',
    robotics: 'Stereoscopic depth vision, LiDAR, & tactile arrays',
    rehabilitation: 'EMG muscle interfaces, skeletal IMUs, & load cells',
  },
  {
    category: 'Control Paradigm',
    robotics: 'Model Predictive Control (MPC) & Neural Policy',
    rehabilitation: 'Intent-detection algorithms & bio-feedback loops',
  },
  {
    category: 'Core Evaluation',
    robotics: 'Spatial tolerance precision & system MTBF',
    rehabilitation: 'Patient joint symmetry & Fugl-Meyer recovery metrics',
  },
  {
    category: 'Regulatory Status',
    robotics: 'ISO 10218-1 & ISO/TS 15066 safety directives',
    rehabilitation: 'FDA Class II Medical Device & CE Mark certifications',
  },
]

export function ComparisonSection() {
  return (
    <section className="relative py-24 md:py-32 lg:py-40 overflow-hidden bg-background">
      <div className="container-wide section-padding">
        <SectionHeading
          label="SYSTEM CONVERGENCE"
          labelColor="text-white/50"
          title="Shared Cognitive Architecture, Specialized End-Effectors"
          description="Equal commitment to innovation across our core technologies"
          centered
        />

        {/* Comparison Table */}
        <div className="mt-16 overflow-x-auto no-scrollbar">
          <div className="min-w-[768px] lg:min-w-full">
            {/* Header Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="grid grid-cols-3 gap-6 mb-6"
            >
              <div className="text-sm font-medium text-foreground-muted uppercase tracking-wider" />
              
              <AnimatedCard delay={0} className="h-auto">
                <div className="glass-card p-6 text-center border-robotics/30 flex flex-col items-center relative overflow-hidden h-full">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.08),transparent_70%)] pointer-events-none" />
                  <div className="w-12 h-12 rounded-lg bg-robotics/10 flex items-center justify-center mb-3 relative z-10">
                    <Cpu size={24} className="text-robotics" />
                  </div>
                  <h3 className="text-xl font-bold text-robotics relative z-10">Humanoid Robotics</h3>
                  <p className="text-sm text-foreground-muted mt-2 relative z-10">
                    Intelligent machines for human collaboration
                  </p>
                </div>
              </AnimatedCard>

              <AnimatedCard delay={1} className="h-auto">
                <div className="glass-card p-6 text-center border-rehabilitation/30 flex flex-col items-center relative overflow-hidden h-full">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,184,166,0.08),transparent_70%)] pointer-events-none" />
                  <div className="w-12 h-12 rounded-lg bg-rehabilitation/10 flex items-center justify-center mb-3 relative z-10">
                    <HeartPulse size={24} className="text-rehabilitation" />
                  </div>
                  <h3 className="text-xl font-bold text-rehabilitation relative z-10">Rehabilitation</h3>
                  <p className="text-sm text-foreground-muted mt-2 relative z-10">
                    Recovery technology for patient wellness
                  </p>
                </div>
              </AnimatedCard>
            </motion.div>

            {/* Comparison Rows */}
            {comparisonItems.map((item, index) => (
              <motion.div
                key={item.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.6 }}
                viewport={{ once: true }}
                className="grid grid-cols-3 gap-6 mb-4 group cursor-default"
              >
                {/* Category Label */}
                <div className="glass-card p-4 flex items-center border-card-border/40 group-hover:bg-card-border/5 group-hover:border-card-border/60 transition-colors duration-300">
                  <p className="font-bold text-foreground text-sm">{item.category}</p>
                </div>

                {/* Robotics Column */}
                <div className="glass-card p-4 border-card-border/40 group-hover:border-robotics/30 group-hover:bg-robotics/5 transition-all duration-300">
                  <div className="flex items-start gap-3">
                    <CheckCircle size={18} className="text-robotics flex-shrink-0 mt-0.5" />
                    <p className="text-foreground-muted text-sm leading-relaxed">
                      {item.robotics}
                    </p>
                  </div>
                </div>

                {/* Rehabilitation Column */}
                <div className="glass-card p-4 border-card-border/40 group-hover:border-rehabilitation/30 group-hover:bg-rehabilitation/5 transition-all duration-300">
                  <div className="flex items-start gap-3">
                    <CheckCircle size={18} className="text-rehabilitation flex-shrink-0 mt-0.5" />
                    <p className="text-foreground-muted text-sm leading-relaxed">
                      {item.rehabilitation}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Core Alignment */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 glass-card p-8 md:p-12 border-t border-primary/20"
        >
          <h3 className="text-2xl font-bold mb-8 text-foreground text-center">
            United by Core Principles
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'AI-Powered Excellence',
                items: [
                  'Machine learning optimization',
                  'Real-time adaptation',
                  'Predictive capabilities',
                ],
              },
              {
                title: 'Human-Centric Design',
                items: [
                  'Intuitive interfaces',
                  'Safety-first approach',
                  'User empowerment',
                ],
              },
              {
                title: 'Precision Engineering',
                items: [
                  'Rigorous testing',
                  'Quality assurance',
                  'Reliability guaranteed',
                ],
              },
            ].map((principle, index) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <h4 className="font-bold text-lg text-foreground">
                  {principle.title}
                </h4>
                <ul className="space-y-2">
                  {principle.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-foreground-muted text-sm"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary to-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
