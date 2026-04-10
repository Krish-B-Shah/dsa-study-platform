import { useQuery } from '@tanstack/react-query'
import { getLeaderboard } from '../features/leaderboard/leaderboardService'
import { useAuth } from '../features/auth/authContext'
import LoadingSpinner from '../components/LoadingSpinner'

export default function Leaderboard() {
  const { user } = useAuth()
  const { data: leaderboard, isLoading } = useQuery({
    queryKey: ['leaderboard'],
    queryFn: getLeaderboard,
    refetchInterval: 60000,
  })

  if (isLoading) return <LoadingSpinner />

  const getRankIcon = (rank) => {
    if (rank === 1) return '🥇'
    if (rank === 2) return '🥈'
    if (rank === 3) return '🥉'
    return rank
  }

  return (
    <div className="leaderboard-page">
      <h1>Leaderboard</h1>
      <p className="page-description">See how you rank against other learners</p>

      <div className="leaderboard-table">
        <table>
          <thead>
            <tr>
              <th>Rank</th>
              <th>User</th>
              <th>Points</th>
              <th>Lessons</th>
              <th>Quizzes</th>
              <th>Streak</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard?.map((entry) => (
              <tr
                key={entry._id}
                className={`
                  leaderboard-row
                  ${entry._id === user?._id ? 'current-user' : ''}
                  ${entry.rank <= 3 ? 'top-three' : ''}
                `}
              >
                <td className="rank-cell">{getRankIcon(entry.rank)}</td>
                <td className="user-cell">
                  <span className="user-name">{entry.name}</span>
                  {entry._id === user?._id && <span className="you-badge">You</span>}
                </td>
                <td>{entry.points}</td>
                <td>{entry.lessonsCompleted}</td>
                <td>{entry.quizzesPassed}</td>
                <td>{entry.streak} 🔥</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="leaderboard-footer">
        <p>Leaderboard updates every minute</p>
      </div>
    </div>
  )
}
