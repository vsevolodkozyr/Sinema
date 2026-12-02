import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge<"typography">({
  extend: {
    classGroups: {
      typography: [
        {
          typo: [
            { display: ["xl", "l", "m", "s"] },
            { body: ["xl", "l", "m", "s", "xs"] },
            { caption: ["l", "m", "s"] },
            { button: ["xl", "l", "m", "s", "xs"] },
            { label: ["l", "m", "s"] },
          ],
        },
      ],
    },

    conflictingClassGroups: {
      typography: ["font-size"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}



