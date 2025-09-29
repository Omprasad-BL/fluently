"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

interface Report {
  id: number;
  title: string;
  description: string;
  status: string;
  userId: string;
  userName?: string;
}

export default function AdminReportsPage() {
  const router = useRouter();
  const [reports, setReports] = useState<Report[]>([]);

  async function fetchReports() {
    const res = await fetch("/api/reports");
    const data = await res.json();
    setReports(data);
      console.log(res);

  }

  useEffect(() => {
    fetchReports();
  }, []);
  
  
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Reports Management</h1>
      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full min-w-[800px] text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">ID</th>
              <th className="p-2 border">Title</th>
              <th className="p-2 border">Description</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">User</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => (
              <tr key={r.id} 
              // className="hover:bg-gray-50" 
              
               className={cn(
              "hover:bg-gray-50",
                r.status === "resolved" && "bg-green-100",
                r.status==="pending" && "bg-orange-200"
              )}
            >
                <td className="p-2 border">{r.id}</td>
                <td className="p-2 border">{r.title}</td>
                <td className="p-2 border truncate max-w-[250px]">{r.description}</td>
                <td className="p-2 border">
                    {r.status}
                </td>
                <td className="p-2 border">{r.userName || r.userId}</td>
                <td className="p-2 border flex gap-2">
                  <button
                    className="bg-blue-500 text-white px-2 py-1 rounded text-xs"
                    onClick={() => router.push(`/admin/reports/${r.id}`)}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-red-500 text-white px-2 py-1 rounded text-xs"
                    onClick={async () => {
                      if (!confirm("Are you sure you want to delete this report?")) return;
                      await fetch(`/api/reports/${r.id}`, { method: "DELETE" });
                      fetchReports();
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
