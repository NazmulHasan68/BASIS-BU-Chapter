export interface Notice {
  _id?: string
  title: string
  content: string
  category: "Important" | "Event" | "Deadline" | "Announcement" | "Other"
  priority: "high" | "medium" | "low"
  publishDate: Date
  expiryDate?: Date
  author?: string
  isActive: boolean
  createdAt?: Date
  updatedAt?: Date
}

export const noticeSchema = {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["title", "content", "category", "priority", "publishDate", "isActive"],
      properties: {
        title: {
          bsonType: "string",
          description: "Notice title is required",
        },
        content: {
          bsonType: "string",
          description: "Notice content is required",
        },
        category: {
          enum: ["Important", "Event", "Deadline", "Announcement", "Other"],
          description: "Category must be one of the allowed values",
        },
        priority: {
          enum: ["high", "medium", "low"],
          description: "Priority must be one of the allowed values",
        },
        publishDate: {
          bsonType: "date",
          description: "Publish date is required",
        },
        expiryDate: {
          bsonType: "date",
          description: "Optional expiry date",
        },
        author: {
          bsonType: "string",
          description: "Optional author name",
        },
        isActive: {
          bsonType: "bool",
          description: "Active status is required",
        },
        createdAt: {
          bsonType: "date",
          description: "Creation timestamp",
        },
        updatedAt: {
          bsonType: "date",
          description: "Last update timestamp",
        },
      },
    },
  },
}
