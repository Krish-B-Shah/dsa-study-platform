import mongoose from 'mongoose'

const quizSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    lesson: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lesson',
      required: true,
    },
    questions: [
      {
        text: {
          type: String,
          required: true,
        },
        options: [
          {
            text: {
              type: String,
              required: true,
            },
            isCorrect: {
              type: Boolean,
              required: true,
              default: false,
            },
          },
        ],
        points: {
          type: Number,
          default: 1,
        },
        explanation: {
          type: String,
        },
      },
    ],
    passingScore: {
      type: Number,
      default: 70,
    },
    timeLimit: {
      type: Number,
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
)

export default mongoose.model('Quiz', quizSchema)
