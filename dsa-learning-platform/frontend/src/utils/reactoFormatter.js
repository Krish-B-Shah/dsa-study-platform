export const formatComplexity = (complexity) => {
  const notations = {
    time: {
      'O(1)': 'Constant',
      'O(log n)': 'Logarithmic',
      'O(n)': 'Linear',
      'O(n log n)': 'Linearithmic',
      'O(n²)': 'Quadratic',
      'O(n³)': 'Cubic',
      'O(2ⁿ)': 'Exponential',
    },
    space: {
      'O(1)': 'Constant',
      'O(log n)': 'Logarithmic',
      'O(n)': 'Linear',
      'O(n²)': 'Quadratic',
    },
  }
  return notations[complexity] || complexity
}

export const formatBigO = (complexity) => {
  return complexity.replace(/\^(\d+)/g, '<sup>$1</sup>')
}

export const formatTimeAgo = (date) => {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000)

  const intervals = [
    { label: 'year', seconds: 31536000 },
    { label: 'month', seconds: 2592000 },
    { label: 'week', seconds: 604800 },
    { label: 'day', seconds: 86400 },
    { label: 'hour', seconds: 3600 },
    { label: 'minute', seconds: 60 },
  ]

  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds)
    if (count >= 1) {
      return `${count} ${interval.label}${count !== 1 ? 's' : ''} ago`
    }
  }
  return 'Just now'
}

export const capitalizeFirst = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1)
}
