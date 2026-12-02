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

export function getTrailerIdFromUrl(url: string) {
  if (url === null) {
    return url;
  }
  const youtubeVideoUrl =
    /^https?:\/\/(?:youtu\.be\/|(?:www\.|m\.)?youtube\.com\/(?:watch\?(?:[^&#\s]+&)*v=|shorts\/|embed\/))[A-Za-z0-9_-]{11}(?:[?&#][^\s]*)?$/;

  const isYT = youtubeVideoUrl.test(url);
  if (!isYT) {
    throw Error("Provided url is not youtube`s one");
  }
  const trailerUrlApi = new URL(url);
  const trailerId = trailerUrlApi.pathname?.slice(
    1,
    trailerUrlApi.pathname.length,
  );
  return trailerId;
}
export function getDate(date: number | Date = Date.now()) {
  return new Date(date).toISOString().substring(0, 10);
}
