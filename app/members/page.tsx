"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import type { Member } from "@/lib/models/member"

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedYear, setSelectedYear] = useState<string>("All")

  useEffect(() => {
    async function fetchMembers() {
      try {
        const response = await fetch("/api/members")
        const data = await response.json()
        if (data.success) {
          setMembers(data.data)
        }
      } catch (error) {
        console.error("[v0] Error fetching members:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchMembers()
  }, [])

  const years = [
    "All",
    ...Array.from(new Set(members.map((m) => m.year)))
      .sort()
      .reverse(),
  ]
  const filteredMembers = selectedYear === "All" ? members : members.filter((m) => m.year === selectedYear)

  if (loading) {
    return (
      <div className="min-h-screen py-16 md:py-24 flex items-center justify-center">
        <p className="text-muted-foreground">Loading members...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-16 md:py-24">
      <div className="container max-w-6xl mx-auto  px-4 md:px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Chapter Members</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Meet the passionate students driving our chapter forward
            </p>
          </div>

          {/* Year Selector */}
          <div className="flex flex-wrap justify-center gap-4">
            {years.map((year) => (
              <Button
                key={year}
                variant={selectedYear === year ? "default" : "outline"}
                onClick={() => setSelectedYear(year)}
                size="lg"
              >
                {year}
              </Button>
            ))}
          </div>

          {/* Members Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMembers.map((member) => (
              <Card key={member._id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square relative bg-muted">
                  <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="text-xl font-bold">{member.name}</h3>
                  <p className="text-accent font-medium">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.department}</p>
                  {member.bio && <p className="text-sm text-muted-foreground pt-2">{member.bio}</p>}
                </div>
              </Card>
            ))}
          </div>

          {filteredMembers.length === 0 && (
            <p className="text-center text-muted-foreground">No members found for {selectedYear}</p>
          )}
        </div>
      </div>
    </div>
  )
}
