import User from '../models/User.js'

export const getUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id)
    .populate('completedLessons')
    .populate('quizAttempts')

  if (!user) {
    return res.status(404).json({ message: 'User not found' })
  }

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    streak: user.streak,
    points: user.points,
    completedLessons: user.completedLessons.length,
    quizzesPassed: user.quizAttempts.filter((a) => a.passed).length,
    recentActivity: user.quizAttempts.slice(-5),
  })
}

export const updateUserProfile = async (req, res) => {
  const { name, email } = req.body

  const user = await User.findById(req.user._id)

  if (!user) {
    return res.status(404).json({ message: 'User not found' })
  }

  if (name) user.name = name
  if (email) user.email = email

  await user.save()

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
  })
}
