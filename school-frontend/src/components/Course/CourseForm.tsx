import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { coursesApi, teachersApi } from '../../api'
import type { Course, Teacher } from '../../types'

export default function CourseForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [model, setModel] = useState<Course>({ course_name: '', teacher: 0 })
  const [teachers, setTeachers] = useState<Teacher[]>([])
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    teachersApi.list().then(setTeachers)
    if (id) {
      setLoading(true)
      coursesApi.get(id).then(setModel).finally(() => setLoading(false))
    }
  }, [id])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      if (id) await coursesApi.update(id, { course_name: model.course_name, teacher: model.teacher })
      else await coursesApi.create({ course_name: model.course_name, teacher: model.teacher })
      navigate('/courses')
    } finally { setSaving(false) }
  }

  return (
    <div className="form-page">
      <Link to="/courses" className="back-link">← Back to Courses</Link>
      <div className="page-title-wrap" style={{ marginBottom: 24 }}>
        <h2 className="page-title">{id ? 'Edit Course' : 'New Course'}</h2>
      </div>

      {loading ? (
        <div className="loading"><div className="spinner" /> Loading...</div>
      ) : (
        <div className="form-card">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Course Name</label>
              <input
                className="form-input"
                placeholder="e.g. Introduction to Algebra"
                value={model.course_name}
                onChange={e => setModel({ ...model, course_name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Assign Teacher</label>
              <select
                className="form-select"
                value={model.teacher}
                onChange={e => setModel({ ...model, teacher: Number(e.target.value) })}
                required
              >
                <option value={0}>— Select a teacher —</option>
                {teachers.map(t => (
                  <option key={t.teacher_id} value={t.teacher_id}>
                    {t.teacher_name} ({t.department})
                  </option>
                ))}
              </select>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={saving || model.teacher === 0}>
                {saving ? 'Saving...' : id ? '✓ Update Course' : '+ Create Course'}
              </button>
              <Link to="/courses" className="btn btn-outline">Cancel</Link>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
