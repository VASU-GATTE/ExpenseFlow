
import { useEffect, useState } from "react";
import {
  getCategoriesByType,
  createCategory,
  updateCategory,
  deleteCategory
} from "../api/CategoryApi";

function Categories() {
  const [categories, setCategories] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    type: "EXPENSE"
  });

  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  // Load categories from backend
  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError("");

      const [expenses, incomes] = await Promise.all([
        getCategoriesByType("EXPENSE"),
        getCategoriesByType("INCOME")
      ]);

      setCategories([...expenses, ...incomes]);
    } catch (err) {
      console.error("Category loading error:", err);
      setError(
        err.response?.data?.message ||
        "Unable to load categories."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }

  // Add category
  async function handleSubmit(event) {
    event.preventDefault();

    const categoryName = formData.name.trim();

    if (!categoryName) {
      setError("Category name is required.");
      return;
    }

    const alreadyExists = categories.some(
      category =>
        category.id !== editingId &&
        category.name.toLowerCase() ===
          categoryName.toLowerCase() &&
        category.type === formData.type
    );

    if (alreadyExists) {
      setError("This category already exists.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const payload = { name: categoryName, type: formData.type };

      if (editingId !== null) {
        const updated = await updateCategory(editingId, payload);
        setCategories(prev =>
          prev.map(c => (c.id === editingId ? updated : c))
        );
      } else {
        const created = await createCategory(payload);
        setCategories(prev => [...prev, created]);
      }

      resetForm();
    } catch (err) {
      console.error("Category creation error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to save category."
      );
    } finally {
      setSaving(false);
    }
  }

  function resetForm() {
    setEditingId(null);
    setFormData({ name: "", type: "EXPENSE" });
  }

  function handleEdit(category) {
    setEditingId(category.id);
    setFormData({ name: category.name, type: category.type });
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Delete category
  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");

      await deleteCategory(id);
      if (editingId === id) resetForm();

      setCategories(prev =>
        prev.filter(category => category.id !== id)
      );
    } catch (err) {
      console.error("Category deletion error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to delete category."
      );
    } finally {
      setDeletingId(null);
    }
  }

  const expenseCount = categories.filter(
    category => category.type === "EXPENSE"
  ).length;

  const incomeCount = categories.filter(
    category => category.type === "INCOME"
  ).length;

  return (
    <div className="page-container">

      <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
        <div>
          <h2 className="page-title">Categories</h2>
          <p className="page-subtitle mb-0">
            Organize and manage your income and expense categories.
          </p>
        </div>

        <span className="badge bg-success-subtle text-success">
          {categories.length} Total Categories
        </span>
      </div>

      {/* Category Summary */}

      <div className="row g-3 mb-4">

        <div className="col-md-4">
          <div className="dashboard-card">
            <div className="text-muted small">
              Total Categories
            </div>
            <h3>{categories.length}</h3>
            <i className="bi bi-tags text-success fs-4"></i>
          </div>
        </div>

        <div className="col-md-4">
          <div className="dashboard-card">
            <div className="text-muted small">
              Expense Categories
            </div>
            <h3>{expenseCount}</h3>
            <i className="bi bi-wallet2 text-danger fs-4"></i>
          </div>
        </div>

        <div className="col-md-4">
          <div className="dashboard-card">
            <div className="text-muted small">
              Income Categories
            </div>
            <h3>{incomeCount}</h3>
            <i className="bi bi-cash-stack text-success fs-4"></i>
          </div>
        </div>

      </div>

      {/* Add Category */}

      <div className="card p-4 mb-4">

        <h5 className="mb-1">
          {editingId !== null ? "Edit Category" : "Add New Category"}
        </h5>
        <p className="text-muted small mb-4">
          Create a category to organize your transactions.
        </p>

        {error && (
          <div className="alert alert-danger py-2">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="row g-3">

            <div className="col-md-5">
              <label className="form-label">
                Category Name
              </label>

              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Example: Groceries"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">
                Category Type
              </label>

              <select
                name="type"
                className="form-select"
                value={formData.type}
                onChange={handleChange}
              >
                <option value="EXPENSE">Expense</option>
                <option value="INCOME">Income</option>
              </select>
            </div>

            <div className="col-md-3 d-flex align-items-end">
              <button
                type="submit"
                className="btn btn-success w-100"
                disabled={saving}
              >
                <i className="bi bi-plus-lg me-2"></i>
                {saving
                  ? "Saving..."
                  : editingId !== null ? "Update" : "Add Category"}
              </button>
              {editingId !== null && (
                <button
                  type="button"
                  className="btn btn-secondary ms-2"
                  onClick={resetForm}
                  disabled={saving}
                >
                  Cancel
                </button>
              )}
            </div>

          </div>
        </form>
      </div>

      {/* Categories Table */}

      <div className="card p-4">

        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0">Your Categories</h5>

          <span className="text-muted small">
            {categories.length} records
          </span>
        </div>

        {loading ? (
          <div className="text-center py-4">
            <div className="spinner-border text-primary"></div>
            <p className="mt-2 text-muted">
              Loading categories...
            </p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover">

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Category Name</th>
                  <th>Type</th>
                  <th className="text-end">Action</th>
                </tr>
              </thead>

              <tbody>
                {categories.length === 0 ? (
                  <tr>
                    <td
                      colSpan="4"
                      className="text-center py-5 text-muted"
                    >
                      <i className="bi bi-inbox fs-2 d-block mb-2"></i>
                      No categories available.
                    </td>
                  </tr>
                ) : (
                  categories.map(category => (
                    <tr key={category.id}>

                      <td className="text-muted">
                        {category.id}
                      </td>

                      <td className="fw-semibold">
                        {category.name}
                      </td>

                      <td>
                        <span className={`badge ${
                          category.type === "INCOME"
                            ? "bg-success-subtle text-success"
                            : "bg-warning-subtle text-dark"
                        }`}>
                          {category.type === "INCOME"
                            ? "Income"
                            : "Expense"}
                        </span>
                      </td>

                      <td className="text-end">
                        <button
                          className="btn btn-warning btn-sm me-2"
                          onClick={() => handleEdit(category)}
                          disabled={saving || deletingId !== null}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          disabled={deletingId === category.id}
                          onClick={() => handleDelete(category.id)}
                        >
                          <i className="bi bi-trash me-1"></i>
                          {deletingId === category.id
                            ? "Deleting..."
                            : "Delete"}
                        </button>
                      </td>

                    </tr>
                  ))
                )}
              </tbody>

            </table>
          </div>
        )}

      </div>

    </div>
  );
}

export default Categories;
