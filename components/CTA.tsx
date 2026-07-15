'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Calendar, MessageCircle, CheckCircle, Lock, Zap } from 'lucide-react'
import { BlurCircle } from './BlurCircle'

export function CTA() {
  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden bg-background"
    >
      {/* Background Effects */}
      <BlurCircle
        size="xl"
        blur="xl"
        color="blue"
        opacity={0.1}
        className="-top-20 -left-32"
      />
      <BlurCircle
        size="lg"
        blur="lg"
        color="cyan"
        opacity={0.08}
        className="-bottom-32 -right-32"
      />

      <div className="container-wide section-padding relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center space-y-8"
        >
          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground"
          >
            Deploy Autonomous{' '}
            <span className="bg-linear-to-r from-robotics via-purple-500 to-rehabilitation bg-clip-text text-transparent">Capabilities</span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl text-foreground-muted max-w-2xl mx-auto leading-relaxed"
          >
            Ready to transform your operations with cutting-edge robotics and rehabilitation technology? Connect with our team to explore how Nexus Dynamics can empower your organization.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <button className="btn-primary group flex items-center justify-center gap-2 w-full sm:w-auto">
              <Calendar size={20} />
              Schedule Demo
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="btn-secondary group flex items-center justify-center gap-2 w-full sm:w-auto">
              <MessageCircle size={20} />
              Contact Sales
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-8 border-t border-card-border/40"
          >
            {[
              { icon: CheckCircle, label: '24/7 Support', color: 'text-primary' },
              { icon: Lock, label: 'Enterprise Security', color: 'text-accent' },
              { icon: Zap, label: 'Instant Setup', color: 'text-cyan-400' },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="flex items-center justify-center gap-2">
                  <Icon size={16} className={item.color} />
                  <span className="text-sm text-foreground-muted">{item.label}</span>
                </div>
              )
            })}
          </motion.div>
        </motion.div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center text-foreground-muted text-sm"
        >
          <p>
            Our team typically responds to inquiries within 2 hours during business hours.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
