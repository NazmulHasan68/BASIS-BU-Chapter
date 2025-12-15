"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import type { Activity } from "@/lib/models/activity"

export function ActivitySlider() {
  const [activities, setActivities] = useState<Activity[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    async function fetchActivities() {
      try {
        const response = await fetch("/api/activities?limit=5")
        const data = await response.json()
        if (data.success && data.data.length > 0) {
          setActivities(data.data)
        }
      } catch (error) {
        console.error("[v0] Error fetching activities:", error)
      }
    }

    fetchActivities()
  }, [])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % activities.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + activities.length) % activities.length)
  }

  if (activities.length === 0) return null

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container max-w-6xl mx-auto  px-4 md:px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Recent Activities</h2>
            <p className="text-muted-foreground">Explore our latest events and workshops</p>
          </div>
          <Button asChild variant="outline">
            <Link href="/activities">
              See All Activities
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="relative">
          <Card className="overflow-hidden">
            <div className="relative aspect-video md:aspect-[21/9]">
              <Image
                src={activities[currentIndex].images[0] || "/placeholder.svg"}
                alt={activities[currentIndex].title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
                <div className="max-w-2xl">
                  <p className="text-sm font-medium mb-2 text-white/80">
                    {new Date(activities[currentIndex].date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                    })}
                  </p>
                  <h3 className="text-2xl md:text-4xl font-bold mb-2">{activities[currentIndex].title}</h3>
                  <p className="text-base md:text-lg text-white/90">{activities[currentIndex].description}</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Navigation Buttons */}
          <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex items-center justify-between pointer-events-none">
            <Button
              size="icon"
              variant="secondary"
              onClick={prevSlide}
              className="pointer-events-auto rounded-full h-10 w-10 md:h-12 md:w-12 shadow-lg"
            >
              <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              onClick={nextSlide}
              className="pointer-events-auto rounded-full h-10 w-10 md:h-12 md:w-12 shadow-lg"
            >
              <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
            </Button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {activities.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex ? "w-8 bg-accent" : "w-2 bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
