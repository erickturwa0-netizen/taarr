import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User, Notification } from "@/types";

interface AppState {
  user: User | null;
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;
  miningActive: boolean;
  currentBalance: number;
  setUser: (user: User | null) => void;
  setNotifications: (notifications: Notification[]) => void;
  addNotification: (notification: Notification) => void;
  markAsRead: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setMiningActive: (active: boolean) => void;
  setCurrentBalance: (balance: number) => void;
  logout: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      notifications: [],
      unreadCount: 0,
      isLoading: false,
      miningActive: false,
      currentBalance: 0,
      setUser: (user) => set({ user }),
      setNotifications: (notifications) =>
        set({
          notifications,
          unreadCount: notifications.filter((n) => !n.read).length,
        }),
      addNotification: (notification) =>
        set((state) => ({
          notifications: [notification, ...state.notifications],
          unreadCount: state.unreadCount + 1,
        })),
      markAsRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
          unreadCount: Math.max(0, state.unreadCount - 1),
        })),
      setLoading: (loading) => set({ isLoading: loading }),
      setMiningActive: (active) => set({ miningActive: active }),
      setCurrentBalance: (balance) => set({ currentBalance: balance }),
      logout: () =>
        set({
          user: null,
          notifications: [],
          unreadCount: 0,
          miningActive: false,
          currentBalance: 0,
        }),
    }),
    {
      name: "tanzamine-storage",
      partialize: (state) => ({ user: state.user }),
    }
  )
);
