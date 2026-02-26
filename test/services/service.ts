import { CreateUser, LoginUser } from "@/types/user";
import axiosInstance from "@/lib/axios";

export const registerUser = async (data: CreateUser) => {
    axiosInstance.interceptors.request.use((config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    });

};
export const loginUser = async (data: LoginUser) => {
    return axiosInstance.post("/auth/login", data);
};
