import { cn } from "@/src/lib/utils";
import { Star } from "lucide-react";

interface Props {
  rating?: number;
  className?: string;
}

export function Rating({ rating, className = "" }: Props) {
  const displayRating = rating !== undefined ? rating.toFixed(1) : "8.5";

  return (
    <div
      className={cn(
        "py-1 flex gap-[6px] items-center shrink-0 text-[14px]",
        className,
      )}
    >
      <Star className="size-[1em] text-primary-500 fill-primary-500" />
      <p className="typo-label-s text-[0.75em] leading-none">{displayRating}</p>
    </div>
  );
}
