import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { teachersApi } from '../../api'
import type { Teacher } from '../../types'

export default function TeacherForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [model, setModel] = useState<Teacher>({ teacher_name: '', department: '' })
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (id) {
      setLoading(true)
      teachersApi.get(id).then(setModel).finally(() => setLoading(false))
    }
  }, [id])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      if (id) await teachersApi.update(id, model)
      else await teachersApi.create(model)
      navigate('/teachers')
    } finally { setSaving(false) }
  }

  return (
    <div className="form-page">
      <Link to="/teachers" className="back-link">← Back to Teachers</Link>
      <div className="page-title-wrap" style={{ marginBottom: 24 }}>
        <h2 className="page-title">{id ? 'Edit Teacher' : 'New Teacher'}</h2>
      </div>

      {loading ? (
        <div className="loading"><div className="spinner" /> Loading...</div>
      ) : (
        <div className="form-card">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Teacher Name</label>
              <input
                className="form-input"
                placeholder="e.g. Dr. Maria Santos"
                value={model.teacher_name}
                onChange={e => setModel({ ...model, teacher_name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Department</label>
              <input
                className="form-input"
                placeholder="e.g. Mathematics"
                value={model.department}
                onChange={e => setModel({ ...model, department: e.target.value })}
                required
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : id ? '✓ Update Teacher' : '+ Create Teacher'}
              </button>
              <Link to="/teachers" className="btn btn-outline">Cancel</Link>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
