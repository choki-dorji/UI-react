import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

const ROLES = [
  { key: "student", title: "Student", desc: "Browse, enroll and track progress through courses." },
  { key: "instructor", title: "Instructor", desc: "Create and manage your courses and student rosters." },
  { key: "admin", title: "Admin", desc: "Oversee users, courses and platform analytics." },
];

export default function Login() {
  const { loginAs } = useApp();
  const navigate = useNavigate();
  const handle = (role) => {
    loginAs(role);
    navigate(role === "student" ? "/dashboard" : role === "instructor" ? "/instructor" : "/admin");
  };
  return (
    <div className="panel" style={{ maxWidth: 720, margin: "40px auto" }}>
      <h1 style={{ fontSize: 32 }}>Welcome back</h1>
      <p style={{ color: "var(--text-muted)", marginTop: 8 }}>
        Pick a role to sign in instantly — this demo skips passwords.
      </p>
      <div className="role-grid">
        {ROLES.map((r) => (
          <button key={r.key} className="role-card" onClick={() => handle(r.key)}>
            <h3>{r.title}</h3>
            <p>{r.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
