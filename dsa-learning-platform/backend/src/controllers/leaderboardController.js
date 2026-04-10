import User from '../models/User.js'

export const getLeaderboard = async (req, res) => {
  try {
    const users = await User.find()
      .select('name points streak completedLessons quizAttempts')
      .sort({ points: -1 })
      .limit(50)

    const leaderboard = users.map((user, index) => ({
      _id: user._id,
      name: user.name,
      points: user.points,
      streak: user.streak,
      lessonsCompleted: user.completedLessons.length,
      quizzesPassed: user.quizAttempts.filter((a) => a.passed).length,
      rank: index + 1,
    }))

    res.json(leaderboard)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getUserRank = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId)
      .select('name points')

    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    const rank = await User.countDocuments({ points: { $gt: user.points } }) + 1

    res.json({ user, rank })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
