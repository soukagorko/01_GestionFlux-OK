// // src/api/axios.js
// import axios from "axios";

// const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8085/api";

// const axiosInstance = axios.create({
//   baseURL: API_URL,
// });

// /* ================= REQUEST INTERCEPTOR ================= */
// axiosInstance.interceptors.request.use(
//   (config) => {
//     const token = sessionStorage.getItem("token"); // 🔥 CORRECTION ICI
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// /* ================= RESPONSE INTERCEPTOR ================= */
// axiosInstance.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     const status = error.response?.status;

//     if (status === 401) {
//       sessionStorage.clear();
//       window.location.href = "/login";
//     }

//     if (status === 403) {
//       window.location.href = "/forbidden";
//     }

//     return Promise.reject(error);
//   }
// );

// export default axiosInstance;

// ################################   ################################
import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8085/api";

const axiosInstance = axios.create({
  baseURL: API_URL,
});

/* ================= REQUEST INTERCEPTOR ================= */
axiosInstance.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("accessToken"); // ✅ CORRIGÉ
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/* ================= RESPONSE INTERCEPTOR ================= */
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      sessionStorage.clear();
      window.location.href = "/login";
    }

    if (status === 403) {
      window.location.href = "/forbidden";
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;

