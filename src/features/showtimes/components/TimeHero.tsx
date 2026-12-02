import { Container } from "@/src/components/layouts/Container";
import { Hero } from "@/src/components/layouts/Hero";
import { Duration } from "@/src/components/ui/Duration";
import { PGRating } from "@/src/features/movies";
import { Rating } from "@/src/components/ui/Rating";
import { Button } from "@/src/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";

export function TimeHero() {
  return (
    <Hero
      dark
      backImageSrc="https://img.youtube.com/vi/22w7z_lT6YM/maxresdefault.jpg"
    >
      <Container className="h-fit pb-8 md:pb-12 pt-4">
        <div className="grid grid-cols-[clamp(100px,22vw,220px)_1fr] gap-4 sm:gap-6 md:gap-8 items-start">
          <div className="aspect-[2/3] w-full self-end overflow-hidden rounded-lg bg-neutral-900 border border-neutral-800 ">
            <img
              className="size-full object-cover"
              src="/images/movie.jpg"
              alt="Movie poster"
            />
          </div>

          <div className="flex flex-col gap-3 min-w-0 self-end">
            <h3 className="typo-display-m text-[clamp(22px,4vw,36px)] font-bold font-manrope leading-tight truncate">
              F1 The Movie
            </h3>
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-neutral-400">
              <Duration
                duration={9300}
                className="sm:text-[16px] md:text-[18px] lg:text-[20px]"
              />
              <span className="text-neutral-500 font-bold select-none">|</span>
              <PGRating className="sm:text-[16px]">PG</PGRating>
              <span className="text-neutral-500 font-bold select-none">|</span>
              <Rating
                rating={7.9}
                className="sm:text-[16px] md:text-[18px] lg:text-[20px] text-primary-100"
              />
            </div>

            <p className="typo-body-s text-neutral-200 line-clamp-3 md:line-clamp-4 max-w-2xl font-manrope text-[clamp(0.875rem,0.804rem+0.357vw,1.125rem)]">
              Dubbed “the greatest that never was,” Sonny Hayes (Brad Pitt) was
              FORMULA 1’s most promising phenom of the 1990s until an accident
              on the track nearly ended his career. Thirty years later, he’s a
              nomadic racer-for-hire when he’s approached by his former teammate
              Ruben Cervantes (Javier Bardem), owner of a struggling F...
            </p>

            <Link
              href="/movies/f1-the-movie"
              className="text-secondary-600 hover:text-secondary-500 hover:underline typo-body-s font-medium w-fit"
            >
              More Details
            </Link>

            <div className="pt-1">
              <Button
                variant="outline"
                size="default"
                iconLeft={Plus}
                className="md:h-[48px] md:px-6 md:typo-button-xl md:[&_svg]:size-[24px] tracking-normal w-fit"
              >
                add to my list
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Hero>
  );
}
