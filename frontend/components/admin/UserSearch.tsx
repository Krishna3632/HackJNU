"use client";

import { useState } from "react";
import { UserRole } from "@prisma/client";

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: { name: string } | null;
  isActive: boolean;
}

export default function UserSearch() {
  const [email, setEmail] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);

  const searchUser = async () => {
    if (!email.trim()) return;

    setLoading(true);
    setError("");
    setUser(null);

    try {
      const res = await fetch(`/api/admin/users/search?email=${encodeURIComponent(email)}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to fetch user");
      }

      setUser(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateUserRole = async (newRole: UserRole) => {
    if (!user) return;

    setUpdating(true);
    setError("");

    try {
      const res = await fetch("/api/admin/users/update-role", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, role: newRole }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to update role");
      }

      setUser(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-lg border p-6" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
        <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
          Search User
        </h2>

        <div className="flex gap-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter user email"
            className="flex-1 px-4 py-3 rounded-lg outline-none"
            style={{
              background: 'var(--input-bg)',
              borderWidth: '1px',
              borderColor: 'var(--input-border)',
              color: 'var(--text-primary)',
            }}
            onKeyPress={(e) => e.key === "Enter" && searchUser()}
          />
          <button
            onClick={searchUser}
            disabled={loading}
            className="px-6 py-3 rounded-lg font-medium transition-all hover:scale-[1.02] disabled:opacity-50"
            style={{
              background: 'var(--btn-primary-bg)',
              color: 'var(--btn-primary-text)',
            }}
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </div>

        {error && (
          <div className="mt-4 p-3 rounded-lg text-sm" style={{ background: 'var(--error-light)', color: 'var(--error)' }}>
            {error}
          </div>
        )}
      </div>

      {user && (
        <div className="rounded-lg border p-6" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
          <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
            User Details
          </h3>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm" style={{ color: 'var(--text-secondary)' }}>Name</label>
                <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{user.name}</p>
              </div>
              <div>
                <label className="text-sm" style={{ color: 'var(--text-secondary)' }}>Email</label>
                <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{user.email}</p>
              </div>
              <div>
                <label className="text-sm" style={{ color: 'var(--text-secondary)' }}>Department</label>
                <p className="font-medium" style={{ color: 'var(--text-primary)' }}>
                  {user.department?.name || "No department"}
                </p>
              </div>
              <div>
                <label className="text-sm" style={{ color: 'var(--text-secondary)' }}>Status</label>
                <p className="font-medium" style={{ color: user.isActive ? 'var(--success)' : 'var(--error)' }}>
                  {user.isActive ? "Active" : "Inactive"}
                </p>
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>
                Change Role
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {["SUPER_ADMIN", "ADMIN", "STUDENT", "STAFF", "DEPARTMENT_HEAD"].map((role) => (
                  <button
                    key={role}
                    onClick={() => updateUserRole(role as UserRole)}
                    disabled={updating || user.role === role}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${user.role === role ? "ring-2" : "hover:scale-[1.02]"
                      } disabled:opacity-50`}
                    style={{
                      background: user.role === role ? 'var(--primary)' : 'var(--surface-light)',
                      borderWidth: '1px',
                      borderColor: user.role === role ? 'var(--primary)' : 'var(--border)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {role.replace(/_/g, " ")}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
