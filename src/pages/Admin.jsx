import RoleGate from "../components/RoleGate.jsx";
import { useApp } from "../context/AppContext.jsx";

export default function Admin() {
  return <RoleGate allow={["admin"]}><Inner /></RoleGate>;
}

function Inner() {
  const { users, courses, deleteUser } = useApp();
  const totalEnrollments = courses.reduce((s, c) => s + c.enrolledStudents.length, 0);

  return (
    <>
      <div className="section-head">
        <div>
          <h2>Admin overview</h2>
          <p>Platform-wide users, courses and enrollments</p>
        </div>
      </div>

      <div className="stats" style={{ marginBottom: 28 }}>
        <div className="stat"><div className="stat-num">{users.length}</div><div className="stat-label">Users</div></div>
        <div className="stat"><div className="stat-num">{courses.length}</div><div className="stat-label">Courses</div></div>
        <div className="stat"><div className="stat-num">{totalEnrollments}</div><div className="stat-label">Enrollments</div></div>
        <div className="stat"><div className="stat-num">{users.filter((u) => u.role === "instructor").length}</div><div className="stat-label">Instructors</div></div>
      </div>

      <h3 style={{ fontSize: 20, marginBottom: 14 }}>Users</h3>
      <div className="panel" style={{ overflowX: "auto", marginBottom: 28 }}>
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th></th></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td style={{ color: "var(--text-muted)" }}>{u.email}</td>
                <td><span className="tag">{u.role}</span></td>
                <td><button className="btn btn-sm btn-danger" onClick={() => deleteUser(u.id)}>Remove</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 style={{ fontSize: 20, marginBottom: 14 }}>Courses</h3>
      <div className="panel" style={{ overflowX: "auto" }}>
        <table>
          <thead><tr><th>Course</th><th>Instructor</th><th>Students</th><th>Progress</th></tr></thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c.id}>
                <td><strong>{c.title}</strong></td>
                <td style={{ color: "var(--text-muted)" }}>{c.instructor}</td>
                <td>{c.enrolledStudents.length}</td>
                <td>{c.progress}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
