import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { enrollmentsApi, studentsApi, coursesApi } from '../../api'
import type { Enrollment, Student, Course } from '../../types'

export default function EnrollmentForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [model, setModel] = useState<Enrollment>({ student: 0, course: 0 })
  const [students, setStudents] = useState<Student[]>([])
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    Promise.all([studentsApi.list(), coursesApi.list()]).then(([s, c]) => {
      setStudents(s)
      setCourses(c)
    })
    if (id) {
      setLoading(true)
      enrollmentsApi.get(id).then(setModel).finally(() => setLoading(false))
    }
  }, [id])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      const payload = { student: model.student, course: model.course }
      if (id) await enrollmentsApi.update(id, payload)
      else await enrollmentsApi.create(payload)
      navigate('/enrollments')
    } finally { setSaving(false) }
  }

  const selectedStudent = students.find(s => s.student_id === model.student)
  const selectedCourse = courses.find(c => c.course_id === model.course)

  return (
    <div className="form-page">
      <Link to="/enrollments" className="back-link">← Back to Enrollments</Link>
      <div className="page-title-wrap" style={{ marginBottom: 24 }}>
        <h2 className="page-title">{id ? 'Edit Enrollment' : 'New Enrollment'}</h2>
      </div>

      {loading ? (
        <div className="loading"><div className="spinner" /> Loading...</div>
      ) : (
        <div className="form-card">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Student</label>
              <select
                className="form-select"
                value={model.student}
                onChange={e => setModel({ ...model, student: Number(e.target.value) })}
                required
              >
                <option value={0}>— Select a student —</option>
                {students.map(s => (
                  <option key={s.student_id} value={s.student_id}>
                    {s.name} (Year {s.year_level})
                  </option>
                ))}
              </select>
              {selectedStudent && (
                <div style={{ marginTop: 8, fontSize: 12, color: 'var(--text3)' }}>
                  ✓ {selectedStudent.name} · Year {selectedStudent.year_level}
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Course</label>
              <select
                className="form-select"
                value={model.course}
                onChange={e => setModel({ ...model, course: Number(e.target.value) })}
                required
              >
                <option value={0}>— Select a course —</option>
                {courses.map(c => (
                  <option key={c.course_id} value={c.course_id}>
                    {c.course_name}
                    {c.teacher_details ? ` — ${c.teacher_details.teacher_name}` : ''}
                  </option>
                ))}
              </select>
              {selectedCourse && (
                <div style={{ marginTop: 8, fontSize: 12, color: 'var(--text3)' }}>
                  ✓ {selectedCourse.course_name}
                  {selectedCourse.teacher_details && ` · ${selectedCourse.teacher_details.teacher_name}`}
                </div>
              )}
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={saving || model.student === 0 || model.course === 0}
              >
                {saving ? 'Saving...' : id ? '✓ Update Enrollment' : '+ Enroll Student'}
              </button>
              <Link to="/enrollments" className="btn btn-outline">Cancel</Link>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
