
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const userStore = create(
    persist(
        (set) => ({
            userData:
            {
                name: "s'authentifier",
                email: "",
                password: ""
            },
            setField: (field, value) =>
                set((state) => ({
                    userData: { ...state.userData, [field]: value },
                })),
            resetUser: () => set({ userData: { name: "", email: "", password: "" } }),
        }),
        { name: "form-storage" } // key in localStorage
    )
);
