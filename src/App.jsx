import { useState } from 'react'
import Header from './components/Header'
import CourseList from './components/CourseList'
import './App.css'

const initialCourses = [
  { id: 1, name: 'Artificial Intelligence', instructor: 'Dr. Smith', status: 'Active' },
  { id: 2, name: 'Machine Learning', instructor: 'Dr. Doe', status: 'Active' },
  { id: 3, name: 'Web Development', instructor: 'Prof. Lee', status: 'Completed' },
  { id: 4, name: 'Data Structures', instructor: 'Prof. Kim', status: 'Active' },
  { id: 5, name: 'Databases', instructor: 'Dr. Patel', status: 'Completed' }
]

function App() {
  const [courses, setCourses] = useState(initialCourses)
  const [showActiveOnly, setShowActiveOnly] = useState(false)
  const [search, setSearch] = useState('')
  const [form, setForm] = useState({ name: '', instructor: '', status: 'Active' })

  function toggleStatus(id) {
    setCourses(prev => prev.map(c => c.id === id ? { ...c, status: c.status === 'Active' ? 'Completed' : 'Active' } : c))
  }

  function handleAddCourse(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.instructor.trim()) return
    const nextId = courses.length ? Math.max(...courses.map(c => c.id)) + 1 : 1
    setCourses(prev => [...prev, { id: nextId, name: form.name.trim(), instructor: form.instructor.trim(), status: form.status }])
    setForm({ name: '', instructor: '', status: 'Active' })
  }

  const filtered = courses
    .filter(c => !showActiveOnly || c.status === 'Active')
    .filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.instructor.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="container">
      <Header title="Course Dashboard" />

      <div className="controls">
        <input placeholder="Search courses or instructors" value={search} onChange={e => setSearch(e.target.value)} />
        <button onClick={() => setShowActiveOnly(s => !s)} className="btn">
          {showActiveOnly ? 'Show All' : 'Show Active Only'}
        </button>
      </div>

      <form className="add-form" onSubmit={handleAddCourse}>
        <input placeholder="Course name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
        <input placeholder="Instructor" value={form.instructor} onChange={e => setForm(f => ({ ...f, instructor: e.target.value }))} />
        <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
          <option>Active</option>
          <option>Completed</option>
        </select>
        <button className="btn" type="submit">Add Course</button>
      </form>

      <CourseList courses={filtered} onToggleStatus={toggleStatus} />
    </div>
  )
}

export default App
