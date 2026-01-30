"use client";

import { useEffect, useState } from "react";
import { UserRole } from "@prisma/client";

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: { name: string } | null;
  isActive: boolean;
  createdAt: string;
}

export default function AllUsersList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<UserRole | "ALL">("ALL");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/users/all");
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to fetch users");
      }

      setUsers(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = filter === "ALL"
    ? users
    : users.filter((u) => u.role === filter);

  const getRoleBadgeColor = (role: UserRole) => {
    const colors: Record<UserRole, string> = {
      SUPER_ADMIN: "var(--error)",
      ADMIN: "var(--warning)",
      STUDENT: "var(--primary)",
      STAFF: "var(--info)",
      DEPARTMENT_HEAD: "var(--secondary)",
    };
    return colors[role];
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="text-center" style={{ color: 'var(--text-secondary)' }}>Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 rounded-lg" style={{ background: 'var(--error-light)', color: 'var(--error)' }}>
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex gap-2 overflow-x-auto pb-2">
        {["ALL", "SUPER_ADMIN", "ADMIN", "STUDENT", "STAFF", "DEPARTMENT_HEAD"].map((role) => (
          <button
            key={role}
            onClick={() => setFilter(role as any)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${filter === role ? "ring-2" : "hover:scale-[1.02]"
              }`}
            style={{
              background: filter === role ? 'var(--primary)' : 'var(--surface-light)',
              borderWidth: '1px',
              borderColor: filter === role ? 'var(--primary)' : 'var(--border)',
              color: 'var(--text-primary)',
            }}
          >
            {role.replace(/_/g, " ")} ({role === "ALL" ? users.length : users.filter(u => u.role === role).length})
          </button>
        ))}
      </div>

      <div className="rounded-lg border overflow-hidden" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead style={{ background: 'var(--surface-light)' }}>
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                  Joined
                </th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-opacity-50 transition-colors" style={{ background: 'transparent' }}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{user.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>{user.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full"
                      style={{
                        background: `${getRoleBadgeColor(user.role)}20`,
                        color: getRoleBadgeColor(user.role),
                      }}
                    >
                      {user.role.replace(/_/g, " ")}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {user.department?.name || "—"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className="text-sm"
                      style={{ color: user.isActive ? 'var(--success)' : 'var(--error)' }}
                    >
                      {user.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
