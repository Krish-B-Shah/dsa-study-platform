import api from '../../services/api'

export const askAI = async (question, context) => {
  const response = await api.post('/ai/ask', { question, context })
  return response.data
}

export const getAIExplanation = async (topic) => {
  const response = await api.post('/ai/explain', { topic })
  return response.data
}

export const getAICodeReview = async (code, language) => {
  const response = await api.post('/ai/review', { code, language })
  return response.data
}
