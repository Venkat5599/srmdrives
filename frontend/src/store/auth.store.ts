import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Role } from "../types";
import api from "../lib/api";

interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  registrationNumber?: string;
  phone?: string;
  department?: string;
  year?: number;
  licenseNumber?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, role?: Role) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  setTokens: (token: string, refreshToken: string) => void;
  setUser: (user: User) => void;
  checkAuth: () => Promise<void>;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: Role;
  registrationNumber?: string;
  phone?: string;
  department?: string;
  year?: number;
  licenseNumber?: string;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string, role: Role = "student") => {
        set({ isLoading: true });
        try {
          const { data } = await api.post("/api/auth/login", { email, password }, {
            params: { role },
          });
          set({
            user: data.data?.user || data.user,
            token: data.data?.accessToken || data.accessToken,
            refreshToken: data.data?.refreshToken || data.refreshToken,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      register: async (data: RegisterData) => {
        set({ isLoading: true });
        try {
          const response = await api.post("/api/auth/register", data);
          const resData = response.data.data || response.data;
          set({
            user: resData.user,
            token: resData.accessToken,
            refreshToken: resData.refreshToken,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      logout: () => {
        set({
          user: null,
          token: null,
          refreshToken: null,
          isAuthenticated: false,
        });
        localStorage.removeItem("srm-drives-auth");
      },

      setTokens: (token: string, refreshToken: string) => {
        set({ token, refreshToken });
      },

      setUser: (user: User) => {
        set({ user });
      },

      checkAuth: async () => {
        const token = get().token;
        if (!token) return;
        try {
          const { data } = await api.get("/api/auth/me");
          const userData = data.data?.user || data.user;
          set({ user: userData, isAuthenticated: true });
        } catch {
          get().logout();
        }
      },
    }),
    {
      name: "srm-drives-auth",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);