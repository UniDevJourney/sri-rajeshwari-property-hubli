import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { CheckCircle, Users, Zap, Shield, TrendingUp, Gauge } from 'lucide-react'

export const metadata = {
  title: 'Services | Javali Construction',
  description: 'Explore our comprehensive construction and engineering services for residential, commercial, and infrastructure projects.',
}

export default function Services() {
  const services = [
    {
      icon: Users,
      title: 'Residential Construction',
      description: 'From single-family homes to large residential complexes, we build spaces where families thrive.',
      features: [
        'Custom home design and construction',
        'Multi-family apartment complexes',
        'Luxury residential towers',
        'Interior finishing and fit-out',
        'Quality assurance and inspections',
      ],
    },
    {
      icon: Zap,
      title: 'Commercial Projects',
      description: 'Modern office buildings and retail spaces designed for business success.',
      features: [
        'Office building construction',
        'Retail and shopping centers',
        'Mixed-use developments',
        'Hospitality & hotel projects',
        'Corporate facility renovation',
      ],
    },
    {
      icon: TrendingUp,
      title: 'Infrastructure & Civil Works',
      description: 'Large-scale public and private infrastructure projects.',
      features: [
        'Bridge and road construction',
        'Highway development',
        'Tunnel and underground projects',
        'Public facilities',
        'Utility infrastructure',
      ],
    },
    {
      icon: Shield,
      title: 'Project Management',
      description: 'Professional management from conception to completion.',
      features: [
        'Project planning and scheduling',
        'Budget management',
        'Stakeholder coordination',
        'Risk management',
        'Quality control',
      ],
    },
    {
      icon: Gauge,
      title: 'Engineering Consulting',
      description: 'Expert engineering advice for complex construction challenges.',
      features: [
        'Structural design',
        'Geotechnical analysis',
        'Environmental assessment',
        'Cost estimation',
        'Design optimization',
      ],
    },
    {
      icon: CheckCircle,
      title: 'Renovation & Restoration',
      description: 'Restore and modernize existing structures with precision.',
      features: [
        'Building rehabilitation',
        'Historical restoration',
        'Modern renovations',
        'Structural upgrades',
        'Sustainability improvements',
      ],
    },
  ]

  return (
    <>
      <Header />
      <main className="flex flex-col min-h-screen">
        {/* Page Header */}
        <section className="py-12 md:py-20 bg-background border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Our Services
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl">
              Comprehensive construction solutions tailored to meet your unique project needs
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 md:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, i) => (
                <div key={i} className="p-6 border border-border rounded-lg hover:border-accent hover:shadow-lg transition-all group">
                  <service.icon size={40} className="text-accent mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-bold text-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-accent flex-shrink-0 mt-1" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Process */}
        <section className="py-16 md:py-24 bg-card">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">Our Service Process</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  step: '01',
                  title: 'Consultation',
                  description: 'We listen to your needs and assess your project requirements'
                },
                {
                  step: '02',
                  title: 'Planning',
                  description: 'Develop comprehensive plans and budgets tailored to your goals'
                },
                {
                  step: '03',
                  title: 'Execution',
                  description: 'Execute with precision using proven methodologies and best practices'
                },
                {
                  step: '04',
                  title: 'Delivery',
                  description: 'Hand over completed project exceeding quality and timeline expectations'
                },
              ].map((item, i) => (
                <div key={i} className="relative">
                  <div className="absolute top-0 left-0 w-16 h-16 rounded-full bg-accent flex items-center justify-center text-primary font-bold text-xl mb-4">
                    {item.step}
                  </div>
                  <div className="pt-20">
                    <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                  {i < 3 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-1 bg-border" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Our Services */}
        <section className="py-16 md:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">Why Choose Our Services?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <CheckCircle size={24} className="text-accent flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Experienced Team</h4>
                    <p className="text-muted-foreground text-sm">200+ skilled professionals with decades of combined experience</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle size={24} className="text-accent flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Quality Guaranteed</h4>
                    <p className="text-muted-foreground text-sm">ISO 9001 certified with rigorous quality assurance processes</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle size={24} className="text-accent flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">On-Time Delivery</h4>
                    <p className="text-muted-foreground text-sm">95% project completion rate within scheduled timelines</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <CheckCircle size={24} className="text-accent flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Budget Management</h4>
                    <p className="text-muted-foreground text-sm">Transparent pricing with careful cost control throughout</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle size={24} className="text-accent flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Modern Technology</h4>
                    <p className="text-muted-foreground text-sm">State-of-the-art equipment and cutting-edge construction methods</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle size={24} className="text-accent flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Client Support</h4>
                    <p className="text-muted-foreground text-sm">Dedicated account managers and transparent communication</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="py-16 md:py-24 bg-card">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">Industry Certifications & Accreditations</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                'ISO 9001:2015',
                'OSHA Certified',
                'Environmental Excellence',
                'Safety Excellence Award',
              ].map((cert, i) => (
                <div key={i} className="p-6 border border-border rounded-lg bg-background">
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={24} className="text-primary" />
                  </div>
                  <p className="font-semibold text-foreground text-sm">{cert}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
              Ready to Get Started?
            </h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Let's discuss which service is right for your project
            </p>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-foreground" asChild>
              <Link href="/contact">Request a Consultation</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
