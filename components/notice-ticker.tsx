"use client"
import { Button } from "@/components/ui/button"
import { Bell, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import type { Notice } from "@/lib/models/notice"

export function NoticeTicker() {
  const [notices, setNotices] = useState<Notice[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    async function fetchNotices() {
      try {
        const response = await fetch("/api/notices?active=true&limit=5")
        const data = await response.json()
        if (data.success && data.data.length > 0) {
          setNotices(data.data)
        }
      } catch (error) {
        console.error("[v0] Error fetching notices:", error)
      }
    }

    fetchNotices()
  }, [])

  useEffect(() => {
    if (notices.length === 0) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % notices.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [notices.length])

  if (notices.length === 0) return null

  return (
    <section className="py-8 bg-accent/10 border-y">
      <div className="container max-w-6xl mx-auto  px-4 md:px-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-shrink-0">
              <Bell className="h-5 w-5 text-accent" />
              <span className="font-semibold text-sm">NOTICES:</span>
            </div>
            <div className="overflow-hidden flex-1">
              <div
                className="transition-transform duration-500 ease-in-out"
                style={{ transform: `translateY(-${currentIndex * 100}%)` }}
              >
                {notices.map((notice) => (
                  <div key={notice._id} className="h-6 flex items-center">
                    <p className="text-sm text-muted-foreground truncate">{notice.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <Button asChild variant="ghost" size="sm" className="flex-shrink-0">
            <Link href="/notices">
              See More
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
