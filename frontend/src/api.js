import axios from "axios";

const api = axios.create({
    baseURL: "https://event-management-portal-zigm.onrender.com"
});

export default api;
