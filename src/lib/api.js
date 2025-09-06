import axios from 'axios'

// Приоритет: .env -> '/api' (dev-прокси) -> относительный (prod без .env)
const baseURL =
  import.meta.env.VITE_API_BASE?.replace(/\/+$/, '') ||
  (import.meta.env.DEV ? '/api' : '')

export const api = axios.create({
  baseURL,
  timeout: 10000,
})

// Пример перехватчика: логирование/ошибки
api.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error('API error:', err?.response?.status, err?.message)
    return Promise.reject(err)
  }
)
