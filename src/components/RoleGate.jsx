import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

export default function RoleGate({ allow, children }) {
  const { currentUser } = useApp();
  if (!currentUser) {
    return (
      <div className="empty panel">
        <h2>Sign in required</h2>
        <p style={{ marginTop: 8 }}>You need to sign in to view this page.</p>
        <Link to="/login" className="btn btn-primary" style={{ marginTop: 16 }}>Go to login</Link>
      </div>
    );
  }
  if (!allow.includes(currentUser.role)) {
    return (
      <div className="empty panel">
        <h2>Not authorized</h2>
        <p style={{ marginTop: 8 }}>This area is only for: {allow.join(", ")}.</p>
      </div>
    );
  }
  return children;
}
