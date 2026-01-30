import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { redirect } from "next/navigation";
import AllUsersList from "@/components/admin/AllUsersList";

export default async function AllUsersPage() {
  const session = await getServerSession(authOptions);

  if (!session || session?.user?.role !== "SUPER_ADMIN") {
    redirect("/login");
  }

  return (
    <div className="min-h-screen p-8" style={{ background: 'var(--background)' }}>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8" style={{ color: 'var(--text-primary)' }}>
          All Users
        </h1>
        <AllUsersList />
      </div>
    </div>
  );
}
