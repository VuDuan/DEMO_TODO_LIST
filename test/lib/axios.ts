import axios from "axios";
import { config } from "process";

const axiosInstance = axios.create({
    baseURL: "http://54.95.11.122:8000/",
});
axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config;
})

export default axiosInstance;