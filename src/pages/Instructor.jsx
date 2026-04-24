import { useState } from "react";
import RoleGate from "../components/RoleGate.jsx";
import { useApp } from "../context/AppContext.jsx";

export default function Instructor() {
  return <RoleGate allow={["instructor"]}><Inner /></RoleGate>;
}

function Inner() {
  const { courses, users, currentUser, addCourse, updateCourse, deleteCourse } = useApp();
  const mine = courses.filter((c) => c.instructorId === currentUser.id);
  const [form, setForm] = useState({ title: "", description: "", category: "Engineering", level: "Beginner", duration: "4 weeks" });

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    addCourse({
      ...form,
      instructor: currentUser.name,
      instructorId: currentUser.id,
      syllabus: ["Module 1", "Module 2", "Module 3"],
      thumbnail: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop",
    });
    setForm({ title: "", description: "", category: "Engineering", level: "Beginner", duration: "4 weeks" });
  };

  return (
    <>
      <div className="section-head">
        <div>
          <h2>Your courses</h2>
          <p>{mine.length} courses · {mine.reduce((s, c) => s + c.enrolledStudents.length, 0)} students</p>
        </div>
      </div>

      <div className="panel" style={{ marginBottom: 24 }}>
        <h3 style={{ fontSize: 18, marginBottom: 14 }}>Create a new course</h3>
        <form onSubmit={submit}>
          <div className="field">
            <label className="label">Title</label>
            <input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Intro to Rust" required />
          </div>
          <div className="field">
            <label className="label">Description</label>
            <textarea className="textarea" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
            <div className="field">
              <label className="label">Category</label>
              <select className="select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {["Engineering", "Design", "Data", "Business"].map((x) => <option key={x}>{x}</option>)}
              </select>
            </div>
            <div className="field">
              <label className="label">Level</label>
              <select className="select" value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })}>
                {["Beginner", "Intermediate", "Advanced"].map((x) => <option key={x}>{x}</option>)}
              </select>
            </div>
            <div className="field">
              <label className="label">Duration</label>
              <input className="input" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
            </div>
          </div>
          <button className="btn btn-primary" type="submit">Publish course</button>
        </form>
      </div>

      {mine.length === 0
        ? <div className="empty panel">You haven't created any courses yet.</div>
        : (
          <div className="panel" style={{ overflowX: "auto" }}>
            <table>
              <thead><tr><th>Course</th><th>Students</th><th>Progress</th><th></th></tr></thead>
              <tbody>
                {mine.map((c) => (
                  <tr key={c.id}>
                    <td><strong>{c.title}</strong><div style={{ color: "var(--text-muted)", fontSize: 12 }}>{c.category} · {c.level}</div></td>
                    <td>{c.enrolledStudents.length}</td>
                    <td style={{ width: 200 }}>
                      <input type="range" min="0" max="100" value={c.progress} onChange={(e) => updateCourse(c.id, { progress: Number(e.target.value) })} style={{ width: "100%" }} />
                      <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{c.progress}%</div>
                    </td>
                    <td><button className="btn btn-sm btn-danger" onClick={() => deleteCourse(c.id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      <div style={{ marginTop: 28 }}>
        <h3 style={{ fontSize: 20, marginBottom: 14 }}>Your students</h3>
        <div className="panel" style={{ overflowX: "auto" }}>
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Enrolled in</th></tr></thead>
            <tbody>
              {users.filter((u) => u.role === "student" && mine.some((c) => c.enrolledStudents.includes(u.id))).map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td style={{ color: "var(--text-muted)" }}>{u.email}</td>
                  <td>{mine.filter((c) => c.enrolledStudents.includes(u.id)).map((c) => c.title).join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
