"use client";

import useSWR from "swr";
import { getCards } from "../movie.actions";

export const useGetCards = (release?: boolean) =>
  useSWR(["movie-cards", `release-${release}`], () => getCards(release));
