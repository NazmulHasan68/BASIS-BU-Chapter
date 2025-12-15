"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle2 } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function ApplyPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    year: "",
    department: "",
    whyJoin: "",
    skills: "",
    experience: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (data.success) {
        setIsSubmitted(true)
      } else {
        alert("Failed to submit application. Please try again.")
      }
    } catch (error) {
      console.error("[v0] Error submitting application:", error)
      alert("An error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen py-16 md:py-24 flex items-center justify-center">
        <div className="container max-w-6xl mx-auto  px-4 md:px-6">
          <Card className="max-w-2xl mx-auto p-12 text-center space-y-6">
            <div className="flex justify-center">
              <CheckCircle2 className="h-20 w-20 text-green-500" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold">Application Submitted!</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Thank you for your interest in joining BASIS Student Chapter. We have received your application and will
              review it shortly. You will receive an email confirmation and further instructions within 3-5 business
              days.
            </p>
            <Button onClick={() => setIsSubmitted(false)} variant="outline">
              Submit Another Application
            </Button>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="max-w-2xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Apply for Membership</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Join our community of passionate students and start your journey with BASIS Student Chapter
            </p>
          </div>

          {/* Application Form */}
          <Card className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your.email@university.edu"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+880 1234567890"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="department">Department *</Label>
                  <Input
                    id="department"
                    name="department"
                    placeholder="e.g., Computer Science"
                    value={formData.department}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="year">Academic Year *</Label>
                  <Select value={formData.year} onValueChange={(value) => setFormData({ ...formData, year: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select year" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1st Year">1st Year</SelectItem>
                      <SelectItem value="2nd Year">2nd Year</SelectItem>
                      <SelectItem value="3rd Year">3rd Year</SelectItem>
                      <SelectItem value="4th Year">4th Year</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="whyJoin">Why do you want to join BASIS Student Chapter? *</Label>
                <Textarea
                  id="whyJoin"
                  name="whyJoin"
                  placeholder="Tell us about your motivation, interests, and what you hope to achieve..."
                  value={formData.whyJoin}
                  onChange={handleChange}
                  rows={6}
                  required
                />
                <p className="text-sm text-muted-foreground">Minimum 100 characters</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="skills">Skills (Optional)</Label>
                <Textarea
                  id="skills"
                  name="skills"
                  placeholder="List your technical skills, programming languages, etc."
                  value={formData.skills}
                  onChange={handleChange}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="experience">Experience (Optional)</Label>
                <Textarea
                  id="experience"
                  name="experience"
                  placeholder="Any relevant projects, internships, or experience..."
                  value={formData.experience}
                  onChange={handleChange}
                  rows={3}
                />
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </Button>
            </form>
          </Card>

          {/* Additional Info */}
          <div className="bg-muted/30 p-6 rounded-lg space-y-4">
            <h3 className="font-semibold text-lg">What happens next?</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">1.</span>
                <span>Your application will be reviewed by our selection committee</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">2.</span>
                <span>Shortlisted candidates will be contacted for an interview</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">3.</span>
                <span>Final selections will be announced within two weeks</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
