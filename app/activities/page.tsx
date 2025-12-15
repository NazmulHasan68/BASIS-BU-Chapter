"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import Image from "next/image"
import { X } from "lucide-react"
import type { Activity } from "@/lib/models/activity"

export default function ActivitiesPage() {
  const [activities, setActivities] = useState<Activity[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedImage, setSelectedImage] = useState<Activity | null>(null)

  useEffect(() => {
    async function fetchActivities() {
      try {
        const response = await fetch("/api/activities")
        const data = await response.json()
        if (data.success) {
          setActivities(data.data)
        }
      } catch (error) {
        console.error("[v0] Error fetching activities:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchActivities()
  }, [])

  const categories = ["All", ...Array.from(new Set(activities.map((a) => a.category)))]
  const filteredActivities =
    selectedCategory === "All" ? activities : activities.filter((activity) => activity.category === selectedCategory)

  if (loading) {
    return (
      <div className="min-h-screen py-16 md:py-24 flex items-center justify-center">
        <p className="text-muted-foreground">Loading activities...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-16 md:py-24">
      <div className="container max-w-6xl mx-auto  px-4 md:px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Activities Gallery</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Explore our vibrant community through events, workshops, and activities
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredActivities.map((activity) => (
              <button
                key={activity._id}
                onClick={() => setSelectedImage(activity)}
                className="group relative aspect-square overflow-hidden rounded-lg bg-muted hover:shadow-xl transition-all"
              >
                <Image
                  src={activity.images[0] || "/placeholder.svg"}
                  alt={activity.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="font-bold text-lg mb-1">{activity.title}</h3>
                    <p className="text-sm text-white/90">
                      {new Date(activity.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                      })}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {filteredActivities.length === 0 && (
            <p className="text-center text-muted-foreground">No activities found in {selectedCategory}</p>
          )}
        </div>
      </div>

      {/* Image Modal */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0">
          {selectedImage && (
            <div className="relative">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-background/80 backdrop-blur rounded-full hover:bg-background transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="relative aspect-video bg-muted">
                <Image
                  src={selectedImage.images[0] || "/placeholder.svg"}
                  alt={selectedImage.title}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="p-6 space-y-2">
                <h3 className="text-2xl font-bold">{selectedImage.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {new Date(selectedImage.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
                <p className="text-muted-foreground">{selectedImage.description}</p>
                {selectedImage.location && (
                  <p className="text-sm text-muted-foreground">Location: {selectedImage.location}</p>
                )}
                {selectedImage.participants && (
                  <p className="text-sm text-muted-foreground">Participants: {selectedImage.participants}</p>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
