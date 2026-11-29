"use client";

import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import { MovieCard } from "./MovieCard";
import { Button } from "../ui/button";
import { ChevronRight } from "lucide-react";
import { useGetCards } from "@/src/hooks/useCards";

interface Props {
  mb?: string;
}

export function MoviesSection({}: Props) {
  const { data, error, isLoading } = useGetCards();

  if (isLoading) return <p>Завантаження…</p>;
  if (error) return <p>{error.message}</p>;
  if (data?.length === 0 || !data) return <p>Фільмів поки немає</p>;

  console.log(data);

  return (
    <div>
      <h4 className="mb-2 truncate">Currently In Cinemas</h4>
      <div className="flex gap-3 justify-between items-center mb-4">
        <h5 className="text-neutral-100 truncate">
          Discover the latest movies now playing in cinemas — Book your tickets
          today!
        </h5>

        <Button
          iconRight={ChevronRight}
          variant={"text"}
          color={"base"}
          size={"xl"}
          className={"font-medium"}
          render={<Link href="#" />}
        >
          View all
        </Button>
      </div>
      <Carousel className="w-full">
        <CarouselContent>
          {data.map((item) => {
            return (
              <CarouselItem key={item.id} className="basis-auto">
                <MovieCard {...item} />
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
