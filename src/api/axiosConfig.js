// src/api/axiosConfig.js
import axios from "axios";

// Негізгі Axios instance
const api = axios.create({
  baseURL: "http://localhost:8080/api", // Backend API мекенжайы
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: false, // егер cookie қажет болса, true деп қоюға болады
});

// Қате ұстап, консольге шығару (debug үшін)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;
