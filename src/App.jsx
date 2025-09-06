import { useEffect, useState } from 'react'
import api from './lib/api'
import './index.css'

export default function App() {
  const [ping, setPing] = useState('...')
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    (async () => {
      try {
        // /ping
        const pong = await api.get('/ping')
        setPing(pong.data?.message ?? 'ok')

        // /users
        const res = await api.get('/users')
        setUsers(res.data || [])
      } catch (e) {
        setError(e?.response?.data?.error || e.message)
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  return (
    <div className="min-h-screen">
      <header className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Users App</h1>
          <span className="text-sm text-gray-600">Backend: {ping}</span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4">
        <div className="card">
          <h2 className="text-lg font-medium mb-4">Список пользователей</h2>

          {loading && <div className="text-gray-500">Загрузка...</div>}

          {error && (
            <div className="mb-4 rounded border border-red-200 bg-red-50 p-3 text-red-700">
              Ошибка: {error}
            </div>
          )}

          {!loading && !error && (
            <ul className="space-y-2">
              {users.length === 0 && (
                <li className="text-gray-500">Пока нет пользователей</li>
              )}
              {users.map(u => (
                <li key={u.id} className="flex items-center justify-between rounded border bg-white p-3">
                  <span className="font-medium">#{u.id}</span>
                  <span>{u.name}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  )
}
