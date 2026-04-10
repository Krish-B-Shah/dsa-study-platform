import { Link } from 'react-router-dom'

export default function LessonCard({ lesson }) {
  const isCompleted = lesson.progress === 100

  return (
    <div className={`lesson-card ${isCompleted ? 'completed' : ''}`}>
      <div className="lesson-card-header">
        <span className="lesson-number">Lesson {lesson.order}</span>
        {isCompleted && <span className="completed-badge">Completed</span>}
      </div>
      <h3>{lesson.title}</h3>
      <p>{lesson.description}</p>
      <div className="lesson-meta">
        <span>{lesson.duration} min</span>
        <span>{lesson.difficulty}</span>
      </div>
      <Link to={`/lessons/${lesson._id}`} className="lesson-link">
        Start Lesson
      </Link>
    </div>
  )
}
