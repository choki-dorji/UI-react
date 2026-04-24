import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <div className="empty panel">
      <h1 style={{ fontSize: 48 }}>404</h1>
      <p>This page doesn't exist.</p>
      <Link to="/" className="btn btn-primary" style={{ marginTop: 16 }}>Go home</Link>
    </div>
  );
}
