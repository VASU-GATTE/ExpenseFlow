
import { NavLink, Link, useNavigate } from "react-router-dom";
import { logoutUser } from "../api/Authapi";

function Navbar() {
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await logoutUser();
    } catch (err) {
      console.error("Logout failed:", err);
    }
    navigate("/login", { replace: true });
  }

  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: "bi-grid-1x2"
    },
    {
      name: "Expenses",
      path: "/expenses",
      icon: "bi-wallet2"
    },
    {
      name: "Income",
      path: "/income",
      icon: "bi-cash-stack"
    },
    {
      name: "Categories",
      path: "/categories",
      icon: "bi-tags"
    },
    {
      name: "Profile",
      path: "/profile",
      icon: "bi-person"
    }
  ];

  return (
    <aside className="sidebar">
      <Link to="/dashboard" className="brand">
        <div className="brand-icon">
          <i className="bi bi-wallet-fill"></i>
        </div>
        <span>ExpenseFlow</span>
      </Link>

      <div className="sidebar-section-title">
        MAIN MENU
      </div>

      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <i className={`bi ${item.icon}`}></i>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-help">
          <i className="bi bi-shield-check"></i>
          <div>
            <strong>Your finances</strong>
            <small>Stay in control.</small>
          </div>
        </div>

        <button
          type="button"
          className="logout-link btn btn-link"
          onClick={handleLogout}
        >
          <i className="bi bi-box-arrow-left"></i>
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Navbar;
