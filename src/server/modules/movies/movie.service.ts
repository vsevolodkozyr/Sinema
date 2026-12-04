import { movieCardDTO, movieParamsMapping } from "./movie.dto";
import { movieRepository } from "./movie.repository";

export const movieService = {
  async getCards(params: { limit: number; offset: number; released: boolean }) {
    const data = await movieRepository.findCards(params);
    return movieCardDTO(data);
  },

  async getMovieParams() {
    const data = await movieRepository.getRelatedParams();
    return movieParamsMapping(data);
  },
};
