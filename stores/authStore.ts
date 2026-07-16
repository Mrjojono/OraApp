import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface OfflineCache {
  lastSync: string | null;
  dataVersion: number;
}

interface AuthState {
  bankCustomerId: string | null;
  offlineCache: OfflineCache;
  setBankCustomerId: (id: string | null) => void;
  updateOfflineCache: () => void;
  clearAuth: () => void;
}

const INITIAL_OFFLINE_CACHE: OfflineCache = {
  lastSync: null,
  dataVersion: 1,
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      bankCustomerId: null,
      offlineCache: INITIAL_OFFLINE_CACHE,

      setBankCustomerId: (id) => set({ bankCustomerId: id }),

      updateOfflineCache: () =>
        set((state) => ({
          offlineCache: {
            ...state.offlineCache,
            lastSync: new Date().toISOString(),
          },
        })),

      clearAuth: () =>
        set({ bankCustomerId: null, offlineCache: INITIAL_OFFLINE_CACHE }),
    }),
    {
      name: "ora-auth",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
