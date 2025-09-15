"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditUserPage() {
  const { userId } = useParams();
  const router = useRouter();
  const [user, setUser] = useState<any>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUser() {
      const res = await fetch(`/api/users/${userId}`);
      const data = await res.json();
      setUser(data);
      setLoading(false);
    }
    fetchUser();
  }, [userId]);

  const handleSave = async () => {
    const res = await fetch(`/api/users/${userId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userName: user.userName,
        hearts: user.hearts,
        points: user.points,
      }),
    });

    if (res.ok) router.push("/admin/users");
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="max-w-md mx-auto mt-6 p-6 border rounded-md shadow-md">
      <h1 className="text-xl font-bold mb-4">Edit User</h1>

      <div className="mb-3">
        <label htmlFor="label1" className="block font-medium">
          Name
        </label>
        <input
          id="label1"
          type="text"
          value={user.userName}
          onChange={(e) => setUser({ ...user, userName: e.target.value })}
          className="w-full p-2 border rounded"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="label2" className="block font-medium">
          Hearts
        </label>
        <input
          id="label2"
          type="number"
          value={user.hearts}
          onChange={(e) =>
            setUser({ ...user, hearts: parseInt(e.target.value) })
          }
          className="w-full p-2 border rounded"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="label3" className="block font-medium">
          Points
        </label>
        <input
          id="label3"
          type="number"
          value={user.points}
          onChange={(e) =>
            setUser({ ...user, points: parseInt(e.target.value) })
          }
          className="w-full p-2 border rounded"
        />
      </div>

      <div className="flex justify-end gap-2 mt-4">
        <button
          onClick={() => router.push("/admin/users")}
          className="px-4 py-2 border rounded"
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Save
        </button>
      </div>
    </div>
  );
}
