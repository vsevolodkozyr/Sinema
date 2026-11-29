import { movieCardDTO } from "./movie.dto";
import { movieRepository } from "./movie.repository";

export const movieService = {
  async getCards(params: { limit: number; offset: number }) {
    const data = await movieRepository.findCards(params);
    return movieCardDTO(data);
  },
};
