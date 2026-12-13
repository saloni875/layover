import { create } from "zustand";
import api from "../api";
import {
    saveAuth,
    getToken,
    getUser,
    clearAuth,
} from "../utils/authStorage";

const savedToken = getToken();
const savedUser = getUser();

const useAuthStore = create((set) => ({
    user: savedUser,
    token: savedToken,
    isAuthenticated: !!savedToken && !!savedUser,
    loading: false,
    authChecked: false,
    error: null,

    // Verify saved session with backend
    checkAuth: async () => {
        const token = getToken();

        if (!token) {
            clearAuth();

            set({
                user: null,
                token: null,
                isAuthenticated: false,
                authChecked: true,
            });

            return;
        }

        try {
            const response = await api.get("/auth/profile");

            const user = response.data.user;

            saveAuth(token, user);

            set({
                user,
                token,
                isAuthenticated: true,
                authChecked: true,
                error: null,
            });

        } catch (error) {

            if (
                error.response?.status === 401 ||
                error.response?.status === 403
            ) {
                clearAuth();

                set({
                    user: null,
                    token: null,
                    isAuthenticated: false,
                    authChecked: true,
                    error: null,
                });

                return;
            }

            // Network/server error: don't destroy a potentially valid session.
            set({
                authChecked: true,
                error: "Unable to verify your session. Please try again.",
            });
        }
    },

    signup: async (userData) => {
        set({ loading: true, error: null });

        try {
            const response = await api.post("/auth/signup", userData);

            const { token, user } = response.data;

            saveAuth(token, user);

            set({
                user,
                token,
                isAuthenticated: true,
                loading: false,
                authChecked: true,
                error: null,
            });

            return response.data;

        } catch (error) {
            const message =
                error.response?.data?.message || "Signup failed";

            set({ loading: false, error: message });
            throw error;
        }
    },

    login: async (credentials) => {
        set({ loading: true, error: null });

        try {
            const response = await api.post("/auth/login", credentials);

            const { token, user } = response.data;

            saveAuth(token, user);

            set({
                user,
                token,
                isAuthenticated: true,
                loading: false,
                authChecked: true,
                error: null,
            });

            return response.data;

        } catch (error) {
            const message =
                error.response?.data?.message || "Login failed";

            set({ loading: false, error: message });
            throw error;
        }
    },

    logout: () => {
        clearAuth();

        set({
            user: null,
            token: null,
            isAuthenticated: false,
            authChecked: true,
            error: null,
        });
    },
}));

export default useAuthStore;