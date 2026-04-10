import { useState } from 'react'

const ALGORITHMS = [
  { id: 'sorting', name: 'Sorting Algorithms', options: ['Bubble Sort', 'Quick Sort', 'Merge Sort'] },
  { id: 'search', name: 'Search Algorithms', options: ['Binary Search', 'Linear Search'] },
  { id: 'graph', name: 'Graph Algorithms', options: ['BFS', 'DFS', 'Dijkstra'] },
  { id: 'tree', name: 'Tree Traversal', options: ['Inorder', 'Preorder', 'Postorder'] },
]

export default function Visualizer() {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState(null)
  const [selectedOption, setSelectedOption] = useState(null)
  const [array, setArray] = useState([64, 34, 25, 12, 22, 11, 90])
  const [isRunning, setIsRunning] = useState(false)
  const [speed, setSpeed] = useState(500)

  const handleAlgorithmSelect = (algo) => {
    setSelectedAlgorithm(algo)
    setSelectedOption(null)
  }

  const handleRun = () => {
    if (!selectedOption) return
    setIsRunning(true)
    // Animation logic would be implemented here
    setTimeout(() => setIsRunning(false), array.length * speed)
  }

  const handleReset = () => {
    setArray([64, 34, 25, 12, 22, 11, 90])
  }

  const handleRandomize = () => {
    setArray(Array.from({ length: 8 }, () => Math.floor(Math.random() * 100) + 10))
  }

  return (
    <div className="visualizer-page">
      <h1>Algorithm Visualizer</h1>
      <p className="page-description">
        Watch algorithms in action to better understand how they work
      </p>

      <div className="visualizer-container">
        <div className="visualizer-sidebar">
          <h3>Algorithms</h3>
          <ul className="algorithm-list">
            {ALGORITHMS.map((algo) => (
              <li key={algo.id}>
                <button
                  className={`algo-category ${selectedAlgorithm?.id === algo.id ? 'active' : ''}`}
                  onClick={() => handleAlgorithmSelect(algo)}
                >
                  {algo.name}
                </button>
                {selectedAlgorithm?.id === algo.id && (
                  <ul className="algo-options">
                    {algo.options.map((option) => (
                      <li key={option}>
                        <button
                          className={`algo-option ${selectedOption === option ? 'active' : ''}`}
                          onClick={() => setSelectedOption(option)}
                        >
                          {option}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="visualizer-main">
          <div className="visualizer-controls">
            <button
              className="btn btn-primary"
              onClick={handleRun}
              disabled={!selectedOption || isRunning}
            >
              {isRunning ? 'Running...' : 'Run'}
            </button>
            <button className="btn btn-secondary" onClick={handleReset}>
              Reset
            </button>
            <button className="btn btn-secondary" onClick={handleRandomize}>
              Randomize
            </button>
            <div className="speed-control">
              <label>Speed: {speed}ms</label>
              <input
                type="range"
                min="100"
                max="1000"
                step="100"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="array-container">
            {array.map((value, index) => (
              <div
                key={index}
                className="array-bar"
                style={{ height: `${value * 3}px` }}
              >
                <span className="bar-value">{value}</span>
              </div>
            ))}
          </div>

          <div className="visualizer-info">
            <h3>How it works</h3>
            <p>
              {selectedOption
                ? `Watch ${selectedOption} sort the array step by step.`
                : 'Select an algorithm to see how it works.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
