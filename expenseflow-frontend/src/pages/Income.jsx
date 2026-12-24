
import { useEffect, useState } from "react";
import {
  getAllIncomes,
  createIncome,
  updateIncome,
  deleteIncome
} from "../api/IncomeApi";
import api from "../api/axiosConfig";

function Income() {
  const [incomes, setIncomes] = useState([]);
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

  // Load income and income categories
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError("");

        const [incomeData, categoryResponse] =
          await Promise.all([
            getAllIncomes(),
            api.get("/api/categories/filter?type=INCOME")
          ]);

        setIncomes(incomeData);
        setCategories(categoryResponse.data);

      } catch (err) {
        console.error("Loading income failed:", err);

        setError(
          err.response?.data?.message ||
          "Unable to load income records."
        );
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  // Handle form input changes
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }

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
    setError("");
  }

  // Load selected income into form
  function handleEdit(income) {
    setEditingId(income.id);

    setFormData({
      title: income.title,
      amount: income.amount,
      categoryId: income.categoryId ?? "",
      date: income.transactionDate,
      description: income.note || ""
    });

    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // Add or update income
  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!formData.title.trim()) {
      setError("Income title is required.");
      return;
    }

    if (
      !formData.amount ||
      Number(formData.amount) <= 0
    ) {
      setError("Enter a valid income amount.");
      return;
    }

    if (!formData.date) {
      setError("Please select an income date.");
      return;
    }

    const incomePayload = {
      title: formData.title.trim(),
      amount: Number(formData.amount),
      type: "INCOME",
      transactionDate: formData.date,
      note: formData.description.trim(),
      categoryId: formData.categoryId
        ? Number(formData.categoryId)
        : null
    };

    try {
      setSaving(true);

      if (editingId !== null) {
        // Update existing income
        const updatedIncome = await updateIncome(
          editingId,
          incomePayload
        );

        setIncomes(prev =>
          prev.map(income =>
            income.id === editingId
              ? updatedIncome
              : income
          )
        );

      } else {
        // Create new income
        const savedIncome = await createIncome(
          incomePayload
        );

        setIncomes(prev => [
          savedIncome,
          ...prev
        ]);
      }

      resetForm();

    } catch (err) {
      console.error("Saving income failed:", err);

      setError(
        err.response?.data?.message ||
        "Unable to save income."
      );
    } finally {
      setSaving(false);
    }
  }

  // Delete income
  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this income?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");

      await deleteIncome(id);

      setIncomes(prev =>
        prev.filter(income => income.id !== id)
      );

      if (editingId === id) {
        resetForm();
      }

    } catch (err) {
      console.error("Deleting income failed:", err);

      setError(
        err.response?.data?.message ||
        "Unable to delete income."
      );
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="page-container">

      <h2 className="mb-4">Manage Income</h2>

      {/* Add / Edit Income Form */}

      <div className="card shadow p-4 mb-4">

        <h4 className="mb-3">
          {editingId !== null
            ? "Edit Income"
            : "Add New Income"}
        </h4>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">
              Income Title
            </label>

            <input
              type="text"
              name="title"
              className="form-control"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter income title"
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
              Income Source / Category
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
                No income categories available.
                Create income categories in Categories.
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
            className="btn btn-success me-2"
            disabled={saving}
          >
            {saving
              ? "Saving..."
              : editingId !== null
                ? "Update Income"
                : "Add Income"}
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

      {/* Income History */}

      <div className="card shadow p-4">

        <h4 className="mb-3">
          Income History
        </h4>

        {loading ? (
          <p>Loading income records...</p>
        ) : (
          <div className="table-responsive">

            <table className="table table-striped">

              <thead>
                <tr>
                  <th>Title</th>
                  <th>Amount</th>
                  <th>Source</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {incomes.map(income => (
                  <tr key={income.id}>

                    <td>{income.title}</td>

                    <td className="text-success">
                      ₹{Number(income.amount).toFixed(2)}
                    </td>

                    <td>
                      {income.categoryName || "Uncategorized"}
                    </td>

                    <td>{income.transactionDate}</td>

                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => handleEdit(income)}
                        disabled={
                          saving || deletingId !== null
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        disabled={
                          deletingId === income.id ||
                          saving
                        }
                        onClick={() => handleDelete(income.id)}
                      >
                        {deletingId === income.id
                          ? "Deleting..."
                          : "Delete"}
                      </button>
                    </td>

                  </tr>
                ))}

                {incomes.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="text-center"
                    >
                      No income records found.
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

export default Income;
  