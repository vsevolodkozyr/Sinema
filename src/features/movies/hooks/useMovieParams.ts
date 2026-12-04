"use client";

import useSWR from "swr";
import { getMovieParams } from "../movie.actions";

export const useMovieParams = () =>
  useSWR(["movie-params"], () => getMovieParams());
