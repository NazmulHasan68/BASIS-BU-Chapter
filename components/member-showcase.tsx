"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import type { Member } from "@/lib/models/member"

export function MemberShowcase() {
  const [members, setMembers] = useState<Member[]>([])

  useEffect(() => {
    async function fetchMembers() {
      try {
        const response = await fetch("/api/members?isFounder=true")
        const data = await response.json()
        if (data.success) {
          setMembers(data.data.slice(0, 4))
        }
      } catch (error) {
        console.error("[v0] Error fetching members:", error)
      }
    }

    fetchMembers()
  }, [])

  if (members.length === 0) return null

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container max-w-6xl mx-auto  px-4 md:px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Our Team</h2>
            <p className="text-muted-foreground">Meet the passionate individuals leading our community</p>
          </div>
          <Button asChild variant="outline">
            <Link href="/members">
              View All Members
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {members.map((member) => (
            <Card key={member._id} className="overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                <p className="text-sm text-accent font-medium mb-1">{member.role}</p>
                <p className="text-xs text-muted-foreground">
                  {member.year} - {member.department}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
