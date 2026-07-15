'use client'

import { motion } from 'framer-motion'
import { SectionHeading } from './SectionHeading'

const timelineItems = [
  {
    year: '2018',
    title: 'Foundation',
    description: 'Nexus Dynamics founded with focus on advanced robotics research',
  },
  {
    year: '2019',
    title: 'First Prototype',
    description: 'Unveiled first generation humanoid robot platform',
  },
  {
    year: '2020',
    title: 'Rehabilitation Division',
    description: 'Expanded into rehabilitation devices and wearable sensors',
  },
  {
    year: '2021',
    title: 'Global Expansion',
    description: 'Established operations in 15+ countries with 500+ team members',
  },
  {
    year: '2022',
    title: 'AI Integration',
    description: 'Integrated advanced AI systems across product portfolio',
  },
  {
    year: '2023',
    title: 'Industry Leadership',
    description: 'Recognized as top 3 robotics company by Global Innovation Index',
  },
  {
    year: '2024',
    title: 'Market Launch',
    description: 'Released commercial products serving 500+ enterprise clients',
  },
  {
    year: '2025',
    title: 'Future Vision',
    description: 'Scaling to 1 billion users globally with next-gen technology',
  },
]

export function Timeline() {
  return (
    <section id="timeline" className="relative py-24 md:py-32 lg:py-40 overflow-hidden bg-background">
      <div className="container-wide section-padding">
        <SectionHeading
          label="DEVELOPMENT ROADMAP"
          labelColor="text-white/50"
          title="A Decade of Kinetic R&D"
          description="From research lab to global leader in robotics and rehabilitation"
          centered
        />

        {/* Timeline */}
        <div className="mt-16 space-y-0">
          {timelineItems.map((item, index) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              viewport={{ once: true, margin: '-50px' }}
              className={`grid grid-cols-1 md:grid-cols-2 gap-8 py-8 md:py-12 ${
                index !== timelineItems.length - 1 ? 'border-b border-card-border/40' : ''
              }`}
            >
              {/* Left side - Year and Line */}
              <div className={`flex flex-col items-center md:items-end md:pr-8 ${
                index % 2 === 1 ? 'md:order-2' : ''
              }`}>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 md:mb-0 shadow-lg ${
                    index % 2 === 0
                      ? 'bg-linear-to-br from-robotics to-robotics-light shadow-robotics/30'
                      : 'bg-linear-to-br from-rehabilitation to-rehabilitation-light shadow-rehabilitation/30'
                  }`}
                >
                  <span className="font-bold text-white text-sm">{index + 1}</span>
                </motion.div>
                <p className={`text-3xl font-bold text-transparent bg-clip-text mt-4 md:mt-0 ${
                  index % 2 === 0
                    ? 'bg-linear-to-r from-robotics to-robotics-light'
                    : 'bg-linear-to-r from-rehabilitation to-rehabilitation-light'
                }`}>
                  {item.year}
                </p>
              </div>

              {/* Right side - Content */}
              <motion.div
                whileHover={{ x: 10 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className={`glass-card p-6 md:p-8 transition-colors duration-300 ${
                  index % 2 === 0 ? 'hover:border-robotics/40' : 'hover:border-rehabilitation/40'
                } ${index % 2 === 1 ? 'md:order-1' : ''}`}
              >
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-foreground-muted leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Future Vision */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 glass-card p-8 md:p-12 border-l-4 border-primary text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Committed to Tomorrow
          </h3>
          <p className="text-foreground-muted max-w-2xl mx-auto leading-relaxed">
            We're not just building products today—we're architecting the future of human potential. Our roadmap extends 10+ years with ambitious goals to revolutionize how robots and rehabilitation technology serve humanity.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
