import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getStudyGuide } from '../features/lessons/lessonService'
import LoadingSpinner from '../components/LoadingSpinner'

export default function StudyGuide() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTopic, setSelectedTopic] = useState(null)
  const { data: studyGuide, isLoading } = useQuery({
    queryKey: ['studyGuide'],
    queryFn: getStudyGuide,
  })

  const topics = studyGuide || [
    { id: 'arrays', name: 'Arrays', summary: 'Contiguous memory, O(1) access' },
    { id: 'linkedlists', name: 'Linked Lists', summary: 'Dynamic, O(1) insert/delete' },
    { id: 'stacks', name: 'Stacks', summary: 'LIFO, push/pop O(1)' },
    { id: 'queues', name: 'Queues', summary: 'FIFO, enqueue/dequeue O(1)' },
    { id: 'trees', name: 'Trees', summary: 'Hierarchical, O(log n) balanced' },
    { id: 'graphs', name: 'Graphs', summary: 'Nodes and edges, BFS/DFS O(V+E)' },
    { id: 'sorting', name: 'Sorting', summary: 'Quick, Merge, Heap - O(n log n)' },
    { id: 'searching', name: 'Searching', summary: 'Binary search O(log n)' },
    { id: 'dynamic', name: 'Dynamic Programming', summary: 'Memoization, tabulation' },
    { id: 'greedy', name: 'Greedy Algorithms', summary: 'Local optimum leads to global' },
  ]

  const filteredTopics = topics.filter((topic) =>
    topic.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (isLoading) return <LoadingSpinner />

  return (
    <div className="study-guide-page">
      <h1>Study Guide</h1>
      <p className="page-description">
        Quick reference for all DSA concepts
      </p>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search topics..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="topics-grid">
        {filteredTopics.map((topic) => (
          <div
            key={topic.id}
            className={`topic-card ${selectedTopic?.id === topic.id ? 'selected' : ''}`}
            onClick={() => setSelectedTopic(topic)}
          >
            <h3>{topic.name}</h3>
            <p>{topic.summary}</p>
          </div>
        ))}
      </div>

      {selectedTopic && (
        <div className="topic-detail">
          <h2>{selectedTopic.name}</h2>
          <div className="topic-content">
            <section>
              <h3>Overview</h3>
              <p>{selectedTopic.overview || 'Select a topic to see details'}</p>
            </section>
            <section>
              <h3>Time Complexity</h3>
              <pre>{selectedTopic.timeComplexity || 'O(?)'}</pre>
            </section>
            <section>
              <h3>Space Complexity</h3>
              <pre>{selectedTopic.spaceComplexity || 'O(?)'}</pre>
            </section>
            <section>
              <h3>Use Cases</h3>
              <ul>
                {(selectedTopic.useCases || []).map((use, i) => (
                  <li key={i}>{use}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      )}
    </div>
  )
}
