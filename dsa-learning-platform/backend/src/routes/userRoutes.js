import { Router } from 'express'
import * as userController from '../controllers/userController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = Router()

router.get('/profile', protect, userController.getUserProfile)
router.put('/profile', protect, userController.updateUserProfile)

export default router
