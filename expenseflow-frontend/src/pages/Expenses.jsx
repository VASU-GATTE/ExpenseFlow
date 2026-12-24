
import { useEffect, useState } from "react";
import {
  getAllExpenses,
  createExpense,
  deleteExpense,
  updateExpense
} from "../api/expenseApi";
import api from "../api/axiosConfig";
import { notifyTransactionsUpdated } from "../api/TransactionEvents";


function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    categoryId: "",
    date: "",
    description: ""
  });

  const [editingId, setEditingId] = useState(null);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  // Load expenses and categories from backend
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError("");

        const [expenseData, categoryResponse] =
          await Promise.all([
            getAllExpenses(),
            api.get("/api/categories/filter?type=EXPENSE")
          ]);

        setExpenses(expenseData);
        setCategories(categoryResponse.data);

      } catch (err) {
        console.error("Loading expenses failed:", err);

        setError(
          err.response?.data?.message ||
          "Unable to load expenses."
        );
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  // Reset form
  function resetForm() {
    setFormData({
      title: "",
      amount: "",
      categoryId: "",
      date: "",
      description: ""
    });

    setEditingId(null);
  }

  // Handle form changes
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }

  // Load selected expense into the form
  function handleEdit(expense) {
    setEditingId(expense.id);

    setFormData({
      title: expense.title,
      amount: expense.amount,
      categoryId: expense.categoryId ?? "",
      date: expense.transactionDate,
      description: expense.note || ""
    });

    setError("");

    // Scroll to the form
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // Add or update expense
  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!formData.title.trim()) {
      setError("Expense title is required.");
      return;
    }

    if (!formData.amount || Number(formData.amount) <= 0) {
      setError("Enter a valid amount.");
      return;
    }

    if (!formData.date) {
      setError("Please select a date.");
      return;
    }

    const expensePayload = {
      title: formData.title.trim(),
      amount: Number(formData.amount),
      type: "EXPENSE",
      transactionDate: formData.date,
      note: formData.description.trim(),
      categoryId: formData.categoryId
        ? Number(formData.categoryId)
        : null
    };

    try {
      setSaving(true);

      if (editingId !== null) {
        // Update existing expense
        const updatedExpense = await updateExpense(
          editingId,
          expensePayload
        );

        setExpenses(prev =>
          prev.map(expense =>
            expense.id === editingId
              ? updatedExpense
              : expense
          )
        );

      } else {
        // Create new expense
        const savedExpense = await createExpense(
          expensePayload
        );

        setExpenses(prev => [
          savedExpense,
          ...prev
        ]);
      }

      resetForm();

    } catch (err) {
      console.error("Saving expense failed:", err);

      setError(
        err.response?.data?.message ||
        "Unable to save expense."
      );
    } finally {
      setSaving(false);
    }
  }

  // Delete expense
  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");

      await deleteExpense(id);

      setExpenses(prev =>
        prev.filter(expense => expense.id !== id)
      );

      // Cancel editing if the deleted expense was being edited
      if (editingId === id) {
        resetForm();
      }

    } catch (err) {
      console.error("Deleting expense failed:", err);

      setError(
        err.response?.data?.message ||
        "Unable to delete expense."
      );
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="page-container">

      <h2 className="mb-4">Manage Expenses</h2>

      {/* Add / Edit Expense Form */}

      <div className="card shadow p-4 mb-4">

        <h4 className="mb-3">
          {editingId !== null
            ? "Edit Expense"
            : "Add New Expense"}
        </h4>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">
              Expense Title
            </label>

            <input
              type="text"
              name="title"
              className="form-control"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter expense title"
              maxLength={150}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Amount (₹)
            </label>

            <input
              type="number"
              name="amount"
              className="form-control"
              value={formData.amount}
              onChange={handleChange}
              min="0.01"
              step="0.01"
              placeholder="Enter amount"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Category
            </label>

            <select
              name="categoryId"
              className="form-select"
              value={formData.categoryId}
              onChange={handleChange}
            >
              <option value="">
                Uncategorized
              </option>

              {categories.map(category => (
                <option
                  key={category.id}
                  value={category.id}
                >
                  {category.name}
                </option>
              ))}
            </select>

            {categories.length === 0 && (
              <small className="text-muted">
                No expense categories available.
                You can save an uncategorized expense.
              </small>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">
              Date
            </label>

            <input
              type="date"
              name="date"
              className="form-control"
              value={formData.date}
              onChange={handleChange}
              max={new Date().toLocaleDateString("en-CA")}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Description
            </label>

            <textarea
              name="description"
              className="form-control"
              value={formData.description}
              onChange={handleChange}
              placeholder="Optional description"
              maxLength={500}
            />
          </div>

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary me-2"
            disabled={saving}
          >
            {saving
              ? "Saving..."
              : editingId !== null
                ? "Update Expense"
                : "Add Expense"}
          </button>

          {editingId !== null && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={resetForm}
              disabled={saving}
            >
              Cancel
            </button>
          )}

        </form>
      </div>

      {/* Expense History */}

      <div className="card shadow p-4">

        <h4 className="mb-3">
          Expense History
        </h4>

        {loading ? (
          <p>Loading expenses...</p>
        ) : (
          <div className="table-responsive">

            <table className="table table-striped">

              <thead>
                <tr>
                  <th>Title</th>
                  <th>Amount</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {expenses.map(expense => (
                  <tr key={expense.id}>

                    <td>{expense.title}</td>

                    <td>
                      ₹{Number(expense.amount).toFixed(2)}
                    </td>

                    <td>
                      {expense.categoryName || "Uncategorized"}
                    </td>

                    <td>{expense.transactionDate}</td>

                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => handleEdit(expense)}
                        disabled={saving || deletingId !== null}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        disabled={
                          deletingId === expense.id ||
                          saving
                        }
                        onClick={() => handleDelete(expense.id)}
                      >
                        {deletingId === expense.id
                          ? "Deleting..."
                          : "Delete"}
                      </button>
                    </td>

                  </tr>
                ))}

                {expenses.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="text-center"
                    >
                      No expenses found.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>
        )}

      </div>

    </div>
  );
}

export default Expenses;
