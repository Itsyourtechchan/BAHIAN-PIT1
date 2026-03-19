import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { studentsApi } from '../../api'
import type { Student } from '../../types'

export default function StudentForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [model, setModel] = useState<Student>({ name: '', year_level: 1 })
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (id) {
      setLoading(true)
      studentsApi.get(id).then(setModel).finally(() => setLoading(false))
    }
  }, [id])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      if (id) await studentsApi.update(id, model)
      else await studentsApi.create(model)
      navigate('/students')
    } finally { setSaving(false) }
  }

  return (
    <div className="form-page">
      <Link to="/students" className="back-link">← Back to Students</Link>
      <div className="page-title-wrap" style={{ marginBottom: 24 }}>
        <h2 className="page-title">{id ? 'Edit Student' : 'New Student'}</h2>
      </div>

      {loading ? (
        <div className="loading"><div className="spinner" /> Loading...</div>
      ) : (
        <div className="form-card">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                className="form-input"
                placeholder="e.g. Juan dela Cruz"
                value={model.name}
                onChange={e => setModel({ ...model, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Year Level</label>
              <select
                className="form-select"
                value={model.year_level}
                onChange={e => setModel({ ...model, year_level: Number(e.target.value) })}
              >
                <option value={1}>1st Year</option>
                <option value={2}>2nd Year</option>
                <option value={3}>3rd Year</option>
                <option value={4}>4th Year</option>
              </select>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : id ? '✓ Update Student' : '+ Create Student'}
              </button>
              <Link to="/students" className="btn btn-outline">Cancel</Link>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
