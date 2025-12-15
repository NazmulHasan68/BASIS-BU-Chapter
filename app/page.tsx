import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Users, Calendar, Award } from "lucide-react"
import { ActivitySlider } from "@/components/activity-slider"
import { NoticeTicker } from "@/components/notice-ticker"
import { MemberShowcase } from "@/components/member-showcase"

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-primary/95 to-accent">
        <div className="absolute inset-0 bg-[url('/abstract-academic-pattern.jpg')] opacity-5" />
        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center space-y-8 text-center">
            <div className="space-y-4 max-w-3xl">
              <h1 className="text-5xl font-bold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl text-primary-foreground">
                BASIS Student Chapter
              </h1>
              <p className="mx-auto max-w-[700px] text-xl md:text-2xl text-primary-foreground/90 leading-relaxed">
                Empowering students through technology, innovation, and collaborative learning
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="bg-background text-foreground hover:bg-background/90 text-lg px-8">
                <Link href="/apply">
                  Apply for Membership
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8 bg-transparent"
              >
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <NoticeTicker />

      <ActivitySlider />

      <MemberShowcase />

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container max-w-6xl mx-auto  px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <Users className="h-12 w-12 mx-auto mb-4 text-accent" />
              <div className="text-4xl font-bold mb-2">150+</div>
              <div className="text-muted-foreground">Active Members</div>
            </Card>
            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <Calendar className="h-12 w-12 mx-auto mb-4 text-accent" />
              <div className="text-4xl font-bold mb-2">5+</div>
              <div className="text-muted-foreground">Years Active</div>
            </Card>
            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <Award className="h-12 w-12 mx-auto mb-4 text-accent" />
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-muted-foreground">Events Hosted</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24">
        <div className="container max-w-6xl mx-auto  px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold tracking-tight">Our Mission</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                To foster a community of passionate students dedicated to advancing technology and innovation. We
                provide a platform for learning, collaboration, and personal growth through hands-on projects,
                workshops, and networking opportunities.
              </p>
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold tracking-tight">Our Vision</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                To become the leading student organization that bridges the gap between academic knowledge and
                real-world applications, creating future leaders in technology and entrepreneurship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container max-w-6xl mx-auto  px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Join Us?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Become part of our vibrant community and take your first step towards an exciting journey in technology
          </p>
          <Button size="lg" asChild className="bg-background text-foreground hover:bg-background/90">
            <Link href="/apply">
              Apply Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
