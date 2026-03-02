"use client";

import { useAppStore } from "@/stores/useAppStore";
import Link from "next/link";

export default function Home() {
  const user = useAppStore((state) => state.user);

  // If user is logged in, show role-based dashboard links
  if (user) {
    if (user.role === "artisan") {
      return (
        <div className="p-10 text-center">
          <h1 className="text-3xl font-bold text-primary mb-6">
            Welcome, {user.name} (Artisan)
          </h1>
          <div className="flex justify-center gap-4">
            <Link
              href="/artisan/feed"
              className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition"
            >
              Feed
            </Link>
            <Link
              href="/artisan/marketplace"
              className="bg-secondary text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition"
            >
              Marketplace
            </Link>
          </div>
        </div>
      );
    }

    if (user.role === "supplier") {
      return (
        <div className="p-10 text-center">
          <h1 className="text-3xl font-bold text-primary mb-6">
            Welcome, {user.name} (Supplier)
          </h1>
          <div className="flex justify-center gap-4">
            <Link
              href="/supplier/post-job"
              className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition"
            >
              Post Job
            </Link>
            <Link
              href="/supplier/my-jobs"
              className="bg-secondary text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition"
            >
              My Jobs
            </Link>
          </div>
        </div>
      );
    }

    if (user.role === "customer") {
      return (
        <div className="p-10 text-center">
          <h1 className="text-3xl font-bold text-primary mb-6">
            Welcome, {user.name} (Customer)
          </h1>
          <Link
            href="/customer/marketplace"
            className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition"
          >
            Go to Marketplace
          </Link>
        </div>
      );
    }
  }

  // Default homepage for not logged-in users
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-6">
      <h1 className="text-5xl font-bold text-primary mb-6">
        Welcome to Nepal Artisan Hub
      </h1>
      <p className="text-gray-700 mb-8 max-w-xl">
        Connect talented women artisans with suppliers for bulk orders and showcase their handmade products in our digital marketplace.
      </p>

      <div className="flex flex-wrap gap-4 justify-center">
        <Link
          href="/(auth)/signup"
          className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-orange-700 transition"
        >
          Get Started
        </Link>
        <Link
          href="/(auth)/login"
          className="bg-secondary text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition"
        >
          Login
        </Link>
      </div>
    </div>
  );
}