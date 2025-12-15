import { Card } from "@/components/ui/card"
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen py-16 md:py-24">
      <div className="container max-w-6xl mx-auto  px-4 md:px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Contact Us</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Get in touch with us for any queries, suggestions, or collaborations
            </p>
          </div>

          {/* Contact Information */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 space-y-4">
              <div className="flex items-start gap-4">
                <Mail className="h-6 w-6 text-accent mt-1" />
                <div className="space-y-1">
                  <h3 className="font-semibold">Email</h3>
                  <p className="text-muted-foreground">basis.chapter@university.edu</p>
                  <p className="text-muted-foreground">info@basischapter.com</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 space-y-4">
              <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-accent mt-1" />
                <div className="space-y-1">
                  <h3 className="font-semibold">Phone</h3>
                  <p className="text-muted-foreground">+880 1234-567890</p>
                  <p className="text-muted-foreground">+880 1234-567891</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 space-y-4 md:col-span-2">
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-accent mt-1" />
                <div className="space-y-1">
                  <h3 className="font-semibold">Office Location</h3>
                  <p className="text-muted-foreground">
                    Room 401, Student Activity Center
                    <br />
                    University Campus, Dhaka 1212
                    <br />
                    Bangladesh
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Social Media */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center">Connect With Us</h2>
            <div className="flex justify-center gap-6">
              <a href="#" className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-muted transition-colors">
                <Facebook className="h-8 w-8 text-accent" />
                <span className="text-sm font-medium">Facebook</span>
              </a>
              <a href="#" className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-muted transition-colors">
                <Twitter className="h-8 w-8 text-accent" />
                <span className="text-sm font-medium">Twitter</span>
              </a>
              <a href="#" className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-muted transition-colors">
                <Instagram className="h-8 w-8 text-accent" />
                <span className="text-sm font-medium">Instagram</span>
              </a>
              <a href="#" className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-muted transition-colors">
                <Linkedin className="h-8 w-8 text-accent" />
                <span className="text-sm font-medium">LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Map Placeholder */}
          <Card className="overflow-hidden">
            <div className="aspect-video bg-muted relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.9047739086597!2d90.38730931498158!3d23.750893094618307!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8bd7cc1e5c5%3A0x954e504c60a89b1d!2sDhaka%2C%20Bangladesh!5e0!3m2!1sen!2sus!4v1639586847825!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="University Location"
              />
            </div>
          </Card>

          {/* Office Hours */}
          <Card className="p-8 bg-muted/30">
            <h3 className="text-xl font-bold mb-4 text-center">Office Hours</h3>
            <div className="grid sm:grid-cols-2 gap-4 text-center">
              <div>
                <p className="font-semibold">Monday - Thursday</p>
                <p className="text-muted-foreground">2:00 PM - 6:00 PM</p>
              </div>
              <div>
                <p className="font-semibold">Saturday</p>
                <p className="text-muted-foreground">10:00 AM - 2:00 PM</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground text-center mt-4">Closed on Fridays and public holidays</p>
          </Card>
        </div>
      </div>
    </div>
  )
}
