import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../features/auth/authContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">DSA Platform</Link>
      </div>
      <ul className="navbar-menu">
        <li><Link to="/modules">Modules</Link></li>
        <li><Link to="/leaderboard">Leaderboard</Link></li>
        <li><Link to="/visualizer">Visualizer</Link></li>
        {user ? (
          <>
            <li><Link to="/profile">Profile</Link></li>
            <li><button onClick={handleLogout}>Logout</button></li>
          </>
        ) : (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
          </>
        )}
      </ul>
    </nav>
  )
}
