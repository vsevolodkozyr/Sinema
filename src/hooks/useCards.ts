"use client";

import useSWR from "swr";
import { getCards } from "../features/card/card.actions";

export const useGetCards = () => useSWR(["movie-cards"], () => getCards());
