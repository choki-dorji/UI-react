import RoleGate from "../components/RoleGate.jsx";
import CourseCard from "../components/CourseCard.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import { useApp } from "../context/AppContext.jsx";

export default function Dashboard() {
  return (
    <RoleGate allow={["student"]}>
      <Inner />
    </RoleGate>
  );
}

function Inner() {
  const { courses, currentUser } = useApp();
  const my = courses.filter((c) => c.enrolledStudents.includes(currentUser.id));
  const avg = my.length ? Math.round(my.reduce((s, c) => s + c.progress, 0) / my.length) : 0;

  return (
    <>
      <div className="section-head">
        <div>
          <h2>Welcome, {currentUser.name.split(" ")[0]}</h2>
          <p>You're enrolled in {my.length} {my.length === 1 ? "course" : "courses"}</p>
        </div>
      </div>
      <div className="panel" style={{ marginBottom: 28 }}>
        <h3 style={{ fontSize: 18, marginBottom: 14 }}>Overall progress</h3>
        <ProgressBar value={avg} label="Across all enrolled courses" />
      </div>
      {my.length === 0
        ? <div className="empty panel">You haven't enrolled in any courses yet. Browse the catalog to get started.</div>
        : <div className="grid grid-courses">{my.map((c) => <CourseCard key={c.id} course={c} showProgress />)}</div>}
    </>
  );
}
