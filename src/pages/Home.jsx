import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

export default function Home() {
  const { courses, users } = useApp();
  return (
    <>
      <section className="hero">
        <span className="tag" style={{ marginBottom: 16 }}>✨ A modern learning experience</span>
        <h1>Learn boldly. <span className="grad">Track everything.</span></h1>
        <p>EduTrack is a beautifully crafted LMS for students, instructors and admins — built with React + Vite.</p>
        <div className="hero-cta">
          <Link to="/courses" className="btn btn-primary">Browse courses</Link>
          <Link to="/login" className="btn">Sign in to start</Link>
        </div>
        <div className="stats">
          <div className="stat"><div className="stat-num">{courses.length}+</div><div className="stat-label">Live courses</div></div>
          <div className="stat"><div className="stat-num">{users.filter(u=>u.role==="instructor").length}</div><div className="stat-label">Expert instructors</div></div>
          <div className="stat"><div className="stat-num">{users.filter(u=>u.role==="student").length}</div><div className="stat-label">Active learners</div></div>
          <div className="stat"><div className="stat-num">98%</div><div className="stat-label">Completion rate</div></div>
        </div>
      </section>

      <section style={{ marginTop: 60 }}>
        <div className="section-head">
          <div>
            <h2>Featured courses</h2>
            <p>Hand-picked tracks from top instructors</p>
          </div>
          <Link to="/courses" className="btn btn-sm">View all →</Link>
        </div>
        <div className="grid grid-courses">
          {courses.slice(0, 3).map((c) => (
            <CourseCardPreview key={c.id} c={c} />
          ))}
        </div>
      </section>
    </>
  );
}

function CourseCardPreview({ c }) {
  return (
    <Link to={`/courses/${c.id}`} className="card">
      <div className="card-thumb">
        <img src={c.thumbnail} alt={c.title} loading="lazy" />
        <span className="card-badge">{c.level}</span>
      </div>
      <div className="card-body">
        <div className="card-meta"><span>{c.category}</span><span>•</span><span>{c.duration}</span></div>
        <h3 className="card-title">{c.title}</h3>
        <p className="card-desc">{c.description}</p>
        <div className="card-foot">
          <span className="tag">{c.instructor}</span>
          <span className="tag">{c.enrolledStudents.length} enrolled</span>
        </div>
      </div>
    </Link>
  );
}
