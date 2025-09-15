"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

interface Report {
  id: number;
  title: string;
  description: string;
  status: string;
}

export default function EditReportPage() {
  const router = useRouter();
  const params = useParams();
  const reportId = params.reportId as string;

  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // ✅ Fetch report by ID
  useEffect(() => {
    async function fetchReport() {
      try {
        const res = await fetch(`/api/reports/${reportId}`);
        if (!res.ok) throw new Error("Failed to fetch report");
        const data = await res.json();
        setReport(data);
      } catch (error) {
        console.error("[REPORT_FETCH]", error);
      } finally {
        setLoading(false);
      }
    }

    if (reportId) fetchReport();
  }, [reportId]);

  // ✅ Save updates
  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!report) return;

    setSaving(true);
    try {
      const res = await fetch(`/api/reports/${reportId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: report.title,
          description: report.description,
          status: report.status,
        }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || "Failed to update report");
      }

      router.push("/admin/reports");
    } catch (error) {
      console.error("[REPORT_UPDATE]", error);
      alert("Failed to save report");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="p-4">Loading report...</p>;
  if (!report) return <p className="p-4 text-red-500">Report not found.</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Edit Report</h1>
      <form onSubmit={handleSave} className="space-y-4">
        {/* Title */}
        <div>
          <label htmlFor="label1" className="block font-medium mb-1">Title</label>
          <input id="label1"
            type="text"
            value={report.title}
            onChange={(e) => setReport({ ...report, title: e.target.value })}
            className="w-full border rounded p-2"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label htmlFor="label2" className="block font-medium mb-1">Description</label>
          <textarea id="label2"
            value={report.description}
            onChange={(e) =>
              setReport({ ...report, description: e.target.value })
            }
            className="w-full border rounded p-2"
            rows={4}
            required
          />
        </div>

        {/* Status */}
        <div>
          <label htmlFor="label3" className="block font-medium mb-1">Status</label>
          <select id="label3"
            value={report.status}
            onChange={(e) => setReport({ ...report, status: e.target.value })}
            className="w-full border rounded p-2"
          >
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <button
            type="button"
            className="px-4 py-2 border rounded"
            onClick={() => router.push("/admin/reports")}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
