import { movieCardDTO, movieParamsMapping } from "./movie.dto";
import { movieRepository } from "./movie.repository";
import { CreateMovieInput } from "./movie.types";

export const movieService = {
  async getCards(params: { limit: number; offset: number; released: boolean }) {
    const data = await movieRepository.findCards(params);
    return movieCardDTO(data);
  },

  async getMovieParams() {
    const data = await movieRepository.getRelatedParams();
    return movieParamsMapping(data);
  },

  async insertMovie(values: CreateMovieInput) {
    // Normalize input
    const movie: CreateMovieInput = {
      ...values,
      title: values.title.trim(),
      description: values.description.trim(),
      posterUrl: values.posterUrl?.trim() || null,
      trailerUrl: values.trailerUrl?.trim() || null,

      genreIds: [...new Set(values.genreIds)],

      languageCodes: [
        ...new Set(
          values.languageCodes.map((code) => code.trim().toLowerCase()),
        ),
      ],

      countryCodes: [
        ...new Set(
          values.countryCodes.map((code) => code.trim().toUpperCase()),
        ),
      ],
    };

    // Validate movie
    if (!movie.title) throw new Error("Movie title is required");

    if (!movie.description) throw new Error("Movie description is required");

    if (!Number.isInteger(movie.durationMinutes) || movie.durationMinutes <= 0)
      throw new Error("Invalid movie duration");

    const releaseDate = new Date(movie.releaseDate);

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(movie.releaseDate) ||
      Number.isNaN(releaseDate.getTime()) ||
      releaseDate.toISOString().slice(0, 10) !== movie.releaseDate
    )
      throw new Error("Invalid release date");

    if (!Number.isInteger(movie.ageRatingId) || movie.ageRatingId <= 0)
      throw new Error("Invalid age rating");

    // Validate related data
    if (!movie.genreIds.length) throw new Error("Select at least one genre");

    if (!movie.languageCodes.length)
      throw new Error("Select at least one language");

    if (!movie.countryCodes.length)
      throw new Error("Select at least one country");

    if (movie.genreIds.some((id) => !Number.isInteger(id) || id <= 0))
      throw new Error("Invalid genre ID");

    if (movie.languageCodes.some((code) => !/^[a-z]{2}$/.test(code)))
      throw new Error("Invalid language code");

    if (movie.countryCodes.some((code) => !/^[A-Z]{2}$/.test(code)))
      throw new Error("Invalid country code");

    // Persist movie
    const movieId = await movieRepository.insertMovie(movie);

    return { movieId };
  },
};
