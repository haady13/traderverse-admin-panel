import { StorageKeys } from "@/helpers/enum";
import type { AxiosResponse } from "axios";
import axios from "axios";

export interface AuthResponse {
  success: boolean;
  data: {
    access_token?: string;
    user?: any;
  };
  message?: string;
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(StorageKeys.token);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(StorageKeys.token);
      // localStorage.removeItem(StorageKeys.user);
      window.location.href = "/login"; // redirect login
    }
    return Promise.reject(error);
  }
);


export const loginFn = async (
  email: string,
  password: string
): Promise<AuthResponse> => {
  try {
    const response: AxiosResponse<AuthResponse> = await api.post(
      "/auth/login",
      { email, password }
    );

    const { success, data } = response.data;

    if (success && data?.access_token) {
      localStorage.setItem(StorageKeys.token, data.access_token);
      localStorage.setItem(StorageKeys.user, JSON.stringify(data.user));
    }

    return response.data;
  } catch (error: any) {
    console.error("Login API Error:", error.message);
    throw error;
  }
};

export const craeteUserFn = async (
  name: string,
  email: string,
  password: string,
  img_url: string
): Promise<any> => {
  try {
    const response = await api.post("/users/user-create-by-admin", {
      name,
      email,
      password,
      img_url,
    });
    return response.data;
  } catch (error: any) {
    console.error("Register API Error:", error.message);
    throw error;
  }
};

export const logoutFn = () => {
  localStorage.removeItem(StorageKeys.token);
  localStorage.removeItem(StorageKeys.user);
};

export const getAllUserFn = async (): Promise<any> => {
  try {
    const response: AxiosResponse<any> = await api.get("/users/users"); 
    return response.data;
  } catch (error: any) {
    console.error("Get User API Error:", error.message);
    throw error;
  }
};


export default api;
