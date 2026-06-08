import apiClient from "./api";
import { AUTH_TOKEN_STORAGE_KEY } from "../core/constants/auth.storage";

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  status: string;
  data: {
    token: string;
    user: {
      id: number;
      email: string;
      nombre: string;
      rol: string;
    };
  };
}

export const authService = {
  login: async (credentials: LoginCredentials) => {
    const response = await apiClient.post<AuthResponse>("/auth/login", credentials);
    if (response.data.data.token) {
      localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, response.data.data.token);
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
  },

  getToken: () => {
    return localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
  },

  isAuthenticated: () => {
    return !!localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
  },
};
