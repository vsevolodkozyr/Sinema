"use client";

import useSWR from "swr";
import { getCards } from "../features/card/card.actions";

export const useGetCards = (release?: boolean) =>
  useSWR(["movie-cards", `release-${release}`], () => getCards(release));
