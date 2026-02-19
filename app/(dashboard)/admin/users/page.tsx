import { Role } from "@prisma/client";
import { prisma } from "@/lib/prisma";

async function toggleRole(userId: string, role: Role) {
  "use server";

  await prisma.user.update({ where: { id: userId }, data: { role } });
}

export default async function AdminUsersPage() {
  const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Manage Users</h1>
      <div className="rounded-xl border border-brand-100 bg-white">
        {users.map((user) => (
          <div key={user.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-100 p-4 last:border-0">
            <div>
              <p className="font-semibold">{user.name || "Unnamed User"}</p>
              <p className="text-sm text-brand-700">{user.email}</p>
            </div>
            <form action={toggleRole.bind(null, user.id, user.role === Role.ADMIN ? Role.CLIENT : Role.ADMIN)}>
              <button className="rounded-md border border-brand-200 px-3 py-2 text-sm font-semibold text-brand-700">
                Set {user.role === Role.ADMIN ? "CLIENT" : "ADMIN"}
              </button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
