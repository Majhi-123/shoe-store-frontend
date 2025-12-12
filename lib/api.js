import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3005",
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
  //   const token =
  // (typeof window !== "undefined" && sessionStorage.getItem("token")) ||
  // (typeof window !== "undefined" && localStorage.getItem("token"));
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
