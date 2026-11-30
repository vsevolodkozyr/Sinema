"use client";

import { MainHero } from "@/components/feature/MainHero";
import { MoviesSection } from "@/components/feature/MoviesSection";
import { Container } from "@/components/layouts/Container";
import { useGetCards } from "@/src/hooks/useCards";

export default function Page() {
  const currentlyCinema = useGetCards(true);
  const currentlyInCinema = currentlyCinema.data;
  console.log(currentlyInCinema);
  
  const releaseCinema = useGetCards(false);
  const releaseInCinema = releaseCinema.data;
  return (
    <div>
      <MainHero />
      <Container>
        <div id="movies" className="flex flex-col gap-[100px] pt-10">
          <MoviesSection
            title="Currently in cinema"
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
