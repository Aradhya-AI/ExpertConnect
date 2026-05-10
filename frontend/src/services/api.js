import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json"
  }
});

export const getApiError = (error) => {
  const message = error.response?.data?.message || error.message || "Something went wrong";
  const fieldErrors = error.response?.data?.errors || {};
  return { message, fieldErrors };
};

export default api;
