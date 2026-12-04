"use client";

import useSWR from "swr";
import { getMovieParams } from "../movie.actions";
import { fetcher } from "@/lib/fetcher";

export function useGetCountries() {
  return useSWR(["movie-countries"], () =>
    fetcher("https://cdn.jsdelivr.net/npm/countries-list/countries.min.json"),
  );
}
export function useGetLanguages() {
  return useSWR(["movie-languages"], () =>
    fetcher("https://cdn.jsdelivr.net/npm/countries-list/languages.min.json"),
  );
}
