"use client";

import Link from "next/link";
import { useAppStore } from "@/stores/useAppStore";

export default function Navbar() {
  const user = useAppStore((state) => state.user);
  const logout = useAppStore((state) => state.logout);

  return (
    <nav className="bg-gray-900 shadow-md px-6 py-4 flex justify-between items-center">
      <Link href="/" className="text-xl font-bold text-primary">
        Nepal Artisan Hub
      </Link>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span className="text-gray-700 font-medium">{user.name}</span>
            <button
              onClick={() => logout()}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              href="/login"
              className="bg-primary text-white px-3 py-1 rounded hover:bg-orange-700 transition"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="bg-secondary text-white-700 px-3 py-1 rounded hover:bg-blue-500 transition"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}