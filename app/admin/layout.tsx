import { requireAdmin } from "@/server/modules/auth";
import { redirect } from "next/navigation";

export default async function layout({
  children,
}: {
  children: React.ReactNode;
}) {
  try {
    await requireAdmin();
  } catch {
    redirect("/");
  }

  return (
    <div>
      <header>Seva Admin</header>
      {children}
    </div>
  );
}
