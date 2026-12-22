import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "https://employee-management-backend-1rlo.onrender.com",
  withCredentials: true,
});

export default api;
