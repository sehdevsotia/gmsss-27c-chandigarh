import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  isAdmin: boolean;
  login: (isAdmin: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAdmin: false,
      login: (isAdmin: boolean) => set({ isAdmin }),
      logout: () => set({ isAdmin: false }),
    }),
    {
      name: "school-admin-auth",
    },
  ),
);
