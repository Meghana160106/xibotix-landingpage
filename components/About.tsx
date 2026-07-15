'use client'

import { motion } from 'framer-motion'
import { Brain, Lightbulb, Zap, Users } from 'lucide-react'
import { SectionHeading } from './SectionHeading'
import { AnimatedCard } from './AnimatedCard'

const aboutCards = [
  {
    icon: Brain,
    title: 'Mission',
    description:
      'Develop intelligent robotic systems and rehabilitation technologies that empower humans to achieve more while improving lives through innovation.',
  },
  {
    icon: Lightbulb,
    title: 'Vision',
    description:
      'A world where advanced robotics and rehabilitation devices seamlessly integrate into daily life, enabling unprecedented human capability.',
  },
  {
    icon: Zap,
    title: 'Innovation',
    description:
      'Pushing the boundaries of what is possible through cutting-edge AI, advanced materials, and human-centered design principles.',
  },
  {
    icon: Users,
    title: 'Research',
    description:
      'Collaborating with leading institutions and experts worldwide to accelerate breakthrough discoveries in robotics and rehabilitation.',
  },
]

export function About() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden bg-background"
    >
      <div className="container-wide section-padding">
        <SectionHeading
          label="OUR CORE RESEARCH"
          labelColor="text-white/50"
          title="The Architecture of Human-Machine Collaboration"
          description="We combine deep expertise in robotics, AI, and rehabilitation science to create transformative technologies"
          centered
        />

        {/* About Cards Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {aboutCards.map((card, index) => {
            const Icon = card.icon
            return (
              <AnimatedCard key={card.title} delay={index} className="h-full">
                <div className="glass-card p-6 h-full flex flex-col gap-4 hover:border-primary/30 transition-colors duration-300">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <Icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{card.title}</h3>
                  <p className="text-foreground-muted leading-relaxed flex-1">
                    {card.description}
                  </p>
                </div>
              </AnimatedCard>
            )
          })}
        </div>

        {/* Key Differentiators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mt-20 glass-card p-8 md:p-12 border-l-4 border-primary"
        >
          <h3 className="text-2xl font-bold mb-8 text-foreground">
            What Sets Us Apart
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Dual Domain Expertise',
                desc: 'Industry-leading capabilities in both humanoid robotics and rehabilitation technology',
              },
              {
                title: 'Human-Centric Design',
                desc: 'Every solution is designed with the end user at the forefront of our innovation process',
              },
              {
                title: 'Advanced AI Integration',
                desc: 'State-of-the-art machine learning and neural networks power our intelligent systems',
              },
              {
                title: 'Rigorous Testing',
                desc: 'Comprehensive validation through clinical trials and real-world deployments',
              },
              {
                title: 'Global Reach',
                desc: 'Partnerships across 20+ countries for worldwide impact and implementation',
              },
              {
                title: 'Continuous Innovation',
                desc: 'Investing 40% of resources into research and development for next-generation solutions',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="space-y-2"
              >
                <h4 className="font-bold text-foreground text-lg">{item.title}</h4>
                <p className="text-foreground-muted leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
