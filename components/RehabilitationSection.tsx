'use client'

import { motion } from 'framer-motion'
import {
  Smartphone,
  Activity,
  BarChart3,
  Watch,
  Zap,
  Heart,
} from 'lucide-react'
import { SectionHeading } from './SectionHeading'
import { AnimatedCard } from './AnimatedCard'

const rehabFeatures = [
  {
    icon: Smartphone,
    title: 'Smart Prosthetics',
    description:
      'AI-enhanced prosthetic limbs with adaptive control and real-time sensory feedback.',
  },
  {
    icon: Activity,
    title: 'Rehabilitation Robots',
    description:
      'Precision-engineered systems for physical therapy and mobility recovery.',
  },
  {
    icon: BarChart3,
    title: 'AI Monitoring',
    description:
      'Continuous health metrics tracking with predictive analytics for optimal outcomes.',
  },
  {
    icon: Watch,
    title: 'Wearable Sensors',
    description:
      'Advanced biometric sensors integrated into comfortable wearable devices.',
  },
  {
    icon: Zap,
    title: 'Motion Assistance',
    description:
      'Smart exoskeletons providing personalized support for daily activities.',
  },
  {
    icon: Heart,
    title: 'Patient Recovery',
    description:
      'Accelerated rehabilitation protocols improving recovery times by up to 40%.',
  },
]

export function RehabilitationSection() {
  return (
    <section
      id="rehabilitation"
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden bg-background"
    >
      <div className="container-wide section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Features and Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-8"
          >
            <SectionHeading
              label="NEURAL PROSTHETICS & GAIT ASSIST"
              labelColor="text-rehabilitation"
              title="Bio-Adaptive Kinematic Restoration"
              description="Accelerating patient outcomes through intelligent rehabilitation technology"
              centered={false}
            />

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {rehabFeatures.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <AnimatedCard key={feature.title} delay={index}>
                    <div className="group glass-card p-4 h-full hover:border-rehabilitation/40 transition-all duration-300">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-10 h-10 rounded-lg bg-rehabilitation/10 flex items-center justify-center flex-shrink-0 group-hover:bg-rehabilitation/20 transition-colors">
                          <Icon size={20} className="text-rehabilitation" />
                        </div>
                        <h4 className="font-bold text-foreground leading-tight">
                          {feature.title}
                        </h4>
                      </div>
                      <p className="text-sm text-foreground-muted leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </AnimatedCard>
                )
              })}
            </div>

            {/* Impact Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4 p-6 rounded-xl border border-card-border/40 bg-card/20"
            >
              <div>
                <p className="text-xs text-foreground-muted uppercase tracking-wider mb-1">
                  Recovery Time Reduced
                </p>
                <p className="text-xl font-bold text-rehabilitation">40%</p>
              </div>
              <div>
                <p className="text-xs text-foreground-muted uppercase tracking-wider mb-1">
                  Patient Satisfaction
                </p>
                <p className="text-xl font-bold text-emerald-400">98%</p>
              </div>
              <div>
                <p className="text-xs text-foreground-muted uppercase tracking-wider mb-1">
                  Active Patients
                </p>
                <p className="text-xl font-bold text-teal-400">50K+</p>
              </div>
              <div>
                <p className="text-xs text-foreground-muted uppercase tracking-wider mb-1">
                  Healthcare Partners
                </p>
                <p className="text-xl font-bold text-emerald-500">500+</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: '-100px' }}
            className="relative h-96 lg:h-[500px]"
          >
            <div className="absolute inset-0 bg-linear-to-bl from-rehabilitation/15 via-cyan-500/5 to-transparent rounded-2xl border border-white/10 flex items-center justify-center overflow-hidden group hover:border-rehabilitation/30 transition-colors duration-300">
              {/* Scanline effect */}
              <div className="absolute inset-0 w-full h-full pointer-events-none bg-gradient-to-b from-transparent via-rehabilitation/5 to-transparent animate-scanline" />
              
              {/* Tech Grid Background */}
              <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:20px_20px]" />
              
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_60%,rgba(20,184,166,0.15),transparent_60%)]" />
              
              {/* ECG Dashboard SVG */}
              <div className="relative w-full h-full flex flex-col justify-between p-6 z-10">
                {/* Header Metrics */}
                <div className="flex justify-between items-center text-left font-mono text-[9px] text-foreground-muted">
                  <div>PATIENT ID: #7829-X</div>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-rehabilitation animate-ping" />
                    <span className="text-rehabilitation font-bold">MONITORING</span>
                  </div>
                </div>

                {/* ECG Heartbeat Visualization */}
                <div className="flex-1 flex items-center justify-center relative w-full h-32">
                  <svg className="w-full h-24 overflow-visible" viewBox="0 0 200 80" fill="none">
                    {/* Grid backing lines inside SVG */}
                    <line x1="0" y1="40" x2="200" y2="40" stroke="var(--color-rehabilitation)" strokeWidth="0.25" className="opacity-20" />
                    
                    {/* Heartbeat path with dash-offset flow */}
                    <path
                      d="M 0,40 L 30,40 L 35,35 L 38,48 L 44,15 L 50,55 L 54,43 L 57,40 L 90,40 L 95,35 L 98,48 L 104,15 L 110,55 L 114,43 L 117,40 L 150,40 L 155,35 L 158,48 L 164,15 L 170,55 L 174,43 L 177,40 L 200,40"
                      stroke="var(--color-rehabilitation)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeDasharray="200"
                      strokeDashoffset="0"
                      className="opacity-90 animate-dash"
                      style={{
                        animation: "dash 4s linear infinite"
                      }}
                    />
                    
                    {/* Glowing pulse indicator following path */}
                    <circle cx="117" cy="40" r="3" fill="white" className="drop-shadow-[0_0_8px_var(--color-rehabilitation)]" />
                  </svg>
                </div>

                {/* Ring Biometrics & Readout grid */}
                <div className="grid grid-cols-3 gap-2">
                  {/* Metric 1 */}
                  <div className="bg-card/40 border border-white/5 p-2 rounded flex flex-col items-center">
                    <span className="text-[7px] text-foreground-muted font-mono">BPM</span>
                    <span className="text-xs font-bold text-rehabilitation font-mono animate-pulse">72</span>
                  </div>
                  {/* Metric 2 */}
                  <div className="bg-card/40 border border-white/5 p-2 rounded flex flex-col items-center">
                    <span className="text-[7px] text-foreground-muted font-mono">EMG SYNC</span>
                    <span className="text-xs font-bold text-emerald-400 font-mono">94%</span>
                  </div>
                  {/* Metric 3 */}
                  <div className="bg-card/40 border border-white/5 p-2 rounded flex flex-col items-center">
                    <span className="text-[7px] text-foreground-muted font-mono">SPO2</span>
                    <span className="text-xs font-bold text-teal-400 font-mono">99%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
              className="absolute -bottom-8 -left-8 z-20 glass-dark p-4 rounded-xl w-fit"
            >
              <p className="text-sm font-bold text-rehabilitation">Clinically Proven</p>
              <p className="text-xs text-foreground-muted">FDA Certified</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
