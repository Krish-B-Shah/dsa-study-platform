import api from '../../services/api'

export const getModules = async () => {
  const response = await api.get('/lessons/modules')
  return response.data
}

export const getLessonById = async (id) => {
  const response = await api.get(`/lessons/${id}`)
  return response.data
}

export const markLessonComplete = async (id) => {
  const response = await api.post(`/lessons/${id}/complete`)
  return response.data
}

export const getStudyGuide = async () => {
  const response = await api.get('/lessons/study-guide')
  return response.data
}
