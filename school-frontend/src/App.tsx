import { BrowserRouter, Routes, Route, NavLink, Navigate, useLocation } from 'react-router-dom'
import TeacherList from './components/Teacher/TeacherList'
import TeacherForm from './components/Teacher/TeacherForm'
import StudentList from './components/Student/StudentList'
import StudentForm from './components/Student/StudentForm'
import CourseList from './components/Course/CourseList'
import CourseForm from './components/Course/CourseForm'
import EnrollmentList from './components/Enrollment/EnrollmentList'
import EnrollmentForm from './components/Enrollment/EnrollmentForm'

const navItems = [
  { to: '/students',    label: 'Students',    icon: '👨‍🎓' },
  { to: '/teachers',    label: 'Teachers',    icon: '👩‍🏫' },
  { to: '/courses',     label: 'Courses',     icon: '📚' },
  { to: '/enrollments', label: 'Enrollments', icon: '📋' },
]

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">🎓</div>
        <h1>SchoolMS</h1>
        <p>Management System</p>
      </div>
      <nav className="sidebar-nav">
        <div className="nav-section-label">Navigation</div>
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            <span className="nav-link-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/students" replace />} />
            <Route path="/students" element={<StudentList />} />
            <Route path="/students/new" element={<StudentForm />} />
            <Route path="/students/:id/edit" element={<StudentForm />} />
            <Route path="/teachers" element={<TeacherList />} />
            <Route path="/teachers/new" element={<TeacherForm />} />
            <Route path="/teachers/:id/edit" element={<TeacherForm />} />
            <Route path="/courses" element={<CourseList />} />
            <Route path="/courses/new" element={<CourseForm />} />
            <Route path="/courses/:id/edit" element={<CourseForm />} />
            <Route path="/enrollments" element={<EnrollmentList />} />
            <Route path="/enrollments/new" element={<EnrollmentForm />} />
            <Route path="/enrollments/:id/edit" element={<EnrollmentForm />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
