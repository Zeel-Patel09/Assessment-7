import { useEffect, useState } from 'react'
import './App.css'

export default function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((r) => r.json())
      .then(setUsers)
      .catch(() => setError('Failed to load users'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="user-app"><p className="loading">Loading users...</p></div>
  if (error) return <div className="user-app"><p className="error">{error}</p></div>

  return (
    <div className="user-app">
      <h1>👥 User List App</h1>
      <p className="subtitle">{users.length} users loaded from API</p>

      <div className="layout">
        <div className="user-list">
          {users.map((u) => (
            <div
              key={u.id}
              className={`user-card ${selected?.id === u.id ? 'active' : ''}`}
              onClick={() => setSelected(u)}
            >
              <div className="avatar">{u.name.charAt(0)}</div>
              <div>
                <h3>{u.name}</h3>
                <p>@{u.username}</p>
              </div>
            </div>
          ))}
        </div>

        {selected && (
          <div className="user-detail">
            <h2>{selected.name}</h2>
            <p><strong>Username:</strong> {selected.username}</p>
            <p><strong>Email:</strong> {selected.email}</p>
            <p><strong>Phone:</strong> {selected.phone}</p>
            <p><strong>Website:</strong> {selected.website}</p>
            <p><strong>Company:</strong> {selected.company.name}</p>
            <p><strong>Address:</strong> {selected.address.street}, {selected.address.city}</p>
          </div>
        )}
      </div>
    </div>
  )
}
