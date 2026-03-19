import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { coursesApi } from '../../api'
import type { Course } from '../../types'

export default function CourseList() {
  const [items, setItems] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  async function load() {
    setLoading(true)
    try { setItems(await coursesApi.list()) }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  async function handleDelete(id?: number) {
    if (!id) return
    if (!window.confirm('Delete this course?')) return
    await coursesApi.remove(id)
    load()
  }

  const filtered = items.filter(c =>
    c.course_name.toLowerCase().includes(search.toLowerCase()) ||
    (c.teacher_details?.teacher_name ?? '').toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <div className="page-title-wrap">
            <h2 className="page-title">Courses</h2>
          </div>
          <p className="page-subtitle">{items.length} total courses</p>
        </div>
        <Link to="/courses/new" className="btn btn-primary">
          + Add Course
        </Link>
      </div>

      <div className="table-card">
        <div className="table-toolbar">
          <input
            className="search-input"
            placeholder="Search courses..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <span style={{ fontSize: 13, color: 'var(--text3)' }}>{filtered.length} results</span>
        </div>

        {loading ? (
          <div className="loading"><div className="spinner" /> Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📚</div>
            <h3>No courses found</h3>
            <p>{search ? 'Try a different search' : 'Get started by adding a course'}</p>
            {!search && <Link to="/courses/new" className="btn btn-primary">Add Course</Link>}
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Course Name</th>
                <th>Teacher</th>
                <th>Department</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.course_id}>
                  <td><span className="id-badge">#{c.course_id}</span></td>
                  <td className="name-cell">{c.course_name}</td>
                  <td>{c.teacher_details?.teacher_name ?? `Teacher #${c.teacher}`}</td>
                  <td>
                    {c.teacher_details?.department && (
                      <span className="tag tag-green">{c.teacher_details.department}</span>
                    )}
                  </td>
                  <td>
                    <div className="actions-cell">
                      <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/courses/${c.course_id}/edit`)}>
                        ✏️ Edit
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.course_id)}>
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
