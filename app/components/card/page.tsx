import { MovieCard } from "@/components/feature/MovieCard";
import type { IMovieCard } from "@/src/server/modules/movies";

const movie: IMovieCard = {
  id: 1,
  title: "How to Train Your Dragon",
  posterUrl: "/images/cards/1.jpg",
  trailerUrl: null,
  duration: 98,
  releaseDate: "2010-03-26",
  ageRating: "PG",
  genres: ["Adventure", "Animation"],
};

export default function Page() {
  return (
    <main className="mx-auto grid min-h-dvh max-w-xl grid-cols-2 items-start gap-5 p-6">
      <MovieCard movie={movie} collection="now-playing" />
      <MovieCard
        movie={{
          ...movie,
          title: "Upcoming preview",
          posterUrl: null,
          releaseDate: "2030-03-26",
        }}
        collection="coming-soon"
      />
    </main>
  );
}
