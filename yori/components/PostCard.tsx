import { JobPost } from "@/lib/types";

export default function PostCard({ job }: { job: JobPost }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow mb-4">
      <h3 className="text-xl font-bold">{job.title}</h3>
      <p className="text-gray-600">{job.description}</p>

      <div className="flex justify-between mt-4 items-center">
        <span
          className={`px-3 py-1 rounded text-white ${
            job.status === "available" ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {job.status}
        </span>

        <a
          href={`tel:${job.phone}`}
          className="bg-pink-600 text-white px-4 py-2 rounded"
        >
          Call
        </a>
      </div>
    </div>
  );
}