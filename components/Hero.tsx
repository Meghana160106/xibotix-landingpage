'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { BlurCircle } from './BlurCircle'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-20">
      {/* Animated Background Elements */}
      <BlurCircle
        size="xl"
        blur="xl"
        color="blue"
        opacity={0.12}
        className="-top-40 -left-40"
      />
      <BlurCircle
        size="lg"
        blur="lg"
        color="cyan"
        opacity={0.08}
        className="-bottom-32 -right-32"
      />
      <BlurCircle
        size="md"
        blur="md"
        color="indigo"
        opacity={0.1}
        className="top-1/2 right-1/4"
      />

      <div className="container-wide section-padding py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="inline-block"
              >
                <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-robotics/20 bg-robotics/5 w-fit">
                  <div className="w-2 h-2 rounded-full bg-robotics animate-pulse" />
                  <span className="text-xs font-bold text-robotics uppercase tracking-wider">
                    INTELLIGENT SYSTEMS
                  </span>
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight"
              >
                Building the <br />
                Next Era of <br />
                <span className="bg-linear-to-r from-robotics via-[#a855f7] to-rehabilitation bg-clip-text text-transparent">Robotic Labor &</span> <br />
                Adaptive Mobility
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-lg text-foreground-muted max-w-xl leading-relaxed"
              >
                Pioneering humanoid robotics and rehabilitation technology. We merge cutting-edge AI, precision engineering, and human-centered design to create solutions that transform industries and improve lives.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <button className="px-6 py-3 rounded-lg bg-robotics text-white font-medium transition-all duration-200 hover:bg-robotics-light hover:shadow-lg hover:shadow-robotics/30 active:scale-95 group flex items-center justify-center gap-2 cursor-pointer">
                Explore Robotics
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-6 py-3 rounded-lg border border-rehabilitation/40 text-foreground font-medium transition-all duration-200 hover:bg-rehabilitation/10 hover:border-rehabilitation/60 active:scale-95 group flex items-center justify-center gap-2 cursor-pointer">
                Rehabilitation Solutions
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="grid grid-cols-3 gap-4 pt-8 border-t border-card-border/40"
            >
              <div>
                <div className="text-2xl font-bold text-robotics">50+</div>
                <div className="text-sm text-foreground-muted">Research Projects</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-violet-400">20+</div>
                <div className="text-sm text-foreground-muted">Countries</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-rehabilitation">100+</div>
                <div className="text-sm text-foreground-muted">Engineers</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative h-96 lg:h-[500px] hidden lg:block"
          >
            <div className="absolute inset-0 bg-linear-to-br from-robotics/15 via-purple-500/5 to-rehabilitation/15 rounded-3xl border border-white/10 flex items-center justify-center overflow-hidden">
              {/* Scanline effect */}
              <div className="absolute inset-0 w-full h-full pointer-events-none bg-gradient-to-b from-transparent via-robotics/5 to-transparent animate-scanline" />
              
              {/* Tech Grid Background */}
              <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
              
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.12),transparent_60%)]" />
              
              {/* Interactive HUD Visual */}
              <div className="relative w-full h-full flex items-center justify-center">
                {/* Rotating Outer HUD Ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="absolute w-72 h-72 rounded-full border border-dashed border-robotics/30"
                />
                
                {/* Rotating Counter-direction Middle HUD Ring */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  className="absolute w-60 h-60 rounded-full border-2 border-dashed border-rehabilitation/20 border-t-rehabilitation/50 border-b-rehabilitation/50"
                />

                {/* Blinking Data Nodes / Connection Web */}
                <svg className="absolute w-64 h-64 z-10" viewBox="0 0 100 100">
                  {/* Glowing Neural Path */}
                  <motion.path
                    d="M 20,50 L 50,20 L 80,50 L 50,80 Z M 50,20 L 50,80 M 20,50 L 80,50"
                    fill="none"
                    stroke="url(#gradient-cyan)"
                    strokeWidth="0.5"
                    strokeDasharray="4 2"
                    className="opacity-60"
                  />
                  <defs>
                    <linearGradient id="gradient-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="var(--color-robotics)" />
                      <stop offset="100%" stopColor="var(--color-rehabilitation)" />
                    </linearGradient>
                  </defs>

                  {/* Pulsing Nodes */}
                  <circle cx="50" cy="20" r="2.5" className="fill-robotics animate-pulse" />
                  <circle cx="20" cy="50" r="2.5" className="fill-robotics-light animate-pulse" />
                  <circle cx="80" cy="50" r="2.5" className="fill-rehabilitation animate-pulse" />
                  <circle cx="50" cy="80" r="2.5" className="fill-rehabilitation-light animate-pulse" />
                  <circle cx="50" cy="50" r="3.5" className="fill-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                </svg>

                {/* Central Core Glowing Sphere */}
                <div className="absolute w-24 h-24 rounded-full bg-linear-to-br from-robotics/30 to-rehabilitation/30 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-[0_0_30px_rgba(99,102,241,0.2)] animate-pulse-slow">
                  <div className="w-12 h-12 rounded-full bg-linear-to-br from-robotics to-rehabilitation flex items-center justify-center shadow-[0_0_15px_rgba(20,184,166,0.4)]">
                    <span className="text-white text-[10px] font-mono tracking-tighter font-bold">NEXUS</span>
                  </div>
                </div>

                {/* Floating Telemetry Box */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="absolute bottom-6 left-6 right-6 glass-dark p-3 rounded-lg border border-white/5 flex justify-between items-center text-[10px] font-mono text-foreground-muted"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>SYS CORE: ONLINE</span>
                  </div>
                  <div>NEURAL LINK: 99.8%</div>
                  <div>FPS: 2000</div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs text-foreground-muted uppercase tracking-widest">Scroll</span>
          <div className="w-0.5 h-6 bg-linear-to-b from-robotics via-purple-500 to-transparent rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
