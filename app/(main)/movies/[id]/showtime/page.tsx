"use client";

import { DateCarousel } from "@/src/features/showtimes";
import { Seat, SeatsGrid } from "@/src/features/booking/components/SeatsGrid";
import { SelectTicket } from "@/src/features/booking/components/SelectTicket";
import { TimeButton } from "@/src/features/showtimes/components/TimeButton";
import { TimeHero } from "@/src/features/showtimes";
import { TimeSelectionCard } from "@/src/features/showtimes";
import { Container } from "@/src/components/layouts/Container";
import { PGRating } from "@/src/features/movies/components/PGRating";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { cn } from "@/src/lib/utils";
import {
  SlidersHorizontal,
  ArrowLeft,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  MapPin,
  Ticket,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function Page() {
  const [buyProcess] = useState<"showtime" | "seat">("seat");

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
  const [stage, setStage] = useState<"seats" | "tickets" | "payments">("seats");

  const [seats, setSeats] = useState<Seat[]>([]);

  return (
    <div className="pt-header">
      <Container className="flex min-h-[calc(100dvh-var(--spacing-header))] flex-col gap-2 py-2">
        <FloatPart stage={stage} setStage={setStage} />

        <div
          className={cn(
            "flex min-w-0 grow flex-col gap-2",
            stage === "tickets" &&
              "lg:grid lg:grid-cols-[minmax(0,1fr)_296px] lg:gap-[50px]",
          )}
        >
          <SeatSelection
            stage={stage}
            setStage={setStage}
            seats={seats}
            setSeats={setSeats}
          />
          <TicketSelect stage={stage} setStage={setStage} seats={seats} />
          <Payment stage={stage} />
        </div>
      </Container>
    </div>
  );
}

type TSectionStage = {
  stage: "seats" | "tickets" | "payments";
  setStage: React.Dispatch<
    React.SetStateAction<"seats" | "tickets" | "payments">
  >;
};

function Payment({ stage }: Pick<TSectionStage, "stage">) {
  return (
    <section
      aria-labelledby="payment-heading"
      className={cn(
        "min-w-0 flex-col grow",
        stage === "payments" ? "flex" : "hidden",
      )}
    >
      <h5
        id="payment-heading"
        className="px-3 py-2 bg-neutral-900 rounded-t-sm"
      >
        Pay for tickets
      </h5>
      <fieldset className="flex min-w-0 flex-col gap-4 rounded-b-sm border border-neutral-700 bg-neutral-900 p-4 sm:p-6">
        <legend className="sr-only">Payment details</legend>
        <label className="flex flex-col gap-2 typo-body-s">
          Email for tickets
          <Input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            hSize="48"
          />
        </label>
        <label className="flex flex-col gap-2 typo-body-s">
          Name on card
          <Input
            name="cardName"
            autoComplete="cc-name"
            placeholder="Full name"
            hSize="48"
          />
        </label>
        <label className="flex flex-col gap-2 typo-body-s">
          Card number
          <Input
            name="cardNumber"
            inputMode="numeric"
            autoComplete="cc-number"
            placeholder="1234 5678 9012 3456"
            maxLength={23}
            hSize="48"
          />
        </label>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex min-w-0 flex-col gap-2 typo-body-s">
            Expiry date
            <Input
              name="cardExpiry"
              inputMode="numeric"
              autoComplete="cc-exp"
              placeholder="MM/YY"
              maxLength={5}
              hSize="48"
            />
          </label>
          <label className="flex min-w-0 flex-col gap-2 typo-body-s">
            Security code
            <Input
              name="cardSecurityCode"
              type="password"
              inputMode="numeric"
              autoComplete="cc-csc"
              placeholder="CVC"
              maxLength={4}
              hSize="48"
            />
          </label>
        </div>
      </fieldset>
    </section>
  );
}

function TicketSelect({
  stage,
  setStage,
  seats,
}: TSectionStage & { seats: Seat[] }) {
  return (
    <section
      aria-label="Ticket selection"
      className={cn(
        "min-w-0 flex-col",
        stage === "tickets"
          ? "flex grow"
          : stage === "payments"
            ? "flex lg:hidden"
            : "hidden",
      )}
    >
      <button
        type="button"
        aria-expanded={stage === "tickets"}
        aria-controls="ticket-selection-content"
        onClick={() => setStage("tickets")}
        className="flex min-h-11 justify-between gap-2 items-center w-full px-3 py-2 bg-neutral-900 rounded-t-sm text-left lg:hidden focus-visible:outline-2 focus-visible:outline-primary-500"
      >
        <div className="min-w-0">
          <h5>Select tickets</h5>
          {stage === "payments" && (
            <p className="typo-body-xs text-neutral-300">
              Tickets for {seats.length} {seats.length === 1 ? "seat" : "seats"}
            </p>
          )}
        </div>
        <ChevronUp
          className={cn(
            "size-[24px] shrink-0 text-primary-100",
            stage !== "tickets" && "rotate-180",
          )}
        />
      </button>
      <h5 className="hidden px-3 py-2 bg-neutral-900 rounded-t-sm lg:block">
        Select tickets
      </h5>
      <div
        id="ticket-selection-content"
        className={cn(
          "flex-col gap-3 grow",
          stage === "tickets" ? "flex" : "hidden",
        )}
      >
        <div className="grow">
          <div className="flex flex-col gap-3">
            <SelectTicket name="Adult" />
            <SelectTicket name="Children" />
            <SelectTicket description="" name="Senior" />
          </div>
        </div>
        <div className="bg-neutral-900 flex items-center justify-between gap-3 p-2">
          <div className="font-manrope font-bold text-white text-[22px] py-1 px-2">
            <p className="text-[1.2em]">Total:</p>
            <p>$76.28</p>
          </div>
          <button
            type="button"
            disabled={!seats.length}
            className="min-h-11 rounded-sm bg-primary-500 px-5 typo-button-m text-black hover:bg-primary-300 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-primary-100"
            onClick={() => {
              setStage("payments");
            }}
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}

function SeatSelection({
  stage,
  setStage,
  seats,
  setSeats,
}: TSectionStage & {
  seats: Seat[];
  setSeats: React.Dispatch<React.SetStateAction<Seat[]>>;
}) {
  return (
    <section
      aria-label="Seat selection"
      className={cn(
        "flex min-w-0 flex-col relative",
        stage === "seats" ? "grow" : "lg:grow",
        stage === "payments" && "lg:hidden",
      )}
    >
      <button
        type="button"
        aria-expanded={stage === "seats"}
        aria-controls="seat-selection-content"
        onClick={() => setStage("seats")}
        className="flex min-h-11 justify-between gap-2 items-center w-full px-3 py-2 bg-neutral-900 rounded-t-sm text-left lg:hidden focus-visible:outline-2 focus-visible:outline-primary-500"
      >
        <div className="min-w-0">
          <h5>Select seats</h5>
          {stage !== "seats" && (
            <p className="typo-body-xs truncate text-neutral-300">
              {seats.map((seat) => seat.id).join(", ")}
            </p>
          )}
        </div>
        <ChevronUp
          className={cn(
            "size-[24px] shrink-0 text-primary-100",
            stage !== "seats" && "rotate-180",
          )}
        />
      </button>
      <h5 className="hidden px-3 py-2 bg-neutral-900 rounded-t-sm lg:block">
        Select seats
      </h5>

      <div
        id="seat-selection-content"
        className={cn(
          "flex-col grow relative",
          stage === "seats" ? "flex" : "hidden lg:flex",
        )}
      >
        <div className="flex gap-2">
          <TimeButton />
          <TimeButton />
          <TimeButton />
        </div>
        {!!seats.length && (
          <button
            type="button"
            onClick={() => {
              setStage("tickets");
            }}
            className="absolute self-center bottom-0 z-1 mx-auto mb-5 bg-neutral-300/50 px-4 py-1 typo-button-xl text-[22px] min-h-11 flex items-center rounded-lg backdrop-blur-md border border-neutral-600 focus-visible:outline-2 focus-visible:outline-primary-500"
          >
            Book seats
          </button>
        )}
        <SeatsGrid
          selected={seats}
          onSeatSelect={(sts) => {
            setSeats([...sts]);
            if (!sts.length && stage !== "seats") setStage("seats");
          }}
        />
      </div>
    </section>
  );
}

function FloatPart({ stage, setStage }: TSectionStage) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!detailsOpen) return;

    function closeOnOutsidePointer(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !cardRef.current?.contains(event.target)
      ) {
        setDetailsOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () =>
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [detailsOpen]);

  return (
    <header className="relative z-20 grid grid-cols-[48px_minmax(0,1fr)] items-start gap-2 py-2 sm:gap-3 sm:py-3">
      <Button
        type="button"
        variant="text"
        color="base"
        size="icon-xl-2"
        aria-label={stage === "payments" ? "Back to tickets" : "Back to seats"}
        disabled={stage === "seats"}
        onClick={() => {
          setDetailsOpen(false);
          setStage(stage === "payments" ? "tickets" : "seats");
        }}
        className="mt-3 rounded-full border border-neutral-700 bg-neutral-900 text-neutral-200 hover:border-neutral-500 hover:bg-neutral-700/30 hover:text-primary-100 focus-visible:ring-primary-500/50 disabled:opacity-80 sm:mt-4"
      >
        <ArrowLeft aria-hidden="true" className="size-5" />
      </Button>

      <div
        ref={cardRef}
        className="relative min-w-0"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setDetailsOpen(false);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && detailsOpen) {
            event.preventDefault();
            setDetailsOpen(false);
            triggerRef.current?.focus();
          }
        }}
      >
        <div
          className={cn(
            "group relative grid min-w-0 grid-cols-[48px_minmax(0,1fr)_32px] items-center gap-x-3 gap-y-3 rounded-lg border border-neutral-700/70 bg-neutral-900 p-3 transition-colors motion-reduce:transition-none sm:grid-cols-[56px_minmax(0,1fr)_40px] sm:gap-x-4 sm:gap-y-2 sm:p-4 lg:grid-cols-[64px_minmax(0,1fr)_140px] lg:gap-x-5 lg:p-5",
            detailsOpen
              ? "rounded-b-none border-b-transparent"
              : "hover:border-neutral-500",
          )}
        >
          <div className="relative col-start-1 row-start-1 aspect-[2/3] w-12 self-start overflow-hidden rounded-sm border border-neutral-700/70 sm:row-span-2 sm:w-14 lg:w-16">
            <Image
              src="/images/movie.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 64px, (min-width: 640px) 56px, 48px"
              loading="eager"
              className="object-cover"
            />
          </div>
          <div className="col-start-2 row-start-1 min-w-0 sm:self-end">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <h1 className="min-w-0 max-w-full text-lg leading-snug tracking-tight wrap-anywhere sm:text-2xl">
                How to Train Your Dragon
              </h1>
              <PGRating>PG</PGRating>
            </div>
          </div>
          <div
            id="booking-summary"
            className="col-span-3 flex min-w-0 flex-col gap-1.5 border-t border-neutral-700/60 pt-3 typo-body-s sm:col-span-1 sm:col-start-2 sm:row-start-2 sm:self-start sm:border-0 sm:pt-0 lg:flex-row lg:flex-wrap lg:gap-x-5"
          >
            <p className="flex min-w-0 items-start gap-2 text-neutral-200">
              <CalendarDays
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-neutral-300"
              />
              <span>
                Tue, Oct 13 <span className="text-neutral-500">·</span> 2:00 PM
              </span>
            </p>
            <p className="flex min-w-0 items-start gap-2 text-neutral-300">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              <span className="wrap-anywhere">Regal Times Square</span>
            </p>
          </div>
          <div
            aria-hidden="true"
            className="col-start-3 row-start-1 flex items-center justify-end gap-3 sm:row-span-2"
          >
            <span className="hidden typo-button-xs text-neutral-300 transition-colors group-hover:text-primary-100 lg:block">
              Cinema details
            </span>
            <span
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors motion-reduce:transition-none sm:size-10",
                detailsOpen
                  ? "border-primary-500/30 bg-primary-500/10 text-primary-500"
                  : "border-neutral-700 text-neutral-200 group-hover:border-neutral-500 group-hover:text-primary-100",
              )}
            >
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "size-4 transition-transform duration-200 motion-reduce:transition-none sm:size-5",
                  detailsOpen && "rotate-180",
                )}
              />
            </span>
          </div>
          <button
            ref={triggerRef}
            type="button"
            aria-label={
              detailsOpen ? "Hide cinema details" : "Show cinema details"
            }
            aria-expanded={detailsOpen}
            aria-controls="showtime-details"
            aria-describedby="booking-summary"
            onClick={() => setDetailsOpen((open) => !open)}
            className={cn(
              "absolute inset-0 z-10 cursor-pointer rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-inset",
              detailsOpen && "rounded-b-none",
            )}
          />
        </div>
        <div
          id="showtime-details"
          inert={!detailsOpen}
          aria-hidden={!detailsOpen}
          className={cn(
            "absolute inset-x-0 top-full z-20 grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none",
            detailsOpen
              ? "grid-rows-[1fr] opacity-100"
              : "pointer-events-none grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="min-h-0 overflow-hidden rounded-b-lg shadow-xl shadow-black/40">
            <div className="rounded-b-lg border border-t-0 border-neutral-700/70 bg-neutral-900 px-3 pb-4 sm:px-4 sm:pb-5 lg:px-5">
              <dl className="grid gap-4 border-t border-neutral-700/60 pt-4 sm:grid-cols-2 sm:gap-6">
                <div className="flex min-w-0 items-start gap-3">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-primary-200"
                  />
                  <div className="min-w-0">
                    <dt className="typo-label-s uppercase text-neutral-300">
                      Cinema address
                    </dt>
                    <dd className="mt-1 typo-body-s text-neutral-100 wrap-anywhere">
                      247 W. 42nd St.
                    </dd>
                  </div>
                </div>
                <div className="flex min-w-0 items-start gap-3">
                  <Ticket
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-primary-200"
                  />
                  <div className="min-w-0">
                    <dt className="typo-label-s uppercase text-neutral-300">
                      Screen
                    </dt>
                    <dd className="mt-1 typo-body-s text-neutral-100">
                      Auditorium 5
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
