"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ConfirmDialog } from "@/components/confirm-dialog";
import Image from "next/image";

interface User {
  userId: string;
  userName: string;
  userImageSrc: string;
  hearts: number;
  points: number;
  activeCourseId?: number;
  stripeSubscriptionId?: string; // prime indicator
}

export default function AdminUsersPage() {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  async function fetchUsers() {
    const res = await fetch("/api/users");
    const data = await res.json();
    setUsers(data);
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDeleteClick = (userId: string) => {
    setSelectedUserId(userId);
    setConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedUserId) return;

    try {
      const res = await fetch(`/api/users/${selectedUserId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        // refresh users
        setUsers(users.filter((u) => u.userId !== selectedUserId));
      } else {
        console.error("Failed to delete user");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setConfirmOpen(false);
      setSelectedUserId(null);
    }
  };

  const handleCancelDelete = () => {
    setConfirmOpen(false);
    setSelectedUserId(null);
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Users Management</h1>

      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full min-w-[800px] text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Avatar</th>
              <th className="p-2 border">Name</th>
              <th className="p-2 border">User ID</th>
              <th className="p-2 border">Hearts</th>
              <th className="p-2 border">Points</th>
              <th className="p-2 border">Prime</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.userId} className="hover:bg-gray-50">
                <td className="p-2 border">
                  <Image
                    src={u.userImageSrc}
                    alt="avatar"
                    className="rounded-full"
                    height={40}
                    width={40}
                  />
                </td>
                <td className="p-2 border">{u.userName}</td>
                <td className="p-2 border">{u.userId}</td>
                <td className="p-2 border">{u.hearts}</td>
                <td className="p-2 border">{u.points}</td>
                <td className="p-2 border">
                  {u.stripeSubscriptionId ? (
                    <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs">
                      Prime
                    </span>
                  ) : (
                    <span className="bg-gray-100 text-gray-500 px-2 py-1 rounded-full text-xs">
                      Normal
                    </span>
                  )}
                </td>
                <td className="p-2 border flex gap-2">
                  <button
                    className="bg-blue-500 text-white px-2 py-1 rounded text-xs"
                    onClick={() => router.push(`/admin/users/${u.userId}`)}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-red-500 text-white px-2 py-1 rounded text-xs"
                    onClick={() => handleDeleteClick(u.userId)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Confirm Delete Dialog */}
      <ConfirmDialog
        isOpen={confirmOpen}
        title="Confirm Delete"
        message="Are you sure you want to delete this user?"
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}
