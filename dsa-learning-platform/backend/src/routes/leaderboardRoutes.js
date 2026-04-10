import { Router } from 'express'
import * as leaderboardController from '../controllers/leaderboardController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = Router()

router.get('/', protect, leaderboardController.getLeaderboard)
router.get('/rank/:userId', protect, leaderboardController.getUserRank)

export default router
