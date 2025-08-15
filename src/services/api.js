import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Server API endpoints
export const serverAPI = {
  // Get all servers
  getServers: async () => {
    try {
      const response = await api.get('/servers')
      return response.data
    } catch (error) {
      console.error('Error fetching servers:', error)
      throw error
    }
  },

  // Create a new server
  createServer: async (serverData) => {
    try {
      const response = await api.post('/servers', serverData)
      return response.data
    } catch (error) {
      console.error('Error creating server:', error)
      throw error
    }
  },

  // Update a server
  updateServer: async (serverId, serverData) => {
    try {
      const response = await api.put(`/servers/${serverId}`, serverData)
      return response.data
    } catch (error) {
      console.error('Error updating server:', error)
      throw error
    }
  },

  // Delete a server
  deleteServer: async (serverId) => {
    try {
      const response = await api.delete(`/servers/${serverId}`)
      return response.data
    } catch (error) {
      console.error('Error deleting server:', error)
      throw error
    }
  },

  // Update server status
  updateServerStatus: async (serverId, status) => {
    try {
      const response = await api.put(`/servers/${serverId}/status`, { status })
      return response.data
    } catch (error) {
      console.error('Error updating server status:', error)
      throw error
    }
  },

  // Get server statistics
  getServerStats: async () => {
    try {
      const response = await api.get('/servers/stats')
      return response.data
    } catch (error) {
      console.error('Error fetching server stats:', error)
      throw error
    }
  },
}

export default api

