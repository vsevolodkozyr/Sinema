"use server";

import { movieService } from "@/src/server/modules/movies";

export const getCards = async (released: boolean = false) => {
  return await movieService.getCards({ limit: 10, offset: 0, released });
};
