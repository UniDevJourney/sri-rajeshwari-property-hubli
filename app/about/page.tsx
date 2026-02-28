import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Award, Users, Target, Zap } from 'lucide-react'

export const metadata = {
  title: "About Shri Rajeshwari Properties | Trusted Building Partners",
  description:
    "Learn about our company history, mission, and the expert team behind Javali Construction.",
};

export default function About() {
  return (
    <>
      <Header />
      <main className="flex flex-col min-h-screen">
        {/* Page Header */}
        <section className="py-12 md:py-20 bg-background border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Shri Rajeshwari Properties
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl">
              For over a decade, we've been transforming visions into reality
              with integrity, expertise, and dedication.
            </p>
          </div>
        </section>

        {/* Company Story */}
        <section className="py-16 md:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Our Story
                </h2>
                <p className="text-muted-foreground text-lg mb-4 leading-relaxed">
                  Shri Rajeshwari Properties was founded in 2015 with a simple
                  mission: to build structures that last and communities that
                  thrive. What started as a small team of passionate engineers
                  has grown into a recognized leader in the construction
                  industry.
                </p>
                <p className="text-muted-foreground text-lg mb-4 leading-relaxed">
                  Our journey has been marked by groundbreaking projects,
                  committed partnerships, and an unwavering dedication to
                  excellence. We've learned that great buildings are built on
                  trust, clear communication, and meticulous attention to
                  detail.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Today, with over 200 team members and 150+ completed projects,
                  we continue to push the boundaries of what's possible in
                  construction and engineering.
                </p>
              </div>
              <div className="relative h-96 md:h-full">
                <Image
                  src="/team-collaboration.jpg"
                  alt="Shri Rajeshwari Properties team collaboration"
                  fill
                  className="object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 md:py-24 bg-card">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
              Mission & Vision
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="p-8 border border-border rounded-lg">
                <Target size={32} className="text-accent mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Our Mission
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  To deliver exceptional construction solutions that exceed
                  expectations, create lasting value, and build communities
                  where people thrive. We are committed to integrity, safety,
                  and sustainable practices in every project we undertake.
                </p>
              </div>
              <div className="p-8 border border-border rounded-lg">
                <Zap size={32} className="text-accent mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Our Vision
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be the most trusted and innovative construction partner,
                  recognized for delivering outstanding projects on time, within
                  budget, and with minimal environmental impact. We aspire to
                  shape the future of the built environment through innovation
                  and excellence.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-16 md:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
              Our Core Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  icon: Award,
                  title: "Excellence",
                  description:
                    "We strive for the highest standards in every aspect of our work",
                },
                {
                  icon: Users,
                  title: "Integrity",
                  description:
                    "Honest dealings and transparent communication with all stakeholders",
                },
                {
                  icon: Target,
                  title: "Innovation",
                  description:
                    "Embracing new technologies and methodologies to improve outcomes",
                },
                {
                  icon: Zap,
                  title: "Sustainability",
                  description:
                    "Responsible building practices that protect our environment",
                },
              ].map((value, i) => (
                <div key={i} className="text-center">
                  <value.icon size={40} className="text-accent mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 md:py-24 bg-card">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">
              Leadership Team
            </h2>
            <p className="text-muted-foreground text-lg text-center mb-12 max-w-2xl mx-auto">
              Our experienced leadership team brings decades of industry
              expertise and visionary guidance
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  name: "Richard Thompson",
                  role: "Founder & CEO",
                  expertise: "25 years in construction management",
                },
                {
                  name: "Maya Patel",
                  role: "Chief Technical Officer",
                  expertise: "20 years in civil engineering",
                },
                {
                  name: "James O'Brien",
                  role: "VP of Operations",
                  expertise: "18 years in project management",
                },
                {
                  name: "Sophia Martinez",
                  role: "Head of Quality",
                  expertise: "15 years in quality assurance",
                },
              ].map((member, i) => (
                <div
                  key={i}
                  className="p-6 border border-border rounded-lg text-center"
                >
                  <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-foreground mb-1">
                    {member.name}
                  </h3>
                  <p className="text-accent font-semibold text-sm mb-2">
                    {member.role}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {member.expertise}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Milestones */}
        <section className="py-16 md:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
              Key Milestones
            </h2>
            <div className="space-y-8">
              {[
                {
                  year: "2015",
                  milestone: "Javali Construction Founded",
                  description: "Launched with a team of 12 professionals",
                },
                {
                  year: "2017",
                  milestone: "ISO 9001 Certification",
                  description: "Achieved international quality standards",
                },
                {
                  year: "2019",
                  milestone: "50 Projects Milestone",
                  description:
                    "Celebrated completion of 50 projects worth $500M",
                },
                {
                  year: "2021",
                  milestone: "Expansion to Metro Areas",
                  description: "Opened new offices in three major cities",
                },
                {
                  year: "2023",
                  milestone: "150+ Projects Delivered",
                  description: "Reached 150 completed projects worth $2B+",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="relative flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-primary font-bold">
                      {i + 1}
                    </div>
                    {i < 4 && <div className="w-1 h-20 bg-border mt-2" />}
                  </div>
                  <div className="pb-8">
                    <p className="text-accent font-semibold text-sm mb-1">
                      {item.year}
                    </p>
                    <h3 className="text-xl font-bold text-foreground mb-1">
                      {item.milestone}
                    </h3>
                    <p className="text-muted-foreground">{item.description}</p>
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
              Let's Build Your Vision
            </h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Ready to partner with an experienced team that delivers
              excellence?
            </p>
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-foreground"
              asChild
            >
              <Link href="/contact">Start Your Project</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
