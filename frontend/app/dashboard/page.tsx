import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen p-8" style={{ background: 'var(--background)' }}>
      <div className="max-w-4xl mx-auto">
        <div className="rounded-lg border p-6 mb-6" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
          <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
            Welcome, {session.user?.name || 'User'}
          </h1>
          <p className="text-lg mb-4" style={{ color: 'var(--text-secondary)' }}>
            Role: <span className="font-semibold" style={{ color: 'var(--primary)' }}>
              {session.user?.role?.replace(/_/g, " ") || 'USER'}
            </span>
          </p>
          <p style={{ color: 'var(--text-secondary)' }}>
            Email: {session.user?.email}
          </p>
        </div>

        {session.user.role === "SUPER_ADMIN" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/admin/users"
              className="block p-6 rounded-lg border transition-all hover:scale-[1.02]"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                Search Users
              </h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Search for users by email and manage their roles
              </p>
            </Link>

            <Link
              href="/admin/all-users"
              className="block p-6 rounded-lg border transition-all hover:scale-[1.02]"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                All Users
              </h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                View all users with their roles and details
              </p>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
