import { Calendar } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/src/components/ui/carousel";
import { DateItem } from "./DateItem";

const dateList = [
  { weekday: "THU", day: "10", month: "JUL", active: true },
  { weekday: "FRI", day: "11", month: "JUL" },
  { weekday: "SAT", day: "12", month: "JUL" },
  { weekday: "SUN", day: "13", month: "JUL" },
  { weekday: "MON", day: "14", month: "JUL" },
  { weekday: "TUE", day: "15", month: "JUL" },
  { weekday: "WED", day: "16", month: "JUL" },
  { weekday: "THU", day: "17", month: "JUL" },
  { weekday: "FRI", day: "18", month: "JUL" },
  { weekday: "SAT", day: "19", month: "JUL" },
  { weekday: "SUN", day: "20", month: "JUL" },
];

interface Props {}

export function DateCarousel({}: Props) {
  return (
    <Carousel
      opts={{
        align: "start",
        dragFree: true,
      }}
      className="flex-1 min-w-0 flex items-center gap-2 sm:gap-3"
    >
      <CarouselPrevious className="static my-0 translate-y-0 active:translate-y-[5px] lg:opacity-100 inset-auto h-[72px] w-8 sm:w-10 shrink-0 opacity-100 bg-neutral-800 border-neutral-700 text-neutral-300 hover:bg-neutral-700 hover:border-neutral-600 hover:text-white disabled:opacity-50 disabled:pointer-events-none rounded-sm" />

      <CarouselContent
        containerClassName="flex-1 min-w-0 py-1"
        className="flex gap-2 ml-2 mr-2"
      >
        {dateList.map((item, idx) => (
          <CarouselItem key={idx} className="basis-auto pl-0">
            <DateItem {...item} />
          </CarouselItem>
        ))}
        <button
          type="button"
          className="group flex flex-col items-center justify-center gap-1.5 h-[72px] w-[74px] sm:w-[82px] shrink-0 rounded-sm bg-neutral-800 border border-neutral-700 hover:bg-neutral-700/80 hover:border-neutral-600 transition-colors text-neutral-300 hover:text-white select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
        >
          <Calendar className="size-4 text-neutral-300 group-hover:text-white" />
          <span className="typo-label-s font-semibold">Calendar</span>
        </button>
      </CarouselContent>

      <CarouselNext className="static my-0 translate-y-0 active:translate-y-[5px] inset-auto h-[72px] w-8 sm:w-10 shrink-0 opacity-100! lg:opacity-100! bg-neutral-800 border-neutral-700 text-neutral-300 hover:bg-neutral-700 hover:border-neutral-600 hover:text-white disabled:opacity-30 disabled:pointer-events-none rounded-sm" />
    </Carousel>
  );
}
