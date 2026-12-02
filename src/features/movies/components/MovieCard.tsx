import { IMovieCard } from "@/src/server/modules/movies";
import { Duration } from "../../../components/ui/Duration";
import { PGRating } from "./PGRating";
import { Rating } from "../../../components/ui/Rating";
import { Button } from "../../../components/ui/button";
import { cn } from "@/src/lib/utils";
import Link from "next/link";
import { useTrailerModal } from "@/src/features/trailers/store/useTrailerModal";
import { useCallback, useMemo } from "react";
import { getDate } from "@/src/lib/date";
import { getTrailerIdFromUrl } from "../../trailers/lib/getTrailerIdFromUrl";

export function MovieCard({
  id,
  posterUrl,
  trailerUrl,
  title,
  duration,
  ageRating,
  releaseDate,
  genres,
}: IMovieCard) {
  const released = getDate(releaseDate) <= getDate();

  const onOpen = useTrailerModal((state) => state.openTrailer);
  const trailerId = getTrailerIdFromUrl(trailerUrl);

  const fallbackImage = "/images/movie_poster.webp";

  const moviePageUrl = `/movies/${id}`;

  return (
    <div className="group/card border border-neutral-800 rounded-sm p-1 w-full select-none">
      <Link
        href={moviePageUrl}
        className="w-full aspect-217/316 rounded-sm overflow-hidden relative block"
      >
        <object
          data={posterUrl}
          className="size-full object-cover rounded-sm group-hover/card:scale-[1.03] transition-transform duration-300"
          aria-description={`${title} poster`}
        >
          <img
            className="size-full object-cover"
            alt={`${title} poster`}
            src={fallbackImage}
          />
        </object>
      </Link>

      <div className="px-2 mt-[10px] pb-[6px] flex flex-col relative">
        <div className="h-[60px] md:h-[64px] transition-opacity duration-200 group-hover/card:opacity-0 group-focus-within/card:opacity-0 opacity-100 flex flex-col gap-2 md:gap-1 py-0.5">
          <div className={"flex justify-between gap-[10px] items-start"}>
            <div className="truncate">
              <Link href={moviePageUrl} className="hover:underline mb-px">
                <h6 className="truncate typo-body-s font-bold! md:typo-body-m">
                  {title}
                </h6>
              </Link>
              <Genres genres={genres} />
            </div>
            {released ? "" : <Duration duration={duration} className="pt-1" />}
          </div>
          {released ? (
            <div className="flex justify-between items-center">
              <Duration
                duration={duration}
                className="typo-body-xs md:typo-body-m"
              />
              <PGRating className="text-[8px] md:typo-label-m">
                {ageRating}
              </PGRating>
            </div>
          ) : (
            <div>
              <p className="text-primary-200 font-manrope typo-body-xs leading-[1.4]">
                Releases March 15, 2025
              </p>
            </div>
          )}
        </div>
        <div
          className={cn(
            "h-[60px] md:h-[64px] transition-opacity duration-200 opacity-0 pointer-events-none group-hover/card:opacity-100 group-hover/card:pointer-events-auto group-focus-within/card:opacity-100 group-focus-within/card:pointer-events-auto flex flex-col items-stretch gap-1 md:gap-2 absolute inset-0 px-2 justify-center ",
            !released && "flex-col-reverse",
          )}
        >
          <Button
            render={<Link href={moviePageUrl}></Link>}
            variant={released ? "primary" : "text"}
            disabled={!released}
          >
            Book Now
          </Button>
          <Button
            onClick={() => onOpen(trailerId)}
            variant={released ? "text" : "primary"}
            color={released ? "base" : "primary"}
          >
            Watch trailer
          </Button>
        </div>
      </div>
    </div>
  );
}

function Genres({ genres }: { genres: string[] }) {
  return (
    <p className="typo-body-xs leading-[1.4] font-manrope text-neutral-200 truncate">
      {genres.join(", ")}
    </p>
  );
}
