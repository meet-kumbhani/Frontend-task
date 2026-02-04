import axios from "axios";

// Base API configuration
const api = axios.create({
    baseURL: "http://127.0.0.1:5000",
    headers: {
        "Content-Type": "application/json",
    },
});

export const bookingService = {
    getAll: () => api.get("/api/bookings"),
    getServices: () => api.get("/api/services"),
    create: (bookingData) => api.post("/api/bookings", bookingData),
};

export default api;

