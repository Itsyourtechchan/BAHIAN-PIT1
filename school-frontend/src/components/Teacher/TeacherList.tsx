import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { teachersApi } from '../../api'
import type { Teacher } from '../../types'

export default function TeacherList() {
  const [items, setItems] = useState<Teacher[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  async function load() {
    setLoading(true)
    try { setItems(await teachersApi.list()) }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  async function handleDelete(id?: number) {
    if (!id) return
    if (!window.confirm('Delete this teacher?')) return
    await teachersApi.remove(id)
    load()
  }

  const filtered = items.filter(t =>
    t.teacher_name.toLowerCase().includes(search.toLowerCase()) ||
    t.department.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <div className="page-title-wrap">
            <h2 className="page-title">Teachers</h2>
          </div>
          <p className="page-subtitle">{items.length} total teachers</p>
        </div>
        <Link to="/teachers/new" className="btn btn-primary">
          + Add Teacher
        </Link>
      </div>

      <div className="table-card">
        <div className="table-toolbar">
          <input
            className="search-input"
            placeholder="Search teachers..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <span style={{ fontSize: 13, color: 'var(--text3)' }}>{filtered.length} results</span>
        </div>

        {loading ? (
          <div className="loading"><div className="spinner" /> Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">👩‍🏫</div>
            <h3>No teachers found</h3>
            <p>{search ? 'Try a different search' : 'Get started by adding a teacher'}</p>
            {!search && <Link to="/teachers/new" className="btn btn-primary">Add Teacher</Link>}
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.teacher_id}>
                  <td><span className="id-badge">#{t.teacher_id}</span></td>
                  <td className="name-cell">{t.teacher_name}</td>
                  <td><span className="tag tag-purple">{t.department}</span></td>
                  <td>
                    <div className="actions-cell">
                      <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/teachers/${t.teacher_id}/edit`)}>
                        ✏️ Edit
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(t.teacher_id)}>
                        🗑 Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
