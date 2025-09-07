import axios from "axios";

const api = axios.create({
  baseURL: "https://expense-tracker-app-l5n3.onrender.com/api",
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // get JWT token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`; // attach to header
    }
    return config;
  },
  (error) => Promise.reject(error)
);

//Response Interceptors
api.interceptors.response.use(
  (response) =>{ 
    return response
  },
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized → maybe token expired
      console.log("Session expired. Logging out...");
      localStorage.removeItem("token");
      window.location.href = "/"; // redirect
    }
    return Promise.reject(error);
  }
);


export default api;
