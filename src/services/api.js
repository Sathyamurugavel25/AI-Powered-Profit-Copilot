import axios from "axios";

// ════════════════════════════════════════
// Base Axios Instance
// ════════════════════════════════════════
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

// ════════════════════════════════════════
// Request Interceptor (JWT attach)
// ════════════════════════════════════════
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("pc_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ════════════════════════════════════════
// Response Interceptor (Auto logout 401)
// ════════════════════════════════════════
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("pc_token");
      localStorage.removeItem("pc_user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// ════════════════════════════════════════
// AUTH APIs
// ════════════════════════════════════════
export const authAPI = {
  login: (data) => API.post("/auth/login", data),
  register: (data) => API.post("/auth/register", data),
  getMe: () => API.get("/auth/me"),
  updateAlertSettings: (data) =>
    API.put("/auth/alert-settings", data),
};

// ════════════════════════════════════════
// PRODUCTS APIs
// ════════════════════════════════════════
export const productsAPI = {
  getAll: (params) => API.get("/products", { params }),
  getOne: (id) => API.get(`/products/${id}`),
  create: (data) => API.post("/products", data),
  update: (id, data) => API.put(`/products/${id}`, data),
  delete: (id) => API.delete(`/products/${id}`),
};

// ════════════════════════════════════════
// DASHBOARD APIs
// ════════════════════════════════════════
export const dashboardAPI = {
  getOverview: () => API.get("/dashboard/overview"),

  uploadCOGS: (formData) =>
    API.post("/upload/cogs", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
};

// ════════════════════════════════════════
// PRICING APIs
// ════════════════════════════════════════
export const pricingAPI = {
  simulate: (data) => API.post("/pricing/simulate", data),
};

// ════════════════════════════════════════
// AI COPILOT APIs (IMPORTANT FIX)
// ════════════════════════════════════════
export const aiAPI = {
  chat: (message) =>
    API.post("/ai/chat", { message }),

  getInsights: () => API.get("/ai/insights"),
};

// ════════════════════════════════════════
// ALERTS APIs
// ════════════════════════════════════════
export const alertsAPI = {
  getAll: () => API.get("/alerts"),
  markRead: (id) => API.put(`/alerts/${id}/read`),
  resolve: (id) => API.put(`/alerts/${id}/resolve`),
};

// ════════════════════════════════════════
// PLATFORM SYNC APIs
// ════════════════════════════════════════
export const amazonAPI = {
  connect: (data) => API.post("/amazon/connect", data),
  sync: () => API.post("/amazon/sync"),
};

export const shopifyAPI = {
  connect: (data) => API.post("/shopify/connect", data),
  sync: () => API.post("/shopify/sync"),
};

// ════════════════════════════════════════
// DATASET APIs
// ════════════════════════════════════════
export const datasetAPI = {
  getAll: () => API.get("/dataset"),
};

// ════════════════════════════════════════
// FILE UPLOAD
// ════════════════════════════════════════
export const uploadAPI = {
  cogsCSV: (file) => {
    const formData = new FormData();
    formData.append("file", file);

    return API.post("/upload/cogs", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
};

export default API;