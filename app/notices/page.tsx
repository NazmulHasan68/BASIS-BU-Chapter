"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Pin } from "lucide-react"
import type { Notice } from "@/lib/models/notice"

export default function NoticesPage() {
  const [notices, setNotices] = useState<Notice[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchNotices() {
      try {
        const response = await fetch("/api/notices?active=true")
        const data = await response.json()
        if (data.success) {
          setNotices(data.data)
        }
      } catch (error) {
        console.error("[v0] Error fetching notices:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchNotices()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen py-16 md:py-24 flex items-center justify-center">
        <p className="text-muted-foreground">Loading notices...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-16 md:py-24">
      <div className="container max-w-6xl mx-auto  px-4 md:px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Notice Board</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Stay updated with the latest announcements and upcoming events
            </p>
          </div>

          {/* Notices List */}
          <div className="space-y-6">
            {notices.map((notice) => (
              <Card
                key={notice._id}
                className={`p-6 hover:shadow-lg transition-shadow ${notice.priority === "high" ? "border-accent border-2" : ""}`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="text-xl font-bold">{notice.title}</h3>
                        {notice.priority === "high" && (
                          <Badge variant="default" className="gap-1">
                            <Pin className="h-3 w-3" />
                            Important
                          </Badge>
                        )}
                        <Badge variant="outline">{notice.category}</Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        {new Date(notice.publishDate).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{notice.content}</p>
                  {notice.author && <p className="text-sm text-muted-foreground">Posted by: {notice.author}</p>}
                </div>
              </Card>
            ))}
          </div>

          {notices.length === 0 && <p className="text-center text-muted-foreground">No active notices at the moment</p>}
        </div>
      </div>
    </div>
  )
}
