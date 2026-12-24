
import { useEffect, useState } from "react";
import { getDashboardData } from "../api/DashboardApi";

function Dashboard() {
  const [dashboard, setDashboard] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    balance: 0,
    recentTransactions: []
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getDashboardData();

      setDashboard({
        totalIncome: data.totalIncome ?? 0,
        totalExpenses: data.totalExpenses ?? 0,
        balance: data.balance ?? 0,
        recentTransactions: data.recentTransactions ?? []
      });
    } catch (err) {
      console.error("Dashboard error:", err);
      setError(
        err.response?.data?.message ||
        "Unable to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };

 useEffect(() => {
  fetchDashboard();

  const handleTransactionUpdate = () => {
    fetchDashboard();
  };

  window.addEventListener(
    "transactionsUpdated",
    handleTransactionUpdate
  );

  return () => {
    window.removeEventListener(
      "transactionsUpdated",
      handleTransactionUpdate
    );
  };
}, []);

  const formatAmount = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN");
  };

  if (loading) {
    return (
      <div className="page-container text-center p-5">
        <div className="spinner-border text-primary"></div>
        <p className="mt-2">Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container">
        <div className="alert alert-danger">
          {error}
        </div>

        <button
          className="btn btn-primary"
          onClick={fetchDashboard}
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="page-container">

      <div className="mb-4">
        <h2 className="page-title">Dashboard Overview</h2>
        <p className="page-subtitle">
          Here's what's happening with your finances.
        </p>
      </div>

      {/* Financial Summary Cards */}

      <div className="row g-3 mb-4">

        <div className="col-md-4">
          <div className="dashboard-card">
            <div className="d-flex justify-content-between">
              <span className="text-muted small">
                Total Balance
              </span>
              <i className="bi bi-wallet2 fs-4 text-primary"></i>
            </div>

            <h3>
              ₹{formatAmount(dashboard.balance)}
            </h3>

            <small className="text-muted">
              Available wallet balance
            </small>
          </div>
        </div>

        <div className="col-md-4">
          <div className="dashboard-card">
            <div className="d-flex justify-content-between">
              <span className="text-muted small">
                Total Income
              </span>
              <i className="bi bi-graph-up-arrow fs-4 text-success"></i>
            </div>

            <h3 className="text-success">
              ₹{formatAmount(dashboard.totalIncome)}
            </h3>

            <small className="text-muted">
              Total money received
            </small>
          </div>
        </div>

        <div className="col-md-4">
          <div className="dashboard-card">
            <div className="d-flex justify-content-between">
              <span className="text-muted small">
                Total Expenses
              </span>
              <i className="bi bi-graph-down-arrow fs-4 text-danger"></i>
            </div>

            <h3 className="text-danger">
              ₹{formatAmount(dashboard.totalExpenses)}
            </h3>

            <small className="text-muted">
              Total money spent
            </small>
          </div>
        </div>

      </div>

      {/* Recent Transactions */}

      <div className="card p-4">

        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h5 className="mb-1">Recent Transactions</h5>
            <small className="text-muted">
              Your latest financial activities
            </small>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-hover">

            <thead>
              <tr>
                <th>Transaction</th>
                <th>Category</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Type</th>
              </tr>
            </thead>

            <tbody>
              {dashboard.recentTransactions.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-4">
                    No transactions found.
                  </td>
                </tr>
              ) : (
                dashboard.recentTransactions.map((transaction) => {
                  const isIncome = transaction.type === "INCOME";

                  return (
                    <tr key={transaction.id}>

                      <td className="fw-semibold">
                        {transaction.title}
                      </td>

                      <td>
                        {transaction.categoryName || "Uncategorized"}
                      </td>

                      <td>
                        {transaction.transactionDate}
                      </td>

                      <td className={
                        isIncome
                          ? "text-success fw-semibold"
                          : "text-danger fw-semibold"
                      }>
                        {isIncome ? "+" : "-"}
                        ₹{formatAmount(transaction.amount)}
                      </td>

                      <td>
                        <span className={`badge ${
                          isIncome
                            ? "bg-success-subtle text-success"
                            : "bg-danger-subtle text-danger"
                        }`}>
                          {isIncome ? "Income" : "Expense"}
                        </span>
                      </td>

                    </tr>
                  );
                })
              )}
            </tbody>

          </table>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;
