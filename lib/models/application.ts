export interface Application {
  _id?: string
  name: string
  email: string
  phone: string
  year: "1st Year" | "2nd Year" | "3rd Year" | "4th Year"
  department: string
  whyJoin: string
  skills?: string
  experience?: string
  status: "pending" | "approved" | "rejected"
  submittedAt: Date
  reviewedAt?: Date
  reviewedBy?: string
  notes?: string
  createdAt?: Date
  updatedAt?: Date
}

export const applicationSchema = {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "email", "phone", "year", "department", "whyJoin", "status", "submittedAt"],
      properties: {
        name: {
          bsonType: "string",
          description: "Applicant name is required",
        },
        email: {
          bsonType: "string",
          description: "Email is required",
        },
        phone: {
          bsonType: "string",
          description: "Phone number is required",
        },
        year: {
          enum: ["1st Year", "2nd Year", "3rd Year", "4th Year"],
          description: "Year must be one of the allowed values",
        },
        department: {
          bsonType: "string",
          description: "Department is required",
        },
        whyJoin: {
          bsonType: "string",
          description: "Reason for joining is required",
        },
        skills: {
          bsonType: "string",
          description: "Optional skills",
        },
        experience: {
          bsonType: "string",
          description: "Optional experience",
        },
        status: {
          enum: ["pending", "approved", "rejected"],
          description: "Status must be one of the allowed values",
        },
        submittedAt: {
          bsonType: "date",
          description: "Submission date is required",
        },
        reviewedAt: {
          bsonType: "date",
          description: "Optional review date",
        },
        reviewedBy: {
          bsonType: "string",
          description: "Optional reviewer name",
        },
        notes: {
          bsonType: "string",
          description: "Optional review notes",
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
