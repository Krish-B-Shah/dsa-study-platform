import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getLessonById, markLessonComplete } from '../features/lessons/lessonService'
import LoadingSpinner from '../components/LoadingSpinner'
import toast from 'react-hot-toast'

export default function LessonDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: lesson, isLoading } = useQuery({
    queryKey: ['lesson', id],
    queryFn: () => getLessonById(id),
  })

  const handleComplete = async () => {
    try {
      await markLessonComplete(id)
      toast.success('Lesson completed!')
      navigate('/modules')
    } catch (error) {
      toast.error('Failed to mark lesson as complete')
    }
  }

  if (isLoading) return <LoadingSpinner />

  if (!lesson) return <div>Lesson not found</div>

  return (
    <div className="lesson-detail-page">
      <div className="lesson-content">
        <div className="lesson-header">
          <span className="lesson-module">{lesson.module}</span>
          <h1>{lesson.title}</h1>
          <div className="lesson-meta">
            <span>{lesson.duration} min</span>
            <span>{lesson.difficulty}</span>
          </div>
        </div>

        <div className="lesson-body">
          <div dangerouslySetInnerHTML={{ __html: lesson.content }} />
        </div>

        {lesson.codeExample && (
          <div className="lesson-code">
            <h3>Code Example</h3>
            <pre><code>{lesson.codeExample}</code></pre>
          </div>
        )}

        {lesson.visualization && (
          <div className="lesson-visualization">
            <h3>Interactive Visualization</h3>
            <p>See this concept in action</p>
            <button
              className="btn btn-secondary"
              onClick={() => navigate('/visualizer')}
            >
              Open Visualizer
            </button>
          </div>
        )}
      </div>

      <div className="lesson-sidebar">
        <div className="lesson-actions">
          <button className="btn btn-primary btn-full" onClick={handleComplete}>
            Mark as Complete
          </button>
          {lesson.quiz && (
            <button
              className="btn btn-secondary btn-full"
              onClick={() => navigate(`/quiz/${lesson.quiz._id}`)}
            >
              Take Quiz
            </button>
          )}
        </div>

        <div className="lesson-nav">
          <h3>Navigation</h3>
          {lesson.previousLesson && (
            <a href={`/lessons/${lesson.previousLesson._id}`}>
              ← Previous: {lesson.previousLesson.title}
            </a>
          )}
          {lesson.nextLesson && (
            <a href={`/lessons/${lesson.nextLesson._id}`}>
              Next: {lesson.nextLesson.title} →
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
