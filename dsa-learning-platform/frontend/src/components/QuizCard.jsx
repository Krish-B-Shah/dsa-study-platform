import { Link } from 'react-router-dom'

export default function QuizCard({ quiz }) {
  const hasPassed = quiz.bestScore && quiz.bestScore >= 70

  return (
    <div className={`quiz-card ${hasPassed ? 'passed' : ''}`}>
      <h3>{quiz.title}</h3>
      <p>{quiz.description}</p>
      <div className="quiz-meta">
        <span>{quiz.questions.length} questions</span>
        <span>Passing: 70%</span>
      </div>
      {quiz.bestScore !== undefined && (
        <div className="quiz-score">
          Best Score: {quiz.bestScore}%
        </div>
      )}
      <Link to={`/quiz/${quiz._id}`} className="quiz-link">
        {hasPassed ? 'Retake Quiz' : 'Take Quiz'}
      </Link>
    </div>
  )
}
