import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkStyle = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "text-cyan-400 font-bold"
      : "text-white hover:text-cyan-300 transition";

  return (
    <nav className="bg-slate-900 text-white px-6 py-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <NavLink
          to="/"
          className="text-2xl font-bold text-cyan-400"
        >
          CareerGraph
        </NavLink>

        {/* Navigation */}
        <div className="flex gap-6">

          <NavLink
            to="/"
            className={linkStyle}
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/skills"
            className={linkStyle}
          >
            Skills
          </NavLink>

          <NavLink
            to="/jobs"
            className={linkStyle}
          >
            Jobs
          </NavLink>

          <NavLink
            to="/companies"
            className={linkStyle}
          >
            Companies
          </NavLink>

          <NavLink
            to="/recommendations"
            className={linkStyle}
          >
            Recommendations
          </NavLink>

          <NavLink
            to="/learning-path"
            className={linkStyle}
          >
            Learning Path
          </NavLink>

        </div>

      </div>
    </nav>
  );
}