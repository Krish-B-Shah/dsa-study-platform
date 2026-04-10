import api from '../../services/api'

export const getQuizById = async (id) => {
  const response = await api.get(`/quiz/${id}`)
  return response.data
}

export const submitQuiz = async (id, answers) => {
  const response = await api.post(`/quiz/${id}/submit`, { answers })
  return response.data
}

export const getQuizAttempts = async (quizId) => {
  const response = await api.get(`/quiz/${quizId}/attempts`)
  return response.data
}
