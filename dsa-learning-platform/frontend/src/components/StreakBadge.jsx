export default function StreakBadge({ streak, size = 'medium' }) {
  const getStreakEmoji = () => {
    if (streak >= 30) return '🔥'
    if (streak >= 7) return '⚡'
    if (streak >= 3) return '✨'
    return '🌱'
  }

  return (
    <div className={`streak-badge streak-badge-${size}`}>
      <span className="streak-icon">{getStreakEmoji()}</span>
      <span className="streak-count">{streak} day{streak !== 1 ? 's' : ''}</span>
    </div>
  )
}
