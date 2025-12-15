import { type NextRequest, NextResponse } from "next/server"
import clientPromise from "@/lib/mongodb"
import type { Application } from "@/lib/models/application"

export async function GET(request: NextRequest) {
  try {
    const client = await clientPromise
    const db = client.db("basis-bu-chapter")

    const searchParams = request.nextUrl.searchParams
    const status = searchParams.get("status")

    const query: any = {}
    if (status) query.status = status

    const applications = await db
      .collection<Application>("applications")
      .find(query)
      .sort({ submittedAt: -1 })
      .toArray()

    return NextResponse.json({ success: true, data: applications })
  } catch (error) {
    console.error("[v0] Error fetching applications:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch applications" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const client = await clientPromise
    const db = client.db("basis-bu-chapter")

    const body = await request.json()
    const application: Application = {
      ...body,
      status: "pending",
      submittedAt: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await db.collection<Application>("applications").insertOne(application as any)

    return NextResponse.json({ success: true, data: { _id: result.insertedId } })
  } catch (error) {
    console.error("[v0] Error creating application:", error)
    return NextResponse.json({ success: false, error: "Failed to create application" }, { status: 500 })
  }
}
