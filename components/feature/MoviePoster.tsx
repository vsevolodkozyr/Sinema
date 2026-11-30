// "use client";

// import { Film } from "lucide-react";
// import Image from "next/image";
// import { useState } from "react";

// export function MoviePoster({
//   src,
//   title,
// }: {
//   src: string | null;
//   title: string;
// }) {
//   const [failedSrc, setFailedSrc] = useState<string | null>(null);
//   if (!src || failedSrc === src) {
//     return (
//       <div
//         aria-hidden="true"
//         className="flex h-full flex-col items-center justify-center gap-4 bg-neutral-900 px-4 text-center text-neutral-300"
//       >
//         <Film className="size-8" />
//         <span className="font-manrope text-sm font-semibold">{title}</span>
//       </div>
//     );
//   }
//   // Local artwork uses the image optimizer. External cinema hosts serve their own images.
//   return (
//     <Image
//       src={src}
//       alt=""
//       width={300}
//       height={450}
//       unoptimized={!src.startsWith("/images/")}
//       sizes="(max-width: 639px) 46vw, (max-width: 1023px) 30vw, 280px"
//       onError={() => setFailedSrc(src)}
//       className="size-full object-cover"
//     />
//   );
// }
