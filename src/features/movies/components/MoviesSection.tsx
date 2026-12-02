"use client";

import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../../components/ui/carousel";
import { MovieCard } from "./MovieCard";
import { Button } from "../../../components/ui/button";
import { ChevronRight } from "lucide-react";
import { Skeleton } from "../../../components/ui/skeleton";
import { IMovieCard } from "@/src/server/modules/movies";
import { SWRResponse } from "swr";

interface Props {
  title: string;
  description?: string;
  movies?: IMovieCard[];
  state: SWRResponse<IMovieCard[]>;
}

export function MoviesSection({
  title = "",
  description = "",
  movies: data,
  state: { error, isLoading },
}: Props) {
  return (
    <div>
      <div className="flex items-center  mb-4 gap-2 justify-between md:flex-col md:items-start">
        <h4 className="truncate">{title}</h4>
        <div className="flex gap-3 justify-between items-center self-stretch">
          <h5 className="text-neutral-100 truncate hidden md:block">
            {description}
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
      </div>
      <Carousel className="w-full">
        <MoviesSectionContent isLoading={isLoading} isError={error} data={data}>
          {data?.map((item) => {
            return (
              <CarouselItem key={item.id} className="basis-auto">
                <div className="max-w-[clamp(7.813rem,6.027rem+8.929vw,14.063rem)]">
                  <MovieCard {...item} />
                </div>
              </CarouselItem>
            );
          })}
        </MoviesSectionContent>

        {(!error || data?.length || data) && (
          <>
            <CarouselPrevious />
            <CarouselNext />
          </>
        )}
      </Carousel>
    </div>
  );
}

interface ContentProps {
  data: IMovieCard[] | undefined;
  isLoading: boolean;
  isError: boolean;
  children: React.ReactNode;
}

export function MoviesSectionContent({
  data,
  isLoading = false,
  isError = false,
  children,
}: ContentProps) {
  if (isLoading) {
    return (
      <CarouselContent>
        {[0, 1, 2, 3, 4, 5].map((_, index) => {
          return (
            <CarouselItem key={index} className="basis-auto">
              <div className="w-[clamp(7.813rem,6.027rem+8.929vw,14.063rem)]">
                <div className="group/card border border-neutral-800 rounded-sm p-1 w-full">
                  <Skeleton className="w-full aspect-217/316 rounded-sm overflow-hidden relative block" />

                  <div className="px-2 mt-[10px] pb-[6px] flex flex-col relative">
                    <div className="h-[60px] md:h-[64px] flex flex-col gap-2 py-0.5">
                      <div>
                        <div className="mb-[8px]">
                          <Skeleton className="h-[14px] w-[80%] rounded-xs"></Skeleton>
                        </div>
                        <div className="flex gap-1 w-[90%]">
                          <Skeleton className="h-[12px] basis-[42%] rounded-xs" />
                          <Skeleton className="h-[12px] basis-[20%] rounded-xs" />
                          <Skeleton className="h-[12px] basis-[38%] rounded-xs" />
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <Skeleton className="h-[12px] w-[30px] rounded-xs" />
                        <Skeleton className="h-[12px] w-[25px] rounded-xs"></Skeleton>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          );
        })}
      </CarouselContent>
    );
  }
  if (isError) {
    return (
      <div
        className="h-[clamp(15.625rem,12.857rem+13.839vw,25.313rem)] 
      flex 
      items-center
      justify-center"
      >
        <p className="typo-body-l md:typo-body-xl text-primary-500">
          Could not load movies, Sorry :(
        </p>
      </div>
    );
  }

  if (data?.length === 0 || !data)
    return (
      <div
        className="h-[clamp(15.625rem,12.857rem+13.839vw,25.313rem)] 
      flex 
      items-center
      justify-center"
      >
        <p className="typo-body-l md:typo-body-xl text-primary-500">
          Here seams to be empty
        </p>
      </div>
    );

  return <CarouselContent>{children}</CarouselContent>;
}
