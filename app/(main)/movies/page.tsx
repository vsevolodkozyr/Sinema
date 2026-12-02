export default function page() {
  return <div>page</div>;
}

// import Link from "next/link";
// import { Container } from "@/components/layouts/Container";
// import { MoviesSection } from "@/components/feature/MoviesSection";
// import { collectionLinks } from "@/src/features/card/catalog";
// import { cn, getDate } from "@/lib/utils";

// export const metadata = { title: "Movie catalogue | Sinema" };

// export default async function CataloguePage({
//   searchParams,
// }: {
//   searchParams: Promise<Record<string, string | string[] | undefined>>;
// }) {
//   const query = await searchParams;
//   const collection =
//     collectionLinks.find((item) => item.collection === query.collection)
//       ?.collection ?? "now-playing";
//   const requestedPage = typeof query.page === "string" ? Number(query.page) : 1;
//   const page =
//     Number.isSafeInteger(requestedPage) &&
//     requestedPage > 0 &&
//     requestedPage <= 0xffffffff
//       ? requestedPage
//       : 1;

//   return (
//     <Container className="px-5 pt-32 sm:px-8">
//       <h1 className="mb-6 text-5xl font-extrabold tracking-tight sm:text-6xl">
//         Movie catalogue
//       </h1>
//       <nav aria-label="Movie collections" className="mb-10 flex gap-3">
//         {collectionLinks.map(({ name, href, collection: value }) => (
//           <Link
//             key={value}
//             href={href}
//             aria-current={collection === value ? "page" : undefined}
//             className={cn(
//               "rounded-sm border border-neutral-700 px-4 py-2 text-sm hover:border-primary-300",
//               collection === value &&
//                 "border-primary-500 bg-primary-500 text-black",
//             )}
//           >
//             {name}
//           </Link>
//         ))}
//       </nav>
//       <MoviesSection collection={collection} page={page} asOf={getDate()} />
//     </Container>
//   );
// }
