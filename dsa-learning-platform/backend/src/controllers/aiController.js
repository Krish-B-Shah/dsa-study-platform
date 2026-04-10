import aiService from '../services/aiService.js'

export const askQuestion = async (req, res) => {
  try {
    const { question, context } = req.body
    const answer = await aiService.askQuestion(question, context)
    res.json({ answer })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const explainTopic = async (req, res) => {
  try {
    const { topic } = req.body
    const explanation = await aiService.explainTopic(topic)
    res.json({ explanation })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const reviewCode = async (req, res) => {
  try {
    const { code, language } = req.body
    const review = await aiService.reviewCode(code, language)
    res.json({ review })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
