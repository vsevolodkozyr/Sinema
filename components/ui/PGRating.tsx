import { cn } from "cn";

interface Props {
  children?: React.ReactNode;
  className?: string;
}

export function PGRating({ children, className = "" }: Props) {
  return (
    <div
      className={cn(
        "px-1 typo-label-s text-black bg-neutral-300 rounded-sm h-[1.42em] shrink-0 block w-fit",
        className,
      )}
    >
      {children}
    </div>
  );
}
