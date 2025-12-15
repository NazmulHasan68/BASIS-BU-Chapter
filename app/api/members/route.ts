import { type NextRequest, NextResponse } from "next/server"
import clientPromise from "@/lib/mongodb"
import type { Member } from "@/lib/models/member"

export async function GET(request: NextRequest) {
  try {
    const client = await clientPromise
    const db = client.db("basis-bu-chapter")

    const searchParams = request.nextUrl.searchParams
    const year = searchParams.get("year")
    const isFounder = searchParams.get("isFounder")

    const query: any = {}
    if (year) query.year = year
    if (isFounder === "true") query.isFounder = true

    const members = await db.collection<Member>("members").find(query).sort({ joinedDate: -1 }).toArray()

    return NextResponse.json({ success: true, data: members })
  } catch (error) {
    console.error("[v0] Error fetching members:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch members" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const client = await clientPromise
    const db = client.db("basis-bu-chapter")

    const body = await request.json()
    const member: Member = {
      ...body,
      joinedDate: new Date(body.joinedDate),
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await db.collection<Member>("members").insertOne(member as any)

    return NextResponse.json({ success: true, data: { _id: result.insertedId } })
  } catch (error) {
    console.error("[v0] Error creating member:", error)
    return NextResponse.json({ success: false, error: "Failed to create member" }, { status: 500 })
  }
}
