import { type NextRequest, NextResponse } from "next/server"
import clientPromise from "@/lib/mongodb"
import type { Notice } from "@/lib/models/notice"

export async function GET(request: NextRequest) {
  try {
    const client = await clientPromise
    const db = client.db("basis-bu-chapter")

    const searchParams = request.nextUrl.searchParams
    const activeOnly = searchParams.get("active")
    const limit = searchParams.get("limit")

    const query: any = {}
    if (activeOnly === "true") {
      query.isActive = true
      query.$or = [{ expiryDate: { $exists: false } }, { expiryDate: { $gte: new Date() } }]
    }

    let cursor = db.collection<Notice>("notices").find(query).sort({ publishDate: -1 })

    if (limit) {
      cursor = cursor.limit(Number.parseInt(limit))
    }

    const notices = await cursor.toArray()

    return NextResponse.json({ success: true, data: notices })
  } catch (error) {
    console.error("[v0] Error fetching notices:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch notices" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const client = await clientPromise
    const db = client.db("basis-bu-chapter")

    const body = await request.json()
    const notice: Notice = {
      ...body,
      publishDate: new Date(body.publishDate),
      expiryDate: body.expiryDate ? new Date(body.expiryDate) : undefined,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await db.collection<Notice>("notices").insertOne(notice as any)

    return NextResponse.json({ success: true, data: { _id: result.insertedId } })
  } catch (error) {
    console.error("[v0] Error creating notice:", error)
    return NextResponse.json({ success: false, error: "Failed to create notice" }, { status: 500 })
  }
}
