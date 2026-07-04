import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import { adminLogout } from "@/lib/admin-actions";
import AdminNav from "@/components/admin/AdminNav";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!(await isAdmin())) redirect("/admin/login");

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-10 md:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="eyebrow text-ink/50">[ The back room ]</p>
          <h1 className="display mt-2 text-4xl md:text-5xl">Admin</h1>
        </div>
        <form action={adminLogout}>
          <button
            type="submit"
            className="rounded-full border border-ink/20 px-5 py-2.5 text-[13px] font-medium text-ink/70 transition-colors hover:border-ink hover:text-ink"
          >
            Leave quietly →
          </button>
        </form>
      </div>

      <AdminNav />

      <div className="mt-8">{children}</div>
    </div>
  );
}
