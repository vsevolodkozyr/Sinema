import { durationToTime } from "@/src/utils/durationToTime";
import { cn } from "cn";
import { ClockFading } from "lucide-react";

interface Props {
  duration?: number; // seconds
  className?: string;
}

export function Duration({ duration = 0, className = "" }: Props) {
  const durationTime = durationToTime(duration);

  return (
    <div
      className={cn(
        "flex items-center gap-[6px] text-foreground shrink-0 text-[14px]",
        className,
      )}
    >
      <ClockFading className="size-[1em]" />
      <p className="font-manrope text-[0.75em] leading-[1.4]">
        {`${durationTime.hours}:${durationTime.minutes}`}
      </p>
    </div>
  );
}
