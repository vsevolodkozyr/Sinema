"use server";

import { handleError } from "@/server/errors/handleError";
import { requireAdmin } from "@/server/modules/auth";
import { movieService } from "@/server/modules/movies";
import { CreateMovieInput } from "@/server/modules/movies/movie.types";
import { error } from "console";

export const getCards = async (released: boolean = false) => {
  return await movieService.getCards({ limit: 10, offset: 0, released });
};
export const getMovieParams = async () => {
  return await movieService.getMovieParams();
};

export const insertMovie = async (values: CreateMovieInput) => {
  try {
    await requireAdmin();
    await movieService.insertMovie(values);
  } catch (error) {
    return {
      ok: false,
      error: handleError(error),
    };
  }
};
