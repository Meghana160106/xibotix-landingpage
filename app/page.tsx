import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { RoboticsSection } from '@/components/RoboticsSection'
import { RehabilitationSection } from '@/components/RehabilitationSection'
import { ComparisonSection } from '@/components/ComparisonSection'
import { Features } from '@/components/Features'
import { Stats } from '@/components/Stats'
import { Timeline } from '@/components/Timeline'
import { Industries } from '@/components/Industries'
import { Testimonials } from '@/components/Testimonials'
import { CTA } from '@/components/CTA'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background overflow-hidden">
      <Navbar />
      <Hero />
      <About />
      <RoboticsSection />
      <RehabilitationSection />
      <ComparisonSection />
      <Features />
      <Stats />
      <Timeline />
      <Industries />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}
