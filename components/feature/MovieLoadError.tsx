// "use client";

// import { useRouter } from "next/navigation";
// import { useTransition } from "react";

// export function MovieLoadError() {
//   const router = useRouter();
//   const [pending, startTransition] = useTransition();
//   return (
//     <div className="rounded-sm border border-neutral-700 p-6">
//       <p role="status">Movies couldn’t be loaded.</p>
//       <button
//         type="button"
//         disabled={pending}
//         onClick={() => startTransition(() => router.refresh())}
//         className="mt-2 min-h-10 cursor-pointer text-primary-300 hover:underline disabled:opacity-60"
//       >
//         {pending ? "Trying again…" : "Try again"}
//       </button>
//     </div>
//   );
// }
