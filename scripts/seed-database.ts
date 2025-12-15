import clientPromise from "../lib/mongodb"
import { type Member, memberSchema } from "../lib/models/member"
import { type Activity, activitySchema } from "../lib/models/activity"
import { type Notice, noticeSchema } from "../lib/models/notice"
import { applicationSchema } from "../lib/models/application"

async function seedDatabase() {
  try {
    console.log("[v0] Connecting to MongoDB...")
    const client = await clientPromise
    const db = client.db("basis-bu-chapter")

    // Create collections with validation
    console.log("[v0] Creating collections...")

    const collections = await db.listCollections().toArray()
    const collectionNames = collections.map((c) => c.name)

    if (!collectionNames.includes("members")) {
      await db.createCollection("members", memberSchema)
    }
    if (!collectionNames.includes("activities")) {
      await db.createCollection("activities", activitySchema)
    }
    if (!collectionNames.includes("notices")) {
      await db.createCollection("notices", noticeSchema)
    }
    if (!collectionNames.includes("applications")) {
      await db.createCollection("applications", applicationSchema)
    }

    // Seed Members
    console.log("[v0] Seeding members...")
    const members: Member[] = [
      {
        name: "Dr. Sarah Johnson",
        role: "Faculty Advisor",
        year: "Alumni",
        department: "Computer Science",
        image: "/professional-woman-portrait.png",
        bio: "Professor of Computer Science with 15 years of experience",
        email: "sarah.johnson@university.edu",
        isFounder: true,
        joinedDate: new Date("2020-01-15"),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Alex Chen",
        role: "President",
        year: "4th Year",
        department: "Software Engineering",
        image: "/professional-man-portrait.png",
        bio: "Passionate about building tech communities",
        email: "alex.chen@student.edu",
        linkedin: "https://linkedin.com/in/alexchen",
        github: "https://github.com/alexchen",
        isFounder: true,
        joinedDate: new Date("2020-01-15"),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Maria Garcia",
        role: "Vice President",
        year: "3rd Year",
        department: "Data Science",
        image: "/student-woman-portrait.jpg",
        bio: "AI enthusiast and workshop organizer",
        email: "maria.garcia@student.edu",
        isFounder: true,
        joinedDate: new Date("2020-01-15"),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]

    await db.collection("members").deleteMany({})
    await db.collection("members").insertMany(members as any)

    // Seed Activities
    console.log("[v0] Seeding activities...")
    const activities: Activity[] = [
      {
        title: "AI/ML Workshop",
        description: "Introduction to Machine Learning with Python and scikit-learn",
        date: new Date("2024-03-15"),
        category: "Workshop",
        images: ["/workshop-machine-learning.jpg"],
        location: "Computer Lab A",
        participants: 45,
        organizer: "Maria Garcia",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: "Annual Hackathon 2024",
        description: "24-hour coding competition with amazing prizes",
        date: new Date("2024-02-20"),
        category: "Hackathon",
        images: ["/hackathon-students-coding.jpg"],
        location: "Main Auditorium",
        participants: 120,
        organizer: "Alex Chen",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]

    await db.collection("activities").deleteMany({})
    await db.collection("activities").insertMany(activities as any)

    // Seed Notices
    console.log("[v0] Seeding notices...")
    const notices: Notice[] = [
      {
        title: "Membership Drive 2024",
        content:
          "Join BASIS Student Chapter! Applications open until March 31st. Fill out the application form to become part of our tech community.",
        category: "Important",
        priority: "high",
        publishDate: new Date("2024-03-01"),
        expiryDate: new Date("2024-03-31"),
        author: "Admin",
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: "Workshop Schedule Released",
        content:
          "Check out our upcoming workshop schedule for Spring 2024. Topics include Web Development, Machine Learning, and Cloud Computing.",
        category: "Announcement",
        priority: "medium",
        publishDate: new Date("2024-03-10"),
        author: "Maria Garcia",
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: "Tech Talk Series",
        content: "Join us for weekly tech talks featuring industry experts. Every Friday at 5 PM in Auditorium B.",
        category: "Event",
        priority: "medium",
        publishDate: new Date("2024-03-05"),
        author: "Alex Chen",
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]

    await db.collection("notices").deleteMany({})
    await db.collection("notices").insertMany(notices as any)

    console.log("[v0] Database seeded successfully!")
    console.log(`- ${members.length} members added`)
    console.log(`- ${activities.length} activities added`)
    console.log(`- ${notices.length} notices added`)
  } catch (error) {
    console.error("[v0] Error seeding database:", error)
    throw error
  }
}

seedDatabase()
