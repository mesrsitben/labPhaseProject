import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useUserStore = create(
    persist(
        (set) => ({
            user: null,
            setUser: (data) => set((state) => ({ user: { ...state.user, ...data } })),
            logout: () => set({ user: null }),
        }),
        {
            name: "user-storage", // key in localStorage
        }
    )
);