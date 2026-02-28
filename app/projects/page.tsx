'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { ChevronDown } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'Skyline Residences',
    category: 'Residential',
    image: '/project-residential.jpg',
    description: 'Premium 45-story residential tower in the heart of downtown',
    completion: '2023',
    value: '$450M',
    details: 'A landmark residential development featuring 380 luxury units, state-of-the-art amenities, and sustainable design features. The project achieved LEED Gold certification.',
    team: '150+ professionals',
    duration: '36 months'
  },
  {
    id: 2,
    title: 'Tech Center Plaza',
    category: 'Commercial',
    image: '/project-commercial.jpg',
    description: 'Modern office complex accommodating 2,500 professionals',
    completion: '2023',
    value: '$380M',
    details: 'State-of-the-art office complex with flexible workspaces, advanced technology infrastructure, and green building standards. Features dedicated conference centers and dining facilities.',
    team: '120+ professionals',
    duration: '30 months'
  },
  {
    id: 3,
    title: 'Metropolitan Bridge',
    category: 'Infrastructure',
    image: '/project-infrastructure.jpg',
    description: 'Engineering marvel connecting two major districts',
    completion: '2022',
    value: '$280M',
    details: 'A 2-kilometer cable-stayed bridge designed to handle 100,000+ vehicles daily. Project included sophisticated traffic management systems and environmental mitigation measures.',
    team: '200+ professionals',
    duration: '42 months'
  },
  {
    id: 4,
    title: 'Heritage Tower Renovation',
    category: 'Renovation',
    image: '/project-renovation.jpg',
    description: 'Historic landmark modernization with contemporary upgrades',
    completion: '2023',
    value: '$125M',
    details: 'Restoration of a 100-year-old historic building while integrating modern systems. Project preserved architectural heritage while adding contemporary office spaces.',
    team: '85+ professionals',
    duration: '24 months'
  },
  {
    id: 5,
    title: 'Central District Development',
    category: 'Commercial',
    image: '/project-urban.jpg',
    description: 'Comprehensive urban redevelopment of 12-acre district',
    completion: '2022',
    value: '$650M',
    details: 'Mixed-use urban development including offices, retail, and cultural spaces. Project transformed a historic district into a vibrant community hub.',
    team: '250+ professionals',
    duration: '48 months'
  },
  {
    id: 6,
    title: 'Innovation Hub Complex',
    category: 'Commercial',
    image: '/project-specialty.jpg',
    description: 'Specialized research and development facility',
    completion: '2023',
    value: '$320M',
    details: 'Advanced research facility with specialized laboratories, clean rooms, and innovation spaces. Designed to support cutting-edge technological research.',
    team: '140+ professionals',
    duration: '28 months'
  },
]

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [expandedProject, setExpandedProject] = useState<number | null>(null)

  const categories = ['All', 'Residential', 'Commercial', 'Infrastructure', 'Renovation']
  
  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(p => p.category === selectedCategory)

  return (
    <>
      <Header />
      <main className="flex flex-col min-h-screen">
        {/* Page Header */}
        <section className="py-12 md:py-20 bg-background border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Our Projects
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl">
              Showcase of our most impressive completed projects across all sectors
            </p>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-8 bg-card border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-background border border-border text-foreground hover:border-accent'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-16 md:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-card group"
                >
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <p className="text-accent text-sm font-semibold mb-2">{project.category}</p>
                    <h3 className="text-2xl font-bold text-foreground mb-2">{project.title}</h3>
                    <p className="text-muted-foreground mb-4">{project.description}</p>

                    {/* Stats Row */}
                    <div className="grid grid-cols-3 gap-4 mb-6 py-4 border-y border-border">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Completion</p>
                        <p className="font-semibold text-foreground">{project.completion}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Project Value</p>
                        <p className="font-semibold text-foreground">{project.value}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Duration</p>
                        <p className="font-semibold text-foreground">{project.duration}</p>
                      </div>
                    </div>

                    {/* Expandable Details */}
                    <button
                      onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
                      className="w-full flex items-center justify-between text-primary hover:text-primary/80 transition-colors mb-4"
                    >
                      <span className="text-sm font-semibold">
                        {expandedProject === project.id ? 'Hide Details' : 'View Details'}
                      </span>
                      <ChevronDown
                        size={20}
                        className={`transition-transform ${expandedProject === project.id ? 'rotate-180' : ''}`}
                      />
                    </button>

                    {/* Expanded Details */}
                    {expandedProject === project.id && (
                      <div className="mb-4 p-4 bg-muted/30 rounded-lg space-y-3">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Project Description</p>
                          <p className="text-sm text-foreground">{project.details}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Team Size</p>
                          <p className="text-sm text-foreground">{project.team}</p>
                        </div>
                      </div>
                    )}

                    <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
                      <Link href="/contact">Inquire About Similar Project</Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Project Stats */}
        <section className="py-16 md:py-24 bg-card">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">Project Statistics</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center p-6 border border-border rounded-lg">
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">{filteredProjects.length}</div>
                <p className="text-muted-foreground">Featured Projects</p>
              </div>
              <div className="text-center p-6 border border-border rounded-lg">
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">150+</div>
                <p className="text-muted-foreground">Total Projects</p>
              </div>
              <div className="text-center p-6 border border-border rounded-lg">
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">$2B+</div>
                <p className="text-muted-foreground">Total Value</p>
              </div>
              <div className="text-center p-6 border border-border rounded-lg">
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">95%</div>
                <p className="text-muted-foreground">On-Time Delivery</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
              Your Next Success Story Starts Here
            </h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Ready to see your project in our portfolio? Let's make it happen together.
            </p>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-foreground" asChild>
              <Link href="/contact">Start Your Project Today</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
