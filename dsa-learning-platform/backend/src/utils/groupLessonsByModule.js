export const groupLessonsByModule = (lessons) => {
  return lessons.reduce((modules, lesson) => {
    const moduleName = lesson.module

    if (!modules[moduleName]) {
      modules[moduleName] = {
        name: moduleName,
        lessons: [],
        totalLessons: 0,
        completedLessons: 0,
      }
    }

    modules[moduleName].lessons.push(lesson)
    modules[moduleName].totalLessons++

    if (lesson.isCompleted) {
      modules[moduleName].completedLessons++
    }

    return modules
  }, {})
}

export const sortLessons = (lessons) => {
  return [...lessons].sort((a, b) => {
    if (a.module !== b.module) {
      return a.module.localeCompare(b.module)
    }
    return a.order - b.order
  })
}
