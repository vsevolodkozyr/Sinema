"use client";

import { MainHero } from "@/components/MainHero";
import { MoviesSection } from "@/features/movies/components/MoviesSection";
import { Container } from "@/components/layouts/Container";
import { useGetCards } from "@/features/movies/hooks/useCards";

export default function Page() {
  const currentlyCinema = useGetCards(true);
  const currentlyInCinema = currentlyCinema.data;

  const releaseCinema = useGetCards(false);
  const releaseInCinema = releaseCinema.data;
  return (
    <div>
      <MainHero />
      <Container>
        <div id="movies" className="flex flex-col gap-[100px] pt-10">
          <MoviesSection
            title="Currently in cinemaaaaaaa"
            description="Discover the latest movies now playing in cinemas — Book your
            tickets today!"
            movies={currentlyInCinema}
            state={currentlyCinema}
          />
          <MoviesSection
            title="Soon upcoming!"
            description="Nearly release soon!"
            movies={releaseInCinema}
            state={releaseCinema}
          />
        </div>
      </Container>
    </div>
  );
}
