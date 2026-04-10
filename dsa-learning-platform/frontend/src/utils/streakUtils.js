export const calculateStreak = (activityHistory) => {
  if (!activityHistory || activityHistory.length === 0) return 0

  const sortedDates = activityHistory
    .map((a) => new Date(a.date).toDateString())
    .filter((date, index, self) => self.indexOf(date) === index)
    .sort((a, b) => new Date(b) - new Date(a))

  const today = new Date().toDateString()
  const yesterday = new Date(Date.now() - 86400000).toDateString()

  if (sortedDates[0] !== today && sortedDates[0] !== yesterday) {
    return 0
  }

  let streak = 1
  for (let i = 1; i < sortedDates.length; i++) {
    const current = new Date(sortedDates[i - 1])
    const previous = new Date(sortedDates[i])
    const diffDays = Math.floor((current - previous) / 86400000)

    if (diffDays === 1) {
      streak++
    } else {
      break
    }
  }

  return streak
}

export const formatStreakMessage = (streak) => {
  if (streak === 0) return "Start your streak today!"
  if (streak === 1) return "1 day streak - keep it going!"
  if (streak < 7) return `${streak} day streak - building momentum!`
  if (streak < 30) return `${streak} day streak - you're on fire!`
  return `${streak} day streak - you're a legend!`
}
