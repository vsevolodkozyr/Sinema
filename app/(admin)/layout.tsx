import { requireAdmin } from "@/server/modules/auth";

export default async function layout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();

  return (
    <div>
      <header>Seva Admin</header>
      {children}
    </div>
  );
}
