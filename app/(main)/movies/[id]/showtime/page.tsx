"use client";

import { DateCarousel } from "@/components/feature/DateCarousel";
import { DateItem } from "@/components/feature/DateItem";
import { Seat, SeatsGrid } from "@/components/feature/SeatsGrid";
import { SelectTicket } from "@/components/feature/SelectTicket";
import { TimeButton } from "@/components/feature/TimeButton";
import { TimeHero } from "@/components/feature/TimeHero";
import { TimeSelectionCard } from "@/components/feature/TimeSelectionCard";
import { Container } from "@/components/layouts/Container";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { PGRating } from "@/components/ui/PGRating";
import { Rating } from "@/components/ui/Rating";
import { cn } from "cn";
import {
  SlidersHorizontal,
  Calendar,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useState } from "react";

export default function Page() {
  const [buyProcess, setBuyProcess] = useState<"showtime" | "seat">("seat");

  return (
    <div>
      {buyProcess === "showtime" && <SelectShowTime />}
      {buyProcess === "seat" && <SeatSelect />}
    </div>
  );
}

function SelectShowTime() {
  return (
    <div>
      <TimeHero />
      <Container>
        <div className="py-6 lg:py-8">
          <div className="flex items-center gap-2 sm:gap-3 w-full">
            <button
              type="button"
              className="group flex flex-col items-center justify-center gap-1.5 h-[72px] w-[64px] sm:w-[80px] shrink-0 rounded-sm bg-neutral-800 border border-neutral-700 hover:bg-neutral-700/80 hover:border-neutral-600 transition-colors text-neutral-300 hover:text-white select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            >
              <SlidersHorizontal className="size-4 text-neutral-300 group-hover:text-white" />
              <span className="typo-label-s font-semibold">Filters</span>
            </button>

            <DateCarousel />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-10">
            <TimeSelectionCard />
            <TimeSelectionCard />
            <TimeSelectionCard />
            <TimeSelectionCard />
            <TimeSelectionCard />
            <TimeSelectionCard />
          </div>
        </div>
      </Container>
    </div>
  );
}

function SeatSelect() {
  const [chevronOpen, setChevronOpen] = useState(false);

  const [stage, setStage] = useState<"seats" | "tickets" | "payments">("seats");

  const [seats, setSeats] = useState<Seat[]>([]);

  const showByStage = {
    seats: ["seats"],
    tickets: ["seats", "tickets"],
    payments: ["seats", "tickets", "payments"],
  };

  return (
    <div>
      <div className="pt-header">
        <Container className="">
          <div className="flex flex-col pt-2 min-h-[calc(100dvh-var(--spacing-header))]">
            <div
              className={cn(
                "grid grid-cols-[auto_1fr] transition-[grid-template-columns]",
                chevronOpen && "grid-cols-[1fr]",
              )}
            >
              <button
                className={cn(
                  "size-[42px] mr-2 flex items-center justify-center bg-neutral-800 rounded-full border-neutral-600 border",
                  chevronOpen && "hidden",
                )}
              >
                <ArrowLeft className="size-[30px] text-primary-100" />
              </button>
              <div className={"flex flex-col relative"}>
                {/* float part */}
                <button
                  onClick={() => setChevronOpen((st) => !st)}
                  className={cn(
                    "rounded-md relative z-0 flex gap-1 items-center px-2 py-1 justify-between min-h-[42px] overflow-hidden",
                    chevronOpen && "rounded-b-none",
                  )}
                >
                  {/* bg */}
                  <img
                    src="/images/movie.jpg"
                    alt=""
                    className="absolute -z-1 inset-0 blur-[5px] brightness-50 object-cover object-center size-full"
                  />
                  <div>
                    <h6>How to train your dragon</h6>
                    <PGRating>PG</PGRating>
                  </div>
                  <span className="block size-[32px] flex items-center justify-center bg-neutral-800 rounded-full border-neutral-700 border">
                    <ChevronDown
                      className={cn(
                        "size-[20px] text-primary-100 transition-transform",
                        chevronOpen && "rotate-180",
                      )}
                    />
                  </span>
                </button>
                {/* collapsible */}
                <div
                  className={cn(
                    "grid z-10 grid-rows-[0fr] top-full left-0 w-full grid-cols-1 transition-[grid-template-rows] duration-500 absolute",
                    chevronOpen && "grid-rows-[1fr]",
                  )}
                >
                  <div className="overflow-hidden pt-1">
                    <div className="bg-neutral-600/30 backdrop-blur-lg p-2 rounded-b-sm">
                      <div className="flex gap-3">
                        <img
                          src="/images/movie.jpg"
                          alt=""
                          className="w-[86px] rounded-sm"
                        />
                        <div className="">
                          <h6 className="mb-2">Tuesday October 13 at 2:00pm</h6>
                          <div className="typo-body-s mb-2">
                            <p>Regal Times Square</p>
                            <p>247 W. 42nd St.</p>
                          </div>
                          <p className="typo-body-s">Auditorium 5</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Select seats */}
            {showByStage[stage].includes("seats") && (
              <div
                className={cn(
                  "flex flex-col pt-2 relative",
                  stage === "seats" && "grow",
                )}
              >
                <button
                  onClick={() => setStage("seats")}
                  className="flex justify-between items-center w-full px-1 py-2 bg-neutral-900 rounded-t-sm"
                >
                  <h5>Select seats</h5>
                  <ChevronUp
                    className={cn(
                      "size-[24px] text-primary-100",
                      stage !== "seats" && "rotate-180",
                    )}
                  />
                </button>

                {stage === "seats" && (
                  <>
                    <div>
                      <DateCarousel />
                    </div>
                    <div className="flex gap-2">
                      <TimeButton />
                      <TimeButton />
                      <TimeButton />
                    </div>
                    {!!seats.length && (
                      <button
                        onClick={() => {
                          setStage("tickets");
                        }}
                        className="absolute self-center bottom-0 z-1 mx-auto mb-5 bg-neutral-300/50 px-4 py-1 typo-button-xl text-[22px] h-[42px] flex items-center rounded-lg backdrop-blur-md border border-neutral-600"
                      >
                        Book seats
                      </button>
                    )}
                    <SeatsGrid
                      selected={seats}
                      onSeatSelect={(sts) => {
                        setSeats([...sts]);
                      }}
                    />
                  </>
                )}
              </div>
            )}
            {/* Select tickets */}
            {showByStage[stage].includes("tickets") && (
              <div
                className={cn(
                  "flex flex-col pt-2 relative",
                  stage === "tickets" && "grow",
                )}
              >
                <button
                  onClick={() => setStage("tickets")}
                  className="flex justify-between items-center w-full px-1 py-2 bg-neutral-900 rounded-t-sm"
                >
                  <h5>Select tickets</h5>
                  <ChevronUp
                    className={cn(
                      "size-[24px] text-primary-100",
                      stage !== "tickets" && "rotate-180",
                    )}
                  />
                </button>

                {stage === "tickets" && (
                  <>
                    <div className="grow">
                      <div className="flex flex-col gap-3">
                        <SelectTicket name="Adult" />
                        <SelectTicket name="Children" />
                        <SelectTicket description="" name="Senior" />
                      </div>
                    </div>
                    <div className="bg-neutral-900 flex justify-between">
                      <div className="font-manrope font-bold text-white text-[22px] py-1 px-2">
                        <p className="text-[1.2em]">Total:</p>
                        <p>$76.28</p>
                      </div>
                      <button
                        onClick={() => {
                          setStage("payments");
                        }}
                      >
                        Next
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
            {/* Payments */}
            {showByStage[stage].includes("payments") && (
              <div
                className={cn(
                  "flex flex-col pt-2 relative",
                  stage === "payments" && "grow",
                )}
              >
                <button
                  onClick={() => setStage("payments")}
                  className="flex justify-between items-center w-full px-1 py-2 bg-neutral-900 rounded-t-sm"
                >
                  <h5>Pay for tickets</h5>
                  <ChevronUp
                    className={cn(
                      "size-[24px] text-primary-100",
                      stage !== "payments" && "rotate-180",
                    )}
                  />
                </button>

                {stage === "payments" && <></>}
              </div>
            )}
          </div>
        </Container>
      </div>
    </div>
  );
}

function Mobile() {
  const [chevronOpen, setChevronOpen] = useState(false);

  const [stage, setStage] = useState<"seats" | "tickets" | "payments">("seats");

  const [seats, setSeats] = useState<Seat[]>([]);

  const showByStage = {
    seats: ["seats"],
    tickets: ["seats", "tickets"],
    payments: ["seats", "tickets", "payments"],
  };

  return (
    <div className="flex flex-col pt-2 min-h-[calc(100dvh-var(--spacing-header))]">
      <div
        className={cn(
          "grid grid-cols-[auto_1fr] transition-[grid-template-columns]",
          chevronOpen && "grid-cols-[1fr]",
        )}
      >
        <button
          className={cn(
            "size-[42px] mr-2 flex items-center justify-center bg-neutral-800 rounded-full border-neutral-600 border",
            chevronOpen && "hidden",
          )}
        >
          <ArrowLeft className="size-[30px] text-primary-100" />
        </button>
        <div className={"flex flex-col relative"}>
          {/* float part */}
          <button
            onClick={() => setChevronOpen((st) => !st)}
            className={cn(
              "rounded-md relative z-0 flex gap-1 items-center px-2 py-1 justify-between min-h-[42px] overflow-hidden",
              chevronOpen && "rounded-b-none",
            )}
          >
            {/* bg */}
            <img
              src="/images/movie.jpg"
              alt=""
              className="absolute -z-1 inset-0 blur-[5px] brightness-50 object-cover object-center size-full"
            />
            <div>
              <h6>How to train your dragon</h6>
              <PGRating>PG</PGRating>
            </div>
            <span className="block size-[32px] flex items-center justify-center bg-neutral-800 rounded-full border-neutral-700 border">
              <ChevronDown
                className={cn(
                  "size-[20px] text-primary-100 transition-transform",
                  chevronOpen && "rotate-180",
                )}
              />
            </span>
          </button>
          {/* collapsible */}
          <div
            className={cn(
              "grid z-10 grid-rows-[0fr] top-full left-0 w-full grid-cols-1 transition-[grid-template-rows] duration-500 absolute",
              chevronOpen && "grid-rows-[1fr]",
            )}
          >
            <div className="overflow-hidden pt-1">
              <div className="bg-neutral-600/30 backdrop-blur-lg p-2 rounded-b-sm">
                <div className="flex gap-3">
                  <img
                    src="/images/movie.jpg"
                    alt=""
                    className="w-[86px] rounded-sm"
                  />
                  <div className="">
                    <h6 className="mb-2">Tuesday October 13 at 2:00pm</h6>
                    <div className="typo-body-s mb-2">
                      <p>Regal Times Square</p>
                      <p>247 W. 42nd St.</p>
                    </div>
                    <p className="typo-body-s">Auditorium 5</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Select seats */}
      {showByStage[stage].includes("seats") && (
        <div
          className={cn(
            "flex flex-col pt-2 relative",
            stage === "seats" && "grow",
          )}
        >
          <button
            onClick={() => setStage("seats")}
            className="flex justify-between items-center w-full px-1 py-2 bg-neutral-900 rounded-t-sm"
          >
            <h5>Select seats</h5>
            <ChevronUp
              className={cn(
                "size-[24px] text-primary-100",
                stage !== "seats" && "rotate-180",
              )}
            />
          </button>

          {stage === "seats" && (
            <>
              <div>
                <DateCarousel />
              </div>
              <div className="flex gap-2">
                <TimeButton />
                <TimeButton />
                <TimeButton />
              </div>
              {!!seats.length && (
                <button
                  onClick={() => {
                    setStage("tickets");
                  }}
                  className="absolute self-center bottom-0 z-1 mx-auto mb-5 bg-neutral-300/50 px-4 py-1 typo-button-xl text-[22px] h-[42px] flex items-center rounded-lg backdrop-blur-md border border-neutral-600"
                >
                  Book seats
                </button>
              )}
              <SeatsGrid
                selected={seats}
                onSeatSelect={(sts) => {
                  setSeats([...sts]);
                }}
              />
            </>
          )}
        </div>
      )}
      {/* Select tickets */}
      {showByStage[stage].includes("tickets") && (
        <div
          className={cn(
            "flex flex-col pt-2 relative",
            stage === "tickets" && "grow",
          )}
        >
          <button
            onClick={() => setStage("tickets")}
            className="flex justify-between items-center w-full px-1 py-2 bg-neutral-900 rounded-t-sm"
          >
            <h5>Select tickets</h5>
            <ChevronUp
              className={cn(
                "size-[24px] text-primary-100",
                stage !== "tickets" && "rotate-180",
              )}
            />
          </button>

          {stage === "tickets" && (
            <>
              <div className="grow">
                <div className="flex flex-col gap-3">
                  <SelectTicket name="Adult" />
                  <SelectTicket name="Children" />
                  <SelectTicket description="" name="Senior" />
                </div>
              </div>
              <div className="bg-neutral-900 flex justify-between">
                <div className="font-manrope font-bold text-white text-[22px] py-1 px-2">
                  <p className="text-[1.2em]">Total:</p>
                  <p>$76.28</p>
                </div>
                <button
                  onClick={() => {
                    setStage("payments");
                  }}
                >
                  Next
                </button>
              </div>
            </>
          )}
        </div>
      )}
      {/* Payments */}
      {showByStage[stage].includes("payments") && (
        <div
          className={cn(
            "flex flex-col pt-2 relative",
            stage === "payments" && "grow",
          )}
        >
          <button
            onClick={() => setStage("payments")}
            className="flex justify-between items-center w-full px-1 py-2 bg-neutral-900 rounded-t-sm"
          >
            <h5>Pay for tickets</h5>
            <ChevronUp
              className={cn(
                "size-[24px] text-primary-100",
                stage !== "payments" && "rotate-180",
              )}
            />
          </button>

          {stage === "payments" && <></>}
        </div>
      )}
    </div>
  );
}
