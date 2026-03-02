"use client";

import { useAppStore } from "@/stores/useAppStore";
import Link from "next/link";

export default function ArtisanFeed() {
  const jobs = useAppStore((state) => state.jobs);

  if (jobs.length === 0)
    return (
      <div className="p-10 text-center text-gray-700">
        No supplier posts yet. Check back later!
      </div>
    );

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {jobs.map((job) => (
        <div key={job.id} className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h3 className="text-lg font-bold mb-2">{job.title}</h3>
          <p className="text-gray-600 mb-4">{job.description}</p>
          <p className={`mb-4 font-medium ${job.bookedBy ? "text-red-500" : "text-green-600"}`}>
            {job.bookedBy ? "Already Booked" : "Available"}
          </p>
          <Link
            href={`tel:+977123456789`} // Call button
            className="bg-primary text-white px-4 py-2 rounded hover:bg-orange-700 transition"
          >
            Contact Supplier
          </Link>
        </div>
      ))}
    </div>
  );
}