import { store } from '@shared/store'
import axios from 'axios'

export const api = axios.create({
  baseURL: 'https://internship-social-media.purrweb.net',
  timeout: 3000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  (config) => {
    const token = store.getState().auth.token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.log('Неавторизован')
    }
    return Promise.reject(error)
  },
)
