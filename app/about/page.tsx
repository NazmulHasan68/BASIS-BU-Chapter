import { Card } from "@/components/ui/card"
import { Target, Eye, Building2 } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen py-16 md:py-24">
      <div className="container max-w-6xl mx-auto  px-4 md:px-6">
        <div className="max-w-4xl mx-auto space-y-16">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">About BASIS Student Chapter</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Building a community of passionate students dedicated to excellence in technology and innovation
            </p>
          </div>

          {/* Overview */}
          <section className="space-y-6">
            <h2 className="text-3xl font-bold">Club Overview</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              BASIS Student Chapter is a dynamic university-based organization that brings together students passionate
              about technology, innovation, and leadership. Each year, a new chapter is formed with dedicated members
              who organize workshops, seminars, hackathons, and community service activities. Our mission is to create a
              platform where students can learn, collaborate, and grow together.
            </p>
          </section>

          {/* Objectives */}
          <section>
            <h2 className="text-3xl font-bold mb-8">Our Objectives</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6 space-y-4">
                <Target className="h-10 w-10 text-accent" />
                <h3 className="text-xl font-semibold">Skill Development</h3>
                <p className="text-muted-foreground">
                  Enhance technical and soft skills through workshops, training sessions, and hands-on projects
                </p>
              </Card>
              <Card className="p-6 space-y-4">
                <Eye className="h-10 w-10 text-accent" />
                <h3 className="text-xl font-semibold">Innovation & Research</h3>
                <p className="text-muted-foreground">
                  Foster a culture of innovation and research by encouraging students to explore new ideas
                </p>
              </Card>
              <Card className="p-6 space-y-4">
                <Building2 className="h-10 w-10 text-accent" />
                <h3 className="text-xl font-semibold">Community Building</h3>
                <p className="text-muted-foreground">
                  Create a strong network of like-minded individuals who support each other's growth
                </p>
              </Card>
            </div>
          </section>

          {/* Affiliation */}
          <section className="space-y-6 bg-muted/30 p-8 rounded-lg">
            <h2 className="text-3xl font-bold">Affiliation with BASIS</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Our chapter is proudly affiliated with BASIS (Bangladesh Association of Software and Information
              Services), the national trade body for the software and IT services industry. This affiliation provides us
              with access to industry experts, resources, and networking opportunities that enhance our learning
              experience and prepare us for successful careers in technology.
            </p>
          </section>

          {/* University Info */}
          <section className="space-y-6">
            <h2 className="text-3xl font-bold">University Information</h2>
            <div className="space-y-4">
              <p className="text-lg leading-relaxed text-muted-foreground">
                Based at our university campus, BASIS Student Chapter serves as a bridge between academic learning and
                industry practice. We work closely with faculty members and university administration to organize events
                that benefit the entire student community.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Our activities complement the university curriculum by providing practical exposure to emerging
                technologies, entrepreneurship, and professional development. We welcome students from all departments
                who share our passion for technology and innovation.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
