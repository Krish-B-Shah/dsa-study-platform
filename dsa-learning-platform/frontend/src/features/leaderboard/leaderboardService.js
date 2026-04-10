import api from '../../services/api'

export const getLeaderboard = async () => {
  const response = await api.get('/leaderboard')
  return response.data
}

export const getUserRank = async (userId) => {
  const response = await api.get(`/leaderboard/rank/${userId}`)
  return response.data
}
