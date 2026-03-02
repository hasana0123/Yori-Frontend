"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/stores/useAppStore";

export default function LoginPage() {
  const router = useRouter();
  const login = useAppStore((state) => state.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(email, password);
    if (success) {
      setError("");
      router.push("/"); // For now redirect home
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-200">
      <div className="bg-white shadow-lg rounded-2xl p-10 w-96">
        <h2 className="text-black text-2xl font-bold mb-6 text-center text-primary">Login</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            className="p-3 text-gray-300 placeholder:text-gray-400  border rounded-lg focus:ring-2 focus:ring-black-400 outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="text-gray-300 placeholder:text-gray-400 p-3 border rounded-lg  ext-gray-400 p-3 border rounded-lg focus:ring-2  outline-none "
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button
            type="submit"
            className="bg-primary bg-blue-500  text-white p-3 rounded-lg hover:bg-orange-700 transition"
          >
            Login
          </button>
        </form>
        <p className="text-sm text-gray-00 mt-4 text-center">
          Don't have an account?{" "}
          <a href="/signup" className="text-primary font-medium hover:underline">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}