import { Router } from 'express'
import * as lessonController from '../controllers/lessonController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = Router()

router.get('/modules', protect, lessonController.getModules)
router.get('/study-guide', protect, lessonController.getStudyGuide)
router.get('/:id', protect, lessonController.getLessonById)
router.post('/:id/complete', protect, lessonController.markLessonComplete)

export default router
