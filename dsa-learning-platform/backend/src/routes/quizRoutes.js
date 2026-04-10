import { Router } from 'express'
import * as quizController from '../controllers/quizController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = Router()

router.get('/:id', protect, quizController.getQuizById)
router.post('/:id/submit', protect, quizController.submitQuiz)
router.get('/:quizId/attempts', protect, quizController.getQuizAttempts)

export default router
