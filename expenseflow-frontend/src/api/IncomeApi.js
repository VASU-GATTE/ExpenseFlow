
import api from "./axiosConfig";

export const getAllIncomes = async () => {
  const response = await api.get(
    "/api/transactions/filter?type=INCOME"
  );

  return response.data;
};

export const createIncome = async (income) => {
  const response = await api.post(
    "/api/transactions",
    income
  );

  return response.data;
};

export const updateIncome = async (id, income) => {
  const response = await api.put(
    `/api/transactions/${id}`,
    income
  );

  return response.data;
};

export const deleteIncome = async (id) => {
  const response = await api.delete(
    `/api/transactions/${id}`
  );

  return response.data;
};
