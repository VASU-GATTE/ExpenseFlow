
import api from "./axiosConfig";

export const getAllExpenses = async () => {
  const response = await api.get(
    "/api/transactions/filter?type=EXPENSE"
  );

  return response.data;
};

export const createExpense = async (expense) => {
  const response = await api.post(
    "/api/transactions",
    expense
  );

  return response.data;
};

export const deleteExpense = async (id) => {
  const response = await api.delete(
    `/api/transactions/${id}`
  );

  return response.data;
};

export const updateExpense = async (id, expense) => {
  const response = await api.put(
    `/api/transactions/${id}`,
    expense
  );

  return response.data;
};