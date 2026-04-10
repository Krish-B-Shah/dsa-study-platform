import { Router } from 'express'
import { body } from 'express-validator'
import * as authController from '../controllers/authController.js'
import { validateRequest } from '../middleware/validateMiddleware.js'
import { protect } from '../middleware/authMiddleware.js'

const router = Router()

router.post(
  '/register',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters'),
  ],
  validateRequest,
  authController.register
)

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  validateRequest,
  authController.login
)

router.post('/logout', protect, authController.logout)
router.post('/refresh', protect, authController.refreshToken)

export default router
