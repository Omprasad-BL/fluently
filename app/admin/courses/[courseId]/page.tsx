"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";

interface Course {
  id: number;
  title: string;
  imageSrc: string;
}

export default function EditCoursePage() {
  const router = useRouter();
  const params = useParams();
  const courseId = params.courseId as string;

  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function fetchCourse() {
      try {
        const res = await fetch(`/api/courses/${courseId}`);
        if (!res.ok) throw new Error("Failed to fetch course");
        const data = await res.json();
        setCourse(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    if (courseId) fetchCourse();
  }, [courseId]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!course) return;

    setSaving(true);
    try {
      const res = await fetch(`/api/courses/${courseId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(course),
      });

      if (!res.ok) throw new Error("Failed to update course");

      router.push("/admin/courses"); // redirect back
    } catch (error) {
      console.error(error);
      alert("Failed to save changes.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="p-4">Loading course...</p>;
  if (!course) return <p className="p-4 text-red-500">Course not found.</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Edit Course</h1>
      <form onSubmit={handleSave} className="space-y-4">
        {/* Title */}
        <div>
          <label htmlFor="title" className="block font-medium">Title</label>
          <input
            id="title"
            type="text"
            value={course.title}
            onChange={(e) => setCourse({ ...course, title: e.target.value })}
            className="w-full border rounded p-2"
            required
          />
        </div>

        {/* Image URL */}
        <div>
          <label htmlFor="imageSrc" className="block font-medium">Image URL</label>
          <input
            id="imageSrc"
            type="text"
            value={course.imageSrc}
            onChange={(e) => setCourse({ ...course, imageSrc: e.target.value })}
            className="w-full border rounded p-2"
            required
          />
          {course.imageSrc && (
            <Image
              src={course.imageSrc}
              alt="Preview"
              height={32}
              width={32}
              className="mt-2 object-cover rounded"
            />
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <button
            type="button"
            className="px-4 py-2 border rounded"
            onClick={() => router.push("/admin/courses")}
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
