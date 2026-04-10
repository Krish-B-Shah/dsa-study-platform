import Lesson from '../models/Lesson.js'
import User from '../models/User.js'

export const getModules = async (req, res) => {
  try {
    const lessons = await Lesson.find({ isPublished: true })
      .sort({ module: 1, order: 1 })
      .populate('quiz')

    const user = await User.findById(req.user._id)

    const modules = lessons.reduce((acc, lesson) => {
      const moduleName = lesson.module
      if (!acc[moduleName]) {
        acc[moduleName] = {
          _id: moduleName,
          name: moduleName,
          description: `Learn ${moduleName} concepts`,
          lessons: [],
          totalLessons: 0,
          completedLessons: 0,
        }
      }

      const isCompleted = user?.completedLessons?.includes(lesson._id)
      acc[moduleName].lessons.push({
        ...lesson.toObject(),
        progress: isCompleted ? 100 : 0,
      })
      acc[moduleName].totalLessons++
      if (isCompleted) acc[moduleName].completedLessons++

      return acc
    }, {})

    res.json(Object.values(modules))
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getLessonById = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id).populate('quiz')

    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' })
    }

    const user = await User.findById(req.user._id)
    const isCompleted = user?.completedLessons?.includes(lesson._id)

    const previousLesson = await Lesson.findOne({
      module: lesson.module,
      order: { $lt: lesson.order },
    }).sort({ order: -1 })

    const nextLesson = await Lesson.findOne({
      module: lesson.module,
      order: { $gt: lesson.order },
    }).sort({ order: 1 })

    res.json({
      ...lesson.toObject(),
      progress: isCompleted ? 100 : 0,
      previousLesson,
      nextLesson,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const markLessonComplete = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id)
    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' })
    }

    const user = await User.findById(req.user._id)

    if (!user.completedLessons.includes(lesson._id)) {
      user.completedLessons.push(lesson._id)
      user.points += 10
      await user.save()
    }

    res.json({ message: 'Lesson marked as complete', points: user.points })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getStudyGuide = async (req, res) => {
  res.json([])
}
