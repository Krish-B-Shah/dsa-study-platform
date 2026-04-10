import Quiz from '../models/Quiz.js'
import QuizAttempt from '../models/QuizAttempt.js'
import User from '../models/User.js'

export const getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id)

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' })
    }

    const attempt = await QuizAttempt.findOne({
      user: req.user._id,
      quiz: quiz._id,
    }).sort({ createdAt: -1 })

    res.json({
      ...quiz.toObject(),
      bestScore: attempt?.score,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const submitQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id)
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' })
    }

    const { answers } = req.body

    let correctCount = 0
    const evaluatedAnswers = quiz.questions.map((question) => {
      const selectedOptionId = answers[question._id]
      const selectedOption = question.options.id(selectedOptionId)
      const isCorrect = selectedOption?.isCorrect || false
      if (isCorrect) correctCount++

      return {
        question: question._id,
        selectedOption: selectedOptionId,
        isCorrect,
      }
    })

    const score = Math.round((correctCount / quiz.questions.length) * 100)
    const passed = score >= quiz.passingScore

    const attempt = await QuizAttempt.create({
      user: req.user._id,
      quiz: quiz._id,
      answers: evaluatedAnswers,
      score,
      passed,
    })

    if (passed) {
      const user = await User.findById(req.user._id)
      user.quizAttempts.push(attempt._id)
      user.points += Math.round(quiz.questions.length * 2)
      await user.save()
    }

    res.json({
      score,
      passed,
      attemptId: attempt._id,
      points: passed ? Math.round(quiz.questions.length * 2) : 0,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getQuizAttempts = async (req, res) => {
  try {
    const attempts = await QuizAttempt.find({
      user: req.user._id,
      quiz: req.params.quizId,
    }).sort({ createdAt: -1 })

    res.json(attempts)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
