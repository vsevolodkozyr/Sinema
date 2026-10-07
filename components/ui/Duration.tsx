import { cn } from "cn";
import { ClockFading } from "lucide-react";

interface Props {
  duration?: number; // seconds
  className?: string;
}

export function Duration({ duration = 0, className = "" }: Props) {
  const formatDuration = (sec: number) => {
    if (!sec) return "2h 2m";
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    return `${h}h ${m}m`;
  };

  return (
    <div className={cn("flex items-center gap-[6px] text-foreground shrink-0", className)}>
      <ClockFading className="size-[14px]" />
      <p className="font-manrope text-[10.5px] leading-[1.4]">{formatDuration(duration)}</p>
    </div>
  );
}
