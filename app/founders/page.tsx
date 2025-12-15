import { Card } from "@/components/ui/card"
import { Mail, Linkedin } from "lucide-react"
import Image from "next/image"

const founders = [
  {
    name: "Dr. Sarah Ahmed",
    designation: "Faculty Advisor & Founder",
    department: "Computer Science",
    bio: "Dr. Ahmed is a professor of Computer Science with over 15 years of experience in academia and research. She founded the BASIS Student Chapter to create opportunities for students to excel in technology.",
    image: "/professional-woman-professor.png",
  },
  {
    name: "Mohammad Rahman",
    designation: "Co-Founder & President (2020-21)",
    department: "Software Engineering",
    bio: "Mohammad was instrumental in establishing the chapter and served as its first president. He now works as a senior software engineer at a leading tech company.",
    image: "/professional-engineer.png",
  },
  {
    name: "Ayesha Khan",
    designation: "Co-Founder & Vice President (2020-21)",
    department: "Information Technology",
    bio: "Ayesha led many of our early initiatives and helped build the foundation of our community. She is currently pursuing her Master's degree in AI.",
    image: "/professional-woman-engineer.png",
  },
  {
    name: "Tanvir Hossain",
    designation: "Founding Secretary",
    department: "Computer Science",
    bio: "Tanvir managed the administrative aspects of the chapter during its formation. He is now an entrepreneur running his own tech startup.",
    image: "/professional-man-startup.jpg",
  },
]

export default function FoundersPage() {
  return (
    <div className="min-h-screen py-16 md:py-24">
      <div className="container max-w-6xl mx-auto  px-4 md:px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Founder Members</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Meet the visionaries who established BASIS Student Chapter and laid the foundation for our community
            </p>
          </div>

          {/* Founders Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {founders.map((founder) => (
              <Card key={founder.name} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="aspect-square relative bg-muted">
                  <Image src={founder.image || "/placeholder.svg"} alt={founder.name} fill className="object-cover" />
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold">{founder.name}</h3>
                    <p className="text-accent font-medium">{founder.designation}</p>
                    <p className="text-sm text-muted-foreground">{founder.department}</p>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{founder.bio}</p>
                  <div className="flex gap-4 pt-2">
                    <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                      <Mail className="h-5 w-5" />
                      <span className="sr-only">Email</span>
                    </a>
                    <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                      <Linkedin className="h-5 w-5" />
                      <span className="sr-only">LinkedIn</span>
                    </a>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
