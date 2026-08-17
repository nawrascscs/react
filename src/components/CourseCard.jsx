export default function CourseCard({ course, onToggle }) {
  return (
    <div className="course-card">
      <h3>{course.name}</h3>
      <p>Instructor: {course.instructor}</p>
      <p>
        Status: <span className={"status " + (course.status === 'Active' ? 'active' : 'completed')}>{course.status}</span>
      </p>
      <button className="btn" onClick={() => onToggle(course.id)}>Toggle Status</button>
    </div>
  )
}
