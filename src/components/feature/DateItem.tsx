import { cn } from "@/src/lib/utils";
import * as React from "react";

export interface DateItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  weekday?: string;
  day?: string | number;
  month?: string;
  date?: string;
  active?: boolean;
}

export function DateItem({
  weekday = "THU",
  day = "10",
  month = "JUL",
  date,
  className = "",
  active = false,
  ...props
}: DateItemProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "group rounded-sm border p-2 h-[72px] w-[74px] sm:w-[82px] flex flex-col items-center justify-between transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
        active
          ? "bg-neutral-900 border-neutral-200 text-white shadow-sm"
          : "bg-neutral-800 border-neutral-700 text-neutral-300 hover:bg-neutral-700/70 hover:border-neutral-600",
        className,
      )}
      {...props}
    >
      <span className="typo-label-s text-neutral-400 group-hover:text-neutral-200 uppercase leading-none">
        {weekday}
      </span>
      <span
        className={cn(
          "typo-button-xl font-bold leading-none my-0.5",
          active ? "text-white" : "text-neutral-200",
        )}
      >
        {day}
      </span>
      <span className="typo-label-s text-neutral-400 group-hover:text-neutral-200 uppercase leading-none">
        {month}
      </span>
    </button>
  );
}
