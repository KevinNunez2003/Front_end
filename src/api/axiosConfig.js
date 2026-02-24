import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001/api", // La base del backend
});

// Este "interceptor" pegará el token automáticamente en cada petición
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
