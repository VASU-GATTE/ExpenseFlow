
import api from "./axiosConfig";

export const getDashboardData = async () => {
  const response = await api.get("/api/dashboard");
  return response.data;
};

export const getRecentTransactions = async () => {
  const response = await api.get("/api/dashboard/recent-transactions");
  return response.data;
};
