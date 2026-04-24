import { Link } from "react-router-dom";
import ProgressBar from "./ProgressBar.jsx";

export default function CourseCard({ course, showProgress = false }) {
  return (
    <Link to={`/courses/${course.id}`} className="card">
      <div className="card-thumb">
        <img src={course.thumbnail} alt={course.title} loading="lazy" />
        <span className="card-badge">{course.level}</span>
      </div>
      <div className="card-body">
        <div className="card-meta">
          <span>{course.category}</span><span>•</span><span>{course.duration}</span>
        </div>
        <h3 className="card-title">{course.title}</h3>
        <p className="card-desc">{course.description}</p>
        {showProgress && <ProgressBar value={course.progress} />}
        <div className="card-foot">
          <span className="tag">{course.instructor}</span>
          <span className="tag">{course.enrolledStudents.length} enrolled</span>
        </div>
      </div>
    </Link>
  );
}
