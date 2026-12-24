
import Navbar from "../pages/Navbar";

function MainLayout({ children }) {
  const userName = localStorage.getItem("userName") || "My Account";

  return (
    <div className="app-layout">
      <Navbar />

      <main className="main-content">
        <header className="top-header">
          <div>
            <h5 className="mb-1 fw-bold">ExpenseFlow</h5>
            <small className="text-muted">
              Personal Finance Management
            </small>
          </div>

          <div className="d-flex align-items-center gap-2">
            <div className="profile-avatar">
              {userName.charAt(0).toUpperCase()}
            </div>
            <div className="d-none d-sm-block">
              <div className="fw-semibold small">{userName}</div>
              <small className="text-muted">Personal Wallet</small>
            </div>
          </div>
        </header>

        <div className="page-content">
          {children}
        </div>

        <footer className="app-footer">
          © 2026 ExpenseFlow. Manage your money wisely.
        </footer>
      </main>
    </div>
  );
}

export default MainLayout;
