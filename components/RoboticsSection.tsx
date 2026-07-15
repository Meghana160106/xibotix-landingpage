'use client'

import { motion } from 'framer-motion'
import {
  Eye,
  Navigation,
  Volume2,
  Handshake,
  Cog,
  Activity,
} from 'lucide-react'
import { SectionHeading } from './SectionHeading'
import { AnimatedCard } from './AnimatedCard'

const roboticsFeatures = [
  {
    icon: Eye,
    title: 'AI Vision',
    description:
      'Advanced computer vision enabling real-time environmental perception and object recognition with 99.7% accuracy.',
  },
  {
    icon: Navigation,
    title: 'Autonomous Navigation',
    description:
      'Intelligent pathfinding and obstacle avoidance allowing independent operation in complex environments.',
  },
  {
    icon: Volume2,
    title: 'Voice Intelligence',
    description:
      'Natural language processing supporting 50+ languages for seamless human-robot communication.',
  },
  {
    icon: Handshake,
    title: 'Human Collaboration',
    description:
      'Safe and intuitive interaction protocols enabling robots to work alongside humans effectively.',
  },
  {
    icon: Cog,
    title: 'Industrial Automation',
    description:
      'Precision control systems for manufacturing, assembly, and logistics applications at scale.',
  },
  {
    icon: Activity,
    title: 'Precision Kinematics',
    description:
      'High-torque actuator systems enabling fluid, organic motion and 200+ degrees of physical freedom.',
  },
]

export function RoboticsSection() {
  return (
    <section
      id="robotics"
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden bg-background"
    >
      <div className="container-wide section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: '-100px' }}
            className="relative h-96 lg:h-[500px] order-2 lg:order-1"
          >
            <div className="absolute inset-0 bg-linear-to-br from-robotics/15 via-[#a855f7]/5 to-transparent rounded-2xl border border-white/10 flex items-center justify-center overflow-hidden group hover:border-robotics/30 transition-colors duration-300">
              {/* Scanline effect */}
              <div className="absolute inset-0 w-full h-full pointer-events-none bg-gradient-to-b from-transparent via-robotics/5 to-transparent animate-scanline" />
              
              {/* Tech Grid Background */}
              <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:20px_20px]" />
              
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_40%,rgba(99,102,241,0.15),transparent_60%)]" />
              
              {/* Interactive Robotic Joint Visual */}
              <div className="relative w-full h-full flex items-center justify-center p-6">
                <svg className="w-full h-full max-h-[360px]" viewBox="0 0 200 200" fill="none">
                  {/* Outer circle coordinates */}
                  <circle cx="100" cy="100" r="85" stroke="var(--color-robotics)" strokeWidth="0.5" strokeDasharray="3 6" className="opacity-40" />
                  <circle cx="100" cy="100" r="60" stroke="var(--color-robotics-light)" strokeWidth="0.5" strokeDasharray="2 4" className="opacity-30" />
                  
                  {/* Schematic grid axes */}
                  <line x1="15" y1="100" x2="185" y2="100" stroke="var(--color-robotics)" strokeWidth="0.25" className="opacity-30" />
                  <line x1="100" y1="15" x2="100" y2="185" stroke="var(--color-robotics)" strokeWidth="0.25" className="opacity-30" />

                  {/* Robotic Arm Linkage (Animated) */}
                  <g>
                    {/* Base */}
                    <path d="M 85,175 L 115,175 L 108,160 L 92,160 Z" fill="var(--secondary)" stroke="var(--color-robotics)" strokeWidth="1" />
                    
                    {/* UPPER ARM & FOREARM Linkage System (Animated using Framer Motion groups) */}
                    <motion.g
                      animate={{
                        rotate: [0, 12, -8, 0]
                      }}
                      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                      style={{ transformOrigin: "100px 160px" }}
                    >
                      {/* Joint 1 to Joint 2 Link */}
                      <line x1="100" y1="160" x2="100" y2="110" stroke="var(--color-robotics)" strokeWidth="4" strokeLinecap="round" />
                      <circle cx="100" cy="110" r="5" fill="#0f172a" stroke="var(--color-robotics-light)" strokeWidth="2" />
                      
                      {/* Joint 2 to End Effector Link */}
                      <motion.g
                        animate={{
                          rotate: [0, -25, 15, 0]
                        }}
                        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                        style={{ transformOrigin: "100px 110px" }}
                      >
                        <line x1="100" y1="110" x2="130" y2="80" stroke="var(--color-robotics-light)" strokeWidth="3" strokeLinecap="round" />
                        <circle cx="130" cy="80" r="4" fill="#0f172a" stroke="var(--color-robotics)" strokeWidth="1.5" />
                        
                        {/* Tool Center Point (End Effector) with Glow */}
                        <circle cx="130" cy="80" r="8" stroke="var(--color-robotics-light)" strokeWidth="0.5" className="animate-ping" style={{ transformOrigin: "130px 80px" }} />
                        <line x1="130" y1="80" x2="142" y2="70" stroke="white" strokeWidth="1" strokeDasharray="2 1" />
                        <text x="146" y="68" fill="var(--foreground)" className="font-mono text-[7px]" dominantBaseline="middle">TCP [X:142, Y:70]</text>
                      </motion.g>
                    </motion.g>

                    {/* Joint 1 Base Point */}
                    <circle cx="100" cy="160" r="6" fill="#0f172a" stroke="var(--color-robotics)" strokeWidth="2" />
                    <circle cx="100" cy="160" r="2" fill="var(--color-robotics-light)" />
                  </g>

                  {/* HUD Overlay Labels */}
                  <text x="20" y="30" fill="var(--color-robotics)" className="font-mono text-[8px] font-bold">JOINT CONTROLLER</text>
                  <text x="20" y="42" fill="var(--foreground-muted)" className="font-mono text-[7px]">VELOCITY: NOMINAL</text>
                  <text x="20" y="52" fill="var(--foreground-muted)" className="font-mono text-[7px]">TORQUE MAX: 120Nm</text>
                  
                  {/* Dynamic angle readouts */}
                  <g className="font-mono text-[7px]" fill="var(--color-robotics-light)">
                    <text x="135" y="160">J1: 90.0°</text>
                    <text x="135" y="170">J2: 45.8°</text>
                  </g>
                </svg>

                {/* Floating metrics badge */}
                <div className="absolute top-4 left-4 glass-dark px-2.5 py-1 rounded text-[9px] font-mono border border-white/5 text-robotics flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-robotics animate-ping" />
                  <span>ARM STATE: ACTIVE</span>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-8 -right-8 z-20 glass-dark p-4 rounded-xl w-fit"
            >
              <p className="text-sm font-bold text-robotics">Real-time Processing</p>
              <p className="text-xs text-foreground-muted">Neural @ 2000 FPS</p>
            </motion.div>
          </motion.div>

          {/* Right: Features and Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: '-100px' }}
            className="order-1 lg:order-2 space-y-8"
          >
            <SectionHeading
              label="HUMANOID SYSTEM DESIGN"
              labelColor="text-robotics"
              title="Autonomous Kinetic Intelligence"
              description="Engineered for precision, flexibility, and seamless human collaboration"
              centered={false}
            />

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {roboticsFeatures.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <AnimatedCard key={feature.title} delay={index}>
                    <div className="group glass-card p-4 h-full hover:border-robotics/40 transition-all duration-300">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-10 h-10 rounded-lg bg-robotics/10 flex items-center justify-center flex-shrink-0 group-hover:bg-robotics/20 transition-colors">
                          <Icon size={20} className="text-robotics" />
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

            {/* Specs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4 p-6 rounded-xl border border-card-border/40 bg-card/20"
            >
              <div>
                <p className="text-xs text-foreground-muted uppercase tracking-wider mb-1">
                  Operating Lifespan
                </p>
                <p className="text-xl font-bold text-robotics">12+ Years</p>
              </div>
              <div>
                <p className="text-xs text-foreground-muted uppercase tracking-wider mb-1">
                  Precision Tolerance
                </p>
                <p className="text-xl font-bold text-violet-400">±0.1mm</p>
              </div>
              <div>
                <p className="text-xs text-foreground-muted uppercase tracking-wider mb-1">
                  Processing Power
                </p>
                <p className="text-xl font-bold text-indigo-400">512GB/s</p>
              </div>
              <div>
                <p className="text-xs text-foreground-muted uppercase tracking-wider mb-1">
                  Battery Duration
                </p>
                <p className="text-xl font-bold text-purple-400">48+ Hours</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
