import { useQuery } from '@tanstack/react-query'
import { getModules } from '../features/lessons/lessonService'
import LessonCard from '../components/LessonCard'
import LoadingSpinner from '../components/LoadingSpinner'

export default function Modules() {
  const { data: modules, isLoading } = useQuery({
    queryKey: ['modules'],
    queryFn: getModules,
  })

  if (isLoading) return <LoadingSpinner />

  return (
    <div className="modules-page">
      <h1>DSA Modules</h1>
      <p className="page-description">
        Master Data Structures and Algorithms with our structured curriculum
      </p>

      <div className="modules-list">
        {modules?.map((module) => (
          <div key={module._id} className="module-section">
            <div className="module-header">
              <h2>{module.name}</h2>
              <p>{module.description}</p>
              <div className="module-progress">
                {module.completedLessons}/{module.totalLessons} lessons
              </div>
            </div>
            <div className="module-lessons">
              {module.lessons?.map((lesson) => (
                <LessonCard key={lesson._id} lesson={lesson} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
