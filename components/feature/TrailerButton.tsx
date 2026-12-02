// "use client";

// import { Play } from "lucide-react";
// import { useTrailerModal } from "@/lib/store/useTrailerModal";

// export function TrailerButton({
//   videoId,
//   title,
// }: {
//   videoId: string;
//   title: string;
// }) {
//   const openTrailer = useTrailerModal((state) => state.openTrailer);
//   return (
//     <button
//       type="button"
//       onClick={() => openTrailer(videoId, title)}
//       aria-label={`Watch trailer for ${title}`}
//       className="inline-flex min-h-10 w-fit cursor-pointer items-center gap-2 text-sm font-semibold text-primary-300 hover:underline focus-visible:outline-2"
//     >
//       <Play className="size-3.5 fill-current" aria-hidden="true" /> Trailer
//     </button>
//   );
// }
