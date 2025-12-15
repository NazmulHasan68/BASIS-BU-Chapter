export interface Member {
  _id?: string
  name: string
  role: string
  year: "1st Year" | "2nd Year" | "3rd Year" | "4th Year" | "Alumni"
  department: string
  image: string
  bio?: string
  email?: string
  linkedin?: string
  github?: string
  isFounder?: boolean
  joinedDate: Date
  createdAt?: Date
  updatedAt?: Date
}

export const memberSchema = {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "role", "year", "department", "image", "joinedDate"],
      properties: {
        name: {
          bsonType: "string",
          description: "Member name is required",
        },
        role: {
          bsonType: "string",
          description: "Member role is required",
        },
        year: {
          enum: ["1st Year", "2nd Year", "3rd Year", "4th Year", "Alumni"],
          description: "Year must be one of the allowed values",
        },
        department: {
          bsonType: "string",
          description: "Department is required",
        },
        image: {
          bsonType: "string",
          description: "Image URL is required",
        },
        bio: {
          bsonType: "string",
          description: "Optional bio",
        },
        email: {
          bsonType: "string",
          description: "Optional email",
        },
        linkedin: {
          bsonType: "string",
          description: "Optional LinkedIn URL",
        },
        github: {
          bsonType: "string",
          description: "Optional GitHub URL",
        },
        isFounder: {
          bsonType: "bool",
          description: "Founder flag",
        },
        joinedDate: {
          bsonType: "date",
          description: "Date when member joined",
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
