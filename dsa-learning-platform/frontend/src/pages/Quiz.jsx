import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation } from '@tanstack/react-query'
import { getQuizById, submitQuiz } from '../features/quiz/quizService'
import LoadingSpinner from '../components/LoadingSpinner'
import toast from 'react-hot-toast'

export default function Quiz() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [answers, setAnswers] = useState({})
  const [quizSubmitted, setQuizSubmitted] = useState(false)
  const [result, setResult] = useState(null)

  const { data: quiz, isLoading } = useQuery({
    queryKey: ['quiz', id],
    queryFn: () => getQuizById(id),
  })

  const submitMutation = useMutation({
    mutationFn: (answers) => submitQuiz(id, answers),
    onSuccess: (data) => {
      setResult(data)
      setQuizSubmitted(true)
      toast.success(`Quiz completed! Score: ${data.score}%`)
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to submit quiz')
    },
  })

  const handleAnswerChange = (questionId, answer) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }))
  }

  const handleSubmit = () => {
    const unanswered = quiz?.questions?.filter((q) => !answers[q._id])
    if (unanswered?.length > 0) {
      toast.error(`Please answer all questions (${unanswered.length} remaining)`)
      return
    }
    submitMutation.mutate(answers)
  }

  if (isLoading) return <LoadingSpinner />
  if (!quiz) return <div>Quiz not found</div>

  return (
    <div className="quiz-page">
      <div className="quiz-header">
        <h1>{quiz.title}</h1>
        <p>{quiz.description}</p>
        <div className="quiz-meta">
          <span>{quiz.questions?.length} questions</span>
          <span>Passing: 70%</span>
        </div>
      </div>

      {quizSubmitted && result ? (
        <div className="quiz-result">
          <div className={`result-badge ${result.passed ? 'passed' : 'failed'}`}>
            <h2>{result.passed ? 'Congratulations!' : 'Keep Practicing!'}</h2>
            <p className="result-score">Your Score: {result.score}%</p>
            <p>{result.passed ? 'You passed the quiz!' : 'You need 70% to pass'}</p>
          </div>
          <div className="result-actions">
            <button className="btn btn-primary" onClick={() => navigate('/modules')}>
              Back to Modules
            </button>
            {!result.passed && (
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setAnswers({})
                  setQuizSubmitted(false)
                  setResult(null)
                }}
              >
                Retry Quiz
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="quiz-questions">
          {quiz.questions?.map((question, index) => (
            <div key={question._id} className="question-card">
              <h3>
                Question {index + 1}
                <span className="question-points">{question.points} points</span>
              </h3>
              <p className="question-text">{question.text}</p>
              <div className="question-options">
                {question.options?.map((option) => (
                  <label key={option._id} className="option-label">
                    <input
                      type="radio"
                      name={question._id}
                      value={option._id}
                      checked={answers[question._id] === option._id}
                      onChange={() => handleAnswerChange(question._id, option._id)}
                    />
                    <span>{option.text}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
          <button
            className="btn btn-primary btn-full"
            onClick={handleSubmit}
            disabled={submitMutation.isPending}
          >
            {submitMutation.isPending ? 'Submitting...' : 'Submit Quiz'}
          </button>
        </div>
      )}
    </div>
  )
}
