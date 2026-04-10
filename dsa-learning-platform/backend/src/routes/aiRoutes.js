import { Router } from 'express'
import * as aiController from '../controllers/aiController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = Router()

router.post('/ask', protect, aiController.askQuestion)
router.post('/explain', protect, aiController.explainTopic)
router.post('/review', protect, aiController.reviewCode)

export default router
