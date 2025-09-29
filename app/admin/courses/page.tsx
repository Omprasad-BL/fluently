"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ConfirmDialog } from "@/components/confirm-dialog";
import Image from "next/image";

interface Course {
  id: number;
  title: string;
  imageSrc: string;
}

export default function AdminCoursesPage() {
  const router = useRouter();

  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true); // ⏳ track loading
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  async function fetchCourses() {
    try {
      const res = await fetch("/api/courses");
      const data = await res.json();
      setCourses(data);
    } catch (error) {
      console.error("Failed to fetch courses:", error);
    } finally {
      setLoading(false); //  stop loading after fetch
    }
  }

  async function deleteCourse(courseId: number) {
    const res = await fetch(`/api/courses/${courseId}`, { method: "DELETE" });
    if (res.ok) {
      setCourses((prev) => prev.filter((c) => c.id !== courseId));
    }
  }

  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold text-gray-800">
          Courses Management
        </h1>
        <button
          onClick={() => router.push("/admin/courses/new")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm"
        >
          + New Course
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border rounded-lg bg-white shadow-sm">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-700 text-left">
              <th className="px-4 py-3 border-b font-medium">Image</th>
              <th className="px-4 py-3 border-b font-medium">Title</th>
              <th className="px-4 py-3 border-b font-medium">ID</th>
              <th className="px-4 py-3 border-b font-medium text-center">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {/* Loader */}
            {loading && (
              <tr>
                <td
                  colSpan={4}
                  className="text-center py-6 text-gray-500 text-sm"
                >
                  Loading courses...
                </td>
              </tr>
            )}

            {/* Courses */}
            {!loading &&
              courses.map((course) => (
                <tr
                  key={course.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                
                  <td className="px-4 py-3 border-b align-middle">
                    <div className="w-10 h-10 relative">
                      <Image
                        src={course.imageSrc}
                        alt="course"
                        fill
                        className="rounded object-cover"
                      />
                    </div>
                  </td>

                  <td className="px-4 py-3 border-b align-middle font-medium text-gray-800">
                    {course.title}
                  </td>
                  <td className="px-4 py-3 border-b align-middle font-mono text-xs text-gray-500">
                    {course.id}
                  </td>
                  <td className="px-4 py-3 border-b align-middle">
                    <div className="flex justify-center gap-2">
                      <button
                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs"
                        onClick={() =>
                          router.push(`/admin/courses/${course.id}`)
                        }
                      >
                        Edit
                      </button>
                      <button
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs"
                        onClick={() => {
                          setSelectedCourse(course);
                          setIsDialogOpen(true);
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

            {/* No courses */}
            {!loading && courses.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="text-center py-6 text-gray-500 text-sm"
                >
                  No courses available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Confirm Delete Dialog */}
      <ConfirmDialog
        isOpen={isDialogOpen}
        title="Confirm Delete"
        message={`Are you sure you want to delete "${selectedCourse?.title}"?`}
        onCancel={() => setIsDialogOpen(false)}
        onConfirm={() => {
          if (selectedCourse) deleteCourse(selectedCourse.id);
          setIsDialogOpen(false);
        }}
      />
    </div>
  );
}
