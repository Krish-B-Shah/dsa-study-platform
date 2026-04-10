import User from '../models/User.js'

class StreakService {
  async updateStreak(userId) {
    const user = await User.findById(userId)
    if (!user) return 0

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const lastActivity = user.lastActivityDate
      ? new Date(user.lastActivityDate)
      : null

    if (lastActivity) {
      lastActivity.setHours(0, 0, 0, 0)
    }

    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (!lastActivity) {
      user.streak = 1
    } else if (lastActivity.getTime() === today.getTime()) {
      return user.streak
    } else if (lastActivity.getTime() === yesterday.getTime()) {
      user.streak += 1
    } else {
      user.streak = 1
    }

    user.lastActivityDate = new Date()
    await user.save()

    return user.streak
  }

  async getStreak(userId) {
    const user = await User.findById(userId)
    return user?.streak || 0
  }
}

export default new StreakService()
