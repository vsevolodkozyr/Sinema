"use client";

import { cn } from "@/src/lib/utils";
import { useEffect, useRef, useState } from "react";
import {
  TransformComponent,
  TransformWrapper,
  type ReactZoomPanPinchRef,
} from "react-zoom-pan-pinch";

interface Props {
  seats?: string;
  onSeatSelect?: (seats: Seat[]) => void;
  selected?: Seat[];
}

interface ISeat {
  id: string;
  row: string;
  number: number;
  screen_id: string;
  seat_type_id: string;
}

type SeatType = "recliner" | "accessible" | "companion" | "empty";

export interface Seat {
  id: string | null;
  number: number | null;
  seat_type: SeatType;
}

export const screenLayout: Record<string, Seat[]> = {
  A: [
    { id: null, number: null, seat_type: "empty" },

    { id: null, number: null, seat_type: "empty" },

    { id: "A14", number: 14, seat_type: "recliner" },
    { id: "A13", number: 13, seat_type: "recliner" },
    { id: "A12", number: 12, seat_type: "recliner" },
    { id: "A11", number: 11, seat_type: "recliner" },
    { id: "A10", number: 10, seat_type: "recliner" },
    { id: "A9", number: 9, seat_type: "recliner" },
    { id: "A8", number: 8, seat_type: "recliner" },
    { id: "A7", number: 7, seat_type: "recliner" },
    { id: "A6", number: 6, seat_type: "recliner" },
    { id: "A5", number: 5, seat_type: "recliner" },
    { id: "A4", number: 4, seat_type: "recliner" },
    { id: "A3", number: 3, seat_type: "recliner" },
    { id: "A2", number: 2, seat_type: "recliner" },
    { id: "A1", number: 1, seat_type: "recliner" },
  ],
  B: [
    { id: null, number: null, seat_type: "empty" },

    { id: null, number: null, seat_type: "empty" },

    { id: "B14", number: 14, seat_type: "recliner" },
    { id: "B13", number: 13, seat_type: "recliner" },
    { id: "B12", number: 12, seat_type: "recliner" },
    { id: "B11", number: 11, seat_type: "recliner" },
    { id: "B10", number: 10, seat_type: "recliner" },
    { id: "B9", number: 9, seat_type: "recliner" },
    { id: "B8", number: 8, seat_type: "recliner" },
    { id: "B7", number: 7, seat_type: "recliner" },
    { id: "B6", number: 6, seat_type: "recliner" },
    { id: "B5", number: 5, seat_type: "recliner" },
    { id: "B4", number: 4, seat_type: "recliner" },
    { id: "B3", number: 3, seat_type: "recliner" },
    { id: "B2", number: 2, seat_type: "recliner" },
    { id: "B1", number: 1, seat_type: "recliner" },
  ],
  C: [
    { id: null, number: null, seat_type: "empty" },

    { id: null, number: null, seat_type: "empty" },

    { id: "C14", number: 14, seat_type: "recliner" },
    { id: "C13", number: 13, seat_type: "recliner" },
    { id: "C12", number: 12, seat_type: "recliner" },
    { id: "C11", number: 11, seat_type: "recliner" },
    { id: "C10", number: 10, seat_type: "recliner" },
    { id: "C9", number: 9, seat_type: "recliner" },
    { id: "C8", number: 8, seat_type: "recliner" },
    { id: "C7", number: 7, seat_type: "recliner" },
    { id: "C6", number: 6, seat_type: "recliner" },
    { id: "C5", number: 5, seat_type: "recliner" },
    { id: "C4", number: 4, seat_type: "recliner" },
    { id: "C3", number: 3, seat_type: "recliner" },
    { id: "C2", number: 2, seat_type: "recliner" },
    { id: "C1", number: 1, seat_type: "recliner" },
  ],
  D: [
    { id: null, number: null, seat_type: "empty" },
    { id: null, number: null, seat_type: "empty" },
    { id: "D7", number: 7, seat_type: "recliner" },
    { id: "D11", number: 11, seat_type: "accessible" },
    { id: "D10", number: 10, seat_type: "accessible" },
    { id: null, number: null, seat_type: "empty" },
    { id: null, number: null, seat_type: "empty" },
    { id: "D9", number: 9, seat_type: "accessible" },
    { id: "D8", number: 8, seat_type: "accessible" },
    { id: "D4", number: 4, seat_type: "recliner" },
    { id: "D6", number: 6, seat_type: "accessible" },
    { id: "D5", number: 5, seat_type: "accessible" },
    { id: null, number: null, seat_type: "empty" },
    { id: "D3", number: 3, seat_type: "accessible" },
    { id: "D2", number: 2, seat_type: "accessible" },
    { id: "D1", number: 1, seat_type: "recliner" },
  ],
  E: [
    { id: null, number: null, seat_type: "empty" },
    { id: null, number: null, seat_type: "empty" },
    { id: "E12", number: 12, seat_type: "recliner" },
    { id: "E11", number: 11, seat_type: "recliner" },
    { id: "E10", number: 10, seat_type: "recliner" },
    { id: "E9", number: 9, seat_type: "companion" },
    { id: "E8", number: 8, seat_type: "companion" },
    { id: "E7", number: 7, seat_type: "companion" },
    { id: "E6", number: 6, seat_type: "companion" },
    { id: "E5", number: 5, seat_type: "companion" },
    { id: "E4", number: 4, seat_type: "companion" },
    { id: "E3", number: 3, seat_type: "recliner" },
    { id: "E2", number: 2, seat_type: "recliner" },
    { id: "E1", number: 1, seat_type: "recliner" },
    { id: null, number: null, seat_type: "empty" },
    { id: null, number: null, seat_type: "empty" },
  ],
  F: [
    { id: null, number: null, seat_type: "empty" },
    { id: null, number: null, seat_type: "empty" },
    { id: "F12", number: 12, seat_type: "recliner" },
    { id: "F11", number: 11, seat_type: "recliner" },
    { id: "F10", number: 10, seat_type: "recliner" },
    { id: "F9", number: 9, seat_type: "recliner" },
    { id: "F8", number: 8, seat_type: "recliner" },
    { id: "F7", number: 7, seat_type: "recliner" },
    { id: "F6", number: 6, seat_type: "recliner" },
    { id: "F5", number: 5, seat_type: "recliner" },
    { id: "F4", number: 4, seat_type: "recliner" },
    { id: "F3", number: 3, seat_type: "recliner" },
    { id: "F2", number: 2, seat_type: "recliner" },
    { id: "F1", number: 1, seat_type: "recliner" },
    { id: null, number: null, seat_type: "empty" },
    { id: null, number: null, seat_type: "empty" },
  ],
  G: [
    { id: "G15", number: 15, seat_type: "recliner" },
    { id: "G14", number: 14, seat_type: "recliner" },
    { id: "G13", number: 13, seat_type: "recliner" },
    { id: "G12", number: 12, seat_type: "recliner" },
    { id: "G11", number: 11, seat_type: "recliner" },
    { id: "G10", number: 10, seat_type: "recliner" },
    { id: "G9", number: 9, seat_type: "recliner" },
    { id: "G8", number: 8, seat_type: "recliner" },
    { id: "G7", number: 7, seat_type: "recliner" },
    { id: "G6", number: 6, seat_type: "recliner" },
    { id: "G5", number: 5, seat_type: "recliner" },
    { id: "G4", number: 4, seat_type: "recliner" },
    { id: "G3", number: 3, seat_type: "recliner" },
    { id: "G2", number: 2, seat_type: "companion" },
    { id: "G1", number: 1, seat_type: "companion" },
    { id: null, number: null, seat_type: "empty" },
  ],
};

export function SeatsGrid({ onSeatSelect = () => {}, selected = [] }: Props) {
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>(selected);
  const transformRef = useRef<ReactZoomPanPinchRef>(null);

  useEffect(() => {
    const transform = transformRef.current;
    const wrapper = transform?.instance.wrapperComponent;
    const content = transform?.instance.contentComponent;
    if (!transform || !wrapper || !content) return;

    const observer = new ResizeObserver(() => {
      if (!wrapper.clientWidth || !wrapper.clientHeight) return;
      const scale = Math.max(
        0.3,
        Math.min(
          1.1,
          (wrapper.clientWidth - 24) / content.scrollWidth,
          (wrapper.clientHeight - 32) / content.scrollHeight,
        ),
      );
      void transform.centerView(scale, 0);
    });
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    console.log(selectedSeats);

    onSeatSelect(selectedSeats);
  }, [selectedSeats]);

  return (
    <TransformWrapper
      ref={transformRef}
      initialScale={1}
      minScale={0.3}
      maxScale={2}
      centerOnInit
      limitToBounds={false}
      wheel={{ step: 0.001 }}
    >
      <TransformComponent
        wrapperClass="!w-full overflow-hidden py-6 bg-neutral-800 !grow"
        wrapperStyle={{ width: "100%" }}
        contentClass="flex justify-center items-center"
        contentStyle={{
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div className="flex flex-col gap-4 items-center w-fit mx-auto select-none">
          {Object.keys(screenLayout).map((key) => {
            const seatsOfRow = screenLayout[key];
            return (
              <div key={`row-${key}`} className="flex gap-3 items-center">
                <h6 className="text-[16px] uppercase">{key}</h6>
                <div className="flex gap-2 items-center">
                  {seatsOfRow.map((seat, index) => {
                    return (
                      <Seat
                        onSelect={(seat) => {
                          setSelectedSeats((st) =>
                            st.find((s) => s.id === seat.id)
                              ? st.filter((s) => s.id !== seat.id)
                              : [...st, seat],
                          );
                        }}
                        key={`${seat.id}-${key}-${index}`}
                        className={cn(
                          seat.seat_type === "empty" &&
                            "invisible pointer-events-none",
                        )}
                        seat={seat}
                        selected={
                          !!selectedSeats.find((st) => st.id === seat.id)
                        }
                      />
                    );
                  })}
                </div>
                <h6 className="text-[16px] uppercase">{key}</h6>
              </div>
            );
          })}
        </div>
      </TransformComponent>
    </TransformWrapper>
  );
}

interface SeatProps {
  reserved?: boolean;
  selected?: boolean;
  seat: Seat;
  onSelect: (seat: Seat) => void;
  className?: string;
}

function Seat({ reserved, selected, seat, onSelect, className }: SeatProps) {
  const pointerStart = useRef<{ x: number; y: number } | null>(null);

  return (
    <button
      type="button"
      disabled={reserved}
      aria-pressed={selected}
      aria-label={`Seat ${seat.id}`}
      className={cn("group/seat", className)}
      onPointerDown={(e) => {
        pointerStart.current = { x: e.clientX, y: e.clientY };
      }}
      onClick={(e) => {
        if (e.detail === 0) {
          onSelect(seat);
          return;
        }
        if (!pointerStart.current) return;
        const dx = e.clientX - pointerStart.current.x;
        const dy = e.clientY - pointerStart.current.y;
        // If pointer moved more than 5px, it was a pan drag — suppress click
        if (Math.sqrt(dx * dx + dy * dy) > 5) return;
        onSelect(seat);
      }}
    >
      <div
        className={cn(
          "size-[28px] rounded-t-sm flex items-center justify-center text-black typo-button-s transition-colors",
          selected
            ? "bg-primary-500"
            : reserved
              ? "bg-neutral-700 opacity-40 cursor-not-allowed"
              : "bg-primary-100 hover:bg-primary-300",
        )}
      >
        {seat.number}
      </div>
    </button>
  );
}
