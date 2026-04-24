import { Link, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import ProgressBar from "../components/ProgressBar.jsx";

export default function CourseDetail() {
  const { courseId } = useParams();
  const { courses, currentUser, enroll, unenroll } = useApp();
  const course = courses.find((c) => c.id === courseId);

  if (!course) {
    return (
      <div className="empty panel">
        <h2>Course not found</h2>
        <Link to="/courses" className="btn" style={{ marginTop: 16 }}>← Back to courses</Link>
      </div>
    );
  }

  const isEnrolled = currentUser && course.enrolledStudents.includes(currentUser.id);
  const canEnroll = currentUser?.role === "student";

  return (
    <>
      <Link to="/courses" className="btn btn-sm btn-ghost" style={{ marginBottom: 20 }}>← All courses</Link>
      <div className="detail-grid">
        <div>
          <div className="hero-img"><img src={course.thumbnail} alt={course.title} /></div>
          <div style={{ marginTop: 24 }}>
            <span className="tag">{course.category}</span>{" "}
            <span className="tag">{course.level}</span>{" "}
            <span className="tag">{course.duration}</span>
            <h1 style={{ fontSize: 40, marginTop: 14 }}>{course.title}</h1>
            <p style={{ color: "var(--text-muted)", marginTop: 12, fontSize: 16, lineHeight: 1.6 }}>
              {course.description}
            </p>
          </div>
          <div className="divider" />
          <h3 style={{ fontSize: 20, marginBottom: 14 }}>Syllabus</h3>
          <ul className="syllabus">
            {course.syllabus.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
        <aside>
          <div className="panel">
            <div className="card-meta">Instructor</div>
            <h3 style={{ fontSize: 18, marginTop: 4 }}>{course.instructor}</h3>
            <div className="divider" />
            <ProgressBar value={course.progress} label="Course progress" />
            <div style={{ marginTop: 14, color: "var(--text-muted)", fontSize: 14 }}>
              <strong style={{ color: "var(--text)" }}>{course.enrolledStudents.length}</strong> students enrolled
            </div>
            <div style={{ marginTop: 20 }}>
              {!currentUser && <Link to="/login" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>Sign in to enroll</Link>}
              {canEnroll && !isEnrolled && (
                <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={() => enroll(course.id)}>
                  Enroll now
                </button>
              )}
              {canEnroll && isEnrolled && (
                <button className="btn btn-danger" style={{ width: "100%", justifyContent: "center" }} onClick={() => unenroll(course.id)}>
                  Unenroll
                </button>
              )}
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
