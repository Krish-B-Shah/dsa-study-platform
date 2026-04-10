import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../features/auth/authContext'
import { getUserProfile } from '../features/auth/authService'
import StreakBadge from '../components/StreakBadge'
import LoadingSpinner from '../components/LoadingSpinner'

export default function Profile() {
  const { user } = useAuth()
  const { data: profile, isLoading } = useQuery({
    queryKey: ['profile'],
    queryFn: getUserProfile,
  })

  if (isLoading) return <LoadingSpinner />

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div className="profile-info">
          <h1>{user?.name}</h1>
          <p>{user?.email}</p>
        </div>
      </div>

      <div className="profile-stats">
        <div className="stat-card">
          <h3>Current Streak</h3>
          <StreakBadge streak={profile?.streak || 0} size="large" />
        </div>
        <div className="stat-card">
          <h3>Lessons Completed</h3>
          <p className="stat-value">{profile?.lessonsCompleted || 0}</p>
        </div>
        <div className="stat-card">
          <h3>Quizzes Passed</h3>
          <p className="stat-value">{profile?.quizzesPassed || 0}</p>
        </div>
        <div className="stat-card">
          <h3>Total Points</h3>
          <p className="stat-value">{profile?.points || 0}</p>
        </div>
      </div>

      <div className="profile-sections">
        <section className="profile-section">
          <h2>Recent Activity</h2>
          {profile?.recentActivity?.length > 0 ? (
            <ul className="activity-list">
              {profile.recentActivity.map((activity) => (
                <li key={activity._id}>
                  <span className="activity-type">{activity.type}</span>
                  <span className="activity-date">
                    {new Date(activity.date).toLocaleDateString()}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p>No recent activity</p>
          )}
        </section>
      </div>
    </div>
  )
}
