import { Link } from 'react-router-dom'
import { useAuth } from '../features/auth/authContext'
import StreakBadge from '../components/StreakBadge'

export default function Home() {
  const { user } = useAuth()

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Master Data Structures & Algorithms</h1>
        <p>Interactive lessons, quizzes, and AI-powered assistance to accelerate your learning.</p>
        {!user && (
          <div className="hero-buttons">
            <Link to="/register" className="btn btn-primary">Get Started</Link>
            <Link to="/login" className="btn btn-secondary">Sign In</Link>
          </div>
        )}
      </section>

      {user && (
        <section className="user-dashboard">
          <div className="dashboard-header">
            <h2>Welcome back, {user.name}!</h2>
            {user.streak > 0 && <StreakBadge streak={user.streak} />}
          </div>
          <div className="quick-actions">
            <Link to="/modules" className="action-card">
              <h3>Continue Learning</h3>
              <p>Pick up where you left off</p>
            </Link>
            <Link to="/leaderboard" className="action-card">
              <h3>View Leaderboard</h3>
              <p>See how you rank</p>
            </Link>
            <Link to="/visualizer" className="action-card">
              <h3>Algorithm Visualizer</h3>
              <p>See algorithms in action</p>
            </Link>
          </div>
        </section>
      )}

      <section className="features">
        <div className="feature-card">
          <h3>Structured Curriculum</h3>
          <p>Learn DSA concepts in a carefully designed order</p>
        </div>
        <div className="feature-card">
          <h3>Interactive Quizzes</h3>
          <p>Test your understanding with timed quizzes</p>
        </div>
        <div className="feature-card">
          <h3>AI Assistance</h3>
          <p>Get personalized help from AI tutor</p>
        </div>
      </section>
    </div>
  )
}
