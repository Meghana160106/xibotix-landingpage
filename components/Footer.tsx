'use client'

import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, Send, Share2 } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    Products: [
      { label: 'Humanoid Robotics', href: '#robotics' },
      { label: 'Biomotion Rehab', href: '#rehabilitation' },
      { label: 'Physical AI Stack', href: '#' },
      { label: 'Enterprise Deployment', href: '#' },
    ],
    Company: [
      { label: 'Our Platform', href: '#about' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Press', href: '#' },
    ],
    Resources: [
      { label: 'Documentation', href: '#' },
      { label: 'Research Papers', href: '#' },
      { label: 'Case Studies', href: '#' },
      { label: 'Support', href: '#' },
    ],
    Legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Cookie Policy', href: '#' },
      { label: 'Compliance', href: '#' },
    ],
  }

  const socialLinks = [
    { icon: Send, label: 'LinkedIn', href: '#' },
    { icon: Share2, label: 'GitHub', href: '#' },
    { icon: Mail, label: 'Email', href: '#' },
  ]

  return (
    <footer className="relative bg-background border-t border-card-border/40">
      {/* Main Footer Content */}
      <div className="container-wide section-padding py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4 md:col-span-2 lg:col-span-1"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">ND</span>
              </div>
              <span className="font-bold text-base text-foreground tracking-wider uppercase">NEXUS DYNAMICS</span>
            </div>
            <p className="text-sm text-foreground-muted leading-relaxed">
              Engineering humanoid systems and bio-adaptive mobility platforms for enterprise operations.
            </p>
            <div className="space-y-2 pt-4">
              <div className="flex items-center gap-2 text-sm text-foreground-muted">
                <MapPin size={16} />
                <span>San Francisco, CA</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-foreground-muted">
                <Phone size={16} />
                <span>+1 (555) 123-4567</span>
              </div>
            </div>
          </motion.div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map((category, categoryIndex) => (
            <motion.div
              key={category[0]}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: (categoryIndex + 1) * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h3 className="font-bold text-foreground text-sm uppercase tracking-wider">
                {category[0]}
              </h3>
              <ul className="space-y-2">
                {category[1].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-foreground-muted hover:text-foreground transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-card-border/40 to-transparent my-12" />

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Copyright */}
          <p className="text-sm text-foreground-muted text-center md:text-left">
            © {currentYear} Nexus Dynamics, Inc. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => {
              const Icon = link.icon
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-lg bg-card/40 border border-card-border/40 flex items-center justify-center text-foreground-muted hover:text-primary hover:border-primary/40 transition-all duration-200"
                >
                  <Icon size={18} />
                </motion.a>
              )
            })}
          </div>

          {/* Newsletter Signup */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-2 w-full md:w-auto"
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 rounded-lg bg-card/40 border border-card-border/40 text-sm text-foreground placeholder:text-foreground-muted focus:outline-none focus:border-primary/40 transition-colors flex-1"
              suppressHydrationWarning
            />
            <button className="btn-primary px-4 py-2 text-sm whitespace-nowrap">
              Subscribe
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Accent Line */}
      <div className="h-px bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0" />
    </footer>
  )
}
