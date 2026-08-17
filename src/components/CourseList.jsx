import CourseCard from './CourseCard'

export default function CourseList({ courses, onToggleStatus }) {
  if (!courses || courses.length === 0) return <p>No courses to show.</p>

  return (
    <div className="course-list">
      {courses.map(course => (
        <CourseCard key={course.id} course={course} onToggle={onToggleStatus} />
      ))}
    </div>
  )
}
