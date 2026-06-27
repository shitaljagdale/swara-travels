import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
});

api.interceptors.request.use((config) => {
  const creds = localStorage.getItem("swara_creds");
  if (creds) {
    config.headers.Authorization = `Basic ${creds}`;
  }
  return config;
});

export default api;
