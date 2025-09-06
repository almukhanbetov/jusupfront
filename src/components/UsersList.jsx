import { useEffect, useState } from 'react'
import { api } from '../lib/api'

export default function UsersList() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    ;(async () => {
      try {
        const res = await api.get('/users')
        setUsers(res.data || [])
      } catch (e) {
        setError(e?.response?.data?.error || e.message)
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  if (loading) return <div className="text-gray-500">Загрузка...</div>
  if (error) return <div className="text-red-600">Ошибка: {error}</div>

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Users</h2>
        <span className="text-sm text-gray-500">{users.length}</span>
      </div>

      {users.length === 0 ? (
        <div className="text-gray-500">Пока пусто</div>
      ) : (
        <ul className="space-y-2">
          {users.map((u) => (
            <li key={u.id} className="flex items-center justify-between rounded-lg border p-3">
              <span className="font-medium">{u.name}</span>
              <span className="text-gray-500">#{u.id}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
