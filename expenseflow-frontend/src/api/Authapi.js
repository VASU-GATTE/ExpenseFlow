import axios from "axios";
import api, { API_BASE_URL } from "./axiosConfig";

export const getCurrentUser = async () => {
  const response = await api.get("/api/auth/me");
  return response.data;
};

// Plain axios on purpose: the interceptors must not refresh tokens during logout
export const logoutUser = async () => {
  const refreshToken = localStorage.getItem("refreshToken");

  try {
    if (refreshToken) {
      await axios.post(`${API_BASE_URL}/api/auth/logout`, { refreshToken });
    }
  } finally {
    ["accessToken", "refreshToken", "userName", "userEmail"]
      .forEach(key => localStorage.removeItem(key));
  }
};
