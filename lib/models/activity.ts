export interface Activity {
  _id?: string
  title: string
  description: string
  date: Date
  category: "Workshop" | "Hackathon" | "Seminar" | "Competition" | "Social" | "Other"
  images: string[]
  location?: string
  participants?: number
  organizer?: string
  createdAt?: Date
  updatedAt?: Date
}

export const activitySchema = {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["title", "description", "date", "category", "images"],
      properties: {
        title: {
          bsonType: "string",
          description: "Activity title is required",
        },
        description: {
          bsonType: "string",
          description: "Activity description is required",
        },
        date: {
          bsonType: "date",
          description: "Activity date is required",
        },
        category: {
          enum: ["Workshop", "Hackathon", "Seminar", "Competition", "Social", "Other"],
          description: "Category must be one of the allowed values",
        },
        images: {
          bsonType: "array",
          items: {
            bsonType: "string",
          },
          description: "At least one image is required",
        },
        location: {
          bsonType: "string",
          description: "Optional location",
        },
        participants: {
          bsonType: "int",
          description: "Optional participant count",
        },
        organizer: {
          bsonType: "string",
          description: "Optional organizer name",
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
