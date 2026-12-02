// export const movieCollections = {
//   "now-playing": {
//     title: "Now playing",
//     empty: "New listings will appear here when films are released.",
//   },
//   "coming-soon": {
//     title: "Coming soon",
//     empty: "New release dates will appear here as films are announced.",
//   },
// } as const;

// export type MovieCollection = keyof typeof movieCollections;

// export function catalogHref(collection: MovieCollection, page = 1) {
//   const params = new URLSearchParams();
//   if (collection !== "now-playing") params.set("collection", collection);
//   if (page > 1) params.set("page", String(page));
//   return params.size ? `/movies?${params}` : "/movies";
// }

// export const collectionLinks = (
//   Object.keys(movieCollections) as MovieCollection[]
// ).map((collection) => ({
//   name: movieCollections[collection].title,
//   href: catalogHref(collection),
//   collection,
// }));

// export const releaseDateLabel = new Intl.DateTimeFormat("en", {
//   month: "short",
//   day: "numeric",
//   year: "numeric",
//   timeZone: "UTC",
// });
