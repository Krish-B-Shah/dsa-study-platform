import { Routes, Route } from 'react-router-dom'
import Navbar from '../components/Navbar'
import ProtectedRoute from '../components/ProtectedRoute'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Profile from '../pages/Profile'
import Modules from '../pages/Modules'
import LessonDetail from '../pages/LessonDetail'
import Quiz from '../pages/Quiz'
import Leaderboard from '../pages/Leaderboard'
import Visualizer from '../pages/Visualizer'
import StudyGuide from '../pages/StudyGuide'

export default function AppRouter() {
  return (
    <>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/modules" element={<Modules />} />
          <Route path="/lessons/:id" element={<LessonDetail />} />
          <Route path="/quiz/:id" element={<Quiz />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/visualizer" element={<Visualizer />} />
          <Route path="/study-guide" element={<StudyGuide />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </>
  )
}
