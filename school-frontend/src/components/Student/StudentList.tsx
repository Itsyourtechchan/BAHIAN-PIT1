import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { studentsApi } from '../../api'
import type { Student } from '../../types'

const yearLabel = (y: number) => {
  const s = ['', '1st', '2nd', '3rd', '4th', '5th']
  return s[y] ? `${s[y]} Year` : `Year ${y}`
}

const yearTag = (y: number) => {
  const tags = ['tag-purple', 'tag-pink', 'tag-green', 'tag-yellow', 'tag-purple']
  return tags[(y - 1) % tags.length]
}

export default function StudentList() {
  const [items, setItems] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  async function load() {
    setLoading(true)
    try { setItems(await studentsApi.list()) }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  async function handleDelete(id?: number) {
    if (!id) return
    if (!window.confirm('Delete this student?')) return
    await studentsApi.remove(id)
    load()
  }

  const filtered = items.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <div className="page-title-wrap">
            <h2 className="page-title">Students</h2>
          </div>
          <p className="page-subtitle">{items.length} enrolled students</p>
        </div>
        <Link to="/students/new" className="btn btn-primary">
          + Add Student
        </Link>
      </div>

      <div className="table-card">
        <div className="table-toolbar">
          <input
            className="search-input"
            placeholder="Search students..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <span style={{ fontSize: 13, color: 'var(--text3)' }}>{filtered.length} results</span>
        </div>

        {loading ? (
          <div className="loading"><div className="spinner" /> Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">👨‍🎓</div>
            <h3>No students found</h3>
            <p>{search ? 'Try a different search' : 'Get started by adding a student'}</p>
            {!search && <Link to="/students/new" className="btn btn-primary">Add Student</Link>}
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Year Level</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.student_id}>
                  <td><span className="id-badge">#{s.student_id}</span></td>
                  <td className="name-cell">{s.name}</td>
                  <td><span className={`tag ${yearTag(s.year_level)}`}>{yearLabel(s.year_level)}</span></td>
                  <td>
                    <div className="actions-cell">
                      <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/students/${s.student_id}/edit`)}>
                        ✏️ Edit
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(s.student_id)}>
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
