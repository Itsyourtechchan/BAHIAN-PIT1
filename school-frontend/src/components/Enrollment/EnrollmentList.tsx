import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { enrollmentsApi } from '../../api'
import type { Enrollment } from '../../types'

export default function EnrollmentList() {
  const [items, setItems] = useState<Enrollment[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  async function load() {
    setLoading(true)
    try { setItems(await enrollmentsApi.list()) }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  async function handleDelete(id?: number) {
    if (!id) return
    if (!window.confirm('Delete this enrollment?')) return
    await enrollmentsApi.remove(id)
    load()
  }

  const filtered = items.filter(e =>
    (e.student_details?.name ?? '').toLowerCase().includes(search.toLowerCase()) ||
    (e.course_details?.course_name ?? '').toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <div className="page-title-wrap">
            <h2 className="page-title">Enrollments</h2>
          </div>
          <p className="page-subtitle">{items.length} total enrollments</p>
        </div>
        <Link to="/enrollments/new" className="btn btn-primary">
          + Add Enrollment
        </Link>
      </div>

      <div className="table-card">
        <div className="table-toolbar">
          <input
            className="search-input"
            placeholder="Search by student or course..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <span style={{ fontSize: 13, color: 'var(--text3)' }}>{filtered.length} results</span>
        </div>

        {loading ? (
          <div className="loading"><div className="spinner" /> Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No enrollments found</h3>
            <p>{search ? 'Try a different search' : 'Get started by enrolling a student'}</p>
            {!search && <Link to="/enrollments/new" className="btn btn-primary">Add Enrollment</Link>}
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Student</th>
                <th>Course</th>
                <th>Teacher</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(e => (
                <tr key={e.enrollment_id}>
                  <td><span className="id-badge">#{e.enrollment_id}</span></td>
                  <td className="name-cell">
                    {e.student_details?.name ?? `Student #${e.student}`}
                    {e.student_details?.year_level && (
                      <span className="tag tag-pink" style={{ marginLeft: 8, fontSize: 11 }}>
                        Yr {e.student_details.year_level}
                      </span>
                    )}
                  </td>
                  <td>
                    <span className="tag tag-yellow">
                      {e.course_details?.course_name ?? `Course #${e.course}`}
                    </span>
                  </td>
                  <td style={{ color: 'var(--text2)', fontSize: 13 }}>
                    {e.course_details?.teacher_details?.teacher_name ?? '—'}
                  </td>
                  <td>
                    <div className="actions-cell">
                      <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/enrollments/${e.enrollment_id}/edit`)}>
                        ✏️ Edit
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(e.enrollment_id)}>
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
