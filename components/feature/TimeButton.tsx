import React from "react";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function TimeButton({ ...props }: Props) {
  return (
    <button
      className="typo-button-xl rounded-sm h-[36px] px-[10px] md:h-[42px] md:px-[20px]  flex items-center text-neutral-100 border border-neutral-500 bg-neutral-850 disabled:text-neutral-400 disabled:bg-neutral-700"
      {...props}
    >
      8:10 PM
    </button>
  );
}
