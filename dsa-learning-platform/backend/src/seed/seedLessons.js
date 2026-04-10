import mongoose from 'mongoose'
import dotenv from 'dotenv'
import connectDB from '../config/db.js'
import Lesson from '../models/Lesson.js'
import Quiz from '../models/Quiz.js'

dotenv.config()
connectDB()

const modules = [
  {
    name: 'Arrays & Strings',
    lessons: [
      {
        title: 'Introduction to Arrays',
        description: 'Learn the fundamentals of arrays, one of the most basic data structures',
        content: '<h2>What is an Array?</h2><p>An array is a collection of items stored at contiguous memory locations.</p>',
        order: 1,
        duration: 15,
        difficulty: 'Easy',
        codeExample: 'const arr = [1, 2, 3, 4, 5];',
      },
      {
        title: 'Array Operations',
        description: 'Master common array operations like insertion, deletion, and traversal',
        content: '<h2>Array Operations</h2><p>Learn about push, pop, shift, unshift and more.</p>',
        order: 2,
        duration: 20,
        difficulty: 'Easy',
        codeExample: 'arr.push(6); arr.pop();',
      },
    ],
  },
  {
    name: 'Linked Lists',
    lessons: [
      {
        title: 'Singly Linked Lists',
        description: 'Understand the structure and operations of singly linked lists',
        content: '<h2>Singly Linked List</h2><p>A linked list is a linear data structure where elements are stored in nodes.</p>',
        order: 1,
        duration: 25,
        difficulty: 'Medium',
        codeExample: 'class Node { constructor(val) { this.val = val; this.next = null; } }',
      },
    ],
  },
  {
    name: 'Stacks & Queues',
    lessons: [
      {
        title: 'Introduction to Stacks',
        description: 'Learn about LIFO data structure - the stack',
        content: '<h2>Stack</h2><p>A stack is a LIFO (Last In First Out) data structure.</p>',
        order: 1,
        duration: 15,
        difficulty: 'Easy',
        codeExample: 'const stack = []; stack.push(1); stack.pop();',
      },
    ],
  },
]

const seedDatabase = async () => {
  try {
    await Lesson.deleteMany({})
    await Quiz.deleteMany({})

    for (const module of modules) {
      for (const lesson of module.lessons) {
        const createdLesson = await Lesson.create({
          ...lesson,
          module: module.name,
          isPublished: true,
        })

        await Quiz.create({
          title: `${lesson.title} Quiz`,
          description: `Test your knowledge of ${lesson.title}`,
          lesson: createdLesson._id,
          questions: [
            {
              text: `What is the time complexity of accessing an element in an array by index?`,
              options: [
                { text: 'O(1)', isCorrect: true },
                { text: 'O(n)', isCorrect: false },
                { text: 'O(log n)', isCorrect: false },
                { text: 'O(n²)', isCorrect: false },
              ],
              points: 1,
            },
          ],
          isPublished: true,
        })
      }
    }

    console.log('Database seeded successfully!')
    process.exit()
  } catch (error) {
    console.error('Error seeding database:', error)
    process.exit(1)
  }
}

seedDatabase()
