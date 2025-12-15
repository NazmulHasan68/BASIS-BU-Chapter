import { type NextRequest, NextResponse } from "next/server"
import clientPromise from "@/lib/mongodb"
import type { Activity } from "@/lib/models/activity"

export async function GET(request: NextRequest) {
  try {
    const client = await clientPromise
    const db = client.db("basis-bu-chapter")

    const searchParams = request.nextUrl.searchParams
    const category = searchParams.get("category")
    const limit = searchParams.get("limit")

    const query: any = {}
    if (category && category !== "All") query.category = category

    let cursor = db.collection<Activity>("activities").find(query).sort({ date: -1 })

    if (limit) {
      cursor = cursor.limit(Number.parseInt(limit))
    }

    const activities = await cursor.toArray()

    return NextResponse.json({ success: true, data: activities })
  } catch (error) {
    console.error("[v0] Error fetching activities:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch activities" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const client = await clientPromise
    const db = client.db("basis-bu-chapter")

    const body = await request.json()
    const activity: Activity = {
      ...body,
      date: new Date(body.date),
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await db.collection<Activity>("activities").insertOne(activity as any)

    return NextResponse.json({ success: true, data: { _id: result.insertedId } })
  } catch (error) {
    console.error("[v0] Error creating activity:", error)
    return NextResponse.json({ success: false, error: "Failed to create activity" }, { status: 500 })
  }
}
