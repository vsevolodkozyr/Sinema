"use server";

import { movieService } from "@/src/server/modules/movies";

export const getCards = async () => {
  return await movieService.getCards({ limit: 10, offset: 0 });
};
