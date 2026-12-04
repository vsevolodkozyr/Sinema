import { MovieForm } from "@/features/movies/components/MovieForm";
import { requireSession } from "@/server/modules/auth";

export default async function page() {
  const session = await requireSession();

  const user = session.user;

  return (
    <div>
      Welcome to admin control panel 2222, {user.name}
      <MovieForm />
    </div>
  );
}
