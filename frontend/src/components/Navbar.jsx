import { Link } from "react-router";

export default function Navbar() {
  return (
    <div className="navbar bg-base-100 shadow-md px-6">
      {/* Left: Brand */}
      <div className="flex-1">
        <Link to="/" className="text-2xl font-bold text-primary">
          Pathsala
        </Link>
      </div>

      {/* Right: Buttons */}
      <div className="flex gap-3">
        <Link to="/login" className="btn btn-outline btn-primary btn-sm">
          Login
        </Link>
        <Link to="/register" className="btn btn-primary btn-sm">
          Register
        </Link>
        <Link to="/admin/login" className="btn btn-secondary btn-sm">
          Admin Login
        </Link>
      </div>
    </div>
  );
}
