import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { ArrowRight, CheckCircle, Award, Users, Zap } from 'lucide-react'

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex flex-col min-h-screen">
        {/* Hero Section */}
        <section className="relative w-full h-96 md:h-screen flex items-center justify-center overflow-hidden">
          <Image
            src="/hero-construction.jpg"
            alt="Construction site with professional team"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center h-full">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 text-balance">
              Building Excellence, Today and Tomorrow
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl text-balance">
              Premium construction solutions for residential, commercial, and infrastructure projects
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-foreground" asChild>
                <Link href="/contact">Start Your Project</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-black hover:bg-white/2" asChild>
                <Link href="/projects">View Our Work</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Company Intro Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
                  Trusted Construction Partner Since 2015
                </h2>
                <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                  With over a decade of experience, Javali Construction has established itself as a leader in the construction industry. We combine innovative thinking with proven methodologies to deliver projects on time and within budget.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <CheckCircle size={20} className="text-accent flex-shrink-0 mt-1" />
                    <span className="text-foreground">ISO 9001 Certified Quality Management</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle size={20} className="text-accent flex-shrink-0 mt-1" />
                    <span className="text-foreground">150+ Completed Projects Across Three Sectors</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle size={20} className="text-accent flex-shrink-0 mt-1" />
                    <span className="text-foreground">Expert Team of 200+ Engineers & Architects</span>
                  </li>
                </ul>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
                  <Link href="/about">
                    Learn More About Us
                    <ArrowRight size={16} className="ml-2" />
                  </Link>
                </Button>
              </div>
              <div className="relative h-96 md:h-full">
                <Image
                  src="/project-residential.jpg"
                  alt="Completed residential project"
                  fill
                  className="object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 md:py-16 bg-primary text-primary-foreground">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">150+</div>
                <p className="text-sm md:text-base opacity-90">Projects Completed</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">9.2/10</div>
                <p className="text-sm md:text-base opacity-90">Client Satisfaction</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">$2B+</div>
                <p className="text-sm md:text-base opacity-90">Project Value</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">200+</div>
                <p className="text-sm md:text-base opacity-90">Team Members</p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Services</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Comprehensive construction solutions tailored to your unique needs
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Award,
                  title: 'Residential Construction',
                  description: 'From luxury homes to apartment complexes, we build residential spaces that people love.'
                },
                {
                  icon: Zap,
                  title: 'Commercial Projects',
                  description: 'Modern office buildings, retail spaces, and mixed-use developments engineered for business.'
                },
                {
                  icon: Users,
                  title: 'Infrastructure',
                  description: 'Large-scale infrastructure projects including bridges, roads, and public facilities.'
                },
              ].map((service, i) => (
                <div key={i} className="p-6 border border-border rounded-lg hover:border-accent transition-colors group">
                  <service.icon size={32} className="text-accent mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/5" asChild>
                <Link href="/services">
                  Explore All Services
                  <ArrowRight size={16} className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="py-16 md:py-24 bg-card">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Showcase of our most impressive completed projects
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  image: '/project-residential.jpg',
                  title: 'Skyline Residences',
                  category: 'Residential',
                  description: 'Premium 45-story residential tower with 380 units'
                },
                {
                  image: '/project-commercial.jpg',
                  title: 'Tech Center Plaza',
                  category: 'Commercial',
                  description: 'Modern office complex accommodating 2,500 professionals'
                },
                {
                  image: '/project-infrastructure.jpg',
                  title: 'Metropolitan Bridge',
                  category: 'Infrastructure',
                  description: 'Engineering marvel connecting two major districts'
                },
              ].map((project, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className="relative h-64 overflow-hidden rounded-lg mb-4">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <p className="text-accent text-sm font-semibold mb-1">{project.category}</p>
                  <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
                  <p className="text-muted-foreground">{project.description}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
                <Link href="/projects">
                  View All Projects
                  <ArrowRight size={16} className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 md:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose Javali?</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                What sets us apart in the construction industry
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                'On-Time Project Delivery',
                'Budget-Conscious Solutions',
                'Expert Project Management',
                'Quality Assurance Excellence',
                'State-of-the-Art Equipment',
                'Dedicated Client Support',
              ].map((reason, i) => (
                <div key={i} className="flex items-start gap-4 p-4">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary text-sm font-bold">✓</span>
                  </div>
                  <p className="text-foreground font-medium">{reason}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 md:py-24 bg-card">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">What Our Clients Say</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Hear from satisfied clients about their experience with Javali
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  quote: 'Javali delivered our project ahead of schedule and under budget. Their professionalism was exceptional.',
                  author: 'Sarah Chen',
                  role: 'CEO, Tech Ventures Inc'
                },
                {
                  quote: 'The attention to detail and quality of work exceeded our expectations. Highly recommended!',
                  author: 'Michael Rodriguez',
                  role: 'Property Developer'
                },
                {
                  quote: 'Working with Javali was a seamless experience. Great communication and excellent results.',
                  author: 'Jennifer Wells',
                  role: 'Project Director'
                },
              ].map((testimonial, i) => (
                <div key={i} className="p-6 border border-border rounded-lg">
                  <p className="text-foreground mb-4 italic">"{testimonial.quote}"</p>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
              Ready to Build Something Great?
            </h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Let's discuss your project and how Javali can bring your vision to life
            </p>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-foreground" asChild>
              <Link href="/contact">Get in Touch Today</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
