import axios from "axios";

const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
        "Content-Type": "application/json"
    }
});

// Attach JWT token to requests that require authentication
api.interceptors.request.use((config) => {
    const isAuthRequest =
        config.url?.includes("/auth/login") ||
        config.url?.includes("/auth/register");

    if (isAuthRequest) {
        if (typeof config.headers?.delete === "function") {
            config.headers.delete("Authorization");
        } else if (config.headers) {
            delete config.headers.Authorization;
        }
    } else {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }

    return config;
});

// Handle network and server errors consistently
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (!error.response) {
            if (
                error.code === "ECONNABORTED" ||
                error.message?.includes("timeout")
            ) {
                error.message =
                    "Request timed out. The server may be slow or unreachable.";
            } else {
                error.message =
                    "Network error. Please check your connection and try again.";
            }

            error.isNetworkError = true;
        }

        return Promise.reject(error);
    }
);