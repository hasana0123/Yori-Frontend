"use client";
import { create } from "zustand";
import { User, Role, JobPost, Product } from "@/lib/types";
import { dummyJobs,dummyProducts } from "@/lib/mockData";

interface AppState {
  user: User | null;
  users: (User & { password: string })[];
  jobs: JobPost[];
  products: Product[];

  login: (email: string, password: string) => boolean;
  signup: (
    name: string,
    email: string,
    role: Role,
    password: string
  ) => boolean;
  logout: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  user: null,
  users: [
    { id: "1", name: "Artisan Demo", email: "artisan@demo.com", role: "artisan", password: "1234" },
    { id: "2", name: "Supplier Demo", email: "supplier@demo.com", role: "supplier", password: "1234" },
    { id: "3", name: "Customer Demo", email: "customer@demo.com", role: "customer", password: "1234" },
  ],
  jobs: dummyJobs,
  products: dummyProducts,
  login: (email, password) => {
    const user = get().users.find(u => u.email === email && u.password === password);
    if (user) {
      const { password: _, ...safeUser } = user;
      set({ user: safeUser });
      return true;
    }
    return false;
  },
  signup: (name, email, role, password) => {
    const exists = get().users.find(u => u.email === email);
    if (exists) return false;
    const newUser = { id: Date.now().toString(), name, email, role, password };
    set((state) => ({
      users: [...state.users, newUser],
      user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role }
    }));
    return true;
  },
  logout: () => set({ user: null }),
}));