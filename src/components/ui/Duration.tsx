import { cn } from "@/src/lib/utils";
import { durationToTime } from "@/src/lib/durationToTime";

import { ClockFading } from "lucide-react";

interface Props {
  duration?: number; // minutes
  className?: string;
}

export function Duration({ duration = 0, className = "" }: Props) {
  const durationTime = durationToTime(duration);

  return (
    <div
      className={cn(
        "flex items-center gap-[6px] text-foreground shrink-0 typo-body-m leading-none",
        className,
      )}
    >
      <ClockFading className="size-[1em]" />
      <p className="font-manrope text-[0.75em] leading-none">
        {`${durationTime.hours}:${String(durationTime.minutes).padStart(2, "0")}`}
      </p>
    </div>
  );
}
